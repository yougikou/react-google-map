import { Map, useMap } from '@vis.gl/react-google-maps';
import type { MapCameraChangedEvent, MapMouseEvent } from '@vis.gl/react-google-maps';
import { useRef, useEffect } from 'react';
import { apiLogger } from '../../services/apiLogger';

interface MapComponentProps {
  center: google.maps.LatLngLiteral;
  zoom: number;
  onCameraChanged: (ev: MapCameraChangedEvent) => void;
  onMapClick?: (position: google.maps.LatLngLiteral) => void;
  children?: React.ReactNode;
}

/**
 * Helper to sync map camera with React props
 * This allows the map to be "uncontrolled" for user interactions (panning),
 * but "controlled" when the app explicitly updates center/zoom (e.g. search result).
 */
const CameraControl = ({ center, zoom }: { center: google.maps.LatLngLiteral; zoom: number }) => {
  const map = useMap();
  const prevCenter = useRef(center);
  const prevZoom = useRef(zoom);

  useEffect(() => {
    if (!map) return;

    // Only pan if center actually changed in props
    if (center.lat !== prevCenter.current.lat || center.lng !== prevCenter.current.lng) {
      map.panTo(center);
      prevCenter.current = center;
    }

    // Only zoom if zoom actually changed
    if (zoom !== prevZoom.current) {
      map.setZoom(zoom);
      prevZoom.current = zoom;
    }
  }, [map, center, zoom]);

  return null;
};

export const MapComponent = ({ center, zoom, onCameraChanged, onMapClick, children }: MapComponentProps) => {
  const loggedReady = useRef(false);

  const handleCameraChanged = (ev: MapCameraChangedEvent) => {
    if (!loggedReady.current) {
      apiLogger.mapReady(ev.detail.center, ev.detail.zoom);
      loggedReady.current = true;
    } else {
      apiLogger.cameraChanged(ev.detail.center, ev.detail.zoom);
    }
    onCameraChanged(ev);
  };

  const handleClick = (ev: MapMouseEvent) => {
    if (ev.detail.latLng && onMapClick) {
      onMapClick({ lat: ev.detail.latLng.lat, lng: ev.detail.latLng.lng });
    }
  };

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <Map
        defaultCenter={center}
        defaultZoom={zoom}
        onCameraChanged={handleCameraChanged}
        onClick={handleClick}
        gestureHandling={'greedy'}
        disableDefaultUI={false}
        mapTypeControl={true}
        mapTypeControlOptions={{
          position: 6,   // google.maps.ControlPosition.LEFT_BOTTOM
          style: 1,      // google.maps.MapTypeControlStyle.HORIZONTAL_BAR
        }}
        mapId={'bf51a910020fa25a'}
      >
        <CameraControl center={center} zoom={zoom} />
        {children}
      </Map>
    </div>
  );
};
