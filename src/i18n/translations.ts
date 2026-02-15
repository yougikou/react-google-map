export type Locale = 'en' | 'ja' | 'zh';

export interface Translations {
  app: {
    title: string;
    searchPlaceholder: string;
    searchThisArea: string;
    searching: string;
    searchConditionsChanged: string;
    noResults: string;
    center: string;
    nearestAddress: string;
    loadingAddress: string;
    clickOrDragToSet: string;
    settings: string;
    language: string;
    apiKey: string;
    apply: string;
    clearSavedKey: string;
    launchMap: string;
    enterApiKey: string;
    getApiKey: string;
    apiKeyStoredLocally: string;
    dragToAdjust: string;
  };
  filters: {
    basicInfo: string;
    contactName: string;
    searchByName: string;
    contactType: string;
    merchant: string;
    individual: string;
    corporate: string;
    contactTag: string;
    services: string;
    serviceOfferings: string;
    distanceResults: string;
    minimumRating: string;
    searchRadius: string;
    maxResults: string;
    selectedServices: string;
    manageServices: string;
  };
  results: {
    routeTo: string;
    distance: string;
    duration: string;
    rowsPerPage: string;
    pageInfo: string;
    getRoute: string;
    calculating: string;
    address: string;
    phone: string;
    services: string;
    rating: string;
    back: string;
  };
}

const en: Translations = {
  app: {
    title: 'Service Search',
    searchPlaceholder: 'Search center address…',
    searchThisArea: 'Search this area',
    searching: 'Searching…',
    searchConditionsChanged: 'Conditions changed, click to search again',
    noResults: 'No results found in this area.',
    center: 'Center',
    nearestAddress: 'Nearest address',
    loadingAddress: 'Loading address…',
    clickOrDragToSet: 'Click map or drag marker to set center',
    settings: 'Settings',
    language: 'Language',
    apiKey: 'API Key',
    apply: 'Apply',
    clearSavedKey: 'Clear saved key',
    launchMap: 'Launch Map',
    enterApiKey: 'Enter your Google Maps API Key to get started.',
    getApiKey: 'Get a key from Google Cloud Console →',
    apiKeyStoredLocally: 'The key is stored in your browser\'s localStorage only.',
    dragToAdjust: 'Drag the marker to adjust center',
  },
  filters: {
    basicInfo: 'Basic Info',
    contactName: 'Contact Name',
    searchByName: 'Search by name...',
    contactType: 'Contact Type',
    merchant: 'Merchant',
    individual: 'Individual',
    corporate: 'Corporate',
    contactTag: 'Contact Tag',
    services: 'Services',
    serviceOfferings: 'Service Offerings',
    distanceResults: 'Distance & Results',
    minimumRating: 'Minimum Rating',
    searchRadius: 'Search Radius',
    maxResults: 'Max Results',
    selectedServices: 'Selected: {count}',
    manageServices: 'Manage Services',
  },
  results: {
    routeTo: 'Route to',
    distance: 'Distance',
    duration: 'Duration',
    rowsPerPage: 'Rows per page:',
    pageInfo: '{start}-{end} of {total}',
    getRoute: 'Get Driving Route',
    calculating: 'Calculating...',
    address: 'Address',
    phone: 'Phone',
    services: 'Services',
    rating: 'Rating',
    back: 'Back to Results',
  },
};

const ja: Translations = {
  app: {
    title: 'サービス検索',
    searchPlaceholder: '中心住所を検索…',
    searchThisArea: 'このエリアで検索',
    searching: '検索中…',
    searchConditionsChanged: '条件が変更されました。クリックして検索',
    noResults: 'この地域では結果が見つかりません。',
    center: '中心',
    nearestAddress: '最寄りの住所',
    loadingAddress: '住所を取得中…',
    clickOrDragToSet: '地図をクリックまたはマーカーをドラッグして中心を設定',
    settings: '設定',
    language: '言語',
    apiKey: 'APIキー',
    apply: '適用',
    clearSavedKey: '保存したキーを削除',
    launchMap: 'マップを起動',
    enterApiKey: 'Google Maps APIキーを入力してください。',
    getApiKey: 'Google Cloud Consoleでキーを取得 →',
    apiKeyStoredLocally: 'キーはブラウザのlocalStorageにのみ保存されます。',
    dragToAdjust: 'マーカーをドラッグして中心を調整',
  },
  filters: {
    basicInfo: '基本情報',
    contactName: '連絡先名',
    searchByName: '名前で検索...',
    contactType: '連絡先タイプ',
    merchant: '加盟店',
    individual: '個人',
    corporate: '法人',
    contactTag: '連絡先タグ',
    services: 'サービス',
    serviceOfferings: '提供サービス',
    distanceResults: '距離・結果',
    minimumRating: '最低評価',
    searchRadius: '検索範囲',
    maxResults: '最大件数',
    selectedServices: '{count} 件選択中',
    manageServices: 'サービス管理',
  },
  results: {
    routeTo: 'ルート',
    distance: '距離',
    duration: '所要時間',
    rowsPerPage: '表示件数:',
    pageInfo: '{total} 件中 {start}-{end}',
    getRoute: '運転ルートを取得',
    calculating: '計算中...',
    address: '住所',
    phone: '電話',
    services: 'サービス',
    rating: '評価',
    back: '結果一覧に戻る',
  },
};

const zh: Translations = {
  app: {
    title: '服务搜索',
    searchPlaceholder: '搜索中心地址…',
    searchThisArea: '搜索此区域',
    searching: '搜索中…',
    searchConditionsChanged: '条件已变更，点击再次检索',
    noResults: '该区域未找到结果。',
    center: '中心',
    nearestAddress: '最近地址',
    loadingAddress: '正在获取地址…',
    clickOrDragToSet: '点击地图或拖动标记设置中心点',
    settings: '设置',
    language: '语言',
    apiKey: 'API密钥',
    apply: '应用',
    clearSavedKey: '清除已保存的密钥',
    launchMap: '启动地图',
    enterApiKey: '请输入您的Google Maps API密钥以开始使用。',
    getApiKey: '从Google Cloud Console获取密钥 →',
    apiKeyStoredLocally: '密钥仅存储在浏览器的localStorage中。',
    dragToAdjust: '拖动标记调整中心点',
  },
  filters: {
    basicInfo: '基本信息',
    contactName: '联系人名称',
    searchByName: '按名称搜索...',
    contactType: '联系人类型',
    merchant: '商家',
    individual: '个人',
    corporate: '企业',
    contactTag: '联系人标签',
    services: '服务',
    serviceOfferings: '提供服务',
    distanceResults: '距离与结果',
    minimumRating: '最低评分',
    searchRadius: '搜索半径',
    maxResults: '最大结果数',
    selectedServices: '已选择 {count} 项',
    manageServices: '管理服务',
  },
  results: {
    routeTo: '导航至',
    distance: '距离',
    duration: '时长',
    rowsPerPage: '每页显示:',
    pageInfo: '{total} 条中的 {start}-{end}',
    getRoute: '获取驾车路线',
    calculating: '计算中...',
    address: '地址',
    phone: '电话',
    services: '服务',
    rating: '评分',
    back: '返回结果列表',
  },
};

export const translations: Record<Locale, Translations> = { en, ja, zh };

export const localeNames: Record<Locale, string> = {
  en: 'English',
  ja: '日本語',
  zh: '中文',
};
