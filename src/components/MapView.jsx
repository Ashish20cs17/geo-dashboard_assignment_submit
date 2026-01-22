import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { defaultIcon, activeIcon } from "../utils/mapIcons";

const MapView = ({ data, selectedId, onSelect }) => {
  return (
    <MapContainer center={[20, 78]} zoom={5} style={{ height: 520 }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {data.map(item => (
        <Marker
          key={item.id}
          position={[item.latitude, item.longitude]}
          icon={item.id === selectedId ? activeIcon : defaultIcon}
          eventHandlers={{
            click: () => onSelect(item.id)
          }}
        >
          <Popup>
            <strong>{item.projectName}</strong><br />
            {item.status}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default MapView;
