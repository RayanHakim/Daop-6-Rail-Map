const DAOP6_CENTER = [-7.7892, 110.3631];
const DEFAULT_ZOOM = 10;

const map = L.map("map", {
  zoomControl: true
}).setView(DAOP6_CENTER, DEFAULT_ZOOM);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

function isValidRoute(route) {
  return (
    route &&
    typeof route.name === "string" &&
    typeof route.color === "string" &&
    Array.isArray(route.stations) &&
    Array.isArray(route.coordinates) &&
    route.stations.length === route.coordinates.length &&
    route.stations.length > 0
  );
}

const stationRegistry = new Set();

(RAIL_ROUTES || []).forEach((route) => {
  if (!isValidRoute(route)) {
    console.warn("Invalid route skipped:", route);
    return;
  }

  // Desain konten popup untuk Jalur/Line Kereta
  const routePopupContent = `
    <div style="line-height: 1.4;">
      <strong style="font-size: 14px; color: ${route.color};">${route.name}</strong><br/>
      <b>Jenis:</b> ${route.type || "-"}<br/>
      <b>Tarif:</b> ${route.fare || "-"}<br/>
      <span style="color: #555; font-size: 11px;">${route.info || ""}</span>
    </div>
  `;

  // Menggambar jalur kereta (polyline)
  L.polyline(route.coordinates, {
    color: route.color,
    weight: 5,
    opacity: 0.9,
    lineJoin: "round"
  })
    .addTo(map)
    .bindPopup(routePopupContent);

  // Menggambar marker stasiun (circleMarker)
  route.stations.forEach((stationName, index) => {
    const coord = route.coordinates[index];
    const dedupeKey = `${stationName}|${coord[0].toFixed(5)}|${coord[1].toFixed(5)}`;

    if (stationRegistry.has(dedupeKey)) {
      return;
    }

    stationRegistry.add(dedupeKey);

    // Desain konten popup untuk Stasiun
    const stationPopupContent = `
      <div style="line-height: 1.4;">
        <strong style="font-size: 14px; color: #111827;">Stasiun ${stationName}</strong><br/>
        <hr style="border: 0; border-top: 1px solid #ddd; margin: 4px 0;"/>
        <b>Layanan:</b> ${route.name}<br/>
        <b>Tarif Flat:</b> ${route.fare || "-"}<br/>
        <span style="color: #666; font-size: 11px;">Daop 6 Yogyakarta</span>
      </div>
    `;

    L.circleMarker(coord, {
      radius: 6,
      color: "#1f2937",
      weight: 1.5,
      fillColor: route.color,
      fillOpacity: 0.95
    })
      .addTo(map)
      .bindPopup(stationPopupContent);
  });
});