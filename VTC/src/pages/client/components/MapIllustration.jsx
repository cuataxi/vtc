import { Icon } from "./Icons";

export function MapIllustration({
  departure,
  destination,
  panOffset,
  isDragging,
  onInteractionStart,
  onInteractionMove,
  onInteractionEnd,
  onWheelInteract,
}) {
  const hasRoute = departure.trim() || destination.trim();
  const routeLabel = hasRoute
    ? `${departure.trim() || "Départ"} → ${destination.trim() || "Destination"}`
    : "Antananarivo";

  return (
    <div
      className={`map-illustration ${isDragging ? "dragging" : ""}`}
      role="region"
      aria-label="Carte interactive d'Antananarivo"
      onPointerDown={onInteractionStart}
      onPointerMove={onInteractionMove}
      onPointerUp={onInteractionEnd}
      onPointerCancel={onInteractionEnd}
      onPointerLeave={onInteractionEnd}
      onWheel={onWheelInteract}
    >
      <div
        className="map-canvas"
        style={{ transform: `translate(${panOffset.x}px, ${panOffset.y}px)` }}
      >
        <svg viewBox="0 0 800 390" preserveAspectRatio="xMidYMid slice" className="map-svg">
          <rect width="800" height="390" fill="#edf0f2"/>
          <g fill="#dcebdc"><path d="M0 0h120l-25 80H0z"/><path d="M610 0h110l80 65v55H680z"/><path d="M50 260h95l50 130H0z"/><path d="M670 245h130v145H720z"/></g>
          <g stroke="#fff" strokeWidth="4" fill="none"><path d="M-20 50 220 390M30 -20 280 390M150 -20 390 390M270 -20 510 390M390 -20 630 390M510 -20 750 390M650 -20 850 270"/><path d="M-20 100 800 260M-20 170 800 30M-20 235 800 95M-20 310 800 170M-20 375 800 235"/></g>
          <path d="M-20 270Q100 240 190 200T380 210T560 165T820 70" fill="none" stroke="#fff" strokeWidth="10"/><path d="M-20 270Q100 240 190 200T380 210T560 165T820 70" fill="none" stroke="#f5a900" strokeWidth="4"/>
        </svg>
        <span className="map-marker map-marker-start"><Icon name="pin" size={24}/></span>
        <span className="map-marker map-marker-end"><Icon name="pin" size={26}/></span>
      </div>
      <span className="map-city">{routeLabel}</span>
      <span className="map-status-note">Glissez sur la carte pour explorer - itinéraire indicatif</span>
    </div>
  );
}
