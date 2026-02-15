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
    searchSource: string;
    internalData: string;
    mapServiceData: string;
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
    enterApiKey: 'Enter Google Maps API Key',
    getApiKey: 'Get API Key',
    apiKeyStoredLocally: 'API Key is stored in browser only',
    dragToAdjust: 'Drag to adjust',
  },
  filters: {
    searchSource: 'Search Source',
    internalData: 'Organizational Data',
    mapServiceData: 'Map Service Data',
    basicInfo: 'Basic Info',
    contactName: 'Name / Keyword',
    searchByName: 'Search by name, tag, or keywords',
    contactType: 'Contact Type',
    merchant: 'Merchant',
    individual: 'Individual',
    corporate: 'Corporate',
    contactTag: 'Contact Tag',
    services: 'Services',
    serviceOfferings: 'Service Offerings',
    distanceResults: 'Distance & Results',
    minimumRating: 'Minimum Rating',
    searchRadius: 'Search Radius (km)',
    maxResults: 'Max Results',
    selectedServices: 'Selected Services',
    manageServices: 'Manage Services',
  },
  results: {
    routeTo: 'Route to',
    distance: 'Distance',
    duration: 'Duration',
    rowsPerPage: 'Per page:',
    pageInfo: '{from}-{to} of {count}',
    getRoute: 'Get Driving Route',
    calculating: 'Calculating...',
    address: 'Address',
    phone: 'Phone',
    services: 'Services',
    rating: 'Rating',
    back: 'Back to list',
  },
};

const ja: Translations = {
  app: {
    title: 'サービスプロバイダー検索',
    searchPlaceholder: '住所または場所を検索...',
    searchThisArea: 'このエリアを検索',
    searching: '検索中...',
    searchConditionsChanged: '条件が変更されました - 検索してください',
    noResults: '結果が見つかりませんでした',
    center: '検索中心',
    nearestAddress: '最寄りの住所',
    loadingAddress: '住所を読み込み中...',
    clickOrDragToSet: 'クリックまたはドラッグして中心を設定',
    settings: '設定',
    language: '言語',
    apiKey: 'APIキー',
    apply: '適用',
    clearSavedKey: '保存されたキーを削除',
    launchMap: 'マップを起動',
    enterApiKey: 'Google Maps APIキーを入力',
    getApiKey: 'APIキーを取得',
    apiKeyStoredLocally: 'APIキーはブラウザにのみ保存されます',
    dragToAdjust: 'ドラッグして調整',
  },
  filters: {
    searchSource: '検索ソース',
    internalData: '組織内データ',
    mapServiceData: 'マップサービスデータ',
    basicInfo: '基本情報',
    contactName: '名前 / キーワード',
    searchByName: '名前、タグ、キーワードで検索',
    contactType: '連絡先タイプ',
    merchant: '加盟店',
    individual: '個人',
    corporate: '法人',
    contactTag: '連絡先タグ',
    services: 'サービス',
    serviceOfferings: '提供サービス',
    distanceResults: '距離と結果',
    minimumRating: '最低評価',
    searchRadius: '検索半径 (km)',
    maxResults: '最大件数',
    selectedServices: '選択されたサービス',
    manageServices: 'サービスを管理',
  },
  results: {
    routeTo: 'ルート',
    distance: '距離',
    duration: '所要時間',
    rowsPerPage: '件数/ページ:',
    pageInfo: '{count} 件中 {from}-{to}',
    getRoute: 'ルート検索',
    calculating: '計算中...',
    address: '住所',
    phone: '電話番号',
    services: 'サービス',
    rating: '評価',
    back: 'リストに戻る',
  },
};

const zh: Translations = {
  app: {
    title: '服务提供商搜索',
    searchPlaceholder: '搜索地址或地点...',
    searchThisArea: '搜索此区域',
    searching: '搜索中...',
    searchConditionsChanged: '条件已更改 - 请重新搜索',
    noResults: '未找到结果',
    center: '搜索中心',
    nearestAddress: '最近地址',
    loadingAddress: '正在加载地址...',
    clickOrDragToSet: '点击或拖动以设置中心',
    settings: '设置',
    language: '语言',
    apiKey: 'API 密钥',
    apply: '应用',
    clearSavedKey: '清除保存的密钥',
    launchMap: '启动地图',
    enterApiKey: '输入 Google Maps API 密钥',
    getApiKey: '获取 API 密钥',
    apiKeyStoredLocally: 'API 密钥仅存储在浏览器中',
    dragToAdjust: '拖动以调整',
  },
  filters: {
    searchSource: '搜索源',
    internalData: '组织内数据',
    mapServiceData: '地图服务数据',
    basicInfo: '基本信息',
    contactName: '姓名 / 关键词',
    searchByName: '按姓名、标签或关键词搜索',
    contactType: '联系人类型',
    merchant: '商户',
    individual: '个人',
    corporate: '企业',
    contactTag: '联系人标签',
    services: '服务',
    serviceOfferings: '提供服务',
    distanceResults: '距离与结果',
    minimumRating: '最低评分',
    searchRadius: '搜索半径 (km)',
    maxResults: '最大结果数',
    selectedServices: '已选服务',
    manageServices: '管理服务',
  },
  results: {
    routeTo: '路线至',
    distance: '距离',
    duration: '时间',
    rowsPerPage: '每页:',
    pageInfo: '{count} 条中的 {from}-{to}',
    getRoute: '获取驾车路线',
    calculating: '计算中...',
    address: '地址',
    phone: '电话',
    services: '服务',
    rating: '评分',
    back: '返回列表',
  },
};

export const translations: Record<Locale, Translations> = { en, ja, zh };

export const localeNames: Record<Locale, string> = {
  en: 'English',
  ja: '日本語',
  zh: '中文',
};
