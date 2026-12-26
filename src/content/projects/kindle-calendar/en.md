---
lang: en
summary: >-
  A small Flask service renders the weather, the Chinese lunar calendar, holidays, air quality and a daily quote into grayscale PNG images. A Kindle fetches them over Wi-Fi and refreshes only the regions that changed, so the screen stays on all day at very low power, with no PC left running.
highlights:
  - "Five rotating pages: today with a minute clock, the week, a month grid that marks working days and rest days, hourly detail, and a traditional almanac, each closing with a daily quote."
  - "Low power by design: the clock is redrawn once a minute from local glyphs with no network request, regions are fetched only when their ETag changes, and a full refresh clears ghosting on a schedule."
  - "A web admin for page order and dwell time, city search, quote sources and config import and export."
  - "Deploys through Render, Docker, a Baota (aaPanel) setup, or GitHub Actions to an Aliyun ECS."
---

## Implementation

The server is Flask with Pillow, lunar-python for the calendar, icalendar for holidays and Open-Meteo for the city lookup. On the device, a shell script (`kindle/dash.sh`) draws with fbink and eips, refreshing only the regions that changed. City, resolution and fonts are configured in YAML.
