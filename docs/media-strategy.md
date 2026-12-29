# Media and map strategy

## Hero and food photography
The current hero manifest contains **7 distinct high-resolution images wider than 1,920px**. The requested 10-slide gallery remains three images short.

KFC Global media assets are not automatically licensed for an independent commercial concept. The public media-assets notice limits images to approved KFC brand purposes; the [KFC Global Terms of Use](https://global.kfc.com/terms-of-use) also restrict public/commercial use. Do not import candidate KFC press/library files into this project until KFC/Yum or the franchise owner confirms permission in writing. See [KFC Global media assets](https://global.kfc.com/media-assets).

ChickenStock thumbnails found through the KFC Arabia article are small article previews, not original high-resolution photography. Do not upscale them and label them HD.

The menu grid renders only product-matched photos with distinct URLs. Thirty-four catalogue entries currently remain withheld from the photo grid until corresponding product-specific images are found. No generic or reused images are used.

KFC/Tictuk/Sanity public CDN availability is not a commercial reuse licence. Obtain written KFC/Yum/franchise approval before public promotional or commercial use.

## Interactive locator and device coordinates
- The working directory contains 28 public branch records. Six lack coordinates and several other pins use Plus Codes, POIs, road/host-premises references or area approximations. The accuracy of a user's origin fix does not make a destination pin exact.
- “Use precise device location” is user initiated and requires HTTPS and user permission.
- The locator watches for a fresh result with `enableHighAccuracy: true` and `maximumAge: 0`. It accepts only a Geolocation API result whose timestamp is no more than 10 seconds old and whose reported horizontal accuracy is at or below 2.0 metres. If the device cannot meet that threshold within 90 seconds, it rejects the position and does not route using a less accurate result.
- A web page cannot guarantee GPS-only coordinates. The browser Geolocation API is source-agnostic and does not expose whether the operating system used GNSS satellites, Wi-Fi, cellular signals, Bluetooth or a fused provider. “2 m” therefore means the device-reported uncertainty value passed the threshold, not an independently certified physical GPS measurement.
- Nearest-branch and route calls send the accepted device coordinates to the configured routing service. Manual address search is separate and must not be described as GPS.
- Branch pin accuracy remains unverified until each storefront entrance is surveyed and franchise-confirmed. Do not claim the current directory is 2 m accurate.

## Map and routing services
- Leaflet map library; OpenStreetMap base tiles with visible attribution.
- Nominatim is used for manually submitted address/neighbourhood search.
- The public OSRM demo endpoint estimates driving times and routes.
- OSM public tile and OSRM demo endpoints are not production-grade services. Use a contracted or self-hosted tile/routing/geocoding provider before commercial scale.

References:
- OpenStreetMap Tile Usage Policy: https://operations.osmfoundation.org/policies/tiles/
- OpenStreetMap Copyright and Licence: https://www.openstreetmap.org/copyright
- OSRM demo server usage notes: https://github-wiki-see.page/m/Project-OSRM/osrm-backend/wiki/Demo-server
