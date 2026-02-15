import { APIProvider, useMapsLibrary, useMap } from '@vis.gl/react-google-maps';
import { MapComponent } from './components/map/MapComponent';
import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { LocationSearch, type SelectedPlace } from './components/map/LocationSearch';
import { FilterSystem } from './components/filters/FilterSystem';
import { getFilterConfig } from './config/filterConfig';
import type { SearchCriteria } from './types/filters';
import { searchService } from './services/SearchService';
import { MapMarkers, CenterMarker } from './components/map/MapMarkers';
import { ResultList } from './components/results/ResultList';
import { ProviderDetail } from './components/results/ProviderDetail';
import { Directions } from './components/map/Directions';
import type { ServiceProvider } from './types/api';
import { I18nProvider, useI18n } from './i18n/I18nContext';
import { localeNames, type Locale } from './i18n/translations';
import { apiLogger } from './services/apiLogger';
import searchCriteriaData from './data/search-criteria.json';
import './index.css';

const STORAGE_KEY = 'GOOGLE_MAPS_API_KEY';

function getInitialApiKey(): string {
  return (
    import.meta.env.VITE_GOOGLE_MAPS_API_KEY ||
    localStorage.getItem(STORAGE_KEY) ||
    ''
  );
}

// ... helper components (ChevronLeft, SettingsIcon, etc.) unchanged ...

const ChevronLeft = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
    <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
  </svg>
);
const SettingsIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z" />
  </svg>
);
const KeyIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M12.65 10C11.83 7.67 9.61 6 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c2.61 0 4.83-1.67 5.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
  </svg>
);
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
  </svg>
);

