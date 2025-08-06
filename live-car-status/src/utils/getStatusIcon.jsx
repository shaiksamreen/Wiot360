import L from 'leaflet';

export const getStatusIcon = (status) => {
  const iconMap = {
    online: '/markers/marker-green.png',
    offline: '/markers/marker-grey.png',
    alert: '/markers/marker-red.png',
  };

  const iconUrl = iconMap[status] || '/markers/marker-grey.png';

  return new L.Icon({
    iconUrl,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
    shadowSize: [41, 41],
  });
};
