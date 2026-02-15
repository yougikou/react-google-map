import type { ServiceProvider } from '../../types/api';
import { useI18n } from '../../i18n/I18nContext';
import searchCriteriaData from '../../data/search-criteria.json';

const serviceTypes = searchCriteriaData.serviceTypes;

const getServiceLabel = (type: string, locale: string) => {
  const found = serviceTypes.find(s => s.id === type) ||
    serviceTypes.flatMap(s => s.children || []).find(c => c.id === type);
  if (found && found.labels) {
    return (found.labels as any)[locale] || found.labels.en;
  }
  return type.replace(/_/g, ' ');
};

const typeIcons: Record<string, string> = {
  repair: '🔧',
  towing: '🚛',
  accident_support: '🚨',
  maintenance: '⚙️',
  inspection: '🔍',
};

interface ProviderDetailProps {
  provider: ServiceProvider;
  routeInfo: { distance: string; duration: string } | null;
  isCalculating: boolean;
  onBack: () => void;
  onGetRoute: () => void;
}

export const ProviderDetail = ({
  provider,
  routeInfo,
  isCalculating,
  onBack,
  onGetRoute,
}: ProviderDetailProps) => {
  const { t, locale } = useI18n();

  return (
    <div className="provider-detail">
      {/* Header with back button */}
      <div className="provider-detail-header">
        <button className="provider-detail-back" onClick={onBack}>
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
          </svg>
        </button>
        <h2 className="provider-detail-title">{provider.name}</h2>
      </div>

      {/* Summary card */}
      <div className="provider-detail-summary">
        <div className="provider-detail-icon-badge">
          <span className="provider-detail-emoji">{typeIcons[provider.type] || '📍'}</span>
        </div>
        <div className="provider-detail-meta">
          <span className="provider-detail-type">{getServiceLabel(provider.type, locale)}</span>
          <span className="provider-detail-rating">
            {'★'.repeat(Math.round(provider.rating))}{'☆'.repeat(5 - Math.round(provider.rating))}
            <span className="provider-detail-rating-num">{provider.rating}</span>
          </span>
        </div>
      </div>

      {/* Info rows */}
      <div className="provider-detail-info">
        <div className="provider-detail-row">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="provider-detail-row-icon">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
          <div>
            <div className="provider-detail-row-label">{t.results.address}</div>
            <div className="provider-detail-row-value">{provider.address}</div>
          </div>
        </div>

        {provider.phone && (
          <div className="provider-detail-row">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="provider-detail-row-icon">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
            </svg>
            <div>
              <div className="provider-detail-row-label">{t.results.phone}</div>
              <div className="provider-detail-row-value">{provider.phone}</div>
            </div>
          </div>
        )}

        {provider.hours && (
          <div className="provider-detail-row">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="provider-detail-row-icon">
              <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
            </svg>
            <div>
              <div className="provider-detail-row-label">Hours</div>
              <div className="provider-detail-row-value">{provider.hours}</div>
            </div>
          </div>
        )}

        {provider.services.length > 0 && (
          <div className="provider-detail-row">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="provider-detail-row-icon">
              <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z" />
            </svg>
            <div>
              <div className="provider-detail-row-label">{t.results.services}</div>
              <div className="provider-detail-services">
                {provider.services.map(s => (
                  <span key={s} className="provider-detail-service-tag">
                    {getServiceLabel(s, locale)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {provider.distance != null && (
          <div className="provider-detail-row">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="provider-detail-row-icon">
              <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
            </svg>
            <div>
              <div className="provider-detail-row-label">{t.results.distance}</div>
              <div className="provider-detail-row-value">{provider.distance} km</div>
            </div>
          </div>
        )}
      </div>

      {/* Get Driving Route button */}
      <div className="provider-detail-actions">
        <button
          className="btn-get-route"
          onClick={onGetRoute}
          disabled={isCalculating || !!routeInfo}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21.71 11.29l-9-9a.9959.9959 0 0 0-1.41 0l-9 9c-.39.39-.39 1.02 0 1.41l9 9c.39.39 1.02.39 1.41 0l9-9c.39-.38.39-1.01 0-1.41zM14 14.5V12h-4v3H8v-4c0-.55.45-1 1-1h5V7.5l3.5 3.5-3.5 3.5z" />
          </svg>
          {isCalculating ? t.results.calculating : t.results.getRoute}
        </button>
      </div>

      {/* Route result */}
      {routeInfo && (
        <div className="provider-detail-route">
          <div className="provider-detail-route-title">{t.results.routeTo} {provider.name}</div>
          <div className="provider-detail-route-stats">
            <div className="provider-detail-route-stat">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
              </svg>
              <span>{t.results.distance}</span>
              <strong>{routeInfo.distance}</strong>
            </div>
            <div className="provider-detail-route-stat">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
              </svg>
              <span>{t.results.duration}</span>
              <strong>{routeInfo.duration}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
