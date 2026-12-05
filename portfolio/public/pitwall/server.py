#!/usr/bin/env python3
"""Local same-origin server and private-credential proxy for the OpenF1 API."""

from __future__ import annotations

import json
import os
import time
from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import parse_qs, urlencode, urlparse
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parent
OPENF1_API = "https://api.openf1.org"
TOKEN_URL = f"{OPENF1_API}/token"
RACINGLAP_STREAMS_URL = "https://racinglap.net/api/v1/streams.json"
TOKEN_CACHE: dict[str, float] = {"value": "", "expires_at": 0.0}
SESSION_CACHE: dict[int, tuple[float, list[dict]]] = {}
STREAMS_CACHE: tuple[float, dict] = (0.0, {})


class APIError(Exception):
    def __init__(self, status: int, message: str):
        super().__init__(message)
        self.status = status


def json_request(request: Request) -> dict | list:
    try:
        with urlopen(request, timeout=20) as response:
            return json.loads(response.read())
    except HTTPError as error:
        body = error.read(2048).decode("utf-8", errors="replace")
        try:
            detail = json.loads(body).get("detail", body)
        except (json.JSONDecodeError, AttributeError):
            detail = body or error.reason
        raise APIError(error.code, str(detail)) from error
    except (URLError, TimeoutError) as error:
        raise APIError(502, f"Could not reach OpenF1: {error}") from error
    except json.JSONDecodeError as error:
        raise APIError(502, "OpenF1 returned an invalid JSON response.") from error


def get_access_token(force_refresh: bool = False) -> str:
    username = os.environ.get("OPENF1_USERNAME", "").strip()
    password = os.environ.get("OPENF1_PASSWORD", "")
    if not username or not password:
        raise APIError(
            503,
            "OpenF1 credentials are not configured. Set OPENF1_USERNAME and "
            "OPENF1_PASSWORD in the server environment, then restart it.",
        )

    if not force_refresh and TOKEN_CACHE["value"] and time.monotonic() < TOKEN_CACHE["expires_at"]:
        return TOKEN_CACHE["value"]

    form = urlencode({"username": username, "password": password}).encode("utf-8")
    request = Request(
        TOKEN_URL,
        data=form,
        headers={"Content-Type": "application/x-www-form-urlencoded"},
        method="POST",
    )
    token_data = json_request(request)
    if not isinstance(token_data, dict) or not token_data.get("access_token"):
        raise APIError(502, "OpenF1 token response did not contain an access token.")

    try:
        expires_in = int(token_data.get("expires_in", 3600))
    except (TypeError, ValueError):
        expires_in = 3600
    TOKEN_CACHE["value"] = str(token_data["access_token"])
    TOKEN_CACHE["expires_at"] = time.monotonic() + max(expires_in - 60, 30)
    return TOKEN_CACHE["value"]


def openf1_get(endpoint: str, params: dict[str, str]) -> list[dict]:
    url = f"{OPENF1_API}/v1/{endpoint}?{urlencode(params)}"
    if not os.environ.get("OPENF1_USERNAME", "").strip() and not os.environ.get("OPENF1_PASSWORD", ""):
        response_data = json_request(Request(url, headers={"Accept": "application/json"}))
        if not isinstance(response_data, list):
            raise APIError(502, f"OpenF1 returned an unexpected response for {endpoint}.")
        return response_data

    for attempt in range(2):
        token = get_access_token(force_refresh=attempt == 1)
        request = Request(
            url,
            headers={"Accept": "application/json", "Authorization": f"Bearer {token}"},
        )
        try:
            response_data = json_request(request)
        except APIError as error:
            if error.status == 401 and attempt == 0:
                TOKEN_CACHE["expires_at"] = 0.0
                continue
            raise
        if not isinstance(response_data, list):
            raise APIError(502, f"OpenF1 returned an unexpected response for {endpoint}.")
        return response_data
    raise APIError(401, "OpenF1 authentication failed. Check your account credentials.")


def parse_datetime(value: str) -> datetime:
    try:
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError as error:
        raise APIError(400, "The session timestamp is invalid.") from error
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc)


def get_sessions(year: int) -> list[dict]:
    cached = SESSION_CACHE.get(year)
    if cached and time.monotonic() < cached[0]:
        return cached[1]
    sessions = openf1_get("sessions", {"year": str(year)})
    SESSION_CACHE[year] = (time.monotonic() + 1800, sessions)
    return sessions


def get_racinglap_streams() -> dict:
    global STREAMS_CACHE
    cached_until, payload = STREAMS_CACHE
    if time.monotonic() < cached_until:
        return payload
    response = json_request(
        Request(
            RACINGLAP_STREAMS_URL,
            headers={
                "Accept": "application/json",
                "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
            },
        )
    )
    if not isinstance(response, dict) or not isinstance(response.get("events"), list):
        raise APIError(502, "RacingLap returned an unexpected streams response.")
    try:
        refresh_seconds = int(response.get("refresh", 10))
    except (TypeError, ValueError):
        refresh_seconds = 10
    STREAMS_CACHE = (time.monotonic() + max(refresh_seconds, 5), response)
    return response


