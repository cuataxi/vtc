import { useEffect, useState } from "react";
import L from "leaflet";
import { MapContainer, Marker, Polyline, TileLayer, Tooltip, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { placeCoordinates } from "../data/demoData";

const initialCenter = [-18.91, 47.52];
const routeEstimateUrl = import.meta.env.DEV
  ? "/api/routes/estimate"
  : `${(import.meta.env.VITE_API_URL || "/api").replace(/\/+$/, "")}/routes/estimate`;

const startIcon = L.divIcon({
  className: "route-map-pin route-map-pin-start",
  iconSize: [28, 38],
  iconAnchor: [14, 36],
  html: '<span class="route-map-pin-shape"></span>',
});

const endIcon = L.divIcon({
  className: "route-map-pin route-map-pin-end",
  iconSize: [28, 38],
  iconAnchor: [14, 36],
  html: '<span class="route-map-pin-shape"></span>',
});

function normalizePlace(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function getLocation(value, currentPosition) {
  if (normalizePlace(value) === "position actuelle") return currentPosition;

  const place = Object.keys(placeCoordinates).find(
    (name) => normalizePlace(name) === normalizePlace(value),
  );
  return place ? placeCoordinates[place] : null;
}

function formatDistance(distanceMeters) {
  if (distanceMeters < 1000) return `${Math.round(distanceMeters)} m`;

  const kilometers = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 })
    .format(distanceMeters / 1000);
  return `${kilometers} km`;
}

function formatDuration(durationSeconds) {
  const totalMinutes = Math.max(1, Math.round(durationSeconds / 60));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours && minutes) return `${hours} h ${minutes} min`;
  if (hours) return `${hours} h`;
  return `${totalMinutes} min`;
}

function MapBehavior({ start, end, routeLabel, onRouteStatus, onRouteMetrics }) {
  const map = useMap();

  useEffect(() => {
    if (start && end) {
      map.fitBounds([start, end], { padding: [48, 48], maxZoom: 14 });
    } else if (start || end) {
      map.setView(start || end, 14);
    } else {
      map.setView(initialCenter, 12);
    }
  }, [end, map, start]);

  const [route, setRoute] = useState(null);
  const routeKey = start && end
    ? `${start[0]},${start[1]}-${end[0]},${end[1]}`
    : null;

  useEffect(() => {
    if (!start || !end) {
      onRouteStatus({ status: null });
      onRouteMetrics(null);
      return undefined;
    }

    const controller = new AbortController();
    onRouteStatus({ status: "loading" });
    onRouteMetrics(null);

    async function fetchRoute() {
      try {
        const response = await fetch(routeEstimateUrl, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            origin: { latitude: start[0], longitude: start[1] },
            destination: { latitude: end[0], longitude: end[1] },
          }),
          signal: controller.signal,
        });

        if (!response.ok) {
          const errorResult = await response.json().catch(() => null);
          throw new Error(
            typeof errorResult?.message === "string"
              ? errorResult.message
              : "Le service d’itinéraire est indisponible.",
          );
        }

        const result = await response.json();
        const routeCoordinates = result.coordinates;
        if (
          !Array.isArray(routeCoordinates)
          || routeCoordinates.length === 0
          || routeCoordinates.some(
            (coordinate) => !Array.isArray(coordinate)
              || coordinate.length !== 2
              || !coordinate.every(Number.isFinite),
          )
          || !Number.isFinite(result.distanceMeters)
          || !Number.isFinite(result.durationSeconds)
        ) {
          throw new Error("Le service d’itinéraire a renvoyé une réponse invalide.");
        }

        setRoute({
          key: routeKey,
          coordinates: routeCoordinates,
        });
        onRouteStatus({
          status: "ready",
          distanceMeters: result.distanceMeters,
          durationSeconds: result.durationSeconds,
        });
        onRouteMetrics({
          distance: formatDistance(result.distanceMeters),
          duration: formatDuration(result.durationSeconds),
        });
      } catch (error) {
        if (error.name === "AbortError") return;
        onRouteStatus({
          status: "error",
          message: error instanceof TypeError
            ? "Impossible de joindre le service d’estimation d’itinéraire."
            : error.message,
        });
        onRouteMetrics(null);
      }
    }

    fetchRoute();
    return () => controller.abort();
  }, [end, onRouteMetrics, onRouteStatus, routeKey, start]);

  const visibleRoute = route?.key === routeKey ? route : null;
  return visibleRoute?.coordinates.length > 0 ? (
    <Polyline positions={visibleRoute.coordinates} pathOptions={{ color: "#f5a900", weight: 5, opacity: 0.9 }}>
      {routeLabel && (
        <Tooltip
          permanent
          direction="top"
          position={visibleRoute.coordinates[0]}
          className="route-line-metrics"
        >
          {routeLabel}
        </Tooltip>
      )}
    </Polyline>
  ) : null;
}

