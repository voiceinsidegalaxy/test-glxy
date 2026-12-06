// ============================================
// РЕЕСТР МОДУЛЕЙ — АВТОГЕНЕРАЦИЯ
// Файл: modules/registry.js
// Больше никогда не нужно менять вручную
// ============================================

const TOTAL_MODULES = 52;

// Автоматически создаём реестр из 52 модулей
const MODULE_REGISTRY = [];
for (var i = 1; i <= TOTAL_MODULES; i++) {
  MODULE_REGISTRY.push({
    id: String(i).padStart(2, '0'),
    available: true
  });
}

// Проверяет, доступен ли модуль И реально ли загружен его data.js
function isModuleAvailable(id) {
  // Модуль доступен только если его функция реально существует в window
  // (то есть data.js успешно загрузился)
  return typeof window['getModule' + id + 'Meta'] === 'function';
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
    console.error('Модуль ' + id + ' не найден: module' + id + '/data.js');
    if (callback) callback();
  };
  document.head.appendChild(script);
}

// Загружает все доступные модули (для map.html)
// Пытается загрузить все 52, но не падает если какого-то нет
function loadAllModules(callback) {
  var toLoad = [];
  
  MODULE_REGISTRY.forEach(function(module) {
    // Пропускаем уже загруженные
    if (window['getModule' + module.id + 'Meta']) return;
    toLoad.push(module.id);
  });
  
  if (toLoad.length === 0) {
    if (callback) callback();
    return;
  }
  
  var loaded = 0;
  toLoad.forEach(function(id) {
    var script = document.createElement('script');
    script.src = 'module' + id + '/data.js';
    script.onload = function() {
      loaded++;
      if (loaded === toLoad.length && callback) callback();
    };
    script.onerror = function() {
      // Модуль ещё не создан — это нормально, просто пропускаем
      loaded++;
      if (loaded === toLoad.length && callback) callback();
    };
    document.head.appendChild(script);
  });
}
