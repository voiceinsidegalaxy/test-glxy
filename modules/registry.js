(function () {
  var BASE = (document.currentScript && document.currentScript.src)
    ? document.currentScript.src.replace(/[^/]*$/, '')
    : '';

  var TOTAL_MODULES = 52;
  var MODULE_REGISTRY = [];
  for (var i = 1; i <= TOTAL_MODULES; i++) {
    MODULE_REGISTRY.push({ id: String(i).padStart(2, '0'), available: true });
  }

  function moduleUrl(id) {
    return BASE + 'module' + id + '/data.js';
  }

  function isModuleAvailable(id) {
    return typeof window['getModule' + id + 'Meta'] === 'function';
  }

  function getModuleMeta(id, lang) {
    var fn = window['getModule' + id + 'Meta'];
    return (typeof fn === 'function') ? fn(lang) : null;
  }

  function getModuleCards(id, lang) {
    var fn = window['getModule' + id + 'Cards'];
    return (typeof fn === 'function') ? fn(lang) : [];
  }

  function loadScript(url, onDone) {
    var s = document.createElement('script');
    s.src = url;
    s.onload = onDone;
    s.onerror = onDone;
    document.head.appendChild(s);
  }

  function loadModule(id, callback) {
    if (window['getModule' + id + 'Meta']) {
      callback && callback();
      return;
    }
    loadScript(moduleUrl(id), function () { callback && callback(); });
  }

  function loadAllModules(callback) {
    var toLoad = [];
    MODULE_REGISTRY.forEach(function (m) {
      if (!window['getModule' + m.id + 'Meta']) toLoad.push(m.id);
    });

    if (toLoad.length === 0) {
      callback && callback();
      return;
    }

    var pending = toLoad.length;
    var done = false;

    function tick() {
      pending--;
      if (pending <= 0 && !done) {
        done = true;
        callback && callback();
      }
    }

    toLoad.forEach(function (id) {
      loadScript(moduleUrl(id), tick);
    });

    setTimeout(function () {
      if (!done) {
        done = true;
        callback && callback();
      }
    }, 8000);
  }

  window.isModuleAvailable = isModuleAvailable;
  window.getModuleMeta     = getModuleMeta;
  window.getModuleCards    = getModuleCards;
  window.loadModule        = loadModule;
  window.loadAllModules    = loadAllModules;
})();