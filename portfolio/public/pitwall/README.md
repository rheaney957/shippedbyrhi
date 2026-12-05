# Pitwall

A local F1 weekend dashboard. RacingLap supplies the schedule, live broadcast
embeds, and onboard/team-radio feeds.

## Run locally

Python 3.10+ is required; the server uses only the Python standard library.

```sh
python3 server.py
```

Open <http://127.0.0.1:8000>.

The local server listens only on `127.0.0.1` and fetches RacingLap's public
streams API for the video channels. The main player defaults to the
International Feed, then F1 TV/Sky Sports. Driver Tracker stays in the
right-hand column with the driver onboard/team-radio selector; Data Channel
appears below the main broadcast. Switching the main feed does not replace
these companion feeds.

Stream URLs are played in the `weellz.live` iframe URLs supplied by RacingLap.
Their availability, ads, and playback rules remain controlled by RacingLap and
its player.
