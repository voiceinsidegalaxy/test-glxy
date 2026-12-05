// ============================================
// РЕЕСТР МОДУЛЕЙ
// Файл: modules/registry.js
// ============================================
// При добавлении нового модуля — просто добавь строку в массив
// ============================================

const MODULE_REGISTRY = [
  { id: '01', available: true },
  { id: '02', available: true },
  { id: '03', available: true }
  // { id: '04', available: false },
  // { id: '05', available: false },
  // ... добавляй по мере готовности
];

// Проверяет, доступен ли модуль
function isModuleAvailable(id) {
  const m = MODULE_REGISTRY.find(x => x.id === id);
  return !!(m && m.available);
}

// Возвращает мета-данные модуля (универсально через window)
function getModuleMeta(id, lang) {
  const fn = window['getModule' + id + 'Meta'];
  return (typeof fn === 'function') ? fn(lang) : null;
}

// Возвращает карточки модуля (универсально через window)
function getModuleCards(id, lang) {
  const fn = window['getModule' + id + 'Cards'];
  return (typeof fn === 'function') ? fn(lang) : [];
}

// Динамически загружает data.js для всех доступных модулей
// Вызывает callback когда всё загружено
function loadAllModules(callback) {
  const available = MODULE_REGISTRY.filter(m => m.available);
  let loaded = 0;
  
  if (available.length === 0) {
    if (callback) callback();
    return;
  }
  
  available.forEach(function(module) {
    // Проверяем, не загружен ли уже
    if (window['getModule' + module.id + 'Meta']) {
      loaded++;
      if (loaded === available.length && callback) callback();
      return;
    }
    
    const script = document.createElement('script');
    script.src = 'module' + module.id + '/data.js';
    script.onload = function() {
      loaded++;
      if (loaded === available.length && callback) callback();
    };
    script.onerror = function() {
      console.warn('Не удалось загрузить module' + module.id + '/data.js');
      loaded++;
      if (loaded === available.length && callback) callback();
    };
    document.head.appendChild(script);
  });
}

// Загружает один конкретный модуль (для module.html)
function loadModule(id, callback) {
  if (window['getModule' + id + 'Meta']) {
    if (callback) callback();
    return;
  }
  
  const script = document.createElement('script');
  script.src = 'module' + id + '/data.js';
  script.onload = function() {
    if (callback) callback();
  };
  script.onerror = function() {
    console.error('Не удалось загрузить module' + id + '/data.js');
    if (callback) callback();
  };
  document.head.appendChild(script);
}
