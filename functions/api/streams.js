const RACINGLAP_STREAMS_URL = "https://racinglap.net/api/v1/streams.json";
const CACHE_SECONDS = 10;

function jsonResponse(payload, status = 200, cacheControl = "no-store") {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Cache-Control": cacheControl,
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}

export async function onRequestGet({ request, waitUntil }) {
  const cache = caches.default;
  const cacheKey = new Request(new URL("/api/streams", request.url), { method: "GET" });
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  let upstream;
  try {
    upstream = await fetch(RACINGLAP_STREAMS_URL, {
      headers: {
        Accept: "application/json",
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
      },
    });
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    return jsonResponse({ error: "Could not reach RacingLap's streams API.", detail }, 502);
  }

  if (!upstream.ok) {
    return jsonResponse(
      { error: "RacingLap's streams API returned an error.", upstreamStatus: upstream.status },
      502,
    );
  }

  let payload;
  try {
    payload = await upstream.json();
  } catch {
    return jsonResponse({ error: "RacingLap returned an invalid JSON response." }, 502);
  }

  if (!payload || !Array.isArray(payload.events)) {
    return jsonResponse({ error: "RacingLap returned an unexpected streams response." }, 502);
  }

  const response = jsonResponse(
    payload,
    200,
    `public, max-age=${CACHE_SECONDS}, s-maxage=${CACHE_SECONDS}, stale-while-revalidate=30`,
  );
  waitUntil(cache.put(cacheKey, response.clone()));
  return response;
}
