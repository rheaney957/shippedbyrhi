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

## Cloudflare Pages API

The static page requests `GET /api/streams`. For Cloudflare Pages, copy
`functions/api/streams.js` into the repository's Functions directory at
`functions/api/streams.js` (at the Pages project root, alongside the existing
`pitwall/` directory). Pages deploys the function with the site and serves it
at `https://shippedbyrhi.com/api/streams`.

The function proxies RacingLap's public streams endpoint, caches successful
responses for 10 seconds, and returns JSON errors if the upstream request
fails. No secrets or environment variables are required.
