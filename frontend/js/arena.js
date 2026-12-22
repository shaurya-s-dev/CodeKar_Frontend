var Br = { exports: {} }, hu = {};
var Eh;
function iy() {
  if (Eh) return hu;
  Eh = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), v = /* @__PURE__ */ Symbol.for("react.fragment");
  function p(f, N, O) {
    var q = null;
    if (O !== void 0 && (q = "" + O), N.key !== void 0 && (q = "" + N.key), "key" in N) {
      O = {};
      for (var Y in N)
        Y !== "key" && (O[Y] = N[Y]);
    } else O = N;
    return N = O.ref, {
      $$typeof: r,
      type: f,
      key: q,
      ref: N !== void 0 ? N : null,
      props: O
    };
  }
  return hu.Fragment = v, hu.jsx = p, hu.jsxs = p, hu;
}
var Th;
function cy() {
  return Th || (Th = 1, Br.exports = iy()), Br.exports;
}
var i = cy(), Yr = { exports: {} }, ht = {};
var Nh;
function sy() {
  if (Nh) return ht;
  Nh = 1;
  var r = /* @__PURE__ */ Symbol.for("react.transitional.element"), v = /* @__PURE__ */ Symbol.for("react.portal"), p = /* @__PURE__ */ Symbol.for("react.fragment"), f = /* @__PURE__ */ Symbol.for("react.strict_mode"), N = /* @__PURE__ */ Symbol.for("react.profiler"), O = /* @__PURE__ */ Symbol.for("react.consumer"), q = /* @__PURE__ */ Symbol.for("react.context"), Y = /* @__PURE__ */ Symbol.for("react.forward_ref"), _ = /* @__PURE__ */ Symbol.for("react.suspense"), U = /* @__PURE__ */ Symbol.for("react.memo"), z = /* @__PURE__ */ Symbol.for("react.lazy"), m = /* @__PURE__ */ Symbol.for("react.activity"), T = /* @__PURE__ */ Symbol.for("react.view_transition"), Q = Symbol.iterator;
  function B(d) {
    return d === null || typeof d != "object" ? null : (d = Q && d[Q] || d["@@iterator"], typeof d == "function" ? d : null);
  }
  var k = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, ut = Object.assign, g = {};
  function P(d, D, at) {
    this.props = d, this.context = D, this.refs = g, this.updater = at || k;
  }
  P.prototype.isReactComponent = {}, P.prototype.setState = function(d, D) {
    if (typeof d != "object" && typeof d != "function" && d != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, d, D, "setState");
  }, P.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function nt() {
  }
  nt.prototype = P.prototype;
  function tt(d, D, at) {
    this.props = d, this.context = D, this.refs = g, this.updater = at || k;
  }
  var rt = tt.prototype = new nt();
  rt.constructor = tt, ut(rt, P.prototype), rt.isPureReactComponent = !0;
  var Ot = Array.isArray;
  function W() {
  }
  var L = { H: null, A: null, T: null, S: null }, ft = Object.prototype.hasOwnProperty;
  function X(d, D, at) {
    var lt = at.ref;
    return {
      $$typeof: r,
      type: d,
      key: D,
      ref: lt !== void 0 ? lt : null,
      props: at
    };
  }
  function H(d, D) {
    return X(d.type, D, d.props);
  }
  function Z(d) {
    return typeof d == "object" && d !== null && d.$$typeof === r;
  }
  function Et(d) {
    var D = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(at) {
      return D[at];
    });
  }
  var J = /\/+/g;
  function it(d, D) {
    return typeof d == "object" && d !== null && d.key != null ? Et("" + d.key) : D.toString(36);
  }
  function C(d) {
    switch (d.status) {
      case "fulfilled":
        return d.value;
      case "rejected":
        throw d.reason;
      default:
        switch (typeof d.status == "string" ? d.then(W, W) : (d.status = "pending", d.then(
          function(D) {
            d.status === "pending" && (d.status = "fulfilled", d.value = D);
          },
          function(D) {
            d.status === "pending" && (d.status = "rejected", d.reason = D);
          }
        )), d.status) {
          case "fulfilled":
            return d.value;
          case "rejected":
            throw d.reason;
        }
    }
    throw d;
  }
  function w(d, D, at, lt, St) {
    var jt = typeof d;
    (jt === "undefined" || jt === "boolean") && (d = null);
    var Mt = !1;
    if (d === null) Mt = !0;
    else
      switch (jt) {
        case "bigint":
        case "string":
        case "number":
          Mt = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case r:
            case v:
              Mt = !0;
              break;
            case z:
              return Mt = d._init, w(
                Mt(d._payload),
                D,
                at,
                lt,
                St
              );
          }
      }
    if (Mt)
      return St = St(d), Mt = lt === "" ? "." + it(d, 0) : lt, Ot(St) ? (at = "", Mt != null && (at = Mt.replace(J, "$&/") + "/"), w(St, D, at, "", function(ve) {
        return ve;
      })) : St != null && (Z(St) && (St = H(
        St,
        at + (St.key == null || d && d.key === St.key ? "" : ("" + St.key).replace(
          J,
          "$&/"
        ) + "/") + Mt
      )), D.push(St)), 1;
    Mt = 0;
    var $ = lt === "" ? "." : lt + ":";
    if (Ot(d))
      for (var ot = 0; ot < d.length; ot++)
        lt = d[ot], jt = $ + it(lt, ot), Mt += w(
          lt,
          D,
          at,
          jt,
          St
        );
    else if (ot = B(d), typeof ot == "function")
      for (d = ot.call(d), ot = 0; !(lt = d.next()).done; )
        lt = lt.value, jt = $ + it(lt, ot++), Mt += w(
          lt,
          D,
          at,
          jt,
          St
        );
    else if (jt === "object") {
      if (typeof d.then == "function")
        return w(
          C(d),
          D,
          at,
          lt,
          St
        );
      throw D = String(d), Error(
        "Objects are not valid as a React child (found: " + (D === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : D) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Mt;
  }
  function K(d, D, at) {
    if (d == null) return d;
    var lt = [], St = 0;
    return w(d, lt, "", "", function(jt) {
      return D.call(at, jt, St++);
    }), lt;
  }
  function ct(d) {
    if (d._status === -1) {
      var D = d._result, at = D();
      at.then(
        function(lt) {
          (d._status === 0 || d._status === -1) && (d._status = 1, d._result = lt, at.status === void 0 && (at.status = "fulfilled", at.value = lt));
        },
        function(lt) {
          (d._status === 0 || d._status === -1) && (d._status = 2, d._result = lt, at.status === void 0 && (at.status = "rejected", at.reason = lt));
        }
      ), d._status === -1 && (d._status = 0, d._result = at);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var et = typeof reportError == "function" ? reportError : function(d) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var D = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof d == "object" && d !== null && typeof d.message == "string" ? String(d.message) : String(d),
        error: d
      });
      if (!window.dispatchEvent(D)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", d);
      return;
    }
    console.error(d);
  };
  function gt(d) {
    var D = L.T, at = {};
    at.types = D !== null ? D.types : null, L.T = at;
    try {
      var lt = d(), St = L.S;
      St !== null && St(at, lt), typeof lt == "object" && lt !== null && typeof lt.then == "function" && lt.then(W, et);
    } catch (jt) {
      et(jt);
    } finally {
      D !== null && at.types !== null && (D.types = at.types), L.T = D;
    }
  }
  function vt(d) {
    var D = L.T;
    if (D !== null) {
      var at = D.types;
      at === null ? D.types = [d] : at.indexOf(d) === -1 && at.push(d);
    } else gt(vt.bind(null, d));
  }
  var mt = {
    map: K,
    forEach: function(d, D, at) {
      K(
        d,
        function() {
          D.apply(this, arguments);
        },
        at
      );
    },
    count: function(d) {
      var D = 0;
      return K(d, function() {
        D++;
      }), D;
    },
    toArray: function(d) {
      return K(d, function(D) {
        return D;
      }) || [];
    },
    only: function(d) {
      if (!Z(d))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return d;
    }
  };
  return ht.Activity = m, ht.Children = mt, ht.Component = P, ht.Fragment = p, ht.Profiler = N, ht.PureComponent = tt, ht.StrictMode = f, ht.Suspense = _, ht.ViewTransition = T, ht.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = L, ht.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(d) {
      return L.H.useMemoCache(d);
    }
  }, ht.addTransitionType = vt, ht.cache = function(d) {
    return function() {
      return d.apply(null, arguments);
    };
  }, ht.cacheSignal = function() {
    return null;
  }, ht.cloneElement = function(d, D, at) {
    if (d == null)
      throw Error(
        "The argument must be a React element, but you passed " + d + "."
      );
    var lt = ut({}, d.props), St = d.key;
    if (D != null)
      for (jt in D.key !== void 0 && (St = "" + D.key), D)
        !ft.call(D, jt) || jt === "key" || jt === "__self" || jt === "__source" || jt === "ref" && D.ref === void 0 || (lt[jt] = D[jt]);
    var jt = arguments.length - 2;
    if (jt === 1) lt.children = at;
    else if (1 < jt) {
      for (var Mt = Array(jt), $ = 0; $ < jt; $++)
        Mt[$] = arguments[$ + 2];
      lt.children = Mt;
    }
    return X(d.type, St, lt);
  }, ht.createContext = function(d) {
    return d = {
      $$typeof: q,
      _currentValue: d,
      _currentValue2: d,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, d.Provider = d, d.Consumer = {
      $$typeof: O,
      _context: d
    }, d;
  }, ht.createElement = function(d, D, at) {
    var lt, St = {}, jt = null;
    if (D != null)
      for (lt in D.key !== void 0 && (jt = "" + D.key), D)
        ft.call(D, lt) && lt !== "key" && lt !== "__self" && lt !== "__source" && (St[lt] = D[lt]);
    var Mt = arguments.length - 2;
    if (Mt === 1) St.children = at;
    else if (1 < Mt) {
      for (var $ = Array(Mt), ot = 0; ot < Mt; ot++)
        $[ot] = arguments[ot + 2];
      St.children = $;
    }
    if (d && d.defaultProps)
      for (lt in Mt = d.defaultProps, Mt)
        St[lt] === void 0 && (St[lt] = Mt[lt]);
    return X(d, jt, St);
  }, ht.createRef = function() {
    return { current: null };
  }, ht.forwardRef = function(d) {
    return { $$typeof: Y, render: d };
  }, ht.isValidElement = Z, ht.lazy = function(d) {
    return {
      $$typeof: z,
      _payload: { _status: -1, _result: d },
      _init: ct
    };
  }, ht.memo = function(d, D) {
    return {
      $$typeof: U,
      type: d,
      compare: D === void 0 ? null : D
    };
  }, ht.startTransition = gt, ht.unstable_useCacheRefresh = function() {
    return L.H.useCacheRefresh();
  }, ht.use = function(d) {
    return L.H.use(d);
  }, ht.useActionState = function(d, D, at) {
    return L.H.useActionState(d, D, at);
  }, ht.useCallback = function(d, D) {
    return L.H.useCallback(d, D);
  }, ht.useContext = function(d) {
    return L.H.useContext(d);
  }, ht.useDebugValue = function() {
  }, ht.useDeferredValue = function(d, D) {
    return L.H.useDeferredValue(d, D);
  }, ht.useEffect = function(d, D) {
    return L.H.useEffect(d, D);
  }, ht.useEffectEvent = function(d) {
    return L.H.useEffectEvent(d);
  }, ht.useId = function() {
    return L.H.useId();
  }, ht.useImperativeHandle = function(d, D, at) {
    return L.H.useImperativeHandle(d, D, at);
  }, ht.useInsertionEffect = function(d, D) {
    return L.H.useInsertionEffect(d, D);
  }, ht.useLayoutEffect = function(d, D) {
    return L.H.useLayoutEffect(d, D);
  }, ht.useMemo = function(d, D) {
    return L.H.useMemo(d, D);
  }, ht.useOptimistic = function(d, D) {
    return L.H.useOptimistic(d, D);
  }, ht.useReducer = function(d, D, at) {
    return L.H.useReducer(d, D, at);
  }, ht.useRef = function(d) {
    return L.H.useRef(d);
  }, ht.useState = function(d) {
    return L.H.useState(d);
  }, ht.useSyncExternalStore = function(d, D, at) {
    return L.H.useSyncExternalStore(
      d,
      D,
      at
    );
  }, ht.useTransition = function() {
    return L.H.useTransition();
  }, ht.version = "19.3.1", ht;
}
var Mh;
function Fr() {
  return Mh || (Mh = 1, Yr.exports = sy()), Yr.exports;
}
var R = Fr(), Lr = { exports: {} }, vu = {}, qr = { exports: {} }, Gr = {};
var Ah;
function ry() {
  return Ah || (Ah = 1, (function(r) {
    function v(C, w) {
      var K = C.length;
      C.push(w);
      t: for (; 0 < K; ) {
        var ct = K - 1 >>> 1, et = C[ct];
        if (0 < N(et, w))
          C[ct] = w, C[K] = et, K = ct;
        else break t;
      }
    }
    function p(C) {
      return C.length === 0 ? null : C[0];
    }
    function f(C) {
      if (C.length === 0) return null;
      var w = C[0], K = C.pop();
      if (K !== w) {
        C[0] = K;
        t: for (var ct = 0, et = C.length, gt = et >>> 1; ct < gt; ) {
          var vt = 2 * (ct + 1) - 1, mt = C[vt], d = vt + 1, D = C[d];
          if (0 > N(mt, K))
            d < et && 0 > N(D, mt) ? (C[ct] = D, C[d] = K, ct = d) : (C[ct] = mt, C[vt] = K, ct = vt);
          else if (d < et && 0 > N(D, K))
            C[ct] = D, C[d] = K, ct = d;
          else break t;
        }
      }
      return w;
    }
    function N(C, w) {
      var K = C.sortIndex - w.sortIndex;
      return K !== 0 ? K : C.id - w.id;
    }
    if (r.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var O = performance;
      r.unstable_now = function() {
        return O.now();
      };
    } else {
      var q = Date, Y = q.now();
      r.unstable_now = function() {
        return q.now() - Y;
      };
    }
    var _ = [], U = [], z = 1, m = null, T = 3, Q = !1, B = !1, k = !1, ut = !1, g = typeof setTimeout == "function" ? setTimeout : null, P = typeof clearTimeout == "function" ? clearTimeout : null, nt = typeof setImmediate < "u" ? setImmediate : null;
    function tt(C) {
      for (var w = p(U); w !== null; ) {
        if (w.callback === null) f(U);
        else if (w.startTime <= C)
          f(U), w.sortIndex = w.expirationTime, v(_, w);
        else break;
        w = p(U);
      }
    }
    function rt(C) {
      if (k = !1, tt(C), !B)
        if (p(_) !== null)
          B = !0, Ot || (Ot = !0, Z());
        else {
          var w = p(U);
          w !== null && it(rt, w.startTime - C);
        }
    }
    var Ot = !1, W = -1, L = 5, ft = -1;
    function X() {
      return ut ? !0 : !(r.unstable_now() - ft < L);
    }
    function H() {
      if (ut = !1, Ot) {
        var C = r.unstable_now();
        ft = C;
        var w = !0;
        try {
          t: {
            B = !1, k && (k = !1, P(W), W = -1), Q = !0;
            var K = T;
            try {
              e: {
                for (tt(C), m = p(_); m !== null && !(m.expirationTime > C && X()); ) {
                  var ct = m.callback;
                  if (typeof ct == "function") {
                    m.callback = null, T = m.priorityLevel;
                    var et = ct(
                      m.expirationTime <= C
                    );
                    if (C = r.unstable_now(), typeof et == "function") {
                      m.callback = et, tt(C), w = !0;
                      break e;
                    }
                    m === p(_) && f(_), tt(C);
                  } else f(_);
                  m = p(_);
                }
                if (m !== null) w = !0;
                else {
                  var gt = p(U);
                  gt !== null && it(
                    rt,
                    gt.startTime - C
                  ), w = !1;
                }
              }
              break t;
            } finally {
              m = null, T = K, Q = !1;
            }
            w = void 0;
          }
        } finally {
          w ? Z() : Ot = !1;
        }
      }
    }
    var Z;
    if (typeof nt == "function")
      Z = function() {
        nt(H);
      };
    else if (typeof MessageChannel < "u") {
      var Et = new MessageChannel(), J = Et.port2;
      Et.port1.onmessage = H, Z = function() {
        J.postMessage(null);
      };
    } else
      Z = function() {
        g(H, 0);
      };
    function it(C, w) {
      W = g(function() {
        C(r.unstable_now());
      }, w);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(C) {
      C.callback = null;
    }, r.unstable_forceFrameRate = function(C) {
      0 > C || 125 < C ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : L = 0 < C ? Math.floor(1e3 / C) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return T;
    }, r.unstable_next = function(C) {
      switch (T) {
        case 1:
        case 2:
        case 3:
          var w = 3;
          break;
        default:
          w = T;
      }
      var K = T;
      T = w;
      try {
        return C();
      } finally {
        T = K;
      }
    }, r.unstable_requestPaint = function() {
      ut = !0;
    }, r.unstable_runWithPriority = function(C, w) {
      switch (C) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          C = 3;
      }
      var K = T;
      T = C;
      try {
        return w();
      } finally {
        T = K;
      }
    }, r.unstable_scheduleCallback = function(C, w, K) {
      var ct = r.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? ct + K : ct) : K = ct, C) {
        case 1:
          var et = -1;
          break;
        case 2:
          et = 250;
          break;
        case 5:
          et = 1073741823;
          break;
        case 4:
          et = 1e4;
          break;
        default:
          et = 5e3;
      }
      return et = K + et, C = {
        id: z++,
        callback: w,
        priorityLevel: C,
        startTime: K,
        expirationTime: et,
        sortIndex: -1
      }, K > ct ? (C.sortIndex = K, v(U, C), p(_) === null && C === p(U) && (k ? (P(W), W = -1) : k = !0, it(rt, K - ct))) : (C.sortIndex = et, v(_, C), B || Q || (B = !0, Ot || (Ot = !0, Z()))), C;
    }, r.unstable_shouldYield = X, r.unstable_wrapCallback = function(C) {
      var w = T;
      return function() {
        var K = T;
        T = w;
        try {
          return C.apply(this, arguments);
        } finally {
          T = K;
        }
      };
    };
  })(Gr)), Gr;
}
var zh;
function fy() {
  return zh || (zh = 1, qr.exports = ry()), qr.exports;
}
var Xr = { exports: {} }, re = {};
var Oh;
function oy() {
  if (Oh) return re;
  Oh = 1;
  var r = Fr();
  function v(z) {
    var m = "https://react.dev/errors/" + z;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var T = 2; T < arguments.length; T++)
        m += "&args[]=" + encodeURIComponent(arguments[T]);
    }
    return "Minified React error #" + z + "; visit " + m + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function p() {
  }
  var f = {
    d: {
      f: p,
      r: function() {
        throw Error(v(522));
      },
      D: p,
      C: p,
      L: p,
      m: p,
      X: p,
      S: p,
      M: p
    },
    p: 0,
    findDOMNode: null
  }, N = /* @__PURE__ */ Symbol.for("react.portal"), O = /* @__PURE__ */ Symbol.for("react.recoverable"), q = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function Y(z, m, T) {
    var Q = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: N,
      key: Q == null ? null : Q === q ? q : "" + Q,
      children: z,
      containerInfo: m,
      implementation: T
    };
  }
  var _ = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function U(z, m) {
    if (z === "font") return "";
    if (typeof m == "string")
      return m === "use-credentials" ? m : "";
  }
  return re.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f, re.browser = function(z) {
    return { $$typeof: O, _reason: z };
  }, re.createPortal = function(z, m) {
    var T = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!m || m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11)
      throw Error(v(299));
    return Y(z, m, null, T);
  }, re.flushSync = function(z) {
    var m = _.T, T = f.p;
    try {
      if (_.T = null, f.p = 2, z) return z();
    } finally {
      _.T = m, f.p = T, f.d.f();
    }
  }, re.preconnect = function(z, m) {
    typeof z == "string" && (m ? (m = m.crossOrigin, m = typeof m == "string" ? m === "use-credentials" ? m : "" : void 0) : m = null, f.d.C(z, m));
  }, re.prefetchDNS = function(z) {
    typeof z == "string" && f.d.D(z);
  }, re.preinit = function(z, m) {
    if (typeof z == "string" && m && typeof m.as == "string") {
      var T = m.as, Q = U(T, m.crossOrigin), B = typeof m.integrity == "string" ? m.integrity : void 0, k = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
      T === "style" ? f.d.S(
        z,
        typeof m.precedence == "string" ? m.precedence : void 0,
        {
          crossOrigin: Q,
          integrity: B,
          fetchPriority: k
        }
      ) : T === "script" && f.d.X(z, {
        crossOrigin: Q,
        integrity: B,
        fetchPriority: k,
        nonce: typeof m.nonce == "string" ? m.nonce : void 0
      });
    }
  }, re.preinitModule = function(z, m) {
    if (typeof z == "string")
      if (typeof m == "object" && m !== null) {
        if (m.as == null || m.as === "script") {
          var T = U(
            m.as,
            m.crossOrigin
          );
          f.d.M(z, {
            crossOrigin: T,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
            nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
          });
        }
      } else m == null && f.d.M(z);
  }, re.preload = function(z, m) {
    if (typeof z == "string" && typeof m == "object" && m !== null && typeof m.as == "string") {
      var T = m.as, Q = U(T, m.crossOrigin);
      f.d.L(z, T, {
        crossOrigin: Q,
        integrity: typeof m.integrity == "string" ? m.integrity : void 0,
        nonce: typeof m.nonce == "string" ? m.nonce : void 0,
        type: typeof m.type == "string" ? m.type : void 0,
        fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
        referrerPolicy: typeof m.referrerPolicy == "string" ? m.referrerPolicy : void 0,
        imageSrcSet: typeof m.imageSrcSet == "string" ? m.imageSrcSet : void 0,
        imageSizes: typeof m.imageSizes == "string" ? m.imageSizes : void 0,
        media: typeof m.media == "string" ? m.media : void 0
      });
    }
  }, re.preloadModule = function(z, m) {
    if (typeof z == "string")
      if (m) {
        var T = U(m.as, m.crossOrigin);
        f.d.m(z, {
          as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
          crossOrigin: T,
          integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          nonce: typeof m.nonce == "string" ? m.nonce : void 0,
          fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
        });
      } else f.d.m(z);
  }, re.requestFormReset = function(z) {
    f.d.r(z);
  }, re.unstable_batchedUpdates = function(z, m) {
    return z(m);
  }, re.useFormState = function(z, m, T) {
    return _.H.useFormState(z, m, T);
  }, re.useFormStatus = function() {
    return _.H.useHostTransitionStatus();
  }, re.version = "19.3.1", re;
}
var _h;
function Jh() {
  if (_h) return Xr.exports;
  _h = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (v) {
        console.error(v);
      }
  }
  return r(), Xr.exports = oy(), Xr.exports;
}
var Ch;
function dy() {
  if (Ch) return vu;
  Ch = 1;
  var r = fy(), v = Fr(), p = Jh();
  function f(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function N(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function O(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function q(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function Y(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function _(t) {
    if (O(t) !== t)
      throw Error(f(188));
  }
  function U(t) {
    var e = t.alternate;
    if (!e) {
      if (e = O(t), e === null) throw Error(f(188));
      return e !== t ? null : t;
    }
    for (var l = t, a = e; ; ) {
      var n = l.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === l) return _(n), t;
          if (u === a) return _(n), e;
          u = u.sibling;
        }
        throw Error(f(188));
      }
      if (l.return !== a.return) l = n, a = u;
      else {
        for (var c = !1, s = n.child; s; ) {
          if (s === l) {
            c = !0, l = n, a = u;
            break;
          }
          if (s === a) {
            c = !0, a = n, l = u;
            break;
          }
          s = s.sibling;
        }
        if (!c) {
          for (s = u.child; s; ) {
            if (s === l) {
              c = !0, l = u, a = n;
              break;
            }
            if (s === a) {
              c = !0, a = u, l = n;
              break;
            }
            s = s.sibling;
          }
          if (!c) throw Error(f(189));
        }
      }
      if (l.alternate !== a) throw Error(f(190));
    }
    if (l.tag !== 3) throw Error(f(188));
    return l.stateNode.current === l ? t : e;
  }
  function z(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = z(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function m(t, e, l, a, n, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, a, n, u) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && m(
        t.child,
        e,
        l,
        a,
        n,
        u
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function T(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function Q(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function B(t) {
    var e = [null, null], l = T(t);
    return l === null || k(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function k(t, e, l, a) {
    for (; l !== null; ) {
      if (l === e) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && k(
        t,
        e,
        l.child,
        a
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function ut(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(f(559));
    }
  }
  var g = null, P = null;
  function nt(t, e, l) {
    return t === l ? !0 : t === e ? (g = t, !0) : !1;
  }
  function tt(t, e, l) {
    return t === l ? (P = t, !1) : t === e ? (P !== null && (g = t), !0) : !1;
  }
  function rt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function Ot(t, e, l) {
    for (var a = 0, n = t; n; n = l(n)) a++;
    n = 0;
    for (var u = e; u; u = l(u)) n++;
    for (; 0 < a - n; ) t = l(t), a--;
    for (; 0 < n - a; ) e = l(e), n--;
    for (; a--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var W = Object.assign, L = /* @__PURE__ */ Symbol.for("react.element"), ft = /* @__PURE__ */ Symbol.for("react.transitional.element"), X = /* @__PURE__ */ Symbol.for("react.portal"), H = /* @__PURE__ */ Symbol.for("react.fragment"), Z = /* @__PURE__ */ Symbol.for("react.strict_mode"), Et = /* @__PURE__ */ Symbol.for("react.profiler"), J = /* @__PURE__ */ Symbol.for("react.consumer"), it = /* @__PURE__ */ Symbol.for("react.context"), C = /* @__PURE__ */ Symbol.for("react.forward_ref"), w = /* @__PURE__ */ Symbol.for("react.suspense"), K = /* @__PURE__ */ Symbol.for("react.suspense_list"), ct = /* @__PURE__ */ Symbol.for("react.memo"), et = /* @__PURE__ */ Symbol.for("react.lazy"), gt = /* @__PURE__ */ Symbol.for("react.activity"), vt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), mt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), d = /* @__PURE__ */ Symbol.for("react.view_transition"), D = /* @__PURE__ */ Symbol.for("react.recoverable"), at = Symbol.iterator;
  function lt(t) {
    return t === null || typeof t != "object" ? null : (t = at && t[at] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var St = /* @__PURE__ */ Symbol.for("react.client.reference");
  function jt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === St ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case H:
        return "Fragment";
      case Et:
        return "Profiler";
      case Z:
        return "StrictMode";
      case w:
        return "Suspense";
      case K:
        return "SuspenseList";
      case gt:
        return "Activity";
      case d:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case X:
          return "Portal";
        case it:
          return t.displayName || "Context";
        case J:
          return (t._context.displayName || "Context") + ".Consumer";
        case C:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case ct:
          return e = t.displayName || null, e !== null ? e : jt(t.type) || "Memo";
        case et:
          e = t._payload, t = t._init;
          try {
            return jt(t(e));
          } catch {
          }
      }
    return null;
  }
  var Mt = Array.isArray, $ = v.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ot = p.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ve = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Nl = [], Ml = -1;
  function we(t) {
    return { current: t };
  }
  function $t(t) {
    0 > Ml || (t.current = Nl[Ml], Nl[Ml] = null, Ml--);
  }
  function G(t, e) {
    Ml++, Nl[Ml] = t.current, t.current = e;
  }
  var bt = we(null), Gt = we(null), ge = we(null), Ue = we(null);
  function bu(t, e) {
    switch (G(ge, e), G(Gt, t), G(bt, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Dm(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Dm(e), t = Rm(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    $t(bt), G(bt, t);
  }
  function za() {
    $t(bt), $t(Gt), $t(ge);
  }
  function ac(t) {
    var e = t.memoizedState;
    e !== null && (gn._currentValue = e.memoizedState, G(Ue, t)), e = bt.current;
    var l = Rm(e, t.type);
    e !== l && (G(Gt, t), G(bt, l));
  }
  function xu(t) {
    Gt.current === t && ($t(bt), $t(Gt)), Ue.current === t && ($t(Ue), gn._currentValue = ve);
  }
  var nc, $r;
  function Al(t) {
    if (nc === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        nc = e && e[1] || "", $r = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + nc + t + $r;
  }
  var uc = !1;
  function ic(t, e) {
    if (!t || uc) return "";
    uc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var A = function() {
                throw Error();
              };
              if (Object.defineProperty(A.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(A, []);
                } catch (V) {
                  var y = V;
                }
                Reflect.construct(t, [], A);
              } else {
                try {
                  A.call();
                } catch (V) {
                  y = V;
                }
                A = !1;
                try {
                  var j = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), A = !0, new t();
                } finally {
                  A && (j !== void 0 ? Object.defineProperty(t.prototype, "props", j) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (V) {
                y = V;
              }
              (A = t()) && typeof A.catch == "function" && A.catch(function() {
              });
            }
          } catch (V) {
            if (V && y && typeof V.stack == "string")
              return [V.stack, y.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = a.DetermineComponentFrameRoot(), c = u[0], s = u[1];
      if (c && s) {
        var o = c.split(`
`), x = s.split(`
`);
        for (n = a = 0; a < o.length && !o[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < x.length && !x[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === o.length || n === x.length)
          for (a = o.length - 1, n = x.length - 1; 1 <= a && 0 <= n && o[a] !== x[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (o[a] !== x[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || o[a] !== x[n]) {
                  var E = `
` + o[a].replace(" at new ", " at ");
                  return t.displayName && E.includes("<anonymous>") && (E = E.replace("<anonymous>", t.displayName)), E;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      uc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? Al(l) : "";
  }
  function f0(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Al(t.type);
      case 16:
        return Al("Lazy");
      case 13:
        return t.child !== e && e !== null ? Al("Suspense Fallback") : Al("Suspense");
      case 19:
        return Al("SuspenseList");
      case 0:
      case 15:
        return ic(t.type, !1);
      case 11:
        return ic(t.type.render, !1);
      case 1:
        return ic(t.type, !0);
      case 31:
        return Al("Activity");
      case 30:
        return Al("ViewTransition");
      default:
        return "";
    }
  }
  function Ir(t) {
    try {
      var e = "", l = null;
      do
        e += f0(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var cc = Object.prototype.hasOwnProperty, sc = r.unstable_scheduleCallback, rc = r.unstable_cancelCallback, o0 = r.unstable_shouldYield, d0 = r.unstable_requestPaint, Ee = r.unstable_now, m0 = r.unstable_getCurrentPriorityLevel, Pr = r.unstable_ImmediatePriority, tf = r.unstable_UserBlockingPriority, Su = r.unstable_NormalPriority, h0 = r.unstable_LowPriority, ef = r.unstable_IdlePriority, v0 = r.log, g0 = r.unstable_setDisableYieldValue, Sn = null, Te = null;
  function zl(t) {
    if (typeof v0 == "function" && g0(t), Te && typeof Te.setStrictMode == "function")
      try {
        Te.setStrictMode(Sn, t);
      } catch {
      }
  }
  var Ne = Math.clz32 ? Math.clz32 : b0, y0 = Math.log, p0 = Math.LN2;
  function b0(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (y0(t) / p0 | 0) | 0;
  }
  var ju = 256, Eu = 262144, Tu = 4194304;
  function aa(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function Nu(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = t.suspendedLanes, c = t.pingedLanes;
    t = t.warmLanes;
    var s = a & 134217727;
    return s !== 0 ? (a = s & ~u, a !== 0 ? n = aa(a) : (c &= s, c !== 0 ? n = aa(c) : l || (l = s & ~t, l !== 0 && (n = aa(l))))) : (s = a & ~u, s !== 0 ? n = aa(s) : c !== 0 ? n = aa(c) : l || (l = a & ~t, l !== 0 && (n = aa(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function jn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function lf(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - Ne(l), n = 1 << a;
        e |= t[a], l &= ~n;
      }
    return e;
  }
  function x0(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function af() {
    var t = Tu;
    return Tu <<= 1, (Tu & 62914560) === 0 && (Tu = 4194304), t;
  }
  function fc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function En(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function S0(t, e, l, a, n, u) {
    var c = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var s = t.entanglements, o = t.expirationTimes, x = t.hiddenUpdates;
    for (l = c & ~l; 0 < l; ) {
      var E = 31 - Ne(l), A = 1 << E;
      s[E] = 0, o[E] = -1;
      var y = x[E];
      if (y !== null)
        for (x[E] = null, E = 0; E < y.length; E++) {
          var j = y[E];
          j !== null && (j.lane &= -536870913);
        }
      l &= ~A;
    }
    a !== 0 && nf(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(c & ~e));
  }
  function nf(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - Ne(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function uf(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - Ne(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function cf(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : oc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function oc(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function dc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function sf() {
    var t = ot.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : gh(t.type));
  }
  function rf(t, e) {
    var l = ot.p;
    try {
      return ot.p = t, e();
    } finally {
      ot.p = l;
    }
  }
  var sl = Math.random().toString(36).slice(2), ae = "__reactFiber$" + sl, ye = "__reactProps$" + sl, Oa = "__reactContainer$" + sl, ff = "__reactEvents$" + sl, j0 = "__reactListeners$" + sl, E0 = "__reactHandles$" + sl, of = "__reactResources$" + sl, Tn = "__reactMarker$" + sl, Mu = "__reactLoad$" + sl;
  function Au(t) {
    delete t[ae], delete t[ye], delete t[j0], delete t[E0];
  }
  function na(t) {
    var e;
    if (e = t[ae]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Oa] || l[ae]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = Wm(t); t !== null; ) {
            if (l = t[ae]) return l;
            t = Wm(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function _a(t) {
    if (t = t[ae] || t[Oa]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Nn(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(f(33));
  }
  function Ca(t) {
    var e = t[of];
    return e || (e = t[of] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Pt(t) {
    t[Tn] = !0;
  }
  function df(t) {
    t[Mu] = void 0;
  }
  var mf = /* @__PURE__ */ new Set(), hf = {};
  function ua(t, e) {
    Da(t, e), Da(t + "Capture", e);
  }
  function Da(t, e) {
    for (hf[t] = e, t = 0; t < e.length; t++)
      mf.add(e[t]);
  }
  var T0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), vf = {}, gf = {};
  function N0(t) {
    return cc.call(gf, t) ? !0 : cc.call(vf, t) ? !1 : T0.test(t) ? gf[t] = !0 : (vf[t] = !0, !1);
  }
  var Ct = !1;
  function yf() {
    var t = Ct;
    return Ct = !1, t;
  }
  function zu(t, e, l) {
    if (N0(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var a = e.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, l);
      }
  }
  function Ou(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, l);
    }
  }
  function rl(t, e, l, a) {
    if (a === null) t.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, a);
    }
  }
  function Me(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function pf(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function M0(t, e, l) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, u = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(c) {
          l = "" + c, u.call(this, c);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(c) {
          l = "" + c;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function mc(t) {
    if (!t._valueTracker) {
      var e = pf(t) ? "checked" : "value";
      t._valueTracker = M0(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function bf(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = pf(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  var A0 = /[\n"\\]/g;
  function He(t) {
    return t.replace(
      A0,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function hc(t, e, l, a, n, u, c, s) {
    t.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.type = c : t.removeAttribute("type"), e != null ? c === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Me(e)) : t.value !== "" + Me(e) && (t.value = "" + Me(e)) : c !== "submit" && c !== "reset" || t.removeAttribute("value"), e != null ? c === "number" && t.value == e ? vc(t, Me(t.value)) : vc(t, Me(e)) : l != null ? vc(t, Me(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? t.name = "" + Me(s) : t.removeAttribute("name");
  }
  function xf(t, e, l, a, n, u, c, s) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        mc(t);
        return;
      }
      l = l != null ? "" + Me(l) : "", e = e != null ? "" + Me(e) : l, s || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = s ? t.checked : !!a, t.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.name = c), mc(t);
  }
  function vc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Ra(t, e, l, a) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < l.length; n++)
        e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        n = e.hasOwnProperty("$" + t[l].value), t[l].selected !== n && (t[l].selected = n), n && a && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + Me(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Sf(t, e, l) {
    if (e != null && (e = "" + Me(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Me(l) : "";
  }
  function jf(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(f(92));
        if (Mt(a)) {
          if (1 < a.length) throw Error(f(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = Me(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), mc(t);
  }
  function wa(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var z0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Ef(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || z0.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Tf(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(f(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", Ct = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (Ef(t, n, a), Ct = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && Ef(t, u, e[u]);
  }
  function gc(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var O0 = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), _0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function _u(t) {
    return _0.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function $e() {
  }
  var yc = null;
  function pc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ua = null, Ha = null;
  function Nf(t) {
    var e = _a(t);
    if (e && (t = e.stateNode)) {
      var l = t[ye] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (hc(
            t,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), e = l.name, l.type === "radio" && e != null) {
            for (l = t; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + He(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[ye] || null;
                if (!n) throw Error(f(90));
                hc(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (e = 0; e < l.length; e++)
              a = l[e], a.form === t.form && bf(a);
          }
          break t;
        case "textarea":
          Sf(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Ra(t, !!l.multiple, e, !1);
      }
    }
  }
  var bc = !1;
  function Mf(t, e, l) {
    if (bc) return t(e, l);
    bc = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (bc = !1, (Ua !== null || Ha !== null) && (_i(), Ua && (e = Ua, t = Ha, Ha = Ua = null, Nf(e), t)))
        for (e = 0; e < t.length; e++) Nf(t[e]);
    }
  }
  function Mn(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[ye] || null;
    if (a === null) return null;
    l = a[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (t = t.type, a = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !a;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function")
      throw Error(
        f(231, e, typeof l)
      );
    return l;
  }
  var fl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), xc = !1;
  if (fl)
    try {
      var An = {};
      Object.defineProperty(An, "passive", {
        get: function() {
          xc = !0;
        }
      }), window.addEventListener("test", An, An), window.removeEventListener("test", An, An);
    } catch {
      xc = !1;
    }
  var Ol = null, Sc = null, Cu = null;
  function Af() {
    if (Cu) return Cu;
    var t, e = Sc, l = e.length, a, n = "value" in Ol ? Ol.value : Ol.textContent, u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var c = l - t;
    for (a = 1; a <= c && e[l - a] === n[u - a]; a++) ;
    return Cu = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Du(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Ru() {
    return !0;
  }
  function zf() {
    return !1;
  }
  function oe(t) {
    function e(l, a, n, u, c) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = c, this.currentTarget = null;
      for (var s in t)
        t.hasOwnProperty(s) && (l = t[s], this[s] = l ? l(u) : u[s]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Ru : zf, this.isPropagationStopped = zf, this;
    }
    return W(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Ru);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Ru);
      },
      persist: function() {
      },
      isPersistent: Ru
    }), e;
  }
  var _l = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, wu = oe(_l), zn = W({}, _l, { view: 0, detail: 0 }), C0 = oe(zn), jc, Ec, On, Uu = W({}, zn, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Nc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== On && (On && t.type === "mousemove" ? (jc = t.screenX - On.screenX, Ec = t.screenY - On.screenY) : Ec = jc = 0, On = t), jc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Ec;
    }
  }), Of = oe(Uu), D0 = W({}, Uu, { dataTransfer: 0 }), R0 = oe(D0), w0 = W({}, zn, { relatedTarget: 0 }), Tc = oe(w0), U0 = W({}, _l, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), H0 = oe(U0), B0 = W({}, _l, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Y0 = oe(B0), L0 = W({}, _l, { data: 0 }), _f = oe(L0), q0 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, G0 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, X0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Q0(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = X0[t]) ? !!e[t] : !1;
  }
  function Nc() {
    return Q0;
  }
  var V0 = W({}, zn, {
    key: function(t) {
      if (t.key) {
        var e = q0[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Du(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? G0[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Nc,
    charCode: function(t) {
      return t.type === "keypress" ? Du(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Du(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Z0 = oe(V0), K0 = W({}, Uu, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Cf = oe(K0), J0 = W({}, _l, { submitter: 0 }), k0 = oe(J0), F0 = W({}, zn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Nc
  }), W0 = oe(F0), $0 = W({}, _l, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), I0 = oe($0), P0 = W({}, Uu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), tv = oe(P0), ev = W({}, _l, {
    newState: 0,
    oldState: 0,
    source: 0
  }), lv = oe(ev), av = [9, 13, 27, 32], Mc = fl && "CompositionEvent" in window, _n = null;
  fl && "documentMode" in document && (_n = document.documentMode);
  var nv = fl && "TextEvent" in window && !_n, Df = fl && (!Mc || _n && 8 < _n && 11 >= _n), Rf = " ", wf = !1;
  function Uf(t, e) {
    switch (t) {
      case "keyup":
        return av.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Hf(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ba = !1;
  function uv(t, e) {
    switch (t) {
      case "compositionend":
        return Hf(e);
      case "keypress":
        return e.which !== 32 ? null : (wf = !0, Rf);
      case "textInput":
        return t = e.data, t === Rf && wf ? null : t;
      default:
        return null;
    }
  }
  function iv(t, e) {
    if (Ba)
      return t === "compositionend" || !Mc && Uf(t, e) ? (t = Af(), Cu = Sc = Ol = null, Ba = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Df && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var cv = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function Bf(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!cv[t.type] : e === "textarea";
  }
  function Yf(t, e, l, a) {
    Ua ? Ha ? Ha.push(a) : Ha = [a] : Ua = a, e = Hi(e, "onChange"), 0 < e.length && (l = new wu(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var Cn = null, Dn = null;
  function sv(t) {
    Mm(t, 0);
  }
  function Hu(t) {
    var e = Nn(t);
    if (bf(e)) return t;
  }
  function Lf(t, e) {
    if (t === "change") return e;
  }
  var qf = !1;
  if (fl) {
    var Ac;
    if (fl) {
      var zc = "oninput" in document;
      if (!zc) {
        var Gf = document.createElement("div");
        Gf.setAttribute("oninput", "return;"), zc = typeof Gf.oninput == "function";
      }
      Ac = zc;
    } else Ac = !1;
    qf = Ac && (!document.documentMode || 9 < document.documentMode);
  }
  function Xf() {
    Cn && (Cn.detachEvent("onpropertychange", Qf), Dn = Cn = null);
  }
  function Qf(t) {
    if (t.propertyName === "value" && Hu(Dn)) {
      var e = [];
      Yf(
        e,
        Dn,
        t,
        pc(t)
      ), Mf(sv, e);
    }
  }
  function rv(t, e, l) {
    t === "focusin" ? (Xf(), Cn = e, Dn = l, Cn.attachEvent("onpropertychange", Qf)) : t === "focusout" && Xf();
  }
  function fv(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Hu(Dn);
  }
  function ov(t, e) {
    if (t === "click") return Hu(e);
  }
  function dv(t, e) {
    if (t === "input" || t === "change")
      return Hu(e);
  }
  function mv(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Ae = typeof Object.is == "function" ? Object.is : mv;
  function Rn(t, e) {
    if (Ae(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!cc.call(e, n) || !Ae(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function Oc(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Vf(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Zf(t, e) {
    var l = Vf(t);
    t = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = t + l.textContent.length, t <= e && a >= e)
          return { node: l, offset: e - t };
        t = a;
      }
      t: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Vf(l);
    }
  }
  function Kf(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Kf(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Jf(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Oc(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Oc(t.document);
    }
    return e;
  }
  function _c(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var hv = fl && "documentMode" in document && 11 >= document.documentMode, Ya = null, Cc = null, wn = null, Dc = !1;
  function kf(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Dc || Ya == null || Ya !== Oc(a) || (a = Ya, "selectionStart" in a && _c(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), wn && Rn(wn, a) || (wn = a, a = Hi(Cc, "onSelect"), 0 < a.length && (e = new wu(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = Ya)));
  }
  function ia(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var La = {
    animationend: ia("Animation", "AnimationEnd"),
    animationiteration: ia("Animation", "AnimationIteration"),
    animationstart: ia("Animation", "AnimationStart"),
    transitionrun: ia("Transition", "TransitionRun"),
    transitionstart: ia("Transition", "TransitionStart"),
    transitioncancel: ia("Transition", "TransitionCancel"),
    transitionend: ia("Transition", "TransitionEnd")
  }, Rc = {}, Ff = {};
  fl && (Ff = document.createElement("div").style, "AnimationEvent" in window || (delete La.animationend.animation, delete La.animationiteration.animation, delete La.animationstart.animation), "TransitionEvent" in window || delete La.transitionend.transition);
  function ca(t) {
    if (Rc[t]) return Rc[t];
    if (!La[t]) return t;
    var e = La[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Ff)
        return Rc[t] = e[l];
    return t;
  }
  var Wf = ca("animationend"), $f = ca("animationiteration"), If = ca("animationstart"), vv = ca("transitionrun"), gv = ca("transitionstart"), yv = ca("transitioncancel"), Pf = ca("transitionend"), to = /* @__PURE__ */ new Map(), wc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  wc.push("scrollEnd");
  function Ze(t, e) {
    to.set(t, e), ua(e, [t]);
  }
  var pv = 0;
  function ol(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Fe.identifierPrefix;
    var l = pv++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function eo(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = un;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = t[l[a]];
        if (n != null) {
          if (n === "none") return "none";
          e = e == null ? n : e + (" " + n);
        }
      }
    return e ?? t.default;
  }
  function dl(t, e) {
    return t = eo(t), e = eo(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var Bu = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, Be = [], qa = 0, Uc = 0;
  function Yu() {
    for (var t = qa, e = Uc = qa = 0; e < t; ) {
      var l = Be[e];
      Be[e++] = null;
      var a = Be[e];
      Be[e++] = null;
      var n = Be[e];
      Be[e++] = null;
      var u = Be[e];
      if (Be[e++] = null, a !== null && n !== null) {
        var c = a.pending;
        c === null ? n.next = n : (n.next = c.next, c.next = n), a.pending = n;
      }
      u !== 0 && lo(l, n, u);
    }
  }
  function Lu(t, e, l, a) {
    Be[qa++] = t, Be[qa++] = e, Be[qa++] = l, Be[qa++] = a, Uc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Hc(t, e, l, a) {
    return Lu(t, e, l, a), qu(t);
  }
  function sa(t, e) {
    return Lu(t, null, null, e), qu(t);
  }
  function lo(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - Ne(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function qu(t) {
    if (50 < lu)
      throw lu = 0, Oi = null, Error(f(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Ga = {};
  function bv(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function pe(t, e, l, a) {
    return new bv(t, e, l, a);
  }
  function Bc(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function ml(t, e) {
    var l = t.alternate;
    return l === null ? (l = pe(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function ao(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Gu(t, e, l, a, n, u) {
    var c = 0;
    if (a = t, typeof a == "function") Bc(a) && (c = 1);
    else if (typeof a == "string")
      c = Jg(
        t,
        l,
        bt.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case gt:
          return t = pe(31, l, e, n), t.elementType = gt, t.lanes = u, t;
        case H:
          return ra(l.children, n, u, e);
        case Z:
          c = 8, n |= 24;
          break;
        case Et:
          return t = pe(12, l, e, n | 2), t.elementType = Et, t.lanes = u, t;
        case w:
          return t = pe(13, l, e, n), t.elementType = w, t.lanes = u, t;
        case K:
          return t = pe(19, l, e, n), t.elementType = K, t.lanes = u, t;
        case vt:
        case d:
          return t = n | 32, t = pe(30, l, e, t), t.elementType = d, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case it:
                c = 10;
                break t;
              case J:
                c = 9;
                break t;
              case C:
                c = 11;
                break t;
              case ct:
                c = 14;
                break t;
              case et:
                c = 16, a = null;
                break t;
            }
          c = 29, l = Error(
            f(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = pe(c, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function ra(t, e, l, a) {
    return t = pe(7, t, a, e), t.lanes = l, t;
  }
  function Yc(t, e, l) {
    return t = pe(6, t, null, e), t.lanes = l, t;
  }
  function no(t) {
    var e = pe(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Lc(t, e, l) {
    return e = pe(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = l, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var uo = /* @__PURE__ */ new WeakMap();
  function Ye(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = uo.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: Ir(e)
      }, uo.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Ir(e)
    };
  }
  var Xa = [], Qa = 0, Xu = null, Un = 0, Le = [], qe = 0, Cl = null, Ie = 1, Pe = "";
  function hl(t, e) {
    Xa[Qa++] = Un, Xa[Qa++] = Xu, Xu = t, Un = e;
  }
  function io(t, e, l) {
    Le[qe++] = Ie, Le[qe++] = Pe, Le[qe++] = Cl, Cl = t;
    var a = Ie;
    t = Pe;
    var n = 32 - Ne(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - Ne(e) + n;
    if (30 < u) {
      var c = n - n % 5;
      u = (a & (1 << c) - 1).toString(32), a >>= c, n -= c, Ie = 1 << 32 - Ne(e) + n | l << n | a, Pe = u + t;
    } else
      Ie = 1 << u | l << n | a, Pe = t;
  }
  function Qu(t) {
    t.return !== null && (hl(t, 1), io(t, 1, 0));
  }
  function qc(t) {
    for (; t === Xu; )
      Xu = Xa[--Qa], Xa[Qa] = null, Un = Xa[--Qa], Xa[Qa] = null;
    for (; t === Cl; )
      Cl = Le[--qe], Le[qe] = null, Pe = Le[--qe], Le[qe] = null, Ie = Le[--qe], Le[qe] = null;
  }
  function co(t, e) {
    Le[qe++] = Ie, Le[qe++] = Pe, Le[qe++] = Cl, Ie = e.id, Pe = e.overflow, Cl = t;
  }
  var te = null, Lt = null, xt = !1, Dl = null, Ge = !1, Gc = Error(f(519));
  function Rl(t) {
    var e = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Hn(Ye(e, t)), Gc;
  }
  function so(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[ae] = t, e[ye] = a, l) {
      case "dialog":
        Nt("cancel", e), Nt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        Nt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < nu.length; l++)
          Nt(nu[l], e);
        break;
      case "source":
        Nt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        Nt("error", e), Nt("load", e);
        break;
      case "details":
        Nt("toggle", e);
        break;
      case "input":
        Nt("invalid", e), xf(
          e,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        Nt("invalid", e);
        break;
      case "textarea":
        Nt("invalid", e), jf(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || _m(e.textContent, l) ? (a.popover != null && (Nt("beforetoggle", e), Nt("toggle", e)), a.onScroll != null && Nt("scroll", e), a.onScrollEnd != null && Nt("scrollend", e), a.onClick != null && (e.onclick = $e), e = !0) : e = !1, e || Rl(t, !0);
  }
  function Vu(t) {
    for (te = t.return; te; )
      switch (te.tag) {
        case 5:
        case 31:
        case 13:
          Ge = !1;
          return;
        case 27:
        case 3:
          Ge = !0;
          return;
        default:
          te = te.return;
      }
  }
  function Va(t) {
    if (t !== te) return !1;
    if (!xt) return Vu(t), xt = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || yr(t.type, t.memoizedProps)), l = !l), l && Lt && Rl(t), Vu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      Lt = Fm(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      Lt = Fm(t);
    } else
      e === 27 ? (e = Lt, Fl(t.type) ? (t = Mr, Mr = null, Lt = t) : Lt = e) : Lt = te ? Qe(t.stateNode.nextSibling) : null;
    return !0;
  }
  function fa() {
    Lt = te = null, xt = !1;
  }
  function Xc() {
    var t = Dl;
    return t !== null && (Se === null ? Se = t : Se.push.apply(
      Se,
      t
    ), Dl = null), t;
  }
  function Hn(t) {
    Dl === null ? Dl = [t] : Dl.push(t);
  }
  var Qc = we(null), oa = null, vl = null;
  function wl(t, e, l) {
    G(Qc, e._currentValue), e._currentValue = l;
  }
  function gl(t) {
    t._currentValue = Qc.current, $t(Qc);
  }
  function Zu(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function Vc(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var c = n.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var s = u;
          u = n;
          for (var o = 0; o < e.length; o++)
            if (s.context === e[o]) {
              u.lanes |= l, s = u.alternate, s !== null && (s.lanes |= l), Zu(
                u.return,
                l,
                t
              ), a || (c = null);
              break t;
            }
          u = s.next;
        }
      } else if (n.tag === 18) {
        if (c = n.return, c === null) throw Error(f(341));
        c.lanes |= l, u = c.alternate, u !== null && (u.lanes |= l), Zu(c, l, t), c = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, c = n.alternate, c !== null && (c.lanes |= l), Zu(
          n.return,
          l,
          t
        ), c = n.child, c = c !== null ? c.sibling : null) : c = n.child;
      if (c !== null) c.return = n;
      else
        for (c = n; c !== null; ) {
          if (c === t) {
            c = null;
            break;
          }
          if (n = c.sibling, n !== null) {
            n.return = c.return, c = n;
            break;
          }
          c = c.return;
        }
      n = c;
    }
  }
  function da(t, e, l, a) {
    t = null;
    for (var n = e, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var c = n.alternate;
        if (c === null) throw Error(f(387));
        if (c = c.memoizedProps, c !== null) {
          var s = n.type;
          Ae(n.pendingProps.value, c.value) || (t !== null ? t.push(s) : t = [s]);
        }
      } else if (n === Ue.current) {
        if (c = n.alternate, c === null) throw Error(f(387));
        c.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(gn) : t = [gn]);
      }
      n = n.return;
    }
    return t !== null && Vc(
      e,
      t,
      l,
      a
    ), e.flags |= 262144, t !== null;
  }
  function Ku(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Ae(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function ma(t) {
    oa = t, vl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function ne(t) {
    return ro(oa, t);
  }
  function Ju(t, e) {
    return oa === null && ma(t), ro(t, e);
  }
  function ro(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, vl === null) {
      if (t === null) throw Error(f(308));
      vl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else vl = vl.next = e;
    return l;
  }
  var xv = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        t.push(a);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(l) {
        return l();
      });
    };
  }, Sv = r.unstable_scheduleCallback, jv = r.unstable_NormalPriority, Jt = {
    $$typeof: it,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Zc() {
    return {
      controller: new xv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Bn(t) {
    t.refCount--, t.refCount === 0 && Sv(jv, function() {
      t.controller.abort();
    });
  }
  function fo(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var Yn = null;
  function Ev(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Ln = null, Kc = 0, ha = 0, Za = null;
  function Tv(t, e) {
    if (Ln === null) {
      var l = Ln = [];
      Kc = 0, ha = sr(), Za = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Kc++, e.then(oo, oo), e;
  }
  function oo() {
    if (--Kc === 0 && (Yn = null, Ln !== null)) {
      Za !== null && (Za.status = "fulfilled");
      var t = Ln;
      Ln = null, ha = 0, Za = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function Nv(t, e) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = e;
        for (var n = 0; n < l.length; n++) (0, l[n])(e);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), a;
  }
  var mo = $.S;
  $.S = function(t, e) {
    if (um = Ee(), typeof e == "object" && e !== null && typeof e.then == "function" && Tv(t, e), Yn !== null)
      for (var l = fn; l !== null; )
        fo(l, Yn), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = fn; a !== null; )
        fo(a, l), a = a.next;
      if (ha !== 0) {
        a = Yn, a === null && (a = Yn = []);
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    mo !== null && mo(t, e);
  };
  var va = we(null);
  function Jc() {
    var t = va.current;
    return t !== null ? t : Yt.pooledCache;
  }
  function ku(t, e) {
    e === null ? G(va, va.current) : G(va, e.pool);
  }
  function ho() {
    var t = Jc();
    return t === null ? null : { parent: Jt._currentValue, pool: t };
  }
  var Ka = Error(f(460)), kc = Error(f(474)), Fu = Error(f(542)), Wu = { then: function() {
  } };
  function vo(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function go(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then($e, $e), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, po(t), t === void 0 && !("reason" in e) ? Error(f(600)) : t;
      default:
        if (typeof e.status == "string") e.then($e, $e);
        else {
          if (t = Yt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(f(482));
          t = e, t.status = "pending", t.then(
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, po(t), t;
        }
        throw ya = e, Ka;
    }
  }
  function ga(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (ya = l, Ka) : l;
    }
  }
  var ya = null;
  function yo() {
    if (ya === null) throw Error(f(459));
    var t = ya;
    return ya = null, t;
  }
  function po(t) {
    if (t === Ka || t === Fu)
      throw Error(f(483));
  }
  var Ja = null, qn = 0;
  function $u(t) {
    var e = qn;
    return qn += 1, Ja === null && (Ja = []), go(Ja, t, e);
  }
  function Ul(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Iu(t, e) {
    throw e.$$typeof === L ? Error(f(525)) : (t = Object.prototype.toString.call(e), Error(
      f(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function bo(t) {
    function e(b, h) {
      if (t) {
        var S = b.deletions;
        S === null ? (b.deletions = [h], b.flags |= 16) : S.push(h);
      }
    }
    function l(b, h) {
      if (!t) return null;
      for (; h !== null; )
        e(b, h), h = h.sibling;
      return null;
    }
    function a(b) {
      for (var h = /* @__PURE__ */ new Map(); b !== null; )
        b.key === null ? h.set(b.index, b) : h.set(b.key, b), b = b.sibling;
      return h;
    }
    function n(b, h) {
      return b = ml(b, h), b.index = 0, b.sibling = null, b;
    }
    function u(b, h, S) {
      return b.index = S, t ? (S = b.alternate, S !== null ? (S = S.index, S < h ? (b.flags |= 2, h) : S) : (b.flags |= 134217730, h)) : (b.flags |= 1048576, h);
    }
    function c(b) {
      return t && b.alternate === null && (b.flags |= 134217730), b;
    }
    function s(b, h, S, M) {
      return h === null || h.tag !== 6 ? (h = Yc(S, b.mode, M), h.return = b, h) : (h = n(h, S), h.return = b, h);
    }
    function o(b, h, S, M) {
      var F = S.type;
      return F === H ? (b = E(
        b,
        h,
        S.props.children,
        M,
        S.key
      ), Ul(b, S), b) : h !== null && (h.elementType === F || typeof F == "object" && F !== null && F.$$typeof === et && ga(F) === h.type) ? (h = n(h, S.props), Ul(h, S), h.return = b, h) : (h = Gu(
        S.type,
        S.key,
        S.props,
        null,
        b.mode,
        M
      ), Ul(h, S), h.return = b, h);
    }
    function x(b, h, S, M) {
      return h === null || h.tag !== 4 || h.stateNode.containerInfo !== S.containerInfo || h.stateNode.implementation !== S.implementation ? (h = Lc(S, b.mode, M), h.return = b, h) : (h = n(h, S.children || []), h.return = b, h);
    }
    function E(b, h, S, M, F) {
      return h === null || h.tag !== 7 ? (h = ra(
        S,
        b.mode,
        M,
        F
      ), h.return = b, h) : (h = n(h, S), h.return = b, h);
    }
    function A(b, h, S) {
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return h = Yc(
          "" + h,
          b.mode,
          S
        ), h.return = b, h;
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case ft:
            return S = Gu(
              h.type,
              h.key,
              h.props,
              null,
              b.mode,
              S
            ), Ul(S, h), S.return = b, S;
          case X:
            return h = Lc(
              h,
              b.mode,
              S
            ), h.return = b, h;
          case et:
            return h = ga(h), A(b, h, S);
        }
        if (Mt(h) || lt(h))
          return h = ra(
            h,
            b.mode,
            S,
            null
          ), h.return = b, h;
        if (typeof h.then == "function")
          return A(b, $u(h), S);
        if (h.$$typeof === it)
          return A(
            b,
            Ju(b, h),
            S
          );
        Iu(b, h);
      }
      return null;
    }
    function y(b, h, S, M) {
      var F = h !== null ? h.key : null;
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return F !== null ? null : s(b, h, "" + S, M);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case ft:
            return S.key === F ? o(b, h, S, M) : null;
          case X:
            return S.key === F ? x(b, h, S, M) : null;
          case et:
            return S = ga(S), y(b, h, S, M);
        }
        if (Mt(S) || lt(S))
          return F !== null ? null : E(b, h, S, M, null);
        if (typeof S.then == "function")
          return y(
            b,
            h,
            $u(S),
            M
          );
        if (S.$$typeof === it)
          return y(
            b,
            h,
            Ju(b, S),
            M
          );
        Iu(b, S);
      }
      return null;
    }
    function j(b, h, S, M, F) {
      if (typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint")
        return b = b.get(S) || null, s(h, b, "" + M, F);
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case ft:
            return b = b.get(
              M.key === null ? S : M.key
            ) || null, o(h, b, M, F);
          case X:
            return b = b.get(
              M.key === null ? S : M.key
            ) || null, x(h, b, M, F);
          case et:
            return M = ga(M), j(
              b,
              h,
              S,
              M,
              F
            );
        }
        if (Mt(M) || lt(M))
          return b = b.get(S) || null, E(h, b, M, F, null);
        if (typeof M.then == "function")
          return j(
            b,
            h,
            S,
            $u(M),
            F
          );
        if (M.$$typeof === it)
          return j(
            b,
            h,
            S,
            Ju(h, M),
            F
          );
        Iu(h, M);
      }
      return null;
    }
    function V(b, h, S, M) {
      for (var F = null, zt = null, st = h, dt = h = 0, Wt = null; st !== null && dt < S.length; dt++) {
        st.index > dt ? (Wt = st, st = null) : Wt = st.sibling;
        var _t = y(
          b,
          st,
          S[dt],
          M
        );
        if (_t === null) {
          st === null && (st = Wt);
          break;
        }
        t && st && _t.alternate === null && e(b, st), h = u(_t, h, dt), zt === null ? F = _t : zt.sibling = _t, zt = _t, st = Wt;
      }
      if (dt === S.length)
        return l(b, st), xt && hl(b, dt), F;
      if (st === null) {
        for (; dt < S.length; dt++)
          st = A(b, S[dt], M), st !== null && (h = u(
            st,
            h,
            dt
          ), zt === null ? F = st : zt.sibling = st, zt = st);
        return xt && hl(b, dt), F;
      }
      for (st = a(st); dt < S.length; dt++)
        Wt = j(
          st,
          b,
          dt,
          S[dt],
          M
        ), Wt !== null && (t && (_t = Wt.alternate, _t !== null && st.delete(_t.key === null ? dt : _t.key)), h = u(
          Wt,
          h,
          dt
        ), zt === null ? F = Wt : zt.sibling = Wt, zt = Wt);
      return t && st.forEach(function(ta) {
        return e(b, ta);
      }), xt && hl(b, dt), F;
    }
    function I(b, h, S, M) {
      if (S == null) throw Error(f(151));
      for (var F = null, zt = null, st = h, dt = h = 0, Wt = null, _t = S.next(); st !== null && !_t.done; dt++, _t = S.next()) {
        st.index > dt ? (Wt = st, st = null) : Wt = st.sibling;
        var ta = y(b, st, _t.value, M);
        if (ta === null) {
          st === null && (st = Wt);
          break;
        }
        t && st && ta.alternate === null && e(b, st), h = u(ta, h, dt), zt === null ? F = ta : zt.sibling = ta, zt = ta, st = Wt;
      }
      if (_t.done)
        return l(b, st), xt && hl(b, dt), F;
      if (st === null) {
        for (; !_t.done; dt++, _t = S.next())
          _t = A(b, _t.value, M), _t !== null && (h = u(_t, h, dt), zt === null ? F = _t : zt.sibling = _t, zt = _t);
        return xt && hl(b, dt), F;
      }
      for (st = a(st); !_t.done; dt++, _t = S.next())
        _t = j(st, b, dt, _t.value, M), _t !== null && (t && (Wt = _t.alternate, Wt !== null && st.delete(
          Wt.key === null ? dt : Wt.key
        )), h = u(_t, h, dt), zt === null ? F = _t : zt.sibling = _t, zt = _t);
      return t && st.forEach(function(uy) {
        return e(b, uy);
      }), xt && hl(b, dt), F;
    }
    function pt(b, h, S, M) {
      if (typeof S == "object" && S !== null && S.type === H && S.key === null && S.props.ref === void 0 && (S = S.props.children), typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case ft:
            t: {
              for (var F = S.key; h !== null; ) {
                if (h.key === F) {
                  if (F = S.type, F === H) {
                    if (h.tag === 7) {
                      l(
                        b,
                        h.sibling
                      ), M = n(
                        h,
                        S.props.children
                      ), Ul(M, S), M.return = b, b = M;
                      break t;
                    }
                  } else if (h.elementType === F || typeof F == "object" && F !== null && F.$$typeof === et && ga(F) === h.type) {
                    l(
                      b,
                      h.sibling
                    ), M = n(h, S.props), Ul(M, S), M.return = b, b = M;
                    break t;
                  }
                  l(b, h);
                  break;
                } else e(b, h);
                h = h.sibling;
              }
              S.type === H ? (M = ra(
                S.props.children,
                b.mode,
                M,
                S.key
              ), Ul(M, S), M.return = b, b = M) : (M = Gu(
                S.type,
                S.key,
                S.props,
                null,
                b.mode,
                M
              ), Ul(M, S), M.return = b, b = M);
            }
            return c(b);
          case X:
            t: {
              for (F = S.key; h !== null; ) {
                if (h.key === F)
                  if (h.tag === 4 && h.stateNode.containerInfo === S.containerInfo && h.stateNode.implementation === S.implementation) {
                    l(
                      b,
                      h.sibling
                    ), M = n(h, S.children || []), M.return = b, b = M;
                    break t;
                  } else {
                    l(b, h);
                    break;
                  }
                else e(b, h);
                h = h.sibling;
              }
              M = Lc(S, b.mode, M), M.return = b, b = M;
            }
            return c(b);
          case et:
            return S = ga(S), pt(
              b,
              h,
              S,
              M
            );
        }
        if (Mt(S))
          return V(
            b,
            h,
            S,
            M
          );
        if (lt(S)) {
          if (F = lt(S), typeof F != "function") throw Error(f(150));
          return S = F.call(S), I(
            b,
            h,
            S,
            M
          );
        }
        if (typeof S.then == "function")
          return pt(
            b,
            h,
            $u(S),
            M
          );
        if (S.$$typeof === it)
          return pt(
            b,
            h,
            Ju(b, S),
            M
          );
        Iu(b, S);
      }
      return typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint" ? (S = "" + S, h !== null && h.tag === 6 ? (l(b, h.sibling), M = n(h, S), M.return = b, b = M) : (l(b, h), M = Yc(S, b.mode, M), M.return = b, b = M), c(b)) : l(b, h);
    }
    return function(b, h, S, M) {
      try {
        qn = 0;
        var F = pt(
          b,
          h,
          S,
          M
        );
        return Ja = null, F;
      } catch (st) {
        if (st === Ka || st === Fu) throw st;
        var zt = pe(29, st, null, b.mode);
        return zt.lanes = M, zt.return = b, zt;
      }
    };
  }
  var pa = bo(!0), xo = bo(!1), Hl = !1;
  function Fc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Wc(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Bl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Yl(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Dt & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = qu(t), lo(t, null, l), e;
    }
    return Lu(t, a, e, l), qu(t);
  }
  function Gn(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, uf(t, l);
    }
  }
  function $c(t, e) {
    var l = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, u = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var c = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = c : u = u.next = c, l = l.next;
        } while (l !== null);
        u === null ? n = u = e : u = u.next = e;
      } else n = u = e;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var Ic = !1;
  function Xn() {
    if (Ic) {
      var t = Za;
      if (t !== null) throw t;
    }
  }
  function Qn(t, e, l, a) {
    Ic = !1;
    var n = t.updateQueue;
    Hl = !1;
    var u = n.firstBaseUpdate, c = n.lastBaseUpdate, s = n.shared.pending;
    if (s !== null) {
      n.shared.pending = null;
      var o = s, x = o.next;
      o.next = null, c === null ? u = x : c.next = x, c = o;
      var E = t.alternate;
      E !== null && (E = E.updateQueue, s = E.lastBaseUpdate, s !== c && (s === null ? E.firstBaseUpdate = x : s.next = x, E.lastBaseUpdate = o));
    }
    if (u !== null) {
      var A = n.baseState;
      c = 0, E = x = o = null, s = u;
      do {
        var y = s.lane & -536870913, j = y !== s.lane;
        if (j ? (At & y) === y : (a & y) === y) {
          y !== 0 && y === ha && (Ic = !0), E !== null && (E = E.next = {
            lane: 0,
            tag: s.tag,
            payload: s.payload,
            callback: null,
            next: null
          });
          t: {
            var V = t, I = s;
            y = e;
            var pt = l;
            switch (I.tag) {
              case 1:
                if (V = I.payload, typeof V == "function") {
                  A = V.call(pt, A, y);
                  break t;
                }
                A = V;
                break t;
              case 3:
                V.flags = V.flags & -65537 | 128;
              case 0:
                if (V = I.payload, y = typeof V == "function" ? V.call(pt, A, y) : V, y == null) break t;
                A = W({}, A, y);
                break t;
              case 2:
                Hl = !0;
            }
          }
          y = s.callback, y !== null && (t.flags |= 64, j && (t.flags |= 8192), j = n.callbacks, j === null ? n.callbacks = [y] : j.push(y));
        } else
          j = {
            lane: y,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null
          }, E === null ? (x = E = j, o = A) : E = E.next = j, c |= y;
        if (s = s.next, s === null) {
          if (s = n.shared.pending, s === null)
            break;
          j = s, s = j.next, j.next = null, n.lastBaseUpdate = j, n.shared.pending = null;
        }
      } while (!0);
      E === null && (o = A), n.baseState = o, n.firstBaseUpdate = x, n.lastBaseUpdate = E, u === null && (n.shared.lanes = 0), Zl |= c, t.lanes = c, t.memoizedState = A;
    }
  }
  function So(t, e) {
    if (typeof t != "function")
      throw Error(f(191, t));
    t.call(e);
  }
  function jo(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        So(l[t], e);
  }
  var Ll = we(null), Pu = we(0);
  function Eo(t, e) {
    t = Sl, G(Pu, t), G(Ll, e), Sl = t | e.baseLanes;
  }
  function Pc() {
    G(Pu, Sl), G(Ll, Ll.current);
  }
  function ts() {
    Sl = Pu.current, $t(Ll), $t(Pu);
  }
  var ue = we(null), fe = null;
  function ql(t) {
    var e = t.alternate;
    G(ie, ie.current & 1), G(ue, t), fe === null && (e === null || Ll.current !== null || e.memoizedState !== null) && (fe = t);
  }
  function es(t) {
    G(ie, ie.current), G(ue, t), fe === null && (fe = t);
  }
  function To(t) {
    t.tag === 22 ? (G(ie, ie.current), G(ue, t), fe === null && (fe = t)) : Gl();
  }
  function Gl() {
    G(ie, ie.current), G(ue, ue.current);
  }
  function ze(t) {
    $t(ue), fe === t && (fe = null), $t(ie);
  }
  var ie = we(0);
  function Vn(t, e) {
    G(ue, ue.current), G(ie, e);
  }
  function ls(t) {
    $t(ie), $t(ue), fe === t && (fe = null);
  }
  function ti(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Tr(l) || Nr(l)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var yl = 0, yt = null, Bt = null, kt = null, ei = !1, ka = !1, ba = !1, li = 0, Zn = 0, Fa = null, Mv = 0;
  function Vt() {
    throw Error(f(321));
  }
  function as(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Ae(t[l], e[l])) return !1;
    return !0;
  }
  function ns(t, e, l, a, n, u) {
    return yl = u, yt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, $.H = t === null || t.memoizedState === null ? cd : sd, ba = !1, u = l(a, n), ba = !1, ka && (u = Mo(
      e,
      l,
      a,
      n
    )), No(t), u;
  }
  function No(t) {
    $.H = ri;
    var e = Bt !== null && Bt.next !== null;
    if (yl = 0, kt = Bt = yt = null, ei = !1, Zn = 0, Fa = null, e) throw Error(f(300));
    t === null || Ft || (t = t.dependencies, t !== null && Ku(t) && (Ft = !0));
  }
  function Mo(t, e, l, a) {
    yt = t;
    var n = 0;
    do {
      if (ka && (Fa = null), Zn = 0, ka = !1, 25 <= n) throw Error(f(301));
      if (n += 1, kt = Bt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      $.H = wv, u = e(l, a);
    } while (ka);
    return u;
  }
  function Av() {
    var t = $.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Kn(e) : e, t = t.useState()[0], (Bt !== null ? Bt.memoizedState : null) !== t && (yt.flags |= 1024), e;
  }
  function us() {
    var t = li !== 0;
    return li = 0, t;
  }
  function is(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function cs(t) {
    if (ei) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      ei = !1;
    }
    yl = 0, kt = Bt = yt = null, ka = !1, Zn = li = 0, Fa = null;
  }
  function de() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return kt === null ? yt.memoizedState = kt = t : kt = kt.next = t, kt;
  }
  function Kt() {
    if (Bt === null) {
      var t = yt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Bt.next;
    var e = kt === null ? yt.memoizedState : kt.next;
    if (e !== null)
      kt = e, Bt = t;
    else {
      if (t === null)
        throw yt.alternate === null ? Error(f(467)) : Error(f(310));
      Bt = t, t = {
        memoizedState: Bt.memoizedState,
        baseState: Bt.baseState,
        baseQueue: Bt.baseQueue,
        queue: Bt.queue,
        next: null
      }, kt === null ? yt.memoizedState = kt = t : kt = kt.next = t;
    }
    return kt;
  }
  function ai() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Kn(t) {
    var e = Zn;
    return Zn += 1, Fa === null && (Fa = []), t = go(Fa, t, e), e = yt, (kt === null ? e.memoizedState : kt.next) === null && (e = e.alternate, $.H = e === null || e.memoizedState === null ? cd : sd), t;
  }
  function ni(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Kn(t);
      if (t.$$typeof === D) return;
      if (t.$$typeof === it) return ne(t);
    }
    throw Error(f(438, String(t)));
  }
  function ss(t) {
    var e = null, l = yt.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = yt.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = ai(), yt.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = mt;
    return e.index++, l;
  }
  function pl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ui(t) {
    var e = Kt();
    return rs(e, Bt, t);
  }
  function rs(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(f(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue, u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var c = n.next;
        n.next = u.next, u.next = c;
      }
      e.baseQueue = n = u, a.pending = null;
    }
    if (u = t.baseState, n === null) t.memoizedState = u;
    else {
      e = n.next;
      var s = c = null, o = null, x = e, E = !1;
      do {
        var A = x.lane & -536870913;
        if (A !== x.lane ? (At & A) === A : (yl & A) === A) {
          var y = x.revertLane;
          if (y === 0)
            o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: x.action,
              hasEagerState: x.hasEagerState,
              eagerState: x.eagerState,
              next: null
            }), A === ha && (E = !0);
          else if ((yl & y) === y) {
            x = x.next, y === ha && (E = !0);
            continue;
          } else
            A = {
              lane: 0,
              revertLane: x.revertLane,
              gesture: null,
              action: x.action,
              hasEagerState: x.hasEagerState,
              eagerState: x.eagerState,
              next: null
            }, o === null ? (s = o = A, c = u) : o = o.next = A, yt.lanes |= y, Zl |= y;
          A = x.action, ba && l(u, A), u = x.hasEagerState ? x.eagerState : l(u, A);
        } else
          y = {
            lane: A,
            revertLane: x.revertLane,
            gesture: x.gesture,
            action: x.action,
            hasEagerState: x.hasEagerState,
            eagerState: x.eagerState,
            next: null
          }, o === null ? (s = o = y, c = u) : o = o.next = y, yt.lanes |= A, Zl |= A;
        x = x.next;
      } while (x !== null && x !== e);
      if (o === null ? c = u : o.next = s, !Ae(u, t.memoizedState) && (Ft = !0, E && (l = Za, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = c, t.baseQueue = o, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function fs(t) {
    var e = Kt(), l = e.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var c = n = n.next;
      do
        u = t(u, c.action), c = c.next;
      while (c !== n);
      Ae(u, e.memoizedState) || (Ft = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function Ao(t, e, l) {
    var a = yt, n = Kt(), u = xt;
    if (u) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = e();
    var c = !Ae(
      (Bt || n).memoizedState,
      l
    );
    if (c && (n.memoizedState = l, Ft = !0), n = n.queue, ms(_o.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || c || kt !== null && (kt.memoizedState.tag & 1) !== 0, Wa(
      t ? 9 : 8,
      { destroy: void 0 },
      Oo.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, Yt === null) throw Error(f(349));
      u || (yl & 127) !== 0 || zo(a, e, l);
    }
    return l;
  }
  function zo(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = yt.updateQueue, e === null ? (e = ai(), yt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function Oo(t, e, l, a) {
    e.value = l, e.getSnapshot = a, Co(e) && Do(t);
  }
  function _o(t, e, l) {
    return l(function() {
      Co(e) && Do(t);
    });
  }
  function Co(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Ae(t, l);
    } catch {
      return !0;
    }
  }
  function Do(t) {
    var e = sa(t, 2);
    e !== null && je(e, t, 2);
  }
  function os(t) {
    var e = de();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), ba) {
        zl(!0);
        try {
          l();
        } finally {
          zl(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: pl,
      lastRenderedState: t
    }, e;
  }
  function Ro(t, e, l, a) {
    return t.baseState = l, rs(
      t,
      Bt,
      typeof a == "function" ? a : pl
    );
  }
  function zv(t, e, l, a, n) {
    if (si(t)) throw Error(f(485));
    if (t = e.action, t !== null) {
      var u = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(c) {
          u.listeners.push(c);
        }
      };
      $.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, wo(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function wo(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = $.T, c = {};
      c.types = u !== null ? u.types : null, $.T = c;
      try {
        var s = l(n, a), o = $.S;
        o !== null && o(c, s), Uo(t, e, s);
      } catch (x) {
        ds(t, e, x);
      } finally {
        u !== null && c.types !== null && (u.types = c.types), $.T = u;
      }
    } else
      try {
        u = l(n, a), Uo(t, e, u);
      } catch (x) {
        ds(t, e, x);
      }
  }
  function Uo(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Ho(t, e, a);
      },
      function(a) {
        return ds(t, e, a);
      }
    ) : Ho(t, e, l);
  }
  function Ho(t, e, l) {
    e.status = "fulfilled", e.value = l, Bo(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, wo(t, l)));
  }
  function ds(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, Bo(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Bo(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Yo(t, e) {
    return e;
  }
  function Lo(t, e) {
    if (xt) {
      var l = Yt.formState;
      if (l !== null) {
        t: {
          var a = yt;
          if (xt) {
            if (Lt) {
              e: {
                for (var n = Lt, u = Ge; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break e;
                  }
                  if (n = Qe(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break e;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                Lt = Qe(
                  n.nextSibling
                ), a = n.data === "F!";
                break t;
              }
            }
            Rl(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return l = de(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Yo,
      lastRenderedState: e
    }, l.queue = a, l = nd.bind(
      null,
      yt,
      a
    ), a.dispatch = l, a = os(!1), u = ps.bind(
      null,
      yt,
      !1,
      a.queue
    ), a = de(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = zv.bind(
      null,
      yt,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function qo(t) {
    var e = Kt();
    return Go(e, Bt, t);
  }
  function Go(t, e, l) {
    if (e = rs(
      t,
      e,
      Yo
    )[0], t = ui(pl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Kn(e);
      } catch (c) {
        throw c === Ka ? Fu : c;
      }
    else a = e;
    e = Kt();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (yt.flags |= 2048, Wa(
      9,
      { destroy: void 0 },
      Ov.bind(null, n, l),
      null
    )), [a, u, t];
  }
  function Ov(t, e) {
    t.action = e;
  }
  function Xo(t) {
    var e = Kt(), l = Bt;
    if (l !== null)
      return Go(e, l, t);
    Kt(), e = e.memoizedState, l = Kt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function Wa(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = yt.updateQueue, e === null && (e = ai(), yt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Qo() {
    return Kt().memoizedState;
  }
  function ii(t, e, l, a) {
    var n = de();
    yt.flags |= t, n.memoizedState = Wa(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function ci(t, e, l, a) {
    var n = Kt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Bt !== null && a !== null && as(a, Bt.memoizedState.deps) ? n.memoizedState = Wa(e, u, l, a) : (yt.flags |= t, n.memoizedState = Wa(
      1 | e,
      u,
      l,
      a
    ));
  }
  function Vo(t, e) {
    ii(8390656, 8, t, e);
  }
  function ms(t, e) {
    ci(2048, 8, t, e);
  }
  function _v(t) {
    yt.flags |= 4;
    var e = yt.updateQueue;
    if (e === null)
      e = ai(), yt.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function Zo(t) {
    var e = Kt().memoizedState;
    return _v({ ref: e, nextImpl: t }), function() {
      if ((Dt & 2) !== 0) throw Error(f(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Ko(t, e) {
    return ci(4, 2, t, e);
  }
  function Jo(t, e) {
    return ci(4, 4, t, e);
  }
  function ko(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function() {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function Fo(t, e, l) {
    l = l != null ? l.concat([t]) : null, ci(4, 4, ko.bind(null, e, t), l);
  }
  function hs() {
  }
  function Wo(t, e) {
    var l = Kt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && as(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function $o(t, e) {
    var l = Kt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && as(e, a[1]))
      return a[0];
    if (a = t(), ba) {
      zl(!0);
      try {
        t();
      } finally {
        zl(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function vs(t, e, l) {
    return l === void 0 || (yl & 1073741824) !== 0 && (At & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = cm(), yt.lanes |= t, Zl |= t, l);
  }
  function Io(t, e, l, a) {
    return Ae(l, e) ? l : Ll.current !== null ? (t = vs(t, l, a), Ae(t, e) || (Ft = !0), t) : (yl & 106) === 0 || (yl & 1073741824) !== 0 && (At & 261930) === 0 ? (Ft = !0, t.memoizedState = l) : (t = cm(), yt.lanes |= t, Zl |= t, e);
  }
  function Po(t, e, l, a, n) {
    var u = ot.p;
    ot.p = u !== 0 && 8 > u ? u : 8;
    var c = $.T, s = {};
    s.types = c !== null ? c.types : null, $.T = s, ps(t, !1, e, l);
    try {
      var o = n(), x = $.S;
      if (x !== null && x(s, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var E = Nv(
          o,
          a
        );
        Jn(
          t,
          e,
          E,
          De(t)
        );
      } else
        Jn(
          t,
          e,
          a,
          De(t)
        );
    } catch (A) {
      Jn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: A },
        De()
      );
    } finally {
      ot.p = u, c !== null && s.types !== null && (c.types = s.types), $.T = c;
    }
  }
  function Cv() {
  }
  function gs(t, e, l, a) {
    if (t.tag !== 5) throw Error(f(476));
    var n = td(t).queue;
    Po(
      t,
      n,
      e,
      ve,
      l === null ? Cv : function() {
        return ed(t), l(a);
      }
    );
  }
  function td(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: ve,
      baseState: ve,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: pl,
        lastRenderedState: ve
      },
      next: null
    };
    var l = {};
    return e.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: pl,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function ed(t) {
    var e = td(t);
    e.next === null && (e = t.alternate.memoizedState), Jn(
      t,
      e.next.queue,
      {},
      De()
    );
  }
  function ys() {
    return ne(gn);
  }
  function ld() {
    return Kt().memoizedState;
  }
  function ad() {
    return Kt().memoizedState;
  }
  function Dv(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = De();
          t = Bl(l);
          var a = Yl(e, t, l);
          a !== null && (je(a, e, l), Gn(a, e, l)), e = { cache: Zc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Rv(t, e, l) {
    var a = De();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, si(t) ? ud(e, l) : (l = Hc(t, e, l, a), l !== null && (je(l, t, a), id(l, e, a)));
  }
  function nd(t, e, l) {
    var a = De();
    Jn(t, e, l, a);
  }
  function Jn(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (si(t)) ud(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var c = e.lastRenderedState, s = u(c, l);
          if (n.hasEagerState = !0, n.eagerState = s, Ae(s, c))
            return Lu(t, e, n, 0), Yt === null && Yu(), !1;
        } catch {
        }
      if (l = Hc(t, e, n, a), l !== null)
        return je(l, t, a), id(l, e, a), !0;
    }
    return !1;
  }
  function ps(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: sr(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, si(t)) {
      if (e) throw Error(f(479));
    } else
      e = Hc(
        t,
        l,
        a,
        2
      ), e !== null && je(e, t, 2);
  }
  function si(t) {
    var e = t.alternate;
    return t === yt || e !== null && e === yt;
  }
  function ud(t, e) {
    ka = ei = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function id(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, uf(t, l);
    }
  }
  var ri = {
    readContext: ne,
    use: ni,
    useCallback: Vt,
    useContext: Vt,
    useEffect: Vt,
    useImperativeHandle: Vt,
    useLayoutEffect: Vt,
    useInsertionEffect: Vt,
    useMemo: Vt,
    useReducer: Vt,
    useRef: Vt,
    useState: Vt,
    useDebugValue: Vt,
    useDeferredValue: Vt,
    useTransition: Vt,
    useSyncExternalStore: Vt,
    useId: Vt,
    useHostTransitionStatus: Vt,
    useFormState: Vt,
    useActionState: Vt,
    useOptimistic: Vt,
    useMemoCache: Vt,
    useCacheRefresh: Vt,
    useEffectEvent: Vt
  }, cd = {
    readContext: ne,
    use: ni,
    useCallback: function(t, e) {
      return de().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: ne,
    useEffect: Vo,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, ii(
        4194308,
        4,
        ko.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return ii(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      ii(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = de();
      e = e === void 0 ? null : e;
      var a = t();
      if (ba) {
        zl(!0);
        try {
          t();
        } finally {
          zl(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = de();
      if (l !== void 0) {
        var n = l(e);
        if (ba) {
          zl(!0);
          try {
            l(e);
          } finally {
            zl(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = Rv.bind(
        null,
        yt,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = de();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = os(t);
      var e = t.queue, l = nd.bind(null, yt, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: hs,
    useDeferredValue: function(t, e) {
      var l = de();
      return vs(l, t, e);
    },
    useTransition: function() {
      var t = os(!1);
      return t = Po.bind(
        null,
        yt,
        t.queue,
        !0,
        !1
      ), de().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = yt, n = de();
      if (xt) {
        if (l === void 0)
          throw Error(f(407));
        l = l();
      } else {
        if (l = e(), Yt === null)
          throw Error(f(349));
        (At & 127) !== 0 || zo(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, Vo(_o.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, Wa(
        9,
        { destroy: void 0 },
        Oo.bind(
          null,
          a,
          u,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = de(), e = Yt.identifierPrefix;
      if (xt) {
        var l = Pe, a = Ie;
        l = (a & ~(1 << 32 - Ne(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = li++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = Mv++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: ys,
    useFormState: Lo,
    useActionState: Lo,
    useOptimistic: function(t) {
      var e = de();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = ps.bind(
        null,
        yt,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: ss,
    useCacheRefresh: function() {
      return de().memoizedState = Dv.bind(
        null,
        yt
      );
    },
    useEffectEvent: function(t) {
      var e = de(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((Dt & 2) !== 0)
          throw Error(f(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, sd = {
    readContext: ne,
    use: ni,
    useCallback: Wo,
    useContext: ne,
    useEffect: ms,
    useImperativeHandle: Fo,
    useInsertionEffect: Ko,
    useLayoutEffect: Jo,
    useMemo: $o,
    useReducer: ui,
    useRef: Qo,
    useState: function() {
      return ui(pl);
    },
    useDebugValue: hs,
    useDeferredValue: function(t, e) {
      var l = Kt();
      return Io(
        l,
        Bt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = ui(pl)[0], e = Kt().memoizedState;
      return [
        typeof t == "boolean" ? t : Kn(t),
        e
      ];
    },
    useSyncExternalStore: Ao,
    useId: ld,
    useHostTransitionStatus: ys,
    useFormState: qo,
    useActionState: qo,
    useOptimistic: function(t, e) {
      var l = Kt();
      return Ro(l, Bt, t, e);
    },
    useMemoCache: ss,
    useCacheRefresh: ad,
    useEffectEvent: Zo
  }, wv = {
    readContext: ne,
    use: ni,
    useCallback: Wo,
    useContext: ne,
    useEffect: ms,
    useImperativeHandle: Fo,
    useInsertionEffect: Ko,
    useLayoutEffect: Jo,
    useMemo: $o,
    useReducer: fs,
    useRef: Qo,
    useState: function() {
      return fs(pl);
    },
    useDebugValue: hs,
    useDeferredValue: function(t, e) {
      var l = Kt();
      return Bt === null ? vs(l, t, e) : Io(
        l,
        Bt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = fs(pl)[0], e = Kt().memoizedState;
      return [
        typeof t == "boolean" ? t : Kn(t),
        e
      ];
    },
    useSyncExternalStore: Ao,
    useId: ld,
    useHostTransitionStatus: ys,
    useFormState: Xo,
    useActionState: Xo,
    useOptimistic: function(t, e) {
      var l = Kt();
      return Bt !== null ? Ro(l, Bt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: ss,
    useCacheRefresh: ad,
    useEffectEvent: Zo
  };
  function bs(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : W({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var xs = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = De(), n = Bl(a);
      n.payload = e, l != null && (n.callback = l), e = Yl(t, n, a), e !== null && (je(e, t, a), Gn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = De(), n = Bl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Yl(t, n, a), e !== null && (je(e, t, a), Gn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = De(), a = Bl(l);
      a.tag = 2, e != null && (a.callback = e), e = Yl(t, a, l), e !== null && (je(e, t, l), Gn(e, t, l));
    }
  };
  function rd(t, e, l, a, n, u, c) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, c) : e.prototype && e.prototype.isPureReactComponent ? !Rn(l, a) || !Rn(n, u) : !0;
  }
  function fd(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && xs.enqueueReplaceState(e, e.state, null);
  }
  function xa(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = W({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function od(t) {
    Bu(t);
  }
  function dd(t) {
    console.error(t);
  }
  function md(t) {
    Bu(t);
  }
  function fi(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function hd(t, e, l) {
    try {
      var a = t.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Ss(t, e, l) {
    return l = Bl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      fi(t, e);
    }, l;
  }
  function vd(t) {
    return t = Bl(t), t.tag = 3, t;
  }
  function gd(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        hd(e, l, a);
      };
    }
    var c = l.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (t.callback = function() {
      hd(e, l, a), typeof n != "function" && (Kl === null ? Kl = /* @__PURE__ */ new Set([this]) : Kl.add(this));
      var s = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: s !== null ? s : ""
      });
    });
  }
  function Uv(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && da(
        e,
        l,
        n,
        !0
      ), l = ue.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return fe === null ? Ci() : l.alternate === null && Zt === 0 && (Zt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Wu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), ur(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === Wu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), ur(t, a, n)), !1;
        }
        throw Error(f(435, l.tag));
      }
      return ur(t, a, n), Ci(), !1;
    }
    if (xt)
      return e = ue.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== Gc && (t = Error(f(422), { cause: a }), Hn(Ye(t, l)))) : (a !== Gc && (e = Error(f(423), {
        cause: a
      }), Hn(
        Ye(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = Ye(a, l), n = Ss(
        t.stateNode,
        a,
        n
      ), $c(t, n), Zt !== 4 && (Zt = 2)), !1;
    var u = Error(f(520), { cause: a });
    if (u = Ye(u, l), eu === null ? eu = [u] : eu.push(u), Zt !== 4 && (Zt = 2), e === null) return !0;
    a = Ye(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = Ss(l.stateNode, a, t), $c(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Kl === null || !Kl.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = vd(n), gd(
              n,
              t,
              l,
              a
            ), $c(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var js = Error(f(461)), Ft = !1;
  function It(t, e, l, a) {
    e.child = t === null ? xo(e, null, l, a) : pa(
      e,
      t.child,
      l,
      a
    );
  }
  function yd(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var c = {};
      for (var s in a)
        s !== "ref" && (c[s] = a[s]);
    } else c = a;
    return ma(e), a = ns(
      t,
      e,
      l,
      c,
      u,
      n
    ), s = us(), t !== null && !Ft ? (is(t, e, n), bl(t, e, n)) : (xt && s && Qu(e), e.flags |= 1, It(t, e, a, n), e.child);
  }
  function pd(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !Bc(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, bd(
        t,
        e,
        u,
        a,
        n
      )) : (t = Gu(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !_s(t, n)) {
      var c = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Rn, l(c, a) && t.ref === e.ref)
        return bl(t, e, n);
    }
    return e.flags |= 1, t = ml(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function bd(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Rn(u, a) && t.ref === e.ref)
        if (Ft = !1, e.pendingProps = a = u, _s(t, n))
          (t.flags & 131072) !== 0 && (Ft = !0);
        else
          return e.lanes = t.lanes, bl(t, e, n);
    }
    return Es(
      t,
      e,
      l,
      a,
      n
    );
  }
  function xd(t, e, l, a) {
    var n = a.children, u = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | l : l, t !== null) {
          for (a = e.child = t.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~u;
        } else a = 0, e.child = null;
        return Sd(
          t,
          e,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && ku(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? Eo(e, u) : Pc(), To(e);
      else
        return a = e.lanes = 536870912, Sd(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (ku(e, u.cachePool), Eo(e, u), Gl(), e.memoizedState = null) : (t !== null && ku(e, null), Pc(), Gl());
    return It(t, e, n, l), e.child;
  }
  function kn(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Sd(t, e, l, a, n) {
    var u = Jc();
    return u = u === null ? null : { parent: Jt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && ku(e, null), Pc(), To(e), t !== null && da(t, e, a, !0), e.childLanes = n, null;
  }
  function oi(t, e) {
    return e = di(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function jd(t, e, l) {
    return pa(e, t.child, null, l), t = oi(e, e.pendingProps), t.flags |= 2, ze(e), e.memoizedState = null, t;
  }
  function Hv(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (xt) {
        if (a.mode === "hidden")
          return t = oi(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, kn(null, t);
        if (es(e), (t = Lt) ? (t = km(
          t,
          Ge
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Cl !== null ? { id: Ie, overflow: Pe } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = no(t), l.return = e, e.child = l, te = e, Lt = null)) : t = null, t === null) throw Rl(e);
        return e.lanes = 536870912, null;
      }
      return oi(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var c = u.dehydrated;
      if (es(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = jd(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(f(558));
      else if (Ft || da(t, e, l, !1), n = (l & t.childLanes) !== 0, Ft || n) {
        if (Ll.current === null) {
          if (a = Yt, a !== null && (c = cf(a, l), c !== 0 && c !== u.retryLane))
            throw u.retryLane = c, sa(t, c), je(a, t, c), js;
          Ci();
        }
        e = jd(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, Lt = Qe(c.nextSibling), te = e, xt = !0, Dl = null, Ge = !1, t !== null && co(e, t), e = oi(e, a), e.flags |= 134221824;
      return e;
    }
    return t = ml(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function $a(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(f(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Es(t, e, l, a, n) {
    return ma(e), l = ns(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = us(), t !== null && !Ft ? (is(t, e, n), bl(t, e, n)) : (xt && a && Qu(e), e.flags |= 1, It(t, e, l, n), e.child);
  }
  function Ed(t, e, l, a, n, u) {
    return ma(e), e.updateQueue = null, l = Mo(
      e,
      a,
      l,
      n
    ), No(t), a = us(), t !== null && !Ft ? (is(t, e, u), bl(t, e, u)) : (xt && a && Qu(e), e.flags |= 1, It(t, e, l, u), e.child);
  }
  function Td(t, e, l, a, n) {
    if (ma(e), e.stateNode === null) {
      var u = Ga, c = l.contextType;
      typeof c == "object" && c !== null && (u = ne(c)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = xs, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, Fc(e), c = l.contextType, u.context = typeof c == "object" && c !== null ? ne(c) : Ga, u.state = e.memoizedState, c = l.getDerivedStateFromProps, typeof c == "function" && (bs(
        e,
        l,
        c,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (c = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), c !== u.state && xs.enqueueReplaceState(u, u.state, null), Qn(e, a, u, n), Xn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var s = e.memoizedProps, o = xa(l, s);
      u.props = o;
      var x = u.context, E = l.contextType;
      c = Ga, typeof E == "object" && E !== null && (c = ne(E));
      var A = l.getDerivedStateFromProps;
      E = typeof A == "function" || typeof u.getSnapshotBeforeUpdate == "function", s = e.pendingProps !== s, E || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (s || x !== c) && fd(
        e,
        u,
        a,
        c
      ), Hl = !1;
      var y = e.memoizedState;
      u.state = y, Qn(e, a, u, n), Xn(), x = e.memoizedState, s || y !== x || Hl ? (typeof A == "function" && (bs(
        e,
        l,
        A,
        a
      ), x = e.memoizedState), (o = Hl || rd(
        e,
        l,
        o,
        a,
        y,
        x,
        c
      )) ? (E || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = x), u.props = a, u.state = x, u.context = c, a = o) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, Wc(t, e), c = e.memoizedProps, E = xa(l, c), u.props = E, A = e.pendingProps, y = u.context, x = l.contextType, o = Ga, typeof x == "object" && x !== null && (o = ne(x)), s = l.getDerivedStateFromProps, (x = typeof s == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c !== A || y !== o) && fd(
        e,
        u,
        a,
        o
      ), Hl = !1, y = e.memoizedState, u.state = y, Qn(e, a, u, n), Xn();
      var j = e.memoizedState;
      c !== A || y !== j || Hl || t !== null && t.dependencies !== null && Ku(t.dependencies) ? (typeof s == "function" && (bs(
        e,
        l,
        s,
        a
      ), j = e.memoizedState), (E = Hl || rd(
        e,
        l,
        E,
        a,
        y,
        j,
        o
      ) || t !== null && t.dependencies !== null && Ku(t.dependencies)) ? (x || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, j, o), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        j,
        o
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && y === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && y === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = j), u.props = a, u.state = j, u.context = o, a = E) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && y === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && y === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return u = a, $a(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = pa(
      e,
      t.child,
      null,
      n
    ), e.child = pa(
      e,
      null,
      l,
      n
    )) : It(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = bl(
      t,
      e,
      n
    ), t;
  }
  function Nd(t, e, l, a) {
    return fa(), e.flags |= 256, It(t, e, l, a), e.child;
  }
  var Ts = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Ns(t) {
    return { baseLanes: t, cachePool: ho() };
  }
  function Ms(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Ce), t;
  }
  function Md(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, c;
    if ((c = u) || (c = t !== null && t.memoizedState === null ? !1 : (ie.current & 2) !== 0), c && (n = !0, e.flags &= -129), c = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (xt) {
        if (n ? ql(e) : Gl(), (t = Lt) ? (t = km(
          t,
          Ge
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Cl !== null ? { id: Ie, overflow: Pe } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = no(t), l.return = e, e.child = l, te = e, Lt = null)) : t = null, t === null) throw Rl(e);
        return Nr(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (Gl(), n = e.mode, u = di(
        { mode: "hidden", children: u },
        n
      ), a = ra(
        a,
        n,
        l,
        null
      ), u.return = e, a.return = e, u.sibling = a, e.child = u, a = e.child, a.memoizedState = Ns(l), a.childLanes = Ms(
        t,
        c,
        l
      ), e.memoizedState = Ts, kn(null, a)) : (ql(e), As(e, u));
    }
    var s = t.memoizedState;
    if (s !== null) {
      var o = s.dehydrated;
      if (o !== null)
        return Bv(
          t,
          e,
          u,
          c,
          a,
          o,
          s,
          l
        );
    }
    return n ? (Gl(), n = a.fallback, u = e.mode, s = t.child, o = s.sibling, a = ml(s, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = s.subtreeFlags & 1206910976, o !== null ? n = ml(o, n) : (n = ra(
      n,
      u,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, kn(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = Ns(l) : (u = n.cachePool, u !== null ? (s = Jt._currentValue, u = u.parent !== s ? { parent: s, pool: s } : u) : u = ho(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = Ms(
      t,
      c,
      l
    ), e.memoizedState = Ts, kn(t.child, a)) : (ql(e), l = t.child, t = l.sibling, l = ml(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (c = e.deletions, c === null ? (e.deletions = [t], e.flags |= 16) : c.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function As(t, e) {
    return e = di(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function di(t, e) {
    return t = pe(22, t, null, e), t.lanes = 0, t;
  }
  function mi(t, e, l) {
    return pa(e, t.child, null, l), t = As(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Bv(t, e, l, a, n, u, c, s) {
    if (l)
      return e.flags & 256 ? (ql(e), e.flags &= -257, mi(
        t,
        e,
        s
      )) : e.memoizedState !== null ? (Gl(), e.child = t.child, e.flags |= 128, null) : (Gl(), u = n.fallback, c = e.mode, n = di(
        { mode: "visible", children: n.children },
        c
      ), u = ra(
        u,
        c,
        s,
        null
      ), u.flags |= 2, n.return = e, u.return = e, n.sibling = u, e.child = n, pa(e, t.child, null, s), n = e.child, n.memoizedState = Ns(s), n.childLanes = Ms(
        t,
        a,
        s
      ), e.memoizedState = Ts, kn(null, n));
    if (ql(e), Nr(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var o = a.dgst;
      return a = o, a !== "" && (n = Error(f(419)), n.stack = "", n.digest = a, Hn({ value: n, source: null, stack: null })), mi(
        t,
        e,
        s
      );
    }
    if (Ft || da(t, e, s, !1), a = (s & t.childLanes) !== 0, Ft || a) {
      if (Ll.current !== null)
        return mi(
          t,
          e,
          s
        );
      if (a = Yt, a !== null && (n = cf(
        a,
        s
      ), n !== 0 && n !== c.retryLane))
        throw c.retryLane = n, sa(t, n), je(a, t, n), js;
      return Tr(u) || Ci(), mi(
        t,
        e,
        s
      );
    }
    return Tr(u) ? (e.flags |= 192, e.child = t.child, null) : (t = c.treeContext, Lt = Qe(u.nextSibling), te = e, xt = !0, Dl = null, Ge = !1, t !== null && co(e, t), e = As(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function Ad(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Zu(t.return, e, l);
  }
  function zd(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && ti(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function hi(t, e, l, a, n, u) {
    var c = t.memoizedState;
    c === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: u
    } : (c.isBackwards = e, c.rendering = null, c.renderingStartTime = 0, c.last = a, c.tail = l, c.tailMode = n, c.treeForkCount = u);
  }
  function zs(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function Os(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var c = ie.current;
    if (e.flags & 128)
      return Vn(e, c), null;
    var s = (c & 2) !== 0;
    if (s ? (c = c & 1 | 2, e.flags |= 128) : c &= 1, Vn(e, c), n === "backwards" && t !== null ? (zs(t), It(t, e, a, l), zs(t)) : It(t, e, a, l), a = xt ? Un : 0, !s && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Ad(t, l, e);
        else if (t.tag === 19)
          Ad(t, l, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (n) {
      case "backwards":
        l = zd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, zs(e)), hi(
          e,
          !0,
          n,
          null,
          u,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = e.child, e.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && ti(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        hi(
          e,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        hi(
          e,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        l = zd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), hi(
          e,
          !1,
          n,
          l,
          u,
          a
        );
    }
    return e.child;
  }
  function Od(t, e, l) {
    var a = e.pendingProps;
    return wl(e, e.type, a.value), It(t, e, a.children, l), e.child;
  }
  function bl(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Zl |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (da(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(f(153));
    if (e.child !== null) {
      for (t = e.child, l = ml(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = ml(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function _s(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Ku(t)));
  }
  function Yv(t, e, l) {
    switch (e.tag) {
      case 3:
        bu(e, e.stateNode.containerInfo), wl(e, Jt, t.memoizedState.cache), fa();
        break;
      case 27:
      case 5:
        ac(e);
        break;
      case 4:
        bu(e, e.stateNode.containerInfo);
        break;
      case 10:
        wl(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, es(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return ql(e), e.flags |= 128, null;
          a = da(
            t,
            e,
            l,
            !1
          );
          var n = e.child.childLanes;
          return a || (l & n) !== 0 ? Md(t, e, l) : (ql(e), t = bl(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        ql(e);
        break;
      case 19:
        if (e.flags & 128)
          return Os(
            t,
            e,
            l
          );
        if (n = (t.flags & 128) !== 0, a = (l & e.childLanes) !== 0, a || (da(
          t,
          e,
          l,
          !1
        ), a = (l & e.childLanes) !== 0), n) {
          if (a)
            return Os(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Vn(e, ie.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, xd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        wl(e, Jt, t.memoizedState.cache);
    }
    return bl(t, e, l);
  }
  function _d(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Ft = !0;
      else {
        if (!_s(t, l) && (e.flags & 128) === 0)
          return Ft = !1, Yv(
            t,
            e,
            l
          );
        Ft = (t.flags & 131072) !== 0;
      }
    else
      Ft = !1, xt && (e.flags & 1048576) !== 0 && io(e, Un, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = ga(e.elementType), e.type = t, typeof t == "function")
            Bc(t) ? (a = xa(t, a), e.tag = 1, e = Td(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = Es(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === C) {
                e.tag = 11, e = yd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === ct) {
                e.tag = 14, e = pd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === it) {
                e.tag = 10, e.type = t, e = Od(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = jt(t) || t, Error(f(306, e, ""));
          }
        }
        return e;
      case 0:
        return Es(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return a = e.type, n = xa(
          a,
          e.pendingProps
        ), Td(
          t,
          e,
          a,
          n,
          l
        );
      case 3:
        t: {
          if (bu(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(f(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, Wc(t, e), Qn(e, a, null, l);
          var c = e.memoizedState;
          if (a = c.cache, wl(e, Jt, a), a !== u.cache && Vc(
            e,
            [Jt],
            l,
            !0
          ), Xn(), a = c.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = Nd(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = Ye(
                Error(f(424)),
                e
              ), Hn(n), e = Nd(
                t,
                e,
                a,
                l
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Lt = Qe(t.firstChild), te = e, xt = !0, Dl = null, Ge = !0, l = xo(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (fa(), a === n) {
              e = bl(
                t,
                e,
                l
              );
              break t;
            }
            It(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return $a(t, e), t === null ? (l = eh(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : xt || (e.stateNode = wm(
          e.type,
          e.pendingProps,
          ge.current,
          e
        )) : e.memoizedState = eh(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return ac(e), t === null && xt && (a = e.stateNode = $m(
          e.type,
          e.pendingProps,
          ge.current
        ), te = e, Ge = !0, n = Lt, Fl(e.type) ? (Mr = n, Lt = Qe(a.firstChild)) : Lt = n), It(
          t,
          e,
          e.pendingProps.children,
          l
        ), $a(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && xt && ((n = a = Lt) && (a = Dg(
          a,
          e.type,
          e.pendingProps,
          Ge
        ), a !== null ? (e.stateNode = a, te = e, Lt = Qe(a.firstChild), Ge = !1, n = !0) : n = !1), n || Rl(e)), ac(e), n = e.type, u = e.pendingProps, c = t !== null ? t.memoizedProps : null, a = u.children, yr(n, u) ? a = null : c !== null && yr(n, c) && (e.flags |= 32), e.memoizedState !== null && (n = ns(
          t,
          e,
          Av,
          null,
          null,
          l
        ), gn._currentValue = n), $a(t, e), It(t, e, a, l), e.child;
      case 6:
        return t === null && xt && ((t = l = Lt) && (l = Rg(
          l,
          e.pendingProps,
          Ge
        ), l !== null ? (e.stateNode = l, te = e, Lt = null, t = !0) : t = !1), t || Rl(e)), null;
      case 13:
        return Md(t, e, l);
      case 4:
        return bu(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = pa(
          e,
          null,
          a,
          l
        ) : It(t, e, a, l), e.child;
      case 11:
        return yd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return a = e.pendingProps, $a(t, e), It(t, e, a, l), e.child;
      case 8:
        return It(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return It(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return Od(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, ma(e), n = ne(n), a = a(n), e.flags |= 1, It(t, e, a, l), e.child;
      case 14:
        return pd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return bd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return Os(t, e, l);
      case 31:
        return Hv(t, e, l);
      case 22:
        return xd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return ma(e), a = ne(Jt), t === null ? (n = Jc(), n === null && (n = Yt, u = Zc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, Fc(e), wl(e, Jt, n)) : ((t.lanes & l) !== 0 && (Wc(t, e), Qn(e, null, null, l), Xn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), wl(e, Jt, a)) : (a = u.cache, wl(e, Jt, a), a !== n.cache && Vc(
          e,
          [Jt],
          l,
          !0
        ))), It(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : xt && Qu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : $a(t, e), It(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(f(156, e.tag));
  }
  function xl(t) {
    t.flags |= 4;
  }
  function Cs(t, e, l, a, n) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = l === null ? uh(e, a) : uh(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), u) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (om()) t.flags |= 8192;
        else
          throw ya = Wu, kc;
    } else t.flags &= -16777217;
  }
  function Cd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !ih(e))
      if (om()) t.flags |= 8192;
      else
        throw ya = Wu, kc;
  }
  function vi(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? af() : 536870912, t.lanes |= e, ln |= e);
  }
  function Fn(t, e) {
    if (!xt)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = t.tail, a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (e = t.tail, l = null; e !== null; )
            e.alternate !== null && (l = e), e = e.sibling;
          l === null ? t.tail = null : l.sibling = null;
      }
  }
  function qt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, a = 0;
    if (e)
      for (var n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= a, t.childLanes = l, e;
  }
  function Lv(t, e, l) {
    var a = e.pendingProps;
    switch (qc(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return qt(e), null;
      case 1:
        return qt(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), gl(Jt), za(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Va(e) ? xl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Xc())), qt(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (xl(e), u !== null ? (qt(e), Cd(e, u)) : (qt(e), Cs(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (xl(e), qt(e), Cd(e, u)) : (qt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && xl(e), qt(e), Cs(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (xu(e), l = ge.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && xl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(f(166));
            return qt(e), e.subtreeFlags &= -33554433, null;
          }
          t = bt.current, Va(e) ? so(e) : (t = $m(n, a, l), e.stateNode = t, xl(e));
        }
        return qt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (xu(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && xl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(f(166));
            return qt(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = bt.current, Va(e))
            so(e);
          else {
            var c = iu(
              ge.current
            );
            switch (u) {
              case 1:
                u = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                u = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    u = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    u = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    u = c.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? c.createElement("select", {
                      is: a.is
                    }) : c.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? c.createElement(n, { is: a.is }) : c.createElement(n);
                }
            }
            u[ae] = e, u[ye] = a;
            t: for (c = e.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                u.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === e) break t;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === e)
                  break t;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            e.stateNode = u;
            t: switch (se(u, n, a), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && xl(e);
          }
        }
        return qt(e), e.subtreeFlags &= -33554433, Cs(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && xl(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(f(166));
          if (t = ge.current, Va(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = te, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[ae] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || _m(t.nodeValue, l)), t || Rl(e, !0);
          } else
            t = iu(t).createTextNode(
              a
            ), t[ae] = e, e.stateNode = t;
        }
        return qt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Va(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(f(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(557));
              t[ae] = e;
            } else
              fa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            qt(e), t = !1;
          } else
            l = Xc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (ze(e), e) : (ze(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(f(558));
        }
        return qt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = Va(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(f(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(f(317));
              n[ae] = e;
            } else
              fa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            qt(e), n = !1;
          } else
            n = Xc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (ze(e), e) : (ze(e), null);
        }
        return ze(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), vi(e, e.updateQueue), qt(e), null);
      case 4:
        return za(), t === null && dr(e.stateNode.containerInfo), e.flags |= 67108864, qt(e), null;
      case 10:
        return gl(e.type), qt(e), null;
      case 19:
        if (ls(e), a = e.memoizedState, a === null) return qt(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) Fn(a, !1);
          else {
            if (Zt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = ti(t), u !== null) {
                  for (e.flags |= 128, Fn(a, !1), t = u.updateQueue, e.updateQueue = t, vi(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    ao(l, t), l = l.sibling;
                  return Vn(
                    e,
                    ie.current & 1 | 2
                  ), xt && hl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && Ee() > Ai && (e.flags |= 128, n = !0, Fn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = ti(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, vi(e, t), Fn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !xt)
                return qt(e), null;
            } else
              2 * Ee() - a.renderingStartTime > Ai && l !== 536870912 && (e.flags |= 128, n = !0, Fn(a, !1), e.lanes = 4194304);
          a.isBackwards ? (u.sibling = e.child, e.child = u) : (t = a.last, t !== null ? t.sibling = u : e.child = u, a.last = u);
        }
        if (a.tail !== null) {
          t = a.tail;
          t: {
            for (l = t; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break t;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Ee(), t.sibling = null, u = ie.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || xt ? Vn(e, u) : (l = u, G(ue, e), G(ie, l), fe === null && (fe = e)), xt && hl(e, a.treeForkCount), t;
        }
        return qt(e), null;
      case 22:
      case 23:
        return ze(e), ts(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (qt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : qt(e), l = e.updateQueue, l !== null && vi(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && $t(va), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), gl(Jt), qt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, qt(e), null;
    }
    throw Error(f(156, e.tag));
  }
  function qv(t, e) {
    switch (qc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return gl(Jt), za(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return xu(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (ze(e), e.alternate === null)
            throw Error(f(340));
          fa();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (ze(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(f(340));
          fa();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return ls(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return za(), null;
      case 10:
        return gl(e.type), null;
      case 22:
      case 23:
        return ze(e), ts(), t !== null && $t(va), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return gl(Jt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Dd(t, e) {
    switch (qc(e), e.tag) {
      case 3:
        gl(Jt), za();
        break;
      case 26:
      case 27:
      case 5:
        xu(e);
        break;
      case 4:
        za();
        break;
      case 31:
        e.memoizedState !== null && ze(e);
        break;
      case 13:
        ze(e);
        break;
      case 19:
        ls(e);
        break;
      case 10:
        gl(e.type);
        break;
      case 22:
      case 23:
        ze(e), ts(), t !== null && $t(va);
        break;
      case 24:
        gl(Jt);
    }
  }
  function Wn(t, e) {
    try {
      var l = e.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var u = l.create, c = l.inst;
            a = u(), c.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (s) {
      Ut(e, e.return, s);
    }
  }
  function Xl(t, e, l) {
    try {
      var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var c = a.inst, s = c.destroy;
            if (s !== void 0) {
              c.destroy = void 0, n = e;
              var o = l, x = s;
              try {
                x();
              } catch (E) {
                Ut(
                  n,
                  o,
                  E
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (E) {
      Ut(e, e.return, E);
    }
  }
  function Rd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        jo(e, l);
      } catch (a) {
        Ut(t, t.return, a);
      }
    }
  }
  function wd(t, e, l) {
    l.props = xa(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Ut(t, e, a);
    }
  }
  function tl(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            var n = t.stateNode, u = ol(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = Gm(u)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var c = new Re(t);
              m(
                t.child,
                !1,
                _g,
                c,
                void 0,
                void 0
              ), t.stateNode = c;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(a) : l.current = a;
      }
    } catch (s) {
      Ut(t, e, s);
    }
  }
  function ce(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Ut(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Ut(t, e, n);
        }
      else l.current = null;
  }
  function gi(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        Jm(
          t.stateNode,
          e[l]
        );
  }
  function Ud(t) {
    for (var e = t.return; e !== null && (Rs(e) && Jm(t.stateNode, e.stateNode), !Ds(e)); )
      e = e.return;
  }
  function $n(t) {
    for (var e = t.return; e !== null && (Rs(e) && Cg(t.stateNode, e.stateNode), !Ds(e)); )
      e = e.return;
  }
  function Ds(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Rs(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function ws(t) {
    var e = t.type, l = t.memoizedProps, a = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break t;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      Ut(t, t.return, n);
    }
  }
  function Us(t, e, l) {
    try {
      var a = t.stateNode;
      dg(a, t.type, l, e), a[ye] = e;
    } catch (n) {
      Ut(t, t.return, n);
    }
  }
  function Hd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Fl(t.type) || t.tag === 4;
  }
  function Hs(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Hd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Fl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Bs(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = $e)), gi(t, a), Ct = !0;
    else if (n !== 4 && (n === 27 && (gi(t, a), a = null, Fl(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (Bs(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        Bs(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function yi(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), gi(t, a), Ct = !0;
    else if (n !== 4 && (n === 27 && (gi(t, a), a = null, Fl(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (yi(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        yi(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function Bd(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      se(e, a, l), e[ae] = t, e[ye] = l;
    } catch (u) {
      Ut(t, t.return, u);
    }
  }
  var pi = !1, Oe = null;
  function Yd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (pi = !0);
  }
  var el = null;
  function Ld() {
    var t = el;
    return el = null, t;
  }
  var be = 0;
  function Ia(t, e, l, a, n) {
    return be = 0, qd(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function qd(t, e, l, a, n) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (a !== null) {
          var s = xr(c);
          a.push(s), s.view && (u = !0);
        } else
          u || xr(c).view && (u = !0);
        pi = !0, Lm(
          c,
          be === 0 ? e : e + "_" + be,
          l
        ), be++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || qd(
        t.child,
        e,
        l,
        a,
        n
      ) && (u = !0));
      t = t.sibling;
    }
    return u;
  }
  function ll(t, e) {
    for (; t !== null; )
      t.tag === 5 ? qm(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || ll(
        t.child,
        e
      )), t = t.sibling;
  }
  function bi(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (bi(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(f(544));
          var l = e.name;
          e = dl(e.default, e.share), e !== "none" && (Ia(
            t,
            l,
            e,
            null,
            !1
          ) || ll(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Ys(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = ol(a, l), u = dl(
        a.default,
        l.paired ? a.share : a.enter
      );
      u !== "none" ? Ia(t, n, u, null, !1) ? (bi(t), l.paired || e || cn(t, a.onEnter)) : ll(t.child, !1) : bi(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Ys(t, e), t = t.sibling;
    else bi(t);
  }
  function Ls(t) {
    if (Oe !== null && Oe.size !== 0) {
      var e = Oe;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = e.get(a);
                if (n !== void 0) {
                  var u = dl(
                    l.default,
                    l.share
                  );
                  if (u !== "none" && (Ia(
                    t,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, n.paired = u, u.paired = n, cn(t, l.onShare)) : ll(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            Ls(t);
          }
          t = t.sibling;
        }
    }
  }
  function qs(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = ol(e, t.stateNode), a = Oe !== null ? Oe.get(l) : void 0, n = dl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (Ia(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, Oe.delete(l), cn(t, e.onShare)) : cn(t, e.onExit) : ll(t.child, !1)), Oe !== null && Ls(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        qs(t), t = t.sibling;
    else
      Oe !== null && Ls(t);
  }
  function Gd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = ol(e, t.stateNode);
        e = dl(e.default, e.update), t.flags &= -5, e !== "none" && Ia(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Gd(t);
      t = t.sibling;
    }
  }
  function Gs(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, ll(t.child, !1));
          }
          Gs(t);
        }
        t = t.sibling;
      }
  }
  function xi(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, ll(t.child, !1), Gs(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        xi(t), t = t.sibling;
    else Gs(t);
  }
  function Xd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? ll(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Xd(t), t = t.sibling;
  }
  function Xs(t, e, l, a, n, u, c) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var o = e.stateNode;
        if (u !== null && be < u.length) {
          var x = u[be], E = xr(o);
          (x.view || E.view) && (s = !0);
          var A;
          if (A = (t.flags & 4) === 0)
            if (E.clip) A = !0;
            else {
              A = x.rect;
              var y = E.rect;
              A = A.y !== y.y || A.x !== y.x || A.height !== y.height || A.width !== y.width;
            }
          A && (t.flags |= 4), E.abs ? E = !x.abs : (x = x.rect, E = E.rect, E = x.height !== E.height || x.width !== E.width), E && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Lm(
          o,
          be === 0 ? l : l + "_" + be,
          n
        ), s && (t.flags & 4) !== 0 || (el === null && (el = []), el.push(
          o,
          be === 0 ? a : a + "_" + be,
          e.memoizedProps
        )), be++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && c ? t.flags |= e.flags & 32 : Xs(
        t,
        e.child,
        l,
        a,
        n,
        u,
        c
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function Qd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = ol(l, a), u = dl(l.default, l.update), c;
        c = t.memoizedState, t.memoizedState = null, a = t;
        var s = t.child;
        be = 0, n = Xs(
          a,
          s,
          n,
          n,
          u,
          c,
          !1
        ), (t.flags & 4) !== 0 && n && cn(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Qd(t);
      t = t.sibling;
    }
  }
  var ee = !1, Rt = !1, al = !1, Qs = !1, Vd = typeof WeakSet == "function" ? WeakSet : Set, le = null, nl = !1, In = !1, Si = !1, Vs = !1;
  function Gv(t, e, l) {
    if (t = t.containerInfo, vr = yn, t = Jf(t), _c(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var u = n.anchorOffset, c = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break t;
            }
            var s = 0, o = -1, x = -1, E = 0, A = 0, y = t, j = null;
            e: for (; ; ) {
              for (var V; y !== a || u !== 0 && y.nodeType !== 3 || (o = s + u), y !== c || n !== 0 && y.nodeType !== 3 || (x = s + n), y.nodeType === 3 && (s += y.nodeValue.length), (V = y.firstChild) !== null; )
                j = y, y = V;
              for (; ; ) {
                if (y === t) break e;
                if (j === a && ++E === u && (o = s), j === c && ++A === n && (x = s), (V = y.nextSibling) !== null) break;
                y = j, j = y.parentNode;
              }
              y = V;
            }
            a = o === -1 || x === -1 ? null : { start: o, end: x };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (gr = { focusedElem: t, selectionRange: a }, yn = !1, l = (l & 335544064) === l, le = e, e = l ? 9270 : 1024; le !== null; ) {
      if (t = le, l && (a = t.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          l && qs(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Yd(t), ji(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && qs(a), ji(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Yd(t), ji(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, le = a) : (l && Gd(t), ji(l));
      }
    }
    Oe = null;
  }
  function ji(t) {
    for (; le !== null; ) {
      var e = le, l = t, a = e.alternate, n = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            l = void 0, n = a.memoizedProps, a = a.memoizedState;
            var u = e.stateNode;
            try {
              var c = xa(
                e.type,
                n
              );
              l = u.getSnapshotBeforeUpdate(
                c,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = l;
            } catch (s) {
              Ut(e, e.return, s);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, l = a.nodeType, l === 9)
              Er(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Er(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          l && a !== null && (l = ol(
            a.memoizedProps,
            a.stateNode
          ), n = e.memoizedProps, n = dl(n.default, n.update), n !== "none" && Ia(
            a,
            l,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(f(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, le = a;
        break;
      }
      le = e.return;
    }
  }
  function Zd(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        ul(t, l), a & 4 && Wn(5, l);
        break;
      case 1:
        if (ul(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (c) {
              Ut(l, l.return, c);
            }
          else {
            var n = xa(
              l.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                n,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (c) {
              Ut(
                l,
                l.return,
                c
              );
            }
          }
        a & 64 && Rd(l), a & 512 && tl(l, l.return);
        break;
      case 3:
        if (ul(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
          if (e = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            jo(t, e);
          } catch (c) {
            Ut(l, l.return, c);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Bd(l);
      case 26:
      case 5:
        ul(t, l), e === null && a & 4 && ws(l), a & 512 && tl(l, l.return);
        break;
      case 12:
        ul(t, l);
        break;
      case 31:
        ul(t, l), a & 4 && Fd(t, l);
        break;
      case 13:
        ul(t, l), a & 4 && Wd(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Pv.bind(
          null,
          l
        ), wg(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || ee, !a) {
          var u = e !== null && e.memoizedState !== null || Rt;
          e = ee, n = Rt, ee = a, (Rt = u) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), ke(
            t,
            l,
            a
          )) : ul(t, l), ee = e, Rt = n;
        }
        break;
      case 30:
        ul(t, l), a & 512 && tl(l, l.return);
        break;
      case 7:
        a & 512 && tl(l, l.return);
      default:
        ul(t, l);
    }
  }
  function Zs(t, e) {
    for (t = t.child; t !== null; )
      Kd(t, e), t = t.sibling;
  }
  function Kd(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = t.stateNode, u = t.memoizedProps.style, c = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (o) {
          Ut(t, t.return, o);
        }
        Ks(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Ct = !0;
        } catch (o) {
          Ut(t, t.return, o);
        }
        break;
      case 18:
        try {
          var s = t.stateNode;
          e ? Ym(s, !0) : Ym(t.stateNode, !1);
        } catch (o) {
          Ut(t, t.return, o);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Zs(t, e);
        break;
      default:
        Zs(t, e);
    }
  }
  function Ks(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              Kd(l, a);
              break t;
            case 22:
              l.memoizedState === null && Ks(l, a);
              break t;
            default:
              Ks(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function Jd(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Jd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Au(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Xt = null, xe = !1;
  function Ke(t, e, l) {
    for (l = l.child; l !== null; )
      kd(t, e, l), l = l.sibling;
  }
  function kd(t, e, l) {
    if (Te && typeof Te.onCommitFiberUnmount == "function")
      try {
        Te.onCommitFiberUnmount(Sn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Rt || ce(l, e), Ke(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Rt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Rt || ce(l, e), $n(l);
        var a = Xt, n = xe;
        Fl(l.type) && (Xt = l.stateNode, xe = !1), Ke(
          t,
          e,
          l
        ), Im(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Xt = a, xe = n;
        break;
      case 5:
        Rt || ce(l, e), $n(l);
      case 6:
        if (l.tag === 6 && $n(l), a = Xt, n = xe, Xt = null, Ke(
          t,
          e,
          l
        ), Xt = a, xe = n, Xt !== null)
          if (xe)
            try {
              (Xt.nodeType === 9 ? Xt.body : Xt.nodeName === "HTML" ? Xt.ownerDocument.body : Xt).removeChild(l.stateNode), Ct = !0;
            } catch (u) {
              Ut(
                l,
                e,
                u
              );
            }
          else
            try {
              Xt.removeChild(l.stateNode), Ct = !0;
            } catch (u) {
              Ut(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        Xt !== null && (xe ? (t = Xt, Bm(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), pn(t)) : Bm(Xt, l.stateNode));
        break;
      case 4:
        a = Xt, n = xe, Xt = l.stateNode.containerInfo, xe = !0, Ke(
          t,
          e,
          l
        ), Xt = a, xe = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Xl(2, l, e), Rt || Xl(4, l, e), Ke(
          t,
          e,
          l
        );
        break;
      case 1:
        Rt || (ce(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && wd(
          l,
          e,
          a
        )), Ke(
          t,
          e,
          l
        );
        break;
      case 21:
        Ke(
          t,
          e,
          l
        );
        break;
      case 22:
        Rt = (a = Rt) || l.memoizedState !== null, Ke(
          t,
          e,
          l
        ), Rt = a;
        break;
      case 30:
        ce(l, e), Ke(
          t,
          e,
          l
        );
        break;
      case 7:
        Rt || ce(l, e), Ke(
          t,
          e,
          l
        );
        break;
      default:
        Ke(
          t,
          e,
          l
        );
    }
  }
  function Fd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        pn(t);
      } catch (l) {
        Ut(e, e.return, l);
      }
    }
  }
  function Wd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        pn(t);
      } catch (l) {
        Ut(e, e.return, l);
      }
  }
  function Xv(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Vd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Vd()), e;
      default:
        throw Error(f(435, t.tag));
    }
  }
  function Ei(t, e) {
    var l = Xv(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = tg.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function me(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n], c = t, s = e, o = s;
        t: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (Fl(o.type)) {
                Xt = o.stateNode, xe = !1;
                break t;
              }
              break;
            case 5:
              Xt = o.stateNode, xe = !1;
              break t;
            case 3:
            case 4:
              Xt = o.stateNode.containerInfo, xe = !0;
              break t;
          }
          o = o.return;
        }
        if (Xt === null) throw Error(f(160));
        kd(c, s, u), Xt = null, xe = !1, c = u.alternate, c !== null && (c.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        $d(e, t, l), e = e.sibling;
  }
  var Je = null;
  function $d(t, e, l) {
    var a = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var c = a[u];
            c.ref.impl = c.nextImpl;
          }
        me(e, t, l), he(t), n & 4 && (Xl(3, t, t.return), Wn(3, t), Xl(5, t, t.return));
        break;
      case 1:
        me(e, t, l), he(t), n & 512 && (Rt || a === null || ce(a, a.return)), n & 64 && ee && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (u = Je, me(e, t, l), he(t), n & 512 && (Rt || a === null || ce(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (ee)
                  t.stateNode = wm(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, l = t.memoizedProps, n = u.ownerDocument || u;
                    e: switch (e) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[Tn] || a[ae] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), se(a, e, l), a[ae] = t, Pt(a), e = a;
                        break t;
                      case "link":
                        if (u = nh(
                          "link",
                          "href",
                          n
                        ).get(e + (l.href || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (a = u[c], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              u.splice(c, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), se(a, e, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = nh(
                          "meta",
                          "content",
                          n
                        ).get(e + (l.content || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (a = u[c], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              u.splice(c, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), se(a, e, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(f(468, e));
                    }
                    a[ae] = t, Pt(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                ee || _r(u, t.type, t.stateNode);
            else
              t.stateNode = ah(
                u,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || Rt || e.parentNode.removeChild(e)) : n.count--, l === null ? ee || _r(u, t.type, t.stateNode) : ah(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && Us(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        me(e, t, l), he(t), n & 512 && (Rt || a === null || ce(a, a.return)), a !== null && n & 4 && Us(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = al, al = !1, me(e, t, l), al = u, he(t), n & 512 && (Rt || a === null || ce(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            wa(e, ""), Ct = !0;
          } catch (E) {
            Ut(t, t.return, E);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Us(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (Qs = !0);
        break;
      case 6:
        if (me(e, t, l), he(t), n & 4) {
          if (t.stateNode === null)
            throw Error(f(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, Ct = !0;
          } catch (E) {
            Ut(t, t.return, E);
          }
        }
        break;
      case 3:
        if (Ct = !1, Yi = null, u = Je, Je = cu(e.containerInfo), me(e, t, l), Je = u, he(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            pn(e.containerInfo);
          } catch (E) {
            Ut(t, t.return, E);
          }
        Qs && (Qs = !1, Id(t)), Ct = !1;
        break;
      case 4:
        n = al, al = ee, a = yf(), u = Je, Je = cu(
          t.stateNode.containerInfo
        ), me(e, t, l), he(t), Je = u, Ct && In && (Si = !0), Ct = a, al = n;
        break;
      case 12:
        me(e, t, l), he(t);
        break;
      case 31:
        me(e, t, l), he(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ei(t, e)));
        break;
      case 13:
        me(e, t, l), he(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Mi = Ee()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ei(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var s = ee, o = Rt, x = al;
        ee = s || u, al = x || u, Rt = o || c, me(e, t, l), Rt = o, al = x, ee = s, he(t), n & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || c || ee || Rt || (e = c || Rt, l = ee, a = Rt, ee = u || ee, Rt = e, Ql(t, 2), ee = l, Rt = a), !u && al || Zs(t, u)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Ei(t, l))));
        break;
      case 19:
        me(e, t, l), he(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ei(t, e)));
        break;
      case 30:
        n & 512 && (Rt || a === null || ce(a, a.return)), n = yf(), u = In, c = (l & 335544064) === l, s = t.memoizedProps, In = c && dl(
          s.default,
          s.update
        ) !== "none", me(e, t, l), he(t), c && a !== null && Ct && (t.flags |= 4), In = u, Ct = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Rt || a === null || ce(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        me(e, t, l), he(t);
    }
  }
  function he(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (Hd(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (Rs(n)) {
            var u = n.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (Ds(n)) break;
          n = n.return;
        }
        var c = a;
        if (l == null) throw Error(f(160));
        switch (l.tag) {
          case 27:
            var s = l.stateNode, o = Hs(t);
            yi(
              t,
              o,
              s,
              c
            );
            break;
          case 5:
            var x = l.stateNode;
            l.flags & 32 && (wa(x, ""), l.flags &= -33);
            var E = Hs(t);
            yi(
              t,
              E,
              x,
              c
            );
            break;
          case 3:
          case 4:
            var A = l.stateNode.containerInfo, y = Hs(t);
            Bs(
              t,
              y,
              A,
              c
            );
            break;
          default:
            throw Error(f(161));
        }
      } catch (j) {
        Ut(t, t.return, j);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Id(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Id(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, yn = !0, e.reset(), yn = !1), t = t.sibling;
      }
  }
  function Pa(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Pd(e, t), e = e.sibling;
    else Qd(e);
  }
  function Pd(t, e) {
    var l = t.alternate;
    if (l === null) Ys(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Vs = nl = !1, Ld(), Pa(e, t), !nl && !Si) {
            if (t = el, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                l = t[a];
                var n = t[a + 1];
                qm(l, t[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Vs = !0;
          }
          el = null;
          break;
        case 5:
          Pa(e, t);
          break;
        case 4:
          a = nl, nl = !1, Pa(e, t), nl && (Si = !0), nl = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Ys(t, !1) : Pa(e, t));
          break;
        case 30:
          a = nl, n = Ld(), nl = !1, Pa(e, t), nl && (t.flags |= 4);
          var u = t.memoizedProps, c = t.stateNode;
          e = ol(u, c), c = ol(l.memoizedProps, c);
          var s = dl(u.default, u.update);
          s === "none" ? e = !1 : (u = l.memoizedState, l.memoizedState = null, l = t.child, be = 0, e = Xs(
            t,
            l,
            e,
            c,
            s,
            u,
            !0
          ), be !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (cn(
            t,
            t.memoizedProps.onUpdate
          ), el = n) : n !== null && (n.push.apply(n, el), el = n), nl = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Pa(e, t);
      }
  }
  function ul(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        Zd(t, e.alternate, e), e = e.sibling;
  }
  function Ql(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, a = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Xl(4, l, l.return), Ql(
            l,
            a
          );
          break;
        case 1:
          ce(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && wd(
            l,
            l.return,
            n
          ), Ql(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Im(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          ce(l, l.return), l.tag !== 5 && l.tag !== 27 || $n(l), Ql(
            l,
            a
          );
          break;
        case 6:
          $n(l);
          break;
        case 26:
          ce(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || Rt || n.parentNode.removeChild(n), Ql(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && Ql(
            l,
            a
          );
          break;
        case 30:
          ce(l, l.return), Ql(
            l,
            a
          );
          break;
        case 7:
          ce(l, l.return);
        default:
          Ql(
            l,
            a
          );
      }
      t = t.sibling;
    }
  }
  function ke(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, u = e, c = u.flags, s = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          ke(
            n,
            u,
            l
          ), Wn(4, u);
          break;
        case 1:
          if (ke(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (E) {
              Ut(a, a.return, E);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var o = a.stateNode;
            try {
              var x = n.shared.hiddenCallbacks;
              if (x !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < x.length; n++)
                  So(x[n], o);
            } catch (E) {
              Ut(a, a.return, E);
            }
          }
          s && c & 64 && Rd(u), tl(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && Bd(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Ud(u), ke(
            n,
            u,
            l
          ), s && a === null && c & 4 && ws(u), tl(u, u.return);
          break;
        case 6:
          Ud(u);
          break;
        case 26:
          o = u.stateNode, u.memoizedState !== null || o === null || ee || _r(
            cu(o.ownerDocument),
            u.type,
            o
          ), ke(
            n,
            u,
            l
          ), s && a === null && c & 4 && ws(u), tl(u, u.return);
          break;
        case 12:
          ke(
            n,
            u,
            l
          );
          break;
        case 31:
          ke(
            n,
            u,
            l
          ), s && c & 4 && Fd(n, u);
          break;
        case 13:
          ke(
            n,
            u,
            l
          ), s && c & 4 && Wd(n, u);
          break;
        case 22:
          u.memoizedState === null && ke(
            n,
            u,
            l
          ), tl(u, u.return);
          break;
        case 30:
          ke(
            n,
            u,
            l
          ), tl(u, u.return);
          break;
        case 7:
          tl(u, u.return);
        default:
          ke(
            n,
            u,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Js(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Bn(l));
  }
  function ks(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Bn(t));
  }
  function Xe(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        tm(
          t,
          e,
          l,
          a
        ), e = e.sibling;
    else n && Xd(e);
  }
  function tm(t, e, l, a) {
    var n = (l & 335544064) === l;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && xi(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Xe(
          t,
          e,
          l,
          a
        ), u & 2048 && Wn(9, e);
        break;
      case 1:
        Xe(
          t,
          e,
          l,
          a
        );
        break;
      case 3:
        Xe(
          t,
          e,
          l,
          a
        ), n && Vs && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Bn(u)));
        break;
      case 12:
        if (u & 2048) {
          Xe(
            t,
            e,
            l,
            a
          ), u = e.stateNode;
          try {
            var c = e.memoizedProps, s = c.id, o = c.onPostCommit;
            typeof o == "function" && o(
              s,
              e.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (x) {
            Ut(e, e.return, x);
          }
        } else
          Xe(
            t,
            e,
            l,
            a
          );
        break;
      case 31:
        Xe(
          t,
          e,
          l,
          a
        );
        break;
      case 13:
        Xe(
          t,
          e,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        c = e.stateNode, s = e.alternate, e.memoizedState !== null ? (n && s !== null && s.memoizedState === null && xi(s), c._visibility & 2 ? Xe(
          t,
          e,
          l,
          a
        ) : Pn(
          t,
          e
        )) : (n && s !== null && s.memoizedState !== null && xi(e), c._visibility & 2 ? Xe(
          t,
          e,
          l,
          a
        ) : (c._visibility |= 2, tn(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Js(s, e);
        break;
      case 24:
        Xe(
          t,
          e,
          l,
          a
        ), u & 2048 && ks(e.alternate, e);
        break;
      case 30:
        n && (u = e.alternate, u !== null && (ll(u.child, !0), ll(e.child, !0))), Xe(
          t,
          e,
          l,
          a
        );
        break;
      default:
        Xe(
          t,
          e,
          l,
          a
        );
    }
  }
  function tn(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, c = e, s = l, o = a, x = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          tn(
            u,
            c,
            s,
            o,
            n
          ), Wn(8, c);
          break;
        case 23:
          break;
        case 22:
          var E = c.stateNode;
          c.memoizedState !== null ? E._visibility & 2 ? tn(
            u,
            c,
            s,
            o,
            n
          ) : Pn(
            u,
            c
          ) : (E._visibility |= 2, tn(
            u,
            c,
            s,
            o,
            n
          )), n && x & 2048 && Js(
            c.alternate,
            c
          );
          break;
        case 24:
          tn(
            u,
            c,
            s,
            o,
            n
          ), n && x & 2048 && ks(c.alternate, c);
          break;
        default:
          tn(
            u,
            c,
            s,
            o,
            n
          );
      }
      e = e.sibling;
    }
  }
  function Pn(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            Pn(l, a), n & 2048 && Js(
              a.alternate,
              a
            );
            break;
          case 24:
            Pn(l, a), n & 2048 && ks(a.alternate, a);
            break;
          default:
            Pn(l, a);
        }
        e = e.sibling;
      }
  }
  var Sa = 8192;
  function ja(t, e, l) {
    if (t.subtreeFlags & Sa)
      for (t = t.child; t !== null; )
        em(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function em(t, e, l) {
    switch (t.tag) {
      case 26:
        ja(
          t,
          e,
          l
        ), t.flags & Sa && (t.memoizedState !== null ? kg(
          l,
          Je,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && sh(l, t)));
        break;
      case 5:
        ja(
          t,
          e,
          l
        ), t.flags & Sa && (t = t.stateNode, (e & 335544128) === e && sh(l, t));
        break;
      case 3:
      case 4:
        var a = Je;
        Je = cu(t.stateNode.containerInfo), ja(
          t,
          e,
          l
        ), Je = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Sa, Sa = 16777216, ja(
          t,
          e,
          l
        ), Sa = a) : ja(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & Sa) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var n = t.stateNode;
          n.paired = null, Oe === null && (Oe = /* @__PURE__ */ new Map()), Oe.set(a, n);
        }
        ja(
          t,
          e,
          l
        );
        break;
      default:
        ja(
          t,
          e,
          l
        );
    }
  }
  function lm(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function tu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          le = a, nm(
            a,
            t
          );
        }
      lm(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        am(t), t = t.sibling;
  }
  function am(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        tu(t), t.flags & 2048 && Xl(9, t, t.return);
        break;
      case 3:
        tu(t);
        break;
      case 12:
        tu(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Ti(t)) : tu(t);
        break;
      default:
        tu(t);
    }
  }
  function Ti(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          le = a, nm(
            a,
            t
          );
        }
      lm(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Xl(8, e, e.return), Ti(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Ti(e));
          break;
        default:
          Ti(e);
      }
      t = t.sibling;
    }
  }
  function nm(t, e) {
    for (; le !== null; ) {
      var l = le;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Xl(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Bn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, le = a;
      else
        t: for (l = t; le !== null; ) {
          a = le;
          var n = a.sibling, u = a.return;
          if (Jd(a), a === l) {
            le = null;
            break t;
          }
          if (n !== null) {
            n.return = u, le = n;
            break t;
          }
          le = u;
        }
    }
  }
  var Qv = {
    getCacheForType: function(t) {
      var e = ne(Jt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return ne(Jt).controller.signal;
    }
  }, Vv = typeof WeakMap == "function" ? WeakMap : Map, Dt = 0, Yt = null, Tt = null, At = 0, wt = 0, _e = null, Vl = !1, en = !1, Fs = !1, Sl = 0, Zt = 0, Zl = 0, Ea = 0, Ni = 0, Ce = 0, ln = 0, eu = null, Se = null, Ws = !1, Mi = 0, um = 0, Ai = 1 / 0, zi = null, Kl = null, Qt = 0, Fe = null, Ta = null, il = 0, $s = 0, Is = null, im = null, an = null, nn = null, un = null, lu = 0, Oi = null;
  function De() {
    return (Dt & 2) !== 0 && At !== 0 ? At & -At : $.T !== null ? sr() : sf();
  }
  function cm() {
    if (Ce === 0)
      if ((At & 536870912) === 0 || xt) {
        var t = Eu;
        Eu <<= 1, (Eu & 3932160) === 0 && (Eu = 262144), Ce = t;
      } else Ce = 536870912;
    return t = ue.current, t !== null && (t.flags |= 32), Ce;
  }
  function cn(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = Gm(
        ol(t.memoizedProps, l)
      )), nn === null && (nn = []), nn.push(e.bind(null, a));
    }
  }
  function je(t, e, l) {
    (t === Yt && (wt === 2 || wt === 9) || t.cancelPendingCommit !== null) && (sn(t, 0), Jl(
      t,
      At,
      Ce,
      !1
    )), En(t, l), ((Dt & 2) === 0 || t !== Yt) && (t === Yt && ((Dt & 2) === 0 && (Ea |= l), Zt === 4 && Jl(
      t,
      At,
      Ce,
      !1
    )), cl(t));
  }
  function sm(t, e, l) {
    if ((Dt & 6) !== 0) throw Error(f(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || jn(t, e), n = a ? Jv(t, e) : tr(t, e, !0), u = a;
    do {
      if (n === 0) {
        en && !a && Jl(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !Zv(l)) {
          n = tr(t, e, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = e, t.errorRecoveryDisabledLanes & u)
            var c = 0;
          else
            c = t.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            e = c;
            t: {
              var s = t;
              n = eu;
              var o = s.current.memoizedState.isDehydrated;
              if (o && (sn(s, c).flags |= 256), c = tr(
                s,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (Fs && !o) {
                  s.errorRecoveryDisabledLanes |= u, Ea |= u, n = 4;
                  break t;
                }
                u = Se, Se = n, u !== null && (Se === null ? Se = u : Se.push.apply(
                  Se,
                  u
                ));
              }
              n = c;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          sn(t, 0), Jl(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, u = n, u) {
            case 0:
            case 1:
              throw Error(f(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Jl(
                a,
                e,
                Ce,
                !Vl
              );
              break t;
            case 2:
              Se = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((e & 62914560) === e && (n = Mi + 300 - Ee(), 10 < n)) {
            if (Jl(
              a,
              e,
              Ce,
              !Vl
            ), Nu(a, 0, !0) !== 0) break t;
            il = e, a.timeoutHandle = br(
              rm.bind(
                null,
                a,
                l,
                Se,
                zi,
                Ws,
                e,
                Ce,
                Ea,
                ln,
                Vl,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          rm(
            a,
            l,
            Se,
            zi,
            Ws,
            e,
            Ce,
            Ea,
            ln,
            Vl,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    cl(t);
  }
  function rm(t, e, l, a, n, u, c, s, o, x, E, A, y, j) {
    t.timeoutHandle = -1;
    var V = e.subtreeFlags, I = (u & 335544064) === u;
    if (A = null, (I || V & 8192 || (V & 16785408) === 16785408) && (A = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: $e
    }, Oe = null, em(
      e,
      u,
      A
    ), I && (V = A, I = t.containerInfo, I = (I.nodeType === 9 ? I : I.ownerDocument).__reactViewTransition, I != null && (V.count++, V.waitingForViewTransition = !0, V = fu.bind(V), I.finished.then(V, V))), V = (u & 62914560) === u ? Mi - Ee() : (u & 4194048) === u ? um - Ee() : 0, V = Fg(
      A,
      V
    ), V !== null)) {
      il = u, t.cancelPendingCommit = V(
        ym.bind(
          null,
          t,
          e,
          u,
          l,
          a,
          n,
          c,
          s,
          o,
          x,
          E,
          A,
          null,
          y,
          j
        )
      ), Jl(t, u, c, !x);
      return;
    }
    ym(
      t,
      e,
      u,
      l,
      a,
      n,
      c,
      s,
      o,
      x,
      E,
      A
    );
  }
  function Zv(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!Ae(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = e.child, e.subtreeFlags & 16384 && l !== null)
        l.return = e, e = l;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function Jl(t, e, l, a) {
    e = lf(t, e), e &= ~Ni, e &= ~Ea, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - Ne(n), c = 1 << u;
      a[u] = -1, n &= ~c;
    }
    l !== 0 && nf(t, l, e);
  }
  function _i() {
    return (Dt & 6) === 0 ? (au(0), !1) : !0;
  }
  function Ps() {
    if (Tt !== null) {
      if (wt === 0)
        var t = Tt.return;
      else
        t = Tt, vl = oa = null, cs(t), Ja = null, qn = 0, t = Tt;
      for (; t !== null; )
        Dd(t.alternate, t), t = t.return;
      Tt = null;
    }
  }
  function sn(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, vg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), il = 0, Ps(), Yt = t, Tt = l = ml(t.current, null), At = e, wt = 0, _e = null, Vl = !1, en = jn(t, e), Fs = !1, ln = Ce = Ni = Ea = Zl = Zt = 0, Se = eu = null, Ws = !1, Sl = lf(t, e), Yu(), l;
  }
  function fm(t, e) {
    yt = null, $.H = ri, e === Ka || e === Fu ? (e = yo(), wt = 3) : e === kc ? (e = yo(), wt = 4) : wt = e === js ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, _e = e, Tt === null && (Zt = 1, fi(
      t,
      Ye(e, t.current)
    ));
  }
  function om() {
    var t = ue.current;
    return t === null ? !0 : (At & 4194048) === At ? fe === null : (At & 62914560) === At || (At & 536870912) !== 0 ? t === fe : !1;
  }
  function dm() {
    var t = $.H;
    return $.H = ri, t === null ? ri : t;
  }
  function mm() {
    var t = $.A;
    return $.A = Qv, t;
  }
  function Ci() {
    Zt = 4, Vl || (At & 4194048) !== At && ue.current !== null || (en = !0), (Zl & 134217727) === 0 && (Ea & 134217727) === 0 || Yt === null || Jl(
      Yt,
      At,
      Ce,
      !1
    );
  }
  function tr(t, e, l) {
    var a = Dt;
    Dt |= 2;
    var n = dm(), u = mm();
    (Yt !== t || At !== e) && (zi = null, sn(t, e)), e = !1;
    var c = Zt;
    t: do
      try {
        if (wt !== 0 && Tt !== null) {
          var s = Tt, o = _e;
          switch (wt) {
            case 8:
              Ps(), c = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ue.current === null && (e = !0);
              var x = wt;
              if (wt = 0, _e = null, rn(t, s, o, x), l && en) {
                c = 0;
                break t;
              }
              break;
            default:
              x = wt, wt = 0, _e = null, rn(t, s, o, x);
          }
        }
        Kv(), c = Zt;
        break;
      } catch (E) {
        fm(t, E);
      }
    while (!0);
    return e && t.shellSuspendCounter++, vl = oa = null, Dt = a, $.H = n, $.A = u, Tt === null && (Yt = null, At = 0, Yu()), c;
  }
  function Kv() {
    for (; Tt !== null; ) hm(Tt);
  }
  function Jv(t, e) {
    var l = Dt;
    Dt |= 2;
    var a = dm(), n = mm();
    Yt !== t || At !== e ? (zi = null, Ai = Ee() + 500, sn(t, e)) : en = jn(
      t,
      e
    );
    t: do
      try {
        if (wt !== 0 && Tt !== null) {
          e = Tt;
          var u = _e;
          e: switch (wt) {
            case 1:
              wt = 0, _e = null, rn(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (vo(u)) {
                wt = 0, _e = null, vm(e);
                break;
              }
              e = function() {
                wt !== 2 && wt !== 9 || Yt !== t || (wt = 7), cl(t);
              }, u.then(e, e);
              break t;
            case 3:
              wt = 7;
              break t;
            case 4:
              wt = 5;
              break t;
            case 7:
              vo(u) ? (wt = 0, _e = null, vm(e)) : (wt = 0, _e = null, rn(t, e, u, 7));
              break;
            case 5:
              var c = null;
              switch (Tt.tag) {
                case 26:
                  c = Tt.memoizedState;
                case 5:
                case 27:
                  var s = Tt;
                  if (c ? ih(c) : s.stateNode.complete) {
                    wt = 0, _e = null;
                    var o = s.sibling;
                    if (o !== null) Tt = o;
                    else {
                      var x = s.return;
                      x !== null ? (Tt = x, Di(x)) : Tt = null;
                    }
                    break e;
                  }
              }
              wt = 0, _e = null, rn(t, e, u, 5);
              break;
            case 6:
              wt = 0, _e = null, rn(t, e, u, 6);
              break;
            case 8:
              Ps(), Zt = 6;
              break t;
            default:
              throw Error(f(462));
          }
        }
        kv();
        break;
      } catch (E) {
        fm(t, E);
      }
    while (!0);
    return vl = oa = null, $.H = a, $.A = n, Dt = l, Tt !== null ? 0 : (Yt = null, At = 0, Yu(), Zt);
  }
  function kv() {
    for (; Tt !== null && !o0(); )
      hm(Tt);
  }
  function hm(t) {
    var e = _d(t.alternate, t, Sl);
    t.memoizedProps = t.pendingProps, e === null ? Di(t) : Tt = e;
  }
  function vm(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Ed(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          At
        );
        break;
      case 11:
        e = Ed(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          At
        );
        break;
      case 5:
        cs(e);
        var a = e;
        a === te && (xt ? (Vu(a), a.tag === 5 && a.stateNode != null && (Lt = a.stateNode)) : (Vu(a), xt = !0));
      default:
        Dd(l, e), e = Tt = ao(e, Sl), e = _d(l, e, Sl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Di(t) : Tt = e;
  }
  function rn(t, e, l, a) {
    vl = oa = null, cs(e), Ja = null, qn = 0;
    var n = e.return;
    try {
      if (Uv(
        t,
        n,
        e,
        l,
        At
      )) {
        Zt = 1, fi(
          t,
          Ye(l, t.current)
        ), Tt = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw Tt = n, u;
      Zt = 1, fi(
        t,
        Ye(l, t.current)
      ), Tt = null;
      return;
    }
    e.flags & 32768 ? (xt || a === 1 ? t = !0 : en || (At & 536870912) !== 0 ? t = !1 : (Vl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ue.current, a !== null && a.tag === 13 && (a.flags |= 16384))), gm(e, t)) : Di(e);
  }
  function Di(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        gm(
          e,
          Vl
        );
        return;
      }
      t = e.return;
      var l = Lv(
        e.alternate,
        e,
        Sl
      );
      if (l !== null) {
        Tt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        Tt = e;
        return;
      }
      Tt = e = t;
    } while (e !== null);
    Zt === 0 && (Zt = 5);
  }
  function gm(t, e) {
    do {
      var l = qv(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, Tt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        Tt = t;
        return;
      }
      Tt = t = l;
    } while (t !== null);
    Zt = 6, Tt = null;
  }
  function ym(t, e, l, a, n, u, c, s, o, x, E, A) {
    t.cancelPendingCommit = null;
    do
      Ri();
    while (Qt !== 0);
    if ((Dt & 6) !== 0) throw Error(f(327));
    if (e !== null) {
      if (e === t.current) throw Error(f(177));
      t === Yt && (Tt = Yt = null, At = 0), Ta = e, Fe = t, il = l, Is = n, im = a, Fv(
        t,
        e,
        l,
        c,
        s,
        o,
        A
      );
    }
  }
  function Fv(t, e, l, a, n, u, c) {
    var s = e.lanes | e.childLanes;
    if ($s = s, s |= Uc, S0(
      t,
      l,
      s,
      a,
      n,
      u
    ), nn = null, (l & 335544064) === l ? (un = Ev(t), a = 10262) : (un = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, eg(Su, function() {
      return nr(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), pi = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = $.T, $.T = null, n = ot.p, ot.p = 2, u = Dt, Dt |= 4;
      try {
        Gv(t, e, l);
      } finally {
        Dt = u, ot.p = n, $.T = a;
      }
    }
    Qt = 1, pi ? an = Sg(
      c,
      t.containerInfo,
      un,
      er,
      lr,
      $v,
      ar,
      nr,
      Wv
    ) : (er(), lr(), ar());
  }
  function Wv(t) {
    if (Qt !== 0) {
      var e = Fe.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function $v() {
    Qt === 3 && (Qt = 0, Pd(Ta, Fe), Qt = 4);
  }
  function er() {
    if (Qt === 1) {
      Qt = 0;
      var t = Fe, e = Ta, l = il, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = $.T, $.T = null;
        var n = ot.p;
        ot.p = 2;
        var u = Dt;
        Dt |= 4;
        try {
          In = Si = !1, $d(e, t, l), l = gr;
          var c = Jf(t.containerInfo), s = l.focusedElem, o = l.selectionRange;
          if (c !== s && s && s.ownerDocument && Kf(
            s.ownerDocument.documentElement,
            s
          )) {
            if (o !== null && _c(s)) {
              var x = o.start, E = o.end;
              if (E === void 0 && (E = x), "selectionStart" in s)
                s.selectionStart = x, s.selectionEnd = Math.min(
                  E,
                  s.value.length
                );
              else {
                var A = s.ownerDocument || document, y = A && A.defaultView || window;
                if (y.getSelection) {
                  var j = y.getSelection(), V = s.textContent.length, I = Math.min(o.start, V), pt = o.end === void 0 ? I : Math.min(o.end, V);
                  !j.extend && I > pt && (c = pt, pt = I, I = c);
                  var b = Zf(
                    s,
                    I
                  ), h = Zf(
                    s,
                    pt
                  );
                  if (b && h && (j.rangeCount !== 1 || j.anchorNode !== b.node || j.anchorOffset !== b.offset || j.focusNode !== h.node || j.focusOffset !== h.offset)) {
                    var S = A.createRange();
                    S.setStart(b.node, b.offset), j.removeAllRanges(), I > pt ? (j.addRange(S), j.extend(h.node, h.offset)) : (S.setEnd(h.node, h.offset), j.addRange(S));
                  }
                }
              }
            }
            for (A = [], j = s; j = j.parentNode; )
              j.nodeType === 1 && A.push({
                element: j,
                left: j.scrollLeft,
                top: j.scrollTop
              });
            for (typeof s.focus == "function" && s.focus(), s = 0; s < A.length; s++) {
              var M = A[s];
              M.element.scrollLeft = M.left, M.element.scrollTop = M.top;
            }
          }
          yn = !!vr, gr = vr = null;
        } finally {
          Dt = u, ot.p = n, $.T = a;
        }
      }
      t.current = e, Qt = 2;
    }
  }
  function lr() {
    if (Qt === 2) {
      Qt = 0;
      var t = Fe, e = Ta, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = $.T, $.T = null;
        var a = ot.p;
        ot.p = 2;
        var n = Dt;
        Dt |= 4;
        try {
          Zd(t, e.alternate, e);
        } finally {
          Dt = n, ot.p = a, $.T = l;
        }
      }
      Qt = 3;
    }
  }
  function ar() {
    if (Qt === 4 || Qt === 3) {
      Qt = 0;
      var t = an;
      an = null, d0();
      var e = Fe, l = Ta, a = il, n = im, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Qt = 5 : (Qt = 0, Ta = Fe = null, pm(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (Kl = null), dc(a), l = l.stateNode, Te && typeof Te.onCommitFiberRoot == "function")
        try {
          Te.onCommitFiberRoot(
            Sn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = $.T, u = ot.p, ot.p = 2, $.T = null;
        try {
          for (var c = e.onRecoverableError, s = 0; s < n.length; s++) {
            var o = n[s];
            c(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          $.T = l, ot.p = u;
        }
      }
      if (n = nn, c = un, un = null, n !== null && (nn = null, c === null && (c = []), t !== null))
        for (o = 0; o < n.length; o++)
          l = (0, n[o])(
            c
          ), l !== void 0 && t.finished.finally(l);
      (il & 3) !== 0 && Ri(), cl(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === Oi ? lu++ : (lu = 0, Oi = e) : (lu = 0, Oi = null), au(0);
    }
  }
  function pm(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Bn(e)));
  }
  function Ri() {
    return an !== null && (an.skipTransition(), an = null), er(), lr(), ar(), nr();
  }
  function nr() {
    if (Qt !== 5) return !1;
    var t = Fe, e = $s;
    $s = 0;
    var l = dc(il), a = $.T, n = ot.p;
    try {
      ot.p = 32 > l ? 32 : l, $.T = null, l = Is, Is = null;
      var u = Fe, c = il;
      if (Qt = 0, Ta = Fe = null, il = 0, (Dt & 6) !== 0) throw Error(f(331));
      var s = Dt;
      if (Dt |= 4, am(u.current), tm(
        u,
        u.current,
        c,
        l
      ), Dt = s, au(0, !1), Te && typeof Te.onPostCommitFiberRoot == "function")
        try {
          Te.onPostCommitFiberRoot(Sn, u);
        } catch {
        }
      return !0;
    } finally {
      ot.p = n, $.T = a, pm(t, e);
    }
  }
  function bm(t, e, l) {
    e = Ye(l, e), e = Ss(t.stateNode, e, 2), t = Yl(t, e, 2), t !== null && (En(t, 2), cl(t));
  }
  function Ut(t, e, l) {
    if (t.tag === 3)
      bm(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          bm(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Kl === null || !Kl.has(a))) {
            t = Ye(l, t), l = vd(2), a = Yl(e, l, 2), a !== null && (gd(
              l,
              a,
              e,
              t
            ), En(a, 2), cl(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function ur(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Vv();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (Fs = !0, n.add(l), t = Iv.bind(null, t, e, l), e.then(t, t));
  }
  function Iv(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Yt === t && (At & l) === l && ((Zt === 4 || Zt === 3 && (At & 62914560) === At && 300 > Ee() - Mi) && (Dt & 2) === 0 ? sn(t, 0) : Ni |= l, ln === At && (ln = 0)), cl(t);
  }
  function xm(t, e) {
    e === 0 && (e = af()), t = sa(t, e), t !== null && (En(t, e), cl(t));
  }
  function Pv(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), xm(t, l);
  }
  function tg(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, n = t.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(f(314));
    }
    a !== null && a.delete(e), xm(t, l);
  }
  function eg(t, e) {
    return sc(t, e);
  }
  var fn = null, on = null, ir = !1, wi = !1, cr = !1, kl = 0;
  function cl(t) {
    t !== on && t.next === null && (on === null ? fn = on = t : on = on.next = t), wi = !0, ir || (ir = !0, ag());
  }
  function au(t, e) {
    if (!cr && wi) {
      cr = !0;
      do
        for (var l = !1, a = fn; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var c = a.suspendedLanes, s = a.pingedLanes;
              u = (1 << 31 - Ne(42 | t) + 1) - 1, u &= n & ~(c & ~s), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, Tm(a, u));
          } else
            u = At, u = Nu(
              a,
              a === Yt ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || jn(a, u) || (l = !0, Tm(a, u));
          a = a.next;
        }
      while (l);
      cr = !1;
    }
  }
  function lg() {
    Sm();
  }
  function Sm() {
    wi = ir = !1;
    var t = 0;
    kl !== 0 && hg() && (t = kl);
    for (var e = Ee(), l = null, a = fn; a !== null; ) {
      var n = a.next, u = jm(a, e);
      u === 0 ? (a.next = null, l === null ? fn = n : l.next = n, n === null && (on = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (wi = !0)), a = n;
    }
    Qt !== 0 && Qt !== 5 || au(t), kl !== 0 && (kl = 0);
  }
  function jm(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var c = 31 - Ne(u), s = 1 << c, o = n[c];
      o === -1 ? ((s & l) === 0 || (s & a) !== 0) && (n[c] = x0(s, e)) : o <= e && (t.expiredLanes |= s), u &= ~s;
    }
    if (e = Yt, l = At, l = Nu(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (wt === 2 || wt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && rc(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || jn(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && rc(a), dc(l)) {
        case 2:
        case 8:
          l = tf;
          break;
        case 32:
          l = Su;
          break;
        case 268435456:
          l = ef;
          break;
        default:
          l = Su;
      }
      return a = Em.bind(null, t), l = sc(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && rc(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Em(t, e) {
    if (Qt !== 0 && Qt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Ri() && t.callbackNode !== l)
      return null;
    var a = At;
    return a = Nu(
      t,
      t === Yt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (sm(t, a, e), jm(t, Ee()), t.callbackNode != null && t.callbackNode === l ? Em.bind(null, t) : null);
  }
  function Tm(t, e) {
    if (Ri()) return null;
    sm(t, e, !0);
  }
  function ag() {
    gg(function() {
      (Dt & 6) !== 0 ? sc(
        Pr,
        lg
      ) : Sm();
    });
  }
  function sr() {
    if (kl === 0) {
      var t = ha;
      t === 0 && (t = ju, ju <<= 1, (ju & 261888) === 0 && (ju = 256)), kl = t;
    }
    return kl;
  }
  function Nm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : _u(t);
  }
  function ng(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = Nm(
        (n[ye] || null).action
      ), c = a.submitter;
      c && (e = (e = c[ye] || null) ? Nm(e.formAction) : c.getAttribute("formAction"), e !== null && (u = e, c = null));
      var s = new wu(
        "action",
        "action",
        null,
        a,
        n
      );
      t.push({
        event: s,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (kl !== 0) {
                  var o = new FormData(n, c);
                  gs(
                    l,
                    {
                      pending: !0,
                      data: o,
                      method: n.method,
                      action: u
                    },
                    null,
                    o
                  );
                }
              } else
                typeof u == "function" && (s.preventDefault(), o = new FormData(n, c), gs(
                  l,
                  {
                    pending: !0,
                    data: o,
                    method: n.method,
                    action: u
                  },
                  u,
                  o
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var rr = 0; rr < wc.length; rr++) {
    var fr = wc[rr], ug = fr.toLowerCase(), ig = fr[0].toUpperCase() + fr.slice(1);
    Ze(
      ug,
      "on" + ig
    );
  }
  Ze(Wf, "onAnimationEnd"), Ze($f, "onAnimationIteration"), Ze(If, "onAnimationStart"), Ze("dblclick", "onDoubleClick"), Ze("focusin", "onFocus"), Ze("focusout", "onBlur"), Ze(vv, "onTransitionRun"), Ze(gv, "onTransitionStart"), Ze(yv, "onTransitionCancel"), Ze(Pf, "onTransitionEnd"), Da("onMouseEnter", ["mouseout", "mouseover"]), Da("onMouseLeave", ["mouseout", "mouseover"]), Da("onPointerEnter", ["pointerout", "pointerover"]), Da("onPointerLeave", ["pointerout", "pointerover"]), ua(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ua(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ua("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ua(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ua(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ua(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var nu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), cg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(nu)
  );
  function Mm(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var c = a.length - 1; 0 <= c; c--) {
            var s = a[c], o = s.instance, x = s.currentTarget;
            if (s = s.listener, o !== u && n.isPropagationStopped())
              break t;
            u = s, n.currentTarget = x;
            try {
              u(n);
            } catch (E) {
              Bu(E);
            }
            n.currentTarget = null, u = o;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (s = a[c], o = s.instance, x = s.currentTarget, s = s.listener, o !== u && n.isPropagationStopped())
              break t;
            u = s, n.currentTarget = x;
            try {
              u(n);
            } catch (E) {
              Bu(E);
            }
            n.currentTarget = null, u = o;
          }
      }
    }
  }
  function Nt(t, e) {
    var l = e[ff];
    l === void 0 && (l = e[ff] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (Am(e, t, 2, !1), l.add(a));
  }
  function or(t, e, l) {
    var a = 0;
    e && (a |= 4), Am(
      l,
      t,
      a,
      e
    );
  }
  var Ui = "_reactListening" + Math.random().toString(36).slice(2);
  function dr(t) {
    if (!t[Ui]) {
      t[Ui] = !0, mf.forEach(function(l) {
        l !== "selectionchange" && (cg.has(l) || or(l, !1, t), or(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ui] || (e[Ui] = !0, or("selectionchange", !1, e));
    }
  }
  function Am(t, e, l, a) {
    switch (gh(e)) {
      case 2:
        var n = Pg;
        break;
      case 8:
        n = ty;
        break;
      default:
        n = Dr;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !xc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function mr(t, e, l, a, n) {
    var u = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var s = a.stateNode.containerInfo;
          if (s === n) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var o = c.tag;
              if ((o === 3 || o === 4) && c.stateNode.containerInfo === n)
                return;
              c = c.return;
            }
          for (; s !== null; ) {
            if (c = na(s), c === null) return;
            if (o = c.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              a = u = c;
              continue t;
            }
            s = s.parentNode;
          }
        }
        a = a.return;
      }
    Mf(function() {
      var x = u, E = pc(l), A = [];
      t: {
        var y = to.get(t);
        if (y !== void 0) {
          var j = wu, V = t;
          switch (t) {
            case "keypress":
              if (Du(l) === 0) break t;
            case "keydown":
            case "keyup":
              j = Z0;
              break;
            case "focusin":
              V = "focus", j = Tc;
              break;
            case "focusout":
              V = "blur", j = Tc;
              break;
            case "beforeblur":
            case "afterblur":
              j = Tc;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              j = Of;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              j = R0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              j = W0;
              break;
            case Wf:
            case $f:
            case If:
              j = H0;
              break;
            case Pf:
              j = I0;
              break;
            case "scroll":
            case "scrollend":
              j = C0;
              break;
            case "wheel":
              j = tv;
              break;
            case "copy":
            case "cut":
            case "paste":
              j = Y0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              j = Cf;
              break;
            case "submit":
              j = k0;
              break;
            case "toggle":
            case "beforetoggle":
              j = lv;
          }
          var I = (e & 4) !== 0, pt = !I && (t === "scroll" || t === "scrollend"), b = I ? y !== null ? y + "Capture" : null : y;
          I = [];
          for (var h = x, S; h !== null; ) {
            var M = h;
            if (S = M.stateNode, M = M.tag, M !== 5 && M !== 26 && M !== 27 || S === null || b === null || (M = Mn(h, b), M != null && I.push(
              uu(h, M, S)
            )), pt) break;
            h = h.return;
          }
          0 < I.length && (y = new j(
            y,
            V,
            null,
            l,
            E
          ), A.push({ event: y, listeners: I }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (j = t === "mouseover" || t === "pointerover", y = t === "mouseout" || t === "pointerout", j && l !== yc && (V = l.relatedTarget || l.fromElement) && (na(V) || V[Oa]))
            break t;
          (y || j) && (V = E.window === E ? E : (j = E.ownerDocument) ? j.defaultView || j.parentWindow : window, y ? (j = l.relatedTarget || l.toElement, y = x, j = j ? na(j) : null, j !== null && (pt = O(j), I = j.tag, j !== pt || I !== 5 && I !== 27 && I !== 6) && (j = null)) : (y = null, j = x), y !== j && (I = Of, M = "onMouseLeave", b = "onMouseEnter", h = "mouse", (t === "pointerout" || t === "pointerover") && (I = Cf, M = "onPointerLeave", b = "onPointerEnter", h = "pointer"), pt = y == null ? V : Nn(y), S = j == null ? V : Nn(j), V = new I(
            M,
            h + "leave",
            y,
            l,
            E
          ), V.target = pt, V.relatedTarget = S, M = null, na(E) === x && (I = new I(
            b,
            h + "enter",
            j,
            l,
            E
          ), I.target = S, I.relatedTarget = pt, M = I), pt = M, I = y && j ? Ot(
            y,
            j,
            sg
          ) : null, y !== null && zm(
            A,
            V,
            y,
            I,
            !1
          ), j !== null && pt !== null && zm(
            A,
            pt,
            j,
            I,
            !0
          )));
        }
        t: {
          if (y = x ? Nn(x) : window, j = y.nodeName && y.nodeName.toLowerCase(), j === "select" || j === "input" && y.type === "file")
            var F = Lf;
          else if (Bf(y))
            if (qf)
              F = dv;
            else {
              F = fv;
              var zt = rv;
            }
          else
            j = y.nodeName, !j || j.toLowerCase() !== "input" || y.type !== "checkbox" && y.type !== "radio" ? x && gc(x.elementType) && (F = Lf) : F = ov;
          if (F && (F = F(t, x))) {
            Yf(
              A,
              F,
              l,
              E
            );
            break t;
          }
          zt && zt(t, y, x);
        }
        switch (zt = x ? Nn(x) : window, t) {
          case "focusin":
            (Bf(zt) || zt.contentEditable === "true") && (Ya = zt, Cc = x, wn = null);
            break;
          case "focusout":
            wn = Cc = Ya = null;
            break;
          case "mousedown":
            Dc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Dc = !1, kf(A, l, E);
            break;
          case "selectionchange":
            if (hv) break;
          case "keydown":
          case "keyup":
            kf(A, l, E);
        }
        var st;
        if (Mc)
          t: {
            switch (t) {
              case "compositionstart":
                var dt = "onCompositionStart";
                break t;
              case "compositionend":
                dt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                dt = "onCompositionUpdate";
                break t;
            }
            dt = void 0;
          }
        else
          Ba ? Uf(t, l) && (dt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (dt = "onCompositionStart");
        dt && (Df && l.locale !== "ko" && (Ba || dt !== "onCompositionStart" ? dt === "onCompositionEnd" && Ba && (st = Af()) : (Ol = E, Sc = "value" in Ol ? Ol.value : Ol.textContent, Ba = !0)), zt = Hi(x, dt), 0 < zt.length && (dt = new _f(
          dt,
          t,
          null,
          l,
          E
        ), A.push({ event: dt, listeners: zt }), st ? dt.data = st : (st = Hf(l), st !== null && (dt.data = st)))), (st = nv ? uv(t, l) : iv(t, l)) && (dt = Hi(x, "onBeforeInput"), 0 < dt.length && (zt = new _f(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          E
        ), A.push({
          event: zt,
          listeners: dt
        }), zt.data = st)), ng(
          A,
          t,
          x,
          l,
          E
        );
      }
      Mm(A, e);
    });
  }
  function uu(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function Hi(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = Mn(t, l), n != null && a.unshift(
        uu(t, n, u)
      ), n = Mn(t, e), n != null && a.push(
        uu(t, n, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function sg(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function zm(t, e, l, a, n) {
    for (var u = e._reactName, c = []; l !== null && l !== a; ) {
      var s = l, o = s.alternate, x = s.stateNode;
      if (s = s.tag, o !== null && o === a) break;
      s !== 5 && s !== 26 && s !== 27 || x === null || (o = x, n ? (x = Mn(l, u), x != null && c.unshift(
        uu(l, x, o)
      )) : n || (x = Mn(l, u), x != null && c.push(
        uu(l, x, o)
      ))), l = l.return;
    }
    c.length !== 0 && t.push({ event: e, listeners: c });
  }
  var rg = /\r\n?/g, fg = /\u0000|\uFFFD/g;
  function Om(t) {
    return (typeof t == "string" ? t : "" + t).replace(rg, `
`).replace(fg, "");
  }
  function _m(t, e) {
    return e = Om(e), Om(t) === e;
  }
  function Ht(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || wa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && wa(t, "" + a);
        else return;
        break;
      case "className":
        Ou(t, "class", a);
        break;
      case "tabIndex":
        Ou(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ou(t, l, a);
        break;
      case "style":
        Tf(t, a, u);
        return;
      case "data":
        if (e !== "object") {
          Ou(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = _u(a), t.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (l === "formAction" ? (e !== "input" && Ht(t, e, "name", n.name, n, null), Ht(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Ht(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Ht(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Ht(t, e, "encType", n.encType, n, null), Ht(t, e, "method", n.method, n, null), Ht(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = _u(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = $e);
        return;
      case "onScroll":
        a != null && Nt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Nt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(f(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(f(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        l = _u(a), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? t.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(l) : t.setAttribute(l, a);
        break;
      case "popover":
        Nt("beforetoggle", t), Nt("toggle", t), zu(t, "popover", a);
        break;
      case "xlinkActuate":
        rl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        rl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        rl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        rl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        rl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        rl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        rl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        rl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        rl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        zu(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = O0.get(l) || l, zu(t, l, a);
        else return;
    }
    Ct = !0;
  }
  function hr(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        Tf(t, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(f(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(f(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") wa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          wa(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Nt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Nt("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = $e);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!hf.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), u = l.slice(2, n ? l.length - 7 : void 0), e = t[ye] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(u, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(u, a, n);
              break t;
            }
            Ct = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : zu(t, l, a);
          }
        return;
    }
    Ct = !0;
  }
  function se(t, e, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Nt("error", t), Nt("load", t);
        var a = !1, n = !1, u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var c = l[u];
            if (c != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(f(137, e));
                default:
                  Ht(t, e, u, c, l, null);
              }
          }
        n && Ht(t, e, "srcSet", l.srcSet, l, null), a && Ht(t, e, "src", l.src, l, null);
        return;
      case "input":
        Nt("invalid", t);
        var s = u = c = n = null, o = null, x = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var E = l[a];
            if (E != null)
              switch (a) {
                case "name":
                  n = E;
                  break;
                case "type":
                  c = E;
                  break;
                case "checked":
                  o = E;
                  break;
                case "defaultChecked":
                  x = E;
                  break;
                case "value":
                  u = E;
                  break;
                case "defaultValue":
                  s = E;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (E != null)
                    throw Error(f(137, e));
                  break;
                default:
                  Ht(t, e, a, E, l, null);
              }
          }
        xf(
          t,
          u,
          s,
          o,
          x,
          c,
          n,
          !1
        );
        return;
      case "select":
        Nt("invalid", t), a = c = u = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (s = l[n], s != null))
            switch (n) {
              case "value":
                u = s;
                break;
              case "defaultValue":
                c = s;
                break;
              case "multiple":
                a = s;
              default:
                Ht(t, e, n, s, l, null);
            }
        e = u, l = c, t.multiple = !!a, e != null ? Ra(t, !!a, e, !1) : l != null && Ra(t, !!a, l, !0);
        return;
      case "textarea":
        Nt("invalid", t), u = n = a = null;
        for (c in l)
          if (l.hasOwnProperty(c) && (s = l[c], s != null))
            switch (c) {
              case "value":
                a = s;
                break;
              case "defaultValue":
                n = s;
                break;
              case "children":
                u = s;
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(f(91));
                break;
              default:
                Ht(t, e, c, s, l, null);
            }
        jf(t, a, n, u);
        return;
      case "option":
        for (o in l)
          l.hasOwnProperty(o) && (a = l[o], a != null) && (o === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : Ht(t, e, o, a, l, null));
        return;
      case "dialog":
        Nt("beforetoggle", t), Nt("toggle", t), Nt("cancel", t), Nt("close", t);
        break;
      case "iframe":
      case "object":
        Nt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < nu.length; a++)
          Nt(nu[a], t);
        break;
      case "image":
        Nt("error", t), Nt("load", t);
        break;
      case "details":
        Nt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Nt("error", t), Nt("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (x in l)
          if (l.hasOwnProperty(x) && (a = l[x], a != null))
            switch (x) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(f(137, e));
              default:
                Ht(t, e, x, a, l, null);
            }
        return;
      default:
        if (gc(e)) {
          for (E in l)
            l.hasOwnProperty(E) && (a = l[E], a !== void 0 && hr(
              t,
              e,
              E,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (s in l)
      l.hasOwnProperty(s) && (a = l[s], a != null && Ht(t, e, s, a, l, null));
  }
  var og = {};
  function dg(t, e, l, a) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null, u = null, c = null, s = null, o = null, x = null, E = null;
        for (j in l) {
          var A = l[j];
          if (l.hasOwnProperty(j) && A != null)
            switch (j) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = A;
              default:
                a.hasOwnProperty(j) || Ht(t, e, j, null, a, A);
            }
        }
        for (var y in a) {
          var j = a[y];
          if (A = l[y], a.hasOwnProperty(y) && (j != null || A != null))
            switch (y) {
              case "type":
                j !== A && (Ct = !0), u = j;
                break;
              case "name":
                j !== A && (Ct = !0), n = j;
                break;
              case "checked":
                j !== A && (Ct = !0), x = j;
                break;
              case "defaultChecked":
                j !== A && (Ct = !0), E = j;
                break;
              case "value":
                j !== A && (Ct = !0), c = j;
                break;
              case "defaultValue":
                j !== A && (Ct = !0), s = j;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (j != null)
                  throw Error(f(137, e));
                break;
              default:
                j !== A && Ht(
                  t,
                  e,
                  y,
                  j,
                  a,
                  A
                );
            }
        }
        hc(
          t,
          c,
          s,
          o,
          x,
          E,
          u,
          n
        );
        return;
      case "select":
        j = c = s = y = null;
        for (u in l)
          if (o = l[u], l.hasOwnProperty(u) && o != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                j = o;
              default:
                a.hasOwnProperty(u) || Ht(
                  t,
                  e,
                  u,
                  null,
                  a,
                  o
                );
            }
        for (n in a)
          if (u = a[n], o = l[n], a.hasOwnProperty(n) && (u != null || o != null))
            switch (n) {
              case "value":
                u !== o && (Ct = !0), y = u;
                break;
              case "defaultValue":
                u !== o && (Ct = !0), s = u;
                break;
              case "multiple":
                u !== o && (Ct = !0), c = u;
              default:
                u !== o && Ht(
                  t,
                  e,
                  n,
                  u,
                  a,
                  o
                );
            }
        e = s, l = c, a = j, y != null ? Ra(t, !!l, y, !1) : !!a != !!l && (e != null ? Ra(t, !!l, e, !0) : Ra(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        j = y = null;
        for (s in l)
          if (n = l[s], l.hasOwnProperty(s) && n != null && !a.hasOwnProperty(s))
            switch (s) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ht(t, e, s, null, a, n);
            }
        for (c in a)
          if (n = a[c], u = l[c], a.hasOwnProperty(c) && (n != null || u != null))
            switch (c) {
              case "value":
                n !== u && (Ct = !0), y = n;
                break;
              case "defaultValue":
                n !== u && (Ct = !0), j = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(f(91));
                break;
              default:
                n !== u && Ht(t, e, c, n, a, u);
            }
        Sf(t, y, j);
        return;
      case "option":
        for (var V in l)
          y = l[V], l.hasOwnProperty(V) && y != null && !a.hasOwnProperty(V) && (V === "selected" ? t.selected = !1 : Ht(
            t,
            e,
            V,
            null,
            a,
            y
          ));
        for (o in a)
          y = a[o], j = l[o], a.hasOwnProperty(o) && y !== j && (y != null || j != null) && (o === "selected" ? (y !== j && (Ct = !0), t.selected = y && typeof y != "function" && typeof y != "symbol") : Ht(
            t,
            e,
            o,
            y,
            a,
            j
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var I in l)
          y = l[I], l.hasOwnProperty(I) && y != null && !a.hasOwnProperty(I) && Ht(t, e, I, null, a, y);
        for (x in a)
          if (y = a[x], j = l[x], a.hasOwnProperty(x) && y !== j && (y != null || j != null))
            switch (x) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (y != null)
                  throw Error(f(137, e));
                break;
              default:
                Ht(
                  t,
                  e,
                  x,
                  y,
                  a,
                  j
                );
            }
        return;
      default:
        if (gc(e)) {
          for (var pt in l)
            y = l[pt], l.hasOwnProperty(pt) && y !== void 0 && !a.hasOwnProperty(pt) && hr(
              t,
              e,
              pt,
              void 0,
              a,
              y
            );
          for (E in a)
            y = a[E], j = l[E], !a.hasOwnProperty(E) || y === j || y === void 0 && j === void 0 || hr(
              t,
              e,
              E,
              y,
              a,
              j
            );
          return;
        }
    }
    for (var b in l)
      y = l[b], l.hasOwnProperty(b) && y != null && !a.hasOwnProperty(b) && Ht(t, e, b, null, a, y);
    for (A in a)
      y = a[A], j = l[A], !a.hasOwnProperty(A) || y === j || y == null && j == null || Ht(t, e, A, y, a, j);
  }
  function Cm(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function mg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, c = n.initiatorType, s = n.duration;
        if (u && s && Cm(c)) {
          for (c = 0, s = n.responseEnd, a += 1; a < l.length; a++) {
            var o = l[a], x = o.startTime;
            if (x > s) break;
            var E = o.transferSize, A = o.initiatorType;
            E && Cm(A) && (o = o.responseEnd, c += E * (o < s ? 1 : (s - x) / (o - x)));
          }
          if (--a, e += 8 * (u + c) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var vr = null, gr = null;
  function iu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Dm(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Rm(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function wm(t, e, l, a) {
    return l = iu(
      l
    ).createElement(t), l[ae] = a, l[ye] = e, se(l, t, e), Pt(l), l;
  }
  function yr(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var pr = null;
  function hg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === pr ? !1 : (pr = t, !0) : (pr = null, !1);
  }
  var br = typeof setTimeout == "function" ? setTimeout : void 0, vg = typeof clearTimeout == "function" ? clearTimeout : void 0, Um = typeof Promise == "function" ? Promise : void 0, Hm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : br, gg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Um < "u" ? function(t) {
    return Um.resolve(null).then(t).catch(yg);
  } : br;
  function yg(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Fl(t) {
    return t === "head";
  }
  function Bm(t, e) {
    var l = e, a = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            t.removeChild(n), pn(e);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Ar(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, Ar(l);
          for (var u = l.firstChild; u; ) {
            var c = u.nextSibling, s = u.nodeName;
            u[Tn] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = c;
          }
        } else
          l === "body" && Ar(t.ownerDocument.body);
      l = n;
    } while (l);
    pn(e);
  }
  function Ym(t, e) {
    var l = t;
    t = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (t === 0) break;
          t--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
      l = a;
    } while (l);
  }
  function Lm(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var a = 1;
      else
        for (var n = a = 0; n < e.length; n++) {
          var u = e[n];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function qm(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function pg(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function xr(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return pg(e, l, t);
  }
  function bg(t) {
    return t.documentElement.clientHeight;
  }
  function xg(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Sg(t, e, l, a, n, u, c, s, o) {
    var x = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var E = x.startViewTransition({
        update: function() {
          var y = x.defaultView, j = y.navigation && y.navigation.transition, V = x.fonts.status;
          a();
          var I = [];
          if (V === "loaded" && (bg(x), x.fonts.status === "loading" && I.push(x.fonts.ready)), V = I.length, t !== null)
            for (var pt = t.suspenseyImages, b = 0, h = 0; h < pt.length; h++) {
              var S = pt[h];
              if (!S.complete) {
                var M = S.getBoundingClientRect();
                if (0 < M.bottom && 0 < M.right && M.top < y.innerHeight && M.left < y.innerWidth) {
                  if (b += ch(S), b > Li) {
                    I.length = V;
                    break;
                  }
                  S = new Promise(
                    xg.bind(S)
                  ), I.push(S);
                }
              }
            }
          if (0 < I.length)
            return y = Promise.race([
              Promise.all(I),
              new Promise(function(F) {
                return setTimeout(F, 500);
              })
            ]).then(n, n), (j ? Promise.allSettled([j.finished, y]) : y).then(u, u);
          if (n(), j)
            return j.finished.then(
              u,
              u
            );
          u();
        },
        types: l
      });
      x.__reactViewTransition = E;
      var A = [];
      return E.ready.then(
        function() {
          for (var y = x.documentElement.getAnimations({
            subtree: !0
          }), j = 0; j < y.length; j++) {
            var V = y[j], I = V.effect, pt = I.pseudoElement;
            if (pt != null && pt.startsWith("::view-transition")) {
              A.push(V), V = I.getKeyframes();
              for (var b = pt = void 0, h = !0, S = 0; S < V.length; S++) {
                var M = V[S], F = M.width;
                if (pt === void 0) pt = F;
                else if (pt !== F) {
                  h = !1;
                  break;
                }
                if (F = M.height, b === void 0) b = F;
                else if (b !== F) {
                  h = !1;
                  break;
                }
                delete M.width, delete M.height, M.transform === "none" && delete M.transform;
              }
              h && pt !== void 0 && b !== void 0 && (I.setKeyframes(V), h = getComputedStyle(
                I.target,
                I.pseudoElement
              ), h.width !== pt || h.height !== b) && (h = V[0], h.width = pt, h.height = b, h = V[V.length - 1], h.width = pt, h.height = b, I.setKeyframes(V));
            }
          }
          c();
        },
        function(y) {
          x.__reactViewTransition === E && (x.__reactViewTransition = null);
          try {
            typeof y == "object" && y !== null && y.name === "InvalidStateError" && (y.message === "View transition was skipped because document visibility state is hidden." || y.message === "Skipping view transition because document visibility state has become hidden." || y.message === "Skipping view transition because viewport size changed." || y.message === "Transition was aborted because of invalid state") && (y = null), y !== null && o(y);
          } finally {
            a(), n(), c();
          }
        }
      ), E.finished.finally(function() {
        for (var y = 0; y < A.length; y++)
          A[y].cancel();
        x.__reactViewTransition === E && (x.__reactViewTransition = null), s();
      }), E;
    } catch {
      return a(), n(), c(), null;
    }
  }
  function Na(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Na.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : W({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Na.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var u = l[n].effect;
      u !== null && u.target === t && u.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, Na.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Gm(t) {
    return {
      name: t,
      group: new Na("group", t),
      imagePair: new Na("image-pair", t),
      old: new Na("old", t),
      new: new Na("new", t)
    };
  }
  function Re(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Re.prototype.addEventListener = function(t, e, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (Qm(u, t, e, l) === -1) {
        var c = this, s = e;
        l != null && typeof l != "boolean" && l.once === !0 && (s = function(o) {
          c.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, o) : e.handleEvent(o);
        }), a !== null && (n = c.removeEventListener.bind(
          c,
          t,
          e,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = dn(l), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: s,
          cleanup: n
        }), m(
          this._fragmentFiber.child,
          !1,
          jg,
          t,
          s,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function jg(t, e, l, a) {
    return ut(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  Re.prototype.removeEventListener = function(t, e, l) {
    var a = this._eventListeners;
    if (a !== null && (e = Qm(
      a,
      t,
      e,
      l
    ), e !== -1)) {
      var n = a[e];
      l = n.attachedListener;
      var u = n.cleanup;
      n = dn(n.optionsOrUseCapture), m(
        this._fragmentFiber.child,
        !1,
        Eg,
        t,
        l,
        n
      ), a.splice(e, 1), u !== null && u();
    }
  };
  function Eg(t, e, l, a) {
    return ut(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function dn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function Xm(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function Qm(t, e, l, a) {
    if (t.length === 0) return -1;
    a = Xm(a);
    for (var n = 0; n < t.length; n++) {
      var u = t[n];
      if (u.type === e && u.listener === l && Xm(u.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Re.prototype.dispatchEvent = function(t) {
    var e = T(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = ut(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.addEventListener(
            u.type,
            u.attachedListener,
            dn(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          u = l[n], a.removeEventListener(
            u.type,
            u.attachedListener,
            dn(u.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Re.prototype.focus = function(t) {
    m(
      this._fragmentFiber.child,
      !0,
      Vm,
      t,
      void 0,
      void 0
    );
  };
  function Vm(t, e) {
    return t.tag === 6 ? !1 : (t = ut(t), Ug(t, e));
  }
  Re.prototype.focusLast = function(t) {
    var e = [];
    m(
      this._fragmentFiber.child,
      !0,
      Sr,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !Vm(e[l], t); l--) ;
  };
  function Sr(t, e) {
    return e.push(t), !1;
  }
  Re.prototype.blur = function() {
    var t = T(
      this._fragmentFiber
    );
    t !== null && (t = ut(t), t = iu(t).activeElement, t !== null && m(
      this._fragmentFiber.child,
      !1,
      Tg,
      t,
      void 0,
      void 0
    ));
  };
  function Tg(t, e) {
    return t.tag === 6 ? !1 : (t = ut(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Re.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), m(
      this._fragmentFiber.child,
      !1,
      Ng,
      t,
      void 0,
      void 0
    );
  };
  function Ng(t, e) {
    return t.tag === 6 || (t = ut(t), e.observe(t)), !1;
  }
  Re.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), m(
        this._fragmentFiber.child,
        !1,
        Mg,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < We.length; l++) {
        var a = We[l];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : We[e++] = a;
      }
      We.length = e;
    }
  };
  function Mg(t, e) {
    return t.tag === 6 || (t = ut(t), e.unobserve(t)), !1;
  }
  var We = [], jr = !1;
  function Ag(t, e, l) {
    We.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), jr || (jr = !0, Hg(function() {
      jr = !1;
      var a = We;
      We = [];
      for (var n = 0; n < a.length; n++) {
        var u = a[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Re.prototype.getClientRects = function() {
    var t = [];
    return m(
      this._fragmentFiber.child,
      !1,
      zg,
      t,
      void 0,
      void 0
    ), t;
  };
  function zg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = ut(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Re.prototype.getRootNode = function(t) {
    var e = T(
      this._fragmentFiber
    );
    return e === null ? this : ut(e).getRootNode(t);
  }, Re.prototype.compareDocumentPosition = function(t) {
    var e = T(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    m(
      this._fragmentFiber.child,
      !1,
      Sr,
      l,
      void 0,
      void 0
    );
    var a = ut(e);
    if (l.length === 0) {
      if (l = a, Q(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (l = e);
      }
      e = this._fragmentFiber;
      var n = a = l.compareDocumentPosition(t);
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = B(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = ut(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = ut(l[0]), n = ut(l[l.length - 1]);
    var u = Q(this._fragmentFiber) ? e.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = e.compareDocumentPosition(t), s = n.compareDocumentPosition(t), o = c & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return s = a && u && c & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || u && n === t || o || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !u && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Og(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Og(t, e, l, a, n) {
    var u = na(n);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!u)
        t: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === e || u.alternate === e)) {
              l = !0;
              break t;
            }
            u = u.return;
          }
          l = !1;
        }
      return l;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = n.ownerDocument, n === u || n === u.documentElement || n === u.body;
      t: {
        for (u = e, e = T(e); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== e && u.alternate !== e)) {
            u = !0;
            break t;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === l) && (e = Ot(
      l,
      u,
      rt
    ), e === null ? e = !1 : (m(
      e,
      !0,
      nt,
      u,
      l
    ), u = g, g = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = Ot(
      a,
      u,
      rt
    ), e === null ? e = !1 : (m(
      e,
      !0,
      tt,
      u,
      a
    ), u = g, P = g = null, e = u !== null)), e) : !1;
  }
  function Zm(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Re.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(f(566));
    var e = [];
    m(
      this._fragmentFiber.child,
      !1,
      Sr,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var a = B(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || T(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = ut(a), Zm(t, l);
        return;
      }
      if (a = ut(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = l ? e.length - 1 : 0; a !== (l ? -1 : e.length); ) {
      var n = e[a];
      n.tag === 6 ? (n = ut(n), Zm(n, l)) : ut(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function _g(t, e) {
    return t = ut(t), Km(t, e), !1;
  }
  function Km(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function Jm(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.addEventListener(
          n.type,
          n.attachedListener,
          dn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      for (var c = 0, s = 0; s < We.length; s++) {
        var o = We[s];
        (o.fragmentInstance !== e || o.observer !== u || o.instance !== t) && (We[c++] = o);
      }
      We.length = c, u.observe(t);
    }), Km(t, e));
  }
  function Cg(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          dn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      typeof u.rootMargin == "string" ? Ag(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Er(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Er(l), Au(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function Dg(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[Tn])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = Qe(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Rg(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Qe(t.nextSibling), t === null)) return null;
    return t;
  }
  function km(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Qe(t.nextSibling), t === null)) return null;
    return t;
  }
  function Tr(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Nr(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function wg(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading")
      e();
    else {
      var a = function() {
        e(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), t._reactRetry = a;
    }
  }
  function Qe(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Mr = null;
  function Fm(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return Qe(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Wm(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else l !== "/$" && l !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Ug(t, e) {
    function l() {
      a = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var a = !1;
    try {
      t.ownerDocument.addEventListener("focus", l, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function Hg(t) {
    Hm(function() {
      Hm(function(e) {
        return t(e);
      });
    });
  }
  function $m(t, e, l) {
    switch (e = iu(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(f(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(f(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(f(454));
        return t;
      default:
        throw Error(f(451));
    }
  }
  function Im(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Ht(t, e, a, null, og, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === $e && (t.onclick = null), Au(t);
  }
  function Ar(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Au(t);
  }
  var Ve = /* @__PURE__ */ new Map(), Pm = /* @__PURE__ */ new Set();
  function cu(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var jl = ot.d;
  ot.d = {
    f: Bg,
    r: Yg,
    D: Lg,
    C: qg,
    L: Gg,
    m: Xg,
    X: Vg,
    S: Qg,
    M: Zg
  };
  function Bg() {
    var t = jl.f(), e = _i();
    return t || e;
  }
  function Yg(t) {
    var e = _a(t);
    e !== null && e.tag === 5 && e.type === "form" ? ed(e) : jl.r(t);
  }
  var mn = typeof document > "u" ? null : document;
  function th(t, e, l) {
    var a = mn;
    if (a && typeof e == "string" && e) {
      var n = He(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), Pm.has(n) || (Pm.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), se(e, "link", t), Pt(e), a.head.appendChild(e)));
    }
  }
  function Lg(t) {
    jl.D(t), th("dns-prefetch", t, null);
  }
  function qg(t, e) {
    jl.C(t, e), th("preconnect", t, e);
  }
  function Gg(t, e, l) {
    jl.L(t, e, l);
    var a = mn;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + He(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + He(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + He(
        l.imageSizes
      ) + '"]')) : n += '[href="' + He(t) + '"]';
      var u = n;
      switch (e) {
        case "style":
          u = hn(t);
          break;
        case "script":
          u = vn(t);
      }
      if (!(Ve.has(u) || (t = W(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Ve.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(su(u)) || e === "script" && a.querySelector(ru(u))))) {
        var c = a.createElement("link");
        se(c, "link", t), e === "style" && (c[Mu] = !0, c.onload = c.onerror = function() {
          df(c);
        }), Pt(c), a.head.appendChild(c);
      }
    }
  }
  function Xg(t, e) {
    jl.m(t, e);
    var l = mn;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + He(a) + '"][href="' + He(t) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = vn(t);
      }
      if (!Ve.has(u) && (t = W({ rel: "modulepreload", href: t }, e), Ve.set(u, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(ru(u)))
              return;
        }
        a = l.createElement("link"), se(a, "link", t), Pt(a), l.head.appendChild(a);
      }
    }
  }
  function Qg(t, e, l) {
    jl.S(t, e, l);
    var a = mn;
    if (a && t) {
      var n = Ca(a).hoistableStyles, u = hn(t);
      e = e || "default";
      var c = n.get(u);
      if (!c) {
        var s = { loading: 0, preload: null };
        if (c = a.querySelector(
          su(u)
        ))
          s.loading = 5;
        else {
          t = W(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Ve.get(u)) && zr(t, l);
          var o = c = a.createElement("link");
          Pt(o), se(o, "link", t), o._p = new Promise(function(x, E) {
            o.onload = x, o.onerror = E;
          }), o.addEventListener("load", function() {
            s.loading |= 1;
          }), o.addEventListener("error", function() {
            s.loading |= 2;
          }), s.loading |= 4, Bi(c, e, a);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: s
        }, n.set(u, c);
      }
    }
  }
  function Vg(t, e) {
    jl.X(t, e);
    var l = mn;
    if (l && t) {
      var a = Ca(l).hoistableScripts, n = vn(t), u = a.get(n);
      u || (u = l.querySelector(ru(n)), u || (t = W({ src: t, async: !0 }, e), (e = Ve.get(n)) && Or(t, e), u = l.createElement("script"), Pt(u), se(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Zg(t, e) {
    jl.M(t, e);
    var l = mn;
    if (l && t) {
      var a = Ca(l).hoistableScripts, n = vn(t), u = a.get(n);
      u || (u = l.querySelector(ru(n)), u || (t = W({ src: t, async: !0, type: "module" }, e), (e = Ve.get(n)) && Or(t, e), u = l.createElement("script"), Pt(u), se(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function eh(t, e, l, a) {
    var n = (n = ge.current) ? cu(n) : null;
    if (!n) throw Error(f(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = hn(l.href), e = Ca(
          n
        ).hoistableStyles, a = e.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = hn(l.href);
          var u = Ca(
            n
          ).hoistableStyles, c = u.get(t);
          if (c || (n = n.ownerDocument || n, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, c), (u = n.querySelector(
            su(t)
          )) ? u._p || (c.instance = u, c.state.loading = 5) : (u = Ve.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Ve.set(t, u)), Kg(
            n,
            t,
            u,
            c.state
          ))), e && a === null)
            throw Error(f(528, ""));
          return c;
        }
        if (e && a !== null)
          throw Error(f(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = vn(l), e = Ca(
          n
        ).hoistableScripts, a = e.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(f(444, t));
    }
  }
  function hn(t) {
    return 'href="' + He(t) + '"';
  }
  function su(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function lh(t) {
    return W({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Kg(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Mu] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Mu] = !0, e.onload = e.onerror = df.bind(null, e), se(e, "link", l), Pt(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function vn(t) {
    return '[src="' + He(t) + '"]';
  }
  function ru(t) {
    return "script[async]" + t;
  }
  function ah(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + He(l.href) + '"]'
          );
          if (a)
            return e.instance = a, Pt(a), a;
          var n = W({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Pt(a), se(a, "style", n), Bi(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = hn(l.href);
          var u = t.querySelector(
            su(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Pt(u), u;
          a = lh(l), (n = Ve.get(n)) && zr(a, n), u = (t.ownerDocument || t).createElement("link"), Pt(u);
          var c = u;
          return c._p = new Promise(function(s, o) {
            c.onload = s, c.onerror = o;
          }), se(u, "link", a), e.state.loading |= 4, Bi(u, l.precedence, t), e.instance = u;
        case "script":
          return u = vn(l.src), (n = t.querySelector(
            ru(u)
          )) ? (e.instance = n, Pt(n), n) : (a = l, (n = Ve.get(u)) && (a = W({}, l), Or(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Pt(n), se(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(f(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Bi(a, l.precedence, t));
    return e.instance;
  }
  function Bi(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, c = 0; c < a.length; c++) {
      var s = a[c];
      if (s.dataset.precedence === e) u = s;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function zr(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Or(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Yi = null;
  function nh(t, e, l) {
    if (Yi === null) {
      var a = /* @__PURE__ */ new Map(), n = Yi = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Yi, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[Tn] || u[ae] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = u.getAttribute(e) || "";
        c = t + c;
        var s = a.get(c);
        s ? s.push(u) : a.set(c, [u]);
      }
    }
    return a;
  }
  function _r(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Jg(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        return e.rel === "stylesheet" ? (t = e.disabled, typeof e.precedence == "string" && t == null) : !0;
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function uh(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function ih(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function ch(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function sh(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += ch(e), t.suspenseyImages.push(e)), t = Wg.bind(t), e.decode().then(t, t));
  }
  function kg(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = hn(a.href), u = e.querySelector(
          su(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = fu.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Pt(u);
          return;
        }
        u = e.ownerDocument || e, a = lh(a), (n = Ve.get(n)) && zr(a, n), u = u.createElement("link"), Pt(u);
        var c = u;
        c._p = new Promise(function(s, o) {
          c.onload = s, c.onerror = o;
        }), se(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = fu.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var Li = 0;
  function Fg(t, e) {
    return t.stylesheets && t.count === 0 && Gi(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && Gi(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Li === 0 && (Li = 62500 * mg());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Gi(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > Li ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function rh(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Gi(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function fu() {
    this.count--, rh(this);
  }
  function Wg() {
    this.imgCount--, rh(this);
  }
  var qi = null;
  function Gi(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, qi = /* @__PURE__ */ new Map(), e.forEach($g, t), qi = null, fu.call(t));
  }
  function $g(t, e) {
    if (!(e.state.loading & 4)) {
      var l = qi.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), qi.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var c = n[u];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (l.set(c.dataset.precedence, c), a = c);
        }
        a && l.set(null, a);
      }
      n = e.instance, c = n.getAttribute("data-precedence"), u = l.get(c) || a, u === a && l.set(null, n), l.set(c, n), this.count++, a = fu.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var gn = {
    $$typeof: it,
    Provider: null,
    Consumer: null,
    _currentValue: ve,
    _currentValue2: ve,
    _threadCount: 0
  };
  function Ig(t, e, l, a, n, u, c, s, o) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = fc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = fc(0), this.hiddenUpdates = fc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function fh(t, e, l, a, n, u, c, s, o, x, E, A) {
    return t = new Ig(
      t,
      e,
      l,
      c,
      o,
      x,
      E,
      A,
      s
    ), e = 1, u === !0 && (e |= 24), u = pe(3, null, null, e), t.current = u, u.stateNode = t, e = Zc(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, Fc(u), t;
  }
  function oh(t) {
    return t ? (t = Ga, t) : Ga;
  }
  function dh(t, e, l, a, n, u) {
    n = oh(n), a.context === null ? a.context = n : a.pendingContext = n, a = Bl(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Yl(t, a, e), l !== null && (je(l, t, e), Gn(l, t, e));
  }
  function mh(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Cr(t, e) {
    mh(t, e), (t = t.alternate) && mh(t, e);
  }
  function hh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = sa(t, 67108864);
      e !== null && je(e, t, 67108864), Cr(t, 67108864);
    }
  }
  function vh(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = De();
      e = oc(e);
      var l = sa(t, e);
      l !== null && je(l, t, e), Cr(t, e);
    }
  }
  var yn = !0;
  function Pg(t, e, l, a) {
    var n = $.T;
    $.T = null;
    var u = ot.p;
    try {
      ot.p = 2, Dr(t, e, l, a);
    } finally {
      ot.p = u, $.T = n;
    }
  }
  function ty(t, e, l, a) {
    var n = $.T;
    $.T = null;
    var u = ot.p;
    try {
      ot.p = 8, Dr(t, e, l, a);
    } finally {
      ot.p = u, $.T = n;
    }
  }
  function Dr(t, e, l, a) {
    if (yn) {
      var n = Rr(a);
      if (n === null)
        mr(
          t,
          e,
          a,
          Xi,
          l
        ), yh(t, a);
      else if (ly(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (yh(t, a), e & 4 && -1 < ey.indexOf(t)) {
        for (; n !== null; ) {
          var u = _a(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var c = aa(u.pendingLanes);
                  if (c !== 0) {
                    var s = u;
                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; c; ) {
                      var o = 1 << 31 - Ne(c);
                      s.entanglements[1] |= o, c &= ~o;
                    }
                    cl(u), (Dt & 6) === 0 && (Ai = Ee() + 500, au(0));
                  }
                }
                break;
              case 31:
              case 13:
                s = sa(u, 2), s !== null && je(s, u, 2), _i(), Cr(u, 2);
            }
          if (u = Rr(a), u === null && mr(
            t,
            e,
            a,
            Xi,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        mr(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function Rr(t) {
    return t = pc(t), wr(t);
  }
  var Xi = null;
  function wr(t) {
    if (Xi = null, t = na(t), t !== null) {
      var e = O(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = q(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = Y(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Xi = t, null;
  }
  function gh(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (m0()) {
          case Pr:
            return 2;
          case tf:
            return 8;
          case Su:
          case h0:
            return 32;
          case ef:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ur = !1, Wl = null, $l = null, Il = null, ou = /* @__PURE__ */ new Map(), du = /* @__PURE__ */ new Map(), Pl = [], ey = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function yh(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Wl = null;
        break;
      case "dragenter":
      case "dragleave":
        $l = null;
        break;
      case "mouseover":
      case "mouseout":
        Il = null;
        break;
      case "pointerover":
      case "pointerout":
        ou.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        du.delete(e.pointerId);
    }
  }
  function mu(t, e, l, a, n, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, e !== null && (e = _a(e), e !== null && hh(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function ly(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return Wl = mu(
          Wl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return $l = mu(
          $l,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return Il = mu(
          Il,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return ou.set(
          u,
          mu(
            ou.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, du.set(
          u,
          mu(
            du.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function ph(t) {
    var e = na(t.target);
    if (e !== null) {
      var l = O(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = q(l), e !== null) {
            t.blockedOn = e, rf(t.priority, function() {
              vh(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = Y(l), e !== null) {
            t.blockedOn = e, rf(t.priority, function() {
              vh(l);
            });
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Qi(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = Rr(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        yc = a, l.target.dispatchEvent(a), yc = null;
      } else
        return e = _a(l), e !== null && hh(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function bh(t, e, l) {
    Qi(t) && l.delete(e);
  }
  function ay() {
    Ur = !1, Wl !== null && Qi(Wl) && (Wl = null), $l !== null && Qi($l) && ($l = null), Il !== null && Qi(Il) && (Il = null), ou.forEach(bh), du.forEach(bh);
  }
  function Vi(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Ur || (Ur = !0, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      ay
    )));
  }
  var Zi = null;
  function xh(t) {
    Zi !== t && (Zi = t, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      function() {
        Zi === t && (Zi = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (wr(a || l) === null)
              continue;
            break;
          }
          var u = _a(l);
          u !== null && (t.splice(e, 3), e -= 3, gs(
            u,
            {
              pending: !0,
              data: n,
              method: l.method,
              action: a
            },
            a,
            n
          ));
        }
      }
    ));
  }
  function pn(t) {
    function e(o) {
      return Vi(o, t);
    }
    Wl !== null && Vi(Wl, t), $l !== null && Vi($l, t), Il !== null && Vi(Il, t), ou.forEach(e), du.forEach(e);
    for (var l = 0; l < Pl.length; l++) {
      var a = Pl[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Pl.length && (l = Pl[0], l.blockedOn === null); )
      ph(l), l.blockedOn === null && Pl.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], c = n[ye] || null;
        if (typeof u == "function")
          c || xh(l);
        else if (c) {
          var s = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, c = u[ye] || null)
              s = c.formAction;
            else if (wr(n) !== null) continue;
          } else s = c.action;
          typeof s == "function" ? l[a + 1] = s : (l.splice(a, 3), a -= 3), xh(l);
        }
      }
  }
  function Sh() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(c) {
            return n = c;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      n !== null && (n(), n = null), a || setTimeout(l, 20);
    }
    function l() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, n = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), n !== null && (n(), n = null);
      };
    }
  }
  function Hr(t) {
    this._internalRoot = t;
  }
  Ki.prototype.render = Hr.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(f(409));
    var l = e.current, a = De();
    dh(l, a, t, e, null, null);
  }, Ki.prototype.unmount = Hr.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      dh(t.current, 2, null, t, null, null), _i(), e[Oa] = null;
    }
  };
  function Ki(t) {
    this._internalRoot = t;
  }
  Ki.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = sf();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Pl.length && e !== 0 && e < Pl[l].priority; l++) ;
      Pl.splice(l, 0, t), l === 0 && ph(t);
    }
  };
  var jh = v.version;
  if (jh !== "19.3.1")
    throw Error(
      f(
        527,
        jh,
        "19.3.1"
      )
    );
  ot.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(f(188)) : (t = Object.keys(t).join(","), Error(f(268, t)));
    return t = U(e), t = t !== null ? z(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var ny = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: $,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ji = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ji.isDisabled && Ji.supportsFiber)
      try {
        Sn = Ji.inject(
          ny
        ), Te = Ji;
      } catch {
      }
  }
  return vu.createRoot = function(t, e) {
    if (!N(t)) throw Error(f(299));
    var l = !1, a = "", n = od, u = dd, c = md;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError)), e = fh(
      t,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      u,
      c,
      Sh
    ), t[Oa] = e.current, dr(t), new Hr(e);
  }, vu.hydrateRoot = function(t, e, l) {
    if (!N(t)) throw Error(f(299));
    var a = !1, n = "", u = od, c = dd, s = md, o = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (c = l.onCaughtError), l.onRecoverableError !== void 0 && (s = l.onRecoverableError), l.formState !== void 0 && (o = l.formState)), e = fh(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      o,
      u,
      c,
      s,
      Sh
    ), e.context = oh(null), l = e.current, a = De(), a = oc(a), n = Bl(a), n.callback = null, Yl(l, n, a), l = a, e.current.lanes = l, En(e, l), cl(e), t[Oa] = e.current, dr(t), new Ki(e);
  }, vu.version = "19.3.1", vu;
}
var Dh;
function my() {
  if (Dh) return Lr.exports;
  Dh = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (v) {
        console.error(v);
      }
  }
  return r(), Lr.exports = dy(), Lr.exports;
}
var hy = my();
const gu = `function solve(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
}`, Rh = [
  { name: "Arrays", x: 70, y: 70, line: "main" },
  { name: "Strings", x: 250, y: 70, line: "main" },
  { name: "Hashing", x: 430, y: 70, line: "main" },
  { name: "Stacks", x: 610, y: 70, line: "main" },
  { name: "Binary search", x: 770, y: 70, line: "main" },
  { name: "Linked lists", x: 250, y: 170, line: "exp" },
  { name: "Trees", x: 430, y: 170, line: "exp" },
  { name: "Dynamic programming", x: 650, y: 170, line: "exp" }
];
function vy({ paused: r }) {
  const v = R.useRef(null), p = R.useRef(null), [f, N] = R.useState(!1), [O, q] = R.useState(0);
  R.useEffect(() => {
    const _ = new IntersectionObserver(
      (U) => {
        for (const z of U)
          z.isIntersecting && (z.target.classList.add("seen"), z.target === p.current && N(!0), _.unobserve(z.target));
      },
      { threshold: 0.15 }
    );
    return v.current?.querySelectorAll("section").forEach((U) => _.observe(U)), () => _.disconnect();
  }, []), R.useEffect(() => {
    const _ = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (r || _) {
      q(gu.length);
      return;
    }
    if (!f) return;
    let U = 0;
    const z = window.setInterval(() => {
      U = Math.min(gu.length, U + 4), q(U), U >= gu.length && clearInterval(z);
    }, 32);
    return () => clearInterval(z);
  }, [f, r]);
  const Y = O >= gu.length;
  return /* @__PURE__ */ i.jsx("section", { className: "guide", ref: v, "data-paused": r, children: /* @__PURE__ */ i.jsxs("div", { className: "page", children: [
    /* @__PURE__ */ i.jsx("ul", { className: "languages", "aria-label": "Supported languages", children: ["JavaScript", "Python", "Java", "C++", "C"].map((_) => /* @__PURE__ */ i.jsx("li", { children: _ }, _)) }),
    /* @__PURE__ */ i.jsxs("section", { ref: p, className: "story-section", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "story-head", children: [
        /* @__PURE__ */ i.jsx("span", { className: "demo-badge", children: "Demo · Sample battle" }),
        /* @__PURE__ */ i.jsxs("h2", { children: [
          "Practice DSA, race a friend, ",
          /* @__PURE__ */ i.jsx("span", { children: "trade hints." })
        ] }),
        /* @__PURE__ */ i.jsx("p", { children: "Same problem, same clock. Watch a sample round play out from first keystroke to finish." })
      ] }),
      /* @__PURE__ */ i.jsxs(
        "div",
        {
          className: "story-stage",
          "data-active": f,
          "data-done": Y,
          children: [
            /* @__PURE__ */ i.jsxs("div", { className: "story-editor panel", children: [
              /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "1 · Code in 5 languages" }),
              /* @__PURE__ */ i.jsxs("pre", { className: "story-code", "aria-label": "Sample solution code", children: [
                gu.slice(0, O),
                !Y && !r && /* @__PURE__ */ i.jsx("span", { className: "caret-block" })
              ] })
            ] }),
            /* @__PURE__ */ i.jsxs("div", { className: "story-side", children: [
              /* @__PURE__ */ i.jsxs("div", { className: "story-hint panel", children: [
                /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "2 · Hint in flight (Demo)" }),
                /* @__PURE__ */ i.jsxs("div", { className: "plane-lane", "aria-hidden": "true", children: [
                  /* @__PURE__ */ i.jsx("span", { children: "You" }),
                  /* @__PURE__ */ i.jsx("div", { className: "plane-wire", children: /* @__PURE__ */ i.jsx(
                    "svg",
                    {
                      className: "paper-plane",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      children: /* @__PURE__ */ i.jsx(
                        "path",
                        {
                          d: "M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z",
                          stroke: "currentColor",
                          strokeWidth: "1.8",
                          strokeLinejoin: "round"
                        }
                      )
                    }
                  ) }),
                  /* @__PURE__ */ i.jsx("span", { children: "Akira" })
                ] }),
                /* @__PURE__ */ i.jsx("p", { className: "bubble", children: "Akira · Try keeping seen numbers in a map." })
              ] }),
              /* @__PURE__ */ i.jsxs("div", { className: "story-race panel", children: [
                /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "3 · Live race progress (Demo)" }),
                /* @__PURE__ */ i.jsxs("div", { className: "story-track", children: [
                  /* @__PURE__ */ i.jsx("span", { children: "You" }),
                  /* @__PURE__ */ i.jsx("div", { className: "train-track", children: /* @__PURE__ */ i.jsx("span", { className: "story-train lead", children: /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", "aria-hidden": "true", children: [
                    /* @__PURE__ */ i.jsx(
                      "rect",
                      {
                        x: "2",
                        y: "2",
                        width: "18",
                        height: "7",
                        rx: "1",
                        fill: "currentColor"
                      }
                    ),
                    /* @__PURE__ */ i.jsx(
                      "rect",
                      {
                        x: "19",
                        y: "5",
                        width: "3",
                        height: "3",
                        fill: "var(--signal)"
                      }
                    )
                  ] }) }) })
                ] }),
                /* @__PURE__ */ i.jsxs("div", { className: "story-track", children: [
                  /* @__PURE__ */ i.jsx("span", { children: "Akira" }),
                  /* @__PURE__ */ i.jsx("div", { className: "train-track", children: /* @__PURE__ */ i.jsx("span", { className: "story-train", children: /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", "aria-hidden": "true", children: [
                    /* @__PURE__ */ i.jsx(
                      "rect",
                      {
                        x: "2",
                        y: "2",
                        width: "18",
                        height: "7",
                        rx: "1",
                        fill: "currentColor"
                      }
                    ),
                    /* @__PURE__ */ i.jsx(
                      "rect",
                      {
                        x: "19",
                        y: "5",
                        width: "3",
                        height: "3",
                        fill: "var(--peach)"
                      }
                    )
                  ] }) }) })
                ] })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ i.jsxs("div", { className: "story-cta", children: [
        /* @__PURE__ */ i.jsx("a", { className: "action primary", href: "#battles", children: "Try a sample battle →" }),
        /* @__PURE__ */ i.jsx("a", { className: "action secondary", href: "#tournaments", children: "Explore tournaments" })
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("section", { className: "metro-section", children: [
      /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "25 original problems" }),
      /* @__PURE__ */ i.jsx("h2", { children: "Topics on the practice line" }),
      /* @__PURE__ */ i.jsx("p", { children: "Follow the metro line from fundamentals to dynamic programming. Every problem includes examples, constraints, and five-language starters." }),
      /* @__PURE__ */ i.jsx("div", { className: "metro-wrap", children: /* @__PURE__ */ i.jsxs(
        "svg",
        {
          className: "metro-map",
          viewBox: "0 0 860 220",
          role: "img",
          "aria-label": "Metro map of 8 DSA problem topics",
          children: [
            /* @__PURE__ */ i.jsx(
              "path",
              {
                className: "metro-line main",
                d: "M70 70 H770",
                fill: "none",
                strokeWidth: "6",
                strokeLinecap: "round"
              }
            ),
            /* @__PURE__ */ i.jsx(
              "path",
              {
                className: "metro-line exp",
                d: "M250 70 V170 H650",
                fill: "none",
                strokeWidth: "6",
                strokeLinecap: "round",
                strokeLinejoin: "round"
              }
            ),
            Rh.map((_) => /* @__PURE__ */ i.jsxs("g", { className: "metro-station", children: [
              /* @__PURE__ */ i.jsx(
                "circle",
                {
                  cx: _.x,
                  cy: _.y,
                  r: "10",
                  className: "station-dot " + _.line
                }
              ),
              /* @__PURE__ */ i.jsx(
                "text",
                {
                  x: _.x,
                  y: _.y + (_.y < 120 ? -22 : 28),
                  textAnchor: "middle",
                  children: _.name
                }
              )
            ] }, _.name))
          ]
        }
      ) }),
      /* @__PURE__ */ i.jsx("ul", { className: "metro-chips", "aria-label": "Problem topics", children: Rh.map((_) => /* @__PURE__ */ i.jsx("li", { children: /* @__PURE__ */ i.jsx("a", { href: "#problems", children: _.name }) }, _.name)) })
    ] }),
    /* @__PURE__ */ i.jsxs("section", { children: [
      /* @__PURE__ */ i.jsx("h2", { children: "FAQ" }),
      [
        [
          "Is an account needed?",
          "Explore with sample data in Guest Mode. To play together, both players need accounts on the same server."
        ],
        [
          "Which languages can I use?",
          "C, C++, Java, Python and JavaScript."
        ],
        [
          "Is code really judged?",
          "Local accounts can run supported problems against test cases. Guest battles are simulated and guest attempts are ungraded."
        ]
      ].map(([_, U]) => /* @__PURE__ */ i.jsxs("details", { children: [
        /* @__PURE__ */ i.jsx("summary", { children: _ }),
        /* @__PURE__ */ i.jsx("p", { children: U })
      ] }, _))
    ] }),
    /* @__PURE__ */ i.jsxs("section", { children: [
      /* @__PURE__ */ i.jsx("h2", { children: "One problem closer." }),
      /* @__PURE__ */ i.jsx("a", { className: "action primary", href: "#problems", children: "Start practicing →" })
    ] }),
    /* @__PURE__ */ i.jsxs("footer", { children: [
      /* @__PURE__ */ i.jsxs("a", { className: "brand", href: "#home", children: [
        /* @__PURE__ */ i.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
        " CodeKar"
      ] }),
      /* @__PURE__ */ i.jsx("a", { href: "#problems", children: "Practice" }),
      /* @__PURE__ */ i.jsx("a", { href: "#history", children: "Submissions" }),
      /* @__PURE__ */ i.jsx(
        "a",
        {
          href: "#home",
          onClick: () => {
            document.querySelector(".shell .brand")?.focus(), window.scrollTo(0, 0);
          },
          children: "Back to top ↑"
        }
      )
    ] })
  ] }) });
}
function gy(r, v, p) {
  const f = r.getContext("2d"), N = matchMedia("(prefers-reduced-motion: reduce)");
  let O = !1, q = !1, Y, _, U = 0;
  const z = [0, 1].map((L) => Array.from({ length: L ? 86 : 245 }, () => [Math.random() * 1910, Math.random() * 1e3, Math.random()]));
  function m(L, ft) {
    const X = ft === 1;
    f.strokeStyle = X ? "#aadfff55" : "#86bfff33", f.lineWidth = X ? 1.7 : 1, f.beginPath();
    for (const [H, Z, Et] of z[ft]) {
      const J = (Z + L * ((X ? 750 : 330) + Et * 130)) % 1e3, it = H - J * 0.21, C = (X ? 25 : 10) + Et * 9;
      f.moveTo(it, J), f.lineTo(it - C * 0.21, J + C);
    }
    if (f.stroke(), f.lineWidth = 1, !!X)
      for (let H = 0; H < 16; H++) {
        const Z = (L * 2.8 + H * 0.731) % 1;
        if (Z > 0.56) continue;
        const Et = 154 + H * 67 % 352, J = 854 - (Et - 154) * 0.035;
        for (const it of [-1, 1]) B(Et + it * Z * 12, J - 65 * Z * (0.56 - Z), 3, 2, "#c1eaff99");
      }
  }
  function T(L) {
    for (let ft = 0; ft < 26; ft++) {
      const X = 26 + ft % 5 * 7, H = L * 1.6 + ft * 3, Z = (ft * 173 + L * X) % 980, Et = (ft * 719 + L * X * 1.5) % 1760 + Math.sin(H) * 13 - 44, J = 2 + Math.abs(Math.cos(H)) * 6;
      B(Et, Z, J, 4, "#ea7586bb"), B(Et + 2, Z - 2, J * 0.6, 3, "#ffced3");
    }
  }
  let Q = -1;
  function B(L, ft, X, H, Z) {
    f.fillStyle = Z, f.fillRect(Math.round(L), Math.round(ft), Math.round(X), Math.round(H));
  }
  function k(L, ft, X, H) {
    const Z = f.createRadialGradient(L, ft, 0, L, ft, X);
    Z.addColorStop(0, H), Z.addColorStop(1, "transparent"), f.fillStyle = Z, f.fillRect(L - X, ft - X, X * 2, X * 2);
  }
  function ut(L, ft, X, H, Z) {
    const Et = Math.floor(L * 12) % 6, J = Math.max(0, 1 - Math.abs(Z - Math.round(Z)) * 6), it = J * (2 - J) * 6, C = [[-6, 0, 4, -3], [-4, -2, 2, 0], [-2, -4, 0, 0], [4, -3, -6, 0], [2, 0, -4, -2], [0, 0, -2, -4]][Et], w = "#080e21", K = "#8296b9", ct = "#253755";
    f.save(), f.translate(ft, X), f.scale(H / 34, H / 34), B(-6, -1, 12, 1, "#0008"), f.translate(0, -it - (Et % 3 === 0 ? 1 : 0));
    function et(gt, vt, mt, d, D) {
      const at = Math.max(Math.abs(mt - gt), Math.abs(d - vt));
      for (let lt = 0; lt <= at; lt++) B(gt + (mt - gt) * lt / at, vt + (d - vt) * lt / at, 3, 3, D);
    }
    for (const gt of [0, 2]) {
      const vt = C[gt], mt = Math.round(vt / 2) + 1, d = gt ? w : ct;
      et(-2, -8, mt, -6, d), et(mt, -6, vt, C[gt + 1] - 3, d), B(vt, C[gt + 1] - 1, 4, 1, K);
    }
    et(-2, -9, 1, -13, w), et(1, -12, -6, -10, ct), B(-3, -9, 6, 2, "#c23322"), B(0, -18, 7, 6, w), B(1, -19, 5, 1, K), B(1, -16, 6, 2, "#f4a55c"), B(4, -16, 2, 1, "white"), B(-1, -13, 6, 2, "#ff492a");
    for (let gt = 0; gt < 13; gt++) {
      const vt = -13 - gt * 0.21 + Math.sin(L * 10 - gt * 0.6) * gt * 0.11;
      B(-gt, vt, 1, 2, gt < 7 ? "#ff5531" : "#dc2814");
    }
    et(2, -11, 5, -9, ct), B(6, -11, 2, 3, w), f.restore();
  }
  function g(L, ft) {
    const X = (L + 8) % 24, H = Math.floor((L + 8) / 24);
    v && X >= 6 && Q !== H && (Q = H, p(H));
    const Z = 3.04 - X * 0.19;
    if (Z < -1.65) return;
    const Et = (w) => 590 + 940 / Math.max(0.77, w), J = (w) => 710 + (w - 590) * 0.051, it = (w) => (w - 590) * 0.205;
    function C(w, K, ct, et, gt) {
      f.fillStyle = gt, f.beginPath(), f.moveTo(w, J(w) - it(w) * ct), f.lineTo(K, J(K) - it(K) * ct), f.lineTo(K, J(K) - it(K) * et), f.lineTo(w, J(w) - it(w) * et), f.closePath(), f.fill();
    }
    f.save(), f.beginPath(), f.rect(590, 440, 903, 330), f.clip(), f.globalAlpha = Math.min(1, X / 2);
    for (let w = 8; w >= 0; w--) {
      const K = Z + w * 0.31, ct = Et(K), et = Et(K + 0.305);
      if (et >= 1493) continue;
      const gt = (vt) => et + (ct - et) * vt;
      C(et, ct, 1, 0, ft ? "#acb9be" : "#475568"), C(et, ct, 1, 0.97, "#bec7ce"), C(et, ct, 0.94, 0.88, "#253040"), C(et, ct, 0.25, 0.18, "#ec4931"), C(et, ct, 0.1, 0, "#142331");
      for (let vt = 0; vt < 9; vt++) {
        const mt = gt((vt + 0.14) / 9), d = gt((vt + 0.92) / 9);
        vt % 3 === 0 && C(mt, d, 0.86, 0.12, "#273648"), C(mt, d, 0.78, 0.41, "#0c1625"), C(mt + 1, d - 1, 0.75, 0.44, ft ? "#485c74" : vt % 2 ? "#ffda98" : "#ffba77"), C(mt, d, 0.56, 0.53, "#533c4477"), C((mt + d) / 2, (mt + d) / 2 + 1, 0.77, 0.42, "#242733"), !ft && vt % 3 === 1 && C(mt + 2, d - 2, 0.53, 0.44, "#6c4540");
      }
      if (w === 0) {
        const vt = it(ct), mt = vt * 0.72, d = J(ct) - vt;
        B(ct, d, mt, vt, "#253340"), B(ct + 2, d + 3, mt - 4, vt * 0.69, "#080f1c"), B(ct + mt * 0.21, d + vt * 0.065, mt * 0.58, vt * 0.067, "#fa603f"), B(ct, d + vt * 0.73, mt, vt * 0.09, "#fa4425");
        for (const D of [0.07, 0.57])
          B(ct + D * mt, d + vt * 0.2, mt * 0.36, vt * 0.37, "#18283b"), B(ct + D * mt, d + vt * 0.7, mt * 0.24, vt * 0.09, "#fff1cf"), k(ct + (D + 0.12) * mt, d + vt * 0.75, mt * 0.38, "#ff9556cc");
      }
    }
    if (v) {
      const w = 4.25 - X * 0.31, K = Et(Z + w * 0.31);
      w > 0 && K < 1470 && ut(L, K, J(K) - it(K), it(K), w);
    }
    f.restore();
  }
  function P(L, ft) {
    if (ft) return;
    const X = 520 + (L + 6) % 27 * 34, H = 205 - (X - 520) * 0.157;
    if (!(X >= 1220)) {
      f.save(), f.globalAlpha = Math.max(0, Math.min(1, (X - 520) / 130, (1220 - X) / 80));
      for (let Z = 0; Z < 12; Z++) B(X - 9 - Z * 5, H + 2 + Z * 0.8, 5, 1, "#d2e5ff" + (85 - Z * 6).toString(16).padStart(2, "0"));
      B(X - 10, H, 21, 3, "#111e32"), B(X - 9, H - 4, 3, 5, "#111e32"), B(X - 3, H - 3, 5, 9, "#111e32"), B(X + 9, H, 3, 2, "#ffeed5"), L % 1.8 < 0.24 && (B(X - 10, H - 5, 3, 3, "#ff5037"), k(X - 9, H - 4, 12, "#ff5037bb")), f.restore();
    }
  }
  function nt(L) {
    const ft = document.documentElement.dataset.theme === "light";
    f.clearRect(0, 0, 1672, 941), v && P(L, ft), ft || m(L, 0), g(L, ft);
    for (let X = 0; X < 17; X++) {
      const H = 739 + Math.sin(X * 0.27 - L * 3) * X * 0.42;
      B(208 - X * 2, H, 2, 12 - X * 0.6, ft ? "#cc2716" : "#b92114"), B(208 - X * 2, H, 2, 2, "#ff4627");
    }
    if (ft) {
      T(L);
      for (let X = 0; X < 5; X++) {
        const H = (L * 38 + 710 + X * 25) % 1800, Z = 145 + Math.abs(X - 2) * 12, Et = Math.sin(L * 6 + X) * 6;
        f.strokeStyle = "#2f4567", f.lineWidth = 2, f.beginPath(), f.moveTo(H - 8, Z + Et), f.lineTo(H, Z), f.lineTo(H + 8, Z + Et), f.stroke(), f.lineWidth = 1;
      }
    } else {
      f.globalAlpha = 0.68 + 0.23 * Math.sin(L * 2.4) + 0.08 * Math.sin(L * 13), k(1474, 350, 124, "#ff301642");
      for (let X = 0; X < 10; X++) {
        const H = 745 + X * 76, Z = 741 + (H - 745) * 0.082;
        f.globalAlpha = 0.25 + 0.2 * Math.sin(L * 3 + X * 1.7), B(H, Z, 7, 5, "#ffc496"), B(H - 2, Z + 8, 11, 2, "#ff835c");
      }
      f.globalAlpha = 0.45 + 0.3 * Math.cos(L * 2.3), k(307, 627, 32, "#ff472f"), k(1233, 29, 18, "#ff4828"), f.globalAlpha = 1, m(L, 1);
    }
  }
  function tt(L) {
    L - _ >= 30 && (U += Math.min(L - _, 90) / 1e3 * (v ? 1 : 0.5), _ = L, nt(U)), Y = requestAnimationFrame(tt);
  }
  function rt() {
    cancelAnimationFrame(Y);
    const L = O || N.matches || !q || document.hidden;
    nt(U), _ = performance.now(), L || (Y = requestAnimationFrame(tt));
  }
  const Ot = new IntersectionObserver(([L]) => {
    q = L.isIntersecting, rt();
  });
  Ot.observe(r);
  const W = new MutationObserver(rt);
  return W.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", rt), N.addEventListener("change", rt), rt(), { pause(L) {
    O = L, rt();
  }, dispose() {
    cancelAnimationFrame(Y), Ot.disconnect(), W.disconnect(), document.removeEventListener("visibilitychange", rt), N.removeEventListener("change", rt);
  } };
}
var yy = Jh();
function kh(r) {
  try {
    return localStorage.getItem("codekar:" + r);
  } catch {
    return null;
  }
}
let Zr = kh("theme") === "light" ? "light" : "dark";
const Kr = /* @__PURE__ */ new Set();
function py(r) {
  return Kr.add(r), () => Kr.delete(r);
}
function Fh() {
  return R.useSyncExternalStore(py, () => Zr);
}
function by() {
  const r = Fh(), [v, p] = R.useState(() => kh("dissolve") !== "false"), f = R.useRef(!1);
  R.useLayoutEffect(() => {
    document.documentElement.dataset.theme = r;
    try {
      localStorage.setItem("codekar:theme", r), localStorage.setItem("codekar:dissolve", String(v));
    } catch {
    }
  }, [r, v]);
  async function N(O) {
    if (f.current) return;
    const q = () => {
      Zr = Zr === "light" ? "dark" : "light", Kr.forEach((U) => U());
    };
    if (!v || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      q();
      return;
    }
    f.current = !0;
    const Y = xy(O.getBoundingClientRect()), _ = document.startViewTransition(() => yy.flushSync(q));
    try {
      await _.ready, document.documentElement.animate(Y, {
        duration: 580,
        pseudoElement: "::view-transition-new(root)"
      });
    } catch {
    } finally {
      try {
        await _.finished;
      } finally {
        f.current = !1;
      }
    }
  }
  return [r, N, v, p];
}
function xy(r) {
  const v = innerWidth, p = innerHeight, f = Math.max(18, Math.ceil(Math.max(v, p) / 52)), N = r.left + r.width / 2, O = r.top + r.height / 2, q = Math.hypot(Math.max(N, v - N), Math.max(O, p - O)), Y = 26, _ = Array.from(
    { length: Math.ceil(p / f) },
    (U, z) => Array.from({ length: Math.ceil(v / f) }, (m, T) => {
      const Q = Math.hypot(
        (T + 0.5) * f - N,
        (z + 0.5) * f - O
      );
      return Math.min(1, 0.74 * Q / q + 0.26 * Math.random());
    })
  );
  return Array.from({ length: Y + 1 }, (U, z) => {
    let m = "M0 0Z";
    return _.forEach((T, Q) => {
      let B = -1;
      for (let k = 0; k <= T.length; k++)
        k < T.length && T[k] <= z / Y ? B < 0 && (B = k) : B >= 0 && (m += "M" + B * f + " " + Q * f + "H" + k * f + "v" + f + "H" + B * f + "Z", B = -1);
    }), { clipPath: 'path("' + m + '")', easing: "steps(1, end)" };
  });
}
const wh = [
  ["two-sum", "Two Sum", "Easy"],
  ["coin-change", "Coin Change", "Medium"],
  ["minimum-window", "Minimum Window", "Hard"],
  ["mirror-check", "Mirror Check", "Easy"]
];
function Wh({
  home: r,
  paused: v,
  toggle: p
}) {
  const f = Fh(), N = R.useRef(null), O = R.useRef(null), [q, Y] = R.useState(0), [_, U, z] = wh[q % wh.length];
  R.useEffect(() => {
    const T = gy(N.current, r, Y);
    return O.current = T, () => {
      T.dispose(), O.current = null;
    };
  }, [r]), R.useEffect(() => O.current?.pause(v), [v]);
  const m = v ? "Play animation" : "Pause animation";
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsxs("div", { className: "city", "aria-hidden": "true", children: [
      /* @__PURE__ */ i.jsx(
        "img",
        {
          className: f === "light" ? "day" : "night",
          src: f === "light" ? "assets/sunrise.webp" : "assets/midnight-clean.webp",
          alt: "",
          fetchPriority: "high"
        }
      ),
      r && /* @__PURE__ */ i.jsx("span", { className: "robot-gaze" }),
      /* @__PURE__ */ i.jsx("canvas", { ref: N, id: "world", width: "1672", height: "941" })
    ] }),
    r && /* @__PURE__ */ i.jsx("a", { href: "#problem/" + _, className: "departure", children: /* @__PURE__ */ i.jsxs("span", { children: [
      "Next stop: ",
      U,
      " · ",
      z
    ] }, q) }),
    /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        id: "motion-toggle",
        "aria-label": m,
        title: m,
        onClick: p,
        children: v ? "▶" : "Ⅱ"
      }
    )
  ] });
}
const Uh = [
  "One problem closer.",
  "Make it work. Then faster.",
  "Small wins stack up.",
  "Stuck? Trade a hint.",
  "One more test case."
];
function Sy({ paused: r }) {
  const [v, p] = R.useState(0), [f, N] = R.useState(!1);
  return R.useEffect(() => {
    if (r) return;
    const O = matchMedia("(prefers-reduced-motion: reduce)");
    let q;
    const Y = window.setInterval(() => {
      document.hidden || O.matches || (N(!0), q = window.setTimeout(() => {
        O.matches || p((_) => (_ + 1) % Uh.length), N(!1);
      }, 260));
    }, 6500);
    return () => {
      clearInterval(Y), clearTimeout(q), N(!1);
    };
  }, [r]), /* @__PURE__ */ i.jsx("b", { id: "motivation", style: { opacity: f ? 0 : 1 }, children: Uh[v] });
}
let Aa = "", Pi = "", Wr = 0, $h, Ih;
function Ph() {
  Aa && (tc(), window.dispatchEvent(new Event("signed-out")));
}
function Ma() {
  Aa && Date.now() >= Wr && Ph();
}
function jy(r) {
  try {
    const v = r.split(".")[1].replaceAll("-", "+").replaceAll("_", "/"), { exp: p } = JSON.parse(atob(v));
    if (Number.isSafeInteger(p) && p * 1e3 > Date.now()) return p * 1e3;
  } catch {
  }
  throw Error("Invalid or expired session. Please log in again.");
}
function tc() {
  clearTimeout($h), clearTimeout(Ih), Wr = 0, Aa = "", Pi = "";
}
async function Tl(r, v, p = !0, f = "") {
  p && Ma();
  const N = Aa, O = { Accept: "application/json, text/plain" };
  if (p) {
    if (!N) throw Error("Log in to continue.");
    O.Authorization = "Bearer " + N;
  }
  f && (O["X-Demo"] = f), v && (O["Content-Type"] = "application/json");
  let q;
  try {
    q = await fetch("/api/" + r, {
      method: v ? "POST" : "GET",
      body: JSON.stringify(v),
      headers: O,
      cache: "no-store",
      redirect: "error",
      credentials: "omit",
      signal: AbortSignal.timeout(r === "arena" && v?.action === "attempt" ? 32e3 : 15e3)
    });
  } catch {
    throw Error(r === "arena" ? "Local arena unavailable." : v && p ? "Could not confirm submission. Check My submissions before retrying." : "Could not reach CodeKar. Check your connection and try again.");
  }
  if (p && N !== Aa) throw Error("Session changed.");
  if (!q.ok)
    throw p && q.status === 401 && Ph(), Error({
      400: "Check the fields and try again.",
      401: p ? "Please sign in again." : "Incorrect username or password.",
      403: "Access denied.",
      404: "This item is no longer available.",
      409: "That username or email is already registered.",
      429: "Too many attempts. Please wait before retrying."
    }[q.status] || "The server could not complete this request.");
  if (r === "auth/logout") return;
  if (v && r !== "auth/login" && r !== "arena") {
    if (q.status !== 201) throw Error("The server did not confirm the save. Check before retrying.");
    return;
  }
  if (!q.headers.get("content-type")?.includes("json")) throw Error("Expected a CodeKar API response. Open the Spring app.");
  let Y;
  try {
    Y = await q.json();
  } catch {
    throw Error("Invalid server response. Please try again.");
  }
  if (p && N !== Aa) throw Error("Session changed.");
  return Y;
}
async function Ey(r, v) {
  const p = await Tl("arena", r, !v, v);
  if (p.error) throw Error(p.error);
  return p;
}
async function t0(r, v, p = () => !0) {
  const f = await Tl("auth/login", { username: r, password: v }, !1);
  if (typeof f?.token != "string" || typeof f.username != "string" || !f.username)
    throw Error("Incomplete login response.");
  if (!p()) return;
  const N = jy(f.token);
  tc(), Wr = N;
  const O = N - Date.now();
  $h = setTimeout(() => window.dispatchEvent(new Event("session-warning")), Math.max(0, O - 12e4)), Ih = setTimeout(Ma, O + 10), Aa = f.token, Pi = f.username;
}
const e0 = (r) => Tl("auth/register", r, !1), l0 = () => Tl("auth/logout", {});
function ec(r) {
  if (!r) throw Error("Unexpected data from CodeKar. Try again.");
}
const a0 = (r) => Number.isSafeInteger(r) && r > 0, n0 = (r) => pu(r?.slug) && typeof r.title == "string" && ["EASY", "MEDIUM", "HARD"].includes(r.difficulty);
async function Ty() {
  const r = await Tl("problems");
  return ec(Array.isArray(r) && r.every(n0)), r;
}
async function Ny() {
  const r = await Tl("users/me/submissions");
  return ec(Array.isArray(r) && r.every((v) => a0(v?.id) && typeof v.language == "string" && typeof v.verdict == "string")), r;
}
async function My(r) {
  if (!a0(r)) throw Error("Invalid submission.");
  const v = await Tl("submissions/" + r);
  return ec(v?.id === r && pu(v.problemSlug) && typeof v.code == "string"), v;
}
function pu(r) {
  return typeof r == "string" && /^[a-z0-9-]{1,220}$/i.test(r);
}
async function Ay(r) {
  if (!pu(r)) throw Error("Invalid problem link.");
  const v = await Tl("problems/" + r);
  return ec(n0(v) && v.slug === r && typeof v.statement == "string"), v;
}
async function zy(r, v, p) {
  if (!pu(r)) throw Error("Invalid problem.");
  await Tl("problems/" + r + "/submissions", { language: v, code: p });
}
const Oy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: Ey,
  checkExpiry: Ma,
  clearSession: tc,
  history: Ny,
  listProblems: Ty,
  login: t0,
  logout: l0,
  problem: Ay,
  register: e0,
  submission: My,
  submit: zy,
  get username() {
    return Pi;
  },
  validSlug: pu
}, Symbol.toStringTag, { value: "Module" })), Fi = document.documentElement.dataset.preview === "true";
function _y({ motion: r }) {
  return /* @__PURE__ */ i.jsxs("section", { className: r.paused ? "hero still" : "hero", children: [
    /* @__PURE__ */ i.jsx(Wh, { home: !0, ...r }),
    /* @__PURE__ */ i.jsxs("div", { className: "hero-content", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "hero-badge", children: [
        /* @__PURE__ */ i.jsx("span", { "aria-hidden": "true" }),
        /* @__PURE__ */ i.jsx(Sy, { paused: r.paused })
      ] }),
      /* @__PURE__ */ i.jsxs("h1", { className: "hero-title", children: [
        /* @__PURE__ */ i.jsx("strong", { children: "Less scroll." }),
        " ",
        /* @__PURE__ */ i.jsx("span", { children: "More code." })
      ] }),
      /* @__PURE__ */ i.jsx("p", { className: "hero-description", children: Fi ? "Practice in five languages. Try a battle against a simulated opponent." : "Practice DSA. Race a friend. Trade hints when you get stuck." }),
      /* @__PURE__ */ i.jsxs("div", { className: "hero-actions", children: [
        /* @__PURE__ */ i.jsx("a", { href: "#problems", className: "btn-primary", children: "Start practicing →" }),
        /* @__PURE__ */ i.jsx("a", { className: "btn-secondary", href: "#battles", children: "Try a battle" })
      ] })
    ] })
  ] });
}
function Cy({
  signup: r,
  motion: v,
  notice: p,
  done: f
}) {
  const [N, O] = R.useState(!1), [q, Y] = R.useState(!1), [_, U] = R.useState(p), z = R.useRef(!0);
  R.useEffect(
    () => () => {
      z.current = !1;
    },
    []
  );
  async function m(T) {
    if (T.preventDefault(), N || Fi) return;
    const Q = Object.fromEntries(new FormData(T.currentTarget)), B = String(Q.password);
    if (!B.trim() || B.length < 8 || B.length > 24 || new TextEncoder().encode(B).length > 72) {
      U(
        "Use 8–24 characters, including a non-space character, within 72 bytes."
      ), T.currentTarget.querySelector("#password")?.focus();
      return;
    }
    O(!0), U("");
    try {
      r ? await e0(Q) : await t0(Q.username, B, () => z.current), z.current && f(r);
    } catch (k) {
      z.current && U(String(k));
    } finally {
      z.current && O(!1);
    }
  }
  return /* @__PURE__ */ i.jsxs("section", { id: "auth", children: [
    /* @__PURE__ */ i.jsx(Wh, { home: !1, ...v }),
    /* @__PURE__ */ i.jsxs("div", { className: "auth-card", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "ticket-line", children: [
        /* @__PURE__ */ i.jsx("img", { width: "36", height: "36", src: "assets/byte.svg", alt: "" }),
        /* @__PURE__ */ i.jsx("span", { children: "Practice club" })
      ] }),
      /* @__PURE__ */ i.jsx("h1", { id: "auth-title", children: r ? "Create account" : "Welcome back." }),
      /* @__PURE__ */ i.jsx("p", { id: "intro", children: Fi ? "Sign-in is unavailable on this preview. Continue as a guest." : r ? "Choose a username with letters, numbers or underscores." : "Log in to pick up where you left off." }),
      /* @__PURE__ */ i.jsxs("button", { type: "button", className: "action google", disabled: !0, children: [
        /* @__PURE__ */ i.jsx("b", { "aria-hidden": "true", children: "G" }),
        " Sign in with Google ",
        /* @__PURE__ */ i.jsx("small", { children: "Preview" })
      ] }),
      /* @__PURE__ */ i.jsxs("form", { onSubmit: m, method: "post", id: "credentials", children: [
        /* @__PURE__ */ i.jsxs("fieldset", { disabled: Fi || N, children: [
          /* @__PURE__ */ i.jsxs("label", { children: [
            "Username",
            /* @__PURE__ */ i.jsx(
              "input",
              {
                name: "username",
                pattern: "[A-Za-z0-9_]+",
                title: "Use letters, numbers or underscores",
                required: !0,
                maxLength: 32,
                autoComplete: "username",
                placeholder: "Your username"
              }
            )
          ] }),
          r && /* @__PURE__ */ i.jsxs("label", { id: "email-row", children: [
            "Email",
            /* @__PURE__ */ i.jsx(
              "input",
              {
                name: "email",
                type: "email",
                required: !0,
                autoComplete: "email",
                maxLength: 200,
                placeholder: "you@example.com"
              }
            )
          ] }),
          /* @__PURE__ */ i.jsx("label", { htmlFor: "password", children: "Password" }),
          /* @__PURE__ */ i.jsxs("span", { className: "password", children: [
            /* @__PURE__ */ i.jsx(
              "input",
              {
                id: "password",
                type: q ? "text" : "password",
                required: !0,
                name: "password",
                minLength: 8,
                maxLength: 24,
                placeholder: "8–24 characters",
                autoComplete: r ? "new-password" : "current-password"
              }
            ),
            /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                id: "show",
                "aria-controls": "password",
                onClick: () => Y(!q),
                "aria-label": q ? "Hide password" : "Show password",
                children: q ? "Hide" : "Show"
              }
            )
          ] }),
          /* @__PURE__ */ i.jsx("button", { className: "action primary", id: "authenticate", children: N ? "Please wait…" : r ? "Create account" : "Log in" })
        ] }),
        /* @__PURE__ */ i.jsx("p", { role: "status", id: "auth-status", children: _ })
      ] }),
      /* @__PURE__ */ i.jsx("span", { id: "prompt", children: r ? "Already have an account?" : "New to CodeKar?" }),
      " ",
      /* @__PURE__ */ i.jsx("a", { id: "switch", href: r ? "#login" : "#signup", children: r ? "Log in" : "Create account" }),
      /* @__PURE__ */ i.jsx("div", { className: "ticket-bottom", children: /* @__PURE__ */ i.jsx("a", { className: "action primary", href: "#guest", children: "Continue as guest ↗" }) })
    ] })
  ] });
}
const Dy = [
  ["problems", "Practice"],
  ["battles", "Battles"],
  ["tournaments", "Tournaments"],
  ["dashboard", "Progress"],
  ["history", "Submissions"]
];
function Ry({
  page: r,
  session: v
}) {
  const [p, f] = R.useState(
    null
  ), [N, O, q, Y] = by(), _ = R.useRef(null), U = R.useRef(null), z = R.useRef(null), m = R.useRef(null), [T, Q] = R.useState({
    x: 0,
    visible: !1
  }), { username: B, guest: k, onLogout: ut } = v, g = p === "profile" || p === "settings", P = r === "studio" ? "problems" : r, nt = () => f(null);
  return R.useEffect(nt, [r, B]), R.useLayoutEffect(() => {
    const tt = U.current;
    if (!tt) return;
    const rt = () => {
      const W = tt.querySelector(
        'a[aria-current="page"]'
      );
      if (!W || tt.offsetParent === null) {
        Q((ft) => ft.visible ? { x: 0, visible: !1 } : ft);
        return;
      }
      const L = Math.round(W.offsetLeft + W.offsetWidth / 2);
      Q({ x: L, visible: !0 });
    };
    rt();
    const Ot = new ResizeObserver(rt);
    return Ot.observe(tt), () => Ot.disconnect();
  }, [P]), R.useEffect(() => {
    if (!p) return;
    function tt(W) {
      _.current?.contains(W.target) || nt();
    }
    function rt(W) {
      W.key === "Escape" && (nt(), (p === "mobile" ? z : m).current?.focus());
    }
    const Ot = matchMedia("(max-width: 1020px)");
    return Ot.addEventListener("change", nt), document.addEventListener("pointerdown", tt), document.addEventListener("focusin", tt), document.addEventListener("keydown", rt), () => {
      Ot.removeEventListener("change", nt), document.removeEventListener("pointerdown", tt), document.removeEventListener("focusin", tt), document.removeEventListener("keydown", rt);
    };
  }, [p]), /* @__PURE__ */ i.jsx("header", { className: "shell", children: /* @__PURE__ */ i.jsxs(
    "nav",
    {
      ref: _,
      "aria-label": "Main",
      onClick: (tt) => {
        tt.target instanceof Element && tt.target.closest("a") && nt();
      },
      children: [
        /* @__PURE__ */ i.jsxs("a", { className: "brand", href: "#home", children: [
          /* @__PURE__ */ i.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
          " CodeKar"
        ] }),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            ref: z,
            className: "nav-icon mobile-toggle",
            "aria-label": "Navigation menu",
            "aria-controls": "destinations",
            "aria-expanded": p === "mobile",
            onClick: () => f(p === "mobile" ? null : "mobile"),
            children: /* @__PURE__ */ i.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ i.jsx(
              "path",
              {
                d: p === "mobile" ? "M5 5l14 14M5 19 19 5" : "M3 6h18M3 12h18M3 18h18"
              }
            ) })
          }
        ),
        /* @__PURE__ */ i.jsxs(
          "div",
          {
            id: "destinations",
            ref: U,
            className: "links",
            "data-open": p === "mobile",
            children: [
              Dy.map(([tt, rt]) => /* @__PURE__ */ i.jsx(
                "a",
                {
                  href: "#" + tt,
                  "aria-current": P === tt ? "page" : void 0,
                  children: rt
                },
                tt
              )),
              /* @__PURE__ */ i.jsx(
                "span",
                {
                  className: "nav-train",
                  "aria-hidden": "true",
                  "data-visible": T.visible,
                  style: { transform: `translateX(${T.x}px)` },
                  children: /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", children: [
                    /* @__PURE__ */ i.jsx(
                      "rect",
                      {
                        x: "2",
                        y: "2",
                        width: "18",
                        height: "7",
                        rx: "1",
                        fill: "currentColor"
                      }
                    ),
                    /* @__PURE__ */ i.jsx("rect", { x: "4", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
                    /* @__PURE__ */ i.jsx("rect", { x: "9", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
                    /* @__PURE__ */ i.jsx("rect", { x: "14", y: "4", width: "4", height: "2", fill: "var(--peach)" }),
                    /* @__PURE__ */ i.jsx("rect", { x: "19", y: "5", width: "3", height: "3", fill: "var(--signal)" }),
                    /* @__PURE__ */ i.jsx("rect", { x: "5", y: "9", width: "3", height: "2", fill: "var(--mute)" }),
                    /* @__PURE__ */ i.jsx("rect", { x: "14", y: "9", width: "3", height: "2", fill: "var(--mute)" })
                  ] })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ i.jsxs("div", { className: "account", children: [
          /* @__PURE__ */ i.jsx(
            "button",
            {
              type: "button",
              className: "nav-icon",
              id: "theme",
              "aria-label": "Switch to " + (N === "dark" ? "light" : "dark") + " mode",
              onClick: (tt) => {
                nt(), O(tt.currentTarget);
              },
              children: /* @__PURE__ */ i.jsxs(
                "svg",
                {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "1.8",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  children: [
                    /* @__PURE__ */ i.jsxs("g", { className: "sun", children: [
                      /* @__PURE__ */ i.jsx("circle", { cx: "12", cy: "12", r: "4" }),
                      /* @__PURE__ */ i.jsx("path", { d: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" })
                    ] }),
                    /* @__PURE__ */ i.jsx(
                      "path",
                      {
                        className: "moon",
                        d: "M20.8 14.1A9 9 0 0 1 9.9 3.2a9 9 0 1 0 10.9 10.9Z"
                      }
                    )
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ i.jsxs(
            "button",
            {
              ref: m,
              className: "profile-trigger",
              "aria-label": "Profile menu, " + (B || "signed out"),
              "aria-expanded": g,
              "aria-controls": "profile-panel",
              onClick: () => f(g ? null : "profile"),
              children: [
                /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ i.jsx("circle", { cx: "12", cy: "8", r: "4" }),
                  /* @__PURE__ */ i.jsx("path", { d: "M4 21a8 7 0 0 1 16 0" })
                ] }),
                /* @__PURE__ */ i.jsx("span", { children: k ? "Guest" : B || "Account" }),
                /* @__PURE__ */ i.jsx("svg", { className: "caret", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ i.jsx("path", { d: "m4 6 4 4 4-4" }) })
              ]
            }
          ),
          /* @__PURE__ */ i.jsxs("div", { id: "profile-panel", hidden: !g, children: [
            /* @__PURE__ */ i.jsx(
              "a",
              {
                href: "#profile",
                "aria-current": r === "profile" ? "page" : void 0,
                children: "Profile"
              }
            ),
            !B && /* @__PURE__ */ i.jsx("a", { href: "#guest", children: "Continue as guest" }),
            /* @__PURE__ */ i.jsxs(
              "button",
              {
                type: "button",
                "aria-controls": "preferences",
                "aria-expanded": p === "settings",
                onClick: () => f(p === "settings" ? "profile" : "settings"),
                children: [
                  "Settings",
                  " ",
                  /* @__PURE__ */ i.jsx("span", { "aria-hidden": "true", children: p === "settings" ? "−" : "+" })
                ]
              }
            ),
            /* @__PURE__ */ i.jsxs("div", { id: "preferences", hidden: p !== "settings", children: [
              /* @__PURE__ */ i.jsxs("label", { children: [
                /* @__PURE__ */ i.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: q,
                    onChange: (tt) => Y(tt.target.checked)
                  }
                ),
                " ",
                "Pixel dissolve"
              ] }),
              /* @__PURE__ */ i.jsx("small", { children: "Reduced motion on your device takes priority." })
            ] }),
            (!B || k) && /* @__PURE__ */ i.jsx("a", { href: "#login", children: "Log in" }),
            !B && /* @__PURE__ */ i.jsx("a", { href: "#signup", children: "Create account" }),
            B && /* @__PURE__ */ i.jsx(
              "button",
              {
                id: "logout",
                onClick: () => {
                  nt(), ut();
                },
                children: k ? "Exit guest mode" : "Log out"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const Hh = ["#ff452d", "#ffae77", "#ffcd87", "#fff5e5", "#7ee0b8"];
function wy({
  trigger: r,
  paused: v
}) {
  const p = R.useRef(null);
  return R.useEffect(() => {
    if (!r || v) return;
    const f = matchMedia("(prefers-reduced-motion: reduce)");
    if (f.matches) return;
    const N = p.current;
    if (!N) return;
    const O = N.getContext("2d");
    if (!O) return;
    const q = () => {
      N.width = window.innerWidth, N.height = window.innerHeight;
    };
    q(), window.addEventListener("resize", q);
    const Y = [], _ = 5;
    for (let T = 0; T < _; T++) {
      const Q = N.width * (0.2 + 0.6 * Math.random()), B = N.height * (0.18 + 0.35 * Math.random()), k = Hh[T % Hh.length];
      for (let ut = 0; ut < 24; ut++) {
        const g = Math.PI * 2 * ut / 24 + (Math.random() - 0.5) * 0.2, P = 2.2 + Math.random() * 4.2;
        Y.push({
          x: Q,
          y: B,
          vx: Math.cos(g) * P,
          vy: Math.sin(g) * P - 1,
          color: k,
          life: 1 + T * 0.14
        });
      }
    }
    let U = 0, z = performance.now();
    function m(T) {
      if (v || f.matches) {
        O.clearRect(0, 0, N.width, N.height);
        return;
      }
      const Q = Math.min(0.05, (T - z) / 1e3);
      z = T, O.clearRect(0, 0, N.width, N.height);
      let B = !1;
      for (const k of Y) {
        if (k.life > 1) {
          k.life -= Q, B = !0;
          continue;
        }
        k.life <= 0 || (B = !0, k.x += k.vx * 60 * Q, k.y += k.vy * 60 * Q, k.vy += 4.5 * Q, k.life -= Q * 0.72, O.globalAlpha = Math.max(0, Math.min(1, k.life)), O.fillStyle = k.color, O.fillRect(Math.round(k.x / 3) * 3, Math.round(k.y / 3) * 3, 4, 4));
      }
      O.globalAlpha = 1, B ? U = requestAnimationFrame(m) : O.clearRect(0, 0, N.width, N.height);
    }
    return U = requestAnimationFrame(m), () => {
      cancelAnimationFrame(U), window.removeEventListener("resize", q), O.clearRect(0, 0, N.width, N.height);
    };
  }, [r, v]), !r || v ? null : /* @__PURE__ */ i.jsx(
    "canvas",
    {
      ref: p,
      className: "fireworks",
      "aria-hidden": "true",
      style: {
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 60
      }
    }
  );
}
function yu({ label: r, title: v }) {
  return /* @__PURE__ */ i.jsxs("div", { className: "page-heading", children: [
    /* @__PURE__ */ i.jsx("div", { className: "kicker", children: r }),
    /* @__PURE__ */ i.jsx("h1", { children: v })
  ] });
}
function Uy({
  rows: r,
  guest: v,
  ready: p
}) {
  const [f, N] = R.useState({
    topic: "",
    difficulty: "",
    status: "",
    query: ""
  }), [O, q] = R.useState("Number"), Y = R.useRef(null), _ = r.map((m, T) => ({ ...m, n: T + 1 })).filter(
    (m) => m.title.toLowerCase().includes(f.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
      (T) => !f[T] || m[T] === f[T]
    )
  ), U = ["EASY", "MEDIUM", "HARD"];
  O === "Title" && _.sort((m, T) => m.title.localeCompare(T.title)), O === "Difficulty" && _.sort(
    (m, T) => U.indexOf(m.difficulty) - U.indexOf(T.difficulty)
  );
  const z = (m) => /* @__PURE__ */ i.jsx(i.Fragment, { children: ["topic", "difficulty", "status"].map((T) => /* @__PURE__ */ i.jsxs("fieldset", { disabled: T === "status" && !p, children: [
    /* @__PURE__ */ i.jsx("legend", { className: "capitalize font-bold", children: T }),
    ["", ...new Set(r.map((Q) => Q[T]))].map((Q) => /* @__PURE__ */ i.jsxs("label", { className: "flex items-center gap-2 py-1", children: [
      /* @__PURE__ */ i.jsx(
        "input",
        {
          type: "radio",
          name: m + T,
          checked: f[T] === Q,
          onChange: () => N({ ...f, [T]: Q })
        }
      ),
      Q || "All"
    ] }, Q))
  ] }, T)) });
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("p", { children: v ? "Guest mode · Sample progress and ungraded attempts" : p ? "Local grading · Five languages" : "Local grading offline · You can still save solutions" }),
    p && /* @__PURE__ */ i.jsxs("p", { className: "my-4", children: [
      r.filter((m) => m.status === "Solved").length,
      " / ",
      r.length,
      " ",
      "solved · ",
      r.filter((m) => m.status === "Attempted").length,
      " ",
      "attempted"
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "grid gap-6 lg:grid-cols-[14rem_1fr]", children: [
      /* @__PURE__ */ i.jsx("aside", { className: "panel hidden lg:block self-start", children: z("desktop") }),
      /* @__PURE__ */ i.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ i.jsxs("div", { className: "flex gap-2 flex-wrap", children: [
          /* @__PURE__ */ i.jsx(
            "input",
            {
              className: "min-w-0 flex-1",
              type: "search",
              placeholder: "Search",
              "aria-label": "Search problems",
              value: f.query,
              onChange: (m) => N({ ...f, query: m.target.value })
            }
          ),
          /* @__PURE__ */ i.jsx(
            "select",
            {
              "aria-label": "Sort by",
              value: O,
              onChange: (m) => q(m.target.value),
              children: ["Number", "Title", "Difficulty"].map((m) => /* @__PURE__ */ i.jsx("option", { children: m }, m))
            }
          ),
          /* @__PURE__ */ i.jsx(
            "button",
            {
              className: "action lg:hidden!",
              onClick: () => Y.current?.showModal(),
              children: "Filters"
            }
          )
        ] }),
        /* @__PURE__ */ i.jsxs("dialog", { className: "panel", "aria-label": "Filter problems", ref: Y, children: [
          /* @__PURE__ */ i.jsxs("button", { className: "action", onClick: () => Y.current?.close(), children: [
            "Show ",
            _.length,
            " results"
          ] }),
          z("drawer")
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "my-4 flex items-center gap-2 flex-wrap", role: "status", children: [
          _.length,
          " of ",
          r.length,
          " problems",
          Object.entries(f).map(
            ([m, T]) => T && /* @__PURE__ */ i.jsxs(
              "button",
              {
                className: "action break-all",
                onClick: () => N({ ...f, [m]: "" }),
                children: [
                  T,
                  " ×"
                ]
              },
              m
            )
          ),
          Object.values(f).some(Boolean) && /* @__PURE__ */ i.jsx(
            "button",
            {
              className: "action",
              onClick: () => N({ query: "", topic: "", difficulty: "", status: "" }),
              children: "Clear all"
            }
          )
        ] }),
        /* @__PURE__ */ i.jsxs("table", { className: "w-full text-left", children: [
          /* @__PURE__ */ i.jsx("thead", { children: /* @__PURE__ */ i.jsxs("tr", { children: [
            /* @__PURE__ */ i.jsx("th", { "aria-label": "Status", children: "✓" }),
            /* @__PURE__ */ i.jsx("th", { children: "#" }),
            /* @__PURE__ */ i.jsx("th", { children: "Title" }),
            /* @__PURE__ */ i.jsx("th", { className: "hidden md:table-cell", children: "Topic" }),
            /* @__PURE__ */ i.jsx("th", { children: "Difficulty" })
          ] }) }),
          /* @__PURE__ */ i.jsx("tbody", { children: _.map((m) => /* @__PURE__ */ i.jsxs("tr", { children: [
            /* @__PURE__ */ i.jsx("td", { "aria-label": m.status, title: m.status, children: m.status === "Solved" ? "✓" : m.status === "Attempted" ? "◐" : "○" }),
            /* @__PURE__ */ i.jsx("td", { children: m.n }),
            /* @__PURE__ */ i.jsxs("td", { children: [
              /* @__PURE__ */ i.jsx("a", { href: "#problem/" + m.slug, children: m.title }),
              /* @__PURE__ */ i.jsx("small", { className: "block md:hidden", children: m.topic })
            ] }),
            /* @__PURE__ */ i.jsx("td", { className: "hidden md:table-cell", children: m.topic }),
            /* @__PURE__ */ i.jsx("td", { children: /* @__PURE__ */ i.jsx("span", { className: m.difficulty, children: m.difficulty }) })
          ] }, m.slug)) })
        ] }),
        !_.length && /* @__PURE__ */ i.jsx("p", { children: r.length ? "No matches. Try another title or clear filters." : "No problems published yet." })
      ] })
    ] })
  ] });
}
const Hy = (r, v, p) => "codekar:draft:" + JSON.stringify([r, v, p]), Wi = {
  JS: ["JavaScript", "js"],
  PYTHON: ["Python", "py"],
  JAVA: ["Java", "java"],
  CPP: ["C++", "cpp"],
  C: ["C", "c"]
}, $i = /* @__PURE__ */ new Map();
function Bh(r, v) {
  if ($i.has(r)) return $i.get(r);
  try {
    return localStorage.getItem(r) ?? v;
  } catch {
    return v;
  }
}
function By(r, v) {
  $i.set(r, v);
  try {
    return localStorage.setItem(r, v), $i.delete(r), !0;
  } catch {
    return !1;
  }
}
function u0({ api: r, slug: v }) {
  const [p, f] = R.useState(""), [N, O] = R.useState(""), [q, Y] = R.useState(""), [_, U] = R.useState(), [z, m] = R.useState(), [T, Q] = R.useState(""), [B, k] = R.useState(0);
  if (R.useEffect(() => {
    let g = !0;
    async function P() {
      const nt = (await r.history()).slice().sort((rt, Ot) => Ot.id - rt.id), tt = [];
      for (let rt = 0; rt < nt.length; rt += 4) {
        if (!g) return;
        const Ot = await Promise.all(
          nt.slice(rt, rt + 4).map(async (W) => W.problemSlug && W.code !== void 0 ? W : { ...W, ...await r.submission(W.id) })
        );
        tt.push(...Ot.filter((W) => !v || W.problemSlug === v)), g && tt.length && m([...tt]);
      }
      g && m(tt);
    }
    return P().catch((nt) => {
      g && Q(nt.message);
    }), () => {
      g = !1;
    };
  }, [r, v, B]), T)
    return /* @__PURE__ */ i.jsxs("p", { role: "alert", children: [
      T,
      " ",
      /* @__PURE__ */ i.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            Q(""), k(B + 1);
          },
          children: "Retry"
        }
      )
    ] });
  if (!z) return /* @__PURE__ */ i.jsx("p", { role: "status", children: "Loading submissions…" });
  const ut = z.filter(
    (g) => (!p || g.language === p) && (!N || g.verdict === N) && g.problemSlug?.replaceAll("-", " ").toLowerCase().includes(q.trim().toLowerCase())
  );
  return /* @__PURE__ */ i.jsxs("div", { id: "records", className: "min-w-0", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "flex gap-2 flex-wrap my-4", children: [
      !v && /* @__PURE__ */ i.jsx(
        "input",
        {
          "aria-label": "Find problem",
          placeholder: "Find problem",
          type: "search",
          value: q,
          onChange: (g) => Y(g.target.value)
        }
      ),
      /* @__PURE__ */ i.jsxs(
        "select",
        {
          "aria-label": "Language filter",
          value: p,
          onChange: (g) => f(g.target.value),
          children: [
            /* @__PURE__ */ i.jsx("option", { value: "", children: "All languages" }),
            [...new Set(z.map((g) => g.language))].map((g) => /* @__PURE__ */ i.jsx("option", { value: g, children: Wi[g]?.[0] || g }, g))
          ]
        }
      ),
      /* @__PURE__ */ i.jsxs(
        "select",
        {
          "aria-label": "Verdict filter",
          value: N,
          onChange: (g) => O(g.target.value),
          children: [
            /* @__PURE__ */ i.jsx("option", { value: "", children: "All verdicts" }),
            [...new Set(z.map((g) => g.verdict))].map((g) => /* @__PURE__ */ i.jsx("option", { children: g }, g))
          ]
        }
      )
    ] }),
    ut.length ? /* @__PURE__ */ i.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ i.jsxs("table", { className: "text-left w-full", children: [
      /* @__PURE__ */ i.jsx("thead", { children: /* @__PURE__ */ i.jsxs("tr", { children: [
        /* @__PURE__ */ i.jsx("th", { children: "Problem" }),
        /* @__PURE__ */ i.jsx("th", { children: "Language" }),
        /* @__PURE__ */ i.jsx("th", { children: "Verdict" }),
        /* @__PURE__ */ i.jsx("th", { children: "Date" })
      ] }) }),
      /* @__PURE__ */ i.jsx("tbody", { children: ut.map((g) => /* @__PURE__ */ i.jsxs(R.Fragment, { children: [
        /* @__PURE__ */ i.jsxs("tr", { children: [
          /* @__PURE__ */ i.jsx("td", { children: /* @__PURE__ */ i.jsxs(
            "button",
            {
              className: "action capitalize",
              "aria-expanded": g.id === _,
              onClick: () => U(_ === g.id ? void 0 : g.id),
              children: [
                "#",
                g.id,
                " ",
                g.problemSlug?.replaceAll("-", " ")
              ]
            }
          ) }),
          /* @__PURE__ */ i.jsx("td", { children: Wi[g.language]?.[0] || g.language }),
          /* @__PURE__ */ i.jsx("td", { children: g.verdict }),
          /* @__PURE__ */ i.jsx("td", { children: g.createdAt ? new Date(g.createdAt).toLocaleString() : "—" })
        ] }),
        g.id === _ && /* @__PURE__ */ i.jsx("tr", { children: /* @__PURE__ */ i.jsxs("td", { colSpan: 4, children: [
          /* @__PURE__ */ i.jsx("a", { href: "#problem/" + g.problemSlug, children: "Open problem →" }),
          /* @__PURE__ */ i.jsx("pre", { children: g.code })
        ] }) })
      ] }, g.id)) })
    ] }) }) : /* @__PURE__ */ i.jsxs("p", { className: "empty-state", children: [
      z.length ? "No matching submissions. Clear your filters to see all attempts." : "No submissions yet. Pick a problem to submit your first solution.",
      " ",
      /* @__PURE__ */ i.jsx("a", { href: "#problems", children: "Browse problems →" })
    ] })
  ] });
}
const ea = {
  "two-sum": {
    topic: "Arrays",
    args: "nums, target",
    example: "solve([2,7,11,15], 9) → [0,1]"
  },
  "mirror-check": {
    topic: "Strings",
    args: "word",
    example: 'solve("level") → true'
  },
  "coin-change": {
    topic: "Dynamic programming",
    args: "coins, amount",
    example: "solve([1,2,5], 11) → 3"
  },
  "minimum-window": {
    topic: "Strings",
    args: "text, pattern",
    example: 'solve("ADOBECODEBANC", "ABC") → "BANC"'
  },
  "peak-profit": {
    topic: "Arrays",
    args: "prices",
    example: "solve([7,1,5,3,6,4]) → 5"
  },
  "max-streak": {
    topic: "Arrays",
    args: "nums",
    example: "solve([-2,1,-3,4,-1,2,1,-5,4]) → 6"
  },
  "trap-rain": {
    topic: "Arrays",
    args: "heights",
    example: "solve([0,1,0,2,1,0,1,3,2,1,2,1]) → 6"
  },
  "unique-span": {
    topic: "Strings",
    args: "text",
    example: 'solve("abcabcbb") → 3'
  },
  "first-unique": {
    topic: "Hashing",
    args: "word",
    example: 'solve("codekar") → 0'
  },
  "anagram-pair": {
    topic: "Hashing",
    args: "first, second",
    example: 'solve("listen", "silent") → true'
  },
  "majority-vote": {
    topic: "Hashing",
    args: "nums",
    example: "solve([3,2,3]) → 3"
  },
  "pair-diff": {
    topic: "Hashing",
    args: "nums, k",
    example: "solve([1,2,2,1], 1) → 4"
  },
  "bracket-balance": {
    topic: "Stacks",
    args: "text",
    example: 'solve("()[]{}") → true'
  },
  "postfix-eval": {
    topic: "Stacks",
    args: "expr",
    example: 'solve("2 1 + 3 *") → 9'
  },
  "binary-locate": {
    topic: "Binary search",
    args: "nums, target",
    example: "solve([-1,0,3,5,9,12], 9) → 4"
  },
  "insert-slot": {
    topic: "Binary search",
    args: "nums, target",
    example: "solve([1,3,5,6], 5) → 2"
  },
  "list-sum": {
    topic: "Linked lists",
    args: "head",
    example: "solve([1,[2,[3,[4,null]]]]) → 10"
  },
  "list-middle": {
    topic: "Linked lists",
    args: "head",
    example: "solve([1,[2,[3,[4,[5,null]]]]]) → 3"
  },
  "tree-depth": {
    topic: "Trees",
    args: "tree",
    example: "solve([1,[2],[3,[4]]]) → 3"
  },
  "tree-sum": {
    topic: "Trees",
    args: "tree",
    example: "solve([1,[2],[3,[4]]]) → 10"
  },
  "tree-max": {
    topic: "Trees",
    args: "tree",
    example: "solve([1,[9],[3,[4]]]) → 9"
  },
  "step-ways": {
    topic: "Dynamic programming",
    args: "steps",
    example: "solve(1) → 1"
  },
  "robber-line": {
    topic: "Dynamic programming",
    args: "houses",
    example: "solve([1,2,3,1]) → 4"
  },
  "jump-reach": {
    topic: "Dynamic programming",
    args: "jumps",
    example: "solve([2,3,1,1,4]) → true"
  },
  "edit-steps": {
    topic: "Dynamic programming",
    args: "source, target",
    example: 'solve("horse", "ros") → 3'
  }
}, Yy = {
  "two-sum": ["pair", "array", "int"],
  "peak-profit": ["int", "array"],
  "max-streak": ["int", "array"],
  "trap-rain": ["int", "array"],
  "mirror-check": ["bool", "string"],
  "minimum-window": ["string", "string", "string"],
  "unique-span": ["int", "string"],
  "first-unique": ["int", "string"],
  "anagram-pair": ["bool", "string", "string"],
  "majority-vote": ["int", "array"],
  "pair-diff": ["int", "array", "int"],
  "bracket-balance": ["bool", "string"],
  "postfix-eval": ["int", "string"],
  "binary-locate": ["int", "array", "int"],
  "insert-slot": ["int", "array", "int"],
  "list-sum": ["int", "list"],
  "list-middle": ["int", "list"],
  "tree-depth": ["int", "tree"],
  "tree-sum": ["int", "tree"],
  "tree-max": ["int", "tree"],
  "coin-change": ["int", "array", "int"],
  "step-ways": ["int", "int"],
  "robber-line": ["int", "array"],
  "jump-reach": ["bool", "array"],
  "edit-steps": ["int", "string", "string"]
}, Ly = {
  CPP: { pair: "vector<int>", array: "vector<int>", bool: "bool", string: "string", tree: "Node*", list: "ListNode*" },
  C: { pair: "int*", array: "int*", bool: "bool", string: "char*", tree: "Node*", list: "ListNode*" },
  JAVA: { pair: "int[]", array: "int[]", bool: "boolean", string: "String", tree: "Node", list: "ListNode" }
};
function Yh(r, v) {
  const { args: p } = ea[r];
  if (v === "JS") return "function solve(" + p + `) {
    
}`;
  if (v === "PYTHON") return "def solve(" + p + `):
    pass`;
  const [f, ...N] = Yy[r], O = v === "JAVA", q = v === "C", Y = Ly[v], _ = p.split(", ").map((U, z) => {
    const m = N[z];
    return q && m === "array" ? "int *" + U + ", int length" : (Y[m] || m) + " " + U;
  }).join(", ");
  return (O ? "public static " : "") + (Y[f] || f) + " solve(" + _ + `) {
    
}`;
}
let Lh;
function qy() {
  return Lh ??= new Promise((r, v) => {
    const p = document.createElement("link");
    p.rel = "stylesheet", p.href = "assets/monaco.css", p.onload = () => r(), p.onerror = () => {
      Lh = void 0, p.remove(), v(Error("Styles unavailable"));
    }, document.head.append(p);
  });
}
function Gy(r) {
  const v = Math.floor(r / 60), p = r % 60;
  return String(v).padStart(2, "0") + ":" + String(p).padStart(2, "0");
}
function Xy({
  item: r,
  catalog: v = [],
  user: p,
  guest: f,
  api: N,
  children: O,
  submit: q
}) {
  const { slug: Y } = r, [_, U] = R.useState(!1), [z, m] = R.useState(
    "code"
  ), [T, Q] = R.useState(44), [B, k] = R.useState(62), [ut, g] = R.useState(!1), [P, nt] = R.useState("JS"), [tt, rt] = R.useState(
    "cases"
  ), [Ot, W] = R.useState(0), [L, ft] = R.useState(""), [X, H] = R.useState(!1), [Z, Et] = R.useState(0), [J, it] = R.useState(null), C = R.useRef(null), w = R.useRef(0), K = Hy(f ? "guest" : "account:" + p, Y, P), ct = () => Object.hasOwn(ea, Y) ? Yh(Y, P) : "", [et, gt] = R.useState(() => Bh(K, ct())), [vt, mt] = R.useState(
    f ? "Preview: code isn't graded here. Drafts stay in this browser." : "Drafts stay in this browser."
  ), d = R.useRef(et), D = R.useRef(null);
  R.useEffect(() => {
    const G = Object.hasOwn(ea, Y) ? Yh(Y, P) : "", bt = Bh(K, G);
    d.current = bt, gt(bt), D.current?.(bt);
  }, [K, Y, P]), R.useEffect(() => {
    C.current?.focus({ preventScroll: !0 });
    let G = Date.now();
    const bt = () => {
      G = Date.now();
    }, Gt = ["keydown", "pointerdown", "wheel", "input"];
    Gt.forEach((Ue) => document.addEventListener(Ue, bt));
    const ge = setInterval(() => {
      !document.hidden && Date.now() - G < 6e4 && (w.current++, Et((Ue) => Ue + 1));
    }, 1e3);
    return () => {
      clearInterval(ge), Gt.forEach((Ue) => document.removeEventListener(Ue, bt));
    };
  }, []), R.useEffect(() => {
    if (!ut) return;
    const G = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#cases-panel,#h-divider,#studio > .studio-bar"
    );
    G.forEach((Gt) => Gt.inert = !0);
    const bt = (Gt) => {
      Gt.key === "Escape" && !Gt.defaultPrevented && g(!1);
    };
    return document.addEventListener("keydown", bt), () => {
      document.removeEventListener("keydown", bt), G.forEach((Gt) => Gt.inert = !1);
    };
  }, [ut]);
  const at = (G) => Q(Math.max(26, Math.min(62, Math.round(G)))), lt = (G) => k(Math.max(32, Math.min(78, Math.round(G)))), St = ea[Y], jt = St?.example || "", [Mt, $] = jt.includes(" → ") ? jt.split(" → ") : [jt, ""], ot = v.findIndex((G) => G.slug === Y), ve = ot > 0 ? v[ot - 1] : null, Nl = ot >= 0 && ot < v.length - 1 ? v[ot + 1] : null;
  function Ml(G) {
    d.current = G, gt(G), mt(
      By(K, G) ? "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  async function we() {
    if (!et.trim() || et.length > 5e4)
      return rt("results"), m("result"), mt("Enter 1–50,000 characters.");
    const G = tt === "custom" && L.trim() ? L.trim() : Mt;
    if (tt === "custom" && L.trim())
      try {
        JSON.parse(L);
      } catch {
        return rt("results"), m("result"), mt("Custom input must be valid JSON.");
      }
    if (rt("results"), m("result"), f) {
      it({
        status: "preview",
        input: G || "—",
        output: "Preview: code isn't graded here",
        expected: $ || "—"
      }), mt("Preview: code isn't graded here.");
      return;
    }
    H(!0), mt("Running…");
    const bt = performance.now();
    try {
      const Gt = await q(et, P, w.current), ge = Math.max(1, Math.round(performance.now() - bt));
      w.current = 0;
      const Ue = Gt.toUpperCase().includes("ACCEPTED");
      it({
        status: Ue ? "pass" : "fail",
        input: G || "—",
        output: Gt,
        expected: $ || "All tests pass",
        runtimeMs: ge
      }), mt(Gt);
    } catch (Gt) {
      it({
        status: "fail",
        input: G || "—",
        output: String(Gt),
        expected: $ || "—"
      }), mt(String(Gt));
    } finally {
      H(!1);
    }
  }
  async function $t() {
    if (!et.trim() || et.length > 5e4)
      return rt("results"), m("result"), mt("Enter 1–50,000 characters.");
    H(!0), rt("results"), m("result"), mt("Submitting…");
    const G = performance.now();
    try {
      const bt = await q(et, P, w.current), Gt = Math.max(1, Math.round(performance.now() - G));
      if (w.current = 0, U(!1), f)
        it({
          status: "preview",
          input: Mt || "—",
          output: "Preview: code isn't graded here",
          expected: $ || "—"
        });
      else {
        const ge = bt.toUpperCase().includes("ACCEPTED");
        it({
          status: ge ? "pass" : "fail",
          input: Mt || "—",
          output: bt,
          expected: $ || "All tests pass",
          runtimeMs: Gt
        });
      }
      mt(
        bt + (d.current !== et ? " Submitted the previous draft." : "")
      );
    } catch (bt) {
      mt(String(bt));
    } finally {
      H(!1);
    }
  }
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsxs("div", { className: "studio-bar", children: [
      /* @__PURE__ */ i.jsxs("div", { className: "studio-nav", children: [
        /* @__PURE__ */ i.jsx("a", { className: "action secondary", href: "#problems", children: "Problem list" }),
        /* @__PURE__ */ i.jsxs("div", { className: "studio-pager", "aria-label": "Problem navigation", children: [
          ve ? /* @__PURE__ */ i.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + ve.slug,
              "aria-label": "Previous problem: " + ve.title,
              title: "Prev: " + ve.title,
              children: "←"
            }
          ) : /* @__PURE__ */ i.jsx("span", { className: "icon-btn disabled", "aria-disabled": "true", children: "←" }),
          Nl ? /* @__PURE__ */ i.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + Nl.slug,
              "aria-label": "Next problem: " + Nl.title,
              title: "Next: " + Nl.title,
              children: "→"
            }
          ) : /* @__PURE__ */ i.jsx("span", { className: "icon-btn disabled", "aria-disabled": "true", children: "→" })
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "studio-actions", children: [
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "action secondary",
            id: "run",
            disabled: X,
            onClick: we,
            children: "Run"
          }
        ),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "primary action",
            id: "submit",
            disabled: X,
            onClick: $t,
            children: f ? "Save attempt" : "Submit"
          }
        )
      ] }),
      /* @__PURE__ */ i.jsx("div", { className: "studio-timer", "aria-label": "Session timer", children: /* @__PURE__ */ i.jsx("span", { children: Gy(Z) }) })
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "mobile-tabs", role: "tablist", "aria-label": "Studio views", children: [
      ["problem", "Problem"],
      ["code", "Code"],
      ["result", "Result"]
    ].map(([G, bt]) => /* @__PURE__ */ i.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        className: "action",
        "aria-selected": z === G,
        onClick: () => m(G),
        children: bt
      },
      G
    )) }),
    /* @__PURE__ */ i.jsxs(
      "div",
      {
        id: "split",
        "data-mobile-tab": z,
        style: {
          "--left": T + "%",
          "--editor-h": B + "%"
        },
        children: [
          /* @__PURE__ */ i.jsxs("article", { className: "panel studio-left", children: [
            /* @__PURE__ */ i.jsx("div", { className: "tools compact-tabs", children: ["Description", "Submissions"].map((G, bt) => /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                className: "action",
                "aria-pressed": _ === !!bt,
                onClick: () => U(!!bt),
                children: G
              },
              G
            )) }),
            /* @__PURE__ */ i.jsx("h1", { ref: C, tabIndex: -1, id: "title", children: r.title }),
            _ ? /* @__PURE__ */ i.jsx(u0, { api: N, slug: Y }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
              /* @__PURE__ */ i.jsxs("div", { className: "problem-tags", children: [
                /* @__PURE__ */ i.jsx("span", { className: r.difficulty, children: r.difficulty }),
                St?.topic && /* @__PURE__ */ i.jsx("span", { className: "topic-pill", children: St.topic }),
                /* @__PURE__ */ i.jsxs("span", { id: "limits", children: [
                  r.timeLimitMs,
                  " ms · ",
                  r.memoryLimitMb,
                  " MB"
                ] })
              ] }),
              /* @__PURE__ */ i.jsx("div", { id: "statement", children: r.statement }),
              r.examples && /* @__PURE__ */ i.jsxs("div", { className: "problem-meta", children: [
                /* @__PURE__ */ i.jsx("p", { className: "kicker", children: "Examples" }),
                /* @__PURE__ */ i.jsx("pre", { children: r.examples })
              ] }),
              r.constraints && /* @__PURE__ */ i.jsxs("div", { className: "problem-meta", children: [
                /* @__PURE__ */ i.jsx("p", { className: "kicker", children: "Constraints" }),
                /* @__PURE__ */ i.jsx("pre", { children: r.constraints })
              ] }),
              jt && !r.examples && /* @__PURE__ */ i.jsxs("p", { id: "example", children: [
                "Example · ",
                jt
              ] })
            ] }),
            /* @__PURE__ */ i.jsx("div", { id: "match", children: O })
          ] }),
          /* @__PURE__ */ i.jsx(
            "div",
            {
              role: "separator",
              tabIndex: 0,
              "aria-orientation": "vertical",
              "aria-valuemin": 26,
              "aria-valuemax": 62,
              "aria-valuenow": T,
              id: "divider",
              "aria-label": "Resize problem panel",
              onPointerDown: (G) => G.currentTarget.setPointerCapture(G.pointerId),
              onPointerMove: (G) => {
                if (!G.currentTarget.hasPointerCapture(G.pointerId)) return;
                const bt = G.currentTarget.parentElement.getBoundingClientRect();
                at(100 * (G.clientX - bt.left) / bt.width);
              },
              onKeyDown: (G) => {
                ["ArrowLeft", "ArrowRight"].includes(G.key) && (G.preventDefault(), at(T + (G.key === "ArrowLeft" ? -2 : 2)));
              }
            }
          ),
          /* @__PURE__ */ i.jsxs("div", { id: "right-pane", children: [
            /* @__PURE__ */ i.jsx("section", { id: "editor", className: "panel" + (ut ? " full" : ""), children: /* @__PURE__ */ i.jsx(
              Qy,
              {
                lang: P,
                language: nt,
                slug: Y,
                full: ut,
                expand: g,
                busy: X,
                code: et,
                edit: Ml,
                initial: ct,
                current: d,
                sync: D,
                notify: mt
              },
              P
            ) }),
            /* @__PURE__ */ i.jsx(
              "div",
              {
                role: "separator",
                tabIndex: 0,
                "aria-orientation": "horizontal",
                "aria-valuemin": 32,
                "aria-valuemax": 78,
                "aria-valuenow": B,
                id: "h-divider",
                "aria-label": "Resize editor and console",
                onPointerDown: (G) => G.currentTarget.setPointerCapture(G.pointerId),
                onPointerMove: (G) => {
                  if (!G.currentTarget.hasPointerCapture(G.pointerId)) return;
                  const bt = G.currentTarget.parentElement.getBoundingClientRect();
                  lt(100 * (G.clientY - bt.top) / bt.height);
                },
                onKeyDown: (G) => {
                  ["ArrowUp", "ArrowDown"].includes(G.key) && (G.preventDefault(), lt(B + (G.key === "ArrowUp" ? -3 : 3)));
                }
              }
            ),
            /* @__PURE__ */ i.jsxs("section", { id: "cases-panel", className: "panel", children: [
              /* @__PURE__ */ i.jsxs("div", { className: "tools compact-tabs", children: [
                /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": tt === "cases",
                    onClick: () => rt("cases"),
                    children: "Test cases"
                  }
                ),
                /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": tt === "custom",
                    onClick: () => rt("custom"),
                    children: "Custom input"
                  }
                ),
                /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": tt === "results",
                    onClick: () => rt("results"),
                    children: "Results"
                  }
                ),
                f && /* @__PURE__ */ i.jsx("span", { className: "preview-note", children: "Preview: code isn't graded here" }),
                /* @__PURE__ */ i.jsx("a", { href: "#history", className: "ml-auto", children: "My submissions →" })
              ] }),
              tt === "cases" ? /* @__PURE__ */ i.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ i.jsx("div", { className: "case-tabs", children: /* @__PURE__ */ i.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": Ot === 0,
                    onClick: () => W(0),
                    children: "Case 1"
                  }
                ) }),
                /* @__PURE__ */ i.jsxs("div", { className: "case-grid", children: [
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Input" }),
                    /* @__PURE__ */ i.jsx("pre", { children: Mt || "—" })
                  ] }),
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ i.jsx("pre", { children: $ || "—" })
                  ] })
                ] })
              ] }) : tt === "custom" ? /* @__PURE__ */ i.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ i.jsxs("label", { className: "kicker", htmlFor: "custom-input", children: [
                  "Custom input (",
                  St?.args || "args",
                  ")"
                ] }),
                /* @__PURE__ */ i.jsx(
                  "textarea",
                  {
                    id: "custom-input",
                    rows: 3,
                    spellCheck: !1,
                    placeholder: "Enter JSON arguments...",
                    value: L,
                    onChange: (G) => ft(G.target.value)
                  }
                )
              ] }) : /* @__PURE__ */ i.jsxs("div", { className: "case-box", children: [
                J && /* @__PURE__ */ i.jsxs("div", { className: "result-head", children: [
                  /* @__PURE__ */ i.jsx("span", { className: "verdict-pill " + J.status, children: J.status === "pass" ? "Passed" : J.status === "fail" ? "Needs fix" : "Preview" }),
                  J.runtimeMs !== void 0 && /* @__PURE__ */ i.jsxs("span", { className: "runtime-pill", children: [
                    "Runtime: ",
                    J.runtimeMs,
                    " ms"
                  ] })
                ] }),
                /* @__PURE__ */ i.jsx("p", { id: "result", role: "status", children: vt }),
                J && /* @__PURE__ */ i.jsxs("div", { className: "case-grid", children: [
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Input" }),
                    /* @__PURE__ */ i.jsx("pre", { children: J.input })
                  ] }),
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Your output" }),
                    /* @__PURE__ */ i.jsx("pre", { children: J.output })
                  ] }),
                  /* @__PURE__ */ i.jsxs("div", { children: [
                    /* @__PURE__ */ i.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ i.jsx("pre", { children: J.expected })
                  ] })
                ] })
              ] })
            ] })
          ] })
        ]
      }
    )
  ] });
}
function Qy({
  lang: r,
  language: v,
  slug: p,
  full: f,
  expand: N,
  busy: O,
  code: q,
  edit: Y,
  initial: _,
  current: U,
  sync: z,
  notify: m
}) {
  const [T, Q] = R.useState(!1), B = R.useRef(null), k = R.useRef(null);
  R.useEffect(() => {
    let g = !0, P;
    const nt = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        nt
      ),
      qy(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([tt]) => {
      if (!g) return;
      const rt = tt.mount(
        B.current,
        U.current,
        r,
        Y,
        () => k.current?.click()
      );
      z.current = rt.set, P = rt.dispose, Q(!0);
    }).catch(() => {
      g && m("Basic editor active. Download and submit still work.");
    }), () => {
      g = !1, P?.();
    };
  }, []);
  const ut = Wi[r][1];
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsxs("div", { className: "tools editor-toolbar", children: [
      /* @__PURE__ */ i.jsx(
        "select",
        {
          id: "lang",
          disabled: O,
          "aria-label": "Programming language",
          value: r,
          onChange: (g) => v(g.target.value),
          children: Object.entries(Wi).map(([g, P]) => /* @__PURE__ */ i.jsx("option", { value: g, children: P[0] }, g))
        }
      ),
      /* @__PURE__ */ i.jsxs("span", { id: "filename", children: [
        "solution.",
        ut
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "icon-group", children: [
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": "Copy code",
            title: "Copy code",
            onClick: async () => {
              try {
                await navigator.clipboard.writeText(q), m("Code copied.");
              } catch {
                m("Clipboard unavailable. Copy manually.");
              }
            },
            children: /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ i.jsx("rect", { x: "9", y: "9", width: "11", height: "11", rx: "2" }),
              /* @__PURE__ */ i.jsx("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
            ] })
          }
        ),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": "Reset to starter code",
            title: "Reset code",
            onClick: () => {
              confirm("Replace this draft with starter code?") && (Y(_()), z.current?.(_()));
            },
            children: /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ i.jsx("path", { d: "M3 12a9 9 0 1 0 3-6.7L3 8" }),
              /* @__PURE__ */ i.jsx("path", { d: "M3 3v5h5" })
            ] })
          }
        ),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            ref: k,
            "aria-label": "Download solution",
            title: "Download solution",
            onClick: () => {
              const g = document.createElement("a");
              g.download = p + "." + ut, g.href = URL.createObjectURL(
                new Blob([q], { type: "text/plain" })
              ), g.click(), setTimeout(() => URL.revokeObjectURL(g.href), 1e4);
            },
            children: /* @__PURE__ */ i.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ i.jsx("path", { d: "M12 3v12m0 0-4-4m4 4 4-4M4 19h16" }) })
          }
        ),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": f ? "Exit fullscreen" : "Fullscreen editor",
            title: f ? "Exit fullscreen" : "Fullscreen",
            "aria-pressed": f,
            onClick: () => N(!f),
            children: /* @__PURE__ */ i.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: f ? /* @__PURE__ */ i.jsx("path", { d: "M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" }) : /* @__PURE__ */ i.jsx("path", { d: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" }) })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ i.jsx("div", { ref: B, id: "monaco", hidden: !T }),
    /* @__PURE__ */ i.jsx(
      "textarea",
      {
        id: "source",
        hidden: T,
        "aria-label": "Solution",
        spellCheck: !1,
        value: q,
        maxLength: 5e4,
        onChange: (g) => Y(g.target.value)
      }
    )
  ] });
}
function qh({
  name: r,
  self: v,
  winner: p,
  sample: f
}) {
  return /* @__PURE__ */ i.jsxs("details", { children: [
    /* @__PURE__ */ i.jsxs("summary", { children: [
      r,
      v ? " (you)" : ""
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "flex items-center gap-2 flex-wrap py-2", children: [
      /* @__PURE__ */ i.jsx("img", { width: 36, src: "assets/byte.svg", alt: "" }),
      /* @__PURE__ */ i.jsx("strong", { children: r }),
      /* @__PURE__ */ i.jsxs("span", { children: [
        f ? "Sample badges" : "Match badges",
        " ·",
        " ",
        p ? "Round winner" : "Contender"
      ] })
    ] })
  ] });
}
function Gh({ count: r }) {
  return /* @__PURE__ */ i.jsxs(
    "div",
    {
      className: "hint-tickets",
      "aria-label": `${r} of 3 hint tickets left`,
      children: [
        [0, 1, 2].map((v) => /* @__PURE__ */ i.jsx(
          "span",
          {
            className: v < r ? "ticket active" : "ticket punched",
            "aria-hidden": "true",
            children: v < r ? "●" : "×"
          },
          v
        )),
        /* @__PURE__ */ i.jsxs("small", { children: [
          r,
          "/3 tickets"
        ] })
      ]
    }
  );
}
function Xh({
  seconds: r,
  overtime: v
}) {
  const p = String(Math.floor(r / 60)).padStart(2, "0"), f = String(r % 60).padStart(2, "0");
  return /* @__PURE__ */ i.jsxs("div", { className: "flip-board", "aria-label": `Time left ${p}:${f}`, children: [
    v && /* @__PURE__ */ i.jsx("span", { className: "flip-ot", children: "OT" }),
    /* @__PURE__ */ i.jsxs("div", { className: "flip-digits", "aria-hidden": "true", children: [
      /* @__PURE__ */ i.jsx("span", { className: "flip-card", children: p[0] }),
      /* @__PURE__ */ i.jsx("span", { className: "flip-card", children: p[1] }),
      /* @__PURE__ */ i.jsx("span", { className: "flip-sep", children: ":" }),
      /* @__PURE__ */ i.jsx("span", { className: "flip-card", children: f[0] }),
      /* @__PURE__ */ i.jsx("span", { className: "flip-card", children: f[1] })
    ] })
  ] });
}
function Qh({ accent: r }) {
  return /* @__PURE__ */ i.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ i.jsx("rect", { x: "2", y: "2", width: "18", height: "7", rx: "1", fill: "currentColor" }),
    /* @__PURE__ */ i.jsx("rect", { x: "4", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
    /* @__PURE__ */ i.jsx("rect", { x: "9", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
    /* @__PURE__ */ i.jsx(
      "rect",
      {
        x: "14",
        y: "4",
        width: "4",
        height: "2",
        fill: r ? "var(--signal)" : "var(--peach)"
      }
    ),
    /* @__PURE__ */ i.jsx(
      "rect",
      {
        x: "19",
        y: "5",
        width: "3",
        height: "3",
        fill: r ? "var(--signal)" : "var(--primary-color)"
      }
    )
  ] });
}
function Vh({
  room: r,
  request: v,
  update: p,
  compact: f
}) {
  const [N, O] = R.useState(""), [q, Y] = R.useState(""), [_, U] = R.useState(!1), [z, m] = R.useState(!1), T = r.rounds.length - 1, Q = r.rounds.findLastIndex(
    (H) => H.some((Z) => Z.seat >= 0)
  ), [B, k] = R.useState(null);
  R.useEffect(() => k(null), [T, r.code]);
  const ut = B ?? Q, g = r.rounds[ut]?.find((H) => H.seat >= 0), P = Math.max(0, Math.ceil(((g?.end || 0) - r.now) / 1e3)), nt = g && !g.finished && T === ut, tt = g?.tickets ?? [3, 3], rt = g && g.seat >= 0 ? g.seat : 0, Ot = tt[rt] ?? 3;
  async function W(H) {
    if (!_) {
      U(!0);
      try {
        p(
          await v({
            action: "chat",
            room: r.code,
            round: ut,
            help: H,
            text: H ? "Could I get a hint?" : N
          })
        ), H || O((Z) => Z === N ? "" : Z), Y("");
      } catch (Z) {
        Y(String(Z));
      } finally {
        U(!1);
      }
    }
  }
  const L = g ? Math.max(4, ...g.scores) : 4, ft = (H) => g ? g.winner === g.players[H] ? 92 : Math.min(
    88,
    Math.max(8, Math.round(g.scores[H] / L * 84) + 8)
  ) : 8, X = g && /* @__PURE__ */ i.jsxs("div", { className: "chat-drawer-body", children: [
    /* @__PURE__ */ i.jsxs("div", { className: "chat-drawer-head", children: [
      /* @__PURE__ */ i.jsx("h3", { children: nt ? "Hint chat" : "Post-match discussion" }),
      /* @__PURE__ */ i.jsx(
        "button",
        {
          type: "button",
          className: "icon-btn",
          "aria-label": "Close chat drawer",
          onClick: () => m(!1),
          children: "✕"
        }
      )
    ] }),
    /* @__PURE__ */ i.jsxs("p", { className: "chat-subtitle", children: [
      r.sample ? "Simulated chat · " : "",
      nt ? "Ask for a nudge without leaving your code. Tickets punch only when your rival replies." : "Compare approaches, complexity and edge cases here."
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "messages max-h-52 overflow-auto", role: "log", children: [
      g.messages.length === 0 && /* @__PURE__ */ i.jsx("p", { className: "empty-chat", children: "No messages yet. Ask for a hint to start." }),
      g.messages.map((H, Z) => /* @__PURE__ */ i.jsxs("p", { children: [
        /* @__PURE__ */ i.jsx("strong", { children: H.from }),
        " ",
        H.help ? " · Hint request · " : " · ",
        H.text
      ] }, Z))
    ] }),
    /* @__PURE__ */ i.jsxs(
      "form",
      {
        onSubmit: (H) => {
          H.preventDefault(), N.trim() && W(!1);
        },
        children: [
          /* @__PURE__ */ i.jsx(
            "input",
            {
              "aria-label": "Message opponent",
              placeholder: nt ? "Share an approach…" : "Discuss your solution…",
              maxLength: 320,
              value: N,
              onChange: (H) => O(H.target.value)
            }
          ),
          /* @__PURE__ */ i.jsxs("div", { className: "tools", children: [
            /* @__PURE__ */ i.jsx("button", { className: "action", disabled: _ || !N.trim(), children: "Send" }),
            nt && /* @__PURE__ */ i.jsx(
              "button",
              {
                type: "button",
                className: "action",
                disabled: _ || Ot <= 0,
                onClick: (H) => {
                  H.detail < 2 && W(!0);
                },
                children: Ot <= 0 ? "No tickets left" : "Ask for help"
              }
            )
          ] })
        ]
      }
    ),
    q && /* @__PURE__ */ i.jsx("p", { role: "alert", children: q })
  ] });
  return f && g ? /* @__PURE__ */ i.jsxs("div", { className: "match-compact-strip", children: [
    /* @__PURE__ */ i.jsx("div", { className: "match-trains", "aria-label": "Match progress", children: g.players.map((H, Z) => /* @__PURE__ */ i.jsxs("div", { className: "train-lane", children: [
      /* @__PURE__ */ i.jsxs("span", { className: "train-label", children: [
        H,
        g.seat === Z ? " (you)" : "",
        " · ",
        g.scores[Z],
        " ·",
        " ",
        tt[Z] ?? 3,
        "/3"
      ] }),
      /* @__PURE__ */ i.jsx("div", { className: "train-track", children: /* @__PURE__ */ i.jsx(
        "span",
        {
          className: "train-runner",
          style: { left: ft(Z) + "%" },
          children: /* @__PURE__ */ i.jsx(Qh, { accent: g.seat === Z })
        }
      ) })
    ] }, H)) }),
    /* @__PURE__ */ i.jsxs("div", { className: "match-strip-actions", children: [
      nt && /* @__PURE__ */ i.jsx(Xh, { seconds: P, overtime: g.overtime }),
      /* @__PURE__ */ i.jsxs(
        "button",
        {
          type: "button",
          className: "action secondary",
          "aria-expanded": z,
          onClick: () => m((H) => !H),
          children: [
            "Hint chat (",
            g.messages.length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ i.jsx("a", { href: r.size > 2 ? "#tournaments" : "#battles", children: r.size > 2 ? "Bracket →" : "Room →" })
    ] }),
    z && /* @__PURE__ */ i.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: X })
  ] }) : /* @__PURE__ */ i.jsxs("div", { className: "match", children: [
    !f && /* @__PURE__ */ i.jsx(
      yu,
      {
        label: (r.size > 2 ? "Tournament" : "1v1 battle") + " · " + (r.sample ? "Guest preview · Simulated opponent" : "Local room"),
        title: r.title || "Battle room"
      }
    ),
    /* @__PURE__ */ i.jsxs("div", { className: "matchHead my-3 flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ i.jsxs("strong", { children: [
        r.sample ? "Sample · " : "Room ",
        /* @__PURE__ */ i.jsx("code", { children: r.code })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "tools", children: [
        g && /* @__PURE__ */ i.jsxs(
          "button",
          {
            type: "button",
            className: "action secondary",
            "aria-expanded": z,
            onClick: () => m((H) => !H),
            children: [
              nt ? "Hint chat" : "Discussion",
              " (",
              g.messages.length,
              ")"
            ]
          }
        ),
        !f && /* @__PURE__ */ i.jsx("button", { className: "action", onClick: () => p(null), children: "Leave view" })
      ] })
    ] }),
    g ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      r.finished && /* @__PURE__ */ i.jsxs("div", { className: "match-end-banner", children: [
        /* @__PURE__ */ i.jsx("h2", { children: r.champion ? r.champion + " wins!" : "Draw" }),
        /* @__PURE__ */ i.jsx("p", { children: "Final scores, unused tickets, and discussion below." })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "battle-platforms", "aria-label": "Match platforms", children: [
        /* @__PURE__ */ i.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "Platform 1" }),
          /* @__PURE__ */ i.jsx(
            qh,
            {
              name: g.players[0],
              sample: !!r.sample,
              self: g.seat === 0,
              winner: g.winner === g.players[0]
            }
          ),
          /* @__PURE__ */ i.jsx(Gh, { count: tt[0] ?? 3 }),
          /* @__PURE__ */ i.jsxs("div", { className: "platform-score", children: [
            g.scores[0],
            " ",
            r.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            g.tries[0],
            " ",
            g.tries[0] === 1 ? "try" : "tries"
          ] })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "platform-center", children: [
          /* @__PURE__ */ i.jsx(Xh, { seconds: nt ? P : 0, overtime: g.overtime }),
          /* @__PURE__ */ i.jsx("small", { children: nt ? "Match clock" : "Finished" })
        ] }),
        /* @__PURE__ */ i.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ i.jsx("div", { className: "kicker", children: "Platform 2" }),
          /* @__PURE__ */ i.jsx(
            qh,
            {
              name: g.players[1],
              sample: !!r.sample,
              self: g.seat === 1,
              winner: g.winner === g.players[1]
            }
          ),
          /* @__PURE__ */ i.jsx(Gh, { count: tt[1] ?? 3 }),
          /* @__PURE__ */ i.jsxs("div", { className: "platform-score", children: [
            g.scores[1],
            " ",
            r.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            g.tries[1],
            " ",
            g.tries[1] === 1 ? "try" : "tries"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ i.jsx("div", { className: "match-trains", "aria-label": "Race progress", children: g.players.map((H, Z) => /* @__PURE__ */ i.jsxs("div", { className: "train-lane", children: [
        /* @__PURE__ */ i.jsxs("span", { className: "train-label", children: [
          H,
          g.seat === Z ? " (you)" : "",
          " · ",
          g.scores[Z],
          " ",
          r.sample ? "pts" : "passed"
        ] }),
        /* @__PURE__ */ i.jsx("div", { className: "train-track", children: /* @__PURE__ */ i.jsx(
          "span",
          {
            className: "train-runner",
            style: { left: ft(Z) + "%" },
            children: /* @__PURE__ */ i.jsx(Qh, { accent: g.seat === Z })
          }
        ) })
      ] }, H)) }),
      r.size > 2 && !f && r.rounds.map((H, Z) => /* @__PURE__ */ i.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ i.jsxs("h3", { children: [
          "Round ",
          Z + 1,
          " / ",
          Math.log2(r.size),
          " ·",
          " ",
          H.length === 1 ? "Final" : H.length === 2 ? "Semifinals" : "Quarterfinals"
        ] }),
        H.map((Et, J) => /* @__PURE__ */ i.jsxs("p", { children: [
          Et.players.join(" vs "),
          " ·",
          " ",
          Et.winner ? Et.winner + (H.length === 1 ? " wins" : " advances") : "Playing",
          " ",
          Et.seat >= 0 && /* @__PURE__ */ i.jsx(
            "button",
            {
              className: "action",
              onClick: () => k(Z),
              "aria-pressed": ut === Z,
              children: "View round"
            }
          )
        ] }, J))
      ] }, Z)),
      nt && !f && /* @__PURE__ */ i.jsx("a", { className: "action primary", href: "#problem/" + g.slug, children: "Solve problem →" }),
      z ? /* @__PURE__ */ i.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: X }) : /* @__PURE__ */ i.jsx("section", { className: "panel match-chat-inline", children: X })
    ] }) : /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
      /* @__PURE__ */ i.jsxs("h2", { children: [
        "Waiting for players · ",
        r.players.length,
        "/",
        r.size
      ] }),
      /* @__PURE__ */ i.jsx("p", { children: "Share the code with another local player. The timer starts when everyone joins." }),
      /* @__PURE__ */ i.jsx("p", { children: r.players.join("  /  ") })
    ] })
  ] });
}
function Vy({
  tournament: r,
  request: v,
  catalog: p,
  stats: f,
  join: N,
  recent: O
}) {
  const [q, Y] = R.useState(""), [_, U] = R.useState(!1);
  async function z(T) {
    U(!0), Y("");
    try {
      N(await v({ action: "event", series: T }));
    } catch (Q) {
      Y(String(Q));
    } finally {
      U(!1);
    }
  }
  async function m(T) {
    T.preventDefault();
    const Q = Object.fromEntries(new FormData(T.currentTarget));
    U(!0), Y("");
    try {
      N(
        await v(
          Q.room ? { action: "join", room: String(Q.room).trim().toUpperCase() } : {
            ...Q,
            action: "create",
            size: Number(Q.size),
            minutes: Number(Q.minutes)
          }
        )
      );
    } catch (B) {
      Y(String(B));
    } finally {
      U(!1);
    }
  }
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(
      yu,
      {
        label: (r ? "Knockout series" : "Head to head") + " · " + f.name,
        title: r ? "Tournaments" : "1v1 battles"
      }
    ),
    f.sample && /* @__PURE__ */ i.jsx("div", { className: "sample-note", children: "Guest mode · Simulated opponents, chat and results" }),
    /* @__PURE__ */ i.jsx("p", { children: r ? "Run a four- or eight-player bracket. Each round brings a new problem." : "Same problem. Same clock. Ask your opponent for a hint whenever you need one." }),
    !r && /* @__PURE__ */ i.jsxs("ol", { className: "how-steps", "aria-label": "How it works", children: [
      /* @__PURE__ */ i.jsxs("li", { children: [
        /* @__PURE__ */ i.jsx("strong", { children: "1. Create or join" }),
        /* @__PURE__ */ i.jsx("span", { children: "Start a room or enter a friend's code." })
      ] }),
      /* @__PURE__ */ i.jsxs("li", { children: [
        /* @__PURE__ */ i.jsx("strong", { children: "2. Solve" }),
        /* @__PURE__ */ i.jsx("span", { children: "Race on the same problem and clock." })
      ] }),
      /* @__PURE__ */ i.jsxs("li", { children: [
        /* @__PURE__ */ i.jsx("strong", { children: "3. Trade hints" }),
        /* @__PURE__ */ i.jsx("span", { children: "Ask for a nudge mid-match and compare after." })
      ] })
    ] }),
    !r && /* @__PURE__ */ i.jsx(
      "button",
      {
        className: "action primary",
        disabled: _,
        onClick: () => z("quick"),
        children: f.sample ? "Play a sample match →" : "Find an opponent →"
      }
    ),
    r && /* @__PURE__ */ i.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ i.jsx("h2", { children: "Open events" }),
      /* @__PURE__ */ i.jsxs("p", { children: [
        f.sample ? "Play a simulated bracket." : "Join the next open bracket.",
        " ",
        f.sample ? "Sample events start with Mirror Check." : "The opening problem rotates each week or month.",
        " ",
        "Rounds last 15 minutes. Four players play two rounds, eight play three."
      ] }),
      /* @__PURE__ */ i.jsxs("div", { className: "tools", children: [
        /* @__PURE__ */ i.jsx(
          "button",
          {
            className: "action",
            disabled: _,
            onClick: () => z("weekly"),
            children: "Weekly Sprint · 4 players"
          }
        ),
        /* @__PURE__ */ i.jsx(
          "button",
          {
            className: "action",
            disabled: _,
            onClick: () => z("monthly"),
            children: "Monthly Masters · 8 players"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ i.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ i.jsxs("form", { className: "panel", onSubmit: m, children: [
        /* @__PURE__ */ i.jsx("h2", { children: r ? "Host a private cup" : "Challenge a friend" }),
        r ? /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
          /* @__PURE__ */ i.jsxs("label", { children: [
            "Event or college name",
            /* @__PURE__ */ i.jsx(
              "input",
              {
                name: "title",
                required: !0,
                maxLength: 50,
                placeholder: "Friday campus cup"
              }
            )
          ] }),
          /* @__PURE__ */ i.jsxs("label", { children: [
            "Players",
            /* @__PURE__ */ i.jsxs("select", { name: "size", children: [
              /* @__PURE__ */ i.jsx("option", { children: "4" }),
              /* @__PURE__ */ i.jsx("option", { children: "8" })
            ] })
          ] })
        ] }) : /* @__PURE__ */ i.jsx("input", { type: "hidden", name: "size", value: "2" }),
        /* @__PURE__ */ i.jsxs("label", { children: [
          "Opening problem",
          /* @__PURE__ */ i.jsx("select", { name: "slug", children: p.filter((T) => Object.hasOwn(ea, T.slug)).map((T) => /* @__PURE__ */ i.jsxs("option", { value: T.slug, children: [
            T.title,
            " · ",
            T.difficulty
          ] }, T.slug)) })
        ] }),
        /* @__PURE__ */ i.jsxs("label", { children: [
          "Round length",
          /* @__PURE__ */ i.jsx("select", { name: "minutes", defaultValue: "15", children: [5, 15, 30].map((T) => /* @__PURE__ */ i.jsxs("option", { value: T, children: [
            T,
            " minutes"
          ] }, T)) })
        ] }),
        /* @__PURE__ */ i.jsx("button", { className: "action primary", disabled: _, children: "Create room →" })
      ] }),
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsxs("form", { className: "panel", onSubmit: m, children: [
          /* @__PURE__ */ i.jsx("h2", { children: "Join with a code" }),
          /* @__PURE__ */ i.jsxs("label", { children: [
            "Room code",
            /* @__PURE__ */ i.jsx(
              "input",
              {
                name: "room",
                required: !0,
                maxLength: 8,
                pattern: "[a-fA-F0-9]{8}",
                placeholder: "8 characters"
              }
            )
          ] }),
          /* @__PURE__ */ i.jsx("button", { className: "action", disabled: _, children: "Join room →" }),
          /* @__PURE__ */ i.jsx("p", { children: f.sample ? "Try CAFE2026 for a sample room. Opponents and results are simulated." : "Share your code with a signed-in player." })
        ] }),
        /* @__PURE__ */ i.jsxs("article", { className: "panel", children: [
          /* @__PURE__ */ i.jsx("h2", { children: "Match rules" }),
          /* @__PURE__ */ i.jsxs("p", { children: [
            f.sample ? "Save an attempt to preview a win. No code is graded." : "Any of the five languages. First full pass wins.",
            " ",
            "At timeout the most tests passed wins. Ties",
            " ",
            r ? "extend the round by two minutes." : "end in a draw."
          ] })
        ] })
      ] })
    ] }),
    q && /* @__PURE__ */ i.jsx("p", { role: "alert", children: q }),
    /* @__PURE__ */ i.jsx("h2", { children: "Recent matches" }),
    /* @__PURE__ */ i.jsxs("p", { children: [
      f.sample ? "Sample rooms" : "Your rooms",
      " · This session"
    ] }),
    O.some((T) => T.size > 2 === r) ? O.filter((T) => T.size > 2 === r).map((T) => /* @__PURE__ */ i.jsxs(
      "button",
      {
        className: "action my-2",
        disabled: _,
        onClick: async () => {
          U(!0);
          try {
            N(await v({ action: "state", room: T.code }));
          } catch (Q) {
            Y(String(Q));
          } finally {
            U(!1);
          }
        },
        children: [
          T.title || "Room",
          " · ",
          T.code,
          " ·",
          " ",
          T.finished ? T.champion || "Draw" : "Resume"
        ]
      },
      T.code
    )) : /* @__PURE__ */ i.jsx("p", { className: "empty-state", children: "No recent matches yet. Start a match above to see your history here." }),
    /* @__PURE__ */ i.jsx("h2", { children: f.sample ? "Sample standings" : "Standings" }),
    f.ranking.length ? f.ranking.map((T, Q) => /* @__PURE__ */ i.jsxs("div", { className: "timeRow", children: [
      "#",
      Q + 1,
      " ",
      T.name,
      /* @__PURE__ */ i.jsxs("span", { children: [
        T.wins,
        " wins"
      ] }),
      Q === 0 ? "Champion" : ""
    ] }, Q)) : /* @__PURE__ */ i.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
const Qr = (r) => Math.floor(r / 60) + "m " + Math.floor(r % 60) + "s", bn = (r) => new Date(r).toLocaleDateString("sv-SE"), Zy = (r, v) => v ? Math.round(100 * r / v) + "%" : "—", Vr = (r) => r.verdict === "ACCEPTED";
function Ky({ stats: r, catalog: v }) {
  const p = r.attempts.filter((g) => g.verdict !== "SAVED"), f = new Set(p.filter(Vr).map((g) => g.slug)), N = new Set(p.map((g) => g.slug)), O = (g) => g.reduce((P, nt) => P + nt.seconds, 0), q = /* @__PURE__ */ new Date(), Y = /* @__PURE__ */ new Map();
  for (const g of p) Y.set(bn(g.at), (Y.get(bn(g.at)) || 0) + 1);
  let _ = 0;
  for (Y.has(bn(q)) || q.setDate(q.getDate() - 1); Y.has(bn(q)); )
    _++, q.setDate(q.getDate() - 1);
  const U = v.reduce((g, P) => {
    const nt = ea[P.slug]?.topic || "Other";
    return (g[nt] ??= []).push(P), g;
  }, {}), z = Object.entries(U).map(([g, P]) => {
    const nt = p.filter((tt) => P.some((rt) => rt.slug === tt.slug));
    return {
      name: g,
      items: P,
      attempts: nt,
      rate: nt.filter(Vr).length / (nt.length || 1)
    };
  }), m = z.filter((g) => g.attempts.length && g.rate < 1).sort((g, P) => g.rate - P.rate)[0], T = /* @__PURE__ */ new Date(), Q = Array.from(
    { length: 14 },
    (g, P) => bn(
      new Date(T.getFullYear(), T.getMonth(), T.getDate() - 13 + P)
    )
  ), B = (g) => Zy(g.filter(Vr).length, g.length), k = (g) => B(
    p.filter((P) => Q.slice(g, g + 7).includes(bn(P.at)))
  ), ut = [
    ["Solved", f.size + " / " + v.length],
    ["Success rate", B(p)],
    [
      "Avg. per problem",
      N.size ? Qr(O(p) / N.size) : "—"
    ],
    ["Active streak", _ + (_ === 1 ? " day" : " days")]
  ];
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(yu, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ i.jsxs("p", { children: [
      p.length ? p.length + (p.length === 1 ? " graded submission · " : " graded submissions · ") + Qr(O(p)) + " in the editor" : "Submit a solution to start tracking progress.",
      " ",
      "· ",
      r.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: ut.map(([g, P]) => /* @__PURE__ */ i.jsxs("div", { children: [
      g,
      /* @__PURE__ */ i.jsx("strong", { children: P })
    ] }, g)) }),
    /* @__PURE__ */ i.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ i.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ i.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ i.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ i.jsx("div", { className: "bars", children: Q.map((g) => /* @__PURE__ */ i.jsxs("div", { title: g + " · " + (Y.get(g) || 0), children: [
          /* @__PURE__ */ i.jsx("small", { children: Y.get(g) || "" }),
          /* @__PURE__ */ i.jsx(
            "i",
            {
              style: {
                height: Math.max(
                  3,
                  84 * (Y.get(g) || 0) / Math.max(1, ...Y.values())
                )
              }
            }
          ),
          /* @__PURE__ */ i.jsx("small", { children: g.slice(-2) })
        ] }, g)) }),
        /* @__PURE__ */ i.jsxs("p", { children: [
          "Success rate · previous 7 days ",
          k(0),
          " → latest 7 days",
          " ",
          k(7)
        ] })
      ] }),
      /* @__PURE__ */ i.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ i.jsx("h2", { children: "Topic accuracy" }),
        z.map((g) => /* @__PURE__ */ i.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ i.jsx("span", { children: g.name }),
          /* @__PURE__ */ i.jsx("progress", { max: 1, value: g.rate }),
          B(g.attempts)
        ] }, g.name)),
        m && /* @__PURE__ */ i.jsxs(
          "a",
          {
            href: "#problem/" + (m.items.find((g) => !f.has(g.slug)) || m.items[0]).slug,
            children: [
              "Review ",
              m.name,
              " →"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ i.jsx("h2", { children: "Achievements" }),
    /* @__PURE__ */ i.jsx("a", { href: "#profile", children: "Badge collection →" }),
    /* @__PURE__ */ i.jsx("p", { children: [
      f.size && "First solve",
      _ >= 3 && "Three-day streak",
      r.wins && "Match winner",
      r.cups && "Cup champion"
    ].filter(Boolean).join(" · ") || "Pass every test on one problem to unlock First solve." }),
    /* @__PURE__ */ i.jsx("h2", { children: "Time by problem" }),
    v.map((g) => /* @__PURE__ */ i.jsxs("a", { className: "timeRow", href: "#problem/" + g.slug, children: [
      g.title,
      /* @__PURE__ */ i.jsx("span", { children: f.has(g.slug) ? "Solved" : N.has(g.slug) ? "Attempted" : "Unsolved" }),
      Qr(O(p.filter((P) => P.slug === g.slug)))
    ] }, g.slug)),
    /* @__PURE__ */ i.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
const Jy = (r) => r.verdict === "ACCEPTED";
function ky({ stats: r, catalog: v }) {
  const p = r.custom || {}, [f, N] = R.useState(r.sample && p.name || r.name), [O, q] = R.useState(r.sample && p.icon || "byte"), Y = new Set(r.attempts.filter(Jy).map((U) => U.slug)), _ = [
    ["terminal", "First commit", "Submit a solution", r.attempts.length],
    ["mountain", "Summit", "Solve three problems", Y.size >= 3],
    ["byte", "Duelist", "Win a match", r.wins],
    ["disk", "Cup holder", "Win a tournament", r.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      v.length && Y.size === v.length
    ]
  ];
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx("div", { className: "kicker", children: r.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ i.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ i.jsx("img", { src: "assets/" + O + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ i.jsxs("div", { children: [
        /* @__PURE__ */ i.jsx("h1", { children: f.trim() || "Guest" }),
        /* @__PURE__ */ i.jsxs("span", { children: [
          Y.size,
          " solved · ",
          r.wins,
          " wins · ",
          r.cups,
          " ",
          r.cups === 1 ? "cup" : "cups"
        ] })
      ] })
    ] }),
    r.sample && /* @__PURE__ */ i.jsxs("div", { className: "tools my-4", children: [
      /* @__PURE__ */ i.jsxs("label", { children: [
        "Display name",
        " ",
        /* @__PURE__ */ i.jsx(
          "input",
          {
            maxLength: 22,
            value: f,
            onChange: (U) => {
              N(U.target.value), p.name = U.target.value;
            }
          }
        )
      ] }),
      ["byte", "mountain", "terminal", "disk"].map((U) => /* @__PURE__ */ i.jsx(
        "button",
        {
          className: "action",
          "aria-label": "Choose " + U,
          "aria-pressed": U === O,
          onClick: () => {
            q(U), p.icon = U;
          },
          children: /* @__PURE__ */ i.jsx("img", { alt: "", width: "26", src: "assets/" + U + ".svg" })
        },
        U
      ))
    ] }),
    /* @__PURE__ */ i.jsxs("details", { className: "panel my-4", children: [
      /* @__PURE__ */ i.jsx("summary", { children: "Public card preview" }),
      /* @__PURE__ */ i.jsxs("div", { className: "flex gap-3 items-center", children: [
        /* @__PURE__ */ i.jsx("img", { src: "assets/" + O + ".svg", alt: "", width: 48 }),
        /* @__PURE__ */ i.jsx("strong", { children: f.trim() || "Guest" })
      ] }),
      /* @__PURE__ */ i.jsxs("p", { children: [
        r.sample ? "Sample badges · " : "",
        _.filter((U) => U[3]).map((U) => U[1]).join(" · ") || "No badges yet"
      ] }),
      /* @__PURE__ */ i.jsx("small", { children: "Preview only. This card is not published." })
    ] }),
    /* @__PURE__ */ i.jsxs("h2", { children: [
      "Badge collection · ",
      _.filter((U) => U[3]).length,
      "/",
      _.length
    ] }),
    /* @__PURE__ */ i.jsx("div", { className: "awards", children: _.map(([U, z, m, T]) => /* @__PURE__ */ i.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ i.jsx("img", { src: "assets/" + U + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ i.jsx("h3", { children: z }),
      /* @__PURE__ */ i.jsx("p", { children: m }),
      /* @__PURE__ */ i.jsx("strong", { children: T ? "Unlocked" : "Locked" })
    ] }, z)) }),
    /* @__PURE__ */ i.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function Zh(r, { code: v, title: p, size: f, champion: N, finished: O }) {
  return [
    { code: v, title: p, size: f, champion: N, finished: O },
    ...r.filter((q) => q.code !== v)
  ].slice(0, 12);
}
const Fy = [
  "home",
  "login",
  "signup",
  "guest",
  "problems",
  "history",
  "battles",
  "dashboard",
  "tournaments",
  "profile"
];
function Wy(r) {
  const v = r.replace(/^#/, "");
  return /^problem\/[a-z0-9-]+$/i.test(v) ? v : Fy.find((p) => p === v) ?? "home";
}
let lc = "";
const la = [
  {
    slug: "two-sum",
    title: "Two Sum",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Given an integer array and a target, return the zero-based indices of two distinct entries that sum to the target. There is exactly one solution.",
    examples: `Input: nums = [2, 7, 11, 15], target = 9
Output: [0, 1]`,
    constraints: "2 <= nums.length <= 10^4; -10^9 <= nums[i], target <= 10^9"
  },
  {
    slug: "peak-profit",
    title: "Peak Profit",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Given daily prices in chronological order, return the largest profit from one buy followed by one later sell, or 0 if no profit is possible.",
    examples: `Input: prices = [7, 1, 5, 3, 6, 4]
Output: 5 (buy at 1, sell at 6)`,
    constraints: "1 <= prices.length <= 10^5; 0 <= prices[i] <= 10^4"
  },
  {
    slug: "max-streak",
    title: "Max Streak",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the largest possible sum of a non-empty contiguous subarray.",
    examples: `Input: nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
Output: 6 ([4, -1, 2, 1])`,
    constraints: "1 <= nums.length <= 10^5; -10^4 <= nums[i] <= 10^4"
  },
  {
    slug: "trap-rain",
    title: "Trap Rain",
    difficulty: "HARD",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Given non-negative bar heights of width 1, return the total units of rainwater that can settle between the bars.",
    examples: `Input: heights = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]
Output: 6`,
    constraints: "1 <= heights.length <= 2 * 10^4; 0 <= heights[i] <= 10^5"
  },
  {
    slug: "mirror-check",
    title: "Mirror Check",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return true if a nonempty lowercase word reads the same forwards and backwards.",
    examples: `Input: word = "level"
Output: true`,
    constraints: "1 <= word.length <= 10^4; lowercase ASCII letters"
  },
  {
    slug: "minimum-window",
    title: "Minimum Window",
    difficulty: "HARD",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: 'Return the shortest substring of text containing every character of pattern with multiplicity. Choose the earliest match on ties, or "" if impossible.',
    examples: `Input: text = "ADOBECODEBANC", pattern = "ABC"
Output: "BANC"`,
    constraints: "1 <= text.length, pattern.length <= 10^5; ASCII letters"
  },
  {
    slug: "unique-span",
    title: "Unique Span",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the length of the longest contiguous substring that contains no repeated characters.",
    examples: `Input: text = "abcabcbb"
Output: 3 ("abc")`,
    constraints: "0 <= text.length <= 5 * 10^4"
  },
  {
    slug: "first-unique",
    title: "First Unique",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the zero-based index of the first character in a lowercase word that appears exactly once, or -1 if every character repeats.",
    examples: `Input: word = "codekar"
Output: 0`,
    constraints: "1 <= word.length <= 10^5; lowercase ASCII letters"
  },
  {
    slug: "anagram-pair",
    title: "Anagram Pair",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return true if two lowercase strings contain the exact same characters with identical frequencies.",
    examples: `Input: first = "listen", second = "silent"
Output: true`,
    constraints: "0 <= first.length, second.length <= 5 * 10^4"
  },
  {
    slug: "majority-vote",
    title: "Majority Vote",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the integer that appears strictly more than half the time in a non-empty array.",
    examples: `Input: nums = [3, 2, 3]
Output: 3`,
    constraints: "1 <= nums.length <= 5 * 10^4; majority element always exists"
  },
  {
    slug: "pair-diff",
    title: "Pair Diff",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Count the number of index pairs (i, j) with i < j such that |nums[i] - nums[j]| equals k.",
    examples: `Input: nums = [1, 2, 2, 1], k = 1
Output: 4`,
    constraints: "1 <= nums.length <= 10^4; 0 <= k <= 10^4"
  },
  {
    slug: "bracket-balance",
    title: "Bracket Balance",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return true if a string of (), [], and {} brackets opens and closes in valid nested order.",
    examples: `Input: text = "()[]{}"
Output: true`,
    constraints: "1 <= text.length <= 10^4; characters in ()[]{}"
  },
  {
    slug: "postfix-eval",
    title: "Postfix Eval",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Evaluate a space-separated Reverse Polish Notation expression with integers and +, -, *, / (truncating division toward zero).",
    examples: `Input: expr = "2 1 + 3 *"
Output: 9`,
    constraints: "1 <= tokens <= 10^4; valid expression, no division by zero"
  },
  {
    slug: "binary-locate",
    title: "Binary Locate",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Given a strictly ascending integer array and a target, return the zero-based index of target or -1 if absent.",
    examples: `Input: nums = [-1, 0, 3, 5, 9, 12], target = 9
Output: 4`,
    constraints: "1 <= nums.length <= 10^4; strictly sorted ascending"
  },
  {
    slug: "insert-slot",
    title: "Insert Slot",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Given a strictly ascending integer array and a target, return the index where target is found or would be inserted to preserve order.",
    examples: `Input: nums = [1, 3, 5, 6], target = 2
Output: 1`,
    constraints: "1 <= nums.length <= 10^4; strictly sorted ascending"
  },
  {
    slug: "list-sum",
    title: "List Sum",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the sum of all node values in a singly-linked list. Each node is null or [value, next].",
    examples: `Input: head = [1, [2, [3, [4, null]]]]
Output: 10`,
    constraints: "0 <= nodes <= 10^4; -10^4 <= val <= 10^4"
  },
  {
    slug: "list-middle",
    title: "List Middle",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the value of the middle node of a non-empty singly-linked list [value, next]. For even length, return the second middle node.",
    examples: `Input: head = [1, [2, [3, [4, null]]]]
Output: 3`,
    constraints: "1 <= nodes <= 10^4"
  },
  {
    slug: "tree-depth",
    title: "Tree Depth",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the maximum number of nodes along any root-to-leaf path. A tree is null or [value, left, right].",
    examples: `Input: tree = [1, [2], [3, [4]]]
Output: 3`,
    constraints: "0 <= nodes <= 10^4"
  },
  {
    slug: "tree-sum",
    title: "Tree Sum",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the sum of all node values in a binary tree. A tree is null or [value, left, right].",
    examples: `Input: tree = [1, [2], [3, [4]]]
Output: 10`,
    constraints: "0 <= nodes <= 10^4; -10^4 <= val <= 10^4"
  },
  {
    slug: "tree-max",
    title: "Tree Max",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the largest node value in a non-empty binary tree [value, left, right].",
    examples: `Input: tree = [1, [9], [3, [4]]]
Output: 9`,
    constraints: "1 <= nodes <= 10^4; -10^5 <= val <= 10^5"
  },
  {
    slug: "coin-change",
    title: "Coin Change",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Find the fewest coins needed to reach an amount using positive denominations with unlimited reuse, or -1 if impossible.",
    examples: `Input: coins = [1, 2, 5], amount = 11
Output: 3 (5 + 5 + 1)`,
    constraints: "1 <= coins.length <= 12; 0 <= amount <= 10^4"
  },
  {
    slug: "step-ways",
    title: "Step Ways",
    difficulty: "EASY",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "You can climb 1 or 2 steps at a time. Return the number of distinct ways to reach step n.",
    examples: `Input: steps = 4
Output: 5`,
    constraints: "1 <= steps <= 45"
  },
  {
    slug: "robber-line",
    title: "Robber Line",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Choose a subset of non-negative house values with no two adjacent houses selected, maximizing the total sum.",
    examples: `Input: houses = [2, 7, 9, 3, 1]
Output: 12 (2 + 9 + 1)`,
    constraints: "1 <= houses.length <= 100; 0 <= houses[i] <= 400"
  },
  {
    slug: "jump-reach",
    title: "Jump Reach",
    difficulty: "MEDIUM",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Each entry gives the maximum forward jump from that index. Starting at index 0, return whether you can reach the final index.",
    examples: `Input: jumps = [2, 3, 1, 1, 4]
Output: true`,
    constraints: "1 <= jumps.length <= 10^4; 0 <= jumps[i] <= 10^5"
  },
  {
    slug: "edit-steps",
    title: "Edit Steps",
    difficulty: "HARD",
    timeLimitMs: 1e3,
    memoryLimitMb: 128,
    statement: "Return the minimum number of single-character insertions, deletions, or replacements needed to transform source into target.",
    examples: `Input: source = "horse", target = "ros"
Output: 3`,
    constraints: "0 <= source.length, target.length <= 500"
  }
];
let xn = [];
function i0() {
  lc = "Guest", n1(), Jr("mirror-check", "PYTHON", `def solve(word):
    return word == word[::-1]`, !0), Jr("two-sum", "JS", `function solve(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, !0);
}
function Jr(r, v, p, f = !1) {
  xn.unshift({
    id: xn.length + 1,
    problemSlug: r,
    language: v,
    code: p,
    verdict: f ? "SAMPLE" : "GUEST",
    createdAt: f ? null : (/* @__PURE__ */ new Date()).toISOString()
  });
}
const $y = async () => la, Iy = (r) => la.some((v) => v.slug === r);
async function c0(r) {
  const v = la.find((p) => p.slug === r);
  if (!v) throw Error("This problem is unavailable in guest mode.");
  return v;
}
async function s0(r, v, p, f = "GUEST") {
  await c0(r), Jr(r, v, p), xn[0].verdict = f;
}
const Py = async () => xn.slice(), t1 = async (r) => xn.find((v) => v.id === r), e1 = () => {
}, l1 = async () => {
};
function kr() {
  lc = "", xn = [], Ii.clear(), El = null;
}
let El;
const Ii = /* @__PURE__ */ new Map(), a1 = [
  "Store earlier values in a map and look up the complement.",
  "Compare characters from opposite ends.",
  "Build answers from amount zero up.",
  "Shrink the window once every required character is present.",
  "Mark visited vertices before adding their neighbors.",
  "Take the larger subtree depth and add one.",
  "Track the lowest price seen so far as you scan forward.",
  "Each step count is the sum of the previous two.",
  "Push opening brackets on a stack and match on close.",
  "Count character frequencies first, then scan left to right.",
  "XOR or sum all indices 0..n against the array values.",
  "Keep a candidate and cancel out differing values.",
  "Halve the search interval by comparing the midpoint to target.",
  "Count the 26 letter frequencies in both strings.",
  "Reset the running sum when it drops below the current value.",
  "At each house, choose between skipping or adding to two steps back.",
  "Track the farthest index reachable as you walk left to right.",
  "Advance the left pointer past the previous occurrence of a repeat.",
  "Slide a fixed window of size k by adding the next and dropping the oldest.",
  "Partition or sort descending to pick index k - 1.",
  "Run BFS or union-find from each unvisited vertex.",
  "In DFS, seeing an already-visited neighbor other than parent means a cycle.",
  "Add the root value to the sums of its left and right subtrees.",
  "Use a 2D DP table over prefixes of source and target.",
  "Water above each bar is bounded by the shorter of the left and right peaks."
];
function n1() {
  Ii.clear();
  const r = [0, 1, 2, 0, 3, 1, 2, 0, 1, 2, 1, 0, 3, 1].map((v, p) => ({
    slug: la[v].slug,
    seconds: 180 + p * 34,
    at: Date.now() - (13 - p) * 864e5,
    verdict: v === 3 || p % 4 === 0 ? "WRONG_ANSWER" : "ACCEPTED"
  }));
  El = {
    custom: {},
    sample: !0,
    name: "Guest",
    wins: 5,
    cups: 1,
    attempts: r,
    ranking: [{ name: "Akira", wins: 12 }, { name: "Mika", wins: 9 }, { name: "Guest", wins: 5 }, { name: "Kai", wins: 3 }]
  };
}
function r0(r, v, p) {
  r.rounds.push(Array.from({ length: v.length / 2 }, (f, N) => {
    const O = v.slice(N * 2, N * 2 + 2);
    return {
      players: O,
      seat: N ? -1 : 0,
      slug: p,
      end: Date.now() + r.duration,
      scores: N ? [4, 2] : [0, 2],
      tries: N ? [2, 1] : [0, 1],
      tickets: [3, 3],
      pendingHint: [!1, !1],
      winner: N ? O[0] : null,
      finished: !!N,
      messages: N ? [] : [{ from: O[1], text: "Need a hint? Just ask." }]
    };
  }));
}
function Kh(r, v) {
  const p = r.rounds.at(-1), f = p[0];
  if (f.finished = !0, f.winner = f.players[v ? 0 : 1], v && p.length > 1) {
    const N = (la.findIndex((O) => O.slug === f.slug) + 1) % la.length;
    r0(r, p.map((O) => O.winner), la[N].slug);
  } else
    r.finished = !0, r.champion = v ? "Guest" : f.winner, v && (El.wins++, r.size > 2 && El.cups++, El.ranking.find((N) => N.name === "Guest").wins++, El.ranking.sort((N, O) => O.wins - N.wins));
}
function u1(r) {
  if (r.action === "stats") return { ...structuredClone(El), custom: El.custom };
  let v = Ii.get(r.room);
  if (r.action === "join" && !v && r.room !== "CAFE2026") throw Error("Use CAFE2026 for a sample room.");
  if (["create", "event"].includes(r.action) || r.action === "join" && !v) {
    const p = r.size || (r.series === "monthly" ? 8 : r.series === "weekly" ? 4 : 2), f = ["Guest", "Akira", "Mika", "Kai", "Ren", "Aya", "Rio", "Yuki"].slice(0, p), N = r.room || crypto.randomUUID().slice(0, 8).toUpperCase();
    v = {
      sample: !0,
      size: p,
      code: N,
      players: f,
      title: r.title || (p === 2 ? "Rooftop duel" : "Midnight cup"),
      rounds: [],
      duration: (r.minutes || 15) * 6e4
    }, r0(v, f, r.slug || "mirror-check"), Ii.set(N, v);
  }
  if (v && !v.finished && Date.now() >= v.rounds.at(-1)[0].end && Kh(v, !1), r.action === "attempt") {
    const p = { verdict: "SIMULATED", passed: 4, total: 4 };
    if (v) {
      const f = v.rounds.at(-1)[0];
      if (v.finished || r.round !== v.rounds.length - 1 || r.slug !== f.slug) throw Error("Round ended. Open the bracket.");
      f.tries[0]++, f.scores[0] = 4, Kh(v, !0);
    }
    return El.attempts.push({ slug: r.slug, at: Date.now(), seconds: r.seconds, verdict: "SAVED" }), p;
  }
  if (!v) throw Error("Guest room expired.");
  if (r.action === "chat") {
    const p = v.rounds[r.round][0];
    if (p.tickets ??= [3, 3], r.help) {
      if (p.tickets[0] <= 0) throw Error("No hint tickets left.");
      p.tickets[0] = Math.max(0, p.tickets[0] - 1);
    }
    p.messages.push({ from: "Guest", text: r.text, help: r.help }, {
      from: p.players[1],
      text: r.help ? a1[la.findIndex((f) => f.slug === p.slug)] : "Try walking through the example with that approach."
    });
  }
  return structuredClone({ ...v, now: Date.now() });
}
const i1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: u1,
  checkExpiry: e1,
  clearSession: kr,
  history: Py,
  listProblems: $y,
  logout: l1,
  problem: c0,
  startGuest: i0,
  submission: t1,
  submit: s0,
  get username() {
    return lc;
  },
  validSlug: Iy
}, Symbol.toStringTag, { value: "Module" }));
function c1(r) {
  return window.addEventListener("hashchange", r), () => window.removeEventListener("hashchange", r);
}
const ki = () => Wy(location.hash), s1 = {
  home: "Practice & compete",
  login: "Log in",
  signup: "Create account",
  dashboard: "Progress",
  profile: "Profile",
  battles: "Battles",
  tournaments: "Tournaments",
  problems: "Practice",
  history: "My submissions",
  studio: "Editor"
};
function r1() {
  const r = R.useSyncExternalStore(c1, ki), v = r.startsWith("problem/") ? "studio" : r, [p, f] = R.useState(!1), [N, O] = R.useState(0), q = { paused: p, toggle: () => f((nt) => !nt) }, [Y, _] = R.useState("visitor"), [U, z] = R.useState(""), [m, T] = R.useState(!1), Q = R.useRef("problems"), B = R.useRef(null), k = v === "signup" || v === "login", ut = !k && v !== "home";
  R.useEffect(() => {
    Y === "visitor" && ut && r === ki() && (i0(), _("guest")), (v === "guest" || k && Y === "account") && location.replace("#problems"), document.title = (s1[v] ?? "Practice") + " | CodeKar", window.scrollTo(0, 0), B.current?.focus({ preventScroll: !0 });
  }, [r, v, ut, k, Y]), R.useEffect(() => {
    const nt = () => {
      Q.current = ["login", "signup", "guest", "home"].includes(ki()) ? "problems" : ki(), T(!1), z("Your session expired. Log in again to continue."), _("visitor"), location.replace("#login");
    }, tt = () => T(!0);
    return window.addEventListener("signed-out", nt), window.addEventListener("session-warning", tt), window.addEventListener("pageshow", Ma), document.addEventListener("visibilitychange", Ma), () => {
      window.removeEventListener("signed-out", nt), window.removeEventListener("session-warning", tt), window.removeEventListener("pageshow", Ma), document.removeEventListener("visibilitychange", Ma);
    };
  }, []);
  const g = Y === "guest";
  function P() {
    g && !confirm("Exit and clear sample history? Drafts stay in this browser.") || (g ? kr() : (l0().catch(() => {
    }), tc()), _("visitor"), z(""), T(!1), Q.current = "problems", location.replace(g ? "#home" : "#login"));
  }
  return /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
    /* @__PURE__ */ i.jsx(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: (nt) => {
          nt.preventDefault(), B.current?.focus();
        },
        children: "Skip to content"
      }
    ),
    /* @__PURE__ */ i.jsx(
      Ry,
      {
        page: v,
        session: {
          username: g ? lc : Pi,
          guest: g,
          onLogout: P
        }
      }
    ),
    /* @__PURE__ */ i.jsxs("main", { ref: B, id: "main", tabIndex: -1, children: [
      m && /* @__PURE__ */ i.jsx("p", { id: "expiry", role: "status", children: "Session ending soon. Drafts stay on this device." }),
      v === "home" && /* @__PURE__ */ i.jsxs(i.Fragment, { children: [
        /* @__PURE__ */ i.jsx(_y, { motion: q }),
        /* @__PURE__ */ i.jsx(vy, { paused: p })
      ] }),
      k && /* @__PURE__ */ i.jsx(
        Cy,
        {
          motion: q,
          signup: v === "signup",
          notice: U,
          done: (nt) => {
            if (nt) {
              z("Account created. Log in with your new password."), location.hash = "login";
              return;
            }
            kr(), _("account"), z(""), location.hash = Q.current, Q.current = "problems";
          }
        },
        v
      ),
      Y !== "visitor" && /* @__PURE__ */ i.jsx(
        f1,
        {
          sample: g,
          route: r,
          page: v,
          onCelebrate: () => O((nt) => nt + 1)
        },
        Y
      )
    ] }),
    /* @__PURE__ */ i.jsx(wy, { trigger: N, paused: p })
  ] });
}
function f1({
  sample: r,
  route: v,
  page: p,
  onCelebrate: f
}) {
  const N = r ? i1 : Oy, [O, q] = R.useState(null), [Y, _] = R.useState([]), [U, z] = R.useState(""), [m, T] = R.useState(""), [Q, B] = R.useState(0), [k, ut] = R.useState(), g = R.useRef(!0), P = R.useRef(/* @__PURE__ */ new Set()), nt = R.useRef(!0), tt = R.useRef(null);
  R.useEffect(
    () => () => {
      nt.current = !1;
    },
    []
  );
  const rt = async (J) => {
    const it = await N.arena(J, "");
    if (!nt.current) throw Error("Session ended.");
    return it;
  };
  function Ot(J) {
    const it = J?.rounds.at(-1)?.find((w) => w.seat >= 0), C = tt.current?.rounds.at(-1)?.find((w) => w.seat >= 0);
    J && it?.finished && it.winner === N.username && (tt.current?.code !== J.code || !C?.finished) && f(), tt.current = J, q(J), z(""), J && _((w) => Zh(w, J));
  }
  R.useEffect(() => {
    if (!O) return;
    let J = !0, it;
    async function C() {
      try {
        const w = await rt({ action: "state", room: O.code });
        J && Ot(w);
      } catch (w) {
        J && (z(String(w)), it = window.setTimeout(C, 3e3));
      }
    }
    return it = window.setTimeout(C, O.finished ? 2500 : 1e3), () => {
      J = !1, clearTimeout(it);
    };
  }, [O]), R.useEffect(() => {
    let J = !0;
    T(""), ut(void 0);
    async function it() {
      if (p === "studio") {
        const [C, w] = await Promise.all([
          N.problem(v.slice(8)),
          N.listProblems().catch(() => [])
        ]);
        J && ut({ route: v, item: C, catalog: w });
      } else if (["dashboard", "battles", "tournaments", "profile", "problems"].includes(
        p
      )) {
        const [C, w] = await Promise.all([
          N.listProblems(),
          Promise.resolve().then(() => N.arena({ action: "stats" }, "")).catch((K) => {
            if (p !== "problems") throw K;
          })
        ]);
        J && (g.current = !!w, ut({ route: v, catalog: C, stats: w }));
      }
    }
    return it().catch((C) => {
      J && T(String(C));
    }), () => {
      J = !1;
    };
  }, [p, v, Q, N]);
  const W = O?.rounds.at(-1)?.find((J) => J.seat >= 0);
  async function L(J, it, C) {
    const w = v.slice(8), K = O && W && !W.finished && W.slug === w;
    if (Object.hasOwn(ea, w) && (g.current || K)) {
      const ct = await N.arena(
        {
          action: "attempt",
          slug: w,
          code: J,
          language: it,
          seconds: C,
          ...K ? { room: O.code, round: O.rounds.length - 1 } : {}
        },
        ""
      );
      if (!nt.current) throw Error("Session ended.");
      if (r && await s0(w, it, J, "UNGRADED"), K)
        try {
          const et = await rt({ action: "state", room: O.code });
          q(
            (gt) => gt?.code === et.code && gt.now <= et.now ? et : gt
          ), _((gt) => Zh(gt, et));
        } catch {
          z("Waiting for a room update…");
        }
      return r ? K ? "Sample round complete · View the room for results." : "Saved in guest history · Code was not graded." : (ct.verdict === "ACCEPTED" && f(), ct.verdict.replaceAll("_", " ") + " · " + ct.passed + "/" + ct.total + " tests passed.");
    }
    return await N.submit(w, it, J), P.current.add(w), "Saved without grading.";
  }
  if (p === "history")
    return /* @__PURE__ */ i.jsxs("section", { id: "history", className: "page", children: [
      /* @__PURE__ */ i.jsx("img", { className: "glyph", alt: "", src: "assets/disk.svg", width: 40 }),
      /* @__PURE__ */ i.jsx(yu, { label: "Code archive", title: "My submissions" }),
      /* @__PURE__ */ i.jsx("p", { children: r ? "Guest mode · Sample history and ungraded attempts reset on refresh or exit." : "Select a problem to view code. Pending solutions haven’t been graded." }),
      /* @__PURE__ */ i.jsx(u0, { api: N })
    ] });
  if (["home", "login", "signup", "guest"].includes(p)) return null;
  if (m)
    return /* @__PURE__ */ i.jsxs("p", { className: "page", role: "alert", children: [
      m,
      " ",
      /* @__PURE__ */ i.jsx("button", { className: "action", onClick: () => B(Q + 1), children: "Retry" })
    ] });
  if (!k || k.route !== v)
    return /* @__PURE__ */ i.jsx("p", { className: "page", role: "status", children: "Loading…" });
  const { catalog: ft, stats: X, item: H } = k, Z = { request: rt, update: Ot };
  if (H)
    return /* @__PURE__ */ i.jsx("section", { id: "studio", className: "page", children: /* @__PURE__ */ i.jsx(
      Xy,
      {
        item: H,
        catalog: ft,
        api: N,
        guest: r,
        user: N.username,
        submit: L,
        children: O && W?.slug === H.slug && /* @__PURE__ */ i.jsx(Vh, { room: O, compact: !0, ...Z })
      },
      v
    ) });
  if (p === "problems")
    return /* @__PURE__ */ i.jsxs("section", { className: "page", id: "library", children: [
      /* @__PURE__ */ i.jsx(yu, { label: "Problem library", title: "Practice" }),
      /* @__PURE__ */ i.jsx(
        Uy,
        {
          guest: r,
          ready: !!X,
          rows: ft.map((J) => {
            const it = X?.attempts.filter((C) => C.slug === J.slug);
            return {
              ...J,
              topic: ea[J.slug]?.topic || "Other",
              status: it ? it.some((C) => C.verdict === "ACCEPTED") ? "Solved" : it.length || P.current.has(J.slug) ? "Attempted" : "Unsolved" : "Unrated"
            };
          })
        }
      )
    ] });
  if (!X) return null;
  const Et = p === "tournaments";
  return /* @__PURE__ */ i.jsxs("section", { id: "extra", className: "page", children: [
    /* @__PURE__ */ i.jsx("div", { id: "connection", role: "status", children: U }),
    p === "dashboard" ? /* @__PURE__ */ i.jsx(Ky, { stats: X, catalog: ft }) : p === "profile" ? /* @__PURE__ */ i.jsx(ky, { stats: X, catalog: ft }) : O && O.size > 2 === Et ? /* @__PURE__ */ i.jsx(Vh, { room: O, ...Z }) : /* @__PURE__ */ i.jsx(
      Vy,
      {
        request: rt,
        recent: Y,
        tournament: Et,
        stats: X,
        catalog: ft,
        join: (J) => {
          Ot(J), location.hash = J.size > 2 ? "tournaments" : "battles";
        }
      },
      p
    )
  ] });
}
location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname) ? location.replace("http://127.0.0.1:8094/" + location.hash) : hy.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ i.jsx(r1, {}));
