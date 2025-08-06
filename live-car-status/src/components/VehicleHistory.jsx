import React from 'react';
import { MapContainer, TileLayer, Marker, Polyline, Popup } from 'react-leaflet';
import L from 'leaflet';

// Utility: Calculate distance in KM using haversine formula
const haversineDistance = (lat1, lon1, lat2, lon2) => {
  const toRad = (val) => (val * Math.PI) / 180;
  const R = 6371; // km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const VehicleHistory = ({ vehicle, onBack }) => {
  const history = vehicle.history;
  const coordinates = history.map((h) => [h.lat, h.lng]);

  const start = history[0];
  const end = history[history.length - 1];

  // Calculate total distance
  let distance = 0;
  for (let i = 1; i < history.length; i++) {
    const prev = history[i - 1];
    const curr = history[i];
    distance += haversineDistance(prev.lat, prev.lng, curr.lat, curr.lng);
  }

  // Calculate time in hours
  const timeStart = new Date(start.timestamp);
  const timeEnd = new Date(end.timestamp);
  const timeHours = (timeEnd - timeStart) / (1000 * 60 * 60);
  const avgSpeed = timeHours > 0 ? distance / timeHours : 0;

  const startIcon = new L.Icon({
    iconUrl: 'https://maps.google.com/mapfiles/ms/icons/green-dot.png',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
  });

  const endIcon = new L.Icon({
    iconUrl: 'https://maps.google.com/mapfiles/ms/icons/red-dot.png',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
  });

  return (
    <div style={{ height: '100vh' }}>
      <button onClick={onBack} style={{ position: 'absolute', top: 10, left: 10, zIndex: 1000 }}>
        ← Back to Map
      </button>

      <MapContainer
        center={[vehicle.location.lat, vehicle.location.lng]}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* Route line */}
        <Polyline positions={coordinates} color="blue" />

        {/* Start marker */}
        <Marker position={[start.lat, start.lng]} icon={startIcon}>
          <Popup>Start: {new Date(start.timestamp).toLocaleTimeString()}</Popup>
        </Marker>

        {/* End marker */}
        <Marker position={[end.lat, end.lng]} icon={endIcon}>
          <Popup>End: {new Date(end.timestamp).toLocaleTimeString()}</Popup>
        </Marker>
      </MapContainer>

      <div style={{ position: 'absolute', bottom: 20, left: 10, zIndex: 1000,
          background: '#fff',
          padding: 12,
          borderRadius: 6,
          boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
          fontSize: '14px', }}>
        <strong>Distance:</strong> {distance.toFixed(2)} km<br />
        <strong>Avg Speed:</strong> {avgSpeed.toFixed(2)} km/h
      </div>
    </div>
  );
};

export default VehicleHistory;
