var kr = { exports: {} }, yi = {};
var Lm;
function Rp() {
  if (Lm) return yi;
  Lm = 1;
  var c = /* @__PURE__ */ Symbol.for("react.transitional.element"), f = /* @__PURE__ */ Symbol.for("react.fragment");
  function d(r, h, p) {
    var O = null;
    if (p !== void 0 && (O = "" + p), h.key !== void 0 && (O = "" + h.key), "key" in h) {
      p = {};
      for (var C in h)
        C !== "key" && (p[C] = h[C]);
    } else p = h;
    return h = p.ref, {
      $$typeof: c,
      type: r,
      key: O,
      ref: h !== void 0 ? h : null,
      props: p
    };
  }
  return yi.Fragment = f, yi.jsx = d, yi.jsxs = d, yi;
}
var Bm;
function Up() {
  return Bm || (Bm = 1, kr.exports = Rp()), kr.exports;
}
var u = Up();
const Zr = (c, f, d, r = !1) => (r ? "codekar:review-draft:" : "codekar:draft:") + JSON.stringify([c, f, d]), jn = {
  JS: ["JavaScript", "js"],
  PYTHON: ["Python", "py"],
  JAVA: ["Java", "java"],
  CPP: ["C++", "cpp"],
  C: ["C", "c"]
}, Ma = /* @__PURE__ */ new Map();
function io(c, f) {
  if (Ma.has(c)) return Ma.get(c);
  try {
    return localStorage.getItem(c) ?? f;
  } catch {
    return f;
  }
}
function uo(c, f) {
  Ma.set(c, f);
  try {
    return localStorage.setItem(c, f), Ma.delete(c), !0;
  } catch {
    return !1;
  }
}
const sl = (c, f) => "codekar:personal:" + JSON.stringify([c, f]);
function Ym(c, f) {
  return c === "codekar:revision:" + f || ["draft", "review-draft", "personal"].some(
    (d) => c.startsWith("codekar:" + d + ":[" + JSON.stringify(f) + ",")
  );
}
function Hp(c) {
  for (const f of Ma.keys())
    Ym(f, c) && Ma.delete(f);
  for (const f of [localStorage, sessionStorage])
    for (const d of Object.keys(f))
      Ym(d, c) && f.removeItem(d);
}
function Lp(c) {
  if (Ma.has(c)) return !0;
  try {
    return localStorage.getItem(c) !== null;
  } catch {
    return !1;
  }
}
var Kr = { exports: {} }, ye = {};
var qm;
function Bp() {
  if (qm) return ye;
  qm = 1;
  var c = /* @__PURE__ */ Symbol.for("react.transitional.element"), f = /* @__PURE__ */ Symbol.for("react.portal"), d = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), h = /* @__PURE__ */ Symbol.for("react.profiler"), p = /* @__PURE__ */ Symbol.for("react.consumer"), O = /* @__PURE__ */ Symbol.for("react.context"), C = /* @__PURE__ */ Symbol.for("react.forward_ref"), x = /* @__PURE__ */ Symbol.for("react.suspense"), D = /* @__PURE__ */ Symbol.for("react.memo"), A = /* @__PURE__ */ Symbol.for("react.lazy"), g = /* @__PURE__ */ Symbol.for("react.activity"), N = /* @__PURE__ */ Symbol.for("react.view_transition"), H = Symbol.iterator;
  function U(v) {
    return v === null || typeof v != "object" ? null : (v = H && v[H] || v["@@iterator"], typeof v == "function" ? v : null);
  }
  var q = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, k = Object.assign, z = {};
  function X(v, L, le) {
    this.props = v, this.context = L, this.refs = z, this.updater = le || q;
  }
  X.prototype.isReactComponent = {}, X.prototype.setState = function(v, L) {
    if (typeof v != "object" && typeof v != "function" && v != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, v, L, "setState");
  }, X.prototype.forceUpdate = function(v) {
    this.updater.enqueueForceUpdate(this, v, "forceUpdate");
  };
  function P() {
  }
  P.prototype = X.prototype;
  function ue(v, L, le) {
    this.props = v, this.context = L, this.refs = z, this.updater = le || q;
  }
  var he = ue.prototype = new P();
  he.constructor = ue, k(he, X.prototype), he.isPureReactComponent = !0;
  var J = Array.isArray;
  function F() {
  }
  var me = { H: null, A: null, T: null, S: null }, Z = Object.prototype.hasOwnProperty;
  function ce(v, L, le) {
    var de = le.ref;
    return {
      $$typeof: c,
      type: v,
      key: L,
      ref: de !== void 0 ? de : null,
      props: le
    };
  }
  function V(v, L) {
    return ce(v.type, L, v.props);
  }
  function $(v) {
    return typeof v == "object" && v !== null && v.$$typeof === c;
  }
  function ae(v) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + v.replace(/[=:]/g, function(le) {
      return L[le];
    });
  }
  var I = /\/+/g;
  function Q(v, L) {
    return typeof v == "object" && v !== null && v.key != null ? ae("" + v.key) : L.toString(36);
  }
  function R(v) {
    switch (v.status) {
      case "fulfilled":
        return v.value;
      case "rejected":
        throw v.reason;
      default:
        switch (typeof v.status == "string" ? v.then(F, F) : (v.status = "pending", v.then(
          function(L) {
            v.status === "pending" && (v.status = "fulfilled", v.value = L);
          },
          function(L) {
            v.status === "pending" && (v.status = "rejected", v.reason = L);
          }
        )), v.status) {
          case "fulfilled":
            return v.value;
          case "rejected":
            throw v.reason;
        }
    }
    throw v;
  }
  function G(v, L, le, de, Se) {
    var Ae = typeof v;
    (Ae === "undefined" || Ae === "boolean") && (v = null);
    var Ne = !1;
    if (v === null) Ne = !0;
    else
      switch (Ae) {
        case "bigint":
        case "string":
        case "number":
          Ne = !0;
          break;
        case "object":
          switch (v.$$typeof) {
            case c:
            case f:
              Ne = !0;
              break;
            case A:
              return Ne = v._init, G(
                Ne(v._payload),
                L,
                le,
                de,
                Se
              );
          }
      }
    if (Ne)
      return Se = Se(v), Ne = de === "" ? "." + Q(v, 0) : de, J(Se) ? (le = "", Ne != null && (le = Ne.replace(I, "$&/") + "/"), G(Se, L, le, "", function(oe) {
        return oe;
      })) : Se != null && ($(Se) && (Se = V(
        Se,
        le + (Se.key == null || v && v.key === Se.key ? "" : ("" + Se.key).replace(
          I,
          "$&/"
        ) + "/") + Ne
      )), L.push(Se)), 1;
    Ne = 0;
    var re = de === "" ? "." : de + ":";
    if (J(v))
      for (var ge = 0; ge < v.length; ge++)
        de = v[ge], Ae = re + Q(de, ge), Ne += G(
          de,
          L,
          le,
          Ae,
          Se
        );
    else if (ge = U(v), typeof ge == "function")
      for (v = ge.call(v), ge = 0; !(de = v.next()).done; )
        de = de.value, Ae = re + Q(de, ge++), Ne += G(
          de,
          L,
          le,
          Ae,
          Se
        );
    else if (Ae === "object") {
      if (typeof v.then == "function")
        return G(
          R(v),
          L,
          le,
          de,
          Se
        );
      throw L = String(v), Error(
        "Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(v).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ne;
  }
  function K(v, L, le) {
    if (v == null) return v;
    var de = [], Se = 0;
    return G(v, de, "", "", function(Ae) {
      return L.call(le, Ae, Se++);
    }), de;
  }
  function ne(v) {
    if (v._status === -1) {
      var L = v._result, le = L();
      le.then(
        function(de) {
          (v._status === 0 || v._status === -1) && (v._status = 1, v._result = de, le.status === void 0 && (le.status = "fulfilled", le.value = de));
        },
        function(de) {
          (v._status === 0 || v._status === -1) && (v._status = 2, v._result = de, le.status === void 0 && (le.status = "rejected", le.reason = de));
        }
      ), v._status === -1 && (v._status = 0, v._result = le);
    }
    if (v._status === 1) return v._result.default;
    throw v._result;
  }
  var ee = typeof reportError == "function" ? reportError : function(v) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var L = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof v == "object" && v !== null && typeof v.message == "string" ? String(v.message) : String(v),
        error: v
      });
      if (!window.dispatchEvent(L)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", v);
      return;
    }
    console.error(v);
  };
  function E(v) {
    var L = me.T, le = {};
    le.types = L !== null ? L.types : null, me.T = le;
    try {
      var de = v(), Se = me.S;
      Se !== null && Se(le, de), typeof de == "object" && de !== null && typeof de.then == "function" && de.then(F, ee);
    } catch (Ae) {
      ee(Ae);
    } finally {
      L !== null && le.types !== null && (L.types = le.types), me.T = L;
    }
  }
  function W(v) {
    var L = me.T;
    if (L !== null) {
      var le = L.types;
      le === null ? L.types = [v] : le.indexOf(v) === -1 && le.push(v);
    } else E(W.bind(null, v));
  }
  var ie = {
    map: K,
    forEach: function(v, L, le) {
      K(
        v,
        function() {
          L.apply(this, arguments);
        },
        le
      );
    },
    count: function(v) {
      var L = 0;
      return K(v, function() {
        L++;
      }), L;
    },
    toArray: function(v) {
      return K(v, function(L) {
        return L;
      }) || [];
    },
    only: function(v) {
      if (!$(v))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return v;
    }
  };
  return ye.Activity = g, ye.Children = ie, ye.Component = X, ye.Fragment = d, ye.Profiler = h, ye.PureComponent = ue, ye.StrictMode = r, ye.Suspense = x, ye.ViewTransition = N, ye.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = me, ye.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(v) {
      return me.H.useMemoCache(v);
    }
  }, ye.addTransitionType = W, ye.cache = function(v) {
    return function() {
      return v.apply(null, arguments);
    };
  }, ye.cacheSignal = function() {
    return null;
  }, ye.cloneElement = function(v, L, le) {
    if (v == null)
      throw Error(
        "The argument must be a React element, but you passed " + v + "."
      );
    var de = k({}, v.props), Se = v.key;
    if (L != null)
      for (Ae in L.key !== void 0 && (Se = "" + L.key), L)
        !Z.call(L, Ae) || Ae === "key" || Ae === "__self" || Ae === "__source" || Ae === "ref" && L.ref === void 0 || (de[Ae] = L[Ae]);
    var Ae = arguments.length - 2;
    if (Ae === 1) de.children = le;
    else if (1 < Ae) {
      for (var Ne = Array(Ae), re = 0; re < Ae; re++)
        Ne[re] = arguments[re + 2];
      de.children = Ne;
    }
    return ce(v.type, Se, de);
  }, ye.createContext = function(v) {
    return v = {
      $$typeof: O,
      _currentValue: v,
      _currentValue2: v,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, v.Provider = v, v.Consumer = {
      $$typeof: p,
      _context: v
    }, v;
  }, ye.createElement = function(v, L, le) {
    var de, Se = {}, Ae = null;
    if (L != null)
      for (de in L.key !== void 0 && (Ae = "" + L.key), L)
        Z.call(L, de) && de !== "key" && de !== "__self" && de !== "__source" && (Se[de] = L[de]);
    var Ne = arguments.length - 2;
    if (Ne === 1) Se.children = le;
    else if (1 < Ne) {
      for (var re = Array(Ne), ge = 0; ge < Ne; ge++)
        re[ge] = arguments[ge + 2];
      Se.children = re;
    }
    if (v && v.defaultProps)
      for (de in Ne = v.defaultProps, Ne)
        Se[de] === void 0 && (Se[de] = Ne[de]);
    return ce(v, Ae, Se);
  }, ye.createRef = function() {
    return { current: null };
  }, ye.forwardRef = function(v) {
    return { $$typeof: C, render: v };
  }, ye.isValidElement = $, ye.lazy = function(v) {
    return {
      $$typeof: A,
      _payload: { _status: -1, _result: v },
      _init: ne
    };
  }, ye.memo = function(v, L) {
    return {
      $$typeof: D,
      type: v,
      compare: L === void 0 ? null : L
    };
  }, ye.startTransition = E, ye.unstable_useCacheRefresh = function() {
    return me.H.useCacheRefresh();
  }, ye.use = function(v) {
    return me.H.use(v);
  }, ye.useActionState = function(v, L, le) {
    return me.H.useActionState(v, L, le);
  }, ye.useCallback = function(v, L) {
    return me.H.useCallback(v, L);
  }, ye.useContext = function(v) {
    return me.H.useContext(v);
  }, ye.useDebugValue = function() {
  }, ye.useDeferredValue = function(v, L) {
    return me.H.useDeferredValue(v, L);
  }, ye.useEffect = function(v, L) {
    return me.H.useEffect(v, L);
  }, ye.useEffectEvent = function(v) {
    return me.H.useEffectEvent(v);
  }, ye.useId = function() {
    return me.H.useId();
  }, ye.useImperativeHandle = function(v, L, le) {
    return me.H.useImperativeHandle(v, L, le);
  }, ye.useInsertionEffect = function(v, L) {
    return me.H.useInsertionEffect(v, L);
  }, ye.useLayoutEffect = function(v, L) {
    return me.H.useLayoutEffect(v, L);
  }, ye.useMemo = function(v, L) {
    return me.H.useMemo(v, L);
  }, ye.useOptimistic = function(v, L) {
    return me.H.useOptimistic(v, L);
  }, ye.useReducer = function(v, L, le) {
    return me.H.useReducer(v, L, le);
  }, ye.useRef = function(v) {
    return me.H.useRef(v);
  }, ye.useState = function(v) {
    return me.H.useState(v);
  }, ye.useSyncExternalStore = function(v, L, le) {
    return me.H.useSyncExternalStore(
      v,
      L,
      le
    );
  }, ye.useTransition = function() {
    return me.H.useTransition();
  }, ye.version = "19.3.1", ye;
}
var Gm;
function so() {
  return Gm || (Gm = 1, Kr.exports = Bp()), Kr.exports;
}
var _ = so(), Jr = { exports: {} }, bi = {}, Fr = { exports: {} }, Wr = {};
var Qm;
function Yp() {
  return Qm || (Qm = 1, (function(c) {
    function f(R, G) {
      var K = R.length;
      R.push(G);
      e: for (; 0 < K; ) {
        var ne = K - 1 >>> 1, ee = R[ne];
        if (0 < h(ee, G))
          R[ne] = G, R[K] = ee, K = ne;
        else break e;
      }
    }
    function d(R) {
      return R.length === 0 ? null : R[0];
    }
    function r(R) {
      if (R.length === 0) return null;
      var G = R[0], K = R.pop();
      if (K !== G) {
        R[0] = K;
        e: for (var ne = 0, ee = R.length, E = ee >>> 1; ne < E; ) {
          var W = 2 * (ne + 1) - 1, ie = R[W], v = W + 1, L = R[v];
          if (0 > h(ie, K))
            v < ee && 0 > h(L, ie) ? (R[ne] = L, R[v] = K, ne = v) : (R[ne] = ie, R[W] = K, ne = W);
          else if (v < ee && 0 > h(L, K))
            R[ne] = L, R[v] = K, ne = v;
          else break e;
        }
      }
      return G;
    }
    function h(R, G) {
      var K = R.sortIndex - G.sortIndex;
      return K !== 0 ? K : R.id - G.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var p = performance;
      c.unstable_now = function() {
        return p.now();
      };
    } else {
      var O = Date, C = O.now();
      c.unstable_now = function() {
        return O.now() - C;
      };
    }
    var x = [], D = [], A = 1, g = null, N = 3, H = !1, U = !1, q = !1, k = !1, z = typeof setTimeout == "function" ? setTimeout : null, X = typeof clearTimeout == "function" ? clearTimeout : null, P = typeof setImmediate < "u" ? setImmediate : null;
    function ue(R) {
      for (var G = d(D); G !== null; ) {
        if (G.callback === null) r(D);
        else if (G.startTime <= R)
          r(D), G.sortIndex = G.expirationTime, f(x, G);
        else break;
        G = d(D);
      }
    }
    function he(R) {
      if (q = !1, ue(R), !U)
        if (d(x) !== null)
          U = !0, J || (J = !0, $());
        else {
          var G = d(D);
          G !== null && Q(he, G.startTime - R);
        }
    }
    var J = !1, F = -1, me = 5, Z = -1;
    function ce() {
      return k ? !0 : !(c.unstable_now() - Z < me);
    }
    function V() {
      if (k = !1, J) {
        var R = c.unstable_now();
        Z = R;
        var G = !0;
        try {
          e: {
            U = !1, q && (q = !1, X(F), F = -1), H = !0;
            var K = N;
            try {
              t: {
                for (ue(R), g = d(x); g !== null && !(g.expirationTime > R && ce()); ) {
                  var ne = g.callback;
                  if (typeof ne == "function") {
                    g.callback = null, N = g.priorityLevel;
                    var ee = ne(
                      g.expirationTime <= R
                    );
                    if (R = c.unstable_now(), typeof ee == "function") {
                      g.callback = ee, ue(R), G = !0;
                      break t;
                    }
                    g === d(x) && r(x), ue(R);
                  } else r(x);
                  g = d(x);
                }
                if (g !== null) G = !0;
                else {
                  var E = d(D);
                  E !== null && Q(
                    he,
                    E.startTime - R
                  ), G = !1;
                }
              }
              break e;
            } finally {
              g = null, N = K, H = !1;
            }
            G = void 0;
          }
        } finally {
          G ? $() : J = !1;
        }
      }
    }
    var $;
    if (typeof P == "function")
      $ = function() {
        P(V);
      };
    else if (typeof MessageChannel < "u") {
      var ae = new MessageChannel(), I = ae.port2;
      ae.port1.onmessage = V, $ = function() {
        I.postMessage(null);
      };
    } else
      $ = function() {
        z(V, 0);
      };
    function Q(R, G) {
      F = z(function() {
        R(c.unstable_now());
      }, G);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(R) {
      R.callback = null;
    }, c.unstable_forceFrameRate = function(R) {
      0 > R || 125 < R ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : me = 0 < R ? Math.floor(1e3 / R) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return N;
    }, c.unstable_next = function(R) {
      switch (N) {
        case 1:
        case 2:
        case 3:
          var G = 3;
          break;
        default:
          G = N;
      }
      var K = N;
      N = G;
      try {
        return R();
      } finally {
        N = K;
      }
    }, c.unstable_requestPaint = function() {
      k = !0;
    }, c.unstable_runWithPriority = function(R, G) {
      switch (R) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          R = 3;
      }
      var K = N;
      N = R;
      try {
        return G();
      } finally {
        N = K;
      }
    }, c.unstable_scheduleCallback = function(R, G, K) {
      var ne = c.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? ne + K : ne) : K = ne, R) {
        case 1:
          var ee = -1;
          break;
        case 2:
          ee = 250;
          break;
        case 5:
          ee = 1073741823;
          break;
        case 4:
          ee = 1e4;
          break;
        default:
          ee = 5e3;
      }
      return ee = K + ee, R = {
        id: A++,
        callback: G,
        priorityLevel: R,
        startTime: K,
        expirationTime: ee,
        sortIndex: -1
      }, K > ne ? (R.sortIndex = K, f(D, R), d(x) === null && R === d(D) && (q ? (X(F), F = -1) : q = !0, Q(he, K - ne))) : (R.sortIndex = ee, f(x, R), U || H || (U = !0, J || (J = !0, $()))), R;
    }, c.unstable_shouldYield = ce, c.unstable_wrapCallback = function(R) {
      var G = N;
      return function() {
        var K = N;
        N = G;
        try {
          return R.apply(this, arguments);
        } finally {
          N = K;
        }
      };
    };
  })(Wr)), Wr;
}
var Xm;
function qp() {
  return Xm || (Xm = 1, Fr.exports = Yp()), Fr.exports;
}
var $r = { exports: {} }, rt = {};
var Vm;
function Gp() {
  if (Vm) return rt;
  Vm = 1;
  var c = so();
  function f(A) {
    var g = "https://react.dev/errors/" + A;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var N = 2; N < arguments.length; N++)
        g += "&args[]=" + encodeURIComponent(arguments[N]);
    }
    return "Minified React error #" + A + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d() {
  }
  var r = {
    d: {
      f: d,
      r: function() {
        throw Error(f(522));
      },
      D: d,
      C: d,
      L: d,
      m: d,
      X: d,
      S: d,
      M: d
    },
    p: 0,
    findDOMNode: null
  }, h = /* @__PURE__ */ Symbol.for("react.portal"), p = /* @__PURE__ */ Symbol.for("react.recoverable"), O = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function C(A, g, N) {
    var H = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: h,
      key: H == null ? null : H === O ? O : "" + H,
      children: A,
      containerInfo: g,
      implementation: N
    };
  }
  var x = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function D(A, g) {
    if (A === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return rt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, rt.browser = function(A) {
    return { $$typeof: p, _reason: A };
  }, rt.createPortal = function(A, g) {
    var N = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(f(299));
    return C(A, g, null, N);
  }, rt.flushSync = function(A) {
    var g = x.T, N = r.p;
    try {
      if (x.T = null, r.p = 2, A) return A();
    } finally {
      x.T = g, r.p = N, r.d.f();
    }
  }, rt.preconnect = function(A, g) {
    typeof A == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, r.d.C(A, g));
  }, rt.prefetchDNS = function(A) {
    typeof A == "string" && r.d.D(A);
  }, rt.preinit = function(A, g) {
    if (typeof A == "string" && g && typeof g.as == "string") {
      var N = g.as, H = D(N, g.crossOrigin), U = typeof g.integrity == "string" ? g.integrity : void 0, q = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      N === "style" ? r.d.S(
        A,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: H,
          integrity: U,
          fetchPriority: q
        }
      ) : N === "script" && r.d.X(A, {
        crossOrigin: H,
        integrity: U,
        fetchPriority: q,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, rt.preinitModule = function(A, g) {
    if (typeof A == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var N = D(
            g.as,
            g.crossOrigin
          );
          r.d.M(A, {
            crossOrigin: N,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
          });
        }
      } else g == null && r.d.M(A);
  }, rt.preload = function(A, g) {
    if (typeof A == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var N = g.as, H = D(N, g.crossOrigin);
      r.d.L(A, N, {
        crossOrigin: H,
        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0,
        type: typeof g.type == "string" ? g.type : void 0,
        fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
        referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
        imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
        imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
        media: typeof g.media == "string" ? g.media : void 0
      });
    }
  }, rt.preloadModule = function(A, g) {
    if (typeof A == "string")
      if (g) {
        var N = D(g.as, g.crossOrigin);
        r.d.m(A, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: N,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
        });
      } else r.d.m(A);
  }, rt.requestFormReset = function(A) {
    r.d.r(A);
  }, rt.unstable_batchedUpdates = function(A, g) {
    return A(g);
  }, rt.useFormState = function(A, g, N) {
    return x.H.useFormState(A, g, N);
  }, rt.useFormStatus = function() {
    return x.H.useHostTransitionStatus();
  }, rt.version = "19.3.1", rt;
}
var km;
function dv() {
  if (km) return $r.exports;
  km = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (f) {
        console.error(f);
      }
  }
  return c(), $r.exports = Gp(), $r.exports;
}
var Zm;
function Qp() {
  if (Zm) return bi;
  Zm = 1;
  var c = qp(), f = so(), d = dv();
  function r(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function h(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function p(e) {
    for (var t = e, l = t; l && !l.alternate; )
      t = l, (t.flags & 4098) !== 0 && (e = t.return), l = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function O(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function C(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function x(e) {
    if (p(e) !== e)
      throw Error(r(188));
  }
  function D(e) {
    var t = e.alternate;
    if (!t) {
      if (t = p(e), t === null) throw Error(r(188));
      return t !== e ? null : e;
    }
    for (var l = e, a = t; ; ) {
      var n = l.return;
      if (n === null) break;
      var i = n.alternate;
      if (i === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === i.child) {
        for (i = n.child; i; ) {
          if (i === l) return x(n), e;
          if (i === a) return x(n), t;
          i = i.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== a.return) l = n, a = i;
      else {
        for (var s = !1, o = n.child; o; ) {
          if (o === l) {
            s = !0, l = n, a = i;
            break;
          }
          if (o === a) {
            s = !0, a = n, l = i;
            break;
          }
          o = o.sibling;
        }
        if (!s) {
          for (o = i.child; o; ) {
            if (o === l) {
              s = !0, l = i, a = n;
              break;
            }
            if (o === a) {
              s = !0, a = i, l = n;
              break;
            }
            o = o.sibling;
          }
          if (!s) throw Error(r(189));
        }
      }
      if (l.alternate !== a) throw Error(r(190));
    }
    if (l.tag !== 3) throw Error(r(188));
    return l.stateNode.current === l ? e : t;
  }
  function A(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = A(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function g(e, t, l, a, n, i) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, a, n, i) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && g(
        e.child,
        t,
        l,
        a,
        n,
        i
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function N(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function H(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function U(e) {
    var t = [null, null], l = N(e);
    return l === null || q(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function q(e, t, l, a) {
    for (; l !== null; ) {
      if (l === t) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && q(
        e,
        t,
        l.child,
        a
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function k(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var z = null, X = null;
  function P(e, t, l) {
    return e === l ? !0 : e === t ? (z = e, !0) : !1;
  }
  function ue(e, t, l) {
    return e === l ? (X = e, !1) : e === t ? (X !== null && (z = e), !0) : !1;
  }
  function he(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function J(e, t, l) {
    for (var a = 0, n = e; n; n = l(n)) a++;
    n = 0;
    for (var i = t; i; i = l(i)) n++;
    for (; 0 < a - n; ) e = l(e), a--;
    for (; 0 < n - a; ) t = l(t), n--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = l(e), t = l(t);
    }
    return null;
  }
  var F = Object.assign, me = /* @__PURE__ */ Symbol.for("react.element"), Z = /* @__PURE__ */ Symbol.for("react.transitional.element"), ce = /* @__PURE__ */ Symbol.for("react.portal"), V = /* @__PURE__ */ Symbol.for("react.fragment"), $ = /* @__PURE__ */ Symbol.for("react.strict_mode"), ae = /* @__PURE__ */ Symbol.for("react.profiler"), I = /* @__PURE__ */ Symbol.for("react.consumer"), Q = /* @__PURE__ */ Symbol.for("react.context"), R = /* @__PURE__ */ Symbol.for("react.forward_ref"), G = /* @__PURE__ */ Symbol.for("react.suspense"), K = /* @__PURE__ */ Symbol.for("react.suspense_list"), ne = /* @__PURE__ */ Symbol.for("react.memo"), ee = /* @__PURE__ */ Symbol.for("react.lazy"), E = /* @__PURE__ */ Symbol.for("react.activity"), W = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), ie = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), v = /* @__PURE__ */ Symbol.for("react.view_transition"), L = /* @__PURE__ */ Symbol.for("react.recoverable"), le = Symbol.iterator;
  function de(e) {
    return e === null || typeof e != "object" ? null : (e = le && e[le] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Se = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Ae(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Se ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case V:
        return "Fragment";
      case ae:
        return "Profiler";
      case $:
        return "StrictMode";
      case G:
        return "Suspense";
      case K:
        return "SuspenseList";
      case E:
        return "Activity";
      case v:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ce:
          return "Portal";
        case Q:
          return e.displayName || "Context";
        case I:
          return (e._context.displayName || "Context") + ".Consumer";
        case R:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ne:
          return t = e.displayName || null, t !== null ? t : Ae(e.type) || "Memo";
        case ee:
          t = e._payload, e = e._init;
          try {
            return Ae(e(t));
          } catch {
          }
      }
    return null;
  }
  var Ne = Array.isArray, re = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ge = d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, oe = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Qe = [], ot = -1;
  function _t(e) {
    return { current: e };
  }
  function Xe(e) {
    0 > ot || (e.current = Qe[ot], Qe[ot] = null, ot--);
  }
  function Be(e, t) {
    ot++, Qe[ot] = e.current, e.current = t;
  }
  var Ft = _t(null), En = _t(null), Tl = _t(null), Oi = _t(null);
  function Mi(e, t) {
    switch (Be(Tl, t), Be(En, e), Be(Ft, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Zh(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Zh(t), e = Kh(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    Xe(Ft), Be(Ft, e);
  }
  function Aa() {
    Xe(Ft), Xe(En), Xe(Tl);
  }
  function fs(e) {
    var t = e.memoizedState;
    t !== null && (gn._currentValue = t.memoizedState, Be(Oi, e)), t = Ft.current;
    var l = Kh(t, e.type);
    t !== l && (Be(En, e), Be(Ft, l));
  }
  function Ai(e) {
    En.current === e && (Xe(Ft), Xe(En)), Oi.current === e && (Xe(Oi), gn._currentValue = oe);
  }
  var ds, fo;
  function Ol(e) {
    if (ds === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        ds = t && t[1] || "", fo = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ds + e + fo;
  }
  var hs = !1;
  function ms(e, t) {
    if (!e || hs) return "";
    hs = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var Y = function() {
                throw Error();
              };
              if (Object.defineProperty(Y.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(Y, []);
                } catch (te) {
                  var b = te;
                }
                Reflect.construct(e, [], Y);
              } else {
                try {
                  Y.call();
                } catch (te) {
                  b = te;
                }
                Y = !1;
                try {
                  var M = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), Y = !0, new e();
                } finally {
                  Y && (M !== void 0 ? Object.defineProperty(e.prototype, "props", M) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (te) {
                b = te;
              }
              (Y = e()) && typeof Y.catch == "function" && Y.catch(function() {
              });
            }
          } catch (te) {
            if (te && b && typeof te.stack == "string")
              return [te.stack, b.stack];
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
      var i = a.DetermineComponentFrameRoot(), s = i[0], o = i[1];
      if (s && o) {
        var m = s.split(`
`), j = o.split(`
`);
        for (n = a = 0; a < m.length && !m[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < j.length && !j[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === m.length || n === j.length)
          for (a = m.length - 1, n = j.length - 1; 1 <= a && 0 <= n && m[a] !== j[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (m[a] !== j[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || m[a] !== j[n]) {
                  var w = `
` + m[a].replace(" at new ", " at ");
                  return e.displayName && w.includes("<anonymous>") && (w = w.replace("<anonymous>", e.displayName)), w;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      hs = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? Ol(l) : "";
  }
  function Bv(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Ol(e.type);
      case 16:
        return Ol("Lazy");
      case 13:
        return e.child !== t && t !== null ? Ol("Suspense Fallback") : Ol("Suspense");
      case 19:
        return Ol("SuspenseList");
      case 0:
      case 15:
        return ms(e.type, !1);
      case 11:
        return ms(e.type.render, !1);
      case 1:
        return ms(e.type, !0);
      case 31:
        return Ol("Activity");
      case 30:
        return Ol("ViewTransition");
      default:
        return "";
    }
  }
  function ho(e) {
    try {
      var t = "", l = null;
      do
        t += Bv(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var vs = Object.prototype.hasOwnProperty, gs = c.unstable_scheduleCallback, ps = c.unstable_cancelCallback, Yv = c.unstable_shouldYield, qv = c.unstable_requestPaint, jt = c.unstable_now, Gv = c.unstable_getCurrentPriorityLevel, mo = c.unstable_ImmediatePriority, vo = c.unstable_UserBlockingPriority, wi = c.unstable_NormalPriority, Qv = c.unstable_LowPriority, go = c.unstable_IdlePriority, Xv = c.log, Vv = c.unstable_setDisableYieldValue, Tn = null, Nt = null;
  function Ml(e) {
    if (typeof Xv == "function" && Vv(e), Nt && typeof Nt.setStrictMode == "function")
      try {
        Nt.setStrictMode(Tn, e);
      } catch {
      }
  }
  var Et = Math.clz32 ? Math.clz32 : Kv, kv = Math.log, Zv = Math.LN2;
  function Kv(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (kv(e) / Zv | 0) | 0;
  }
  var Ci = 256, zi = 262144, Di = 4194304;
  function ta(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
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
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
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
        return e;
    }
  }
  function _i(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0, i = e.suspendedLanes, s = e.pingedLanes;
    e = e.warmLanes;
    var o = a & 134217727;
    return o !== 0 ? (a = o & ~i, a !== 0 ? n = ta(a) : (s &= o, s !== 0 ? n = ta(s) : l || (l = o & ~e, l !== 0 && (n = ta(l))))) : (o = a & ~i, o !== 0 ? n = ta(o) : s !== 0 ? n = ta(s) : l || (l = a & ~e, l !== 0 && (n = ta(l)))), n === 0 ? 0 : t !== 0 && t !== n && (t & i) === 0 && (i = n & -n, l = t & -t, i >= l || i === 32 && (l & 4194048) !== 0) ? t : n;
  }
  function On(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function po(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var a = 31 - Et(l), n = 1 << a;
        t |= e[a], l &= ~n;
      }
    return t;
  }
  function Jv(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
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
        return t + 5e3;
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
  function yo() {
    var e = Di;
    return Di <<= 1, (Di & 62914560) === 0 && (Di = 4194304), e;
  }
  function ys(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Mn(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Fv(e, t, l, a, n, i) {
    var s = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var o = e.entanglements, m = e.expirationTimes, j = e.hiddenUpdates;
    for (l = s & ~l; 0 < l; ) {
      var w = 31 - Et(l), Y = 1 << w;
      o[w] = 0, m[w] = -1;
      var b = j[w];
      if (b !== null)
        for (j[w] = null, w = 0; w < b.length; w++) {
          var M = b[w];
          M !== null && (M.lane &= -536870913);
        }
      l &= ~Y;
    }
    a !== 0 && bo(e, a, 0), i !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(s & ~t));
  }
  function bo(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Et(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function xo(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - Et(l), n = 1 << a;
      n & t | e[a] & t && (e[a] |= t), l &= ~n;
    }
  }
  function So(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : bs(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function bs(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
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
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function xs(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function jo() {
    var e = ge.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Cm(e.type));
  }
  function No(e, t) {
    var l = ge.p;
    try {
      return ge.p = e, t();
    } finally {
      ge.p = l;
    }
  }
  var cl = Math.random().toString(36).slice(2), at = "__reactFiber$" + cl, gt = "__reactProps$" + cl, wa = "__reactContainer$" + cl, Eo = "__reactEvents$" + cl, Wv = "__reactListeners$" + cl, $v = "__reactHandles$" + cl, To = "__reactResources$" + cl, An = "__reactMarker$" + cl, Ri = "__reactLoad$" + cl;
  function Ui(e) {
    delete e[at], delete e[gt], delete e[Wv], delete e[$v];
  }
  function la(e) {
    var t;
    if (t = e[at]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[wa] || l[at]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = om(e); e !== null; ) {
            if (l = e[at]) return l;
            e = om(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function Ca(e) {
    if (e = e[at] || e[wa]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function wn(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function za(e) {
    var t = e[To];
    return t || (t = e[To] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Pe(e) {
    e[An] = !0;
  }
  function Oo(e) {
    e[Ri] = void 0;
  }
  var Mo = /* @__PURE__ */ new Set(), Ao = {};
  function aa(e, t) {
    Da(e, t), Da(e + "Capture", t);
  }
  function Da(e, t) {
    for (Ao[e] = t, e = 0; e < t.length; e++)
      Mo.add(t[e]);
  }
  var Iv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), wo = {}, Co = {};
  function Pv(e) {
    return vs.call(Co, e) ? !0 : vs.call(wo, e) ? !1 : Iv.test(e) ? Co[e] = !0 : (wo[e] = !0, !1);
  }
  var Ce = !1;
  function zo() {
    var e = Ce;
    return Ce = !1, e;
  }
  function Hi(e, t, l) {
    if (Pv(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, l);
      }
  }
  function Li(e, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, l);
    }
  }
  function rl(e, t, l, a) {
    if (a === null) e.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, a);
    }
  }
  function Tt(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Do(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function eg(e, t, l) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, i = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(s) {
          l = "" + s, i.call(this, s);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(s) {
          l = "" + s;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Ss(e) {
    if (!e._valueTracker) {
      var t = Do(e) ? "checked" : "value";
      e._valueTracker = eg(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function _o(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), a = "";
    return e && (a = Do(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== l ? (t.setValue(e), !0) : !1;
  }
  var tg = /[\n"\\]/g;
  function Rt(e) {
    return e.replace(
      tg,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function js(e, t, l, a, n, i, s, o) {
    e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), t != null ? s === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Tt(t)) : e.value !== "" + Tt(t) && (e.value = "" + Tt(t)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), t != null ? s === "number" && e.value == t ? Ns(e, Tt(e.value)) : Ns(e, Tt(t)) : l != null ? Ns(e, Tt(l)) : a != null && e.removeAttribute("value"), n == null && i != null && (e.defaultChecked = !!i), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.name = "" + Tt(o) : e.removeAttribute("name");
  }
  function Ro(e, t, l, a, n, i, s, o) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.type = i), t != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || t != null)) {
        Ss(e);
        return;
      }
      l = l != null ? "" + Tt(l) : "", t = t != null ? "" + Tt(t) : l, o || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = o ? e.checked : !!a, e.defaultChecked = !!a, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), Ss(e);
  }
  function Ns(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function _a(e, t, l, a) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < l.length; n++)
        t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        n = t.hasOwnProperty("$" + e[l].value), e[l].selected !== n && (e[l].selected = n), n && a && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + Tt(l), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === l) {
          e[n].selected = !0, a && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Uo(e, t, l) {
    if (t != null && (t = "" + Tt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Tt(l) : "";
  }
  function Ho(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(r(92));
        if (Ne(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = Tt(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), Ss(e);
  }
  function Ra(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var lg = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Lo(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || lg.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function Bo(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Ce = !0);
      for (var n in t)
        a = t[n], t.hasOwnProperty(n) && l[n] !== a && (Lo(e, n, a), Ce = !0);
    } else
      for (var i in t)
        t.hasOwnProperty(i) && Lo(e, i, t[i]);
  }
  function Es(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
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
  var ag = /* @__PURE__ */ new Map([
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
  ]), ng = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Bi(e) {
    return ng.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Wt() {
  }
  var Ts = null;
  function Os(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ua = null, Ha = null;
  function Yo(e) {
    var t = Ca(e);
    if (t && (e = t.stateNode)) {
      var l = e[gt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (js(
            e,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), t = l.name, l.type === "radio" && t != null) {
            for (l = e; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + Rt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[gt] || null;
                if (!n) throw Error(r(90));
                js(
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
            for (t = 0; t < l.length; t++)
              a = l[t], a.form === e.form && _o(a);
          }
          break e;
        case "textarea":
          Uo(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && _a(e, !!l.multiple, t, !1);
      }
    }
  }
  var Ms = !1;
  function qo(e, t, l) {
    if (Ms) return e(t, l);
    Ms = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Ms = !1, (Ua !== null || Ha !== null) && (Bu(), Ua && (t = Ua, e = Ha, Ha = Ua = null, Yo(t), e)))
        for (t = 0; t < e.length; t++) Yo(e[t]);
    }
  }
  function Cn(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[gt] || null;
    if (a === null) return null;
    l = a[t];
    e: switch (t) {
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
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (l && typeof l != "function")
      throw Error(
        r(231, t, typeof l)
      );
    return l;
  }
  var ol = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), As = !1;
  if (ol)
    try {
      var zn = {};
      Object.defineProperty(zn, "passive", {
        get: function() {
          As = !0;
        }
      }), window.addEventListener("test", zn, zn), window.removeEventListener("test", zn, zn);
    } catch {
      As = !1;
    }
  var Al = null, ws = null, Yi = null;
  function Go() {
    if (Yi) return Yi;
    var e, t = ws, l = t.length, a, n = "value" in Al ? Al.value : Al.textContent, i = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++) ;
    var s = l - e;
    for (a = 1; a <= s && t[l - a] === n[i - a]; a++) ;
    return Yi = n.slice(e, 1 < a ? 1 - a : void 0);
  }
  function qi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Gi() {
    return !0;
  }
  function Qo() {
    return !1;
  }
  function dt(e) {
    function t(l, a, n, i, s) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = i, this.target = s, this.currentTarget = null;
      for (var o in e)
        e.hasOwnProperty(o) && (l = e[o], this[o] = l ? l(i) : i[o]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Gi : Qo, this.isPropagationStopped = Qo, this;
    }
    return F(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Gi);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Gi);
      },
      persist: function() {
      },
      isPersistent: Gi
    }), t;
  }
  var wl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Qi = dt(wl), Dn = F({}, wl, { view: 0, detail: 0 }), ig = dt(Dn), Cs, zs, _n, Xi = F({}, Dn, {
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
    getModifierState: _s,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== _n && (_n && e.type === "mousemove" ? (Cs = e.screenX - _n.screenX, zs = e.screenY - _n.screenY) : zs = Cs = 0, _n = e), Cs);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : zs;
    }
  }), Xo = dt(Xi), ug = F({}, Xi, { dataTransfer: 0 }), sg = dt(ug), cg = F({}, Dn, { relatedTarget: 0 }), Ds = dt(cg), rg = F({}, wl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), og = dt(rg), fg = F({}, wl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), dg = dt(fg), hg = F({}, wl, { data: 0 }), Vo = dt(hg), mg = {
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
  }, vg = {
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
  }, gg = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function pg(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = gg[e]) ? !!t[e] : !1;
  }
  function _s() {
    return pg;
  }
  var yg = F({}, Dn, {
    key: function(e) {
      if (e.key) {
        var t = mg[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = qi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? vg[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: _s,
    charCode: function(e) {
      return e.type === "keypress" ? qi(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? qi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), bg = dt(yg), xg = F({}, Xi, {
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
  }), ko = dt(xg), Sg = F({}, wl, { submitter: 0 }), jg = dt(Sg), Ng = F({}, Dn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: _s
  }), Eg = dt(Ng), Tg = F({}, wl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Og = dt(Tg), Mg = F({}, Xi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Ag = dt(Mg), wg = F({}, wl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Cg = dt(wg), zg = [9, 13, 27, 32], Rs = ol && "CompositionEvent" in window, Rn = null;
  ol && "documentMode" in document && (Rn = document.documentMode);
  var Dg = ol && "TextEvent" in window && !Rn, Zo = ol && (!Rs || Rn && 8 < Rn && 11 >= Rn), Ko = " ", Jo = !1;
  function Fo(e, t) {
    switch (e) {
      case "keyup":
        return zg.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Wo(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var La = !1;
  function _g(e, t) {
    switch (e) {
      case "compositionend":
        return Wo(t);
      case "keypress":
        return t.which !== 32 ? null : (Jo = !0, Ko);
      case "textInput":
        return e = t.data, e === Ko && Jo ? null : e;
      default:
        return null;
    }
  }
  function Rg(e, t) {
    if (La)
      return e === "compositionend" || !Rs && Fo(e, t) ? (e = Go(), Yi = ws = Al = null, La = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Zo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Ug = {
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
  function $o(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Ug[e.type] : t === "textarea";
  }
  function Io(e, t, l, a) {
    Ua ? Ha ? Ha.push(a) : Ha = [a] : Ua = a, t = Vu(t, "onChange"), 0 < t.length && (l = new Qi(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var Un = null, Hn = null;
  function Hg(e) {
    qh(e, 0);
  }
  function Vi(e) {
    var t = wn(e);
    if (_o(t)) return e;
  }
  function Po(e, t) {
    if (e === "change") return t;
  }
  var ef = !1;
  if (ol) {
    var Us;
    if (ol) {
      var Hs = "oninput" in document;
      if (!Hs) {
        var tf = document.createElement("div");
        tf.setAttribute("oninput", "return;"), Hs = typeof tf.oninput == "function";
      }
      Us = Hs;
    } else Us = !1;
    ef = Us && (!document.documentMode || 9 < document.documentMode);
  }
  function lf() {
    Un && (Un.detachEvent("onpropertychange", af), Hn = Un = null);
  }
  function af(e) {
    if (e.propertyName === "value" && Vi(Hn)) {
      var t = [];
      Io(
        t,
        Hn,
        e,
        Os(e)
      ), qo(Hg, t);
    }
  }
  function Lg(e, t, l) {
    e === "focusin" ? (lf(), Un = t, Hn = l, Un.attachEvent("onpropertychange", af)) : e === "focusout" && lf();
  }
  function Bg(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Vi(Hn);
  }
  function Yg(e, t) {
    if (e === "click") return Vi(t);
  }
  function qg(e, t) {
    if (e === "input" || e === "change")
      return Vi(t);
  }
  function Gg(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Ot = typeof Object.is == "function" ? Object.is : Gg;
  function Ln(e, t) {
    if (Ot(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!vs.call(t, n) || !Ot(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function Ls(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function nf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function uf(e, t) {
    var l = nf(e);
    e = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = e + l.textContent.length, e <= t && a >= t)
          return { node: l, offset: t - e };
        e = a;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = nf(l);
    }
  }
  function sf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? sf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function cf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Ls(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = Ls(e.document);
    }
    return t;
  }
  function Bs(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Qg = ol && "documentMode" in document && 11 >= document.documentMode, Ba = null, Ys = null, Bn = null, qs = !1;
  function rf(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    qs || Ba == null || Ba !== Ls(a) || (a = Ba, "selectionStart" in a && Bs(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Bn && Ln(Bn, a) || (Bn = a, a = Vu(Ys, "onSelect"), 0 < a.length && (t = new Qi(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }), t.target = Ba)));
  }
  function na(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var Ya = {
    animationend: na("Animation", "AnimationEnd"),
    animationiteration: na("Animation", "AnimationIteration"),
    animationstart: na("Animation", "AnimationStart"),
    transitionrun: na("Transition", "TransitionRun"),
    transitionstart: na("Transition", "TransitionStart"),
    transitioncancel: na("Transition", "TransitionCancel"),
    transitionend: na("Transition", "TransitionEnd")
  }, Gs = {}, of = {};
  ol && (of = document.createElement("div").style, "AnimationEvent" in window || (delete Ya.animationend.animation, delete Ya.animationiteration.animation, delete Ya.animationstart.animation), "TransitionEvent" in window || delete Ya.transitionend.transition);
  function ia(e) {
    if (Gs[e]) return Gs[e];
    if (!Ya[e]) return e;
    var t = Ya[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in of)
        return Gs[e] = t[l];
    return e;
  }
  var ff = ia("animationend"), df = ia("animationiteration"), hf = ia("animationstart"), Xg = ia("transitionrun"), Vg = ia("transitionstart"), kg = ia("transitioncancel"), mf = ia("transitionend"), vf = /* @__PURE__ */ new Map(), Qs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Qs.push("scrollEnd");
  function Xt(e, t) {
    vf.set(e, t), aa(t, [e]);
  }
  var Zg = 0;
  function fl(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Kt.identifierPrefix;
    var l = Zg++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function gf(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = un;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = e[l[a]];
        if (n != null) {
          if (n === "none") return "none";
          t = t == null ? n : t + (" " + n);
        }
      }
    return t ?? e.default;
  }
  function dl(e, t) {
    return e = gf(e), t = gf(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var ki = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, Ut = [], qa = 0, Xs = 0;
  function Zi() {
    for (var e = qa, t = Xs = qa = 0; t < e; ) {
      var l = Ut[t];
      Ut[t++] = null;
      var a = Ut[t];
      Ut[t++] = null;
      var n = Ut[t];
      Ut[t++] = null;
      var i = Ut[t];
      if (Ut[t++] = null, a !== null && n !== null) {
        var s = a.pending;
        s === null ? n.next = n : (n.next = s.next, s.next = n), a.pending = n;
      }
      i !== 0 && pf(l, n, i);
    }
  }
  function Ki(e, t, l, a) {
    Ut[qa++] = e, Ut[qa++] = t, Ut[qa++] = l, Ut[qa++] = a, Xs |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Vs(e, t, l, a) {
    return Ki(e, t, l, a), Ji(e);
  }
  function ua(e, t) {
    return Ki(e, null, null, t), Ji(e);
  }
  function pf(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = e.return; i !== null; )
      i.childLanes |= l, a = i.alternate, a !== null && (a.childLanes |= l), i.tag === 22 && (e = i.stateNode, e === null || e._visibility & 1 || (n = !0)), e = i, i = i.return;
    return e.tag === 3 ? (i = e.stateNode, n && t !== null && (n = 31 - Et(l), e = i.hiddenUpdates, a = e[n], a === null ? e[n] = [t] : a.push(t), t.lane = l | 536870912), i) : null;
  }
  function Ji(e) {
    if (50 < ui)
      throw ui = 0, Lu = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Ga = {};
  function Kg(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function pt(e, t, l, a) {
    return new Kg(e, t, l, a);
  }
  function ks(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function hl(e, t) {
    var l = e.alternate;
    return l === null ? (l = pt(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 1206910976, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function yf(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Fi(e, t, l, a, n, i) {
    var s = 0;
    if (a = e, typeof a == "function") ks(a) && (s = 1);
    else if (typeof a == "string")
      s = Sp(
        e,
        l,
        Ft.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case E:
          return e = pt(31, l, t, n), e.elementType = E, e.lanes = i, e;
        case V:
          return sa(l.children, n, i, t);
        case $:
          s = 8, n |= 24;
          break;
        case ae:
          return e = pt(12, l, t, n | 2), e.elementType = ae, e.lanes = i, e;
        case G:
          return e = pt(13, l, t, n), e.elementType = G, e.lanes = i, e;
        case K:
          return e = pt(19, l, t, n), e.elementType = K, e.lanes = i, e;
        case W:
        case v:
          return e = n | 32, e = pt(30, l, t, e), e.elementType = v, e.lanes = i, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Q:
                s = 10;
                break e;
              case I:
                s = 9;
                break e;
              case R:
                s = 11;
                break e;
              case ne:
                s = 14;
                break e;
              case ee:
                s = 16, a = null;
                break e;
            }
          s = 29, l = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = pt(s, l, t, n), t.elementType = e, t.type = a, t.lanes = i, t;
  }
  function sa(e, t, l, a) {
    return e = pt(7, e, a, t), e.lanes = l, e;
  }
  function Zs(e, t, l) {
    return e = pt(6, e, null, t), e.lanes = l, e;
  }
  function bf(e) {
    var t = pt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Ks(e, t, l) {
    return t = pt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = l, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var xf = /* @__PURE__ */ new WeakMap();
  function Ht(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = xf.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: ho(t)
      }, xf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: ho(t)
    };
  }
  var Qa = [], Xa = 0, Wi = null, Yn = 0, Lt = [], Bt = 0, Cl = null, $t = 1, It = "";
  function ml(e, t) {
    Qa[Xa++] = Yn, Qa[Xa++] = Wi, Wi = e, Yn = t;
  }
  function Sf(e, t, l) {
    Lt[Bt++] = $t, Lt[Bt++] = It, Lt[Bt++] = Cl, Cl = e;
    var a = $t;
    e = It;
    var n = 32 - Et(a) - 1;
    a &= ~(1 << n), l += 1;
    var i = 32 - Et(t) + n;
    if (30 < i) {
      var s = n - n % 5;
      i = (a & (1 << s) - 1).toString(32), a >>= s, n -= s, $t = 1 << 32 - Et(t) + n | l << n | a, It = i + e;
    } else
      $t = 1 << i | l << n | a, It = e;
  }
  function $i(e) {
    e.return !== null && (ml(e, 1), Sf(e, 1, 0));
  }
  function Js(e) {
    for (; e === Wi; )
      Wi = Qa[--Xa], Qa[Xa] = null, Yn = Qa[--Xa], Qa[Xa] = null;
    for (; e === Cl; )
      Cl = Lt[--Bt], Lt[Bt] = null, It = Lt[--Bt], Lt[Bt] = null, $t = Lt[--Bt], Lt[Bt] = null;
  }
  function jf(e, t) {
    Lt[Bt++] = $t, Lt[Bt++] = It, Lt[Bt++] = Cl, $t = t.id, It = t.overflow, Cl = e;
  }
  var et = null, Ye = null, je = !1, zl = null, Yt = !1, Fs = Error(r(519));
  function Dl(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw qn(Ht(t, e)), Fs;
  }
  function Nf(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[at] = e, t[gt] = a, l) {
      case "dialog":
        Te("cancel", t), Te("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Te("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ci.length; l++)
          Te(ci[l], t);
        break;
      case "source":
        Te("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Te("error", t), Te("load", t);
        break;
      case "details":
        Te("toggle", t);
        break;
      case "input":
        Te("invalid", t), Ro(
          t,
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
        Te("invalid", t);
        break;
      case "textarea":
        Te("invalid", t), Ho(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || Vh(t.textContent, l) ? (a.popover != null && (Te("beforetoggle", t), Te("toggle", t)), a.onScroll != null && Te("scroll", t), a.onScrollEnd != null && Te("scrollend", t), a.onClick != null && (t.onclick = Wt), t = !0) : t = !1, t || Dl(e, !0);
  }
  function Ii(e) {
    for (et = e.return; et; )
      switch (et.tag) {
        case 5:
        case 31:
        case 13:
          Yt = !1;
          return;
        case 27:
        case 3:
          Yt = !0;
          return;
        default:
          et = et.return;
      }
  }
  function Va(e) {
    if (e !== et) return !1;
    if (!je) return Ii(e), je = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Tr(e.type, e.memoizedProps)), l = !l), l && Ye && Dl(e), Ii(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Ye = rm(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Ye = rm(e);
    } else
      t === 27 ? (t = Ye, Jl(e.type) ? (e = Rr, Rr = null, Ye = e) : Ye = t) : Ye = et ? Gt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ca() {
    Ye = et = null, je = !1;
  }
  function Ws() {
    var e = zl;
    return e !== null && (xt === null ? xt = e : xt.push.apply(
      xt,
      e
    ), zl = null), e;
  }
  function qn(e) {
    zl === null ? zl = [e] : zl.push(e);
  }
  var $s = _t(null), ra = null, vl = null;
  function _l(e, t, l) {
    Be($s, t._currentValue), t._currentValue = l;
  }
  function gl(e) {
    e._currentValue = $s.current, Xe($s);
  }
  function Pi(e, t, l) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function Is(e, t, l, a) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var s = n.child;
        i = i.firstContext;
        e: for (; i !== null; ) {
          var o = i;
          i = n;
          for (var m = 0; m < t.length; m++)
            if (o.context === t[m]) {
              i.lanes |= l, o = i.alternate, o !== null && (o.lanes |= l), Pi(
                i.return,
                l,
                e
              ), a || (s = null);
              break e;
            }
          i = o.next;
        }
      } else if (n.tag === 18) {
        if (s = n.return, s === null) throw Error(r(341));
        s.lanes |= l, i = s.alternate, i !== null && (i.lanes |= l), Pi(s, l, e), s = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, s = n.alternate, s !== null && (s.lanes |= l), Pi(
          n.return,
          l,
          e
        ), s = n.child, s = s !== null ? s.sibling : null) : s = n.child;
      if (s !== null) s.return = n;
      else
        for (s = n; s !== null; ) {
          if (s === e) {
            s = null;
            break;
          }
          if (n = s.sibling, n !== null) {
            n.return = s.return, s = n;
            break;
          }
          s = s.return;
        }
      n = s;
    }
  }
  function oa(e, t, l, a) {
    e = null;
    for (var n = t, i = !1; n !== null; ) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var s = n.alternate;
        if (s === null) throw Error(r(387));
        if (s = s.memoizedProps, s !== null) {
          var o = n.type;
          Ot(n.pendingProps.value, s.value) || (e !== null ? e.push(o) : e = [o]);
        }
      } else if (n === Oi.current) {
        if (s = n.alternate, s === null) throw Error(r(387));
        s.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(gn) : e = [gn]);
      }
      n = n.return;
    }
    return e !== null && Is(
      t,
      e,
      l,
      a
    ), t.flags |= 262144, e !== null;
  }
  function eu(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Ot(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function fa(e) {
    ra = e, vl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function nt(e) {
    return Ef(ra, e);
  }
  function tu(e, t) {
    return ra === null && fa(e), Ef(e, t);
  }
  function Ef(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, vl === null) {
      if (e === null) throw Error(r(308));
      vl = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else vl = vl.next = t;
    return l;
  }
  var Jg = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(l) {
        return l();
      });
    };
  }, Fg = c.unstable_scheduleCallback, Wg = c.unstable_NormalPriority, Je = {
    $$typeof: Q,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ps() {
    return {
      controller: new Jg(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Gn(e) {
    e.refCount--, e.refCount === 0 && Fg(Wg, function() {
      e.controller.abort();
    });
  }
  function Tf(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var Qn = null;
  function $g(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Xn = null, ec = 0, da = 0, ka = null;
  function Ig(e, t) {
    if (Xn === null) {
      var l = Xn = [];
      ec = 0, da = gr(), ka = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return ec++, t.then(Of, Of), t;
  }
  function Of() {
    if (--ec === 0 && (Qn = null, Xn !== null)) {
      ka !== null && (ka.status = "fulfilled");
      var e = Xn;
      Xn = null, da = 0, ka = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Pg(e, t) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var n = 0; n < l.length; n++) (0, l[n])(t);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), a;
  }
  var Mf = re.S;
  re.S = function(e, t) {
    if (bh = jt(), typeof t == "object" && t !== null && typeof t.then == "function" && Ig(e, t), Qn !== null)
      for (var l = on; l !== null; )
        Tf(l, Qn), l = l.next;
    if (l = e.types, l !== null) {
      for (var a = on; a !== null; )
        Tf(a, l), a = a.next;
      if (da !== 0) {
        a = Qn, a === null && (a = Qn = []);
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.indexOf(i) === -1 && a.push(i);
        }
      }
    }
    Mf !== null && Mf(e, t);
  };
  var ha = _t(null);
  function tc() {
    var e = ha.current;
    return e !== null ? e : Le.pooledCache;
  }
  function lu(e, t) {
    t === null ? Be(ha, ha.current) : Be(ha, t.pool);
  }
  function Af() {
    var e = tc();
    return e === null ? null : { parent: Je._currentValue, pool: e };
  }
  var Za = Error(r(460)), lc = Error(r(474)), au = Error(r(542)), nu = { then: function() {
  } };
  function wf(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Cf(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(Wt, Wt), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Df(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Wt, Wt);
        else {
          if (e = Le, e !== null && 100 < e.shellSuspendCounter)
            throw Error(r(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Df(e), e;
        }
        throw va = t, Za;
    }
  }
  function ma(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (va = l, Za) : l;
    }
  }
  var va = null;
  function zf() {
    if (va === null) throw Error(r(459));
    var e = va;
    return va = null, e;
  }
  function Df(e) {
    if (e === Za || e === au)
      throw Error(r(483));
  }
  var Ka = null, Vn = 0;
  function iu(e) {
    var t = Vn;
    return Vn += 1, Ka === null && (Ka = []), Cf(Ka, e, t);
  }
  function Rl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function uu(e, t) {
    throw t.$$typeof === me ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function _f(e) {
    function t(S, y) {
      if (e) {
        var T = S.deletions;
        T === null ? (S.deletions = [y], S.flags |= 16) : T.push(y);
      }
    }
    function l(S, y) {
      if (!e) return null;
      for (; y !== null; )
        t(S, y), y = y.sibling;
      return null;
    }
    function a(S) {
      for (var y = /* @__PURE__ */ new Map(); S !== null; )
        S.key === null ? y.set(S.index, S) : y.set(S.key, S), S = S.sibling;
      return y;
    }
    function n(S, y) {
      return S = hl(S, y), S.index = 0, S.sibling = null, S;
    }
    function i(S, y, T) {
      return S.index = T, e ? (T = S.alternate, T !== null ? (T = T.index, T < y ? (S.flags |= 2, y) : T) : (S.flags |= 134217730, y)) : (S.flags |= 1048576, y);
    }
    function s(S) {
      return e && S.alternate === null && (S.flags |= 134217730), S;
    }
    function o(S, y, T, B) {
      return y === null || y.tag !== 6 ? (y = Zs(T, S.mode, B), y.return = S, y) : (y = n(y, T), y.return = S, y);
    }
    function m(S, y, T, B) {
      var se = T.type;
      return se === V ? (S = w(
        S,
        y,
        T.props.children,
        B,
        T.key
      ), Rl(S, T), S) : y !== null && (y.elementType === se || typeof se == "object" && se !== null && se.$$typeof === ee && ma(se) === y.type) ? (y = n(y, T.props), Rl(y, T), y.return = S, y) : (y = Fi(
        T.type,
        T.key,
        T.props,
        null,
        S.mode,
        B
      ), Rl(y, T), y.return = S, y);
    }
    function j(S, y, T, B) {
      return y === null || y.tag !== 4 || y.stateNode.containerInfo !== T.containerInfo || y.stateNode.implementation !== T.implementation ? (y = Ks(T, S.mode, B), y.return = S, y) : (y = n(y, T.children || []), y.return = S, y);
    }
    function w(S, y, T, B, se) {
      return y === null || y.tag !== 7 ? (y = sa(
        T,
        S.mode,
        B,
        se
      ), y.return = S, y) : (y = n(y, T), y.return = S, y);
    }
    function Y(S, y, T) {
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return y = Zs(
          "" + y,
          S.mode,
          T
        ), y.return = S, y;
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Z:
            return T = Fi(
              y.type,
              y.key,
              y.props,
              null,
              S.mode,
              T
            ), Rl(T, y), T.return = S, T;
          case ce:
            return y = Ks(
              y,
              S.mode,
              T
            ), y.return = S, y;
          case ee:
            return y = ma(y), Y(S, y, T);
        }
        if (Ne(y) || de(y))
          return y = sa(
            y,
            S.mode,
            T,
            null
          ), y.return = S, y;
        if (typeof y.then == "function")
          return Y(S, iu(y), T);
        if (y.$$typeof === Q)
          return Y(
            S,
            tu(S, y),
            T
          );
        uu(S, y);
      }
      return null;
    }
    function b(S, y, T, B) {
      var se = y !== null ? y.key : null;
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return se !== null ? null : o(S, y, "" + T, B);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case Z:
            return T.key === se ? m(S, y, T, B) : null;
          case ce:
            return T.key === se ? j(S, y, T, B) : null;
          case ee:
            return T = ma(T), b(S, y, T, B);
        }
        if (Ne(T) || de(T))
          return se !== null ? null : w(S, y, T, B, null);
        if (typeof T.then == "function")
          return b(
            S,
            y,
            iu(T),
            B
          );
        if (T.$$typeof === Q)
          return b(
            S,
            y,
            tu(S, T),
            B
          );
        uu(S, T);
      }
      return null;
    }
    function M(S, y, T, B, se) {
      if (typeof B == "string" && B !== "" || typeof B == "number" || typeof B == "bigint")
        return S = S.get(T) || null, o(y, S, "" + B, se);
      if (typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case Z:
            return S = S.get(
              B.key === null ? T : B.key
            ) || null, m(y, S, B, se);
          case ce:
            return S = S.get(
              B.key === null ? T : B.key
            ) || null, j(y, S, B, se);
          case ee:
            return B = ma(B), M(
              S,
              y,
              T,
              B,
              se
            );
        }
        if (Ne(B) || de(B))
          return S = S.get(T) || null, w(y, S, B, se, null);
        if (typeof B.then == "function")
          return M(
            S,
            y,
            T,
            iu(B),
            se
          );
        if (B.$$typeof === Q)
          return M(
            S,
            y,
            T,
            tu(y, B),
            se
          );
        uu(y, B);
      }
      return null;
    }
    function te(S, y, T, B) {
      for (var se = null, Me = null, ve = y, pe = y = 0, $e = null; ve !== null && pe < T.length; pe++) {
        ve.index > pe ? ($e = ve, ve = null) : $e = ve.sibling;
        var we = b(
          S,
          ve,
          T[pe],
          B
        );
        if (we === null) {
          ve === null && (ve = $e);
          break;
        }
        e && ve && we.alternate === null && t(S, ve), y = i(we, y, pe), Me === null ? se = we : Me.sibling = we, Me = we, ve = $e;
      }
      if (pe === T.length)
        return l(S, ve), je && ml(S, pe), se;
      if (ve === null) {
        for (; pe < T.length; pe++)
          ve = Y(S, T[pe], B), ve !== null && (y = i(
            ve,
            y,
            pe
          ), Me === null ? se = ve : Me.sibling = ve, Me = ve);
        return je && ml(S, pe), se;
      }
      for (ve = a(ve); pe < T.length; pe++)
        $e = M(
          ve,
          S,
          pe,
          T[pe],
          B
        ), $e !== null && (e && (we = $e.alternate, we !== null && ve.delete(we.key === null ? pe : we.key)), y = i(
          $e,
          y,
          pe
        ), Me === null ? se = $e : Me.sibling = $e, Me = $e);
      return e && ve.forEach(function(Pl) {
        return t(S, Pl);
      }), je && ml(S, pe), se;
    }
    function fe(S, y, T, B) {
      if (T == null) throw Error(r(151));
      for (var se = null, Me = null, ve = y, pe = y = 0, $e = null, we = T.next(); ve !== null && !we.done; pe++, we = T.next()) {
        ve.index > pe ? ($e = ve, ve = null) : $e = ve.sibling;
        var Pl = b(S, ve, we.value, B);
        if (Pl === null) {
          ve === null && (ve = $e);
          break;
        }
        e && ve && Pl.alternate === null && t(S, ve), y = i(Pl, y, pe), Me === null ? se = Pl : Me.sibling = Pl, Me = Pl, ve = $e;
      }
      if (we.done)
        return l(S, ve), je && ml(S, pe), se;
      if (ve === null) {
        for (; !we.done; pe++, we = T.next())
          we = Y(S, we.value, B), we !== null && (y = i(we, y, pe), Me === null ? se = we : Me.sibling = we, Me = we);
        return je && ml(S, pe), se;
      }
      for (ve = a(ve); !we.done; pe++, we = T.next())
        we = M(ve, S, pe, we.value, B), we !== null && (e && ($e = we.alternate, $e !== null && ve.delete(
          $e.key === null ? pe : $e.key
        )), y = i(we, y, pe), Me === null ? se = we : Me.sibling = we, Me = we);
      return e && ve.forEach(function(_p) {
        return t(S, _p);
      }), je && ml(S, pe), se;
    }
    function xe(S, y, T, B) {
      if (typeof T == "object" && T !== null && T.type === V && T.key === null && T.props.ref === void 0 && (T = T.props.children), typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case Z:
            e: {
              for (var se = T.key; y !== null; ) {
                if (y.key === se) {
                  if (se = T.type, se === V) {
                    if (y.tag === 7) {
                      l(
                        S,
                        y.sibling
                      ), B = n(
                        y,
                        T.props.children
                      ), Rl(B, T), B.return = S, S = B;
                      break e;
                    }
                  } else if (y.elementType === se || typeof se == "object" && se !== null && se.$$typeof === ee && ma(se) === y.type) {
                    l(
                      S,
                      y.sibling
                    ), B = n(y, T.props), Rl(B, T), B.return = S, S = B;
                    break e;
                  }
                  l(S, y);
                  break;
                } else t(S, y);
                y = y.sibling;
              }
              T.type === V ? (B = sa(
                T.props.children,
                S.mode,
                B,
                T.key
              ), Rl(B, T), B.return = S, S = B) : (B = Fi(
                T.type,
                T.key,
                T.props,
                null,
                S.mode,
                B
              ), Rl(B, T), B.return = S, S = B);
            }
            return s(S);
          case ce:
            e: {
              for (se = T.key; y !== null; ) {
                if (y.key === se)
                  if (y.tag === 4 && y.stateNode.containerInfo === T.containerInfo && y.stateNode.implementation === T.implementation) {
                    l(
                      S,
                      y.sibling
                    ), B = n(y, T.children || []), B.return = S, S = B;
                    break e;
                  } else {
                    l(S, y);
                    break;
                  }
                else t(S, y);
                y = y.sibling;
              }
              B = Ks(T, S.mode, B), B.return = S, S = B;
            }
            return s(S);
          case ee:
            return T = ma(T), xe(
              S,
              y,
              T,
              B
            );
        }
        if (Ne(T))
          return te(
            S,
            y,
            T,
            B
          );
        if (de(T)) {
          if (se = de(T), typeof se != "function") throw Error(r(150));
          return T = se.call(T), fe(
            S,
            y,
            T,
            B
          );
        }
        if (typeof T.then == "function")
          return xe(
            S,
            y,
            iu(T),
            B
          );
        if (T.$$typeof === Q)
          return xe(
            S,
            y,
            tu(S, T),
            B
          );
        uu(S, T);
      }
      return typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint" ? (T = "" + T, y !== null && y.tag === 6 ? (l(S, y.sibling), B = n(y, T), B.return = S, S = B) : (l(S, y), B = Zs(T, S.mode, B), B.return = S, S = B), s(S)) : l(S, y);
    }
    return function(S, y, T, B) {
      try {
        Vn = 0;
        var se = xe(
          S,
          y,
          T,
          B
        );
        return Ka = null, se;
      } catch (ve) {
        if (ve === Za || ve === au) throw ve;
        var Me = pt(29, ve, null, S.mode);
        return Me.lanes = B, Me.return = S, Me;
      }
    };
  }
  var ga = _f(!0), Rf = _f(!1), Ul = !1;
  function ac(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function nc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Hl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Ll(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (ze & 2) !== 0) {
      var n = a.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), a.pending = t, t = Ji(e), pf(e, null, l), t;
    }
    return Ki(e, a, t, l), Ji(e);
  }
  function kn(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, xo(e, l);
    }
  }
  function ic(e, t) {
    var l = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, i = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var s = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          i === null ? n = i = s : i = i.next = s, l = l.next;
        } while (l !== null);
        i === null ? n = i = t : i = i.next = t;
      } else n = i = t;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var uc = !1;
  function Zn() {
    if (uc) {
      var e = ka;
      if (e !== null) throw e;
    }
  }
  function Kn(e, t, l, a) {
    uc = !1;
    var n = e.updateQueue;
    Ul = !1;
    var i = n.firstBaseUpdate, s = n.lastBaseUpdate, o = n.shared.pending;
    if (o !== null) {
      n.shared.pending = null;
      var m = o, j = m.next;
      m.next = null, s === null ? i = j : s.next = j, s = m;
      var w = e.alternate;
      w !== null && (w = w.updateQueue, o = w.lastBaseUpdate, o !== s && (o === null ? w.firstBaseUpdate = j : o.next = j, w.lastBaseUpdate = m));
    }
    if (i !== null) {
      var Y = n.baseState;
      s = 0, w = j = m = null, o = i;
      do {
        var b = o.lane & -536870913, M = b !== o.lane;
        if (M ? (Oe & b) === b : (a & b) === b) {
          b !== 0 && b === da && (uc = !0), w !== null && (w = w.next = {
            lane: 0,
            tag: o.tag,
            payload: o.payload,
            callback: null,
            next: null
          });
          e: {
            var te = e, fe = o;
            b = t;
            var xe = l;
            switch (fe.tag) {
              case 1:
                if (te = fe.payload, typeof te == "function") {
                  Y = te.call(xe, Y, b);
                  break e;
                }
                Y = te;
                break e;
              case 3:
                te.flags = te.flags & -65537 | 128;
              case 0:
                if (te = fe.payload, b = typeof te == "function" ? te.call(xe, Y, b) : te, b == null) break e;
                Y = F({}, Y, b);
                break e;
              case 2:
                Ul = !0;
            }
          }
          b = o.callback, b !== null && (e.flags |= 64, M && (e.flags |= 8192), M = n.callbacks, M === null ? n.callbacks = [b] : M.push(b));
        } else
          M = {
            lane: b,
            tag: o.tag,
            payload: o.payload,
            callback: o.callback,
            next: null
          }, w === null ? (j = w = M, m = Y) : w = w.next = M, s |= b;
        if (o = o.next, o === null) {
          if (o = n.shared.pending, o === null)
            break;
          M = o, o = M.next, M.next = null, n.lastBaseUpdate = M, n.shared.pending = null;
        }
      } while (!0);
      w === null && (m = Y), n.baseState = m, n.firstBaseUpdate = j, n.lastBaseUpdate = w, i === null && (n.shared.lanes = 0), Vl |= s, e.lanes = s, e.memoizedState = Y;
    }
  }
  function Uf(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function Hf(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        Uf(l[e], t);
  }
  var Bl = _t(null), su = _t(0);
  function Lf(e, t) {
    e = Sl, Be(su, e), Be(Bl, t), Sl = e | t.baseLanes;
  }
  function sc() {
    Be(su, Sl), Be(Bl, Bl.current);
  }
  function cc() {
    Sl = su.current, Xe(Bl), Xe(su);
  }
  var it = _t(null), ft = null;
  function Yl(e) {
    var t = e.alternate;
    Be(ut, ut.current & 1), Be(it, e), ft === null && (t === null || Bl.current !== null || t.memoizedState !== null) && (ft = e);
  }
  function rc(e) {
    Be(ut, ut.current), Be(it, e), ft === null && (ft = e);
  }
  function Bf(e) {
    e.tag === 22 ? (Be(ut, ut.current), Be(it, e), ft === null && (ft = e)) : ql();
  }
  function ql() {
    Be(ut, ut.current), Be(it, it.current);
  }
  function Mt(e) {
    Xe(it), ft === e && (ft = null), Xe(ut);
  }
  var ut = _t(0);
  function Jn(e, t) {
    Be(it, it.current), Be(ut, t);
  }
  function oc(e) {
    Xe(ut), Xe(it), ft === e && (ft = null);
  }
  function cu(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Dr(l) || _r(l)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var pl = 0, be = null, He = null, Fe = null, ru = !1, Ja = !1, pa = !1, ou = 0, Fn = 0, Fa = null, e0 = 0;
  function ke() {
    throw Error(r(321));
  }
  function fc(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Ot(e[l], t[l])) return !1;
    return !0;
  }
  function dc(e, t, l, a, n, i) {
    return pl = i, be = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, re.H = e === null || e.memoizedState === null ? Sd : jd, pa = !1, i = l(a, n), pa = !1, Ja && (i = qf(
      t,
      l,
      a,
      n
    )), Yf(e), i;
  }
  function Yf(e) {
    re.H = pu;
    var t = He !== null && He.next !== null;
    if (pl = 0, Fe = He = be = null, ru = !1, Fn = 0, Fa = null, t) throw Error(r(300));
    e === null || We || (e = e.dependencies, e !== null && eu(e) && (We = !0));
  }
  function qf(e, t, l, a) {
    be = e;
    var n = 0;
    do {
      if (Ja && (Fa = null), Fn = 0, Ja = !1, 25 <= n) throw Error(r(301));
      if (n += 1, Fe = He = null, e.updateQueue != null) {
        var i = e.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      re.H = c0, i = t(l, a);
    } while (Ja);
    return i;
  }
  function t0() {
    var e = re.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Wn(t) : t, e = e.useState()[0], (He !== null ? He.memoizedState : null) !== e && (be.flags |= 1024), t;
  }
  function hc() {
    var e = ou !== 0;
    return ou = 0, e;
  }
  function mc(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function vc(e) {
    if (ru) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      ru = !1;
    }
    pl = 0, Fe = He = be = null, Ja = !1, Fn = ou = 0, Fa = null;
  }
  function ht() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Fe === null ? be.memoizedState = Fe = e : Fe = Fe.next = e, Fe;
  }
  function Ke() {
    if (He === null) {
      var e = be.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = He.next;
    var t = Fe === null ? be.memoizedState : Fe.next;
    if (t !== null)
      Fe = t, He = e;
    else {
      if (e === null)
        throw be.alternate === null ? Error(r(467)) : Error(r(310));
      He = e, e = {
        memoizedState: He.memoizedState,
        baseState: He.baseState,
        baseQueue: He.baseQueue,
        queue: He.queue,
        next: null
      }, Fe === null ? be.memoizedState = Fe = e : Fe = Fe.next = e;
    }
    return Fe;
  }
  function fu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Wn(e) {
    var t = Fn;
    return Fn += 1, Fa === null && (Fa = []), e = Cf(Fa, e, t), t = be, (Fe === null ? t.memoizedState : Fe.next) === null && (t = t.alternate, re.H = t === null || t.memoizedState === null ? Sd : jd), e;
  }
  function du(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Wn(e);
      if (e.$$typeof === L) return;
      if (e.$$typeof === Q) return nt(e);
    }
    throw Error(r(438, String(e)));
  }
  function gc(e) {
    var t = null, l = be.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var a = be.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = fu(), be.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = ie;
    return t.index++, l;
  }
  function yl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function hu(e) {
    var t = Ke();
    return pc(t, He, e);
  }
  function pc(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = l;
    var n = e.baseQueue, i = a.pending;
    if (i !== null) {
      if (n !== null) {
        var s = n.next;
        n.next = i.next, i.next = s;
      }
      t.baseQueue = n = i, a.pending = null;
    }
    if (i = e.baseState, n === null) e.memoizedState = i;
    else {
      t = n.next;
      var o = s = null, m = null, j = t, w = !1;
      do {
        var Y = j.lane & -536870913;
        if (Y !== j.lane ? (Oe & Y) === Y : (pl & Y) === Y) {
          var b = j.revertLane;
          if (b === 0)
            m !== null && (m = m.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: j.action,
              hasEagerState: j.hasEagerState,
              eagerState: j.eagerState,
              next: null
            }), Y === da && (w = !0);
          else if ((pl & b) === b) {
            j = j.next, b === da && (w = !0);
            continue;
          } else
            Y = {
              lane: 0,
              revertLane: j.revertLane,
              gesture: null,
              action: j.action,
              hasEagerState: j.hasEagerState,
              eagerState: j.eagerState,
              next: null
            }, m === null ? (o = m = Y, s = i) : m = m.next = Y, be.lanes |= b, Vl |= b;
          Y = j.action, pa && l(i, Y), i = j.hasEagerState ? j.eagerState : l(i, Y);
        } else
          b = {
            lane: Y,
            revertLane: j.revertLane,
            gesture: j.gesture,
            action: j.action,
            hasEagerState: j.hasEagerState,
            eagerState: j.eagerState,
            next: null
          }, m === null ? (o = m = b, s = i) : m = m.next = b, be.lanes |= Y, Vl |= Y;
        j = j.next;
      } while (j !== null && j !== t);
      if (m === null ? s = i : m.next = o, !Ot(i, e.memoizedState) && (We = !0, w && (l = ka, l !== null)))
        throw l;
      e.memoizedState = i, e.baseState = s, e.baseQueue = m, a.lastRenderedState = i;
    }
    return n === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function yc(e) {
    var t = Ke(), l = t.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, n = l.pending, i = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var s = n = n.next;
      do
        i = e(i, s.action), s = s.next;
      while (s !== n);
      Ot(i, t.memoizedState) || (We = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), l.lastRenderedState = i;
    }
    return [i, a];
  }
  function Gf(e, t, l) {
    var a = be, n = Ke(), i = je;
    if (i) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = t();
    var s = !Ot(
      (He || n).memoizedState,
      l
    );
    if (s && (n.memoizedState = l, We = !0), n = n.queue, Sc(Vf.bind(null, a, n, e), [
      e
    ]), e = n.getSnapshot !== t || s || Fe !== null && (Fe.memoizedState.tag & 1) !== 0, Wa(
      e ? 9 : 8,
      { destroy: void 0 },
      Xf.bind(null, a, n, l, t),
      null
    ), e) {
      if (a.flags |= 2048, Le === null) throw Error(r(349));
      i || (pl & 127) !== 0 || Qf(a, t, l);
    }
    return l;
  }
  function Qf(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = be.updateQueue, t === null ? (t = fu(), be.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function Xf(e, t, l, a) {
    t.value = l, t.getSnapshot = a, kf(t) && Zf(e);
  }
  function Vf(e, t, l) {
    return l(function() {
      kf(t) && Zf(e);
    });
  }
  function kf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Ot(e, l);
    } catch {
      return !0;
    }
  }
  function Zf(e) {
    var t = ua(e, 2);
    t !== null && St(t, e, 2);
  }
  function bc(e) {
    var t = ht();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), pa) {
        Ml(!0);
        try {
          l();
        } finally {
          Ml(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: yl,
      lastRenderedState: e
    }, t;
  }
  function Kf(e, t, l, a) {
    return e.baseState = l, pc(
      e,
      He,
      typeof a == "function" ? a : yl
    );
  }
  function l0(e, t, l, a, n) {
    if (gu(e)) throw Error(r(485));
    if (e = t.action, e !== null) {
      var i = {
        payload: n,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(s) {
          i.listeners.push(s);
        }
      };
      re.T !== null ? l(!0) : i.isTransition = !1, a(i), l = t.pending, l === null ? (i.next = t.pending = i, Jf(t, i)) : (i.next = l.next, t.pending = l.next = i);
    }
  }
  function Jf(e, t) {
    var l = t.action, a = t.payload, n = e.state;
    if (t.isTransition) {
      var i = re.T, s = {};
      s.types = i !== null ? i.types : null, re.T = s;
      try {
        var o = l(n, a), m = re.S;
        m !== null && m(s, o), Ff(e, t, o);
      } catch (j) {
        xc(e, t, j);
      } finally {
        i !== null && s.types !== null && (i.types = s.types), re.T = i;
      }
    } else
      try {
        i = l(n, a), Ff(e, t, i);
      } catch (j) {
        xc(e, t, j);
      }
  }
  function Ff(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Wf(e, t, a);
      },
      function(a) {
        return xc(e, t, a);
      }
    ) : Wf(e, t, l);
  }
  function Wf(e, t, l) {
    t.status = "fulfilled", t.value = l, $f(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, Jf(e, l)));
  }
  function xc(e, t, l) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = l, $f(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function $f(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function If(e, t) {
    return t;
  }
  function Pf(e, t) {
    if (je) {
      var l = Le.formState;
      if (l !== null) {
        e: {
          var a = be;
          if (je) {
            if (Ye) {
              t: {
                for (var n = Ye, i = Yt; n.nodeType !== 8; ) {
                  if (!i) {
                    n = null;
                    break t;
                  }
                  if (n = Gt(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                i = n.data, n = i === "F!" || i === "F" ? n : null;
              }
              if (n) {
                Ye = Gt(
                  n.nextSibling
                ), a = n.data === "F!";
                break e;
              }
            }
            Dl(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return l = ht(), l.memoizedState = l.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: If,
      lastRenderedState: t
    }, l.queue = a, l = yd.bind(
      null,
      be,
      a
    ), a.dispatch = l, a = bc(!1), i = Oc.bind(
      null,
      be,
      !1,
      a.queue
    ), a = ht(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = n, l = l0.bind(
      null,
      be,
      n,
      i,
      l
    ), n.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function ed(e) {
    var t = Ke();
    return td(t, He, e);
  }
  function td(e, t, l) {
    if (t = pc(
      e,
      t,
      If
    )[0], e = hu(yl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Wn(t);
      } catch (s) {
        throw s === Za ? au : s;
      }
    else a = t;
    t = Ke();
    var n = t.queue, i = n.dispatch;
    return l !== t.memoizedState && (be.flags |= 2048, Wa(
      9,
      { destroy: void 0 },
      a0.bind(null, n, l),
      null
    )), [a, i, e];
  }
  function a0(e, t) {
    e.action = t;
  }
  function ld(e) {
    var t = Ke(), l = He;
    if (l !== null)
      return td(t, l, e);
    Ke(), t = t.memoizedState, l = Ke();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function Wa(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = be.updateQueue, t === null && (t = fu(), be.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function ad() {
    return Ke().memoizedState;
  }
  function mu(e, t, l, a) {
    var n = ht();
    be.flags |= e, n.memoizedState = Wa(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function vu(e, t, l, a) {
    var n = Ke();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    He !== null && a !== null && fc(a, He.memoizedState.deps) ? n.memoizedState = Wa(t, i, l, a) : (be.flags |= e, n.memoizedState = Wa(
      1 | t,
      i,
      l,
      a
    ));
  }
  function nd(e, t) {
    mu(8390656, 8, e, t);
  }
  function Sc(e, t) {
    vu(2048, 8, e, t);
  }
  function n0(e) {
    be.flags |= 4;
    var t = be.updateQueue;
    if (t === null)
      t = fu(), be.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function id(e) {
    var t = Ke().memoizedState;
    return n0({ ref: t, nextImpl: e }), function() {
      if ((ze & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function ud(e, t) {
    return vu(4, 2, e, t);
  }
  function sd(e, t) {
    return vu(4, 4, e, t);
  }
  function cd(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function() {
        typeof l == "function" ? l() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function rd(e, t, l) {
    l = l != null ? l.concat([e]) : null, vu(4, 4, cd.bind(null, t, e), l);
  }
  function jc() {
  }
  function od(e, t) {
    var l = Ke();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && fc(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function fd(e, t) {
    var l = Ke();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && fc(t, a[1]))
      return a[0];
    if (a = e(), pa) {
      Ml(!0);
      try {
        e();
      } finally {
        Ml(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function Nc(e, t, l) {
    return l === void 0 || (pl & 1073741824) !== 0 && (Oe & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = Sh(), be.lanes |= e, Vl |= e, l);
  }
  function dd(e, t, l, a) {
    return Ot(l, t) ? l : Bl.current !== null ? (e = Nc(e, l, a), Ot(e, t) || (We = !0), e) : (pl & 106) === 0 || (pl & 1073741824) !== 0 && (Oe & 261930) === 0 ? (We = !0, e.memoizedState = l) : (e = Sh(), be.lanes |= e, Vl |= e, t);
  }
  function hd(e, t, l, a, n) {
    var i = ge.p;
    ge.p = i !== 0 && 8 > i ? i : 8;
    var s = re.T, o = {};
    o.types = s !== null ? s.types : null, re.T = o, Oc(e, !1, t, l);
    try {
      var m = n(), j = re.S;
      if (j !== null && j(o, m), m !== null && typeof m == "object" && typeof m.then == "function") {
        var w = Pg(
          m,
          a
        );
        $n(
          e,
          t,
          w,
          zt(e)
        );
      } else
        $n(
          e,
          t,
          a,
          zt(e)
        );
    } catch (Y) {
      $n(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: Y },
        zt()
      );
    } finally {
      ge.p = i, s !== null && o.types !== null && (s.types = o.types), re.T = s;
    }
  }
  function i0() {
  }
  function Ec(e, t, l, a) {
    if (e.tag !== 5) throw Error(r(476));
    var n = md(e).queue;
    hd(
      e,
      n,
      t,
      oe,
      l === null ? i0 : function() {
        return vd(e), l(a);
      }
    );
  }
  function md(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: oe,
      baseState: oe,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: yl,
        lastRenderedState: oe
      },
      next: null
    };
    var l = {};
    return t.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: yl,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function vd(e) {
    var t = md(e);
    t.next === null && (t = e.alternate.memoizedState), $n(
      e,
      t.next.queue,
      {},
      zt()
    );
  }
  function Tc() {
    return nt(gn);
  }
  function gd() {
    return Ke().memoizedState;
  }
  function pd() {
    return Ke().memoizedState;
  }
  function u0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = zt();
          e = Hl(l);
          var a = Ll(t, e, l);
          a !== null && (St(a, t, l), kn(a, t, l)), t = { cache: Ps() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function s0(e, t, l) {
    var a = zt();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, gu(e) ? bd(t, l) : (l = Vs(e, t, l, a), l !== null && (St(l, e, a), xd(l, t, a)));
  }
  function yd(e, t, l) {
    var a = zt();
    $n(e, t, l, a);
  }
  function $n(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (gu(e)) bd(t, n);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null))
        try {
          var s = t.lastRenderedState, o = i(s, l);
          if (n.hasEagerState = !0, n.eagerState = o, Ot(o, s))
            return Ki(e, t, n, 0), Le === null && Zi(), !1;
        } catch {
        }
      if (l = Vs(e, t, n, a), l !== null)
        return St(l, e, a), xd(l, t, a), !0;
    }
    return !1;
  }
  function Oc(e, t, l, a) {
    if (a = {
      lane: 2,
      revertLane: gr(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, gu(e)) {
      if (t) throw Error(r(479));
    } else
      t = Vs(
        e,
        l,
        a,
        2
      ), t !== null && St(t, e, 2);
  }
  function gu(e) {
    var t = e.alternate;
    return e === be || t !== null && t === be;
  }
  function bd(e, t) {
    Ja = ru = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function xd(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, xo(e, l);
    }
  }
  var pu = {
    readContext: nt,
    use: du,
    useCallback: ke,
    useContext: ke,
    useEffect: ke,
    useImperativeHandle: ke,
    useLayoutEffect: ke,
    useInsertionEffect: ke,
    useMemo: ke,
    useReducer: ke,
    useRef: ke,
    useState: ke,
    useDebugValue: ke,
    useDeferredValue: ke,
    useTransition: ke,
    useSyncExternalStore: ke,
    useId: ke,
    useHostTransitionStatus: ke,
    useFormState: ke,
    useActionState: ke,
    useOptimistic: ke,
    useMemoCache: ke,
    useCacheRefresh: ke,
    useEffectEvent: ke
  }, Sd = {
    readContext: nt,
    use: du,
    useCallback: function(e, t) {
      return ht().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: nt,
    useEffect: nd,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, mu(
        4194308,
        4,
        cd.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return mu(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      mu(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = ht();
      t = t === void 0 ? null : t;
      var a = e();
      if (pa) {
        Ml(!0);
        try {
          e();
        } finally {
          Ml(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = ht();
      if (l !== void 0) {
        var n = l(t);
        if (pa) {
          Ml(!0);
          try {
            l(t);
          } finally {
            Ml(!1);
          }
        }
      } else n = t;
      return a.memoizedState = a.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, a.queue = e, e = e.dispatch = s0.bind(
        null,
        be,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = ht();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = bc(e);
      var t = e.queue, l = yd.bind(null, be, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: jc,
    useDeferredValue: function(e, t) {
      var l = ht();
      return Nc(l, e, t);
    },
    useTransition: function() {
      var e = bc(!1);
      return e = hd.bind(
        null,
        be,
        e.queue,
        !0,
        !1
      ), ht().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = be, n = ht();
      if (je) {
        if (l === void 0)
          throw Error(r(407));
        l = l();
      } else {
        if (l = t(), Le === null)
          throw Error(r(349));
        (Oe & 127) !== 0 || Qf(a, t, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: t };
      return n.queue = i, nd(Vf.bind(null, a, i, e), [
        e
      ]), a.flags |= 2048, Wa(
        9,
        { destroy: void 0 },
        Xf.bind(
          null,
          a,
          i,
          l,
          t
        ),
        null
      ), l;
    },
    useId: function() {
      var e = ht(), t = Le.identifierPrefix;
      if (je) {
        var l = It, a = $t;
        l = (a & ~(1 << 32 - Et(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = ou++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = e0++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Tc,
    useFormState: Pf,
    useActionState: Pf,
    useOptimistic: function(e) {
      var t = ht();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = Oc.bind(
        null,
        be,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: gc,
    useCacheRefresh: function() {
      return ht().memoizedState = u0.bind(
        null,
        be
      );
    },
    useEffectEvent: function(e) {
      var t = ht(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((ze & 2) !== 0)
          throw Error(r(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, jd = {
    readContext: nt,
    use: du,
    useCallback: od,
    useContext: nt,
    useEffect: Sc,
    useImperativeHandle: rd,
    useInsertionEffect: ud,
    useLayoutEffect: sd,
    useMemo: fd,
    useReducer: hu,
    useRef: ad,
    useState: function() {
      return hu(yl);
    },
    useDebugValue: jc,
    useDeferredValue: function(e, t) {
      var l = Ke();
      return dd(
        l,
        He.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = hu(yl)[0], t = Ke().memoizedState;
      return [
        typeof e == "boolean" ? e : Wn(e),
        t
      ];
    },
    useSyncExternalStore: Gf,
    useId: gd,
    useHostTransitionStatus: Tc,
    useFormState: ed,
    useActionState: ed,
    useOptimistic: function(e, t) {
      var l = Ke();
      return Kf(l, He, e, t);
    },
    useMemoCache: gc,
    useCacheRefresh: pd,
    useEffectEvent: id
  }, c0 = {
    readContext: nt,
    use: du,
    useCallback: od,
    useContext: nt,
    useEffect: Sc,
    useImperativeHandle: rd,
    useInsertionEffect: ud,
    useLayoutEffect: sd,
    useMemo: fd,
    useReducer: yc,
    useRef: ad,
    useState: function() {
      return yc(yl);
    },
    useDebugValue: jc,
    useDeferredValue: function(e, t) {
      var l = Ke();
      return He === null ? Nc(l, e, t) : dd(
        l,
        He.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = yc(yl)[0], t = Ke().memoizedState;
      return [
        typeof e == "boolean" ? e : Wn(e),
        t
      ];
    },
    useSyncExternalStore: Gf,
    useId: gd,
    useHostTransitionStatus: Tc,
    useFormState: ld,
    useActionState: ld,
    useOptimistic: function(e, t) {
      var l = Ke();
      return He !== null ? Kf(l, He, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: gc,
    useCacheRefresh: pd,
    useEffectEvent: id
  };
  function Mc(e, t, l, a) {
    t = e.memoizedState, l = l(a, t), l = l == null ? t : F({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Ac = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var a = zt(), n = Hl(a);
      n.payload = t, l != null && (n.callback = l), t = Ll(e, n, a), t !== null && (St(t, e, a), kn(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = zt(), n = Hl(a);
      n.tag = 1, n.payload = t, l != null && (n.callback = l), t = Ll(e, n, a), t !== null && (St(t, e, a), kn(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = zt(), a = Hl(l);
      a.tag = 2, t != null && (a.callback = t), t = Ll(e, a, l), t !== null && (St(t, e, l), kn(t, e, l));
    }
  };
  function Nd(e, t, l, a, n, i, s) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, i, s) : t.prototype && t.prototype.isPureReactComponent ? !Ln(l, a) || !Ln(n, i) : !0;
  }
  function Ed(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && Ac.enqueueReplaceState(t, t.state, null);
  }
  function ya(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t)
        a !== "ref" && (l[a] = t[a]);
    }
    if (e = e.defaultProps) {
      l === t && (l = F({}, l));
      for (var n in e)
        l[n] === void 0 && (l[n] = e[n]);
    }
    return l;
  }
  function Td(e) {
    ki(e);
  }
  function Od(e) {
    console.error(e);
  }
  function Md(e) {
    ki(e);
  }
  function yu(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Ad(e, t, l) {
    try {
      var a = e.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function wc(e, t, l) {
    return l = Hl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      yu(e, t);
    }, l;
  }
  function wd(e) {
    return e = Hl(e), e.tag = 3, e;
  }
  function Cd(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      e.payload = function() {
        return n(i);
      }, e.callback = function() {
        Ad(t, l, a);
      };
    }
    var s = l.stateNode;
    s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
      Ad(t, l, a), typeof n != "function" && (kl === null ? kl = /* @__PURE__ */ new Set([this]) : kl.add(this));
      var o = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: o !== null ? o : ""
      });
    });
  }
  function r0(e, t, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && oa(
        t,
        l,
        n,
        !0
      ), l = it.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return ft === null ? Yu() : l.alternate === null && Ze === 0 && (Ze = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === nu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), hr(e, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === nu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), hr(e, a, n)), !1;
        }
        throw Error(r(435, l.tag));
      }
      return hr(e, a, n), Yu(), !1;
    }
    if (je)
      return t = it.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== Fs && (e = Error(r(422), { cause: a }), qn(Ht(e, l)))) : (a !== Fs && (t = Error(r(423), {
        cause: a
      }), qn(
        Ht(t, l)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, a = Ht(a, l), n = wc(
        e.stateNode,
        a,
        n
      ), ic(e, n), Ze !== 4 && (Ze = 2)), !1;
    var i = Error(r(520), { cause: a });
    if (i = Ht(i, l), ii === null ? ii = [i] : ii.push(i), Ze !== 4 && (Ze = 2), t === null) return !0;
    a = Ht(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = n & -n, l.lanes |= e, e = wc(l.stateNode, a, e), ic(l, e), !1;
        case 1:
          if (t = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (kl === null || !kl.has(i))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = wd(n), Cd(
              n,
              e,
              l,
              a
            ), ic(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Cc = Error(r(461)), We = !1;
  function Ie(e, t, l, a) {
    t.child = e === null ? Rf(t, null, l, a) : ga(
      t,
      e.child,
      l,
      a
    );
  }
  function zd(e, t, l, a, n) {
    l = l.render;
    var i = t.ref;
    if ("ref" in a) {
      var s = {};
      for (var o in a)
        o !== "ref" && (s[o] = a[o]);
    } else s = a;
    return fa(t), a = dc(
      e,
      t,
      l,
      s,
      i,
      n
    ), o = hc(), e !== null && !We ? (mc(e, t, n), bl(e, t, n)) : (je && o && $i(t), t.flags |= 1, Ie(e, t, a, n), t.child);
  }
  function Dd(e, t, l, a, n) {
    if (e === null) {
      var i = l.type;
      return typeof i == "function" && !ks(i) && i.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = i, _d(
        e,
        t,
        i,
        a,
        n
      )) : (e = Fi(
        l.type,
        null,
        a,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, !Bc(e, n)) {
      var s = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Ln, l(s, a) && e.ref === t.ref)
        return bl(e, t, n);
    }
    return t.flags |= 1, e = hl(i, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function _d(e, t, l, a, n) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (Ln(i, a) && e.ref === t.ref)
        if (We = !1, t.pendingProps = a = i, Bc(e, n))
          (e.flags & 131072) !== 0 && (We = !0);
        else
          return t.lanes = e.lanes, bl(e, t, n);
    }
    return zc(
      e,
      t,
      l,
      a,
      n
    );
  }
  function Rd(e, t, l, a) {
    var n = a.children, i = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | l : l, e !== null) {
          for (a = t.child = e.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~i;
        } else a = 0, t.child = null;
        return Ud(
          e,
          t,
          i,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && lu(
          t,
          i !== null ? i.cachePool : null
        ), i !== null ? Lf(t, i) : sc(), Bf(t);
      else
        return a = t.lanes = 536870912, Ud(
          e,
          t,
          i !== null ? i.baseLanes | l : l,
          l,
          a
        );
    } else
      i !== null ? (lu(t, i.cachePool), Lf(t, i), ql(), t.memoizedState = null) : (e !== null && lu(t, null), sc(), ql());
    return Ie(e, t, n, l), t.child;
  }
  function In(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Ud(e, t, l, a, n) {
    var i = tc();
    return i = i === null ? null : { parent: Je._currentValue, pool: i }, t.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, e !== null && lu(t, null), sc(), Bf(t), e !== null && oa(e, t, a, !0), t.childLanes = n, null;
  }
  function bu(e, t) {
    return t = xu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Hd(e, t, l) {
    return ga(t, e.child, null, l), e = bu(t, t.pendingProps), e.flags |= 2, Mt(t), t.memoizedState = null, e;
  }
  function o0(e, t, l) {
    var a = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (je) {
        if (a.mode === "hidden")
          return e = bu(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, In(null, e);
        if (rc(t), (e = Ye) ? (e = cm(
          e,
          Yt
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Cl !== null ? { id: $t, overflow: It } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = bf(e), l.return = t, t.child = l, et = t, Ye = null)) : e = null, e === null) throw Dl(t);
        return t.lanes = 536870912, null;
      }
      return bu(t, a);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var s = i.dehydrated;
      if (rc(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = Hd(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (We || oa(e, t, l, !1), n = (l & e.childLanes) !== 0, We || n) {
        if (Bl.current === null) {
          if (a = Le, a !== null && (s = So(a, l), s !== 0 && s !== i.retryLane))
            throw i.retryLane = s, ua(e, s), St(a, e, s), Cc;
          Yu();
        }
        t = Hd(
          e,
          t,
          l
        );
      } else
        e = i.treeContext, Ye = Gt(s.nextSibling), et = t, je = !0, zl = null, Yt = !1, e !== null && jf(t, e), t = bu(t, a), t.flags |= 134221824;
      return t;
    }
    return e = hl(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function $a(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(r(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function zc(e, t, l, a, n) {
    return fa(t), l = dc(
      e,
      t,
      l,
      a,
      void 0,
      n
    ), a = hc(), e !== null && !We ? (mc(e, t, n), bl(e, t, n)) : (je && a && $i(t), t.flags |= 1, Ie(e, t, l, n), t.child);
  }
  function Ld(e, t, l, a, n, i) {
    return fa(t), t.updateQueue = null, l = qf(
      t,
      a,
      l,
      n
    ), Yf(e), a = hc(), e !== null && !We ? (mc(e, t, i), bl(e, t, i)) : (je && a && $i(t), t.flags |= 1, Ie(e, t, l, i), t.child);
  }
  function Bd(e, t, l, a, n) {
    if (fa(t), t.stateNode === null) {
      var i = Ga, s = l.contextType;
      typeof s == "object" && s !== null && (i = nt(s)), i = new l(a, i), t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Ac, t.stateNode = i, i._reactInternals = t, i = t.stateNode, i.props = a, i.state = t.memoizedState, i.refs = {}, ac(t), s = l.contextType, i.context = typeof s == "object" && s !== null ? nt(s) : Ga, i.state = t.memoizedState, s = l.getDerivedStateFromProps, typeof s == "function" && (Mc(
        t,
        l,
        s,
        a
      ), i.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (s = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), s !== i.state && Ac.enqueueReplaceState(i, i.state, null), Kn(t, a, i, n), Zn(), i.state = t.memoizedState), typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      i = t.stateNode;
      var o = t.memoizedProps, m = ya(l, o);
      i.props = m;
      var j = i.context, w = l.contextType;
      s = Ga, typeof w == "object" && w !== null && (s = nt(w));
      var Y = l.getDerivedStateFromProps;
      w = typeof Y == "function" || typeof i.getSnapshotBeforeUpdate == "function", o = t.pendingProps !== o, w || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (o || j !== s) && Ed(
        t,
        i,
        a,
        s
      ), Ul = !1;
      var b = t.memoizedState;
      i.state = b, Kn(t, a, i, n), Zn(), j = t.memoizedState, o || b !== j || Ul ? (typeof Y == "function" && (Mc(
        t,
        l,
        Y,
        a
      ), j = t.memoizedState), (m = Ul || Nd(
        t,
        l,
        m,
        a,
        b,
        j,
        s
      )) ? (w || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = j), i.props = a, i.state = j, i.context = s, a = m) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      i = t.stateNode, nc(e, t), s = t.memoizedProps, w = ya(l, s), i.props = w, Y = t.pendingProps, b = i.context, j = l.contextType, m = Ga, typeof j == "object" && j !== null && (m = nt(j)), o = l.getDerivedStateFromProps, (j = typeof o == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== Y || b !== m) && Ed(
        t,
        i,
        a,
        m
      ), Ul = !1, b = t.memoizedState, i.state = b, Kn(t, a, i, n), Zn();
      var M = t.memoizedState;
      s !== Y || b !== M || Ul || e !== null && e.dependencies !== null && eu(e.dependencies) ? (typeof o == "function" && (Mc(
        t,
        l,
        o,
        a
      ), M = t.memoizedState), (w = Ul || Nd(
        t,
        l,
        w,
        a,
        b,
        M,
        m
      ) || e !== null && e.dependencies !== null && eu(e.dependencies)) ? (j || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, M, m), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        M,
        m
      )), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && b === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && b === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = M), i.props = a, i.state = M, i.context = m, a = w) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && b === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && b === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return i = a, $a(e, t), a = (t.flags & 128) !== 0, i || a ? (i = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : i.render(), t.flags |= 1, e !== null && a ? (t.child = ga(
      t,
      e.child,
      null,
      n
    ), t.child = ga(
      t,
      null,
      l,
      n
    )) : Ie(e, t, l, n), t.memoizedState = i.state, e = t.child) : e = bl(
      e,
      t,
      n
    ), e;
  }
  function Yd(e, t, l, a) {
    return ca(), t.flags |= 256, Ie(e, t, l, a), t.child;
  }
  var Dc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function _c(e) {
    return { baseLanes: e, cachePool: Af() };
  }
  function Rc(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Ct), e;
  }
  function qd(e, t, l) {
    var a = t.pendingProps, n = !1, i = (t.flags & 128) !== 0, s;
    if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (ut.current & 2) !== 0), s && (n = !0, t.flags &= -129), s = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (je) {
        if (n ? Yl(t) : ql(), (e = Ye) ? (e = cm(
          e,
          Yt
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Cl !== null ? { id: $t, overflow: It } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = bf(e), l.return = t, t.child = l, et = t, Ye = null)) : e = null, e === null) throw Dl(t);
        return _r(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return i = a.children, a = a.fallback, n ? (ql(), n = t.mode, i = xu(
        { mode: "hidden", children: i },
        n
      ), a = sa(
        a,
        n,
        l,
        null
      ), i.return = t, a.return = t, i.sibling = a, t.child = i, a = t.child, a.memoizedState = _c(l), a.childLanes = Rc(
        e,
        s,
        l
      ), t.memoizedState = Dc, In(null, a)) : (Yl(t), Uc(t, i));
    }
    var o = e.memoizedState;
    if (o !== null) {
      var m = o.dehydrated;
      if (m !== null)
        return f0(
          e,
          t,
          i,
          s,
          a,
          m,
          o,
          l
        );
    }
    return n ? (ql(), n = a.fallback, i = t.mode, o = e.child, m = o.sibling, a = hl(o, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = o.subtreeFlags & 1206910976, m !== null ? n = hl(m, n) : (n = sa(
      n,
      i,
      l,
      null
    ), n.flags |= 2), n.return = t, a.return = t, a.sibling = n, t.child = a, In(null, a), a = t.child, n = e.child.memoizedState, n === null ? n = _c(l) : (i = n.cachePool, i !== null ? (o = Je._currentValue, i = i.parent !== o ? { parent: o, pool: o } : i) : i = Af(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: i
    }), a.memoizedState = n, a.childLanes = Rc(
      e,
      s,
      l
    ), t.memoizedState = Dc, In(e.child, a)) : (Yl(t), l = e.child, e = l.sibling, l = hl(l, {
      mode: "visible",
      children: a.children
    }), l.return = t, l.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function Uc(e, t) {
    return t = xu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function xu(e, t) {
    return e = pt(22, e, null, t), e.lanes = 0, e;
  }
  function Su(e, t, l) {
    return ga(t, e.child, null, l), e = Uc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function f0(e, t, l, a, n, i, s, o) {
    if (l)
      return t.flags & 256 ? (Yl(t), t.flags &= -257, Su(
        e,
        t,
        o
      )) : t.memoizedState !== null ? (ql(), t.child = e.child, t.flags |= 128, null) : (ql(), i = n.fallback, s = t.mode, n = xu(
        { mode: "visible", children: n.children },
        s
      ), i = sa(
        i,
        s,
        o,
        null
      ), i.flags |= 2, n.return = t, i.return = t, n.sibling = i, t.child = n, ga(t, e.child, null, o), n = t.child, n.memoizedState = _c(o), n.childLanes = Rc(
        e,
        a,
        o
      ), t.memoizedState = Dc, In(null, n));
    if (Yl(t), _r(i)) {
      if (a = i.nextSibling && i.nextSibling.dataset, a) var m = a.dgst;
      return a = m, a !== "" && (n = Error(r(419)), n.stack = "", n.digest = a, qn({ value: n, source: null, stack: null })), Su(
        e,
        t,
        o
      );
    }
    if (We || oa(e, t, o, !1), a = (o & e.childLanes) !== 0, We || a) {
      if (Bl.current !== null)
        return Su(
          e,
          t,
          o
        );
      if (a = Le, a !== null && (n = So(
        a,
        o
      ), n !== 0 && n !== s.retryLane))
        throw s.retryLane = n, ua(e, n), St(a, e, n), Cc;
      return Dr(i) || Yu(), Su(
        e,
        t,
        o
      );
    }
    return Dr(i) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, Ye = Gt(i.nextSibling), et = t, je = !0, zl = null, Yt = !1, e !== null && jf(t, e), t = Uc(
      t,
      n.children
    ), t.flags |= 134221824, t);
  }
  function Gd(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), Pi(e.return, t, l);
  }
  function Qd(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && cu(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function ju(e, t, l, a, n, i) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: i
    } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = a, s.tail = l, s.tailMode = n, s.treeForkCount = i);
  }
  function Hc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function Lc(e, t, l) {
    var a = t.pendingProps, n = a.revealOrder, i = a.tail;
    a = a.children;
    var s = ut.current;
    if (t.flags & 128)
      return Jn(t, s), null;
    var o = (s & 2) !== 0;
    if (o ? (s = s & 1 | 2, t.flags |= 128) : s &= 1, Jn(t, s), n === "backwards" && e !== null ? (Hc(e), Ie(e, t, a, l), Hc(e)) : Ie(e, t, a, l), a = je ? Yn : 0, !o && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Gd(e, l, t);
        else if (e.tag === 19)
          Gd(e, l, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (n) {
      case "backwards":
        l = Qd(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null, Hc(t)), ju(
          t,
          !0,
          n,
          null,
          i,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = t.child, t.child = null; n !== null; ) {
          if (e = n.alternate, e !== null && cu(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = l, l = n, n = e;
        }
        ju(
          t,
          !0,
          l,
          null,
          i,
          a
        );
        break;
      case "together":
        ju(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        l = Qd(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null), ju(
          t,
          !1,
          n,
          l,
          i,
          a
        );
    }
    return t.child;
  }
  function Xd(e, t, l) {
    var a = t.pendingProps;
    return _l(t, t.type, a.value), Ie(e, t, a.children, l), t.child;
  }
  function bl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), Vl |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (oa(
          e,
          t,
          l,
          !1
        ), (l & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (e = t.child, l = hl(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = hl(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function Bc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && eu(e)));
  }
  function d0(e, t, l) {
    switch (t.tag) {
      case 3:
        Mi(t, t.stateNode.containerInfo), _l(t, Je, e.memoizedState.cache), ca();
        break;
      case 27:
      case 5:
        fs(t);
        break;
      case 4:
        Mi(t, t.stateNode.containerInfo);
        break;
      case 10:
        _l(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, rc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Yl(t), t.flags |= 128, null;
          a = oa(
            e,
            t,
            l,
            !1
          );
          var n = t.child.childLanes;
          return a || (l & n) !== 0 ? qd(e, t, l) : (Yl(t), e = bl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        Yl(t);
        break;
      case 19:
        if (t.flags & 128)
          return Lc(
            e,
            t,
            l
          );
        if (n = (e.flags & 128) !== 0, a = (l & t.childLanes) !== 0, a || (oa(
          e,
          t,
          l,
          !1
        ), a = (l & t.childLanes) !== 0), n) {
          if (a)
            return Lc(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Jn(t, ut.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Rd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        _l(t, Je, e.memoizedState.cache);
    }
    return bl(e, t, l);
  }
  function Vd(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        We = !0;
      else {
        if (!Bc(e, l) && (t.flags & 128) === 0)
          return We = !1, d0(
            e,
            t,
            l
          );
        We = (e.flags & 131072) !== 0;
      }
    else
      We = !1, je && (t.flags & 1048576) !== 0 && Sf(t, Yn, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = ma(t.elementType), t.type = e, typeof e == "function")
            ks(e) ? (a = ya(e, a), t.tag = 1, t = Bd(
              null,
              t,
              e,
              a,
              l
            )) : (t.tag = 0, t = zc(
              null,
              t,
              e,
              a,
              l
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === R) {
                t.tag = 11, t = zd(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === ne) {
                t.tag = 14, t = Dd(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === Q) {
                t.tag = 10, t.type = e, t = Xd(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = Ae(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return zc(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return a = t.type, n = ya(
          a,
          t.pendingProps
        ), Bd(
          e,
          t,
          a,
          n,
          l
        );
      case 3:
        e: {
          if (Mi(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          a = t.pendingProps;
          var i = t.memoizedState;
          n = i.element, nc(e, t), Kn(t, a, null, l);
          var s = t.memoizedState;
          if (a = s.cache, _l(t, Je, a), a !== i.cache && Is(
            t,
            [Je],
            l,
            !0
          ), Zn(), a = s.element, i.isDehydrated)
            if (i = {
              element: a,
              isDehydrated: !1,
              cache: s.cache
            }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
              t = Yd(
                e,
                t,
                a,
                l
              );
              break e;
            } else if (a !== n) {
              n = Ht(
                Error(r(424)),
                t
              ), qn(n), t = Yd(
                e,
                t,
                a,
                l
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, Ye = Gt(e.firstChild), et = t, je = !0, zl = null, Yt = !0, l = Rf(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (ca(), a === n) {
              t = bl(
                e,
                t,
                l
              );
              break e;
            }
            Ie(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return $a(e, t), e === null ? (l = vm(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : je || (t.stateNode = Jh(
          t.type,
          t.pendingProps,
          Tl.current,
          t
        )) : t.memoizedState = vm(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return fs(t), e === null && je && (a = t.stateNode = fm(
          t.type,
          t.pendingProps,
          Tl.current
        ), et = t, Yt = !0, n = Ye, Jl(t.type) ? (Rr = n, Ye = Gt(a.firstChild)) : Ye = n), Ie(
          e,
          t,
          t.pendingProps.children,
          l
        ), $a(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && je && ((n = a = Ye) && (a = up(
          a,
          t.type,
          t.pendingProps,
          Yt
        ), a !== null ? (t.stateNode = a, et = t, Ye = Gt(a.firstChild), Yt = !1, n = !0) : n = !1), n || Dl(t)), fs(t), n = t.type, i = t.pendingProps, s = e !== null ? e.memoizedProps : null, a = i.children, Tr(n, i) ? a = null : s !== null && Tr(n, s) && (t.flags |= 32), t.memoizedState !== null && (n = dc(
          e,
          t,
          t0,
          null,
          null,
          l
        ), gn._currentValue = n), $a(e, t), Ie(e, t, a, l), t.child;
      case 6:
        return e === null && je && ((e = l = Ye) && (l = sp(
          l,
          t.pendingProps,
          Yt
        ), l !== null ? (t.stateNode = l, et = t, Ye = null, e = !0) : e = !1), e || Dl(t)), null;
      case 13:
        return qd(e, t, l);
      case 4:
        return Mi(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = ga(
          t,
          null,
          a,
          l
        ) : Ie(e, t, a, l), t.child;
      case 11:
        return zd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return a = t.pendingProps, $a(e, t), Ie(e, t, a, l), t.child;
      case 8:
        return Ie(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return Ie(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return Xd(e, t, l);
      case 9:
        return n = t.type._context, a = t.pendingProps.children, fa(t), n = nt(n), a = a(n), t.flags |= 1, Ie(e, t, a, l), t.child;
      case 14:
        return Dd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return _d(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return Lc(e, t, l);
      case 31:
        return o0(e, t, l);
      case 22:
        return Rd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return fa(t), a = nt(Je), e === null ? (n = tc(), n === null && (n = Le, i = Ps(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), t.memoizedState = { parent: a, cache: n }, ac(t), _l(t, Je, n)) : ((e.lanes & l) !== 0 && (nc(e, t), Kn(t, null, null, l), Zn()), n = e.memoizedState, i = t.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), _l(t, Je, a)) : (a = i.cache, _l(t, Je, a), a !== n.cache && Is(
          t,
          [Je],
          l,
          !0
        ))), Ie(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : je && $i(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : $a(e, t), Ie(e, t, a.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function xl(e) {
    e.flags |= 4;
  }
  function Yc(e, t, l, a, n) {
    var i;
    if ((i = (e.mode & 32) !== 0) && (i = l === null ? bm(t, a) : bm(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), i) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Th()) e.flags |= 8192;
        else
          throw va = nu, lc;
    } else e.flags &= -16777217;
  }
  function kd(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !xm(t))
      if (Th()) e.flags |= 8192;
      else
        throw va = nu, lc;
  }
  function Nu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? yo() : 536870912, e.lanes |= t, ln |= t);
  }
  function Pn(e, t) {
    if (!je)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = e.tail, a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = e.tail, l = null; t !== null; )
            t.alternate !== null && (l = t), t = t.sibling;
          l === null ? e.tail = null : l.sibling = null;
      }
  }
  function qe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, a = 0;
    if (t)
      for (var n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= a, e.childLanes = l, t;
  }
  function h0(e, t, l) {
    var a = t.pendingProps;
    switch (Js(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return qe(t), null;
      case 1:
        return qe(t), null;
      case 3:
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), gl(Je), Aa(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (Va(t) ? xl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ws())), qe(t), null;
      case 26:
        var n = t.type, i = t.memoizedState;
        return e === null ? (xl(t), i !== null ? (qe(t), kd(t, i)) : (qe(t), Yc(
          t,
          n,
          null,
          a,
          l
        ))) : i ? i !== e.memoizedState ? (xl(t), qe(t), kd(t, i)) : (qe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && xl(t), qe(t), Yc(
          t,
          n,
          e,
          a,
          l
        )), null;
      case 27:
        if (Ai(t), l = Tl.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && xl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return qe(t), t.subtreeFlags &= -33554433, null;
          }
          e = Ft.current, Va(t) ? Nf(t) : (e = fm(n, a, l), t.stateNode = e, xl(t));
        }
        return qe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Ai(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && xl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return qe(t), t.subtreeFlags &= -33554433, null;
          }
          if (i = Ft.current, Va(t))
            Nf(t);
          else {
            var s = oi(
              Tl.current
            );
            switch (i) {
              case 1:
                i = s.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                i = s.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    i = s.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    i = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    i = s.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof a.is == "string" ? s.createElement("select", {
                      is: a.is
                    }) : s.createElement("select"), a.multiple ? i.multiple = !0 : a.size && (i.size = a.size);
                    break;
                  default:
                    i = typeof a.is == "string" ? s.createElement(n, { is: a.is }) : s.createElement(n);
                }
            }
            i[at] = t, i[gt] = a;
            e: for (s = t.child; s !== null; ) {
              if (s.tag === 5 || s.tag === 6)
                i.appendChild(s.stateNode);
              else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                s.child.return = s, s = s.child;
                continue;
              }
              if (s === t) break e;
              for (; s.sibling === null; ) {
                if (s.return === null || s.return === t)
                  break e;
                s = s.return;
              }
              s.sibling.return = s.return, s = s.sibling;
            }
            t.stateNode = i;
            e: switch (ct(i, n, a), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && xl(t);
          }
        }
        return qe(t), t.subtreeFlags &= -33554433, Yc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && xl(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = Tl.current, Va(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, n = et, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            e[at] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Vh(e.nodeValue, l)), e || Dl(t, !0);
          } else
            e = oi(e).createTextNode(
              a
            ), e[at] = t, t.stateNode = e;
        }
        return qe(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Va(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[at] = t;
            } else
              ca(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            qe(t), e = !1;
          } else
            l = Ws(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Mt(t), t) : (Mt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return qe(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = Va(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(r(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
              n[at] = t;
            } else
              ca(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            qe(t), n = !1;
          } else
            n = Ws(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (Mt(t), t) : (Mt(t), null);
        }
        return Mt(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== n && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), Nu(t, t.updateQueue), qe(t), null);
      case 4:
        return Aa(), e === null && xr(t.stateNode.containerInfo), t.flags |= 67108864, qe(t), null;
      case 10:
        return gl(t.type), qe(t), null;
      case 19:
        if (oc(t), a = t.memoizedState, a === null) return qe(t), null;
        if (n = (t.flags & 128) !== 0, i = a.rendering, i === null)
          if (n) Pn(a, !1);
          else {
            if (Ze !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (i = cu(e), i !== null) {
                  for (t.flags |= 128, Pn(a, !1), e = i.updateQueue, t.updateQueue = e, Nu(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    yf(l, e), l = l.sibling;
                  return Jn(
                    t,
                    ut.current & 1 | 2
                  ), je && ml(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && jt() > Uu && (t.flags |= 128, n = !0, Pn(a, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = cu(i), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, Nu(t, e), Pn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !i.alternate && !je)
                return qe(t), null;
            } else
              2 * jt() - a.renderingStartTime > Uu && l !== 536870912 && (t.flags |= 128, n = !0, Pn(a, !1), t.lanes = 4194304);
          a.isBackwards ? (i.sibling = t.child, t.child = i) : (e = a.last, e !== null ? e.sibling = i : t.child = i, a.last = i);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (l = e; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break e;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = jt(), e.sibling = null, i = ut.current, i = n ? i & 1 | 2 : i & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || je ? Jn(t, i) : (l = i, Be(it, t), Be(ut, l), ft === null && (ft = t)), je && ml(t, a.treeForkCount), e;
        }
        return qe(t), null;
      case 22:
      case 23:
        return Mt(t), cc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (qe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : qe(t), l = t.updateQueue, l !== null && Nu(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && Xe(ha), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), gl(Je), qe(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, qe(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function m0(e, t) {
    switch (Js(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return gl(Je), Aa(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Ai(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Mt(t), t.alternate === null)
            throw Error(r(340));
          ca();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Mt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          ca();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return oc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Aa(), null;
      case 10:
        return gl(t.type), null;
      case 22:
      case 23:
        return Mt(t), cc(), e !== null && Xe(ha), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return gl(Je), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Zd(e, t) {
    switch (Js(t), t.tag) {
      case 3:
        gl(Je), Aa();
        break;
      case 26:
      case 27:
      case 5:
        Ai(t);
        break;
      case 4:
        Aa();
        break;
      case 31:
        t.memoizedState !== null && Mt(t);
        break;
      case 13:
        Mt(t);
        break;
      case 19:
        oc(t);
        break;
      case 10:
        gl(t.type);
        break;
      case 22:
      case 23:
        Mt(t), cc(), e !== null && Xe(ha);
        break;
      case 24:
        gl(Je);
    }
  }
  function ei(e, t) {
    try {
      var l = t.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            a = void 0;
            var i = l.create, s = l.inst;
            a = i(), s.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (o) {
      Re(t, t.return, o);
    }
  }
  function Gl(e, t, l) {
    try {
      var a = t.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        a = i;
        do {
          if ((a.tag & e) === e) {
            var s = a.inst, o = s.destroy;
            if (o !== void 0) {
              s.destroy = void 0, n = t;
              var m = l, j = o;
              try {
                j();
              } catch (w) {
                Re(
                  n,
                  m,
                  w
                );
              }
            }
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (w) {
      Re(t, t.return, w);
    }
  }
  function Kd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Hf(t, l);
      } catch (a) {
        Re(e, e.return, a);
      }
    }
  }
  function Jd(e, t, l) {
    l.props = ya(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Re(e, t, a);
    }
  }
  function Pt(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var n = e.stateNode, i = fl(e.memoizedProps, n);
            (n.ref === null || n.ref.name !== i) && (n.ref = tm(i)), a = n.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var s = new Dt(e);
              g(
                e.child,
                !1,
                np,
                s,
                void 0,
                void 0
              ), e.stateNode = s;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof l == "function" ? e.refCleanup = l(a) : l.current = a;
      }
    } catch (o) {
      Re(e, t, o);
    }
  }
  function st(e, t) {
    var l = e.ref, a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Re(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Re(e, t, n);
        }
      else l.current = null;
  }
  function Eu(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        sm(
          e.stateNode,
          t[l]
        );
  }
  function Fd(e) {
    for (var t = e.return; t !== null && (Gc(t) && sm(e.stateNode, t.stateNode), !qc(t)); )
      t = t.return;
  }
  function ti(e) {
    for (var t = e.return; t !== null && (Gc(t) && ip(e.stateNode, t.stateNode), !qc(t)); )
      t = t.return;
  }
  function qc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Gc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Qc(e) {
    var t = e.type, l = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break e;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      Re(e, e.return, n);
    }
  }
  function Xc(e, t, l) {
    try {
      var a = e.stateNode;
      q0(a, e.type, l, t), a[gt] = t;
    } catch (n) {
      Re(e, e.return, n);
    }
  }
  function Wd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Jl(e.type) || e.tag === 4;
  }
  function Vc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Wd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Jl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function kc(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(n), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = Wt)), Eu(e, a), Ce = !0;
    else if (n !== 4 && (n === 27 && (Eu(e, a), a = null, Jl(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
      for (kc(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        kc(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function Tu(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? l.insertBefore(n, t) : l.appendChild(n), Eu(e, a), Ce = !0;
    else if (n !== 4 && (n === 27 && (Eu(e, a), a = null, Jl(e.type) && (l = e.stateNode)), e = e.child, e !== null))
      for (Tu(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        Tu(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function $d(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      ct(t, a, l), t[at] = e, t[gt] = l;
    } catch (i) {
      Re(e, e.return, i);
    }
  }
  var Ou = !1, At = null;
  function Id(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Ou = !0);
  }
  var el = null;
  function Pd() {
    var e = el;
    return el = null, e;
  }
  var yt = 0;
  function Ia(e, t, l, a, n) {
    return yt = 0, eh(
      e.child,
      t,
      l,
      a,
      n
    );
  }
  function eh(e, t, l, a, n) {
    for (var i = !1; e !== null; ) {
      if (e.tag === 5) {
        var s = e.stateNode;
        if (a !== null) {
          var o = Ar(s);
          a.push(o), o.view && (i = !0);
        } else
          i || Ar(s).view && (i = !0);
        Ou = !0, Ph(
          s,
          yt === 0 ? t : t + "_" + yt,
          l
        ), yt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || eh(
        e.child,
        t,
        l,
        a,
        n
      ) && (i = !0));
      e = e.sibling;
    }
    return i;
  }
  function tl(e, t) {
    for (; e !== null; )
      e.tag === 5 ? em(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || tl(
        e.child,
        t
      )), e = e.sibling;
  }
  function Mu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Mu(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var l = t.name;
          t = dl(t.default, t.share), t !== "none" && (Ia(
            e,
            l,
            t,
            null,
            !1
          ) || tl(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Zc(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, a = e.memoizedProps, n = fl(a, l), i = dl(
        a.default,
        l.paired ? a.share : a.enter
      );
      i !== "none" ? Ia(e, n, i, null, !1) ? (Mu(e), l.paired || t || sn(e, a.onEnter)) : tl(e.child, !1) : Mu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Zc(e, t), e = e.sibling;
    else Mu(e);
  }
  function Kc(e) {
    if (At !== null && At.size !== 0) {
      var t = At;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = t.get(a);
                if (n !== void 0) {
                  var i = dl(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (Ia(
                    e,
                    a,
                    i,
                    null,
                    !1
                  ) ? (i = e.stateNode, n.paired = i, i.paired = n, sn(e, l.onShare)) : tl(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Kc(e);
          }
          e = e.sibling;
        }
    }
  }
  function Jc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = fl(t, e.stateNode), a = At !== null ? At.get(l) : void 0, n = dl(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      n !== "none" && (Ia(e, l, n, null, !1) ? a !== void 0 ? (n = e.stateNode, a.paired = n, n.paired = a, At.delete(l), sn(e, t.onShare)) : sn(e, t.onExit) : tl(e.child, !1)), At !== null && Kc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Jc(e), e = e.sibling;
    else
      At !== null && Kc(e);
  }
  function th(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = fl(t, e.stateNode);
        t = dl(t.default, t.update), e.flags &= -5, t !== "none" && Ia(
          e,
          l,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && th(e);
      e = e.sibling;
    }
  }
  function Fc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, tl(e.child, !1));
          }
          Fc(e);
        }
        e = e.sibling;
      }
  }
  function Au(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, tl(e.child, !1), Fc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Au(e), e = e.sibling;
    else Fc(e);
  }
  function lh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? tl(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && lh(e), e = e.sibling;
  }
  function Wc(e, t, l, a, n, i, s) {
    for (var o = !1; t !== null; ) {
      if (t.tag === 5) {
        var m = t.stateNode;
        if (i !== null && yt < i.length) {
          var j = i[yt], w = Ar(m);
          (j.view || w.view) && (o = !0);
          var Y;
          if (Y = (e.flags & 4) === 0)
            if (w.clip) Y = !0;
            else {
              Y = j.rect;
              var b = w.rect;
              Y = Y.y !== b.y || Y.x !== b.x || Y.height !== b.height || Y.width !== b.width;
            }
          Y && (e.flags |= 4), w.abs ? w = !j.abs : (j = j.rect, w = w.rect, w = j.height !== w.height || j.width !== w.width), w && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Ph(
          m,
          yt === 0 ? l : l + "_" + yt,
          n
        ), o && (e.flags & 4) !== 0 || (el === null && (el = []), el.push(
          m,
          yt === 0 ? a : a + "_" + yt,
          t.memoizedProps
        )), yt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && s ? e.flags |= t.flags & 32 : Wc(
        e,
        t.child,
        l,
        a,
        n,
        i,
        s
      ) && (o = !0));
      t = t.sibling;
    }
    return o;
  }
  function ah(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, a = e.stateNode, n = fl(l, a), i = dl(l.default, l.update), s;
        s = e.memoizedState, e.memoizedState = null, a = e;
        var o = e.child;
        yt = 0, n = Wc(
          a,
          o,
          n,
          n,
          i,
          s,
          !1
        ), (e.flags & 4) !== 0 && n && sn(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && ah(e);
      e = e.sibling;
    }
  }
  var tt = !1, De = !1, ll = !1, $c = !1, nh = typeof WeakSet == "function" ? WeakSet : Set, lt = null, al = !1, li = !1, wu = !1, Ic = !1;
  function v0(e, t, l) {
    if (e = e.containerInfo, Nr = pn, e = cf(e), Bs(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var i = n.anchorOffset, s = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, s.nodeType;
            } catch {
              a = null;
              break e;
            }
            var o = 0, m = -1, j = -1, w = 0, Y = 0, b = e, M = null;
            t: for (; ; ) {
              for (var te; b !== a || i !== 0 && b.nodeType !== 3 || (m = o + i), b !== s || n !== 0 && b.nodeType !== 3 || (j = o + n), b.nodeType === 3 && (o += b.nodeValue.length), (te = b.firstChild) !== null; )
                M = b, b = te;
              for (; ; ) {
                if (b === e) break t;
                if (M === a && ++w === i && (m = o), M === s && ++Y === n && (j = o), (te = b.nextSibling) !== null) break;
                b = M, M = b.parentNode;
              }
              b = te;
            }
            a = m === -1 || j === -1 ? null : { start: m, end: j };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Er = { focusedElem: e, selectionRange: a }, pn = !1, l = (l & 335544064) === l, lt = t, t = l ? 9270 : 1024; lt !== null; ) {
      if (e = lt, l && (a = e.deletions, a !== null))
        for (i = 0; i < a.length; i++)
          l && Jc(a[i]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && Id(e), Cu(l);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Jc(a), Cu(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Id(e), Cu(l);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, lt = a) : (l && th(e), Cu(l));
      }
    }
    At = null;
  }
  function Cu(e) {
    for (; lt !== null; ) {
      var t = lt, l = e, a = t.alternate, n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            l = void 0, n = a.memoizedProps, a = a.memoizedState;
            var i = t.stateNode;
            try {
              var s = ya(
                t.type,
                n
              );
              l = i.getSnapshotBeforeUpdate(
                s,
                a
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (o) {
              Re(t, t.return, o);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, l = a.nodeType, l === 9)
              zr(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  zr(a);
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
          l && a !== null && (l = fl(
            a.memoizedProps,
            a.stateNode
          ), n = t.memoizedProps, n = dl(n.default, n.update), n !== "none" && Ia(
            a,
            l,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(r(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, lt = a;
        break;
      }
      lt = t.return;
    }
  }
  function ih(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        nl(e, l), a & 4 && ei(5, l);
        break;
      case 1:
        if (nl(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (s) {
              Re(l, l.return, s);
            }
          else {
            var n = ya(
              l.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                n,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (s) {
              Re(
                l,
                l.return,
                s
              );
            }
          }
        a & 64 && Kd(l), a & 512 && Pt(l, l.return);
        break;
      case 3:
        if (nl(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
          if (t = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            Hf(e, t);
          } catch (s) {
            Re(l, l.return, s);
          }
        }
        break;
      case 27:
        t === null && a & 4 && $d(l);
      case 26:
      case 5:
        nl(e, l), t === null && a & 4 && Qc(l), a & 512 && Pt(l, l.return);
        break;
      case 12:
        nl(e, l);
        break;
      case 31:
        nl(e, l), a & 4 && rh(e, l);
        break;
      case 13:
        nl(e, l), a & 4 && oh(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = M0.bind(
          null,
          l
        ), cp(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || tt, !a) {
          var i = t !== null && t.memoizedState !== null || De;
          t = tt, n = De, tt = a, (De = i) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Zt(
            e,
            l,
            a
          )) : nl(e, l), tt = t, De = n;
        }
        break;
      case 30:
        nl(e, l), a & 512 && Pt(l, l.return);
        break;
      case 7:
        a & 512 && Pt(l, l.return);
      default:
        nl(e, l);
    }
  }
  function Pc(e, t) {
    for (e = e.child; e !== null; )
      uh(e, t), e = e.sibling;
  }
  function uh(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var l = e.stateNode;
          if (t) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = e.stateNode, i = e.memoizedProps.style, s = i != null && i.hasOwnProperty("display") ? i.display : null;
            n.style.display = s == null || typeof s == "boolean" ? "" : ("" + s).trim();
          }
        } catch (m) {
          Re(e, e.return, m);
        }
        er(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Ce = !0;
        } catch (m) {
          Re(e, e.return, m);
        }
        break;
      case 18:
        try {
          var o = e.stateNode;
          t ? Ih(o, !0) : Ih(e.stateNode, !1);
        } catch (m) {
          Re(e, e.return, m);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Pc(e, t);
        break;
      default:
        Pc(e, t);
    }
  }
  function er(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e, a = t;
          switch (l.tag) {
            case 4:
              uh(l, a);
              break e;
            case 22:
              l.memoizedState === null && er(l, a);
              break e;
            default:
              er(l, a);
          }
        }
        e = e.sibling;
      }
  }
  function sh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, sh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Ui(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ge = null, bt = !1;
  function Vt(e, t, l) {
    for (l = l.child; l !== null; )
      ch(e, t, l), l = l.sibling;
  }
  function ch(e, t, l) {
    if (Nt && typeof Nt.onCommitFiberUnmount == "function")
      try {
        Nt.onCommitFiberUnmount(Tn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        De || st(l, t), Vt(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !De && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        De || st(l, t), ti(l);
        var a = Ge, n = bt;
        Jl(l.type) && (Ge = l.stateNode, bt = !1), Vt(
          e,
          t,
          l
        ), dm(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Ge = a, bt = n;
        break;
      case 5:
        De || st(l, t), ti(l);
      case 6:
        if (l.tag === 6 && ti(l), a = Ge, n = bt, Ge = null, Vt(
          e,
          t,
          l
        ), Ge = a, bt = n, Ge !== null)
          if (bt)
            try {
              (Ge.nodeType === 9 ? Ge.body : Ge.nodeName === "HTML" ? Ge.ownerDocument.body : Ge).removeChild(l.stateNode), Ce = !0;
            } catch (i) {
              Re(
                l,
                t,
                i
              );
            }
          else
            try {
              Ge.removeChild(l.stateNode), Ce = !0;
            } catch (i) {
              Re(
                l,
                t,
                i
              );
            }
        break;
      case 18:
        Ge !== null && (bt ? (e = Ge, $h(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), yn(e)) : $h(Ge, l.stateNode));
        break;
      case 4:
        a = Ge, n = bt, Ge = l.stateNode.containerInfo, bt = !0, Vt(
          e,
          t,
          l
        ), Ge = a, bt = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Gl(2, l, t), De || Gl(4, l, t), Vt(
          e,
          t,
          l
        );
        break;
      case 1:
        De || (st(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && Jd(
          l,
          t,
          a
        )), Vt(
          e,
          t,
          l
        );
        break;
      case 21:
        Vt(
          e,
          t,
          l
        );
        break;
      case 22:
        De = (a = De) || l.memoizedState !== null, Vt(
          e,
          t,
          l
        ), De = a;
        break;
      case 30:
        st(l, t), Vt(
          e,
          t,
          l
        );
        break;
      case 7:
        De || st(l, t), Vt(
          e,
          t,
          l
        );
        break;
      default:
        Vt(
          e,
          t,
          l
        );
    }
  }
  function rh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        yn(e);
      } catch (l) {
        Re(t, t.return, l);
      }
    }
  }
  function oh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        yn(e);
      } catch (l) {
        Re(t, t.return, l);
      }
  }
  function g0(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new nh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new nh()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function zu(e, t) {
    var l = g0(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = A0.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function mt(e, t, l) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n], s = e, o = t, m = o;
        e: for (; m !== null; ) {
          switch (m.tag) {
            case 27:
              if (Jl(m.type)) {
                Ge = m.stateNode, bt = !1;
                break e;
              }
              break;
            case 5:
              Ge = m.stateNode, bt = !1;
              break e;
            case 3:
            case 4:
              Ge = m.stateNode.containerInfo, bt = !0;
              break e;
          }
          m = m.return;
        }
        if (Ge === null) throw Error(r(160));
        ch(s, o, i), Ge = null, bt = !1, s = i.alternate, s !== null && (s.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        fh(t, e, l), t = t.sibling;
  }
  var kt = null;
  function fh(e, t, l) {
    var a = e.alternate, n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var i = 0; i < a.length; i++) {
            var s = a[i];
            s.ref.impl = s.nextImpl;
          }
        mt(t, e, l), vt(e), n & 4 && (Gl(3, e, e.return), ei(3, e), Gl(5, e, e.return));
        break;
      case 1:
        mt(t, e, l), vt(e), n & 512 && (De || a === null || st(a, a.return)), n & 64 && tt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (i = kt, mt(t, e, l), vt(e), n & 512 && (De || a === null || st(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null)
                if (tt)
                  e.stateNode = Jh(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, l = e.memoizedProps, n = i.ownerDocument || i;
                    t: switch (t) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[An] || a[at] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(t), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), ct(a, t, l), a[at] = e, Pe(a), t = a;
                        break e;
                      case "link":
                        if (i = ym(
                          "link",
                          "href",
                          n
                        ).get(t + (l.href || ""))) {
                          for (s = 0; s < i.length; s++)
                            if (a = i[s], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              i.splice(s, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), ct(a, t, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (i = ym(
                          "meta",
                          "content",
                          n
                        ).get(t + (l.content || ""))) {
                          for (s = 0; s < i.length; s++)
                            if (a = i[s], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              i.splice(s, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), ct(a, t, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    a[at] = e, Pe(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                tt || Br(i, e.type, e.stateNode);
            else
              e.stateNode = pm(
                i,
                l,
                e.memoizedProps
              );
          else
            n !== l ? (n === null ? (t = a.stateNode, t === null || De || t.parentNode.removeChild(t)) : n.count--, l === null ? tt || Br(i, e.type, e.stateNode) : pm(i, l, e.memoizedProps)) : l === null && e.stateNode !== null && Xc(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        mt(t, e, l), vt(e), n & 512 && (De || a === null || st(a, a.return)), a !== null && n & 4 && Xc(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (i = ll, ll = !1, mt(t, e, l), ll = i, vt(e), n & 512 && (De || a === null || st(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Ra(t, ""), Ce = !0;
          } catch (w) {
            Re(e, e.return, w);
          }
        }
        n & 4 && e.stateNode != null && (t = e.memoizedProps, Xc(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), n & 1024 && ($c = !0);
        break;
      case 6:
        if (mt(t, e, l), vt(e), n & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, Ce = !0;
          } catch (w) {
            Re(e, e.return, w);
          }
        }
        break;
      case 3:
        if (Ce = !1, Zu = null, i = kt, kt = fi(t.containerInfo), mt(t, e, l), kt = i, vt(e), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            yn(t.containerInfo);
          } catch (w) {
            Re(e, e.return, w);
          }
        $c && ($c = !1, dh(e)), Ce = !1;
        break;
      case 4:
        n = ll, ll = tt, a = zo(), i = kt, kt = fi(
          e.stateNode.containerInfo
        ), mt(t, e, l), vt(e), kt = i, Ce && li && (wu = !0), Ce = a, ll = n;
        break;
      case 12:
        mt(t, e, l), vt(e);
        break;
      case 31:
        mt(t, e, l), vt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, zu(e, t)));
        break;
      case 13:
        mt(t, e, l), vt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Ru = jt()), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, zu(e, t)));
        break;
      case 22:
        i = e.memoizedState !== null, s = a !== null && a.memoizedState !== null;
        var o = tt, m = De, j = ll;
        tt = o || i, ll = j || i, De = m || s, mt(t, e, l), De = m, ll = j, tt = o, vt(e), n & 8192 && (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, !i || a === null || s || tt || De || (t = s || De, l = tt, a = De, tt = i || tt, De = t, Ql(e, 2), tt = l, De = a), !i && ll || Pc(e, i)), n & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, zu(e, l))));
        break;
      case 19:
        mt(t, e, l), vt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, zu(e, t)));
        break;
      case 30:
        n & 512 && (De || a === null || st(a, a.return)), n = zo(), i = li, s = (l & 335544064) === l, o = e.memoizedProps, li = s && dl(
          o.default,
          o.update
        ) !== "none", mt(t, e, l), vt(e), s && a !== null && Ce && (e.flags |= 4), li = i, Ce = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (De || a === null || st(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        mt(t, e, l), vt(e);
    }
  }
  function vt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if (Wd(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = e.return; n !== null; ) {
          if (Gc(n)) {
            var i = n.stateNode;
            a === null ? a = [i] : a.push(i);
          }
          if (qc(n)) break;
          n = n.return;
        }
        var s = a;
        if (l == null) throw Error(r(160));
        switch (l.tag) {
          case 27:
            var o = l.stateNode, m = Vc(e);
            Tu(
              e,
              m,
              o,
              s
            );
            break;
          case 5:
            var j = l.stateNode;
            l.flags & 32 && (Ra(j, ""), l.flags &= -33);
            var w = Vc(e);
            Tu(
              e,
              w,
              j,
              s
            );
            break;
          case 3:
          case 4:
            var Y = l.stateNode.containerInfo, b = Vc(e);
            kc(
              e,
              b,
              Y,
              s
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (M) {
        Re(e, e.return, M);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function dh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        dh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, pn = !0, t.reset(), pn = !1), e = e.sibling;
      }
  }
  function Pa(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        hh(t, e), t = t.sibling;
    else ah(t);
  }
  function hh(e, t) {
    var l = e.alternate;
    if (l === null) Zc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Ic = al = !1, Pd(), Pa(t, e), !al && !wu) {
            if (e = el, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                l = e[a];
                var n = e[a + 1];
                em(l, e[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Ic = !0;
          }
          el = null;
          break;
        case 5:
          Pa(t, e);
          break;
        case 4:
          a = al, al = !1, Pa(t, e), al && (wu = !0), al = a;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? Zc(e, !1) : Pa(t, e));
          break;
        case 30:
          a = al, n = Pd(), al = !1, Pa(t, e), al && (e.flags |= 4);
          var i = e.memoizedProps, s = e.stateNode;
          t = fl(i, s), s = fl(l.memoizedProps, s);
          var o = dl(i.default, i.update);
          o === "none" ? t = !1 : (i = l.memoizedState, l.memoizedState = null, l = e.child, yt = 0, t = Wc(
            e,
            l,
            t,
            s,
            o,
            i,
            !0
          ), yt !== (i === null ? 0 : i.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (sn(
            e,
            e.memoizedProps.onUpdate
          ), el = n) : n !== null && (n.push.apply(n, el), el = n), al = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Pa(t, e);
      }
  }
  function nl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        ih(e, t.alternate, t), t = t.sibling;
  }
  function Ql(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, a = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Gl(4, l, l.return), Ql(
            l,
            a
          );
          break;
        case 1:
          st(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Jd(
            l,
            l.return,
            n
          ), Ql(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && dm(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          st(l, l.return), l.tag !== 5 && l.tag !== 27 || ti(l), Ql(
            l,
            a
          );
          break;
        case 6:
          ti(l);
          break;
        case 26:
          st(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || De || n.parentNode.removeChild(n), Ql(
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
          st(l, l.return), Ql(
            l,
            a
          );
          break;
        case 7:
          st(l, l.return);
        default:
          Ql(
            l,
            a
          );
      }
      e = e.sibling;
    }
  }
  function Zt(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var a = t.alternate, n = e, i = t, s = i.flags, o = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Zt(
            n,
            i,
            l
          ), ei(4, i);
          break;
        case 1:
          if (Zt(
            n,
            i,
            l
          ), a = i, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (w) {
              Re(a, a.return, w);
            }
          if (a = i, n = a.updateQueue, n !== null) {
            var m = a.stateNode;
            try {
              var j = n.shared.hiddenCallbacks;
              if (j !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < j.length; n++)
                  Uf(j[n], m);
            } catch (w) {
              Re(a, a.return, w);
            }
          }
          o && s & 64 && Kd(i), Pt(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && $d(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Fd(i), Zt(
            n,
            i,
            l
          ), o && a === null && s & 4 && Qc(i), Pt(i, i.return);
          break;
        case 6:
          Fd(i);
          break;
        case 26:
          m = i.stateNode, i.memoizedState !== null || m === null || tt || Br(
            fi(m.ownerDocument),
            i.type,
            m
          ), Zt(
            n,
            i,
            l
          ), o && a === null && s & 4 && Qc(i), Pt(i, i.return);
          break;
        case 12:
          Zt(
            n,
            i,
            l
          );
          break;
        case 31:
          Zt(
            n,
            i,
            l
          ), o && s & 4 && rh(n, i);
          break;
        case 13:
          Zt(
            n,
            i,
            l
          ), o && s & 4 && oh(n, i);
          break;
        case 22:
          i.memoizedState === null && Zt(
            n,
            i,
            l
          ), Pt(i, i.return);
          break;
        case 30:
          Zt(
            n,
            i,
            l
          ), Pt(i, i.return);
          break;
        case 7:
          Pt(i, i.return);
        default:
          Zt(
            n,
            i,
            l
          );
      }
      t = t.sibling;
    }
  }
  function tr(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && Gn(l));
  }
  function lr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Gn(e));
  }
  function qt(e, t, l, a) {
    var n = (l & 335544064) === l;
    if (t.subtreeFlags & (n ? 10262 : 10256))
      for (t = t.child; t !== null; )
        mh(
          e,
          t,
          l,
          a
        ), t = t.sibling;
    else n && lh(t);
  }
  function mh(e, t, l, a) {
    var n = (l & 335544064) === l;
    n && t.alternate === null && t.return !== null && t.return.alternate !== null && Au(t);
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        qt(
          e,
          t,
          l,
          a
        ), i & 2048 && ei(9, t);
        break;
      case 1:
        qt(
          e,
          t,
          l,
          a
        );
        break;
      case 3:
        qt(
          e,
          t,
          l,
          a
        ), n && Ic && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), i & 2048 && (i = null, t.alternate !== null && (i = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== i && (t.refCount++, i != null && Gn(i)));
        break;
      case 12:
        if (i & 2048) {
          qt(
            e,
            t,
            l,
            a
          ), i = t.stateNode;
          try {
            var s = t.memoizedProps, o = s.id, m = s.onPostCommit;
            typeof m == "function" && m(
              o,
              t.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (j) {
            Re(t, t.return, j);
          }
        } else
          qt(
            e,
            t,
            l,
            a
          );
        break;
      case 31:
        qt(
          e,
          t,
          l,
          a
        );
        break;
      case 13:
        qt(
          e,
          t,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        s = t.stateNode, o = t.alternate, t.memoizedState !== null ? (n && o !== null && o.memoizedState === null && Au(o), s._visibility & 2 ? qt(
          e,
          t,
          l,
          a
        ) : ai(
          e,
          t
        )) : (n && o !== null && o.memoizedState !== null && Au(t), s._visibility & 2 ? qt(
          e,
          t,
          l,
          a
        ) : (s._visibility |= 2, en(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && tr(o, t);
        break;
      case 24:
        qt(
          e,
          t,
          l,
          a
        ), i & 2048 && lr(t.alternate, t);
        break;
      case 30:
        n && (i = t.alternate, i !== null && (tl(i.child, !0), tl(t.child, !0))), qt(
          e,
          t,
          l,
          a
        );
        break;
      default:
        qt(
          e,
          t,
          l,
          a
        );
    }
  }
  function en(e, t, l, a, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var i = e, s = t, o = l, m = a, j = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          en(
            i,
            s,
            o,
            m,
            n
          ), ei(8, s);
          break;
        case 23:
          break;
        case 22:
          var w = s.stateNode;
          s.memoizedState !== null ? w._visibility & 2 ? en(
            i,
            s,
            o,
            m,
            n
          ) : ai(
            i,
            s
          ) : (w._visibility |= 2, en(
            i,
            s,
            o,
            m,
            n
          )), n && j & 2048 && tr(
            s.alternate,
            s
          );
          break;
        case 24:
          en(
            i,
            s,
            o,
            m,
            n
          ), n && j & 2048 && lr(s.alternate, s);
          break;
        default:
          en(
            i,
            s,
            o,
            m,
            n
          );
      }
      t = t.sibling;
    }
  }
  function ai(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, n = a.flags;
        switch (a.tag) {
          case 22:
            ai(l, a), n & 2048 && tr(
              a.alternate,
              a
            );
            break;
          case 24:
            ai(l, a), n & 2048 && lr(a.alternate, a);
            break;
          default:
            ai(l, a);
        }
        t = t.sibling;
      }
  }
  var ba = 8192;
  function xa(e, t, l) {
    if (e.subtreeFlags & ba)
      for (e = e.child; e !== null; )
        vh(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function vh(e, t, l) {
    switch (e.tag) {
      case 26:
        xa(
          e,
          t,
          l
        ), e.flags & ba && (e.memoizedState !== null ? jp(
          l,
          kt,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && jm(l, e)));
        break;
      case 5:
        xa(
          e,
          t,
          l
        ), e.flags & ba && (e = e.stateNode, (t & 335544128) === t && jm(l, e));
        break;
      case 3:
      case 4:
        var a = kt;
        kt = fi(e.stateNode.containerInfo), xa(
          e,
          t,
          l
        ), kt = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = ba, ba = 16777216, xa(
          e,
          t,
          l
        ), ba = a) : xa(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & ba) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var n = e.stateNode;
          n.paired = null, At === null && (At = /* @__PURE__ */ new Map()), At.set(a, n);
        }
        xa(
          e,
          t,
          l
        );
        break;
      default:
        xa(
          e,
          t,
          l
        );
    }
  }
  function gh(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function ni(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          lt = a, yh(
            a,
            e
          );
        }
      gh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        ph(e), e = e.sibling;
  }
  function ph(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ni(e), e.flags & 2048 && Gl(9, e, e.return);
        break;
      case 3:
        ni(e);
        break;
      case 12:
        ni(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Du(e)) : ni(e);
        break;
      default:
        ni(e);
    }
  }
  function Du(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          lt = a, yh(
            a,
            e
          );
        }
      gh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Gl(8, t, t.return), Du(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, Du(t));
          break;
        default:
          Du(t);
      }
      e = e.sibling;
    }
  }
  function yh(e, t) {
    for (; lt !== null; ) {
      var l = lt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Gl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Gn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, lt = a;
      else
        e: for (l = e; lt !== null; ) {
          a = lt;
          var n = a.sibling, i = a.return;
          if (sh(a), a === l) {
            lt = null;
            break e;
          }
          if (n !== null) {
            n.return = i, lt = n;
            break e;
          }
          lt = i;
        }
    }
  }
  var p0 = {
    getCacheForType: function(e) {
      var t = nt(Je), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return nt(Je).controller.signal;
    }
  }, y0 = typeof WeakMap == "function" ? WeakMap : Map, ze = 0, Le = null, Ee = null, Oe = 0, _e = 0, wt = null, Xl = !1, tn = !1, ar = !1, Sl = 0, Ze = 0, Vl = 0, Sa = 0, _u = 0, Ct = 0, ln = 0, ii = null, xt = null, nr = !1, Ru = 0, bh = 0, Uu = 1 / 0, Hu = null, kl = null, Ve = 0, Kt = null, ja = null, il = 0, ir = 0, ur = null, xh = null, an = null, nn = null, un = null, ui = 0, Lu = null;
  function zt() {
    return (ze & 2) !== 0 && Oe !== 0 ? Oe & -Oe : re.T !== null ? gr() : jo();
  }
  function Sh() {
    if (Ct === 0)
      if ((Oe & 536870912) === 0 || je) {
        var e = zi;
        zi <<= 1, (zi & 3932160) === 0 && (zi = 262144), Ct = e;
      } else Ct = 536870912;
    return e = it.current, e !== null && (e.flags |= 32), Ct;
  }
  function sn(e, t) {
    if (t != null) {
      var l = e.stateNode, a = l.ref;
      a === null && (a = l.ref = tm(
        fl(e.memoizedProps, l)
      )), nn === null && (nn = []), nn.push(t.bind(null, a));
    }
  }
  function St(e, t, l) {
    (e === Le && (_e === 2 || _e === 9) || e.cancelPendingCommit !== null) && (cn(e, 0), Zl(
      e,
      Oe,
      Ct,
      !1
    )), Mn(e, l), ((ze & 2) === 0 || e !== Le) && (e === Le && ((ze & 2) === 0 && (Sa |= l), Ze === 4 && Zl(
      e,
      Oe,
      Ct,
      !1
    )), ul(e));
  }
  function jh(e, t, l) {
    if ((ze & 6) !== 0) throw Error(r(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || On(e, t), n = a ? S0(e, t) : cr(e, t, !0), i = a;
    do {
      if (n === 0) {
        tn && !a && Zl(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, i && !b0(l)) {
          n = cr(e, t, !1), i = !1;
          continue;
        }
        if (n === 2) {
          if (i = t, e.errorRecoveryDisabledLanes & i)
            var s = 0;
          else
            s = e.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
          if (s !== 0) {
            t = s;
            e: {
              var o = e;
              n = ii;
              var m = o.current.memoizedState.isDehydrated;
              if (m && (cn(o, s).flags |= 256), s = cr(
                o,
                s,
                !1
              ), s !== 2 && s !== 6) {
                if (ar && !m) {
                  o.errorRecoveryDisabledLanes |= i, Sa |= i, n = 4;
                  break e;
                }
                i = xt, xt = n, i !== null && (xt === null ? xt = i : xt.push.apply(
                  xt,
                  i
                ));
              }
              n = s;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          cn(e, 0), Zl(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, i = n, i) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Zl(
                a,
                t,
                Ct,
                !Xl
              );
              break e;
            case 2:
              xt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (n = Ru + 300 - jt(), 10 < n)) {
            if (Zl(
              a,
              t,
              Ct,
              !Xl
            ), _i(a, 0, !0) !== 0) break e;
            il = t, a.timeoutHandle = Mr(
              Nh.bind(
                null,
                a,
                l,
                xt,
                Hu,
                nr,
                t,
                Ct,
                Sa,
                ln,
                Xl,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          Nh(
            a,
            l,
            xt,
            Hu,
            nr,
            t,
            Ct,
            Sa,
            ln,
            Xl,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ul(e);
  }
  function Nh(e, t, l, a, n, i, s, o, m, j, w, Y, b, M) {
    e.timeoutHandle = -1;
    var te = t.subtreeFlags, fe = (i & 335544064) === i;
    if (Y = null, (fe || te & 8192 || (te & 16785408) === 16785408) && (Y = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Wt
    }, At = null, vh(
      t,
      i,
      Y
    ), fe && (te = Y, fe = e.containerInfo, fe = (fe.nodeType === 9 ? fe : fe.ownerDocument).__reactViewTransition, fe != null && (te.count++, te.waitingForViewTransition = !0, te = mi.bind(te), fe.finished.then(te, te))), te = (i & 62914560) === i ? Ru - jt() : (i & 4194048) === i ? bh - jt() : 0, te = Np(
      Y,
      te
    ), te !== null)) {
      il = i, e.cancelPendingCommit = te(
        zh.bind(
          null,
          e,
          t,
          i,
          l,
          a,
          n,
          s,
          o,
          m,
          j,
          w,
          Y,
          null,
          b,
          M
        )
      ), Zl(e, i, s, !j);
      return;
    }
    zh(
      e,
      t,
      i,
      l,
      a,
      n,
      s,
      o,
      m,
      j,
      w,
      Y
    );
  }
  function b0(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], i = n.getSnapshot;
          n = n.value;
          try {
            if (!Ot(i(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = t.child, t.subtreeFlags & 16384 && l !== null)
        l.return = t, t = l;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Zl(e, t, l, a) {
    t = po(e, t), t &= ~_u, t &= ~Sa, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var i = 31 - Et(n), s = 1 << i;
      a[i] = -1, n &= ~s;
    }
    l !== 0 && bo(e, l, t);
  }
  function Bu() {
    return (ze & 6) === 0 ? (si(0), !1) : !0;
  }
  function sr() {
    if (Ee !== null) {
      if (_e === 0)
        var e = Ee.return;
      else
        e = Ee, vl = ra = null, vc(e), Ka = null, Vn = 0, e = Ee;
      for (; e !== null; )
        Zd(e.alternate, e), e = e.return;
      Ee = null;
    }
  }
  function cn(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, X0(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), il = 0, sr(), Le = e, Ee = l = hl(e.current, null), Oe = t, _e = 0, wt = null, Xl = !1, tn = On(e, t), ar = !1, ln = Ct = _u = Sa = Vl = Ze = 0, xt = ii = null, nr = !1, Sl = po(e, t), Zi(), l;
  }
  function Eh(e, t) {
    be = null, re.H = pu, t === Za || t === au ? (t = zf(), _e = 3) : t === lc ? (t = zf(), _e = 4) : _e = t === Cc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, wt = t, Ee === null && (Ze = 1, yu(
      e,
      Ht(t, e.current)
    ));
  }
  function Th() {
    var e = it.current;
    return e === null ? !0 : (Oe & 4194048) === Oe ? ft === null : (Oe & 62914560) === Oe || (Oe & 536870912) !== 0 ? e === ft : !1;
  }
  function Oh() {
    var e = re.H;
    return re.H = pu, e === null ? pu : e;
  }
  function Mh() {
    var e = re.A;
    return re.A = p0, e;
  }
  function Yu() {
    Ze = 4, Xl || (Oe & 4194048) !== Oe && it.current !== null || (tn = !0), (Vl & 134217727) === 0 && (Sa & 134217727) === 0 || Le === null || Zl(
      Le,
      Oe,
      Ct,
      !1
    );
  }
  function cr(e, t, l) {
    var a = ze;
    ze |= 2;
    var n = Oh(), i = Mh();
    (Le !== e || Oe !== t) && (Hu = null, cn(e, t)), t = !1;
    var s = Ze;
    e: do
      try {
        if (_e !== 0 && Ee !== null) {
          var o = Ee, m = wt;
          switch (_e) {
            case 8:
              sr(), s = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              it.current === null && (t = !0);
              var j = _e;
              if (_e = 0, wt = null, rn(e, o, m, j), l && tn) {
                s = 0;
                break e;
              }
              break;
            default:
              j = _e, _e = 0, wt = null, rn(e, o, m, j);
          }
        }
        x0(), s = Ze;
        break;
      } catch (w) {
        Eh(e, w);
      }
    while (!0);
    return t && e.shellSuspendCounter++, vl = ra = null, ze = a, re.H = n, re.A = i, Ee === null && (Le = null, Oe = 0, Zi()), s;
  }
  function x0() {
    for (; Ee !== null; ) Ah(Ee);
  }
  function S0(e, t) {
    var l = ze;
    ze |= 2;
    var a = Oh(), n = Mh();
    Le !== e || Oe !== t ? (Hu = null, Uu = jt() + 500, cn(e, t)) : tn = On(
      e,
      t
    );
    e: do
      try {
        if (_e !== 0 && Ee !== null) {
          t = Ee;
          var i = wt;
          t: switch (_e) {
            case 1:
              _e = 0, wt = null, rn(e, t, i, 1);
              break;
            case 2:
            case 9:
              if (wf(i)) {
                _e = 0, wt = null, wh(t);
                break;
              }
              t = function() {
                _e !== 2 && _e !== 9 || Le !== e || (_e = 7), ul(e);
              }, i.then(t, t);
              break e;
            case 3:
              _e = 7;
              break e;
            case 4:
              _e = 5;
              break e;
            case 7:
              wf(i) ? (_e = 0, wt = null, wh(t)) : (_e = 0, wt = null, rn(e, t, i, 7));
              break;
            case 5:
              var s = null;
              switch (Ee.tag) {
                case 26:
                  s = Ee.memoizedState;
                case 5:
                case 27:
                  var o = Ee;
                  if (s ? xm(s) : o.stateNode.complete) {
                    _e = 0, wt = null;
                    var m = o.sibling;
                    if (m !== null) Ee = m;
                    else {
                      var j = o.return;
                      j !== null ? (Ee = j, qu(j)) : Ee = null;
                    }
                    break t;
                  }
              }
              _e = 0, wt = null, rn(e, t, i, 5);
              break;
            case 6:
              _e = 0, wt = null, rn(e, t, i, 6);
              break;
            case 8:
              sr(), Ze = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        j0();
        break;
      } catch (w) {
        Eh(e, w);
      }
    while (!0);
    return vl = ra = null, re.H = a, re.A = n, ze = l, Ee !== null ? 0 : (Le = null, Oe = 0, Zi(), Ze);
  }
  function j0() {
    for (; Ee !== null && !Yv(); )
      Ah(Ee);
  }
  function Ah(e) {
    var t = Vd(e.alternate, e, Sl);
    e.memoizedProps = e.pendingProps, t === null ? qu(e) : Ee = t;
  }
  function wh(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Ld(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Oe
        );
        break;
      case 11:
        t = Ld(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Oe
        );
        break;
      case 5:
        vc(t);
        var a = t;
        a === et && (je ? (Ii(a), a.tag === 5 && a.stateNode != null && (Ye = a.stateNode)) : (Ii(a), je = !0));
      default:
        Zd(l, t), t = Ee = yf(t, Sl), t = Vd(l, t, Sl);
    }
    e.memoizedProps = e.pendingProps, t === null ? qu(e) : Ee = t;
  }
  function rn(e, t, l, a) {
    vl = ra = null, vc(t), Ka = null, Vn = 0;
    var n = t.return;
    try {
      if (r0(
        e,
        n,
        t,
        l,
        Oe
      )) {
        Ze = 1, yu(
          e,
          Ht(l, e.current)
        ), Ee = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw Ee = n, i;
      Ze = 1, yu(
        e,
        Ht(l, e.current)
      ), Ee = null;
      return;
    }
    t.flags & 32768 ? (je || a === 1 ? e = !0 : tn || (Oe & 536870912) !== 0 ? e = !1 : (Xl = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = it.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Ch(t, e)) : qu(t);
  }
  function qu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Ch(
          t,
          Xl
        );
        return;
      }
      e = t.return;
      var l = h0(
        t.alternate,
        t,
        Sl
      );
      if (l !== null) {
        Ee = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ee = t;
        return;
      }
      Ee = t = e;
    } while (t !== null);
    Ze === 0 && (Ze = 5);
  }
  function Ch(e, t) {
    do {
      var l = m0(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, Ee = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ee = e;
        return;
      }
      Ee = e = l;
    } while (e !== null);
    Ze = 6, Ee = null;
  }
  function zh(e, t, l, a, n, i, s, o, m, j, w, Y) {
    e.cancelPendingCommit = null;
    do
      Gu();
    while (Ve !== 0);
    if ((ze & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === Le && (Ee = Le = null, Oe = 0), ja = t, Kt = e, il = l, ur = n, xh = a, N0(
        e,
        t,
        l,
        s,
        o,
        m,
        Y
      );
    }
  }
  function N0(e, t, l, a, n, i, s) {
    var o = t.lanes | t.childLanes;
    if (ir = o, o |= Xs, Fv(
      e,
      l,
      o,
      a,
      n,
      i
    ), nn = null, (l & 335544064) === l ? (un = $g(e), a = 10262) : (un = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, w0(wi, function() {
      return dr(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Ou = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = re.T, re.T = null, n = ge.p, ge.p = 2, i = ze, ze |= 4;
      try {
        v0(e, t, l);
      } finally {
        ze = i, ge.p = n, re.T = a;
      }
    }
    Ve = 1, Ou ? an = F0(
      s,
      e.containerInfo,
      un,
      rr,
      or,
      T0,
      fr,
      dr,
      E0
    ) : (rr(), or(), fr());
  }
  function E0(e) {
    if (Ve !== 0) {
      var t = Kt.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function T0() {
    Ve === 3 && (Ve = 0, hh(ja, Kt), Ve = 4);
  }
  function rr() {
    if (Ve === 1) {
      Ve = 0;
      var e = Kt, t = ja, l = il, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = re.T, re.T = null;
        var n = ge.p;
        ge.p = 2;
        var i = ze;
        ze |= 4;
        try {
          li = wu = !1, fh(t, e, l), l = Er;
          var s = cf(e.containerInfo), o = l.focusedElem, m = l.selectionRange;
          if (s !== o && o && o.ownerDocument && sf(
            o.ownerDocument.documentElement,
            o
          )) {
            if (m !== null && Bs(o)) {
              var j = m.start, w = m.end;
              if (w === void 0 && (w = j), "selectionStart" in o)
                o.selectionStart = j, o.selectionEnd = Math.min(
                  w,
                  o.value.length
                );
              else {
                var Y = o.ownerDocument || document, b = Y && Y.defaultView || window;
                if (b.getSelection) {
                  var M = b.getSelection(), te = o.textContent.length, fe = Math.min(m.start, te), xe = m.end === void 0 ? fe : Math.min(m.end, te);
                  !M.extend && fe > xe && (s = xe, xe = fe, fe = s);
                  var S = uf(
                    o,
                    fe
                  ), y = uf(
                    o,
                    xe
                  );
                  if (S && y && (M.rangeCount !== 1 || M.anchorNode !== S.node || M.anchorOffset !== S.offset || M.focusNode !== y.node || M.focusOffset !== y.offset)) {
                    var T = Y.createRange();
                    T.setStart(S.node, S.offset), M.removeAllRanges(), fe > xe ? (M.addRange(T), M.extend(y.node, y.offset)) : (T.setEnd(y.node, y.offset), M.addRange(T));
                  }
                }
              }
            }
            for (Y = [], M = o; M = M.parentNode; )
              M.nodeType === 1 && Y.push({
                element: M,
                left: M.scrollLeft,
                top: M.scrollTop
              });
            for (typeof o.focus == "function" && o.focus(), o = 0; o < Y.length; o++) {
              var B = Y[o];
              B.element.scrollLeft = B.left, B.element.scrollTop = B.top;
            }
          }
          pn = !!Nr, Er = Nr = null;
        } finally {
          ze = i, ge.p = n, re.T = a;
        }
      }
      e.current = t, Ve = 2;
    }
  }
  function or() {
    if (Ve === 2) {
      Ve = 0;
      var e = Kt, t = ja, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = re.T, re.T = null;
        var a = ge.p;
        ge.p = 2;
        var n = ze;
        ze |= 4;
        try {
          ih(e, t.alternate, t);
        } finally {
          ze = n, ge.p = a, re.T = l;
        }
      }
      Ve = 3;
    }
  }
  function fr() {
    if (Ve === 4 || Ve === 3) {
      Ve = 0;
      var e = an;
      an = null, qv();
      var t = Kt, l = ja, a = il, n = xh, i = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Ve = 5 : (Ve = 0, ja = Kt = null, Dh(t, t.pendingLanes)), i = t.pendingLanes, i === 0 && (kl = null), xs(a), l = l.stateNode, Nt && typeof Nt.onCommitFiberRoot == "function")
        try {
          Nt.onCommitFiberRoot(
            Tn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = re.T, i = ge.p, ge.p = 2, re.T = null;
        try {
          for (var s = t.onRecoverableError, o = 0; o < n.length; o++) {
            var m = n[o];
            s(m.value, {
              componentStack: m.stack
            });
          }
        } finally {
          re.T = l, ge.p = i;
        }
      }
      if (n = nn, s = un, un = null, n !== null && (nn = null, s === null && (s = []), e !== null))
        for (m = 0; m < n.length; m++)
          l = (0, n[m])(
            s
          ), l !== void 0 && e.finished.finally(l);
      (il & 3) !== 0 && Gu(), ul(t), i = t.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? t === Lu ? ui++ : (ui = 0, Lu = t) : (ui = 0, Lu = null), si(0);
    }
  }
  function Dh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Gn(t)));
  }
  function Gu() {
    return an !== null && (an.skipTransition(), an = null), rr(), or(), fr(), dr();
  }
  function dr() {
    if (Ve !== 5) return !1;
    var e = Kt, t = ir;
    ir = 0;
    var l = xs(il), a = re.T, n = ge.p;
    try {
      ge.p = 32 > l ? 32 : l, re.T = null, l = ur, ur = null;
      var i = Kt, s = il;
      if (Ve = 0, ja = Kt = null, il = 0, (ze & 6) !== 0) throw Error(r(331));
      var o = ze;
      if (ze |= 4, ph(i.current), mh(
        i,
        i.current,
        s,
        l
      ), ze = o, si(0, !1), Nt && typeof Nt.onPostCommitFiberRoot == "function")
        try {
          Nt.onPostCommitFiberRoot(Tn, i);
        } catch {
        }
      return !0;
    } finally {
      ge.p = n, re.T = a, Dh(e, t);
    }
  }
  function _h(e, t, l) {
    t = Ht(l, t), t = wc(e.stateNode, t, 2), e = Ll(e, t, 2), e !== null && (Mn(e, 2), ul(e));
  }
  function Re(e, t, l) {
    if (e.tag === 3)
      _h(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          _h(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (kl === null || !kl.has(a))) {
            e = Ht(l, e), l = wd(2), a = Ll(t, l, 2), a !== null && (Cd(
              l,
              a,
              t,
              e
            ), Mn(a, 2), ul(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function hr(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new y0();
      var n = /* @__PURE__ */ new Set();
      a.set(t, n);
    } else
      n = a.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(t, n));
    n.has(l) || (ar = !0, n.add(l), e = O0.bind(null, e, t, l), t.then(e, e));
  }
  function O0(e, t, l) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Le === e && (Oe & l) === l && ((Ze === 4 || Ze === 3 && (Oe & 62914560) === Oe && 300 > jt() - Ru) && (ze & 2) === 0 ? cn(e, 0) : _u |= l, ln === Oe && (ln = 0)), ul(e);
  }
  function Rh(e, t) {
    t === 0 && (t = yo()), e = ua(e, t), e !== null && (Mn(e, t), ul(e));
  }
  function M0(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), Rh(e, l);
  }
  function A0(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, n = e.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    a !== null && a.delete(t), Rh(e, l);
  }
  function w0(e, t) {
    return gs(e, t);
  }
  var on = null, fn = null, mr = !1, Qu = !1, vr = !1, Kl = 0;
  function ul(e) {
    e !== fn && e.next === null && (fn === null ? on = fn = e : fn = fn.next = e), Qu = !0, mr || (mr = !0, z0());
  }
  function si(e, t) {
    if (!vr && Qu) {
      vr = !0;
      do
        for (var l = !1, a = on; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var s = a.suspendedLanes, o = a.pingedLanes;
              i = (1 << 31 - Et(42 | e) + 1) - 1, i &= n & ~(s & ~o), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, Bh(a, i));
          } else
            i = Oe, i = _i(
              a,
              a === Le ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || On(a, i) || (l = !0, Bh(a, i));
          a = a.next;
        }
      while (l);
      vr = !1;
    }
  }
  function C0() {
    Uh();
  }
  function Uh() {
    Qu = mr = !1;
    var e = 0;
    Kl !== 0 && Q0() && (e = Kl);
    for (var t = jt(), l = null, a = on; a !== null; ) {
      var n = a.next, i = Hh(a, t);
      i === 0 ? (a.next = null, l === null ? on = n : l.next = n, n === null && (fn = l)) : (l = a, (e !== 0 || (i & 3) !== 0) && (Qu = !0)), a = n;
    }
    Ve !== 0 && Ve !== 5 || si(e), Kl !== 0 && (Kl = 0);
  }
  function Hh(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, n = e.expirationTimes, i = e.pendingLanes & -62914561; 0 < i; ) {
      var s = 31 - Et(i), o = 1 << s, m = n[s];
      m === -1 ? ((o & l) === 0 || (o & a) !== 0) && (n[s] = Jv(o, t)) : m <= t && (e.expiredLanes |= o), i &= ~o;
    }
    if (t = Le, l = Oe, l = _i(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (_e === 2 || _e === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && ps(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || On(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && ps(a), xs(l)) {
        case 2:
        case 8:
          l = vo;
          break;
        case 32:
          l = wi;
          break;
        case 268435456:
          l = go;
          break;
        default:
          l = wi;
      }
      return a = Lh.bind(null, e), l = gs(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && ps(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Lh(e, t) {
    if (Ve !== 0 && Ve !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (Gu() && e.callbackNode !== l)
      return null;
    var a = Oe;
    return a = _i(
      e,
      e === Le ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (jh(e, a, t), Hh(e, jt()), e.callbackNode != null && e.callbackNode === l ? Lh.bind(null, e) : null);
  }
  function Bh(e, t) {
    if (Gu()) return null;
    jh(e, t, !0);
  }
  function z0() {
    V0(function() {
      (ze & 6) !== 0 ? gs(
        mo,
        C0
      ) : Uh();
    });
  }
  function gr() {
    if (Kl === 0) {
      var e = da;
      e === 0 && (e = Ci, Ci <<= 1, (Ci & 261888) === 0 && (Ci = 256)), Kl = e;
    }
    return Kl;
  }
  function Yh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Bi(e);
  }
  function D0(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var i = Yh(
        (n[gt] || null).action
      ), s = a.submitter;
      s && (t = (t = s[gt] || null) ? Yh(t.formAction) : s.getAttribute("formAction"), t !== null && (i = t, s = null));
      var o = new Qi(
        "action",
        "action",
        null,
        a,
        n
      );
      e.push({
        event: o,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Kl !== 0) {
                  var m = new FormData(n, s);
                  Ec(
                    l,
                    {
                      pending: !0,
                      data: m,
                      method: n.method,
                      action: i
                    },
                    null,
                    m
                  );
                }
              } else
                typeof i == "function" && (o.preventDefault(), m = new FormData(n, s), Ec(
                  l,
                  {
                    pending: !0,
                    data: m,
                    method: n.method,
                    action: i
                  },
                  i,
                  m
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var pr = 0; pr < Qs.length; pr++) {
    var yr = Qs[pr], _0 = yr.toLowerCase(), R0 = yr[0].toUpperCase() + yr.slice(1);
    Xt(
      _0,
      "on" + R0
    );
  }
  Xt(ff, "onAnimationEnd"), Xt(df, "onAnimationIteration"), Xt(hf, "onAnimationStart"), Xt("dblclick", "onDoubleClick"), Xt("focusin", "onFocus"), Xt("focusout", "onBlur"), Xt(Xg, "onTransitionRun"), Xt(Vg, "onTransitionStart"), Xt(kg, "onTransitionCancel"), Xt(mf, "onTransitionEnd"), Da("onMouseEnter", ["mouseout", "mouseover"]), Da("onMouseLeave", ["mouseout", "mouseover"]), Da("onPointerEnter", ["pointerout", "pointerover"]), Da("onPointerLeave", ["pointerout", "pointerover"]), aa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), aa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), aa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), aa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), aa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), aa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ci = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), U0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ci)
  );
  function qh(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l], n = a.event;
      a = a.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var s = a.length - 1; 0 <= s; s--) {
            var o = a[s], m = o.instance, j = o.currentTarget;
            if (o = o.listener, m !== i && n.isPropagationStopped())
              break e;
            i = o, n.currentTarget = j;
            try {
              i(n);
            } catch (w) {
              ki(w);
            }
            n.currentTarget = null, i = m;
          }
        else
          for (s = 0; s < a.length; s++) {
            if (o = a[s], m = o.instance, j = o.currentTarget, o = o.listener, m !== i && n.isPropagationStopped())
              break e;
            i = o, n.currentTarget = j;
            try {
              i(n);
            } catch (w) {
              ki(w);
            }
            n.currentTarget = null, i = m;
          }
      }
    }
  }
  function Te(e, t) {
    var l = t[Eo];
    l === void 0 && (l = t[Eo] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (Gh(t, e, 2, !1), l.add(a));
  }
  function br(e, t, l) {
    var a = 0;
    t && (a |= 4), Gh(
      l,
      e,
      a,
      t
    );
  }
  var Xu = "_reactListening" + Math.random().toString(36).slice(2);
  function xr(e) {
    if (!e[Xu]) {
      e[Xu] = !0, Mo.forEach(function(l) {
        l !== "selectionchange" && (U0.has(l) || br(l, !1, e), br(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Xu] || (t[Xu] = !0, br("selectionchange", !1, t));
    }
  }
  function Gh(e, t, l, a) {
    switch (Cm(t)) {
      case 2:
        var n = Mp;
        break;
      case 8:
        n = Ap;
        break;
      default:
        n = qr;
    }
    l = n.bind(
      null,
      t,
      l,
      e
    ), n = void 0, !As || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), a ? n !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, l, !0) : n !== void 0 ? e.addEventListener(t, l, {
      passive: n
    }) : e.addEventListener(t, l, !1);
  }
  function Sr(e, t, l, a, n) {
    var i = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var s = a.tag;
        if (s === 3 || s === 4) {
          var o = a.stateNode.containerInfo;
          if (o === n) break;
          if (s === 4)
            for (s = a.return; s !== null; ) {
              var m = s.tag;
              if ((m === 3 || m === 4) && s.stateNode.containerInfo === n)
                return;
              s = s.return;
            }
          for (; o !== null; ) {
            if (s = la(o), s === null) return;
            if (m = s.tag, m === 5 || m === 6 || m === 26 || m === 27) {
              a = i = s;
              continue e;
            }
            o = o.parentNode;
          }
        }
        a = a.return;
      }
    qo(function() {
      var j = i, w = Os(l), Y = [];
      e: {
        var b = vf.get(e);
        if (b !== void 0) {
          var M = Qi, te = e;
          switch (e) {
            case "keypress":
              if (qi(l) === 0) break e;
            case "keydown":
            case "keyup":
              M = bg;
              break;
            case "focusin":
              te = "focus", M = Ds;
              break;
            case "focusout":
              te = "blur", M = Ds;
              break;
            case "beforeblur":
            case "afterblur":
              M = Ds;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              M = Xo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              M = sg;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              M = Eg;
              break;
            case ff:
            case df:
            case hf:
              M = og;
              break;
            case mf:
              M = Og;
              break;
            case "scroll":
            case "scrollend":
              M = ig;
              break;
            case "wheel":
              M = Ag;
              break;
            case "copy":
            case "cut":
            case "paste":
              M = dg;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              M = ko;
              break;
            case "submit":
              M = jg;
              break;
            case "toggle":
            case "beforetoggle":
              M = Cg;
          }
          var fe = (t & 4) !== 0, xe = !fe && (e === "scroll" || e === "scrollend"), S = fe ? b !== null ? b + "Capture" : null : b;
          fe = [];
          for (var y = j, T; y !== null; ) {
            var B = y;
            if (T = B.stateNode, B = B.tag, B !== 5 && B !== 26 && B !== 27 || T === null || S === null || (B = Cn(y, S), B != null && fe.push(
              ri(y, B, T)
            )), xe) break;
            y = y.return;
          }
          0 < fe.length && (b = new M(
            b,
            te,
            null,
            l,
            w
          ), Y.push({ event: b, listeners: fe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (M = e === "mouseover" || e === "pointerover", b = e === "mouseout" || e === "pointerout", M && l !== Ts && (te = l.relatedTarget || l.fromElement) && (la(te) || te[wa]))
            break e;
          (b || M) && (te = w.window === w ? w : (M = w.ownerDocument) ? M.defaultView || M.parentWindow : window, b ? (M = l.relatedTarget || l.toElement, b = j, M = M ? la(M) : null, M !== null && (xe = p(M), fe = M.tag, M !== xe || fe !== 5 && fe !== 27 && fe !== 6) && (M = null)) : (b = null, M = j), b !== M && (fe = Xo, B = "onMouseLeave", S = "onMouseEnter", y = "mouse", (e === "pointerout" || e === "pointerover") && (fe = ko, B = "onPointerLeave", S = "onPointerEnter", y = "pointer"), xe = b == null ? te : wn(b), T = M == null ? te : wn(M), te = new fe(
            B,
            y + "leave",
            b,
            l,
            w
          ), te.target = xe, te.relatedTarget = T, B = null, la(w) === j && (fe = new fe(
            S,
            y + "enter",
            M,
            l,
            w
          ), fe.target = T, fe.relatedTarget = xe, B = fe), xe = B, fe = b && M ? J(
            b,
            M,
            H0
          ) : null, b !== null && Qh(
            Y,
            te,
            b,
            fe,
            !1
          ), M !== null && xe !== null && Qh(
            Y,
            xe,
            M,
            fe,
            !0
          )));
        }
        e: {
          if (b = j ? wn(j) : window, M = b.nodeName && b.nodeName.toLowerCase(), M === "select" || M === "input" && b.type === "file")
            var se = Po;
          else if ($o(b))
            if (ef)
              se = qg;
            else {
              se = Bg;
              var Me = Lg;
            }
          else
            M = b.nodeName, !M || M.toLowerCase() !== "input" || b.type !== "checkbox" && b.type !== "radio" ? j && Es(j.elementType) && (se = Po) : se = Yg;
          if (se && (se = se(e, j))) {
            Io(
              Y,
              se,
              l,
              w
            );
            break e;
          }
          Me && Me(e, b, j);
        }
        switch (Me = j ? wn(j) : window, e) {
          case "focusin":
            ($o(Me) || Me.contentEditable === "true") && (Ba = Me, Ys = j, Bn = null);
            break;
          case "focusout":
            Bn = Ys = Ba = null;
            break;
          case "mousedown":
            qs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            qs = !1, rf(Y, l, w);
            break;
          case "selectionchange":
            if (Qg) break;
          case "keydown":
          case "keyup":
            rf(Y, l, w);
        }
        var ve;
        if (Rs)
          e: {
            switch (e) {
              case "compositionstart":
                var pe = "onCompositionStart";
                break e;
              case "compositionend":
                pe = "onCompositionEnd";
                break e;
              case "compositionupdate":
                pe = "onCompositionUpdate";
                break e;
            }
            pe = void 0;
          }
        else
          La ? Fo(e, l) && (pe = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (pe = "onCompositionStart");
        pe && (Zo && l.locale !== "ko" && (La || pe !== "onCompositionStart" ? pe === "onCompositionEnd" && La && (ve = Go()) : (Al = w, ws = "value" in Al ? Al.value : Al.textContent, La = !0)), Me = Vu(j, pe), 0 < Me.length && (pe = new Vo(
          pe,
          e,
          null,
          l,
          w
        ), Y.push({ event: pe, listeners: Me }), ve ? pe.data = ve : (ve = Wo(l), ve !== null && (pe.data = ve)))), (ve = Dg ? _g(e, l) : Rg(e, l)) && (pe = Vu(j, "onBeforeInput"), 0 < pe.length && (Me = new Vo(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          w
        ), Y.push({
          event: Me,
          listeners: pe
        }), Me.data = ve)), D0(
          Y,
          e,
          j,
          l,
          w
        );
      }
      qh(Y, t);
    });
  }
  function ri(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function Vu(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = Cn(e, l), n != null && a.unshift(
        ri(e, n, i)
      ), n = Cn(e, t), n != null && a.push(
        ri(e, n, i)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function H0(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Qh(e, t, l, a, n) {
    for (var i = t._reactName, s = []; l !== null && l !== a; ) {
      var o = l, m = o.alternate, j = o.stateNode;
      if (o = o.tag, m !== null && m === a) break;
      o !== 5 && o !== 26 && o !== 27 || j === null || (m = j, n ? (j = Cn(l, i), j != null && s.unshift(
        ri(l, j, m)
      )) : n || (j = Cn(l, i), j != null && s.push(
        ri(l, j, m)
      ))), l = l.return;
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var L0 = /\r\n?/g, B0 = /\u0000|\uFFFD/g;
  function Xh(e) {
    return (typeof e == "string" ? e : "" + e).replace(L0, `
`).replace(B0, "");
  }
  function Vh(e, t) {
    return t = Xh(t), Xh(e) === t;
  }
  function Ue(e, t, l, a, n, i) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Ra(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Ra(e, "" + a);
        else return;
        break;
      case "className":
        Li(e, "class", a);
        break;
      case "tabIndex":
        Li(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Li(e, l, a);
        break;
      case "style":
        Bo(e, a, i);
        return;
      case "data":
        if (t !== "object") {
          Li(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = Bi(a), e.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof i == "function" && (l === "formAction" ? (t !== "input" && Ue(e, t, "name", n.name, n, null), Ue(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Ue(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Ue(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Ue(e, t, "encType", n.encType, n, null), Ue(e, t, "method", n.method, n, null), Ue(e, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = Bi(a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = Wt);
        return;
      case "onScroll":
        a != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Te("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(r(60));
            i?.__html !== l && (e.innerHTML = l);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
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
          e.removeAttribute("xlink:href");
          break;
        }
        l = Bi(a), e.setAttributeNS(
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
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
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
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, "") : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(l) : e.setAttribute(l, a);
        break;
      case "popover":
        Te("beforetoggle", e), Te("toggle", e), Hi(e, "popover", a);
        break;
      case "xlinkActuate":
        rl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        rl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        rl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        rl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        rl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        rl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        rl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        rl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        rl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Hi(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = ag.get(l) || l, Hi(e, l, a);
        else return;
    }
    Ce = !0;
  }
  function jr(e, t, l, a, n, i) {
    switch (l) {
      case "style":
        Bo(e, a, i);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(r(60));
            i?.__html !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Ra(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ra(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Te("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = Wt);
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
        if (!Ao.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), i = l.slice(2, n ? l.length - 7 : void 0), t = e[gt] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(i, t, n), typeof a == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(i, a, n);
              break e;
            }
            Ce = !0, l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : Hi(e, l, a);
          }
        return;
    }
    Ce = !0;
  }
  function ct(e, t, l) {
    switch (t) {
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
        Te("error", e), Te("load", e);
        var a = !1, n = !1, i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var s = l[i];
            if (s != null)
              switch (i) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  Ue(e, t, i, s, l, null);
              }
          }
        n && Ue(e, t, "srcSet", l.srcSet, l, null), a && Ue(e, t, "src", l.src, l, null);
        return;
      case "input":
        Te("invalid", e);
        var o = i = s = n = null, m = null, j = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var w = l[a];
            if (w != null)
              switch (a) {
                case "name":
                  n = w;
                  break;
                case "type":
                  s = w;
                  break;
                case "checked":
                  m = w;
                  break;
                case "defaultChecked":
                  j = w;
                  break;
                case "value":
                  i = w;
                  break;
                case "defaultValue":
                  o = w;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (w != null)
                    throw Error(r(137, t));
                  break;
                default:
                  Ue(e, t, a, w, l, null);
              }
          }
        Ro(
          e,
          i,
          o,
          m,
          j,
          s,
          n,
          !1
        );
        return;
      case "select":
        Te("invalid", e), a = s = i = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (o = l[n], o != null))
            switch (n) {
              case "value":
                i = o;
                break;
              case "defaultValue":
                s = o;
                break;
              case "multiple":
                a = o;
              default:
                Ue(e, t, n, o, l, null);
            }
        t = i, l = s, e.multiple = !!a, t != null ? _a(e, !!a, t, !1) : l != null && _a(e, !!a, l, !0);
        return;
      case "textarea":
        Te("invalid", e), i = n = a = null;
        for (s in l)
          if (l.hasOwnProperty(s) && (o = l[s], o != null))
            switch (s) {
              case "value":
                a = o;
                break;
              case "defaultValue":
                n = o;
                break;
              case "children":
                i = o;
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(r(91));
                break;
              default:
                Ue(e, t, s, o, l, null);
            }
        Ho(e, a, n, i);
        return;
      case "option":
        for (m in l)
          l.hasOwnProperty(m) && (a = l[m], a != null) && (m === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : Ue(e, t, m, a, l, null));
        return;
      case "dialog":
        Te("beforetoggle", e), Te("toggle", e), Te("cancel", e), Te("close", e);
        break;
      case "iframe":
      case "object":
        Te("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ci.length; a++)
          Te(ci[a], e);
        break;
      case "image":
        Te("error", e), Te("load", e);
        break;
      case "details":
        Te("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Te("error", e), Te("load", e);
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
        for (j in l)
          if (l.hasOwnProperty(j) && (a = l[j], a != null))
            switch (j) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                Ue(e, t, j, a, l, null);
            }
        return;
      default:
        if (Es(t)) {
          for (w in l)
            l.hasOwnProperty(w) && (a = l[w], a !== void 0 && jr(
              e,
              t,
              w,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (o in l)
      l.hasOwnProperty(o) && (a = l[o], a != null && Ue(e, t, o, a, l, null));
  }
  var Y0 = {};
  function q0(e, t, l, a) {
    switch (t) {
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
        var n = null, i = null, s = null, o = null, m = null, j = null, w = null;
        for (M in l) {
          var Y = l[M];
          if (l.hasOwnProperty(M) && Y != null)
            switch (M) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                m = Y;
              default:
                a.hasOwnProperty(M) || Ue(e, t, M, null, a, Y);
            }
        }
        for (var b in a) {
          var M = a[b];
          if (Y = l[b], a.hasOwnProperty(b) && (M != null || Y != null))
            switch (b) {
              case "type":
                M !== Y && (Ce = !0), i = M;
                break;
              case "name":
                M !== Y && (Ce = !0), n = M;
                break;
              case "checked":
                M !== Y && (Ce = !0), j = M;
                break;
              case "defaultChecked":
                M !== Y && (Ce = !0), w = M;
                break;
              case "value":
                M !== Y && (Ce = !0), s = M;
                break;
              case "defaultValue":
                M !== Y && (Ce = !0), o = M;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null)
                  throw Error(r(137, t));
                break;
              default:
                M !== Y && Ue(
                  e,
                  t,
                  b,
                  M,
                  a,
                  Y
                );
            }
        }
        js(
          e,
          s,
          o,
          m,
          j,
          w,
          i,
          n
        );
        return;
      case "select":
        M = s = o = b = null;
        for (i in l)
          if (m = l[i], l.hasOwnProperty(i) && m != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                M = m;
              default:
                a.hasOwnProperty(i) || Ue(
                  e,
                  t,
                  i,
                  null,
                  a,
                  m
                );
            }
        for (n in a)
          if (i = a[n], m = l[n], a.hasOwnProperty(n) && (i != null || m != null))
            switch (n) {
              case "value":
                i !== m && (Ce = !0), b = i;
                break;
              case "defaultValue":
                i !== m && (Ce = !0), o = i;
                break;
              case "multiple":
                i !== m && (Ce = !0), s = i;
              default:
                i !== m && Ue(
                  e,
                  t,
                  n,
                  i,
                  a,
                  m
                );
            }
        t = o, l = s, a = M, b != null ? _a(e, !!l, b, !1) : !!a != !!l && (t != null ? _a(e, !!l, t, !0) : _a(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        M = b = null;
        for (o in l)
          if (n = l[o], l.hasOwnProperty(o) && n != null && !a.hasOwnProperty(o))
            switch (o) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ue(e, t, o, null, a, n);
            }
        for (s in a)
          if (n = a[s], i = l[s], a.hasOwnProperty(s) && (n != null || i != null))
            switch (s) {
              case "value":
                n !== i && (Ce = !0), b = n;
                break;
              case "defaultValue":
                n !== i && (Ce = !0), M = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(r(91));
                break;
              default:
                n !== i && Ue(e, t, s, n, a, i);
            }
        Uo(e, b, M);
        return;
      case "option":
        for (var te in l)
          b = l[te], l.hasOwnProperty(te) && b != null && !a.hasOwnProperty(te) && (te === "selected" ? e.selected = !1 : Ue(
            e,
            t,
            te,
            null,
            a,
            b
          ));
        for (m in a)
          b = a[m], M = l[m], a.hasOwnProperty(m) && b !== M && (b != null || M != null) && (m === "selected" ? (b !== M && (Ce = !0), e.selected = b && typeof b != "function" && typeof b != "symbol") : Ue(
            e,
            t,
            m,
            b,
            a,
            M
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
        for (var fe in l)
          b = l[fe], l.hasOwnProperty(fe) && b != null && !a.hasOwnProperty(fe) && Ue(e, t, fe, null, a, b);
        for (j in a)
          if (b = a[j], M = l[j], a.hasOwnProperty(j) && b !== M && (b != null || M != null))
            switch (j) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (b != null)
                  throw Error(r(137, t));
                break;
              default:
                Ue(
                  e,
                  t,
                  j,
                  b,
                  a,
                  M
                );
            }
        return;
      default:
        if (Es(t)) {
          for (var xe in l)
            b = l[xe], l.hasOwnProperty(xe) && b !== void 0 && !a.hasOwnProperty(xe) && jr(
              e,
              t,
              xe,
              void 0,
              a,
              b
            );
          for (w in a)
            b = a[w], M = l[w], !a.hasOwnProperty(w) || b === M || b === void 0 && M === void 0 || jr(
              e,
              t,
              w,
              b,
              a,
              M
            );
          return;
        }
    }
    for (var S in l)
      b = l[S], l.hasOwnProperty(S) && b != null && !a.hasOwnProperty(S) && Ue(e, t, S, null, a, b);
    for (Y in a)
      b = a[Y], M = l[Y], !a.hasOwnProperty(Y) || b === M || b == null && M == null || Ue(e, t, Y, b, a, M);
  }
  function kh(e) {
    switch (e) {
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
  function G0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], i = n.transferSize, s = n.initiatorType, o = n.duration;
        if (i && o && kh(s)) {
          for (s = 0, o = n.responseEnd, a += 1; a < l.length; a++) {
            var m = l[a], j = m.startTime;
            if (j > o) break;
            var w = m.transferSize, Y = m.initiatorType;
            w && kh(Y) && (m = m.responseEnd, s += w * (m < o ? 1 : (o - j) / (m - j)));
          }
          if (--a, t += 8 * (i + s) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Nr = null, Er = null;
  function oi(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Zh(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Kh(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Jh(e, t, l, a) {
    return l = oi(
      l
    ).createElement(e), l[at] = a, l[gt] = t, ct(l, e, t), Pe(l), l;
  }
  function Tr(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Or = null;
  function Q0() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Or ? !1 : (Or = e, !0) : (Or = null, !1);
  }
  var Mr = typeof setTimeout == "function" ? setTimeout : void 0, X0 = typeof clearTimeout == "function" ? clearTimeout : void 0, Fh = typeof Promise == "function" ? Promise : void 0, Wh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Mr, V0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Fh < "u" ? function(e) {
    return Fh.resolve(null).then(e).catch(k0);
  } : Mr;
  function k0(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Jl(e) {
    return e === "head";
  }
  function $h(e, t) {
    var l = t, a = 0;
    do {
      var n = l.nextSibling;
      if (e.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(n), yn(t);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Ur(
            e.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = e.ownerDocument.head, Ur(l);
          for (var i = l.firstChild; i; ) {
            var s = i.nextSibling, o = i.nodeName;
            i[An] || o === "SCRIPT" || o === "STYLE" || o === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = s;
          }
        } else
          l === "body" && Ur(e.ownerDocument.body);
      l = n;
    } while (l);
    yn(t);
  }
  function Ih(e, t) {
    var l = e;
    e = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? t ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (t ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (e === 0) break;
          e--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || e++;
      l = a;
    } while (l);
  }
  function Ph(e, t, l) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, l != null && (e.style.viewTransitionClass = l), l = getComputedStyle(e), l.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var n = a = 0; n < t.length; n++) {
          var i = t[n];
          0 < i.width && 0 < i.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + l.paddingTop, e.marginBottom = "-" + l.paddingBottom);
    }
  }
  function em(e, t) {
    e = e.style, t = t.style;
    var l = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (l = t.display, e.display = l == null || typeof l == "boolean" ? "" : l, l = t.margin, l != null ? e.margin = l : (l = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = l == null || typeof l == "boolean" ? "" : l, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Z0(e, t, l) {
    return l = l.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= l.innerHeight && e.left <= l.innerWidth
    };
  }
  function Ar(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return Z0(t, l, e);
  }
  function K0(e) {
    return e.documentElement.clientHeight;
  }
  function J0(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function F0(e, t, l, a, n, i, s, o, m) {
    var j = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var w = j.startViewTransition({
        update: function() {
          var b = j.defaultView, M = b.navigation && b.navigation.transition, te = j.fonts.status;
          a();
          var fe = [];
          if (te === "loaded" && (K0(j), j.fonts.status === "loading" && fe.push(j.fonts.ready)), te = fe.length, e !== null)
            for (var xe = e.suspenseyImages, S = 0, y = 0; y < xe.length; y++) {
              var T = xe[y];
              if (!T.complete) {
                var B = T.getBoundingClientRect();
                if (0 < B.bottom && 0 < B.right && B.top < b.innerHeight && B.left < b.innerWidth) {
                  if (S += Sm(T), S > Ku) {
                    fe.length = te;
                    break;
                  }
                  T = new Promise(
                    J0.bind(T)
                  ), fe.push(T);
                }
              }
            }
          if (0 < fe.length)
            return b = Promise.race([
              Promise.all(fe),
              new Promise(function(se) {
                return setTimeout(se, 500);
              })
            ]).then(n, n), (M ? Promise.allSettled([M.finished, b]) : b).then(i, i);
          if (n(), M)
            return M.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      j.__reactViewTransition = w;
      var Y = [];
      return w.ready.then(
        function() {
          for (var b = j.documentElement.getAnimations({
            subtree: !0
          }), M = 0; M < b.length; M++) {
            var te = b[M], fe = te.effect, xe = fe.pseudoElement;
            if (xe != null && xe.startsWith("::view-transition")) {
              Y.push(te), te = fe.getKeyframes();
              for (var S = xe = void 0, y = !0, T = 0; T < te.length; T++) {
                var B = te[T], se = B.width;
                if (xe === void 0) xe = se;
                else if (xe !== se) {
                  y = !1;
                  break;
                }
                if (se = B.height, S === void 0) S = se;
                else if (S !== se) {
                  y = !1;
                  break;
                }
                delete B.width, delete B.height, B.transform === "none" && delete B.transform;
              }
              y && xe !== void 0 && S !== void 0 && (fe.setKeyframes(te), y = getComputedStyle(
                fe.target,
                fe.pseudoElement
              ), y.width !== xe || y.height !== S) && (y = te[0], y.width = xe, y.height = S, y = te[te.length - 1], y.width = xe, y.height = S, fe.setKeyframes(te));
            }
          }
          s();
        },
        function(b) {
          j.__reactViewTransition === w && (j.__reactViewTransition = null);
          try {
            typeof b == "object" && b !== null && b.name === "InvalidStateError" && (b.message === "View transition was skipped because document visibility state is hidden." || b.message === "Skipping view transition because document visibility state has become hidden." || b.message === "Skipping view transition because viewport size changed." || b.message === "Transition was aborted because of invalid state") && (b = null), b !== null && m(b);
          } finally {
            a(), n(), s();
          }
        }
      ), w.finished.finally(function() {
        for (var b = 0; b < Y.length; b++)
          Y[b].cancel();
        j.__reactViewTransition === w && (j.__reactViewTransition = null), o();
      }), w;
    } catch {
      return a(), n(), s(), null;
    }
  }
  function Na(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Na.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : F({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Na.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var i = l[n].effect;
      i !== null && i.target === e && i.pseudoElement === t && a.push(l[n]);
    }
    return a;
  }, Na.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function tm(e) {
    return {
      name: e,
      group: new Na("group", e),
      imagePair: new Na("image-pair", e),
      old: new Na("old", e),
      new: new Na("new", e)
    };
  }
  function Dt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Dt.prototype.addEventListener = function(e, t, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (am(i, e, t, l) === -1) {
        var s = this, o = t;
        l != null && typeof l != "boolean" && l.once === !0 && (o = function(m) {
          s.removeEventListener(
            e,
            t,
            l
          ), typeof t == "function" ? t.call(this, m) : t.handleEvent(m);
        }), a !== null && (n = s.removeEventListener.bind(
          s,
          e,
          t,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = dn(l), i.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: o,
          cleanup: n
        }), g(
          this._fragmentFiber.child,
          !1,
          W0,
          e,
          o,
          a
        );
      }
      this._eventListeners = i;
    }
  };
  function W0(e, t, l, a) {
    return k(e).addEventListener(
      t,
      l,
      a
    ), !1;
  }
  Dt.prototype.removeEventListener = function(e, t, l) {
    var a = this._eventListeners;
    if (a !== null && (t = am(
      a,
      e,
      t,
      l
    ), t !== -1)) {
      var n = a[t];
      l = n.attachedListener;
      var i = n.cleanup;
      n = dn(n.optionsOrUseCapture), g(
        this._fragmentFiber.child,
        !1,
        $0,
        e,
        l,
        n
      ), a.splice(t, 1), i !== null && i();
    }
  };
  function $0(e, t, l, a) {
    return k(e).removeEventListener(
      t,
      l,
      a
    ), !1;
  }
  function dn(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function lm(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function am(e, t, l, a) {
    if (e.length === 0) return -1;
    a = lm(a);
    for (var n = 0; n < e.length; n++) {
      var i = e[n];
      if (i.type === t && i.listener === l && lm(i.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Dt.prototype.dispatchEvent = function(e) {
    var t = N(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = k(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.addEventListener(
            i.type,
            i.attachedListener,
            dn(i.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), l)
        for (n = 0; n < l.length; n++)
          i = l[n], a.removeEventListener(
            i.type,
            i.attachedListener,
            dn(i.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Dt.prototype.focus = function(e) {
    g(
      this._fragmentFiber.child,
      !0,
      nm,
      e,
      void 0,
      void 0
    );
  };
  function nm(e, t) {
    return e.tag === 6 ? !1 : (e = k(e), rp(e, t));
  }
  Dt.prototype.focusLast = function(e) {
    var t = [];
    g(
      this._fragmentFiber.child,
      !0,
      wr,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !nm(t[l], e); l--) ;
  };
  function wr(e, t) {
    return t.push(e), !1;
  }
  Dt.prototype.blur = function() {
    var e = N(
      this._fragmentFiber
    );
    e !== null && (e = k(e), e = oi(e).activeElement, e !== null && g(
      this._fragmentFiber.child,
      !1,
      I0,
      e,
      void 0,
      void 0
    ));
  };
  function I0(e, t) {
    return e.tag === 6 ? !1 : (e = k(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Dt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), g(
      this._fragmentFiber.child,
      !1,
      P0,
      e,
      void 0,
      void 0
    );
  };
  function P0(e, t) {
    return e.tag === 6 || (e = k(e), t.observe(e)), !1;
  }
  Dt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), g(
        this._fragmentFiber.child,
        !1,
        ep,
        e,
        void 0,
        void 0
      );
      for (var l = t = 0; l < Jt.length; l++) {
        var a = Jt[l];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : Jt[t++] = a;
      }
      Jt.length = t;
    }
  };
  function ep(e, t) {
    return e.tag === 6 || (e = k(e), t.unobserve(e)), !1;
  }
  var Jt = [], Cr = !1;
  function tp(e, t, l) {
    Jt.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), Cr || (Cr = !0, op(function() {
      Cr = !1;
      var a = Jt;
      Jt = [];
      for (var n = 0; n < a.length; n++) {
        var i = a[n];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  Dt.prototype.getClientRects = function() {
    var e = [];
    return g(
      this._fragmentFiber.child,
      !1,
      lp,
      e,
      void 0,
      void 0
    ), e;
  };
  function lp(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = k(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Dt.prototype.getRootNode = function(e) {
    var t = N(
      this._fragmentFiber
    );
    return t === null ? this : k(t).getRootNode(e);
  }, Dt.prototype.compareDocumentPosition = function(e) {
    var t = N(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    g(
      this._fragmentFiber.child,
      !1,
      wr,
      l,
      void 0,
      void 0
    );
    var a = k(t);
    if (l.length === 0) {
      if (l = a, H(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (l = t);
      }
      t = this._fragmentFiber;
      var n = a = l.compareDocumentPosition(e);
      return l === e ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = U(t)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (e = k(l).compareDocumentPosition(
        e
      ), n = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = k(l[0]), n = k(l[l.length - 1]);
    var i = H(this._fragmentFiber) ? t.parentElement : a;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = i.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var s = t.compareDocumentPosition(e), o = n.compareDocumentPosition(e), m = s & Node.DOCUMENT_POSITION_CONTAINED_BY || o & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return o = a && i && s & Node.DOCUMENT_POSITION_FOLLOWING && o & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || i && n === e || m || o ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !i && n === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : s, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || ap(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function ap(e, t, l, a, n) {
    var i = la(n);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!i)
        e: {
          for (; i !== null; ) {
            if (i.tag === 7 && (i === t || i.alternate === t)) {
              l = !0;
              break e;
            }
            i = i.return;
          }
          l = !1;
        }
      return l;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (i === null)
        return i = n.ownerDocument, n === i || n === i.documentElement || n === i.body;
      e: {
        for (i = t, t = N(t); i !== null; ) {
          if (!(i.tag !== 5 && i.tag !== 3 && i.tag !== 27 || i !== t && i.alternate !== t)) {
            i = !0;
            break e;
          }
          i = i.return;
        }
        i = !1;
      }
      return i;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!i) && !(t = i === l) && (t = J(
      l,
      i,
      he
    ), t === null ? t = !1 : (g(
      t,
      !0,
      P,
      i,
      l
    ), i = z, z = null, t = i !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!i) && !(t = i === a) && (t = J(
      a,
      i,
      he
    ), t === null ? t = !1 : (g(
      t,
      !0,
      ue,
      i,
      a
    ), i = z, X = z = null, t = i !== null)), t) : !1;
  }
  function im(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Dt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    g(
      this._fragmentFiber.child,
      !1,
      wr,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var a = U(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || N(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = k(a), im(e, l);
        return;
      }
      if (a = k(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = l ? t.length - 1 : 0; a !== (l ? -1 : t.length); ) {
      var n = t[a];
      n.tag === 6 ? (n = k(n), im(n, l)) : k(n).scrollIntoView(e), a += l ? -1 : 1;
    }
  };
  function np(e, t) {
    return e = k(e), um(e, t), !1;
  }
  function um(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function sm(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.addEventListener(
          n.type,
          n.attachedListener,
          dn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(i) {
      for (var s = 0, o = 0; o < Jt.length; o++) {
        var m = Jt[o];
        (m.fragmentInstance !== t || m.observer !== i || m.instance !== e) && (Jt[s++] = m);
      }
      Jt.length = s, i.observe(e);
    }), um(e, t));
  }
  function ip(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.removeEventListener(
          n.type,
          n.attachedListener,
          dn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? tp(
        t,
        i,
        e
      ) : i.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function zr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          zr(l), Ui(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(l);
    }
  }
  function up(e, t, l, a) {
    for (; e.nodeType === 1; ) {
      var n = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[An])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (i = e.getAttribute("rel"), i === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (i !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (i = e.getAttribute("src"), (i !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && i && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var i = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === i)
          return e;
      } else return e;
      if (e = Gt(e.nextSibling), e === null) break;
    }
    return null;
  }
  function sp(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = Gt(e.nextSibling), e === null)) return null;
    return e;
  }
  function cm(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Gt(e.nextSibling), e === null)) return null;
    return e;
  }
  function Dr(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function _r(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function cp(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function Gt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Rr = null;
  function rm(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return Gt(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function om(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else l !== "/$" && l !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function rp(e, t) {
    function l() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", l, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function op(e) {
    Wh(function() {
      Wh(function(t) {
        return e(t);
      });
    });
  }
  function fm(e, t, l) {
    switch (t = oi(l), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(r(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(r(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(r(454));
        return e;
      default:
        throw Error(r(451));
    }
  }
  function dm(e, t, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Ue(e, t, a, null, Y0, n);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Wt && (e.onclick = null), Ui(e);
  }
  function Ur(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Ui(e);
  }
  var Qt = /* @__PURE__ */ new Map(), hm = /* @__PURE__ */ new Set();
  function fi(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var jl = ge.d;
  ge.d = {
    f: fp,
    r: dp,
    D: hp,
    C: mp,
    L: vp,
    m: gp,
    X: yp,
    S: pp,
    M: bp
  };
  function fp() {
    var e = jl.f(), t = Bu();
    return e || t;
  }
  function dp(e) {
    var t = Ca(e);
    t !== null && t.tag === 5 && t.type === "form" ? vd(t) : jl.r(e);
  }
  var hn = typeof document > "u" ? null : document;
  function mm(e, t, l) {
    var a = hn;
    if (a && typeof t == "string" && t) {
      var n = Rt(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), hm.has(n) || (hm.add(n), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(n) === null && (t = a.createElement("link"), ct(t, "link", e), Pe(t), a.head.appendChild(t)));
    }
  }
  function hp(e) {
    jl.D(e), mm("dns-prefetch", e, null);
  }
  function mp(e, t) {
    jl.C(e, t), mm("preconnect", e, t);
  }
  function vp(e, t, l) {
    jl.L(e, t, l);
    var a = hn;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + Rt(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Rt(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Rt(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Rt(e) + '"]';
      var i = n;
      switch (t) {
        case "style":
          i = mn(e);
          break;
        case "script":
          i = vn(e);
      }
      if (!(Qt.has(i) || (e = F(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), Qt.set(i, e), a.querySelector(n) !== null || t === "style" && a.querySelector(di(i)) || t === "script" && a.querySelector(hi(i))))) {
        var s = a.createElement("link");
        ct(s, "link", e), t === "style" && (s[Ri] = !0, s.onload = s.onerror = function() {
          Oo(s);
        }), Pe(s), a.head.appendChild(s);
      }
    }
  }
  function gp(e, t) {
    jl.m(e, t);
    var l = hn;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + Rt(a) + '"][href="' + Rt(e) + '"]', i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = vn(e);
      }
      if (!Qt.has(i) && (e = F({ rel: "modulepreload", href: e }, t), Qt.set(i, e), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(hi(i)))
              return;
        }
        a = l.createElement("link"), ct(a, "link", e), Pe(a), l.head.appendChild(a);
      }
    }
  }
  function pp(e, t, l) {
    jl.S(e, t, l);
    var a = hn;
    if (a && e) {
      var n = za(a).hoistableStyles, i = mn(e);
      t = t || "default";
      var s = n.get(i);
      if (!s) {
        var o = { loading: 0, preload: null };
        if (s = a.querySelector(
          di(i)
        ))
          o.loading = 5;
        else {
          e = F(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = Qt.get(i)) && Hr(e, l);
          var m = s = a.createElement("link");
          Pe(m), ct(m, "link", e), m._p = new Promise(function(j, w) {
            m.onload = j, m.onerror = w;
          }), m.addEventListener("load", function() {
            o.loading |= 1;
          }), m.addEventListener("error", function() {
            o.loading |= 2;
          }), o.loading |= 4, ku(s, t, a);
        }
        s = {
          type: "stylesheet",
          instance: s,
          count: 1,
          state: o
        }, n.set(i, s);
      }
    }
  }
  function yp(e, t) {
    jl.X(e, t);
    var l = hn;
    if (l && e) {
      var a = za(l).hoistableScripts, n = vn(e), i = a.get(n);
      i || (i = l.querySelector(hi(n)), i || (e = F({ src: e, async: !0 }, t), (t = Qt.get(n)) && Lr(e, t), i = l.createElement("script"), Pe(i), ct(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function bp(e, t) {
    jl.M(e, t);
    var l = hn;
    if (l && e) {
      var a = za(l).hoistableScripts, n = vn(e), i = a.get(n);
      i || (i = l.querySelector(hi(n)), i || (e = F({ src: e, async: !0, type: "module" }, t), (t = Qt.get(n)) && Lr(e, t), i = l.createElement("script"), Pe(i), ct(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function vm(e, t, l, a) {
    var n = (n = Tl.current) ? fi(n) : null;
    if (!n) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = mn(l.href), t = za(
          n
        ).hoistableStyles, a = t.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = mn(l.href);
          var i = za(
            n
          ).hoistableStyles, s = i.get(e);
          if (s || (n = n.ownerDocument || n, s = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(e, s), (i = n.querySelector(
            di(e)
          )) ? i._p || (s.instance = i, s.state.loading = 5) : (i = Qt.get(e), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Qt.set(e, i)), xp(
            n,
            e,
            i,
            s.state
          ))), t && a === null)
            throw Error(r(528, ""));
          return s;
        }
        if (t && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = vn(l), t = za(
          n
        ).hoistableScripts, a = t.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, e));
    }
  }
  function mn(e) {
    return 'href="' + Rt(e) + '"';
  }
  function di(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function gm(e) {
    return F({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function xp(e, t, l, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Ri] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Ri] = !0, t.onload = t.onerror = Oo.bind(null, t), ct(t, "link", l), Pe(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function vn(e) {
    return '[src="' + Rt(e) + '"]';
  }
  function hi(e) {
    return "script[async]" + e;
  }
  function pm(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Rt(l.href) + '"]'
          );
          if (a)
            return t.instance = a, Pe(a), a;
          var n = F({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), Pe(a), ct(a, "style", n), ku(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          n = mn(l.href);
          var i = e.querySelector(
            di(n)
          );
          if (i)
            return t.state.loading |= 4, t.instance = i, Pe(i), i;
          a = gm(l), (n = Qt.get(n)) && Hr(a, n), i = (e.ownerDocument || e).createElement("link"), Pe(i);
          var s = i;
          return s._p = new Promise(function(o, m) {
            s.onload = o, s.onerror = m;
          }), ct(i, "link", a), t.state.loading |= 4, ku(i, l.precedence, e), t.instance = i;
        case "script":
          return i = vn(l.src), (n = e.querySelector(
            hi(i)
          )) ? (t.instance = n, Pe(n), n) : (a = l, (n = Qt.get(i)) && (a = F({}, l), Lr(a, n)), e = e.ownerDocument || e, n = e.createElement("script"), Pe(n), ct(n, "link", a), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, ku(a, l.precedence, e));
    return t.instance;
  }
  function ku(e, t, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, i = n, s = 0; s < a.length; s++) {
      var o = a[s];
      if (o.dataset.precedence === t) i = o;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(e, i.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function Hr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Lr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Zu = null;
  function ym(e, t, l) {
    if (Zu === null) {
      var a = /* @__PURE__ */ new Map(), n = Zu = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Zu, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), n = 0; n < l.length; n++) {
      var i = l[n];
      if (!(i[An] || i[at] || e === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var s = i.getAttribute(t) || "";
        s = e + s;
        var o = a.get(s);
        o ? o.push(i) : a.set(s, [i]);
      }
    }
    return a;
  }
  function Br(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Sp(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        return t.rel === "stylesheet" ? (e = t.disabled, typeof t.precedence == "string" && e == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function bm(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function xm(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Sm(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function jm(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Sm(t), e.suspenseyImages.push(t)), e = Ep.bind(e), t.decode().then(e, e));
  }
  function jp(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = mn(a.href), i = t.querySelector(
          di(n)
        );
        if (i) {
          t = i._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = mi.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = i, Pe(i);
          return;
        }
        i = t.ownerDocument || t, a = gm(a), (n = Qt.get(n)) && Hr(a, n), i = i.createElement("link"), Pe(i);
        var s = i;
        s._p = new Promise(function(o, m) {
          s.onload = o, s.onerror = m;
        }), ct(i, "link", a), l.instance = i;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = mi.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var Ku = 0;
  function Np(e, t) {
    return e.stylesheets && e.count === 0 && Fu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && Fu(e, e.stylesheets), e.unsuspend) {
          var i = e.unsuspend;
          e.unsuspend = null, i();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Ku === 0 && (Ku = 62500 * G0());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Fu(e, e.stylesheets), e.unsuspend)) {
            var i = e.unsuspend;
            e.unsuspend = null, i();
          }
        },
        (e.imgBytes > Ku ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function Nm(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Fu(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function mi() {
    this.count--, Nm(this);
  }
  function Ep() {
    this.imgCount--, Nm(this);
  }
  var Ju = null;
  function Fu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Ju = /* @__PURE__ */ new Map(), t.forEach(Tp, e), Ju = null, mi.call(e));
  }
  function Tp(e, t) {
    if (!(t.state.loading & 4)) {
      var l = Ju.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Ju.set(e, l);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var s = n[i];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (l.set(s.dataset.precedence, s), a = s);
        }
        a && l.set(null, a);
      }
      n = t.instance, s = n.getAttribute("data-precedence"), i = l.get(s) || a, i === a && l.set(null, n), l.set(s, n), this.count++, a = mi.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), i ? i.parentNode.insertBefore(n, i.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var gn = {
    $$typeof: Q,
    Provider: null,
    Consumer: null,
    _currentValue: oe,
    _currentValue2: oe,
    _threadCount: 0
  };
  function Op(e, t, l, a, n, i, s, o, m) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ys(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ys(0), this.hiddenUpdates = ys(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = m, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Em(e, t, l, a, n, i, s, o, m, j, w, Y) {
    return e = new Op(
      e,
      t,
      l,
      s,
      m,
      j,
      w,
      Y,
      o
    ), t = 1, i === !0 && (t |= 24), i = pt(3, null, null, t), e.current = i, i.stateNode = e, t = Ps(), t.refCount++, e.pooledCache = t, t.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, ac(i), e;
  }
  function Tm(e) {
    return e ? (e = Ga, e) : Ga;
  }
  function Om(e, t, l, a, n, i) {
    n = Tm(n), a.context === null ? a.context = n : a.pendingContext = n, a = Hl(t), a.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (a.callback = i), l = Ll(e, a, t), l !== null && (St(l, e, t), kn(l, e, t));
  }
  function Mm(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function Yr(e, t) {
    Mm(e, t), (e = e.alternate) && Mm(e, t);
  }
  function Am(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ua(e, 67108864);
      t !== null && St(t, e, 67108864), Yr(e, 67108864);
    }
  }
  function wm(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = zt();
      t = bs(t);
      var l = ua(e, t);
      l !== null && St(l, e, t), Yr(e, t);
    }
  }
  var pn = !0;
  function Mp(e, t, l, a) {
    var n = re.T;
    re.T = null;
    var i = ge.p;
    try {
      ge.p = 2, qr(e, t, l, a);
    } finally {
      ge.p = i, re.T = n;
    }
  }
  function Ap(e, t, l, a) {
    var n = re.T;
    re.T = null;
    var i = ge.p;
    try {
      ge.p = 8, qr(e, t, l, a);
    } finally {
      ge.p = i, re.T = n;
    }
  }
  function qr(e, t, l, a) {
    if (pn) {
      var n = Gr(a);
      if (n === null)
        Sr(
          e,
          t,
          a,
          Wu,
          l
        ), zm(e, a);
      else if (Cp(
        n,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (zm(e, a), t & 4 && -1 < wp.indexOf(e)) {
        for (; n !== null; ) {
          var i = Ca(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var s = ta(i.pendingLanes);
                  if (s !== 0) {
                    var o = i;
                    for (o.pendingLanes |= 2, o.entangledLanes |= 2; s; ) {
                      var m = 1 << 31 - Et(s);
                      o.entanglements[1] |= m, s &= ~m;
                    }
                    ul(i), (ze & 6) === 0 && (Uu = jt() + 500, si(0));
                  }
                }
                break;
              case 31:
              case 13:
                o = ua(i, 2), o !== null && St(o, i, 2), Bu(), Yr(i, 2);
            }
          if (i = Gr(a), i === null && Sr(
            e,
            t,
            a,
            Wu,
            l
          ), i === n) break;
          n = i;
        }
        n !== null && a.stopPropagation();
      } else
        Sr(
          e,
          t,
          a,
          null,
          l
        );
    }
  }
  function Gr(e) {
    return e = Os(e), Qr(e);
  }
  var Wu = null;
  function Qr(e) {
    if (Wu = null, e = la(e), e !== null) {
      var t = p(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = O(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = C(t), e !== null) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Wu = e, null;
  }
  function Cm(e) {
    switch (e) {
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
        switch (Gv()) {
          case mo:
            return 2;
          case vo:
            return 8;
          case wi:
          case Qv:
            return 32;
          case go:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Xr = !1, Fl = null, Wl = null, $l = null, vi = /* @__PURE__ */ new Map(), gi = /* @__PURE__ */ new Map(), Il = [], wp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function zm(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Fl = null;
        break;
      case "dragenter":
      case "dragleave":
        Wl = null;
        break;
      case "mouseover":
      case "mouseout":
        $l = null;
        break;
      case "pointerover":
      case "pointerout":
        vi.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        gi.delete(t.pointerId);
    }
  }
  function pi(e, t, l, a, n, i) {
    return e === null || e.nativeEvent !== i ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: i,
      targetContainers: [n]
    }, t !== null && (t = Ca(t), t !== null && Am(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function Cp(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return Fl = pi(
          Fl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Wl = pi(
          Wl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return $l = pi(
          $l,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var i = n.pointerId;
        return vi.set(
          i,
          pi(
            vi.get(i) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return i = n.pointerId, gi.set(
          i,
          pi(
            gi.get(i) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function Dm(e) {
    var t = la(e.target);
    if (t !== null) {
      var l = p(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = O(l), t !== null) {
            e.blockedOn = t, No(e.priority, function() {
              wm(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = C(l), t !== null) {
            e.blockedOn = t, No(e.priority, function() {
              wm(l);
            });
            return;
          }
        } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function $u(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = Gr(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Ts = a, l.target.dispatchEvent(a), Ts = null;
      } else
        return t = Ca(l), t !== null && Am(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function _m(e, t, l) {
    $u(e) && l.delete(t);
  }
  function zp() {
    Xr = !1, Fl !== null && $u(Fl) && (Fl = null), Wl !== null && $u(Wl) && (Wl = null), $l !== null && $u($l) && ($l = null), vi.forEach(_m), gi.forEach(_m);
  }
  function Iu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Xr || (Xr = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      zp
    )));
  }
  var Pu = null;
  function Rm(e) {
    Pu !== e && (Pu = e, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        Pu === e && (Pu = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], n = e[t + 2];
          if (typeof a != "function") {
            if (Qr(a || l) === null)
              continue;
            break;
          }
          var i = Ca(l);
          i !== null && (e.splice(t, 3), t -= 3, Ec(
            i,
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
  function yn(e) {
    function t(m) {
      return Iu(m, e);
    }
    Fl !== null && Iu(Fl, e), Wl !== null && Iu(Wl, e), $l !== null && Iu($l, e), vi.forEach(t), gi.forEach(t);
    for (var l = 0; l < Il.length; l++) {
      var a = Il[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Il.length && (l = Il[0], l.blockedOn === null); )
      Dm(l), l.blockedOn === null && Il.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], i = l[a + 1], s = n[gt] || null;
        if (typeof i == "function")
          s || Rm(l);
        else if (s) {
          var o = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, s = i[gt] || null)
              o = s.formAction;
            else if (Qr(n) !== null) continue;
          } else o = s.action;
          typeof o == "function" ? l[a + 1] = o : (l.splice(a, 3), a -= 3), Rm(l);
        }
      }
  }
  function Um() {
    function e(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(s) {
            return n = s;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      n !== null && (n(), n = null), a || setTimeout(l, 20);
    }
    function l() {
      if (!a && !navigation.transition) {
        var i = navigation.currentEntry;
        i && i.url != null && navigation.navigate(i.url, {
          state: i.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, n = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), n !== null && (n(), n = null);
      };
    }
  }
  function Vr(e) {
    this._internalRoot = e;
  }
  es.prototype.render = Vr.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var l = t.current, a = zt();
    Om(l, a, e, t, null, null);
  }, es.prototype.unmount = Vr.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Om(e.current, 2, null, e, null, null), Bu(), t[wa] = null;
    }
  };
  function es(e) {
    this._internalRoot = e;
  }
  es.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = jo();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < Il.length && t !== 0 && t < Il[l].priority; l++) ;
      Il.splice(l, 0, e), l === 0 && Dm(e);
    }
  };
  var Hm = f.version;
  if (Hm !== "19.3.1")
    throw Error(
      r(
        527,
        Hm,
        "19.3.1"
      )
    );
  ge.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = D(t), e = e !== null ? A(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Dp = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: re,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ts = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ts.isDisabled && ts.supportsFiber)
      try {
        Tn = ts.inject(
          Dp
        ), Nt = ts;
      } catch {
      }
  }
  return bi.createRoot = function(e, t) {
    if (!h(e)) throw Error(r(299));
    var l = !1, a = "", n = Td, i = Od, s = Md;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (i = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = Em(
      e,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      i,
      s,
      Um
    ), e[wa] = t.current, xr(e), new Vr(t);
  }, bi.hydrateRoot = function(e, t, l) {
    if (!h(e)) throw Error(r(299));
    var a = !1, n = "", i = Td, s = Od, o = Md, m = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (s = l.onCaughtError), l.onRecoverableError !== void 0 && (o = l.onRecoverableError), l.formState !== void 0 && (m = l.formState)), t = Em(
      e,
      1,
      !0,
      t,
      l ?? null,
      a,
      n,
      m,
      i,
      s,
      o,
      Um
    ), t.context = Tm(null), l = t.current, a = zt(), a = bs(a), n = Hl(a), n.callback = null, Ll(l, n, a), l = a, t.current.lanes = l, Mn(t, l), ul(t), e[wa] = t.current, xr(e), new es(t);
  }, bi.version = "19.3.1", bi;
}
var Km;
function Xp() {
  if (Km) return Jr.exports;
  Km = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (f) {
        console.error(f);
      }
  }
  return c(), Jr.exports = Qp(), Jr.exports;
}
var Vp = Xp();
const xi = `function solve(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
}`, Jm = [
  { name: "Arrays", x: 70, y: 70, line: "main" },
  { name: "Strings", x: 250, y: 70, line: "main" },
  { name: "Hashing", x: 430, y: 70, line: "main" },
  { name: "Stacks", x: 610, y: 70, line: "main" },
  { name: "Binary search", x: 770, y: 70, line: "main" },
  { name: "Linked lists", x: 250, y: 170, line: "exp" },
  { name: "Trees", x: 430, y: 170, line: "exp" },
  { name: "Dynamic programming", x: 650, y: 170, line: "exp" }
];
function kp({ paused: c }) {
  const f = _.useRef(null), d = _.useRef(null), [r, h] = _.useState(!1), [p, O] = _.useState(0);
  _.useEffect(() => {
    const x = new IntersectionObserver(
      (D) => {
        for (const A of D)
          A.isIntersecting && (A.target.classList.add("seen"), A.target === d.current && h(!0), x.unobserve(A.target));
      },
      { threshold: 0.15 }
    );
    return f.current?.querySelectorAll("section").forEach((D) => x.observe(D)), () => x.disconnect();
  }, []), _.useEffect(() => {
    const x = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (c || x) {
      O(xi.length);
      return;
    }
    if (!r) return;
    let D = 0;
    const A = window.setInterval(() => {
      D = Math.min(xi.length, D + 4), O(D), D >= xi.length && clearInterval(A);
    }, 32);
    return () => clearInterval(A);
  }, [r, c]);
  const C = p >= xi.length;
  return /* @__PURE__ */ u.jsx("section", { className: "guide", ref: f, "data-paused": c, children: /* @__PURE__ */ u.jsxs("div", { className: "page", children: [
    /* @__PURE__ */ u.jsx("ul", { className: "languages", "aria-label": "Supported languages", children: ["JavaScript", "Python", "Java", "C++", "C"].map((x) => /* @__PURE__ */ u.jsx("li", { children: x }, x)) }),
    /* @__PURE__ */ u.jsxs("section", { ref: d, className: "story-section", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "story-head", children: [
        /* @__PURE__ */ u.jsx("span", { className: "demo-badge", children: "Demo · Sample battle" }),
        /* @__PURE__ */ u.jsxs("h2", { children: [
          "Practice DSA, race a friend, ",
          /* @__PURE__ */ u.jsx("span", { children: "trade hints." })
        ] }),
        /* @__PURE__ */ u.jsx("p", { children: "Same problem, same clock. Watch a sample round play out from first keystroke to finish." })
      ] }),
      /* @__PURE__ */ u.jsxs(
        "div",
        {
          className: "story-stage",
          "data-active": r,
          "data-done": C,
          children: [
            /* @__PURE__ */ u.jsxs("div", { className: "story-editor panel", children: [
              /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "1 · Code in 5 languages" }),
              /* @__PURE__ */ u.jsxs("pre", { className: "story-code", "aria-label": "Sample solution code", children: [
                xi.slice(0, p),
                !C && !c && /* @__PURE__ */ u.jsx("span", { className: "caret-block" })
              ] })
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "story-side", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "story-hint panel", children: [
                /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "2 · Hint in flight (Demo)" }),
                /* @__PURE__ */ u.jsxs("div", { className: "plane-lane", "aria-hidden": "true", children: [
                  /* @__PURE__ */ u.jsx("span", { children: "You" }),
                  /* @__PURE__ */ u.jsx("div", { className: "plane-wire", children: /* @__PURE__ */ u.jsx(
                    "svg",
                    {
                      className: "paper-plane",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      children: /* @__PURE__ */ u.jsx(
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
                  /* @__PURE__ */ u.jsx("span", { children: "Akira" })
                ] }),
                /* @__PURE__ */ u.jsx("p", { className: "bubble", children: "Akira · Try keeping seen numbers in a map." })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "story-race panel", children: [
                /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "3 · Live race progress (Demo)" }),
                /* @__PURE__ */ u.jsxs("div", { className: "story-track", children: [
                  /* @__PURE__ */ u.jsx("span", { children: "You" }),
                  /* @__PURE__ */ u.jsx("div", { className: "train-track", children: /* @__PURE__ */ u.jsx("span", { className: "story-train lead", children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", "aria-hidden": "true", children: [
                    /* @__PURE__ */ u.jsx(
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
                    /* @__PURE__ */ u.jsx(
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
                /* @__PURE__ */ u.jsxs("div", { className: "story-track", children: [
                  /* @__PURE__ */ u.jsx("span", { children: "Akira" }),
                  /* @__PURE__ */ u.jsx("div", { className: "train-track", children: /* @__PURE__ */ u.jsx("span", { className: "story-train", children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", "aria-hidden": "true", children: [
                    /* @__PURE__ */ u.jsx(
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
                    /* @__PURE__ */ u.jsx(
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
      /* @__PURE__ */ u.jsxs("div", { className: "story-cta", children: [
        /* @__PURE__ */ u.jsx("a", { className: "action primary", href: "#battles", children: "Explore battles →" }),
        /* @__PURE__ */ u.jsx("a", { className: "action secondary", href: "#tournaments", children: "Explore tournaments" })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("section", { className: "metro-section", children: [
      /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "CodeKar Metro" }),
      /* @__PURE__ */ u.jsx("h2", { children: "Topics on the practice line" }),
      /* @__PURE__ */ u.jsx("p", { children: "Choose a topic below to open its station. Each stop includes a technique to try, practice problems and your progress." }),
      /* @__PURE__ */ u.jsx("div", { className: "metro-wrap", children: /* @__PURE__ */ u.jsxs(
        "svg",
        {
          className: "metro-map",
          viewBox: "0 0 860 220",
          role: "img",
          "aria-label": "Metro map of 8 DSA problem topics",
          children: [
            /* @__PURE__ */ u.jsx(
              "path",
              {
                className: "metro-line main",
                d: "M70 70 H770",
                fill: "none",
                strokeWidth: "6",
                strokeLinecap: "round"
              }
            ),
            /* @__PURE__ */ u.jsx(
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
            Jm.map((x) => /* @__PURE__ */ u.jsxs("g", { className: "metro-station", children: [
              /* @__PURE__ */ u.jsx(
                "circle",
                {
                  cx: x.x,
                  cy: x.y,
                  r: "10",
                  className: "station-dot " + x.line
                }
              ),
              /* @__PURE__ */ u.jsx(
                "text",
                {
                  x: x.x,
                  y: x.y + (x.y < 120 ? -22 : 28),
                  textAnchor: "middle",
                  children: x.name
                }
              )
            ] }, x.name))
          ]
        }
      ) }),
      /* @__PURE__ */ u.jsx("ul", { className: "metro-chips", "aria-label": "Problem topics", children: Jm.map((x) => /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsx("a", { href: "#metro/" + x.name.toLowerCase().replaceAll(" ", "-"), children: x.name }) }, x.name)) })
    ] }),
    /* @__PURE__ */ u.jsxs("section", { className: "playbook", children: [
      /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Practice plan" }),
      /* @__PURE__ */ u.jsx("h2", { children: "Got 20 minutes?" }),
      /* @__PURE__ */ u.jsx("p", { children: "One problem, three passes. Start with Two Sum and see how much you can explain before you touch the keyboard." }),
      /* @__PURE__ */ u.jsxs("ol", { children: [
        /* @__PURE__ */ u.jsxs("li", { children: [
          /* @__PURE__ */ u.jsx("small", { children: "03 min" }),
          /* @__PURE__ */ u.jsx("h3", { children: "Trace a pair" }),
          /* @__PURE__ */ u.jsx("p", { children: "For [2, 7, 11, 15] and a target of 9, which two indices would you return? Why indices instead of values?" }),
          /* @__PURE__ */ u.jsx("a", { href: "#problem/two-sum", children: "Open Two Sum →" })
        ] }),
        /* @__PURE__ */ u.jsxs("li", { children: [
          /* @__PURE__ */ u.jsx("small", { children: "12 min" }),
          /* @__PURE__ */ u.jsx("h3", { children: "Build and test" }),
          /* @__PURE__ */ u.jsx("p", { children: "Start with a loop. Try [3, 3] with a target of 6. Can you avoid using the same index twice?" }),
          /* @__PURE__ */ u.jsx("a", { href: "#metro/hashing", children: "Study hashing →" })
        ] }),
        /* @__PURE__ */ u.jsxs("li", { children: [
          /* @__PURE__ */ u.jsx("small", { children: "05 min" }),
          /* @__PURE__ */ u.jsx("h3", { children: "Explain the trade" }),
          /* @__PURE__ */ u.jsx("p", { children: "Compare checking every pair with storing earlier values in a map. Where did the extra memory save time?" }),
          /* @__PURE__ */ u.jsx("a", { href: "#history", children: "Review attempts →" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("section", { children: [
      /* @__PURE__ */ u.jsx("h2", { children: "FAQ" }),
      [
        [
          "Is an account needed?",
          "Explore with sample data in Guest Mode. To play together, both players need accounts on the same server."
        ],
        [
          "Which languages can I use?",
          "Write in C, C++, Java, Python or JavaScript. Run checks a JavaScript example or custom input in this browser. Full grading needs a connected judge."
        ],
        [
          "Is code really judged?",
          "Local accounts can run supported problems against test cases. Guest battles are simulated and guest attempts are ungraded."
        ],
        [
          "What gets saved on this device?",
          "Drafts stay in this browser by problem and language. Guest attempts disappear on refresh. Download code you want to keep, especially on a shared computer."
        ],
        [
          "How do I review a problem?",
          "After an accepted solution, the review queue schedules another try in three days. Passing due reviews moves the interval to seven days, then thirty. Guest mode shows a sample queue."
        ],
        [
          "What can I share?",
          "Open Progress and choose a month in Wrapped. Download a portrait PNG with your stats. Guest images are labelled as samples."
        ]
      ].map(([x, D]) => /* @__PURE__ */ u.jsxs("details", { children: [
        /* @__PURE__ */ u.jsx("summary", { children: x }),
        /* @__PURE__ */ u.jsx("p", { children: D })
      ] }, x))
    ] }),
    /* @__PURE__ */ u.jsxs("section", { children: [
      /* @__PURE__ */ u.jsx("h2", { children: "One problem closer." }),
      /* @__PURE__ */ u.jsx("a", { className: "action primary", href: "#problems", children: "Start practicing →" })
    ] }),
    /* @__PURE__ */ u.jsxs("footer", { children: [
      /* @__PURE__ */ u.jsxs("a", { className: "brand", href: "#home", children: [
        /* @__PURE__ */ u.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
        " CodeKar"
      ] }),
      /* @__PURE__ */ u.jsx("a", { href: "#problems", children: "Practice" }),
      /* @__PURE__ */ u.jsx("a", { href: "#metro", children: "Metro" }),
      /* @__PURE__ */ u.jsx("a", { href: "#dashboard", children: "Progress" }),
      /* @__PURE__ */ u.jsx("a", { href: "#history", children: "Submissions" }),
      /* @__PURE__ */ u.jsx(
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
function Zp(c, f, d) {
  const r = c.getContext("2d"), h = matchMedia("(prefers-reduced-motion: reduce)");
  let p = !1, O = !1, C, x, D = 0;
  const A = [0, 1].map((Z) => Array.from({ length: Z ? 86 : 245 }, () => [Math.random() * 1910, Math.random() * 1e3, Math.random()]));
  function g(Z, ce) {
    const V = ce === 1;
    r.strokeStyle = V ? "#aadfff55" : "#86bfff33", r.lineWidth = V ? 1.7 : 1, r.beginPath();
    for (const [$, ae, I] of A[ce]) {
      const Q = (ae + Z * ((V ? 750 : 330) + I * 130)) % 1e3, R = $ - Q * 0.21, G = (V ? 25 : 10) + I * 9;
      r.moveTo(R, Q), r.lineTo(R - G * 0.21, Q + G);
    }
    if (r.stroke(), r.lineWidth = 1, !!V)
      for (let $ = 0; $ < 16; $++) {
        const ae = (Z * 2.8 + $ * 0.731) % 1;
        if (ae > 0.56) continue;
        const I = 154 + $ * 67 % 352, Q = 854 - (I - 154) * 0.035;
        for (const R of [-1, 1]) U(I + R * ae * 12, Q - 65 * ae * (0.56 - ae), 3, 2, "#c1eaff99");
      }
  }
  function N(Z) {
    for (let ce = 0; ce < 26; ce++) {
      const V = 26 + ce % 5 * 7, $ = Z * 1.6 + ce * 3, ae = (ce * 173 + Z * V) % 980, I = (ce * 719 + Z * V * 1.5) % 1760 + Math.sin($) * 13 - 44, Q = 2 + Math.abs(Math.cos($)) * 6;
      U(I, ae, Q, 4, "#ea7586bb"), U(I + 2, ae - 2, Q * 0.6, 3, "#ffced3");
    }
  }
  let H = -1;
  function U(Z, ce, V, $, ae) {
    r.fillStyle = ae, r.fillRect(Math.round(Z), Math.round(ce), Math.round(V), Math.round($));
  }
  function q(Z, ce, V, $) {
    const ae = r.createRadialGradient(Z, ce, 0, Z, ce, V);
    ae.addColorStop(0, $), ae.addColorStop(1, "transparent"), r.fillStyle = ae, r.fillRect(Z - V, ce - V, V * 2, V * 2);
  }
  function k(Z, ce, V, $, ae) {
    const I = Math.floor(Z * 12) % 6, Q = Math.max(0, 1 - Math.abs(ae - Math.round(ae)) * 6), R = Q * (2 - Q) * 6, G = [[-6, 0, 4, -3], [-4, -2, 2, 0], [-2, -4, 0, 0], [4, -3, -6, 0], [2, 0, -4, -2], [0, 0, -2, -4]][I], K = "#080e21", ne = "#8296b9", ee = "#253755";
    r.save(), r.translate(ce, V), r.scale($ / 34, $ / 34), U(-6, -1, 12, 1, "#0008"), r.translate(0, -R - (I % 3 === 0 ? 1 : 0));
    function E(W, ie, v, L, le) {
      const de = Math.max(Math.abs(v - W), Math.abs(L - ie));
      for (let Se = 0; Se <= de; Se++) U(W + (v - W) * Se / de, ie + (L - ie) * Se / de, 3, 3, le);
    }
    for (const W of [0, 2]) {
      const ie = G[W], v = Math.round(ie / 2) + 1, L = W ? K : ee;
      E(-2, -8, v, -6, L), E(v, -6, ie, G[W + 1] - 3, L), U(ie, G[W + 1] - 1, 4, 1, ne);
    }
    E(-2, -9, 1, -13, K), E(1, -12, -6, -10, ee), U(-3, -9, 6, 2, "#c23322"), U(0, -18, 7, 6, K), U(1, -19, 5, 1, ne), U(1, -16, 6, 2, "#f4a55c"), U(4, -16, 2, 1, "white"), U(-1, -13, 6, 2, "#ff492a");
    for (let W = 0; W < 13; W++) {
      const ie = -13 - W * 0.21 + Math.sin(Z * 10 - W * 0.6) * W * 0.11;
      U(-W, ie, 1, 2, W < 7 ? "#ff5531" : "#dc2814");
    }
    E(2, -11, 5, -9, ee), U(6, -11, 2, 3, K), r.restore();
  }
  function z(Z, ce) {
    const V = (Z + 8) % 24, $ = Math.floor((Z + 8) / 24);
    f && V >= 6 && H !== $ && (H = $, d($));
    const ae = 3.04 - V * 0.19;
    if (ae < -1.65) return;
    const I = (K) => 590 + 940 / Math.max(0.77, K), Q = (K) => 710 + (K - 590) * 0.051, R = (K) => (K - 590) * 0.205;
    function G(K, ne, ee, E, W) {
      r.fillStyle = W, r.beginPath(), r.moveTo(K, Q(K) - R(K) * ee), r.lineTo(ne, Q(ne) - R(ne) * ee), r.lineTo(ne, Q(ne) - R(ne) * E), r.lineTo(K, Q(K) - R(K) * E), r.closePath(), r.fill();
    }
    r.save(), r.beginPath(), r.rect(590, 440, 903, 330), r.clip(), r.globalAlpha = Math.min(1, V / 2);
    for (let K = 8; K >= 0; K--) {
      const ne = ae + K * 0.31, ee = I(ne), E = I(ne + 0.305);
      if (E >= 1493) continue;
      const W = (ie) => E + (ee - E) * ie;
      G(E, ee, 1, 0, ce ? "#acb9be" : "#475568"), G(E, ee, 1, 0.97, "#bec7ce"), G(E, ee, 0.94, 0.88, "#253040"), G(E, ee, 0.25, 0.18, "#ec4931"), G(E, ee, 0.1, 0, "#142331");
      for (let ie = 0; ie < 9; ie++) {
        const v = W((ie + 0.14) / 9), L = W((ie + 0.92) / 9);
        ie % 3 === 0 && G(v, L, 0.86, 0.12, "#273648"), G(v, L, 0.78, 0.41, "#0c1625"), G(v + 1, L - 1, 0.75, 0.44, ce ? "#485c74" : ie % 2 ? "#ffda98" : "#ffba77"), G(v, L, 0.56, 0.53, "#533c4477"), G((v + L) / 2, (v + L) / 2 + 1, 0.77, 0.42, "#242733"), !ce && ie % 3 === 1 && G(v + 2, L - 2, 0.53, 0.44, "#6c4540");
      }
      if (K === 0) {
        const ie = R(ee), v = ie * 0.72, L = Q(ee) - ie;
        U(ee, L, v, ie, "#253340"), U(ee + 2, L + 3, v - 4, ie * 0.69, "#080f1c"), U(ee + v * 0.21, L + ie * 0.065, v * 0.58, ie * 0.067, "#fa603f"), U(ee, L + ie * 0.73, v, ie * 0.09, "#fa4425");
        for (const le of [0.07, 0.57])
          U(ee + le * v, L + ie * 0.2, v * 0.36, ie * 0.37, "#18283b"), U(ee + le * v, L + ie * 0.7, v * 0.24, ie * 0.09, "#fff1cf"), q(ee + (le + 0.12) * v, L + ie * 0.75, v * 0.38, "#ff9556cc");
      }
    }
    if (f) {
      const K = 4.25 - V * 0.31, ne = I(ae + K * 0.31);
      K > 0 && ne < 1470 && k(Z, ne, Q(ne) - R(ne), R(ne), K);
    }
    r.restore();
  }
  function X(Z, ce) {
    if (r.save(), ce) {
      const V = 1770 - (Z * 22 + 460) % 1900, $ = 116 + Math.sin(Z * 0.55) * 9;
      U(V - 12, $, 24, 14, "#d35336"), U(V - 8, $ - 4, 16, 22, "#eb7140"), U(V - 2, $ - 4, 4, 22, "#ffe8ad"), U(V - 4, $ + 21, 8, 5, "#774837");
    } else {
      for (const [$, ae] of [[1120, 492], [1308, 433], [1398, 471], [1540, 327], [1610, 429]])
        for (let I = 0; I < 12; I++) {
          const Q = Math.sin(Z * 0.48 + I * 27 + $);
          Q < 0.3 || (r.globalAlpha = (Q - 0.3) * 0.85, U($ + I % 3 * 9, ae + Math.floor(I / 3) * 12, 4, 6, I % 3 ? "#ffbc79" : "#89d5ff"));
        }
      const V = (Z + 15) % 21;
      if (V < 1.5)
        for (let $ = 0; $ < 30; $++)
          r.globalAlpha = (1 - $ / 30) * Math.sin(V * Math.PI / 1.5), U(1490 - V * 440 + $ * 5, 36 + V * 159 - $ * 1.8, 5, 2, "#f7eaca");
    }
    r.restore();
  }
  function P(Z, ce) {
    if (X(Z, ce), ce) return;
    const V = 520 + (Z + 6) % 27 * 34, $ = 205 - (V - 520) * 0.157;
    if (!(V >= 1220)) {
      r.save(), r.globalAlpha = Math.max(0, Math.min(1, (V - 520) / 130, (1220 - V) / 80));
      for (let ae = 0; ae < 12; ae++) U(V - 9 - ae * 5, $ + 2 + ae * 0.8, 5, 1, "#d2e5ff" + (85 - ae * 6).toString(16).padStart(2, "0"));
      U(V - 10, $, 21, 3, "#111e32"), U(V - 9, $ - 4, 3, 5, "#111e32"), U(V - 3, $ - 3, 5, 9, "#111e32"), U(V + 9, $, 3, 2, "#ffeed5"), Z % 1.8 < 0.24 && (U(V - 10, $ - 5, 3, 3, "#ff5037"), q(V - 9, $ - 4, 12, "#ff5037bb")), r.restore();
    }
  }
  function ue(Z) {
    const ce = document.documentElement.dataset.theme === "light";
    r.clearRect(0, 0, 1672, 941), f && P(Z, ce), ce || g(Z, 0), z(Z, ce);
    for (let V = 0; V < 17; V++) {
      const $ = 739 + Math.sin(V * 0.27 - Z * 3) * V * 0.42;
      U(208 - V * 2, $, 2, 12 - V * 0.6, ce ? "#cc2716" : "#b92114"), U(208 - V * 2, $, 2, 2, "#ff4627");
    }
    if (ce) {
      N(Z);
      for (let V = 0; V < 5; V++) {
        const $ = (Z * 38 + 710 + V * 25) % 1800, ae = 145 + Math.abs(V - 2) * 12, I = Math.sin(Z * 6 + V) * 6;
        r.strokeStyle = "#2f4567", r.lineWidth = 2, r.beginPath(), r.moveTo($ - 8, ae + I), r.lineTo($, ae), r.lineTo($ + 8, ae + I), r.stroke(), r.lineWidth = 1;
      }
    } else {
      r.globalAlpha = 0.68 + 0.23 * Math.sin(Z * 2.4) + 0.08 * Math.sin(Z * 13), q(1474, 350, 124, "#ff301642");
      for (let V = 0; V < 10; V++) {
        const $ = 745 + V * 76, ae = 741 + ($ - 745) * 0.082;
        r.globalAlpha = 0.25 + 0.2 * Math.sin(Z * 3 + V * 1.7), U($, ae, 7, 5, "#ffc496"), U($ - 2, ae + 8, 11, 2, "#ff835c");
      }
      r.globalAlpha = 0.45 + 0.3 * Math.cos(Z * 2.3), q(307, 627, 32, "#ff472f"), q(1233, 29, 18, "#ff4828"), r.globalAlpha = 1, g(Z, 1);
    }
  }
  function he(Z) {
    Z - x >= 30 && (D += Math.min(Z - x, 90) / 1e3 * (f ? 1 : 0.5), x = Z, ue(D)), C = requestAnimationFrame(he);
  }
  function J() {
    cancelAnimationFrame(C);
    const Z = p || h.matches || !O || document.hidden;
    ue(D), x = performance.now(), Z || (C = requestAnimationFrame(he));
  }
  const F = new IntersectionObserver(([Z]) => {
    O = Z.isIntersecting, J();
  });
  F.observe(c);
  const me = new MutationObserver(J);
  return me.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", J), h.addEventListener("change", J), J(), { pause(Z) {
    p = Z, J();
  }, dispose() {
    cancelAnimationFrame(C), F.disconnect(), me.disconnect(), document.removeEventListener("visibilitychange", J), h.removeEventListener("change", J);
  } };
}
var hv = dv();
function to(c) {
  const f = (c % 24 + 24) % 24;
  return f >= 5 && f < 8 ? "sunrise" : f >= 8 && f < 17 ? "day" : f >= 17 && f < 19 ? "sunset" : "night";
}
function mv(c) {
  try {
    return localStorage.getItem("codekar:" + c);
  } catch {
    return null;
  }
}
const as = to((/* @__PURE__ */ new Date()).getHours()), us = mv("theme");
let ji = us === "light" ? "light" : us === "dark" || as === "night" ? "dark" : "light", vv = us === "light" ? as === "night" ? "day" : as : us === "dark" ? "night" : as;
const lo = /* @__PURE__ */ new Set();
function gv(c) {
  return lo.add(c), () => lo.delete(c);
}
function pv() {
  return _.useSyncExternalStore(gv, () => ji);
}
function Kp() {
  return _.useSyncExternalStore(gv, () => vv);
}
function Jp() {
  const c = pv(), f = Kp(), [d, r] = _.useState(() => mv("dissolve") !== "false"), h = _.useRef(!1);
  _.useLayoutEffect(() => {
    document.documentElement.dataset.theme = c, document.documentElement.dataset.phase = f;
    try {
      localStorage.setItem("codekar:dissolve", String(d));
    } catch {
    }
  }, [c, f, d]);
  async function p(O) {
    if (h.current) return;
    const C = () => {
      ji = ji === "light" ? "dark" : "light", vv = ji === "dark" ? "night" : to((/* @__PURE__ */ new Date()).getHours()) === "night" ? "day" : to((/* @__PURE__ */ new Date()).getHours());
      try {
        localStorage.setItem("codekar:theme", ji);
      } catch {
      }
      lo.forEach((A) => A());
    };
    if (!d || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      C();
      return;
    }
    h.current = !0;
    const x = Fp(O.getBoundingClientRect()), D = document.startViewTransition(() => hv.flushSync(C));
    try {
      await D.ready, document.documentElement.animate(x, {
        duration: 580,
        pseudoElement: "::view-transition-new(root)"
      });
    } catch {
    } finally {
      try {
        await D.finished;
      } finally {
        h.current = !1;
      }
    }
  }
  return [c, p, d, r];
}
function Fp(c) {
  const f = innerWidth, d = innerHeight, r = Math.max(18, Math.ceil(Math.max(f, d) / 52)), h = c.left + c.width / 2, p = c.top + c.height / 2, O = Math.hypot(Math.max(h, f - h), Math.max(p, d - p)), C = 26, x = Array.from(
    { length: Math.ceil(d / r) },
    (D, A) => Array.from({ length: Math.ceil(f / r) }, (g, N) => {
      const H = Math.hypot(
        (N + 0.5) * r - h,
        (A + 0.5) * r - p
      );
      return Math.min(1, 0.74 * H / O + 0.26 * Math.random());
    })
  );
  return Array.from({ length: C + 1 }, (D, A) => {
    let g = "M0 0Z";
    return x.forEach((N, H) => {
      let U = -1;
      for (let q = 0; q <= N.length; q++)
        q < N.length && N[q] <= A / C ? U < 0 && (U = q) : U >= 0 && (g += "M" + U * r + " " + H * r + "H" + q * r + "v" + r + "H" + U * r + "Z", U = -1);
    }), { clipPath: 'path("' + g + '")', easing: "steps(1, end)" };
  });
}
const Fm = [
  ["two-sum", "Two Sum", "Easy"],
  ["coin-change", "Coin Change", "Medium"],
  ["minimum-window", "Minimum Window", "Hard"],
  ["mirror-check", "Mirror Check", "Easy"]
];
function yv({
  home: c,
  paused: f,
  toggle: d
}) {
  const r = pv(), h = _.useRef(null), p = _.useRef(null), [O, C] = _.useState(0), [x, D, A] = Fm[O % Fm.length];
  _.useEffect(() => {
    const N = Zp(h.current, c, C);
    return p.current = N, () => {
      N.dispose(), p.current = null;
    };
  }, [c]), _.useEffect(() => p.current?.pause(f), [f]);
  const g = f ? "Play animation" : "Pause animation";
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "city", "aria-hidden": "true", children: [
      /* @__PURE__ */ u.jsx(
        "img",
        {
          className: r === "light" ? "day" : "night",
          src: r === "light" ? "assets/sunrise.webp" : "assets/midnight-clean.webp",
          alt: "",
          fetchPriority: "high"
        }
      ),
      c && /* @__PURE__ */ u.jsx("span", { className: "robot-gaze" }),
      /* @__PURE__ */ u.jsx("canvas", { ref: h, id: "world", width: "1672", height: "941" })
    ] }),
    c && /* @__PURE__ */ u.jsx("a", { href: "#problem/" + x, className: "departure", children: /* @__PURE__ */ u.jsxs("span", { children: [
      "Next stop: ",
      D,
      " · ",
      A
    ] }, O) }),
    /* @__PURE__ */ u.jsx(
      "button",
      {
        type: "button",
        id: "motion-toggle",
        "aria-label": g,
        title: g,
        onClick: d,
        children: f ? "▶" : "Ⅱ"
      }
    )
  ] });
}
const Wm = [
  "One problem closer.",
  "Make it work. Then faster.",
  "Small wins stack up.",
  "Stuck? Trade a hint.",
  "One more test case."
];
function Wp({ paused: c }) {
  const [f, d] = _.useState(0), [r, h] = _.useState(!1);
  return _.useEffect(() => {
    if (c) return;
    const p = matchMedia("(prefers-reduced-motion: reduce)");
    let O;
    const C = window.setInterval(() => {
      document.hidden || p.matches || (h(!0), O = window.setTimeout(() => {
        p.matches || d((x) => (x + 1) % Wm.length), h(!1);
      }, 260));
    }, 6500);
    return () => {
      clearInterval(C), clearTimeout(O), h(!1);
    };
  }, [c]), /* @__PURE__ */ u.jsx("b", { id: "motivation", style: { opacity: r ? 0 : 1 }, children: Wm[f] });
}
let Ta = "", Ni = "", co = 0, bv, xv;
function Sv() {
  Ta && (cs(), window.dispatchEvent(new Event("signed-out")));
}
function Ea() {
  Ta && Date.now() >= co && Sv();
}
function $p(c) {
  try {
    const f = c.split(".")[1].replaceAll("-", "+").replaceAll("_", "/"), { exp: d } = JSON.parse(atob(f));
    if (Number.isSafeInteger(d) && d * 1e3 > Date.now()) return d * 1e3;
  } catch {
  }
  throw Error("Invalid or expired session. Please log in again.");
}
function cs() {
  clearTimeout(bv), clearTimeout(xv), co = 0, Ta = "", Ni = "";
}
async function El(c, f, d = !0, r = "") {
  d && Ea();
  const h = Ta, p = { Accept: "application/json, text/plain" };
  if (d) {
    if (!h) throw Error("Log in to continue.");
    p.Authorization = "Bearer " + h;
  }
  r && (p["X-Demo"] = r), f && (p["Content-Type"] = "application/json");
  let O;
  try {
    O = await fetch("/api/" + c, {
      method: f ? "POST" : "GET",
      body: JSON.stringify(f),
      headers: p,
      cache: "no-store",
      redirect: "error",
      credentials: "omit",
      signal: AbortSignal.timeout(c === "arena" && f?.action === "attempt" ? 32e3 : 15e3)
    });
  } catch {
    throw Error(c === "arena" ? "Local arena unavailable." : f && d ? "Could not confirm submission. Check My submissions before retrying." : "Could not reach CodeKar. Check your connection and try again.");
  }
  if (d && h !== Ta) throw Error("Session changed.");
  if (!O.ok)
    throw d && O.status === 401 && Sv(), Error({
      400: "Check the fields and try again.",
      401: d ? "Please sign in again." : "Incorrect username or password.",
      403: "Access denied.",
      404: "This item is no longer available.",
      409: "That username or email is already registered.",
      429: "Too many attempts. Please wait before retrying."
    }[O.status] || "The server could not complete this request.");
  if (c === "auth/logout") return;
  if (f && c !== "auth/login" && c !== "arena") {
    if (O.status !== 201) throw Error("The server did not confirm the save. Check before retrying.");
    return;
  }
  if (!O.headers.get("content-type")?.includes("json")) throw Error("Expected a CodeKar API response. Open the Spring app.");
  let C;
  try {
    C = await O.json();
  } catch {
    throw Error("Invalid server response. Please try again.");
  }
  if (d && h !== Ta) throw Error("Session changed.");
  return C;
}
async function Ip(c, f) {
  const d = await El("arena", c, !f, f);
  if (d.error) throw Error(d.error);
  return d;
}
async function jv(c, f, d = () => !0) {
  const r = await El("auth/login", { username: c, password: f }, !1);
  if (typeof r?.token != "string" || typeof r.username != "string" || !r.username)
    throw Error("Incomplete login response.");
  if (!d()) return;
  const h = $p(r.token);
  cs(), co = h;
  const p = h - Date.now();
  bv = setTimeout(() => window.dispatchEvent(new Event("session-warning")), Math.max(0, p - 12e4)), xv = setTimeout(Ea, p + 10), Ta = r.token, Ni = r.username;
}
const Nv = (c) => El("auth/register", c, !1), Ev = () => El("auth/logout", {});
function rs(c) {
  if (!c) throw Error("Unexpected data from CodeKar. Try again.");
}
const Tv = (c) => Number.isSafeInteger(c) && c > 0, Ov = (c) => Ti(c?.slug) && typeof c.title == "string" && ["EASY", "MEDIUM", "HARD"].includes(c.difficulty);
async function Pp() {
  const c = await El("problems");
  return rs(Array.isArray(c) && c.every(Ov)), c;
}
async function ey() {
  const c = await El("users/me/submissions");
  return rs(Array.isArray(c) && c.every((f) => Tv(f?.id) && typeof f.language == "string" && typeof f.verdict == "string")), c;
}
async function ty(c) {
  if (!Tv(c)) throw Error("Invalid submission.");
  const f = await El("submissions/" + c);
  return rs(f?.id === c && Ti(f.problemSlug) && typeof f.code == "string"), f;
}
function Ti(c) {
  return typeof c == "string" && /^[a-z0-9-]{1,220}$/i.test(c);
}
async function ly(c) {
  if (!Ti(c)) throw Error("Invalid problem link.");
  const f = await El("problems/" + c);
  return rs(Ov(f) && f.slug === c && typeof f.statement == "string"), f;
}
async function ay(c, f, d) {
  if (!Ti(c)) throw Error("Invalid problem.");
  await El("problems/" + c + "/submissions", { language: f, code: d });
}
const Mv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: Ip,
  checkExpiry: Ea,
  clearSession: cs,
  history: ey,
  listProblems: Pp,
  login: jv,
  logout: Ev,
  problem: ly,
  register: Nv,
  submission: ty,
  submit: ay,
  get username() {
    return Ni;
  },
  validSlug: Ti
}, Symbol.toStringTag, { value: "Module" })), ns = document.documentElement.dataset.preview === "true";
function ny({ motion: c }) {
  return /* @__PURE__ */ u.jsxs("section", { className: c.paused ? "hero still" : "hero", children: [
    /* @__PURE__ */ u.jsx(yv, { home: !0, ...c }),
    /* @__PURE__ */ u.jsxs("div", { className: "hero-content", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "hero-badge", children: [
        /* @__PURE__ */ u.jsx("span", { "aria-hidden": "true" }),
        /* @__PURE__ */ u.jsx(Wp, { paused: c.paused })
      ] }),
      /* @__PURE__ */ u.jsxs("h1", { className: "hero-title", children: [
        /* @__PURE__ */ u.jsx("strong", { children: "Less scroll." }),
        " ",
        /* @__PURE__ */ u.jsx("span", { children: "More code." })
      ] }),
      /* @__PURE__ */ u.jsx("p", { className: "hero-description", children: ns ? "Practice in five languages. Try a battle against a simulated opponent." : "Practice DSA. Race a friend. Trade hints when you get stuck." }),
      /* @__PURE__ */ u.jsxs("div", { className: "hero-actions", children: [
        /* @__PURE__ */ u.jsx("a", { href: "#problems", className: "btn-primary", children: "Start practicing →" }),
        /* @__PURE__ */ u.jsx("a", { className: "btn-secondary", href: "#battles", children: "Try a battle" })
      ] })
    ] })
  ] });
}
function iy({
  signup: c,
  motion: f,
  notice: d,
  done: r
}) {
  const [h, p] = _.useState(!1), [O, C] = _.useState(!1), [x, D] = _.useState(d), A = _.useRef(!0);
  _.useEffect(
    () => () => {
      A.current = !1;
    },
    []
  );
  async function g(N) {
    if (N.preventDefault(), h || ns) return;
    const H = Object.fromEntries(new FormData(N.currentTarget)), U = String(H.password);
    if (!U.trim() || U.length < 8 || U.length > 24 || new TextEncoder().encode(U).length > 72) {
      D(
        "Use 8–24 characters, including a non-space character, within 72 bytes."
      ), N.currentTarget.querySelector("#password")?.focus();
      return;
    }
    p(!0), D("");
    try {
      c ? await Nv(H) : await jv(H.username, U, () => A.current), A.current && r(c);
    } catch (q) {
      A.current && D(String(q));
    } finally {
      A.current && p(!1);
    }
  }
  return /* @__PURE__ */ u.jsxs("section", { id: "auth", children: [
    /* @__PURE__ */ u.jsx(yv, { home: !1, ...f }),
    /* @__PURE__ */ u.jsxs("div", { className: "auth-card", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "ticket-line", children: [
        /* @__PURE__ */ u.jsx("img", { width: "36", height: "36", src: "assets/byte.svg", alt: "" }),
        /* @__PURE__ */ u.jsx("span", { children: "Practice club" })
      ] }),
      /* @__PURE__ */ u.jsx("h1", { id: "auth-title", children: c ? "Create account" : "Welcome back." }),
      /* @__PURE__ */ u.jsx("p", { id: "intro", children: ns ? "Sign-in is unavailable on this preview. Continue as a guest." : c ? "Choose a username with letters, numbers or underscores." : "Log in to pick up where you left off." }),
      /* @__PURE__ */ u.jsxs("button", { type: "button", className: "action google", disabled: !0, children: [
        /* @__PURE__ */ u.jsx("b", { "aria-hidden": "true", children: "G" }),
        " Sign in with Google ",
        /* @__PURE__ */ u.jsx("small", { children: "Preview" })
      ] }),
      /* @__PURE__ */ u.jsxs("form", { onSubmit: g, method: "post", id: "credentials", children: [
        /* @__PURE__ */ u.jsxs("fieldset", { disabled: ns || h, children: [
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Username",
            /* @__PURE__ */ u.jsx(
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
          c && /* @__PURE__ */ u.jsxs("label", { id: "email-row", children: [
            "Email",
            /* @__PURE__ */ u.jsx(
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
          /* @__PURE__ */ u.jsx("label", { htmlFor: "password", children: "Password" }),
          /* @__PURE__ */ u.jsxs("span", { className: "password", children: [
            /* @__PURE__ */ u.jsx(
              "input",
              {
                id: "password",
                type: O ? "text" : "password",
                required: !0,
                name: "password",
                minLength: 8,
                maxLength: 24,
                placeholder: "8–24 characters",
                autoComplete: c ? "new-password" : "current-password"
              }
            ),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                id: "show",
                "aria-controls": "password",
                onClick: () => C(!O),
                "aria-label": O ? "Hide password" : "Show password",
                children: O ? "Hide" : "Show"
              }
            )
          ] }),
          /* @__PURE__ */ u.jsx("button", { className: "action primary", id: "authenticate", children: h ? "Please wait…" : c ? "Create account" : "Log in" })
        ] }),
        /* @__PURE__ */ u.jsx("p", { role: "status", id: "auth-status", children: x })
      ] }),
      /* @__PURE__ */ u.jsx("span", { id: "prompt", children: c ? "Already have an account?" : "New to CodeKar?" }),
      " ",
      /* @__PURE__ */ u.jsx("a", { id: "switch", href: c ? "#login" : "#signup", children: c ? "Log in" : "Create account" }),
      /* @__PURE__ */ u.jsx("div", { className: "ticket-bottom", children: /* @__PURE__ */ u.jsx("a", { className: "action primary", href: "#guest", children: "Continue as guest ↗" }) })
    ] })
  ] });
}
const uy = {
  Arrays: "Track a running total or a moving window. Try the smallest valid input before testing a longer sequence.",
  Strings: "Compare characters from both ends. Check odd and even lengths and repeated letters.",
  Hashing: "Decide what to remember from each step. Trace what happens when a key appears twice.",
  Stacks: "Write down what each push represents and which event should trigger a pop.",
  "Binary search": "Mark the range where the answer can still be. Verify that each comparison shrinks it.",
  "Linked lists": "Sketch three nodes. Save the next pointer before changing a link.",
  Trees: "Solve one leaf first. Decide what each subtree should return to its parent.",
  "Dynamic programming": "Name the state, write the smallest base case, then fill a tiny table by hand."
}, Ir = [
  ["01", "Foundations", ["Arrays", "Strings", "Hashing"]],
  ["02", "Structures", ["Stacks", "Linked lists", "Trees"]],
  ["03", "Strategy", ["Binary search", "Dynamic programming"]]
];
function sy({
  rows: c,
  guest: f,
  station: d
}) {
  const r = [
    .../* @__PURE__ */ new Set([
      ...Ir.flatMap((x) => [...x[2]]),
      ...c.map((x) => x.topic)
    ])
  ].filter((x) => c.some((D) => D.topic === x)), [h, p] = _.useState(
    () => (d && r.includes(d) ? d : void 0) ?? r.find(
      (x) => c.some((D) => D.topic === x && D.status !== "Solved")
    ) ?? r[0]
  ), O = c.filter((x) => x.topic === h), C = r.filter(
    (x) => !Ir.some((D) => D[2].some((A) => A === x))
  );
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap justify-between items-center gap-3 my-4", children: [
      /* @__PURE__ */ u.jsxs("p", { children: [
        f ? "Sample progress · " : "",
        c.filter((x) => x.status === "Solved").length,
        " / ",
        c.length,
        " ",
        "solved · Choose a station"
      ] }),
      /* @__PURE__ */ u.jsx("a", { className: "action secondary", href: "#problems", children: "Problem list →" })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "metro-grid", children: [
      /* @__PURE__ */ u.jsx("div", { className: "panel", children: [...Ir, ["04", "Extensions", C]].map(
        ([x, D, A]) => {
          const g = A.filter((N) => r.includes(N));
          return g.length > 0 && /* @__PURE__ */ u.jsxs("section", { className: "rail", children: [
            /* @__PURE__ */ u.jsxs("h2", { children: [
              x,
              " / ",
              D
            ] }),
            /* @__PURE__ */ u.jsx("div", { children: g.map((N) => {
              const H = c.filter((q) => q.topic === N), U = H.filter(
                (q) => q.status === "Solved"
              ).length;
              return /* @__PURE__ */ u.jsxs(
                "button",
                {
                  "aria-pressed": h === N,
                  onClick: () => p(N),
                  children: [
                    /* @__PURE__ */ u.jsx("i", { "aria-hidden": "true", children: U === H.length ? "✓" : "" }),
                    N,
                    /* @__PURE__ */ u.jsxs("small", { children: [
                      U,
                      " / ",
                      H.length
                    ] })
                  ]
                },
                N
              );
            }) })
          ] }, x);
        }
      ) }),
      /* @__PURE__ */ u.jsxs("section", { className: "panel", "aria-live": "polite", children: [
        /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Now stopping at" }),
        /* @__PURE__ */ u.jsx("h2", { children: h ?? "No stations available" }),
        /* @__PURE__ */ u.jsx("p", { children: uy[h] }),
        O.map((x) => /* @__PURE__ */ u.jsxs(
          "a",
          {
            className: "station-link",
            href: "#problem/" + x.slug,
            children: [
              x.title,
              /* @__PURE__ */ u.jsxs("small", { children: [
                x.difficulty,
                " · ",
                x.status
              ] })
            ]
          },
          x.slug
        ))
      ] })
    ] })
  ] });
}
const $m = /* @__PURE__ */ new Set([
  "two-sum",
  "peak-profit",
  "mirror-check",
  "first-unique",
  "anagram-pair",
  "bracket-balance",
  "binary-locate",
  "list-sum",
  "tree-depth",
  "step-ways"
]), Av = {
  "two-sum": {
    hint1: "Think about what value you need to pair with the current number.",
    hint2: "Store each visited number and its index in a hash map.",
    approach: "Scan once, checking whether `target - num` is already in the map before inserting `num`.",
    time: "O(n)",
    space: "O(n)"
  },
  "peak-profit": {
    hint1: "You can only sell after you buy, so track the cheapest day so far.",
    hint2: "At each price, compare `price - minSoFar` with your best profit.",
    approach: "One-pass scan keeping the running minimum price and maximum difference.",
    time: "O(n)",
    space: "O(1)"
  },
  "max-streak": {
    hint1: "A negative prefix sum only drags down future elements.",
    hint2: "Either extend the current subarray or restart at the current value.",
    approach: "Kadane's algorithm: `cur = max(x, cur + x)`, track `best`.",
    time: "O(n)",
    space: "O(1)"
  },
  "trap-rain": {
    hint1: "Water above a bar depends on the tallest bar to its left and right.",
    hint2: "Use two pointers moving the side with the smaller current maximum.",
    approach: "Converge `l` and `r`, adding `sideMax - height` at each step.",
    time: "O(n)",
    space: "O(1)"
  },
  "mirror-check": {
    hint1: "Compare characters from opposite ends.",
    hint2: "Stop immediately when a left/right pair disagrees.",
    approach: "Two pointers moving inward until `l >= r`.",
    time: "O(n)",
    space: "O(1)"
  },
  "minimum-window": {
    hint1: "Use a sliding window that expands until all required letters fit.",
    hint2: "Once valid, shrink from the left while keeping the window complete.",
    approach: "Frequency map + `missing` counter with expanding right and shrinking left pointers.",
    time: "O(n + m)",
    space: "O(m)"
  },
  "unique-span": {
    hint1: "When a repeat enters the window, jump past its previous index.",
    hint2: "Only move the left pointer forward (`max(l, lastSeen + 1)`).",
    approach: "Sliding window storing each character's last seen position in a map.",
    time: "O(n)",
    space: "O(k)"
  },
  "first-unique": {
    hint1: "You need counts across the whole string before choosing.",
    hint2: "Scan the string a second time and return the first count of 1.",
    approach: "Two-pass frequency map: count occurrences, then find the earliest index with count 1.",
    time: "O(n)",
    space: "O(1)"
  },
  "anagram-pair": {
    hint1: "Anagrams must have the same length first.",
    hint2: "Increment counts for the first string and decrement for the second.",
    approach: "Frequency map check; fail early if any character count drops below zero.",
    time: "O(n)",
    space: "O(1)"
  },
  "majority-vote": {
    hint1: "Different elements can cancel each other out in pairs.",
    hint2: "Track one candidate and a counter that resets when it hits zero.",
    approach: "Boyer–Moore voting keeps the majority candidate in constant space.",
    time: "O(n)",
    space: "O(1)"
  },
  "pair-diff": {
    hint1: "For each value `x`, look for `x - k` and `x + k` seen earlier.",
    hint2: "Handle `k === 0` separately so you don't double-count.",
    approach: "Hash map of prior frequencies accumulated in a single pass.",
    time: "O(n)",
    space: "O(n)"
  },
  "bracket-balance": {
    hint1: "The most recently opened bracket must close first.",
    hint2: "Push openers onto a stack and verify every closer matches the top.",
    approach: "Stack matching; valid only if the stack is empty at the end.",
    time: "O(n)",
    space: "O(n)"
  },
  "postfix-eval": {
    hint1: "Numbers wait until an operator consumes the last two of them.",
    hint2: "Pop `b` then `a` so subtraction and division keep `a op b` order.",
    approach: "Split tokens and evaluate with a stack, truncating division toward zero.",
    time: "O(n)",
    space: "O(n)"
  },
  "binary-locate": {
    hint1: "The array is sorted, so checking the middle discards half each step.",
    hint2: "Keep inclusive bounds `[l, r]` while `l <= r`.",
    approach: "Standard binary search returning index `m` or `-1`.",
    time: "O(log n)",
    space: "O(1)"
  },
  "insert-slot": {
    hint1: "Find the first index whose value is `>= target`.",
    hint2: "Use half-open bounds `[0, nums.length)` until `l === r`.",
    approach: "Lower-bound binary search; `l` is the exact insertion position.",
    time: "O(log n)",
    space: "O(1)"
  },
  "list-sum": {
    hint1: "Each node holds `[value, next]` until `null`.",
    hint2: "Loop while `cur` is non-null, adding `cur[0]` and advancing.",
    approach: "Simple linear traversal accumulating the node values.",
    time: "O(n)",
    space: "O(1)"
  },
  "list-middle": {
    hint1: "A fast pointer moving twice as quickly reaches the end halfway in.",
    hint2: "Advance `slow` by 1 and `fast` by 2 while `fast && fast[1]`.",
    approach: "Fast/slow pointers naturally return the second middle node on even lengths.",
    time: "O(n)",
    space: "O(1)"
  },
  "tree-depth": {
    hint1: "An empty tree has depth 0.",
    hint2: "Depth of a node is 1 plus the deeper of its two subtrees.",
    approach: "Post-order recursion returning `1 + max(left, right)`.",
    time: "O(n)",
    space: "O(h)"
  },
  "tree-sum": {
    hint1: "Base case: a `null` node contributes 0.",
    hint2: "Sum the current value with the recursive sums of both subtrees.",
    approach: "DFS traversal accumulating every node's value.",
    time: "O(n)",
    space: "O(h)"
  },
  "tree-max": {
    hint1: "Start `best` at the current node's value, not 0 (values can be negative).",
    hint2: "Compare `best` with the maximum of any non-null child subtree.",
    approach: "DFS recursion taking the max across root, left, and right.",
    time: "O(n)",
    space: "O(h)"
  },
  "coin-change": {
    hint1: "Greedy fails on sets like `[1, 3, 4]` for amount 6.",
    hint2: "Build `dp[a]` as the fewest coins to make amount `a` from `0..amount`.",
    approach: "Bottom-up 1D DP relaxing `dp[a] = min(dp[a], dp[a - c] + 1)`.",
    time: "O(n · amount)",
    space: "O(amount)"
  },
  "step-ways": {
    hint1: "To land on step `n`, your last move was from `n - 1` or `n - 2`.",
    hint2: "You only need the previous two totals to compute the next.",
    approach: "Rolling Fibonacci DP in constant extra space.",
    time: "O(n)",
    space: "O(1)"
  },
  "robber-line": {
    hint1: "At each house you either skip it or add it to the best from two back.",
    hint2: "Keep only `prev2` and `prev1` instead of a full array.",
    approach: "Rolling DP: `next = max(prev1, prev2 + house)`.",
    time: "O(n)",
    space: "O(1)"
  },
  "jump-reach": {
    hint1: "Track the farthest index reachable so far.",
    hint2: "If the current index ever exceeds `reach`, you are stuck.",
    approach: "Greedy single pass updating `reach = max(reach, i + jumps[i])`.",
    time: "O(n)",
    space: "O(1)"
  },
  "edit-steps": {
    hint1: "Compare the last characters of both prefixes.",
    hint2: "If they match, no edit is needed; otherwise take 1 + min(replace, delete, insert).",
    approach: "Rolling 2D DP table over prefixes of `source` and `target`.",
    time: "O(m · n)",
    space: "O(n)"
  }
};
let os = "";
const Oa = [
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
let Nn = [];
function wv() {
  os = "Guest", my(), ao("mirror-check", "PYTHON", `def solve(word):
    return word == word[::-1]`, !0), ao("two-sum", "JS", `function solve(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, !0);
}
function ao(c, f, d, r = !1) {
  Nn.unshift({
    id: Nn.length + 1,
    problemSlug: c,
    language: f,
    code: d,
    verdict: r ? "SAMPLE" : "GUEST",
    createdAt: r ? null : (/* @__PURE__ */ new Date()).toISOString()
  });
}
const cy = async () => Oa, ry = (c) => Oa.some((f) => f.slug === c);
async function Cv(c) {
  const f = Oa.find((d) => d.slug === c);
  if (!f) throw Error("This problem is unavailable in guest mode.");
  return f;
}
async function zv(c, f, d, r = "GUEST") {
  await Cv(c), ao(c, f, d), Nn[0].verdict = r;
}
const oy = async () => Nn.slice(), fy = async (c) => Nn.find((f) => f.id === c), dy = () => {
}, hy = async () => {
};
function no() {
  os = "", Nn = [], ss.clear(), Nl = null;
}
let Nl;
const ss = /* @__PURE__ */ new Map();
function my() {
  ss.clear();
  const c = [0, 1, 2, 0, 3, 1, 2, 0, 1, 2, 1, 0, 3, 1].map((f, d) => ({
    slug: Oa[f].slug,
    language: ["CPP", "JS", "CPP", "PYTHON"][d % 4],
    seconds: 180 + d * 34,
    at: Date.now() - (13 - d) * 864e5,
    verdict: f === 3 || d % 4 === 0 ? "WRONG_ANSWER" : "ACCEPTED"
  }));
  Nl = {
    custom: {},
    sample: !0,
    name: "Guest",
    wins: 5,
    cups: 1,
    attempts: c,
    ranking: [{ name: "Akira", wins: 12 }, { name: "Mika", wins: 9 }, { name: "Guest", wins: 5 }, { name: "Kai", wins: 3 }]
  };
}
function Dv(c, f, d) {
  c.rounds.push(Array.from({ length: f.length / 2 }, (r, h) => {
    const p = f.slice(h * 2, h * 2 + 2);
    return {
      players: p,
      seat: h ? -1 : 0,
      slug: d,
      end: Date.now() + c.duration,
      scores: h ? [4, 2] : [0, 2],
      tries: h ? [2, 1] : [0, 1],
      tickets: [3, 3],
      pendingHint: [!1, !1],
      winner: h ? p[0] : null,
      finished: !!h,
      messages: h ? [] : [{ from: p[1], text: "Need a hint? Just ask." }]
    };
  }));
}
function Im(c, f) {
  const d = c.rounds.at(-1), r = d[0];
  if (r.finished = !0, r.winner = r.players[f ? 0 : 1], f && d.length > 1) {
    const h = (Oa.findIndex((p) => p.slug === r.slug) + 1) % Oa.length;
    Dv(c, d.map((p) => p.winner), Oa[h].slug);
  } else
    c.finished = !0, c.champion = f ? "Guest" : r.winner, f && (Nl.wins++, c.size > 2 && Nl.cups++, Nl.ranking.find((h) => h.name === "Guest").wins++, Nl.ranking.sort((h, p) => p.wins - h.wins));
}
function vy(c) {
  if (c.action === "stats") return { ...structuredClone(Nl), custom: Nl.custom };
  let f = ss.get(c.room);
  if (c.action === "join" && !f && c.room !== "CAFE2026") throw Error("Use CAFE2026 for a sample room.");
  if (["create", "event"].includes(c.action) || c.action === "join" && !f) {
    const d = c.size || (c.series === "monthly" ? 8 : c.series === "weekly" ? 4 : 2), r = ["Guest", "Akira", "Mika", "Kai", "Ren", "Aya", "Rio", "Yuki"].slice(0, d), h = c.room || crypto.randomUUID().slice(0, 8).toUpperCase();
    f = {
      sample: !0,
      size: d,
      code: h,
      players: r,
      title: c.title || (d === 2 ? "Rooftop duel" : "Midnight cup"),
      rounds: [],
      duration: (c.minutes || 15) * 6e4
    }, Dv(f, r, c.slug || "mirror-check"), ss.set(h, f);
  }
  if (f && !f.finished && Date.now() >= f.rounds.at(-1)[0].end && Im(f, !1), c.action === "attempt") {
    const d = { verdict: "SIMULATED", passed: 4, total: 4 };
    if (f) {
      const r = f.rounds.at(-1)[0];
      if (f.finished || c.round !== f.rounds.length - 1 || c.slug !== r.slug) throw Error("Round ended. Open the bracket.");
      r.tries[0]++, r.scores[0] = 4, Im(f, !0);
    }
    return Nl.attempts.push({ slug: c.slug, at: Date.now(), seconds: c.seconds, verdict: "SAVED" }), d;
  }
  if (!f) throw Error("Guest room expired.");
  if (c.action === "chat") {
    const d = f.rounds[c.round][0];
    if (d.tickets ??= [3, 3], c.help) {
      if (d.tickets[0] <= 0) throw Error("No hint tickets left.");
      d.tickets[0] = Math.max(0, d.tickets[0] - 1);
    }
    d.messages.push({ from: "Guest", text: c.text, help: c.help }, {
      from: d.players[1],
      text: c.help ? Av[d.slug]?.hint1 ?? "Walk through the example by hand." : "Try walking through the example with that approach."
    });
  }
  return structuredClone({ ...f, now: Date.now() });
}
const _v = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: vy,
  checkExpiry: dy,
  clearSession: no,
  history: oy,
  listProblems: cy,
  logout: hy,
  problem: Cv,
  startGuest: wv,
  submission: fy,
  submit: zv,
  get username() {
    return os;
  },
  validSlug: ry
}, Symbol.toStringTag, { value: "Module" })), gy = [
  ["Practice", "#problems"],
  ["CodeKar Metro", "#metro"],
  ["Battles", "#battles"],
  ["Tournaments", "#tournaments"],
  ["Progress · Wrapped & Dojo", "#dashboard"],
  ["Submissions", "#history"],
  ["Profile", "#profile"],
  ["Home", "#home"]
];
function py({ account: c }) {
  const f = _.useRef(null), [d, r] = _.useState(""), [h, p] = _.useState([]), [O, C] = _.useState(0), [x, D] = _.useState(!1), [A, g] = _.useState(!1);
  _.useEffect(() => {
    function U(k) {
      !(k.ctrlKey || k.metaKey) || k.key.toLowerCase() !== "k" || k.altKey || k.shiftKey || document.querySelector("dialog[open]") && !f.current?.open || (k.preventDefault(), k.stopPropagation(), k.repeat || D((z) => !z));
    }
    function q() {
      D(!1);
    }
    return window.addEventListener("keydown", U, !0), window.addEventListener("hashchange", q), () => {
      window.removeEventListener("keydown", U, !0), window.removeEventListener("hashchange", q);
    };
  }, []), _.useEffect(() => {
    const U = f.current;
    if (!x) {
      U.close();
      return;
    }
    let q = !0;
    return r(""), C(0), p([]), g(!1), U.showModal(), U.querySelector("input")?.focus(), (c ? Mv : _v).listProblems().then((k) => {
      q && p(k);
    }).catch(() => {
      q && g(!0);
    }), () => {
      q = !1;
    };
  }, [x, c]);
  const N = [
    ...gy,
    ...h.map((U) => [U.title, "#problem/" + U.slug])
  ].filter(
    ([U]) => U.toLowerCase().includes(d.trim().toLowerCase())
  );
  _.useEffect(() => {
    f.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [O, d]);
  function H(U) {
    D(!1), location.hash = U;
  }
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(
      "button",
      {
        className: "nav-icon",
        title: "Search (Ctrl / ⌘ K)",
        "aria-label": "Command palette",
        onClick: () => D(!0),
        children: /* @__PURE__ */ u.jsxs(
          "svg",
          {
            width: "20",
            height: "20",
            viewBox: "0 0 24 24",
            stroke: "currentColor",
            fill: "none",
            strokeWidth: "2",
            children: [
              /* @__PURE__ */ u.jsx("circle", { cx: "10", cy: "10", r: "7" }),
              /* @__PURE__ */ u.jsx("path", { d: "m15 15 6 6" })
            ]
          }
        )
      }
    ),
    hv.createPortal(
      /* @__PURE__ */ u.jsxs(
        "dialog",
        {
          ref: f,
          className: "ck-dialog",
          "aria-label": "Command palette",
          onClose: () => D(!1),
          children: [
            /* @__PURE__ */ u.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  className: "min-w-0 flex-1",
                  role: "combobox",
                  "aria-expanded": "true",
                  "aria-controls": "matches",
                  "aria-activedescendant": N.length ? "match-" + O : void 0,
                  "aria-label": "Search pages and problems",
                  placeholder: "Find a page or problem",
                  value: d,
                  onChange: (U) => {
                    r(U.target.value), C(0);
                  },
                  onKeyDown: (U) => {
                    !N.length || U.nativeEvent.isComposing || (U.key === "Enter" && (U.preventDefault(), H(N[O][1])), ["ArrowUp", "ArrowDown"].includes(U.key) && (U.preventDefault(), C(
                      (O + (U.key === "ArrowUp" ? -1 : 1) + N.length) % N.length
                    )));
                  }
                }
              ),
              /* @__PURE__ */ u.jsx("button", { className: "action", onClick: () => D(!1), children: "Esc" })
            ] }),
            /* @__PURE__ */ u.jsx("div", { id: "matches", role: "listbox", "aria-label": "Destinations", children: N.map(([U, q], k) => /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                role: "option",
                id: "match-" + k,
                tabIndex: -1,
                "aria-selected": k === O,
                onClick: () => H(q),
                children: [
                  U,
                  /* @__PURE__ */ u.jsx("small", { children: q.startsWith("#problem/") ? "Problem" : "Page" })
                ]
              },
              q
            )) }),
            !N.length && /* @__PURE__ */ u.jsx("p", { role: "status", children: "No matches" }),
            A && /* @__PURE__ */ u.jsx("p", { children: "Problem search unavailable." }),
            /* @__PURE__ */ u.jsx("small", { children: "↑ ↓ Navigate · Enter to open · Ctrl / ⌘ K" })
          ]
        }
      ),
      document.body
    )
  ] });
}
const yy = [
  ["problems", "Practice"],
  ["battles", "Battles"],
  ["tournaments", "Tournaments"],
  ["dashboard", "Progress"],
  ["history", "Submissions"]
];
function by({
  page: c,
  session: f
}) {
  const [d, r] = _.useState(!1);
  _.useEffect(() => r(!1), [f.username, f.guest]);
  const [h, p] = _.useState(
    null
  ), [O, C, x, D] = Jp(), A = _.useRef(null), g = _.useRef(null), N = _.useRef(null), H = _.useRef(null), [U, q] = _.useState({
    x: 0,
    visible: !1
  }), { username: k, guest: z, onLogout: X } = f, P = h === "profile" || h === "settings", ue = c === "studio" || c === "metro" ? "problems" : c, he = () => p(null);
  return _.useEffect(he, [c, k]), _.useLayoutEffect(() => {
    const J = g.current;
    if (!J) return;
    const F = () => {
      const Z = J.querySelector(
        'a[aria-current="page"]'
      );
      if (!Z || J.offsetParent === null) {
        q((V) => V.visible ? { x: 0, visible: !1 } : V);
        return;
      }
      const ce = Math.round(Z.offsetLeft + Z.offsetWidth / 2);
      q({ x: ce, visible: !0 });
    };
    F();
    const me = new ResizeObserver(F);
    return me.observe(J), () => me.disconnect();
  }, [ue]), _.useEffect(() => {
    if (!h) return;
    function J(Z) {
      A.current?.contains(Z.target) || he();
    }
    function F(Z) {
      Z.key === "Escape" && (he(), (h === "mobile" ? N : H).current?.focus());
    }
    const me = matchMedia("(max-width: 1020px)");
    return me.addEventListener("change", he), document.addEventListener("pointerdown", J), document.addEventListener("focusin", J), document.addEventListener("keydown", F), () => {
      me.removeEventListener("change", he), document.removeEventListener("pointerdown", J), document.removeEventListener("focusin", J), document.removeEventListener("keydown", F);
    };
  }, [h]), /* @__PURE__ */ u.jsx("header", { className: "shell", children: /* @__PURE__ */ u.jsxs(
    "nav",
    {
      ref: A,
      "aria-label": "Main",
      onClick: (J) => {
        J.target instanceof Element && J.target.closest("a") && he();
      },
      children: [
        /* @__PURE__ */ u.jsxs("a", { className: "brand", href: "#home", children: [
          /* @__PURE__ */ u.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
          " CodeKar"
        ] }),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            ref: N,
            className: "nav-icon mobile-toggle",
            "aria-label": "Navigation menu",
            "aria-controls": "destinations",
            "aria-expanded": h === "mobile",
            onClick: () => p(h === "mobile" ? null : "mobile"),
            children: /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx(
              "path",
              {
                d: h === "mobile" ? "M5 5l14 14M5 19 19 5" : "M3 6h18M3 12h18M3 18h18"
              }
            ) })
          }
        ),
        /* @__PURE__ */ u.jsxs(
          "div",
          {
            id: "destinations",
            ref: g,
            className: "links",
            "data-open": h === "mobile",
            children: [
              yy.map(([J, F]) => /* @__PURE__ */ u.jsx(
                "a",
                {
                  href: "#" + J,
                  "aria-current": ue === J ? "page" : void 0,
                  children: F
                },
                J
              )),
              /* @__PURE__ */ u.jsx(
                "span",
                {
                  className: "nav-train",
                  "aria-hidden": "true",
                  "data-visible": U.visible,
                  style: { transform: `translateX(${U.x}px)` },
                  children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", children: [
                    /* @__PURE__ */ u.jsx(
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
                    /* @__PURE__ */ u.jsx("rect", { x: "4", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
                    /* @__PURE__ */ u.jsx("rect", { x: "9", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
                    /* @__PURE__ */ u.jsx("rect", { x: "14", y: "4", width: "4", height: "2", fill: "var(--peach)" }),
                    /* @__PURE__ */ u.jsx("rect", { x: "19", y: "5", width: "3", height: "3", fill: "var(--signal)" }),
                    /* @__PURE__ */ u.jsx("rect", { x: "5", y: "9", width: "3", height: "2", fill: "var(--mute)" }),
                    /* @__PURE__ */ u.jsx("rect", { x: "14", y: "9", width: "3", height: "2", fill: "var(--mute)" })
                  ] })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ u.jsxs("div", { className: "account", children: [
          /* @__PURE__ */ u.jsx(py, { account: !!k && !z }),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              className: "nav-icon",
              id: "theme",
              "aria-label": "Switch to " + (O === "dark" ? "light" : "dark") + " mode",
              onClick: (J) => {
                he(), C(J.currentTarget);
              },
              children: /* @__PURE__ */ u.jsxs(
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
                    /* @__PURE__ */ u.jsxs("g", { className: "sun", children: [
                      /* @__PURE__ */ u.jsx("circle", { cx: "12", cy: "12", r: "4" }),
                      /* @__PURE__ */ u.jsx("path", { d: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" })
                    ] }),
                    /* @__PURE__ */ u.jsx(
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
          /* @__PURE__ */ u.jsxs(
            "button",
            {
              ref: H,
              className: "profile-trigger",
              "aria-label": "Profile menu, " + (k || "signed out"),
              "aria-expanded": P,
              "aria-controls": "profile-panel",
              onClick: () => p(P ? null : "profile"),
              children: [
                /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ u.jsx("circle", { cx: "12", cy: "8", r: "4" }),
                  /* @__PURE__ */ u.jsx("path", { d: "M4 21a8 7 0 0 1 16 0" })
                ] }),
                /* @__PURE__ */ u.jsx("span", { children: z ? "Guest" : k || "Account" }),
                /* @__PURE__ */ u.jsx("svg", { className: "caret", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx("path", { d: "m4 6 4 4 4-4" }) })
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { id: "profile-panel", hidden: !P, children: [
            /* @__PURE__ */ u.jsx(
              "a",
              {
                href: "#profile",
                "aria-current": c === "profile" ? "page" : void 0,
                children: "Profile"
              }
            ),
            !k && /* @__PURE__ */ u.jsx("a", { href: "#guest", children: "Continue as guest" }),
            /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                "aria-controls": "preferences",
                "aria-expanded": h === "settings",
                onClick: () => p(h === "settings" ? "profile" : "settings"),
                children: [
                  "Settings",
                  " ",
                  /* @__PURE__ */ u.jsx("span", { "aria-hidden": "true", children: h === "settings" ? "−" : "+" })
                ]
              }
            ),
            /* @__PURE__ */ u.jsxs("div", { id: "preferences", hidden: h !== "settings", children: [
              /* @__PURE__ */ u.jsxs("label", { children: [
                /* @__PURE__ */ u.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: x,
                    onChange: (J) => D(J.target.checked)
                  }
                ),
                " ",
                "Pixel dissolve"
              ] }),
              k && /* @__PURE__ */ u.jsxs("label", { children: [
                /* @__PURE__ */ u.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: d,
                    onChange: (J) => r(J.target.checked)
                  }
                ),
                " ",
                "Clear my drafts, bookmarks and revision queue on explicit logout"
              ] }),
              /* @__PURE__ */ u.jsx("small", { children: "Reduced motion on your device takes priority." })
            ] }),
            (!k || z) && /* @__PURE__ */ u.jsx("a", { href: "#login", children: "Log in" }),
            !k && /* @__PURE__ */ u.jsx("a", { href: "#signup", children: "Create account" }),
            k && /* @__PURE__ */ u.jsx(
              "button",
              {
                id: "logout",
                onClick: () => {
                  he(), X(d);
                },
                children: z ? "Exit guest mode" : "Log out"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const Pm = ["#ff452d", "#ffae77", "#ffcd87", "#fff5e5", "#7ee0b8"];
function xy({
  trigger: c,
  paused: f
}) {
  const d = _.useRef(null);
  return _.useEffect(() => {
    if (!c || f) return;
    const r = matchMedia("(prefers-reduced-motion: reduce)");
    if (r.matches) return;
    const h = d.current;
    if (!h) return;
    const p = h.getContext("2d");
    if (!p) return;
    const O = () => {
      h.width = window.innerWidth, h.height = window.innerHeight;
    };
    O(), window.addEventListener("resize", O);
    const C = [], x = 5;
    for (let N = 0; N < x; N++) {
      const H = h.width * (0.2 + 0.6 * Math.random()), U = h.height * (0.18 + 0.35 * Math.random()), q = Pm[N % Pm.length];
      for (let k = 0; k < 24; k++) {
        const z = Math.PI * 2 * k / 24 + (Math.random() - 0.5) * 0.2, X = 2.2 + Math.random() * 4.2;
        C.push({
          x: H,
          y: U,
          vx: Math.cos(z) * X,
          vy: Math.sin(z) * X - 1,
          color: q,
          life: 1 + N * 0.14
        });
      }
    }
    let D = 0, A = performance.now();
    function g(N) {
      if (f || r.matches) {
        p.clearRect(0, 0, h.width, h.height);
        return;
      }
      const H = Math.min(0.05, (N - A) / 1e3);
      A = N, p.clearRect(0, 0, h.width, h.height);
      let U = !1;
      for (const q of C) {
        if (q.life > 1) {
          q.life -= H, U = !0;
          continue;
        }
        q.life <= 0 || (U = !0, q.x += q.vx * 60 * H, q.y += q.vy * 60 * H, q.vy += 4.5 * H, q.life -= H * 0.72, p.globalAlpha = Math.max(0, Math.min(1, q.life)), p.fillStyle = q.color, p.fillRect(Math.round(q.x / 3) * 3, Math.round(q.y / 3) * 3, 4, 4));
      }
      p.globalAlpha = 1, U ? D = requestAnimationFrame(g) : p.clearRect(0, 0, h.width, h.height);
    }
    return D = requestAnimationFrame(g), () => {
      cancelAnimationFrame(D), window.removeEventListener("resize", O), p.clearRect(0, 0, h.width, h.height);
    };
  }, [c, f]), !c || f ? null : /* @__PURE__ */ u.jsx(
    "canvas",
    {
      ref: d,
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
function Sy({ route: c, label: f }) {
  const d = _.useRef(c), [r, h] = _.useState(!1);
  return _.useEffect(() => {
    if (d.current === c || (d.current = c, matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    h(!0);
    const p = window.setTimeout(() => h(!1), 420);
    return () => clearTimeout(p);
  }, [c]), r ? /* @__PURE__ */ u.jsxs("div", { className: "train-doors", "aria-hidden": "true", children: [
    /* @__PURE__ */ u.jsx("div", { className: "door left" }),
    /* @__PURE__ */ u.jsx("div", { className: "door right" }),
    /* @__PURE__ */ u.jsx("span", { className: "door-sign", children: f })
  ] }) : null;
}
function Sn({ label: c, title: f }) {
  return /* @__PURE__ */ u.jsxs("div", { className: "page-heading", children: [
    /* @__PURE__ */ u.jsx("div", { className: "kicker", children: c }),
    /* @__PURE__ */ u.jsx("h1", { children: f })
  ] });
}
const jy = [3, 7, 30];
function ro(c = /* @__PURE__ */ new Date()) {
  const f = c.getFullYear(), d = String(c.getMonth() + 1).padStart(2, "0"), r = String(c.getDate()).padStart(2, "0");
  return `${f}-${d}-${r}`;
}
function xn(c, f) {
  const [d, r, h] = c.split("-").map(Number), p = new Date(Date.UTC(d, r - 1, h + f)), O = p.getUTCFullYear(), C = String(p.getUTCMonth() + 1).padStart(2, "0"), x = String(p.getUTCDate()).padStart(2, "0");
  return `${O}-${C}-${x}`;
}
function Rv(c) {
  return "codekar:revision:" + c;
}
function ev(c) {
  if (typeof c != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(c))
    return !1;
  const f = /* @__PURE__ */ new Date(c + "T00:00:00Z");
  return Number.isFinite(f.getTime()) && f.toISOString().startsWith(c);
}
function Uv(c) {
  try {
    const f = localStorage.getItem(Rv(c));
    if (!f) return {};
    const d = JSON.parse(f);
    if (!d || typeof d != "object" || Array.isArray(d))
      return {};
    const r = {};
    for (const [h, p] of Object.entries(d)) {
      if (!p || typeof p != "object") continue;
      const O = p;
      (O.stage === 0 || O.stage === 1 || O.stage === 2 || O.stage === 3) && /^[a-z0-9-]{1,220}$/i.test(h) && ev(O.dueDate) && ev(O.lastReviewed) && (r[h] = {
        slug: h,
        stage: O.stage,
        dueDate: O.dueDate,
        lastReviewed: O.lastReviewed
      });
    }
    return r;
  } catch {
    return {};
  }
}
function Ny(c, f) {
  try {
    return localStorage.setItem(Rv(c), JSON.stringify(f)), !0;
  } catch {
    return !1;
  }
}
function Ey(c, f, d, r = ro()) {
  const h = Object.hasOwn(c, f) ? c[f] : void 0;
  if (!h && !d || h && d && (h.stage === 3 || r < h.dueDate))
    return c;
  const p = d && h ? [1, 2, 3, 3][h.stage] : 0;
  return {
    ...c,
    [f]: {
      slug: f,
      stage: p,
      dueDate: p === 3 ? r : xn(r, jy[p]),
      lastReviewed: r
    }
  };
}
function Ty(c = ro()) {
  return {
    "two-sum": {
      slug: "two-sum",
      stage: 0,
      dueDate: c,
      lastReviewed: xn(c, -3)
    },
    "peak-profit": {
      slug: "peak-profit",
      stage: 1,
      dueDate: xn(c, 2),
      lastReviewed: xn(c, -5)
    },
    "max-streak": {
      slug: "max-streak",
      stage: 2,
      dueDate: xn(c, 12),
      lastReviewed: xn(c, -18)
    }
  };
}
const Si = (c) => c && c[0].toUpperCase() + c.slice(1).toLowerCase();
function Oy(c) {
  try {
    const f = localStorage.getItem(c);
    return new Set(f ? JSON.parse(f) : []);
  } catch {
    return /* @__PURE__ */ new Set();
  }
}
function My({
  rows: c,
  guest: f,
  ready: d,
  user: r = ""
}) {
  const h = f ? "guest" : "account:" + r, [p, O] = _.useState({
    topic: "",
    difficulty: "",
    status: "",
    query: ""
  }), [C, x] = _.useState(""), [D, A] = _.useState("Number"), [g, N] = _.useState(
    () => Oy(sl(h, "bookmarks"))
  ), [H, U] = _.useState(null), [q, k] = _.useState({}), z = (E) => {
    N((W) => {
      const ie = new Set(W);
      ie.has(E) ? ie.delete(E) : ie.add(E);
      try {
        localStorage.setItem(
          sl(h, "bookmarks"),
          JSON.stringify([...ie])
        );
      } catch {
      }
      return ie;
    });
  }, X = (E, W = !1) => {
    try {
      W ? sessionStorage.setItem(sl(h, "review"), E) : sessionStorage.removeItem(sl(h, "review"));
    } catch {
    }
    location.hash = "problem/" + E;
  }, P = ro(), ue = _.useMemo(
    () => f ? Ty(P) : Uv("account:" + r),
    [f, r, P]
  ), he = Object.values(ue).filter(
    (E) => c.some((W) => W.slug === E.slug)
  ), J = he.filter((E) => E.stage < 3 && E.dueDate <= P).map((E) => ({
    ...E,
    title: c.find((W) => W.slug === E.slug)?.title || E.slug
  })), F = he.filter((E) => E.stage < 3 && E.dueDate > P).sort((E, W) => E.dueDate.localeCompare(W.dueDate)).slice(0, 2).map((E) => ({
    ...E,
    title: c.find((W) => W.slug === E.slug)?.title || E.slug
  })), me = he.filter((E) => E.stage === 3).length, Z = _.useMemo(() => [...new Set(c.map((E) => E.topic))], [c]), ce = _.useMemo(
    () => [...new Set(c.map((E) => E.status))],
    [c]
  ), V = ["EASY", "MEDIUM", "HARD"], $ = c.map((E, W) => ({ ...E, n: W + 1 })).filter((E) => C === "start" && !$m.has(E.slug) ? !1 : E.title.toLowerCase().includes(p.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
    (W) => !p[W] || E[W] === p[W]
  ));
  D === "Title" && $.sort((E, W) => E.title.localeCompare(W.title)), D === "Difficulty" && $.sort(
    (E, W) => V.indexOf(E.difficulty) - V.indexOf(W.difficulty)
  ), D === "Bookmarked" && $.sort(
    (E, W) => Number(g.has(W.slug)) - Number(g.has(E.slug))
  );
  const ae = (E) => E.filter((W) => W.status === "Solved").length, I = c.filter((E) => $m.has(E.slug)), Q = c.length ? Math.floor(Date.now() / 864e5) % c.length : 0, R = c[Q], G = io(sl(h, "last"), ""), K = c.find((E) => E.slug === G), ne = K ?? I.find((E) => E.status !== "Solved") ?? c[0], ee = Object.entries(p).filter(([, E]) => !!E);
  return /* @__PURE__ */ u.jsxs("div", { className: "practice-shell", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "practice-meta", children: [
      /* @__PURE__ */ u.jsx("p", { className: "practice-status-line", children: f ? "Guest mode · Sample progress (not graded)" : d ? "Local grading · Five languages" : "Local grading offline · Solutions still save" }),
      /* @__PURE__ */ u.jsxs("div", { className: "practice-quick", "aria-label": "Quick start", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "quick-card revision-card", children: [
          /* @__PURE__ */ u.jsxs("small", { children: [
            f ? "Revision queue · Sample" : "Revision queue",
            me > 0 ? ` · ${me} mastered` : ""
          ] }),
          /* @__PURE__ */ u.jsxs("strong", { children: [
            "Due for review (",
            J.length,
            ")"
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "revision-links", children: [
            J.length > 0 ? J.slice(0, 2).map((E) => /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                className: "revision-btn",
                onClick: () => X(E.slug, !0),
                children: [
                  "Review ",
                  E.title,
                  " →"
                ]
              },
              E.slug
            )) : /* @__PURE__ */ u.jsx("span", { className: "quick-muted", children: "Nothing due today" }),
            F.length > 0 && /* @__PURE__ */ u.jsxs("span", { className: "quick-muted", children: [
              "Next:",
              " ",
              F.map((E) => `${E.title} (${E.dueDate.slice(5)})`).join(", ")
            ] })
          ] })
        ] }),
        R && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "quick-card",
            onClick: () => X(R.slug),
            children: [
              /* @__PURE__ */ u.jsx("small", { children: "Problem of the day" }),
              /* @__PURE__ */ u.jsx("strong", { children: R.title }),
              /* @__PURE__ */ u.jsx("span", { className: R.difficulty, children: Si(R.difficulty) })
            ]
          }
        ),
        ne && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "quick-card",
            onClick: () => X(ne.slug),
            children: [
              /* @__PURE__ */ u.jsx("small", { children: K ? "Continue where you left off" : "Suggested starting point" }),
              /* @__PURE__ */ u.jsx("strong", { children: ne.title }),
              /* @__PURE__ */ u.jsx("span", { className: "quick-link", children: K ? "Resume →" : "Open problem →" })
            ]
          }
        ),
        c.length > 0 && /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "action secondary random-btn",
            onClick: () => X(c[Math.floor(Math.random() * c.length)].slug),
            children: "Random problem"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "practice-grid", children: [
      /* @__PURE__ */ u.jsxs("aside", { className: "practice-sidebar panel", "aria-label": "Study sheets", children: [
        /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Study sheets" }),
        /* @__PURE__ */ u.jsxs("div", { className: "sheet-list", children: [
          /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: C === "start" ? "sheet-btn active" : "sheet-btn",
              "aria-pressed": C === "start",
              onClick: () => x(C === "start" ? "" : "start"),
              children: [
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsxs("strong", { children: [
                    "Start here (",
                    I.length,
                    ")"
                  ] }),
                  /* @__PURE__ */ u.jsxs("small", { children: [
                    ae(I),
                    "/",
                    I.length,
                    " solved"
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx(
                  "progress",
                  {
                    max: Math.max(1, I.length),
                    value: ae(I)
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: C === "all" ? "sheet-btn active" : "sheet-btn",
              "aria-pressed": C === "all",
              onClick: () => x(C === "all" ? "" : "all"),
              children: [
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsxs("strong", { children: [
                    "Interview basics (",
                    c.length,
                    ")"
                  ] }),
                  /* @__PURE__ */ u.jsxs("small", { children: [
                    ae(c),
                    "/",
                    c.length,
                    " solved"
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx(
                  "progress",
                  {
                    max: Math.max(1, c.length),
                    value: ae(c)
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "kicker sidebar-topic-head", children: "Topics" }),
        /* @__PURE__ */ u.jsxs("ul", { className: "topic-nav", children: [
          /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: p.topic === "" ? "topic-btn active" : "topic-btn",
              onClick: () => O({ ...p, topic: "" }),
              children: [
                /* @__PURE__ */ u.jsx("span", { children: "All topics" }),
                /* @__PURE__ */ u.jsx("small", { children: c.length })
              ]
            }
          ) }),
          Z.map((E) => {
            const W = c.filter((ie) => ie.topic === E).length;
            return /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                className: p.topic === E ? "topic-btn active" : "topic-btn",
                onClick: () => O({ ...p, topic: p.topic === E ? "" : E }),
                children: [
                  /* @__PURE__ */ u.jsx("span", { children: E }),
                  /* @__PURE__ */ u.jsx("small", { children: W })
                ]
              }
            ) }, E);
          })
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("section", { className: "practice-main min-w-0", "aria-label": "Problem list", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "practice-toolbar", children: [
          /* @__PURE__ */ u.jsx(
            "input",
            {
              type: "search",
              placeholder: "Search problems",
              "aria-label": "Search problems",
              value: p.query,
              onChange: (E) => O({ ...p, query: E.target.value })
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by topic",
              value: p.topic,
              onChange: (E) => O({ ...p, topic: E.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All topics" }),
                Z.map((E) => /* @__PURE__ */ u.jsx("option", { value: E, children: E }, E))
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by difficulty",
              value: p.difficulty,
              onChange: (E) => O({ ...p, difficulty: E.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All difficulties" }),
                V.map((E) => /* @__PURE__ */ u.jsx("option", { value: E, children: Si(E) }, E))
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by status",
              disabled: !d,
              value: p.status,
              onChange: (E) => O({ ...p, status: E.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All statuses" }),
                ce.map((E) => /* @__PURE__ */ u.jsx("option", { value: E, children: E }, E))
              ]
            }
          ),
          /* @__PURE__ */ u.jsx(
            "select",
            {
              "aria-label": "Sort by",
              value: D,
              onChange: (E) => A(E.target.value),
              children: ["Number", "Title", "Difficulty", "Bookmarked"].map((E) => /* @__PURE__ */ u.jsx("option", { children: E }, E))
            }
          )
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "practice-chips", role: "status", children: [
          /* @__PURE__ */ u.jsxs("span", { className: "chip-count", children: [
            $.length,
            " of ",
            c.length,
            " problems"
          ] }),
          C && /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: "chip",
              onClick: () => x(""),
              children: [
                C === "start" ? `Start here (${I.length})` : `Interview basics (${c.length})`,
                " ",
                "×"
              ]
            }
          ),
          ee.map(([E, W]) => /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: "chip",
              onClick: () => O({ ...p, [E]: "" }),
              children: [
                E === "difficulty" ? Si(W) : W,
                " ×"
              ]
            },
            E
          )),
          (ee.length > 0 || C) && /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              className: "chip-clear",
              onClick: () => {
                O({ query: "", topic: "", difficulty: "", status: "" }), x("");
              },
              children: "Clear all"
            }
          )
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "practice-table-wrap", children: /* @__PURE__ */ u.jsxs("table", { className: "practice-table", children: [
          /* @__PURE__ */ u.jsx("thead", { children: /* @__PURE__ */ u.jsxs("tr", { children: [
            /* @__PURE__ */ u.jsx("th", { className: "col-status", "aria-label": "Status", children: "Status" }),
            /* @__PURE__ */ u.jsx("th", { className: "col-title", children: "Problem" }),
            /* @__PURE__ */ u.jsx("th", { className: "col-topic", children: "Topic" }),
            /* @__PURE__ */ u.jsx("th", { className: "col-diff", children: "Difficulty" }),
            /* @__PURE__ */ u.jsx("th", { className: "col-save", "aria-label": "Bookmark", children: "Save" })
          ] }) }),
          /* @__PURE__ */ u.jsx("tbody", { children: $.map((E) => {
            const W = H === E.slug, ie = Av[E.slug], v = q[E.slug] ?? 0, L = g.has(E.slug);
            return /* @__PURE__ */ u.jsxs(_.Fragment, { children: [
              /* @__PURE__ */ u.jsxs(
                "tr",
                {
                  className: W ? "practice-row selected" : "practice-row",
                  onClick: () => X(E.slug),
                  children: [
                    /* @__PURE__ */ u.jsx(
                      "td",
                      {
                        className: "col-status",
                        "aria-label": E.status,
                        title: E.status,
                        children: /* @__PURE__ */ u.jsx(
                          "span",
                          {
                            className: E.status === "Solved" ? "status-dot solved" : E.status === "Attempted" ? "status-dot tried" : "status-dot",
                            children: E.status === "Solved" ? "✓" : E.status === "Attempted" ? "◐" : "○"
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ u.jsx("td", { className: "col-title", children: /* @__PURE__ */ u.jsxs("div", { className: "row-title-cell", children: [
                      /* @__PURE__ */ u.jsxs("span", { className: "row-num", children: [
                        E.n,
                        "."
                      ] }),
                      /* @__PURE__ */ u.jsx(
                        "a",
                        {
                          href: "#problem/" + E.slug,
                          onClick: (le) => {
                            le.stopPropagation();
                            try {
                              sessionStorage.removeItem(
                                sl(h, "review")
                              );
                            } catch {
                            }
                          },
                          children: E.title
                        }
                      ),
                      ie && /* @__PURE__ */ u.jsx(
                        "button",
                        {
                          type: "button",
                          className: "hint-toggle",
                          "aria-expanded": W,
                          onClick: (le) => {
                            le.stopPropagation(), U(W ? null : E.slug);
                          },
                          children: W ? "Hide hints" : "Hints"
                        }
                      )
                    ] }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-topic", children: /* @__PURE__ */ u.jsx("span", { className: "topic-tag", children: E.topic }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-diff", children: /* @__PURE__ */ u.jsx("span", { className: E.difficulty, children: Si(E.difficulty) }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-save", children: /* @__PURE__ */ u.jsx(
                      "button",
                      {
                        type: "button",
                        className: L ? "bookmark-btn on" : "bookmark-btn",
                        "aria-label": L ? `Remove bookmark for ${E.title}` : `Bookmark ${E.title}`,
                        "aria-pressed": L,
                        onClick: (le) => {
                          le.stopPropagation(), z(E.slug);
                        },
                        children: L ? "★" : "☆"
                      }
                    ) })
                  ]
                }
              ),
              W && ie && /* @__PURE__ */ u.jsx("tr", { className: "hint-drawer-row", children: /* @__PURE__ */ u.jsx("td", { colSpan: 5, children: /* @__PURE__ */ u.jsxs("div", { className: "hint-drawer", children: [
                /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => k((le) => ({
                        ...le,
                        [E.slug]: Math.max(1, v)
                      })),
                      children: v >= 1 ? "Hint 1 shown" : "Show hint 1"
                    }
                  ),
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => k((le) => ({
                        ...le,
                        [E.slug]: Math.max(2, v)
                      })),
                      children: v >= 2 ? "Hint 2 shown" : "Show hint 2"
                    }
                  ),
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => k((le) => ({
                        ...le,
                        [E.slug]: 3
                      })),
                      children: v >= 3 ? "Approach shown" : "Show approach"
                    }
                  )
                ] }),
                v >= 1 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Hint 1:" }),
                  " ",
                  ie.hint1
                ] }),
                v >= 2 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Hint 2:" }),
                  " ",
                  ie.hint2
                ] }),
                v >= 3 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Approach:" }),
                  " ",
                  ie.approach,
                  " ",
                  /* @__PURE__ */ u.jsxs("span", { className: "complexity-pill", children: [
                    "Time ",
                    ie.time,
                    " · Space ",
                    ie.space
                  ] })
                ] })
              ] }) }) })
            ] }, E.slug);
          }) })
        ] }) }),
        !$.length && /* @__PURE__ */ u.jsx("p", { className: "empty-state", children: c.length ? "No matching problems. Try another title or clear your filters." : "No problems published yet." })
      ] }),
      /* @__PURE__ */ u.jsxs("aside", { className: "practice-progress panel", "aria-label": "Your progress", children: [
        /* @__PURE__ */ u.jsx("div", { className: "kicker", children: f ? "Progress · Sample data" : "Your progress" }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-total", children: [
          /* @__PURE__ */ u.jsxs("strong", { children: [
            ae(c),
            " / ",
            c.length
          ] }),
          /* @__PURE__ */ u.jsx("span", { children: "solved" })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-section", children: [
          /* @__PURE__ */ u.jsx("h3", { children: "By difficulty" }),
          V.map((E) => {
            const W = c.filter((v) => v.difficulty === E), ie = ae(W);
            return /* @__PURE__ */ u.jsxs("div", { className: "progress-row", children: [
              /* @__PURE__ */ u.jsx("span", { className: E, children: Si(E) }),
              /* @__PURE__ */ u.jsx("progress", { max: Math.max(1, W.length), value: ie }),
              /* @__PURE__ */ u.jsxs("small", { children: [
                ie,
                "/",
                W.length
              ] })
            ] }, E);
          })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-section", children: [
          /* @__PURE__ */ u.jsx("h3", { children: "By topic" }),
          Z.map((E) => {
            const W = c.filter((v) => v.topic === E), ie = ae(W);
            return /* @__PURE__ */ u.jsxs("div", { className: "progress-row", children: [
              /* @__PURE__ */ u.jsx("span", { className: "progress-topic-name", children: E }),
              /* @__PURE__ */ u.jsx("progress", { max: Math.max(1, W.length), value: ie }),
              /* @__PURE__ */ u.jsxs("small", { children: [
                ie,
                "/",
                W.length
              ] })
            ] }, E);
          })
        ] })
      ] })
    ] })
  ] });
}
function Hv({ api: c, slug: f }) {
  const [d, r] = _.useState(""), [h, p] = _.useState(""), [O, C] = _.useState(""), [x, D] = _.useState(), [A, g] = _.useState(), [N, H] = _.useState(""), [U, q] = _.useState(0);
  if (_.useEffect(() => {
    let z = !0;
    async function X() {
      const P = (await c.history()).slice().sort((he, J) => J.id - he.id), ue = [];
      for (let he = 0; he < P.length; he += 4) {
        if (!z) return;
        const J = await Promise.all(
          P.slice(he, he + 4).map(async (F) => F.problemSlug && (f && F.problemSlug !== f || F.code !== void 0) ? F : { ...F, ...await c.submission(F.id) })
        );
        ue.push(...J.filter((F) => !f || F.problemSlug === f)), z && ue.length && g([...ue]);
      }
      z && g(ue);
    }
    return X().catch((P) => {
      z && H(P.message);
    }), () => {
      z = !1;
    };
  }, [c, f, U]), N)
    return /* @__PURE__ */ u.jsxs("p", { role: "alert", children: [
      N,
      " ",
      /* @__PURE__ */ u.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            H(""), q(U + 1);
          },
          children: "Retry"
        }
      )
    ] });
  if (!A) return /* @__PURE__ */ u.jsx("p", { role: "status", children: "Loading submissions…" });
  const k = A.filter(
    (z) => (!d || z.language === d) && (!h || z.verdict === h) && z.problemSlug?.replaceAll("-", " ").toLowerCase().includes(O.trim().toLowerCase())
  );
  return /* @__PURE__ */ u.jsxs("div", { id: "records", className: "min-w-0", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "flex gap-2 flex-wrap my-4", children: [
      !f && /* @__PURE__ */ u.jsx(
        "input",
        {
          "aria-label": "Find problem",
          placeholder: "Find problem",
          type: "search",
          value: O,
          onChange: (z) => C(z.target.value)
        }
      ),
      /* @__PURE__ */ u.jsxs(
        "select",
        {
          "aria-label": "Language filter",
          value: d,
          onChange: (z) => r(z.target.value),
          children: [
            /* @__PURE__ */ u.jsx("option", { value: "", children: "All languages" }),
            [...new Set(A.map((z) => z.language))].map((z) => /* @__PURE__ */ u.jsx("option", { value: z, children: jn[z]?.[0] || z }, z))
          ]
        }
      ),
      /* @__PURE__ */ u.jsxs(
        "select",
        {
          "aria-label": "Verdict filter",
          value: h,
          onChange: (z) => p(z.target.value),
          children: [
            /* @__PURE__ */ u.jsx("option", { value: "", children: "All verdicts" }),
            [...new Set(A.map((z) => z.verdict))].map((z) => /* @__PURE__ */ u.jsx("option", { children: z }, z))
          ]
        }
      )
    ] }),
    k.length ? /* @__PURE__ */ u.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ u.jsxs("table", { className: "text-left w-full", children: [
      /* @__PURE__ */ u.jsx("thead", { children: /* @__PURE__ */ u.jsxs("tr", { children: [
        /* @__PURE__ */ u.jsx("th", { children: "Problem" }),
        /* @__PURE__ */ u.jsx("th", { children: "Language" }),
        /* @__PURE__ */ u.jsx("th", { children: "Verdict" }),
        /* @__PURE__ */ u.jsx("th", { children: "Date" })
      ] }) }),
      /* @__PURE__ */ u.jsx("tbody", { children: k.map((z) => /* @__PURE__ */ u.jsxs(_.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("tr", { children: [
          /* @__PURE__ */ u.jsx("td", { children: /* @__PURE__ */ u.jsxs(
            "button",
            {
              className: "action capitalize",
              "aria-expanded": z.id === x,
              onClick: () => D(x === z.id ? void 0 : z.id),
              children: [
                "#",
                z.id,
                " ",
                z.problemSlug?.replaceAll("-", " ")
              ]
            }
          ) }),
          /* @__PURE__ */ u.jsx("td", { children: jn[z.language]?.[0] || z.language }),
          /* @__PURE__ */ u.jsx("td", { children: z.verdict }),
          /* @__PURE__ */ u.jsx("td", { children: z.createdAt ? new Date(z.createdAt).toLocaleString() : "—" })
        ] }),
        z.id === x && /* @__PURE__ */ u.jsx("tr", { children: /* @__PURE__ */ u.jsxs("td", { colSpan: 4, children: [
          /* @__PURE__ */ u.jsx("a", { href: "#problem/" + z.problemSlug, children: "Open problem →" }),
          /* @__PURE__ */ u.jsx("pre", { children: z.code })
        ] }) })
      ] }, z.id)) })
    ] }) }) : /* @__PURE__ */ u.jsxs("p", { className: "empty-state", children: [
      A.length ? "No matching submissions. Clear your filters to see all attempts." : "No submissions yet. Pick a problem to submit your first solution.",
      " ",
      A.length ? /* @__PURE__ */ u.jsx(
        "button",
        {
          className: "action secondary",
          onClick: () => {
            r(""), p(""), C("");
          },
          children: "Clear filters"
        }
      ) : /* @__PURE__ */ u.jsx("a", { href: "#problems", children: "Browse problems →" })
    ] })
  ] });
}
const Ay = {
  Arrays: "What should stay true after processing each element?",
  Strings: "What happens with repeated characters or a one-character string?",
  Hashing: "What would you store to avoid searching twice?",
  Stacks: "Which item should come off the stack first?",
  "Linked lists": "Which pointer must you save before changing a link?",
  Trees: "What should an empty subtree return?",
  "Binary search": "Which half can you safely discard, and why?",
  "Dynamic programming": "What is the smallest state that describes the remaining work?"
};
function wy({ topic: c, title: f }) {
  const d = _.useRef(null), r = [
    "Explain " + f + " in one sentence. What goes in and what should come out?",
    "Walk through the simplest solution by hand. Where does it repeat work?",
    Ay[c] ?? "Which assumption could fail on an edge case?",
    "Invent an input that might break your approach. What answer do you expect?",
    "How do runtime and memory grow when the input doubles?"
  ], [h, p] = _.useState(0), [O, C] = _.useState({});
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx("button", { className: "action", onClick: () => d.current?.showModal(), children: "🦆 Rubber Duck" }),
    /* @__PURE__ */ u.jsxs("dialog", { className: "ck-dialog", "aria-label": "Rubber Duck", ref: d, children: [
      /* @__PURE__ */ u.jsxs("div", { className: "flex justify-between items-center", children: [
        /* @__PURE__ */ u.jsxs("b", { children: [
          "🦆 Rubber Duck · ",
          h + 1,
          "/",
          r.length
        ] }),
        /* @__PURE__ */ u.jsx("button", { className: "action", onClick: () => d.current?.close(), children: "Close" })
      ] }),
      /* @__PURE__ */ u.jsx("p", { "aria-live": "polite", children: r[h] }),
      /* @__PURE__ */ u.jsx(
        "textarea",
        {
          rows: 4,
          "aria-label": "Your explanation",
          placeholder: "Think out loud…",
          value: O[h] ?? "",
          onChange: (x) => C({ ...O, [h]: x.target.value })
        }
      ),
      /* @__PURE__ */ u.jsx("p", { children: "Self-guided · Notes disappear when you leave this problem." }),
      /* @__PURE__ */ u.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ u.jsx(
          "button",
          {
            className: "action",
            disabled: !h,
            onClick: () => p(h - 1),
            children: "Back"
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            className: "action primary",
            onClick: () => h === r.length - 1 ? d.current?.close() : p(h + 1),
            children: h === r.length - 1 ? "Back to code" : "Next question"
          }
        )
      ] })
    ] })
  ] });
}
let tv;
function Cy() {
  return tv ??= new Promise((c, f) => {
    const d = document.createElement("link");
    d.rel = "stylesheet", d.href = "assets/monaco.css", d.onload = () => c(), d.onerror = () => {
      tv = void 0, d.remove(), f(Error("Styles unavailable"));
    }, document.head.append(d);
  });
}
function zy({
  lang: c,
  language: f,
  slug: d,
  full: r,
  expand: h,
  busy: p,
  code: O,
  edit: C,
  initial: x,
  current: D,
  reviewCopy: A,
  switchDraft: g,
  notify: N
}) {
  const H = _.useRef(null), U = _.useRef(C);
  U.current = C;
  const [q, k] = _.useState(!1), z = _.useRef(null), X = _.useRef(null);
  _.useEffect(() => {
    let ue = !0, he;
    const J = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        J
      ),
      Cy(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([F]) => {
      if (!ue) return;
      const me = F.mount(
        z.current,
        D.current,
        c,
        (Z) => U.current(Z),
        () => X.current?.click()
      );
      H.current = me.set, he = me.dispose, k(!0);
    }).catch(() => {
      ue && N("Basic editor active. Download and submit still work.");
    }), () => {
      ue = !1, H.current = null, he?.();
    };
  }, []);
  const P = jn[c][1];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "tools editor-toolbar", children: [
      /* @__PURE__ */ u.jsx(
        "select",
        {
          id: "lang",
          disabled: p,
          "aria-label": "Programming language",
          value: c,
          onChange: (ue) => f(ue.target.value),
          children: Object.entries(jn).map(([ue, he]) => /* @__PURE__ */ u.jsx("option", { value: ue, children: he[0] }, ue))
        }
      ),
      g && /* @__PURE__ */ u.jsx("button", { className: "action", disabled: p, onClick: g, children: A ? "Restore original draft" : "Open review draft" }),
      /* @__PURE__ */ u.jsxs("span", { id: "filename", children: [
        "solution.",
        P
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "icon-group", children: [
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": "Copy code",
            title: "Copy code",
            onClick: async () => {
              try {
                await navigator.clipboard.writeText(O), N("Code copied.");
              } catch {
                N("Clipboard unavailable. Copy manually.");
              }
            },
            children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ u.jsx("rect", { x: "9", y: "9", width: "11", height: "11", rx: "2" }),
              /* @__PURE__ */ u.jsx("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
            ] })
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": "Reset to starter code",
            title: "Reset code",
            onClick: () => {
              confirm("Replace this draft with starter code?") && (C(x()), H.current?.(x()));
            },
            children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ u.jsx("path", { d: "M3 12a9 9 0 1 0 3-6.7L3 8" }),
              /* @__PURE__ */ u.jsx("path", { d: "M3 3v5h5" })
            ] })
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            ref: X,
            "aria-label": "Download solution",
            title: "Download solution",
            onClick: () => {
              const ue = document.createElement("a");
              ue.download = d + "." + P, ue.href = URL.createObjectURL(
                new Blob([O], { type: "text/plain" })
              ), ue.click(), setTimeout(() => URL.revokeObjectURL(ue.href), 1e4);
            },
            children: /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx("path", { d: "M12 3v12m0 0-4-4m4 4 4-4M4 19h16" }) })
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": r ? "Exit fullscreen" : "Fullscreen editor",
            title: r ? "Exit fullscreen" : "Fullscreen",
            "aria-pressed": r,
            onClick: () => h(!r),
            children: /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: r ? /* @__PURE__ */ u.jsx("path", { d: "M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" }) : /* @__PURE__ */ u.jsx("path", { d: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" }) })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("div", { ref: z, id: "monaco", hidden: !q }),
    /* @__PURE__ */ u.jsx(
      "textarea",
      {
        id: "source",
        hidden: q,
        "aria-label": "Solution",
        spellCheck: !1,
        value: O,
        maxLength: 5e4,
        onChange: (ue) => C(ue.target.value)
      }
    )
  ] });
}
function Dy({
  outcome: c,
  message: f,
  guest: d
}) {
  return /* @__PURE__ */ u.jsxs("div", { className: "case-box", children: [
    c?.verdict && /* @__PURE__ */ u.jsx(
      "span",
      {
        className: "verdict-pill " + (c.verdict === "ACCEPTED" ? "pass" : "fail"),
        children: c.verdict.replaceAll("_", " ")
      }
    ),
    /* @__PURE__ */ u.jsx("p", { role: "status", id: "result", children: f }),
    c?.ms !== void 0 && /* @__PURE__ */ u.jsxs("span", { className: "runtime-pill", children: [
      "Local JS evaluation · ",
      c.ms.toFixed(2),
      " ms"
    ] }),
    c?.output !== void 0 && /* @__PURE__ */ u.jsx("div", { className: "case-grid", children: [
      ["Input", c.input],
      ["Your output", c.output],
      ["Expected", c.expected]
    ].map(
      ([r, h]) => h !== void 0 && /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("span", { className: "kicker", children: r }),
        /* @__PURE__ */ u.jsx("pre", { children: h })
      ] }, r)
    ) }),
    d && /* @__PURE__ */ u.jsxs("div", { className: "signal-track guest", "aria-label": "Ungraded preview", children: [
      /* @__PURE__ */ u.jsx("div", { className: "signal-lamps", children: [0, 1, 2, 3].map((r) => /* @__PURE__ */ u.jsx("span", { className: "signal-lamp grey" }, r)) }),
      /* @__PURE__ */ u.jsx("span", { children: "Guest attempts are ungraded." })
    ] }),
    c?.total !== void 0 && c.passed !== void 0 && c.total > 0 && /* @__PURE__ */ u.jsxs("div", { className: "signal-track", children: [
      /* @__PURE__ */ u.jsx("span", { className: "signal-train", "aria-hidden": "true", children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 12", fill: "currentColor", children: [
        /* @__PURE__ */ u.jsx("rect", { x: "1", y: "2", rx: "2", width: "20", height: "7" }),
        /* @__PURE__ */ u.jsx("path", { d: "M20 5h4v4h-4z" }),
        /* @__PURE__ */ u.jsx("circle", { cx: "6", cy: "10", r: "2" }),
        /* @__PURE__ */ u.jsx("circle", { cx: "17", cy: "10", r: "2" })
      ] }) }),
      /* @__PURE__ */ u.jsx(
        "progress",
        {
          "aria-label": "Tests passed",
          max: c.total,
          value: c.passed
        }
      ),
      /* @__PURE__ */ u.jsxs("span", { children: [
        c.passed,
        " passed · ",
        c.total - c.passed,
        " ",
        "remaining. Individual results unavailable."
      ] })
    ] })
  ] });
}
const _y = [
  "two-sum",
  "peak-profit",
  "max-streak",
  "binary-locate",
  "bracket-balance"
];
function Ry(c, f) {
  if (c.length > 5e4) throw Error("Use at most 50,000 characters.");
  let d;
  try {
    d = JSON.parse(c);
  } catch {
    throw Error("Enter a JSON array of arguments.");
  }
  if (!Array.isArray(d) || d.length !== f)
    throw Error("Expected " + f + " arguments in a JSON array.");
  return d;
}
function Uy(c, f) {
  return new Promise((d, r) => {
    const h = new Worker("assets/localRun.js", { type: "module" }), p = () => C(() => r(Error("Run cancelled."))), O = window.setTimeout(
      () => C(() => r(Error("Local run timed out."))),
      c.benchmark ? 12e3 : 5e3
    );
    function C(x) {
      clearTimeout(O), f.removeEventListener("abort", p), h.terminate(), x();
    }
    if (h.onerror = () => C(() => r(Error("Could not load the local runner."))), h.onmessage = ({ data: x }) => C(() => x.error ? r(Error(x.error)) : d(x)), f.aborted) return p();
    f.addEventListener("abort", p), h.postMessage(c);
  });
}
function Hy({
  job: c,
  slug: f,
  guest: d,
  lang: r
}) {
  const h = c.measurement, p = c.action === "speed", O = c.outcome?.verdict === "ACCEPTED";
  return /* @__PURE__ */ u.jsx("div", { className: "case-box speed-box", children: d || document.documentElement.dataset.preview === "true" ? /* @__PURE__ */ u.jsx("p", { children: "Speed check requires a signed-in local account." }) : r !== "JS" ? /* @__PURE__ */ u.jsx("p", { children: "Speed check supports JavaScript only." }) : _y.includes(f) ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "speed-head", children: [
      /* @__PURE__ */ u.jsx(
        "button",
        {
          type: "button",
          className: "action",
          disabled: !!c.action || !O,
          onClick: () => c.execute("speed"),
          children: p ? "Measuring…" : "Run speed check"
        }
      ),
      !O && /* @__PURE__ */ u.jsx("small", { children: "Submit this version and pass all tests first." }),
      h?.estimate && /* @__PURE__ */ u.jsx("span", { className: "runtime-pill", children: h.estimate })
    ] }),
    /* @__PURE__ */ u.jsx("p", { children: "Median of three local JavaScript evaluations after warm-up. Includes parsing, excludes network time." }),
    c.error && /* @__PURE__ */ u.jsx("p", { role: "alert", children: c.error }),
    h?.points && h.points.length > 0 && /* @__PURE__ */ u.jsxs("div", { className: "speed-grid", children: [
      /* @__PURE__ */ u.jsx(Ly, { points: h.points }),
      /* @__PURE__ */ u.jsxs("table", { className: "speed-table", children: [
        /* @__PURE__ */ u.jsx("thead", { children: /* @__PURE__ */ u.jsxs("tr", { children: [
          /* @__PURE__ */ u.jsx("th", { children: "Size" }),
          /* @__PURE__ */ u.jsx("th", { children: "Median (ms)" }),
          /* @__PURE__ */ u.jsx("th", { children: "Status" })
        ] }) }),
        /* @__PURE__ */ u.jsx("tbody", { children: h.points.map((C) => /* @__PURE__ */ u.jsxs("tr", { children: [
          /* @__PURE__ */ u.jsx("td", { children: C.size.toLocaleString() }),
          /* @__PURE__ */ u.jsx("td", { children: C.ms === null ? "—" : C.ms }),
          /* @__PURE__ */ u.jsx("td", { children: C.status })
        ] }, C.size)) })
      ] })
    ] })
  ] }) : /* @__PURE__ */ u.jsx("p", { children: "No speed check is available for this problem." }) });
}
function Ly({
  points: c
}) {
  const f = c.filter((D) => D.ms !== null);
  if (!f.length) return null;
  const d = Math.max(1, ...f.map((D) => D.ms)), r = Math.max(1, ...c.map((D) => D.size)), h = 280, p = 120, O = 18, C = (D, A) => [
    O + D / r * (h - O * 2),
    p - O - A / d * (p - O * 2)
  ], x = f.map((D) => C(D.size, D.ms).join(",")).join(" ");
  return /* @__PURE__ */ u.jsxs(
    "svg",
    {
      className: "speed-chart",
      viewBox: `0 0 ${h} ${p}`,
      role: "img",
      "aria-label": "Input size vs median runtime in milliseconds",
      children: [
        /* @__PURE__ */ u.jsx("line", { x1: O, y1: p - O, x2: h - O, y2: p - O, stroke: "var(--border)" }),
        /* @__PURE__ */ u.jsx("line", { x1: O, y1: O, x2: O, y2: p - O, stroke: "var(--border)" }),
        /* @__PURE__ */ u.jsx(
          "polyline",
          {
            fill: "none",
            stroke: "var(--signal)",
            strokeWidth: "2.5",
            points: x
          }
        ),
        f.map((D) => {
          const [A, g] = C(D.size, D.ms);
          return /* @__PURE__ */ u.jsx("circle", { cx: A, cy: g, r: "3.5", fill: "var(--peach)" }, D.size);
        })
      ]
    }
  );
}
const ea = {
  "two-sum": {
    topic: "Arrays",
    args: "nums, target",
    example: "solve([2,7,11,15], 9) → [0,1]",
    input: [
      [
        2,
        7,
        11,
        15
      ],
      9
    ],
    expected: [
      0,
      1
    ]
  },
  "mirror-check": {
    topic: "Strings",
    args: "word",
    example: 'solve("level") → true',
    input: [
      "level"
    ],
    expected: !0
  },
  "coin-change": {
    topic: "Dynamic programming",
    args: "coins, amount",
    example: "solve([1,2,5], 11) → 3",
    input: [
      [
        1,
        2,
        5
      ],
      11
    ],
    expected: 3
  },
  "minimum-window": {
    topic: "Strings",
    args: "text, pattern",
    example: 'solve("ADOBECODEBANC", "ABC") → "BANC"',
    input: [
      "ADOBECODEBANC",
      "ABC"
    ],
    expected: "BANC"
  },
  "peak-profit": {
    topic: "Arrays",
    args: "prices",
    example: "solve([7,1,5,3,6,4]) → 5",
    input: [
      [
        7,
        1,
        5,
        3,
        6,
        4
      ]
    ],
    expected: 5
  },
  "max-streak": {
    topic: "Arrays",
    args: "nums",
    example: "solve([-2,1,-3,4,-1,2,1,-5,4]) → 6",
    input: [
      [
        -2,
        1,
        -3,
        4,
        -1,
        2,
        1,
        -5,
        4
      ]
    ],
    expected: 6
  },
  "trap-rain": {
    topic: "Arrays",
    args: "heights",
    example: "solve([0,1,0,2,1,0,1,3,2,1,2,1]) → 6",
    input: [
      [
        0,
        1,
        0,
        2,
        1,
        0,
        1,
        3,
        2,
        1,
        2,
        1
      ]
    ],
    expected: 6
  },
  "unique-span": {
    topic: "Strings",
    args: "text",
    example: 'solve("abcabcbb") → 3',
    input: [
      "abcabcbb"
    ],
    expected: 3
  },
  "first-unique": {
    topic: "Hashing",
    args: "word",
    example: 'solve("codekar") → 0',
    input: [
      "codekar"
    ],
    expected: 0
  },
  "anagram-pair": {
    topic: "Hashing",
    args: "first, second",
    example: 'solve("listen", "silent") → true',
    input: [
      "listen",
      "silent"
    ],
    expected: !0
  },
  "majority-vote": {
    topic: "Hashing",
    args: "nums",
    example: "solve([3,2,3]) → 3",
    input: [
      [
        3,
        2,
        3
      ]
    ],
    expected: 3
  },
  "pair-diff": {
    topic: "Hashing",
    args: "nums, k",
    example: "solve([1,2,2,1], 1) → 4",
    input: [
      [
        1,
        2,
        2,
        1
      ],
      1
    ],
    expected: 4
  },
  "bracket-balance": {
    topic: "Stacks",
    args: "text",
    example: 'solve("()[]{}") → true',
    input: [
      "()[]{}"
    ],
    expected: !0
  },
  "postfix-eval": {
    topic: "Stacks",
    args: "expr",
    example: 'solve("2 1 + 3 *") → 9',
    input: [
      "2 1 + 3 *"
    ],
    expected: 9
  },
  "binary-locate": {
    topic: "Binary search",
    args: "nums, target",
    example: "solve([-1,0,3,5,9,12], 9) → 4",
    input: [
      [
        -1,
        0,
        3,
        5,
        9,
        12
      ],
      9
    ],
    expected: 4
  },
  "insert-slot": {
    topic: "Binary search",
    args: "nums, target",
    example: "solve([1,3,5,6], 5) → 2",
    input: [
      [
        1,
        3,
        5,
        6
      ],
      5
    ],
    expected: 2
  },
  "list-sum": {
    topic: "Linked lists",
    args: "head",
    example: "solve([1,[2,[3,[4,null]]]]) → 10",
    input: [
      [
        1,
        [
          2,
          [
            3,
            [
              4,
              null
            ]
          ]
        ]
      ]
    ],
    expected: 10
  },
  "list-middle": {
    topic: "Linked lists",
    args: "head",
    example: "solve([1,[2,[3,[4,[5,null]]]]]) → 3",
    input: [
      [
        1,
        [
          2,
          [
            3,
            [
              4,
              [
                5,
                null
              ]
            ]
          ]
        ]
      ]
    ],
    expected: 3
  },
  "tree-depth": {
    topic: "Trees",
    args: "tree",
    example: "solve([1,[2],[3,[4]]]) → 3",
    input: [
      [
        1,
        [
          2
        ],
        [
          3,
          [
            4
          ]
        ]
      ]
    ],
    expected: 3
  },
  "tree-sum": {
    topic: "Trees",
    args: "tree",
    example: "solve([1,[2],[3,[4]]]) → 10",
    input: [
      [
        1,
        [
          2
        ],
        [
          3,
          [
            4
          ]
        ]
      ]
    ],
    expected: 10
  },
  "tree-max": {
    topic: "Trees",
    args: "tree",
    example: "solve([1,[9],[3,[4]]]) → 9",
    input: [
      [
        1,
        [
          9
        ],
        [
          3,
          [
            4
          ]
        ]
      ]
    ],
    expected: 9
  },
  "step-ways": {
    topic: "Dynamic programming",
    args: "steps",
    example: "solve(1) → 1",
    input: [
      1
    ],
    expected: 1
  },
  "robber-line": {
    topic: "Dynamic programming",
    args: "houses",
    example: "solve([1,2,3,1]) → 4",
    input: [
      [
        1,
        2,
        3,
        1
      ]
    ],
    expected: 4
  },
  "jump-reach": {
    topic: "Dynamic programming",
    args: "jumps",
    example: "solve([2,3,1,1,4]) → true",
    input: [
      [
        2,
        3,
        1,
        1,
        4
      ]
    ],
    expected: !0
  },
  "edit-steps": {
    topic: "Dynamic programming",
    args: "source, target",
    example: 'solve("horse", "ros") → 3',
    input: [
      "horse",
      "ros"
    ],
    expected: 3
  }
}, By = {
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
}, Yy = {
  CPP: { pair: "vector<int>", array: "vector<int>", bool: "bool", string: "string", tree: "Node*", list: "ListNode*" },
  C: { pair: "int*", array: "int*", bool: "bool", string: "char*", tree: "Node*", list: "ListNode*" },
  JAVA: { pair: "int[]", array: "int[]", bool: "boolean", string: "String", tree: "Node", list: "ListNode" }
};
function qy(c, f) {
  const { args: d } = ea[c];
  if (f === "JS") return "function solve(" + d + `) {
    
}`;
  if (f === "PYTHON") return "def solve(" + d + `):
    pass`;
  const [r, ...h] = By[c], p = f === "JAVA", O = f === "C", C = Yy[f], x = d.split(", ").map((D, A) => {
    const g = h[A];
    return O && g === "array" ? "int *" + D + ", int length" : (C[g] || g) + " " + D;
  }).join(", ");
  return (p ? "public static " : "") + (C[r] || r) + " solve(" + x + `) {
    
}`;
}
function Gy(c, f) {
  const d = sl(c, "review"), [r, h] = _.useState(() => {
    try {
      return sessionStorage.getItem(d) === f;
    } catch {
      return !1;
    }
  }), [p, O] = _.useState(r), [C, x] = _.useState("JS"), D = (J = C) => Object.hasOwn(ea, f) ? qy(f, J) : "", A = (J, F) => io(Zr(c, f, J, F), D(J)), [g, N] = _.useState(() => A(C, p)), [H, U] = _.useState("Drafts stay in this browser."), q = _.useRef(g), k = _.useRef(0);
  function z(J) {
    k.current++, q.current = J, N(J);
  }
  function X(J) {
    z(J);
    const F = uo(Zr(c, f, C, p), J);
    U(
      F ? p ? "Review draft saved separately." : "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  function P(J) {
    x(J), z(A(J, p)), U("Drafts stay in this browser.");
  }
  function ue() {
    h(!1);
    try {
      sessionStorage.removeItem(d);
    } catch {
    }
  }
  function he() {
    const J = !p;
    O(J), z(A(C, J)), U(J ? "Review draft" : "Original draft");
  }
  return {
    lang: C,
    code: g,
    current: q,
    revision: k,
    edit: X,
    language: P,
    initial: D,
    message: H,
    notify: U,
    reviewMode: r,
    reviewed: ue,
    reviewCopy: p,
    canSwitch: !r && (p || Lp(Zr(c, f, C, !0))),
    switchDraft: he
  };
}
function Qy(c, f, d, r, h, p) {
  const [O, C] = _.useState("cases"), [x, D] = _.useState(""), [A, g] = _.useState(!1), [N, H] = _.useState(), [U, q] = _.useState(), [k, z] = _.useState(""), X = _.useRef(null), [P, ue] = _.useState(""), { code: he, lang: J, notify: F, revision: me } = f, Z = _.useRef(0);
  function ce() {
    H(void 0), q(void 0), ue(""), X.current && X.current.abort();
  }
  function V(ae) {
    C(ae), (ae === "custom" || ae === "cases") && g(ae === "custom");
  }
  _.useEffect(() => () => X.current?.abort(), []);
  async function $(ae) {
    if (X.current) return;
    const I = ae === "speed", Q = me.current, R = new AbortController();
    X.current = R;
    const G = () => R.signal.aborted || Q !== me.current;
    z(ae), ue(""), q(void 0), I || (H(void 0), C("results"), p());
    try {
      if (!he.trim() || he.length > 5e4)
        throw Error("Enter 1–50,000 characters.");
      if (ae === "submit") {
        F("Submitting…");
        const W = await r(he, J, h.current);
        if (h.current = 0, G()) {
          F("Submitted the previous draft. Submit your edits separately.");
          return;
        }
        f.reviewMode && f.reviewed(), H(W), F(W.message);
        return;
      }
      if (J !== "JS")
        throw Error(
          "Local runs support JavaScript only. Submit to grade other languages."
        );
      if (!d) throw Error("No sample is available for this problem.");
      if (I) {
        if (N?.verdict !== "ACCEPTED")
          throw Error("Submit this version successfully first.");
        if (Date.now() - Z.current < 5e3)
          throw Error("Wait five seconds between speed checks.");
        Z.current = Date.now();
      }
      const K = A && !I, ne = K ? Ry(x, d.input.length) : d.input, ee = await Uy(
        { code: he, args: ne, benchmark: I ? c : void 0 },
        R.signal
      );
      if (G()) return;
      if (I) {
        q(ee);
        return;
      }
      const E = K ? "Custom run · ungraded" : "Sample run · ungraded";
      H({
        message: E,
        input: JSON.stringify(ne),
        expected: K ? void 0 : JSON.stringify(d.expected),
        output: ee.output,
        ms: ee.ms
      }), F(E);
    } catch (K) {
      if (!G()) {
        const ne = K instanceof Error ? K.message : String(K);
        ue(ne), F(ne);
      }
    } finally {
      X.current = null, z("");
    }
  }
  return {
    panel: O,
    tab: V,
    custom: x,
    useCustom: A,
    change: (ae) => {
      ce(), D(ae), F("Custom input changed. Run to check it.");
    },
    invalidate: ce,
    action: k,
    error: P,
    outcome: N,
    measurement: U,
    execute: $
  };
}
function Xy(c) {
  const f = Math.floor(c / 60), d = c % 60;
  return String(f).padStart(2, "0") + ":" + String(d).padStart(2, "0");
}
function Vy({
  item: c,
  catalog: f = [],
  user: d,
  guest: r,
  api: h,
  children: p,
  submit: O
}) {
  const { slug: C } = c, [x, D] = _.useState(!1), A = r ? "guest" : "account:" + d;
  _.useEffect(() => {
    uo(sl(A, "last"), C);
  }, [A, C]);
  const g = Gy(A, C), { lang: N, code: H, current: U, reviewMode: q, initial: k, notify: z, message: X } = g, [P, ue] = _.useState(
    "code"
  ), [he, J] = _.useState(44), [F, me] = _.useState(62), [Z, ce] = _.useState(!1), [V, $] = _.useState(!1);
  _.useEffect(() => {
    if (!V || Z) return;
    const oe = (Qe) => {
      Qe.key === "Escape" && !Qe.defaultPrevented && !document.querySelector("dialog[open]") && $(!1);
    };
    return document.addEventListener("keydown", oe), () => document.removeEventListener("keydown", oe);
  }, [V, Z]);
  const [ae, I] = _.useState(0), Q = _.useRef(null), R = _.useRef(0);
  _.useEffect(() => {
    Q.current?.focus({ preventScroll: !0 });
    let oe = Date.now();
    const Qe = () => {
      oe = Date.now();
    }, ot = ["keydown", "pointerdown", "wheel", "input"];
    ot.forEach((Xe) => document.addEventListener(Xe, Qe));
    const _t = setInterval(() => {
      !document.hidden && Date.now() - oe < 6e4 && (R.current++, I((Xe) => Xe + 1));
    }, 1e3);
    return () => {
      clearInterval(_t), ot.forEach((Xe) => document.removeEventListener(Xe, Qe));
    };
  }, []), _.useEffect(() => {
    if (!Z) return;
    const oe = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#cases-panel,#h-divider,#studio > .studio-bar"
    );
    oe.forEach((ot) => ot.inert = !0);
    const Qe = (ot) => {
      ot.key === "Escape" && !ot.defaultPrevented && ce(!1);
    };
    return document.addEventListener("keydown", Qe), () => {
      document.removeEventListener("keydown", Qe), oe.forEach((ot) => ot.inert = !1);
    };
  }, [Z]);
  const G = (oe) => J(Math.max(26, Math.min(62, Math.round(oe)))), K = (oe) => me(Math.max(32, Math.min(78, Math.round(oe)))), ne = ea[C], ee = Qy(
    C,
    g,
    ne,
    O,
    R,
    () => ue("result")
  ), { panel: E, tab: W, custom: ie } = ee, v = !!ee.action, L = ne?.example || "", le = ne ? JSON.stringify(ne.input) : "", de = ne ? JSON.stringify(ne.expected) : "";
  function Se(oe) {
    ee.invalidate(), g.edit(oe);
  }
  function Ae(oe) {
    ee.invalidate(), g.language(oe);
  }
  const Ne = f.findIndex((oe) => oe.slug === C), re = Ne > 0 ? f[Ne - 1] : null, ge = Ne >= 0 && Ne < f.length - 1 ? f[Ne + 1] : null;
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "studio-bar", "data-zen": V, children: [
      /* @__PURE__ */ u.jsxs("div", { className: "studio-nav", children: [
        /* @__PURE__ */ u.jsx("a", { className: "action secondary", href: "#problems", children: "Problem list" }),
        /* @__PURE__ */ u.jsxs("div", { className: "studio-pager", "aria-label": "Problem navigation", children: [
          re ? /* @__PURE__ */ u.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + re.slug,
              "aria-label": "Previous problem: " + re.title,
              title: "Prev: " + re.title,
              children: "←"
            }
          ) : /* @__PURE__ */ u.jsx("span", { className: "icon-btn disabled", "aria-disabled": "true", children: "←" }),
          ge ? /* @__PURE__ */ u.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + ge.slug,
              "aria-label": "Next problem: " + ge.title,
              title: "Next: " + ge.title,
              children: "→"
            }
          ) : /* @__PURE__ */ u.jsx("span", { className: "icon-btn disabled", "aria-disabled": "true", children: "→" })
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "studio-actions", children: [
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "action secondary",
            id: "run",
            disabled: v,
            title: N === "JS" ? "Run without submitting" : "Local Run is available for JavaScript only",
            onClick: () => ee.execute("run"),
            children: ee.action === "run" ? "Running…" : ee.useCustom ? "Run custom" : "Run"
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "primary action",
            id: "submit",
            disabled: v,
            onClick: (oe) => {
              oe.detail < 2 && (D(!1), ee.execute("submit"));
            },
            children: r ? "Save attempt" : "Submit"
          }
        )
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "focus-tools", children: [
        /* @__PURE__ */ u.jsx(wy, { topic: ne?.topic ?? "", title: c.title }),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            className: "action",
            "aria-pressed": V,
            onClick: () => {
              $(!V), V || ue("code");
            },
            children: V ? "Exit Zen" : "Zen"
          }
        ),
        /* @__PURE__ */ u.jsx("div", { className: "studio-timer", "aria-label": "Session timer", children: /* @__PURE__ */ u.jsx("span", { children: Xy(ae) }) })
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "mobile-tabs", role: "tablist", "aria-label": "Studio views", children: [
      ["problem", "Problem"],
      ["code", "Code"],
      ["result", "Result"]
    ].map(([oe, Qe]) => /* @__PURE__ */ u.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        className: "action",
        "aria-selected": P === oe,
        onClick: () => {
          oe === "problem" && $(!1), ue(oe);
        },
        children: Qe
      },
      oe
    )) }),
    /* @__PURE__ */ u.jsxs(
      "div",
      {
        id: "split",
        "data-mobile-tab": P,
        style: {
          "--left": he + "%",
          "--editor-h": F + "%"
        },
        children: [
          /* @__PURE__ */ u.jsxs("article", { className: "panel studio-left", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "tools compact-tabs", children: [
              ["Description", ...q ? [] : ["Submissions"]].map(
                (oe, Qe) => /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": x === !!Qe,
                    onClick: () => D(!!Qe),
                    children: oe
                  },
                  oe
                )
              ),
              q && /* @__PURE__ */ u.jsx("span", { className: "preview-note", children: "Review mode · Your original draft is saved separately." })
            ] }),
            /* @__PURE__ */ u.jsx("h1", { ref: Q, tabIndex: -1, id: "title", children: c.title }),
            x ? /* @__PURE__ */ u.jsx(Hv, { api: h, slug: C }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
              /* @__PURE__ */ u.jsxs("div", { className: "problem-tags", children: [
                /* @__PURE__ */ u.jsx("span", { className: c.difficulty, children: c.difficulty }),
                ne?.topic && /* @__PURE__ */ u.jsx("span", { className: "topic-pill", children: ne.topic }),
                /* @__PURE__ */ u.jsxs("span", { id: "limits", children: [
                  c.timeLimitMs,
                  " ms · ",
                  c.memoryLimitMb,
                  " MB"
                ] })
              ] }),
              /* @__PURE__ */ u.jsx("div", { id: "statement", children: c.statement }),
              c.examples && /* @__PURE__ */ u.jsxs("div", { className: "problem-meta", children: [
                /* @__PURE__ */ u.jsx("p", { className: "kicker", children: "Examples" }),
                /* @__PURE__ */ u.jsx("pre", { children: c.examples })
              ] }),
              c.constraints && /* @__PURE__ */ u.jsxs("div", { className: "problem-meta", children: [
                /* @__PURE__ */ u.jsx("p", { className: "kicker", children: "Constraints" }),
                /* @__PURE__ */ u.jsx("pre", { children: c.constraints })
              ] }),
              L && !c.examples && /* @__PURE__ */ u.jsxs("p", { id: "example", children: [
                "Example · ",
                L
              ] })
            ] }),
            /* @__PURE__ */ u.jsx("div", { id: "match", children: p })
          ] }),
          /* @__PURE__ */ u.jsx(
            "div",
            {
              role: "separator",
              tabIndex: 0,
              "aria-orientation": "vertical",
              "aria-valuemin": 26,
              "aria-valuemax": 62,
              "aria-valuenow": he,
              id: "divider",
              "aria-label": "Resize problem panel",
              onPointerDown: (oe) => oe.currentTarget.setPointerCapture(oe.pointerId),
              onPointerMove: (oe) => {
                if (!oe.currentTarget.hasPointerCapture(oe.pointerId)) return;
                const Qe = oe.currentTarget.parentElement.getBoundingClientRect();
                G(100 * (oe.clientX - Qe.left) / Qe.width);
              },
              onKeyDown: (oe) => {
                ["ArrowLeft", "ArrowRight"].includes(oe.key) && (oe.preventDefault(), G(he + (oe.key === "ArrowLeft" ? -2 : 2)));
              }
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { id: "right-pane", children: [
            /* @__PURE__ */ u.jsxs("section", { id: "editor", className: "panel" + (Z ? " full" : ""), children: [
              E !== "results" && /* @__PURE__ */ u.jsx("span", { className: "draft-notice", role: "status", children: X }),
              /* @__PURE__ */ u.jsx(
                zy,
                {
                  lang: N,
                  language: Ae,
                  slug: C,
                  full: Z,
                  expand: ce,
                  busy: v,
                  code: H,
                  edit: Se,
                  initial: k,
                  current: U,
                  notify: z,
                  reviewCopy: g.reviewCopy,
                  switchDraft: g.canSwitch ? () => {
                    ee.invalidate(), g.switchDraft();
                  } : void 0
                },
                N + String(g.reviewCopy)
              )
            ] }),
            /* @__PURE__ */ u.jsx(
              "div",
              {
                role: "separator",
                tabIndex: 0,
                "aria-orientation": "horizontal",
                "aria-valuemin": 32,
                "aria-valuemax": 78,
                "aria-valuenow": F,
                id: "h-divider",
                "aria-label": "Resize editor and console",
                onPointerDown: (oe) => oe.currentTarget.setPointerCapture(oe.pointerId),
                onPointerMove: (oe) => {
                  if (!oe.currentTarget.hasPointerCapture(oe.pointerId)) return;
                  const Qe = oe.currentTarget.parentElement.getBoundingClientRect();
                  K(100 * (oe.clientY - Qe.top) / Qe.height);
                },
                onKeyDown: (oe) => {
                  ["ArrowUp", "ArrowDown"].includes(oe.key) && (oe.preventDefault(), K(F + (oe.key === "ArrowUp" ? -3 : 3)));
                }
              }
            ),
            /* @__PURE__ */ u.jsxs("section", { id: "cases-panel", className: "panel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "tools compact-tabs", children: [
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": E === "cases",
                    onClick: () => W("cases"),
                    children: "Test cases"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": E === "custom",
                    onClick: () => W("custom"),
                    children: "Custom input"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": E === "results",
                    onClick: () => W("results"),
                    children: "Results"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": E === "speed",
                    onClick: () => W("speed"),
                    children: "Speed check"
                  }
                ),
                r && /* @__PURE__ */ u.jsx("span", { className: "preview-note", children: "Guest · Local JS runs are ungraded" }),
                /* @__PURE__ */ u.jsx("a", { href: "#history", className: "ml-auto", children: "My submissions →" })
              ] }),
              E === "cases" ? /* @__PURE__ */ u.jsx("div", { className: "case-box", children: /* @__PURE__ */ u.jsxs("div", { className: "case-grid", children: [
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Input" }),
                  /* @__PURE__ */ u.jsx("pre", { children: le || "—" })
                ] }),
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Expected" }),
                  /* @__PURE__ */ u.jsx("pre", { children: de || "—" })
                ] })
              ] }) }) : E === "custom" ? /* @__PURE__ */ u.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ u.jsxs("label", { className: "kicker", htmlFor: "custom-input", children: [
                  "Custom input (",
                  ne?.args || "args",
                  ")"
                ] }),
                /* @__PURE__ */ u.jsx("p", { className: "quick-muted", children: N === "JS" ? "Enter a JSON array with one entry per argument. Run checks this input locally. Submit uses the official cases." : "Custom runs require JavaScript. Submit grades this language against the official cases." }),
                /* @__PURE__ */ u.jsx(
                  "textarea",
                  {
                    id: "custom-input",
                    rows: 3,
                    spellCheck: !1,
                    maxLength: 5e4,
                    placeholder: le || "Enter JSON arguments...",
                    value: ie,
                    onChange: (oe) => ee.change(oe.target.value)
                  }
                )
              ] }) : E === "speed" ? /* @__PURE__ */ u.jsx(Hy, { job: ee, guest: r, slug: C, lang: N }) : /* @__PURE__ */ u.jsx(Dy, { outcome: ee.outcome, message: X, guest: r })
            ] })
          ] })
        ]
      }
    )
  ] });
}
function lv({
  name: c,
  self: f,
  winner: d,
  sample: r
}) {
  return /* @__PURE__ */ u.jsxs("details", { children: [
    /* @__PURE__ */ u.jsxs("summary", { children: [
      c,
      f ? " (you)" : ""
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-2 flex-wrap py-2", children: [
      /* @__PURE__ */ u.jsx("img", { width: 36, src: "assets/byte.svg", alt: "" }),
      /* @__PURE__ */ u.jsx("strong", { children: c }),
      /* @__PURE__ */ u.jsxs("span", { children: [
        r ? "Sample badges" : "Match badges",
        " ·",
        " ",
        d ? "Round winner" : "Contender"
      ] })
    ] })
  ] });
}
function av({ count: c }) {
  return /* @__PURE__ */ u.jsxs(
    "div",
    {
      className: "hint-tickets",
      "aria-label": `${c} of 3 hint tickets left`,
      children: [
        [0, 1, 2].map((f) => /* @__PURE__ */ u.jsx(
          "span",
          {
            className: f < c ? "ticket active" : "ticket punched",
            "aria-hidden": "true",
            children: f < c ? "●" : "×"
          },
          f
        )),
        /* @__PURE__ */ u.jsxs("small", { children: [
          c,
          "/3 tickets"
        ] })
      ]
    }
  );
}
function nv({
  seconds: c,
  overtime: f
}) {
  const d = String(Math.floor(c / 60)).padStart(2, "0"), r = String(c % 60).padStart(2, "0");
  return /* @__PURE__ */ u.jsxs("div", { className: "flip-board", "aria-label": `Time left ${d}:${r}`, children: [
    f && /* @__PURE__ */ u.jsx("span", { className: "flip-ot", children: "OT" }),
    /* @__PURE__ */ u.jsxs("div", { className: "flip-digits", "aria-hidden": "true", children: [
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: d[0] }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: d[1] }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-sep", children: ":" }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: r[0] }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: r[1] })
    ] })
  ] });
}
function iv({ accent: c }) {
  return /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ u.jsx("rect", { x: "2", y: "2", width: "18", height: "7", rx: "1", fill: "currentColor" }),
    /* @__PURE__ */ u.jsx("rect", { x: "4", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
    /* @__PURE__ */ u.jsx("rect", { x: "9", y: "4", width: "3", height: "2", fill: "var(--bg)" }),
    /* @__PURE__ */ u.jsx(
      "rect",
      {
        x: "14",
        y: "4",
        width: "4",
        height: "2",
        fill: c ? "var(--signal)" : "var(--peach)"
      }
    ),
    /* @__PURE__ */ u.jsx(
      "rect",
      {
        x: "19",
        y: "5",
        width: "3",
        height: "3",
        fill: c ? "var(--signal)" : "var(--primary-color)"
      }
    )
  ] });
}
function uv({
  room: c,
  request: f,
  update: d,
  compact: r
}) {
  const [h, p] = _.useState(""), [O, C] = _.useState(""), [x, D] = _.useState(!1), [A, g] = _.useState(!1), N = c.rounds.length - 1, H = c.rounds.findLastIndex(
    (Q) => Q.some((R) => R.seat >= 0)
  ), [U, q] = _.useState(null);
  _.useEffect(() => q(null), [N, c.code]);
  const k = U ?? H, z = c.rounds[k]?.find((Q) => Q.seat >= 0), X = Math.max(0, Math.ceil(((z?.end || 0) - c.now) / 1e3)), P = z && !z.finished && N === k, ue = z?.tickets ?? [3, 3], he = z && z.seat >= 0 ? z.seat : 0, J = ue[he] ?? 3, F = !!z?.pendingHint?.[he], me = !!z?.pendingHint?.[1 - he], [Z, ce] = _.useState(!1);
  _.useEffect(() => ce(!1), [me, k, c.code]);
  async function V(Q) {
    if (!(Q && (!P || F || J <= 0)) && !(!Q && me && !Z) && !x) {
      D(!0);
      try {
        d(
          await f({
            action: "chat",
            room: c.code,
            round: k,
            help: Q,
            text: Q ? "Could I get a hint?" : h
          })
        ), Q || p((R) => R === h ? "" : R), C("");
      } catch (R) {
        C(String(R));
      } finally {
        D(!1);
      }
    }
  }
  const $ = z ? Math.max(4, ...z.scores) : 4, ae = (Q) => z ? z.winner === z.players[Q] ? 92 : Math.min(
    88,
    Math.max(8, Math.round(z.scores[Q] / $ * 84) + 8)
  ) : 8, I = z && /* @__PURE__ */ u.jsxs("div", { className: "chat-drawer-body", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "chat-drawer-head", children: [
      /* @__PURE__ */ u.jsx("h3", { children: P ? "Hint chat" : "Post-match discussion" }),
      /* @__PURE__ */ u.jsx(
        "button",
        {
          type: "button",
          className: "icon-btn",
          "aria-label": "Close chat drawer",
          onClick: () => g(!1),
          children: "✕"
        }
      )
    ] }),
    /* @__PURE__ */ u.jsxs("p", { className: "chat-subtitle", children: [
      c.sample ? "Simulated chat · " : "",
      P ? "Ask for a nudge without leaving your code. One pending request at a time. An opponent reply costs one ticket." : "Compare approaches, complexity and edge cases here."
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "messages max-h-52 overflow-auto", role: "log", children: [
      z.messages.length === 0 && /* @__PURE__ */ u.jsx("p", { className: "empty-chat", children: "No messages yet. Ask for a hint to start." }),
      z.messages.map((Q, R) => /* @__PURE__ */ u.jsxs("p", { children: [
        /* @__PURE__ */ u.jsx("strong", { children: Q.from }),
        " ",
        Q.help ? " · Hint request · " : " · ",
        Q.text
      ] }, R))
    ] }),
    F && /* @__PURE__ */ u.jsx("p", { role: "status", children: "Hint requested · Waiting for a reply" }),
    /* @__PURE__ */ u.jsxs(
      "form",
      {
        onSubmit: (Q) => {
          Q.preventDefault(), h.trim() && V(!1);
        },
        children: [
          /* @__PURE__ */ u.jsx(
            "input",
            {
              "aria-label": "Message opponent",
              placeholder: P ? "Share an approach…" : "Discuss your solution…",
              maxLength: 320,
              value: h,
              onChange: (Q) => p(Q.target.value)
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
            me && /* @__PURE__ */ u.jsxs("label", { children: [
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: Z,
                  onChange: (Q) => ce(Q.target.checked)
                }
              ),
              " ",
              "Send as a hint and use one opponent ticket"
            ] }),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                className: "action",
                disabled: x || !h.trim() || me && !Z,
                children: "Send"
              }
            ),
            P && /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                className: "action",
                disabled: x || F || J <= 0,
                onClick: (Q) => {
                  Q.detail < 2 && V(!0);
                },
                children: J <= 0 ? "No tickets left" : "Ask for help"
              }
            )
          ] })
        ]
      }
    ),
    O && /* @__PURE__ */ u.jsx("p", { role: "alert", children: O })
  ] });
  return r && z ? /* @__PURE__ */ u.jsxs("div", { className: "match-compact-strip", children: [
    /* @__PURE__ */ u.jsx("div", { className: "match-trains", "aria-label": "Match progress", children: z.players.map((Q, R) => /* @__PURE__ */ u.jsxs("div", { className: "train-lane", children: [
      /* @__PURE__ */ u.jsxs("span", { className: "train-label", children: [
        Q,
        z.seat === R ? " (you)" : "",
        " · ",
        z.scores[R],
        " ·",
        " ",
        ue[R] ?? 3,
        "/3"
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "train-track", children: /* @__PURE__ */ u.jsx(
        "span",
        {
          className: "train-runner",
          style: { left: ae(R) + "%" },
          children: /* @__PURE__ */ u.jsx(iv, { accent: z.seat === R })
        }
      ) })
    ] }, Q)) }),
    /* @__PURE__ */ u.jsxs("div", { className: "match-strip-actions", children: [
      P && /* @__PURE__ */ u.jsx(nv, { seconds: X, overtime: z.overtime }),
      /* @__PURE__ */ u.jsxs(
        "button",
        {
          type: "button",
          className: "action secondary",
          "aria-expanded": A,
          onClick: () => g((Q) => !Q),
          children: [
            P ? "Hint chat" : "Discussion",
            " (",
            z.messages.length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ u.jsx("a", { href: c.size > 2 ? "#tournaments" : "#battles", children: c.size > 2 ? "Bracket →" : "Room →" })
    ] }),
    A && /* @__PURE__ */ u.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: I })
  ] }) : /* @__PURE__ */ u.jsxs("div", { className: "match", children: [
    !r && /* @__PURE__ */ u.jsx(
      Sn,
      {
        label: (c.size > 2 ? "Tournament" : "1v1 battle") + " · " + (c.sample ? "Guest preview · Simulated opponent" : "Local room"),
        title: c.title || "Battle room"
      }
    ),
    /* @__PURE__ */ u.jsxs("div", { className: "matchHead my-3 flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ u.jsxs("strong", { children: [
        c.sample ? "Sample · " : "Room ",
        /* @__PURE__ */ u.jsx("code", { children: c.code })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
        z && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "action secondary",
            "aria-expanded": A,
            onClick: () => g((Q) => !Q),
            children: [
              P ? "Hint chat" : "Discussion",
              " (",
              z.messages.length,
              ")"
            ]
          }
        ),
        !r && /* @__PURE__ */ u.jsx("button", { className: "action", onClick: () => d(null), children: "Leave view" })
      ] })
    ] }),
    z ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      c.finished && /* @__PURE__ */ u.jsxs("div", { className: "match-end-banner", children: [
        /* @__PURE__ */ u.jsx("h2", { children: c.champion ? c.champion + " wins!" : "Draw" }),
        /* @__PURE__ */ u.jsx("p", { children: "Final scores, unused tickets, and discussion below." })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "battle-platforms", "aria-label": "Match platforms", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Platform 1" }),
          /* @__PURE__ */ u.jsx(
            lv,
            {
              name: z.players[0],
              sample: !!c.sample,
              self: z.seat === 0,
              winner: z.winner === z.players[0]
            }
          ),
          /* @__PURE__ */ u.jsx(av, { count: ue[0] ?? 3 }),
          /* @__PURE__ */ u.jsxs("div", { className: "platform-score", children: [
            z.scores[0],
            " ",
            c.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            z.tries[0],
            " ",
            z.tries[0] === 1 ? "try" : "tries"
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "platform-center", children: [
          /* @__PURE__ */ u.jsx(
            nv,
            {
              seconds: P ? X : 0,
              overtime: z.overtime
            }
          ),
          /* @__PURE__ */ u.jsx("small", { children: P ? "Match clock" : "Finished" })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Platform 2" }),
          /* @__PURE__ */ u.jsx(
            lv,
            {
              name: z.players[1],
              sample: !!c.sample,
              self: z.seat === 1,
              winner: z.winner === z.players[1]
            }
          ),
          /* @__PURE__ */ u.jsx(av, { count: ue[1] ?? 3 }),
          /* @__PURE__ */ u.jsxs("div", { className: "platform-score", children: [
            z.scores[1],
            " ",
            c.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            z.tries[1],
            " ",
            z.tries[1] === 1 ? "try" : "tries"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "match-trains", "aria-label": "Race progress", children: z.players.map((Q, R) => /* @__PURE__ */ u.jsxs("div", { className: "train-lane", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "train-label", children: [
          Q,
          z.seat === R ? " (you)" : "",
          " · ",
          z.scores[R],
          " ",
          c.sample ? "pts" : "passed"
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "train-track", children: /* @__PURE__ */ u.jsx(
          "span",
          {
            className: "train-runner",
            style: { left: ae(R) + "%" },
            children: /* @__PURE__ */ u.jsx(iv, { accent: z.seat === R })
          }
        ) })
      ] }, Q)) }),
      c.size > 2 && !r && c.rounds.map((Q, R) => /* @__PURE__ */ u.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          "Round ",
          R + 1,
          " / ",
          Math.log2(c.size),
          " ·",
          " ",
          Q.length === 1 ? "Final" : Q.length === 2 ? "Semifinals" : "Quarterfinals"
        ] }),
        Q.map((G, K) => /* @__PURE__ */ u.jsxs("p", { children: [
          G.players.join(" vs "),
          " ·",
          " ",
          G.winner ? G.winner + (Q.length === 1 ? " wins" : " advances") : "Playing",
          " ",
          G.seat >= 0 && /* @__PURE__ */ u.jsx(
            "button",
            {
              className: "action",
              onClick: () => q(R),
              "aria-pressed": k === R,
              children: "View round"
            }
          )
        ] }, K))
      ] }, R)),
      P && !r && /* @__PURE__ */ u.jsx("a", { className: "action primary", href: "#problem/" + z.slug, children: "Solve problem →" }),
      A ? /* @__PURE__ */ u.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: I }) : /* @__PURE__ */ u.jsx("section", { className: "panel match-chat-inline", children: I })
    ] }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      /* @__PURE__ */ u.jsxs("h2", { children: [
        "Waiting for players · ",
        c.players.length,
        "/",
        c.size
      ] }),
      /* @__PURE__ */ u.jsx("p", { children: "Share the code with another local player. The timer starts when everyone joins." }),
      /* @__PURE__ */ u.jsx("p", { children: c.players.join("  /  ") })
    ] })
  ] });
}
function ky({
  tournament: c,
  request: f,
  catalog: d,
  stats: r,
  join: h,
  recent: p
}) {
  const [O, C] = _.useState(""), [x, D] = _.useState(!1);
  async function A(N) {
    D(!0), C("");
    try {
      h(await f({ action: "event", series: N }));
    } catch (H) {
      C(String(H));
    } finally {
      D(!1);
    }
  }
  async function g(N) {
    N.preventDefault();
    const H = Object.fromEntries(new FormData(N.currentTarget));
    D(!0), C("");
    try {
      h(
        await f(
          H.room ? { action: "join", room: String(H.room).trim().toUpperCase() } : {
            ...H,
            action: "create",
            size: Number(H.size),
            minutes: Number(H.minutes)
          }
        )
      );
    } catch (U) {
      C(String(U));
    } finally {
      D(!1);
    }
  }
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(
      Sn,
      {
        label: (c ? "Knockout series" : "Head to head") + " · " + r.name,
        title: c ? "Tournaments" : "1v1 battles"
      }
    ),
    r.sample && /* @__PURE__ */ u.jsx("div", { className: "sample-note", children: "Guest mode · Simulated opponents, chat and results" }),
    /* @__PURE__ */ u.jsx("p", { children: c ? "Run a four- or eight-player bracket. Each round brings a new problem." : "Start with three hint tickets. A reply to your request spends one ticket. Compare approaches in chat after the round." }),
    !c && /* @__PURE__ */ u.jsxs("ol", { className: "how-steps", "aria-label": "How it works", children: [
      /* @__PURE__ */ u.jsxs("li", { children: [
        /* @__PURE__ */ u.jsx("strong", { children: "1. Create or join" }),
        /* @__PURE__ */ u.jsx("span", { children: "Start a room or enter a friend's code." })
      ] }),
      /* @__PURE__ */ u.jsxs("li", { children: [
        /* @__PURE__ */ u.jsx("strong", { children: "2. Solve" }),
        /* @__PURE__ */ u.jsx("span", { children: "Race on the same problem and clock." })
      ] }),
      /* @__PURE__ */ u.jsxs("li", { children: [
        /* @__PURE__ */ u.jsx("strong", { children: "3. Trade hints" }),
        /* @__PURE__ */ u.jsx("span", { children: "Ask for a nudge mid-match and compare after." })
      ] })
    ] }),
    !c && /* @__PURE__ */ u.jsx(
      "button",
      {
        className: "action primary",
        disabled: x,
        onClick: () => A("quick"),
        children: r.sample ? "Play a sample match →" : "Find an opponent →"
      }
    ),
    c && /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ u.jsx("h2", { children: "Open events" }),
      /* @__PURE__ */ u.jsxs("p", { children: [
        r.sample ? "Play a simulated bracket." : "Join the next open bracket.",
        " ",
        r.sample ? "Sample events start with Mirror Check." : "The opening problem rotates each week or month.",
        " ",
        "Rounds last 15 minutes. Four players play two rounds, eight play three."
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
        /* @__PURE__ */ u.jsx(
          "button",
          {
            className: "action",
            disabled: x,
            onClick: () => A("weekly"),
            children: "Weekly Sprint · 4 players"
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            className: "action",
            disabled: x,
            onClick: () => A("monthly"),
            children: "Monthly Masters · 8 players"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ u.jsxs("form", { className: "panel", onSubmit: g, children: [
        /* @__PURE__ */ u.jsx("h2", { children: c ? "Host a private cup" : "Challenge a friend" }),
        c ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Event or college name",
            /* @__PURE__ */ u.jsx(
              "input",
              {
                name: "title",
                required: !0,
                maxLength: 50,
                placeholder: "Friday campus cup"
              }
            )
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Players",
            /* @__PURE__ */ u.jsxs("select", { name: "size", children: [
              /* @__PURE__ */ u.jsx("option", { children: "4" }),
              /* @__PURE__ */ u.jsx("option", { children: "8" })
            ] })
          ] })
        ] }) : /* @__PURE__ */ u.jsx("input", { type: "hidden", name: "size", value: "2" }),
        /* @__PURE__ */ u.jsxs("label", { children: [
          "Opening problem",
          /* @__PURE__ */ u.jsx("select", { name: "slug", children: d.filter((N) => Object.hasOwn(ea, N.slug)).map((N) => /* @__PURE__ */ u.jsxs("option", { value: N.slug, children: [
            N.title,
            " · ",
            N.difficulty
          ] }, N.slug)) })
        ] }),
        /* @__PURE__ */ u.jsxs("label", { children: [
          "Round length",
          /* @__PURE__ */ u.jsx("select", { name: "minutes", defaultValue: "15", children: [5, 15, 30].map((N) => /* @__PURE__ */ u.jsxs("option", { value: N, children: [
            N,
            " minutes"
          ] }, N)) })
        ] }),
        /* @__PURE__ */ u.jsx("button", { className: "action primary", disabled: x, children: "Create room →" })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsxs("form", { className: "panel", onSubmit: g, children: [
          /* @__PURE__ */ u.jsx("h2", { children: "Join with a code" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Room code",
            /* @__PURE__ */ u.jsx(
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
          /* @__PURE__ */ u.jsx("button", { className: "action", disabled: x, children: "Join room →" }),
          /* @__PURE__ */ u.jsx("p", { children: r.sample ? "Try CAFE2026 for a sample room. Opponents and results are simulated." : "Share your code with a signed-in player." })
        ] }),
        /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
          /* @__PURE__ */ u.jsx("h2", { children: "Match rules" }),
          /* @__PURE__ */ u.jsx("p", { children: r.sample ? "Save an attempt before time runs out to preview a win. The simulation does not grade code. If the clock expires, your opponent wins." : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
            "The first complete pass wins. At timeout, the most tests passed wins, then the most remaining hint tickets.",
            " ",
            c ? "A complete tie adds two minutes." : "A complete tie ends in a draw."
          ] }) })
        ] })
      ] })
    ] }),
    O && /* @__PURE__ */ u.jsx("p", { role: "alert", children: O }),
    /* @__PURE__ */ u.jsx("h2", { children: "Recent matches" }),
    /* @__PURE__ */ u.jsxs("p", { children: [
      r.sample ? "Sample rooms" : "Your rooms",
      " · This session"
    ] }),
    p.some((N) => N.size > 2 === c) ? p.filter((N) => N.size > 2 === c).map((N) => /* @__PURE__ */ u.jsxs(
      "button",
      {
        className: "action my-2",
        disabled: x,
        onClick: async () => {
          D(!0);
          try {
            h(await f({ action: "state", room: N.code }));
          } catch (H) {
            C(String(H));
          } finally {
            D(!1);
          }
        },
        children: [
          N.title || "Room",
          " · ",
          N.code,
          " ·",
          " ",
          N.finished ? N.champion || "Draw" : "Resume"
        ]
      },
      N.code
    )) : /* @__PURE__ */ u.jsx("p", { className: "empty-state", children: "No recent matches yet. Start a match above to see your history here." }),
    /* @__PURE__ */ u.jsx("h2", { children: r.sample ? "Sample standings" : "Standings" }),
    r.ranking.length ? r.ranking.map((N, H) => /* @__PURE__ */ u.jsxs("div", { className: "timeRow", children: [
      "#",
      H + 1,
      " ",
      N.name,
      /* @__PURE__ */ u.jsxs("span", { children: [
        N.wins,
        " wins"
      ] }),
      H === 0 ? "Champion" : ""
    ] }, H)) : /* @__PURE__ */ u.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
const is = [
  ["Rookie", 1],
  ["Ronin", 25],
  ["Samurai", 100],
  ["Shinobi", 250],
  ["Shogun", 500],
  ["Sensei", 500]
];
function Zy(c, f) {
  return is.findLastIndex(
    ([, d], r) => c >= d && (r !== 5 || f >= 5)
  );
}
function Ei(c) {
  const f = new Date(c);
  return f.getFullYear() + "-" + String(f.getMonth() + 1).padStart(2, "0");
}
function Lv(c) {
  try {
    const f = JSON.parse(
      io(sl("account:" + c, "dojo"), "null")
    ), d = (r) => typeof r == "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(r);
    if (f && typeof f.wins == "object" && f.wins && !Array.isArray(f.wins) && Object.values(f.wins).every(d) && f.helps && typeof f.helps == "object" && !Array.isArray(f.helps) && Object.entries(f.helps).every(
      ([r, h]) => d(r) && Array.isArray(h) && h.every((p) => typeof p == "string")
    ))
      return f;
  } catch {
  }
  return { wins: {}, helps: {} };
}
function sv(c, f, d) {
  if (!c || !f || f.code !== d.code || d.sample) return;
  const r = Ei(d.now), h = d.size === 2 && !f.finished && d.finished && d.champion === c, p = [];
  if (d.rounds.forEach((C, x) => {
    const D = C.find((N) => N.seat >= 0), A = f.rounds[x]?.find((N) => N.seat >= 0);
    if (!D || !A || D.players[D.seat] !== c) return;
    const g = 1 - D.seat;
    (D.tickets?.[g] ?? 3) < (A.tickets?.[g] ?? 3) && p.push(D.players[g]);
  }), !h && !p.length) return;
  const O = Lv(c);
  h && (O.wins[d.code] ??= r), p.length && (O.helps[r] = [.../* @__PURE__ */ new Set([...O.helps[r] ?? [], ...p])]), uo(sl("account:" + c, "dojo"), JSON.stringify(O));
}
function Ky(c, f) {
  if (!f) return Lv(c);
  const d = Ei(Date.now());
  return {
    wins: { a: d, b: d, c: d },
    helps: { [d]: ["Mika", "Kai"] }
  };
}
function cv(c) {
  const f = /* @__PURE__ */ new Map();
  for (const d of c) f.set(d, (f.get(d) ?? 0) + 1);
  return [...f].sort(
    (d, r) => r[1] - d[1] || d[0].localeCompare(r[0])
  )[0]?.[0] ?? "—";
}
function Jy(c, f, d) {
  const r = c.filter(
    (x) => Ei(x.at) === f && x.verdict !== "SAVED" && x.verdict !== "UNGRADED"
  ), h = cv(
    r.map((x) => String(new Date(x.at).getHours()).padStart(2, "0"))
  ), p = cv(
    r.map((x) => x.language).filter(
      (x) => !!x && Object.hasOwn(jn, x)
    )
  ), O = Object.values(d.wins).filter((x) => x === f).length, C = d.helps[f]?.length ?? 0;
  return {
    active: !!(r.length || O || C),
    solved: new Set(
      r.filter((x) => x.verdict === "ACCEPTED").map((x) => x.slug)
    ).size,
    entries: [
      ["Battles won", O ? String(O) : "—"],
      ["Developers helped", C ? String(C) : "—"],
      [
        "Peak submission hour",
        h === "—" ? h : (Number(h) % 12 || 12) + (Number(h) < 12 ? " AM" : " PM")
      ],
      ["Top language", jn[p]?.[0] ?? "—"]
    ]
  };
}
function Fy(c, f, d, r) {
  const h = c.getContext("2d");
  h.fillStyle = "#091322", h.fillRect(0, 0, 1080, 1350);
  function p(x, D, A, g, N = "#fff5e5", H = "sans-serif") {
    h.fillStyle = N, h.font = "bold " + g + "px " + H, h.fillText(x, D, A, 920);
  }
  const O = "#ff6049", C = "#bccce0";
  p("CodeKar  /  WRAPPED", 72, 106, 40, O, "monospace"), p(f, 68, 218, 86), p("in code.", 68, 310, 86), h.fillStyle = O, h.beginPath(), h.arc(807, 494, 162, 0, Math.PI * 2), h.fill();
  for (let x = 0; x < 27; x++) {
    const D = 634 - x * 89 % 173;
    h.fillStyle = "#172943", h.fillRect(x * 42, D, 40, 720 - D);
    for (let A = D + 14; A < 708; A += 24)
      h.fillStyle = (A + x) % 5 === 0 ? "#ffbc80" : "#325073", h.fillRect(x * 42 + 9, A, 14, 8);
  }
  h.fillStyle = "#091322", h.fillRect(0, 720, 1080, 630), p(String(d.solved), 66, 878, 160, O), p(
    d.solved === 1 ? "problem solved" : "problems solved",
    72,
    938,
    44
  ), d.entries.forEach(([x, D], A) => {
    const g = 72 + A % 2 * 480, N = 1030 + Math.floor(A / 2) * 136;
    p(x, g, N, 32, C), p(D, g, N + 62, 50);
  }), p(
    r ? "SAMPLE ACTIVITY  /  GUEST MODE" : "LOCAL ACTIVITY  /  THIS DEVICE",
    72,
    1300,
    30,
    O,
    "monospace"
  );
}
function Wy({
  stats: c,
  solved: f
}) {
  const d = Ei(Date.now()), [r, h] = _.useState(d), p = !!c.sample, O = Ky(c.name, p), C = [
    .../* @__PURE__ */ new Set([
      d,
      ...c.attempts.map((q) => Ei(q.at)),
      ...Object.values(O.wins),
      ...Object.keys(O.helps)
    ])
  ].sort().reverse(), x = (q) => (/* @__PURE__ */ new Date(q + "-01T12:00:00")).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  }), D = Jy(c.attempts, r, O), A = new Set(Object.values(O.helps).flat()).size, g = Zy(f, A), N = is[g + 1], H = _.useRef(null);
  _.useEffect(() => {
    H.current && Fy(H.current, x(r), D, p);
  }, [r, D, p]);
  function U() {
    H.current?.toBlob((q) => {
      if (!q) return;
      const k = document.createElement("a");
      k.href = URL.createObjectURL(q), k.download = "CodeKar-" + r + ".png", k.click(), setTimeout(() => URL.revokeObjectURL(k.href), 3e4);
    });
  }
  return /* @__PURE__ */ u.jsxs("div", { className: "grid gap-4 lg:grid-cols-2", children: [
    /* @__PURE__ */ u.jsxs("article", { className: "panel min-w-0", children: [
      /* @__PURE__ */ u.jsx("h2", { children: "CodeKar Wrapped" }),
      /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center gap-4", children: [
        /* @__PURE__ */ u.jsxs("div", { style: { flex: "1 1 230px", minWidth: 0 }, children: [
          /* @__PURE__ */ u.jsx(
            "select",
            {
              "aria-label": "Recap month",
              className: "btn",
              value: r,
              onChange: (q) => h(q.target.value),
              children: C.map((q) => /* @__PURE__ */ u.jsx("option", { value: q, children: x(q) }, q))
            }
          ),
          D.active ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
            /* @__PURE__ */ u.jsx("p", { "aria-live": "polite", children: /* @__PURE__ */ u.jsxs("strong", { children: [
              D.solved,
              " ",
              D.solved === 1 ? "problem" : "problems",
              " solved"
            ] }) }),
            D.entries.map(([q, k]) => /* @__PURE__ */ u.jsxs("div", { className: "flex justify-between gap-2 my-2", children: [
              q,
              /* @__PURE__ */ u.jsx("strong", { children: k })
            ] }, q)),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary mt-3",
                onClick: U,
                children: "Download PNG ↓"
              }
            )
          ] }) : /* @__PURE__ */ u.jsx("p", { children: "No recorded activity for this month." })
        ] }),
        D.active && /* @__PURE__ */ u.jsx(
          "canvas",
          {
            ref: H,
            "aria-hidden": "true",
            width: "1080",
            height: "1350",
            style: {
              width: "min(100%, 180px)",
              height: "auto",
              borderRadius: 12
            }
          }
        )
      ] }),
      /* @__PURE__ */ u.jsxs("p", { children: [
        p ? "Sample activity · Guest mode" : "Battle wins and hint replies tracked on this device only.",
        " ",
        "A dash means no record."
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("article", { className: "panel min-w-0", children: [
      /* @__PURE__ */ u.jsx("h2", { children: "Coding Dojo" }),
      /* @__PURE__ */ u.jsx("strong", { style: { fontSize: "2rem", color: "var(--primary-color)" }, children: is[g]?.[0] ?? "Unranked" }),
      /* @__PURE__ */ u.jsx("p", { children: N ? g === 4 ? Math.max(0, 5 - A) + " more distinct opponents to help for Sensei" : N[1] - f + " more to reach " + N[0] : "Sensei reached" }),
      N && /* @__PURE__ */ u.jsx(
        "progress",
        {
          "aria-label": "Progress to " + N[0],
          className: "w-full",
          style: { accentColor: "var(--primary-color)" },
          max: g === 4 ? 5 : N[1],
          value: g === 4 ? A : f
        }
      ),
      is.map(([q, k], z) => /* @__PURE__ */ u.jsxs(
        "div",
        {
          className: "flex justify-between gap-2 my-3",
          "aria-current": z === g ? "step" : void 0,
          children: [
            /* @__PURE__ */ u.jsxs("strong", { children: [
              z <= g ? "✓ " : "",
              q
            ] }),
            /* @__PURE__ */ u.jsx("span", { children: z === 5 ? "500 solves + help 5 people" : k === 1 ? "First solve" : k + " solves" })
          ]
        },
        q
      )),
      /* @__PURE__ */ u.jsxs("p", { children: [
        p ? "Sample rank · " : "",
        "Distinct problems in graded history ·",
        " ",
        A,
        " opponents helped with hints."
      ] })
    ] })
  ] });
}
const Pr = (c) => Math.floor(c / 60) + "m " + Math.floor(c % 60) + "s", bn = (c) => new Date(c).toLocaleDateString("sv-SE"), $y = (c, f) => f ? Math.round(100 * c / f) + "%" : "—", eo = (c) => c.verdict === "ACCEPTED";
function Iy({ stats: c, catalog: f }) {
  const d = c.attempts.filter(
    (X) => X.verdict !== "SAVED" && X.verdict !== "UNGRADED"
  ), r = new Set(d.filter(eo).map((X) => X.slug)), h = new Set(d.map((X) => X.slug)), p = (X) => X.reduce((P, ue) => P + ue.seconds, 0), O = /* @__PURE__ */ new Date(), C = /* @__PURE__ */ new Map();
  for (const X of d) C.set(bn(X.at), (C.get(bn(X.at)) || 0) + 1);
  let x = 0;
  for (C.has(bn(O)) || O.setDate(O.getDate() - 1); C.has(bn(O)); )
    x++, O.setDate(O.getDate() - 1);
  const D = f.reduce((X, P) => {
    const ue = ea[P.slug]?.topic || "Other";
    return (X[ue] ??= []).push(P), X;
  }, {}), A = Object.entries(D).map(([X, P]) => {
    const ue = d.filter((he) => P.some((J) => J.slug === he.slug));
    return {
      name: X,
      items: P,
      attempts: ue,
      rate: ue.filter(eo).length / (ue.length || 1)
    };
  }), g = A.filter((X) => X.attempts.length && X.rate < 1).sort((X, P) => X.rate - P.rate)[0], N = /* @__PURE__ */ new Date(), H = Array.from(
    { length: 14 },
    (X, P) => bn(
      new Date(N.getFullYear(), N.getMonth(), N.getDate() - 13 + P)
    )
  ), U = Math.max(1, ...H.map((X) => C.get(X) ?? 0)), q = (X) => $y(X.filter(eo).length, X.length), k = (X) => q(
    d.filter((P) => H.slice(X, X + 7).includes(bn(P.at)))
  ), z = [
    ["Solved", r.size + " / " + f.length],
    ["Success rate", q(d)],
    [
      "Avg. per problem",
      h.size ? Pr(p(d) / h.size) : "—"
    ],
    ["Active streak", x + (x === 1 ? " day" : " days")]
  ];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(Sn, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ u.jsxs("p", { children: [
      d.length ? d.length + (d.length === 1 ? " graded submission · " : " graded submissions · ") + Pr(p(d)) + " in the editor" : "Submit a solution to start tracking progress.",
      " ",
      "· ",
      c.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: z.map(([X, P]) => /* @__PURE__ */ u.jsxs("div", { children: [
      X,
      /* @__PURE__ */ u.jsx("strong", { children: P })
    ] }, X)) }),
    /* @__PURE__ */ u.jsx(Wy, { stats: c, solved: r.size }),
    /* @__PURE__ */ u.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ u.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ u.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ u.jsx("div", { className: "bars", children: H.map((X) => /* @__PURE__ */ u.jsxs("div", { title: X + " · " + (C.get(X) || 0), children: [
          /* @__PURE__ */ u.jsx("small", { children: C.get(X) || "" }),
          /* @__PURE__ */ u.jsx(
            "i",
            {
              style: {
                height: Math.max(3, 84 * (C.get(X) || 0) / U)
              }
            }
          ),
          /* @__PURE__ */ u.jsx("small", { children: X.slice(-2) })
        ] }, X)) }),
        /* @__PURE__ */ u.jsxs("p", { children: [
          "Success rate · previous 7 days ",
          k(0),
          " → latest 7 days",
          " ",
          k(7)
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ u.jsx("h2", { children: "Topic accuracy" }),
        A.map((X) => /* @__PURE__ */ u.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ u.jsx("span", { children: X.name }),
          /* @__PURE__ */ u.jsx("progress", { max: 1, value: X.rate }),
          q(X.attempts)
        ] }, X.name)),
        g && /* @__PURE__ */ u.jsxs(
          "a",
          {
            href: "#problem/" + (g.items.find((X) => !r.has(X.slug)) || g.items[0]).slug,
            children: [
              "Practice ",
              g.name,
              " →"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("h2", { children: "Achievements" }),
    /* @__PURE__ */ u.jsx("a", { href: "#profile", children: "Badge collection →" }),
    /* @__PURE__ */ u.jsx("p", { children: [
      r.size && "First solve",
      x >= 3 && "Three-day streak",
      c.wins && "Match winner",
      c.cups && "Cup champion"
    ].filter(Boolean).join(" · ") || "Pass every test on one problem to unlock First solve." }),
    /* @__PURE__ */ u.jsx("h2", { children: "Time by problem" }),
    f.map((X) => /* @__PURE__ */ u.jsxs("a", { className: "timeRow", href: "#problem/" + X.slug, children: [
      X.title,
      /* @__PURE__ */ u.jsx("span", { children: r.has(X.slug) ? "Solved" : h.has(X.slug) ? "Attempted" : "Unsolved" }),
      Pr(p(d.filter((P) => P.slug === X.slug)))
    ] }, X.slug)),
    /* @__PURE__ */ u.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
const Py = (c) => c.verdict === "ACCEPTED";
function e1(c, f, d = ea) {
  const r = /* @__PURE__ */ new Map();
  for (const h of c) {
    const p = d[h.slug]?.topic || "Other", O = r.get(p) ?? [];
    O.push(h.slug), r.set(p, O);
  }
  return Array.from(r.entries()).map(([h, p]) => ({
    topic: h,
    total: p.length,
    done: p.filter((O) => f.has(O)).length,
    earned: p.length > 0 && p.every((O) => f.has(O))
  }));
}
function t1(c, f, d) {
  const r = document.createElement("canvas");
  r.width = 640, r.height = 360;
  const h = r.getContext("2d");
  if (!h) return;
  h.fillStyle = "#090f18", h.fillRect(0, 0, 640, 360), h.strokeStyle = "#ff452d", h.lineWidth = 4, h.strokeRect(14, 14, 612, 332), h.fillStyle = "#ff715c", h.font = "bold 16px monospace", h.fillText("CODEKAR · TRAIN PASS", 38, 56), h.fillStyle = "#fff5e5", h.font = "bold 36px sans-serif", h.fillText(c, 38, 112), h.fillStyle = "#ffae77", h.font = "18px monospace", h.fillText(f, 38, 148), h.fillStyle = "#b3becc", h.font = "14px monospace", h.fillText("TOPIC STAMPS", 38, 198), d.forEach((O, C) => {
    const x = C % 4, D = Math.floor(C / 4), A = 38 + x * 144, g = 216 + D * 56;
    h.strokeStyle = O.earned ? "#ff452d" : "#304054", h.lineWidth = 2, h.strokeRect(A, g, 134, 42), h.fillStyle = O.earned ? "#ffae77" : "#6c7a8d", h.font = "bold 12px monospace", h.fillText(O.topic.slice(0, 14), A + 10, g + 25);
  });
  const p = document.createElement("a");
  p.download = "codekar-train-pass.png", p.href = r.toDataURL("image/png"), p.click();
}
function l1({ stats: c, catalog: f }) {
  const d = c.custom || {}, [r, h] = _.useState(c.sample && d.name || c.name), [p, O] = _.useState(c.sample && d.icon || "byte"), C = new Set(c.attempts.filter(Py).map((H) => H.slug)), x = e1(f, C), D = c.ranking.findIndex((H) => H.name === c.name), A = c.sample ? `Sample rank: #${D >= 0 ? D + 1 : "—"}` : D >= 0 ? `Rank #${D + 1}` : "Outside the current standings", g = r.trim() || "Guest", N = [
    ["terminal", "First commit", "Submit a solution", c.attempts.length],
    ["mountain", "Summit", "Solve three problems", C.size >= 3],
    ["byte", "Duelist", "Win a match", c.wins],
    ["disk", "Cup holder", "Win a tournament", c.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      f.length && C.size === f.length
    ]
  ];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx("div", { className: "kicker", children: c.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ u.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ u.jsx("img", { src: "assets/" + p + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("h1", { children: g }),
        /* @__PURE__ */ u.jsxs("span", { children: [
          C.size,
          " solved · ",
          c.wins,
          " wins · ",
          c.cups,
          " ",
          c.cups === 1 ? "cup" : "cups"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("section", { className: "train-pass panel my-4", "aria-label": "Train pass", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
        /* @__PURE__ */ u.jsxs("div", { children: [
          /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Train Pass" }),
          /* @__PURE__ */ u.jsx("h2", { children: g }),
          /* @__PURE__ */ u.jsx("p", { className: "pass-rank", children: A })
        ] }),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "action primary",
            onClick: () => t1(g, A, x),
            children: "Download PNG"
          }
        )
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "stamp-grid", children: x.map((H) => /* @__PURE__ */ u.jsxs(
        "div",
        {
          className: H.earned ? "stamp earned" : "stamp locked",
          children: [
            /* @__PURE__ */ u.jsx("strong", { children: H.topic }),
            /* @__PURE__ */ u.jsxs("small", { children: [
              H.done,
              "/",
              H.total,
              " ",
              H.earned ? "Stamped" : "Locked"
            ] })
          ]
        },
        H.topic
      )) }),
      /* @__PURE__ */ u.jsx("small", { className: "pass-note", children: "Stamps unlock when every problem in a topic is solved. No email is included." })
    ] }),
    c.sample && /* @__PURE__ */ u.jsxs("div", { className: "tools my-4", children: [
      /* @__PURE__ */ u.jsxs("label", { children: [
        "Display name",
        " ",
        /* @__PURE__ */ u.jsx(
          "input",
          {
            maxLength: 22,
            value: r,
            onChange: (H) => {
              h(H.target.value), d.name = H.target.value;
            }
          }
        )
      ] }),
      ["byte", "mountain", "terminal", "disk"].map((H) => /* @__PURE__ */ u.jsx(
        "button",
        {
          className: "action",
          "aria-label": "Choose " + H,
          "aria-pressed": H === p,
          onClick: () => {
            O(H), d.icon = H;
          },
          children: /* @__PURE__ */ u.jsx("img", { alt: "", width: "26", src: "assets/" + H + ".svg" })
        },
        H
      ))
    ] }),
    /* @__PURE__ */ u.jsxs("details", { className: "panel my-4", children: [
      /* @__PURE__ */ u.jsx("summary", { children: "Public card preview" }),
      /* @__PURE__ */ u.jsxs("div", { className: "flex gap-3 items-center", children: [
        /* @__PURE__ */ u.jsx("img", { src: "assets/" + p + ".svg", alt: "", width: 48 }),
        /* @__PURE__ */ u.jsx("strong", { children: g })
      ] }),
      /* @__PURE__ */ u.jsxs("p", { children: [
        c.sample ? "Sample badges · " : "",
        N.filter((H) => H[3]).map((H) => H[1]).join(" · ") || "No badges yet"
      ] }),
      /* @__PURE__ */ u.jsx("small", { children: "Preview only. This card is not published." })
    ] }),
    /* @__PURE__ */ u.jsxs("h2", { children: [
      "Badge collection · ",
      N.filter((H) => H[3]).length,
      "/",
      N.length
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "awards", children: N.map(([H, U, q, k]) => /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ u.jsx("img", { src: "assets/" + H + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ u.jsx("h3", { children: U }),
      /* @__PURE__ */ u.jsx("p", { children: q }),
      /* @__PURE__ */ u.jsx("strong", { children: k ? "Unlocked" : "Locked" })
    ] }, U)) }),
    /* @__PURE__ */ u.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function rv(c, { code: f, title: d, size: r, champion: h, finished: p }) {
  return [
    { code: f, title: d, size: r, champion: h, finished: p },
    ...c.filter((O) => O.code !== f)
  ].slice(0, 12);
}
const a1 = [
  "home",
  "login",
  "signup",
  "guest",
  "problems",
  "metro",
  "history",
  "battles",
  "dashboard",
  "tournaments",
  "profile"
], ov = {
  arrays: "Arrays",
  strings: "Strings",
  hashing: "Hashing",
  stacks: "Stacks",
  "binary-search": "Binary search",
  "linked-lists": "Linked lists",
  trees: "Trees",
  "dynamic-programming": "Dynamic programming"
};
function oo(c) {
  if (!c.startsWith("metro/")) return;
  const f = c.slice(6);
  return Object.hasOwn(ov, f) ? ov[f] : void 0;
}
function n1(c) {
  const f = c.replace(/^#/, "");
  return oo(f) || /^problem\/[a-z0-9-]+$/i.test(f) ? f : a1.find((d) => d === f) ?? "home";
}
function i1(c) {
  return window.addEventListener("hashchange", c), () => window.removeEventListener("hashchange", c);
}
const ls = () => n1(location.hash), fv = {
  home: "Practice & compete",
  login: "Log in",
  signup: "Create account",
  dashboard: "Progress",
  profile: "Profile",
  battles: "Battles",
  tournaments: "Tournaments",
  metro: "CodeKar Metro",
  problems: "Practice",
  history: "My submissions",
  studio: "Editor"
};
function u1() {
  const c = _.useSyncExternalStore(i1, ls), f = c.startsWith("problem/") ? "studio" : oo(c) ? "metro" : c, [d, r] = _.useState(!1), [h, p] = _.useState(0), O = { paused: d, toggle: () => r((P) => !P) }, [C, x] = _.useState("visitor"), [D, A] = _.useState(""), [g, N] = _.useState(!1), H = _.useRef("problems"), U = _.useRef(null), q = f === "signup" || f === "login", k = !q && f !== "home";
  _.useEffect(() => {
    C === "visitor" && k && c === ls() && (wv(), x("guest")), (f === "guest" || q && C === "account") && location.replace("#problems"), document.title = (fv[f] ?? "Practice") + " | CodeKar", window.scrollTo(0, 0), U.current?.focus({ preventScroll: !0 });
  }, [c, f, k, q, C]), _.useEffect(() => {
    const P = () => {
      H.current = ["login", "signup", "guest", "home"].includes(ls()) ? "problems" : ls(), N(!1), A("Your session expired. Log in again to continue."), x("visitor"), location.replace("#login");
    }, ue = () => N(!0);
    return window.addEventListener("signed-out", P), window.addEventListener("session-warning", ue), window.addEventListener("pageshow", Ea), document.addEventListener("visibilitychange", Ea), () => {
      window.removeEventListener("signed-out", P), window.removeEventListener("session-warning", ue), window.removeEventListener("pageshow", Ea), document.removeEventListener("visibilitychange", Ea);
    };
  }, []);
  const z = C === "guest";
  function X(P = !1) {
    if (P) {
      if (!confirm(
        "Delete your drafts, bookmarks, review schedule and local battle records in this browser and sign out?"
      ))
        return;
      try {
        Hp(z ? "guest" : "account:" + Ni);
      } catch {
        alert(
          "Browser storage could not be cleared. Check the site data on this device."
        );
      }
    }
    !P && z && !confirm("Exit and clear sample history? Drafts stay in this browser.") || (z ? no() : (Ev().catch(() => {
    }), cs()), x("visitor"), A(""), N(!1), H.current = "problems", location.replace(z ? "#home" : "#login"));
  }
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: (P) => {
          P.preventDefault(), U.current?.focus();
        },
        children: "Skip to content"
      }
    ),
    /* @__PURE__ */ u.jsx(
      by,
      {
        page: f,
        session: {
          username: z ? os : Ni,
          guest: z,
          onLogout: X
        }
      }
    ),
    /* @__PURE__ */ u.jsxs(
      "main",
      {
        "data-inner": k,
        "data-paused": d,
        ref: U,
        id: "main",
        tabIndex: -1,
        children: [
          g && /* @__PURE__ */ u.jsx("p", { id: "expiry", role: "status", children: "Session ending soon. Drafts stay on this device." }),
          f === "home" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
            /* @__PURE__ */ u.jsx(ny, { motion: O }),
            /* @__PURE__ */ u.jsx(kp, { paused: d })
          ] }),
          q && /* @__PURE__ */ u.jsx(
            iy,
            {
              motion: O,
              signup: f === "signup",
              notice: D,
              done: (P) => {
                if (P) {
                  A("Account created. Log in with your new password."), location.hash = "login";
                  return;
                }
                no(), x("account"), A(""), location.hash = H.current, H.current = "problems";
              }
            },
            f
          ),
          C !== "visitor" && /* @__PURE__ */ u.jsx(
            s1,
            {
              sample: z,
              route: c,
              page: f,
              onCelebrate: () => p((P) => P + 1)
            },
            C
          )
        ]
      }
    ),
    /* @__PURE__ */ u.jsx(xy, { trigger: h, paused: d }),
    !d && /* @__PURE__ */ u.jsx(Sy, { route: c, label: fv[f] ?? "Practice" })
  ] });
}
function s1({
  sample: c,
  route: f,
  page: d,
  onCelebrate: r
}) {
  const h = c ? _v : Mv, [p, O] = _.useState(null), [C, x] = _.useState([]), [D, A] = _.useState(""), [g, N] = _.useState(""), [H, U] = _.useState(0), [q, k] = _.useState(), z = _.useRef(!0), X = _.useRef(/* @__PURE__ */ new Set()), P = _.useRef(!0), ue = _.useRef(null);
  _.useEffect(
    () => () => {
      P.current = !1;
    },
    []
  );
  const he = async (I) => {
    const Q = await h.arena(I, "");
    if (!P.current) throw Error("Session ended.");
    return Q;
  };
  function J(I) {
    const Q = I?.rounds.at(-1)?.find((G) => G.seat >= 0), R = ue.current?.rounds.at(-1)?.find((G) => G.seat >= 0);
    I && Q?.finished && Q.winner === h.username && (ue.current?.code !== I.code || !R?.finished) && r(), !c && I && sv(h.username, ue.current, I), ue.current = I, O(I), A(""), I && x((G) => rv(G, I));
  }
  _.useEffect(() => {
    if (!p) return;
    let I = !0, Q;
    async function R() {
      try {
        const G = await he({ action: "state", room: p.code });
        I && J(G);
      } catch (G) {
        I && (A(String(G)), Q = window.setTimeout(R, 3e3));
      }
    }
    return Q = window.setTimeout(R, p.finished ? 2500 : 1e3), () => {
      I = !1, clearTimeout(Q);
    };
  }, [p]), _.useEffect(() => {
    let I = !0;
    N(""), k(void 0);
    async function Q() {
      if (d === "studio") {
        const [R, G] = await Promise.all([
          h.problem(f.slice(8)),
          h.listProblems().catch(() => [])
        ]);
        I && k({ route: f, item: R, catalog: G });
      } else if ([
        "dashboard",
        "battles",
        "tournaments",
        "profile",
        "metro",
        "problems"
      ].includes(d)) {
        const [R, G] = await Promise.all([
          h.listProblems(),
          Promise.resolve().then(() => h.arena({ action: "stats" }, "")).catch((K) => {
            if (d !== "problems" && d !== "metro") throw K;
          })
        ]);
        I && (z.current = !!G, k({ route: f, catalog: R, stats: G }));
      }
    }
    return Q().catch((R) => {
      I && N(String(R));
    }), () => {
      I = !1;
    };
  }, [d, f, H, h]);
  const F = p?.rounds.at(-1)?.find((I) => I.seat >= 0);
  async function me(I, Q, R) {
    const G = f.slice(8), K = h.username, ne = p && F && !F.finished && F.slug === G;
    if (Object.hasOwn(ea, G) && (z.current || ne)) {
      const ee = await h.arena(
        {
          action: "attempt",
          slug: G,
          code: I,
          language: Q,
          seconds: R,
          ...ne ? { room: p.code, round: p.rounds.length - 1 } : {}
        },
        ""
      );
      if (!P.current) throw Error("Session ended.");
      if (c && await zv(G, Q, I, "UNGRADED"), ne)
        try {
          const ie = await he({ action: "state", room: p.code });
          c || sv(K, p, ie), O(
            (v) => v?.code === ie.code && v.now <= ie.now ? ie : v
          ), x((v) => rv(v, ie));
        } catch {
          A("Waiting for a room update…");
        }
      if (!P.current || K !== h.username)
        throw Error("Session ended.");
      if (c)
        return {
          message: ne ? "Sample round complete · View the room for results." : "Saved in guest history · Code was not graded."
        };
      ee.verdict === "ACCEPTED" && r();
      const E = "account:" + h.username, W = Ey(
        Uv(E),
        G,
        ee.verdict === "ACCEPTED"
      );
      return Ny(E, W), {
        verdict: String(ee.verdict),
        passed: Number(ee.passed),
        total: Number(ee.total),
        message: ee.verdict.replaceAll("_", " ") + " · " + ee.passed + "/" + ee.total + " tests passed."
      };
    }
    return await h.submit(G, Q, I), X.current.add(G), { message: "Saved without grading." };
  }
  if (d === "history")
    return /* @__PURE__ */ u.jsxs("section", { id: "history", className: "page", children: [
      /* @__PURE__ */ u.jsx("img", { className: "glyph", alt: "", src: "assets/disk.svg", width: 40 }),
      /* @__PURE__ */ u.jsx(Sn, { label: "Code archive", title: "My submissions" }),
      /* @__PURE__ */ u.jsx("p", { children: c ? "Guest mode · Sample history and ungraded attempts reset on refresh or exit." : "Select a problem to view code. Pending solutions haven’t been graded." }),
      /* @__PURE__ */ u.jsx(Hv, { api: h })
    ] });
  if (["home", "login", "signup", "guest"].includes(d)) return null;
  if (g)
    return /* @__PURE__ */ u.jsxs("p", { className: "page", role: "alert", children: [
      g,
      " ",
      /* @__PURE__ */ u.jsx("button", { className: "action", onClick: () => U(H + 1), children: "Retry" })
    ] });
  if (!q || q.route !== f)
    return /* @__PURE__ */ u.jsx("p", { className: "page", role: "status", children: "Loading…" });
  const { catalog: Z, stats: ce, item: V } = q, $ = { request: he, update: J };
  if (V)
    return /* @__PURE__ */ u.jsx("section", { id: "studio", className: "page", children: /* @__PURE__ */ u.jsx(
      Vy,
      {
        item: V,
        catalog: Z,
        api: h,
        guest: c,
        user: h.username,
        submit: me,
        children: p && F?.slug === V.slug && /* @__PURE__ */ u.jsx(uv, { room: p, compact: !0, ...$ })
      },
      f
    ) });
  if (d === "metro" || d === "problems") {
    const I = d === "metro" ? sy : My;
    return /* @__PURE__ */ u.jsxs("section", { className: "page", id: d === "metro" ? "metro" : "library", children: [
      /* @__PURE__ */ u.jsx("div", { className: "flex flex-wrap justify-between items-center gap-2", children: d === "metro" ? /* @__PURE__ */ u.jsx(Sn, { label: "Study routes", title: "CodeKar Metro" }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx(Sn, { label: "Problem library", title: "Practice" }),
        /* @__PURE__ */ u.jsx("a", { href: "#metro", className: "action secondary", children: "CodeKar Metro →" })
      ] }) }),
      /* @__PURE__ */ u.jsx(
        I,
        {
          station: oo(f),
          guest: c,
          ready: !!ce,
          user: h.username,
          rows: Z.map((Q) => {
            const R = ce?.attempts.filter((G) => G.slug === Q.slug);
            return {
              ...Q,
              topic: ea[Q.slug]?.topic || "Other",
              status: R ? R.some((G) => G.verdict === "ACCEPTED") ? "Solved" : R.length || X.current.has(Q.slug) ? "Attempted" : "Unsolved" : "Unrated"
            };
          })
        }
      )
    ] });
  }
  if (!ce) return null;
  const ae = d === "tournaments";
  return /* @__PURE__ */ u.jsxs("section", { id: "extra", className: "page", children: [
    /* @__PURE__ */ u.jsx("div", { id: "connection", role: "status", children: D }),
    d === "dashboard" ? /* @__PURE__ */ u.jsx(Iy, { stats: ce, catalog: Z }) : d === "profile" ? /* @__PURE__ */ u.jsx(l1, { stats: ce, catalog: Z }) : p && p.size > 2 === ae ? /* @__PURE__ */ u.jsx(uv, { room: p, ...$ }) : /* @__PURE__ */ u.jsx(
      ky,
      {
        request: he,
        recent: C,
        tournament: ae,
        stats: ce,
        catalog: Z,
        join: (I) => {
          J(I), location.hash = I.size > 2 ? "tournaments" : "battles";
        }
      },
      d
    )
  ] });
}
location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname) ? location.replace("http://127.0.0.1:8094/" + location.hash) : Vp.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ u.jsx(u1, {}));
