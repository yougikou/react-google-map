import type { FilterConfig, TreeNode, FilterOption } from '../types/filters';
import tagsData from '../data/tags.json';
import serviceTypesData from '../data/service-types.json';
import radiusOptions from '../data/radius-options.json';
import limitOptions from '../data/limit-options.json';
import type { Translations, Locale } from '../i18n/translations';

// Helper to resolve localized label
const getLabel = (item: any, locale: string) => {
  if (item.labels && item.labels[locale]) return item.labels[locale];
  if (item.labels && item.labels['en']) return item.labels['en'];
  return item.label || item.value || '?';
};

// Recursive helper for Tree nodes
const localizeTree = (nodes: any[], locale: string): TreeNode[] => {
  return nodes.map((node) => ({
    id: node.id,
    label: getLabel(node, locale),
    children: node.children ? localizeTree(node.children, locale) : undefined,
  }));
};

// Helper for Options
const localizeOptions = (options: any[], locale: string): FilterOption[] => {
  return options.map((opt) => ({
    value: opt.value,
    label: getLabel(opt, locale),
  }));
};

export const getFilterConfig = (t: Translations['filters'], locale: Locale): FilterConfig => ({
  sections: [
    {
      id: 'basic',
      title: t.basicInfo,
      filters: [
        {
          id: 'name',
          label: t.contactName,
          type: 'text',
          placeholder: t.searchByName
        },
        {
          id: 'contactType',
          label: t.contactType,
          type: 'select', // Dropdown as requested
          options: [
            { value: '', label: locale === 'zh' ? '全部' : (locale === 'ja' ? 'すべて' : 'Any') },
            { value: 'merchant', label: t.merchant },
            { value: 'individual', label: t.individual },
            { value: 'corporate', label: t.corporate }
          ]
        },
        {
          id: 'contactTag',
          label: t.contactTag,
          type: 'select',
          options: localizeOptions(tagsData, locale)
        }
      ]
    },
    {
      id: 'services',
      title: t.services,
      filters: [
        {
          id: 'serviceTypes',
          label: t.serviceOfferings,
          type: 'tree-select',
          treeData: localizeTree(serviceTypesData, locale)
        },
        {
          id: 'rating',
          label: t.minimumRating,
          type: 'range',
          min: 1,
          max: 5,
          step: 0.5,
          defaultValue: 3
        }
      ]
    },
    {
      id: 'details',
      title: t.distanceResults,
      filters: [
        {
          id: 'radius',
          label: t.searchRadius,
          type: 'select',
          options: radiusOptions.map(opt => ({
            value: opt.value,
            label: opt.label // Assuming generic "km"
          })),
          defaultValue: 10
        },
        {
          id: 'limit',
          label: t.maxResults,
          type: 'select',
          options: limitOptions.map(opt => ({
            value: opt.value,
            label: opt.label
          })),
          defaultValue: 10
        }
      ]
    }
  ]
});
