// ============================================
// РЕЕСТР МОДУЛЕЙ
// Файл: modules/registry.js
// При добавлении нового модуля — добавь строку в массив
// ============================================

const MODULE_REGISTRY = [
  { id: '01', available: true },
  { id: '02', available: true }
  // { id: '03', available: false },
  // { id: '04', available: false },
  // { id: '05', available: false },
];

// Возвращает список доступных модулей
function getAvailableModules() {
  return MODULE_REGISTRY.filter(m => m.available);
}

// Проверяет, доступен ли модуль
function isModuleAvailable(id) {
  const m = MODULE_REGISTRY.find(x => x.id === id);
  return !!(m && m.available);
}

// Возвращает мета-данные модуля по id и языку
function getModuleMeta(id, lang) {
  switch (id) {
    case '01': return getModule01Meta(lang);
    case '02': return getModule02Meta(lang);
    // case '03': return getModule03Meta(lang);
    default: return null;
  }
}

// Возвращает карточки модуля по id и языку
function getModuleCards(id, lang) {
  switch (id) {
    case '01': return getModule01Cards(lang);
    case '02': return getModule02Cards(lang);
    // case '03': return getModule03Cards(lang);
    default: return [];
  }
}
