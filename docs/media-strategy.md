# Media and map strategy

## Food and brand media
The prototype uses selected real KFC Uganda/Tictuk CDN food photographs as visual references. Public CDN access is not a commercial reuse licence. Secure written KFC/Yum/franchise approval before presenting this work publicly or in a commercial pitch. Do not use AI-generated food or unrelated stock food. Missing catalogue photos remain visibly marked as pending approved assets. Licensed Kentucky Fried Serif/Sans and approved kitchen footage were not supplied.

## Interactive store locator
- Branch directory source of truth: https://kfcuganda.ug/en/store-locator (19 official store entries; names, public addresses and phones recorded in src/data/branches.json).
- Map library: Leaflet.
- Map data and standard raster tiles: OpenStreetMap, using https://tile.openstreetmap.org/{z}/{x}/{y}.png.
- Visible attribution: © OpenStreetMap contributors, linked to the OSM copyright/licence page.
- Device location is requested only after a person presses “Use my location”. No location is read on page load.
- Address/neighbourhood search is submitted by the user to Nominatim; there is no continuous autocomplete.
- Driving-time comparison and road geometry in the pitch preview use the public OSRM demo endpoint.
- Map pins based on Plus Codes, mapped POIs, roads and area centres are tagged with coordinate quality; several need exact franchise entrance GPS confirmation.

## Production restrictions
OpenStreetMap data is available under ODbL with attribution, but the standard community tile service is funded by donations, has limited capacity and provides no SLA. Do not rely on it for a high-traffic commercial franchise site. Use a commercial OSM-derived tile provider or host tiles, following that provider's terms.

The public OSRM demo server is for reasonable non-commercial use, has no uptime/latency guarantee and should not be used as the KFC production routing service. Replace it with a contracted routing provider or self-hosted OSRM/Valhalla/GraphHopper before production. Address geocoding at scale also requires a suitable contracted or self-hosted service.

References:
- OpenStreetMap Tile Usage Policy: https://operations.osmfoundation.org/policies/tiles/
- OpenStreetMap Copyright and Licence: https://www.openstreetmap.org/copyright
- OSRM demo server usage notes: https://github-wiki-see.page/m/Project-OSRM/osrm-backend/wiki/Demo-server