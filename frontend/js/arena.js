var kr = { exports: {} }, yi = {};
var Um;
function _p() {
  if (Um) return yi;
  Um = 1;
  var c = /* @__PURE__ */ Symbol.for("react.transitional.element"), f = /* @__PURE__ */ Symbol.for("react.fragment");
  function d(r, h, p) {
    var M = null;
    if (p !== void 0 && (M = "" + p), h.key !== void 0 && (M = "" + h.key), "key" in h) {
      p = {};
      for (var T in h)
        T !== "key" && (p[T] = h[T]);
    } else p = h;
    return h = p.ref, {
      $$typeof: c,
      type: r,
      key: M,
      ref: h !== void 0 ? h : null,
      props: p
    };
  }
  return yi.Fragment = f, yi.jsx = d, yi.jsxs = d, yi;
}
var Hm;
function Rp() {
  return Hm || (Hm = 1, kr.exports = _p()), kr.exports;
}
var u = Rp();
const Kr = (c, f, d, r = !1) => (r ? "codekar:review-draft:" : "codekar:draft:") + JSON.stringify([c, f, d]), jn = {
  JS: ["JavaScript", "js"],
  PYTHON: ["Python", "py"],
  JAVA: ["Java", "java"],
  CPP: ["C++", "cpp"],
  C: ["C", "c"]
}, Aa = /* @__PURE__ */ new Map();
function rv(c, f) {
  if (Aa.has(c)) return Aa.get(c);
  try {
    return localStorage.getItem(c) ?? f;
  } catch {
    return f;
  }
}
function ov(c, f) {
  Aa.set(c, f);
  try {
    return localStorage.setItem(c, f), Aa.delete(c), !0;
  } catch {
    return !1;
  }
}
const ul = (c, f) => "codekar:personal:" + JSON.stringify([c, f]);
function Lm(c, f) {
  return c === "codekar:revision:" + f || ["draft", "review-draft", "personal"].some(
    (d) => c.startsWith("codekar:" + d + ":[" + JSON.stringify(f) + ",")
  );
}
function Up(c) {
  for (const f of Aa.keys())
    Lm(f, c) && Aa.delete(f);
  for (const f of [localStorage, sessionStorage])
    for (const d of Object.keys(f))
      Lm(d, c) && f.removeItem(d);
}
function Hp(c) {
  if (Aa.has(c)) return !0;
  try {
    return localStorage.getItem(c) !== null;
  } catch {
    return !1;
  }
}
var Jr = { exports: {} }, pe = {};
var Bm;
function Lp() {
  if (Bm) return pe;
  Bm = 1;
  var c = /* @__PURE__ */ Symbol.for("react.transitional.element"), f = /* @__PURE__ */ Symbol.for("react.portal"), d = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), h = /* @__PURE__ */ Symbol.for("react.profiler"), p = /* @__PURE__ */ Symbol.for("react.consumer"), M = /* @__PURE__ */ Symbol.for("react.context"), T = /* @__PURE__ */ Symbol.for("react.forward_ref"), E = /* @__PURE__ */ Symbol.for("react.suspense"), _ = /* @__PURE__ */ Symbol.for("react.memo"), z = /* @__PURE__ */ Symbol.for("react.lazy"), g = /* @__PURE__ */ Symbol.for("react.activity"), O = /* @__PURE__ */ Symbol.for("react.view_transition"), H = Symbol.iterator;
  function R(v) {
    return v === null || typeof v != "object" ? null : (v = H && v[H] || v["@@iterator"], typeof v == "function" ? v : null);
  }
  var G = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, K = Object.assign, x = {};
  function ae(v, Y, se) {
    this.props = v, this.context = Y, this.refs = x, this.updater = se || G;
  }
  ae.prototype.isReactComponent = {}, ae.prototype.setState = function(v, Y) {
    if (typeof v != "object" && typeof v != "function" && v != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, v, Y, "setState");
  }, ae.prototype.forceUpdate = function(v) {
    this.updater.enqueueForceUpdate(this, v, "forceUpdate");
  };
  function te() {
  }
  te.prototype = ae.prototype;
  function ie(v, Y, se) {
    this.props = v, this.context = Y, this.refs = x, this.updater = se || G;
  }
  var de = ie.prototype = new te();
  de.constructor = ie, K(de, ae.prototype), de.isPureReactComponent = !0;
  var F = Array.isArray;
  function $() {
  }
  var ue = { H: null, A: null, T: null, S: null }, J = Object.prototype.hasOwnProperty;
  function ee(v, Y, se) {
    var fe = se.ref;
    return {
      $$typeof: c,
      type: v,
      key: Y,
      ref: fe !== void 0 ? fe : null,
      props: se
    };
  }
  function k(v, Y) {
    return ee(v.type, Y, v.props);
  }
  function W(v) {
    return typeof v == "object" && v !== null && v.$$typeof === c;
  }
  function le(v) {
    var Y = { "=": "=0", ":": "=2" };
    return "$" + v.replace(/[=:]/g, function(se) {
      return Y[se];
    });
  }
  var I = /\/+/g;
  function Q(v, Y) {
    return typeof v == "object" && v !== null && v.key != null ? le("" + v.key) : Y.toString(36);
  }
  function U(v) {
    switch (v.status) {
      case "fulfilled":
        return v.value;
      case "rejected":
        throw v.reason;
      default:
        switch (typeof v.status == "string" ? v.then($, $) : (v.status = "pending", v.then(
          function(Y) {
            v.status === "pending" && (v.status = "fulfilled", v.value = Y);
          },
          function(Y) {
            v.status === "pending" && (v.status = "rejected", v.reason = Y);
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
  function X(v, Y, se, fe, xe) {
    var je = typeof v;
    (je === "undefined" || je === "boolean") && (v = null);
    var Te = !1;
    if (v === null) Te = !0;
    else
      switch (je) {
        case "bigint":
        case "string":
        case "number":
          Te = !0;
          break;
        case "object":
          switch (v.$$typeof) {
            case c:
            case f:
              Te = !0;
              break;
            case z:
              return Te = v._init, X(
                Te(v._payload),
                Y,
                se,
                fe,
                xe
              );
          }
      }
    if (Te)
      return xe = xe(v), Te = fe === "" ? "." + Q(v, 0) : fe, F(xe) ? (se = "", Te != null && (se = Te.replace(I, "$&/") + "/"), X(xe, Y, se, "", function(De) {
        return De;
      })) : xe != null && (W(xe) && (xe = k(
        xe,
        se + (xe.key == null || v && v.key === xe.key ? "" : ("" + xe.key).replace(
          I,
          "$&/"
        ) + "/") + Te
      )), Y.push(xe)), 1;
    Te = 0;
    var ce = fe === "" ? "." : fe + ":";
    if (F(v))
      for (var Z = 0; Z < v.length; Z++)
        fe = v[Z], je = ce + Q(fe, Z), Te += X(
          fe,
          Y,
          se,
          je,
          xe
        );
    else if (Z = R(v), typeof Z == "function")
      for (v = Z.call(v), Z = 0; !(fe = v.next()).done; )
        fe = fe.value, je = ce + Q(fe, Z++), Te += X(
          fe,
          Y,
          se,
          je,
          xe
        );
    else if (je === "object") {
      if (typeof v.then == "function")
        return X(
          U(v),
          Y,
          se,
          fe,
          xe
        );
      throw Y = String(v), Error(
        "Objects are not valid as a React child (found: " + (Y === "[object Object]" ? "object with keys {" + Object.keys(v).join(", ") + "}" : Y) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Te;
  }
  function V(v, Y, se) {
    if (v == null) return v;
    var fe = [], xe = 0;
    return X(v, fe, "", "", function(je) {
      return Y.call(se, je, xe++);
    }), fe;
  }
  function b(v) {
    if (v._status === -1) {
      var Y = v._result, se = Y();
      se.then(
        function(fe) {
          (v._status === 0 || v._status === -1) && (v._status = 1, v._result = fe, se.status === void 0 && (se.status = "fulfilled", se.value = fe));
        },
        function(fe) {
          (v._status === 0 || v._status === -1) && (v._status = 2, v._result = fe, se.status === void 0 && (se.status = "rejected", se.reason = fe));
        }
      ), v._status === -1 && (v._status = 0, v._result = se);
    }
    if (v._status === 1) return v._result.default;
    throw v._result;
  }
  var q = typeof reportError == "function" ? reportError : function(v) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var Y = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof v == "object" && v !== null && typeof v.message == "string" ? String(v.message) : String(v),
        error: v
      });
      if (!window.dispatchEvent(Y)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", v);
      return;
    }
    console.error(v);
  };
  function oe(v) {
    var Y = ue.T, se = {};
    se.types = Y !== null ? Y.types : null, ue.T = se;
    try {
      var fe = v(), xe = ue.S;
      xe !== null && xe(se, fe), typeof fe == "object" && fe !== null && typeof fe.then == "function" && fe.then($, q);
    } catch (je) {
      q(je);
    } finally {
      Y !== null && se.types !== null && (Y.types = se.types), ue.T = Y;
    }
  }
  function ve(v) {
    var Y = ue.T;
    if (Y !== null) {
      var se = Y.types;
      se === null ? Y.types = [v] : se.indexOf(v) === -1 && se.push(v);
    } else oe(ve.bind(null, v));
  }
  var me = {
    map: V,
    forEach: function(v, Y, se) {
      V(
        v,
        function() {
          Y.apply(this, arguments);
        },
        se
      );
    },
    count: function(v) {
      var Y = 0;
      return V(v, function() {
        Y++;
      }), Y;
    },
    toArray: function(v) {
      return V(v, function(Y) {
        return Y;
      }) || [];
    },
    only: function(v) {
      if (!W(v))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return v;
    }
  };
  return pe.Activity = g, pe.Children = me, pe.Component = ae, pe.Fragment = d, pe.Profiler = h, pe.PureComponent = ie, pe.StrictMode = r, pe.Suspense = E, pe.ViewTransition = O, pe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ue, pe.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(v) {
      return ue.H.useMemoCache(v);
    }
  }, pe.addTransitionType = ve, pe.cache = function(v) {
    return function() {
      return v.apply(null, arguments);
    };
  }, pe.cacheSignal = function() {
    return null;
  }, pe.cloneElement = function(v, Y, se) {
    if (v == null)
      throw Error(
        "The argument must be a React element, but you passed " + v + "."
      );
    var fe = K({}, v.props), xe = v.key;
    if (Y != null)
      for (je in Y.key !== void 0 && (xe = "" + Y.key), Y)
        !J.call(Y, je) || je === "key" || je === "__self" || je === "__source" || je === "ref" && Y.ref === void 0 || (fe[je] = Y[je]);
    var je = arguments.length - 2;
    if (je === 1) fe.children = se;
    else if (1 < je) {
      for (var Te = Array(je), ce = 0; ce < je; ce++)
        Te[ce] = arguments[ce + 2];
      fe.children = Te;
    }
    return ee(v.type, xe, fe);
  }, pe.createContext = function(v) {
    return v = {
      $$typeof: M,
      _currentValue: v,
      _currentValue2: v,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, v.Provider = v, v.Consumer = {
      $$typeof: p,
      _context: v
    }, v;
  }, pe.createElement = function(v, Y, se) {
    var fe, xe = {}, je = null;
    if (Y != null)
      for (fe in Y.key !== void 0 && (je = "" + Y.key), Y)
        J.call(Y, fe) && fe !== "key" && fe !== "__self" && fe !== "__source" && (xe[fe] = Y[fe]);
    var Te = arguments.length - 2;
    if (Te === 1) xe.children = se;
    else if (1 < Te) {
      for (var ce = Array(Te), Z = 0; Z < Te; Z++)
        ce[Z] = arguments[Z + 2];
      xe.children = ce;
    }
    if (v && v.defaultProps)
      for (fe in Te = v.defaultProps, Te)
        xe[fe] === void 0 && (xe[fe] = Te[fe]);
    return ee(v, je, xe);
  }, pe.createRef = function() {
    return { current: null };
  }, pe.forwardRef = function(v) {
    return { $$typeof: T, render: v };
  }, pe.isValidElement = W, pe.lazy = function(v) {
    return {
      $$typeof: z,
      _payload: { _status: -1, _result: v },
      _init: b
    };
  }, pe.memo = function(v, Y) {
    return {
      $$typeof: _,
      type: v,
      compare: Y === void 0 ? null : Y
    };
  }, pe.startTransition = oe, pe.unstable_useCacheRefresh = function() {
    return ue.H.useCacheRefresh();
  }, pe.use = function(v) {
    return ue.H.use(v);
  }, pe.useActionState = function(v, Y, se) {
    return ue.H.useActionState(v, Y, se);
  }, pe.useCallback = function(v, Y) {
    return ue.H.useCallback(v, Y);
  }, pe.useContext = function(v) {
    return ue.H.useContext(v);
  }, pe.useDebugValue = function() {
  }, pe.useDeferredValue = function(v, Y) {
    return ue.H.useDeferredValue(v, Y);
  }, pe.useEffect = function(v, Y) {
    return ue.H.useEffect(v, Y);
  }, pe.useEffectEvent = function(v) {
    return ue.H.useEffectEvent(v);
  }, pe.useId = function() {
    return ue.H.useId();
  }, pe.useImperativeHandle = function(v, Y, se) {
    return ue.H.useImperativeHandle(v, Y, se);
  }, pe.useInsertionEffect = function(v, Y) {
    return ue.H.useInsertionEffect(v, Y);
  }, pe.useLayoutEffect = function(v, Y) {
    return ue.H.useLayoutEffect(v, Y);
  }, pe.useMemo = function(v, Y) {
    return ue.H.useMemo(v, Y);
  }, pe.useOptimistic = function(v, Y) {
    return ue.H.useOptimistic(v, Y);
  }, pe.useReducer = function(v, Y, se) {
    return ue.H.useReducer(v, Y, se);
  }, pe.useRef = function(v) {
    return ue.H.useRef(v);
  }, pe.useState = function(v) {
    return ue.H.useState(v);
  }, pe.useSyncExternalStore = function(v, Y, se) {
    return ue.H.useSyncExternalStore(
      v,
      Y,
      se
    );
  }, pe.useTransition = function() {
    return ue.H.useTransition();
  }, pe.version = "19.3.1", pe;
}
var Ym;
function uo() {
  return Ym || (Ym = 1, Jr.exports = Lp()), Jr.exports;
}
var D = uo(), Fr = { exports: {} }, bi = {}, Wr = { exports: {} }, $r = {};
var qm;
function Bp() {
  return qm || (qm = 1, (function(c) {
    function f(U, X) {
      var V = U.length;
      U.push(X);
      e: for (; 0 < V; ) {
        var b = V - 1 >>> 1, q = U[b];
        if (0 < h(q, X))
          U[b] = X, U[V] = q, V = b;
        else break e;
      }
    }
    function d(U) {
      return U.length === 0 ? null : U[0];
    }
    function r(U) {
      if (U.length === 0) return null;
      var X = U[0], V = U.pop();
      if (V !== X) {
        U[0] = V;
        e: for (var b = 0, q = U.length, oe = q >>> 1; b < oe; ) {
          var ve = 2 * (b + 1) - 1, me = U[ve], v = ve + 1, Y = U[v];
          if (0 > h(me, V))
            v < q && 0 > h(Y, me) ? (U[b] = Y, U[v] = V, b = v) : (U[b] = me, U[ve] = V, b = ve);
          else if (v < q && 0 > h(Y, V))
            U[b] = Y, U[v] = V, b = v;
          else break e;
        }
      }
      return X;
    }
    function h(U, X) {
      var V = U.sortIndex - X.sortIndex;
      return V !== 0 ? V : U.id - X.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var p = performance;
      c.unstable_now = function() {
        return p.now();
      };
    } else {
      var M = Date, T = M.now();
      c.unstable_now = function() {
        return M.now() - T;
      };
    }
    var E = [], _ = [], z = 1, g = null, O = 3, H = !1, R = !1, G = !1, K = !1, x = typeof setTimeout == "function" ? setTimeout : null, ae = typeof clearTimeout == "function" ? clearTimeout : null, te = typeof setImmediate < "u" ? setImmediate : null;
    function ie(U) {
      for (var X = d(_); X !== null; ) {
        if (X.callback === null) r(_);
        else if (X.startTime <= U)
          r(_), X.sortIndex = X.expirationTime, f(E, X);
        else break;
        X = d(_);
      }
    }
    function de(U) {
      if (G = !1, ie(U), !R)
        if (d(E) !== null)
          R = !0, F || (F = !0, W());
        else {
          var X = d(_);
          X !== null && Q(de, X.startTime - U);
        }
    }
    var F = !1, $ = -1, ue = 5, J = -1;
    function ee() {
      return K ? !0 : !(c.unstable_now() - J < ue);
    }
    function k() {
      if (K = !1, F) {
        var U = c.unstable_now();
        J = U;
        var X = !0;
        try {
          e: {
            R = !1, G && (G = !1, ae($), $ = -1), H = !0;
            var V = O;
            try {
              t: {
                for (ie(U), g = d(E); g !== null && !(g.expirationTime > U && ee()); ) {
                  var b = g.callback;
                  if (typeof b == "function") {
                    g.callback = null, O = g.priorityLevel;
                    var q = b(
                      g.expirationTime <= U
                    );
                    if (U = c.unstable_now(), typeof q == "function") {
                      g.callback = q, ie(U), X = !0;
                      break t;
                    }
                    g === d(E) && r(E), ie(U);
                  } else r(E);
                  g = d(E);
                }
                if (g !== null) X = !0;
                else {
                  var oe = d(_);
                  oe !== null && Q(
                    de,
                    oe.startTime - U
                  ), X = !1;
                }
              }
              break e;
            } finally {
              g = null, O = V, H = !1;
            }
            X = void 0;
          }
        } finally {
          X ? W() : F = !1;
        }
      }
    }
    var W;
    if (typeof te == "function")
      W = function() {
        te(k);
      };
    else if (typeof MessageChannel < "u") {
      var le = new MessageChannel(), I = le.port2;
      le.port1.onmessage = k, W = function() {
        I.postMessage(null);
      };
    } else
      W = function() {
        x(k, 0);
      };
    function Q(U, X) {
      $ = x(function() {
        U(c.unstable_now());
      }, X);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(U) {
      U.callback = null;
    }, c.unstable_forceFrameRate = function(U) {
      0 > U || 125 < U ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ue = 0 < U ? Math.floor(1e3 / U) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return O;
    }, c.unstable_next = function(U) {
      switch (O) {
        case 1:
        case 2:
        case 3:
          var X = 3;
          break;
        default:
          X = O;
      }
      var V = O;
      O = X;
      try {
        return U();
      } finally {
        O = V;
      }
    }, c.unstable_requestPaint = function() {
      K = !0;
    }, c.unstable_runWithPriority = function(U, X) {
      switch (U) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          U = 3;
      }
      var V = O;
      O = U;
      try {
        return X();
      } finally {
        O = V;
      }
    }, c.unstable_scheduleCallback = function(U, X, V) {
      var b = c.unstable_now();
      switch (typeof V == "object" && V !== null ? (V = V.delay, V = typeof V == "number" && 0 < V ? b + V : b) : V = b, U) {
        case 1:
          var q = -1;
          break;
        case 2:
          q = 250;
          break;
        case 5:
          q = 1073741823;
          break;
        case 4:
          q = 1e4;
          break;
        default:
          q = 5e3;
      }
      return q = V + q, U = {
        id: z++,
        callback: X,
        priorityLevel: U,
        startTime: V,
        expirationTime: q,
        sortIndex: -1
      }, V > b ? (U.sortIndex = V, f(_, U), d(E) === null && U === d(_) && (G ? (ae($), $ = -1) : G = !0, Q(de, V - b))) : (U.sortIndex = q, f(E, U), R || H || (R = !0, F || (F = !0, W()))), U;
    }, c.unstable_shouldYield = ee, c.unstable_wrapCallback = function(U) {
      var X = O;
      return function() {
        var V = O;
        O = X;
        try {
          return U.apply(this, arguments);
        } finally {
          O = V;
        }
      };
    };
  })($r)), $r;
}
var Gm;
function Yp() {
  return Gm || (Gm = 1, Wr.exports = Bp()), Wr.exports;
}
var Ir = { exports: {} }, ct = {};
var Qm;
function qp() {
  if (Qm) return ct;
  Qm = 1;
  var c = uo();
  function f(z) {
    var g = "https://react.dev/errors/" + z;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var O = 2; O < arguments.length; O++)
        g += "&args[]=" + encodeURIComponent(arguments[O]);
    }
    return "Minified React error #" + z + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  }, h = /* @__PURE__ */ Symbol.for("react.portal"), p = /* @__PURE__ */ Symbol.for("react.recoverable"), M = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function T(z, g, O) {
    var H = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: h,
      key: H == null ? null : H === M ? M : "" + H,
      children: z,
      containerInfo: g,
      implementation: O
    };
  }
  var E = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function _(z, g) {
    if (z === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return ct.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, ct.browser = function(z) {
    return { $$typeof: p, _reason: z };
  }, ct.createPortal = function(z, g) {
    var O = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(f(299));
    return T(z, g, null, O);
  }, ct.flushSync = function(z) {
    var g = E.T, O = r.p;
    try {
      if (E.T = null, r.p = 2, z) return z();
    } finally {
      E.T = g, r.p = O, r.d.f();
    }
  }, ct.preconnect = function(z, g) {
    typeof z == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, r.d.C(z, g));
  }, ct.prefetchDNS = function(z) {
    typeof z == "string" && r.d.D(z);
  }, ct.preinit = function(z, g) {
    if (typeof z == "string" && g && typeof g.as == "string") {
      var O = g.as, H = _(O, g.crossOrigin), R = typeof g.integrity == "string" ? g.integrity : void 0, G = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      O === "style" ? r.d.S(
        z,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: H,
          integrity: R,
          fetchPriority: G
        }
      ) : O === "script" && r.d.X(z, {
        crossOrigin: H,
        integrity: R,
        fetchPriority: G,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, ct.preinitModule = function(z, g) {
    if (typeof z == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var O = _(
            g.as,
            g.crossOrigin
          );
          r.d.M(z, {
            crossOrigin: O,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
          });
        }
      } else g == null && r.d.M(z);
  }, ct.preload = function(z, g) {
    if (typeof z == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var O = g.as, H = _(O, g.crossOrigin);
      r.d.L(z, O, {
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
  }, ct.preloadModule = function(z, g) {
    if (typeof z == "string")
      if (g) {
        var O = _(g.as, g.crossOrigin);
        r.d.m(z, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: O,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
        });
      } else r.d.m(z);
  }, ct.requestFormReset = function(z) {
    r.d.r(z);
  }, ct.unstable_batchedUpdates = function(z, g) {
    return z(g);
  }, ct.useFormState = function(z, g, O) {
    return E.H.useFormState(z, g, O);
  }, ct.useFormStatus = function() {
    return E.H.useHostTransitionStatus();
  }, ct.version = "19.3.1", ct;
}
var Xm;
function fv() {
  if (Xm) return Ir.exports;
  Xm = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (f) {
        console.error(f);
      }
  }
  return c(), Ir.exports = qp(), Ir.exports;
}
var Vm;
function Gp() {
  if (Vm) return bi;
  Vm = 1;
  var c = Yp(), f = uo(), d = fv();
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
  function M(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function T(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function E(e) {
    if (p(e) !== e)
      throw Error(r(188));
  }
  function _(e) {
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
          if (i === l) return E(n), e;
          if (i === a) return E(n), t;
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
  function z(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = z(e), t !== null) return t;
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
  function O(e) {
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
  function R(e) {
    var t = [null, null], l = O(e);
    return l === null || G(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function G(e, t, l, a) {
    for (; l !== null; ) {
      if (l === t) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && G(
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
  function K(e) {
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
  var x = null, ae = null;
  function te(e, t, l) {
    return e === l ? !0 : e === t ? (x = e, !0) : !1;
  }
  function ie(e, t, l) {
    return e === l ? (ae = e, !1) : e === t ? (ae !== null && (x = e), !0) : !1;
  }
  function de(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function F(e, t, l) {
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
  var $ = Object.assign, ue = /* @__PURE__ */ Symbol.for("react.element"), J = /* @__PURE__ */ Symbol.for("react.transitional.element"), ee = /* @__PURE__ */ Symbol.for("react.portal"), k = /* @__PURE__ */ Symbol.for("react.fragment"), W = /* @__PURE__ */ Symbol.for("react.strict_mode"), le = /* @__PURE__ */ Symbol.for("react.profiler"), I = /* @__PURE__ */ Symbol.for("react.consumer"), Q = /* @__PURE__ */ Symbol.for("react.context"), U = /* @__PURE__ */ Symbol.for("react.forward_ref"), X = /* @__PURE__ */ Symbol.for("react.suspense"), V = /* @__PURE__ */ Symbol.for("react.suspense_list"), b = /* @__PURE__ */ Symbol.for("react.memo"), q = /* @__PURE__ */ Symbol.for("react.lazy"), oe = /* @__PURE__ */ Symbol.for("react.activity"), ve = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), me = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), v = /* @__PURE__ */ Symbol.for("react.view_transition"), Y = /* @__PURE__ */ Symbol.for("react.recoverable"), se = Symbol.iterator;
  function fe(e) {
    return e === null || typeof e != "object" ? null : (e = se && e[se] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var xe = /* @__PURE__ */ Symbol.for("react.client.reference");
  function je(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === xe ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case k:
        return "Fragment";
      case le:
        return "Profiler";
      case W:
        return "StrictMode";
      case X:
        return "Suspense";
      case V:
        return "SuspenseList";
      case oe:
        return "Activity";
      case v:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ee:
          return "Portal";
        case Q:
          return e.displayName || "Context";
        case I:
          return (e._context.displayName || "Context") + ".Consumer";
        case U:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case b:
          return t = e.displayName || null, t !== null ? t : je(e.type) || "Memo";
        case q:
          t = e._payload, e = e._init;
          try {
            return je(e(t));
          } catch {
          }
      }
    return null;
  }
  var Te = Array.isArray, ce = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Z = d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, De = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, St = [], Tl = -1;
  function rt(e) {
    return { current: e };
  }
  function tt(e) {
    0 > Tl || (e.current = St[Tl], St[Tl] = null, Tl--);
  }
  function Be(e, t) {
    Tl++, St[Tl] = e.current, e.current = t;
  }
  var Jt = rt(null), En = rt(null), Ml = rt(null), Oi = rt(null);
  function Ai(e, t) {
    switch (Be(Ml, t), Be(En, e), Be(Jt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Vh(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Vh(t), e = Zh(t, e);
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
    tt(Jt), Be(Jt, e);
  }
  function Ca() {
    tt(Jt), tt(En), tt(Ml);
  }
  function ds(e) {
    var t = e.memoizedState;
    t !== null && (pn._currentValue = t.memoizedState, Be(Oi, e)), t = Jt.current;
    var l = Zh(t, e.type);
    t !== l && (Be(En, e), Be(Jt, l));
  }
  function Ci(e) {
    En.current === e && (tt(Jt), tt(En)), Oi.current === e && (tt(Oi), pn._currentValue = De);
  }
  var hs, ro;
  function Ol(e) {
    if (hs === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        hs = t && t[1] || "", ro = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + hs + e + ro;
  }
  var ms = !1;
  function vs(e, t) {
    if (!e || ms) return "";
    ms = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var B = function() {
                throw Error();
              };
              if (Object.defineProperty(B.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(B, []);
                } catch (P) {
                  var S = P;
                }
                Reflect.construct(e, [], B);
              } else {
                try {
                  B.call();
                } catch (P) {
                  S = P;
                }
                B = !1;
                try {
                  var C = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), B = !0, new e();
                } finally {
                  B && (C !== void 0 ? Object.defineProperty(e.prototype, "props", C) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (P) {
                S = P;
              }
              (B = e()) && typeof B.catch == "function" && B.catch(function() {
              });
            }
          } catch (P) {
            if (P && S && typeof P.stack == "string")
              return [P.stack, S.stack];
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
`), N = o.split(`
`);
        for (n = a = 0; a < m.length && !m[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < N.length && !N[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === m.length || n === N.length)
          for (a = m.length - 1, n = N.length - 1; 1 <= a && 0 <= n && m[a] !== N[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (m[a] !== N[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || m[a] !== N[n]) {
                  var w = `
` + m[a].replace(" at new ", " at ");
                  return e.displayName && w.includes("<anonymous>") && (w = w.replace("<anonymous>", e.displayName)), w;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      ms = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? Ol(l) : "";
  }
  function Lv(e, t) {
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
        return vs(e.type, !1);
      case 11:
        return vs(e.type.render, !1);
      case 1:
        return vs(e.type, !0);
      case 31:
        return Ol("Activity");
      case 30:
        return Ol("ViewTransition");
      default:
        return "";
    }
  }
  function oo(e) {
    try {
      var t = "", l = null;
      do
        t += Lv(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var gs = Object.prototype.hasOwnProperty, ps = c.unstable_scheduleCallback, ys = c.unstable_cancelCallback, Bv = c.unstable_shouldYield, Yv = c.unstable_requestPaint, jt = c.unstable_now, qv = c.unstable_getCurrentPriorityLevel, fo = c.unstable_ImmediatePriority, ho = c.unstable_UserBlockingPriority, zi = c.unstable_NormalPriority, Gv = c.unstable_LowPriority, mo = c.unstable_IdlePriority, Qv = c.log, Xv = c.unstable_setDisableYieldValue, Tn = null, Nt = null;
  function Al(e) {
    if (typeof Qv == "function" && Xv(e), Nt && typeof Nt.setStrictMode == "function")
      try {
        Nt.setStrictMode(Tn, e);
      } catch {
      }
  }
  var Et = Math.clz32 ? Math.clz32 : kv, Vv = Math.log, Zv = Math.LN2;
  function kv(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Vv(e) / Zv | 0) | 0;
  }
  var wi = 256, Di = 262144, _i = 4194304;
  function la(e) {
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
  function Ri(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0, i = e.suspendedLanes, s = e.pingedLanes;
    e = e.warmLanes;
    var o = a & 134217727;
    return o !== 0 ? (a = o & ~i, a !== 0 ? n = la(a) : (s &= o, s !== 0 ? n = la(s) : l || (l = o & ~e, l !== 0 && (n = la(l))))) : (o = a & ~i, o !== 0 ? n = la(o) : s !== 0 ? n = la(s) : l || (l = a & ~e, l !== 0 && (n = la(l)))), n === 0 ? 0 : t !== 0 && t !== n && (t & i) === 0 && (i = n & -n, l = t & -t, i >= l || i === 32 && (l & 4194048) !== 0) ? t : n;
  }
  function Mn(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function vo(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var a = 31 - Et(l), n = 1 << a;
        t |= e[a], l &= ~n;
      }
    return t;
  }
  function Kv(e, t) {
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
  function go() {
    var e = _i;
    return _i <<= 1, (_i & 62914560) === 0 && (_i = 4194304), e;
  }
  function bs(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function On(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Jv(e, t, l, a, n, i) {
    var s = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var o = e.entanglements, m = e.expirationTimes, N = e.hiddenUpdates;
    for (l = s & ~l; 0 < l; ) {
      var w = 31 - Et(l), B = 1 << w;
      o[w] = 0, m[w] = -1;
      var S = N[w];
      if (S !== null)
        for (N[w] = null, w = 0; w < S.length; w++) {
          var C = S[w];
          C !== null && (C.lane &= -536870913);
        }
      l &= ~B;
    }
    a !== 0 && po(e, a, 0), i !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(s & ~t));
  }
  function po(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Et(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function yo(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - Et(l), n = 1 << a;
      n & t | e[a] & t && (e[a] |= t), l &= ~n;
    }
  }
  function bo(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : xs(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function xs(e) {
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
  function Ss(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function xo() {
    var e = Z.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Am(e.type));
  }
  function So(e, t) {
    var l = Z.p;
    try {
      return Z.p = e, t();
    } finally {
      Z.p = l;
    }
  }
  var cl = Math.random().toString(36).slice(2), lt = "__reactFiber$" + cl, vt = "__reactProps$" + cl, za = "__reactContainer$" + cl, jo = "__reactEvents$" + cl, Fv = "__reactListeners$" + cl, Wv = "__reactHandles$" + cl, No = "__reactResources$" + cl, An = "__reactMarker$" + cl, Ui = "__reactLoad$" + cl;
  function Hi(e) {
    delete e[lt], delete e[vt], delete e[Fv], delete e[Wv];
  }
  function aa(e) {
    var t;
    if (t = e[lt]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[za] || l[lt]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = cm(e); e !== null; ) {
            if (l = e[lt]) return l;
            e = cm(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function wa(e) {
    if (e = e[lt] || e[za]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Cn(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function Da(e) {
    var t = e[No];
    return t || (t = e[No] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function $e(e) {
    e[An] = !0;
  }
  function Eo(e) {
    e[Ui] = void 0;
  }
  var To = /* @__PURE__ */ new Set(), Mo = {};
  function na(e, t) {
    _a(e, t), _a(e + "Capture", t);
  }
  function _a(e, t) {
    for (Mo[e] = t, e = 0; e < t.length; e++)
      To.add(t[e]);
  }
  var $v = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Oo = {}, Ao = {};
  function Iv(e) {
    return gs.call(Ao, e) ? !0 : gs.call(Oo, e) ? !1 : $v.test(e) ? Ao[e] = !0 : (Oo[e] = !0, !1);
  }
  var Ce = !1;
  function Co() {
    var e = Ce;
    return Ce = !1, e;
  }
  function Li(e, t, l) {
    if (Iv(t))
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
  function Bi(e, t, l) {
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
  function zo(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Pv(e, t, l) {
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
  function js(e) {
    if (!e._valueTracker) {
      var t = zo(e) ? "checked" : "value";
      e._valueTracker = Pv(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function wo(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), a = "";
    return e && (a = zo(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== l ? (t.setValue(e), !0) : !1;
  }
  var e0 = /[\n"\\]/g;
  function _t(e) {
    return e.replace(
      e0,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ns(e, t, l, a, n, i, s, o) {
    e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), t != null ? s === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Tt(t)) : e.value !== "" + Tt(t) && (e.value = "" + Tt(t)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), t != null ? s === "number" && e.value == t ? Es(e, Tt(e.value)) : Es(e, Tt(t)) : l != null ? Es(e, Tt(l)) : a != null && e.removeAttribute("value"), n == null && i != null && (e.defaultChecked = !!i), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.name = "" + Tt(o) : e.removeAttribute("name");
  }
  function Do(e, t, l, a, n, i, s, o) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.type = i), t != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || t != null)) {
        js(e);
        return;
      }
      l = l != null ? "" + Tt(l) : "", t = t != null ? "" + Tt(t) : l, o || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = o ? e.checked : !!a, e.defaultChecked = !!a, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), js(e);
  }
  function Es(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Ra(e, t, l, a) {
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
  function _o(e, t, l) {
    if (t != null && (t = "" + Tt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Tt(l) : "";
  }
  function Ro(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(r(92));
        if (Te(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = Tt(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), js(e);
  }
  function Ua(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var t0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Uo(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || t0.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function Ho(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Ce = !0);
      for (var n in t)
        a = t[n], t.hasOwnProperty(n) && l[n] !== a && (Uo(e, n, a), Ce = !0);
    } else
      for (var i in t)
        t.hasOwnProperty(i) && Uo(e, i, t[i]);
  }
  function Ts(e) {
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
  var l0 = /* @__PURE__ */ new Map([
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
  ]), a0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Yi(e) {
    return a0.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Ft() {
  }
  var Ms = null;
  function Os(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ha = null, La = null;
  function Lo(e) {
    var t = wa(e);
    if (t && (e = t.stateNode)) {
      var l = e[vt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Ns(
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
              'input[name="' + _t(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[vt] || null;
                if (!n) throw Error(r(90));
                Ns(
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
              a = l[t], a.form === e.form && wo(a);
          }
          break e;
        case "textarea":
          _o(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && Ra(e, !!l.multiple, t, !1);
      }
    }
  }
  var As = !1;
  function Bo(e, t, l) {
    if (As) return e(t, l);
    As = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (As = !1, (Ha !== null || La !== null) && (Yu(), Ha && (t = Ha, e = La, La = Ha = null, Lo(t), e)))
        for (t = 0; t < e.length; t++) Lo(e[t]);
    }
  }
  function zn(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[vt] || null;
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
  var ol = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Cs = !1;
  if (ol)
    try {
      var wn = {};
      Object.defineProperty(wn, "passive", {
        get: function() {
          Cs = !0;
        }
      }), window.addEventListener("test", wn, wn), window.removeEventListener("test", wn, wn);
    } catch {
      Cs = !1;
    }
  var Cl = null, zs = null, qi = null;
  function Yo() {
    if (qi) return qi;
    var e, t = zs, l = t.length, a, n = "value" in Cl ? Cl.value : Cl.textContent, i = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++) ;
    var s = l - e;
    for (a = 1; a <= s && t[l - a] === n[i - a]; a++) ;
    return qi = n.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Gi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Qi() {
    return !0;
  }
  function qo() {
    return !1;
  }
  function ft(e) {
    function t(l, a, n, i, s) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = i, this.target = s, this.currentTarget = null;
      for (var o in e)
        e.hasOwnProperty(o) && (l = e[o], this[o] = l ? l(i) : i[o]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Qi : qo, this.isPropagationStopped = qo, this;
    }
    return $(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Qi);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Qi);
      },
      persist: function() {
      },
      isPersistent: Qi
    }), t;
  }
  var zl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Xi = ft(zl), Dn = $({}, zl, { view: 0, detail: 0 }), n0 = ft(Dn), ws, Ds, _n, Vi = $({}, Dn, {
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
    getModifierState: Rs,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== _n && (_n && e.type === "mousemove" ? (ws = e.screenX - _n.screenX, Ds = e.screenY - _n.screenY) : Ds = ws = 0, _n = e), ws);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Ds;
    }
  }), Go = ft(Vi), i0 = $({}, Vi, { dataTransfer: 0 }), u0 = ft(i0), s0 = $({}, Dn, { relatedTarget: 0 }), _s = ft(s0), c0 = $({}, zl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), r0 = ft(c0), o0 = $({}, zl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), f0 = ft(o0), d0 = $({}, zl, { data: 0 }), Qo = ft(d0), h0 = {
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
  }, m0 = {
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
  }, v0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function g0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = v0[e]) ? !!t[e] : !1;
  }
  function Rs() {
    return g0;
  }
  var p0 = $({}, Dn, {
    key: function(e) {
      if (e.key) {
        var t = h0[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Gi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? m0[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Rs,
    charCode: function(e) {
      return e.type === "keypress" ? Gi(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Gi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), y0 = ft(p0), b0 = $({}, Vi, {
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
  }), Xo = ft(b0), x0 = $({}, zl, { submitter: 0 }), S0 = ft(x0), j0 = $({}, Dn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Rs
  }), N0 = ft(j0), E0 = $({}, zl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), T0 = ft(E0), M0 = $({}, Vi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), O0 = ft(M0), A0 = $({}, zl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), C0 = ft(A0), z0 = [9, 13, 27, 32], Us = ol && "CompositionEvent" in window, Rn = null;
  ol && "documentMode" in document && (Rn = document.documentMode);
  var w0 = ol && "TextEvent" in window && !Rn, Vo = ol && (!Us || Rn && 8 < Rn && 11 >= Rn), Zo = " ", ko = !1;
  function Ko(e, t) {
    switch (e) {
      case "keyup":
        return z0.indexOf(t.keyCode) !== -1;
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
  function Jo(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Ba = !1;
  function D0(e, t) {
    switch (e) {
      case "compositionend":
        return Jo(t);
      case "keypress":
        return t.which !== 32 ? null : (ko = !0, Zo);
      case "textInput":
        return e = t.data, e === Zo && ko ? null : e;
      default:
        return null;
    }
  }
  function _0(e, t) {
    if (Ba)
      return e === "compositionend" || !Us && Ko(e, t) ? (e = Yo(), qi = zs = Cl = null, Ba = !1, e) : null;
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
        return Vo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var R0 = {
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
  function Fo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!R0[e.type] : t === "textarea";
  }
  function Wo(e, t, l, a) {
    Ha ? La ? La.push(a) : La = [a] : Ha = a, t = Zu(t, "onChange"), 0 < t.length && (l = new Xi(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var Un = null, Hn = null;
  function U0(e) {
    Bh(e, 0);
  }
  function Zi(e) {
    var t = Cn(e);
    if (wo(t)) return e;
  }
  function $o(e, t) {
    if (e === "change") return t;
  }
  var Io = !1;
  if (ol) {
    var Hs;
    if (ol) {
      var Ls = "oninput" in document;
      if (!Ls) {
        var Po = document.createElement("div");
        Po.setAttribute("oninput", "return;"), Ls = typeof Po.oninput == "function";
      }
      Hs = Ls;
    } else Hs = !1;
    Io = Hs && (!document.documentMode || 9 < document.documentMode);
  }
  function ef() {
    Un && (Un.detachEvent("onpropertychange", tf), Hn = Un = null);
  }
  function tf(e) {
    if (e.propertyName === "value" && Zi(Hn)) {
      var t = [];
      Wo(
        t,
        Hn,
        e,
        Os(e)
      ), Bo(U0, t);
    }
  }
  function H0(e, t, l) {
    e === "focusin" ? (ef(), Un = t, Hn = l, Un.attachEvent("onpropertychange", tf)) : e === "focusout" && ef();
  }
  function L0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Zi(Hn);
  }
  function B0(e, t) {
    if (e === "click") return Zi(t);
  }
  function Y0(e, t) {
    if (e === "input" || e === "change")
      return Zi(t);
  }
  function q0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Mt = typeof Object.is == "function" ? Object.is : q0;
  function Ln(e, t) {
    if (Mt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!gs.call(t, n) || !Mt(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function Bs(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function lf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function af(e, t) {
    var l = lf(e);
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
      l = lf(l);
    }
  }
  function nf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? nf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function uf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Bs(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = Bs(e.document);
    }
    return t;
  }
  function Ys(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var G0 = ol && "documentMode" in document && 11 >= document.documentMode, Ya = null, qs = null, Bn = null, Gs = !1;
  function sf(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Gs || Ya == null || Ya !== Bs(a) || (a = Ya, "selectionStart" in a && Ys(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Bn && Ln(Bn, a) || (Bn = a, a = Zu(qs, "onSelect"), 0 < a.length && (t = new Xi(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }), t.target = Ya)));
  }
  function ia(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var qa = {
    animationend: ia("Animation", "AnimationEnd"),
    animationiteration: ia("Animation", "AnimationIteration"),
    animationstart: ia("Animation", "AnimationStart"),
    transitionrun: ia("Transition", "TransitionRun"),
    transitionstart: ia("Transition", "TransitionStart"),
    transitioncancel: ia("Transition", "TransitionCancel"),
    transitionend: ia("Transition", "TransitionEnd")
  }, Qs = {}, cf = {};
  ol && (cf = document.createElement("div").style, "AnimationEvent" in window || (delete qa.animationend.animation, delete qa.animationiteration.animation, delete qa.animationstart.animation), "TransitionEvent" in window || delete qa.transitionend.transition);
  function ua(e) {
    if (Qs[e]) return Qs[e];
    if (!qa[e]) return e;
    var t = qa[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in cf)
        return Qs[e] = t[l];
    return e;
  }
  var rf = ua("animationend"), of = ua("animationiteration"), ff = ua("animationstart"), Q0 = ua("transitionrun"), X0 = ua("transitionstart"), V0 = ua("transitioncancel"), df = ua("transitionend"), hf = /* @__PURE__ */ new Map(), Xs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Xs.push("scrollEnd");
  function Qt(e, t) {
    hf.set(e, t), na(t, [e]);
  }
  var Z0 = 0;
  function fl(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = kt.identifierPrefix;
    var l = Z0++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function mf(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = sn;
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
    return e = mf(e), t = mf(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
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
  }, Rt = [], Ga = 0, Vs = 0;
  function Ki() {
    for (var e = Ga, t = Vs = Ga = 0; t < e; ) {
      var l = Rt[t];
      Rt[t++] = null;
      var a = Rt[t];
      Rt[t++] = null;
      var n = Rt[t];
      Rt[t++] = null;
      var i = Rt[t];
      if (Rt[t++] = null, a !== null && n !== null) {
        var s = a.pending;
        s === null ? n.next = n : (n.next = s.next, s.next = n), a.pending = n;
      }
      i !== 0 && vf(l, n, i);
    }
  }
  function Ji(e, t, l, a) {
    Rt[Ga++] = e, Rt[Ga++] = t, Rt[Ga++] = l, Rt[Ga++] = a, Vs |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Zs(e, t, l, a) {
    return Ji(e, t, l, a), Fi(e);
  }
  function sa(e, t) {
    return Ji(e, null, null, t), Fi(e);
  }
  function vf(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = e.return; i !== null; )
      i.childLanes |= l, a = i.alternate, a !== null && (a.childLanes |= l), i.tag === 22 && (e = i.stateNode, e === null || e._visibility & 1 || (n = !0)), e = i, i = i.return;
    return e.tag === 3 ? (i = e.stateNode, n && t !== null && (n = 31 - Et(l), e = i.hiddenUpdates, a = e[n], a === null ? e[n] = [t] : a.push(t), t.lane = l | 536870912), i) : null;
  }
  function Fi(e) {
    if (50 < ui)
      throw ui = 0, Bu = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Qa = {};
  function k0(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function gt(e, t, l, a) {
    return new k0(e, t, l, a);
  }
  function ks(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function hl(e, t) {
    var l = e.alternate;
    return l === null ? (l = gt(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 1206910976, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function gf(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Wi(e, t, l, a, n, i) {
    var s = 0;
    if (a = e, typeof a == "function") ks(a) && (s = 1);
    else if (typeof a == "string")
      s = xp(
        e,
        l,
        Jt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case oe:
          return e = gt(31, l, t, n), e.elementType = oe, e.lanes = i, e;
        case k:
          return ca(l.children, n, i, t);
        case W:
          s = 8, n |= 24;
          break;
        case le:
          return e = gt(12, l, t, n | 2), e.elementType = le, e.lanes = i, e;
        case X:
          return e = gt(13, l, t, n), e.elementType = X, e.lanes = i, e;
        case V:
          return e = gt(19, l, t, n), e.elementType = V, e.lanes = i, e;
        case ve:
        case v:
          return e = n | 32, e = gt(30, l, t, e), e.elementType = v, e.lanes = i, e.stateNode = {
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
              case U:
                s = 11;
                break e;
              case b:
                s = 14;
                break e;
              case q:
                s = 16, a = null;
                break e;
            }
          s = 29, l = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = gt(s, l, t, n), t.elementType = e, t.type = a, t.lanes = i, t;
  }
  function ca(e, t, l, a) {
    return e = gt(7, e, a, t), e.lanes = l, e;
  }
  function Ks(e, t, l) {
    return e = gt(6, e, null, t), e.lanes = l, e;
  }
  function pf(e) {
    var t = gt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Js(e, t, l) {
    return t = gt(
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
  var yf = /* @__PURE__ */ new WeakMap();
  function Ut(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = yf.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: oo(t)
      }, yf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: oo(t)
    };
  }
  var Xa = [], Va = 0, $i = null, Yn = 0, Ht = [], Lt = 0, wl = null, Wt = 1, $t = "";
  function ml(e, t) {
    Xa[Va++] = Yn, Xa[Va++] = $i, $i = e, Yn = t;
  }
  function bf(e, t, l) {
    Ht[Lt++] = Wt, Ht[Lt++] = $t, Ht[Lt++] = wl, wl = e;
    var a = Wt;
    e = $t;
    var n = 32 - Et(a) - 1;
    a &= ~(1 << n), l += 1;
    var i = 32 - Et(t) + n;
    if (30 < i) {
      var s = n - n % 5;
      i = (a & (1 << s) - 1).toString(32), a >>= s, n -= s, Wt = 1 << 32 - Et(t) + n | l << n | a, $t = i + e;
    } else
      Wt = 1 << i | l << n | a, $t = e;
  }
  function Ii(e) {
    e.return !== null && (ml(e, 1), bf(e, 1, 0));
  }
  function Fs(e) {
    for (; e === $i; )
      $i = Xa[--Va], Xa[Va] = null, Yn = Xa[--Va], Xa[Va] = null;
    for (; e === wl; )
      wl = Ht[--Lt], Ht[Lt] = null, $t = Ht[--Lt], Ht[Lt] = null, Wt = Ht[--Lt], Ht[Lt] = null;
  }
  function xf(e, t) {
    Ht[Lt++] = Wt, Ht[Lt++] = $t, Ht[Lt++] = wl, Wt = t.id, $t = t.overflow, wl = e;
  }
  var Ie = null, Ye = null, Se = !1, Dl = null, Bt = !1, Ws = Error(r(519));
  function _l(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw qn(Ut(t, e)), Ws;
  }
  function Sf(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[lt] = e, t[vt] = a, l) {
      case "dialog":
        Ee("cancel", t), Ee("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ee("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ci.length; l++)
          Ee(ci[l], t);
        break;
      case "source":
        Ee("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Ee("error", t), Ee("load", t);
        break;
      case "details":
        Ee("toggle", t);
        break;
      case "input":
        Ee("invalid", t), Do(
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
        Ee("invalid", t);
        break;
      case "textarea":
        Ee("invalid", t), Ro(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || Qh(t.textContent, l) ? (a.popover != null && (Ee("beforetoggle", t), Ee("toggle", t)), a.onScroll != null && Ee("scroll", t), a.onScrollEnd != null && Ee("scrollend", t), a.onClick != null && (t.onclick = Ft), t = !0) : t = !1, t || _l(e, !0);
  }
  function Pi(e) {
    for (Ie = e.return; Ie; )
      switch (Ie.tag) {
        case 5:
        case 31:
        case 13:
          Bt = !1;
          return;
        case 27:
        case 3:
          Bt = !0;
          return;
        default:
          Ie = Ie.return;
      }
  }
  function Za(e) {
    if (e !== Ie) return !1;
    if (!Se) return Pi(e), Se = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Mr(e.type, e.memoizedProps)), l = !l), l && Ye && _l(e), Pi(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Ye = sm(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Ye = sm(e);
    } else
      t === 27 ? (t = Ye, Fl(e.type) ? (e = Ur, Ur = null, Ye = e) : Ye = t) : Ye = Ie ? qt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ra() {
    Ye = Ie = null, Se = !1;
  }
  function $s() {
    var e = Dl;
    return e !== null && (bt === null ? bt = e : bt.push.apply(
      bt,
      e
    ), Dl = null), e;
  }
  function qn(e) {
    Dl === null ? Dl = [e] : Dl.push(e);
  }
  var Is = rt(null), oa = null, vl = null;
  function Rl(e, t, l) {
    Be(Is, t._currentValue), t._currentValue = l;
  }
  function gl(e) {
    e._currentValue = Is.current, tt(Is);
  }
  function eu(e, t, l) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function Ps(e, t, l, a) {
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
              i.lanes |= l, o = i.alternate, o !== null && (o.lanes |= l), eu(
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
        s.lanes |= l, i = s.alternate, i !== null && (i.lanes |= l), eu(s, l, e), s = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, s = n.alternate, s !== null && (s.lanes |= l), eu(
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
  function fa(e, t, l, a) {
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
          Mt(n.pendingProps.value, s.value) || (e !== null ? e.push(o) : e = [o]);
        }
      } else if (n === Oi.current) {
        if (s = n.alternate, s === null) throw Error(r(387));
        s.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(pn) : e = [pn]);
      }
      n = n.return;
    }
    return e !== null && Ps(
      t,
      e,
      l,
      a
    ), t.flags |= 262144, e !== null;
  }
  function tu(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Mt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function da(e) {
    oa = e, vl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function at(e) {
    return jf(oa, e);
  }
  function lu(e, t) {
    return oa === null && da(e), jf(e, t);
  }
  function jf(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, vl === null) {
      if (e === null) throw Error(r(308));
      vl = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else vl = vl.next = t;
    return l;
  }
  var K0 = typeof AbortController < "u" ? AbortController : function() {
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
  }, J0 = c.unstable_scheduleCallback, F0 = c.unstable_NormalPriority, ke = {
    $$typeof: Q,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function ec() {
    return {
      controller: new K0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Gn(e) {
    e.refCount--, e.refCount === 0 && J0(F0, function() {
      e.controller.abort();
    });
  }
  function Nf(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var Qn = null;
  function W0(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Xn = null, tc = 0, ha = 0, ka = null;
  function $0(e, t) {
    if (Xn === null) {
      var l = Xn = [];
      tc = 0, ha = pr(), ka = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return tc++, t.then(Ef, Ef), t;
  }
  function Ef() {
    if (--tc === 0 && (Qn = null, Xn !== null)) {
      ka !== null && (ka.status = "fulfilled");
      var e = Xn;
      Xn = null, ha = 0, ka = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function I0(e, t) {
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
  var Tf = ce.S;
  ce.S = function(e, t) {
    if (ph = jt(), typeof t == "object" && t !== null && typeof t.then == "function" && $0(e, t), Qn !== null)
      for (var l = fn; l !== null; )
        Nf(l, Qn), l = l.next;
    if (l = e.types, l !== null) {
      for (var a = fn; a !== null; )
        Nf(a, l), a = a.next;
      if (ha !== 0) {
        a = Qn, a === null && (a = Qn = []);
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.indexOf(i) === -1 && a.push(i);
        }
      }
    }
    Tf !== null && Tf(e, t);
  };
  var ma = rt(null);
  function lc() {
    var e = ma.current;
    return e !== null ? e : Le.pooledCache;
  }
  function au(e, t) {
    t === null ? Be(ma, ma.current) : Be(ma, t.pool);
  }
  function Mf() {
    var e = lc();
    return e === null ? null : { parent: ke._currentValue, pool: e };
  }
  var Ka = Error(r(460)), ac = Error(r(474)), nu = Error(r(542)), iu = { then: function() {
  } };
  function Of(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Af(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(Ft, Ft), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, zf(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Ft, Ft);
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
            throw e = t.reason, zf(e), e;
        }
        throw ga = t, Ka;
    }
  }
  function va(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (ga = l, Ka) : l;
    }
  }
  var ga = null;
  function Cf() {
    if (ga === null) throw Error(r(459));
    var e = ga;
    return ga = null, e;
  }
  function zf(e) {
    if (e === Ka || e === nu)
      throw Error(r(483));
  }
  var Ja = null, Vn = 0;
  function uu(e) {
    var t = Vn;
    return Vn += 1, Ja === null && (Ja = []), Af(Ja, e, t);
  }
  function Ul(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function su(e, t) {
    throw t.$$typeof === ue ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function wf(e) {
    function t(j, y) {
      if (e) {
        var A = j.deletions;
        A === null ? (j.deletions = [y], j.flags |= 16) : A.push(y);
      }
    }
    function l(j, y) {
      if (!e) return null;
      for (; y !== null; )
        t(j, y), y = y.sibling;
      return null;
    }
    function a(j) {
      for (var y = /* @__PURE__ */ new Map(); j !== null; )
        j.key === null ? y.set(j.index, j) : y.set(j.key, j), j = j.sibling;
      return y;
    }
    function n(j, y) {
      return j = hl(j, y), j.index = 0, j.sibling = null, j;
    }
    function i(j, y, A) {
      return j.index = A, e ? (A = j.alternate, A !== null ? (A = A.index, A < y ? (j.flags |= 2, y) : A) : (j.flags |= 134217730, y)) : (j.flags |= 1048576, y);
    }
    function s(j) {
      return e && j.alternate === null && (j.flags |= 134217730), j;
    }
    function o(j, y, A, L) {
      return y === null || y.tag !== 6 ? (y = Ks(A, j.mode, L), y.return = j, y) : (y = n(y, A), y.return = j, y);
    }
    function m(j, y, A, L) {
      var ne = A.type;
      return ne === k ? (j = w(
        j,
        y,
        A.props.children,
        L,
        A.key
      ), Ul(j, A), j) : y !== null && (y.elementType === ne || typeof ne == "object" && ne !== null && ne.$$typeof === q && va(ne) === y.type) ? (y = n(y, A.props), Ul(y, A), y.return = j, y) : (y = Wi(
        A.type,
        A.key,
        A.props,
        null,
        j.mode,
        L
      ), Ul(y, A), y.return = j, y);
    }
    function N(j, y, A, L) {
      return y === null || y.tag !== 4 || y.stateNode.containerInfo !== A.containerInfo || y.stateNode.implementation !== A.implementation ? (y = Js(A, j.mode, L), y.return = j, y) : (y = n(y, A.children || []), y.return = j, y);
    }
    function w(j, y, A, L, ne) {
      return y === null || y.tag !== 7 ? (y = ca(
        A,
        j.mode,
        L,
        ne
      ), y.return = j, y) : (y = n(y, A), y.return = j, y);
    }
    function B(j, y, A) {
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return y = Ks(
          "" + y,
          j.mode,
          A
        ), y.return = j, y;
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case J:
            return A = Wi(
              y.type,
              y.key,
              y.props,
              null,
              j.mode,
              A
            ), Ul(A, y), A.return = j, A;
          case ee:
            return y = Js(
              y,
              j.mode,
              A
            ), y.return = j, y;
          case q:
            return y = va(y), B(j, y, A);
        }
        if (Te(y) || fe(y))
          return y = ca(
            y,
            j.mode,
            A,
            null
          ), y.return = j, y;
        if (typeof y.then == "function")
          return B(j, uu(y), A);
        if (y.$$typeof === Q)
          return B(
            j,
            lu(j, y),
            A
          );
        su(j, y);
      }
      return null;
    }
    function S(j, y, A, L) {
      var ne = y !== null ? y.key : null;
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return ne !== null ? null : o(j, y, "" + A, L);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case J:
            return A.key === ne ? m(j, y, A, L) : null;
          case ee:
            return A.key === ne ? N(j, y, A, L) : null;
          case q:
            return A = va(A), S(j, y, A, L);
        }
        if (Te(A) || fe(A))
          return ne !== null ? null : w(j, y, A, L, null);
        if (typeof A.then == "function")
          return S(
            j,
            y,
            uu(A),
            L
          );
        if (A.$$typeof === Q)
          return S(
            j,
            y,
            lu(j, A),
            L
          );
        su(j, A);
      }
      return null;
    }
    function C(j, y, A, L, ne) {
      if (typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint")
        return j = j.get(A) || null, o(y, j, "" + L, ne);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case J:
            return j = j.get(
              L.key === null ? A : L.key
            ) || null, m(y, j, L, ne);
          case ee:
            return j = j.get(
              L.key === null ? A : L.key
            ) || null, N(y, j, L, ne);
          case q:
            return L = va(L), C(
              j,
              y,
              A,
              L,
              ne
            );
        }
        if (Te(L) || fe(L))
          return j = j.get(A) || null, w(y, j, L, ne, null);
        if (typeof L.then == "function")
          return C(
            j,
            y,
            A,
            uu(L),
            ne
          );
        if (L.$$typeof === Q)
          return C(
            j,
            y,
            A,
            lu(y, L),
            ne
          );
        su(y, L);
      }
      return null;
    }
    function P(j, y, A, L) {
      for (var ne = null, Oe = null, he = y, ge = y = 0, Fe = null; he !== null && ge < A.length; ge++) {
        he.index > ge ? (Fe = he, he = null) : Fe = he.sibling;
        var Ae = S(
          j,
          he,
          A[ge],
          L
        );
        if (Ae === null) {
          he === null && (he = Fe);
          break;
        }
        e && he && Ae.alternate === null && t(j, he), y = i(Ae, y, ge), Oe === null ? ne = Ae : Oe.sibling = Ae, Oe = Ae, he = Fe;
      }
      if (ge === A.length)
        return l(j, he), Se && ml(j, ge), ne;
      if (he === null) {
        for (; ge < A.length; ge++)
          he = B(j, A[ge], L), he !== null && (y = i(
            he,
            y,
            ge
          ), Oe === null ? ne = he : Oe.sibling = he, Oe = he);
        return Se && ml(j, ge), ne;
      }
      for (he = a(he); ge < A.length; ge++)
        Fe = C(
          he,
          j,
          ge,
          A[ge],
          L
        ), Fe !== null && (e && (Ae = Fe.alternate, Ae !== null && he.delete(Ae.key === null ? ge : Ae.key)), y = i(
          Fe,
          y,
          ge
        ), Oe === null ? ne = Fe : Oe.sibling = Fe, Oe = Fe);
      return e && he.forEach(function(ea) {
        return t(j, ea);
      }), Se && ml(j, ge), ne;
    }
    function re(j, y, A, L) {
      if (A == null) throw Error(r(151));
      for (var ne = null, Oe = null, he = y, ge = y = 0, Fe = null, Ae = A.next(); he !== null && !Ae.done; ge++, Ae = A.next()) {
        he.index > ge ? (Fe = he, he = null) : Fe = he.sibling;
        var ea = S(j, he, Ae.value, L);
        if (ea === null) {
          he === null && (he = Fe);
          break;
        }
        e && he && ea.alternate === null && t(j, he), y = i(ea, y, ge), Oe === null ? ne = ea : Oe.sibling = ea, Oe = ea, he = Fe;
      }
      if (Ae.done)
        return l(j, he), Se && ml(j, ge), ne;
      if (he === null) {
        for (; !Ae.done; ge++, Ae = A.next())
          Ae = B(j, Ae.value, L), Ae !== null && (y = i(Ae, y, ge), Oe === null ? ne = Ae : Oe.sibling = Ae, Oe = Ae);
        return Se && ml(j, ge), ne;
      }
      for (he = a(he); !Ae.done; ge++, Ae = A.next())
        Ae = C(he, j, ge, Ae.value, L), Ae !== null && (e && (Fe = Ae.alternate, Fe !== null && he.delete(
          Fe.key === null ? ge : Fe.key
        )), y = i(Ae, y, ge), Oe === null ? ne = Ae : Oe.sibling = Ae, Oe = Ae);
      return e && he.forEach(function(Dp) {
        return t(j, Dp);
      }), Se && ml(j, ge), ne;
    }
    function be(j, y, A, L) {
      if (typeof A == "object" && A !== null && A.type === k && A.key === null && A.props.ref === void 0 && (A = A.props.children), typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case J:
            e: {
              for (var ne = A.key; y !== null; ) {
                if (y.key === ne) {
                  if (ne = A.type, ne === k) {
                    if (y.tag === 7) {
                      l(
                        j,
                        y.sibling
                      ), L = n(
                        y,
                        A.props.children
                      ), Ul(L, A), L.return = j, j = L;
                      break e;
                    }
                  } else if (y.elementType === ne || typeof ne == "object" && ne !== null && ne.$$typeof === q && va(ne) === y.type) {
                    l(
                      j,
                      y.sibling
                    ), L = n(y, A.props), Ul(L, A), L.return = j, j = L;
                    break e;
                  }
                  l(j, y);
                  break;
                } else t(j, y);
                y = y.sibling;
              }
              A.type === k ? (L = ca(
                A.props.children,
                j.mode,
                L,
                A.key
              ), Ul(L, A), L.return = j, j = L) : (L = Wi(
                A.type,
                A.key,
                A.props,
                null,
                j.mode,
                L
              ), Ul(L, A), L.return = j, j = L);
            }
            return s(j);
          case ee:
            e: {
              for (ne = A.key; y !== null; ) {
                if (y.key === ne)
                  if (y.tag === 4 && y.stateNode.containerInfo === A.containerInfo && y.stateNode.implementation === A.implementation) {
                    l(
                      j,
                      y.sibling
                    ), L = n(y, A.children || []), L.return = j, j = L;
                    break e;
                  } else {
                    l(j, y);
                    break;
                  }
                else t(j, y);
                y = y.sibling;
              }
              L = Js(A, j.mode, L), L.return = j, j = L;
            }
            return s(j);
          case q:
            return A = va(A), be(
              j,
              y,
              A,
              L
            );
        }
        if (Te(A))
          return P(
            j,
            y,
            A,
            L
          );
        if (fe(A)) {
          if (ne = fe(A), typeof ne != "function") throw Error(r(150));
          return A = ne.call(A), re(
            j,
            y,
            A,
            L
          );
        }
        if (typeof A.then == "function")
          return be(
            j,
            y,
            uu(A),
            L
          );
        if (A.$$typeof === Q)
          return be(
            j,
            y,
            lu(j, A),
            L
          );
        su(j, A);
      }
      return typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint" ? (A = "" + A, y !== null && y.tag === 6 ? (l(j, y.sibling), L = n(y, A), L.return = j, j = L) : (l(j, y), L = Ks(A, j.mode, L), L.return = j, j = L), s(j)) : l(j, y);
    }
    return function(j, y, A, L) {
      try {
        Vn = 0;
        var ne = be(
          j,
          y,
          A,
          L
        );
        return Ja = null, ne;
      } catch (he) {
        if (he === Ka || he === nu) throw he;
        var Oe = gt(29, he, null, j.mode);
        return Oe.lanes = L, Oe.return = j, Oe;
      }
    };
  }
  var pa = wf(!0), Df = wf(!1), Hl = !1;
  function nc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function ic(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Ll(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Bl(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (ze & 2) !== 0) {
      var n = a.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), a.pending = t, t = Fi(e), vf(e, null, l), t;
    }
    return Ji(e, a, t, l), Fi(e);
  }
  function Zn(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, yo(e, l);
    }
  }
  function uc(e, t) {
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
  var sc = !1;
  function kn() {
    if (sc) {
      var e = ka;
      if (e !== null) throw e;
    }
  }
  function Kn(e, t, l, a) {
    sc = !1;
    var n = e.updateQueue;
    Hl = !1;
    var i = n.firstBaseUpdate, s = n.lastBaseUpdate, o = n.shared.pending;
    if (o !== null) {
      n.shared.pending = null;
      var m = o, N = m.next;
      m.next = null, s === null ? i = N : s.next = N, s = m;
      var w = e.alternate;
      w !== null && (w = w.updateQueue, o = w.lastBaseUpdate, o !== s && (o === null ? w.firstBaseUpdate = N : o.next = N, w.lastBaseUpdate = m));
    }
    if (i !== null) {
      var B = n.baseState;
      s = 0, w = N = m = null, o = i;
      do {
        var S = o.lane & -536870913, C = S !== o.lane;
        if (C ? (Me & S) === S : (a & S) === S) {
          S !== 0 && S === ha && (sc = !0), w !== null && (w = w.next = {
            lane: 0,
            tag: o.tag,
            payload: o.payload,
            callback: null,
            next: null
          });
          e: {
            var P = e, re = o;
            S = t;
            var be = l;
            switch (re.tag) {
              case 1:
                if (P = re.payload, typeof P == "function") {
                  B = P.call(be, B, S);
                  break e;
                }
                B = P;
                break e;
              case 3:
                P.flags = P.flags & -65537 | 128;
              case 0:
                if (P = re.payload, S = typeof P == "function" ? P.call(be, B, S) : P, S == null) break e;
                B = $({}, B, S);
                break e;
              case 2:
                Hl = !0;
            }
          }
          S = o.callback, S !== null && (e.flags |= 64, C && (e.flags |= 8192), C = n.callbacks, C === null ? n.callbacks = [S] : C.push(S));
        } else
          C = {
            lane: S,
            tag: o.tag,
            payload: o.payload,
            callback: o.callback,
            next: null
          }, w === null ? (N = w = C, m = B) : w = w.next = C, s |= S;
        if (o = o.next, o === null) {
          if (o = n.shared.pending, o === null)
            break;
          C = o, o = C.next, C.next = null, n.lastBaseUpdate = C, n.shared.pending = null;
        }
      } while (!0);
      w === null && (m = B), n.baseState = m, n.firstBaseUpdate = N, n.lastBaseUpdate = w, i === null && (n.shared.lanes = 0), Zl |= s, e.lanes = s, e.memoizedState = B;
    }
  }
  function _f(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function Rf(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        _f(l[e], t);
  }
  var Yl = rt(null), cu = rt(0);
  function Uf(e, t) {
    e = Sl, Be(cu, e), Be(Yl, t), Sl = e | t.baseLanes;
  }
  function cc() {
    Be(cu, Sl), Be(Yl, Yl.current);
  }
  function rc() {
    Sl = cu.current, tt(Yl), tt(cu);
  }
  var nt = rt(null), ot = null;
  function ql(e) {
    var t = e.alternate;
    Be(it, it.current & 1), Be(nt, e), ot === null && (t === null || Yl.current !== null || t.memoizedState !== null) && (ot = e);
  }
  function oc(e) {
    Be(it, it.current), Be(nt, e), ot === null && (ot = e);
  }
  function Hf(e) {
    e.tag === 22 ? (Be(it, it.current), Be(nt, e), ot === null && (ot = e)) : Gl();
  }
  function Gl() {
    Be(it, it.current), Be(nt, nt.current);
  }
  function Ot(e) {
    tt(nt), ot === e && (ot = null), tt(it);
  }
  var it = rt(0);
  function Jn(e, t) {
    Be(nt, nt.current), Be(it, t);
  }
  function fc(e) {
    tt(it), tt(nt), ot === e && (ot = null);
  }
  function ru(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || _r(l) || Rr(l)))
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
  var pl = 0, ye = null, He = null, Ke = null, ou = !1, Fa = !1, ya = !1, fu = 0, Fn = 0, Wa = null, P0 = 0;
  function Xe() {
    throw Error(r(321));
  }
  function dc(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Mt(e[l], t[l])) return !1;
    return !0;
  }
  function hc(e, t, l, a, n, i) {
    return pl = i, ye = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ce.H = e === null || e.memoizedState === null ? bd : xd, ya = !1, i = l(a, n), ya = !1, Fa && (i = Bf(
      t,
      l,
      a,
      n
    )), Lf(e), i;
  }
  function Lf(e) {
    ce.H = yu;
    var t = He !== null && He.next !== null;
    if (pl = 0, Ke = He = ye = null, ou = !1, Fn = 0, Wa = null, t) throw Error(r(300));
    e === null || Je || (e = e.dependencies, e !== null && tu(e) && (Je = !0));
  }
  function Bf(e, t, l, a) {
    ye = e;
    var n = 0;
    do {
      if (Fa && (Wa = null), Fn = 0, Fa = !1, 25 <= n) throw Error(r(301));
      if (n += 1, Ke = He = null, e.updateQueue != null) {
        var i = e.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      ce.H = sg, i = t(l, a);
    } while (Fa);
    return i;
  }
  function eg() {
    var e = ce.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Wn(t) : t, e = e.useState()[0], (He !== null ? He.memoizedState : null) !== e && (ye.flags |= 1024), t;
  }
  function mc() {
    var e = fu !== 0;
    return fu = 0, e;
  }
  function vc(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function gc(e) {
    if (ou) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      ou = !1;
    }
    pl = 0, Ke = He = ye = null, Fa = !1, Fn = fu = 0, Wa = null;
  }
  function dt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ke === null ? ye.memoizedState = Ke = e : Ke = Ke.next = e, Ke;
  }
  function Ze() {
    if (He === null) {
      var e = ye.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = He.next;
    var t = Ke === null ? ye.memoizedState : Ke.next;
    if (t !== null)
      Ke = t, He = e;
    else {
      if (e === null)
        throw ye.alternate === null ? Error(r(467)) : Error(r(310));
      He = e, e = {
        memoizedState: He.memoizedState,
        baseState: He.baseState,
        baseQueue: He.baseQueue,
        queue: He.queue,
        next: null
      }, Ke === null ? ye.memoizedState = Ke = e : Ke = Ke.next = e;
    }
    return Ke;
  }
  function du() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Wn(e) {
    var t = Fn;
    return Fn += 1, Wa === null && (Wa = []), e = Af(Wa, e, t), t = ye, (Ke === null ? t.memoizedState : Ke.next) === null && (t = t.alternate, ce.H = t === null || t.memoizedState === null ? bd : xd), e;
  }
  function hu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Wn(e);
      if (e.$$typeof === Y) return;
      if (e.$$typeof === Q) return at(e);
    }
    throw Error(r(438, String(e)));
  }
  function pc(e) {
    var t = null, l = ye.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var a = ye.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = du(), ye.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = me;
    return t.index++, l;
  }
  function yl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function mu(e) {
    var t = Ze();
    return yc(t, He, e);
  }
  function yc(e, t, l) {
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
      var o = s = null, m = null, N = t, w = !1;
      do {
        var B = N.lane & -536870913;
        if (B !== N.lane ? (Me & B) === B : (pl & B) === B) {
          var S = N.revertLane;
          if (S === 0)
            m !== null && (m = m.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }), B === ha && (w = !0);
          else if ((pl & S) === S) {
            N = N.next, S === ha && (w = !0);
            continue;
          } else
            B = {
              lane: 0,
              revertLane: N.revertLane,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }, m === null ? (o = m = B, s = i) : m = m.next = B, ye.lanes |= S, Zl |= S;
          B = N.action, ya && l(i, B), i = N.hasEagerState ? N.eagerState : l(i, B);
        } else
          S = {
            lane: B,
            revertLane: N.revertLane,
            gesture: N.gesture,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null
          }, m === null ? (o = m = S, s = i) : m = m.next = S, ye.lanes |= B, Zl |= B;
        N = N.next;
      } while (N !== null && N !== t);
      if (m === null ? s = i : m.next = o, !Mt(i, e.memoizedState) && (Je = !0, w && (l = ka, l !== null)))
        throw l;
      e.memoizedState = i, e.baseState = s, e.baseQueue = m, a.lastRenderedState = i;
    }
    return n === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function bc(e) {
    var t = Ze(), l = t.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, n = l.pending, i = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var s = n = n.next;
      do
        i = e(i, s.action), s = s.next;
      while (s !== n);
      Mt(i, t.memoizedState) || (Je = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), l.lastRenderedState = i;
    }
    return [i, a];
  }
  function Yf(e, t, l) {
    var a = ye, n = Ze(), i = Se;
    if (i) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = t();
    var s = !Mt(
      (He || n).memoizedState,
      l
    );
    if (s && (n.memoizedState = l, Je = !0), n = n.queue, jc(Qf.bind(null, a, n, e), [
      e
    ]), e = n.getSnapshot !== t || s || Ke !== null && (Ke.memoizedState.tag & 1) !== 0, $a(
      e ? 9 : 8,
      { destroy: void 0 },
      Gf.bind(null, a, n, l, t),
      null
    ), e) {
      if (a.flags |= 2048, Le === null) throw Error(r(349));
      i || (pl & 127) !== 0 || qf(a, t, l);
    }
    return l;
  }
  function qf(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = ye.updateQueue, t === null ? (t = du(), ye.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function Gf(e, t, l, a) {
    t.value = l, t.getSnapshot = a, Xf(t) && Vf(e);
  }
  function Qf(e, t, l) {
    return l(function() {
      Xf(t) && Vf(e);
    });
  }
  function Xf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Mt(e, l);
    } catch {
      return !0;
    }
  }
  function Vf(e) {
    var t = sa(e, 2);
    t !== null && xt(t, e, 2);
  }
  function xc(e) {
    var t = dt();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), ya) {
        Al(!0);
        try {
          l();
        } finally {
          Al(!1);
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
  function Zf(e, t, l, a) {
    return e.baseState = l, yc(
      e,
      He,
      typeof a == "function" ? a : yl
    );
  }
  function tg(e, t, l, a, n) {
    if (pu(e)) throw Error(r(485));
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
      ce.T !== null ? l(!0) : i.isTransition = !1, a(i), l = t.pending, l === null ? (i.next = t.pending = i, kf(t, i)) : (i.next = l.next, t.pending = l.next = i);
    }
  }
  function kf(e, t) {
    var l = t.action, a = t.payload, n = e.state;
    if (t.isTransition) {
      var i = ce.T, s = {};
      s.types = i !== null ? i.types : null, ce.T = s;
      try {
        var o = l(n, a), m = ce.S;
        m !== null && m(s, o), Kf(e, t, o);
      } catch (N) {
        Sc(e, t, N);
      } finally {
        i !== null && s.types !== null && (i.types = s.types), ce.T = i;
      }
    } else
      try {
        i = l(n, a), Kf(e, t, i);
      } catch (N) {
        Sc(e, t, N);
      }
  }
  function Kf(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Jf(e, t, a);
      },
      function(a) {
        return Sc(e, t, a);
      }
    ) : Jf(e, t, l);
  }
  function Jf(e, t, l) {
    t.status = "fulfilled", t.value = l, Ff(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, kf(e, l)));
  }
  function Sc(e, t, l) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = l, Ff(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Ff(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Wf(e, t) {
    return t;
  }
  function $f(e, t) {
    if (Se) {
      var l = Le.formState;
      if (l !== null) {
        e: {
          var a = ye;
          if (Se) {
            if (Ye) {
              t: {
                for (var n = Ye, i = Bt; n.nodeType !== 8; ) {
                  if (!i) {
                    n = null;
                    break t;
                  }
                  if (n = qt(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                i = n.data, n = i === "F!" || i === "F" ? n : null;
              }
              if (n) {
                Ye = qt(
                  n.nextSibling
                ), a = n.data === "F!";
                break e;
              }
            }
            _l(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return l = dt(), l.memoizedState = l.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Wf,
      lastRenderedState: t
    }, l.queue = a, l = gd.bind(
      null,
      ye,
      a
    ), a.dispatch = l, a = xc(!1), i = Oc.bind(
      null,
      ye,
      !1,
      a.queue
    ), a = dt(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = n, l = tg.bind(
      null,
      ye,
      n,
      i,
      l
    ), n.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function If(e) {
    var t = Ze();
    return Pf(t, He, e);
  }
  function Pf(e, t, l) {
    if (t = yc(
      e,
      t,
      Wf
    )[0], e = mu(yl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Wn(t);
      } catch (s) {
        throw s === Ka ? nu : s;
      }
    else a = t;
    t = Ze();
    var n = t.queue, i = n.dispatch;
    return l !== t.memoizedState && (ye.flags |= 2048, $a(
      9,
      { destroy: void 0 },
      lg.bind(null, n, l),
      null
    )), [a, i, e];
  }
  function lg(e, t) {
    e.action = t;
  }
  function ed(e) {
    var t = Ze(), l = He;
    if (l !== null)
      return Pf(t, l, e);
    Ze(), t = t.memoizedState, l = Ze();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function $a(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = ye.updateQueue, t === null && (t = du(), ye.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function td() {
    return Ze().memoizedState;
  }
  function vu(e, t, l, a) {
    var n = dt();
    ye.flags |= e, n.memoizedState = $a(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function gu(e, t, l, a) {
    var n = Ze();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    He !== null && a !== null && dc(a, He.memoizedState.deps) ? n.memoizedState = $a(t, i, l, a) : (ye.flags |= e, n.memoizedState = $a(
      1 | t,
      i,
      l,
      a
    ));
  }
  function ld(e, t) {
    vu(8390656, 8, e, t);
  }
  function jc(e, t) {
    gu(2048, 8, e, t);
  }
  function ag(e) {
    ye.flags |= 4;
    var t = ye.updateQueue;
    if (t === null)
      t = du(), ye.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function ad(e) {
    var t = Ze().memoizedState;
    return ag({ ref: t, nextImpl: e }), function() {
      if ((ze & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function nd(e, t) {
    return gu(4, 2, e, t);
  }
  function id(e, t) {
    return gu(4, 4, e, t);
  }
  function ud(e, t) {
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
  function sd(e, t, l) {
    l = l != null ? l.concat([e]) : null, gu(4, 4, ud.bind(null, t, e), l);
  }
  function Nc() {
  }
  function cd(e, t) {
    var l = Ze();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && dc(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function rd(e, t) {
    var l = Ze();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && dc(t, a[1]))
      return a[0];
    if (a = e(), ya) {
      Al(!0);
      try {
        e();
      } finally {
        Al(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function Ec(e, t, l) {
    return l === void 0 || (pl & 1073741824) !== 0 && (Me & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = bh(), ye.lanes |= e, Zl |= e, l);
  }
  function od(e, t, l, a) {
    return Mt(l, t) ? l : Yl.current !== null ? (e = Ec(e, l, a), Mt(e, t) || (Je = !0), e) : (pl & 106) === 0 || (pl & 1073741824) !== 0 && (Me & 261930) === 0 ? (Je = !0, e.memoizedState = l) : (e = bh(), ye.lanes |= e, Zl |= e, t);
  }
  function fd(e, t, l, a, n) {
    var i = Z.p;
    Z.p = i !== 0 && 8 > i ? i : 8;
    var s = ce.T, o = {};
    o.types = s !== null ? s.types : null, ce.T = o, Oc(e, !1, t, l);
    try {
      var m = n(), N = ce.S;
      if (N !== null && N(o, m), m !== null && typeof m == "object" && typeof m.then == "function") {
        var w = I0(
          m,
          a
        );
        $n(
          e,
          t,
          w,
          wt(e)
        );
      } else
        $n(
          e,
          t,
          a,
          wt(e)
        );
    } catch (B) {
      $n(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: B },
        wt()
      );
    } finally {
      Z.p = i, s !== null && o.types !== null && (s.types = o.types), ce.T = s;
    }
  }
  function ng() {
  }
  function Tc(e, t, l, a) {
    if (e.tag !== 5) throw Error(r(476));
    var n = dd(e).queue;
    fd(
      e,
      n,
      t,
      De,
      l === null ? ng : function() {
        return hd(e), l(a);
      }
    );
  }
  function dd(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: De,
      baseState: De,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: yl,
        lastRenderedState: De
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
  function hd(e) {
    var t = dd(e);
    t.next === null && (t = e.alternate.memoizedState), $n(
      e,
      t.next.queue,
      {},
      wt()
    );
  }
  function Mc() {
    return at(pn);
  }
  function md() {
    return Ze().memoizedState;
  }
  function vd() {
    return Ze().memoizedState;
  }
  function ig(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = wt();
          e = Ll(l);
          var a = Bl(t, e, l);
          a !== null && (xt(a, t, l), Zn(a, t, l)), t = { cache: ec() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function ug(e, t, l) {
    var a = wt();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, pu(e) ? pd(t, l) : (l = Zs(e, t, l, a), l !== null && (xt(l, e, a), yd(l, t, a)));
  }
  function gd(e, t, l) {
    var a = wt();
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
    if (pu(e)) pd(t, n);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null))
        try {
          var s = t.lastRenderedState, o = i(s, l);
          if (n.hasEagerState = !0, n.eagerState = o, Mt(o, s))
            return Ji(e, t, n, 0), Le === null && Ki(), !1;
        } catch {
        }
      if (l = Zs(e, t, n, a), l !== null)
        return xt(l, e, a), yd(l, t, a), !0;
    }
    return !1;
  }
  function Oc(e, t, l, a) {
    if (a = {
      lane: 2,
      revertLane: pr(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, pu(e)) {
      if (t) throw Error(r(479));
    } else
      t = Zs(
        e,
        l,
        a,
        2
      ), t !== null && xt(t, e, 2);
  }
  function pu(e) {
    var t = e.alternate;
    return e === ye || t !== null && t === ye;
  }
  function pd(e, t) {
    Fa = ou = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function yd(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, yo(e, l);
    }
  }
  var yu = {
    readContext: at,
    use: hu,
    useCallback: Xe,
    useContext: Xe,
    useEffect: Xe,
    useImperativeHandle: Xe,
    useLayoutEffect: Xe,
    useInsertionEffect: Xe,
    useMemo: Xe,
    useReducer: Xe,
    useRef: Xe,
    useState: Xe,
    useDebugValue: Xe,
    useDeferredValue: Xe,
    useTransition: Xe,
    useSyncExternalStore: Xe,
    useId: Xe,
    useHostTransitionStatus: Xe,
    useFormState: Xe,
    useActionState: Xe,
    useOptimistic: Xe,
    useMemoCache: Xe,
    useCacheRefresh: Xe,
    useEffectEvent: Xe
  }, bd = {
    readContext: at,
    use: hu,
    useCallback: function(e, t) {
      return dt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: at,
    useEffect: ld,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, vu(
        4194308,
        4,
        ud.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return vu(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      vu(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = dt();
      t = t === void 0 ? null : t;
      var a = e();
      if (ya) {
        Al(!0);
        try {
          e();
        } finally {
          Al(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = dt();
      if (l !== void 0) {
        var n = l(t);
        if (ya) {
          Al(!0);
          try {
            l(t);
          } finally {
            Al(!1);
          }
        }
      } else n = t;
      return a.memoizedState = a.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, a.queue = e, e = e.dispatch = ug.bind(
        null,
        ye,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = dt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = xc(e);
      var t = e.queue, l = gd.bind(null, ye, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: Nc,
    useDeferredValue: function(e, t) {
      var l = dt();
      return Ec(l, e, t);
    },
    useTransition: function() {
      var e = xc(!1);
      return e = fd.bind(
        null,
        ye,
        e.queue,
        !0,
        !1
      ), dt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = ye, n = dt();
      if (Se) {
        if (l === void 0)
          throw Error(r(407));
        l = l();
      } else {
        if (l = t(), Le === null)
          throw Error(r(349));
        (Me & 127) !== 0 || qf(a, t, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: t };
      return n.queue = i, ld(Qf.bind(null, a, i, e), [
        e
      ]), a.flags |= 2048, $a(
        9,
        { destroy: void 0 },
        Gf.bind(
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
      var e = dt(), t = Le.identifierPrefix;
      if (Se) {
        var l = $t, a = Wt;
        l = (a & ~(1 << 32 - Et(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = fu++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = P0++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Mc,
    useFormState: $f,
    useActionState: $f,
    useOptimistic: function(e) {
      var t = dt();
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
        ye,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: pc,
    useCacheRefresh: function() {
      return dt().memoizedState = ig.bind(
        null,
        ye
      );
    },
    useEffectEvent: function(e) {
      var t = dt(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((ze & 2) !== 0)
          throw Error(r(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, xd = {
    readContext: at,
    use: hu,
    useCallback: cd,
    useContext: at,
    useEffect: jc,
    useImperativeHandle: sd,
    useInsertionEffect: nd,
    useLayoutEffect: id,
    useMemo: rd,
    useReducer: mu,
    useRef: td,
    useState: function() {
      return mu(yl);
    },
    useDebugValue: Nc,
    useDeferredValue: function(e, t) {
      var l = Ze();
      return od(
        l,
        He.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = mu(yl)[0], t = Ze().memoizedState;
      return [
        typeof e == "boolean" ? e : Wn(e),
        t
      ];
    },
    useSyncExternalStore: Yf,
    useId: md,
    useHostTransitionStatus: Mc,
    useFormState: If,
    useActionState: If,
    useOptimistic: function(e, t) {
      var l = Ze();
      return Zf(l, He, e, t);
    },
    useMemoCache: pc,
    useCacheRefresh: vd,
    useEffectEvent: ad
  }, sg = {
    readContext: at,
    use: hu,
    useCallback: cd,
    useContext: at,
    useEffect: jc,
    useImperativeHandle: sd,
    useInsertionEffect: nd,
    useLayoutEffect: id,
    useMemo: rd,
    useReducer: bc,
    useRef: td,
    useState: function() {
      return bc(yl);
    },
    useDebugValue: Nc,
    useDeferredValue: function(e, t) {
      var l = Ze();
      return He === null ? Ec(l, e, t) : od(
        l,
        He.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = bc(yl)[0], t = Ze().memoizedState;
      return [
        typeof e == "boolean" ? e : Wn(e),
        t
      ];
    },
    useSyncExternalStore: Yf,
    useId: md,
    useHostTransitionStatus: Mc,
    useFormState: ed,
    useActionState: ed,
    useOptimistic: function(e, t) {
      var l = Ze();
      return He !== null ? Zf(l, He, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: pc,
    useCacheRefresh: vd,
    useEffectEvent: ad
  };
  function Ac(e, t, l, a) {
    t = e.memoizedState, l = l(a, t), l = l == null ? t : $({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Cc = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var a = wt(), n = Ll(a);
      n.payload = t, l != null && (n.callback = l), t = Bl(e, n, a), t !== null && (xt(t, e, a), Zn(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = wt(), n = Ll(a);
      n.tag = 1, n.payload = t, l != null && (n.callback = l), t = Bl(e, n, a), t !== null && (xt(t, e, a), Zn(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = wt(), a = Ll(l);
      a.tag = 2, t != null && (a.callback = t), t = Bl(e, a, l), t !== null && (xt(t, e, l), Zn(t, e, l));
    }
  };
  function Sd(e, t, l, a, n, i, s) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, i, s) : t.prototype && t.prototype.isPureReactComponent ? !Ln(l, a) || !Ln(n, i) : !0;
  }
  function jd(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && Cc.enqueueReplaceState(t, t.state, null);
  }
  function ba(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t)
        a !== "ref" && (l[a] = t[a]);
    }
    if (e = e.defaultProps) {
      l === t && (l = $({}, l));
      for (var n in e)
        l[n] === void 0 && (l[n] = e[n]);
    }
    return l;
  }
  function Nd(e) {
    ki(e);
  }
  function Ed(e) {
    console.error(e);
  }
  function Td(e) {
    ki(e);
  }
  function bu(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Md(e, t, l) {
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
  function zc(e, t, l) {
    return l = Ll(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      bu(e, t);
    }, l;
  }
  function Od(e) {
    return e = Ll(e), e.tag = 3, e;
  }
  function Ad(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      e.payload = function() {
        return n(i);
      }, e.callback = function() {
        Md(t, l, a);
      };
    }
    var s = l.stateNode;
    s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
      Md(t, l, a), typeof n != "function" && (kl === null ? kl = /* @__PURE__ */ new Set([this]) : kl.add(this));
      var o = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: o !== null ? o : ""
      });
    });
  }
  function cg(e, t, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && fa(
        t,
        l,
        n,
        !0
      ), l = nt.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return ot === null ? qu() : l.alternate === null && Ve === 0 && (Ve = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === iu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), mr(e, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === iu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), mr(e, a, n)), !1;
        }
        throw Error(r(435, l.tag));
      }
      return mr(e, a, n), qu(), !1;
    }
    if (Se)
      return t = nt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== Ws && (e = Error(r(422), { cause: a }), qn(Ut(e, l)))) : (a !== Ws && (t = Error(r(423), {
        cause: a
      }), qn(
        Ut(t, l)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, a = Ut(a, l), n = zc(
        e.stateNode,
        a,
        n
      ), uc(e, n), Ve !== 4 && (Ve = 2)), !1;
    var i = Error(r(520), { cause: a });
    if (i = Ut(i, l), ii === null ? ii = [i] : ii.push(i), Ve !== 4 && (Ve = 2), t === null) return !0;
    a = Ut(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = n & -n, l.lanes |= e, e = zc(l.stateNode, a, e), uc(l, e), !1;
        case 1:
          if (t = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (kl === null || !kl.has(i))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = Od(n), Ad(
              n,
              e,
              l,
              a
            ), uc(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var wc = Error(r(461)), Je = !1;
  function We(e, t, l, a) {
    t.child = e === null ? Df(t, null, l, a) : pa(
      t,
      e.child,
      l,
      a
    );
  }
  function Cd(e, t, l, a, n) {
    l = l.render;
    var i = t.ref;
    if ("ref" in a) {
      var s = {};
      for (var o in a)
        o !== "ref" && (s[o] = a[o]);
    } else s = a;
    return da(t), a = hc(
      e,
      t,
      l,
      s,
      i,
      n
    ), o = mc(), e !== null && !Je ? (vc(e, t, n), bl(e, t, n)) : (Se && o && Ii(t), t.flags |= 1, We(e, t, a, n), t.child);
  }
  function zd(e, t, l, a, n) {
    if (e === null) {
      var i = l.type;
      return typeof i == "function" && !ks(i) && i.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = i, wd(
        e,
        t,
        i,
        a,
        n
      )) : (e = Wi(
        l.type,
        null,
        a,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, !Yc(e, n)) {
      var s = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Ln, l(s, a) && e.ref === t.ref)
        return bl(e, t, n);
    }
    return t.flags |= 1, e = hl(i, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function wd(e, t, l, a, n) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (Ln(i, a) && e.ref === t.ref)
        if (Je = !1, t.pendingProps = a = i, Yc(e, n))
          (e.flags & 131072) !== 0 && (Je = !0);
        else
          return t.lanes = e.lanes, bl(e, t, n);
    }
    return Dc(
      e,
      t,
      l,
      a,
      n
    );
  }
  function Dd(e, t, l, a) {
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
        return _d(
          e,
          t,
          i,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && au(
          t,
          i !== null ? i.cachePool : null
        ), i !== null ? Uf(t, i) : cc(), Hf(t);
      else
        return a = t.lanes = 536870912, _d(
          e,
          t,
          i !== null ? i.baseLanes | l : l,
          l,
          a
        );
    } else
      i !== null ? (au(t, i.cachePool), Uf(t, i), Gl(), t.memoizedState = null) : (e !== null && au(t, null), cc(), Gl());
    return We(e, t, n, l), t.child;
  }
  function In(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function _d(e, t, l, a, n) {
    var i = lc();
    return i = i === null ? null : { parent: ke._currentValue, pool: i }, t.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, e !== null && au(t, null), cc(), Hf(t), e !== null && fa(e, t, a, !0), t.childLanes = n, null;
  }
  function xu(e, t) {
    return t = Su(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Rd(e, t, l) {
    return pa(t, e.child, null, l), e = xu(t, t.pendingProps), e.flags |= 2, Ot(t), t.memoizedState = null, e;
  }
  function rg(e, t, l) {
    var a = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Se) {
        if (a.mode === "hidden")
          return e = xu(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, In(null, e);
        if (oc(t), (e = Ye) ? (e = um(
          e,
          Bt
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: wl !== null ? { id: Wt, overflow: $t } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = pf(e), l.return = t, t.child = l, Ie = t, Ye = null)) : e = null, e === null) throw _l(t);
        return t.lanes = 536870912, null;
      }
      return xu(t, a);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var s = i.dehydrated;
      if (oc(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = Rd(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (Je || fa(e, t, l, !1), n = (l & e.childLanes) !== 0, Je || n) {
        if (Yl.current === null) {
          if (a = Le, a !== null && (s = bo(a, l), s !== 0 && s !== i.retryLane))
            throw i.retryLane = s, sa(e, s), xt(a, e, s), wc;
          qu();
        }
        t = Rd(
          e,
          t,
          l
        );
      } else
        e = i.treeContext, Ye = qt(s.nextSibling), Ie = t, Se = !0, Dl = null, Bt = !1, e !== null && xf(t, e), t = xu(t, a), t.flags |= 134221824;
      return t;
    }
    return e = hl(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Ia(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(r(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Dc(e, t, l, a, n) {
    return da(t), l = hc(
      e,
      t,
      l,
      a,
      void 0,
      n
    ), a = mc(), e !== null && !Je ? (vc(e, t, n), bl(e, t, n)) : (Se && a && Ii(t), t.flags |= 1, We(e, t, l, n), t.child);
  }
  function Ud(e, t, l, a, n, i) {
    return da(t), t.updateQueue = null, l = Bf(
      t,
      a,
      l,
      n
    ), Lf(e), a = mc(), e !== null && !Je ? (vc(e, t, i), bl(e, t, i)) : (Se && a && Ii(t), t.flags |= 1, We(e, t, l, i), t.child);
  }
  function Hd(e, t, l, a, n) {
    if (da(t), t.stateNode === null) {
      var i = Qa, s = l.contextType;
      typeof s == "object" && s !== null && (i = at(s)), i = new l(a, i), t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Cc, t.stateNode = i, i._reactInternals = t, i = t.stateNode, i.props = a, i.state = t.memoizedState, i.refs = {}, nc(t), s = l.contextType, i.context = typeof s == "object" && s !== null ? at(s) : Qa, i.state = t.memoizedState, s = l.getDerivedStateFromProps, typeof s == "function" && (Ac(
        t,
        l,
        s,
        a
      ), i.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (s = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), s !== i.state && Cc.enqueueReplaceState(i, i.state, null), Kn(t, a, i, n), kn(), i.state = t.memoizedState), typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      i = t.stateNode;
      var o = t.memoizedProps, m = ba(l, o);
      i.props = m;
      var N = i.context, w = l.contextType;
      s = Qa, typeof w == "object" && w !== null && (s = at(w));
      var B = l.getDerivedStateFromProps;
      w = typeof B == "function" || typeof i.getSnapshotBeforeUpdate == "function", o = t.pendingProps !== o, w || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (o || N !== s) && jd(
        t,
        i,
        a,
        s
      ), Hl = !1;
      var S = t.memoizedState;
      i.state = S, Kn(t, a, i, n), kn(), N = t.memoizedState, o || S !== N || Hl ? (typeof B == "function" && (Ac(
        t,
        l,
        B,
        a
      ), N = t.memoizedState), (m = Hl || Sd(
        t,
        l,
        m,
        a,
        S,
        N,
        s
      )) ? (w || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = N), i.props = a, i.state = N, i.context = s, a = m) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      i = t.stateNode, ic(e, t), s = t.memoizedProps, w = ba(l, s), i.props = w, B = t.pendingProps, S = i.context, N = l.contextType, m = Qa, typeof N == "object" && N !== null && (m = at(N)), o = l.getDerivedStateFromProps, (N = typeof o == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== B || S !== m) && jd(
        t,
        i,
        a,
        m
      ), Hl = !1, S = t.memoizedState, i.state = S, Kn(t, a, i, n), kn();
      var C = t.memoizedState;
      s !== B || S !== C || Hl || e !== null && e.dependencies !== null && tu(e.dependencies) ? (typeof o == "function" && (Ac(
        t,
        l,
        o,
        a
      ), C = t.memoizedState), (w = Hl || Sd(
        t,
        l,
        w,
        a,
        S,
        C,
        m
      ) || e !== null && e.dependencies !== null && tu(e.dependencies)) ? (N || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, C, m), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        C,
        m
      )), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && S === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && S === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = C), i.props = a, i.state = C, i.context = m, a = w) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && S === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && S === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return i = a, Ia(e, t), a = (t.flags & 128) !== 0, i || a ? (i = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : i.render(), t.flags |= 1, e !== null && a ? (t.child = pa(
      t,
      e.child,
      null,
      n
    ), t.child = pa(
      t,
      null,
      l,
      n
    )) : We(e, t, l, n), t.memoizedState = i.state, e = t.child) : e = bl(
      e,
      t,
      n
    ), e;
  }
  function Ld(e, t, l, a) {
    return ra(), t.flags |= 256, We(e, t, l, a), t.child;
  }
  var _c = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Rc(e) {
    return { baseLanes: e, cachePool: Mf() };
  }
  function Uc(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= zt), e;
  }
  function Bd(e, t, l) {
    var a = t.pendingProps, n = !1, i = (t.flags & 128) !== 0, s;
    if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (it.current & 2) !== 0), s && (n = !0, t.flags &= -129), s = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Se) {
        if (n ? ql(t) : Gl(), (e = Ye) ? (e = um(
          e,
          Bt
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: wl !== null ? { id: Wt, overflow: $t } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = pf(e), l.return = t, t.child = l, Ie = t, Ye = null)) : e = null, e === null) throw _l(t);
        return Rr(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return i = a.children, a = a.fallback, n ? (Gl(), n = t.mode, i = Su(
        { mode: "hidden", children: i },
        n
      ), a = ca(
        a,
        n,
        l,
        null
      ), i.return = t, a.return = t, i.sibling = a, t.child = i, a = t.child, a.memoizedState = Rc(l), a.childLanes = Uc(
        e,
        s,
        l
      ), t.memoizedState = _c, In(null, a)) : (ql(t), Hc(t, i));
    }
    var o = e.memoizedState;
    if (o !== null) {
      var m = o.dehydrated;
      if (m !== null)
        return og(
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
    return n ? (Gl(), n = a.fallback, i = t.mode, o = e.child, m = o.sibling, a = hl(o, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = o.subtreeFlags & 1206910976, m !== null ? n = hl(m, n) : (n = ca(
      n,
      i,
      l,
      null
    ), n.flags |= 2), n.return = t, a.return = t, a.sibling = n, t.child = a, In(null, a), a = t.child, n = e.child.memoizedState, n === null ? n = Rc(l) : (i = n.cachePool, i !== null ? (o = ke._currentValue, i = i.parent !== o ? { parent: o, pool: o } : i) : i = Mf(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: i
    }), a.memoizedState = n, a.childLanes = Uc(
      e,
      s,
      l
    ), t.memoizedState = _c, In(e.child, a)) : (ql(t), l = e.child, e = l.sibling, l = hl(l, {
      mode: "visible",
      children: a.children
    }), l.return = t, l.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function Hc(e, t) {
    return t = Su(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Su(e, t) {
    return e = gt(22, e, null, t), e.lanes = 0, e;
  }
  function ju(e, t, l) {
    return pa(t, e.child, null, l), e = Hc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function og(e, t, l, a, n, i, s, o) {
    if (l)
      return t.flags & 256 ? (ql(t), t.flags &= -257, ju(
        e,
        t,
        o
      )) : t.memoizedState !== null ? (Gl(), t.child = e.child, t.flags |= 128, null) : (Gl(), i = n.fallback, s = t.mode, n = Su(
        { mode: "visible", children: n.children },
        s
      ), i = ca(
        i,
        s,
        o,
        null
      ), i.flags |= 2, n.return = t, i.return = t, n.sibling = i, t.child = n, pa(t, e.child, null, o), n = t.child, n.memoizedState = Rc(o), n.childLanes = Uc(
        e,
        a,
        o
      ), t.memoizedState = _c, In(null, n));
    if (ql(t), Rr(i)) {
      if (a = i.nextSibling && i.nextSibling.dataset, a) var m = a.dgst;
      return a = m, a !== "" && (n = Error(r(419)), n.stack = "", n.digest = a, qn({ value: n, source: null, stack: null })), ju(
        e,
        t,
        o
      );
    }
    if (Je || fa(e, t, o, !1), a = (o & e.childLanes) !== 0, Je || a) {
      if (Yl.current !== null)
        return ju(
          e,
          t,
          o
        );
      if (a = Le, a !== null && (n = bo(
        a,
        o
      ), n !== 0 && n !== s.retryLane))
        throw s.retryLane = n, sa(e, n), xt(a, e, n), wc;
      return _r(i) || qu(), ju(
        e,
        t,
        o
      );
    }
    return _r(i) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, Ye = qt(i.nextSibling), Ie = t, Se = !0, Dl = null, Bt = !1, e !== null && xf(t, e), t = Hc(
      t,
      n.children
    ), t.flags |= 134221824, t);
  }
  function Yd(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), eu(e.return, t, l);
  }
  function qd(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && ru(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Nu(e, t, l, a, n, i) {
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
  function Lc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function Bc(e, t, l) {
    var a = t.pendingProps, n = a.revealOrder, i = a.tail;
    a = a.children;
    var s = it.current;
    if (t.flags & 128)
      return Jn(t, s), null;
    var o = (s & 2) !== 0;
    if (o ? (s = s & 1 | 2, t.flags |= 128) : s &= 1, Jn(t, s), n === "backwards" && e !== null ? (Lc(e), We(e, t, a, l), Lc(e)) : We(e, t, a, l), a = Se ? Yn : 0, !o && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Yd(e, l, t);
        else if (e.tag === 19)
          Yd(e, l, t);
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
        l = qd(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null, Lc(t)), Nu(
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
          if (e = n.alternate, e !== null && ru(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = l, l = n, n = e;
        }
        Nu(
          t,
          !0,
          l,
          null,
          i,
          a
        );
        break;
      case "together":
        Nu(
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
        l = qd(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null), Nu(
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
  function Gd(e, t, l) {
    var a = t.pendingProps;
    return Rl(t, t.type, a.value), We(e, t, a.children, l), t.child;
  }
  function bl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), Zl |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (fa(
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
  function Yc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && tu(e)));
  }
  function fg(e, t, l) {
    switch (t.tag) {
      case 3:
        Ai(t, t.stateNode.containerInfo), Rl(t, ke, e.memoizedState.cache), ra();
        break;
      case 27:
      case 5:
        ds(t);
        break;
      case 4:
        Ai(t, t.stateNode.containerInfo);
        break;
      case 10:
        Rl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, oc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return ql(t), t.flags |= 128, null;
          a = fa(
            e,
            t,
            l,
            !1
          );
          var n = t.child.childLanes;
          return a || (l & n) !== 0 ? Bd(e, t, l) : (ql(t), e = bl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        ql(t);
        break;
      case 19:
        if (t.flags & 128)
          return Bc(
            e,
            t,
            l
          );
        if (n = (e.flags & 128) !== 0, a = (l & t.childLanes) !== 0, a || (fa(
          e,
          t,
          l,
          !1
        ), a = (l & t.childLanes) !== 0), n) {
          if (a)
            return Bc(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Jn(t, it.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Dd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        Rl(t, ke, e.memoizedState.cache);
    }
    return bl(e, t, l);
  }
  function Qd(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        Je = !0;
      else {
        if (!Yc(e, l) && (t.flags & 128) === 0)
          return Je = !1, fg(
            e,
            t,
            l
          );
        Je = (e.flags & 131072) !== 0;
      }
    else
      Je = !1, Se && (t.flags & 1048576) !== 0 && bf(t, Yn, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = va(t.elementType), t.type = e, typeof e == "function")
            ks(e) ? (a = ba(e, a), t.tag = 1, t = Hd(
              null,
              t,
              e,
              a,
              l
            )) : (t.tag = 0, t = Dc(
              null,
              t,
              e,
              a,
              l
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === U) {
                t.tag = 11, t = Cd(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === b) {
                t.tag = 14, t = zd(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === Q) {
                t.tag = 10, t.type = e, t = Gd(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = je(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return Dc(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return a = t.type, n = ba(
          a,
          t.pendingProps
        ), Hd(
          e,
          t,
          a,
          n,
          l
        );
      case 3:
        e: {
          if (Ai(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          a = t.pendingProps;
          var i = t.memoizedState;
          n = i.element, ic(e, t), Kn(t, a, null, l);
          var s = t.memoizedState;
          if (a = s.cache, Rl(t, ke, a), a !== i.cache && Ps(
            t,
            [ke],
            l,
            !0
          ), kn(), a = s.element, i.isDehydrated)
            if (i = {
              element: a,
              isDehydrated: !1,
              cache: s.cache
            }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
              t = Ld(
                e,
                t,
                a,
                l
              );
              break e;
            } else if (a !== n) {
              n = Ut(
                Error(r(424)),
                t
              ), qn(n), t = Ld(
                e,
                t,
                a,
                l
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, Ye = qt(e.firstChild), Ie = t, Se = !0, Dl = null, Bt = !0, l = Df(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (ra(), a === n) {
              t = bl(
                e,
                t,
                l
              );
              break e;
            }
            We(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Ia(e, t), e === null ? (l = hm(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : Se || (t.stateNode = kh(
          t.type,
          t.pendingProps,
          Ml.current,
          t
        )) : t.memoizedState = hm(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return ds(t), e === null && Se && (a = t.stateNode = rm(
          t.type,
          t.pendingProps,
          Ml.current
        ), Ie = t, Bt = !0, n = Ye, Fl(t.type) ? (Ur = n, Ye = qt(a.firstChild)) : Ye = n), We(
          e,
          t,
          t.pendingProps.children,
          l
        ), Ia(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Se && ((n = a = Ye) && (a = ip(
          a,
          t.type,
          t.pendingProps,
          Bt
        ), a !== null ? (t.stateNode = a, Ie = t, Ye = qt(a.firstChild), Bt = !1, n = !0) : n = !1), n || _l(t)), ds(t), n = t.type, i = t.pendingProps, s = e !== null ? e.memoizedProps : null, a = i.children, Mr(n, i) ? a = null : s !== null && Mr(n, s) && (t.flags |= 32), t.memoizedState !== null && (n = hc(
          e,
          t,
          eg,
          null,
          null,
          l
        ), pn._currentValue = n), Ia(e, t), We(e, t, a, l), t.child;
      case 6:
        return e === null && Se && ((e = l = Ye) && (l = up(
          l,
          t.pendingProps,
          Bt
        ), l !== null ? (t.stateNode = l, Ie = t, Ye = null, e = !0) : e = !1), e || _l(t)), null;
      case 13:
        return Bd(e, t, l);
      case 4:
        return Ai(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = pa(
          t,
          null,
          a,
          l
        ) : We(e, t, a, l), t.child;
      case 11:
        return Cd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return a = t.pendingProps, Ia(e, t), We(e, t, a, l), t.child;
      case 8:
        return We(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return We(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return Gd(e, t, l);
      case 9:
        return n = t.type._context, a = t.pendingProps.children, da(t), n = at(n), a = a(n), t.flags |= 1, We(e, t, a, l), t.child;
      case 14:
        return zd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return wd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return Bc(e, t, l);
      case 31:
        return rg(e, t, l);
      case 22:
        return Dd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return da(t), a = at(ke), e === null ? (n = lc(), n === null && (n = Le, i = ec(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), t.memoizedState = { parent: a, cache: n }, nc(t), Rl(t, ke, n)) : ((e.lanes & l) !== 0 && (ic(e, t), Kn(t, null, null, l), kn()), n = e.memoizedState, i = t.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), Rl(t, ke, a)) : (a = i.cache, Rl(t, ke, a), a !== n.cache && Ps(
          t,
          [ke],
          l,
          !0
        ))), We(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Se && Ii(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : Ia(e, t), We(e, t, a.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function xl(e) {
    e.flags |= 4;
  }
  function qc(e, t, l, a, n) {
    var i;
    if ((i = (e.mode & 32) !== 0) && (i = l === null ? pm(t, a) : pm(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), i) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Nh()) e.flags |= 8192;
        else
          throw ga = iu, ac;
    } else e.flags &= -16777217;
  }
  function Xd(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !ym(t))
      if (Nh()) e.flags |= 8192;
      else
        throw ga = iu, ac;
  }
  function Eu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? go() : 536870912, e.lanes |= t, an |= t);
  }
  function Pn(e, t) {
    if (!Se)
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
  function dg(e, t, l) {
    var a = t.pendingProps;
    switch (Fs(t), t.tag) {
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
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), gl(ke), Ca(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (Za(t) ? xl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, $s())), qe(t), null;
      case 26:
        var n = t.type, i = t.memoizedState;
        return e === null ? (xl(t), i !== null ? (qe(t), Xd(t, i)) : (qe(t), qc(
          t,
          n,
          null,
          a,
          l
        ))) : i ? i !== e.memoizedState ? (xl(t), qe(t), Xd(t, i)) : (qe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && xl(t), qe(t), qc(
          t,
          n,
          e,
          a,
          l
        )), null;
      case 27:
        if (Ci(t), l = Ml.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && xl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return qe(t), t.subtreeFlags &= -33554433, null;
          }
          e = Jt.current, Za(t) ? Sf(t) : (e = rm(n, a, l), t.stateNode = e, xl(t));
        }
        return qe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Ci(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && xl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return qe(t), t.subtreeFlags &= -33554433, null;
          }
          if (i = Jt.current, Za(t))
            Sf(t);
          else {
            var s = oi(
              Ml.current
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
            i[lt] = t, i[vt] = a;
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
            e: switch (st(i, n, a), n) {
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
        return qe(t), t.subtreeFlags &= -33554433, qc(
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
          if (e = Ml.current, Za(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, n = Ie, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            e[lt] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Qh(e.nodeValue, l)), e || _l(t, !0);
          } else
            e = oi(e).createTextNode(
              a
            ), e[lt] = t, t.stateNode = e;
        }
        return qe(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Za(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[lt] = t;
            } else
              ra(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            qe(t), e = !1;
          } else
            l = $s(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Ot(t), t) : (Ot(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return qe(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = Za(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(r(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
              n[lt] = t;
            } else
              ra(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            qe(t), n = !1;
          } else
            n = $s(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (Ot(t), t) : (Ot(t), null);
        }
        return Ot(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== n && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), Eu(t, t.updateQueue), qe(t), null);
      case 4:
        return Ca(), e === null && Sr(t.stateNode.containerInfo), t.flags |= 67108864, qe(t), null;
      case 10:
        return gl(t.type), qe(t), null;
      case 19:
        if (fc(t), a = t.memoizedState, a === null) return qe(t), null;
        if (n = (t.flags & 128) !== 0, i = a.rendering, i === null)
          if (n) Pn(a, !1);
          else {
            if (Ve !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (i = ru(e), i !== null) {
                  for (t.flags |= 128, Pn(a, !1), e = i.updateQueue, t.updateQueue = e, Eu(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    gf(l, e), l = l.sibling;
                  return Jn(
                    t,
                    it.current & 1 | 2
                  ), Se && ml(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && jt() > Hu && (t.flags |= 128, n = !0, Pn(a, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = ru(i), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, Eu(t, e), Pn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !i.alternate && !Se)
                return qe(t), null;
            } else
              2 * jt() - a.renderingStartTime > Hu && l !== 536870912 && (t.flags |= 128, n = !0, Pn(a, !1), t.lanes = 4194304);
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = jt(), e.sibling = null, i = it.current, i = n ? i & 1 | 2 : i & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || Se ? Jn(t, i) : (l = i, Be(nt, t), Be(it, l), ot === null && (ot = t)), Se && ml(t, a.treeForkCount), e;
        }
        return qe(t), null;
      case 22:
      case 23:
        return Ot(t), rc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (qe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : qe(t), l = t.updateQueue, l !== null && Eu(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && tt(ma), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), gl(ke), qe(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, qe(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function hg(e, t) {
    switch (Fs(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return gl(ke), Ca(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Ci(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Ot(t), t.alternate === null)
            throw Error(r(340));
          ra();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Ot(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          ra();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return fc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Ca(), null;
      case 10:
        return gl(t.type), null;
      case 22:
      case 23:
        return Ot(t), rc(), e !== null && tt(ma), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return gl(ke), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Vd(e, t) {
    switch (Fs(t), t.tag) {
      case 3:
        gl(ke), Ca();
        break;
      case 26:
      case 27:
      case 5:
        Ci(t);
        break;
      case 4:
        Ca();
        break;
      case 31:
        t.memoizedState !== null && Ot(t);
        break;
      case 13:
        Ot(t);
        break;
      case 19:
        fc(t);
        break;
      case 10:
        gl(t.type);
        break;
      case 22:
      case 23:
        Ot(t), rc(), e !== null && tt(ma);
        break;
      case 24:
        gl(ke);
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
  function Ql(e, t, l) {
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
              var m = l, N = o;
              try {
                N();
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
  function Zd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Rf(t, l);
      } catch (a) {
        Re(e, e.return, a);
      }
    }
  }
  function kd(e, t, l) {
    l.props = ba(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Re(e, t, a);
    }
  }
  function It(e, t) {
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
            (n.ref === null || n.ref.name !== i) && (n.ref = Ph(i)), a = n.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var s = new Dt(e);
              g(
                e.child,
                !1,
                ap,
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
  function ut(e, t) {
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
  function Tu(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        im(
          e.stateNode,
          t[l]
        );
  }
  function Kd(e) {
    for (var t = e.return; t !== null && (Qc(t) && im(e.stateNode, t.stateNode), !Gc(t)); )
      t = t.return;
  }
  function ti(e) {
    for (var t = e.return; t !== null && (Qc(t) && np(e.stateNode, t.stateNode), !Gc(t)); )
      t = t.return;
  }
  function Gc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Qc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Xc(e) {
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
  function Vc(e, t, l) {
    try {
      var a = e.stateNode;
      Yg(a, e.type, l, t), a[vt] = t;
    } catch (n) {
      Re(e, e.return, n);
    }
  }
  function Jd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Fl(e.type) || e.tag === 4;
  }
  function Zc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Jd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Fl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function kc(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(n), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = Ft)), Tu(e, a), Ce = !0;
    else if (n !== 4 && (n === 27 && (Tu(e, a), a = null, Fl(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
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
  function Mu(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? l.insertBefore(n, t) : l.appendChild(n), Tu(e, a), Ce = !0;
    else if (n !== 4 && (n === 27 && (Tu(e, a), a = null, Fl(e.type) && (l = e.stateNode)), e = e.child, e !== null))
      for (Mu(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        Mu(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function Fd(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      st(t, a, l), t[lt] = e, t[vt] = l;
    } catch (i) {
      Re(e, e.return, i);
    }
  }
  var Ou = !1, At = null;
  function Wd(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Ou = !0);
  }
  var Pt = null;
  function $d() {
    var e = Pt;
    return Pt = null, e;
  }
  var pt = 0;
  function Pa(e, t, l, a, n) {
    return pt = 0, Id(
      e.child,
      t,
      l,
      a,
      n
    );
  }
  function Id(e, t, l, a, n) {
    for (var i = !1; e !== null; ) {
      if (e.tag === 5) {
        var s = e.stateNode;
        if (a !== null) {
          var o = Cr(s);
          a.push(o), o.view && (i = !0);
        } else
          i || Cr(s).view && (i = !0);
        Ou = !0, $h(
          s,
          pt === 0 ? t : t + "_" + pt,
          l
        ), pt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || Id(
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
  function el(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Ih(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || el(
        e.child,
        t
      )), e = e.sibling;
  }
  function Au(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Au(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var l = t.name;
          t = dl(t.default, t.share), t !== "none" && (Pa(
            e,
            l,
            t,
            null,
            !1
          ) || el(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Kc(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, a = e.memoizedProps, n = fl(a, l), i = dl(
        a.default,
        l.paired ? a.share : a.enter
      );
      i !== "none" ? Pa(e, n, i, null, !1) ? (Au(e), l.paired || t || cn(e, a.onEnter)) : el(e.child, !1) : Au(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Kc(e, t), e = e.sibling;
    else Au(e);
  }
  function Jc(e) {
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
                  if (i !== "none" && (Pa(
                    e,
                    a,
                    i,
                    null,
                    !1
                  ) ? (i = e.stateNode, n.paired = i, i.paired = n, cn(e, l.onShare)) : el(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Jc(e);
          }
          e = e.sibling;
        }
    }
  }
  function Fc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = fl(t, e.stateNode), a = At !== null ? At.get(l) : void 0, n = dl(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      n !== "none" && (Pa(e, l, n, null, !1) ? a !== void 0 ? (n = e.stateNode, a.paired = n, n.paired = a, At.delete(l), cn(e, t.onShare)) : cn(e, t.onExit) : el(e.child, !1)), At !== null && Jc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Fc(e), e = e.sibling;
    else
      At !== null && Jc(e);
  }
  function Pd(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = fl(t, e.stateNode);
        t = dl(t.default, t.update), e.flags &= -5, t !== "none" && Pa(
          e,
          l,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Pd(e);
      e = e.sibling;
    }
  }
  function Wc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, el(e.child, !1));
          }
          Wc(e);
        }
        e = e.sibling;
      }
  }
  function Cu(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, el(e.child, !1), Wc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Cu(e), e = e.sibling;
    else Wc(e);
  }
  function eh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? el(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && eh(e), e = e.sibling;
  }
  function $c(e, t, l, a, n, i, s) {
    for (var o = !1; t !== null; ) {
      if (t.tag === 5) {
        var m = t.stateNode;
        if (i !== null && pt < i.length) {
          var N = i[pt], w = Cr(m);
          (N.view || w.view) && (o = !0);
          var B;
          if (B = (e.flags & 4) === 0)
            if (w.clip) B = !0;
            else {
              B = N.rect;
              var S = w.rect;
              B = B.y !== S.y || B.x !== S.x || B.height !== S.height || B.width !== S.width;
            }
          B && (e.flags |= 4), w.abs ? w = !N.abs : (N = N.rect, w = w.rect, w = N.height !== w.height || N.width !== w.width), w && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && $h(
          m,
          pt === 0 ? l : l + "_" + pt,
          n
        ), o && (e.flags & 4) !== 0 || (Pt === null && (Pt = []), Pt.push(
          m,
          pt === 0 ? a : a + "_" + pt,
          t.memoizedProps
        )), pt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && s ? e.flags |= t.flags & 32 : $c(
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
  function th(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, a = e.stateNode, n = fl(l, a), i = dl(l.default, l.update), s;
        s = e.memoizedState, e.memoizedState = null, a = e;
        var o = e.child;
        pt = 0, n = $c(
          a,
          o,
          n,
          n,
          i,
          s,
          !1
        ), (e.flags & 4) !== 0 && n && cn(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && th(e);
      e = e.sibling;
    }
  }
  var Pe = !1, we = !1, tl = !1, Ic = !1, lh = typeof WeakSet == "function" ? WeakSet : Set, et = null, ll = !1, li = !1, zu = !1, Pc = !1;
  function mg(e, t, l) {
    if (e = e.containerInfo, Er = yn, e = uf(e), Ys(e)) {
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
            var o = 0, m = -1, N = -1, w = 0, B = 0, S = e, C = null;
            t: for (; ; ) {
              for (var P; S !== a || i !== 0 && S.nodeType !== 3 || (m = o + i), S !== s || n !== 0 && S.nodeType !== 3 || (N = o + n), S.nodeType === 3 && (o += S.nodeValue.length), (P = S.firstChild) !== null; )
                C = S, S = P;
              for (; ; ) {
                if (S === e) break t;
                if (C === a && ++w === i && (m = o), C === s && ++B === n && (N = o), (P = S.nextSibling) !== null) break;
                S = C, C = S.parentNode;
              }
              S = P;
            }
            a = m === -1 || N === -1 ? null : { start: m, end: N };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Tr = { focusedElem: e, selectionRange: a }, yn = !1, l = (l & 335544064) === l, et = t, t = l ? 9270 : 1024; et !== null; ) {
      if (e = et, l && (a = e.deletions, a !== null))
        for (i = 0; i < a.length; i++)
          l && Fc(a[i]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && Wd(e), wu(l);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Fc(a), wu(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Wd(e), wu(l);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, et = a) : (l && Pd(e), wu(l));
      }
    }
    At = null;
  }
  function wu(e) {
    for (; et !== null; ) {
      var t = et, l = e, a = t.alternate, n = t.flags;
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
              var s = ba(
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
              Dr(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Dr(a);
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
          ), n = t.memoizedProps, n = dl(n.default, n.update), n !== "none" && Pa(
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
        a.return = t.return, et = a;
        break;
      }
      et = t.return;
    }
  }
  function ah(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        al(e, l), a & 4 && ei(5, l);
        break;
      case 1:
        if (al(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (s) {
              Re(l, l.return, s);
            }
          else {
            var n = ba(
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
        a & 64 && Zd(l), a & 512 && It(l, l.return);
        break;
      case 3:
        if (al(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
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
            Rf(e, t);
          } catch (s) {
            Re(l, l.return, s);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Fd(l);
      case 26:
      case 5:
        al(e, l), t === null && a & 4 && Xc(l), a & 512 && It(l, l.return);
        break;
      case 12:
        al(e, l);
        break;
      case 31:
        al(e, l), a & 4 && sh(e, l);
        break;
      case 13:
        al(e, l), a & 4 && ch(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = Mg.bind(
          null,
          l
        ), sp(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || Pe, !a) {
          var i = t !== null && t.memoizedState !== null || we;
          t = Pe, n = we, Pe = a, (we = i) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Zt(
            e,
            l,
            a
          )) : al(e, l), Pe = t, we = n;
        }
        break;
      case 30:
        al(e, l), a & 512 && It(l, l.return);
        break;
      case 7:
        a & 512 && It(l, l.return);
      default:
        al(e, l);
    }
  }
  function er(e, t) {
    for (e = e.child; e !== null; )
      nh(e, t), e = e.sibling;
  }
  function nh(e, t) {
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
        tr(e, t);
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
          t ? Wh(o, !0) : Wh(e.stateNode, !1);
        } catch (m) {
          Re(e, e.return, m);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && er(e, t);
        break;
      default:
        er(e, t);
    }
  }
  function tr(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e, a = t;
          switch (l.tag) {
            case 4:
              nh(l, a);
              break e;
            case 22:
              l.memoizedState === null && tr(l, a);
              break e;
            default:
              tr(l, a);
          }
        }
        e = e.sibling;
      }
  }
  function ih(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, ih(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Hi(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ge = null, yt = !1;
  function Xt(e, t, l) {
    for (l = l.child; l !== null; )
      uh(e, t, l), l = l.sibling;
  }
  function uh(e, t, l) {
    if (Nt && typeof Nt.onCommitFiberUnmount == "function")
      try {
        Nt.onCommitFiberUnmount(Tn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        we || ut(l, t), Xt(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !we && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        we || ut(l, t), ti(l);
        var a = Ge, n = yt;
        Fl(l.type) && (Ge = l.stateNode, yt = !1), Xt(
          e,
          t,
          l
        ), om(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Ge = a, yt = n;
        break;
      case 5:
        we || ut(l, t), ti(l);
      case 6:
        if (l.tag === 6 && ti(l), a = Ge, n = yt, Ge = null, Xt(
          e,
          t,
          l
        ), Ge = a, yt = n, Ge !== null)
          if (yt)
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
        Ge !== null && (yt ? (e = Ge, Fh(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), bn(e)) : Fh(Ge, l.stateNode));
        break;
      case 4:
        a = Ge, n = yt, Ge = l.stateNode.containerInfo, yt = !0, Xt(
          e,
          t,
          l
        ), Ge = a, yt = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ql(2, l, t), we || Ql(4, l, t), Xt(
          e,
          t,
          l
        );
        break;
      case 1:
        we || (ut(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && kd(
          l,
          t,
          a
        )), Xt(
          e,
          t,
          l
        );
        break;
      case 21:
        Xt(
          e,
          t,
          l
        );
        break;
      case 22:
        we = (a = we) || l.memoizedState !== null, Xt(
          e,
          t,
          l
        ), we = a;
        break;
      case 30:
        ut(l, t), Xt(
          e,
          t,
          l
        );
        break;
      case 7:
        we || ut(l, t), Xt(
          e,
          t,
          l
        );
        break;
      default:
        Xt(
          e,
          t,
          l
        );
    }
  }
  function sh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        bn(e);
      } catch (l) {
        Re(t, t.return, l);
      }
    }
  }
  function ch(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        bn(e);
      } catch (l) {
        Re(t, t.return, l);
      }
  }
  function vg(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new lh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new lh()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function Du(e, t) {
    var l = vg(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = Og.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function ht(e, t, l) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n], s = e, o = t, m = o;
        e: for (; m !== null; ) {
          switch (m.tag) {
            case 27:
              if (Fl(m.type)) {
                Ge = m.stateNode, yt = !1;
                break e;
              }
              break;
            case 5:
              Ge = m.stateNode, yt = !1;
              break e;
            case 3:
            case 4:
              Ge = m.stateNode.containerInfo, yt = !0;
              break e;
          }
          m = m.return;
        }
        if (Ge === null) throw Error(r(160));
        uh(s, o, i), Ge = null, yt = !1, s = i.alternate, s !== null && (s.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        rh(t, e, l), t = t.sibling;
  }
  var Vt = null;
  function rh(e, t, l) {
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
        ht(t, e, l), mt(e), n & 4 && (Ql(3, e, e.return), ei(3, e), Ql(5, e, e.return));
        break;
      case 1:
        ht(t, e, l), mt(e), n & 512 && (we || a === null || ut(a, a.return)), n & 64 && Pe && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (i = Vt, ht(t, e, l), mt(e), n & 512 && (we || a === null || ut(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null)
                if (Pe)
                  e.stateNode = kh(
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
                        a = n.getElementsByTagName("title")[0], (!a || a[An] || a[lt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(t), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), st(a, t, l), a[lt] = e, $e(a), t = a;
                        break e;
                      case "link":
                        if (i = gm(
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
                        a = n.createElement(t), st(a, t, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (i = gm(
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
                        a = n.createElement(t), st(a, t, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    a[lt] = e, $e(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                Pe || Yr(i, e.type, e.stateNode);
            else
              e.stateNode = vm(
                i,
                l,
                e.memoizedProps
              );
          else
            n !== l ? (n === null ? (t = a.stateNode, t === null || we || t.parentNode.removeChild(t)) : n.count--, l === null ? Pe || Yr(i, e.type, e.stateNode) : vm(i, l, e.memoizedProps)) : l === null && e.stateNode !== null && Vc(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ht(t, e, l), mt(e), n & 512 && (we || a === null || ut(a, a.return)), a !== null && n & 4 && Vc(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (i = tl, tl = !1, ht(t, e, l), tl = i, mt(e), n & 512 && (we || a === null || ut(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Ua(t, ""), Ce = !0;
          } catch (w) {
            Re(e, e.return, w);
          }
        }
        n & 4 && e.stateNode != null && (t = e.memoizedProps, Vc(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), n & 1024 && (Ic = !0);
        break;
      case 6:
        if (ht(t, e, l), mt(e), n & 4) {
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
        if (Ce = !1, Ku = null, i = Vt, Vt = fi(t.containerInfo), ht(t, e, l), Vt = i, mt(e), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            bn(t.containerInfo);
          } catch (w) {
            Re(e, e.return, w);
          }
        Ic && (Ic = !1, oh(e)), Ce = !1;
        break;
      case 4:
        n = tl, tl = Pe, a = Co(), i = Vt, Vt = fi(
          e.stateNode.containerInfo
        ), ht(t, e, l), mt(e), Vt = i, Ce && li && (zu = !0), Ce = a, tl = n;
        break;
      case 12:
        ht(t, e, l), mt(e);
        break;
      case 31:
        ht(t, e, l), mt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
        break;
      case 13:
        ht(t, e, l), mt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Uu = jt()), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
        break;
      case 22:
        i = e.memoizedState !== null, s = a !== null && a.memoizedState !== null;
        var o = Pe, m = we, N = tl;
        Pe = o || i, tl = N || i, we = m || s, ht(t, e, l), we = m, tl = N, Pe = o, mt(e), n & 8192 && (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, !i || a === null || s || Pe || we || (t = s || we, l = Pe, a = we, Pe = i || Pe, we = t, Xl(e, 2), Pe = l, we = a), !i && tl || er(e, i)), n & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, Du(e, l))));
        break;
      case 19:
        ht(t, e, l), mt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
        break;
      case 30:
        n & 512 && (we || a === null || ut(a, a.return)), n = Co(), i = li, s = (l & 335544064) === l, o = e.memoizedProps, li = s && dl(
          o.default,
          o.update
        ) !== "none", ht(t, e, l), mt(e), s && a !== null && Ce && (e.flags |= 4), li = i, Ce = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (we || a === null || ut(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        ht(t, e, l), mt(e);
    }
  }
  function mt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if (Jd(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = e.return; n !== null; ) {
          if (Qc(n)) {
            var i = n.stateNode;
            a === null ? a = [i] : a.push(i);
          }
          if (Gc(n)) break;
          n = n.return;
        }
        var s = a;
        if (l == null) throw Error(r(160));
        switch (l.tag) {
          case 27:
            var o = l.stateNode, m = Zc(e);
            Mu(
              e,
              m,
              o,
              s
            );
            break;
          case 5:
            var N = l.stateNode;
            l.flags & 32 && (Ua(N, ""), l.flags &= -33);
            var w = Zc(e);
            Mu(
              e,
              w,
              N,
              s
            );
            break;
          case 3:
          case 4:
            var B = l.stateNode.containerInfo, S = Zc(e);
            kc(
              e,
              S,
              B,
              s
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (C) {
        Re(e, e.return, C);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function oh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        oh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, yn = !0, t.reset(), yn = !1), e = e.sibling;
      }
  }
  function en(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        fh(t, e), t = t.sibling;
    else th(t);
  }
  function fh(e, t) {
    var l = e.alternate;
    if (l === null) Kc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Pc = ll = !1, $d(), en(t, e), !ll && !zu) {
            if (e = Pt, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                l = e[a];
                var n = e[a + 1];
                Ih(l, e[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
            )), Pc = !0;
          }
          Pt = null;
          break;
        case 5:
          en(t, e);
          break;
        case 4:
          a = ll, ll = !1, en(t, e), ll && (zu = !0), ll = a;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? Kc(e, !1) : en(t, e));
          break;
        case 30:
          a = ll, n = $d(), ll = !1, en(t, e), ll && (e.flags |= 4);
          var i = e.memoizedProps, s = e.stateNode;
          t = fl(i, s), s = fl(l.memoizedProps, s);
          var o = dl(i.default, i.update);
          o === "none" ? t = !1 : (i = l.memoizedState, l.memoizedState = null, l = e.child, pt = 0, t = $c(
            e,
            l,
            t,
            s,
            o,
            i,
            !0
          ), pt !== (i === null ? 0 : i.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (cn(
            e,
            e.memoizedProps.onUpdate
          ), Pt = n) : n !== null && (n.push.apply(n, Pt), Pt = n), ll = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          en(t, e);
      }
  }
  function al(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        ah(e, t.alternate, t), t = t.sibling;
  }
  function Xl(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, a = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ql(4, l, l.return), Xl(
            l,
            a
          );
          break;
        case 1:
          ut(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && kd(
            l,
            l.return,
            n
          ), Xl(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && om(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          ut(l, l.return), l.tag !== 5 && l.tag !== 27 || ti(l), Xl(
            l,
            a
          );
          break;
        case 6:
          ti(l);
          break;
        case 26:
          ut(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || we || n.parentNode.removeChild(n), Xl(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && Xl(
            l,
            a
          );
          break;
        case 30:
          ut(l, l.return), Xl(
            l,
            a
          );
          break;
        case 7:
          ut(l, l.return);
        default:
          Xl(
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
              var N = n.shared.hiddenCallbacks;
              if (N !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < N.length; n++)
                  _f(N[n], m);
            } catch (w) {
              Re(a, a.return, w);
            }
          }
          o && s & 64 && Zd(i), It(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Fd(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Kd(i), Zt(
            n,
            i,
            l
          ), o && a === null && s & 4 && Xc(i), It(i, i.return);
          break;
        case 6:
          Kd(i);
          break;
        case 26:
          m = i.stateNode, i.memoizedState !== null || m === null || Pe || Yr(
            fi(m.ownerDocument),
            i.type,
            m
          ), Zt(
            n,
            i,
            l
          ), o && a === null && s & 4 && Xc(i), It(i, i.return);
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
          ), o && s & 4 && sh(n, i);
          break;
        case 13:
          Zt(
            n,
            i,
            l
          ), o && s & 4 && ch(n, i);
          break;
        case 22:
          i.memoizedState === null && Zt(
            n,
            i,
            l
          ), It(i, i.return);
          break;
        case 30:
          Zt(
            n,
            i,
            l
          ), It(i, i.return);
          break;
        case 7:
          It(i, i.return);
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
  function lr(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && Gn(l));
  }
  function ar(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Gn(e));
  }
  function Yt(e, t, l, a) {
    var n = (l & 335544064) === l;
    if (t.subtreeFlags & (n ? 10262 : 10256))
      for (t = t.child; t !== null; )
        dh(
          e,
          t,
          l,
          a
        ), t = t.sibling;
    else n && eh(t);
  }
  function dh(e, t, l, a) {
    var n = (l & 335544064) === l;
    n && t.alternate === null && t.return !== null && t.return.alternate !== null && Cu(t);
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Yt(
          e,
          t,
          l,
          a
        ), i & 2048 && ei(9, t);
        break;
      case 1:
        Yt(
          e,
          t,
          l,
          a
        );
        break;
      case 3:
        Yt(
          e,
          t,
          l,
          a
        ), n && Pc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), i & 2048 && (i = null, t.alternate !== null && (i = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== i && (t.refCount++, i != null && Gn(i)));
        break;
      case 12:
        if (i & 2048) {
          Yt(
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
          } catch (N) {
            Re(t, t.return, N);
          }
        } else
          Yt(
            e,
            t,
            l,
            a
          );
        break;
      case 31:
        Yt(
          e,
          t,
          l,
          a
        );
        break;
      case 13:
        Yt(
          e,
          t,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        s = t.stateNode, o = t.alternate, t.memoizedState !== null ? (n && o !== null && o.memoizedState === null && Cu(o), s._visibility & 2 ? Yt(
          e,
          t,
          l,
          a
        ) : ai(
          e,
          t
        )) : (n && o !== null && o.memoizedState !== null && Cu(t), s._visibility & 2 ? Yt(
          e,
          t,
          l,
          a
        ) : (s._visibility |= 2, tn(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && lr(o, t);
        break;
      case 24:
        Yt(
          e,
          t,
          l,
          a
        ), i & 2048 && ar(t.alternate, t);
        break;
      case 30:
        n && (i = t.alternate, i !== null && (el(i.child, !0), el(t.child, !0))), Yt(
          e,
          t,
          l,
          a
        );
        break;
      default:
        Yt(
          e,
          t,
          l,
          a
        );
    }
  }
  function tn(e, t, l, a, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var i = e, s = t, o = l, m = a, N = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          tn(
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
          s.memoizedState !== null ? w._visibility & 2 ? tn(
            i,
            s,
            o,
            m,
            n
          ) : ai(
            i,
            s
          ) : (w._visibility |= 2, tn(
            i,
            s,
            o,
            m,
            n
          )), n && N & 2048 && lr(
            s.alternate,
            s
          );
          break;
        case 24:
          tn(
            i,
            s,
            o,
            m,
            n
          ), n && N & 2048 && ar(s.alternate, s);
          break;
        default:
          tn(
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
            ai(l, a), n & 2048 && lr(
              a.alternate,
              a
            );
            break;
          case 24:
            ai(l, a), n & 2048 && ar(a.alternate, a);
            break;
          default:
            ai(l, a);
        }
        t = t.sibling;
      }
  }
  var xa = 8192;
  function Sa(e, t, l) {
    if (e.subtreeFlags & xa)
      for (e = e.child; e !== null; )
        hh(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function hh(e, t, l) {
    switch (e.tag) {
      case 26:
        Sa(
          e,
          t,
          l
        ), e.flags & xa && (e.memoizedState !== null ? Sp(
          l,
          Vt,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && xm(l, e)));
        break;
      case 5:
        Sa(
          e,
          t,
          l
        ), e.flags & xa && (e = e.stateNode, (t & 335544128) === t && xm(l, e));
        break;
      case 3:
      case 4:
        var a = Vt;
        Vt = fi(e.stateNode.containerInfo), Sa(
          e,
          t,
          l
        ), Vt = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = xa, xa = 16777216, Sa(
          e,
          t,
          l
        ), xa = a) : Sa(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & xa) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var n = e.stateNode;
          n.paired = null, At === null && (At = /* @__PURE__ */ new Map()), At.set(a, n);
        }
        Sa(
          e,
          t,
          l
        );
        break;
      default:
        Sa(
          e,
          t,
          l
        );
    }
  }
  function mh(e) {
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
          et = a, gh(
            a,
            e
          );
        }
      mh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        vh(e), e = e.sibling;
  }
  function vh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ni(e), e.flags & 2048 && Ql(9, e, e.return);
        break;
      case 3:
        ni(e);
        break;
      case 12:
        ni(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, _u(e)) : ni(e);
        break;
      default:
        ni(e);
    }
  }
  function _u(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          et = a, gh(
            a,
            e
          );
        }
      mh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Ql(8, t, t.return), _u(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, _u(t));
          break;
        default:
          _u(t);
      }
      e = e.sibling;
    }
  }
  function gh(e, t) {
    for (; et !== null; ) {
      var l = et;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Ql(8, l, t);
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
      if (a = l.child, a !== null) a.return = l, et = a;
      else
        e: for (l = e; et !== null; ) {
          a = et;
          var n = a.sibling, i = a.return;
          if (ih(a), a === l) {
            et = null;
            break e;
          }
          if (n !== null) {
            n.return = i, et = n;
            break e;
          }
          et = i;
        }
    }
  }
  var gg = {
    getCacheForType: function(e) {
      var t = at(ke), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return at(ke).controller.signal;
    }
  }, pg = typeof WeakMap == "function" ? WeakMap : Map, ze = 0, Le = null, Ne = null, Me = 0, _e = 0, Ct = null, Vl = !1, ln = !1, nr = !1, Sl = 0, Ve = 0, Zl = 0, ja = 0, Ru = 0, zt = 0, an = 0, ii = null, bt = null, ir = !1, Uu = 0, ph = 0, Hu = 1 / 0, Lu = null, kl = null, Qe = 0, kt = null, Na = null, nl = 0, ur = 0, sr = null, yh = null, nn = null, un = null, sn = null, ui = 0, Bu = null;
  function wt() {
    return (ze & 2) !== 0 && Me !== 0 ? Me & -Me : ce.T !== null ? pr() : xo();
  }
  function bh() {
    if (zt === 0)
      if ((Me & 536870912) === 0 || Se) {
        var e = Di;
        Di <<= 1, (Di & 3932160) === 0 && (Di = 262144), zt = e;
      } else zt = 536870912;
    return e = nt.current, e !== null && (e.flags |= 32), zt;
  }
  function cn(e, t) {
    if (t != null) {
      var l = e.stateNode, a = l.ref;
      a === null && (a = l.ref = Ph(
        fl(e.memoizedProps, l)
      )), un === null && (un = []), un.push(t.bind(null, a));
    }
  }
  function xt(e, t, l) {
    (e === Le && (_e === 2 || _e === 9) || e.cancelPendingCommit !== null) && (rn(e, 0), Kl(
      e,
      Me,
      zt,
      !1
    )), On(e, l), ((ze & 2) === 0 || e !== Le) && (e === Le && ((ze & 2) === 0 && (ja |= l), Ve === 4 && Kl(
      e,
      Me,
      zt,
      !1
    )), il(e));
  }
  function xh(e, t, l) {
    if ((ze & 6) !== 0) throw Error(r(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Mn(e, t), n = a ? xg(e, t) : rr(e, t, !0), i = a;
    do {
      if (n === 0) {
        ln && !a && Kl(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, i && !yg(l)) {
          n = rr(e, t, !1), i = !1;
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
              if (m && (rn(o, s).flags |= 256), s = rr(
                o,
                s,
                !1
              ), s !== 2 && s !== 6) {
                if (nr && !m) {
                  o.errorRecoveryDisabledLanes |= i, ja |= i, n = 4;
                  break e;
                }
                i = bt, bt = n, i !== null && (bt === null ? bt = i : bt.push.apply(
                  bt,
                  i
                ));
              }
              n = s;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          rn(e, 0), Kl(e, t, 0, !0);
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
              Kl(
                a,
                t,
                zt,
                !Vl
              );
              break e;
            case 2:
              bt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (n = Uu + 300 - jt(), 10 < n)) {
            if (Kl(
              a,
              t,
              zt,
              !Vl
            ), Ri(a, 0, !0) !== 0) break e;
            nl = t, a.timeoutHandle = Ar(
              Sh.bind(
                null,
                a,
                l,
                bt,
                Lu,
                ir,
                t,
                zt,
                ja,
                an,
                Vl,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          Sh(
            a,
            l,
            bt,
            Lu,
            ir,
            t,
            zt,
            ja,
            an,
            Vl,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    il(e);
  }
  function Sh(e, t, l, a, n, i, s, o, m, N, w, B, S, C) {
    e.timeoutHandle = -1;
    var P = t.subtreeFlags, re = (i & 335544064) === i;
    if (B = null, (re || P & 8192 || (P & 16785408) === 16785408) && (B = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Ft
    }, At = null, hh(
      t,
      i,
      B
    ), re && (P = B, re = e.containerInfo, re = (re.nodeType === 9 ? re : re.ownerDocument).__reactViewTransition, re != null && (P.count++, P.waitingForViewTransition = !0, P = mi.bind(P), re.finished.then(P, P))), P = (i & 62914560) === i ? Uu - jt() : (i & 4194048) === i ? ph - jt() : 0, P = jp(
      B,
      P
    ), P !== null)) {
      nl = i, e.cancelPendingCommit = P(
        Ch.bind(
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
          N,
          w,
          B,
          null,
          S,
          C
        )
      ), Kl(e, i, s, !N);
      return;
    }
    Ch(
      e,
      t,
      i,
      l,
      a,
      n,
      s,
      o,
      m,
      N,
      w,
      B
    );
  }
  function yg(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], i = n.getSnapshot;
          n = n.value;
          try {
            if (!Mt(i(), n)) return !1;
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
  function Kl(e, t, l, a) {
    t = vo(e, t), t &= ~Ru, t &= ~ja, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var i = 31 - Et(n), s = 1 << i;
      a[i] = -1, n &= ~s;
    }
    l !== 0 && po(e, l, t);
  }
  function Yu() {
    return (ze & 6) === 0 ? (si(0), !1) : !0;
  }
  function cr() {
    if (Ne !== null) {
      if (_e === 0)
        var e = Ne.return;
      else
        e = Ne, vl = oa = null, gc(e), Ja = null, Vn = 0, e = Ne;
      for (; e !== null; )
        Vd(e.alternate, e), e = e.return;
      Ne = null;
    }
  }
  function rn(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, Qg(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), nl = 0, cr(), Le = e, Ne = l = hl(e.current, null), Me = t, _e = 0, Ct = null, Vl = !1, ln = Mn(e, t), nr = !1, an = zt = Ru = ja = Zl = Ve = 0, bt = ii = null, ir = !1, Sl = vo(e, t), Ki(), l;
  }
  function jh(e, t) {
    ye = null, ce.H = yu, t === Ka || t === nu ? (t = Cf(), _e = 3) : t === ac ? (t = Cf(), _e = 4) : _e = t === wc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Ct = t, Ne === null && (Ve = 1, bu(
      e,
      Ut(t, e.current)
    ));
  }
  function Nh() {
    var e = nt.current;
    return e === null ? !0 : (Me & 4194048) === Me ? ot === null : (Me & 62914560) === Me || (Me & 536870912) !== 0 ? e === ot : !1;
  }
  function Eh() {
    var e = ce.H;
    return ce.H = yu, e === null ? yu : e;
  }
  function Th() {
    var e = ce.A;
    return ce.A = gg, e;
  }
  function qu() {
    Ve = 4, Vl || (Me & 4194048) !== Me && nt.current !== null || (ln = !0), (Zl & 134217727) === 0 && (ja & 134217727) === 0 || Le === null || Kl(
      Le,
      Me,
      zt,
      !1
    );
  }
  function rr(e, t, l) {
    var a = ze;
    ze |= 2;
    var n = Eh(), i = Th();
    (Le !== e || Me !== t) && (Lu = null, rn(e, t)), t = !1;
    var s = Ve;
    e: do
      try {
        if (_e !== 0 && Ne !== null) {
          var o = Ne, m = Ct;
          switch (_e) {
            case 8:
              cr(), s = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              nt.current === null && (t = !0);
              var N = _e;
              if (_e = 0, Ct = null, on(e, o, m, N), l && ln) {
                s = 0;
                break e;
              }
              break;
            default:
              N = _e, _e = 0, Ct = null, on(e, o, m, N);
          }
        }
        bg(), s = Ve;
        break;
      } catch (w) {
        jh(e, w);
      }
    while (!0);
    return t && e.shellSuspendCounter++, vl = oa = null, ze = a, ce.H = n, ce.A = i, Ne === null && (Le = null, Me = 0, Ki()), s;
  }
  function bg() {
    for (; Ne !== null; ) Mh(Ne);
  }
  function xg(e, t) {
    var l = ze;
    ze |= 2;
    var a = Eh(), n = Th();
    Le !== e || Me !== t ? (Lu = null, Hu = jt() + 500, rn(e, t)) : ln = Mn(
      e,
      t
    );
    e: do
      try {
        if (_e !== 0 && Ne !== null) {
          t = Ne;
          var i = Ct;
          t: switch (_e) {
            case 1:
              _e = 0, Ct = null, on(e, t, i, 1);
              break;
            case 2:
            case 9:
              if (Of(i)) {
                _e = 0, Ct = null, Oh(t);
                break;
              }
              t = function() {
                _e !== 2 && _e !== 9 || Le !== e || (_e = 7), il(e);
              }, i.then(t, t);
              break e;
            case 3:
              _e = 7;
              break e;
            case 4:
              _e = 5;
              break e;
            case 7:
              Of(i) ? (_e = 0, Ct = null, Oh(t)) : (_e = 0, Ct = null, on(e, t, i, 7));
              break;
            case 5:
              var s = null;
              switch (Ne.tag) {
                case 26:
                  s = Ne.memoizedState;
                case 5:
                case 27:
                  var o = Ne;
                  if (s ? ym(s) : o.stateNode.complete) {
                    _e = 0, Ct = null;
                    var m = o.sibling;
                    if (m !== null) Ne = m;
                    else {
                      var N = o.return;
                      N !== null ? (Ne = N, Gu(N)) : Ne = null;
                    }
                    break t;
                  }
              }
              _e = 0, Ct = null, on(e, t, i, 5);
              break;
            case 6:
              _e = 0, Ct = null, on(e, t, i, 6);
              break;
            case 8:
              cr(), Ve = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        Sg();
        break;
      } catch (w) {
        jh(e, w);
      }
    while (!0);
    return vl = oa = null, ce.H = a, ce.A = n, ze = l, Ne !== null ? 0 : (Le = null, Me = 0, Ki(), Ve);
  }
  function Sg() {
    for (; Ne !== null && !Bv(); )
      Mh(Ne);
  }
  function Mh(e) {
    var t = Qd(e.alternate, e, Sl);
    e.memoizedProps = e.pendingProps, t === null ? Gu(e) : Ne = t;
  }
  function Oh(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Ud(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Me
        );
        break;
      case 11:
        t = Ud(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Me
        );
        break;
      case 5:
        gc(t);
        var a = t;
        a === Ie && (Se ? (Pi(a), a.tag === 5 && a.stateNode != null && (Ye = a.stateNode)) : (Pi(a), Se = !0));
      default:
        Vd(l, t), t = Ne = gf(t, Sl), t = Qd(l, t, Sl);
    }
    e.memoizedProps = e.pendingProps, t === null ? Gu(e) : Ne = t;
  }
  function on(e, t, l, a) {
    vl = oa = null, gc(t), Ja = null, Vn = 0;
    var n = t.return;
    try {
      if (cg(
        e,
        n,
        t,
        l,
        Me
      )) {
        Ve = 1, bu(
          e,
          Ut(l, e.current)
        ), Ne = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw Ne = n, i;
      Ve = 1, bu(
        e,
        Ut(l, e.current)
      ), Ne = null;
      return;
    }
    t.flags & 32768 ? (Se || a === 1 ? e = !0 : ln || (Me & 536870912) !== 0 ? e = !1 : (Vl = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = nt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Ah(t, e)) : Gu(t);
  }
  function Gu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Ah(
          t,
          Vl
        );
        return;
      }
      e = t.return;
      var l = dg(
        t.alternate,
        t,
        Sl
      );
      if (l !== null) {
        Ne = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ne = t;
        return;
      }
      Ne = t = e;
    } while (t !== null);
    Ve === 0 && (Ve = 5);
  }
  function Ah(e, t) {
    do {
      var l = hg(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, Ne = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ne = e;
        return;
      }
      Ne = e = l;
    } while (e !== null);
    Ve = 6, Ne = null;
  }
  function Ch(e, t, l, a, n, i, s, o, m, N, w, B) {
    e.cancelPendingCommit = null;
    do
      Qu();
    while (Qe !== 0);
    if ((ze & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === Le && (Ne = Le = null, Me = 0), Na = t, kt = e, nl = l, sr = n, yh = a, jg(
        e,
        t,
        l,
        s,
        o,
        m,
        B
      );
    }
  }
  function jg(e, t, l, a, n, i, s) {
    var o = t.lanes | t.childLanes;
    if (ur = o, o |= Vs, Jv(
      e,
      l,
      o,
      a,
      n,
      i
    ), un = null, (l & 335544064) === l ? (sn = W0(e), a = 10262) : (sn = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Ag(zi, function() {
      return hr(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Ou = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = ce.T, ce.T = null, n = Z.p, Z.p = 2, i = ze, ze |= 4;
      try {
        mg(e, t, l);
      } finally {
        ze = i, Z.p = n, ce.T = a;
      }
    }
    Qe = 1, Ou ? nn = Jg(
      s,
      e.containerInfo,
      sn,
      or,
      fr,
      Eg,
      dr,
      hr,
      Ng
    ) : (or(), fr(), dr());
  }
  function Ng(e) {
    if (Qe !== 0) {
      var t = kt.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function Eg() {
    Qe === 3 && (Qe = 0, fh(Na, kt), Qe = 4);
  }
  function or() {
    if (Qe === 1) {
      Qe = 0;
      var e = kt, t = Na, l = nl, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = ce.T, ce.T = null;
        var n = Z.p;
        Z.p = 2;
        var i = ze;
        ze |= 4;
        try {
          li = zu = !1, rh(t, e, l), l = Tr;
          var s = uf(e.containerInfo), o = l.focusedElem, m = l.selectionRange;
          if (s !== o && o && o.ownerDocument && nf(
            o.ownerDocument.documentElement,
            o
          )) {
            if (m !== null && Ys(o)) {
              var N = m.start, w = m.end;
              if (w === void 0 && (w = N), "selectionStart" in o)
                o.selectionStart = N, o.selectionEnd = Math.min(
                  w,
                  o.value.length
                );
              else {
                var B = o.ownerDocument || document, S = B && B.defaultView || window;
                if (S.getSelection) {
                  var C = S.getSelection(), P = o.textContent.length, re = Math.min(m.start, P), be = m.end === void 0 ? re : Math.min(m.end, P);
                  !C.extend && re > be && (s = be, be = re, re = s);
                  var j = af(
                    o,
                    re
                  ), y = af(
                    o,
                    be
                  );
                  if (j && y && (C.rangeCount !== 1 || C.anchorNode !== j.node || C.anchorOffset !== j.offset || C.focusNode !== y.node || C.focusOffset !== y.offset)) {
                    var A = B.createRange();
                    A.setStart(j.node, j.offset), C.removeAllRanges(), re > be ? (C.addRange(A), C.extend(y.node, y.offset)) : (A.setEnd(y.node, y.offset), C.addRange(A));
                  }
                }
              }
            }
            for (B = [], C = o; C = C.parentNode; )
              C.nodeType === 1 && B.push({
                element: C,
                left: C.scrollLeft,
                top: C.scrollTop
              });
            for (typeof o.focus == "function" && o.focus(), o = 0; o < B.length; o++) {
              var L = B[o];
              L.element.scrollLeft = L.left, L.element.scrollTop = L.top;
            }
          }
          yn = !!Er, Tr = Er = null;
        } finally {
          ze = i, Z.p = n, ce.T = a;
        }
      }
      e.current = t, Qe = 2;
    }
  }
  function fr() {
    if (Qe === 2) {
      Qe = 0;
      var e = kt, t = Na, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = ce.T, ce.T = null;
        var a = Z.p;
        Z.p = 2;
        var n = ze;
        ze |= 4;
        try {
          ah(e, t.alternate, t);
        } finally {
          ze = n, Z.p = a, ce.T = l;
        }
      }
      Qe = 3;
    }
  }
  function dr() {
    if (Qe === 4 || Qe === 3) {
      Qe = 0;
      var e = nn;
      nn = null, Yv();
      var t = kt, l = Na, a = nl, n = yh, i = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Qe = 5 : (Qe = 0, Na = kt = null, zh(t, t.pendingLanes)), i = t.pendingLanes, i === 0 && (kl = null), Ss(a), l = l.stateNode, Nt && typeof Nt.onCommitFiberRoot == "function")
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
        l = ce.T, i = Z.p, Z.p = 2, ce.T = null;
        try {
          for (var s = t.onRecoverableError, o = 0; o < n.length; o++) {
            var m = n[o];
            s(m.value, {
              componentStack: m.stack
            });
          }
        } finally {
          ce.T = l, Z.p = i;
        }
      }
      if (n = un, s = sn, sn = null, n !== null && (un = null, s === null && (s = []), e !== null))
        for (m = 0; m < n.length; m++)
          l = (0, n[m])(
            s
          ), l !== void 0 && e.finished.finally(l);
      (nl & 3) !== 0 && Qu(), il(t), i = t.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? t === Bu ? ui++ : (ui = 0, Bu = t) : (ui = 0, Bu = null), si(0);
    }
  }
  function zh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Gn(t)));
  }
  function Qu() {
    return nn !== null && (nn.skipTransition(), nn = null), or(), fr(), dr(), hr();
  }
  function hr() {
    if (Qe !== 5) return !1;
    var e = kt, t = ur;
    ur = 0;
    var l = Ss(nl), a = ce.T, n = Z.p;
    try {
      Z.p = 32 > l ? 32 : l, ce.T = null, l = sr, sr = null;
      var i = kt, s = nl;
      if (Qe = 0, Na = kt = null, nl = 0, (ze & 6) !== 0) throw Error(r(331));
      var o = ze;
      if (ze |= 4, vh(i.current), dh(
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
      Z.p = n, ce.T = a, zh(e, t);
    }
  }
  function wh(e, t, l) {
    t = Ut(l, t), t = zc(e.stateNode, t, 2), e = Bl(e, t, 2), e !== null && (On(e, 2), il(e));
  }
  function Re(e, t, l) {
    if (e.tag === 3)
      wh(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          wh(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (kl === null || !kl.has(a))) {
            e = Ut(l, e), l = Od(2), a = Bl(t, l, 2), a !== null && (Ad(
              l,
              a,
              t,
              e
            ), On(a, 2), il(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function mr(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new pg();
      var n = /* @__PURE__ */ new Set();
      a.set(t, n);
    } else
      n = a.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(t, n));
    n.has(l) || (nr = !0, n.add(l), e = Tg.bind(null, e, t, l), t.then(e, e));
  }
  function Tg(e, t, l) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Le === e && (Me & l) === l && ((Ve === 4 || Ve === 3 && (Me & 62914560) === Me && 300 > jt() - Uu) && (ze & 2) === 0 ? rn(e, 0) : Ru |= l, an === Me && (an = 0)), il(e);
  }
  function Dh(e, t) {
    t === 0 && (t = go()), e = sa(e, t), e !== null && (On(e, t), il(e));
  }
  function Mg(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), Dh(e, l);
  }
  function Og(e, t) {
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
    a !== null && a.delete(t), Dh(e, l);
  }
  function Ag(e, t) {
    return ps(e, t);
  }
  var fn = null, dn = null, vr = !1, Xu = !1, gr = !1, Jl = 0;
  function il(e) {
    e !== dn && e.next === null && (dn === null ? fn = dn = e : dn = dn.next = e), Xu = !0, vr || (vr = !0, zg());
  }
  function si(e, t) {
    if (!gr && Xu) {
      gr = !0;
      do
        for (var l = !1, a = fn; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var s = a.suspendedLanes, o = a.pingedLanes;
              i = (1 << 31 - Et(42 | e) + 1) - 1, i &= n & ~(s & ~o), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, Hh(a, i));
          } else
            i = Me, i = Ri(
              a,
              a === Le ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || Mn(a, i) || (l = !0, Hh(a, i));
          a = a.next;
        }
      while (l);
      gr = !1;
    }
  }
  function Cg() {
    _h();
  }
  function _h() {
    Xu = vr = !1;
    var e = 0;
    Jl !== 0 && Gg() && (e = Jl);
    for (var t = jt(), l = null, a = fn; a !== null; ) {
      var n = a.next, i = Rh(a, t);
      i === 0 ? (a.next = null, l === null ? fn = n : l.next = n, n === null && (dn = l)) : (l = a, (e !== 0 || (i & 3) !== 0) && (Xu = !0)), a = n;
    }
    Qe !== 0 && Qe !== 5 || si(e), Jl !== 0 && (Jl = 0);
  }
  function Rh(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, n = e.expirationTimes, i = e.pendingLanes & -62914561; 0 < i; ) {
      var s = 31 - Et(i), o = 1 << s, m = n[s];
      m === -1 ? ((o & l) === 0 || (o & a) !== 0) && (n[s] = Kv(o, t)) : m <= t && (e.expiredLanes |= o), i &= ~o;
    }
    if (t = Le, l = Me, l = Ri(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (_e === 2 || _e === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && ys(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || Mn(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && ys(a), Ss(l)) {
        case 2:
        case 8:
          l = ho;
          break;
        case 32:
          l = zi;
          break;
        case 268435456:
          l = mo;
          break;
        default:
          l = zi;
      }
      return a = Uh.bind(null, e), l = ps(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && ys(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Uh(e, t) {
    if (Qe !== 0 && Qe !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (Qu() && e.callbackNode !== l)
      return null;
    var a = Me;
    return a = Ri(
      e,
      e === Le ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (xh(e, a, t), Rh(e, jt()), e.callbackNode != null && e.callbackNode === l ? Uh.bind(null, e) : null);
  }
  function Hh(e, t) {
    if (Qu()) return null;
    xh(e, t, !0);
  }
  function zg() {
    Xg(function() {
      (ze & 6) !== 0 ? ps(
        fo,
        Cg
      ) : _h();
    });
  }
  function pr() {
    if (Jl === 0) {
      var e = ha;
      e === 0 && (e = wi, wi <<= 1, (wi & 261888) === 0 && (wi = 256)), Jl = e;
    }
    return Jl;
  }
  function Lh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Yi(e);
  }
  function wg(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var i = Lh(
        (n[vt] || null).action
      ), s = a.submitter;
      s && (t = (t = s[vt] || null) ? Lh(t.formAction) : s.getAttribute("formAction"), t !== null && (i = t, s = null));
      var o = new Xi(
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
                if (Jl !== 0) {
                  var m = new FormData(n, s);
                  Tc(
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
                typeof i == "function" && (o.preventDefault(), m = new FormData(n, s), Tc(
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
  for (var yr = 0; yr < Xs.length; yr++) {
    var br = Xs[yr], Dg = br.toLowerCase(), _g = br[0].toUpperCase() + br.slice(1);
    Qt(
      Dg,
      "on" + _g
    );
  }
  Qt(rf, "onAnimationEnd"), Qt(of, "onAnimationIteration"), Qt(ff, "onAnimationStart"), Qt("dblclick", "onDoubleClick"), Qt("focusin", "onFocus"), Qt("focusout", "onBlur"), Qt(Q0, "onTransitionRun"), Qt(X0, "onTransitionStart"), Qt(V0, "onTransitionCancel"), Qt(df, "onTransitionEnd"), _a("onMouseEnter", ["mouseout", "mouseover"]), _a("onMouseLeave", ["mouseout", "mouseover"]), _a("onPointerEnter", ["pointerout", "pointerover"]), _a("onPointerLeave", ["pointerout", "pointerover"]), na(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), na(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), na("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), na(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), na(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), na(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ci = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Rg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ci)
  );
  function Bh(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l], n = a.event;
      a = a.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var s = a.length - 1; 0 <= s; s--) {
            var o = a[s], m = o.instance, N = o.currentTarget;
            if (o = o.listener, m !== i && n.isPropagationStopped())
              break e;
            i = o, n.currentTarget = N;
            try {
              i(n);
            } catch (w) {
              ki(w);
            }
            n.currentTarget = null, i = m;
          }
        else
          for (s = 0; s < a.length; s++) {
            if (o = a[s], m = o.instance, N = o.currentTarget, o = o.listener, m !== i && n.isPropagationStopped())
              break e;
            i = o, n.currentTarget = N;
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
  function Ee(e, t) {
    var l = t[jo];
    l === void 0 && (l = t[jo] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (Yh(t, e, 2, !1), l.add(a));
  }
  function xr(e, t, l) {
    var a = 0;
    t && (a |= 4), Yh(
      l,
      e,
      a,
      t
    );
  }
  var Vu = "_reactListening" + Math.random().toString(36).slice(2);
  function Sr(e) {
    if (!e[Vu]) {
      e[Vu] = !0, To.forEach(function(l) {
        l !== "selectionchange" && (Rg.has(l) || xr(l, !1, e), xr(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Vu] || (t[Vu] = !0, xr("selectionchange", !1, t));
    }
  }
  function Yh(e, t, l, a) {
    switch (Am(t)) {
      case 2:
        var n = Mp;
        break;
      case 8:
        n = Op;
        break;
      default:
        n = Gr;
    }
    l = n.bind(
      null,
      t,
      l,
      e
    ), n = void 0, !Cs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), a ? n !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, l, !0) : n !== void 0 ? e.addEventListener(t, l, {
      passive: n
    }) : e.addEventListener(t, l, !1);
  }
  function jr(e, t, l, a, n) {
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
            if (s = aa(o), s === null) return;
            if (m = s.tag, m === 5 || m === 6 || m === 26 || m === 27) {
              a = i = s;
              continue e;
            }
            o = o.parentNode;
          }
        }
        a = a.return;
      }
    Bo(function() {
      var N = i, w = Os(l), B = [];
      e: {
        var S = hf.get(e);
        if (S !== void 0) {
          var C = Xi, P = e;
          switch (e) {
            case "keypress":
              if (Gi(l) === 0) break e;
            case "keydown":
            case "keyup":
              C = y0;
              break;
            case "focusin":
              P = "focus", C = _s;
              break;
            case "focusout":
              P = "blur", C = _s;
              break;
            case "beforeblur":
            case "afterblur":
              C = _s;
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
              C = Go;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              C = u0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              C = N0;
              break;
            case rf:
            case of:
            case ff:
              C = r0;
              break;
            case df:
              C = T0;
              break;
            case "scroll":
            case "scrollend":
              C = n0;
              break;
            case "wheel":
              C = O0;
              break;
            case "copy":
            case "cut":
            case "paste":
              C = f0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              C = Xo;
              break;
            case "submit":
              C = S0;
              break;
            case "toggle":
            case "beforetoggle":
              C = C0;
          }
          var re = (t & 4) !== 0, be = !re && (e === "scroll" || e === "scrollend"), j = re ? S !== null ? S + "Capture" : null : S;
          re = [];
          for (var y = N, A; y !== null; ) {
            var L = y;
            if (A = L.stateNode, L = L.tag, L !== 5 && L !== 26 && L !== 27 || A === null || j === null || (L = zn(y, j), L != null && re.push(
              ri(y, L, A)
            )), be) break;
            y = y.return;
          }
          0 < re.length && (S = new C(
            S,
            P,
            null,
            l,
            w
          ), B.push({ event: S, listeners: re }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (C = e === "mouseover" || e === "pointerover", S = e === "mouseout" || e === "pointerout", C && l !== Ms && (P = l.relatedTarget || l.fromElement) && (aa(P) || P[za]))
            break e;
          (S || C) && (P = w.window === w ? w : (C = w.ownerDocument) ? C.defaultView || C.parentWindow : window, S ? (C = l.relatedTarget || l.toElement, S = N, C = C ? aa(C) : null, C !== null && (be = p(C), re = C.tag, C !== be || re !== 5 && re !== 27 && re !== 6) && (C = null)) : (S = null, C = N), S !== C && (re = Go, L = "onMouseLeave", j = "onMouseEnter", y = "mouse", (e === "pointerout" || e === "pointerover") && (re = Xo, L = "onPointerLeave", j = "onPointerEnter", y = "pointer"), be = S == null ? P : Cn(S), A = C == null ? P : Cn(C), P = new re(
            L,
            y + "leave",
            S,
            l,
            w
          ), P.target = be, P.relatedTarget = A, L = null, aa(w) === N && (re = new re(
            j,
            y + "enter",
            C,
            l,
            w
          ), re.target = A, re.relatedTarget = be, L = re), be = L, re = S && C ? F(
            S,
            C,
            Ug
          ) : null, S !== null && qh(
            B,
            P,
            S,
            re,
            !1
          ), C !== null && be !== null && qh(
            B,
            be,
            C,
            re,
            !0
          )));
        }
        e: {
          if (S = N ? Cn(N) : window, C = S.nodeName && S.nodeName.toLowerCase(), C === "select" || C === "input" && S.type === "file")
            var ne = $o;
          else if (Fo(S))
            if (Io)
              ne = Y0;
            else {
              ne = L0;
              var Oe = H0;
            }
          else
            C = S.nodeName, !C || C.toLowerCase() !== "input" || S.type !== "checkbox" && S.type !== "radio" ? N && Ts(N.elementType) && (ne = $o) : ne = B0;
          if (ne && (ne = ne(e, N))) {
            Wo(
              B,
              ne,
              l,
              w
            );
            break e;
          }
          Oe && Oe(e, S, N);
        }
        switch (Oe = N ? Cn(N) : window, e) {
          case "focusin":
            (Fo(Oe) || Oe.contentEditable === "true") && (Ya = Oe, qs = N, Bn = null);
            break;
          case "focusout":
            Bn = qs = Ya = null;
            break;
          case "mousedown":
            Gs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Gs = !1, sf(B, l, w);
            break;
          case "selectionchange":
            if (G0) break;
          case "keydown":
          case "keyup":
            sf(B, l, w);
        }
        var he;
        if (Us)
          e: {
            switch (e) {
              case "compositionstart":
                var ge = "onCompositionStart";
                break e;
              case "compositionend":
                ge = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ge = "onCompositionUpdate";
                break e;
            }
            ge = void 0;
          }
        else
          Ba ? Ko(e, l) && (ge = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (ge = "onCompositionStart");
        ge && (Vo && l.locale !== "ko" && (Ba || ge !== "onCompositionStart" ? ge === "onCompositionEnd" && Ba && (he = Yo()) : (Cl = w, zs = "value" in Cl ? Cl.value : Cl.textContent, Ba = !0)), Oe = Zu(N, ge), 0 < Oe.length && (ge = new Qo(
          ge,
          e,
          null,
          l,
          w
        ), B.push({ event: ge, listeners: Oe }), he ? ge.data = he : (he = Jo(l), he !== null && (ge.data = he)))), (he = w0 ? D0(e, l) : _0(e, l)) && (ge = Zu(N, "onBeforeInput"), 0 < ge.length && (Oe = new Qo(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          w
        ), B.push({
          event: Oe,
          listeners: ge
        }), Oe.data = he)), wg(
          B,
          e,
          N,
          l,
          w
        );
      }
      Bh(B, t);
    });
  }
  function ri(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function Zu(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = zn(e, l), n != null && a.unshift(
        ri(e, n, i)
      ), n = zn(e, t), n != null && a.push(
        ri(e, n, i)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function Ug(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function qh(e, t, l, a, n) {
    for (var i = t._reactName, s = []; l !== null && l !== a; ) {
      var o = l, m = o.alternate, N = o.stateNode;
      if (o = o.tag, m !== null && m === a) break;
      o !== 5 && o !== 26 && o !== 27 || N === null || (m = N, n ? (N = zn(l, i), N != null && s.unshift(
        ri(l, N, m)
      )) : n || (N = zn(l, i), N != null && s.push(
        ri(l, N, m)
      ))), l = l.return;
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var Hg = /\r\n?/g, Lg = /\u0000|\uFFFD/g;
  function Gh(e) {
    return (typeof e == "string" ? e : "" + e).replace(Hg, `
`).replace(Lg, "");
  }
  function Qh(e, t) {
    return t = Gh(t), Gh(e) === t;
  }
  function Ue(e, t, l, a, n, i) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Ua(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Ua(e, "" + a);
        else return;
        break;
      case "className":
        Bi(e, "class", a);
        break;
      case "tabIndex":
        Bi(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Bi(e, l, a);
        break;
      case "style":
        Ho(e, a, i);
        return;
      case "data":
        if (t !== "object") {
          Bi(e, "data", a);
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
        a = Yi(a), e.setAttribute(l, a);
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
        a = Yi(a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = Ft);
        return;
      case "onScroll":
        a != null && Ee("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Ee("scrollend", e);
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
        l = Yi(a), e.setAttributeNS(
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
        Ee("beforetoggle", e), Ee("toggle", e), Li(e, "popover", a);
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
        Li(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = l0.get(l) || l, Li(e, l, a);
        else return;
    }
    Ce = !0;
  }
  function Nr(e, t, l, a, n, i) {
    switch (l) {
      case "style":
        Ho(e, a, i);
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
        if (typeof a == "string") Ua(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ua(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Ee("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Ee("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = Ft);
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
        if (!Mo.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), i = l.slice(2, n ? l.length - 7 : void 0), t = e[vt] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(i, t, n), typeof a == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(i, a, n);
              break e;
            }
            Ce = !0, l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : Li(e, l, a);
          }
        return;
    }
    Ce = !0;
  }
  function st(e, t, l) {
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
        Ee("error", e), Ee("load", e);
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
        Ee("invalid", e);
        var o = i = s = n = null, m = null, N = null;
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
                  N = w;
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
        Do(
          e,
          i,
          o,
          m,
          N,
          s,
          n,
          !1
        );
        return;
      case "select":
        Ee("invalid", e), a = s = i = null;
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
        t = i, l = s, e.multiple = !!a, t != null ? Ra(e, !!a, t, !1) : l != null && Ra(e, !!a, l, !0);
        return;
      case "textarea":
        Ee("invalid", e), i = n = a = null;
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
        Ro(e, a, n, i);
        return;
      case "option":
        for (m in l)
          l.hasOwnProperty(m) && (a = l[m], a != null) && (m === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : Ue(e, t, m, a, l, null));
        return;
      case "dialog":
        Ee("beforetoggle", e), Ee("toggle", e), Ee("cancel", e), Ee("close", e);
        break;
      case "iframe":
      case "object":
        Ee("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ci.length; a++)
          Ee(ci[a], e);
        break;
      case "image":
        Ee("error", e), Ee("load", e);
        break;
      case "details":
        Ee("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Ee("error", e), Ee("load", e);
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
        for (N in l)
          if (l.hasOwnProperty(N) && (a = l[N], a != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                Ue(e, t, N, a, l, null);
            }
        return;
      default:
        if (Ts(t)) {
          for (w in l)
            l.hasOwnProperty(w) && (a = l[w], a !== void 0 && Nr(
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
  var Bg = {};
  function Yg(e, t, l, a) {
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
        var n = null, i = null, s = null, o = null, m = null, N = null, w = null;
        for (C in l) {
          var B = l[C];
          if (l.hasOwnProperty(C) && B != null)
            switch (C) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                m = B;
              default:
                a.hasOwnProperty(C) || Ue(e, t, C, null, a, B);
            }
        }
        for (var S in a) {
          var C = a[S];
          if (B = l[S], a.hasOwnProperty(S) && (C != null || B != null))
            switch (S) {
              case "type":
                C !== B && (Ce = !0), i = C;
                break;
              case "name":
                C !== B && (Ce = !0), n = C;
                break;
              case "checked":
                C !== B && (Ce = !0), N = C;
                break;
              case "defaultChecked":
                C !== B && (Ce = !0), w = C;
                break;
              case "value":
                C !== B && (Ce = !0), s = C;
                break;
              case "defaultValue":
                C !== B && (Ce = !0), o = C;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (C != null)
                  throw Error(r(137, t));
                break;
              default:
                C !== B && Ue(
                  e,
                  t,
                  S,
                  C,
                  a,
                  B
                );
            }
        }
        Ns(
          e,
          s,
          o,
          m,
          N,
          w,
          i,
          n
        );
        return;
      case "select":
        C = s = o = S = null;
        for (i in l)
          if (m = l[i], l.hasOwnProperty(i) && m != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                C = m;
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
                i !== m && (Ce = !0), S = i;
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
        t = o, l = s, a = C, S != null ? Ra(e, !!l, S, !1) : !!a != !!l && (t != null ? Ra(e, !!l, t, !0) : Ra(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        C = S = null;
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
                n !== i && (Ce = !0), S = n;
                break;
              case "defaultValue":
                n !== i && (Ce = !0), C = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(r(91));
                break;
              default:
                n !== i && Ue(e, t, s, n, a, i);
            }
        _o(e, S, C);
        return;
      case "option":
        for (var P in l)
          S = l[P], l.hasOwnProperty(P) && S != null && !a.hasOwnProperty(P) && (P === "selected" ? e.selected = !1 : Ue(
            e,
            t,
            P,
            null,
            a,
            S
          ));
        for (m in a)
          S = a[m], C = l[m], a.hasOwnProperty(m) && S !== C && (S != null || C != null) && (m === "selected" ? (S !== C && (Ce = !0), e.selected = S && typeof S != "function" && typeof S != "symbol") : Ue(
            e,
            t,
            m,
            S,
            a,
            C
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
        for (var re in l)
          S = l[re], l.hasOwnProperty(re) && S != null && !a.hasOwnProperty(re) && Ue(e, t, re, null, a, S);
        for (N in a)
          if (S = a[N], C = l[N], a.hasOwnProperty(N) && S !== C && (S != null || C != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (S != null)
                  throw Error(r(137, t));
                break;
              default:
                Ue(
                  e,
                  t,
                  N,
                  S,
                  a,
                  C
                );
            }
        return;
      default:
        if (Ts(t)) {
          for (var be in l)
            S = l[be], l.hasOwnProperty(be) && S !== void 0 && !a.hasOwnProperty(be) && Nr(
              e,
              t,
              be,
              void 0,
              a,
              S
            );
          for (w in a)
            S = a[w], C = l[w], !a.hasOwnProperty(w) || S === C || S === void 0 && C === void 0 || Nr(
              e,
              t,
              w,
              S,
              a,
              C
            );
          return;
        }
    }
    for (var j in l)
      S = l[j], l.hasOwnProperty(j) && S != null && !a.hasOwnProperty(j) && Ue(e, t, j, null, a, S);
    for (B in a)
      S = a[B], C = l[B], !a.hasOwnProperty(B) || S === C || S == null && C == null || Ue(e, t, B, S, a, C);
  }
  function Xh(e) {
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
  function qg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], i = n.transferSize, s = n.initiatorType, o = n.duration;
        if (i && o && Xh(s)) {
          for (s = 0, o = n.responseEnd, a += 1; a < l.length; a++) {
            var m = l[a], N = m.startTime;
            if (N > o) break;
            var w = m.transferSize, B = m.initiatorType;
            w && Xh(B) && (m = m.responseEnd, s += w * (m < o ? 1 : (o - N) / (m - N)));
          }
          if (--a, t += 8 * (i + s) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Er = null, Tr = null;
  function oi(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Vh(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Zh(e, t) {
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
  function kh(e, t, l, a) {
    return l = oi(
      l
    ).createElement(e), l[lt] = a, l[vt] = t, st(l, e, t), $e(l), l;
  }
  function Mr(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Or = null;
  function Gg() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Or ? !1 : (Or = e, !0) : (Or = null, !1);
  }
  var Ar = typeof setTimeout == "function" ? setTimeout : void 0, Qg = typeof clearTimeout == "function" ? clearTimeout : void 0, Kh = typeof Promise == "function" ? Promise : void 0, Jh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Ar, Xg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Kh < "u" ? function(e) {
    return Kh.resolve(null).then(e).catch(Vg);
  } : Ar;
  function Vg(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Fl(e) {
    return e === "head";
  }
  function Fh(e, t) {
    var l = t, a = 0;
    do {
      var n = l.nextSibling;
      if (e.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(n), bn(t);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Hr(
            e.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = e.ownerDocument.head, Hr(l);
          for (var i = l.firstChild; i; ) {
            var s = i.nextSibling, o = i.nodeName;
            i[An] || o === "SCRIPT" || o === "STYLE" || o === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = s;
          }
        } else
          l === "body" && Hr(e.ownerDocument.body);
      l = n;
    } while (l);
    bn(t);
  }
  function Wh(e, t) {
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
  function $h(e, t, l) {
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
  function Ih(e, t) {
    e = e.style, t = t.style;
    var l = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (l = t.display, e.display = l == null || typeof l == "boolean" ? "" : l, l = t.margin, l != null ? e.margin = l : (l = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = l == null || typeof l == "boolean" ? "" : l, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Zg(e, t, l) {
    return l = l.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= l.innerHeight && e.left <= l.innerWidth
    };
  }
  function Cr(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return Zg(t, l, e);
  }
  function kg(e) {
    return e.documentElement.clientHeight;
  }
  function Kg(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Jg(e, t, l, a, n, i, s, o, m) {
    var N = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var w = N.startViewTransition({
        update: function() {
          var S = N.defaultView, C = S.navigation && S.navigation.transition, P = N.fonts.status;
          a();
          var re = [];
          if (P === "loaded" && (kg(N), N.fonts.status === "loading" && re.push(N.fonts.ready)), P = re.length, e !== null)
            for (var be = e.suspenseyImages, j = 0, y = 0; y < be.length; y++) {
              var A = be[y];
              if (!A.complete) {
                var L = A.getBoundingClientRect();
                if (0 < L.bottom && 0 < L.right && L.top < S.innerHeight && L.left < S.innerWidth) {
                  if (j += bm(A), j > Ju) {
                    re.length = P;
                    break;
                  }
                  A = new Promise(
                    Kg.bind(A)
                  ), re.push(A);
                }
              }
            }
          if (0 < re.length)
            return S = Promise.race([
              Promise.all(re),
              new Promise(function(ne) {
                return setTimeout(ne, 500);
              })
            ]).then(n, n), (C ? Promise.allSettled([C.finished, S]) : S).then(i, i);
          if (n(), C)
            return C.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      N.__reactViewTransition = w;
      var B = [];
      return w.ready.then(
        function() {
          for (var S = N.documentElement.getAnimations({
            subtree: !0
          }), C = 0; C < S.length; C++) {
            var P = S[C], re = P.effect, be = re.pseudoElement;
            if (be != null && be.startsWith("::view-transition")) {
              B.push(P), P = re.getKeyframes();
              for (var j = be = void 0, y = !0, A = 0; A < P.length; A++) {
                var L = P[A], ne = L.width;
                if (be === void 0) be = ne;
                else if (be !== ne) {
                  y = !1;
                  break;
                }
                if (ne = L.height, j === void 0) j = ne;
                else if (j !== ne) {
                  y = !1;
                  break;
                }
                delete L.width, delete L.height, L.transform === "none" && delete L.transform;
              }
              y && be !== void 0 && j !== void 0 && (re.setKeyframes(P), y = getComputedStyle(
                re.target,
                re.pseudoElement
              ), y.width !== be || y.height !== j) && (y = P[0], y.width = be, y.height = j, y = P[P.length - 1], y.width = be, y.height = j, re.setKeyframes(P));
            }
          }
          s();
        },
        function(S) {
          N.__reactViewTransition === w && (N.__reactViewTransition = null);
          try {
            typeof S == "object" && S !== null && S.name === "InvalidStateError" && (S.message === "View transition was skipped because document visibility state is hidden." || S.message === "Skipping view transition because document visibility state has become hidden." || S.message === "Skipping view transition because viewport size changed." || S.message === "Transition was aborted because of invalid state") && (S = null), S !== null && m(S);
          } finally {
            a(), n(), s();
          }
        }
      ), w.finished.finally(function() {
        for (var S = 0; S < B.length; S++)
          B[S].cancel();
        N.__reactViewTransition === w && (N.__reactViewTransition = null), o();
      }), w;
    } catch {
      return a(), n(), s(), null;
    }
  }
  function Ea(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Ea.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : $({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Ea.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var i = l[n].effect;
      i !== null && i.target === e && i.pseudoElement === t && a.push(l[n]);
    }
    return a;
  }, Ea.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Ph(e) {
    return {
      name: e,
      group: new Ea("group", e),
      imagePair: new Ea("image-pair", e),
      old: new Ea("old", e),
      new: new Ea("new", e)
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
      if (tm(i, e, t, l) === -1) {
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
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = hn(l), i.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: o,
          cleanup: n
        }), g(
          this._fragmentFiber.child,
          !1,
          Fg,
          e,
          o,
          a
        );
      }
      this._eventListeners = i;
    }
  };
  function Fg(e, t, l, a) {
    return K(e).addEventListener(
      t,
      l,
      a
    ), !1;
  }
  Dt.prototype.removeEventListener = function(e, t, l) {
    var a = this._eventListeners;
    if (a !== null && (t = tm(
      a,
      e,
      t,
      l
    ), t !== -1)) {
      var n = a[t];
      l = n.attachedListener;
      var i = n.cleanup;
      n = hn(n.optionsOrUseCapture), g(
        this._fragmentFiber.child,
        !1,
        Wg,
        e,
        l,
        n
      ), a.splice(t, 1), i !== null && i();
    }
  };
  function Wg(e, t, l, a) {
    return K(e).removeEventListener(
      t,
      l,
      a
    ), !1;
  }
  function hn(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function em(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function tm(e, t, l, a) {
    if (e.length === 0) return -1;
    a = em(a);
    for (var n = 0; n < e.length; n++) {
      var i = e[n];
      if (i.type === t && i.listener === l && em(i.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Dt.prototype.dispatchEvent = function(e) {
    var t = O(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = K(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.addEventListener(
            i.type,
            i.attachedListener,
            hn(i.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), l)
        for (n = 0; n < l.length; n++)
          i = l[n], a.removeEventListener(
            i.type,
            i.attachedListener,
            hn(i.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Dt.prototype.focus = function(e) {
    g(
      this._fragmentFiber.child,
      !0,
      lm,
      e,
      void 0,
      void 0
    );
  };
  function lm(e, t) {
    return e.tag === 6 ? !1 : (e = K(e), cp(e, t));
  }
  Dt.prototype.focusLast = function(e) {
    var t = [];
    g(
      this._fragmentFiber.child,
      !0,
      zr,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !lm(t[l], e); l--) ;
  };
  function zr(e, t) {
    return t.push(e), !1;
  }
  Dt.prototype.blur = function() {
    var e = O(
      this._fragmentFiber
    );
    e !== null && (e = K(e), e = oi(e).activeElement, e !== null && g(
      this._fragmentFiber.child,
      !1,
      $g,
      e,
      void 0,
      void 0
    ));
  };
  function $g(e, t) {
    return e.tag === 6 ? !1 : (e = K(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Dt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), g(
      this._fragmentFiber.child,
      !1,
      Ig,
      e,
      void 0,
      void 0
    );
  };
  function Ig(e, t) {
    return e.tag === 6 || (e = K(e), t.observe(e)), !1;
  }
  Dt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), g(
        this._fragmentFiber.child,
        !1,
        Pg,
        e,
        void 0,
        void 0
      );
      for (var l = t = 0; l < Kt.length; l++) {
        var a = Kt[l];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : Kt[t++] = a;
      }
      Kt.length = t;
    }
  };
  function Pg(e, t) {
    return e.tag === 6 || (e = K(e), t.unobserve(e)), !1;
  }
  var Kt = [], wr = !1;
  function ep(e, t, l) {
    Kt.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), wr || (wr = !0, rp(function() {
      wr = !1;
      var a = Kt;
      Kt = [];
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
      tp,
      e,
      void 0,
      void 0
    ), e;
  };
  function tp(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = K(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Dt.prototype.getRootNode = function(e) {
    var t = O(
      this._fragmentFiber
    );
    return t === null ? this : K(t).getRootNode(e);
  }, Dt.prototype.compareDocumentPosition = function(e) {
    var t = O(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    g(
      this._fragmentFiber.child,
      !1,
      zr,
      l,
      void 0,
      void 0
    );
    var a = K(t);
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
      return l === e ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = R(t)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (e = K(l).compareDocumentPosition(
        e
      ), n = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = K(l[0]), n = K(l[l.length - 1]);
    var i = H(this._fragmentFiber) ? t.parentElement : a;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = i.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var s = t.compareDocumentPosition(e), o = n.compareDocumentPosition(e), m = s & Node.DOCUMENT_POSITION_CONTAINED_BY || o & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return o = a && i && s & Node.DOCUMENT_POSITION_FOLLOWING && o & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || i && n === e || m || o ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !i && n === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : s, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || lp(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function lp(e, t, l, a, n) {
    var i = aa(n);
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
        for (i = t, t = O(t); i !== null; ) {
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!i) && !(t = i === l) && (t = F(
      l,
      i,
      de
    ), t === null ? t = !1 : (g(
      t,
      !0,
      te,
      i,
      l
    ), i = x, x = null, t = i !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!i) && !(t = i === a) && (t = F(
      a,
      i,
      de
    ), t === null ? t = !1 : (g(
      t,
      !0,
      ie,
      i,
      a
    ), i = x, ae = x = null, t = i !== null)), t) : !1;
  }
  function am(e, t) {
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
      zr,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var a = R(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || O(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = K(a), am(e, l);
        return;
      }
      if (a = K(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = l ? t.length - 1 : 0; a !== (l ? -1 : t.length); ) {
      var n = t[a];
      n.tag === 6 ? (n = K(n), am(n, l)) : K(n).scrollIntoView(e), a += l ? -1 : 1;
    }
  };
  function ap(e, t) {
    return e = K(e), nm(e, t), !1;
  }
  function nm(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function im(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.addEventListener(
          n.type,
          n.attachedListener,
          hn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(i) {
      for (var s = 0, o = 0; o < Kt.length; o++) {
        var m = Kt[o];
        (m.fragmentInstance !== t || m.observer !== i || m.instance !== e) && (Kt[s++] = m);
      }
      Kt.length = s, i.observe(e);
    }), nm(e, t));
  }
  function np(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.removeEventListener(
          n.type,
          n.attachedListener,
          hn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? ep(
        t,
        i,
        e
      ) : i.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Dr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Dr(l), Hi(l);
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
  function ip(e, t, l, a) {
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
      if (e = qt(e.nextSibling), e === null) break;
    }
    return null;
  }
  function up(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = qt(e.nextSibling), e === null)) return null;
    return e;
  }
  function um(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = qt(e.nextSibling), e === null)) return null;
    return e;
  }
  function _r(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Rr(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function sp(e, t) {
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
  function qt(e) {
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
  var Ur = null;
  function sm(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return qt(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function cm(e) {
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
  function cp(e, t) {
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
  function rp(e) {
    Jh(function() {
      Jh(function(t) {
        return e(t);
      });
    });
  }
  function rm(e, t, l) {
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
  function om(e, t, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Ue(e, t, a, null, Bg, n);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Ft && (e.onclick = null), Hi(e);
  }
  function Hr(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Hi(e);
  }
  var Gt = /* @__PURE__ */ new Map(), fm = /* @__PURE__ */ new Set();
  function fi(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var jl = Z.d;
  Z.d = {
    f: op,
    r: fp,
    D: dp,
    C: hp,
    L: mp,
    m: vp,
    X: pp,
    S: gp,
    M: yp
  };
  function op() {
    var e = jl.f(), t = Yu();
    return e || t;
  }
  function fp(e) {
    var t = wa(e);
    t !== null && t.tag === 5 && t.type === "form" ? hd(t) : jl.r(e);
  }
  var mn = typeof document > "u" ? null : document;
  function dm(e, t, l) {
    var a = mn;
    if (a && typeof t == "string" && t) {
      var n = _t(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), fm.has(n) || (fm.add(n), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(n) === null && (t = a.createElement("link"), st(t, "link", e), $e(t), a.head.appendChild(t)));
    }
  }
  function dp(e) {
    jl.D(e), dm("dns-prefetch", e, null);
  }
  function hp(e, t) {
    jl.C(e, t), dm("preconnect", e, t);
  }
  function mp(e, t, l) {
    jl.L(e, t, l);
    var a = mn;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + _t(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + _t(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + _t(
        l.imageSizes
      ) + '"]')) : n += '[href="' + _t(e) + '"]';
      var i = n;
      switch (t) {
        case "style":
          i = vn(e);
          break;
        case "script":
          i = gn(e);
      }
      if (!(Gt.has(i) || (e = $(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), Gt.set(i, e), a.querySelector(n) !== null || t === "style" && a.querySelector(di(i)) || t === "script" && a.querySelector(hi(i))))) {
        var s = a.createElement("link");
        st(s, "link", e), t === "style" && (s[Ui] = !0, s.onload = s.onerror = function() {
          Eo(s);
        }), $e(s), a.head.appendChild(s);
      }
    }
  }
  function vp(e, t) {
    jl.m(e, t);
    var l = mn;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + _t(a) + '"][href="' + _t(e) + '"]', i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = gn(e);
      }
      if (!Gt.has(i) && (e = $({ rel: "modulepreload", href: e }, t), Gt.set(i, e), l.querySelector(n) === null)) {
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
        a = l.createElement("link"), st(a, "link", e), $e(a), l.head.appendChild(a);
      }
    }
  }
  function gp(e, t, l) {
    jl.S(e, t, l);
    var a = mn;
    if (a && e) {
      var n = Da(a).hoistableStyles, i = vn(e);
      t = t || "default";
      var s = n.get(i);
      if (!s) {
        var o = { loading: 0, preload: null };
        if (s = a.querySelector(
          di(i)
        ))
          o.loading = 5;
        else {
          e = $(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = Gt.get(i)) && Lr(e, l);
          var m = s = a.createElement("link");
          $e(m), st(m, "link", e), m._p = new Promise(function(N, w) {
            m.onload = N, m.onerror = w;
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
  function pp(e, t) {
    jl.X(e, t);
    var l = mn;
    if (l && e) {
      var a = Da(l).hoistableScripts, n = gn(e), i = a.get(n);
      i || (i = l.querySelector(hi(n)), i || (e = $({ src: e, async: !0 }, t), (t = Gt.get(n)) && Br(e, t), i = l.createElement("script"), $e(i), st(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function yp(e, t) {
    jl.M(e, t);
    var l = mn;
    if (l && e) {
      var a = Da(l).hoistableScripts, n = gn(e), i = a.get(n);
      i || (i = l.querySelector(hi(n)), i || (e = $({ src: e, async: !0, type: "module" }, t), (t = Gt.get(n)) && Br(e, t), i = l.createElement("script"), $e(i), st(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function hm(e, t, l, a) {
    var n = (n = Ml.current) ? fi(n) : null;
    if (!n) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = vn(l.href), t = Da(
          n
        ).hoistableStyles, a = t.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = vn(l.href);
          var i = Da(
            n
          ).hoistableStyles, s = i.get(e);
          if (s || (n = n.ownerDocument || n, s = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(e, s), (i = n.querySelector(
            di(e)
          )) ? i._p || (s.instance = i, s.state.loading = 5) : (i = Gt.get(e), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Gt.set(e, i)), bp(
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
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = gn(l), t = Da(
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
  function vn(e) {
    return 'href="' + _t(e) + '"';
  }
  function di(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function mm(e) {
    return $({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function bp(e, t, l, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Ui] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Ui] = !0, t.onload = t.onerror = Eo.bind(null, t), st(t, "link", l), $e(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function gn(e) {
    return '[src="' + _t(e) + '"]';
  }
  function hi(e) {
    return "script[async]" + e;
  }
  function vm(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + _t(l.href) + '"]'
          );
          if (a)
            return t.instance = a, $e(a), a;
          var n = $({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), $e(a), st(a, "style", n), ku(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          n = vn(l.href);
          var i = e.querySelector(
            di(n)
          );
          if (i)
            return t.state.loading |= 4, t.instance = i, $e(i), i;
          a = mm(l), (n = Gt.get(n)) && Lr(a, n), i = (e.ownerDocument || e).createElement("link"), $e(i);
          var s = i;
          return s._p = new Promise(function(o, m) {
            s.onload = o, s.onerror = m;
          }), st(i, "link", a), t.state.loading |= 4, ku(i, l.precedence, e), t.instance = i;
        case "script":
          return i = gn(l.src), (n = e.querySelector(
            hi(i)
          )) ? (t.instance = n, $e(n), n) : (a = l, (n = Gt.get(i)) && (a = $({}, l), Br(a, n)), e = e.ownerDocument || e, n = e.createElement("script"), $e(n), st(n, "link", a), e.head.appendChild(n), t.instance = n);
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
  function Lr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Br(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Ku = null;
  function gm(e, t, l) {
    if (Ku === null) {
      var a = /* @__PURE__ */ new Map(), n = Ku = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Ku, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), n = 0; n < l.length; n++) {
      var i = l[n];
      if (!(i[An] || i[lt] || e === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var s = i.getAttribute(t) || "";
        s = e + s;
        var o = a.get(s);
        o ? o.push(i) : a.set(s, [i]);
      }
    }
    return a;
  }
  function Yr(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function xp(e, t, l) {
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
  function pm(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function ym(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function bm(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function xm(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += bm(t), e.suspenseyImages.push(t)), e = Np.bind(e), t.decode().then(e, e));
  }
  function Sp(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = vn(a.href), i = t.querySelector(
          di(n)
        );
        if (i) {
          t = i._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = mi.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = i, $e(i);
          return;
        }
        i = t.ownerDocument || t, a = mm(a), (n = Gt.get(n)) && Lr(a, n), i = i.createElement("link"), $e(i);
        var s = i;
        s._p = new Promise(function(o, m) {
          s.onload = o, s.onerror = m;
        }), st(i, "link", a), l.instance = i;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = mi.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var Ju = 0;
  function jp(e, t) {
    return e.stylesheets && e.count === 0 && Wu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && Wu(e, e.stylesheets), e.unsuspend) {
          var i = e.unsuspend;
          e.unsuspend = null, i();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Ju === 0 && (Ju = 62500 * qg());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Wu(e, e.stylesheets), e.unsuspend)) {
            var i = e.unsuspend;
            e.unsuspend = null, i();
          }
        },
        (e.imgBytes > Ju ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function Sm(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Wu(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function mi() {
    this.count--, Sm(this);
  }
  function Np() {
    this.imgCount--, Sm(this);
  }
  var Fu = null;
  function Wu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Fu = /* @__PURE__ */ new Map(), t.forEach(Ep, e), Fu = null, mi.call(e));
  }
  function Ep(e, t) {
    if (!(t.state.loading & 4)) {
      var l = Fu.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Fu.set(e, l);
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
  var pn = {
    $$typeof: Q,
    Provider: null,
    Consumer: null,
    _currentValue: De,
    _currentValue2: De,
    _threadCount: 0
  };
  function Tp(e, t, l, a, n, i, s, o, m) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = bs(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = bs(0), this.hiddenUpdates = bs(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = m, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function jm(e, t, l, a, n, i, s, o, m, N, w, B) {
    return e = new Tp(
      e,
      t,
      l,
      s,
      m,
      N,
      w,
      B,
      o
    ), t = 1, i === !0 && (t |= 24), i = gt(3, null, null, t), e.current = i, i.stateNode = e, t = ec(), t.refCount++, e.pooledCache = t, t.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, nc(i), e;
  }
  function Nm(e) {
    return e ? (e = Qa, e) : Qa;
  }
  function Em(e, t, l, a, n, i) {
    n = Nm(n), a.context === null ? a.context = n : a.pendingContext = n, a = Ll(t), a.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (a.callback = i), l = Bl(e, a, t), l !== null && (xt(l, e, t), Zn(l, e, t));
  }
  function Tm(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function qr(e, t) {
    Tm(e, t), (e = e.alternate) && Tm(e, t);
  }
  function Mm(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = sa(e, 67108864);
      t !== null && xt(t, e, 67108864), qr(e, 67108864);
    }
  }
  function Om(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = wt();
      t = xs(t);
      var l = sa(e, t);
      l !== null && xt(l, e, t), qr(e, t);
    }
  }
  var yn = !0;
  function Mp(e, t, l, a) {
    var n = ce.T;
    ce.T = null;
    var i = Z.p;
    try {
      Z.p = 2, Gr(e, t, l, a);
    } finally {
      Z.p = i, ce.T = n;
    }
  }
  function Op(e, t, l, a) {
    var n = ce.T;
    ce.T = null;
    var i = Z.p;
    try {
      Z.p = 8, Gr(e, t, l, a);
    } finally {
      Z.p = i, ce.T = n;
    }
  }
  function Gr(e, t, l, a) {
    if (yn) {
      var n = Qr(a);
      if (n === null)
        jr(
          e,
          t,
          a,
          $u,
          l
        ), Cm(e, a);
      else if (Cp(
        n,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (Cm(e, a), t & 4 && -1 < Ap.indexOf(e)) {
        for (; n !== null; ) {
          var i = wa(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var s = la(i.pendingLanes);
                  if (s !== 0) {
                    var o = i;
                    for (o.pendingLanes |= 2, o.entangledLanes |= 2; s; ) {
                      var m = 1 << 31 - Et(s);
                      o.entanglements[1] |= m, s &= ~m;
                    }
                    il(i), (ze & 6) === 0 && (Hu = jt() + 500, si(0));
                  }
                }
                break;
              case 31:
              case 13:
                o = sa(i, 2), o !== null && xt(o, i, 2), Yu(), qr(i, 2);
            }
          if (i = Qr(a), i === null && jr(
            e,
            t,
            a,
            $u,
            l
          ), i === n) break;
          n = i;
        }
        n !== null && a.stopPropagation();
      } else
        jr(
          e,
          t,
          a,
          null,
          l
        );
    }
  }
  function Qr(e) {
    return e = Os(e), Xr(e);
  }
  var $u = null;
  function Xr(e) {
    if ($u = null, e = aa(e), e !== null) {
      var t = p(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = M(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = T(t), e !== null) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return $u = e, null;
  }
  function Am(e) {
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
        switch (qv()) {
          case fo:
            return 2;
          case ho:
            return 8;
          case zi:
          case Gv:
            return 32;
          case mo:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Vr = !1, Wl = null, $l = null, Il = null, vi = /* @__PURE__ */ new Map(), gi = /* @__PURE__ */ new Map(), Pl = [], Ap = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Cm(e, t) {
    switch (e) {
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
    }, t !== null && (t = wa(t), t !== null && Mm(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function Cp(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return Wl = pi(
          Wl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return $l = pi(
          $l,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return Il = pi(
          Il,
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
  function zm(e) {
    var t = aa(e.target);
    if (t !== null) {
      var l = p(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = M(l), t !== null) {
            e.blockedOn = t, So(e.priority, function() {
              Om(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = T(l), t !== null) {
            e.blockedOn = t, So(e.priority, function() {
              Om(l);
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
  function Iu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = Qr(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Ms = a, l.target.dispatchEvent(a), Ms = null;
      } else
        return t = wa(l), t !== null && Mm(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function wm(e, t, l) {
    Iu(e) && l.delete(t);
  }
  function zp() {
    Vr = !1, Wl !== null && Iu(Wl) && (Wl = null), $l !== null && Iu($l) && ($l = null), Il !== null && Iu(Il) && (Il = null), vi.forEach(wm), gi.forEach(wm);
  }
  function Pu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Vr || (Vr = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      zp
    )));
  }
  var es = null;
  function Dm(e) {
    es !== e && (es = e, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        es === e && (es = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], n = e[t + 2];
          if (typeof a != "function") {
            if (Xr(a || l) === null)
              continue;
            break;
          }
          var i = wa(l);
          i !== null && (e.splice(t, 3), t -= 3, Tc(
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
  function bn(e) {
    function t(m) {
      return Pu(m, e);
    }
    Wl !== null && Pu(Wl, e), $l !== null && Pu($l, e), Il !== null && Pu(Il, e), vi.forEach(t), gi.forEach(t);
    for (var l = 0; l < Pl.length; l++) {
      var a = Pl[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Pl.length && (l = Pl[0], l.blockedOn === null); )
      zm(l), l.blockedOn === null && Pl.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], i = l[a + 1], s = n[vt] || null;
        if (typeof i == "function")
          s || Dm(l);
        else if (s) {
          var o = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, s = i[vt] || null)
              o = s.formAction;
            else if (Xr(n) !== null) continue;
          } else o = s.action;
          typeof o == "function" ? l[a + 1] = o : (l.splice(a, 3), a -= 3), Dm(l);
        }
      }
  }
  function _m() {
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
  function Zr(e) {
    this._internalRoot = e;
  }
  ts.prototype.render = Zr.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var l = t.current, a = wt();
    Em(l, a, e, t, null, null);
  }, ts.prototype.unmount = Zr.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Em(e.current, 2, null, e, null, null), Yu(), t[za] = null;
    }
  };
  function ts(e) {
    this._internalRoot = e;
  }
  ts.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = xo();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < Pl.length && t !== 0 && t < Pl[l].priority; l++) ;
      Pl.splice(l, 0, e), l === 0 && zm(e);
    }
  };
  var Rm = f.version;
  if (Rm !== "19.3.1")
    throw Error(
      r(
        527,
        Rm,
        "19.3.1"
      )
    );
  Z.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = _(t), e = e !== null ? z(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var wp = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ce,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ls = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ls.isDisabled && ls.supportsFiber)
      try {
        Tn = ls.inject(
          wp
        ), Nt = ls;
      } catch {
      }
  }
  return bi.createRoot = function(e, t) {
    if (!h(e)) throw Error(r(299));
    var l = !1, a = "", n = Nd, i = Ed, s = Td;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (i = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = jm(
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
      _m
    ), e[za] = t.current, Sr(e), new Zr(t);
  }, bi.hydrateRoot = function(e, t, l) {
    if (!h(e)) throw Error(r(299));
    var a = !1, n = "", i = Nd, s = Ed, o = Td, m = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (s = l.onCaughtError), l.onRecoverableError !== void 0 && (o = l.onRecoverableError), l.formState !== void 0 && (m = l.formState)), t = jm(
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
      _m
    ), t.context = Nm(null), l = t.current, a = wt(), a = xs(a), n = Ll(a), n.callback = null, Bl(l, n, a), l = a, t.current.lanes = l, On(t, l), il(t), e[za] = t.current, Sr(e), new ts(t);
  }, bi.version = "19.3.1", bi;
}
var Zm;
function Qp() {
  if (Zm) return Fr.exports;
  Zm = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (f) {
        console.error(f);
      }
  }
  return c(), Fr.exports = Gp(), Fr.exports;
}
var Xp = Qp();
const xi = `function solve(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
}`, km = [
  { name: "Arrays", x: 70, y: 70, line: "main" },
  { name: "Strings", x: 250, y: 70, line: "main" },
  { name: "Hashing", x: 430, y: 70, line: "main" },
  { name: "Stacks", x: 610, y: 70, line: "main" },
  { name: "Binary search", x: 770, y: 70, line: "main" },
  { name: "Linked lists", x: 250, y: 170, line: "exp" },
  { name: "Trees", x: 430, y: 170, line: "exp" },
  { name: "Dynamic programming", x: 650, y: 170, line: "exp" }
];
function Vp({ paused: c }) {
  const f = D.useRef(null), d = D.useRef(null), [r, h] = D.useState(!1), [p, M] = D.useState(0);
  D.useEffect(() => {
    const E = new IntersectionObserver(
      (_) => {
        for (const z of _)
          z.isIntersecting && (z.target.classList.add("seen"), z.target === d.current && h(!0), E.unobserve(z.target));
      },
      { threshold: 0.15 }
    );
    return f.current?.querySelectorAll("section").forEach((_) => E.observe(_)), () => E.disconnect();
  }, []), D.useEffect(() => {
    const E = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (c || E) {
      M(xi.length);
      return;
    }
    if (!r) return;
    let _ = 0;
    const z = window.setInterval(() => {
      _ = Math.min(xi.length, _ + 4), M(_), _ >= xi.length && clearInterval(z);
    }, 32);
    return () => clearInterval(z);
  }, [r, c]);
  const T = p >= xi.length;
  return /* @__PURE__ */ u.jsx("section", { className: "guide", ref: f, "data-paused": c, children: /* @__PURE__ */ u.jsxs("div", { className: "page", children: [
    /* @__PURE__ */ u.jsx("ul", { className: "languages", "aria-label": "Supported languages", children: ["JavaScript", "Python", "Java", "C++", "C"].map((E) => /* @__PURE__ */ u.jsx("li", { children: E }, E)) }),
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
          "data-done": T,
          children: [
            /* @__PURE__ */ u.jsxs("div", { className: "story-editor panel", children: [
              /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "1 · Code in 5 languages" }),
              /* @__PURE__ */ u.jsxs("pre", { className: "story-code", "aria-label": "Sample solution code", children: [
                xi.slice(0, p),
                !T && !c && /* @__PURE__ */ u.jsx("span", { className: "caret-block" })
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
        /* @__PURE__ */ u.jsx("a", { className: "action primary", href: "#battles", children: "Try a sample battle →" }),
        /* @__PURE__ */ u.jsx("a", { className: "action secondary", href: "#tournaments", children: "Explore tournaments" })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("section", { className: "metro-section", children: [
      /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "25 original problems" }),
      /* @__PURE__ */ u.jsx("h2", { children: "Topics on the practice line" }),
      /* @__PURE__ */ u.jsx("p", { children: "Follow the metro line from fundamentals to dynamic programming. Every problem includes examples, constraints, and five-language starters." }),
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
            km.map((E) => /* @__PURE__ */ u.jsxs("g", { className: "metro-station", children: [
              /* @__PURE__ */ u.jsx(
                "circle",
                {
                  cx: E.x,
                  cy: E.y,
                  r: "10",
                  className: "station-dot " + E.line
                }
              ),
              /* @__PURE__ */ u.jsx(
                "text",
                {
                  x: E.x,
                  y: E.y + (E.y < 120 ? -22 : 28),
                  textAnchor: "middle",
                  children: E.name
                }
              )
            ] }, E.name))
          ]
        }
      ) }),
      /* @__PURE__ */ u.jsx("ul", { className: "metro-chips", "aria-label": "Problem topics", children: km.map((E) => /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsx("a", { href: "#problems", children: E.name }) }, E.name)) })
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
          "C, C++, Java, Python and JavaScript."
        ],
        [
          "Is code really judged?",
          "Local accounts can run supported problems against test cases. Guest battles are simulated and guest attempts are ungraded."
        ]
      ].map(([E, _]) => /* @__PURE__ */ u.jsxs("details", { children: [
        /* @__PURE__ */ u.jsx("summary", { children: E }),
        /* @__PURE__ */ u.jsx("p", { children: _ })
      ] }, E))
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
  let p = !1, M = !1, T, E, _ = 0;
  const z = [0, 1].map((J) => Array.from({ length: J ? 86 : 245 }, () => [Math.random() * 1910, Math.random() * 1e3, Math.random()]));
  function g(J, ee) {
    const k = ee === 1;
    r.strokeStyle = k ? "#aadfff55" : "#86bfff33", r.lineWidth = k ? 1.7 : 1, r.beginPath();
    for (const [W, le, I] of z[ee]) {
      const Q = (le + J * ((k ? 750 : 330) + I * 130)) % 1e3, U = W - Q * 0.21, X = (k ? 25 : 10) + I * 9;
      r.moveTo(U, Q), r.lineTo(U - X * 0.21, Q + X);
    }
    if (r.stroke(), r.lineWidth = 1, !!k)
      for (let W = 0; W < 16; W++) {
        const le = (J * 2.8 + W * 0.731) % 1;
        if (le > 0.56) continue;
        const I = 154 + W * 67 % 352, Q = 854 - (I - 154) * 0.035;
        for (const U of [-1, 1]) R(I + U * le * 12, Q - 65 * le * (0.56 - le), 3, 2, "#c1eaff99");
      }
  }
  function O(J) {
    for (let ee = 0; ee < 26; ee++) {
      const k = 26 + ee % 5 * 7, W = J * 1.6 + ee * 3, le = (ee * 173 + J * k) % 980, I = (ee * 719 + J * k * 1.5) % 1760 + Math.sin(W) * 13 - 44, Q = 2 + Math.abs(Math.cos(W)) * 6;
      R(I, le, Q, 4, "#ea7586bb"), R(I + 2, le - 2, Q * 0.6, 3, "#ffced3");
    }
  }
  let H = -1;
  function R(J, ee, k, W, le) {
    r.fillStyle = le, r.fillRect(Math.round(J), Math.round(ee), Math.round(k), Math.round(W));
  }
  function G(J, ee, k, W) {
    const le = r.createRadialGradient(J, ee, 0, J, ee, k);
    le.addColorStop(0, W), le.addColorStop(1, "transparent"), r.fillStyle = le, r.fillRect(J - k, ee - k, k * 2, k * 2);
  }
  function K(J, ee, k, W, le) {
    const I = Math.floor(J * 12) % 6, Q = Math.max(0, 1 - Math.abs(le - Math.round(le)) * 6), U = Q * (2 - Q) * 6, X = [[-6, 0, 4, -3], [-4, -2, 2, 0], [-2, -4, 0, 0], [4, -3, -6, 0], [2, 0, -4, -2], [0, 0, -2, -4]][I], V = "#080e21", b = "#8296b9", q = "#253755";
    r.save(), r.translate(ee, k), r.scale(W / 34, W / 34), R(-6, -1, 12, 1, "#0008"), r.translate(0, -U - (I % 3 === 0 ? 1 : 0));
    function oe(ve, me, v, Y, se) {
      const fe = Math.max(Math.abs(v - ve), Math.abs(Y - me));
      for (let xe = 0; xe <= fe; xe++) R(ve + (v - ve) * xe / fe, me + (Y - me) * xe / fe, 3, 3, se);
    }
    for (const ve of [0, 2]) {
      const me = X[ve], v = Math.round(me / 2) + 1, Y = ve ? V : q;
      oe(-2, -8, v, -6, Y), oe(v, -6, me, X[ve + 1] - 3, Y), R(me, X[ve + 1] - 1, 4, 1, b);
    }
    oe(-2, -9, 1, -13, V), oe(1, -12, -6, -10, q), R(-3, -9, 6, 2, "#c23322"), R(0, -18, 7, 6, V), R(1, -19, 5, 1, b), R(1, -16, 6, 2, "#f4a55c"), R(4, -16, 2, 1, "white"), R(-1, -13, 6, 2, "#ff492a");
    for (let ve = 0; ve < 13; ve++) {
      const me = -13 - ve * 0.21 + Math.sin(J * 10 - ve * 0.6) * ve * 0.11;
      R(-ve, me, 1, 2, ve < 7 ? "#ff5531" : "#dc2814");
    }
    oe(2, -11, 5, -9, q), R(6, -11, 2, 3, V), r.restore();
  }
  function x(J, ee) {
    const k = (J + 8) % 24, W = Math.floor((J + 8) / 24);
    f && k >= 6 && H !== W && (H = W, d(W));
    const le = 3.04 - k * 0.19;
    if (le < -1.65) return;
    const I = (V) => 590 + 940 / Math.max(0.77, V), Q = (V) => 710 + (V - 590) * 0.051, U = (V) => (V - 590) * 0.205;
    function X(V, b, q, oe, ve) {
      r.fillStyle = ve, r.beginPath(), r.moveTo(V, Q(V) - U(V) * q), r.lineTo(b, Q(b) - U(b) * q), r.lineTo(b, Q(b) - U(b) * oe), r.lineTo(V, Q(V) - U(V) * oe), r.closePath(), r.fill();
    }
    r.save(), r.beginPath(), r.rect(590, 440, 903, 330), r.clip(), r.globalAlpha = Math.min(1, k / 2);
    for (let V = 8; V >= 0; V--) {
      const b = le + V * 0.31, q = I(b), oe = I(b + 0.305);
      if (oe >= 1493) continue;
      const ve = (me) => oe + (q - oe) * me;
      X(oe, q, 1, 0, ee ? "#acb9be" : "#475568"), X(oe, q, 1, 0.97, "#bec7ce"), X(oe, q, 0.94, 0.88, "#253040"), X(oe, q, 0.25, 0.18, "#ec4931"), X(oe, q, 0.1, 0, "#142331");
      for (let me = 0; me < 9; me++) {
        const v = ve((me + 0.14) / 9), Y = ve((me + 0.92) / 9);
        me % 3 === 0 && X(v, Y, 0.86, 0.12, "#273648"), X(v, Y, 0.78, 0.41, "#0c1625"), X(v + 1, Y - 1, 0.75, 0.44, ee ? "#485c74" : me % 2 ? "#ffda98" : "#ffba77"), X(v, Y, 0.56, 0.53, "#533c4477"), X((v + Y) / 2, (v + Y) / 2 + 1, 0.77, 0.42, "#242733"), !ee && me % 3 === 1 && X(v + 2, Y - 2, 0.53, 0.44, "#6c4540");
      }
      if (V === 0) {
        const me = U(q), v = me * 0.72, Y = Q(q) - me;
        R(q, Y, v, me, "#253340"), R(q + 2, Y + 3, v - 4, me * 0.69, "#080f1c"), R(q + v * 0.21, Y + me * 0.065, v * 0.58, me * 0.067, "#fa603f"), R(q, Y + me * 0.73, v, me * 0.09, "#fa4425");
        for (const se of [0.07, 0.57])
          R(q + se * v, Y + me * 0.2, v * 0.36, me * 0.37, "#18283b"), R(q + se * v, Y + me * 0.7, v * 0.24, me * 0.09, "#fff1cf"), G(q + (se + 0.12) * v, Y + me * 0.75, v * 0.38, "#ff9556cc");
      }
    }
    if (f) {
      const V = 4.25 - k * 0.31, b = I(le + V * 0.31);
      V > 0 && b < 1470 && K(J, b, Q(b) - U(b), U(b), V);
    }
    r.restore();
  }
  function ae(J, ee) {
    if (r.save(), ee) {
      const k = 1770 - (J * 22 + 460) % 1900, W = 116 + Math.sin(J * 0.55) * 9;
      R(k - 12, W, 24, 14, "#d35336"), R(k - 8, W - 4, 16, 22, "#eb7140"), R(k - 2, W - 4, 4, 22, "#ffe8ad"), R(k - 4, W + 21, 8, 5, "#774837");
    } else {
      for (const [W, le] of [[1120, 492], [1308, 433], [1398, 471], [1540, 327], [1610, 429]])
        for (let I = 0; I < 12; I++) {
          const Q = Math.sin(J * 0.48 + I * 27 + W);
          Q < 0.3 || (r.globalAlpha = (Q - 0.3) * 0.85, R(W + I % 3 * 9, le + Math.floor(I / 3) * 12, 4, 6, I % 3 ? "#ffbc79" : "#89d5ff"));
        }
      const k = (J + 15) % 21;
      if (k < 1.5)
        for (let W = 0; W < 30; W++)
          r.globalAlpha = (1 - W / 30) * Math.sin(k * Math.PI / 1.5), R(1490 - k * 440 + W * 5, 36 + k * 159 - W * 1.8, 5, 2, "#f7eaca");
    }
    r.restore();
  }
  function te(J, ee) {
    if (ae(J, ee), ee) return;
    const k = 520 + (J + 6) % 27 * 34, W = 205 - (k - 520) * 0.157;
    if (!(k >= 1220)) {
      r.save(), r.globalAlpha = Math.max(0, Math.min(1, (k - 520) / 130, (1220 - k) / 80));
      for (let le = 0; le < 12; le++) R(k - 9 - le * 5, W + 2 + le * 0.8, 5, 1, "#d2e5ff" + (85 - le * 6).toString(16).padStart(2, "0"));
      R(k - 10, W, 21, 3, "#111e32"), R(k - 9, W - 4, 3, 5, "#111e32"), R(k - 3, W - 3, 5, 9, "#111e32"), R(k + 9, W, 3, 2, "#ffeed5"), J % 1.8 < 0.24 && (R(k - 10, W - 5, 3, 3, "#ff5037"), G(k - 9, W - 4, 12, "#ff5037bb")), r.restore();
    }
  }
  function ie(J) {
    const ee = document.documentElement.dataset.theme === "light";
    r.clearRect(0, 0, 1672, 941), f && te(J, ee), ee || g(J, 0), x(J, ee);
    for (let k = 0; k < 17; k++) {
      const W = 739 + Math.sin(k * 0.27 - J * 3) * k * 0.42;
      R(208 - k * 2, W, 2, 12 - k * 0.6, ee ? "#cc2716" : "#b92114"), R(208 - k * 2, W, 2, 2, "#ff4627");
    }
    if (ee) {
      O(J);
      for (let k = 0; k < 5; k++) {
        const W = (J * 38 + 710 + k * 25) % 1800, le = 145 + Math.abs(k - 2) * 12, I = Math.sin(J * 6 + k) * 6;
        r.strokeStyle = "#2f4567", r.lineWidth = 2, r.beginPath(), r.moveTo(W - 8, le + I), r.lineTo(W, le), r.lineTo(W + 8, le + I), r.stroke(), r.lineWidth = 1;
      }
    } else {
      r.globalAlpha = 0.68 + 0.23 * Math.sin(J * 2.4) + 0.08 * Math.sin(J * 13), G(1474, 350, 124, "#ff301642");
      for (let k = 0; k < 10; k++) {
        const W = 745 + k * 76, le = 741 + (W - 745) * 0.082;
        r.globalAlpha = 0.25 + 0.2 * Math.sin(J * 3 + k * 1.7), R(W, le, 7, 5, "#ffc496"), R(W - 2, le + 8, 11, 2, "#ff835c");
      }
      r.globalAlpha = 0.45 + 0.3 * Math.cos(J * 2.3), G(307, 627, 32, "#ff472f"), G(1233, 29, 18, "#ff4828"), r.globalAlpha = 1, g(J, 1);
    }
  }
  function de(J) {
    J - E >= 30 && (_ += Math.min(J - E, 90) / 1e3 * (f ? 1 : 0.5), E = J, ie(_)), T = requestAnimationFrame(de);
  }
  function F() {
    cancelAnimationFrame(T);
    const J = p || h.matches || !M || document.hidden;
    ie(_), E = performance.now(), J || (T = requestAnimationFrame(de));
  }
  const $ = new IntersectionObserver(([J]) => {
    M = J.isIntersecting, F();
  });
  $.observe(c);
  const ue = new MutationObserver(F);
  return ue.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", F), h.addEventListener("change", F), F(), { pause(J) {
    p = J, F();
  }, dispose() {
    cancelAnimationFrame(T), $.disconnect(), ue.disconnect(), document.removeEventListener("visibilitychange", F), h.removeEventListener("change", F);
  } };
}
var dv = fv();
function lo(c) {
  const f = (c % 24 + 24) % 24;
  return f >= 5 && f < 8 ? "sunrise" : f >= 8 && f < 17 ? "day" : f >= 17 && f < 19 ? "sunset" : "night";
}
function hv(c) {
  try {
    return localStorage.getItem("codekar:" + c);
  } catch {
    return null;
  }
}
const ns = lo((/* @__PURE__ */ new Date()).getHours()), ss = hv("theme");
let Ni = ss === "light" ? "light" : ss === "dark" || ns === "night" ? "dark" : "light", mv = ss === "light" ? ns === "night" ? "day" : ns : ss === "dark" ? "night" : ns;
const ao = /* @__PURE__ */ new Set();
function vv(c) {
  return ao.add(c), () => ao.delete(c);
}
function gv() {
  return D.useSyncExternalStore(vv, () => Ni);
}
function kp() {
  return D.useSyncExternalStore(vv, () => mv);
}
function Kp() {
  const c = gv(), f = kp(), [d, r] = D.useState(() => hv("dissolve") !== "false"), h = D.useRef(!1);
  D.useLayoutEffect(() => {
    document.documentElement.dataset.theme = c, document.documentElement.dataset.phase = f;
    try {
      localStorage.setItem("codekar:dissolve", String(d));
    } catch {
    }
  }, [c, f, d]);
  async function p(M) {
    if (h.current) return;
    const T = () => {
      Ni = Ni === "light" ? "dark" : "light", mv = Ni === "dark" ? "night" : lo((/* @__PURE__ */ new Date()).getHours()) === "night" ? "day" : lo((/* @__PURE__ */ new Date()).getHours());
      try {
        localStorage.setItem("codekar:theme", Ni);
      } catch {
      }
      ao.forEach((z) => z());
    };
    if (!d || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      T();
      return;
    }
    h.current = !0;
    const E = Jp(M.getBoundingClientRect()), _ = document.startViewTransition(() => dv.flushSync(T));
    try {
      await _.ready, document.documentElement.animate(E, {
        duration: 580,
        pseudoElement: "::view-transition-new(root)"
      });
    } catch {
    } finally {
      try {
        await _.finished;
      } finally {
        h.current = !1;
      }
    }
  }
  return [c, p, d, r];
}
function Jp(c) {
  const f = innerWidth, d = innerHeight, r = Math.max(18, Math.ceil(Math.max(f, d) / 52)), h = c.left + c.width / 2, p = c.top + c.height / 2, M = Math.hypot(Math.max(h, f - h), Math.max(p, d - p)), T = 26, E = Array.from(
    { length: Math.ceil(d / r) },
    (_, z) => Array.from({ length: Math.ceil(f / r) }, (g, O) => {
      const H = Math.hypot(
        (O + 0.5) * r - h,
        (z + 0.5) * r - p
      );
      return Math.min(1, 0.74 * H / M + 0.26 * Math.random());
    })
  );
  return Array.from({ length: T + 1 }, (_, z) => {
    let g = "M0 0Z";
    return E.forEach((O, H) => {
      let R = -1;
      for (let G = 0; G <= O.length; G++)
        G < O.length && O[G] <= z / T ? R < 0 && (R = G) : R >= 0 && (g += "M" + R * r + " " + H * r + "H" + G * r + "v" + r + "H" + R * r + "Z", R = -1);
    }), { clipPath: 'path("' + g + '")', easing: "steps(1, end)" };
  });
}
const Km = [
  ["two-sum", "Two Sum", "Easy"],
  ["coin-change", "Coin Change", "Medium"],
  ["minimum-window", "Minimum Window", "Hard"],
  ["mirror-check", "Mirror Check", "Easy"]
];
function pv({
  home: c,
  paused: f,
  toggle: d
}) {
  const r = gv(), h = D.useRef(null), p = D.useRef(null), [M, T] = D.useState(0), [E, _, z] = Km[M % Km.length];
  D.useEffect(() => {
    const O = Zp(h.current, c, T);
    return p.current = O, () => {
      O.dispose(), p.current = null;
    };
  }, [c]), D.useEffect(() => p.current?.pause(f), [f]);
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
    c && /* @__PURE__ */ u.jsx("a", { href: "#problem/" + E, className: "departure", children: /* @__PURE__ */ u.jsxs("span", { children: [
      "Next stop: ",
      _,
      " · ",
      z
    ] }, M) }),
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
const Jm = [
  "One problem closer.",
  "Make it work. Then faster.",
  "Small wins stack up.",
  "Stuck? Trade a hint.",
  "One more test case."
];
function Fp({ paused: c }) {
  const [f, d] = D.useState(0), [r, h] = D.useState(!1);
  return D.useEffect(() => {
    if (c) return;
    const p = matchMedia("(prefers-reduced-motion: reduce)");
    let M;
    const T = window.setInterval(() => {
      document.hidden || p.matches || (h(!0), M = window.setTimeout(() => {
        p.matches || d((E) => (E + 1) % Jm.length), h(!1);
      }, 260));
    }, 6500);
    return () => {
      clearInterval(T), clearTimeout(M), h(!1);
    };
  }, [c]), /* @__PURE__ */ u.jsx("b", { id: "motivation", style: { opacity: r ? 0 : 1 }, children: Jm[f] });
}
let Ma = "", Ei = "", so = 0, yv, bv;
function xv() {
  Ma && (rs(), window.dispatchEvent(new Event("signed-out")));
}
function Ta() {
  Ma && Date.now() >= so && xv();
}
function Wp(c) {
  try {
    const f = c.split(".")[1].replaceAll("-", "+").replaceAll("_", "/"), { exp: d } = JSON.parse(atob(f));
    if (Number.isSafeInteger(d) && d * 1e3 > Date.now()) return d * 1e3;
  } catch {
  }
  throw Error("Invalid or expired session. Please log in again.");
}
function rs() {
  clearTimeout(yv), clearTimeout(bv), so = 0, Ma = "", Ei = "";
}
async function El(c, f, d = !0, r = "") {
  d && Ta();
  const h = Ma, p = { Accept: "application/json, text/plain" };
  if (d) {
    if (!h) throw Error("Log in to continue.");
    p.Authorization = "Bearer " + h;
  }
  r && (p["X-Demo"] = r), f && (p["Content-Type"] = "application/json");
  let M;
  try {
    M = await fetch("/api/" + c, {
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
  if (d && h !== Ma) throw Error("Session changed.");
  if (!M.ok)
    throw d && M.status === 401 && xv(), Error({
      400: "Check the fields and try again.",
      401: d ? "Please sign in again." : "Incorrect username or password.",
      403: "Access denied.",
      404: "This item is no longer available.",
      409: "That username or email is already registered.",
      429: "Too many attempts. Please wait before retrying."
    }[M.status] || "The server could not complete this request.");
  if (c === "auth/logout") return;
  if (f && c !== "auth/login" && c !== "arena") {
    if (M.status !== 201) throw Error("The server did not confirm the save. Check before retrying.");
    return;
  }
  if (!M.headers.get("content-type")?.includes("json")) throw Error("Expected a CodeKar API response. Open the Spring app.");
  let T;
  try {
    T = await M.json();
  } catch {
    throw Error("Invalid server response. Please try again.");
  }
  if (d && h !== Ma) throw Error("Session changed.");
  return T;
}
async function $p(c, f) {
  const d = await El("arena", c, !f, f);
  if (d.error) throw Error(d.error);
  return d;
}
async function Sv(c, f, d = () => !0) {
  const r = await El("auth/login", { username: c, password: f }, !1);
  if (typeof r?.token != "string" || typeof r.username != "string" || !r.username)
    throw Error("Incomplete login response.");
  if (!d()) return;
  const h = Wp(r.token);
  rs(), so = h;
  const p = h - Date.now();
  yv = setTimeout(() => window.dispatchEvent(new Event("session-warning")), Math.max(0, p - 12e4)), bv = setTimeout(Ta, p + 10), Ma = r.token, Ei = r.username;
}
const jv = (c) => El("auth/register", c, !1), Nv = () => El("auth/logout", {});
function os(c) {
  if (!c) throw Error("Unexpected data from CodeKar. Try again.");
}
const Ev = (c) => Number.isSafeInteger(c) && c > 0, Tv = (c) => Mi(c?.slug) && typeof c.title == "string" && ["EASY", "MEDIUM", "HARD"].includes(c.difficulty);
async function Ip() {
  const c = await El("problems");
  return os(Array.isArray(c) && c.every(Tv)), c;
}
async function Pp() {
  const c = await El("users/me/submissions");
  return os(Array.isArray(c) && c.every((f) => Ev(f?.id) && typeof f.language == "string" && typeof f.verdict == "string")), c;
}
async function ey(c) {
  if (!Ev(c)) throw Error("Invalid submission.");
  const f = await El("submissions/" + c);
  return os(f?.id === c && Mi(f.problemSlug) && typeof f.code == "string"), f;
}
function Mi(c) {
  return typeof c == "string" && /^[a-z0-9-]{1,220}$/i.test(c);
}
async function ty(c) {
  if (!Mi(c)) throw Error("Invalid problem link.");
  const f = await El("problems/" + c);
  return os(Tv(f) && f.slug === c && typeof f.statement == "string"), f;
}
async function ly(c, f, d) {
  if (!Mi(c)) throw Error("Invalid problem.");
  await El("problems/" + c + "/submissions", { language: f, code: d });
}
const Mv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: $p,
  checkExpiry: Ta,
  clearSession: rs,
  history: Pp,
  listProblems: Ip,
  login: Sv,
  logout: Nv,
  problem: ty,
  register: jv,
  submission: ey,
  submit: ly,
  get username() {
    return Ei;
  },
  validSlug: Mi
}, Symbol.toStringTag, { value: "Module" })), is = document.documentElement.dataset.preview === "true";
function ay({ motion: c }) {
  return /* @__PURE__ */ u.jsxs("section", { className: c.paused ? "hero still" : "hero", children: [
    /* @__PURE__ */ u.jsx(pv, { home: !0, ...c }),
    /* @__PURE__ */ u.jsxs("div", { className: "hero-content", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "hero-badge", children: [
        /* @__PURE__ */ u.jsx("span", { "aria-hidden": "true" }),
        /* @__PURE__ */ u.jsx(Fp, { paused: c.paused })
      ] }),
      /* @__PURE__ */ u.jsxs("h1", { className: "hero-title", children: [
        /* @__PURE__ */ u.jsx("strong", { children: "Less scroll." }),
        " ",
        /* @__PURE__ */ u.jsx("span", { children: "More code." })
      ] }),
      /* @__PURE__ */ u.jsx("p", { className: "hero-description", children: is ? "Practice in five languages. Try a battle against a simulated opponent." : "Practice DSA. Race a friend. Trade hints when you get stuck." }),
      /* @__PURE__ */ u.jsxs("div", { className: "hero-actions", children: [
        /* @__PURE__ */ u.jsx("a", { href: "#problems", className: "btn-primary", children: "Start practicing →" }),
        /* @__PURE__ */ u.jsx("a", { className: "btn-secondary", href: "#battles", children: "Try a battle" })
      ] })
    ] })
  ] });
}
function ny({
  signup: c,
  motion: f,
  notice: d,
  done: r
}) {
  const [h, p] = D.useState(!1), [M, T] = D.useState(!1), [E, _] = D.useState(d), z = D.useRef(!0);
  D.useEffect(
    () => () => {
      z.current = !1;
    },
    []
  );
  async function g(O) {
    if (O.preventDefault(), h || is) return;
    const H = Object.fromEntries(new FormData(O.currentTarget)), R = String(H.password);
    if (!R.trim() || R.length < 8 || R.length > 24 || new TextEncoder().encode(R).length > 72) {
      _(
        "Use 8–24 characters, including a non-space character, within 72 bytes."
      ), O.currentTarget.querySelector("#password")?.focus();
      return;
    }
    p(!0), _("");
    try {
      c ? await jv(H) : await Sv(H.username, R, () => z.current), z.current && r(c);
    } catch (G) {
      z.current && _(String(G));
    } finally {
      z.current && p(!1);
    }
  }
  return /* @__PURE__ */ u.jsxs("section", { id: "auth", children: [
    /* @__PURE__ */ u.jsx(pv, { home: !1, ...f }),
    /* @__PURE__ */ u.jsxs("div", { className: "auth-card", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "ticket-line", children: [
        /* @__PURE__ */ u.jsx("img", { width: "36", height: "36", src: "assets/byte.svg", alt: "" }),
        /* @__PURE__ */ u.jsx("span", { children: "Practice club" })
      ] }),
      /* @__PURE__ */ u.jsx("h1", { id: "auth-title", children: c ? "Create account" : "Welcome back." }),
      /* @__PURE__ */ u.jsx("p", { id: "intro", children: is ? "Sign-in is unavailable on this preview. Continue as a guest." : c ? "Choose a username with letters, numbers or underscores." : "Log in to pick up where you left off." }),
      /* @__PURE__ */ u.jsxs("button", { type: "button", className: "action google", disabled: !0, children: [
        /* @__PURE__ */ u.jsx("b", { "aria-hidden": "true", children: "G" }),
        " Sign in with Google ",
        /* @__PURE__ */ u.jsx("small", { children: "Preview" })
      ] }),
      /* @__PURE__ */ u.jsxs("form", { onSubmit: g, method: "post", id: "credentials", children: [
        /* @__PURE__ */ u.jsxs("fieldset", { disabled: is || h, children: [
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
                type: M ? "text" : "password",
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
                onClick: () => T(!M),
                "aria-label": M ? "Hide password" : "Show password",
                children: M ? "Hide" : "Show"
              }
            )
          ] }),
          /* @__PURE__ */ u.jsx("button", { className: "action primary", id: "authenticate", children: h ? "Please wait…" : c ? "Create account" : "Log in" })
        ] }),
        /* @__PURE__ */ u.jsx("p", { role: "status", id: "auth-status", children: E })
      ] }),
      /* @__PURE__ */ u.jsx("span", { id: "prompt", children: c ? "Already have an account?" : "New to CodeKar?" }),
      " ",
      /* @__PURE__ */ u.jsx("a", { id: "switch", href: c ? "#login" : "#signup", children: c ? "Log in" : "Create account" }),
      /* @__PURE__ */ u.jsx("div", { className: "ticket-bottom", children: /* @__PURE__ */ u.jsx("a", { className: "action primary", href: "#guest", children: "Continue as guest ↗" }) })
    ] })
  ] });
}
const Pr = [
  ["01", "Foundations", ["Arrays", "Strings", "Hashing"]],
  ["02", "Structures", ["Stacks", "Linked lists", "Trees"]],
  ["03", "Strategy", ["Binary search", "Dynamic programming"]]
];
function iy({
  rows: c,
  guest: f
}) {
  const d = [
    .../* @__PURE__ */ new Set([
      ...Pr.flatMap((T) => [...T[2]]),
      ...c.map((T) => T.topic)
    ])
  ].filter((T) => c.some((E) => E.topic === T)), [r, h] = D.useState(
    () => d.find(
      (T) => c.some((E) => E.topic === T && E.status !== "Solved")
    ) ?? d[0]
  ), p = c.filter((T) => T.topic === r), M = d.filter(
    (T) => !Pr.some((E) => E[2].some((_) => _ === T))
  );
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap justify-between items-center gap-3 my-4", children: [
      /* @__PURE__ */ u.jsxs("p", { children: [
        f ? "Sample progress · " : "",
        c.filter((T) => T.status === "Solved").length,
        " / ",
        c.length,
        " ",
        "solved · Choose a station"
      ] }),
      /* @__PURE__ */ u.jsx("a", { className: "action secondary", href: "#problems", children: "Problem list →" })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "metro-grid", children: [
      /* @__PURE__ */ u.jsx("div", { className: "panel", children: [...Pr, ["04", "Extensions", M]].map(
        ([T, E, _]) => {
          const z = _.filter((g) => d.includes(g));
          return z.length > 0 && /* @__PURE__ */ u.jsxs("section", { className: "rail", children: [
            /* @__PURE__ */ u.jsxs("h2", { children: [
              T,
              " / ",
              E
            ] }),
            /* @__PURE__ */ u.jsx("div", { children: z.map((g) => {
              const O = c.filter((R) => R.topic === g), H = O.filter(
                (R) => R.status === "Solved"
              ).length;
              return /* @__PURE__ */ u.jsxs(
                "button",
                {
                  "aria-pressed": r === g,
                  onClick: () => h(g),
                  children: [
                    /* @__PURE__ */ u.jsx("i", { "aria-hidden": "true", children: H === O.length ? "✓" : "" }),
                    g,
                    /* @__PURE__ */ u.jsxs("small", { children: [
                      H,
                      " / ",
                      O.length
                    ] })
                  ]
                },
                g
              );
            }) })
          ] }, T);
        }
      ) }),
      /* @__PURE__ */ u.jsxs("section", { className: "panel", "aria-live": "polite", children: [
        /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Now stopping at" }),
        /* @__PURE__ */ u.jsx("h2", { children: r ?? "No stations available" }),
        p.map((T) => /* @__PURE__ */ u.jsxs(
          "a",
          {
            className: "station-link",
            href: "#problem/" + T.slug,
            children: [
              T.title,
              /* @__PURE__ */ u.jsxs("small", { children: [
                T.difficulty,
                " · ",
                T.status
              ] })
            ]
          },
          T.slug
        ))
      ] })
    ] })
  ] });
}
const Fm = /* @__PURE__ */ new Set([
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
]), Ov = {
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
let fs = "";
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
function Av() {
  fs = "Guest", dy(), no("mirror-check", "PYTHON", `def solve(word):
    return word == word[::-1]`, !0), no("two-sum", "JS", `function solve(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, !0);
}
function no(c, f, d, r = !1) {
  Nn.unshift({
    id: Nn.length + 1,
    problemSlug: c,
    language: f,
    code: d,
    verdict: r ? "SAMPLE" : "GUEST",
    createdAt: r ? null : (/* @__PURE__ */ new Date()).toISOString()
  });
}
const uy = async () => Oa, sy = (c) => Oa.some((f) => f.slug === c);
async function Cv(c) {
  const f = Oa.find((d) => d.slug === c);
  if (!f) throw Error("This problem is unavailable in guest mode.");
  return f;
}
async function zv(c, f, d, r = "GUEST") {
  await Cv(c), no(c, f, d), Nn[0].verdict = r;
}
const cy = async () => Nn.slice(), ry = async (c) => Nn.find((f) => f.id === c), oy = () => {
}, fy = async () => {
};
function io() {
  fs = "", Nn = [], cs.clear(), Nl = null;
}
let Nl;
const cs = /* @__PURE__ */ new Map();
function dy() {
  cs.clear();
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
function wv(c, f, d) {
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
function Wm(c, f) {
  const d = c.rounds.at(-1), r = d[0];
  if (r.finished = !0, r.winner = r.players[f ? 0 : 1], f && d.length > 1) {
    const h = (Oa.findIndex((p) => p.slug === r.slug) + 1) % Oa.length;
    wv(c, d.map((p) => p.winner), Oa[h].slug);
  } else
    c.finished = !0, c.champion = f ? "Guest" : r.winner, f && (Nl.wins++, c.size > 2 && Nl.cups++, Nl.ranking.find((h) => h.name === "Guest").wins++, Nl.ranking.sort((h, p) => p.wins - h.wins));
}
function hy(c) {
  if (c.action === "stats") return { ...structuredClone(Nl), custom: Nl.custom };
  let f = cs.get(c.room);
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
    }, wv(f, r, c.slug || "mirror-check"), cs.set(h, f);
  }
  if (f && !f.finished && Date.now() >= f.rounds.at(-1)[0].end && Wm(f, !1), c.action === "attempt") {
    const d = { verdict: "SIMULATED", passed: 4, total: 4 };
    if (f) {
      const r = f.rounds.at(-1)[0];
      if (f.finished || c.round !== f.rounds.length - 1 || c.slug !== r.slug) throw Error("Round ended. Open the bracket.");
      r.tries[0]++, r.scores[0] = 4, Wm(f, !0);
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
      text: c.help ? Ov[d.slug]?.hint1 ?? "Walk through the example by hand." : "Try walking through the example with that approach."
    });
  }
  return structuredClone({ ...f, now: Date.now() });
}
const Dv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: hy,
  checkExpiry: oy,
  clearSession: io,
  history: cy,
  listProblems: uy,
  logout: fy,
  problem: Cv,
  startGuest: Av,
  submission: ry,
  submit: zv,
  get username() {
    return fs;
  },
  validSlug: sy
}, Symbol.toStringTag, { value: "Module" })), my = [
  ["Practice", "#problems"],
  ["CodeKar Metro", "#metro"],
  ["Battles", "#battles"],
  ["Tournaments", "#tournaments"],
  ["Progress · Wrapped & Dojo", "#dashboard"],
  ["Submissions", "#history"],
  ["Profile", "#profile"],
  ["Home", "#home"]
];
function vy({ account: c }) {
  const f = D.useRef(null), [d, r] = D.useState(""), [h, p] = D.useState([]), [M, T] = D.useState(0), [E, _] = D.useState(!1), [z, g] = D.useState(!1);
  D.useEffect(() => {
    function R(K) {
      !(K.ctrlKey || K.metaKey) || K.key.toLowerCase() !== "k" || K.altKey || K.shiftKey || document.querySelector("dialog[open]") && !f.current?.open || (K.preventDefault(), K.stopPropagation(), K.repeat || _((x) => !x));
    }
    function G() {
      _(!1);
    }
    return window.addEventListener("keydown", R, !0), window.addEventListener("hashchange", G), () => {
      window.removeEventListener("keydown", R, !0), window.removeEventListener("hashchange", G);
    };
  }, []), D.useEffect(() => {
    const R = f.current;
    if (!E) {
      R.close();
      return;
    }
    let G = !0;
    return r(""), T(0), p([]), g(!1), R.showModal(), R.querySelector("input")?.focus(), (c ? Mv : Dv).listProblems().then((K) => {
      G && p(K);
    }).catch(() => {
      G && g(!0);
    }), () => {
      G = !1;
    };
  }, [E, c]);
  const O = [
    ...my,
    ...h.map((R) => [R.title, "#problem/" + R.slug])
  ].filter(
    ([R]) => R.toLowerCase().includes(d.trim().toLowerCase())
  );
  D.useEffect(() => {
    f.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [M, d]);
  function H(R) {
    _(!1), location.hash = R;
  }
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(
      "button",
      {
        className: "nav-icon",
        title: "Search (Ctrl / ⌘ K)",
        "aria-label": "Command palette",
        onClick: () => _(!0),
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
    dv.createPortal(
      /* @__PURE__ */ u.jsxs(
        "dialog",
        {
          ref: f,
          className: "ck-dialog",
          "aria-label": "Command palette",
          onClose: () => _(!1),
          children: [
            /* @__PURE__ */ u.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  className: "min-w-0 flex-1",
                  role: "combobox",
                  "aria-expanded": "true",
                  "aria-controls": "matches",
                  "aria-activedescendant": O.length ? "match-" + M : void 0,
                  "aria-label": "Search pages and problems",
                  placeholder: "Find a page or problem",
                  value: d,
                  onChange: (R) => {
                    r(R.target.value), T(0);
                  },
                  onKeyDown: (R) => {
                    !O.length || R.nativeEvent.isComposing || (R.key === "Enter" && (R.preventDefault(), H(O[M][1])), ["ArrowUp", "ArrowDown"].includes(R.key) && (R.preventDefault(), T(
                      (M + (R.key === "ArrowUp" ? -1 : 1) + O.length) % O.length
                    )));
                  }
                }
              ),
              /* @__PURE__ */ u.jsx("button", { className: "action", onClick: () => _(!1), children: "Esc" })
            ] }),
            /* @__PURE__ */ u.jsx("div", { id: "matches", role: "listbox", "aria-label": "Destinations", children: O.map(([R, G], K) => /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                role: "option",
                id: "match-" + K,
                tabIndex: -1,
                "aria-selected": K === M,
                onClick: () => H(G),
                children: [
                  R,
                  /* @__PURE__ */ u.jsx("small", { children: G.startsWith("#problem/") ? "Problem" : "Page" })
                ]
              },
              G
            )) }),
            !O.length && /* @__PURE__ */ u.jsx("p", { role: "status", children: "No matches" }),
            z && /* @__PURE__ */ u.jsx("p", { children: "Problem search unavailable." }),
            /* @__PURE__ */ u.jsx("small", { children: "↑ ↓ Navigate · Enter to open · Ctrl / ⌘ K" })
          ]
        }
      ),
      document.body
    )
  ] });
}
const gy = [
  ["problems", "Practice"],
  ["battles", "Battles"],
  ["tournaments", "Tournaments"],
  ["dashboard", "Progress"],
  ["history", "Submissions"]
];
function py({
  page: c,
  session: f
}) {
  const [d, r] = D.useState(!1);
  D.useEffect(() => r(!1), [f.username, f.guest]);
  const [h, p] = D.useState(
    null
  ), [M, T, E, _] = Kp(), z = D.useRef(null), g = D.useRef(null), O = D.useRef(null), H = D.useRef(null), [R, G] = D.useState({
    x: 0,
    visible: !1
  }), { username: K, guest: x, onLogout: ae } = f, te = h === "profile" || h === "settings", ie = c === "studio" || c === "metro" ? "problems" : c, de = () => p(null);
  return D.useEffect(de, [c, K]), D.useLayoutEffect(() => {
    const F = g.current;
    if (!F) return;
    const $ = () => {
      const J = F.querySelector(
        'a[aria-current="page"]'
      );
      if (!J || F.offsetParent === null) {
        G((k) => k.visible ? { x: 0, visible: !1 } : k);
        return;
      }
      const ee = Math.round(J.offsetLeft + J.offsetWidth / 2);
      G({ x: ee, visible: !0 });
    };
    $();
    const ue = new ResizeObserver($);
    return ue.observe(F), () => ue.disconnect();
  }, [ie]), D.useEffect(() => {
    if (!h) return;
    function F(J) {
      z.current?.contains(J.target) || de();
    }
    function $(J) {
      J.key === "Escape" && (de(), (h === "mobile" ? O : H).current?.focus());
    }
    const ue = matchMedia("(max-width: 1020px)");
    return ue.addEventListener("change", de), document.addEventListener("pointerdown", F), document.addEventListener("focusin", F), document.addEventListener("keydown", $), () => {
      ue.removeEventListener("change", de), document.removeEventListener("pointerdown", F), document.removeEventListener("focusin", F), document.removeEventListener("keydown", $);
    };
  }, [h]), /* @__PURE__ */ u.jsx("header", { className: "shell", children: /* @__PURE__ */ u.jsxs(
    "nav",
    {
      ref: z,
      "aria-label": "Main",
      onClick: (F) => {
        F.target instanceof Element && F.target.closest("a") && de();
      },
      children: [
        /* @__PURE__ */ u.jsxs("a", { className: "brand", href: "#home", children: [
          /* @__PURE__ */ u.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
          " CodeKar"
        ] }),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            ref: O,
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
              gy.map(([F, $]) => /* @__PURE__ */ u.jsx(
                "a",
                {
                  href: "#" + F,
                  "aria-current": ie === F ? "page" : void 0,
                  children: $
                },
                F
              )),
              /* @__PURE__ */ u.jsx(
                "span",
                {
                  className: "nav-train",
                  "aria-hidden": "true",
                  "data-visible": R.visible,
                  style: { transform: `translateX(${R.x}px)` },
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
          /* @__PURE__ */ u.jsx(vy, { account: !!K && !x }),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              className: "nav-icon",
              id: "theme",
              "aria-label": "Switch to " + (M === "dark" ? "light" : "dark") + " mode",
              onClick: (F) => {
                de(), T(F.currentTarget);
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
              "aria-label": "Profile menu, " + (K || "signed out"),
              "aria-expanded": te,
              "aria-controls": "profile-panel",
              onClick: () => p(te ? null : "profile"),
              children: [
                /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ u.jsx("circle", { cx: "12", cy: "8", r: "4" }),
                  /* @__PURE__ */ u.jsx("path", { d: "M4 21a8 7 0 0 1 16 0" })
                ] }),
                /* @__PURE__ */ u.jsx("span", { children: x ? "Guest" : K || "Account" }),
                /* @__PURE__ */ u.jsx("svg", { className: "caret", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx("path", { d: "m4 6 4 4 4-4" }) })
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { id: "profile-panel", hidden: !te, children: [
            /* @__PURE__ */ u.jsx(
              "a",
              {
                href: "#profile",
                "aria-current": c === "profile" ? "page" : void 0,
                children: "Profile"
              }
            ),
            !K && /* @__PURE__ */ u.jsx("a", { href: "#guest", children: "Continue as guest" }),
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
                    checked: E,
                    onChange: (F) => _(F.target.checked)
                  }
                ),
                " ",
                "Pixel dissolve"
              ] }),
              K && /* @__PURE__ */ u.jsxs("label", { children: [
                /* @__PURE__ */ u.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: d,
                    onChange: (F) => r(F.target.checked)
                  }
                ),
                " ",
                "Clear my drafts, bookmarks and revision queue on explicit logout"
              ] }),
              /* @__PURE__ */ u.jsx("small", { children: "Reduced motion on your device takes priority." })
            ] }),
            (!K || x) && /* @__PURE__ */ u.jsx("a", { href: "#login", children: "Log in" }),
            !K && /* @__PURE__ */ u.jsx("a", { href: "#signup", children: "Create account" }),
            K && /* @__PURE__ */ u.jsx(
              "button",
              {
                id: "logout",
                onClick: () => {
                  de(), ae(d);
                },
                children: x ? "Exit guest mode" : "Log out"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
const $m = ["#ff452d", "#ffae77", "#ffcd87", "#fff5e5", "#7ee0b8"];
function yy({
  trigger: c,
  paused: f
}) {
  const d = D.useRef(null);
  return D.useEffect(() => {
    if (!c || f) return;
    const r = matchMedia("(prefers-reduced-motion: reduce)");
    if (r.matches) return;
    const h = d.current;
    if (!h) return;
    const p = h.getContext("2d");
    if (!p) return;
    const M = () => {
      h.width = window.innerWidth, h.height = window.innerHeight;
    };
    M(), window.addEventListener("resize", M);
    const T = [], E = 5;
    for (let O = 0; O < E; O++) {
      const H = h.width * (0.2 + 0.6 * Math.random()), R = h.height * (0.18 + 0.35 * Math.random()), G = $m[O % $m.length];
      for (let K = 0; K < 24; K++) {
        const x = Math.PI * 2 * K / 24 + (Math.random() - 0.5) * 0.2, ae = 2.2 + Math.random() * 4.2;
        T.push({
          x: H,
          y: R,
          vx: Math.cos(x) * ae,
          vy: Math.sin(x) * ae - 1,
          color: G,
          life: 1 + O * 0.14
        });
      }
    }
    let _ = 0, z = performance.now();
    function g(O) {
      if (f || r.matches) {
        p.clearRect(0, 0, h.width, h.height);
        return;
      }
      const H = Math.min(0.05, (O - z) / 1e3);
      z = O, p.clearRect(0, 0, h.width, h.height);
      let R = !1;
      for (const G of T) {
        if (G.life > 1) {
          G.life -= H, R = !0;
          continue;
        }
        G.life <= 0 || (R = !0, G.x += G.vx * 60 * H, G.y += G.vy * 60 * H, G.vy += 4.5 * H, G.life -= H * 0.72, p.globalAlpha = Math.max(0, Math.min(1, G.life)), p.fillStyle = G.color, p.fillRect(Math.round(G.x / 3) * 3, Math.round(G.y / 3) * 3, 4, 4));
      }
      p.globalAlpha = 1, R ? _ = requestAnimationFrame(g) : p.clearRect(0, 0, h.width, h.height);
    }
    return _ = requestAnimationFrame(g), () => {
      cancelAnimationFrame(_), window.removeEventListener("resize", M), p.clearRect(0, 0, h.width, h.height);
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
function by({ route: c, label: f }) {
  const d = D.useRef(c), [r, h] = D.useState(!1);
  return D.useEffect(() => {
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
const Si = [3, 7, 30];
function co(c = /* @__PURE__ */ new Date()) {
  const f = c.getFullYear(), d = String(c.getMonth() + 1).padStart(2, "0"), r = String(c.getDate()).padStart(2, "0");
  return `${f}-${d}-${r}`;
}
function sl(c, f) {
  const [d, r, h] = c.split("-").map(Number), p = new Date(Date.UTC(d, r - 1, h + f)), M = p.getUTCFullYear(), T = String(p.getUTCMonth() + 1).padStart(2, "0"), E = String(p.getUTCDate()).padStart(2, "0");
  return `${M}-${T}-${E}`;
}
function _v(c) {
  return "codekar:revision:" + c;
}
function Rv(c) {
  try {
    const f = localStorage.getItem(_v(c));
    if (!f) return {};
    const d = JSON.parse(f);
    if (!d || typeof d != "object" || Array.isArray(d))
      return {};
    const r = {};
    for (const [h, p] of Object.entries(d)) {
      if (!p || typeof p != "object") continue;
      const M = p;
      (M.stage === 0 || M.stage === 1 || M.stage === 2 || M.stage === 3) && typeof M.dueDate == "string" && /^\d{4}-\d{2}-\d{2}$/.test(M.dueDate) && typeof M.lastReviewed == "string" && (r[h] = {
        slug: h,
        stage: M.stage,
        dueDate: M.dueDate,
        lastReviewed: M.lastReviewed
      });
    }
    return r;
  } catch {
    return {};
  }
}
function xy(c, f) {
  try {
    return localStorage.setItem(_v(c), JSON.stringify(f)), !0;
  } catch {
    return !1;
  }
}
function Sy(c, f, d, r = co()) {
  const h = c[f];
  return h ? h.stage === 3 ? d ? c : {
    ...c,
    [f]: {
      slug: f,
      stage: 0,
      dueDate: sl(r, Si[0]),
      lastReviewed: r
    }
  } : d && r < h.dueDate ? c : d ? h.stage === 0 ? {
    ...c,
    [f]: {
      slug: f,
      stage: 1,
      dueDate: sl(r, Si[1]),
      lastReviewed: r
    }
  } : h.stage === 1 ? {
    ...c,
    [f]: {
      slug: f,
      stage: 2,
      dueDate: sl(r, Si[2]),
      lastReviewed: r
    }
  } : {
    ...c,
    [f]: {
      slug: f,
      stage: 3,
      dueDate: r,
      lastReviewed: r
    }
  } : {
    ...c,
    [f]: {
      slug: f,
      stage: 0,
      dueDate: sl(r, Si[0]),
      lastReviewed: r
    }
  } : d ? {
    ...c,
    [f]: {
      slug: f,
      stage: 0,
      dueDate: sl(r, Si[0]),
      lastReviewed: r
    }
  } : c;
}
function jy(c = co()) {
  return {
    "two-sum": {
      slug: "two-sum",
      stage: 0,
      dueDate: c,
      lastReviewed: sl(c, -3)
    },
    "peak-profit": {
      slug: "peak-profit",
      stage: 1,
      dueDate: sl(c, 2),
      lastReviewed: sl(c, -5)
    },
    "max-streak": {
      slug: "max-streak",
      stage: 2,
      dueDate: sl(c, 12),
      lastReviewed: sl(c, -18)
    }
  };
}
const ji = (c) => c && c[0].toUpperCase() + c.slice(1).toLowerCase();
function Ny(c) {
  try {
    const f = localStorage.getItem(c);
    return new Set(f ? JSON.parse(f) : []);
  } catch {
    return /* @__PURE__ */ new Set();
  }
}
function Im(c, f) {
  try {
    localStorage.setItem(ul(f, "last"), c);
  } catch {
  }
}
function Ey(c) {
  try {
    return localStorage.getItem(ul(c, "last"));
  } catch {
    return null;
  }
}
function Ty({
  rows: c,
  guest: f,
  ready: d,
  user: r = ""
}) {
  const h = f ? "guest" : "account:" + r, [p, M] = D.useState({
    topic: "",
    difficulty: "",
    status: "",
    query: ""
  }), [T, E] = D.useState(""), [_, z] = D.useState("Number"), [g, O] = D.useState(
    () => Ny(ul(h, "bookmarks"))
  ), [H, R] = D.useState(null), [G, K] = D.useState({}), x = (b) => {
    O((q) => {
      const oe = new Set(q);
      oe.has(b) ? oe.delete(b) : oe.add(b);
      try {
        localStorage.setItem(
          ul(h, "bookmarks"),
          JSON.stringify([...oe])
        );
      } catch {
      }
      return oe;
    });
  }, ae = (b, q = !1) => {
    Im(b, h);
    try {
      q ? sessionStorage.setItem(ul(h, "review"), b) : sessionStorage.removeItem(ul(h, "review"));
    } catch {
    }
    location.hash = "problem/" + b;
  }, te = co(), ie = D.useMemo(
    () => f ? jy(te) : Rv("account:" + r),
    [f, r, te]
  ), de = Object.values(ie).filter((b) => b.stage < 3 && b.dueDate <= te).map((b) => ({
    ...b,
    title: c.find((q) => q.slug === b.slug)?.title || b.slug
  })), F = Object.values(ie).filter((b) => b.stage < 3 && b.dueDate > te).sort((b, q) => b.dueDate.localeCompare(q.dueDate)).slice(0, 4).map((b) => ({
    ...b,
    title: c.find((q) => q.slug === b.slug)?.title || b.slug
  })), $ = Object.values(ie).filter(
    (b) => b.stage === 3
  ).length, ue = D.useMemo(() => [...new Set(c.map((b) => b.topic))], [c]), J = D.useMemo(
    () => [...new Set(c.map((b) => b.status))],
    [c]
  ), ee = ["EASY", "MEDIUM", "HARD"], k = c.map((b, q) => ({ ...b, n: q + 1 })).filter((b) => T === "start" && !Fm.has(b.slug) ? !1 : b.title.toLowerCase().includes(p.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
    (q) => !p[q] || b[q] === p[q]
  ));
  _ === "Title" && k.sort((b, q) => b.title.localeCompare(q.title)), _ === "Difficulty" && k.sort(
    (b, q) => ee.indexOf(b.difficulty) - ee.indexOf(q.difficulty)
  ), _ === "Bookmarked" && k.sort(
    (b, q) => Number(g.has(q.slug)) - Number(g.has(b.slug))
  );
  const W = (b) => b.filter((q) => q.status === "Solved").length, le = c.filter((b) => Fm.has(b.slug)), I = c.length ? Math.floor(Date.now() / 864e5) % c.length : 0, Q = c[I], U = Ey(h), X = c.find((b) => b.slug === U) || c[0], V = Object.entries(p).filter(([, b]) => !!b);
  return /* @__PURE__ */ u.jsxs("div", { className: "practice-shell", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "practice-meta", children: [
      /* @__PURE__ */ u.jsx("p", { className: "practice-status-line", children: f ? "Guest mode · Sample progress (not graded)" : d ? "Local grading · Five languages" : "Local grading offline · Solutions still save" }),
      /* @__PURE__ */ u.jsxs("div", { className: "practice-quick", "aria-label": "Quick start", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "quick-card revision-card", children: [
          /* @__PURE__ */ u.jsxs("small", { children: [
            f ? "Revision queue · Sample" : "Revision queue",
            $ > 0 ? ` · ${$} mastered` : ""
          ] }),
          /* @__PURE__ */ u.jsxs("strong", { children: [
            "Due today (",
            de.length,
            ")"
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "revision-links", children: [
            de.length > 0 ? de.slice(0, 2).map((b) => /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                className: "revision-btn",
                onClick: () => ae(b.slug, !0),
                children: [
                  "Review ",
                  b.title,
                  " →"
                ]
              },
              b.slug
            )) : /* @__PURE__ */ u.jsx("span", { className: "quick-muted", children: "Nothing due today" }),
            F.length > 0 && /* @__PURE__ */ u.jsxs("span", { className: "quick-muted", children: [
              "Next:",
              " ",
              F.slice(0, 2).map((b) => `${b.title} (${b.dueDate.slice(5)})`).join(", ")
            ] })
          ] })
        ] }),
        Q && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "quick-card",
            onClick: () => ae(Q.slug),
            children: [
              /* @__PURE__ */ u.jsx("small", { children: "Problem of the day" }),
              /* @__PURE__ */ u.jsx("strong", { children: Q.title }),
              /* @__PURE__ */ u.jsx("span", { className: Q.difficulty, children: ji(Q.difficulty) })
            ]
          }
        ),
        X && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "quick-card",
            onClick: () => ae(X.slug),
            children: [
              /* @__PURE__ */ u.jsx("small", { children: "Continue where you left off" }),
              /* @__PURE__ */ u.jsx("strong", { children: X.title }),
              /* @__PURE__ */ u.jsx("span", { className: "quick-link", children: "Resume →" })
            ]
          }
        ),
        c.length > 0 && /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "action secondary random-btn",
            onClick: () => ae(c[Math.floor(Math.random() * c.length)].slug),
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
              className: T === "start" ? "sheet-btn active" : "sheet-btn",
              "aria-pressed": T === "start",
              onClick: () => E(T === "start" ? "" : "start"),
              children: [
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsxs("strong", { children: [
                    "Start here (",
                    le.length,
                    ")"
                  ] }),
                  /* @__PURE__ */ u.jsxs("small", { children: [
                    W(le),
                    "/",
                    le.length,
                    " solved"
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx(
                  "progress",
                  {
                    max: Math.max(1, le.length),
                    value: W(le)
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: T === "all" ? "sheet-btn active" : "sheet-btn",
              "aria-pressed": T === "all",
              onClick: () => E(T === "all" ? "" : "all"),
              children: [
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsxs("strong", { children: [
                    "Interview basics (",
                    c.length,
                    ")"
                  ] }),
                  /* @__PURE__ */ u.jsxs("small", { children: [
                    W(c),
                    "/",
                    c.length,
                    " solved"
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx(
                  "progress",
                  {
                    max: Math.max(1, c.length),
                    value: W(c)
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
              onClick: () => M({ ...p, topic: "" }),
              children: [
                /* @__PURE__ */ u.jsx("span", { children: "All topics" }),
                /* @__PURE__ */ u.jsx("small", { children: c.length })
              ]
            }
          ) }),
          ue.map((b) => {
            const q = c.filter((oe) => oe.topic === b).length;
            return /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                className: p.topic === b ? "topic-btn active" : "topic-btn",
                onClick: () => M({ ...p, topic: p.topic === b ? "" : b }),
                children: [
                  /* @__PURE__ */ u.jsx("span", { children: b }),
                  /* @__PURE__ */ u.jsx("small", { children: q })
                ]
              }
            ) }, b);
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
              onChange: (b) => M({ ...p, query: b.target.value })
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by topic",
              value: p.topic,
              onChange: (b) => M({ ...p, topic: b.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All topics" }),
                ue.map((b) => /* @__PURE__ */ u.jsx("option", { value: b, children: b }, b))
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by difficulty",
              value: p.difficulty,
              onChange: (b) => M({ ...p, difficulty: b.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All difficulties" }),
                ee.map((b) => /* @__PURE__ */ u.jsx("option", { value: b, children: ji(b) }, b))
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by status",
              disabled: !d,
              value: p.status,
              onChange: (b) => M({ ...p, status: b.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All statuses" }),
                J.map((b) => /* @__PURE__ */ u.jsx("option", { value: b, children: b }, b))
              ]
            }
          ),
          /* @__PURE__ */ u.jsx(
            "select",
            {
              "aria-label": "Sort by",
              value: _,
              onChange: (b) => z(b.target.value),
              children: ["Number", "Title", "Difficulty", "Bookmarked"].map((b) => /* @__PURE__ */ u.jsx("option", { children: b }, b))
            }
          )
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "practice-chips", role: "status", children: [
          /* @__PURE__ */ u.jsxs("span", { className: "chip-count", children: [
            k.length,
            " of ",
            c.length,
            " problems"
          ] }),
          T && /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: "chip",
              onClick: () => E(""),
              children: [
                T === "start" ? "Start here (10)" : "Interview basics (25)",
                " ",
                "×"
              ]
            }
          ),
          V.map(([b, q]) => /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: "chip",
              onClick: () => M({ ...p, [b]: "" }),
              children: [
                b === "difficulty" ? ji(q) : q,
                " ×"
              ]
            },
            b
          )),
          (V.length > 0 || T) && /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              className: "chip-clear",
              onClick: () => {
                M({ query: "", topic: "", difficulty: "", status: "" }), E("");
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
          /* @__PURE__ */ u.jsx("tbody", { children: k.map((b) => {
            const q = H === b.slug, oe = Ov[b.slug], ve = G[b.slug] ?? 0, me = g.has(b.slug);
            return /* @__PURE__ */ u.jsxs(D.Fragment, { children: [
              /* @__PURE__ */ u.jsxs(
                "tr",
                {
                  className: q ? "practice-row selected" : "practice-row",
                  onClick: () => ae(b.slug),
                  children: [
                    /* @__PURE__ */ u.jsx(
                      "td",
                      {
                        className: "col-status",
                        "aria-label": b.status,
                        title: b.status,
                        children: /* @__PURE__ */ u.jsx(
                          "span",
                          {
                            className: b.status === "Solved" ? "status-dot solved" : b.status === "Attempted" ? "status-dot tried" : "status-dot",
                            children: b.status === "Solved" ? "✓" : b.status === "Attempted" ? "◐" : "○"
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ u.jsx("td", { className: "col-title", children: /* @__PURE__ */ u.jsxs("div", { className: "row-title-cell", children: [
                      /* @__PURE__ */ u.jsxs("span", { className: "row-num", children: [
                        b.n,
                        "."
                      ] }),
                      /* @__PURE__ */ u.jsx(
                        "a",
                        {
                          href: "#problem/" + b.slug,
                          onClick: (v) => {
                            v.stopPropagation(), Im(b.slug, h);
                            try {
                              sessionStorage.removeItem(
                                ul(h, "review")
                              );
                            } catch {
                            }
                          },
                          children: b.title
                        }
                      ),
                      oe && /* @__PURE__ */ u.jsx(
                        "button",
                        {
                          type: "button",
                          className: "hint-toggle",
                          "aria-expanded": q,
                          onClick: (v) => {
                            v.stopPropagation(), R(q ? null : b.slug);
                          },
                          children: q ? "Hide hints" : "Hints"
                        }
                      )
                    ] }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-topic", children: /* @__PURE__ */ u.jsx("span", { className: "topic-tag", children: b.topic }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-diff", children: /* @__PURE__ */ u.jsx("span", { className: b.difficulty, children: ji(b.difficulty) }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-save", children: /* @__PURE__ */ u.jsx(
                      "button",
                      {
                        type: "button",
                        className: me ? "bookmark-btn on" : "bookmark-btn",
                        "aria-label": me ? `Remove bookmark for ${b.title}` : `Bookmark ${b.title}`,
                        "aria-pressed": me,
                        onClick: (v) => {
                          v.stopPropagation(), x(b.slug);
                        },
                        children: me ? "★" : "☆"
                      }
                    ) })
                  ]
                }
              ),
              q && oe && /* @__PURE__ */ u.jsx("tr", { className: "hint-drawer-row", children: /* @__PURE__ */ u.jsx("td", { colSpan: 5, children: /* @__PURE__ */ u.jsxs("div", { className: "hint-drawer", children: [
                /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => K((v) => ({
                        ...v,
                        [b.slug]: Math.max(1, ve)
                      })),
                      children: ve >= 1 ? "Hint 1 shown" : "Show hint 1"
                    }
                  ),
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => K((v) => ({
                        ...v,
                        [b.slug]: Math.max(2, ve)
                      })),
                      children: ve >= 2 ? "Hint 2 shown" : "Show hint 2"
                    }
                  ),
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => K((v) => ({
                        ...v,
                        [b.slug]: 3
                      })),
                      children: ve >= 3 ? "Approach shown" : "Show approach"
                    }
                  )
                ] }),
                ve >= 1 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Hint 1:" }),
                  " ",
                  oe.hint1
                ] }),
                ve >= 2 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Hint 2:" }),
                  " ",
                  oe.hint2
                ] }),
                ve >= 3 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Approach:" }),
                  " ",
                  oe.approach,
                  " ",
                  /* @__PURE__ */ u.jsxs("span", { className: "complexity-pill", children: [
                    "Time ",
                    oe.time,
                    " · Space ",
                    oe.space
                  ] })
                ] })
              ] }) }) })
            ] }, b.slug);
          }) })
        ] }) }),
        !k.length && /* @__PURE__ */ u.jsx("p", { className: "empty-state", children: c.length ? "No matching problems. Try another title or clear your filters." : "No problems published yet." })
      ] }),
      /* @__PURE__ */ u.jsxs("aside", { className: "practice-progress panel", "aria-label": "Your progress", children: [
        /* @__PURE__ */ u.jsx("div", { className: "kicker", children: f ? "Progress · Sample data" : "Your progress" }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-total", children: [
          /* @__PURE__ */ u.jsxs("strong", { children: [
            W(c),
            " / ",
            c.length
          ] }),
          /* @__PURE__ */ u.jsx("span", { children: "solved" })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-section", children: [
          /* @__PURE__ */ u.jsx("h3", { children: "By difficulty" }),
          ee.map((b) => {
            const q = c.filter((ve) => ve.difficulty === b), oe = W(q);
            return /* @__PURE__ */ u.jsxs("div", { className: "progress-row", children: [
              /* @__PURE__ */ u.jsx("span", { className: b, children: ji(b) }),
              /* @__PURE__ */ u.jsx("progress", { max: Math.max(1, q.length), value: oe }),
              /* @__PURE__ */ u.jsxs("small", { children: [
                oe,
                "/",
                q.length
              ] })
            ] }, b);
          })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-section", children: [
          /* @__PURE__ */ u.jsx("h3", { children: "By topic" }),
          ue.map((b) => {
            const q = c.filter((ve) => ve.topic === b), oe = W(q);
            return /* @__PURE__ */ u.jsxs("div", { className: "progress-row", children: [
              /* @__PURE__ */ u.jsx("span", { className: "progress-topic-name", children: b }),
              /* @__PURE__ */ u.jsx("progress", { max: Math.max(1, q.length), value: oe }),
              /* @__PURE__ */ u.jsxs("small", { children: [
                oe,
                "/",
                q.length
              ] })
            ] }, b);
          })
        ] })
      ] })
    ] })
  ] });
}
function Uv({ api: c, slug: f }) {
  const [d, r] = D.useState(""), [h, p] = D.useState(""), [M, T] = D.useState(""), [E, _] = D.useState(), [z, g] = D.useState(), [O, H] = D.useState(""), [R, G] = D.useState(0);
  if (D.useEffect(() => {
    let x = !0;
    async function ae() {
      const te = (await c.history()).slice().sort((de, F) => F.id - de.id), ie = [];
      for (let de = 0; de < te.length; de += 4) {
        if (!x) return;
        const F = await Promise.all(
          te.slice(de, de + 4).map(async ($) => $.problemSlug && $.code !== void 0 ? $ : { ...$, ...await c.submission($.id) })
        );
        ie.push(...F.filter(($) => !f || $.problemSlug === f)), x && ie.length && g([...ie]);
      }
      x && g(ie);
    }
    return ae().catch((te) => {
      x && H(te.message);
    }), () => {
      x = !1;
    };
  }, [c, f, R]), O)
    return /* @__PURE__ */ u.jsxs("p", { role: "alert", children: [
      O,
      " ",
      /* @__PURE__ */ u.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            H(""), G(R + 1);
          },
          children: "Retry"
        }
      )
    ] });
  if (!z) return /* @__PURE__ */ u.jsx("p", { role: "status", children: "Loading submissions…" });
  const K = z.filter(
    (x) => (!d || x.language === d) && (!h || x.verdict === h) && x.problemSlug?.replaceAll("-", " ").toLowerCase().includes(M.trim().toLowerCase())
  );
  return /* @__PURE__ */ u.jsxs("div", { id: "records", className: "min-w-0", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "flex gap-2 flex-wrap my-4", children: [
      !f && /* @__PURE__ */ u.jsx(
        "input",
        {
          "aria-label": "Find problem",
          placeholder: "Find problem",
          type: "search",
          value: M,
          onChange: (x) => T(x.target.value)
        }
      ),
      /* @__PURE__ */ u.jsxs(
        "select",
        {
          "aria-label": "Language filter",
          value: d,
          onChange: (x) => r(x.target.value),
          children: [
            /* @__PURE__ */ u.jsx("option", { value: "", children: "All languages" }),
            [...new Set(z.map((x) => x.language))].map((x) => /* @__PURE__ */ u.jsx("option", { value: x, children: jn[x]?.[0] || x }, x))
          ]
        }
      ),
      /* @__PURE__ */ u.jsxs(
        "select",
        {
          "aria-label": "Verdict filter",
          value: h,
          onChange: (x) => p(x.target.value),
          children: [
            /* @__PURE__ */ u.jsx("option", { value: "", children: "All verdicts" }),
            [...new Set(z.map((x) => x.verdict))].map((x) => /* @__PURE__ */ u.jsx("option", { children: x }, x))
          ]
        }
      )
    ] }),
    K.length ? /* @__PURE__ */ u.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ u.jsxs("table", { className: "text-left w-full", children: [
      /* @__PURE__ */ u.jsx("thead", { children: /* @__PURE__ */ u.jsxs("tr", { children: [
        /* @__PURE__ */ u.jsx("th", { children: "Problem" }),
        /* @__PURE__ */ u.jsx("th", { children: "Language" }),
        /* @__PURE__ */ u.jsx("th", { children: "Verdict" }),
        /* @__PURE__ */ u.jsx("th", { children: "Date" })
      ] }) }),
      /* @__PURE__ */ u.jsx("tbody", { children: K.map((x) => /* @__PURE__ */ u.jsxs(D.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("tr", { children: [
          /* @__PURE__ */ u.jsx("td", { children: /* @__PURE__ */ u.jsxs(
            "button",
            {
              className: "action capitalize",
              "aria-expanded": x.id === E,
              onClick: () => _(E === x.id ? void 0 : x.id),
              children: [
                "#",
                x.id,
                " ",
                x.problemSlug?.replaceAll("-", " ")
              ]
            }
          ) }),
          /* @__PURE__ */ u.jsx("td", { children: jn[x.language]?.[0] || x.language }),
          /* @__PURE__ */ u.jsx("td", { children: x.verdict }),
          /* @__PURE__ */ u.jsx("td", { children: x.createdAt ? new Date(x.createdAt).toLocaleString() : "—" })
        ] }),
        x.id === E && /* @__PURE__ */ u.jsx("tr", { children: /* @__PURE__ */ u.jsxs("td", { colSpan: 4, children: [
          /* @__PURE__ */ u.jsx("a", { href: "#problem/" + x.problemSlug, children: "Open problem →" }),
          /* @__PURE__ */ u.jsx("pre", { children: x.code })
        ] }) })
      ] }, x.id)) })
    ] }) }) : /* @__PURE__ */ u.jsxs("p", { className: "empty-state", children: [
      z.length ? "No matching submissions. Clear your filters to see all attempts." : "No submissions yet. Pick a problem to submit your first solution.",
      " ",
      /* @__PURE__ */ u.jsx("a", { href: "#problems", children: "Browse problems →" })
    ] })
  ] });
}
const My = {
  Arrays: "What should stay true after processing each element?",
  Strings: "What happens with repeated characters or a one-character string?",
  Hashing: "What would you store to avoid searching twice?",
  Stacks: "Which item should come off the stack first?",
  "Linked lists": "Which pointer must you save before changing a link?",
  Trees: "What should an empty subtree return?",
  "Binary search": "Which half can you safely discard, and why?",
  "Dynamic programming": "What is the smallest state that describes the remaining work?"
};
function Oy({ topic: c, title: f }) {
  const d = D.useRef(null), r = [
    "Explain " + f + " in one sentence. What goes in and what should come out?",
    "Walk through the simplest solution by hand. Where does it repeat work?",
    My[c] ?? "Which assumption could fail on an edge case?",
    "Invent an input that might break your approach. What answer do you expect?",
    "How do runtime and memory grow when the input doubles?"
  ], [h, p] = D.useState(0), [M, T] = D.useState({});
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
          value: M[h] ?? "",
          onChange: (E) => T({ ...M, [h]: E.target.value })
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
let Pm;
function Ay() {
  return Pm ??= new Promise((c, f) => {
    const d = document.createElement("link");
    d.rel = "stylesheet", d.href = "assets/monaco.css", d.onload = () => c(), d.onerror = () => {
      Pm = void 0, d.remove(), f(Error("Styles unavailable"));
    }, document.head.append(d);
  });
}
function Cy({
  lang: c,
  language: f,
  slug: d,
  full: r,
  expand: h,
  busy: p,
  code: M,
  edit: T,
  initial: E,
  current: _,
  reviewCopy: z,
  switchDraft: g,
  notify: O
}) {
  const H = D.useRef(null), R = D.useRef(T);
  R.current = T;
  const [G, K] = D.useState(!1), x = D.useRef(null), ae = D.useRef(null);
  D.useEffect(() => {
    let ie = !0, de;
    const F = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        F
      ),
      Ay(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([$]) => {
      if (!ie) return;
      const ue = $.mount(
        x.current,
        _.current,
        c,
        (J) => R.current(J),
        () => ae.current?.click()
      );
      H.current = ue.set, de = ue.dispose, K(!0);
    }).catch(() => {
      ie && O("Basic editor active. Download and submit still work.");
    }), () => {
      ie = !1, H.current = null, de?.();
    };
  }, []);
  const te = jn[c][1];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "tools editor-toolbar", children: [
      /* @__PURE__ */ u.jsx(
        "select",
        {
          id: "lang",
          disabled: p,
          "aria-label": "Programming language",
          value: c,
          onChange: (ie) => f(ie.target.value),
          children: Object.entries(jn).map(([ie, de]) => /* @__PURE__ */ u.jsx("option", { value: ie, children: de[0] }, ie))
        }
      ),
      g && /* @__PURE__ */ u.jsx("button", { className: "action", disabled: p, onClick: g, children: z ? "Restore original draft" : "Open review draft" }),
      /* @__PURE__ */ u.jsxs("span", { id: "filename", children: [
        "solution.",
        te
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
                await navigator.clipboard.writeText(M), O("Code copied.");
              } catch {
                O("Clipboard unavailable. Copy manually.");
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
              confirm("Replace this draft with starter code?") && (T(E()), H.current?.(E()));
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
            ref: ae,
            "aria-label": "Download solution",
            title: "Download solution",
            onClick: () => {
              const ie = document.createElement("a");
              ie.download = d + "." + te, ie.href = URL.createObjectURL(
                new Blob([M], { type: "text/plain" })
              ), ie.click(), setTimeout(() => URL.revokeObjectURL(ie.href), 1e4);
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
    /* @__PURE__ */ u.jsx("div", { ref: x, id: "monaco", hidden: !G }),
    /* @__PURE__ */ u.jsx(
      "textarea",
      {
        id: "source",
        hidden: G,
        "aria-label": "Solution",
        spellCheck: !1,
        value: M,
        maxLength: 5e4,
        onChange: (ie) => T(ie.target.value)
      }
    )
  ] });
}
function zy({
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
const wy = [
  "two-sum",
  "peak-profit",
  "max-streak",
  "binary-locate",
  "bracket-balance"
];
function Dy(c, f) {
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
function _y(c, f) {
  return new Promise((d, r) => {
    const h = new Worker("assets/localRun.js", { type: "module" }), p = () => T(() => r(Error("Run cancelled."))), M = window.setTimeout(
      () => T(() => r(Error("Local run timed out."))),
      c.benchmark ? 12e3 : 5e3
    );
    function T(E) {
      clearTimeout(M), f.removeEventListener("abort", p), h.terminate(), E();
    }
    if (h.onerror = () => T(() => r(Error("Could not load the local runner."))), h.onmessage = ({ data: E }) => T(() => E.error ? r(Error(E.error)) : d(E)), f.aborted) return p();
    f.addEventListener("abort", p), h.postMessage(c);
  });
}
function Ry({
  job: c,
  slug: f,
  guest: d,
  lang: r
}) {
  const h = c.measurement, p = c.action === "speed", M = c.outcome?.verdict === "ACCEPTED";
  return /* @__PURE__ */ u.jsx("div", { className: "case-box speed-box", children: d || document.documentElement.dataset.preview === "true" ? /* @__PURE__ */ u.jsx("p", { children: "Speed check requires a signed-in local account." }) : r !== "JS" ? /* @__PURE__ */ u.jsx("p", { children: "Speed check supports JavaScript only." }) : wy.includes(f) ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "speed-head", children: [
      /* @__PURE__ */ u.jsx(
        "button",
        {
          type: "button",
          className: "action",
          disabled: !!c.action || !M,
          onClick: () => c.execute("speed"),
          children: p ? "Measuring…" : "Run speed check"
        }
      ),
      !M && /* @__PURE__ */ u.jsx("small", { children: "Submit this version and pass all tests first." }),
      h?.estimate && /* @__PURE__ */ u.jsx("span", { className: "runtime-pill", children: h.estimate })
    ] }),
    /* @__PURE__ */ u.jsx("p", { children: "Median of three local JavaScript evaluations after warm-up. Includes parsing, excludes network time." }),
    c.error && /* @__PURE__ */ u.jsx("p", { role: "alert", children: c.error }),
    h?.points && h.points.length > 0 && /* @__PURE__ */ u.jsxs("div", { className: "speed-grid", children: [
      /* @__PURE__ */ u.jsx(Uy, { points: h.points }),
      /* @__PURE__ */ u.jsxs("table", { className: "speed-table", children: [
        /* @__PURE__ */ u.jsx("thead", { children: /* @__PURE__ */ u.jsxs("tr", { children: [
          /* @__PURE__ */ u.jsx("th", { children: "Size" }),
          /* @__PURE__ */ u.jsx("th", { children: "Median (ms)" }),
          /* @__PURE__ */ u.jsx("th", { children: "Status" })
        ] }) }),
        /* @__PURE__ */ u.jsx("tbody", { children: h.points.map((T) => /* @__PURE__ */ u.jsxs("tr", { children: [
          /* @__PURE__ */ u.jsx("td", { children: T.size.toLocaleString() }),
          /* @__PURE__ */ u.jsx("td", { children: T.ms === null ? "—" : T.ms }),
          /* @__PURE__ */ u.jsx("td", { children: T.status })
        ] }, T.size)) })
      ] })
    ] })
  ] }) : /* @__PURE__ */ u.jsx("p", { children: "No speed check is available for this problem." }) });
}
function Uy({
  points: c
}) {
  const f = c.filter((_) => _.ms !== null);
  if (!f.length) return null;
  const d = Math.max(1, ...f.map((_) => _.ms)), r = Math.max(1, ...c.map((_) => _.size)), h = 280, p = 120, M = 18, T = (_, z) => [
    M + _ / r * (h - M * 2),
    p - M - z / d * (p - M * 2)
  ], E = f.map((_) => T(_.size, _.ms).join(",")).join(" ");
  return /* @__PURE__ */ u.jsxs(
    "svg",
    {
      className: "speed-chart",
      viewBox: `0 0 ${h} ${p}`,
      role: "img",
      "aria-label": "Input size vs median runtime in milliseconds",
      children: [
        /* @__PURE__ */ u.jsx("line", { x1: M, y1: p - M, x2: h - M, y2: p - M, stroke: "var(--border)" }),
        /* @__PURE__ */ u.jsx("line", { x1: M, y1: M, x2: M, y2: p - M, stroke: "var(--border)" }),
        /* @__PURE__ */ u.jsx(
          "polyline",
          {
            fill: "none",
            stroke: "var(--signal)",
            strokeWidth: "2.5",
            points: E
          }
        ),
        f.map((_) => {
          const [z, g] = T(_.size, _.ms);
          return /* @__PURE__ */ u.jsx("circle", { cx: z, cy: g, r: "3.5", fill: "var(--peach)" }, _.size);
        })
      ]
    }
  );
}
const ta = {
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
}, Hy = {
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
function By(c, f) {
  const { args: d } = ta[c];
  if (f === "JS") return "function solve(" + d + `) {
    
}`;
  if (f === "PYTHON") return "def solve(" + d + `):
    pass`;
  const [r, ...h] = Hy[c], p = f === "JAVA", M = f === "C", T = Ly[f], E = d.split(", ").map((_, z) => {
    const g = h[z];
    return M && g === "array" ? "int *" + _ + ", int length" : (T[g] || g) + " " + _;
  }).join(", ");
  return (p ? "public static " : "") + (T[r] || r) + " solve(" + E + `) {
    
}`;
}
function Yy(c, f) {
  const d = ul(c, "review"), [r, h] = D.useState(() => {
    try {
      return sessionStorage.getItem(d) === f;
    } catch {
      return !1;
    }
  }), [p, M] = D.useState(r), [T, E] = D.useState("JS"), _ = (F = T) => Object.hasOwn(ta, f) ? By(f, F) : "", z = (F, $) => rv(Kr(c, f, F, $), _(F)), [g, O] = D.useState(() => z(T, p)), [H, R] = D.useState("Drafts stay in this browser."), G = D.useRef(g), K = D.useRef(0);
  function x(F) {
    K.current++, G.current = F, O(F);
  }
  function ae(F) {
    x(F);
    const $ = ov(Kr(c, f, T, p), F);
    R(
      $ ? p ? "Review draft saved separately." : "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  function te(F) {
    E(F), x(z(F, p)), R("Drafts stay in this browser.");
  }
  function ie() {
    h(!1);
    try {
      sessionStorage.removeItem(d);
    } catch {
    }
  }
  function de() {
    const F = !p;
    M(F), x(z(T, F)), R(F ? "Review draft" : "Original draft");
  }
  return {
    lang: T,
    code: g,
    current: G,
    revision: K,
    edit: ae,
    language: te,
    initial: _,
    message: H,
    notify: R,
    reviewMode: r,
    reviewed: ie,
    reviewCopy: p,
    canSwitch: !r && (p || Hp(Kr(c, f, T, !0))),
    switchDraft: de
  };
}
function qy(c, f, d, r, h, p) {
  const [M, T] = D.useState("cases"), [E, _] = D.useState(""), [z, g] = D.useState(!1), [O, H] = D.useState(), [R, G] = D.useState(), [K, x] = D.useState(""), ae = D.useRef(null), [te, ie] = D.useState(""), { code: de, lang: F, notify: $, revision: ue } = f, J = D.useRef(0);
  function ee() {
    H(void 0), G(void 0), ie(""), ae.current && ae.current.abort();
  }
  function k(le) {
    T(le), (le === "custom" || le === "cases") && g(le === "custom");
  }
  D.useEffect(() => () => ae.current?.abort(), []);
  async function W(le) {
    if (ae.current) return;
    const I = le === "speed", Q = ue.current, U = new AbortController();
    ae.current = U;
    const X = () => U.signal.aborted || Q !== ue.current;
    x(le), ie(""), G(void 0), I || (H(void 0), T("results"), p());
    try {
      if (!de.trim() || de.length > 5e4)
        throw Error("Enter 1–50,000 characters.");
      if (le === "submit") {
        $("Submitting…");
        const ve = await r(de, F, h.current);
        if (h.current = 0, X()) {
          $("Submitted the previous draft. Submit your edits separately.");
          return;
        }
        f.reviewMode && f.reviewed(), H(ve), $(ve.message);
        return;
      }
      if (F !== "JS")
        throw Error(
          "Local runs support JavaScript only. Submit to grade other languages."
        );
      if (!d) throw Error("No sample is available for this problem.");
      if (I) {
        if (O?.verdict !== "ACCEPTED")
          throw Error("Submit this version successfully first.");
        if (Date.now() - J.current < 5e3)
          throw Error("Wait five seconds between speed checks.");
        J.current = Date.now();
      }
      const V = z && !I, b = V ? Dy(E, d.input.length) : d.input, q = await _y(
        { code: de, args: b, benchmark: I ? c : void 0 },
        U.signal
      );
      if (X()) return;
      if (I) {
        G(q);
        return;
      }
      const oe = V ? "Custom run · ungraded" : "Sample run · ungraded";
      H({
        message: oe,
        input: JSON.stringify(b),
        expected: V ? void 0 : JSON.stringify(d.expected),
        output: q.output,
        ms: q.ms
      }), $(oe);
    } catch (V) {
      if (!X()) {
        const b = V instanceof Error ? V.message : String(V);
        ie(b), $(b);
      }
    } finally {
      ae.current = null, x("");
    }
  }
  return {
    panel: M,
    tab: k,
    custom: E,
    useCustom: z,
    change: (le) => {
      ee(), _(le), $("Custom input changed. Run to check it.");
    },
    invalidate: ee,
    action: K,
    error: te,
    outcome: O,
    measurement: R,
    execute: W
  };
}
function Gy(c) {
  const f = Math.floor(c / 60), d = c % 60;
  return String(f).padStart(2, "0") + ":" + String(d).padStart(2, "0");
}
function Qy({
  item: c,
  catalog: f = [],
  user: d,
  guest: r,
  api: h,
  children: p,
  submit: M
}) {
  const { slug: T } = c, [E, _] = D.useState(!1), z = Yy(r ? "guest" : "account:" + d, T), { lang: g, code: O, current: H, reviewMode: R, initial: G, notify: K, message: x } = z, [ae, te] = D.useState(
    "code"
  ), [ie, de] = D.useState(44), [F, $] = D.useState(62), [ue, J] = D.useState(!1), [ee, k] = D.useState(!1);
  D.useEffect(() => {
    if (!ee || ue) return;
    const Z = (De) => {
      De.key === "Escape" && !De.defaultPrevented && !document.querySelector("dialog[open]") && k(!1);
    };
    return document.addEventListener("keydown", Z), () => document.removeEventListener("keydown", Z);
  }, [ee, ue]);
  const [W, le] = D.useState(0), I = D.useRef(null), Q = D.useRef(0);
  D.useEffect(() => {
    I.current?.focus({ preventScroll: !0 });
    let Z = Date.now();
    const De = () => {
      Z = Date.now();
    }, St = ["keydown", "pointerdown", "wheel", "input"];
    St.forEach((rt) => document.addEventListener(rt, De));
    const Tl = setInterval(() => {
      !document.hidden && Date.now() - Z < 6e4 && (Q.current++, le((rt) => rt + 1));
    }, 1e3);
    return () => {
      clearInterval(Tl), St.forEach((rt) => document.removeEventListener(rt, De));
    };
  }, []), D.useEffect(() => {
    if (!ue) return;
    const Z = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#cases-panel,#h-divider,#studio > .studio-bar"
    );
    Z.forEach((St) => St.inert = !0);
    const De = (St) => {
      St.key === "Escape" && !St.defaultPrevented && J(!1);
    };
    return document.addEventListener("keydown", De), () => {
      document.removeEventListener("keydown", De), Z.forEach((St) => St.inert = !1);
    };
  }, [ue]);
  const U = (Z) => de(Math.max(26, Math.min(62, Math.round(Z)))), X = (Z) => $(Math.max(32, Math.min(78, Math.round(Z)))), V = ta[T], b = qy(
    T,
    z,
    V,
    M,
    Q,
    () => te("result")
  ), { panel: q, tab: oe, custom: ve } = b, me = !!b.action, v = V?.example || "", Y = V ? JSON.stringify(V.input) : "", se = V ? JSON.stringify(V.expected) : "";
  function fe(Z) {
    b.invalidate(), z.edit(Z);
  }
  function xe(Z) {
    b.invalidate(), z.language(Z);
  }
  const je = f.findIndex((Z) => Z.slug === T), Te = je > 0 ? f[je - 1] : null, ce = je >= 0 && je < f.length - 1 ? f[je + 1] : null;
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "studio-bar", "data-zen": ee, children: [
      /* @__PURE__ */ u.jsxs("div", { className: "studio-nav", children: [
        /* @__PURE__ */ u.jsx("a", { className: "action secondary", href: "#problems", children: "Problem list" }),
        /* @__PURE__ */ u.jsxs("div", { className: "studio-pager", "aria-label": "Problem navigation", children: [
          Te ? /* @__PURE__ */ u.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + Te.slug,
              "aria-label": "Previous problem: " + Te.title,
              title: "Prev: " + Te.title,
              children: "←"
            }
          ) : /* @__PURE__ */ u.jsx("span", { className: "icon-btn disabled", "aria-disabled": "true", children: "←" }),
          ce ? /* @__PURE__ */ u.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + ce.slug,
              "aria-label": "Next problem: " + ce.title,
              title: "Next: " + ce.title,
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
            disabled: me,
            title: g === "JS" ? "Run without submitting" : "Local Run is available for JavaScript only",
            onClick: () => b.execute("run"),
            children: b.action === "run" ? "Running…" : b.useCustom ? "Run custom" : "Run"
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "primary action",
            id: "submit",
            disabled: me,
            onClick: (Z) => {
              Z.detail < 2 && (_(!1), b.execute("submit"));
            },
            children: r ? "Save attempt" : "Submit"
          }
        )
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "focus-tools", children: [
        /* @__PURE__ */ u.jsx(Oy, { topic: V?.topic ?? "", title: c.title }),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            className: "action",
            "aria-pressed": ee,
            onClick: () => {
              k(!ee), ee || te("code");
            },
            children: ee ? "Exit Zen" : "Zen"
          }
        ),
        /* @__PURE__ */ u.jsx("div", { className: "studio-timer", "aria-label": "Session timer", children: /* @__PURE__ */ u.jsx("span", { children: Gy(W) }) })
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "mobile-tabs", role: "tablist", "aria-label": "Studio views", children: [
      ["problem", "Problem"],
      ["code", "Code"],
      ["result", "Result"]
    ].map(([Z, De]) => /* @__PURE__ */ u.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        className: "action",
        "aria-selected": ae === Z,
        onClick: () => {
          Z === "problem" && k(!1), te(Z);
        },
        children: De
      },
      Z
    )) }),
    /* @__PURE__ */ u.jsxs(
      "div",
      {
        id: "split",
        "data-mobile-tab": ae,
        style: {
          "--left": ie + "%",
          "--editor-h": F + "%"
        },
        children: [
          /* @__PURE__ */ u.jsxs("article", { className: "panel studio-left", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "tools compact-tabs", children: [
              ["Description", ...R ? [] : ["Submissions"]].map(
                (Z, De) => /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": E === !!De,
                    onClick: () => _(!!De),
                    children: Z
                  },
                  Z
                )
              ),
              R && /* @__PURE__ */ u.jsx("span", { className: "preview-note", children: "Review mode · Your original draft is saved separately." })
            ] }),
            /* @__PURE__ */ u.jsx("h1", { ref: I, tabIndex: -1, id: "title", children: c.title }),
            E ? /* @__PURE__ */ u.jsx(Uv, { api: h, slug: T }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
              /* @__PURE__ */ u.jsxs("div", { className: "problem-tags", children: [
                /* @__PURE__ */ u.jsx("span", { className: c.difficulty, children: c.difficulty }),
                V?.topic && /* @__PURE__ */ u.jsx("span", { className: "topic-pill", children: V.topic }),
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
              v && !c.examples && /* @__PURE__ */ u.jsxs("p", { id: "example", children: [
                "Example · ",
                v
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
              "aria-valuenow": ie,
              id: "divider",
              "aria-label": "Resize problem panel",
              onPointerDown: (Z) => Z.currentTarget.setPointerCapture(Z.pointerId),
              onPointerMove: (Z) => {
                if (!Z.currentTarget.hasPointerCapture(Z.pointerId)) return;
                const De = Z.currentTarget.parentElement.getBoundingClientRect();
                U(100 * (Z.clientX - De.left) / De.width);
              },
              onKeyDown: (Z) => {
                ["ArrowLeft", "ArrowRight"].includes(Z.key) && (Z.preventDefault(), U(ie + (Z.key === "ArrowLeft" ? -2 : 2)));
              }
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { id: "right-pane", children: [
            /* @__PURE__ */ u.jsxs("section", { id: "editor", className: "panel" + (ue ? " full" : ""), children: [
              q !== "results" && /* @__PURE__ */ u.jsx("span", { className: "draft-notice", role: "status", children: x }),
              /* @__PURE__ */ u.jsx(
                Cy,
                {
                  lang: g,
                  language: xe,
                  slug: T,
                  full: ue,
                  expand: J,
                  busy: me,
                  code: O,
                  edit: fe,
                  initial: G,
                  current: H,
                  notify: K,
                  reviewCopy: z.reviewCopy,
                  switchDraft: z.canSwitch ? () => {
                    b.invalidate(), z.switchDraft();
                  } : void 0
                },
                g + String(z.reviewCopy)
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
                onPointerDown: (Z) => Z.currentTarget.setPointerCapture(Z.pointerId),
                onPointerMove: (Z) => {
                  if (!Z.currentTarget.hasPointerCapture(Z.pointerId)) return;
                  const De = Z.currentTarget.parentElement.getBoundingClientRect();
                  X(100 * (Z.clientY - De.top) / De.height);
                },
                onKeyDown: (Z) => {
                  ["ArrowUp", "ArrowDown"].includes(Z.key) && (Z.preventDefault(), X(F + (Z.key === "ArrowUp" ? -3 : 3)));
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
                    "aria-pressed": q === "cases",
                    onClick: () => oe("cases"),
                    children: "Test cases"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": q === "custom",
                    onClick: () => oe("custom"),
                    children: "Custom input"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": q === "results",
                    onClick: () => oe("results"),
                    children: "Results"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": q === "speed",
                    onClick: () => oe("speed"),
                    children: "Speed check"
                  }
                ),
                r && /* @__PURE__ */ u.jsx("span", { className: "preview-note", children: "Guest · Local JS runs are ungraded" }),
                /* @__PURE__ */ u.jsx("a", { href: "#history", className: "ml-auto", children: "My submissions →" })
              ] }),
              q === "cases" ? /* @__PURE__ */ u.jsx("div", { className: "case-box", children: /* @__PURE__ */ u.jsxs("div", { className: "case-grid", children: [
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Input" }),
                  /* @__PURE__ */ u.jsx("pre", { children: Y || "—" })
                ] }),
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Expected" }),
                  /* @__PURE__ */ u.jsx("pre", { children: se || "—" })
                ] })
              ] }) }) : q === "custom" ? /* @__PURE__ */ u.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ u.jsxs("label", { className: "kicker", htmlFor: "custom-input", children: [
                  "Custom input (",
                  V?.args || "args",
                  ")"
                ] }),
                /* @__PURE__ */ u.jsx("p", { className: "quick-muted", children: g === "JS" ? "Enter a JSON array with one entry per argument. Run checks this input locally. Submit uses the official cases." : "Custom runs require JavaScript. Submit grades this language against the official cases." }),
                /* @__PURE__ */ u.jsx(
                  "textarea",
                  {
                    id: "custom-input",
                    rows: 3,
                    spellCheck: !1,
                    maxLength: 5e4,
                    placeholder: Y || "Enter JSON arguments...",
                    value: ve,
                    onChange: (Z) => b.change(Z.target.value)
                  }
                )
              ] }) : q === "speed" ? /* @__PURE__ */ u.jsx(Ry, { job: b, guest: r, slug: T, lang: g }) : /* @__PURE__ */ u.jsx(zy, { outcome: b.outcome, message: x, guest: r })
            ] })
          ] })
        ]
      }
    )
  ] });
}
function ev({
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
function tv({ count: c }) {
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
function lv({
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
function av({ accent: c }) {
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
function nv({
  room: c,
  request: f,
  update: d,
  compact: r
}) {
  const [h, p] = D.useState(""), [M, T] = D.useState(""), [E, _] = D.useState(!1), [z, g] = D.useState(!1), O = c.rounds.length - 1, H = c.rounds.findLastIndex(
    (Q) => Q.some((U) => U.seat >= 0)
  ), [R, G] = D.useState(null);
  D.useEffect(() => G(null), [O, c.code]);
  const K = R ?? H, x = c.rounds[K]?.find((Q) => Q.seat >= 0), ae = Math.max(0, Math.ceil(((x?.end || 0) - c.now) / 1e3)), te = x && !x.finished && O === K, ie = x?.tickets ?? [3, 3], de = x && x.seat >= 0 ? x.seat : 0, F = ie[de] ?? 3, $ = !!x?.pendingHint?.[de], ue = !!x?.pendingHint?.[1 - de], [J, ee] = D.useState(!1);
  D.useEffect(() => ee(!1), [ue, K, c.code]);
  async function k(Q) {
    if (!(Q && (!te || $ || F <= 0)) && !(!Q && ue && !J) && !E) {
      _(!0);
      try {
        d(
          await f({
            action: "chat",
            room: c.code,
            round: K,
            help: Q,
            text: Q ? "Could I get a hint?" : h
          })
        ), Q || p((U) => U === h ? "" : U), T("");
      } catch (U) {
        T(String(U));
      } finally {
        _(!1);
      }
    }
  }
  const W = x ? Math.max(4, ...x.scores) : 4, le = (Q) => x ? x.winner === x.players[Q] ? 92 : Math.min(
    88,
    Math.max(8, Math.round(x.scores[Q] / W * 84) + 8)
  ) : 8, I = x && /* @__PURE__ */ u.jsxs("div", { className: "chat-drawer-body", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "chat-drawer-head", children: [
      /* @__PURE__ */ u.jsx("h3", { children: te ? "Hint chat" : "Post-match discussion" }),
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
      te ? "Ask for a nudge without leaving your code. One pending request at a time. An opponent reply costs one ticket." : "Compare approaches, complexity and edge cases here."
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "messages max-h-52 overflow-auto", role: "log", children: [
      x.messages.length === 0 && /* @__PURE__ */ u.jsx("p", { className: "empty-chat", children: "No messages yet. Ask for a hint to start." }),
      x.messages.map((Q, U) => /* @__PURE__ */ u.jsxs("p", { children: [
        /* @__PURE__ */ u.jsx("strong", { children: Q.from }),
        " ",
        Q.help ? " · Hint request · " : " · ",
        Q.text
      ] }, U))
    ] }),
    $ && /* @__PURE__ */ u.jsx("p", { role: "status", children: "Hint requested · Waiting for a reply" }),
    /* @__PURE__ */ u.jsxs(
      "form",
      {
        onSubmit: (Q) => {
          Q.preventDefault(), h.trim() && k(!1);
        },
        children: [
          /* @__PURE__ */ u.jsx(
            "input",
            {
              "aria-label": "Message opponent",
              placeholder: te ? "Share an approach…" : "Discuss your solution…",
              maxLength: 320,
              value: h,
              onChange: (Q) => p(Q.target.value)
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
            ue && /* @__PURE__ */ u.jsxs("label", { children: [
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: J,
                  onChange: (Q) => ee(Q.target.checked)
                }
              ),
              " ",
              "Send as a hint and use one opponent ticket"
            ] }),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                className: "action",
                disabled: E || !h.trim() || ue && !J,
                children: "Send"
              }
            ),
            te && /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                className: "action",
                disabled: E || $ || F <= 0,
                onClick: (Q) => {
                  Q.detail < 2 && k(!0);
                },
                children: F <= 0 ? "No tickets left" : "Ask for help"
              }
            )
          ] })
        ]
      }
    ),
    M && /* @__PURE__ */ u.jsx("p", { role: "alert", children: M })
  ] });
  return r && x ? /* @__PURE__ */ u.jsxs("div", { className: "match-compact-strip", children: [
    /* @__PURE__ */ u.jsx("div", { className: "match-trains", "aria-label": "Match progress", children: x.players.map((Q, U) => /* @__PURE__ */ u.jsxs("div", { className: "train-lane", children: [
      /* @__PURE__ */ u.jsxs("span", { className: "train-label", children: [
        Q,
        x.seat === U ? " (you)" : "",
        " · ",
        x.scores[U],
        " ·",
        " ",
        ie[U] ?? 3,
        "/3"
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "train-track", children: /* @__PURE__ */ u.jsx(
        "span",
        {
          className: "train-runner",
          style: { left: le(U) + "%" },
          children: /* @__PURE__ */ u.jsx(av, { accent: x.seat === U })
        }
      ) })
    ] }, Q)) }),
    /* @__PURE__ */ u.jsxs("div", { className: "match-strip-actions", children: [
      te && /* @__PURE__ */ u.jsx(lv, { seconds: ae, overtime: x.overtime }),
      /* @__PURE__ */ u.jsxs(
        "button",
        {
          type: "button",
          className: "action secondary",
          "aria-expanded": z,
          onClick: () => g((Q) => !Q),
          children: [
            te ? "Hint chat" : "Discussion",
            " (",
            x.messages.length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ u.jsx("a", { href: c.size > 2 ? "#tournaments" : "#battles", children: c.size > 2 ? "Bracket →" : "Room →" })
    ] }),
    z && /* @__PURE__ */ u.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: I })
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
        x && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "action secondary",
            "aria-expanded": z,
            onClick: () => g((Q) => !Q),
            children: [
              te ? "Hint chat" : "Discussion",
              " (",
              x.messages.length,
              ")"
            ]
          }
        ),
        !r && /* @__PURE__ */ u.jsx("button", { className: "action", onClick: () => d(null), children: "Leave view" })
      ] })
    ] }),
    x ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      c.finished && /* @__PURE__ */ u.jsxs("div", { className: "match-end-banner", children: [
        /* @__PURE__ */ u.jsx("h2", { children: c.champion ? c.champion + " wins!" : "Draw" }),
        /* @__PURE__ */ u.jsx("p", { children: "Final scores, unused tickets, and discussion below." })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "battle-platforms", "aria-label": "Match platforms", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Platform 1" }),
          /* @__PURE__ */ u.jsx(
            ev,
            {
              name: x.players[0],
              sample: !!c.sample,
              self: x.seat === 0,
              winner: x.winner === x.players[0]
            }
          ),
          /* @__PURE__ */ u.jsx(tv, { count: ie[0] ?? 3 }),
          /* @__PURE__ */ u.jsxs("div", { className: "platform-score", children: [
            x.scores[0],
            " ",
            c.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            x.tries[0],
            " ",
            x.tries[0] === 1 ? "try" : "tries"
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "platform-center", children: [
          /* @__PURE__ */ u.jsx(
            lv,
            {
              seconds: te ? ae : 0,
              overtime: x.overtime
            }
          ),
          /* @__PURE__ */ u.jsx("small", { children: te ? "Match clock" : "Finished" })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Platform 2" }),
          /* @__PURE__ */ u.jsx(
            ev,
            {
              name: x.players[1],
              sample: !!c.sample,
              self: x.seat === 1,
              winner: x.winner === x.players[1]
            }
          ),
          /* @__PURE__ */ u.jsx(tv, { count: ie[1] ?? 3 }),
          /* @__PURE__ */ u.jsxs("div", { className: "platform-score", children: [
            x.scores[1],
            " ",
            c.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            x.tries[1],
            " ",
            x.tries[1] === 1 ? "try" : "tries"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "match-trains", "aria-label": "Race progress", children: x.players.map((Q, U) => /* @__PURE__ */ u.jsxs("div", { className: "train-lane", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "train-label", children: [
          Q,
          x.seat === U ? " (you)" : "",
          " · ",
          x.scores[U],
          " ",
          c.sample ? "pts" : "passed"
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "train-track", children: /* @__PURE__ */ u.jsx(
          "span",
          {
            className: "train-runner",
            style: { left: le(U) + "%" },
            children: /* @__PURE__ */ u.jsx(av, { accent: x.seat === U })
          }
        ) })
      ] }, Q)) }),
      c.size > 2 && !r && c.rounds.map((Q, U) => /* @__PURE__ */ u.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          "Round ",
          U + 1,
          " / ",
          Math.log2(c.size),
          " ·",
          " ",
          Q.length === 1 ? "Final" : Q.length === 2 ? "Semifinals" : "Quarterfinals"
        ] }),
        Q.map((X, V) => /* @__PURE__ */ u.jsxs("p", { children: [
          X.players.join(" vs "),
          " ·",
          " ",
          X.winner ? X.winner + (Q.length === 1 ? " wins" : " advances") : "Playing",
          " ",
          X.seat >= 0 && /* @__PURE__ */ u.jsx(
            "button",
            {
              className: "action",
              onClick: () => G(U),
              "aria-pressed": K === U,
              children: "View round"
            }
          )
        ] }, V))
      ] }, U)),
      te && !r && /* @__PURE__ */ u.jsx("a", { className: "action primary", href: "#problem/" + x.slug, children: "Solve problem →" }),
      z ? /* @__PURE__ */ u.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: I }) : /* @__PURE__ */ u.jsx("section", { className: "panel match-chat-inline", children: I })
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
function Xy({
  tournament: c,
  request: f,
  catalog: d,
  stats: r,
  join: h,
  recent: p
}) {
  const [M, T] = D.useState(""), [E, _] = D.useState(!1);
  async function z(O) {
    _(!0), T("");
    try {
      h(await f({ action: "event", series: O }));
    } catch (H) {
      T(String(H));
    } finally {
      _(!1);
    }
  }
  async function g(O) {
    O.preventDefault();
    const H = Object.fromEntries(new FormData(O.currentTarget));
    _(!0), T("");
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
    } catch (R) {
      T(String(R));
    } finally {
      _(!1);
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
    /* @__PURE__ */ u.jsx("p", { children: c ? "Run a four- or eight-player bracket. Each round brings a new problem." : "Same problem. Same clock. Ask your opponent for a hint whenever you need one." }),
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
        disabled: E,
        onClick: () => z("quick"),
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
            disabled: E,
            onClick: () => z("weekly"),
            children: "Weekly Sprint · 4 players"
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            className: "action",
            disabled: E,
            onClick: () => z("monthly"),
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
          /* @__PURE__ */ u.jsx("select", { name: "slug", children: d.filter((O) => Object.hasOwn(ta, O.slug)).map((O) => /* @__PURE__ */ u.jsxs("option", { value: O.slug, children: [
            O.title,
            " · ",
            O.difficulty
          ] }, O.slug)) })
        ] }),
        /* @__PURE__ */ u.jsxs("label", { children: [
          "Round length",
          /* @__PURE__ */ u.jsx("select", { name: "minutes", defaultValue: "15", children: [5, 15, 30].map((O) => /* @__PURE__ */ u.jsxs("option", { value: O, children: [
            O,
            " minutes"
          ] }, O)) })
        ] }),
        /* @__PURE__ */ u.jsx("button", { className: "action primary", disabled: E, children: "Create room →" })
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
          /* @__PURE__ */ u.jsx("button", { className: "action", disabled: E, children: "Join room →" }),
          /* @__PURE__ */ u.jsx("p", { children: r.sample ? "Try CAFE2026 for a sample room. Opponents and results are simulated." : "Share your code with a signed-in player." })
        ] }),
        /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
          /* @__PURE__ */ u.jsx("h2", { children: "Match rules" }),
          /* @__PURE__ */ u.jsxs("p", { children: [
            r.sample ? "Save an attempt to preview a win. No code is graded." : "Any of the five languages. First full pass wins.",
            " ",
            "At timeout the most tests passed wins. Ties",
            " ",
            c ? "extend the round by two minutes." : "end in a draw."
          ] })
        ] })
      ] })
    ] }),
    M && /* @__PURE__ */ u.jsx("p", { role: "alert", children: M }),
    /* @__PURE__ */ u.jsx("h2", { children: "Recent matches" }),
    /* @__PURE__ */ u.jsxs("p", { children: [
      r.sample ? "Sample rooms" : "Your rooms",
      " · This session"
    ] }),
    p.some((O) => O.size > 2 === c) ? p.filter((O) => O.size > 2 === c).map((O) => /* @__PURE__ */ u.jsxs(
      "button",
      {
        className: "action my-2",
        disabled: E,
        onClick: async () => {
          _(!0);
          try {
            h(await f({ action: "state", room: O.code }));
          } catch (H) {
            T(String(H));
          } finally {
            _(!1);
          }
        },
        children: [
          O.title || "Room",
          " · ",
          O.code,
          " ·",
          " ",
          O.finished ? O.champion || "Draw" : "Resume"
        ]
      },
      O.code
    )) : /* @__PURE__ */ u.jsx("p", { className: "empty-state", children: "No recent matches yet. Start a match above to see your history here." }),
    /* @__PURE__ */ u.jsx("h2", { children: r.sample ? "Sample standings" : "Standings" }),
    r.ranking.length ? r.ranking.map((O, H) => /* @__PURE__ */ u.jsxs("div", { className: "timeRow", children: [
      "#",
      H + 1,
      " ",
      O.name,
      /* @__PURE__ */ u.jsxs("span", { children: [
        O.wins,
        " wins"
      ] }),
      H === 0 ? "Champion" : ""
    ] }, H)) : /* @__PURE__ */ u.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
const us = [
  ["Rookie", 1],
  ["Ronin", 25],
  ["Samurai", 100],
  ["Shinobi", 250],
  ["Shogun", 500],
  ["Sensei", 500]
];
function Vy(c, f) {
  return us.findLastIndex(
    ([, d], r) => c >= d && (r !== 5 || f >= 5)
  );
}
function Ti(c) {
  const f = new Date(c);
  return f.getFullYear() + "-" + String(f.getMonth() + 1).padStart(2, "0");
}
function Hv(c) {
  try {
    const f = JSON.parse(
      rv(ul("account:" + c, "dojo"), "null")
    );
    if (f && typeof f.wins == "object" && f.wins && f.helps && Object.values(f.helps).every(Array.isArray))
      return f;
  } catch {
  }
  return { wins: {}, helps: {} };
}
function iv(c, f, d) {
  if (!c || !f || f.code !== d.code || d.sample) return;
  const r = Ti(d.now), h = d.size === 2 && !f.finished && d.finished && d.champion === c, p = [];
  if (d.rounds.forEach((T, E) => {
    const _ = T.find((O) => O.seat >= 0), z = f.rounds[E]?.find((O) => O.seat >= 0);
    if (!_ || !z || _.players[_.seat] !== c) return;
    const g = 1 - _.seat;
    (_.tickets?.[g] ?? 3) < (z.tickets?.[g] ?? 3) && p.push(_.players[g]);
  }), !h && !p.length) return;
  const M = Hv(c);
  h && (M.wins[d.code] ??= r), p.length && (M.helps[r] = [.../* @__PURE__ */ new Set([...M.helps[r] ?? [], ...p])]), ov(ul("account:" + c, "dojo"), JSON.stringify(M));
}
function Zy(c, f) {
  if (!f) return Hv(c);
  const d = Ti(Date.now());
  return {
    wins: { a: d, b: d, c: d },
    helps: { [d]: ["Mika", "Kai"] }
  };
}
function uv(c) {
  const f = /* @__PURE__ */ new Map();
  for (const d of c) f.set(d, (f.get(d) ?? 0) + 1);
  return [...f].sort(
    (d, r) => r[1] - d[1] || d[0].localeCompare(r[0])
  )[0]?.[0] ?? "—";
}
function ky(c, f, d) {
  const r = c.filter(
    (E) => Ti(E.at) === f && E.verdict !== "SAVED" && E.verdict !== "UNGRADED"
  ), h = uv(
    r.map((E) => String(new Date(E.at).getHours()).padStart(2, "0"))
  ), p = uv(
    r.map((E) => E.language).filter(
      (E) => !!E && Object.hasOwn(jn, E)
    )
  ), M = Object.values(d.wins).filter((E) => E === f).length, T = d.helps[f]?.length ?? 0;
  return {
    active: !!(r.length || M || T),
    solved: new Set(
      r.filter((E) => E.verdict === "ACCEPTED").map((E) => E.slug)
    ).size,
    entries: [
      ["Battles won", M ? String(M) : "—"],
      ["Developers helped", T ? String(T) : "—"],
      [
        "Peak submission hour",
        h === "—" ? h : (Number(h) % 12 || 12) + (Number(h) < 12 ? " AM" : " PM")
      ],
      ["Top language", jn[p]?.[0] ?? "—"]
    ]
  };
}
function Ky(c, f, d, r) {
  const h = c.getContext("2d");
  h.fillStyle = "#091322", h.fillRect(0, 0, 1080, 1350);
  function p(E, _, z, g, O = "#fff5e5", H = "sans-serif") {
    h.fillStyle = O, h.font = "bold " + g + "px " + H, h.fillText(E, _, z, 920);
  }
  const M = "#ff6049", T = "#bccce0";
  p("CodeKar  /  WRAPPED", 72, 106, 40, M, "monospace"), p(f, 68, 218, 86), p("in code.", 68, 310, 86), h.fillStyle = M, h.beginPath(), h.arc(807, 494, 162, 0, Math.PI * 2), h.fill();
  for (let E = 0; E < 27; E++) {
    const _ = 634 - E * 89 % 173;
    h.fillStyle = "#172943", h.fillRect(E * 42, _, 40, 720 - _);
    for (let z = _ + 14; z < 708; z += 24)
      h.fillStyle = (z + E) % 5 === 0 ? "#ffbc80" : "#325073", h.fillRect(E * 42 + 9, z, 14, 8);
  }
  h.fillStyle = "#091322", h.fillRect(0, 720, 1080, 630), p(String(d.solved), 66, 878, 160, M), p(
    d.solved === 1 ? "problem solved" : "problems solved",
    72,
    938,
    44
  ), d.entries.forEach(([E, _], z) => {
    const g = 72 + z % 2 * 480, O = 1030 + Math.floor(z / 2) * 136;
    p(E, g, O, 32, T), p(_, g, O + 62, 50);
  }), p(
    r ? "SAMPLE ACTIVITY  /  GUEST MODE" : "LOCAL ACTIVITY  /  THIS DEVICE",
    72,
    1300,
    30,
    M,
    "monospace"
  );
}
function Jy({
  stats: c,
  solved: f
}) {
  const d = Ti(Date.now()), [r, h] = D.useState(d), p = !!c.sample, M = Zy(c.name, p), T = [
    .../* @__PURE__ */ new Set([
      d,
      ...c.attempts.map((G) => Ti(G.at)),
      ...Object.values(M.wins),
      ...Object.keys(M.helps)
    ])
  ].sort().reverse(), E = (G) => (/* @__PURE__ */ new Date(G + "-01T12:00:00")).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  }), _ = ky(c.attempts, r, M), z = new Set(Object.values(M.helps).flat()).size, g = Vy(f, z), O = us[g + 1], H = D.useRef(null);
  D.useEffect(() => {
    H.current && Ky(H.current, E(r), _, p);
  }, [r, _, p]);
  function R() {
    H.current?.toBlob((G) => {
      if (!G) return;
      const K = document.createElement("a");
      K.href = URL.createObjectURL(G), K.download = "CodeKar-" + r + ".png", K.click(), setTimeout(() => URL.revokeObjectURL(K.href), 3e4);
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
              onChange: (G) => h(G.target.value),
              children: T.map((G) => /* @__PURE__ */ u.jsx("option", { value: G, children: E(G) }, G))
            }
          ),
          _.active ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
            /* @__PURE__ */ u.jsx("p", { "aria-live": "polite", children: /* @__PURE__ */ u.jsxs("strong", { children: [
              _.solved,
              " ",
              _.solved === 1 ? "problem" : "problems",
              " solved"
            ] }) }),
            _.entries.map(([G, K]) => /* @__PURE__ */ u.jsxs("div", { className: "flex justify-between gap-2 my-2", children: [
              G,
              /* @__PURE__ */ u.jsx("strong", { children: K })
            ] }, G)),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary mt-3",
                onClick: R,
                children: "Download PNG ↓"
              }
            )
          ] }) : /* @__PURE__ */ u.jsx("p", { children: "No recorded activity for this month." })
        ] }),
        _.active && /* @__PURE__ */ u.jsx(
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
      /* @__PURE__ */ u.jsx("strong", { style: { fontSize: "2rem", color: "var(--primary-color)" }, children: us[g]?.[0] ?? "Unranked" }),
      /* @__PURE__ */ u.jsx("p", { children: O ? g === 4 ? Math.max(0, 5 - z) + " more distinct opponents to help for Sensei" : O[1] - f + " more to reach " + O[0] : "Sensei reached" }),
      O && /* @__PURE__ */ u.jsx(
        "progress",
        {
          "aria-label": "Progress to " + O[0],
          className: "w-full",
          style: { accentColor: "var(--primary-color)" },
          max: g === 4 ? 5 : O[1],
          value: g === 4 ? z : f
        }
      ),
      us.map(([G, K], x) => /* @__PURE__ */ u.jsxs(
        "div",
        {
          className: "flex justify-between gap-2 my-3",
          "aria-current": x === g ? "step" : void 0,
          children: [
            /* @__PURE__ */ u.jsxs("strong", { children: [
              x <= g ? "✓ " : "",
              G
            ] }),
            /* @__PURE__ */ u.jsx("span", { children: x === 5 ? "500 solves + help 5 people" : K === 1 ? "First solve" : K + " solves" })
          ]
        },
        G
      )),
      /* @__PURE__ */ u.jsxs("p", { children: [
        p ? "Sample rank · " : "",
        "Distinct problems in graded history ·",
        " ",
        z,
        " opponents helped with hints."
      ] })
    ] })
  ] });
}
const eo = (c) => Math.floor(c / 60) + "m " + Math.floor(c % 60) + "s", xn = (c) => new Date(c).toLocaleDateString("sv-SE"), Fy = (c, f) => f ? Math.round(100 * c / f) + "%" : "—", to = (c) => c.verdict === "ACCEPTED";
function Wy({ stats: c, catalog: f }) {
  const d = c.attempts.filter((x) => x.verdict !== "SAVED"), r = new Set(d.filter(to).map((x) => x.slug)), h = new Set(d.map((x) => x.slug)), p = (x) => x.reduce((ae, te) => ae + te.seconds, 0), M = /* @__PURE__ */ new Date(), T = /* @__PURE__ */ new Map();
  for (const x of d) T.set(xn(x.at), (T.get(xn(x.at)) || 0) + 1);
  let E = 0;
  for (T.has(xn(M)) || M.setDate(M.getDate() - 1); T.has(xn(M)); )
    E++, M.setDate(M.getDate() - 1);
  const _ = f.reduce((x, ae) => {
    const te = ta[ae.slug]?.topic || "Other";
    return (x[te] ??= []).push(ae), x;
  }, {}), z = Object.entries(_).map(([x, ae]) => {
    const te = d.filter((ie) => ae.some((de) => de.slug === ie.slug));
    return {
      name: x,
      items: ae,
      attempts: te,
      rate: te.filter(to).length / (te.length || 1)
    };
  }), g = z.filter((x) => x.attempts.length && x.rate < 1).sort((x, ae) => x.rate - ae.rate)[0], O = /* @__PURE__ */ new Date(), H = Array.from(
    { length: 14 },
    (x, ae) => xn(
      new Date(O.getFullYear(), O.getMonth(), O.getDate() - 13 + ae)
    )
  ), R = (x) => Fy(x.filter(to).length, x.length), G = (x) => R(
    d.filter((ae) => H.slice(x, x + 7).includes(xn(ae.at)))
  ), K = [
    ["Solved", r.size + " / " + f.length],
    ["Success rate", R(d)],
    [
      "Avg. per problem",
      h.size ? eo(p(d) / h.size) : "—"
    ],
    ["Active streak", E + (E === 1 ? " day" : " days")]
  ];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(Sn, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ u.jsxs("p", { children: [
      d.length ? d.length + (d.length === 1 ? " graded submission · " : " graded submissions · ") + eo(p(d)) + " in the editor" : "Submit a solution to start tracking progress.",
      " ",
      "· ",
      c.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: K.map(([x, ae]) => /* @__PURE__ */ u.jsxs("div", { children: [
      x,
      /* @__PURE__ */ u.jsx("strong", { children: ae })
    ] }, x)) }),
    /* @__PURE__ */ u.jsx(Jy, { stats: c, solved: r.size }),
    /* @__PURE__ */ u.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ u.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ u.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ u.jsx("div", { className: "bars", children: H.map((x) => /* @__PURE__ */ u.jsxs("div", { title: x + " · " + (T.get(x) || 0), children: [
          /* @__PURE__ */ u.jsx("small", { children: T.get(x) || "" }),
          /* @__PURE__ */ u.jsx(
            "i",
            {
              style: {
                height: Math.max(
                  3,
                  84 * (T.get(x) || 0) / Math.max(1, ...T.values())
                )
              }
            }
          ),
          /* @__PURE__ */ u.jsx("small", { children: x.slice(-2) })
        ] }, x)) }),
        /* @__PURE__ */ u.jsxs("p", { children: [
          "Success rate · previous 7 days ",
          G(0),
          " → latest 7 days",
          " ",
          G(7)
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ u.jsx("h2", { children: "Topic accuracy" }),
        z.map((x) => /* @__PURE__ */ u.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ u.jsx("span", { children: x.name }),
          /* @__PURE__ */ u.jsx("progress", { max: 1, value: x.rate }),
          R(x.attempts)
        ] }, x.name)),
        g && /* @__PURE__ */ u.jsxs(
          "a",
          {
            href: "#problem/" + (g.items.find((x) => !r.has(x.slug)) || g.items[0]).slug,
            children: [
              "Review ",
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
      E >= 3 && "Three-day streak",
      c.wins && "Match winner",
      c.cups && "Cup champion"
    ].filter(Boolean).join(" · ") || "Pass every test on one problem to unlock First solve." }),
    /* @__PURE__ */ u.jsx("h2", { children: "Time by problem" }),
    f.map((x) => /* @__PURE__ */ u.jsxs("a", { className: "timeRow", href: "#problem/" + x.slug, children: [
      x.title,
      /* @__PURE__ */ u.jsx("span", { children: r.has(x.slug) ? "Solved" : h.has(x.slug) ? "Attempted" : "Unsolved" }),
      eo(p(d.filter((ae) => ae.slug === x.slug)))
    ] }, x.slug)),
    /* @__PURE__ */ u.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
const $y = (c) => c.verdict === "ACCEPTED";
function Iy(c, f, d = ta) {
  const r = /* @__PURE__ */ new Map();
  for (const h of c) {
    const p = d[h.slug]?.topic || "Other", M = r.get(p) ?? [];
    M.push(h.slug), r.set(p, M);
  }
  return Array.from(r.entries()).map(([h, p]) => ({
    topic: h,
    total: p.length,
    done: p.filter((M) => f.has(M)).length,
    earned: p.length > 0 && p.every((M) => f.has(M))
  }));
}
function Py(c, f, d) {
  const r = document.createElement("canvas");
  r.width = 640, r.height = 360;
  const h = r.getContext("2d");
  if (!h) return;
  h.fillStyle = "#090f18", h.fillRect(0, 0, 640, 360), h.strokeStyle = "#ff452d", h.lineWidth = 4, h.strokeRect(14, 14, 612, 332), h.fillStyle = "#ff715c", h.font = "bold 16px monospace", h.fillText("CODEKAR · TRAIN PASS", 38, 56), h.fillStyle = "#fff5e5", h.font = "bold 36px sans-serif", h.fillText(c, 38, 112), h.fillStyle = "#ffae77", h.font = "18px monospace", h.fillText(f, 38, 148), h.fillStyle = "#b3becc", h.font = "14px monospace", h.fillText("TOPIC STAMPS", 38, 198), d.forEach((M, T) => {
    const E = T % 4, _ = Math.floor(T / 4), z = 38 + E * 144, g = 216 + _ * 56;
    h.strokeStyle = M.earned ? "#ff452d" : "#304054", h.lineWidth = 2, h.strokeRect(z, g, 134, 42), h.fillStyle = M.earned ? "#ffae77" : "#6c7a8d", h.font = "bold 12px monospace", h.fillText(M.topic.slice(0, 14), z + 10, g + 25);
  });
  const p = document.createElement("a");
  p.download = "codekar-train-pass.png", p.href = r.toDataURL("image/png"), p.click();
}
function e1({ stats: c, catalog: f }) {
  const d = c.custom || {}, [r, h] = D.useState(c.sample && d.name || c.name), [p, M] = D.useState(c.sample && d.icon || "byte"), T = new Set(c.attempts.filter($y).map((H) => H.slug)), E = Iy(f, T), _ = c.ranking.findIndex((H) => H.name === c.name), z = c.sample ? `Sample rank: #${_ >= 0 ? _ + 1 : "—"}` : _ >= 0 ? `Rank #${_ + 1}` : "Sample rank: Unranked", g = r.trim() || "Guest", O = [
    ["terminal", "First commit", "Submit a solution", c.attempts.length],
    ["mountain", "Summit", "Solve three problems", T.size >= 3],
    ["byte", "Duelist", "Win a match", c.wins],
    ["disk", "Cup holder", "Win a tournament", c.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      f.length && T.size === f.length
    ]
  ];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx("div", { className: "kicker", children: c.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ u.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ u.jsx("img", { src: "assets/" + p + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("h1", { children: g }),
        /* @__PURE__ */ u.jsxs("span", { children: [
          T.size,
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
          /* @__PURE__ */ u.jsx("p", { className: "pass-rank", children: z })
        ] }),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "action primary",
            onClick: () => Py(g, z, E),
            children: "Download PNG"
          }
        )
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "stamp-grid", children: E.map((H) => /* @__PURE__ */ u.jsxs(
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
            M(H), d.icon = H;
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
        O.filter((H) => H[3]).map((H) => H[1]).join(" · ") || "No badges yet"
      ] }),
      /* @__PURE__ */ u.jsx("small", { children: "Preview only. This card is not published." })
    ] }),
    /* @__PURE__ */ u.jsxs("h2", { children: [
      "Badge collection · ",
      O.filter((H) => H[3]).length,
      "/",
      O.length
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "awards", children: O.map(([H, R, G, K]) => /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ u.jsx("img", { src: "assets/" + H + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ u.jsx("h3", { children: R }),
      /* @__PURE__ */ u.jsx("p", { children: G }),
      /* @__PURE__ */ u.jsx("strong", { children: K ? "Unlocked" : "Locked" })
    ] }, R)) }),
    /* @__PURE__ */ u.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function sv(c, { code: f, title: d, size: r, champion: h, finished: p }) {
  return [
    { code: f, title: d, size: r, champion: h, finished: p },
    ...c.filter((M) => M.code !== f)
  ].slice(0, 12);
}
const t1 = [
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
];
function l1(c) {
  const f = c.replace(/^#/, "");
  return /^problem\/[a-z0-9-]+$/i.test(f) ? f : t1.find((d) => d === f) ?? "home";
}
function a1(c) {
  return window.addEventListener("hashchange", c), () => window.removeEventListener("hashchange", c);
}
const as = () => l1(location.hash), cv = {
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
function n1() {
  const c = D.useSyncExternalStore(a1, as), f = c.startsWith("problem/") ? "studio" : c, [d, r] = D.useState(!1), [h, p] = D.useState(0), M = { paused: d, toggle: () => r((te) => !te) }, [T, E] = D.useState("visitor"), [_, z] = D.useState(""), [g, O] = D.useState(!1), H = D.useRef("problems"), R = D.useRef(null), G = f === "signup" || f === "login", K = !G && f !== "home";
  D.useEffect(() => {
    T === "visitor" && K && c === as() && (Av(), E("guest")), (f === "guest" || G && T === "account") && location.replace("#problems"), document.title = (cv[f] ?? "Practice") + " | CodeKar", window.scrollTo(0, 0), R.current?.focus({ preventScroll: !0 });
  }, [c, f, K, G, T]), D.useEffect(() => {
    const te = () => {
      H.current = ["login", "signup", "guest", "home"].includes(as()) ? "problems" : as(), O(!1), z("Your session expired. Log in again to continue."), E("visitor"), location.replace("#login");
    }, ie = () => O(!0);
    return window.addEventListener("signed-out", te), window.addEventListener("session-warning", ie), window.addEventListener("pageshow", Ta), document.addEventListener("visibilitychange", Ta), () => {
      window.removeEventListener("signed-out", te), window.removeEventListener("session-warning", ie), window.removeEventListener("pageshow", Ta), document.removeEventListener("visibilitychange", Ta);
    };
  }, []);
  const x = T === "guest";
  function ae(te = !1) {
    if (te) {
      if (!confirm(
        "Delete your saved drafts, bookmarks and revision queue in this browser and sign out?"
      ))
        return;
      try {
        Up(x ? "guest" : "account:" + Ei);
      } catch {
        alert(
          "Browser storage could not be cleared. Check the site data on this device."
        );
      }
    }
    !te && x && !confirm("Exit and clear sample history? Drafts stay in this browser.") || (x ? io() : (Nv().catch(() => {
    }), rs()), E("visitor"), z(""), O(!1), H.current = "problems", location.replace(x ? "#home" : "#login"));
  }
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: (te) => {
          te.preventDefault(), R.current?.focus();
        },
        children: "Skip to content"
      }
    ),
    /* @__PURE__ */ u.jsx(
      py,
      {
        page: f,
        session: {
          username: x ? fs : Ei,
          guest: x,
          onLogout: ae
        }
      }
    ),
    /* @__PURE__ */ u.jsxs("main", { ref: R, id: "main", tabIndex: -1, children: [
      g && /* @__PURE__ */ u.jsx("p", { id: "expiry", role: "status", children: "Session ending soon. Drafts stay on this device." }),
      f === "home" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx(ay, { motion: M }),
        /* @__PURE__ */ u.jsx(Vp, { paused: d })
      ] }),
      G && /* @__PURE__ */ u.jsx(
        ny,
        {
          motion: M,
          signup: f === "signup",
          notice: _,
          done: (te) => {
            if (te) {
              z("Account created. Log in with your new password."), location.hash = "login";
              return;
            }
            io(), E("account"), z(""), location.hash = H.current, H.current = "problems";
          }
        },
        f
      ),
      T !== "visitor" && /* @__PURE__ */ u.jsx(
        i1,
        {
          sample: x,
          route: c,
          page: f,
          onCelebrate: () => p((te) => te + 1)
        },
        T
      )
    ] }),
    /* @__PURE__ */ u.jsx(yy, { trigger: h, paused: d }),
    /* @__PURE__ */ u.jsx(by, { route: c, label: cv[f] ?? "Practice" })
  ] });
}
function i1({
  sample: c,
  route: f,
  page: d,
  onCelebrate: r
}) {
  const h = c ? Dv : Mv, [p, M] = D.useState(null), [T, E] = D.useState([]), [_, z] = D.useState(""), [g, O] = D.useState(""), [H, R] = D.useState(0), [G, K] = D.useState(), x = D.useRef(!0), ae = D.useRef(/* @__PURE__ */ new Set()), te = D.useRef(!0), ie = D.useRef(null);
  D.useEffect(
    () => () => {
      te.current = !1;
    },
    []
  );
  const de = async (I) => {
    const Q = await h.arena(I, "");
    if (!te.current) throw Error("Session ended.");
    return Q;
  };
  function F(I) {
    const Q = I?.rounds.at(-1)?.find((X) => X.seat >= 0), U = ie.current?.rounds.at(-1)?.find((X) => X.seat >= 0);
    I && Q?.finished && Q.winner === h.username && (ie.current?.code !== I.code || !U?.finished) && r(), !c && I && iv(h.username, ie.current, I), ie.current = I, M(I), z(""), I && E((X) => sv(X, I));
  }
  D.useEffect(() => {
    if (!p) return;
    let I = !0, Q;
    async function U() {
      try {
        const X = await de({ action: "state", room: p.code });
        I && F(X);
      } catch (X) {
        I && (z(String(X)), Q = window.setTimeout(U, 3e3));
      }
    }
    return Q = window.setTimeout(U, p.finished ? 2500 : 1e3), () => {
      I = !1, clearTimeout(Q);
    };
  }, [p]), D.useEffect(() => {
    let I = !0;
    O(""), K(void 0);
    async function Q() {
      if (d === "studio") {
        const [U, X] = await Promise.all([
          h.problem(f.slice(8)),
          h.listProblems().catch(() => [])
        ]);
        I && K({ route: f, item: U, catalog: X });
      } else if ([
        "dashboard",
        "battles",
        "tournaments",
        "profile",
        "metro",
        "problems"
      ].includes(d)) {
        const [U, X] = await Promise.all([
          h.listProblems(),
          Promise.resolve().then(() => h.arena({ action: "stats" }, "")).catch((V) => {
            if (d !== "problems" && d !== "metro") throw V;
          })
        ]);
        I && (x.current = !!X, K({ route: f, catalog: U, stats: X }));
      }
    }
    return Q().catch((U) => {
      I && O(String(U));
    }), () => {
      I = !1;
    };
  }, [d, f, H, h]);
  const $ = p?.rounds.at(-1)?.find((I) => I.seat >= 0);
  async function ue(I, Q, U) {
    const X = f.slice(8), V = p && $ && !$.finished && $.slug === X;
    if (Object.hasOwn(ta, X) && (x.current || V)) {
      const b = await h.arena(
        {
          action: "attempt",
          slug: X,
          code: I,
          language: Q,
          seconds: U,
          ...V ? { room: p.code, round: p.rounds.length - 1 } : {}
        },
        ""
      );
      if (!te.current) throw Error("Session ended.");
      if (c && await zv(X, Q, I, "UNGRADED"), V)
        try {
          const ve = await de({ action: "state", room: p.code });
          c || iv(h.username, p, ve), M(
            (me) => me?.code === ve.code && me.now <= ve.now ? ve : me
          ), E((me) => sv(me, ve));
        } catch {
          z("Waiting for a room update…");
        }
      if (c)
        return {
          message: V ? "Sample round complete · View the room for results." : "Saved in guest history · Code was not graded."
        };
      b.verdict === "ACCEPTED" && r();
      const q = "account:" + h.username, oe = Sy(
        Rv(q),
        X,
        b.verdict === "ACCEPTED"
      );
      return xy(q, oe), {
        verdict: String(b.verdict),
        passed: Number(b.passed),
        total: Number(b.total),
        message: b.verdict.replaceAll("_", " ") + " · " + b.passed + "/" + b.total + " tests passed."
      };
    }
    return await h.submit(X, Q, I), ae.current.add(X), { message: "Saved without grading." };
  }
  if (d === "history")
    return /* @__PURE__ */ u.jsxs("section", { id: "history", className: "page", children: [
      /* @__PURE__ */ u.jsx("img", { className: "glyph", alt: "", src: "assets/disk.svg", width: 40 }),
      /* @__PURE__ */ u.jsx(Sn, { label: "Code archive", title: "My submissions" }),
      /* @__PURE__ */ u.jsx("p", { children: c ? "Guest mode · Sample history and ungraded attempts reset on refresh or exit." : "Select a problem to view code. Pending solutions haven’t been graded." }),
      /* @__PURE__ */ u.jsx(Uv, { api: h })
    ] });
  if (["home", "login", "signup", "guest"].includes(d)) return null;
  if (g)
    return /* @__PURE__ */ u.jsxs("p", { className: "page", role: "alert", children: [
      g,
      " ",
      /* @__PURE__ */ u.jsx("button", { className: "action", onClick: () => R(H + 1), children: "Retry" })
    ] });
  if (!G || G.route !== f)
    return /* @__PURE__ */ u.jsx("p", { className: "page", role: "status", children: "Loading…" });
  const { catalog: J, stats: ee, item: k } = G, W = { request: de, update: F };
  if (k)
    return /* @__PURE__ */ u.jsx("section", { id: "studio", className: "page", children: /* @__PURE__ */ u.jsx(
      Qy,
      {
        item: k,
        catalog: J,
        api: h,
        guest: c,
        user: h.username,
        submit: ue,
        children: p && $?.slug === k.slug && /* @__PURE__ */ u.jsx(nv, { room: p, compact: !0, ...W })
      },
      f
    ) });
  if (d === "metro" || d === "problems") {
    const I = d === "metro" ? iy : Ty;
    return /* @__PURE__ */ u.jsxs("section", { className: "page", id: d === "metro" ? "metro" : "library", children: [
      /* @__PURE__ */ u.jsx("div", { className: "flex flex-wrap justify-between items-center gap-2", children: d === "metro" ? /* @__PURE__ */ u.jsx(Sn, { label: "Study routes", title: "CodeKar Metro" }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx(Sn, { label: "Problem library", title: "Practice" }),
        /* @__PURE__ */ u.jsx("a", { href: "#metro", className: "action secondary", children: "CodeKar Metro →" })
      ] }) }),
      /* @__PURE__ */ u.jsx(
        I,
        {
          guest: c,
          ready: !!ee,
          user: h.username,
          rows: J.map((Q) => {
            const U = ee?.attempts.filter((X) => X.slug === Q.slug);
            return {
              ...Q,
              topic: ta[Q.slug]?.topic || "Other",
              status: U ? U.some((X) => X.verdict === "ACCEPTED") ? "Solved" : U.length || ae.current.has(Q.slug) ? "Attempted" : "Unsolved" : "Unrated"
            };
          })
        }
      )
    ] });
  }
  if (!ee) return null;
  const le = d === "tournaments";
  return /* @__PURE__ */ u.jsxs("section", { id: "extra", className: "page", children: [
    /* @__PURE__ */ u.jsx("div", { id: "connection", role: "status", children: _ }),
    d === "dashboard" ? /* @__PURE__ */ u.jsx(Wy, { stats: ee, catalog: J }) : d === "profile" ? /* @__PURE__ */ u.jsx(e1, { stats: ee, catalog: J }) : p && p.size > 2 === le ? /* @__PURE__ */ u.jsx(nv, { room: p, ...W }) : /* @__PURE__ */ u.jsx(
      Xy,
      {
        request: de,
        recent: T,
        tournament: le,
        stats: ee,
        catalog: J,
        join: (I) => {
          F(I), location.hash = I.size > 2 ? "tournaments" : "battles";
        }
      },
      d
    )
  ] });
}
location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname) ? location.replace("http://127.0.0.1:8094/" + location.hash) : Xp.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ u.jsx(n1, {}));
