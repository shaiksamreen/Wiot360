import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

import vehiclesData from '../data/vehicles.json';
import { getStatusIcon } from '../utils/getStatusIcon';
import VehicleHistory from './VehicleHistory';

const VehicleMap = () => {
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  useEffect(() => {
    setVehicles(vehiclesData);
  }, []);

  if (selectedVehicle) {
    return <VehicleHistory vehicle={selectedVehicle} onBack={() => setSelectedVehicle(null)} />;
  }

  return (
    <MapContainer center={[25.276987, 55.296249]} zoom={12} style={{ height: '100vh', width: '100%' }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {vehicles.map((vehicle) => (
        <Marker
          key={vehicle.id}
          position={[vehicle.location.lat, vehicle.location.lng]}
          icon={getStatusIcon(vehicle.status)}
        >
          <Tooltip>{vehicle.name || vehicle.plate}</Tooltip>
          <Popup>
            <div>
              <h4>{vehicle.name}</h4>
              <p><strong>Plate:</strong> {vehicle.plate}</p>
              <p><strong>Status:</strong> {vehicle.status}</p>
              <p><strong>Last Updated:</strong> {new Date(vehicle.lastUpdated).toLocaleString()}</p>
              <button onClick={() => setSelectedVehicle(vehicle)}>View History</button>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default VehicleMap;
