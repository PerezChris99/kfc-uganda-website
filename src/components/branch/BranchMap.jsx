import {useCallback,useEffect,useMemo,useRef,useState} from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const TILE_URL = import.meta.env.VITE_OSM_TILE_URL || 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const ROUTING_URL = import.meta.env.VITE_OSRM_URL || 'https://router.project-osrm.org';
const GEOCODER_URL = 'https://nominatim.openstreetmap.org/search';

const distanceKm = (a, b) => {
  const radians = value => value * Math.PI / 180;
  const dLat = radians(b.lat - a.lat);
  const dLon = radians(b.lon - a.lon);
  const lat1 = radians(a.lat);
  const lat2 = radians(b.lat);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
};

const formatDistance = metres => metres < 1000 ? `${Math.round(metres / 10) * 10} m` : `${(metres / 1000).toFixed(1)} km`;
const formatDuration = seconds => {
  const minutes = Math.max(1, Math.round(seconds / 60));
  return minutes < 60 ? `${minutes} min drive` : `${Math.floor(minutes / 60)} hr ${minutes % 60} min drive`;
};

function popupContent(branch) {
  const root = document.createElement('div');
  root.className = 'kfc-map-popup';
  const title = document.createElement('strong');
  title.textContent = branch.name;
  const address = document.createElement('span');
  address.textContent = branch.address;
  root.append(title, address);
  if (branch.phone) {
    const phone = document.createElement('a');
    phone.href = `tel:${branch.phone.replace(/\s/g, '')}`;
    phone.textContent = branch.phone;
    root.append(phone);
  }
  return root;
}

async function closestByDrive(origin, branches, signal) {
  const coordinates = [origin, ...branches].map(point => `${point.lon},${point.lat}`).join(';');
  const destinations = branches.map((_, index) => index + 1).join(';');
  const url = `${ROUTING_URL}/table/v1/driving/${coordinates}?sources=0&destinations=${destinations}&annotations=distance,duration`;
  const response = await fetch(url, {signal, headers: {Accept: 'application/json'}});
  if (!response.ok) throw new Error('The route service is temporarily unavailable.');
  const data = await response.json();
  if (data.code !== 'Ok' || !Array.isArray(data.durations?.[0])) throw new Error('The route service returned no branch travel times.');
  const candidates = data.durations[0].map((duration, index) => ({duration, distance: data.distances?.[0]?.[index], branch: branches[index]})).filter(item => Number.isFinite(item.duration));
  candidates.sort((a, b) => a.duration - b.duration);
  if (!candidates.length) throw new Error('No KFC branch could be reached on the road network.');
  return {...candidates[0], selectionMethod: 'driving-time'};
}

async function fetchRoadRoute(origin, destination, signal) {
  const path = `${origin.lon},${origin.lat};${destination.lon},${destination.lat}`;
  const response = await fetch(`${ROUTING_URL}/route/v1/driving/${path}?overview=full&geometries=geojson&steps=false`, {signal, headers: {Accept: 'application/json'}});
  if (!response.ok) throw new Error('A road route could not be loaded.');
  const data = await response.json();
  const route = data.routes?.[0];
  if (data.code !== 'Ok' || !route?.geometry?.coordinates?.length) throw new Error('No drivable route was returned for this location.');
  return {
    coordinates: route.geometry.coordinates.map(([lon, lat]) => [lat, lon]),
    distance: route.distance,
    duration: route.duration
  };
}

function branchIcon(selected) {
  return L.divIcon({
    className: 'kfc-map-pin-shell',
    html: `<span class="kfc-map-pin${selected ? ' is-selected' : ''}" aria-hidden="true"><span>K</span></span>`,
    iconSize: [34, 42],
    iconAnchor: [17, 40],
    popupAnchor: [0, -38]
  });
}

const branchIcons = {
  normal: branchIcon(false),
  selected: branchIcon(true)
};

