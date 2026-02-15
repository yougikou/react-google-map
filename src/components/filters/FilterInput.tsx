import type { FilterDefinition, TreeNode } from '../../types/filters';
import { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { createPortal } from 'react-dom';

interface FilterInputProps {
  filter: FilterDefinition;
  value: any;
  onChange: (value: any) => void;
}

const TreeView = ({
  nodes,
  selected,
  onChange,
  level = 0,
}: {
  nodes: TreeNode[];
  selected: string[];
  onChange: (val: string[]) => void;
  level?: number;
}) => {
  return (
    <div className="tree-view" style={{ paddingLeft: level === 0 ? 0 : 16 }}>
      {nodes.map((node) => {
        const isChecked = selected.includes(node.id);
        const childrenIds = node.children?.map((c) => c.id) || [];
        const allChildrenChecked =
          childrenIds.length > 0 &&
          childrenIds.every((id) => selected.includes(id));
        const someChildrenChecked = childrenIds.some((id) =>
          selected.includes(id)
        );
        const hasChildren = node.children && node.children.length > 0;

        // Node expansion state
        const [expanded, setExpanded] = useState(true);

        const handleCheck = () => {
          let newSelected = [...selected];
          if (isChecked) {
            // Uncheck self and ALL descendants (including deeply nested ones?)
            // For 2 level tree, this works. For deep tree, need recursive helper.
            // We'll stick to 1-level children for now as per data structure.
            newSelected = newSelected.filter(id => id !== node.id && !childrenIds.includes(id));
          } else {
            if (!newSelected.includes(node.id)) newSelected.push(node.id);
            if (node.children) {
              node.children.forEach(c => {
                if (!newSelected.includes(c.id)) newSelected.push(c.id);
              });
            }
          }
          onChange(newSelected);
        };

        const handleLeafCheck = () => {
          if (selected.includes(node.id)) {
            onChange(selected.filter((id) => id !== node.id));
          } else {
            onChange([...selected, node.id]);
          }
        };

        return (
          <div key={node.id} className="tree-node">
            <div className="tree-node-row" style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}>
              {hasChildren ? (
                <span
                  onClick={() => setExpanded(!expanded)}
                  style={{ cursor: 'pointer', width: 20, textAlign: 'center', color: '#666', marginRight: 4 }}
                >
                  {expanded ? '▼' : '▶'}
                </span>
              ) : <span style={{ width: 24 }} />}

              <div className="checkbox-item" style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
                <input
                  type="checkbox"
                  id={`tree-${node.id}`}
                  checked={isChecked || (hasChildren && allChildrenChecked)}
                  ref={(el) => {
                    if (el && hasChildren) {
                      el.indeterminate =
                        someChildrenChecked && !allChildrenChecked && !isChecked;
                    }
                  }}
                  onChange={hasChildren ? handleCheck : handleLeafCheck}
                />
                <label htmlFor={`tree-${node.id}`} style={{ userSelect: 'none', cursor: 'pointer' }}>{node.label}</label>
              </div>
            </div>

            {hasChildren && expanded && (
              <TreeView
                nodes={node.children!}
                selected={selected}
                onChange={onChange}
                level={level + 1}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};


export const FilterInput = ({ filter, value, onChange }: FilterInputProps) => {
  const { t } = useI18n();
  const [showTree, setShowTree] = useState(false);

  switch (filter.type) {
    case 'text':
      return (
        <div className="filter-group">
          <label className="filter-label">{filter.label}</label>
          <input
            type="text"
            className="filter-text-input"
            value={value ?? ''}
            placeholder={filter.placeholder}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
      );

    case 'select':
      return (
        <div className="filter-group">
          <label className="filter-label">{filter.label}</label>
          <select
            className="filter-select"
            value={value ?? (filter.defaultValue !== undefined ? String(filter.defaultValue) : '')}
            onChange={(e) => onChange(e.target.value)}
          >
            {filter.options?.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      );

    case 'checkbox': {
      const selected = Array.isArray(value) ? value : [];
      return (
        <div className="filter-group">
          <span className="filter-label">{filter.label}</span>
          {filter.options?.map((opt) => (
            <div key={opt.value} className="checkbox-item">
              <input
                type="checkbox"
                id={`${filter.id}-${opt.value}`}
                checked={selected.includes(opt.value)}
                onChange={(e) => {
                  if (e.target.checked) {
                    onChange([...selected, opt.value]);
                  } else {
                    onChange(selected.filter((v: any) => v !== opt.value));
                  }
                }}
              />
              <label htmlFor={`${filter.id}-${opt.value}`}>{opt.label}</label>
            </div>
          ))}
        </div>
      );
    }

    case 'tree-select': {
      const selected = Array.isArray(value) ? value : [];
      return (
        <div className="filter-group">
          <label className="filter-label">{filter.label}</label>
          <div className="filter-summary" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8f9fa', padding: '8px 12px', borderRadius: 4, border: '1px solid #ddd' }}>
            <span style={{ fontSize: 13, color: '#333' }}>
              {t.filters.selectedServices.replace('{count}', String(selected.length))}
            </span>
            <button
              onClick={() => setShowTree(true)}
              style={{ border: 'none', background: 'none', color: '#1a73e8', cursor: 'pointer', fontSize: 13, fontWeight: 500 }}
            >
              {t.filters.manageServices}
            </button>
          </div>

          {showTree && createPortal(
            <div className="secondary-panel-overlay" style={{ position: 'fixed', top: 0, left: 0, width: 400, height: '100%', background: 'white', zIndex: 1000, boxShadow: '2px 0 8px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column' }}>
              <div className="secondary-header" style={{ padding: '16px', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center' }}>
                <button onClick={() => setShowTree(false)} style={{ marginRight: 16, border: 'none', background: 'none', fontSize: 20, cursor: 'pointer' }}>←</button>
                <h3 style={{ margin: 0, fontSize: 18 }}>{filter.label}</h3>
              </div>
              <div className="secondary-body" style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
                <TreeView
                  nodes={filter.treeData || []}
                  selected={selected}
                  onChange={onChange}
                />
              </div>
              <div className="secondary-footer" style={{ padding: 16, borderTop: '1px solid #eee' }}>
                <button onClick={() => setShowTree(false)} style={{ width: '100%', padding: '10px', background: '#1a73e8', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}>
                  {t.app.apply}
                </button>
              </div>
            </div>
            , document.body)}
        </div>
      );
    }

    case 'range':
      return (
        <div className="filter-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="filter-label" style={{ marginBottom: 0 }}>{filter.label}</span>
            <span className="range-value">{value ?? filter.defaultValue ?? filter.min ?? 0} ★</span>
          </div>
          <input
            type="range"
            min={filter.min}
            max={filter.max}
            step={filter.step}
            value={value ?? filter.defaultValue ?? filter.min ?? 0}
            onChange={(e) => onChange(parseFloat(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>
      );

    default:
      return null;
  }
};
