import React, { useEffect, useState } from 'react';
import vehiclesData from '../data/vehicles.json';

const VehicleList = () => {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    setVehicles(vehiclesData);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Vehicle List</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={th}>Vehicle Name</th>
            <th style={th}>Plate Number</th>
            <th style={th}>Type</th>
            <th style={th}>Status</th>
            <th style={th}>Last Location</th>
            <th style={th}>Last Updated</th>
          </tr>
        </thead>
        <tbody>
          {vehicles.map((vehicle) => (
            <tr key={vehicle.id}>
              <td style={td}>{vehicle.name}</td>
              <td style={td}>{vehicle.plate}</td>
              <td style={td}>{vehicle.type}</td>
              <td style={td}>
                <span style={{ color: getStatusColor(vehicle.status) }}>
                  {vehicle.status}
                </span>
              </td>
              <td style={td}>{vehicle.lastLocationAddress}</td>
              <td style={td}>
                {new Date(vehicle.lastUpdated).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Styles
const th = { borderBottom: '1px solid #ddd', padding: '8px', textAlign: 'left' };
const td = { padding: '8px', borderBottom: '1px solid #eee' };

const getStatusColor = (status) => {
  if (status === 'online') return 'green';
  if (status === 'offline') return 'gray';
  if (status === 'alert') return 'red';
  return 'black';
};

export default VehicleList;
