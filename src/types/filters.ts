export type FilterType = 'text' | 'checkbox' | 'radio' | 'select' | 'range' | 'tags' | 'tree-select';

export interface FilterOption {
  value: string | number;
  label?: string;
  labels?: Record<string, string>;
  icon?: string; // Optional icon class or URL
}

export interface TreeNode {
  id: string;
  label?: string;
  labels?: Record<string, string>;
  children?: TreeNode[];
}

export interface FilterDefinition {
  id: string;
  label: string;
  type: FilterType;
  options?: FilterOption[]; // For select, radio, checkbox, tags
  treeData?: TreeNode[]; // For tree-select
  min?: number; // For range
  max?: number; // For range
  step?: number; // For range
  defaultValue?: any;
  placeholder?: string; // For text input
}

export interface FilterConfig {
  sections: {
    id: string;
    title: string;
    filters: FilterDefinition[];
  }[];
}

export interface SearchCriteria {
  [key: string]: any; // Keyed by FilterDefinition.id
}