/* ─── API Key Setup Screen ─── */
function ApiKeySetup({ onSubmit }: { onSubmit: (key: string) => void }) {
  const [input, setInput] = useState('');
  const { t, locale, setLocale } = useI18n();

  return (
    <div className="setup-screen">
      <div className="setup-card">
        <div className="setup-icon">🗺️</div>
        <h1>{t.app.title}</h1>
        <p>
          {t.app.enterApiKey}
          <br />
          <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noreferrer">
            {t.app.getApiKey}
          </a>
        </p>
        <input
          className="setup-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="AIzaSy…"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && input.trim()) onSubmit(input.trim());
          }}
        />
        <button className="setup-btn" disabled={!input.trim()} onClick={() => onSubmit(input.trim())}>
          {t.app.launchMap}
        </button>
        <div className="setup-footer">{t.app.apiKeyStoredLocally}</div>
        <div className="setup-lang">
          {(Object.keys(localeNames) as Locale[]).map((loc) => (
            <button key={loc} className={locale === loc ? 'active' : ''} onClick={() => setLocale(loc)}>
              {localeNames[loc]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Main App Content (handles API key + wraps APIProvider) ─── */
function AppContent() {
  const { locale } = useI18n();
  const [apiKey, setApiKey] = useState(getInitialApiKey);

  if (!apiKey) {
    return <ApiKeySetup onSubmit={setApiKey} />;
  }

  // language={locale} ensures ALL Maps API responses (Geocoding, Places, etc.) use the selected locale
  return (
    <APIProvider apiKey={apiKey} onLoad={() => console.log('Maps API loaded')} language={locale}>
      <MapApp />
    </APIProvider>
  );
}

/* ─── MapApp: lives INSIDE APIProvider so useMapsLibrary works ─── */
function MapApp() {
  const { t, locale, setLocale } = useI18n();
  /* ── State ── */
  const [searchSource, setSearchSource] = useState<'internal' | 'google'>('internal');
  const filterConfig = useMemo(() => getFilterConfig(t.filters, locale, searchSource), [t, locale, searchSource]);
  const map = useMap();

  /* ── Google Places Service ── */
  const placesLib = useMapsLibrary('places');
  const [placesService, setPlacesService] = useState<google.maps.places.PlacesService | null>(null);

  useEffect(() => {
    if (placesLib && map) {
      setPlacesService(new placesLib.PlacesService(map));
    }
  }, [placesLib, map]);

  // Fallback center (used until geocoding resolves the configured address)
  const FALLBACK_CENTER: google.maps.LatLngLiteral = { lat: 35.6895, lng: 139.6917 };

  const [center, setCenter] = useState<google.maps.LatLngLiteral>(FALLBACK_CENTER);
  const [zoom, setZoom] = useState(13);

  /* ── State ── */
  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria>({ page: 1, limit: 10 });
  const [searchResults, setSearchResults] = useState<ServiceProvider[]>([]);
  const [totalResults, setTotalResults] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  const [isFilterDirty, setIsFilterDirty] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<ServiceProvider | null>(null);

  const [routeInfo, setRouteInfo] = useState<{ distance: string; duration: string } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoadingAddress, setIsLoadingAddress] = useState(false);
  const [centerAddress, setCenterAddress] = useState('');
  const searchKeyRef = useRef(0);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const initialGeocoded = useRef(false);
  const [showRoute, setShowRoute] = useState(false);

  // Sidebar resizing
  const [sidebarWidth, setSidebarWidth] = useState(400);
  const [isResizing, setIsResizing] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const initialCenterSet = useRef(false);

  /* ── Geocoding (inside APIProvider so useMapsLibrary works) ── */
  const geocodingLib = useMapsLibrary('geocoding');
  const geocoder = useMemo(() => geocodingLib ? new geocodingLib.Geocoder() : null, [geocodingLib]);

  // Strip country from formatted_address using address_components
  const stripCountry = (result: google.maps.GeocoderResult): string => {
    const countryComp = result.address_components.find(c => c.types.includes('country'));
    if (!countryComp) return result.formatted_address;
    const countryLong = countryComp.long_name.trim();
    const countryShort = countryComp.short_name.trim();
    const addr = result.formatted_address;
    // Detect separator: Japanese uses 「、」, others use ","
    const sep = addr.includes('、') ? '、' : ',';
    const parts = addr.split(sep).map(p => p.trim()).filter(Boolean);
    const filtered = parts.filter(p => p !== countryLong && p !== countryShort);
    return filtered.join(sep === '、' ? '、' : ', ');
  };

  // Reverse-geocode: lat/lng → address
  const fetchAddress = useCallback((latLng: google.maps.LatLngLiteral) => {
    if (!geocoder) return;
    setIsLoadingAddress(true);
    apiLogger.geocodeRequested(latLng, locale);
    geocoder.geocode({ location: latLng, language: locale }, (results, status) => {
      setIsLoadingAddress(false);
      if (status === 'OK' && results && results[0]) {
        const addr = stripCountry(results[0]);
        setCenterAddress(addr);
        apiLogger.geocodeResult(addr);
      } else {
        console.error('Geocoder failed:', status);
        apiLogger.geocodeError(String(status));
        setCenterAddress('—');
      }
    });
  }, [geocoder, locale]);

  // On startup: forward-geocode the configured address string to get coordinates
  useEffect(() => {
    if (!geocoder || initialGeocoded.current) return;
    const configAddress = searchCriteriaData.defaultCenter;
    if (typeof configAddress === 'string' && configAddress.trim()) {
      initialGeocoded.current = true;
      setIsLoadingAddress(true);
      apiLogger.geocodeRequested({ lat: 0, lng: 0 }, locale);
      geocoder.geocode({ address: configAddress, language: locale }, (results, status) => {
        setIsLoadingAddress(false);
        if (status === 'OK' && results && results[0] && results[0].geometry) {
          const loc = results[0].geometry.location;
          const newCenter = { lat: loc.lat(), lng: loc.lng() };
          setCenter(newCenter);
          const addr = stripCountry(results[0]);
          setCenterAddress(addr);
          apiLogger.geocodeResult(addr);
        } else {
          console.error('Initial geocode failed:', status);
          apiLogger.geocodeError(String(status));
        }
      });
    }
  }, [geocoder, locale]);

  // Re-fetch address when locale changes (after initial load)
  useEffect(() => {
    if (geocoder && center && initialGeocoded.current) {
      fetchAddress(center);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  // Auto-expand sidebar when center changes (skip initial load)
  useEffect(() => {
    if (initialCenterSet.current) {
      if (!sidebarOpen) setSidebarOpen(true);
    } else {
      initialCenterSet.current = true;
    }
  }, [center]);

  // Sidebar resize handlers
  const startResizing = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  }, []);

  const stopResizing = useCallback(() => {
    setIsResizing(false);
  }, []);

  const resize = useCallback((mouseMoveEvent: MouseEvent) => {
    if (isResizing && sidebarRef.current) {
      const newWidth = mouseMoveEvent.clientX - sidebarRef.current.getBoundingClientRect().left;
      if (newWidth > 280 && newWidth < 800) {
        setSidebarWidth(newWidth);
      }
    }
  }, [isResizing]);

  useEffect(() => {
    if (isResizing) {
      window.addEventListener("mousemove", resize);
      window.addEventListener("mouseup", stopResizing);
    }
    return () => {
      window.removeEventListener("mousemove", resize);
      window.removeEventListener("mouseup", stopResizing);
    };
  }, [isResizing, resize, stopResizing]);

  const handleMarkerClick = (provider: ServiceProvider) => {
    setSelectedProvider(provider);
    setShowRoute(false);
    setRouteInfo(null);
    if (!sidebarOpen) setSidebarOpen(true);
    // Fit map to show center + selected marker
    if (map) {
      const bounds = new google.maps.LatLngBounds();
      bounds.extend(center);
      bounds.extend(provider.location);
      map.fitBounds(bounds, { top: 50, right: 50, bottom: 50, left: 50 });
    }
  };

  const handleBackToResults = () => {
    setSelectedProvider(null);
    setShowRoute(false);
    setRouteInfo(null);
    // Fit map to show center + all result markers
    if (map && searchResults.length > 0) {
      const bounds = new google.maps.LatLngBounds();
      bounds.extend(center);
      searchResults.forEach(r => bounds.extend(r.location));
      map.fitBounds(bounds, { top: 50, right: 50, bottom: 50, left: 50 });
    }
  };

  const handleGetRoute = () => {
    if (!selectedProvider) return;
    setShowRoute(true);
  };

  const handlePlaceSelect = (place: SelectedPlace) => {
    const newCenter = place.location;
    setCenter(newCenter);
    setZoom(14);
    setIsFilterDirty(true);
    // Use the Maps API to fetch the localized address
    fetchAddress(newCenter);
  };

  const handleMapClick = (latLng: google.maps.LatLngLiteral) => {
    setSelectedProvider(null);
    setCenter(latLng);
    setIsFilterDirty(true);
    fetchAddress(latLng);
  };

  const handleCenterDrag = (newCenter: google.maps.LatLngLiteral) => {
    setCenter(newCenter);
    setIsFilterDirty(true);
    fetchAddress(newCenter);
  };

  const handleRouteCalculated = useCallback((result: google.maps.DirectionsResult) => {
    const leg = result.routes[0]?.legs[0];
    if (leg) {
      setRouteInfo({
        distance: leg.distance?.text || '',
        duration: leg.duration?.text || '',
      });
    }
  }, []);

  const performSearch = useCallback((c?: google.maps.LatLngLiteral, criteriaOverride?: SearchCriteria) => {
    const criteria = criteriaOverride || searchCriteria;
    const searchCenter = c ?? center;

    setIsSearching(true);
    setIsFilterDirty(false);
    setSelectedProvider(null);
    setRouteInfo(null);
    setSearchResults([]); // clear previous results

    if (searchSource === 'google') {
      if (!placesService) {
        setIsSearching(false);
        return;
      }

      const request: google.maps.places.PlaceSearchRequest = {
        location: searchCenter,
        radius: (criteria.radius || 10) * 1000,
        keyword: criteria.name || undefined,
      };

      placesService.nearbySearch(request, (results, status) => {
        setIsSearching(false);
        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
          const mapped: ServiceProvider[] = results.map(p => ({
            id: p.place_id || Math.random().toString(),
            name: p.name || 'Unknown',
            contactType: 'merchant',
            type: p.types?.[0] || 'Unknown',
            tags: p.types || [],
            services: [],
            rating: p.rating || 0,
            location: p.geometry?.location ? { lat: p.geometry.location.lat(), lng: p.geometry.location.lng() } : searchCenter,
            address: p.vicinity || p.formatted_address || '',
            phone: '',
            distance: 0,
            hours: p.opening_hours?.isOpen() ? 'Open' : 'Closed'
          }));
          setSearchResults(mapped);
          setTotalResults(mapped.length);

          if (map && mapped.length > 0) {
            const bounds = new google.maps.LatLngBounds();
            bounds.extend(searchCenter);
            mapped.forEach(r => bounds.extend(r.location));
            map.fitBounds(bounds, { top: 50, right: 50, bottom: 50, left: 50 });
          }
        } else {
          setTotalResults(0);
        }
      });
    } else {
      // Internal Search
      searchService.search(searchCenter, criteria).then(response => {
        setIsSearching(false);
        setSearchResults(response.results);
        setTotalResults(response.total);
        if (map && response.results.length > 0) {
          const bounds = new google.maps.LatLngBounds();
          bounds.extend(searchCenter);
          response.results.forEach(r => bounds.extend(r.location));
          map.fitBounds(bounds, { top: 50, right: 50, bottom: 50, left: 50 });
        }
      }).catch(e => {
        console.error(e);
        setIsSearching(false);
      });
    }
  }, [center, searchCriteria, map, searchSource, placesService]);

  const handleFilterChange = (criteria: SearchCriteria) => {
    setSearchCriteria({ ...criteria, page: 1 });
    setIsFilterDirty(true);
  };

  const handlePageChange = (newPage: number) => {
    const newCriteria = { ...searchCriteria, page: newPage };
    setSearchCriteria(newCriteria);
    performSearch(undefined, newCriteria);
  };

  const handleLimitChange = (newLimit: number) => {
    const newCriteria = { ...searchCriteria, limit: newLimit, page: 1 };
    setSearchCriteria(newCriteria);
    performSearch(undefined, newCriteria);
  };

  return (
    <div className={`app-container ${isResizing ? 'resizing' : ''}`} style={{ '--sidebar-width': `${sidebarWidth}px` } as React.CSSProperties}>
      <div
        className={`sidebar ${sidebarOpen ? 'open' : 'collapsed'}`}
        ref={sidebarRef}
      >
        <div className="sidebar-resizer" onMouseDown={startResizing}></div>
        <div className="sidebar-inner">
          <div className="sidebar-header">
            <h1>{t.app.title}</h1>
            <button
              className="icon-btn"
              title={t.app.settings}
              onClick={() => setSettingsOpen(!settingsOpen)}
              style={settingsOpen ? { background: '#f1f3f4' } : undefined}
            >
              <SettingsIcon />
            </button>
          </div>

          {settingsOpen && (
            <div className="settings-panel">
              <div className="settings-row">
                <span className="settings-label">{t.app.language}</span>
                <select
                  className="settings-select"
                  value={locale}
                  onChange={(e) => setLocale(e.target.value as Locale)}
                >
                  {(Object.keys(localeNames) as Locale[]).map((loc) => (
                    <option key={loc} value={loc}>
                      {localeNames[loc]}
                    </option>
                  ))}
                </select>
              </div>
              <div className="settings-row">
                <span className="settings-label">{t.app.apiKey}</span>
                <button
                  className="btn-clear"
                  onClick={() => {
                    localStorage.removeItem(STORAGE_KEY);
                    window.location.reload();
                  }}
                >
                  {t.app.clearSavedKey}
                </button>
              </div>
            </div>
          )}

          <div className="sidebar-search-wrapper">
            <div className="sidebar-search-box">
              <div className="sidebar-search-icon"><SearchIcon /></div>
              <div className="sidebar-search-field">
                <LocationSearch key={searchKeyRef.current} onPlaceSelect={handlePlaceSelect} placeholder={t.app.searchPlaceholder} />
              </div>
            </div>
          </div>

          <div className="sidebar-center-panel">
            <div className="sidebar-center-header">
              <svg className="sidebar-center-pin" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              <span className="sidebar-center-label">{t.app.center}</span>
              <span className="sidebar-center-coords">
                {center.lat.toFixed(6)}, {center.lng.toFixed(6)}
              </span>
            </div>
            <div className="sidebar-center-address">
              {isLoadingAddress ? t.app.loadingAddress : centerAddress || '—'}
            </div>
            <div className="sidebar-center-tip">{t.app.clickOrDragToSet}</div>
          </div>

          {selectedProvider ? (
            <ProviderDetail
              provider={selectedProvider}
              routeInfo={routeInfo}
              isCalculating={showRoute && !routeInfo}
              onBack={handleBackToResults}
              onGetRoute={handleGetRoute}
            />
          ) : (
            <>
              <div className="source-selector">
                <button
                  className={`source-option ${searchSource === 'internal' ? 'active' : ''}`}
                  onClick={() => {
                    setSearchSource('internal');
                    setSearchResults([]); // clear results on switch
                  }}
                >
                  {t.filters.internalData}
                </button>
                <button
                  className={`source-option ${searchSource === 'google' ? 'active' : ''}`}
                  onClick={() => {
                    setSearchSource('google');
                    setSearchResults([]); // clear results on switch
                  }}
                >
                  {t.filters.mapServiceData}
                </button>
              </div>

              <FilterSystem
                config={filterConfig}
                onFilterChange={handleFilterChange}
              />

              <div className="search-action">
                <button
                  className="btn-search"
                  onClick={() => performSearch()}
                  disabled={isSearching}
                >
                  {isSearching
                    ? t.app.searching
                    : isFilterDirty
                      ? t.app.searchConditionsChanged
                      : t.app.searchThisArea}
                </button>
              </div>

              <ResultList
                results={searchResults}
                total={totalResults}
                page={searchCriteria.page || 1}
                limit={searchCriteria.limit || 10}
                onPageChange={handlePageChange}
                onLimitChange={handleLimitChange}
                selectedId={undefined}
                onResultClick={handleMarkerClick}
              />
            </>
          )}
        </div>
      </div>

      <button
        className={`sidebar-toggle ${sidebarOpen ? 'open' : 'closed'}`}
        onClick={() => setSidebarOpen((v) => !v)}
        title={sidebarOpen ? 'Collapse' : 'Expand'}
      >
        <ChevronLeft />
      </button>

      <div className={`floating-header-wrapper ${sidebarOpen ? 'hidden' : ''}`}>
        <div className="floating-search">
          <div className="floating-search-icon"><SearchIcon /></div>
          <div className="floating-search-input">
            <LocationSearch key={`float-${searchKeyRef.current}`} onPlaceSelect={handlePlaceSelect} placeholder={t.app.searchPlaceholder} />
          </div>
        </div>

        <div className="floating-address-panel">
          <div className="center-info-row">
            <div className="center-coords">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              {center.lat.toFixed(6)}, {center.lng.toFixed(6)}
            </div>
          </div>
          <div className="center-address">
            {isLoadingAddress ? t.app.loadingAddress : centerAddress || '—'}
          </div>
        </div>
      </div>

      <div className="map-container">
        <MapComponent
          center={center}
          zoom={zoom}
          onCameraChanged={(ev) => {
            setZoom(ev.detail.zoom);
          }}
          onMapClick={handleMapClick}
        >
          <CenterMarker position={center} onDragEnd={handleCenterDrag} />
          <MapMarkers results={searchResults} onMarkerClick={handleMarkerClick} />
          <Directions
            origin={center}
            destination={showRoute && selectedProvider ? selectedProvider.location : null}
            onRouteCalculated={handleRouteCalculated}
          />
        </MapComponent>
      </div>
    </div>
  );
}

/* ─── Root ─── */
function App() {
  return (
    <I18nProvider>
      <AppContent />
    </I18nProvider>
  );
}

export default App;
