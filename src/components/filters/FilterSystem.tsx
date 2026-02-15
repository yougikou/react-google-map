import type { FilterConfig, SearchCriteria } from '../../types/filters';
import { FilterInput } from './FilterInput';
import { useState, useEffect } from 'react';

interface FilterSystemProps {
  config: FilterConfig;
  onFilterChange: (criteria: SearchCriteria) => void;
}

export const FilterSystem = ({ config, onFilterChange }: FilterSystemProps) => {
  // Compute initial defaults synchronously to avoid controlled→uncontrolled switch
  const [filters, setFilters] = useState<SearchCriteria>(() => {
    const defaults: SearchCriteria = {};
    config.sections.forEach((section) => {
      section.filters.forEach((f) => {
        if (f.defaultValue !== undefined) {
          defaults[f.id] = f.defaultValue;
        }
      });
    });
    return defaults;
  });
  const [openSections, setOpenSections] = useState<Record<string, boolean>>(() => {
    const sections: Record<string, boolean> = {};
    config.sections.forEach((section) => {
      sections[section.id] = true;
    });
    return sections;
  });

  // Re-apply defaults when config changes (e.g. locale switch)
  useEffect(() => {
    const defaults: SearchCriteria = {};
    const sections: Record<string, boolean> = {};
    config.sections.forEach((section) => {
      sections[section.id] = true;
      section.filters.forEach((f) => {
        if (f.defaultValue !== undefined) {
          defaults[f.id] = f.defaultValue;
        }
      });
    });
    setOpenSections(sections);
    setFilters((prev) => ({ ...defaults, ...prev }));
  }, [config]);

  const handleInputChange = (id: string, value: any) => {
    const newFilters = { ...filters, [id]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="filter-system">
      {config.sections.map((section) => (
        <div key={section.id} className="filter-section">
          <div
            className="filter-section-header"
            onClick={() => toggleSection(section.id)}
          >
            <h3 className="filter-section-title">{section.title}</h3>
            <span
              className={`filter-section-chevron ${openSections[section.id] ? 'open' : ''}`}
            >
              ▾
            </span>
          </div>
          {openSections[section.id] && (
            <div className="filter-section-body">
              {section.filters.map((f) => (
                <FilterInput
                  key={f.id}
                  filter={f}
                  value={filters[f.id]}
                  onChange={(val) => handleInputChange(f.id, val)}
                />
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
