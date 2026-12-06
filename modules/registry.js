// ============================================
// РЕЕСТР МОДУЛЕЙ
// Файл: modules/registry.js
// ============================================

const MODULE_REGISTRY = [
  { id: '01', available: true },
  { id: '02', available: true },
  { id: '03', available: true },
  { id: '04', available: true }
];

// Проверяет, доступен ли модуль
function isModuleAvailable(id) {
  var m = MODULE_REGISTRY.find(function(x) { return x.id === id; });
  return !!(m && m.available);
}

// Возвращает мета-данные модуля по id и языку
function getModuleMeta(id, lang) {
  var fn = window['getModule' + id + 'Meta'];
  return (typeof fn === 'function') ? fn(lang) : null;
}

// Возвращает карточки модуля по id и языку
function getModuleCards(id, lang) {
  var fn = window['getModule' + id + 'Cards'];
  return (typeof fn === 'function') ? fn(lang) : [];
}

// Загружает один конкретный модуль (для module.html)
function loadModule(id, callback) {
  if (window['getModule' + id + 'Meta']) {
    if (callback) callback();
    return;
  }
  
  var script = document.createElement('script');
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

// Загружает все доступные модули (для map.html)
function loadAllModules(callback) {
  var available = MODULE_REGISTRY.filter(function(m) { return m.available; });
  var loaded = 0;
  
  if (available.length === 0) {
    if (callback) callback();
    return;
  }
  
  available.forEach(function(module) {
    if (window['getModule' + module.id + 'Meta']) {
      loaded++;
      if (loaded === available.length && callback) callback();
      return;
    }
    
    var script = document.createElement('script');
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
