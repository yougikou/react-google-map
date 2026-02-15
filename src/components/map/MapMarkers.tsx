import { AdvancedMarker } from '@vis.gl/react-google-maps';
import type { ServiceProvider } from '../../types/api';
import { apiLogger } from '../../services/apiLogger';

interface CenterMarkerProps {
  position: google.maps.LatLngLiteral;
  onDragEnd: (newPosition: google.maps.LatLngLiteral) => void;
}

/** Draggable red center-point marker */
export const CenterMarker = ({ position, onDragEnd }: CenterMarkerProps) => {
  return (
    <AdvancedMarker
      position={position}
      draggable
      onDragEnd={(e) => {
        if (e.latLng) {
          const newPos = { lat: e.latLng.lat(), lng: e.latLng.lng() };
          apiLogger.centerDragged(newPos);
          onDragEnd(newPos);
        }
      }}
    >
      {/* Custom pin with crosshair style */}
      <div className="center-marker">
        <div className="center-marker-outer">
          <div className="center-marker-inner" />
        </div>
        <div className="center-marker-stem" />
      </div>
    </AdvancedMarker>
  );
};

/* ── Result markers ── */
interface MapMarkersProps {
  results: ServiceProvider[];
  onMarkerClick: (provider: ServiceProvider) => void;
}

export const MapMarkers = ({ results, onMarkerClick }: MapMarkersProps) => {
  return (
    <>
      {results.map((provider) => (
        <AdvancedMarker
          key={provider.id}
          position={provider.location}
          onClick={() => onMarkerClick(provider)}
          title={provider.name}
        >
          <div className="result-marker">
            <span className="result-marker-label">
              {provider.name.charAt(0)}
            </span>
          </div>
        </AdvancedMarker>
      ))}
    </>
  );
};