def data_for_session(session_key: int, at: datetime) -> dict:
    cutoff = at - timedelta(seconds=35)
    query = {
        "session_key": str(session_key),
        "date>=": cutoff.isoformat(timespec="seconds").replace("+00:00", "Z"),
    }

    positions = openf1_get("position", query)
    time.sleep(0.35)
    intervals = openf1_get("intervals", query)
    time.sleep(0.35)
    laps_query = {
        "session_key": str(session_key),
        "date_start>=": (at - timedelta(minutes=10)).isoformat(timespec="seconds").replace("+00:00", "Z"),
        "date_start<=": at.isoformat(timespec="seconds").replace("+00:00", "Z"),
    }
    laps = openf1_get("laps", laps_query)
    time.sleep(0.35)
    drivers = openf1_get("drivers", {"session_key": str(session_key)})

    def newest_per_driver(rows: list[dict]) -> dict[int, dict]:
        newest: dict[int, dict] = {}
        for row in rows:
            number = row.get("driver_number")
            if number is None:
                continue
            previous = newest.get(int(number))
            if previous is None or str(row.get("date", row.get("date_start", ""))) > str(
                previous.get("date", previous.get("date_start", ""))
            ):
                newest[int(number)] = row
        return newest

    driver_by_number = {
        int(driver["driver_number"]): driver
        for driver in drivers
        if driver.get("driver_number") is not None
    }
    latest_positions = newest_per_driver(positions)
    latest_intervals = newest_per_driver(intervals)
    latest_laps = newest_per_driver(laps)

    leaderboard = []
    for number, position in latest_positions.items():
        driver = driver_by_number.get(number, {})
        interval = latest_intervals.get(number, {})
        lap = latest_laps.get(number, {})
        leaderboard.append(
            {
                "position": position.get("position"),
                "driver_number": number,
                "name": driver.get("full_name") or driver.get("broadcast_name") or f"Car {number}",
                "acronym": driver.get("name_acronym") or str(number),
                "team": driver.get("team_name") or "",
                "team_colour": driver.get("team_colour") or "8b8e97",
                "interval": interval.get("interval"),
                "gap_to_leader": interval.get("gap_to_leader"),
                "lap_number": lap.get("lap_number"),
                "lap_duration": lap.get("lap_duration"),
            }
        )
    leaderboard.sort(key=lambda row: row["position"] if isinstance(row["position"], int) else 999)

    return {
        "session_key": session_key,
        "as_of": at.isoformat(timespec="seconds").replace("+00:00", "Z"),
        "leaderboard": leaderboard,
    }


class DashboardHandler(BaseHTTPRequestHandler):
    server_version = "PitwallLocal/1.0"

    def send_json(self, status: int, payload: dict | list) -> None:
        body = json.dumps(payload, separators=(",", ":")).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        params = parse_qs(parsed.query)
        try:
            if parsed.path == "/api/streams":
                self.send_json(200, get_racinglap_streams())
                return

            if parsed.path == "/api/status":
                configured = bool(
                    os.environ.get("OPENF1_USERNAME", "").strip()
                    and os.environ.get("OPENF1_PASSWORD", "")
                )
                self.send_json(200, {"configured": configured})
                return

            if parsed.path == "/api/sessions":
                try:
                    year = int(params.get("year", [""])[0])
                except ValueError as error:
                    raise APIError(400, "A valid year is required.") from error
                current_year = datetime.now(timezone.utc).year
                if year < 2023 or year > current_year + 1:
                    raise APIError(400, "Year must be between 2023 and next season.")
                self.send_json(200, {"sessions": get_sessions(year)})
                return

            if parsed.path == "/api/live":
                try:
                    session_key = int(params.get("session_key", [""])[0])
                except ValueError as error:
                    raise APIError(400, "A valid OpenF1 session key is required.") from error
                if session_key <= 0:
                    raise APIError(400, "The OpenF1 session key must be positive.")
                at_value = params.get("at", [""])[0]
                at = parse_datetime(at_value) if at_value else datetime.now(timezone.utc)
                self.send_json(200, data_for_session(session_key, at))
                return

            if parsed.path == "/":
                file_path = ROOT / "index.html"
                content_type = "text/html; charset=utf-8"
            elif parsed.path == "/favicon.ico":
                self.send_response(204)
                self.end_headers()
                return
            else:
                raise APIError(404, "Not found.")

            body = file_path.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", content_type)
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(body)
        except APIError as error:
            self.send_json(error.status, {"error": str(error)})
        except (BrokenPipeError, ConnectionResetError):
            return

    def log_message(self, format: str, *args: object) -> None:
        print(f"{self.address_string()} - {format % args}")


if __name__ == "__main__":
    host = "127.0.0.1"
    port = int(os.environ.get("PORT", "8000"))
    print(f"Pitwall running at http://{host}:{port}")
    print("OpenF1 credentials are read from OPENF1_USERNAME / OPENF1_PASSWORD.")
    ThreadingHTTPServer((host, port), DashboardHandler).serve_forever()
