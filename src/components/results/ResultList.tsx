import type { ServiceProvider } from '../../types/api';
import { useI18n } from '../../i18n/I18nContext';
import searchCriteriaData from '../../data/search-criteria.json';

const serviceTypes = searchCriteriaData.serviceTypes;

// Helper to get localized label
const getServiceLabel = (type: string, locale: string) => {
  const found = serviceTypes.find(s => s.id === type) ||
    serviceTypes.flatMap(s => s.children || []).find(c => c.id === type);
  if (found && found.labels) {
    return (found.labels as any)[locale] || found.labels.en;
  }
  return type.replace(/_/g, ' ');
};

interface ResultListProps {
  results: ServiceProvider[];
  total: number;
  page: number;
  limit: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  selectedId?: string | null;
  onResultClick: (provider: ServiceProvider) => void;
}

const typeIcons: Record<string, string> = {
  repair: '🔧',
  towing: '🚛',
  accident_support: '🚨',
  maintenance: '⚙️',
  inspection: '🔍',
};

const ChevronLeft = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
  </svg>
);

const ChevronRight = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
  </svg>
);

export const ResultList = ({
  results,
  total,
  page,
  limit,
  onPageChange,
  onLimitChange,
  selectedId,
  onResultClick
}: ResultListProps) => {
  const { t, locale } = useI18n();

  if (results.length === 0 && total === 0) {
    return (
      <div className="no-results">
        <div className="no-results-icon">📍</div>
        <div>{t.app.noResults}</div>
      </div>
    );
  }

  const start = total === 0 ? 0 : (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);
  const totalPages = Math.ceil(total / limit);

  return (
    <>
      <div className="result-list">
        {results.map((provider) => (
          <div
            key={provider.id}
            className="result-item"
            onClick={() => onResultClick(provider)}
            style={selectedId === provider.id ? { background: '#e8f0fe' } : undefined}
          >
            <div className={`result-icon ${provider.type}`}>
              {typeIcons[provider.type] || '📍'}
            </div>
            <div className="result-info">
              <div className="result-name">{provider.name}</div>
              <div className="result-meta">
                <span className="result-rating">
                  {provider.rating} ★
                </span>
                <span>·</span>
                <span className="result-type">
                  {getServiceLabel(provider.type, locale)}
                </span>
                {provider.distance != null && (
                  <>
                    <span>·</span>
                    <span className="result-distance">{provider.distance} km</span>
                  </>
                )}
                {provider.duration && (
                  <>
                    <span>·</span>
                    <span className="result-duration">🚗 {provider.duration}</span>
                  </>
                )}
              </div>
              <div className="result-address">{provider.address}</div>
              {provider.phone && (
                <div className="result-phone">📞 {provider.phone}</div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="pagination-footer">
        <div className="rows-per-page">
          <span>{t.results.rowsPerPage}</span>
          <select
            value={limit}
            onChange={(e) => onLimitChange(Number(e.target.value))}
            className="pagination-select"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>

        <div className="pagination-controls">
          <span className="page-info">
            {t.results.pageInfo
              .replace('{start}', start.toString())
              .replace('{end}', end.toString())
              .replace('{total}', total.toString())}
          </span>
          <div className="pagination-buttons">
            <button
              className="pagination-btn"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
            >
              <ChevronLeft />
            </button>
            <button
              className="pagination-btn"
              disabled={page >= totalPages}
              onClick={() => onPageChange(page + 1)}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