export default function BranchMap({branches, selectedBranchId, onSelectBranch, directoryCount = branches.length}) {
  const mapElement = useRef(null);
  const mapState = useRef({map: null, markers: new Map(), routeLayers: [], userLayers: []});
  const selectedMarkerRef = useRef(null);
  const requestRef = useRef(null);
  const geocodeRequestRef = useRef(null);
  const routedBranchRef = useRef(null);
  const isLocatingRef = useRef(false);
  const gpsWatchRef = useRef(null);
  const gpsTimeoutRef = useRef(null);
  const onSelectRef = useRef(onSelectBranch);
  const [query, setQuery] = useState('');
  const [origin, setOrigin] = useState(null);
  const [originLabel, setOriginLabel] = useState('');
  const [nearest, setNearest] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [locationMessage, setLocationMessage] = useState('Use your location to find the closest KFC and get a road route.');
  const [geocodeBusy, setGeocodeBusy] = useState(false);
  const [locationAccuracy, setLocationAccuracy] = useState(null);
  const [originSource, setOriginSource] = useState("");

  const selectedBranch = useMemo(() => branches.find(branch => branch.id === selectedBranchId), [branches, selectedBranchId]);
  useEffect(() => { onSelectRef.current = onSelectBranch; }, [onSelectBranch]);

  useEffect(() => () => {
    if (gpsWatchRef.current !== null && navigator.geolocation) navigator.geolocation.clearWatch(gpsWatchRef.current);
    if (gpsTimeoutRef.current !== null) window.clearTimeout(gpsTimeoutRef.current);
    geocodeRequestRef.current?.abort();
    requestRef.current?.abort();
  }, []);

  useEffect(() => {
    if (!mapElement.current || mapState.current.map) return undefined;
    const map = L.map(mapElement.current, {
      center: [0.3136, 32.5811],
      zoom: 11,
      minZoom: 5,
      maxZoom: 19,
      scrollWheelZoom: false,
      zoomControl: true,
      preferCanvas: true
    });
    L.tileLayer(TILE_URL, {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      referrerPolicy: 'strict-origin-when-cross-origin',
      updateWhenIdle: true,
      keepBuffer: 1
    }).addTo(map);
    mapState.current.map = map;
    let resizeFrame = 0;
    const resize = () => {
      if (resizeFrame) return;
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0;
        map.invalidateSize({pan: false});
      });
    };
    resize();
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (resizeObserver && mapElement.current) resizeObserver.observe(mapElement.current);
    window.addEventListener('resize', resize, {passive: true});
    return () => {
      window.removeEventListener('resize', resize);
      resizeObserver?.disconnect();
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      requestRef.current?.abort();
      selectedMarkerRef.current = null;
      map.remove();
      mapState.current = {map: null, markers: new Map(), routeLayers: [], userLayers: []};
    };
  }, []);

  useEffect(() => {
    const map = mapState.current.map;
    if (!map) return;
    const existing = mapState.current.markers;
    const markers = new Map();
    branches.forEach(branch => {
      let marker = existing.get(branch.id);
      if (marker) {
        marker.setLatLng([branch.lat, branch.lon]);
      } else {
        marker = L.marker([branch.lat, branch.lon], {icon: branchIcons.normal, title: branch.name, keyboard: true}).addTo(map);
        marker.bindPopup(popupContent(branch), {autoPan: false, closeButton: true});
        marker.on('click', () => onSelectRef.current?.(branch.id));
        marker.on('popupopen', () => {
          const popup = marker.getPopup()?.getElement();
          popup?.classList.add('kfc-map-popup-wrap');
        });
      }
      markers.set(branch.id, marker);
    });
    existing.forEach((marker, id) => {
      if (!markers.has(id)) marker.remove();
    });
    mapState.current.markers = markers;
  }, [branches]);

  useEffect(() => {
    const map = mapState.current.map;
    if (!map) return;
    map.stop();
    const previousSelection = selectedMarkerRef.current;
    if (previousSelection && previousSelection.id !== selectedBranchId) {
      previousSelection.marker.setIcon(branchIcons.normal);
      selectedMarkerRef.current = null;
    }
    if (selectedBranch) {
      const marker = mapState.current.markers.get(selectedBranch.id);
      if (marker && previousSelection?.id !== selectedBranch.id) {
        marker.setIcon(branchIcons.selected);
        selectedMarkerRef.current = {id: selectedBranch.id, marker};
      }
      const point = marker?.getLatLng();
      if (point) {
        // Always centre the selected marker. setZoomAround() only preserves the
        // point's screen position and can leave a selected branch off-centre.
        // Approximate source coordinates use a lower zoom to avoid implying
        // storefront-level precision that the source data cannot support.
        const zoom = selectedBranch.coordinateQuality?.includes('approximation')
          ? 13
          : selectedBranch.coordinateQuality === 'plus-code' ? 15 : 16;
        map.invalidateSize({pan: false});
        map.setView(point, zoom, {animate: false});
        const container = mapElement.current;
        if (container) {
          const center = map.getCenter();
          container.dataset.selectedBranchId = selectedBranch.id;
          container.dataset.mapCenterLat = center.lat.toFixed(7);
          container.dataset.mapCenterLon = center.lng.toFixed(7);
          container.dataset.mapZoom = String(map.getZoom());
        }
        marker.openPopup();
      }
      return;
    }
    selectedMarkerRef.current = null;
    if (mapElement.current) {
      delete mapElement.current.dataset.selectedBranchId;
      delete mapElement.current.dataset.mapCenterLat;
      delete mapElement.current.dataset.mapCenterLon;
      delete mapElement.current.dataset.mapZoom;
    }
    if (!origin) {
      const bounds = L.latLngBounds(branches.map(branch => [branch.lat, branch.lon]));
      map.fitBounds(bounds, {padding: [34, 34], maxZoom: 12, animate: false});
    }
  }, [branches, origin, selectedBranch, selectedBranchId]);

  useEffect(() => {
    if (!selectedBranch || origin || isLocatingRef.current) return;
    setNearest({branch: selectedBranch, selectionMethod: 'selected-branch'});
    setLocationMessage(`Showing ${selectedBranch.name}. The map is centred on its selected pin.`);
  }, [selectedBranch, origin]);

  const clearRouteLayers = useCallback(() => {
    const map = mapState.current.map;
    if (!map) return;
    mapState.current.routeLayers.forEach(layer => layer.remove());
    mapState.current.routeLayers = [];
  }, []);

  const clearUserLayers = useCallback(() => {
    const map = mapState.current.map;
    if (!map) return;
    mapState.current.userLayers.forEach(layer => layer.remove());
    mapState.current.userLayers = [];
  }, []);

  const drawUserAndRoute = useCallback((point, destination, routeGeometry) => {
    const map = mapState.current.map;
    if (!map) return;
    clearUserLayers();
    clearRouteLayers();
    const user = L.circleMarker([point.lat, point.lon], {radius: 9, color: '#fff', weight: 3, fillColor: '#1677d2', fillOpacity: 1, pane: 'markerPane'}).addTo(map);
    user.bindTooltip(point.label === 'Your current location' ? 'Your location' : 'Search location', {direction: 'top', offset: [0, -8]});
    mapState.current.userLayers.push(user);
    if (Number.isFinite(point.accuracy) && point.accuracy > 0) {
      const accuracy = L.circle([point.lat, point.lon], {radius: Math.min(point.accuracy, 1500), color: '#1677d2', weight: 1, opacity: 0.45, fillColor: '#1677d2', fillOpacity: 0.07}).addTo(map);
      mapState.current.userLayers.push(accuracy);
    }
    if (routeGeometry?.coordinates?.length) {
      const casing = L.polyline(routeGeometry.coordinates, {color: '#fff', weight: 10, opacity: 0.9, lineCap: 'round', lineJoin: 'round'}).addTo(map);
      const trail = L.polyline(routeGeometry.coordinates, {color: '#e4002b', weight: 5, opacity: 1, dashArray: '9 13', lineCap: 'round', lineJoin: 'round', className: 'kfc-snake-route'}).addTo(map);
      mapState.current.routeLayers.push(casing, trail);
    }
    const destinationMarker = mapState.current.markers.get(destination.id);
    destinationMarker?.openPopup();
    const bounds = L.latLngBounds([[point.lat, point.lon], [destination.lat, destination.lon]]);
    if (routeGeometry?.coordinates?.length) bounds.extend(routeGeometry.coordinates);
    map.fitBounds(bounds, {padding: [42, 42], maxZoom: 15, animate: false});
  }, [clearRouteLayers, clearUserLayers]);

  const routeToBranch = useCallback(async (point, branch, signal) => {
    setBusy(true);
    setError('');
    setLocationMessage(`Finding a road route to ${branch.name}…`);
    routedBranchRef.current = branch.id;
    setNearest(prev => prev ? {...prev, branch} : {branch, selectionMethod: 'selected-branch'});
    try {
      const geometry = await fetchRoadRoute(point, branch, signal);
      if (signal.aborted) return;
      drawUserAndRoute(point, branch, geometry);
      setLocationMessage(`Road route ready to ${branch.name}.`);
    } catch (routeError) {
      if (signal.aborted) return;
      drawUserAndRoute(point, branch, null);
      setError(`${routeError.message} You can still open turn-by-turn directions in OpenStreetMap.`);
      setLocationMessage(`Selected branch: ${branch.name}.`);
    } finally {
      if (!signal.aborted) setBusy(false);
    }
  }, [drawUserAndRoute]);

  useEffect(() => {
    if (!origin || !selectedBranch || isLocatingRef.current || routedBranchRef.current === selectedBranch.id) return undefined;
    const controller = new AbortController();
    requestRef.current?.abort();
    requestRef.current = controller;
    routedBranchRef.current = selectedBranch.id;
    setBusy(true);
    setError('');
    setNearest(prev => prev ? {...prev, branch: selectedBranch, selectionMethod: 'selected-branch', duration: undefined, distance: undefined} : {branch: selectedBranch, selectionMethod: 'selected-branch'});
    setLocationMessage(`Updating route to ${selectedBranch.name}…`);
    fetchRoadRoute(origin, selectedBranch, controller.signal).then(geometry => {
      if (controller.signal.aborted) return;
      setNearest(prev => prev ? {...prev, branch: selectedBranch, duration: geometry.duration, distance: geometry.distance, selectionMethod: 'selected-branch'} : {branch: selectedBranch, duration: geometry.duration, distance: geometry.distance, selectionMethod: 'selected-branch'});
      drawUserAndRoute(origin, selectedBranch, geometry);
      setLocationMessage(`Road route ready to ${selectedBranch.name}.`);
    }).catch(routeError => {
      if (controller.signal.aborted) return;
      setNearest(prev => prev ? {...prev, branch: selectedBranch, selectionMethod: 'selected-branch', duration: undefined, distance: undefined} : {branch: selectedBranch, selectionMethod: 'selected-branch'});
      drawUserAndRoute(origin, selectedBranch, null);
      setError(`${routeError.message} You can still open turn-by-turn directions in OpenStreetMap.`);
      setLocationMessage(`Selected branch: ${selectedBranch.name}.`);
    }).finally(() => {
      if (!controller.signal.aborted) setBusy(false);
    });
    return () => controller.abort();
  }, [origin, selectedBranch, drawUserAndRoute]);

  const locateFrom = useCallback(async (point, label) => {
    requestRef.current?.abort();
    isLocatingRef.current = true;
    routedBranchRef.current = null;
    const controller = new AbortController();
    requestRef.current = controller;
    setOrigin({...point, label});
    setOriginLabel(label);
    setLocationAccuracy(Number.isFinite(point.accuracy) ? point.accuracy : null);
    setOriginSource(point.source || "place-search");
    setNearest(null);
    setError('');
    setBusy(true);
    setLocationMessage('Checking road travel times to mapped KFC branches…');
    try {
      let best;
      try {
        best = await closestByDrive(point, branches, controller.signal);
      } catch {
        if (controller.signal.aborted) return;
        best = branches.map(branch => ({branch, distance: distanceKm(point, branch) * 1000})).sort((a, b) => a.distance - b.distance)[0];
        best.selectionMethod = 'straight-line-fallback';
      }
      if (controller.signal.aborted) return;
      setNearest(best);
      routedBranchRef.current = best.branch.id;
      onSelectRef.current?.(best.branch.id);
      await routeToBranch(point, best.branch, controller.signal);
      if (best.selectionMethod === 'straight-line-fallback' && !controller.signal.aborted) {
        setLocationMessage(`Closest mapped branch: ${best.branch.name}. Road travel-time lookup was unavailable, so branches were compared by straight-line distance.`);
      }
    } catch (lookupError) {
      if (!controller.signal.aborted) setError(lookupError.message || 'Unable to find the closest KFC.');
    } finally {
      isLocatingRef.current = false;
      if (!controller.signal.aborted) setBusy(false);
    }
  }, [branches, routeToBranch]);

  const locateMe = () => {
    if (!window.isSecureContext || !navigator.geolocation) {
      setError("Device location requires HTTPS and browser location permission. You can also search for a neighbourhood or landmark.");
      return;
    }
    if (gpsWatchRef.current !== null) navigator.geolocation.clearWatch(gpsWatchRef.current);
    if (gpsTimeoutRef.current !== null) window.clearTimeout(gpsTimeoutRef.current);
    requestRef.current?.abort();
    routedBranchRef.current = null;
    setOrigin(null); setOriginLabel(""); setLocationAccuracy(null); setOriginSource("");
    setNearest(null); setError(""); setBusy(true);
    setLocationMessage("Requesting a fresh device location. Waiting for a usable position (normally within ±100 m)…");
    let bestPosition = null;
    let bestAccuracy = Number.POSITIVE_INFINITY;
    const stopWatch = () => {
      if (gpsWatchRef.current !== null) { navigator.geolocation.clearWatch(gpsWatchRef.current); gpsWatchRef.current = null; }
      if (gpsTimeoutRef.current !== null) { window.clearTimeout(gpsTimeoutRef.current); gpsTimeoutRef.current = null; }
    };
    const acceptPosition = position => {
      stopWatch();
      const accuracy = Number(position.coords.accuracy);
      const point = {lat:position.coords.latitude,lon:position.coords.longitude,accuracy,timestamp:position.timestamp,source:"device-geolocation",label:"Your current location"};
      setLocationMessage("Fresh device location accepted (±" + accuracy.toFixed(1) + " m). Finding the closest mapped KFC…");
      locateFrom(point,"Your current location");
    };
    const fail = message => {
      stopWatch(); setBusy(false); setOrigin(null); setOriginLabel(""); setNearest(null);
      setLocationAccuracy(null); setOriginSource(""); setError(message);
      setLocationMessage("Location could not be established. Search for a place or check device permissions and try again.");
    };
    try {
      gpsWatchRef.current = navigator.geolocation.watchPosition(position => {
        const accuracy = Number(position.coords.accuracy);
        const age = Date.now() - Number(position.timestamp);
        if (!Number.isFinite(accuracy) || accuracy <= 0 || !Number.isFinite(age) || age < 0 || age > 15000) {
          setLocationMessage("Ignoring an invalid or stale position update; waiting for a fresh device location…"); return;
        }
        if (accuracy < bestAccuracy) { bestAccuracy = accuracy; bestPosition = position; setLocationAccuracy(accuracy); }
        if (accuracy <= 100) { acceptPosition(position); return; }
        setLocationMessage("Device reports ±" + accuracy.toFixed(0) + " m accuracy. Improving the fix; will use the best fresh result if it is within ±250 m…");
      }, locationError => {
        if (locationError.code === 3 && bestPosition && bestAccuracy <= 250) { acceptPosition(bestPosition); return; }
        const messages = {
          1:"Location permission was denied. Allow location access in your browser and device settings, then try again.",
          2:"The device could not determine its location. Check location services or search for a place instead.",
          3:"The device location request timed out. Search for a neighbourhood or landmark, or retry outdoors."
        };
        fail(messages[locationError.code] || "Device location is unavailable. Search for a place instead.");
      }, {enableHighAccuracy:true,maximumAge:10000,timeout:25000});
      gpsTimeoutRef.current = window.setTimeout(() => {
        if (bestPosition && bestAccuracy <= 250) { acceptPosition(bestPosition); return; }
        fail(bestPosition
          ? "The best fresh device fix was ±" + bestAccuracy.toFixed(0) + " m, which is too imprecise for a reliable nearby-branch result. Try outdoors or search for your area."
          : "No device location was received within 25 seconds. Check browser permission and device location services, or search for a place.");
      },25000);
    } catch { fail("The device geolocation service could not start. Check browser permissions and device location services, then try again."); }
  };

  const searchAddress = async event => {
    event.preventDefault();
    if (query.trim().length < 3) {
      setError('Enter at least three characters to search for a place.');
      return;
    }
    geocodeRequestRef.current?.abort();
    const controller = new AbortController();
    geocodeRequestRef.current = controller;
    setGeocodeBusy(true);
    setBusy(true);
    setError('');
    setLocationMessage('Finding that place on OpenStreetMap…');
    try {
      const params = new URLSearchParams({format: 'jsonv2', limit: '1', countrycodes: 'ug', q: query.trim()});
      const response = await fetch(`${GEOCODER_URL}?${params.toString()}`, {signal: controller.signal, headers: {Accept: 'application/json'}});
      if (!response.ok) throw new Error('OpenStreetMap search is temporarily unavailable.');
      const results = await response.json();
      if (!results.length) throw new Error('No Ugandan place matched that search. Try a neighbourhood, road or landmark.');
      const result = results[0];
      const label = result.display_name.split(',').slice(0, 3).join(', ');
      await locateFrom({lat: Number(result.lat), lon: Number(result.lon), label, source: "place-search"}, label)
    } catch (searchError) {
      if (!controller.signal.aborted) {
        setError(searchError.message || 'Unable to search for that location.');
        setLocationMessage('Search did not return a location.');
        setBusy(false);
      }
    } finally {
      if (geocodeRequestRef.current === controller) {
        geocodeRequestRef.current = null;
        setGeocodeBusy(false);
      }
    }
  };

  const directionsUrl = origin && (nearest?.branch || selectedBranch)
    ? `https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${origin.lat}%2C${origin.lon}%3B${(nearest?.branch || selectedBranch).lat}%2C${(nearest?.branch || selectedBranch).lon}`
    : null;
  const accuracyWarning = branches.some(branch => branch.coordinateQuality.includes('approximation')) || branches.length < directoryCount;
  const unpinnedCount = Math.max(0, directoryCount - branches.length);

  return <section className="branch-map-shell" aria-label="Interactive KFC Uganda branch map">
    <div className="branch-map-toolbar">
      <form className="branch-map-search" onSubmit={searchAddress}>
        <div className="field">
          <label htmlFor="map-location-search">Find a place</label>
          <input id="map-location-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Enter a neighbourhood, road or landmark" autoComplete="street-address" />
        </div>
        <button type="submit" className="button button--secondary" disabled={geocodeBusy || busy}>{geocodeBusy ? 'Searching…' : 'Search map'}</button>
      </form>
      <button className="button map-location-button" type="button" onClick={locateMe} disabled={busy}>
        <span aria-hidden="true">◎</span> {busy ? 'Finding your location…' : 'Use my location'}
      </button>
    </div>
    <div className="branch-map-status" aria-live="polite" role="status">
      <span className={busy ? 'map-status-dot is-loading' : 'map-status-dot'} aria-hidden="true" />
      <span>{originLabel ? `From ${originLabel}: ` : ''}{locationMessage}</span>
    </div>
    {error && <p className="notice map-error" role="alert">{error}</p>}
    {originSource === "device-geolocation" && Number.isFinite(locationAccuracy) && <p className="map-accuracy-note" role="note">Location accuracy: ±{locationAccuracy.toFixed(1)} m (device-reported).</p>}
    <div className="branch-map-frame">
      <div ref={mapElement} className="branch-map-canvas" role="application" aria-label={`Map showing ${branches.length} mapped KFC Uganda locations. Some directory entries do not yet have verified pins. Use the plus and minus controls to zoom, drag to pan, and select a KFC pin for its address.`} />
      <div className="branch-map-legend" aria-label="Map legend">
        <span><i className="legend-pin" aria-hidden="true" /> KFC branches</span>
        <span><i className="legend-user" aria-hidden="true" /> Your location</span>
        <span><i className="legend-route" aria-hidden="true" /> Driving route</span>
      </div>
    </div>
    {nearest?.branch && <div className="nearest-branch-card">
      <div className="nearest-branch-copy">
        <p className="eyebrow">{nearest.selectionMethod === 'selected-branch' ? 'Selected KFC branch' : 'Closest mapped KFC'}</p>
        <h3>{nearest.branch.name}</h3>
        <p>{nearest.branch.address}</p>
        {Number.isFinite(nearest.duration) && Number.isFinite(nearest.distance) && <p className="nearest-metrics"><strong>{formatDuration(nearest.duration)}</strong><span>{formatDistance(nearest.distance)} by road</span></p>}
        {nearest.selectionMethod === 'straight-line-fallback' && <small>Road travel-time service unavailable; nearest branch selected by straight-line distance.</small>}
        {nearest.branch.coordinateQuality.includes('approximation') && <small>Branch pin is approximate. Confirm the exact entrance before travelling.</small>}
      </div>
      <div className="nearest-branch-actions">
        {nearest.branch.phone && <a className="button button--small" href={`tel:${nearest.branch.phone.replace(/\s/g, '')}`}>Call branch</a>}
        {directionsUrl && <a className="button button--secondary button--small" href={directionsUrl} target="_blank" rel="noreferrer">Open directions ↗</a>}
      </div>
    </div>}
    <div className="branch-map-footer">
      <span><strong>{branches.length} mapped locations</strong>{unpinnedCount > 0 ? ` · ${unpinnedCount} additional directory entries awaiting a pin` : ''}</span>
      <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noreferrer">Report a map issue ↗</a>
    </div>
    {accuracyWarning && <p className="map-accuracy-note">Some branch pins are approximate or awaiting confirmation. Nearby-branch and route calculations use mapped pins only.</p>}
    <p className="map-provider-note">Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>. Road routes are estimates and exclude live traffic.</p>
  </section>;
}