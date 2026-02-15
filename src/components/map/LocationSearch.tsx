import { useRef, useEffect, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { apiLogger } from '../../services/apiLogger';

export interface SelectedPlace {
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
}

interface LocationSearchProps {
  onPlaceSelect: (place: SelectedPlace) => void;
  placeholder?: string;
}

export const LocationSearch = ({ onPlaceSelect, placeholder }: LocationSearchProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const places = useMapsLibrary('places');
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const callbackRef = useRef(onPlaceSelect);
  callbackRef.current = onPlaceSelect;
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    if (!places || !inputRef.current || autocompleteRef.current) return;

    const autocomplete = new google.maps.places.Autocomplete(inputRef.current, {
      fields: ['name', 'formatted_address', 'geometry.location'],
    });

    apiLogger.autocompleteCreated();

    autocomplete.addListener('place_changed', () => {
      const place = autocomplete.getPlace();

      apiLogger.fetchFieldsCalled(['name', 'formatted_address', 'geometry.location']);

      if (place.geometry?.location) {
        const result: SelectedPlace = {
          displayName: place.name ?? '',
          formattedAddress: place.formatted_address ?? '',
          location: {
            lat: place.geometry.location.lat(),
            lng: place.geometry.location.lng(),
          },
        };
        apiLogger.placeSelected(result.displayName, result.location);
        setInputValue(result.displayName);
        callbackRef.current(result);
      } else {
        apiLogger.fetchFieldsError('No geometry returned for place');
      }
    });

    autocompleteRef.current = autocomplete;
  }, [places]);

  return (
    <input
      ref={inputRef}
      type="text"
      className="gm-search-input"
      placeholder={placeholder ?? 'Search Google Maps'}
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
      autoComplete="off"
    />
  );
};
