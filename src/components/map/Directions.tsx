import { useMap, useMapsLibrary } from '@vis.gl/react-google-maps';
import { useState, useEffect, useRef } from 'react';
import { apiLogger } from '../../services/apiLogger';

interface DirectionsProps {
  origin: google.maps.LatLngLiteral;
  destination: google.maps.LatLngLiteral | null;
  onRouteCalculated?: (result: google.maps.DirectionsResult) => void;
}

export const Directions = ({ origin, destination, onRouteCalculated }: DirectionsProps) => {
  const map = useMap();
  const routesLibrary = useMapsLibrary('routes');
  const [directionsService, setDirectionsService] = useState<google.maps.DirectionsService>();
  const [directionsRenderer, setDirectionsRenderer] = useState<google.maps.DirectionsRenderer>();
  const prevDestination = useRef<google.maps.LatLngLiteral | null>(null);

  useEffect(() => {
    if (!routesLibrary || !map) return;
    setDirectionsService(new routesLibrary.DirectionsService());
    setDirectionsRenderer(new routesLibrary.DirectionsRenderer({ map }));
  }, [routesLibrary, map]);

  useEffect(() => {
    if (!directionsService || !directionsRenderer) return;

    if (!destination) {
      // Only log & clear if we previously had a destination
      if (prevDestination.current) {
        directionsRenderer.setMap(null);
        apiLogger.directionsCleared();
      }
      prevDestination.current = null;
      return;
    }

    prevDestination.current = destination;
    directionsRenderer.setMap(map);

    apiLogger.directionsRequested(origin, destination);

    directionsService.route({
      origin,
      destination,
      travelMode: google.maps.TravelMode.DRIVING,
      provideRouteAlternatives: true,
    })
      .then((response) => {
        directionsRenderer.setDirections(response);
        const leg = response.routes[0]?.legs[0];
        apiLogger.directionsResult(
          response.routes.length,
          leg?.distance?.text,
          leg?.duration?.text,
        );
        if (onRouteCalculated) {
          onRouteCalculated(response);
        }
      })
      .catch((e) => {
        apiLogger.directionsError(e);
      });

  }, [directionsService, directionsRenderer, origin, destination, map, onRouteCalculated]);

  return null;
};
