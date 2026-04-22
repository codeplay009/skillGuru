// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles

(function (
  modules,
  entry,
  mainEntry,
  parcelRequireName,
  externals,
  distDir,
  publicUrl,
  devServer
) {
  /* eslint-disable no-undef */
  var globalObject =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof self !== 'undefined'
      ? self
      : typeof window !== 'undefined'
      ? window
      : typeof global !== 'undefined'
      ? global
      : {};
  /* eslint-enable no-undef */

  // Save the require from previous bundle to this closure if any
  var previousRequire =
    typeof globalObject[parcelRequireName] === 'function' &&
    globalObject[parcelRequireName];

  var importMap = previousRequire.i || {};
  var cache = previousRequire.cache || {};
  // Do not use `require` to prevent Webpack from trying to bundle this call
  var nodeRequire =
    typeof module !== 'undefined' &&
    typeof module.require === 'function' &&
    module.require.bind(module);

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        if (externals[name]) {
          return externals[name];
        }
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire =
          typeof globalObject[parcelRequireName] === 'function' &&
          globalObject[parcelRequireName];
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error("Cannot find module '" + name + "'");
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = (cache[name] = new newRequire.Module(name));

      modules[name][0].call(
        module.exports,
        localRequire,
        module,
        module.exports,
        globalObject
      );
    }

    return cache[name].exports;

    function localRequire(x) {
      var res = localRequire.resolve(x);
      if (res === false) {
        return {};
      }
      // Synthesize a module to follow re-exports.
      if (Array.isArray(res)) {
        var m = {__esModule: true};
        res.forEach(function (v) {
          var key = v[0];
          var id = v[1];
          var exp = v[2] || v[0];
          var x = newRequire(id);
          if (key === '*') {
            Object.keys(x).forEach(function (key) {
              if (
                key === 'default' ||
                key === '__esModule' ||
                Object.prototype.hasOwnProperty.call(m, key)
              ) {
                return;
              }

              Object.defineProperty(m, key, {
                enumerable: true,
                get: function () {
                  return x[key];
                },
              });
            });
          } else if (exp === '*') {
            Object.defineProperty(m, key, {
              enumerable: true,
              value: x,
            });
          } else {
            Object.defineProperty(m, key, {
              enumerable: true,
              get: function () {
                if (exp === 'default') {
                  return x.__esModule ? x.default : x;
                }
                return x[exp];
              },
            });
          }
        });
        return m;
      }
      return newRequire(res);
    }

    function resolve(x) {
      var id = modules[name][1][x];
      return id != null ? id : x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.require = nodeRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.distDir = distDir;
  newRequire.publicUrl = publicUrl;
  newRequire.devServer = devServer;
  newRequire.i = importMap;
  newRequire.register = function (id, exports) {
    modules[id] = [
      function (require, module) {
        module.exports = exports;
      },
      {},
    ];
  };

  // Only insert newRequire.load when it is actually used.
  // The code in this file is linted against ES5, so dynamic import is not allowed.
  // INSERT_LOAD_HERE

  Object.defineProperty(newRequire, 'root', {
    get: function () {
      return globalObject[parcelRequireName];
    },
  });

  globalObject[parcelRequireName] = newRequire;

  for (var i = 0; i < entry.length; i++) {
    newRequire(entry[i]);
  }

  if (mainEntry) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(mainEntry);

    // CommonJS
    if (typeof exports === 'object' && typeof module !== 'undefined') {
      module.exports = mainExports;

      // RequireJS
    } else if (typeof define === 'function' && define.amd) {
      define(function () {
        return mainExports;
      });
    }
  }
})({"hiyDA":[function(require,module,exports,__globalThis) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = null;
var HMR_SERVER_PORT = 1234;
var HMR_SECURE = false;
var HMR_ENV_HASH = "439701173a9199ea";
var HMR_USE_SSE = false;
module.bundle.HMR_BUNDLE_ID = "d9e9bd69ad93b51f";
"use strict";
/* global HMR_HOST, HMR_PORT, HMR_SERVER_PORT, HMR_ENV_HASH, HMR_SECURE, HMR_USE_SSE, chrome, browser, __parcel__import__, __parcel__importScripts__, ServiceWorkerGlobalScope */ /*::
import type {
  HMRAsset,
  HMRMessage,
} from '@parcel/reporter-dev-server/src/HMRServer.js';
interface ParcelRequire {
  (string): mixed;
  cache: {|[string]: ParcelModule|};
  hotData: {|[string]: mixed|};
  Module: any;
  parent: ?ParcelRequire;
  isParcelRequire: true;
  modules: {|[string]: [Function, {|[string]: string|}]|};
  HMR_BUNDLE_ID: string;
  root: ParcelRequire;
}
interface ParcelModule {
  hot: {|
    data: mixed,
    accept(cb: (Function) => void): void,
    dispose(cb: (mixed) => void): void,
    // accept(deps: Array<string> | string, cb: (Function) => void): void,
    // decline(): void,
    _acceptCallbacks: Array<(Function) => void>,
    _disposeCallbacks: Array<(mixed) => void>,
  |};
}
interface ExtensionContext {
  runtime: {|
    reload(): void,
    getURL(url: string): string;
    getManifest(): {manifest_version: number, ...};
  |};
}
declare var module: {bundle: ParcelRequire, ...};
declare var HMR_HOST: string;
declare var HMR_PORT: string;
declare var HMR_SERVER_PORT: string;
declare var HMR_ENV_HASH: string;
declare var HMR_SECURE: boolean;
declare var HMR_USE_SSE: boolean;
declare var chrome: ExtensionContext;
declare var browser: ExtensionContext;
declare var __parcel__import__: (string) => Promise<void>;
declare var __parcel__importScripts__: (string) => Promise<void>;
declare var globalThis: typeof self;
declare var ServiceWorkerGlobalScope: Object;
*/ var OVERLAY_ID = '__parcel__error__overlay__';
var OldModule = module.bundle.Module;
function Module(moduleName) {
    OldModule.call(this, moduleName);
    this.hot = {
        data: module.bundle.hotData[moduleName],
        _acceptCallbacks: [],
        _disposeCallbacks: [],
        accept: function(fn) {
            this._acceptCallbacks.push(fn || function() {});
        },
        dispose: function(fn) {
            this._disposeCallbacks.push(fn);
        }
    };
    module.bundle.hotData[moduleName] = undefined;
}
module.bundle.Module = Module;
module.bundle.hotData = {};
var checkedAssets /*: {|[string]: boolean|} */ , disposedAssets /*: {|[string]: boolean|} */ , assetsToDispose /*: Array<[ParcelRequire, string]> */ , assetsToAccept /*: Array<[ParcelRequire, string]> */ , bundleNotFound = false;
function getHostname() {
    return HMR_HOST || (typeof location !== 'undefined' && location.protocol.indexOf('http') === 0 ? location.hostname : 'localhost');
}
function getPort() {
    return HMR_PORT || (typeof location !== 'undefined' ? location.port : HMR_SERVER_PORT);
}
// eslint-disable-next-line no-redeclare
let WebSocket = globalThis.WebSocket;
if (!WebSocket && typeof module.bundle.root === 'function') try {
    // eslint-disable-next-line no-global-assign
    WebSocket = module.bundle.root('ws');
} catch  {
// ignore.
}
var hostname = getHostname();
var port = getPort();
var protocol = HMR_SECURE || typeof location !== 'undefined' && location.protocol === 'https:' && ![
    'localhost',
    '127.0.0.1',
    '0.0.0.0'
].includes(hostname) ? 'wss' : 'ws';
// eslint-disable-next-line no-redeclare
var parent = module.bundle.parent;
if (!parent || !parent.isParcelRequire) {
    // Web extension context
    var extCtx = typeof browser === 'undefined' ? typeof chrome === 'undefined' ? null : chrome : browser;
    // Safari doesn't support sourceURL in error stacks.
    // eval may also be disabled via CSP, so do a quick check.
    var supportsSourceURL = false;
    try {
        (0, eval)('throw new Error("test"); //# sourceURL=test.js');
    } catch (err) {
        supportsSourceURL = err.stack.includes('test.js');
    }
    var ws;
    if (HMR_USE_SSE) ws = new EventSource('/__parcel_hmr');
    else try {
        // If we're running in the dev server's node runner, listen for messages on the parent port.
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) {
            parentPort.on('message', async (message)=>{
                try {
                    await handleMessage(message);
                    parentPort.postMessage('updated');
                } catch  {
                    parentPort.postMessage('restart');
                }
            });
            // After the bundle has finished running, notify the dev server that the HMR update is complete.
            queueMicrotask(()=>parentPort.postMessage('ready'));
        }
    } catch  {
        if (typeof WebSocket !== 'undefined') try {
            ws = new WebSocket(protocol + '://' + hostname + (port ? ':' + port : '') + '/');
        } catch (err) {
            // Ignore cloudflare workers error.
            if (err.message && !err.message.includes('Disallowed operation called within global scope')) console.error(err.message);
        }
    }
    if (ws) {
        // $FlowFixMe
        ws.onmessage = async function(event /*: {data: string, ...} */ ) {
            var data /*: HMRMessage */  = JSON.parse(event.data);
            await handleMessage(data);
        };
        if (ws instanceof WebSocket) {
            ws.onerror = function(e) {
                if (e.message) console.error(e.message);
            };
            ws.onclose = function() {
                console.warn("[parcel] \uD83D\uDEA8 Connection to the HMR server was lost");
            };
        }
    }
}
async function handleMessage(data /*: HMRMessage */ ) {
    checkedAssets = {} /*: {|[string]: boolean|} */ ;
    disposedAssets = {} /*: {|[string]: boolean|} */ ;
    assetsToAccept = [];
    assetsToDispose = [];
    bundleNotFound = false;
    if (data.type === 'reload') fullReload();
    else if (data.type === 'update') {
        // Remove error overlay if there is one
        if (typeof document !== 'undefined') removeErrorOverlay();
        let assets = data.assets;
        // Handle HMR Update
        let handled = assets.every((asset)=>{
            return asset.type === 'css' || asset.type === 'js' && hmrAcceptCheck(module.bundle.root, asset.id, asset.depsByBundle);
        });
        // Dispatch a custom event in case a bundle was not found. This might mean
        // an asset on the server changed and we should reload the page. This event
        // gives the client an opportunity to refresh without losing state
        // (e.g. via React Server Components). If e.preventDefault() is not called,
        // we will trigger a full page reload.
        if (handled && bundleNotFound && assets.some((a)=>a.envHash !== HMR_ENV_HASH) && typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') handled = !window.dispatchEvent(new CustomEvent('parcelhmrreload', {
            cancelable: true
        }));
        if (handled) {
            console.clear();
            // Dispatch custom event so other runtimes (e.g React Refresh) are aware.
            if (typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') window.dispatchEvent(new CustomEvent('parcelhmraccept'));
            await hmrApplyUpdates(assets);
            hmrDisposeQueue();
            // Run accept callbacks. This will also re-execute other disposed assets in topological order.
            let processedAssets = {};
            for(let i = 0; i < assetsToAccept.length; i++){
                let id = assetsToAccept[i][1];
                if (!processedAssets[id]) {
                    hmrAccept(assetsToAccept[i][0], id);
                    processedAssets[id] = true;
                }
            }
        } else fullReload();
    }
    if (data.type === 'error') {
        // Log parcel errors to console
        for (let ansiDiagnostic of data.diagnostics.ansi){
            let stack = ansiDiagnostic.codeframe ? ansiDiagnostic.codeframe : ansiDiagnostic.stack;
            console.error("\uD83D\uDEA8 [parcel]: " + ansiDiagnostic.message + '\n' + stack + '\n\n' + ansiDiagnostic.hints.join('\n'));
        }
        if (typeof document !== 'undefined') {
            // Render the fancy html overlay
            removeErrorOverlay();
            var overlay = createErrorOverlay(data.diagnostics.html);
            // $FlowFixMe
            document.body.appendChild(overlay);
        }
    }
}
function removeErrorOverlay() {
    var overlay = document.getElementById(OVERLAY_ID);
    if (overlay) {
        overlay.remove();
        console.log("[parcel] \u2728 Error resolved");
    }
}
function createErrorOverlay(diagnostics) {
    var overlay = document.createElement('div');
    overlay.id = OVERLAY_ID;
    let errorHTML = '<div style="background: black; opacity: 0.85; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; font-family: Menlo, Consolas, monospace; z-index: 9999;">';
    for (let diagnostic of diagnostics){
        let stack = diagnostic.frames.length ? diagnostic.frames.reduce((p, frame)=>{
            return `${p}
<a href="${protocol === 'wss' ? 'https' : 'http'}://${hostname}:${port}/__parcel_launch_editor?file=${encodeURIComponent(frame.location)}" style="text-decoration: underline; color: #888" onclick="fetch(this.href); return false">${frame.location}</a>
${frame.code}`;
        }, '') : diagnostic.stack;
        errorHTML += `
      <div>
        <div style="font-size: 18px; font-weight: bold; margin-top: 20px;">
          \u{1F6A8} ${diagnostic.message}
        </div>
        <pre>${stack}</pre>
        <div>
          ${diagnostic.hints.map((hint)=>"<div>\uD83D\uDCA1 " + hint + '</div>').join('')}
        </div>
        ${diagnostic.documentation ? `<div>\u{1F4DD} <a style="color: violet" href="${diagnostic.documentation}" target="_blank">Learn more</a></div>` : ''}
      </div>
    `;
    }
    errorHTML += '</div>';
    overlay.innerHTML = errorHTML;
    return overlay;
}
function fullReload() {
    if (typeof location !== 'undefined' && 'reload' in location) location.reload();
    else if (typeof extCtx !== 'undefined' && extCtx && extCtx.runtime && extCtx.runtime.reload) extCtx.runtime.reload();
    else try {
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) parentPort.postMessage('restart');
    } catch (err) {
        console.error("[parcel] \u26A0\uFE0F An HMR update was not accepted. Please restart the process.");
    }
}
function getParents(bundle, id) /*: Array<[ParcelRequire, string]> */ {
    var modules = bundle.modules;
    if (!modules) return [];
    var parents = [];
    var k, d, dep;
    for(k in modules)for(d in modules[k][1]){
        dep = modules[k][1][d];
        if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) parents.push([
            bundle,
            k
        ]);
    }
    if (bundle.parent) parents = parents.concat(getParents(bundle.parent, id));
    return parents;
}
function updateLink(link) {
    var href = link.getAttribute('href');
    if (!href) return;
    var newLink = link.cloneNode();
    newLink.onload = function() {
        if (link.parentNode !== null) // $FlowFixMe
        link.parentNode.removeChild(link);
    };
    newLink.setAttribute('href', // $FlowFixMe
    href.split('?')[0] + '?' + Date.now());
    // $FlowFixMe
    link.parentNode.insertBefore(newLink, link.nextSibling);
}
var cssTimeout = null;
function reloadCSS() {
    if (cssTimeout || typeof document === 'undefined') return;
    cssTimeout = setTimeout(function() {
        var links = document.querySelectorAll('link[rel="stylesheet"]');
        for(var i = 0; i < links.length; i++){
            // $FlowFixMe[incompatible-type]
            var href /*: string */  = links[i].getAttribute('href');
            var hostname = getHostname();
            var servedFromHMRServer = hostname === 'localhost' ? new RegExp('^(https?:\\/\\/(0.0.0.0|127.0.0.1)|localhost):' + getPort()).test(href) : href.indexOf(hostname + ':' + getPort());
            var absolute = /^https?:\/\//i.test(href) && href.indexOf(location.origin) !== 0 && !servedFromHMRServer;
            if (!absolute) updateLink(links[i]);
        }
        cssTimeout = null;
    }, 50);
}
function hmrDownload(asset) {
    if (asset.type === 'js') {
        if (typeof document !== 'undefined') {
            let script = document.createElement('script');
            script.src = asset.url + '?t=' + Date.now();
            if (asset.outputFormat === 'esmodule') script.type = 'module';
            return new Promise((resolve, reject)=>{
                var _document$head;
                script.onload = ()=>resolve(script);
                script.onerror = reject;
                (_document$head = document.head) === null || _document$head === void 0 || _document$head.appendChild(script);
            });
        } else if (typeof importScripts === 'function') {
            // Worker scripts
            if (asset.outputFormat === 'esmodule') return import(asset.url + '?t=' + Date.now());
            else return new Promise((resolve, reject)=>{
                try {
                    importScripts(asset.url + '?t=' + Date.now());
                    resolve();
                } catch (err) {
                    reject(err);
                }
            });
        }
    }
}
async function hmrApplyUpdates(assets) {
    global.parcelHotUpdate = Object.create(null);
    let scriptsToRemove;
    try {
        // If sourceURL comments aren't supported in eval, we need to load
        // the update from the dev server over HTTP so that stack traces
        // are correct in errors/logs. This is much slower than eval, so
        // we only do it if needed (currently just Safari).
        // https://bugs.webkit.org/show_bug.cgi?id=137297
        // This path is also taken if a CSP disallows eval.
        if (!supportsSourceURL) {
            let promises = assets.map((asset)=>{
                var _hmrDownload;
                return (_hmrDownload = hmrDownload(asset)) === null || _hmrDownload === void 0 ? void 0 : _hmrDownload.catch((err)=>{
                    // Web extension fix
                    if (extCtx && extCtx.runtime && extCtx.runtime.getManifest().manifest_version == 3 && typeof ServiceWorkerGlobalScope != 'undefined' && global instanceof ServiceWorkerGlobalScope) {
                        extCtx.runtime.reload();
                        return;
                    }
                    throw err;
                });
            });
            scriptsToRemove = await Promise.all(promises);
        }
        assets.forEach(function(asset) {
            hmrApply(module.bundle.root, asset);
        });
    } finally{
        delete global.parcelHotUpdate;
        if (scriptsToRemove) scriptsToRemove.forEach((script)=>{
            if (script) {
                var _document$head2;
                (_document$head2 = document.head) === null || _document$head2 === void 0 || _document$head2.removeChild(script);
            }
        });
    }
}
function hmrApply(bundle /*: ParcelRequire */ , asset /*:  HMRAsset */ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (asset.type === 'css') reloadCSS();
    else if (asset.type === 'js') {
        let deps = asset.depsByBundle[bundle.HMR_BUNDLE_ID];
        if (deps) {
            if (modules[asset.id]) {
                // Remove dependencies that are removed and will become orphaned.
                // This is necessary so that if the asset is added back again, the cache is gone, and we prevent a full page reload.
                let oldDeps = modules[asset.id][1];
                for(let dep in oldDeps)if (!deps[dep] || deps[dep] !== oldDeps[dep]) {
                    let id = oldDeps[dep];
                    let parents = getParents(module.bundle.root, id);
                    if (parents.length === 1) hmrDelete(module.bundle.root, id);
                }
            }
            if (supportsSourceURL) // Global eval. We would use `new Function` here but browser
            // support for source maps is better with eval.
            (0, eval)(asset.output);
            // $FlowFixMe
            let fn = global.parcelHotUpdate[asset.id];
            modules[asset.id] = [
                fn,
                deps
            ];
        }
        // Always traverse to the parent bundle, even if we already replaced the asset in this bundle.
        // This is required in case modules are duplicated. We need to ensure all instances have the updated code.
        if (bundle.parent) hmrApply(bundle.parent, asset);
    }
}
function hmrDelete(bundle, id) {
    let modules = bundle.modules;
    if (!modules) return;
    if (modules[id]) {
        // Collect dependencies that will become orphaned when this module is deleted.
        let deps = modules[id][1];
        let orphans = [];
        for(let dep in deps){
            let parents = getParents(module.bundle.root, deps[dep]);
            if (parents.length === 1) orphans.push(deps[dep]);
        }
        // Delete the module. This must be done before deleting dependencies in case of circular dependencies.
        delete modules[id];
        delete bundle.cache[id];
        // Now delete the orphans.
        orphans.forEach((id)=>{
            hmrDelete(module.bundle.root, id);
        });
    } else if (bundle.parent) hmrDelete(bundle.parent, id);
}
function hmrAcceptCheck(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    checkedAssets = {};
    if (hmrAcceptCheckOne(bundle, id, depsByBundle)) return true;
    // Traverse parents breadth first. All possible ancestries must accept the HMR update, or we'll reload.
    let parents = getParents(module.bundle.root, id);
    let accepted = false;
    while(parents.length > 0){
        let v = parents.shift();
        let a = hmrAcceptCheckOne(v[0], v[1], null);
        if (a) // If this parent accepts, stop traversing upward, but still consider siblings.
        accepted = true;
        else if (a !== null) {
            // Otherwise, queue the parents in the next level upward.
            let p = getParents(module.bundle.root, v[1]);
            if (p.length === 0) {
                // If there are no parents, then we've reached an entry without accepting. Reload.
                accepted = false;
                break;
            }
            parents.push(...p);
        }
    }
    return accepted;
}
function hmrAcceptCheckOne(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (depsByBundle && !depsByBundle[bundle.HMR_BUNDLE_ID]) {
        // If we reached the root bundle without finding where the asset should go,
        // there's nothing to do. Mark as "accepted" so we don't reload the page.
        if (!bundle.parent) {
            bundleNotFound = true;
            return true;
        }
        return hmrAcceptCheckOne(bundle.parent, id, depsByBundle);
    }
    if (checkedAssets[id]) return null;
    checkedAssets[id] = true;
    var cached = bundle.cache[id];
    if (!cached) return true;
    assetsToDispose.push([
        bundle,
        id
    ]);
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        assetsToAccept.push([
            bundle,
            id
        ]);
        return true;
    }
    return false;
}
function hmrDisposeQueue() {
    // Dispose all old assets.
    for(let i = 0; i < assetsToDispose.length; i++){
        let id = assetsToDispose[i][1];
        if (!disposedAssets[id]) {
            hmrDispose(assetsToDispose[i][0], id);
            disposedAssets[id] = true;
        }
    }
    assetsToDispose = [];
}
function hmrDispose(bundle /*: ParcelRequire */ , id /*: string */ ) {
    var cached = bundle.cache[id];
    bundle.hotData[id] = {};
    if (cached && cached.hot) cached.hot.data = bundle.hotData[id];
    if (cached && cached.hot && cached.hot._disposeCallbacks.length) cached.hot._disposeCallbacks.forEach(function(cb) {
        cb(bundle.hotData[id]);
    });
    delete bundle.cache[id];
}
function hmrAccept(bundle /*: ParcelRequire */ , id /*: string */ ) {
    // Execute the module.
    bundle(id);
    // Run the accept callbacks in the new version of the module.
    var cached = bundle.cache[id];
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        let assetsToAlsoAccept = [];
        cached.hot._acceptCallbacks.forEach(function(cb) {
            let additionalAssets = cb(function() {
                return getParents(module.bundle.root, id);
            });
            if (Array.isArray(additionalAssets) && additionalAssets.length) assetsToAlsoAccept.push(...additionalAssets);
        });
        if (assetsToAlsoAccept.length) {
            let handled = assetsToAlsoAccept.every(function(a) {
                return hmrAcceptCheck(a[0], a[1]);
            });
            if (!handled) return fullReload();
            hmrDisposeQueue();
        }
    }
}

},{}],"gYcKb":[function(require,module,exports,__globalThis) {
const stats = [
    {
        value: "12 weeks",
        label: "career-focused roadmap"
    },
    {
        value: "18 projects",
        label: "portfolio-ready case studies"
    },
    {
        value: "92%",
        label: "students shipping in public"
    }
];
const outcomes = [
    {
        title: "Learn like a creator",
        text: "Replace passive video bingeing with live workshops, critique circles, and sprint-based assignments."
    },
    {
        title: "Build a real portfolio",
        text: "Every module ends with a polished deliverable, from landing pages to product strategy decks and user journeys."
    },
    {
        title: "Get mentor momentum",
        text: "Weekly office hours and async reviews keep the pace supportive, practical, and clear when you get stuck."
    }
];
const syllabus = [
    {
        week: "Phase 01",
        title: "Creative Foundations",
        text: "Audience research, positioning, AI-assisted ideation, and turning vague ideas into strong product concepts."
    },
    {
        week: "Phase 02",
        title: "Design Systems That Ship",
        text: "Visual hierarchy, landing-page structure, copywriting, wireframes, and modern UI workflows for solo builders."
    },
    {
        week: "Phase 03",
        title: "Launch Lab",
        text: "Portfolio polish, mock client work, pricing basics, outreach templates, and demo-day presentation coaching."
    }
];
const testimonials = [
    {
        quote: "I joined to learn design basics and ended up launching my first client-ready portfolio in six weeks.",
        name: "Riya Patel",
        role: "Freelance product designer"
    },
    {
        quote: "The structure felt like a startup sprint, not a typical course. Every assignment pushed me to publish real work.",
        name: "Aditya Sen",
        role: "Indie maker"
    },
    {
        quote: "Mentor feedback was the difference-maker. I stopped overthinking and finally built a clear body of work.",
        name: "Niharika Bose",
        role: "Career switcher"
    }
];
const perks = [
    "Live cohort sessions every Tuesday and Saturday",
    "Downloadable playbooks, templates, and prompt packs",
    "Private student circle for feedback and accountability",
    "Capstone launch day with mentor review"
];
const trustPills = [
    "Project-led curriculum",
    "Weekly mentor critique",
    "Beginner-friendly structure",
    "Certificate and portfolio launch"
];
const renderItems = (items, markup)=>items.map(markup).join("");
const styles = `
  :root {
    --bg: #f8f3ea;
    --panel: rgba(255, 250, 242, 0.86);
    --panel-strong: #fffaf3;
    --ink: #1b1b19;
    --muted: #5d5a54;
    --line: rgba(27, 27, 25, 0.1);
    --gold: #e6a84b;
    --teal: #0f766e;
    --brick: #b85b34;
    --shadow: 0 20px 60px rgba(39, 31, 22, 0.12);
  }

  * {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    color: var(--ink);
    background:
      radial-gradient(circle at top left, rgba(230, 168, 75, 0.24), transparent 30%),
      radial-gradient(circle at top right, rgba(15, 118, 110, 0.16), transparent 28%),
      linear-gradient(180deg, #f9f2e7 0%, #f7f4ee 100%);
    font-family: "Trebuchet MS", "Lucida Sans Unicode", "Segoe UI", sans-serif;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  .page {
    min-height: 100vh;
  }

  .shell {
    width: min(1140px, calc(100% - 32px));
    margin: 0 auto;
  }

  .topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 24px 0 10px;
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    font-weight: 700;
    letter-spacing: 0.02em;
  }

  .brand-mark {
    width: 42px;
    height: 42px;
    border-radius: 14px;
    display: grid;
    place-items: center;
    background: linear-gradient(135deg, var(--teal), #123c4a);
    color: #fff;
    box-shadow: var(--shadow);
  }

  .nav {
    display: flex;
    align-items: center;
    gap: 18px;
    color: var(--muted);
    font-size: 0.95rem;
  }

  .nav a:hover {
    color: var(--ink);
  }

  .hero {
    display: grid;
    grid-template-columns: 1.2fr 0.9fr;
    gap: 34px;
    align-items: center;
    padding: 34px 0 46px;
  }

  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 8px 14px;
    border: 1px solid rgba(15, 118, 110, 0.18);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.55);
    color: var(--teal);
    font-size: 0.9rem;
    font-weight: 700;
    letter-spacing: 0.02em;
  }

  .hero h1,
  .section-title,
  .price-card h3 {
    font-family: "Palatino Linotype", "Book Antiqua", Georgia, serif;
    line-height: 0.98;
    letter-spacing: -0.03em;
  }

  .hero h1 {
    margin: 18px 0 18px;
    font-size: clamp(3.2rem, 7vw, 6.1rem);
    max-width: 10ch;
  }

  .hero p {
    max-width: 58ch;
    font-size: 1.08rem;
    line-height: 1.75;
    color: var(--muted);
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    margin: 28px 0 30px;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 50px;
    padding: 0 22px;
    border-radius: 999px;
    border: 1px solid transparent;
    font-weight: 700;
    transition: transform 180ms ease, background 180ms ease, border-color 180ms ease;
  }

  .btn:hover {
    transform: translateY(-2px);
  }

  .btn-primary {
    background: var(--ink);
    color: #fff7ef;
    box-shadow: var(--shadow);
  }

  .btn-secondary {
    border-color: var(--line);
    background: rgba(255, 255, 255, 0.65);
  }

  .stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14px;
  }

  .stat-card,
  .panel,
  .quote-card,
  .price-card,
  .curriculum-card,
  .outcome-card {
    border: 1px solid var(--line);
    background: var(--panel);
    backdrop-filter: blur(10px);
    box-shadow: var(--shadow);
  }

  .stat-card {
    padding: 18px;
    border-radius: 22px;
  }

  .stat-card strong {
    display: block;
    margin-bottom: 4px;
    font-size: 1.35rem;
  }

  .stat-card span {
    color: var(--muted);
    font-size: 0.95rem;
  }

  .hero-visual {
    position: relative;
  }

  .hero-card {
    position: relative;
    padding: 24px;
    border-radius: 34px;
    background: linear-gradient(180deg, rgba(255, 250, 242, 0.96), rgba(246, 239, 226, 0.92));
    border: 1px solid rgba(27, 27, 25, 0.08);
    box-shadow: 0 30px 80px rgba(38, 28, 18, 0.16);
    overflow: hidden;
    animation: riseIn 620ms ease both;
  }

  .hero-card::before,
  .hero-card::after {
    content: "";
    position: absolute;
    border-radius: 999px;
    filter: blur(2px);
  }

  .hero-card::before {
    width: 180px;
    height: 180px;
    right: -50px;
    top: -40px;
    background: rgba(230, 168, 75, 0.25);
  }

  .hero-card::after {
    width: 130px;
    height: 130px;
    left: -32px;
    bottom: -48px;
    background: rgba(15, 118, 110, 0.18);
  }

  .hero-card-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 26px;
  }

  .hero-card h2 {
    margin: 0 0 8px;
    font-size: 1.6rem;
  }

  .hero-card p {
    margin: 0;
    color: var(--muted);
    line-height: 1.65;
  }

  .seat-badge {
    padding: 10px 12px;
    border-radius: 18px;
    background: #17313b;
    color: #fff;
    font-size: 0.9rem;
    font-weight: 700;
  }

  .stack {
    display: grid;
    gap: 14px;
    position: relative;
    z-index: 1;
  }

  .module-chip {
    display: grid;
    gap: 6px;
    padding: 16px 18px;
    border-radius: 22px;
    background: rgba(255, 255, 255, 0.72);
    border: 1px solid rgba(27, 27, 25, 0.08);
  }

  .module-chip strong {
    font-size: 1rem;
  }

  .module-chip span {
    color: var(--muted);
    font-size: 0.94rem;
  }

  .trust-row {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    padding-bottom: 28px;
  }

  .trust-pill {
    padding: 10px 14px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.56);
    border: 1px solid var(--line);
    color: var(--muted);
    font-size: 0.92rem;
  }

  section {
    padding: 28px 0 36px;
  }

  .section-head {
    display: flex;
    align-items: end;
    justify-content: space-between;
    gap: 20px;
    margin-bottom: 22px;
  }

  .section-title {
    margin: 0;
    font-size: clamp(2.3rem, 4vw, 4rem);
  }

  .section-copy {
    max-width: 52ch;
    color: var(--muted);
    line-height: 1.75;
  }

  .outcomes-grid,
  .curriculum-grid,
  .quotes-grid {
    display: grid;
    gap: 18px;
  }

  .outcomes-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .outcome-card,
  .curriculum-card,
  .quote-card {
    padding: 24px;
    border-radius: 28px;
    animation: riseIn 620ms ease both;
  }

  .outcome-card h3,
  .curriculum-card h3,
  .quote-card strong {
    margin: 0 0 10px;
    font-size: 1.2rem;
  }

  .outcome-card p,
  .curriculum-card p,
  .quote-card p,
  .price-card p,
  .cta-panel p {
    margin: 0;
    color: var(--muted);
    line-height: 1.7;
  }

  .curriculum-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .phase {
    display: inline-flex;
    margin-bottom: 14px;
    padding: 7px 12px;
    border-radius: 999px;
    background: rgba(184, 91, 52, 0.12);
    color: var(--brick);
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .mentor-layout {
    display: grid;
    grid-template-columns: 0.9fr 1.1fr;
    gap: 18px;
  }

  .panel {
    padding: 28px;
    border-radius: 30px;
  }

  .mentor-card {
    background:
      linear-gradient(180deg, rgba(18, 60, 74, 0.95), rgba(14, 40, 51, 0.95)),
      linear-gradient(135deg, rgba(230, 168, 75, 0.25), transparent);
    color: #fdf7ef;
  }

  .mentor-card p,
  .mentor-card li {
    color: rgba(253, 247, 239, 0.8);
  }

  .mentor-card ul {
    margin: 22px 0 0;
    padding-left: 18px;
    display: grid;
    gap: 10px;
  }

  .quotes-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .quote-card {
    display: grid;
    gap: 18px;
    background: var(--panel-strong);
  }

  .quote-card footer {
    display: grid;
    gap: 3px;
  }

  .quote-card span {
    color: var(--muted);
    font-size: 0.95rem;
  }

  .pricing-layout {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 18px;
    align-items: stretch;
  }

  .price-card {
    padding: 28px;
    border-radius: 30px;
    background: linear-gradient(180deg, rgba(255, 251, 246, 0.96), rgba(249, 242, 232, 0.9));
    animation: riseIn 620ms ease both;
  }

  .price-line {
    display: flex;
    align-items: baseline;
    gap: 10px;
    margin: 10px 0 14px;
  }

  .price {
    font-size: clamp(2.8rem, 6vw, 4.5rem);
    line-height: 1;
    font-family: "Palatino Linotype", "Book Antiqua", Georgia, serif;
  }

  .mini-note {
    color: var(--muted);
    font-size: 0.95rem;
  }

  .perk-list {
    margin: 24px 0 0;
    padding: 0;
    list-style: none;
    display: grid;
    gap: 12px;
  }

  .perk-list li {
    padding: 12px 14px;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.65);
    border: 1px solid rgba(27, 27, 25, 0.08);
  }

  .cta-panel {
    padding: 28px;
    border-radius: 30px;
    background: linear-gradient(135deg, rgba(230, 168, 75, 0.95), rgba(184, 91, 52, 0.88));
    color: #1a130d;
    box-shadow: 0 24px 60px rgba(184, 91, 52, 0.22);
    animation: riseIn 620ms ease both;
  }

  .cta-panel h3 {
    margin: 0 0 12px;
    font-size: 1.7rem;
  }

  .cta-panel p {
    color: rgba(26, 19, 13, 0.78);
  }

  .cta-panel .btn-primary {
    background: #1a130d;
    color: #fff6ef;
    margin-top: 24px;
  }

  .footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 18px;
    padding: 14px 0 36px;
    color: var(--muted);
    font-size: 0.95rem;
  }

  @keyframes riseIn {
    from {
      opacity: 0;
      transform: translateY(18px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (max-width: 960px) {
    .hero,
    .mentor-layout,
    .pricing-layout,
    .outcomes-grid,
    .curriculum-grid,
    .quotes-grid {
      grid-template-columns: 1fr;
    }

    .hero h1 {
      max-width: 12ch;
    }

    .section-head,
    .topbar {
      align-items: start;
      flex-direction: column;
    }
  }

  @media (max-width: 680px) {
    .shell {
      width: min(100% - 20px, 1140px);
    }

    .stats {
      grid-template-columns: 1fr;
    }

    .nav {
      flex-wrap: wrap;
      gap: 12px;
    }

    .hero {
      padding-top: 18px;
    }

    .hero h1 {
      font-size: clamp(2.7rem, 14vw, 4.1rem);
    }

    .hero-actions {
      flex-direction: column;
    }

    .btn {
      width: 100%;
    }

    .hero-card,
    .panel,
    .quote-card,
    .price-card,
    .curriculum-card,
    .outcome-card,
    .cta-panel {
      border-radius: 24px;
    }
  }
`;
const markup = `
  <div class="page">
    <div class="shell">
      <header class="topbar">
        <a class="brand" href="#top">
          <span class="brand-mark">SG</span>
          <span>SkillGuru Sprint School</span>
        </a>

        <nav class="nav" aria-label="Primary">
          <a href="#curriculum">Curriculum</a>
          <a href="#results">Results</a>
          <a href="#pricing">Pricing</a>
          <a class="btn btn-secondary" href="#enroll">Join Cohort</a>
        </nav>
      </header>

      <main id="top">
        <section class="hero">
          <div class="hero-copy">
            <div class="eyebrow">Live online cohort for ambitious beginners</div>
            <h1>Turn curiosity into a creative tech career.</h1>
            <p>
              SkillGuru Sprint School is a fictional online course for people who want to
              learn design, product thinking, and modern digital creation without getting lost
              in endless tutorials. We teach through projects, feedback, and momentum.
            </p>

            <div class="hero-actions">
              <a class="btn btn-primary" href="#pricing">Reserve your seat</a>
              <a class="btn btn-secondary" href="#curriculum">Explore the roadmap</a>
            </div>

            <div class="stats" aria-label="Course stats">
              ${renderItems(stats, (stat)=>`
                  <div class="stat-card">
                    <strong>${stat.value}</strong>
                    <span>${stat.label}</span>
                  </div>
                `)}
            </div>
          </div>

          <div class="hero-visual">
            <div class="hero-card">
              <div class="hero-card-top">
                <div>
                  <h2>April Cohort Blueprint</h2>
                  <p>Structured, mentor-guided, and built for learners who need clarity.</p>
                </div>
                <div class="seat-badge">24 seats</div>
              </div>

              <div class="stack">
                <div class="module-chip">
                  <strong>Week 1-4: Idea to niche</strong>
                  <span>Research your audience, define your offer, and build a sharp direction.</span>
                </div>
                <div class="module-chip">
                  <strong>Week 5-8: Design and storytelling</strong>
                  <span>Create polished pages, simple systems, and persuasive launch copy.</span>
                </div>
                <div class="module-chip">
                  <strong>Week 9-12: Publish your capstone</strong>
                  <span>Ship a public-facing portfolio project with review-ready presentation.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div class="trust-row" aria-label="Highlights">
          ${renderItems(trustPills, (pill)=>`<div class="trust-pill">${pill}</div>`)}
        </div>

        <section id="results">
          <div class="section-head">
            <div>
              <p class="eyebrow">Why it works</p>
              <h2 class="section-title">A course designed for progress, not overwhelm.</h2>
            </div>
            <p class="section-copy">
              Instead of stuffing everything into one giant syllabus, the experience is broken
              into focused phases that help learners build confidence while producing visible
              work each week.
            </p>
          </div>

          <div class="outcomes-grid">
            ${renderItems(outcomes, (item)=>`
                <article class="outcome-card">
                  <h3>${item.title}</h3>
                  <p>${item.text}</p>
                </article>
              `)}
          </div>
        </section>

        <section id="curriculum">
          <div class="section-head">
            <div>
              <p class="eyebrow">Curriculum</p>
              <h2 class="section-title">Three phases. One public-ready transformation.</h2>
            </div>
            <p class="section-copy">
              Each phase blends workshops, templates, and practical submissions so learners
              finish with clearer thinking, better craft, and something real to show.
            </p>
          </div>

          <div class="curriculum-grid">
            ${renderItems(syllabus, (item)=>`
                <article class="curriculum-card">
                  <span class="phase">${item.week}</span>
                  <h3>${item.title}</h3>
                  <p>${item.text}</p>
                </article>
              `)}
          </div>
        </section>

        <section>
          <div class="mentor-layout">
            <aside class="panel mentor-card">
              <p class="eyebrow">Support system</p>
              <h2 class="section-title">You learn faster when someone reviews the work.</h2>
              <p>
                Every cohort includes mentor office hours, async feedback, and accountability
                prompts that keep learners moving even during busy weeks.
              </p>
              <ul>
                <li>Twice-weekly feedback windows</li>
                <li>Capstone rehearsal with communication coaching</li>
                <li>Resource vault with copy, UI, and prompt templates</li>
              </ul>
            </aside>

            <div class="quotes-grid">
              ${renderItems(testimonials, (item)=>`
                  <article class="quote-card">
                    <p>${item.quote}</p>
                    <footer>
                      <strong>${item.name}</strong>
                      <span>${item.role}</span>
                    </footer>
                  </article>
                `)}
            </div>
          </div>
        </section>

        <section id="pricing">
          <div class="pricing-layout">
            <article class="price-card">
              <p class="eyebrow">Cohort pricing</p>
              <h3>One guided program. Everything you need to launch confidently.</h3>
              <div class="price-line">
                <span class="price">Rs. 7,499</span>
                <span class="mini-note">one-time for the full 12-week cohort</span>
              </div>
              <p>
                Ideal for students, career switchers, and creators who want structure, mentor
                support, and a finished capstone they can present publicly.
              </p>

              <ul class="perk-list">
                ${renderItems(perks, (perk)=>`<li>${perk}</li>`)}
              </ul>
            </article>

            <aside class="cta-panel" id="enroll">
              <h3>Applications close this Friday.</h3>
              <p>
                Claim a spot in the next fictional cohort and start building a body of work
                that looks intentional, modern, and ready to share.
              </p>
              <a class="btn btn-primary" href="#top">Apply for the next batch</a>
            </aside>
          </div>
        </section>
      </main>

      <footer class="footer">
        <span>SkillGuru Sprint School</span>
        <span>Fictional learning brand for your landing page assignment</span>
      </footer>
    </div>
  </div>
`;
document.head.insertAdjacentHTML("beforeend", `<style>${styles}</style>`);
document.getElementById("root").innerHTML = markup;

},{}]},["hiyDA","gYcKb"], "gYcKb", "parcelRequire68e7", {})

//# sourceMappingURL=intex.ad93b51f.js.map