export function MapIllustration({
  departure,
  destination,
  currentPosition,
  onRouteMetrics,
}) {
  const start = getLocation(departure, currentPosition);
  const end = getLocation(destination, currentPosition);
  const [routeSummary, setRouteSummary] = useState({ status: null });
  const [mapView, setMapView] = useState("satellite");
  const routeLabel = departure.trim() || destination.trim()
    ? `${departure.trim() || "Départ"} → ${destination.trim() || "Destination"}`
    : "Antananarivo";
  const hasUnresolvedLocation = (departure.trim() && !start) || (destination.trim() && !end);
  const statusNote = hasUnresolvedLocation
    ? "Choisissez un lieu suggéré pour afficher son emplacement"
    : routeSummary.status === "loading"
      ? "Calcul de l’itinéraire..."
      : routeSummary.status === "error"
        ? routeSummary.message
        : routeSummary.status === "ready"
          ? `Estimation avec le trafic actuel • ${formatDistance(routeSummary.distanceMeters)} • ~${formatDuration(routeSummary.durationSeconds)}`
          : "Choisissez un départ et une destination";
  const routeLineLabel = routeSummary.status === "ready"
    ? `${formatDistance(routeSummary.distanceMeters)} • ~${formatDuration(routeSummary.durationSeconds)} • trafic actuel`
    : null;

  return (
    <div
      className="map-illustration"
      role="region"
      aria-label="Carte interactive d'Antananarivo"
    >
      <MapContainer
        className="map-leaflet"
        center={initialCenter}
        zoom={12}
        scrollWheelZoom
        zoomControl={false}
      >
        {mapView === "satellite" ? (
          <TileLayer
            attribution="Imagery © Esri, Maxar, Earthstar Geographics, and the GIS User Community"
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          />
        ) : (
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        )}
        <MapBehavior
          start={start}
          end={end}
          routeLabel={routeLineLabel}
          onRouteStatus={setRouteSummary}
          onRouteMetrics={onRouteMetrics}
        />
        {start && <Marker position={start} icon={startIcon}><Tooltip>Départ : {departure}</Tooltip></Marker>}
        {end && <Marker position={end} icon={endIcon}><Tooltip>Destination : {destination}</Tooltip></Marker>}
      </MapContainer>
      <button
        type="button"
        className="map-layer-toggle"
        aria-label={mapView === "satellite" ? "Passer à la carte routière" : "Passer à la vue satellite"}
        onClick={() => setMapView((currentView) => currentView === "satellite" ? "street" : "satellite")}
      >
        {mapView === "satellite" ? "Plan" : "Satellite"}
      </button>
      <span className="map-city">{routeLabel}</span>
      <span
        className={`map-status-note${routeSummary.status === "error" ? " map-status-note-error" : ""}`}
        role={routeSummary.status === "error" ? "alert" : "status"}
      >
        {statusNote}
      </span>
    </div>
  );
}
