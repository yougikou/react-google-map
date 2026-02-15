import { useMap, useMapsLibrary } from '@vis.gl/react-google-maps';
import { useState, useEffect, useRef, useCallback } from 'react';
import { apiLogger } from '../../services/apiLogger';

interface DirectionsProps {
  origin: google.maps.LatLngLiteral;
  destination: google.maps.LatLngLiteral | null;
  onRouteCalculated?: (result: google.maps.DirectionsResult) => void;
}

// Compare two LatLng objects for equality (within small epsilon)
const sameLatLng = (a: google.maps.LatLngLiteral | null, b: google.maps.LatLngLiteral | null): boolean => {
  if (a === b) return true;
  if (!a || !b) return false;
  return Math.abs(a.lat - b.lat) < 1e-8 && Math.abs(a.lng - b.lng) < 1e-8;
};

export const Directions = ({ origin, destination, onRouteCalculated }: DirectionsProps) => {
  const map = useMap();
  const routesLibrary = useMapsLibrary('routes');
  const [directionsService, setDirectionsService] = useState<google.maps.DirectionsService>();
  const [directionsRenderer, setDirectionsRenderer] = useState<google.maps.DirectionsRenderer>();

  // Use refs to avoid triggering the effect when callbacks or origin change
  const onRouteCalculatedRef = useRef(onRouteCalculated);
  onRouteCalculatedRef.current = onRouteCalculated;

  const prevOriginRef = useRef<google.maps.LatLngLiteral | null>(null);
  const prevDestinationRef = useRef<google.maps.LatLngLiteral | null>(null);
  const requestInFlight = useRef(false);

  useEffect(() => {
    if (!routesLibrary || !map) return;
    setDirectionsService(new routesLibrary.DirectionsService());
    setDirectionsRenderer(new routesLibrary.DirectionsRenderer({ map }));
  }, [routesLibrary, map]);

  const requestRoute = useCallback((
    service: google.maps.DirectionsService,
    renderer: google.maps.DirectionsRenderer,
    orig: google.maps.LatLngLiteral,
    dest: google.maps.LatLngLiteral,
  ) => {
    if (requestInFlight.current) return;
    requestInFlight.current = true;

    renderer.setMap(map);
    apiLogger.directionsRequested(orig, dest);

    service.route({
      origin: orig,
      destination: dest,
      travelMode: google.maps.TravelMode.DRIVING,
      provideRouteAlternatives: true,
    })
      .then((response) => {
        requestInFlight.current = false;
        renderer.setDirections(response);
        const leg = response.routes[0]?.legs[0];
        apiLogger.directionsResult(
          response.routes.length,
          leg?.distance?.text,
          leg?.duration?.text,
        );
        onRouteCalculatedRef.current?.(response);
      })
      .catch((e) => {
        requestInFlight.current = false;
        apiLogger.directionsError(e);
      });
  }, [map]);

  useEffect(() => {
    if (!directionsService || !directionsRenderer) return;

    if (!destination) {
      // Clear route if we previously had one
      if (prevDestinationRef.current) {
        directionsRenderer.setMap(null);
        apiLogger.directionsCleared();
      }
      prevOriginRef.current = null;
      prevDestinationRef.current = null;
      return;
    }

    // Skip if origin and destination haven't changed
    if (sameLatLng(prevOriginRef.current, origin) && sameLatLng(prevDestinationRef.current, destination)) {
      return;
    }

    prevOriginRef.current = origin;
    prevDestinationRef.current = destination;

    requestRoute(directionsService, directionsRenderer, origin, destination);

  }, [directionsService, directionsRenderer, origin, destination, requestRoute]);

  return null;
};
