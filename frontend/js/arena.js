var Zr = { exports: {} }, Ni = {};
var wh;
function xy() {
  if (wh) return Ni;
  wh = 1;
  var c = /* @__PURE__ */ Symbol.for("react.transitional.element"), f = /* @__PURE__ */ Symbol.for("react.fragment");
  function h(o, y, M) {
    var A = null;
    if (M !== void 0 && (A = "" + M), y.key !== void 0 && (A = "" + y.key), "key" in y) {
      M = {};
      for (var Q in y)
        Q !== "key" && (M[Q] = y[Q]);
    } else M = y;
    return y = M.ref, {
      $$typeof: c,
      type: o,
      key: A,
      ref: y !== void 0 ? y : null,
      props: M
    };
  }
  return Ni.Fragment = f, Ni.jsx = h, Ni.jsxs = h, Ni;
}
var Dh;
function Sy() {
  return Dh || (Dh = 1, Zr.exports = xy()), Zr.exports;
}
var u = Sy(), Kr = { exports: {} }, ge = {};
var _h;
function jy() {
  if (_h) return ge;
  _h = 1;
  var c = /* @__PURE__ */ Symbol.for("react.transitional.element"), f = /* @__PURE__ */ Symbol.for("react.portal"), h = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), y = /* @__PURE__ */ Symbol.for("react.profiler"), M = /* @__PURE__ */ Symbol.for("react.consumer"), A = /* @__PURE__ */ Symbol.for("react.context"), Q = /* @__PURE__ */ Symbol.for("react.forward_ref"), C = /* @__PURE__ */ Symbol.for("react.suspense"), G = /* @__PURE__ */ Symbol.for("react.memo"), z = /* @__PURE__ */ Symbol.for("react.lazy"), b = /* @__PURE__ */ Symbol.for("react.activity"), O = /* @__PURE__ */ Symbol.for("react.view_transition"), L = Symbol.iterator;
  function Y(m) {
    return m === null || typeof m != "object" ? null : (m = L && m[L] || m["@@iterator"], typeof m == "function" ? m : null);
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
  }, se = Object.assign, p = {};
  function ie(m, B, te) {
    this.props = m, this.context = B, this.refs = p, this.updater = te || k;
  }
  ie.prototype.isReactComponent = {}, ie.prototype.setState = function(m, B) {
    if (typeof m != "object" && typeof m != "function" && m != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, m, B, "setState");
  }, ie.prototype.forceUpdate = function(m) {
    this.updater.enqueueForceUpdate(this, m, "forceUpdate");
  };
  function P() {
  }
  P.prototype = ie.prototype;
  function ne(m, B, te) {
    this.props = m, this.context = B, this.refs = p, this.updater = te || k;
  }
  var oe = ne.prototype = new P();
  oe.constructor = ne, se(oe, ie.prototype), oe.isPureReactComponent = !0;
  var Ne = Array.isArray;
  function J() {
  }
  var X = { H: null, A: null, T: null, S: null }, ce = Object.prototype.hasOwnProperty;
  function V(m, B, te) {
    var le = te.ref;
    return {
      $$typeof: c,
      type: m,
      key: B,
      ref: le !== void 0 ? le : null,
      props: te
    };
  }
  function U(m, B) {
    return V(m.type, B, m.props);
  }
  function Z(m) {
    return typeof m == "object" && m !== null && m.$$typeof === c;
  }
  function Se(m) {
    var B = { "=": "=0", ":": "=2" };
    return "$" + m.replace(/[=:]/g, function(te) {
      return B[te];
    });
  }
  var I = /\/+/g;
  function fe(m, B) {
    return typeof m == "object" && m !== null && m.key != null ? Se("" + m.key) : B.toString(36);
  }
  function R(m) {
    switch (m.status) {
      case "fulfilled":
        return m.value;
      case "rejected":
        throw m.reason;
      default:
        switch (typeof m.status == "string" ? m.then(J, J) : (m.status = "pending", m.then(
          function(B) {
            m.status === "pending" && (m.status = "fulfilled", m.value = B);
          },
          function(B) {
            m.status === "pending" && (m.status = "rejected", m.reason = B);
          }
        )), m.status) {
          case "fulfilled":
            return m.value;
          case "rejected":
            throw m.reason;
        }
    }
    throw m;
  }
  function H(m, B, te, le, Ee) {
    var ye = typeof m;
    (ye === "undefined" || ye === "boolean") && (m = null);
    var ze = !1;
    if (m === null) ze = !0;
    else
      switch (ye) {
        case "bigint":
        case "string":
        case "number":
          ze = !0;
          break;
        case "object":
          switch (m.$$typeof) {
            case c:
            case f:
              ze = !0;
              break;
            case z:
              return ze = m._init, H(
                ze(m._payload),
                B,
                te,
                le,
                Ee
              );
          }
      }
    if (ze)
      return Ee = Ee(m), ze = le === "" ? "." + fe(m, 0) : le, Ne(Ee) ? (te = "", ze != null && (te = ze.replace(I, "$&/") + "/"), H(Ee, B, te, "", function(pt) {
        return pt;
      })) : Ee != null && (Z(Ee) && (Ee = U(
        Ee,
        te + (Ee.key == null || m && m.key === Ee.key ? "" : ("" + Ee.key).replace(
          I,
          "$&/"
        ) + "/") + ze
      )), B.push(Ee)), 1;
    ze = 0;
    var ue = le === "" ? "." : le + ":";
    if (Ne(m))
      for (var re = 0; re < m.length; re++)
        le = m[re], ye = ue + fe(le, re), ze += H(
          le,
          B,
          te,
          ye,
          Ee
        );
    else if (re = Y(m), typeof re == "function")
      for (m = re.call(m), re = 0; !(le = m.next()).done; )
        le = le.value, ye = ue + fe(le, re++), ze += H(
          le,
          B,
          te,
          ye,
          Ee
        );
    else if (ye === "object") {
      if (typeof m.then == "function")
        return H(
          R(m),
          B,
          te,
          le,
          Ee
        );
      throw B = String(m), Error(
        "Objects are not valid as a React child (found: " + (B === "[object Object]" ? "object with keys {" + Object.keys(m).join(", ") + "}" : B) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ze;
  }
  function g(m, B, te) {
    if (m == null) return m;
    var le = [], Ee = 0;
    return H(m, le, "", "", function(ye) {
      return B.call(te, ye, Ee++);
    }), le;
  }
  function q(m) {
    if (m._status === -1) {
      var B = m._result, te = B();
      te.then(
        function(le) {
          (m._status === 0 || m._status === -1) && (m._status = 1, m._result = le, te.status === void 0 && (te.status = "fulfilled", te.value = le));
        },
        function(le) {
          (m._status === 0 || m._status === -1) && (m._status = 2, m._result = le, te.status === void 0 && (te.status = "rejected", te.reason = le));
        }
      ), m._status === -1 && (m._status = 0, m._result = te);
    }
    if (m._status === 1) return m._result.default;
    throw m._result;
  }
  var F = typeof reportError == "function" ? reportError : function(m) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var B = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof m == "object" && m !== null && typeof m.message == "string" ? String(m.message) : String(m),
        error: m
      });
      if (!window.dispatchEvent(B)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", m);
      return;
    }
    console.error(m);
  };
  function he(m) {
    var B = X.T, te = {};
    te.types = B !== null ? B.types : null, X.T = te;
    try {
      var le = m(), Ee = X.S;
      Ee !== null && Ee(te, le), typeof le == "object" && le !== null && typeof le.then == "function" && le.then(J, F);
    } catch (ye) {
      F(ye);
    } finally {
      B !== null && te.types !== null && (B.types = te.types), X.T = B;
    }
  }
  function me(m) {
    var B = X.T;
    if (B !== null) {
      var te = B.types;
      te === null ? B.types = [m] : te.indexOf(m) === -1 && te.push(m);
    } else he(me.bind(null, m));
  }
  var $ = {
    map: g,
    forEach: function(m, B, te) {
      g(
        m,
        function() {
          B.apply(this, arguments);
        },
        te
      );
    },
    count: function(m) {
      var B = 0;
      return g(m, function() {
        B++;
      }), B;
    },
    toArray: function(m) {
      return g(m, function(B) {
        return B;
      }) || [];
    },
    only: function(m) {
      if (!Z(m))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return m;
    }
  };
  return ge.Activity = b, ge.Children = $, ge.Component = ie, ge.Fragment = h, ge.Profiler = y, ge.PureComponent = ne, ge.StrictMode = o, ge.Suspense = C, ge.ViewTransition = O, ge.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = X, ge.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(m) {
      return X.H.useMemoCache(m);
    }
  }, ge.addTransitionType = me, ge.cache = function(m) {
    return function() {
      return m.apply(null, arguments);
    };
  }, ge.cacheSignal = function() {
    return null;
  }, ge.cloneElement = function(m, B, te) {
    if (m == null)
      throw Error(
        "The argument must be a React element, but you passed " + m + "."
      );
    var le = se({}, m.props), Ee = m.key;
    if (B != null)
      for (ye in B.key !== void 0 && (Ee = "" + B.key), B)
        !ce.call(B, ye) || ye === "key" || ye === "__self" || ye === "__source" || ye === "ref" && B.ref === void 0 || (le[ye] = B[ye]);
    var ye = arguments.length - 2;
    if (ye === 1) le.children = te;
    else if (1 < ye) {
      for (var ze = Array(ye), ue = 0; ue < ye; ue++)
        ze[ue] = arguments[ue + 2];
      le.children = ze;
    }
    return V(m.type, Ee, le);
  }, ge.createContext = function(m) {
    return m = {
      $$typeof: A,
      _currentValue: m,
      _currentValue2: m,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, m.Provider = m, m.Consumer = {
      $$typeof: M,
      _context: m
    }, m;
  }, ge.createElement = function(m, B, te) {
    var le, Ee = {}, ye = null;
    if (B != null)
      for (le in B.key !== void 0 && (ye = "" + B.key), B)
        ce.call(B, le) && le !== "key" && le !== "__self" && le !== "__source" && (Ee[le] = B[le]);
    var ze = arguments.length - 2;
    if (ze === 1) Ee.children = te;
    else if (1 < ze) {
      for (var ue = Array(ze), re = 0; re < ze; re++)
        ue[re] = arguments[re + 2];
      Ee.children = ue;
    }
    if (m && m.defaultProps)
      for (le in ze = m.defaultProps, ze)
        Ee[le] === void 0 && (Ee[le] = ze[le]);
    return V(m, ye, Ee);
  }, ge.createRef = function() {
    return { current: null };
  }, ge.forwardRef = function(m) {
    return { $$typeof: Q, render: m };
  }, ge.isValidElement = Z, ge.lazy = function(m) {
    return {
      $$typeof: z,
      _payload: { _status: -1, _result: m },
      _init: q
    };
  }, ge.memo = function(m, B) {
    return {
      $$typeof: G,
      type: m,
      compare: B === void 0 ? null : B
    };
  }, ge.startTransition = he, ge.unstable_useCacheRefresh = function() {
    return X.H.useCacheRefresh();
  }, ge.use = function(m) {
    return X.H.use(m);
  }, ge.useActionState = function(m, B, te) {
    return X.H.useActionState(m, B, te);
  }, ge.useCallback = function(m, B) {
    return X.H.useCallback(m, B);
  }, ge.useContext = function(m) {
    return X.H.useContext(m);
  }, ge.useDebugValue = function() {
  }, ge.useDeferredValue = function(m, B) {
    return X.H.useDeferredValue(m, B);
  }, ge.useEffect = function(m, B) {
    return X.H.useEffect(m, B);
  }, ge.useEffectEvent = function(m) {
    return X.H.useEffectEvent(m);
  }, ge.useId = function() {
    return X.H.useId();
  }, ge.useImperativeHandle = function(m, B, te) {
    return X.H.useImperativeHandle(m, B, te);
  }, ge.useInsertionEffect = function(m, B) {
    return X.H.useInsertionEffect(m, B);
  }, ge.useLayoutEffect = function(m, B) {
    return X.H.useLayoutEffect(m, B);
  }, ge.useMemo = function(m, B) {
    return X.H.useMemo(m, B);
  }, ge.useOptimistic = function(m, B) {
    return X.H.useOptimistic(m, B);
  }, ge.useReducer = function(m, B, te) {
    return X.H.useReducer(m, B, te);
  }, ge.useRef = function(m) {
    return X.H.useRef(m);
  }, ge.useState = function(m) {
    return X.H.useState(m);
  }, ge.useSyncExternalStore = function(m, B, te) {
    return X.H.useSyncExternalStore(
      m,
      B,
      te
    );
  }, ge.useTransition = function() {
    return X.H.useTransition();
  }, ge.version = "19.3.1", ge;
}
var Rh;
function ao() {
  return Rh || (Rh = 1, Kr.exports = jy()), Kr.exports;
}
var _ = ao(), kr = { exports: {} }, Ei = {}, Jr = { exports: {} }, Fr = {};
var Uh;
function Ny() {
  return Uh || (Uh = 1, (function(c) {
    function f(R, H) {
      var g = R.length;
      R.push(H);
      e: for (; 0 < g; ) {
        var q = g - 1 >>> 1, F = R[q];
        if (0 < y(F, H))
          R[q] = H, R[g] = F, g = q;
        else break e;
      }
    }
    function h(R) {
      return R.length === 0 ? null : R[0];
    }
    function o(R) {
      if (R.length === 0) return null;
      var H = R[0], g = R.pop();
      if (g !== H) {
        R[0] = g;
        e: for (var q = 0, F = R.length, he = F >>> 1; q < he; ) {
          var me = 2 * (q + 1) - 1, $ = R[me], m = me + 1, B = R[m];
          if (0 > y($, g))
            m < F && 0 > y(B, $) ? (R[q] = B, R[m] = g, q = m) : (R[q] = $, R[me] = g, q = me);
          else if (m < F && 0 > y(B, g))
            R[q] = B, R[m] = g, q = m;
          else break e;
        }
      }
      return H;
    }
    function y(R, H) {
      var g = R.sortIndex - H.sortIndex;
      return g !== 0 ? g : R.id - H.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var M = performance;
      c.unstable_now = function() {
        return M.now();
      };
    } else {
      var A = Date, Q = A.now();
      c.unstable_now = function() {
        return A.now() - Q;
      };
    }
    var C = [], G = [], z = 1, b = null, O = 3, L = !1, Y = !1, k = !1, se = !1, p = typeof setTimeout == "function" ? setTimeout : null, ie = typeof clearTimeout == "function" ? clearTimeout : null, P = typeof setImmediate < "u" ? setImmediate : null;
    function ne(R) {
      for (var H = h(G); H !== null; ) {
        if (H.callback === null) o(G);
        else if (H.startTime <= R)
          o(G), H.sortIndex = H.expirationTime, f(C, H);
        else break;
        H = h(G);
      }
    }
    function oe(R) {
      if (k = !1, ne(R), !Y)
        if (h(C) !== null)
          Y = !0, Ne || (Ne = !0, Z());
        else {
          var H = h(G);
          H !== null && fe(oe, H.startTime - R);
        }
    }
    var Ne = !1, J = -1, X = 5, ce = -1;
    function V() {
      return se ? !0 : !(c.unstable_now() - ce < X);
    }
    function U() {
      if (se = !1, Ne) {
        var R = c.unstable_now();
        ce = R;
        var H = !0;
        try {
          e: {
            Y = !1, k && (k = !1, ie(J), J = -1), L = !0;
            var g = O;
            try {
              t: {
                for (ne(R), b = h(C); b !== null && !(b.expirationTime > R && V()); ) {
                  var q = b.callback;
                  if (typeof q == "function") {
                    b.callback = null, O = b.priorityLevel;
                    var F = q(
                      b.expirationTime <= R
                    );
                    if (R = c.unstable_now(), typeof F == "function") {
                      b.callback = F, ne(R), H = !0;
                      break t;
                    }
                    b === h(C) && o(C), ne(R);
                  } else o(C);
                  b = h(C);
                }
                if (b !== null) H = !0;
                else {
                  var he = h(G);
                  he !== null && fe(
                    oe,
                    he.startTime - R
                  ), H = !1;
                }
              }
              break e;
            } finally {
              b = null, O = g, L = !1;
            }
            H = void 0;
          }
        } finally {
          H ? Z() : Ne = !1;
        }
      }
    }
    var Z;
    if (typeof P == "function")
      Z = function() {
        P(U);
      };
    else if (typeof MessageChannel < "u") {
      var Se = new MessageChannel(), I = Se.port2;
      Se.port1.onmessage = U, Z = function() {
        I.postMessage(null);
      };
    } else
      Z = function() {
        p(U, 0);
      };
    function fe(R, H) {
      J = p(function() {
        R(c.unstable_now());
      }, H);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(R) {
      R.callback = null;
    }, c.unstable_forceFrameRate = function(R) {
      0 > R || 125 < R ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : X = 0 < R ? Math.floor(1e3 / R) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return O;
    }, c.unstable_next = function(R) {
      switch (O) {
        case 1:
        case 2:
        case 3:
          var H = 3;
          break;
        default:
          H = O;
      }
      var g = O;
      O = H;
      try {
        return R();
      } finally {
        O = g;
      }
    }, c.unstable_requestPaint = function() {
      se = !0;
    }, c.unstable_runWithPriority = function(R, H) {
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
      var g = O;
      O = R;
      try {
        return H();
      } finally {
        O = g;
      }
    }, c.unstable_scheduleCallback = function(R, H, g) {
      var q = c.unstable_now();
      switch (typeof g == "object" && g !== null ? (g = g.delay, g = typeof g == "number" && 0 < g ? q + g : q) : g = q, R) {
        case 1:
          var F = -1;
          break;
        case 2:
          F = 250;
          break;
        case 5:
          F = 1073741823;
          break;
        case 4:
          F = 1e4;
          break;
        default:
          F = 5e3;
      }
      return F = g + F, R = {
        id: z++,
        callback: H,
        priorityLevel: R,
        startTime: g,
        expirationTime: F,
        sortIndex: -1
      }, g > q ? (R.sortIndex = g, f(G, R), h(C) === null && R === h(G) && (k ? (ie(J), J = -1) : k = !0, fe(oe, g - q))) : (R.sortIndex = F, f(C, R), Y || L || (Y = !0, Ne || (Ne = !0, Z()))), R;
    }, c.unstable_shouldYield = V, c.unstable_wrapCallback = function(R) {
      var H = O;
      return function() {
        var g = O;
        O = H;
        try {
          return R.apply(this, arguments);
        } finally {
          O = g;
        }
      };
    };
  })(Fr)), Fr;
}
var Hh;
function Ey() {
  return Hh || (Hh = 1, Jr.exports = Ny()), Jr.exports;
}
var $r = { exports: {} }, ot = {};
var Bh;
function Ty() {
  if (Bh) return ot;
  Bh = 1;
  var c = ao();
  function f(z) {
    var b = "https://react.dev/errors/" + z;
    if (1 < arguments.length) {
      b += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var O = 2; O < arguments.length; O++)
        b += "&args[]=" + encodeURIComponent(arguments[O]);
    }
    return "Minified React error #" + z + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function h() {
  }
  var o = {
    d: {
      f: h,
      r: function() {
        throw Error(f(522));
      },
      D: h,
      C: h,
      L: h,
      m: h,
      X: h,
      S: h,
      M: h
    },
    p: 0,
    findDOMNode: null
  }, y = /* @__PURE__ */ Symbol.for("react.portal"), M = /* @__PURE__ */ Symbol.for("react.recoverable"), A = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function Q(z, b, O) {
    var L = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: y,
      key: L == null ? null : L === A ? A : "" + L,
      children: z,
      containerInfo: b,
      implementation: O
    };
  }
  var C = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function G(z, b) {
    if (z === "font") return "";
    if (typeof b == "string")
      return b === "use-credentials" ? b : "";
  }
  return ot.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, ot.browser = function(z) {
    return { $$typeof: M, _reason: z };
  }, ot.createPortal = function(z, b) {
    var O = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!b || b.nodeType !== 1 && b.nodeType !== 9 && b.nodeType !== 11)
      throw Error(f(299));
    return Q(z, b, null, O);
  }, ot.flushSync = function(z) {
    var b = C.T, O = o.p;
    try {
      if (C.T = null, o.p = 2, z) return z();
    } finally {
      C.T = b, o.p = O, o.d.f();
    }
  }, ot.preconnect = function(z, b) {
    typeof z == "string" && (b ? (b = b.crossOrigin, b = typeof b == "string" ? b === "use-credentials" ? b : "" : void 0) : b = null, o.d.C(z, b));
  }, ot.prefetchDNS = function(z) {
    typeof z == "string" && o.d.D(z);
  }, ot.preinit = function(z, b) {
    if (typeof z == "string" && b && typeof b.as == "string") {
      var O = b.as, L = G(O, b.crossOrigin), Y = typeof b.integrity == "string" ? b.integrity : void 0, k = typeof b.fetchPriority == "string" ? b.fetchPriority : void 0;
      O === "style" ? o.d.S(
        z,
        typeof b.precedence == "string" ? b.precedence : void 0,
        {
          crossOrigin: L,
          integrity: Y,
          fetchPriority: k
        }
      ) : O === "script" && o.d.X(z, {
        crossOrigin: L,
        integrity: Y,
        fetchPriority: k,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0
      });
    }
  }, ot.preinitModule = function(z, b) {
    if (typeof z == "string")
      if (typeof b == "object" && b !== null) {
        if (b.as == null || b.as === "script") {
          var O = G(
            b.as,
            b.crossOrigin
          );
          o.d.M(z, {
            crossOrigin: O,
            integrity: typeof b.integrity == "string" ? b.integrity : void 0,
            nonce: typeof b.nonce == "string" ? b.nonce : void 0,
            fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
          });
        }
      } else b == null && o.d.M(z);
  }, ot.preload = function(z, b) {
    if (typeof z == "string" && typeof b == "object" && b !== null && typeof b.as == "string") {
      var O = b.as, L = G(O, b.crossOrigin);
      o.d.L(z, O, {
        crossOrigin: L,
        integrity: typeof b.integrity == "string" ? b.integrity : void 0,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0,
        type: typeof b.type == "string" ? b.type : void 0,
        fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0,
        referrerPolicy: typeof b.referrerPolicy == "string" ? b.referrerPolicy : void 0,
        imageSrcSet: typeof b.imageSrcSet == "string" ? b.imageSrcSet : void 0,
        imageSizes: typeof b.imageSizes == "string" ? b.imageSizes : void 0,
        media: typeof b.media == "string" ? b.media : void 0
      });
    }
  }, ot.preloadModule = function(z, b) {
    if (typeof z == "string")
      if (b) {
        var O = G(b.as, b.crossOrigin);
        o.d.m(z, {
          as: typeof b.as == "string" && b.as !== "script" ? b.as : void 0,
          crossOrigin: O,
          integrity: typeof b.integrity == "string" ? b.integrity : void 0,
          nonce: typeof b.nonce == "string" ? b.nonce : void 0,
          fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
        });
      } else o.d.m(z);
  }, ot.requestFormReset = function(z) {
    o.d.r(z);
  }, ot.unstable_batchedUpdates = function(z, b) {
    return z(b);
  }, ot.useFormState = function(z, b, O) {
    return C.H.useFormState(z, b, O);
  }, ot.useFormStatus = function() {
    return C.H.useHostTransitionStatus();
  }, ot.version = "19.3.1", ot;
}
var Lh;
function nv() {
  if (Lh) return $r.exports;
  Lh = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (f) {
        console.error(f);
      }
  }
  return c(), $r.exports = Ty(), $r.exports;
}
var Yh;
function My() {
  if (Yh) return Ei;
  Yh = 1;
  var c = Ey(), f = ao(), h = nv();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function y(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function M(e) {
    for (var t = e, l = t; l && !l.alternate; )
      t = l, (t.flags & 4098) !== 0 && (e = t.return), l = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function A(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Q(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function C(e) {
    if (M(e) !== e)
      throw Error(o(188));
  }
  function G(e) {
    var t = e.alternate;
    if (!t) {
      if (t = M(e), t === null) throw Error(o(188));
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
          if (i === l) return C(n), e;
          if (i === a) return C(n), t;
          i = i.sibling;
        }
        throw Error(o(188));
      }
      if (l.return !== a.return) l = n, a = i;
      else {
        for (var s = !1, r = n.child; r; ) {
          if (r === l) {
            s = !0, l = n, a = i;
            break;
          }
          if (r === a) {
            s = !0, a = n, l = i;
            break;
          }
          r = r.sibling;
        }
        if (!s) {
          for (r = i.child; r; ) {
            if (r === l) {
              s = !0, l = i, a = n;
              break;
            }
            if (r === a) {
              s = !0, a = i, l = n;
              break;
            }
            r = r.sibling;
          }
          if (!s) throw Error(o(189));
        }
      }
      if (l.alternate !== a) throw Error(o(190));
    }
    if (l.tag !== 3) throw Error(o(188));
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
  function b(e, t, l, a, n, i) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, a, n, i) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && b(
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
  function L(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function Y(e) {
    var t = [null, null], l = O(e);
    return l === null || k(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function k(e, t, l, a) {
    for (; l !== null; ) {
      if (l === t) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && k(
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
  function se(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(o(559));
    }
  }
  var p = null, ie = null;
  function P(e, t, l) {
    return e === l ? !0 : e === t ? (p = e, !0) : !1;
  }
  function ne(e, t, l) {
    return e === l ? (ie = e, !1) : e === t ? (ie !== null && (p = e), !0) : !1;
  }
  function oe(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Ne(e, t, l) {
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
  var J = Object.assign, X = /* @__PURE__ */ Symbol.for("react.element"), ce = /* @__PURE__ */ Symbol.for("react.transitional.element"), V = /* @__PURE__ */ Symbol.for("react.portal"), U = /* @__PURE__ */ Symbol.for("react.fragment"), Z = /* @__PURE__ */ Symbol.for("react.strict_mode"), Se = /* @__PURE__ */ Symbol.for("react.profiler"), I = /* @__PURE__ */ Symbol.for("react.consumer"), fe = /* @__PURE__ */ Symbol.for("react.context"), R = /* @__PURE__ */ Symbol.for("react.forward_ref"), H = /* @__PURE__ */ Symbol.for("react.suspense"), g = /* @__PURE__ */ Symbol.for("react.suspense_list"), q = /* @__PURE__ */ Symbol.for("react.memo"), F = /* @__PURE__ */ Symbol.for("react.lazy"), he = /* @__PURE__ */ Symbol.for("react.activity"), me = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), $ = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), m = /* @__PURE__ */ Symbol.for("react.view_transition"), B = /* @__PURE__ */ Symbol.for("react.recoverable"), te = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = te && e[te] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Ee = /* @__PURE__ */ Symbol.for("react.client.reference");
  function ye(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Ee ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case U:
        return "Fragment";
      case Se:
        return "Profiler";
      case Z:
        return "StrictMode";
      case H:
        return "Suspense";
      case g:
        return "SuspenseList";
      case he:
        return "Activity";
      case m:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case V:
          return "Portal";
        case fe:
          return e.displayName || "Context";
        case I:
          return (e._context.displayName || "Context") + ".Consumer";
        case R:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case q:
          return t = e.displayName || null, t !== null ? t : ye(e.type) || "Memo";
        case F:
          t = e._payload, e = e._init;
          try {
            return ye(e(t));
          } catch {
          }
      }
    return null;
  }
  var ze = Array.isArray, ue = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, re = h.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, pt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Ra = [], ml = -1;
  function Mt(e) {
    return { current: e };
  }
  function Ze(e) {
    0 > ml || (e.current = Ra[ml], Ra[ml] = null, ml--);
  }
  function we(e, t) {
    ml++, Ra[ml] = e.current, e.current = t;
  }
  var mt = Mt(null), Lt = Mt(null), bt = Mt(null), hl = Mt(null);
  function vl(e, t) {
    switch (we(bt, t), we(Lt, e), we(mt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? qm(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = qm(t), e = Gm(t, e);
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
    Ze(mt), we(mt, e);
  }
  function Rl() {
    Ze(mt), Ze(Lt), Ze(bt);
  }
  function zn(e) {
    var t = e.memoizedState;
    t !== null && (En._currentValue = t.memoizedState, we(hl, e)), t = mt.current;
    var l = Gm(t, e.type);
    t !== l && (we(Lt, e), we(mt, l));
  }
  function Ua(e) {
    Lt.current === e && (Ze(mt), Ze(Lt)), hl.current === e && (Ze(hl), En._currentValue = pt);
  }
  var W, pe;
  function De(e) {
    if (W === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        W = t && t[1] || "", pe = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + W + e + pe;
  }
  var Jt = !1;
  function ft(e, t) {
    if (!e || Jt) return "";
    Jt = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var D = function() {
                throw Error();
              };
              if (Object.defineProperty(D.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(D, []);
                } catch (K) {
                  var x = K;
                }
                Reflect.construct(e, [], D);
              } else {
                try {
                  D.call();
                } catch (K) {
                  x = K;
                }
                D = !1;
                try {
                  var E = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), D = !0, new e();
                } finally {
                  D && (E !== void 0 ? Object.defineProperty(e.prototype, "props", E) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (K) {
                x = K;
              }
              (D = e()) && typeof D.catch == "function" && D.catch(function() {
              });
            }
          } catch (K) {
            if (K && x && typeof K.stack == "string")
              return [K.stack, x.stack];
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
      var i = a.DetermineComponentFrameRoot(), s = i[0], r = i[1];
      if (s && r) {
        var d = s.split(`
`), j = r.split(`
`);
        for (n = a = 0; a < d.length && !d[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < j.length && !j[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === d.length || n === j.length)
          for (a = d.length - 1, n = j.length - 1; 1 <= a && 0 <= n && d[a] !== j[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (d[a] !== j[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || d[a] !== j[n]) {
                  var T = `
` + d[a].replace(" at new ", " at ");
                  return e.displayName && T.includes("<anonymous>") && (T = T.replace("<anonymous>", e.displayName)), T;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      Jt = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? De(l) : "";
  }
  function Ha(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return De(e.type);
      case 16:
        return De("Lazy");
      case 13:
        return e.child !== t && t !== null ? De("Suspense Fallback") : De("Suspense");
      case 19:
        return De("SuspenseList");
      case 0:
      case 15:
        return ft(e.type, !1);
      case 11:
        return ft(e.type.render, !1);
      case 1:
        return ft(e.type, !0);
      case 31:
        return De("Activity");
      case 30:
        return De("ViewTransition");
      default:
        return "";
    }
  }
  function uo(e) {
    try {
      var t = "", l = null;
      do
        t += Ha(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var vs = Object.prototype.hasOwnProperty, gs = c.unstable_scheduleCallback, ys = c.unstable_cancelCallback, Tv = c.unstable_shouldYield, Mv = c.unstable_requestPaint, Ot = c.unstable_now, Ov = c.unstable_getCurrentPriorityLevel, so = c.unstable_ImmediatePriority, co = c.unstable_UserBlockingPriority, wi = c.unstable_NormalPriority, Av = c.unstable_LowPriority, ro = c.unstable_IdlePriority, zv = c.log, Cv = c.unstable_setDisableYieldValue, Cn = null, At = null;
  function Ul(e) {
    if (typeof zv == "function" && Cv(e), At && typeof At.setStrictMode == "function")
      try {
        At.setStrictMode(Cn, e);
      } catch {
      }
  }
  var zt = Math.clz32 ? Math.clz32 : _v, wv = Math.log, Dv = Math.LN2;
  function _v(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (wv(e) / Dv | 0) | 0;
  }
  var Di = 256, _i = 262144, Ri = 4194304;
  function ra(e) {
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
  function Ui(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0, i = e.suspendedLanes, s = e.pingedLanes;
    e = e.warmLanes;
    var r = a & 134217727;
    return r !== 0 ? (a = r & ~i, a !== 0 ? n = ra(a) : (s &= r, s !== 0 ? n = ra(s) : l || (l = r & ~e, l !== 0 && (n = ra(l))))) : (r = a & ~i, r !== 0 ? n = ra(r) : s !== 0 ? n = ra(s) : l || (l = a & ~e, l !== 0 && (n = ra(l)))), n === 0 ? 0 : t !== 0 && t !== n && (t & i) === 0 && (i = n & -n, l = t & -t, i >= l || i === 32 && (l & 4194048) !== 0) ? t : n;
  }
  function wn(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function oo(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var a = 31 - zt(l), n = 1 << a;
        t |= e[a], l &= ~n;
      }
    return t;
  }
  function Rv(e, t) {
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
  function fo() {
    var e = Ri;
    return Ri <<= 1, (Ri & 62914560) === 0 && (Ri = 4194304), e;
  }
  function ps(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Dn(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Uv(e, t, l, a, n, i) {
    var s = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var r = e.entanglements, d = e.expirationTimes, j = e.hiddenUpdates;
    for (l = s & ~l; 0 < l; ) {
      var T = 31 - zt(l), D = 1 << T;
      r[T] = 0, d[T] = -1;
      var x = j[T];
      if (x !== null)
        for (j[T] = null, T = 0; T < x.length; T++) {
          var E = x[T];
          E !== null && (E.lane &= -536870913);
        }
      l &= ~D;
    }
    a !== 0 && mo(e, a, 0), i !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(s & ~t));
  }
  function mo(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - zt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function ho(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - zt(l), n = 1 << a;
      n & t | e[a] & t && (e[a] |= t), l &= ~n;
    }
  }
  function vo(e, t) {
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
  function go() {
    var e = re.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Eh(e.type));
  }
  function yo(e, t) {
    var l = re.p;
    try {
      return re.p = e, t();
    } finally {
      re.p = l;
    }
  }
  var gl = Math.random().toString(36).slice(2), nt = "__reactFiber$" + gl, xt = "__reactProps$" + gl, Ba = "__reactContainer$" + gl, po = "__reactEvents$" + gl, Hv = "__reactListeners$" + gl, Bv = "__reactHandles$" + gl, bo = "__reactResources$" + gl, _n = "__reactMarker$" + gl, Hi = "__reactLoad$" + gl;
  function Bi(e) {
    delete e[nt], delete e[xt], delete e[Hv], delete e[Bv];
  }
  function oa(e) {
    var t;
    if (t = e[nt]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[Ba] || l[nt]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = nh(e); e !== null; ) {
            if (l = e[nt]) return l;
            e = nh(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function La(e) {
    if (e = e[nt] || e[Ba]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Rn(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Ya(e) {
    var t = e[bo];
    return t || (t = e[bo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function et(e) {
    e[_n] = !0;
  }
  function xo(e) {
    e[Hi] = void 0;
  }
  var So = /* @__PURE__ */ new Set(), jo = {};
  function fa(e, t) {
    qa(e, t), qa(e + "Capture", t);
  }
  function qa(e, t) {
    for (jo[e] = t, e = 0; e < t.length; e++)
      So.add(t[e]);
  }
  var Lv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), No = {}, Eo = {};
  function Yv(e) {
    return vs.call(Eo, e) ? !0 : vs.call(No, e) ? !1 : Lv.test(e) ? Eo[e] = !0 : (No[e] = !0, !1);
  }
  var _e = !1;
  function To() {
    var e = _e;
    return _e = !1, e;
  }
  function Li(e, t, l) {
    if (Yv(t))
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
  function Yi(e, t, l) {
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
  function yl(e, t, l, a) {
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
  function Ct(e) {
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
  function Mo(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function qv(e, t, l) {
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
      var t = Mo(e) ? "checked" : "value";
      e._valueTracker = qv(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Oo(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), a = "";
    return e && (a = Mo(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== l ? (t.setValue(e), !0) : !1;
  }
  var Gv = /[\n"\\]/g;
  function Yt(e) {
    return e.replace(
      Gv,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function js(e, t, l, a, n, i, s, r) {
    e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), t != null ? s === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ct(t)) : e.value !== "" + Ct(t) && (e.value = "" + Ct(t)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), t != null ? s === "number" && e.value == t ? Ns(e, Ct(e.value)) : Ns(e, Ct(t)) : l != null ? Ns(e, Ct(l)) : a != null && e.removeAttribute("value"), n == null && i != null && (e.defaultChecked = !!i), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" ? e.name = "" + Ct(r) : e.removeAttribute("name");
  }
  function Ao(e, t, l, a, n, i, s, r) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.type = i), t != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || t != null)) {
        Ss(e);
        return;
      }
      l = l != null ? "" + Ct(l) : "", t = t != null ? "" + Ct(t) : l, r || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = r ? e.checked : !!a, e.defaultChecked = !!a, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), Ss(e);
  }
  function Ns(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Ga(e, t, l, a) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < l.length; n++)
        t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        n = t.hasOwnProperty("$" + e[l].value), e[l].selected !== n && (e[l].selected = n), n && a && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + Ct(l), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === l) {
          e[n].selected = !0, a && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function zo(e, t, l) {
    if (t != null && (t = "" + Ct(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Ct(l) : "";
  }
  function Co(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(o(92));
        if (ze(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = Ct(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), Ss(e);
  }
  function Qa(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Qv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function wo(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || Qv.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function Do(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", _e = !0);
      for (var n in t)
        a = t[n], t.hasOwnProperty(n) && l[n] !== a && (wo(e, n, a), _e = !0);
    } else
      for (var i in t)
        t.hasOwnProperty(i) && wo(e, i, t[i]);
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
  var Xv = /* @__PURE__ */ new Map([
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
  ]), Vv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function qi(e) {
    return Vv.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function tl() {
  }
  var Ts = null;
  function Ms(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Xa = null, Va = null;
  function _o(e) {
    var t = La(e);
    if (t && (e = t.stateNode)) {
      var l = e[xt] || null;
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
              'input[name="' + Yt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[xt] || null;
                if (!n) throw Error(o(90));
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
              a = l[t], a.form === e.form && Oo(a);
          }
          break e;
        case "textarea":
          zo(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && Ga(e, !!l.multiple, t, !1);
      }
    }
  }
  var Os = !1;
  function Ro(e, t, l) {
    if (Os) return e(t, l);
    Os = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Os = !1, (Xa !== null || Va !== null) && (qu(), Xa && (t = Xa, e = Va, Va = Xa = null, _o(t), e)))
        for (t = 0; t < e.length; t++) _o(e[t]);
    }
  }
  function Un(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[xt] || null;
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
        o(231, t, typeof l)
      );
    return l;
  }
  var pl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), As = !1;
  if (pl)
    try {
      var Hn = {};
      Object.defineProperty(Hn, "passive", {
        get: function() {
          As = !0;
        }
      }), window.addEventListener("test", Hn, Hn), window.removeEventListener("test", Hn, Hn);
    } catch {
      As = !1;
    }
  var Hl = null, zs = null, Gi = null;
  function Uo() {
    if (Gi) return Gi;
    var e, t = zs, l = t.length, a, n = "value" in Hl ? Hl.value : Hl.textContent, i = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++) ;
    var s = l - e;
    for (a = 1; a <= s && t[l - a] === n[i - a]; a++) ;
    return Gi = n.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Qi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Xi() {
    return !0;
  }
  function Ho() {
    return !1;
  }
  function ht(e) {
    function t(l, a, n, i, s) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = i, this.target = s, this.currentTarget = null;
      for (var r in e)
        e.hasOwnProperty(r) && (l = e[r], this[r] = l ? l(i) : i[r]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Xi : Ho, this.isPropagationStopped = Ho, this;
    }
    return J(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Xi);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Xi);
      },
      persist: function() {
      },
      isPersistent: Xi
    }), t;
  }
  var Bl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Vi = ht(Bl), Bn = J({}, Bl, { view: 0, detail: 0 }), Zv = ht(Bn), Cs, ws, Ln, Zi = J({}, Bn, {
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
      return "movementX" in e ? e.movementX : (e !== Ln && (Ln && e.type === "mousemove" ? (Cs = e.screenX - Ln.screenX, ws = e.screenY - Ln.screenY) : ws = Cs = 0, Ln = e), Cs);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : ws;
    }
  }), Bo = ht(Zi), Kv = J({}, Zi, { dataTransfer: 0 }), kv = ht(Kv), Jv = J({}, Bn, { relatedTarget: 0 }), Ds = ht(Jv), Fv = J({}, Bl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), $v = ht(Fv), Wv = J({}, Bl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Iv = ht(Wv), Pv = J({}, Bl, { data: 0 }), Lo = ht(Pv), e0 = {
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
  }, t0 = {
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
  }, l0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function a0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = l0[e]) ? !!t[e] : !1;
  }
  function _s() {
    return a0;
  }
  var n0 = J({}, Bn, {
    key: function(e) {
      if (e.key) {
        var t = e0[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Qi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? t0[e.keyCode] || "Unidentified" : "";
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
      return e.type === "keypress" ? Qi(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Qi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), i0 = ht(n0), u0 = J({}, Zi, {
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
  }), Yo = ht(u0), s0 = J({}, Bl, { submitter: 0 }), c0 = ht(s0), r0 = J({}, Bn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: _s
  }), o0 = ht(r0), f0 = J({}, Bl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), d0 = ht(f0), m0 = J({}, Zi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), h0 = ht(m0), v0 = J({}, Bl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), g0 = ht(v0), y0 = [9, 13, 27, 32], Rs = pl && "CompositionEvent" in window, Yn = null;
  pl && "documentMode" in document && (Yn = document.documentMode);
  var p0 = pl && "TextEvent" in window && !Yn, qo = pl && (!Rs || Yn && 8 < Yn && 11 >= Yn), Go = " ", Qo = !1;
  function Xo(e, t) {
    switch (e) {
      case "keyup":
        return y0.indexOf(t.keyCode) !== -1;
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
  function Vo(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Za = !1;
  function b0(e, t) {
    switch (e) {
      case "compositionend":
        return Vo(t);
      case "keypress":
        return t.which !== 32 ? null : (Qo = !0, Go);
      case "textInput":
        return e = t.data, e === Go && Qo ? null : e;
      default:
        return null;
    }
  }
  function x0(e, t) {
    if (Za)
      return e === "compositionend" || !Rs && Xo(e, t) ? (e = Uo(), Gi = zs = Hl = null, Za = !1, e) : null;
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
        return qo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var S0 = {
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
  function Zo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!S0[e.type] : t === "textarea";
  }
  function Ko(e, t, l, a) {
    Xa ? Va ? Va.push(a) : Va = [a] : Xa = a, t = Ku(t, "onChange"), 0 < t.length && (l = new Vi(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var qn = null, Gn = null;
  function j0(e) {
    Rm(e, 0);
  }
  function Ki(e) {
    var t = Rn(e);
    if (Oo(t)) return e;
  }
  function ko(e, t) {
    if (e === "change") return t;
  }
  var Jo = !1;
  if (pl) {
    var Us;
    if (pl) {
      var Hs = "oninput" in document;
      if (!Hs) {
        var Fo = document.createElement("div");
        Fo.setAttribute("oninput", "return;"), Hs = typeof Fo.oninput == "function";
      }
      Us = Hs;
    } else Us = !1;
    Jo = Us && (!document.documentMode || 9 < document.documentMode);
  }
  function $o() {
    qn && (qn.detachEvent("onpropertychange", Wo), Gn = qn = null);
  }
  function Wo(e) {
    if (e.propertyName === "value" && Ki(Gn)) {
      var t = [];
      Ko(
        t,
        Gn,
        e,
        Ms(e)
      ), Ro(j0, t);
    }
  }
  function N0(e, t, l) {
    e === "focusin" ? ($o(), qn = t, Gn = l, qn.attachEvent("onpropertychange", Wo)) : e === "focusout" && $o();
  }
  function E0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Ki(Gn);
  }
  function T0(e, t) {
    if (e === "click") return Ki(t);
  }
  function M0(e, t) {
    if (e === "input" || e === "change")
      return Ki(t);
  }
  function O0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var wt = typeof Object.is == "function" ? Object.is : O0;
  function Qn(e, t) {
    if (wt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!vs.call(t, n) || !wt(e[n], t[n]))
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
  function Io(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Po(e, t) {
    var l = Io(e);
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
      l = Io(l);
    }
  }
  function ef(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ef(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function tf(e) {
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
  function Ls(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var A0 = pl && "documentMode" in document && 11 >= document.documentMode, Ka = null, Ys = null, Xn = null, qs = !1;
  function lf(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    qs || Ka == null || Ka !== Bs(a) || (a = Ka, "selectionStart" in a && Ls(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Xn && Qn(Xn, a) || (Xn = a, a = Ku(Ys, "onSelect"), 0 < a.length && (t = new Vi(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }), t.target = Ka)));
  }
  function da(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var ka = {
    animationend: da("Animation", "AnimationEnd"),
    animationiteration: da("Animation", "AnimationIteration"),
    animationstart: da("Animation", "AnimationStart"),
    transitionrun: da("Transition", "TransitionRun"),
    transitionstart: da("Transition", "TransitionStart"),
    transitioncancel: da("Transition", "TransitionCancel"),
    transitionend: da("Transition", "TransitionEnd")
  }, Gs = {}, af = {};
  pl && (af = document.createElement("div").style, "AnimationEvent" in window || (delete ka.animationend.animation, delete ka.animationiteration.animation, delete ka.animationstart.animation), "TransitionEvent" in window || delete ka.transitionend.transition);
  function ma(e) {
    if (Gs[e]) return Gs[e];
    if (!ka[e]) return e;
    var t = ka[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in af)
        return Gs[e] = t[l];
    return e;
  }
  var nf = ma("animationend"), uf = ma("animationiteration"), sf = ma("animationstart"), z0 = ma("transitionrun"), C0 = ma("transitionstart"), w0 = ma("transitioncancel"), cf = ma("transitionend"), rf = /* @__PURE__ */ new Map(), Qs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Qs.push("scrollEnd");
  function Ft(e, t) {
    rf.set(e, t), fa(t, [e]);
  }
  var D0 = 0;
  function bl(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Pt.identifierPrefix;
    var l = D0++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function of(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = hn;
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
  function xl(e, t) {
    return e = of(e), t = of(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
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
  }, qt = [], Ja = 0, Xs = 0;
  function Ji() {
    for (var e = Ja, t = Xs = Ja = 0; t < e; ) {
      var l = qt[t];
      qt[t++] = null;
      var a = qt[t];
      qt[t++] = null;
      var n = qt[t];
      qt[t++] = null;
      var i = qt[t];
      if (qt[t++] = null, a !== null && n !== null) {
        var s = a.pending;
        s === null ? n.next = n : (n.next = s.next, s.next = n), a.pending = n;
      }
      i !== 0 && ff(l, n, i);
    }
  }
  function Fi(e, t, l, a) {
    qt[Ja++] = e, qt[Ja++] = t, qt[Ja++] = l, qt[Ja++] = a, Xs |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Vs(e, t, l, a) {
    return Fi(e, t, l, a), $i(e);
  }
  function ha(e, t) {
    return Fi(e, null, null, t), $i(e);
  }
  function ff(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = e.return; i !== null; )
      i.childLanes |= l, a = i.alternate, a !== null && (a.childLanes |= l), i.tag === 22 && (e = i.stateNode, e === null || e._visibility & 1 || (n = !0)), e = i, i = i.return;
    return e.tag === 3 ? (i = e.stateNode, n && t !== null && (n = 31 - zt(l), e = i.hiddenUpdates, a = e[n], a === null ? e[n] = [t] : a.push(t), t.lane = l | 536870912), i) : null;
  }
  function $i(e) {
    if (50 < fi)
      throw fi = 0, Yu = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Fa = {};
  function _0(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function St(e, t, l, a) {
    return new _0(e, t, l, a);
  }
  function Zs(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Sl(e, t) {
    var l = e.alternate;
    return l === null ? (l = St(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 1206910976, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function df(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Wi(e, t, l, a, n, i) {
    var s = 0;
    if (a = e, typeof a == "function") Zs(a) && (s = 1);
    else if (typeof a == "string")
      s = sy(
        e,
        l,
        mt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case he:
          return e = St(31, l, t, n), e.elementType = he, e.lanes = i, e;
        case U:
          return va(l.children, n, i, t);
        case Z:
          s = 8, n |= 24;
          break;
        case Se:
          return e = St(12, l, t, n | 2), e.elementType = Se, e.lanes = i, e;
        case H:
          return e = St(13, l, t, n), e.elementType = H, e.lanes = i, e;
        case g:
          return e = St(19, l, t, n), e.elementType = g, e.lanes = i, e;
        case me:
        case m:
          return e = n | 32, e = St(30, l, t, e), e.elementType = m, e.lanes = i, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case fe:
                s = 10;
                break e;
              case I:
                s = 9;
                break e;
              case R:
                s = 11;
                break e;
              case q:
                s = 14;
                break e;
              case F:
                s = 16, a = null;
                break e;
            }
          s = 29, l = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = St(s, l, t, n), t.elementType = e, t.type = a, t.lanes = i, t;
  }
  function va(e, t, l, a) {
    return e = St(7, e, a, t), e.lanes = l, e;
  }
  function Ks(e, t, l) {
    return e = St(6, e, null, t), e.lanes = l, e;
  }
  function mf(e) {
    var t = St(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function ks(e, t, l) {
    return t = St(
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
  var hf = /* @__PURE__ */ new WeakMap();
  function Gt(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = hf.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: uo(t)
      }, hf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: uo(t)
    };
  }
  var $a = [], Wa = 0, Ii = null, Vn = 0, Qt = [], Xt = 0, Ll = null, ll = 1, al = "";
  function jl(e, t) {
    $a[Wa++] = Vn, $a[Wa++] = Ii, Ii = e, Vn = t;
  }
  function vf(e, t, l) {
    Qt[Xt++] = ll, Qt[Xt++] = al, Qt[Xt++] = Ll, Ll = e;
    var a = ll;
    e = al;
    var n = 32 - zt(a) - 1;
    a &= ~(1 << n), l += 1;
    var i = 32 - zt(t) + n;
    if (30 < i) {
      var s = n - n % 5;
      i = (a & (1 << s) - 1).toString(32), a >>= s, n -= s, ll = 1 << 32 - zt(t) + n | l << n | a, al = i + e;
    } else
      ll = 1 << i | l << n | a, al = e;
  }
  function Pi(e) {
    e.return !== null && (jl(e, 1), vf(e, 1, 0));
  }
  function Js(e) {
    for (; e === Ii; )
      Ii = $a[--Wa], $a[Wa] = null, Vn = $a[--Wa], $a[Wa] = null;
    for (; e === Ll; )
      Ll = Qt[--Xt], Qt[Xt] = null, al = Qt[--Xt], Qt[Xt] = null, ll = Qt[--Xt], Qt[Xt] = null;
  }
  function gf(e, t) {
    Qt[Xt++] = ll, Qt[Xt++] = al, Qt[Xt++] = Ll, ll = t.id, al = t.overflow, Ll = e;
  }
  var tt = null, Ge = null, je = !1, Yl = null, Vt = !1, Fs = Error(o(519));
  function ql(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Zn(Gt(t, e)), Fs;
  }
  function yf(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[nt] = e, t[xt] = a, l) {
      case "dialog":
        Me("cancel", t), Me("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Me("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < mi.length; l++)
          Me(mi[l], t);
        break;
      case "source":
        Me("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Me("error", t), Me("load", t);
        break;
      case "details":
        Me("toggle", t);
        break;
      case "input":
        Me("invalid", t), Ao(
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
        Me("invalid", t);
        break;
      case "textarea":
        Me("invalid", t), Co(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || Lm(t.textContent, l) ? (a.popover != null && (Me("beforetoggle", t), Me("toggle", t)), a.onScroll != null && Me("scroll", t), a.onScrollEnd != null && Me("scrollend", t), a.onClick != null && (t.onclick = tl), t = !0) : t = !1, t || ql(e, !0);
  }
  function eu(e) {
    for (tt = e.return; tt; )
      switch (tt.tag) {
        case 5:
        case 31:
        case 13:
          Vt = !1;
          return;
        case 27:
        case 3:
          Vt = !0;
          return;
        default:
          tt = tt.return;
      }
  }
  function Ia(e) {
    if (e !== tt) return !1;
    if (!je) return eu(e), je = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Tr(e.type, e.memoizedProps)), l = !l), l && Ge && ql(e), eu(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Ge = ah(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Ge = ah(e);
    } else
      t === 27 ? (t = Ge, la(e.type) ? (e = Rr, Rr = null, Ge = e) : Ge = t) : Ge = tt ? Kt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ga() {
    Ge = tt = null, je = !1;
  }
  function $s() {
    var e = Yl;
    return e !== null && (Et === null ? Et = e : Et.push.apply(
      Et,
      e
    ), Yl = null), e;
  }
  function Zn(e) {
    Yl === null ? Yl = [e] : Yl.push(e);
  }
  var Ws = Mt(null), ya = null, Nl = null;
  function Gl(e, t, l) {
    we(Ws, t._currentValue), t._currentValue = l;
  }
  function El(e) {
    e._currentValue = Ws.current, Ze(Ws);
  }
  function tu(e, t, l) {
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
          var r = i;
          i = n;
          for (var d = 0; d < t.length; d++)
            if (r.context === t[d]) {
              i.lanes |= l, r = i.alternate, r !== null && (r.lanes |= l), tu(
                i.return,
                l,
                e
              ), a || (s = null);
              break e;
            }
          i = r.next;
        }
      } else if (n.tag === 18) {
        if (s = n.return, s === null) throw Error(o(341));
        s.lanes |= l, i = s.alternate, i !== null && (i.lanes |= l), tu(s, l, e), s = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, s = n.alternate, s !== null && (s.lanes |= l), tu(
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
  function pa(e, t, l, a) {
    e = null;
    for (var n = t, i = !1; n !== null; ) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var s = n.alternate;
        if (s === null) throw Error(o(387));
        if (s = s.memoizedProps, s !== null) {
          var r = n.type;
          wt(n.pendingProps.value, s.value) || (e !== null ? e.push(r) : e = [r]);
        }
      } else if (n === hl.current) {
        if (s = n.alternate, s === null) throw Error(o(387));
        s.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(En) : e = [En]);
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
  function lu(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!wt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function ba(e) {
    ya = e, Nl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function it(e) {
    return pf(ya, e);
  }
  function au(e, t) {
    return ya === null && ba(e), pf(e, t);
  }
  function pf(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, Nl === null) {
      if (e === null) throw Error(o(308));
      Nl = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Nl = Nl.next = t;
    return l;
  }
  var R0 = typeof AbortController < "u" ? AbortController : function() {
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
  }, U0 = c.unstable_scheduleCallback, H0 = c.unstable_NormalPriority, Fe = {
    $$typeof: fe,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ps() {
    return {
      controller: new R0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Kn(e) {
    e.refCount--, e.refCount === 0 && U0(H0, function() {
      e.controller.abort();
    });
  }
  function bf(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var kn = null;
  function B0(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Jn = null, ec = 0, xa = 0, Pa = null;
  function L0(e, t) {
    if (Jn === null) {
      var l = Jn = [];
      ec = 0, xa = gr(), Pa = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return ec++, t.then(xf, xf), t;
  }
  function xf() {
    if (--ec === 0 && (kn = null, Jn !== null)) {
      Pa !== null && (Pa.status = "fulfilled");
      var e = Jn;
      Jn = null, xa = 0, Pa = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Y0(e, t) {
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
  var Sf = ue.S;
  ue.S = function(e, t) {
    if (mm = Ot(), typeof t == "object" && t !== null && typeof t.then == "function" && L0(e, t), kn !== null)
      for (var l = pn; l !== null; )
        bf(l, kn), l = l.next;
    if (l = e.types, l !== null) {
      for (var a = pn; a !== null; )
        bf(a, l), a = a.next;
      if (xa !== 0) {
        a = kn, a === null && (a = kn = []);
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.indexOf(i) === -1 && a.push(i);
        }
      }
    }
    Sf !== null && Sf(e, t);
  };
  var Sa = Mt(null);
  function tc() {
    var e = Sa.current;
    return e !== null ? e : qe.pooledCache;
  }
  function nu(e, t) {
    t === null ? we(Sa, Sa.current) : we(Sa, t.pool);
  }
  function jf() {
    var e = tc();
    return e === null ? null : { parent: Fe._currentValue, pool: e };
  }
  var en = Error(o(460)), lc = Error(o(474)), iu = Error(o(542)), uu = { then: function() {
  } };
  function Nf(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Ef(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(tl, tl), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Mf(e), e === void 0 && !("reason" in t) ? Error(o(600)) : e;
      default:
        if (typeof t.status == "string") t.then(tl, tl);
        else {
          if (e = qe, e !== null && 100 < e.shellSuspendCounter)
            throw Error(o(482));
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
            throw e = t.reason, Mf(e), e;
        }
        throw Na = t, en;
    }
  }
  function ja(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Na = l, en) : l;
    }
  }
  var Na = null;
  function Tf() {
    if (Na === null) throw Error(o(459));
    var e = Na;
    return Na = null, e;
  }
  function Mf(e) {
    if (e === en || e === iu)
      throw Error(o(483));
  }
  var tn = null, Fn = 0;
  function su(e) {
    var t = Fn;
    return Fn += 1, tn === null && (tn = []), Ef(tn, e, t);
  }
  function Ql(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function cu(e, t) {
    throw t.$$typeof === X ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
      o(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Of(e) {
    function t(S, v) {
      if (e) {
        var N = S.deletions;
        N === null ? (S.deletions = [v], S.flags |= 16) : N.push(v);
      }
    }
    function l(S, v) {
      if (!e) return null;
      for (; v !== null; )
        t(S, v), v = v.sibling;
      return null;
    }
    function a(S) {
      for (var v = /* @__PURE__ */ new Map(); S !== null; )
        S.key === null ? v.set(S.index, S) : v.set(S.key, S), S = S.sibling;
      return v;
    }
    function n(S, v) {
      return S = Sl(S, v), S.index = 0, S.sibling = null, S;
    }
    function i(S, v, N) {
      return S.index = N, e ? (N = S.alternate, N !== null ? (N = N.index, N < v ? (S.flags |= 2, v) : N) : (S.flags |= 134217730, v)) : (S.flags |= 1048576, v);
    }
    function s(S) {
      return e && S.alternate === null && (S.flags |= 134217730), S;
    }
    function r(S, v, N, w) {
      return v === null || v.tag !== 6 ? (v = Ks(N, S.mode, w), v.return = S, v) : (v = n(v, N), v.return = S, v);
    }
    function d(S, v, N, w) {
      var ee = N.type;
      return ee === U ? (S = T(
        S,
        v,
        N.props.children,
        w,
        N.key
      ), Ql(S, N), S) : v !== null && (v.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === F && ja(ee) === v.type) ? (v = n(v, N.props), Ql(v, N), v.return = S, v) : (v = Wi(
        N.type,
        N.key,
        N.props,
        null,
        S.mode,
        w
      ), Ql(v, N), v.return = S, v);
    }
    function j(S, v, N, w) {
      return v === null || v.tag !== 4 || v.stateNode.containerInfo !== N.containerInfo || v.stateNode.implementation !== N.implementation ? (v = ks(N, S.mode, w), v.return = S, v) : (v = n(v, N.children || []), v.return = S, v);
    }
    function T(S, v, N, w, ee) {
      return v === null || v.tag !== 7 ? (v = va(
        N,
        S.mode,
        w,
        ee
      ), v.return = S, v) : (v = n(v, N), v.return = S, v);
    }
    function D(S, v, N) {
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return v = Ks(
          "" + v,
          S.mode,
          N
        ), v.return = S, v;
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case ce:
            return N = Wi(
              v.type,
              v.key,
              v.props,
              null,
              S.mode,
              N
            ), Ql(N, v), N.return = S, N;
          case V:
            return v = ks(
              v,
              S.mode,
              N
            ), v.return = S, v;
          case F:
            return v = ja(v), D(S, v, N);
        }
        if (ze(v) || le(v))
          return v = va(
            v,
            S.mode,
            N,
            null
          ), v.return = S, v;
        if (typeof v.then == "function")
          return D(S, su(v), N);
        if (v.$$typeof === fe)
          return D(
            S,
            au(S, v),
            N
          );
        cu(S, v);
      }
      return null;
    }
    function x(S, v, N, w) {
      var ee = v !== null ? v.key : null;
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return ee !== null ? null : r(S, v, "" + N, w);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case ce:
            return N.key === ee ? d(S, v, N, w) : null;
          case V:
            return N.key === ee ? j(S, v, N, w) : null;
          case F:
            return N = ja(N), x(S, v, N, w);
        }
        if (ze(N) || le(N))
          return ee !== null ? null : T(S, v, N, w, null);
        if (typeof N.then == "function")
          return x(
            S,
            v,
            su(N),
            w
          );
        if (N.$$typeof === fe)
          return x(
            S,
            v,
            au(S, N),
            w
          );
        cu(S, N);
      }
      return null;
    }
    function E(S, v, N, w, ee) {
      if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint")
        return S = S.get(N) || null, r(v, S, "" + w, ee);
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case ce:
            return S = S.get(
              w.key === null ? N : w.key
            ) || null, d(v, S, w, ee);
          case V:
            return S = S.get(
              w.key === null ? N : w.key
            ) || null, j(v, S, w, ee);
          case F:
            return w = ja(w), E(
              S,
              v,
              N,
              w,
              ee
            );
        }
        if (ze(w) || le(w))
          return S = S.get(N) || null, T(v, S, w, ee, null);
        if (typeof w.then == "function")
          return E(
            S,
            v,
            N,
            su(w),
            ee
          );
        if (w.$$typeof === fe)
          return E(
            S,
            v,
            N,
            au(v, w),
            ee
          );
        cu(v, w);
      }
      return null;
    }
    function K(S, v, N, w) {
      for (var ee = null, Ae = null, de = v, ve = v = 0, Ie = null; de !== null && ve < N.length; ve++) {
        de.index > ve ? (Ie = de, de = null) : Ie = de.sibling;
        var Ce = x(
          S,
          de,
          N[ve],
          w
        );
        if (Ce === null) {
          de === null && (de = Ie);
          break;
        }
        e && de && Ce.alternate === null && t(S, de), v = i(Ce, v, ve), Ae === null ? ee = Ce : Ae.sibling = Ce, Ae = Ce, de = Ie;
      }
      if (ve === N.length)
        return l(S, de), je && jl(S, ve), ee;
      if (de === null) {
        for (; ve < N.length; ve++)
          de = D(S, N[ve], w), de !== null && (v = i(
            de,
            v,
            ve
          ), Ae === null ? ee = de : Ae.sibling = de, Ae = de);
        return je && jl(S, ve), ee;
      }
      for (de = a(de); ve < N.length; ve++)
        Ie = E(
          de,
          S,
          ve,
          N[ve],
          w
        ), Ie !== null && (e && (Ce = Ie.alternate, Ce !== null && de.delete(Ce.key === null ? ve : Ce.key)), v = i(
          Ie,
          v,
          ve
        ), Ae === null ? ee = Ie : Ae.sibling = Ie, Ae = Ie);
      return e && de.forEach(function(sa) {
        return t(S, sa);
      }), je && jl(S, ve), ee;
    }
    function ae(S, v, N, w) {
      if (N == null) throw Error(o(151));
      for (var ee = null, Ae = null, de = v, ve = v = 0, Ie = null, Ce = N.next(); de !== null && !Ce.done; ve++, Ce = N.next()) {
        de.index > ve ? (Ie = de, de = null) : Ie = de.sibling;
        var sa = x(S, de, Ce.value, w);
        if (sa === null) {
          de === null && (de = Ie);
          break;
        }
        e && de && sa.alternate === null && t(S, de), v = i(sa, v, ve), Ae === null ? ee = sa : Ae.sibling = sa, Ae = sa, de = Ie;
      }
      if (Ce.done)
        return l(S, de), je && jl(S, ve), ee;
      if (de === null) {
        for (; !Ce.done; ve++, Ce = N.next())
          Ce = D(S, Ce.value, w), Ce !== null && (v = i(Ce, v, ve), Ae === null ? ee = Ce : Ae.sibling = Ce, Ae = Ce);
        return je && jl(S, ve), ee;
      }
      for (de = a(de); !Ce.done; ve++, Ce = N.next())
        Ce = E(de, S, ve, Ce.value, w), Ce !== null && (e && (Ie = Ce.alternate, Ie !== null && de.delete(
          Ie.key === null ? ve : Ie.key
        )), v = i(Ce, v, ve), Ae === null ? ee = Ce : Ae.sibling = Ce, Ae = Ce);
      return e && de.forEach(function(by) {
        return t(S, by);
      }), je && jl(S, ve), ee;
    }
    function xe(S, v, N, w) {
      if (typeof N == "object" && N !== null && N.type === U && N.key === null && N.props.ref === void 0 && (N = N.props.children), typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case ce:
            e: {
              for (var ee = N.key; v !== null; ) {
                if (v.key === ee) {
                  if (ee = N.type, ee === U) {
                    if (v.tag === 7) {
                      l(
                        S,
                        v.sibling
                      ), w = n(
                        v,
                        N.props.children
                      ), Ql(w, N), w.return = S, S = w;
                      break e;
                    }
                  } else if (v.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === F && ja(ee) === v.type) {
                    l(
                      S,
                      v.sibling
                    ), w = n(v, N.props), Ql(w, N), w.return = S, S = w;
                    break e;
                  }
                  l(S, v);
                  break;
                } else t(S, v);
                v = v.sibling;
              }
              N.type === U ? (w = va(
                N.props.children,
                S.mode,
                w,
                N.key
              ), Ql(w, N), w.return = S, S = w) : (w = Wi(
                N.type,
                N.key,
                N.props,
                null,
                S.mode,
                w
              ), Ql(w, N), w.return = S, S = w);
            }
            return s(S);
          case V:
            e: {
              for (ee = N.key; v !== null; ) {
                if (v.key === ee)
                  if (v.tag === 4 && v.stateNode.containerInfo === N.containerInfo && v.stateNode.implementation === N.implementation) {
                    l(
                      S,
                      v.sibling
                    ), w = n(v, N.children || []), w.return = S, S = w;
                    break e;
                  } else {
                    l(S, v);
                    break;
                  }
                else t(S, v);
                v = v.sibling;
              }
              w = ks(N, S.mode, w), w.return = S, S = w;
            }
            return s(S);
          case F:
            return N = ja(N), xe(
              S,
              v,
              N,
              w
            );
        }
        if (ze(N))
          return K(
            S,
            v,
            N,
            w
          );
        if (le(N)) {
          if (ee = le(N), typeof ee != "function") throw Error(o(150));
          return N = ee.call(N), ae(
            S,
            v,
            N,
            w
          );
        }
        if (typeof N.then == "function")
          return xe(
            S,
            v,
            su(N),
            w
          );
        if (N.$$typeof === fe)
          return xe(
            S,
            v,
            au(S, N),
            w
          );
        cu(S, N);
      }
      return typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint" ? (N = "" + N, v !== null && v.tag === 6 ? (l(S, v.sibling), w = n(v, N), w.return = S, S = w) : (l(S, v), w = Ks(N, S.mode, w), w.return = S, S = w), s(S)) : l(S, v);
    }
    return function(S, v, N, w) {
      try {
        Fn = 0;
        var ee = xe(
          S,
          v,
          N,
          w
        );
        return tn = null, ee;
      } catch (de) {
        if (de === en || de === iu) throw de;
        var Ae = St(29, de, null, S.mode);
        return Ae.lanes = w, Ae.return = S, Ae;
      }
    };
  }
  var Ea = Of(!0), Af = Of(!1), Xl = !1;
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
  function Vl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Zl(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Re & 2) !== 0) {
      var n = a.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), a.pending = t, t = $i(e), ff(e, null, l), t;
    }
    return Fi(e, a, t, l), $i(e);
  }
  function $n(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, ho(e, l);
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
  function Wn() {
    if (uc) {
      var e = Pa;
      if (e !== null) throw e;
    }
  }
  function In(e, t, l, a) {
    uc = !1;
    var n = e.updateQueue;
    Xl = !1;
    var i = n.firstBaseUpdate, s = n.lastBaseUpdate, r = n.shared.pending;
    if (r !== null) {
      n.shared.pending = null;
      var d = r, j = d.next;
      d.next = null, s === null ? i = j : s.next = j, s = d;
      var T = e.alternate;
      T !== null && (T = T.updateQueue, r = T.lastBaseUpdate, r !== s && (r === null ? T.firstBaseUpdate = j : r.next = j, T.lastBaseUpdate = d));
    }
    if (i !== null) {
      var D = n.baseState;
      s = 0, T = j = d = null, r = i;
      do {
        var x = r.lane & -536870913, E = x !== r.lane;
        if (E ? (Oe & x) === x : (a & x) === x) {
          x !== 0 && x === xa && (uc = !0), T !== null && (T = T.next = {
            lane: 0,
            tag: r.tag,
            payload: r.payload,
            callback: null,
            next: null
          });
          e: {
            var K = e, ae = r;
            x = t;
            var xe = l;
            switch (ae.tag) {
              case 1:
                if (K = ae.payload, typeof K == "function") {
                  D = K.call(xe, D, x);
                  break e;
                }
                D = K;
                break e;
              case 3:
                K.flags = K.flags & -65537 | 128;
              case 0:
                if (K = ae.payload, x = typeof K == "function" ? K.call(xe, D, x) : K, x == null) break e;
                D = J({}, D, x);
                break e;
              case 2:
                Xl = !0;
            }
          }
          x = r.callback, x !== null && (e.flags |= 64, E && (e.flags |= 8192), E = n.callbacks, E === null ? n.callbacks = [x] : E.push(x));
        } else
          E = {
            lane: x,
            tag: r.tag,
            payload: r.payload,
            callback: r.callback,
            next: null
          }, T === null ? (j = T = E, d = D) : T = T.next = E, s |= x;
        if (r = r.next, r === null) {
          if (r = n.shared.pending, r === null)
            break;
          E = r, r = E.next, E.next = null, n.lastBaseUpdate = E, n.shared.pending = null;
        }
      } while (!0);
      T === null && (d = D), n.baseState = d, n.firstBaseUpdate = j, n.lastBaseUpdate = T, i === null && (n.shared.lanes = 0), Il |= s, e.lanes = s, e.memoizedState = D;
    }
  }
  function zf(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function Cf(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        zf(l[e], t);
  }
  var Kl = Mt(null), ru = Mt(0);
  function wf(e, t) {
    e = zl, we(ru, e), we(Kl, t), zl = e | t.baseLanes;
  }
  function sc() {
    we(ru, zl), we(Kl, Kl.current);
  }
  function cc() {
    zl = ru.current, Ze(Kl), Ze(ru);
  }
  var ut = Mt(null), dt = null;
  function kl(e) {
    var t = e.alternate;
    we(st, st.current & 1), we(ut, e), dt === null && (t === null || Kl.current !== null || t.memoizedState !== null) && (dt = e);
  }
  function rc(e) {
    we(st, st.current), we(ut, e), dt === null && (dt = e);
  }
  function Df(e) {
    e.tag === 22 ? (we(st, st.current), we(ut, e), dt === null && (dt = e)) : Jl();
  }
  function Jl() {
    we(st, st.current), we(ut, ut.current);
  }
  function Dt(e) {
    Ze(ut), dt === e && (dt = null), Ze(st);
  }
  var st = Mt(0);
  function Pn(e, t) {
    we(ut, ut.current), we(st, t);
  }
  function oc(e) {
    Ze(st), Ze(ut), dt === e && (dt = null);
  }
  function ou(e) {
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
  var Tl = 0, be = null, Ye = null, $e = null, fu = !1, ln = !1, Ta = !1, du = 0, ei = 0, an = null, q0 = 0;
  function Ke() {
    throw Error(o(321));
  }
  function fc(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!wt(e[l], t[l])) return !1;
    return !0;
  }
  function dc(e, t, l, a, n, i) {
    return Tl = i, be = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ue.H = e === null || e.memoizedState === null ? vd : gd, Ta = !1, i = l(a, n), Ta = !1, ln && (i = Rf(
      t,
      l,
      a,
      n
    )), _f(e), i;
  }
  function _f(e) {
    ue.H = bu;
    var t = Ye !== null && Ye.next !== null;
    if (Tl = 0, $e = Ye = be = null, fu = !1, ei = 0, an = null, t) throw Error(o(300));
    e === null || We || (e = e.dependencies, e !== null && lu(e) && (We = !0));
  }
  function Rf(e, t, l, a) {
    be = e;
    var n = 0;
    do {
      if (ln && (an = null), ei = 0, ln = !1, 25 <= n) throw Error(o(301));
      if (n += 1, $e = Ye = null, e.updateQueue != null) {
        var i = e.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      ue.H = J0, i = t(l, a);
    } while (ln);
    return i;
  }
  function G0() {
    var e = ue.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? ti(t) : t, e = e.useState()[0], (Ye !== null ? Ye.memoizedState : null) !== e && (be.flags |= 1024), t;
  }
  function mc() {
    var e = du !== 0;
    return du = 0, e;
  }
  function hc(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function vc(e) {
    if (fu) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      fu = !1;
    }
    Tl = 0, $e = Ye = be = null, ln = !1, ei = du = 0, an = null;
  }
  function vt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return $e === null ? be.memoizedState = $e = e : $e = $e.next = e, $e;
  }
  function Je() {
    if (Ye === null) {
      var e = be.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ye.next;
    var t = $e === null ? be.memoizedState : $e.next;
    if (t !== null)
      $e = t, Ye = e;
    else {
      if (e === null)
        throw be.alternate === null ? Error(o(467)) : Error(o(310));
      Ye = e, e = {
        memoizedState: Ye.memoizedState,
        baseState: Ye.baseState,
        baseQueue: Ye.baseQueue,
        queue: Ye.queue,
        next: null
      }, $e === null ? be.memoizedState = $e = e : $e = $e.next = e;
    }
    return $e;
  }
  function mu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ti(e) {
    var t = ei;
    return ei += 1, an === null && (an = []), e = Ef(an, e, t), t = be, ($e === null ? t.memoizedState : $e.next) === null && (t = t.alternate, ue.H = t === null || t.memoizedState === null ? vd : gd), e;
  }
  function hu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return ti(e);
      if (e.$$typeof === B) return;
      if (e.$$typeof === fe) return it(e);
    }
    throw Error(o(438, String(e)));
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
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = mu(), be.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = $;
    return t.index++, l;
  }
  function Ml(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function vu(e) {
    var t = Je();
    return yc(t, Ye, e);
  }
  function yc(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(o(311));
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
      var r = s = null, d = null, j = t, T = !1;
      do {
        var D = j.lane & -536870913;
        if (D !== j.lane ? (Oe & D) === D : (Tl & D) === D) {
          var x = j.revertLane;
          if (x === 0)
            d !== null && (d = d.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: j.action,
              hasEagerState: j.hasEagerState,
              eagerState: j.eagerState,
              next: null
            }), D === xa && (T = !0);
          else if ((Tl & x) === x) {
            j = j.next, x === xa && (T = !0);
            continue;
          } else
            D = {
              lane: 0,
              revertLane: j.revertLane,
              gesture: null,
              action: j.action,
              hasEagerState: j.hasEagerState,
              eagerState: j.eagerState,
              next: null
            }, d === null ? (r = d = D, s = i) : d = d.next = D, be.lanes |= x, Il |= x;
          D = j.action, Ta && l(i, D), i = j.hasEagerState ? j.eagerState : l(i, D);
        } else
          x = {
            lane: D,
            revertLane: j.revertLane,
            gesture: j.gesture,
            action: j.action,
            hasEagerState: j.hasEagerState,
            eagerState: j.eagerState,
            next: null
          }, d === null ? (r = d = x, s = i) : d = d.next = x, be.lanes |= D, Il |= D;
        j = j.next;
      } while (j !== null && j !== t);
      if (d === null ? s = i : d.next = r, !wt(i, e.memoizedState) && (We = !0, T && (l = Pa, l !== null)))
        throw l;
      e.memoizedState = i, e.baseState = s, e.baseQueue = d, a.lastRenderedState = i;
    }
    return n === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function pc(e) {
    var t = Je(), l = t.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, n = l.pending, i = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var s = n = n.next;
      do
        i = e(i, s.action), s = s.next;
      while (s !== n);
      wt(i, t.memoizedState) || (We = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), l.lastRenderedState = i;
    }
    return [i, a];
  }
  function Uf(e, t, l) {
    var a = be, n = Je(), i = je;
    if (i) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = t();
    var s = !wt(
      (Ye || n).memoizedState,
      l
    );
    if (s && (n.memoizedState = l, We = !0), n = n.queue, Sc(Lf.bind(null, a, n, e), [
      e
    ]), e = n.getSnapshot !== t || s || $e !== null && ($e.memoizedState.tag & 1) !== 0, nn(
      e ? 9 : 8,
      { destroy: void 0 },
      Bf.bind(null, a, n, l, t),
      null
    ), e) {
      if (a.flags |= 2048, qe === null) throw Error(o(349));
      i || (Tl & 127) !== 0 || Hf(a, t, l);
    }
    return l;
  }
  function Hf(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = be.updateQueue, t === null ? (t = mu(), be.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function Bf(e, t, l, a) {
    t.value = l, t.getSnapshot = a, Yf(t) && qf(e);
  }
  function Lf(e, t, l) {
    return l(function() {
      Yf(t) && qf(e);
    });
  }
  function Yf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !wt(e, l);
    } catch {
      return !0;
    }
  }
  function qf(e) {
    var t = ha(e, 2);
    t !== null && Tt(t, e, 2);
  }
  function bc(e) {
    var t = vt();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), Ta) {
        Ul(!0);
        try {
          l();
        } finally {
          Ul(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ml,
      lastRenderedState: e
    }, t;
  }
  function Gf(e, t, l, a) {
    return e.baseState = l, yc(
      e,
      Ye,
      typeof a == "function" ? a : Ml
    );
  }
  function Q0(e, t, l, a, n) {
    if (pu(e)) throw Error(o(485));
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
      ue.T !== null ? l(!0) : i.isTransition = !1, a(i), l = t.pending, l === null ? (i.next = t.pending = i, Qf(t, i)) : (i.next = l.next, t.pending = l.next = i);
    }
  }
  function Qf(e, t) {
    var l = t.action, a = t.payload, n = e.state;
    if (t.isTransition) {
      var i = ue.T, s = {};
      s.types = i !== null ? i.types : null, ue.T = s;
      try {
        var r = l(n, a), d = ue.S;
        d !== null && d(s, r), Xf(e, t, r);
      } catch (j) {
        xc(e, t, j);
      } finally {
        i !== null && s.types !== null && (i.types = s.types), ue.T = i;
      }
    } else
      try {
        i = l(n, a), Xf(e, t, i);
      } catch (j) {
        xc(e, t, j);
      }
  }
  function Xf(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Vf(e, t, a);
      },
      function(a) {
        return xc(e, t, a);
      }
    ) : Vf(e, t, l);
  }
  function Vf(e, t, l) {
    t.status = "fulfilled", t.value = l, Zf(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, Qf(e, l)));
  }
  function xc(e, t, l) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = l, Zf(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Zf(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Kf(e, t) {
    return t;
  }
  function kf(e, t) {
    if (je) {
      var l = qe.formState;
      if (l !== null) {
        e: {
          var a = be;
          if (je) {
            if (Ge) {
              t: {
                for (var n = Ge, i = Vt; n.nodeType !== 8; ) {
                  if (!i) {
                    n = null;
                    break t;
                  }
                  if (n = Kt(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                i = n.data, n = i === "F!" || i === "F" ? n : null;
              }
              if (n) {
                Ge = Kt(
                  n.nextSibling
                ), a = n.data === "F!";
                break e;
              }
            }
            ql(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return l = vt(), l.memoizedState = l.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Kf,
      lastRenderedState: t
    }, l.queue = a, l = dd.bind(
      null,
      be,
      a
    ), a.dispatch = l, a = bc(!1), i = Mc.bind(
      null,
      be,
      !1,
      a.queue
    ), a = vt(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = n, l = Q0.bind(
      null,
      be,
      n,
      i,
      l
    ), n.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function Jf(e) {
    var t = Je();
    return Ff(t, Ye, e);
  }
  function Ff(e, t, l) {
    if (t = yc(
      e,
      t,
      Kf
    )[0], e = vu(Ml)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = ti(t);
      } catch (s) {
        throw s === en ? iu : s;
      }
    else a = t;
    t = Je();
    var n = t.queue, i = n.dispatch;
    return l !== t.memoizedState && (be.flags |= 2048, nn(
      9,
      { destroy: void 0 },
      X0.bind(null, n, l),
      null
    )), [a, i, e];
  }
  function X0(e, t) {
    e.action = t;
  }
  function $f(e) {
    var t = Je(), l = Ye;
    if (l !== null)
      return Ff(t, l, e);
    Je(), t = t.memoizedState, l = Je();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function nn(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = be.updateQueue, t === null && (t = mu(), be.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function Wf() {
    return Je().memoizedState;
  }
  function gu(e, t, l, a) {
    var n = vt();
    be.flags |= e, n.memoizedState = nn(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function yu(e, t, l, a) {
    var n = Je();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    Ye !== null && a !== null && fc(a, Ye.memoizedState.deps) ? n.memoizedState = nn(t, i, l, a) : (be.flags |= e, n.memoizedState = nn(
      1 | t,
      i,
      l,
      a
    ));
  }
  function If(e, t) {
    gu(8390656, 8, e, t);
  }
  function Sc(e, t) {
    yu(2048, 8, e, t);
  }
  function V0(e) {
    be.flags |= 4;
    var t = be.updateQueue;
    if (t === null)
      t = mu(), be.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function Pf(e) {
    var t = Je().memoizedState;
    return V0({ ref: t, nextImpl: e }), function() {
      if ((Re & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function ed(e, t) {
    return yu(4, 2, e, t);
  }
  function td(e, t) {
    return yu(4, 4, e, t);
  }
  function ld(e, t) {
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
  function ad(e, t, l) {
    l = l != null ? l.concat([e]) : null, yu(4, 4, ld.bind(null, t, e), l);
  }
  function jc() {
  }
  function nd(e, t) {
    var l = Je();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && fc(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function id(e, t) {
    var l = Je();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && fc(t, a[1]))
      return a[0];
    if (a = e(), Ta) {
      Ul(!0);
      try {
        e();
      } finally {
        Ul(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function Nc(e, t, l) {
    return l === void 0 || (Tl & 1073741824) !== 0 && (Oe & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = vm(), be.lanes |= e, Il |= e, l);
  }
  function ud(e, t, l, a) {
    return wt(l, t) ? l : Kl.current !== null ? (e = Nc(e, l, a), wt(e, t) || (We = !0), e) : (Tl & 106) === 0 || (Tl & 1073741824) !== 0 && (Oe & 261930) === 0 ? (We = !0, e.memoizedState = l) : (e = vm(), be.lanes |= e, Il |= e, t);
  }
  function sd(e, t, l, a, n) {
    var i = re.p;
    re.p = i !== 0 && 8 > i ? i : 8;
    var s = ue.T, r = {};
    r.types = s !== null ? s.types : null, ue.T = r, Mc(e, !1, t, l);
    try {
      var d = n(), j = ue.S;
      if (j !== null && j(r, d), d !== null && typeof d == "object" && typeof d.then == "function") {
        var T = Y0(
          d,
          a
        );
        li(
          e,
          t,
          T,
          Ht(e)
        );
      } else
        li(
          e,
          t,
          a,
          Ht(e)
        );
    } catch (D) {
      li(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: D },
        Ht()
      );
    } finally {
      re.p = i, s !== null && r.types !== null && (s.types = r.types), ue.T = s;
    }
  }
  function Z0() {
  }
  function Ec(e, t, l, a) {
    if (e.tag !== 5) throw Error(o(476));
    var n = cd(e).queue;
    sd(
      e,
      n,
      t,
      pt,
      l === null ? Z0 : function() {
        return rd(e), l(a);
      }
    );
  }
  function cd(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: pt,
      baseState: pt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ml,
        lastRenderedState: pt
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
        lastRenderedReducer: Ml,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function rd(e) {
    var t = cd(e);
    t.next === null && (t = e.alternate.memoizedState), li(
      e,
      t.next.queue,
      {},
      Ht()
    );
  }
  function Tc() {
    return it(En);
  }
  function od() {
    return Je().memoizedState;
  }
  function fd() {
    return Je().memoizedState;
  }
  function K0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Ht();
          e = Vl(l);
          var a = Zl(t, e, l);
          a !== null && (Tt(a, t, l), $n(a, t, l)), t = { cache: Ps() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function k0(e, t, l) {
    var a = Ht();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, pu(e) ? md(t, l) : (l = Vs(e, t, l, a), l !== null && (Tt(l, e, a), hd(l, t, a)));
  }
  function dd(e, t, l) {
    var a = Ht();
    li(e, t, l, a);
  }
  function li(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (pu(e)) md(t, n);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null))
        try {
          var s = t.lastRenderedState, r = i(s, l);
          if (n.hasEagerState = !0, n.eagerState = r, wt(r, s))
            return Fi(e, t, n, 0), qe === null && Ji(), !1;
        } catch {
        }
      if (l = Vs(e, t, n, a), l !== null)
        return Tt(l, e, a), hd(l, t, a), !0;
    }
    return !1;
  }
  function Mc(e, t, l, a) {
    if (a = {
      lane: 2,
      revertLane: gr(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, pu(e)) {
      if (t) throw Error(o(479));
    } else
      t = Vs(
        e,
        l,
        a,
        2
      ), t !== null && Tt(t, e, 2);
  }
  function pu(e) {
    var t = e.alternate;
    return e === be || t !== null && t === be;
  }
  function md(e, t) {
    ln = fu = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function hd(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, ho(e, l);
    }
  }
  var bu = {
    readContext: it,
    use: hu,
    useCallback: Ke,
    useContext: Ke,
    useEffect: Ke,
    useImperativeHandle: Ke,
    useLayoutEffect: Ke,
    useInsertionEffect: Ke,
    useMemo: Ke,
    useReducer: Ke,
    useRef: Ke,
    useState: Ke,
    useDebugValue: Ke,
    useDeferredValue: Ke,
    useTransition: Ke,
    useSyncExternalStore: Ke,
    useId: Ke,
    useHostTransitionStatus: Ke,
    useFormState: Ke,
    useActionState: Ke,
    useOptimistic: Ke,
    useMemoCache: Ke,
    useCacheRefresh: Ke,
    useEffectEvent: Ke
  }, vd = {
    readContext: it,
    use: hu,
    useCallback: function(e, t) {
      return vt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: it,
    useEffect: If,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, gu(
        4194308,
        4,
        ld.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return gu(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      gu(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = vt();
      t = t === void 0 ? null : t;
      var a = e();
      if (Ta) {
        Ul(!0);
        try {
          e();
        } finally {
          Ul(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = vt();
      if (l !== void 0) {
        var n = l(t);
        if (Ta) {
          Ul(!0);
          try {
            l(t);
          } finally {
            Ul(!1);
          }
        }
      } else n = t;
      return a.memoizedState = a.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, a.queue = e, e = e.dispatch = k0.bind(
        null,
        be,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = vt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = bc(e);
      var t = e.queue, l = dd.bind(null, be, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: jc,
    useDeferredValue: function(e, t) {
      var l = vt();
      return Nc(l, e, t);
    },
    useTransition: function() {
      var e = bc(!1);
      return e = sd.bind(
        null,
        be,
        e.queue,
        !0,
        !1
      ), vt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = be, n = vt();
      if (je) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = t(), qe === null)
          throw Error(o(349));
        (Oe & 127) !== 0 || Hf(a, t, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: t };
      return n.queue = i, If(Lf.bind(null, a, i, e), [
        e
      ]), a.flags |= 2048, nn(
        9,
        { destroy: void 0 },
        Bf.bind(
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
      var e = vt(), t = qe.identifierPrefix;
      if (je) {
        var l = al, a = ll;
        l = (a & ~(1 << 32 - zt(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = du++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = q0++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Tc,
    useFormState: kf,
    useActionState: kf,
    useOptimistic: function(e) {
      var t = vt();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = Mc.bind(
        null,
        be,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: gc,
    useCacheRefresh: function() {
      return vt().memoizedState = K0.bind(
        null,
        be
      );
    },
    useEffectEvent: function(e) {
      var t = vt(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((Re & 2) !== 0)
          throw Error(o(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, gd = {
    readContext: it,
    use: hu,
    useCallback: nd,
    useContext: it,
    useEffect: Sc,
    useImperativeHandle: ad,
    useInsertionEffect: ed,
    useLayoutEffect: td,
    useMemo: id,
    useReducer: vu,
    useRef: Wf,
    useState: function() {
      return vu(Ml);
    },
    useDebugValue: jc,
    useDeferredValue: function(e, t) {
      var l = Je();
      return ud(
        l,
        Ye.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = vu(Ml)[0], t = Je().memoizedState;
      return [
        typeof e == "boolean" ? e : ti(e),
        t
      ];
    },
    useSyncExternalStore: Uf,
    useId: od,
    useHostTransitionStatus: Tc,
    useFormState: Jf,
    useActionState: Jf,
    useOptimistic: function(e, t) {
      var l = Je();
      return Gf(l, Ye, e, t);
    },
    useMemoCache: gc,
    useCacheRefresh: fd,
    useEffectEvent: Pf
  }, J0 = {
    readContext: it,
    use: hu,
    useCallback: nd,
    useContext: it,
    useEffect: Sc,
    useImperativeHandle: ad,
    useInsertionEffect: ed,
    useLayoutEffect: td,
    useMemo: id,
    useReducer: pc,
    useRef: Wf,
    useState: function() {
      return pc(Ml);
    },
    useDebugValue: jc,
    useDeferredValue: function(e, t) {
      var l = Je();
      return Ye === null ? Nc(l, e, t) : ud(
        l,
        Ye.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = pc(Ml)[0], t = Je().memoizedState;
      return [
        typeof e == "boolean" ? e : ti(e),
        t
      ];
    },
    useSyncExternalStore: Uf,
    useId: od,
    useHostTransitionStatus: Tc,
    useFormState: $f,
    useActionState: $f,
    useOptimistic: function(e, t) {
      var l = Je();
      return Ye !== null ? Gf(l, Ye, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: gc,
    useCacheRefresh: fd,
    useEffectEvent: Pf
  };
  function Oc(e, t, l, a) {
    t = e.memoizedState, l = l(a, t), l = l == null ? t : J({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Ac = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var a = Ht(), n = Vl(a);
      n.payload = t, l != null && (n.callback = l), t = Zl(e, n, a), t !== null && (Tt(t, e, a), $n(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = Ht(), n = Vl(a);
      n.tag = 1, n.payload = t, l != null && (n.callback = l), t = Zl(e, n, a), t !== null && (Tt(t, e, a), $n(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Ht(), a = Vl(l);
      a.tag = 2, t != null && (a.callback = t), t = Zl(e, a, l), t !== null && (Tt(t, e, l), $n(t, e, l));
    }
  };
  function yd(e, t, l, a, n, i, s) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, i, s) : t.prototype && t.prototype.isPureReactComponent ? !Qn(l, a) || !Qn(n, i) : !0;
  }
  function pd(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && Ac.enqueueReplaceState(t, t.state, null);
  }
  function Ma(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t)
        a !== "ref" && (l[a] = t[a]);
    }
    if (e = e.defaultProps) {
      l === t && (l = J({}, l));
      for (var n in e)
        l[n] === void 0 && (l[n] = e[n]);
    }
    return l;
  }
  function bd(e) {
    ki(e);
  }
  function xd(e) {
    console.error(e);
  }
  function Sd(e) {
    ki(e);
  }
  function xu(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function jd(e, t, l) {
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
    return l = Vl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      xu(e, t);
    }, l;
  }
  function Nd(e) {
    return e = Vl(e), e.tag = 3, e;
  }
  function Ed(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      e.payload = function() {
        return n(i);
      }, e.callback = function() {
        jd(t, l, a);
      };
    }
    var s = l.stateNode;
    s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
      jd(t, l, a), typeof n != "function" && (Pl === null ? Pl = /* @__PURE__ */ new Set([this]) : Pl.add(this));
      var r = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: r !== null ? r : ""
      });
    });
  }
  function F0(e, t, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && pa(
        t,
        l,
        n,
        !0
      ), l = ut.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return dt === null ? Gu() : l.alternate === null && ke === 0 && (ke = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === uu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), mr(e, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === uu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), mr(e, a, n)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return mr(e, a, n), Gu(), !1;
    }
    if (je)
      return t = ut.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== Fs && (e = Error(o(422), { cause: a }), Zn(Gt(e, l)))) : (a !== Fs && (t = Error(o(423), {
        cause: a
      }), Zn(
        Gt(t, l)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, a = Gt(a, l), n = zc(
        e.stateNode,
        a,
        n
      ), ic(e, n), ke !== 4 && (ke = 2)), !1;
    var i = Error(o(520), { cause: a });
    if (i = Gt(i, l), oi === null ? oi = [i] : oi.push(i), ke !== 4 && (ke = 2), t === null) return !0;
    a = Gt(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = n & -n, l.lanes |= e, e = zc(l.stateNode, a, e), ic(l, e), !1;
        case 1:
          if (t = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Pl === null || !Pl.has(i))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = Nd(n), Ed(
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
  var Cc = Error(o(461)), We = !1;
  function Pe(e, t, l, a) {
    t.child = e === null ? Af(t, null, l, a) : Ea(
      t,
      e.child,
      l,
      a
    );
  }
  function Td(e, t, l, a, n) {
    l = l.render;
    var i = t.ref;
    if ("ref" in a) {
      var s = {};
      for (var r in a)
        r !== "ref" && (s[r] = a[r]);
    } else s = a;
    return ba(t), a = dc(
      e,
      t,
      l,
      s,
      i,
      n
    ), r = mc(), e !== null && !We ? (hc(e, t, n), Ol(e, t, n)) : (je && r && Pi(t), t.flags |= 1, Pe(e, t, a, n), t.child);
  }
  function Md(e, t, l, a, n) {
    if (e === null) {
      var i = l.type;
      return typeof i == "function" && !Zs(i) && i.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = i, Od(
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
    if (i = e.child, !Lc(e, n)) {
      var s = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Qn, l(s, a) && e.ref === t.ref)
        return Ol(e, t, n);
    }
    return t.flags |= 1, e = Sl(i, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Od(e, t, l, a, n) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (Qn(i, a) && e.ref === t.ref)
        if (We = !1, t.pendingProps = a = i, Lc(e, n))
          (e.flags & 131072) !== 0 && (We = !0);
        else
          return t.lanes = e.lanes, Ol(e, t, n);
    }
    return wc(
      e,
      t,
      l,
      a,
      n
    );
  }
  function Ad(e, t, l, a) {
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
        return zd(
          e,
          t,
          i,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && nu(
          t,
          i !== null ? i.cachePool : null
        ), i !== null ? wf(t, i) : sc(), Df(t);
      else
        return a = t.lanes = 536870912, zd(
          e,
          t,
          i !== null ? i.baseLanes | l : l,
          l,
          a
        );
    } else
      i !== null ? (nu(t, i.cachePool), wf(t, i), Jl(), t.memoizedState = null) : (e !== null && nu(t, null), sc(), Jl());
    return Pe(e, t, n, l), t.child;
  }
  function ai(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function zd(e, t, l, a, n) {
    var i = tc();
    return i = i === null ? null : { parent: Fe._currentValue, pool: i }, t.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, e !== null && nu(t, null), sc(), Df(t), e !== null && pa(e, t, a, !0), t.childLanes = n, null;
  }
  function Su(e, t) {
    return t = ju(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Cd(e, t, l) {
    return Ea(t, e.child, null, l), e = Su(t, t.pendingProps), e.flags |= 2, Dt(t), t.memoizedState = null, e;
  }
  function $0(e, t, l) {
    var a = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (je) {
        if (a.mode === "hidden")
          return e = Su(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, ai(null, e);
        if (rc(t), (e = Ge) ? (e = lh(
          e,
          Vt
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Ll !== null ? { id: ll, overflow: al } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = mf(e), l.return = t, t.child = l, tt = t, Ge = null)) : e = null, e === null) throw ql(t);
        return t.lanes = 536870912, null;
      }
      return Su(t, a);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var s = i.dehydrated;
      if (rc(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = Cd(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (We || pa(e, t, l, !1), n = (l & e.childLanes) !== 0, We || n) {
        if (Kl.current === null) {
          if (a = qe, a !== null && (s = vo(a, l), s !== 0 && s !== i.retryLane))
            throw i.retryLane = s, ha(e, s), Tt(a, e, s), Cc;
          Gu();
        }
        t = Cd(
          e,
          t,
          l
        );
      } else
        e = i.treeContext, Ge = Kt(s.nextSibling), tt = t, je = !0, Yl = null, Vt = !1, e !== null && gf(t, e), t = Su(t, a), t.flags |= 134221824;
      return t;
    }
    return e = Sl(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function un(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(o(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function wc(e, t, l, a, n) {
    return ba(t), l = dc(
      e,
      t,
      l,
      a,
      void 0,
      n
    ), a = mc(), e !== null && !We ? (hc(e, t, n), Ol(e, t, n)) : (je && a && Pi(t), t.flags |= 1, Pe(e, t, l, n), t.child);
  }
  function wd(e, t, l, a, n, i) {
    return ba(t), t.updateQueue = null, l = Rf(
      t,
      a,
      l,
      n
    ), _f(e), a = mc(), e !== null && !We ? (hc(e, t, i), Ol(e, t, i)) : (je && a && Pi(t), t.flags |= 1, Pe(e, t, l, i), t.child);
  }
  function Dd(e, t, l, a, n) {
    if (ba(t), t.stateNode === null) {
      var i = Fa, s = l.contextType;
      typeof s == "object" && s !== null && (i = it(s)), i = new l(a, i), t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Ac, t.stateNode = i, i._reactInternals = t, i = t.stateNode, i.props = a, i.state = t.memoizedState, i.refs = {}, ac(t), s = l.contextType, i.context = typeof s == "object" && s !== null ? it(s) : Fa, i.state = t.memoizedState, s = l.getDerivedStateFromProps, typeof s == "function" && (Oc(
        t,
        l,
        s,
        a
      ), i.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (s = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), s !== i.state && Ac.enqueueReplaceState(i, i.state, null), In(t, a, i, n), Wn(), i.state = t.memoizedState), typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      i = t.stateNode;
      var r = t.memoizedProps, d = Ma(l, r);
      i.props = d;
      var j = i.context, T = l.contextType;
      s = Fa, typeof T == "object" && T !== null && (s = it(T));
      var D = l.getDerivedStateFromProps;
      T = typeof D == "function" || typeof i.getSnapshotBeforeUpdate == "function", r = t.pendingProps !== r, T || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (r || j !== s) && pd(
        t,
        i,
        a,
        s
      ), Xl = !1;
      var x = t.memoizedState;
      i.state = x, In(t, a, i, n), Wn(), j = t.memoizedState, r || x !== j || Xl ? (typeof D == "function" && (Oc(
        t,
        l,
        D,
        a
      ), j = t.memoizedState), (d = Xl || yd(
        t,
        l,
        d,
        a,
        x,
        j,
        s
      )) ? (T || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = j), i.props = a, i.state = j, i.context = s, a = d) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      i = t.stateNode, nc(e, t), s = t.memoizedProps, T = Ma(l, s), i.props = T, D = t.pendingProps, x = i.context, j = l.contextType, d = Fa, typeof j == "object" && j !== null && (d = it(j)), r = l.getDerivedStateFromProps, (j = typeof r == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== D || x !== d) && pd(
        t,
        i,
        a,
        d
      ), Xl = !1, x = t.memoizedState, i.state = x, In(t, a, i, n), Wn();
      var E = t.memoizedState;
      s !== D || x !== E || Xl || e !== null && e.dependencies !== null && lu(e.dependencies) ? (typeof r == "function" && (Oc(
        t,
        l,
        r,
        a
      ), E = t.memoizedState), (T = Xl || yd(
        t,
        l,
        T,
        a,
        x,
        E,
        d
      ) || e !== null && e.dependencies !== null && lu(e.dependencies)) ? (j || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, E, d), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        E,
        d
      )), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && x === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && x === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = E), i.props = a, i.state = E, i.context = d, a = T) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && x === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && x === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return i = a, un(e, t), a = (t.flags & 128) !== 0, i || a ? (i = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : i.render(), t.flags |= 1, e !== null && a ? (t.child = Ea(
      t,
      e.child,
      null,
      n
    ), t.child = Ea(
      t,
      null,
      l,
      n
    )) : Pe(e, t, l, n), t.memoizedState = i.state, e = t.child) : e = Ol(
      e,
      t,
      n
    ), e;
  }
  function _d(e, t, l, a) {
    return ga(), t.flags |= 256, Pe(e, t, l, a), t.child;
  }
  var Dc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function _c(e) {
    return { baseLanes: e, cachePool: jf() };
  }
  function Rc(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Ut), e;
  }
  function Rd(e, t, l) {
    var a = t.pendingProps, n = !1, i = (t.flags & 128) !== 0, s;
    if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (st.current & 2) !== 0), s && (n = !0, t.flags &= -129), s = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (je) {
        if (n ? kl(t) : Jl(), (e = Ge) ? (e = lh(
          e,
          Vt
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Ll !== null ? { id: ll, overflow: al } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = mf(e), l.return = t, t.child = l, tt = t, Ge = null)) : e = null, e === null) throw ql(t);
        return _r(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return i = a.children, a = a.fallback, n ? (Jl(), n = t.mode, i = ju(
        { mode: "hidden", children: i },
        n
      ), a = va(
        a,
        n,
        l,
        null
      ), i.return = t, a.return = t, i.sibling = a, t.child = i, a = t.child, a.memoizedState = _c(l), a.childLanes = Rc(
        e,
        s,
        l
      ), t.memoizedState = Dc, ai(null, a)) : (kl(t), Uc(t, i));
    }
    var r = e.memoizedState;
    if (r !== null) {
      var d = r.dehydrated;
      if (d !== null)
        return W0(
          e,
          t,
          i,
          s,
          a,
          d,
          r,
          l
        );
    }
    return n ? (Jl(), n = a.fallback, i = t.mode, r = e.child, d = r.sibling, a = Sl(r, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = r.subtreeFlags & 1206910976, d !== null ? n = Sl(d, n) : (n = va(
      n,
      i,
      l,
      null
    ), n.flags |= 2), n.return = t, a.return = t, a.sibling = n, t.child = a, ai(null, a), a = t.child, n = e.child.memoizedState, n === null ? n = _c(l) : (i = n.cachePool, i !== null ? (r = Fe._currentValue, i = i.parent !== r ? { parent: r, pool: r } : i) : i = jf(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: i
    }), a.memoizedState = n, a.childLanes = Rc(
      e,
      s,
      l
    ), t.memoizedState = Dc, ai(e.child, a)) : (kl(t), l = e.child, e = l.sibling, l = Sl(l, {
      mode: "visible",
      children: a.children
    }), l.return = t, l.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function Uc(e, t) {
    return t = ju(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function ju(e, t) {
    return e = St(22, e, null, t), e.lanes = 0, e;
  }
  function Nu(e, t, l) {
    return Ea(t, e.child, null, l), e = Uc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function W0(e, t, l, a, n, i, s, r) {
    if (l)
      return t.flags & 256 ? (kl(t), t.flags &= -257, Nu(
        e,
        t,
        r
      )) : t.memoizedState !== null ? (Jl(), t.child = e.child, t.flags |= 128, null) : (Jl(), i = n.fallback, s = t.mode, n = ju(
        { mode: "visible", children: n.children },
        s
      ), i = va(
        i,
        s,
        r,
        null
      ), i.flags |= 2, n.return = t, i.return = t, n.sibling = i, t.child = n, Ea(t, e.child, null, r), n = t.child, n.memoizedState = _c(r), n.childLanes = Rc(
        e,
        a,
        r
      ), t.memoizedState = Dc, ai(null, n));
    if (kl(t), _r(i)) {
      if (a = i.nextSibling && i.nextSibling.dataset, a) var d = a.dgst;
      return a = d, a !== "" && (n = Error(o(419)), n.stack = "", n.digest = a, Zn({ value: n, source: null, stack: null })), Nu(
        e,
        t,
        r
      );
    }
    if (We || pa(e, t, r, !1), a = (r & e.childLanes) !== 0, We || a) {
      if (Kl.current !== null)
        return Nu(
          e,
          t,
          r
        );
      if (a = qe, a !== null && (n = vo(
        a,
        r
      ), n !== 0 && n !== s.retryLane))
        throw s.retryLane = n, ha(e, n), Tt(a, e, n), Cc;
      return Dr(i) || Gu(), Nu(
        e,
        t,
        r
      );
    }
    return Dr(i) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, Ge = Kt(i.nextSibling), tt = t, je = !0, Yl = null, Vt = !1, e !== null && gf(t, e), t = Uc(
      t,
      n.children
    ), t.flags |= 134221824, t);
  }
  function Ud(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), tu(e.return, t, l);
  }
  function Hd(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && ou(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Eu(e, t, l, a, n, i) {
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
  function Bc(e, t, l) {
    var a = t.pendingProps, n = a.revealOrder, i = a.tail;
    a = a.children;
    var s = st.current;
    if (t.flags & 128)
      return Pn(t, s), null;
    var r = (s & 2) !== 0;
    if (r ? (s = s & 1 | 2, t.flags |= 128) : s &= 1, Pn(t, s), n === "backwards" && e !== null ? (Hc(e), Pe(e, t, a, l), Hc(e)) : Pe(e, t, a, l), a = je ? Vn : 0, !r && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Ud(e, l, t);
        else if (e.tag === 19)
          Ud(e, l, t);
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
        l = Hd(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null, Hc(t)), Eu(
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
          if (e = n.alternate, e !== null && ou(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = l, l = n, n = e;
        }
        Eu(
          t,
          !0,
          l,
          null,
          i,
          a
        );
        break;
      case "together":
        Eu(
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
        l = Hd(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null), Eu(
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
  function Bd(e, t, l) {
    var a = t.pendingProps;
    return Gl(t, t.type, a.value), Pe(e, t, a.children, l), t.child;
  }
  function Ol(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), Il |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (pa(
          e,
          t,
          l,
          !1
        ), (l & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, l = Sl(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = Sl(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function Lc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && lu(e)));
  }
  function I0(e, t, l) {
    switch (t.tag) {
      case 3:
        vl(t, t.stateNode.containerInfo), Gl(t, Fe, e.memoizedState.cache), ga();
        break;
      case 27:
      case 5:
        zn(t);
        break;
      case 4:
        vl(t, t.stateNode.containerInfo);
        break;
      case 10:
        Gl(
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
            return kl(t), t.flags |= 128, null;
          a = pa(
            e,
            t,
            l,
            !1
          );
          var n = t.child.childLanes;
          return a || (l & n) !== 0 ? Rd(e, t, l) : (kl(t), e = Ol(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        kl(t);
        break;
      case 19:
        if (t.flags & 128)
          return Bc(
            e,
            t,
            l
          );
        if (n = (e.flags & 128) !== 0, a = (l & t.childLanes) !== 0, a || (pa(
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
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Pn(t, st.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Ad(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        Gl(t, Fe, e.memoizedState.cache);
    }
    return Ol(e, t, l);
  }
  function Ld(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        We = !0;
      else {
        if (!Lc(e, l) && (t.flags & 128) === 0)
          return We = !1, I0(
            e,
            t,
            l
          );
        We = (e.flags & 131072) !== 0;
      }
    else
      We = !1, je && (t.flags & 1048576) !== 0 && vf(t, Vn, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = ja(t.elementType), t.type = e, typeof e == "function")
            Zs(e) ? (a = Ma(e, a), t.tag = 1, t = Dd(
              null,
              t,
              e,
              a,
              l
            )) : (t.tag = 0, t = wc(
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
                t.tag = 11, t = Td(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === q) {
                t.tag = 14, t = Md(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === fe) {
                t.tag = 10, t.type = e, t = Bd(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = ye(e) || e, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return wc(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return a = t.type, n = Ma(
          a,
          t.pendingProps
        ), Dd(
          e,
          t,
          a,
          n,
          l
        );
      case 3:
        e: {
          if (vl(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          a = t.pendingProps;
          var i = t.memoizedState;
          n = i.element, nc(e, t), In(t, a, null, l);
          var s = t.memoizedState;
          if (a = s.cache, Gl(t, Fe, a), a !== i.cache && Is(
            t,
            [Fe],
            l,
            !0
          ), Wn(), a = s.element, i.isDehydrated)
            if (i = {
              element: a,
              isDehydrated: !1,
              cache: s.cache
            }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
              t = _d(
                e,
                t,
                a,
                l
              );
              break e;
            } else if (a !== n) {
              n = Gt(
                Error(o(424)),
                t
              ), Zn(n), t = _d(
                e,
                t,
                a,
                l
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, Ge = Kt(e.firstChild), tt = t, je = !0, Yl = null, Vt = !0, l = Af(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (ga(), a === n) {
              t = Ol(
                e,
                t,
                l
              );
              break e;
            }
            Pe(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return un(e, t), e === null ? (l = rh(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : je || (t.stateNode = Qm(
          t.type,
          t.pendingProps,
          bt.current,
          t
        )) : t.memoizedState = rh(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return zn(t), e === null && je && (a = t.stateNode = ih(
          t.type,
          t.pendingProps,
          bt.current
        ), tt = t, Vt = !0, n = Ge, la(t.type) ? (Rr = n, Ge = Kt(a.firstChild)) : Ge = n), Pe(
          e,
          t,
          t.pendingProps.children,
          l
        ), un(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && je && ((n = a = Ge) && (a = Kg(
          a,
          t.type,
          t.pendingProps,
          Vt
        ), a !== null ? (t.stateNode = a, tt = t, Ge = Kt(a.firstChild), Vt = !1, n = !0) : n = !1), n || ql(t)), zn(t), n = t.type, i = t.pendingProps, s = e !== null ? e.memoizedProps : null, a = i.children, Tr(n, i) ? a = null : s !== null && Tr(n, s) && (t.flags |= 32), t.memoizedState !== null && (n = dc(
          e,
          t,
          G0,
          null,
          null,
          l
        ), En._currentValue = n), un(e, t), Pe(e, t, a, l), t.child;
      case 6:
        return e === null && je && ((e = l = Ge) && (l = kg(
          l,
          t.pendingProps,
          Vt
        ), l !== null ? (t.stateNode = l, tt = t, Ge = null, e = !0) : e = !1), e || ql(t)), null;
      case 13:
        return Rd(e, t, l);
      case 4:
        return vl(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Ea(
          t,
          null,
          a,
          l
        ) : Pe(e, t, a, l), t.child;
      case 11:
        return Td(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return a = t.pendingProps, un(e, t), Pe(e, t, a, l), t.child;
      case 8:
        return Pe(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return Pe(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return Bd(e, t, l);
      case 9:
        return n = t.type._context, a = t.pendingProps.children, ba(t), n = it(n), a = a(n), t.flags |= 1, Pe(e, t, a, l), t.child;
      case 14:
        return Md(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return Od(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return Bc(e, t, l);
      case 31:
        return $0(e, t, l);
      case 22:
        return Ad(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return ba(t), a = it(Fe), e === null ? (n = tc(), n === null && (n = qe, i = Ps(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), t.memoizedState = { parent: a, cache: n }, ac(t), Gl(t, Fe, n)) : ((e.lanes & l) !== 0 && (nc(e, t), In(t, null, null, l), Wn()), n = e.memoizedState, i = t.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), Gl(t, Fe, a)) : (a = i.cache, Gl(t, Fe, a), a !== n.cache && Is(
          t,
          [Fe],
          l,
          !0
        ))), Pe(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : je && Pi(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : un(e, t), Pe(e, t, a.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function Al(e) {
    e.flags |= 4;
  }
  function Yc(e, t, l, a, n) {
    var i;
    if ((i = (e.mode & 32) !== 0) && (i = l === null ? mh(t, a) : mh(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), i) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (bm()) e.flags |= 8192;
        else
          throw Na = uu, lc;
    } else e.flags &= -16777217;
  }
  function Yd(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !hh(t))
      if (bm()) e.flags |= 8192;
      else
        throw Na = uu, lc;
  }
  function Tu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? fo() : 536870912, e.lanes |= t, fn |= t);
  }
  function ni(e, t) {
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
  function Qe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, a = 0;
    if (t)
      for (var n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= a, e.childLanes = l, t;
  }
  function P0(e, t, l) {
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
        return Qe(t), null;
      case 1:
        return Qe(t), null;
      case 3:
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), El(Fe), Rl(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (Ia(t) ? Al(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, $s())), Qe(t), null;
      case 26:
        var n = t.type, i = t.memoizedState;
        return e === null ? (Al(t), i !== null ? (Qe(t), Yd(t, i)) : (Qe(t), Yc(
          t,
          n,
          null,
          a,
          l
        ))) : i ? i !== e.memoizedState ? (Al(t), Qe(t), Yd(t, i)) : (Qe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Al(t), Qe(t), Yc(
          t,
          n,
          e,
          a,
          l
        )), null;
      case 27:
        if (Ua(t), l = bt.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Al(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Qe(t), t.subtreeFlags &= -33554433, null;
          }
          e = mt.current, Ia(t) ? yf(t) : (e = ih(n, a, l), t.stateNode = e, Al(t));
        }
        return Qe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Ua(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Al(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Qe(t), t.subtreeFlags &= -33554433, null;
          }
          if (i = mt.current, Ia(t))
            yf(t);
          else {
            var s = vi(
              bt.current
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
            i[nt] = t, i[xt] = a;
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
            e: switch (rt(i, n, a), n) {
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
            a && Al(t);
          }
        }
        return Qe(t), t.subtreeFlags &= -33554433, Yc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Al(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = bt.current, Ia(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, n = tt, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            e[nt] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Lm(e.nodeValue, l)), e || ql(t, !0);
          } else
            e = vi(e).createTextNode(
              a
            ), e[nt] = t, t.stateNode = e;
        }
        return Qe(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Ia(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[nt] = t;
            } else
              ga(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), e = !1;
          } else
            l = $s(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Dt(t), t) : (Dt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Qe(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = Ia(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(o(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[nt] = t;
            } else
              ga(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), n = !1;
          } else
            n = $s(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (Dt(t), t) : (Dt(t), null);
        }
        return Dt(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== n && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), Tu(t, t.updateQueue), Qe(t), null);
      case 4:
        return Rl(), e === null && xr(t.stateNode.containerInfo), t.flags |= 67108864, Qe(t), null;
      case 10:
        return El(t.type), Qe(t), null;
      case 19:
        if (oc(t), a = t.memoizedState, a === null) return Qe(t), null;
        if (n = (t.flags & 128) !== 0, i = a.rendering, i === null)
          if (n) ni(a, !1);
          else {
            if (ke !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (i = ou(e), i !== null) {
                  for (t.flags |= 128, ni(a, !1), e = i.updateQueue, t.updateQueue = e, Tu(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    df(l, e), l = l.sibling;
                  return Pn(
                    t,
                    st.current & 1 | 2
                  ), je && jl(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Ot() > Bu && (t.flags |= 128, n = !0, ni(a, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = ou(i), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, Tu(t, e), ni(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !i.alternate && !je)
                return Qe(t), null;
            } else
              2 * Ot() - a.renderingStartTime > Bu && l !== 536870912 && (t.flags |= 128, n = !0, ni(a, !1), t.lanes = 4194304);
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Ot(), e.sibling = null, i = st.current, i = n ? i & 1 | 2 : i & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || je ? Pn(t, i) : (l = i, we(ut, t), we(st, l), dt === null && (dt = t)), je && jl(t, a.treeForkCount), e;
        }
        return Qe(t), null;
      case 22:
      case 23:
        return Dt(t), cc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Qe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Qe(t), l = t.updateQueue, l !== null && Tu(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && Ze(Sa), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), El(Fe), Qe(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Qe(t), null;
    }
    throw Error(o(156, t.tag));
  }
  function eg(e, t) {
    switch (Js(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return El(Fe), Rl(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Ua(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Dt(t), t.alternate === null)
            throw Error(o(340));
          ga();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Dt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          ga();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return oc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Rl(), null;
      case 10:
        return El(t.type), null;
      case 22:
      case 23:
        return Dt(t), cc(), e !== null && Ze(Sa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return El(Fe), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function qd(e, t) {
    switch (Js(t), t.tag) {
      case 3:
        El(Fe), Rl();
        break;
      case 26:
      case 27:
      case 5:
        Ua(t);
        break;
      case 4:
        Rl();
        break;
      case 31:
        t.memoizedState !== null && Dt(t);
        break;
      case 13:
        Dt(t);
        break;
      case 19:
        oc(t);
        break;
      case 10:
        El(t.type);
        break;
      case 22:
      case 23:
        Dt(t), cc(), e !== null && Ze(Sa);
        break;
      case 24:
        El(Fe);
    }
  }
  function ii(e, t) {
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
    } catch (r) {
      Be(t, t.return, r);
    }
  }
  function Fl(e, t, l) {
    try {
      var a = t.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        a = i;
        do {
          if ((a.tag & e) === e) {
            var s = a.inst, r = s.destroy;
            if (r !== void 0) {
              s.destroy = void 0, n = t;
              var d = l, j = r;
              try {
                j();
              } catch (T) {
                Be(
                  n,
                  d,
                  T
                );
              }
            }
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (T) {
      Be(t, t.return, T);
    }
  }
  function Gd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Cf(t, l);
      } catch (a) {
        Be(e, e.return, a);
      }
    }
  }
  function Qd(e, t, l) {
    l.props = Ma(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Be(e, t, a);
    }
  }
  function nl(e, t) {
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
            var n = e.stateNode, i = bl(e.memoizedProps, n);
            (n.ref === null || n.ref.name !== i) && (n.ref = Fm(i)), a = n.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var s = new Bt(e);
              b(
                e.child,
                !1,
                Vg,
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
    } catch (r) {
      Be(e, t, r);
    }
  }
  function ct(e, t) {
    var l = e.ref, a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Be(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Be(e, t, n);
        }
      else l.current = null;
  }
  function Mu(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        th(
          e.stateNode,
          t[l]
        );
  }
  function Xd(e) {
    for (var t = e.return; t !== null && (Gc(t) && th(e.stateNode, t.stateNode), !qc(t)); )
      t = t.return;
  }
  function ui(e) {
    for (var t = e.return; t !== null && (Gc(t) && Zg(e.stateNode, t.stateNode), !qc(t)); )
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
      Be(e, e.return, n);
    }
  }
  function Xc(e, t, l) {
    try {
      var a = e.stateNode;
      Mg(a, e.type, l, t), a[xt] = t;
    } catch (n) {
      Be(e, e.return, n);
    }
  }
  function Vd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && la(e.type) || e.tag === 4;
  }
  function Vc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Vd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && la(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Zc(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(n), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = tl)), Mu(e, a), _e = !0;
    else if (n !== 4 && (n === 27 && (Mu(e, a), a = null, la(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
      for (Zc(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        Zc(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function Ou(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? l.insertBefore(n, t) : l.appendChild(n), Mu(e, a), _e = !0;
    else if (n !== 4 && (n === 27 && (Mu(e, a), a = null, la(e.type) && (l = e.stateNode)), e = e.child, e !== null))
      for (Ou(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        Ou(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function Zd(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      rt(t, a, l), t[nt] = e, t[xt] = l;
    } catch (i) {
      Be(e, e.return, i);
    }
  }
  var Au = !1, _t = null;
  function Kd(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Au = !0);
  }
  var il = null;
  function kd() {
    var e = il;
    return il = null, e;
  }
  var jt = 0;
  function sn(e, t, l, a, n) {
    return jt = 0, Jd(
      e.child,
      t,
      l,
      a,
      n
    );
  }
  function Jd(e, t, l, a, n) {
    for (var i = !1; e !== null; ) {
      if (e.tag === 5) {
        var s = e.stateNode;
        if (a !== null) {
          var r = Ar(s);
          a.push(r), r.view && (i = !0);
        } else
          i || Ar(s).view && (i = !0);
        Au = !0, km(
          s,
          jt === 0 ? t : t + "_" + jt,
          l
        ), jt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || Jd(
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
  function ul(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Jm(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || ul(
        e.child,
        t
      )), e = e.sibling;
  }
  function zu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (zu(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(o(544));
          var l = t.name;
          t = xl(t.default, t.share), t !== "none" && (sn(
            e,
            l,
            t,
            null,
            !1
          ) || ul(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Kc(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, a = e.memoizedProps, n = bl(a, l), i = xl(
        a.default,
        l.paired ? a.share : a.enter
      );
      i !== "none" ? sn(e, n, i, null, !1) ? (zu(e), l.paired || t || vn(e, a.onEnter)) : ul(e.child, !1) : zu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Kc(e, t), e = e.sibling;
    else zu(e);
  }
  function kc(e) {
    if (_t !== null && _t.size !== 0) {
      var t = _t;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = t.get(a);
                if (n !== void 0) {
                  var i = xl(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (sn(
                    e,
                    a,
                    i,
                    null,
                    !1
                  ) ? (i = e.stateNode, n.paired = i, i.paired = n, vn(e, l.onShare)) : ul(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            kc(e);
          }
          e = e.sibling;
        }
    }
  }
  function Jc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = bl(t, e.stateNode), a = _t !== null ? _t.get(l) : void 0, n = xl(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      n !== "none" && (sn(e, l, n, null, !1) ? a !== void 0 ? (n = e.stateNode, a.paired = n, n.paired = a, _t.delete(l), vn(e, t.onShare)) : vn(e, t.onExit) : ul(e.child, !1)), _t !== null && kc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Jc(e), e = e.sibling;
    else
      _t !== null && kc(e);
  }
  function Fd(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = bl(t, e.stateNode);
        t = xl(t.default, t.update), e.flags &= -5, t !== "none" && sn(
          e,
          l,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Fd(e);
      e = e.sibling;
    }
  }
  function Fc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, ul(e.child, !1));
          }
          Fc(e);
        }
        e = e.sibling;
      }
  }
  function Cu(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, ul(e.child, !1), Fc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Cu(e), e = e.sibling;
    else Fc(e);
  }
  function $d(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? ul(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && $d(e), e = e.sibling;
  }
  function $c(e, t, l, a, n, i, s) {
    for (var r = !1; t !== null; ) {
      if (t.tag === 5) {
        var d = t.stateNode;
        if (i !== null && jt < i.length) {
          var j = i[jt], T = Ar(d);
          (j.view || T.view) && (r = !0);
          var D;
          if (D = (e.flags & 4) === 0)
            if (T.clip) D = !0;
            else {
              D = j.rect;
              var x = T.rect;
              D = D.y !== x.y || D.x !== x.x || D.height !== x.height || D.width !== x.width;
            }
          D && (e.flags |= 4), T.abs ? T = !j.abs : (j = j.rect, T = T.rect, T = j.height !== T.height || j.width !== T.width), T && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && km(
          d,
          jt === 0 ? l : l + "_" + jt,
          n
        ), r && (e.flags & 4) !== 0 || (il === null && (il = []), il.push(
          d,
          jt === 0 ? a : a + "_" + jt,
          t.memoizedProps
        )), jt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && s ? e.flags |= t.flags & 32 : $c(
        e,
        t.child,
        l,
        a,
        n,
        i,
        s
      ) && (r = !0));
      t = t.sibling;
    }
    return r;
  }
  function Wd(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, a = e.stateNode, n = bl(l, a), i = xl(l.default, l.update), s;
        s = e.memoizedState, e.memoizedState = null, a = e;
        var r = e.child;
        jt = 0, n = $c(
          a,
          r,
          n,
          n,
          i,
          s,
          !1
        ), (e.flags & 4) !== 0 && n && vn(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Wd(e);
      e = e.sibling;
    }
  }
  var lt = !1, Ue = !1, sl = !1, Wc = !1, Id = typeof WeakSet == "function" ? WeakSet : Set, at = null, cl = !1, si = !1, wu = !1, Ic = !1;
  function tg(e, t, l) {
    if (e = e.containerInfo, Nr = Tn, e = tf(e), Ls(e)) {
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
            var r = 0, d = -1, j = -1, T = 0, D = 0, x = e, E = null;
            t: for (; ; ) {
              for (var K; x !== a || i !== 0 && x.nodeType !== 3 || (d = r + i), x !== s || n !== 0 && x.nodeType !== 3 || (j = r + n), x.nodeType === 3 && (r += x.nodeValue.length), (K = x.firstChild) !== null; )
                E = x, x = K;
              for (; ; ) {
                if (x === e) break t;
                if (E === a && ++T === i && (d = r), E === s && ++D === n && (j = r), (K = x.nextSibling) !== null) break;
                x = E, E = x.parentNode;
              }
              x = K;
            }
            a = d === -1 || j === -1 ? null : { start: d, end: j };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Er = { focusedElem: e, selectionRange: a }, Tn = !1, l = (l & 335544064) === l, at = t, t = l ? 9270 : 1024; at !== null; ) {
      if (e = at, l && (a = e.deletions, a !== null))
        for (i = 0; i < a.length; i++)
          l && Jc(a[i]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && Kd(e), Du(l);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Jc(a), Du(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Kd(e), Du(l);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, at = a) : (l && Fd(e), Du(l));
      }
    }
    _t = null;
  }
  function Du(e) {
    for (; at !== null; ) {
      var t = at, l = e, a = t.alternate, n = t.flags;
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
              var s = Ma(
                t.type,
                n
              );
              l = i.getSnapshotBeforeUpdate(
                s,
                a
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (r) {
              Be(t, t.return, r);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, l = a.nodeType, l === 9)
              wr(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  wr(a);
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
          l && a !== null && (l = bl(
            a.memoizedProps,
            a.stateNode
          ), n = t.memoizedProps, n = xl(n.default, n.update), n !== "none" && sn(
            a,
            l,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(o(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, at = a;
        break;
      }
      at = t.return;
    }
  }
  function Pd(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        rl(e, l), a & 4 && ii(5, l);
        break;
      case 1:
        if (rl(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (s) {
              Be(l, l.return, s);
            }
          else {
            var n = Ma(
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
              Be(
                l,
                l.return,
                s
              );
            }
          }
        a & 64 && Gd(l), a & 512 && nl(l, l.return);
        break;
      case 3:
        if (rl(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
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
            Cf(e, t);
          } catch (s) {
            Be(l, l.return, s);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Zd(l);
      case 26:
      case 5:
        rl(e, l), t === null && a & 4 && Qc(l), a & 512 && nl(l, l.return);
        break;
      case 12:
        rl(e, l);
        break;
      case 31:
        rl(e, l), a & 4 && am(e, l);
        break;
      case 13:
        rl(e, l), a & 4 && nm(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = mg.bind(
          null,
          l
        ), Jg(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || lt, !a) {
          var i = t !== null && t.memoizedState !== null || Ue;
          t = lt, n = Ue, lt = a, (Ue = i) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), It(
            e,
            l,
            a
          )) : rl(e, l), lt = t, Ue = n;
        }
        break;
      case 30:
        rl(e, l), a & 512 && nl(l, l.return);
        break;
      case 7:
        a & 512 && nl(l, l.return);
      default:
        rl(e, l);
    }
  }
  function Pc(e, t) {
    for (e = e.child; e !== null; )
      em(e, t), e = e.sibling;
  }
  function em(e, t) {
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
        } catch (d) {
          Be(e, e.return, d);
        }
        er(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, _e = !0;
        } catch (d) {
          Be(e, e.return, d);
        }
        break;
      case 18:
        try {
          var r = e.stateNode;
          t ? Km(r, !0) : Km(e.stateNode, !1);
        } catch (d) {
          Be(e, e.return, d);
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
              em(l, a);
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
  function tm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, tm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Bi(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Xe = null, Nt = !1;
  function $t(e, t, l) {
    for (l = l.child; l !== null; )
      lm(e, t, l), l = l.sibling;
  }
  function lm(e, t, l) {
    if (At && typeof At.onCommitFiberUnmount == "function")
      try {
        At.onCommitFiberUnmount(Cn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Ue || ct(l, t), $t(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Ue && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Ue || ct(l, t), ui(l);
        var a = Xe, n = Nt;
        la(l.type) && (Xe = l.stateNode, Nt = !1), $t(
          e,
          t,
          l
        ), uh(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Xe = a, Nt = n;
        break;
      case 5:
        Ue || ct(l, t), ui(l);
      case 6:
        if (l.tag === 6 && ui(l), a = Xe, n = Nt, Xe = null, $t(
          e,
          t,
          l
        ), Xe = a, Nt = n, Xe !== null)
          if (Nt)
            try {
              (Xe.nodeType === 9 ? Xe.body : Xe.nodeName === "HTML" ? Xe.ownerDocument.body : Xe).removeChild(l.stateNode), _e = !0;
            } catch (i) {
              Be(
                l,
                t,
                i
              );
            }
          else
            try {
              Xe.removeChild(l.stateNode), _e = !0;
            } catch (i) {
              Be(
                l,
                t,
                i
              );
            }
        break;
      case 18:
        Xe !== null && (Nt ? (e = Xe, Zm(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Mn(e)) : Zm(Xe, l.stateNode));
        break;
      case 4:
        a = Xe, n = Nt, Xe = l.stateNode.containerInfo, Nt = !0, $t(
          e,
          t,
          l
        ), Xe = a, Nt = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Fl(2, l, t), Ue || Fl(4, l, t), $t(
          e,
          t,
          l
        );
        break;
      case 1:
        Ue || (ct(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && Qd(
          l,
          t,
          a
        )), $t(
          e,
          t,
          l
        );
        break;
      case 21:
        $t(
          e,
          t,
          l
        );
        break;
      case 22:
        Ue = (a = Ue) || l.memoizedState !== null, $t(
          e,
          t,
          l
        ), Ue = a;
        break;
      case 30:
        ct(l, t), $t(
          e,
          t,
          l
        );
        break;
      case 7:
        Ue || ct(l, t), $t(
          e,
          t,
          l
        );
        break;
      default:
        $t(
          e,
          t,
          l
        );
    }
  }
  function am(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Mn(e);
      } catch (l) {
        Be(t, t.return, l);
      }
    }
  }
  function nm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Mn(e);
      } catch (l) {
        Be(t, t.return, l);
      }
  }
  function lg(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Id()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Id()), t;
      default:
        throw Error(o(435, e.tag));
    }
  }
  function _u(e, t) {
    var l = lg(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = hg.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function gt(e, t, l) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n], s = e, r = t, d = r;
        e: for (; d !== null; ) {
          switch (d.tag) {
            case 27:
              if (la(d.type)) {
                Xe = d.stateNode, Nt = !1;
                break e;
              }
              break;
            case 5:
              Xe = d.stateNode, Nt = !1;
              break e;
            case 3:
            case 4:
              Xe = d.stateNode.containerInfo, Nt = !0;
              break e;
          }
          d = d.return;
        }
        if (Xe === null) throw Error(o(160));
        lm(s, r, i), Xe = null, Nt = !1, s = i.alternate, s !== null && (s.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        im(t, e, l), t = t.sibling;
  }
  var Wt = null;
  function im(e, t, l) {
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
        gt(t, e, l), yt(e), n & 4 && (Fl(3, e, e.return), ii(3, e), Fl(5, e, e.return));
        break;
      case 1:
        gt(t, e, l), yt(e), n & 512 && (Ue || a === null || ct(a, a.return)), n & 64 && lt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (i = Wt, gt(t, e, l), yt(e), n & 512 && (Ue || a === null || ct(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null)
                if (lt)
                  e.stateNode = Qm(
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
                        a = n.getElementsByTagName("title")[0], (!a || a[_n] || a[nt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(t), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), rt(a, t, l), a[nt] = e, et(a), t = a;
                        break e;
                      case "link":
                        if (i = dh(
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
                        a = n.createElement(t), rt(a, t, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (i = dh(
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
                        a = n.createElement(t), rt(a, t, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(o(468, t));
                    }
                    a[nt] = e, et(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                lt || Lr(i, e.type, e.stateNode);
            else
              e.stateNode = fh(
                i,
                l,
                e.memoizedProps
              );
          else
            n !== l ? (n === null ? (t = a.stateNode, t === null || Ue || t.parentNode.removeChild(t)) : n.count--, l === null ? lt || Lr(i, e.type, e.stateNode) : fh(i, l, e.memoizedProps)) : l === null && e.stateNode !== null && Xc(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        gt(t, e, l), yt(e), n & 512 && (Ue || a === null || ct(a, a.return)), a !== null && n & 4 && Xc(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (i = sl, sl = !1, gt(t, e, l), sl = i, yt(e), n & 512 && (Ue || a === null || ct(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Qa(t, ""), _e = !0;
          } catch (T) {
            Be(e, e.return, T);
          }
        }
        n & 4 && e.stateNode != null && (t = e.memoizedProps, Xc(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), n & 1024 && (Wc = !0);
        break;
      case 6:
        if (gt(t, e, l), yt(e), n & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, _e = !0;
          } catch (T) {
            Be(e, e.return, T);
          }
        }
        break;
      case 3:
        if (_e = !1, Ju = null, i = Wt, Wt = gi(t.containerInfo), gt(t, e, l), Wt = i, yt(e), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Mn(t.containerInfo);
          } catch (T) {
            Be(e, e.return, T);
          }
        Wc && (Wc = !1, um(e)), _e = !1;
        break;
      case 4:
        n = sl, sl = lt, a = To(), i = Wt, Wt = gi(
          e.stateNode.containerInfo
        ), gt(t, e, l), yt(e), Wt = i, _e && si && (wu = !0), _e = a, sl = n;
        break;
      case 12:
        gt(t, e, l), yt(e);
        break;
      case 31:
        gt(t, e, l), yt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, _u(e, t)));
        break;
      case 13:
        gt(t, e, l), yt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Hu = Ot()), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, _u(e, t)));
        break;
      case 22:
        i = e.memoizedState !== null, s = a !== null && a.memoizedState !== null;
        var r = lt, d = Ue, j = sl;
        lt = r || i, sl = j || i, Ue = d || s, gt(t, e, l), Ue = d, sl = j, lt = r, yt(e), n & 8192 && (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, !i || a === null || s || lt || Ue || (t = s || Ue, l = lt, a = Ue, lt = i || lt, Ue = t, $l(e, 2), lt = l, Ue = a), !i && sl || Pc(e, i)), n & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, _u(e, l))));
        break;
      case 19:
        gt(t, e, l), yt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, _u(e, t)));
        break;
      case 30:
        n & 512 && (Ue || a === null || ct(a, a.return)), n = To(), i = si, s = (l & 335544064) === l, r = e.memoizedProps, si = s && xl(
          r.default,
          r.update
        ) !== "none", gt(t, e, l), yt(e), s && a !== null && _e && (e.flags |= 4), si = i, _e = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Ue || a === null || ct(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        gt(t, e, l), yt(e);
    }
  }
  function yt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if (Vd(a)) {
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
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var r = l.stateNode, d = Vc(e);
            Ou(
              e,
              d,
              r,
              s
            );
            break;
          case 5:
            var j = l.stateNode;
            l.flags & 32 && (Qa(j, ""), l.flags &= -33);
            var T = Vc(e);
            Ou(
              e,
              T,
              j,
              s
            );
            break;
          case 3:
          case 4:
            var D = l.stateNode.containerInfo, x = Vc(e);
            Zc(
              e,
              x,
              D,
              s
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (E) {
        Be(e, e.return, E);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function um(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        um(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Tn = !0, t.reset(), Tn = !1), e = e.sibling;
      }
  }
  function cn(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        sm(t, e), t = t.sibling;
    else Wd(t);
  }
  function sm(e, t) {
    var l = e.alternate;
    if (l === null) Kc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Ic = cl = !1, kd(), cn(t, e), !cl && !wu) {
            if (e = il, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                l = e[a];
                var n = e[a + 1];
                Jm(l, e[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
          il = null;
          break;
        case 5:
          cn(t, e);
          break;
        case 4:
          a = cl, cl = !1, cn(t, e), cl && (wu = !0), cl = a;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? Kc(e, !1) : cn(t, e));
          break;
        case 30:
          a = cl, n = kd(), cl = !1, cn(t, e), cl && (e.flags |= 4);
          var i = e.memoizedProps, s = e.stateNode;
          t = bl(i, s), s = bl(l.memoizedProps, s);
          var r = xl(i.default, i.update);
          r === "none" ? t = !1 : (i = l.memoizedState, l.memoizedState = null, l = e.child, jt = 0, t = $c(
            e,
            l,
            t,
            s,
            r,
            i,
            !0
          ), jt !== (i === null ? 0 : i.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (vn(
            e,
            e.memoizedProps.onUpdate
          ), il = n) : n !== null && (n.push.apply(n, il), il = n), cl = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          cn(t, e);
      }
  }
  function rl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Pd(e, t.alternate, t), t = t.sibling;
  }
  function $l(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, a = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Fl(4, l, l.return), $l(
            l,
            a
          );
          break;
        case 1:
          ct(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Qd(
            l,
            l.return,
            n
          ), $l(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && uh(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          ct(l, l.return), l.tag !== 5 && l.tag !== 27 || ui(l), $l(
            l,
            a
          );
          break;
        case 6:
          ui(l);
          break;
        case 26:
          ct(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || Ue || n.parentNode.removeChild(n), $l(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && $l(
            l,
            a
          );
          break;
        case 30:
          ct(l, l.return), $l(
            l,
            a
          );
          break;
        case 7:
          ct(l, l.return);
        default:
          $l(
            l,
            a
          );
      }
      e = e.sibling;
    }
  }
  function It(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var a = t.alternate, n = e, i = t, s = i.flags, r = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          It(
            n,
            i,
            l
          ), ii(4, i);
          break;
        case 1:
          if (It(
            n,
            i,
            l
          ), a = i, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (T) {
              Be(a, a.return, T);
            }
          if (a = i, n = a.updateQueue, n !== null) {
            var d = a.stateNode;
            try {
              var j = n.shared.hiddenCallbacks;
              if (j !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < j.length; n++)
                  zf(j[n], d);
            } catch (T) {
              Be(a, a.return, T);
            }
          }
          r && s & 64 && Gd(i), nl(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Zd(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Xd(i), It(
            n,
            i,
            l
          ), r && a === null && s & 4 && Qc(i), nl(i, i.return);
          break;
        case 6:
          Xd(i);
          break;
        case 26:
          d = i.stateNode, i.memoizedState !== null || d === null || lt || Lr(
            gi(d.ownerDocument),
            i.type,
            d
          ), It(
            n,
            i,
            l
          ), r && a === null && s & 4 && Qc(i), nl(i, i.return);
          break;
        case 12:
          It(
            n,
            i,
            l
          );
          break;
        case 31:
          It(
            n,
            i,
            l
          ), r && s & 4 && am(n, i);
          break;
        case 13:
          It(
            n,
            i,
            l
          ), r && s & 4 && nm(n, i);
          break;
        case 22:
          i.memoizedState === null && It(
            n,
            i,
            l
          ), nl(i, i.return);
          break;
        case 30:
          It(
            n,
            i,
            l
          ), nl(i, i.return);
          break;
        case 7:
          nl(i, i.return);
        default:
          It(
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
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && Kn(l));
  }
  function lr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Kn(e));
  }
  function Zt(e, t, l, a) {
    var n = (l & 335544064) === l;
    if (t.subtreeFlags & (n ? 10262 : 10256))
      for (t = t.child; t !== null; )
        cm(
          e,
          t,
          l,
          a
        ), t = t.sibling;
    else n && $d(t);
  }
  function cm(e, t, l, a) {
    var n = (l & 335544064) === l;
    n && t.alternate === null && t.return !== null && t.return.alternate !== null && Cu(t);
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Zt(
          e,
          t,
          l,
          a
        ), i & 2048 && ii(9, t);
        break;
      case 1:
        Zt(
          e,
          t,
          l,
          a
        );
        break;
      case 3:
        Zt(
          e,
          t,
          l,
          a
        ), n && Ic && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), i & 2048 && (i = null, t.alternate !== null && (i = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== i && (t.refCount++, i != null && Kn(i)));
        break;
      case 12:
        if (i & 2048) {
          Zt(
            e,
            t,
            l,
            a
          ), i = t.stateNode;
          try {
            var s = t.memoizedProps, r = s.id, d = s.onPostCommit;
            typeof d == "function" && d(
              r,
              t.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (j) {
            Be(t, t.return, j);
          }
        } else
          Zt(
            e,
            t,
            l,
            a
          );
        break;
      case 31:
        Zt(
          e,
          t,
          l,
          a
        );
        break;
      case 13:
        Zt(
          e,
          t,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        s = t.stateNode, r = t.alternate, t.memoizedState !== null ? (n && r !== null && r.memoizedState === null && Cu(r), s._visibility & 2 ? Zt(
          e,
          t,
          l,
          a
        ) : ci(
          e,
          t
        )) : (n && r !== null && r.memoizedState !== null && Cu(t), s._visibility & 2 ? Zt(
          e,
          t,
          l,
          a
        ) : (s._visibility |= 2, rn(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && tr(r, t);
        break;
      case 24:
        Zt(
          e,
          t,
          l,
          a
        ), i & 2048 && lr(t.alternate, t);
        break;
      case 30:
        n && (i = t.alternate, i !== null && (ul(i.child, !0), ul(t.child, !0))), Zt(
          e,
          t,
          l,
          a
        );
        break;
      default:
        Zt(
          e,
          t,
          l,
          a
        );
    }
  }
  function rn(e, t, l, a, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var i = e, s = t, r = l, d = a, j = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          rn(
            i,
            s,
            r,
            d,
            n
          ), ii(8, s);
          break;
        case 23:
          break;
        case 22:
          var T = s.stateNode;
          s.memoizedState !== null ? T._visibility & 2 ? rn(
            i,
            s,
            r,
            d,
            n
          ) : ci(
            i,
            s
          ) : (T._visibility |= 2, rn(
            i,
            s,
            r,
            d,
            n
          )), n && j & 2048 && tr(
            s.alternate,
            s
          );
          break;
        case 24:
          rn(
            i,
            s,
            r,
            d,
            n
          ), n && j & 2048 && lr(s.alternate, s);
          break;
        default:
          rn(
            i,
            s,
            r,
            d,
            n
          );
      }
      t = t.sibling;
    }
  }
  function ci(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, n = a.flags;
        switch (a.tag) {
          case 22:
            ci(l, a), n & 2048 && tr(
              a.alternate,
              a
            );
            break;
          case 24:
            ci(l, a), n & 2048 && lr(a.alternate, a);
            break;
          default:
            ci(l, a);
        }
        t = t.sibling;
      }
  }
  var Oa = 8192;
  function Aa(e, t, l) {
    if (e.subtreeFlags & Oa)
      for (e = e.child; e !== null; )
        rm(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function rm(e, t, l) {
    switch (e.tag) {
      case 26:
        Aa(
          e,
          t,
          l
        ), e.flags & Oa && (e.memoizedState !== null ? cy(
          l,
          Wt,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && gh(l, e)));
        break;
      case 5:
        Aa(
          e,
          t,
          l
        ), e.flags & Oa && (e = e.stateNode, (t & 335544128) === t && gh(l, e));
        break;
      case 3:
      case 4:
        var a = Wt;
        Wt = gi(e.stateNode.containerInfo), Aa(
          e,
          t,
          l
        ), Wt = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Oa, Oa = 16777216, Aa(
          e,
          t,
          l
        ), Oa = a) : Aa(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & Oa) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var n = e.stateNode;
          n.paired = null, _t === null && (_t = /* @__PURE__ */ new Map()), _t.set(a, n);
        }
        Aa(
          e,
          t,
          l
        );
        break;
      default:
        Aa(
          e,
          t,
          l
        );
    }
  }
  function om(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function ri(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          at = a, dm(
            a,
            e
          );
        }
      om(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        fm(e), e = e.sibling;
  }
  function fm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ri(e), e.flags & 2048 && Fl(9, e, e.return);
        break;
      case 3:
        ri(e);
        break;
      case 12:
        ri(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Ru(e)) : ri(e);
        break;
      default:
        ri(e);
    }
  }
  function Ru(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          at = a, dm(
            a,
            e
          );
        }
      om(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Fl(8, t, t.return), Ru(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, Ru(t));
          break;
        default:
          Ru(t);
      }
      e = e.sibling;
    }
  }
  function dm(e, t) {
    for (; at !== null; ) {
      var l = at;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Fl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Kn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, at = a;
      else
        e: for (l = e; at !== null; ) {
          a = at;
          var n = a.sibling, i = a.return;
          if (tm(a), a === l) {
            at = null;
            break e;
          }
          if (n !== null) {
            n.return = i, at = n;
            break e;
          }
          at = i;
        }
    }
  }
  var ag = {
    getCacheForType: function(e) {
      var t = it(Fe), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return it(Fe).controller.signal;
    }
  }, ng = typeof WeakMap == "function" ? WeakMap : Map, Re = 0, qe = null, Te = null, Oe = 0, He = 0, Rt = null, Wl = !1, on = !1, ar = !1, zl = 0, ke = 0, Il = 0, za = 0, Uu = 0, Ut = 0, fn = 0, oi = null, Et = null, nr = !1, Hu = 0, mm = 0, Bu = 1 / 0, Lu = null, Pl = null, Ve = 0, Pt = null, Ca = null, ol = 0, ir = 0, ur = null, hm = null, dn = null, mn = null, hn = null, fi = 0, Yu = null;
  function Ht() {
    return (Re & 2) !== 0 && Oe !== 0 ? Oe & -Oe : ue.T !== null ? gr() : go();
  }
  function vm() {
    if (Ut === 0)
      if ((Oe & 536870912) === 0 || je) {
        var e = _i;
        _i <<= 1, (_i & 3932160) === 0 && (_i = 262144), Ut = e;
      } else Ut = 536870912;
    return e = ut.current, e !== null && (e.flags |= 32), Ut;
  }
  function vn(e, t) {
    if (t != null) {
      var l = e.stateNode, a = l.ref;
      a === null && (a = l.ref = Fm(
        bl(e.memoizedProps, l)
      )), mn === null && (mn = []), mn.push(t.bind(null, a));
    }
  }
  function Tt(e, t, l) {
    (e === qe && (He === 2 || He === 9) || e.cancelPendingCommit !== null) && (gn(e, 0), ea(
      e,
      Oe,
      Ut,
      !1
    )), Dn(e, l), ((Re & 2) === 0 || e !== qe) && (e === qe && ((Re & 2) === 0 && (za |= l), ke === 4 && ea(
      e,
      Oe,
      Ut,
      !1
    )), fl(e));
  }
  function gm(e, t, l) {
    if ((Re & 6) !== 0) throw Error(o(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || wn(e, t), n = a ? sg(e, t) : cr(e, t, !0), i = a;
    do {
      if (n === 0) {
        on && !a && ea(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, i && !ig(l)) {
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
              var r = e;
              n = oi;
              var d = r.current.memoizedState.isDehydrated;
              if (d && (gn(r, s).flags |= 256), s = cr(
                r,
                s,
                !1
              ), s !== 2 && s !== 6) {
                if (ar && !d) {
                  r.errorRecoveryDisabledLanes |= i, za |= i, n = 4;
                  break e;
                }
                i = Et, Et = n, i !== null && (Et === null ? Et = i : Et.push.apply(
                  Et,
                  i
                ));
              }
              n = s;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          gn(e, 0), ea(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, i = n, i) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              ea(
                a,
                t,
                Ut,
                !Wl
              );
              break e;
            case 2:
              Et = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (n = Hu + 300 - Ot(), 10 < n)) {
            if (ea(
              a,
              t,
              Ut,
              !Wl
            ), Ui(a, 0, !0) !== 0) break e;
            ol = t, a.timeoutHandle = Or(
              ym.bind(
                null,
                a,
                l,
                Et,
                Lu,
                nr,
                t,
                Ut,
                za,
                fn,
                Wl,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          ym(
            a,
            l,
            Et,
            Lu,
            nr,
            t,
            Ut,
            za,
            fn,
            Wl,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    fl(e);
  }
  function ym(e, t, l, a, n, i, s, r, d, j, T, D, x, E) {
    e.timeoutHandle = -1;
    var K = t.subtreeFlags, ae = (i & 335544064) === i;
    if (D = null, (ae || K & 8192 || (K & 16785408) === 16785408) && (D = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: tl
    }, _t = null, rm(
      t,
      i,
      D
    ), ae && (K = D, ae = e.containerInfo, ae = (ae.nodeType === 9 ? ae : ae.ownerDocument).__reactViewTransition, ae != null && (K.count++, K.waitingForViewTransition = !0, K = bi.bind(K), ae.finished.then(K, K))), K = (i & 62914560) === i ? Hu - Ot() : (i & 4194048) === i ? mm - Ot() : 0, K = ry(
      D,
      K
    ), K !== null)) {
      ol = i, e.cancelPendingCommit = K(
        Tm.bind(
          null,
          e,
          t,
          i,
          l,
          a,
          n,
          s,
          r,
          d,
          j,
          T,
          D,
          null,
          x,
          E
        )
      ), ea(e, i, s, !j);
      return;
    }
    Tm(
      e,
      t,
      i,
      l,
      a,
      n,
      s,
      r,
      d,
      j,
      T,
      D
    );
  }
  function ig(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], i = n.getSnapshot;
          n = n.value;
          try {
            if (!wt(i(), n)) return !1;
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
  function ea(e, t, l, a) {
    t = oo(e, t), t &= ~Uu, t &= ~za, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var i = 31 - zt(n), s = 1 << i;
      a[i] = -1, n &= ~s;
    }
    l !== 0 && mo(e, l, t);
  }
  function qu() {
    return (Re & 6) === 0 ? (di(0), !1) : !0;
  }
  function sr() {
    if (Te !== null) {
      if (He === 0)
        var e = Te.return;
      else
        e = Te, Nl = ya = null, vc(e), tn = null, Fn = 0, e = Te;
      for (; e !== null; )
        qd(e.alternate, e), e = e.return;
      Te = null;
    }
  }
  function gn(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, zg(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), ol = 0, sr(), qe = e, Te = l = Sl(e.current, null), Oe = t, He = 0, Rt = null, Wl = !1, on = wn(e, t), ar = !1, fn = Ut = Uu = za = Il = ke = 0, Et = oi = null, nr = !1, zl = oo(e, t), Ji(), l;
  }
  function pm(e, t) {
    be = null, ue.H = bu, t === en || t === iu ? (t = Tf(), He = 3) : t === lc ? (t = Tf(), He = 4) : He = t === Cc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Rt = t, Te === null && (ke = 1, xu(
      e,
      Gt(t, e.current)
    ));
  }
  function bm() {
    var e = ut.current;
    return e === null ? !0 : (Oe & 4194048) === Oe ? dt === null : (Oe & 62914560) === Oe || (Oe & 536870912) !== 0 ? e === dt : !1;
  }
  function xm() {
    var e = ue.H;
    return ue.H = bu, e === null ? bu : e;
  }
  function Sm() {
    var e = ue.A;
    return ue.A = ag, e;
  }
  function Gu() {
    ke = 4, Wl || (Oe & 4194048) !== Oe && ut.current !== null || (on = !0), (Il & 134217727) === 0 && (za & 134217727) === 0 || qe === null || ea(
      qe,
      Oe,
      Ut,
      !1
    );
  }
  function cr(e, t, l) {
    var a = Re;
    Re |= 2;
    var n = xm(), i = Sm();
    (qe !== e || Oe !== t) && (Lu = null, gn(e, t)), t = !1;
    var s = ke;
    e: do
      try {
        if (He !== 0 && Te !== null) {
          var r = Te, d = Rt;
          switch (He) {
            case 8:
              sr(), s = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              ut.current === null && (t = !0);
              var j = He;
              if (He = 0, Rt = null, yn(e, r, d, j), l && on) {
                s = 0;
                break e;
              }
              break;
            default:
              j = He, He = 0, Rt = null, yn(e, r, d, j);
          }
        }
        ug(), s = ke;
        break;
      } catch (T) {
        pm(e, T);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Nl = ya = null, Re = a, ue.H = n, ue.A = i, Te === null && (qe = null, Oe = 0, Ji()), s;
  }
  function ug() {
    for (; Te !== null; ) jm(Te);
  }
  function sg(e, t) {
    var l = Re;
    Re |= 2;
    var a = xm(), n = Sm();
    qe !== e || Oe !== t ? (Lu = null, Bu = Ot() + 500, gn(e, t)) : on = wn(
      e,
      t
    );
    e: do
      try {
        if (He !== 0 && Te !== null) {
          t = Te;
          var i = Rt;
          t: switch (He) {
            case 1:
              He = 0, Rt = null, yn(e, t, i, 1);
              break;
            case 2:
            case 9:
              if (Nf(i)) {
                He = 0, Rt = null, Nm(t);
                break;
              }
              t = function() {
                He !== 2 && He !== 9 || qe !== e || (He = 7), fl(e);
              }, i.then(t, t);
              break e;
            case 3:
              He = 7;
              break e;
            case 4:
              He = 5;
              break e;
            case 7:
              Nf(i) ? (He = 0, Rt = null, Nm(t)) : (He = 0, Rt = null, yn(e, t, i, 7));
              break;
            case 5:
              var s = null;
              switch (Te.tag) {
                case 26:
                  s = Te.memoizedState;
                case 5:
                case 27:
                  var r = Te;
                  if (s ? hh(s) : r.stateNode.complete) {
                    He = 0, Rt = null;
                    var d = r.sibling;
                    if (d !== null) Te = d;
                    else {
                      var j = r.return;
                      j !== null ? (Te = j, Qu(j)) : Te = null;
                    }
                    break t;
                  }
              }
              He = 0, Rt = null, yn(e, t, i, 5);
              break;
            case 6:
              He = 0, Rt = null, yn(e, t, i, 6);
              break;
            case 8:
              sr(), ke = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        cg();
        break;
      } catch (T) {
        pm(e, T);
      }
    while (!0);
    return Nl = ya = null, ue.H = a, ue.A = n, Re = l, Te !== null ? 0 : (qe = null, Oe = 0, Ji(), ke);
  }
  function cg() {
    for (; Te !== null && !Tv(); )
      jm(Te);
  }
  function jm(e) {
    var t = Ld(e.alternate, e, zl);
    e.memoizedProps = e.pendingProps, t === null ? Qu(e) : Te = t;
  }
  function Nm(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = wd(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Oe
        );
        break;
      case 11:
        t = wd(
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
        a === tt && (je ? (eu(a), a.tag === 5 && a.stateNode != null && (Ge = a.stateNode)) : (eu(a), je = !0));
      default:
        qd(l, t), t = Te = df(t, zl), t = Ld(l, t, zl);
    }
    e.memoizedProps = e.pendingProps, t === null ? Qu(e) : Te = t;
  }
  function yn(e, t, l, a) {
    Nl = ya = null, vc(t), tn = null, Fn = 0;
    var n = t.return;
    try {
      if (F0(
        e,
        n,
        t,
        l,
        Oe
      )) {
        ke = 1, xu(
          e,
          Gt(l, e.current)
        ), Te = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw Te = n, i;
      ke = 1, xu(
        e,
        Gt(l, e.current)
      ), Te = null;
      return;
    }
    t.flags & 32768 ? (je || a === 1 ? e = !0 : on || (Oe & 536870912) !== 0 ? e = !1 : (Wl = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ut.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Em(t, e)) : Qu(t);
  }
  function Qu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Em(
          t,
          Wl
        );
        return;
      }
      e = t.return;
      var l = P0(
        t.alternate,
        t,
        zl
      );
      if (l !== null) {
        Te = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        Te = t;
        return;
      }
      Te = t = e;
    } while (t !== null);
    ke === 0 && (ke = 5);
  }
  function Em(e, t) {
    do {
      var l = eg(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, Te = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        Te = e;
        return;
      }
      Te = e = l;
    } while (e !== null);
    ke = 6, Te = null;
  }
  function Tm(e, t, l, a, n, i, s, r, d, j, T, D) {
    e.cancelPendingCommit = null;
    do
      Xu();
    while (Ve !== 0);
    if ((Re & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      e === qe && (Te = qe = null, Oe = 0), Ca = t, Pt = e, ol = l, ur = n, hm = a, rg(
        e,
        t,
        l,
        s,
        r,
        d,
        D
      );
    }
  }
  function rg(e, t, l, a, n, i, s) {
    var r = t.lanes | t.childLanes;
    if (ir = r, r |= Xs, Uv(
      e,
      l,
      r,
      a,
      n,
      i
    ), mn = null, (l & 335544064) === l ? (hn = B0(e), a = 10262) : (hn = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, vg(wi, function() {
      return dr(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Au = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = ue.T, ue.T = null, n = re.p, re.p = 2, i = Re, Re |= 4;
      try {
        tg(e, t, l);
      } finally {
        Re = i, re.p = n, ue.T = a;
      }
    }
    Ve = 1, Au ? dn = Ug(
      s,
      e.containerInfo,
      hn,
      rr,
      or,
      fg,
      fr,
      dr,
      og
    ) : (rr(), or(), fr());
  }
  function og(e) {
    if (Ve !== 0) {
      var t = Pt.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function fg() {
    Ve === 3 && (Ve = 0, sm(Ca, Pt), Ve = 4);
  }
  function rr() {
    if (Ve === 1) {
      Ve = 0;
      var e = Pt, t = Ca, l = ol, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = ue.T, ue.T = null;
        var n = re.p;
        re.p = 2;
        var i = Re;
        Re |= 4;
        try {
          si = wu = !1, im(t, e, l), l = Er;
          var s = tf(e.containerInfo), r = l.focusedElem, d = l.selectionRange;
          if (s !== r && r && r.ownerDocument && ef(
            r.ownerDocument.documentElement,
            r
          )) {
            if (d !== null && Ls(r)) {
              var j = d.start, T = d.end;
              if (T === void 0 && (T = j), "selectionStart" in r)
                r.selectionStart = j, r.selectionEnd = Math.min(
                  T,
                  r.value.length
                );
              else {
                var D = r.ownerDocument || document, x = D && D.defaultView || window;
                if (x.getSelection) {
                  var E = x.getSelection(), K = r.textContent.length, ae = Math.min(d.start, K), xe = d.end === void 0 ? ae : Math.min(d.end, K);
                  !E.extend && ae > xe && (s = xe, xe = ae, ae = s);
                  var S = Po(
                    r,
                    ae
                  ), v = Po(
                    r,
                    xe
                  );
                  if (S && v && (E.rangeCount !== 1 || E.anchorNode !== S.node || E.anchorOffset !== S.offset || E.focusNode !== v.node || E.focusOffset !== v.offset)) {
                    var N = D.createRange();
                    N.setStart(S.node, S.offset), E.removeAllRanges(), ae > xe ? (E.addRange(N), E.extend(v.node, v.offset)) : (N.setEnd(v.node, v.offset), E.addRange(N));
                  }
                }
              }
            }
            for (D = [], E = r; E = E.parentNode; )
              E.nodeType === 1 && D.push({
                element: E,
                left: E.scrollLeft,
                top: E.scrollTop
              });
            for (typeof r.focus == "function" && r.focus(), r = 0; r < D.length; r++) {
              var w = D[r];
              w.element.scrollLeft = w.left, w.element.scrollTop = w.top;
            }
          }
          Tn = !!Nr, Er = Nr = null;
        } finally {
          Re = i, re.p = n, ue.T = a;
        }
      }
      e.current = t, Ve = 2;
    }
  }
  function or() {
    if (Ve === 2) {
      Ve = 0;
      var e = Pt, t = Ca, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = ue.T, ue.T = null;
        var a = re.p;
        re.p = 2;
        var n = Re;
        Re |= 4;
        try {
          Pd(e, t.alternate, t);
        } finally {
          Re = n, re.p = a, ue.T = l;
        }
      }
      Ve = 3;
    }
  }
  function fr() {
    if (Ve === 4 || Ve === 3) {
      Ve = 0;
      var e = dn;
      dn = null, Mv();
      var t = Pt, l = Ca, a = ol, n = hm, i = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Ve = 5 : (Ve = 0, Ca = Pt = null, Mm(t, t.pendingLanes)), i = t.pendingLanes, i === 0 && (Pl = null), xs(a), l = l.stateNode, At && typeof At.onCommitFiberRoot == "function")
        try {
          At.onCommitFiberRoot(
            Cn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = ue.T, i = re.p, re.p = 2, ue.T = null;
        try {
          for (var s = t.onRecoverableError, r = 0; r < n.length; r++) {
            var d = n[r];
            s(d.value, {
              componentStack: d.stack
            });
          }
        } finally {
          ue.T = l, re.p = i;
        }
      }
      if (n = mn, s = hn, hn = null, n !== null && (mn = null, s === null && (s = []), e !== null))
        for (d = 0; d < n.length; d++)
          l = (0, n[d])(
            s
          ), l !== void 0 && e.finished.finally(l);
      (ol & 3) !== 0 && Xu(), fl(t), i = t.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? t === Yu ? fi++ : (fi = 0, Yu = t) : (fi = 0, Yu = null), di(0);
    }
  }
  function Mm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Kn(t)));
  }
  function Xu() {
    return dn !== null && (dn.skipTransition(), dn = null), rr(), or(), fr(), dr();
  }
  function dr() {
    if (Ve !== 5) return !1;
    var e = Pt, t = ir;
    ir = 0;
    var l = xs(ol), a = ue.T, n = re.p;
    try {
      re.p = 32 > l ? 32 : l, ue.T = null, l = ur, ur = null;
      var i = Pt, s = ol;
      if (Ve = 0, Ca = Pt = null, ol = 0, (Re & 6) !== 0) throw Error(o(331));
      var r = Re;
      if (Re |= 4, fm(i.current), cm(
        i,
        i.current,
        s,
        l
      ), Re = r, di(0, !1), At && typeof At.onPostCommitFiberRoot == "function")
        try {
          At.onPostCommitFiberRoot(Cn, i);
        } catch {
        }
      return !0;
    } finally {
      re.p = n, ue.T = a, Mm(e, t);
    }
  }
  function Om(e, t, l) {
    t = Gt(l, t), t = zc(e.stateNode, t, 2), e = Zl(e, t, 2), e !== null && (Dn(e, 2), fl(e));
  }
  function Be(e, t, l) {
    if (e.tag === 3)
      Om(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Om(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Pl === null || !Pl.has(a))) {
            e = Gt(l, e), l = Nd(2), a = Zl(t, l, 2), a !== null && (Ed(
              l,
              a,
              t,
              e
            ), Dn(a, 2), fl(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function mr(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new ng();
      var n = /* @__PURE__ */ new Set();
      a.set(t, n);
    } else
      n = a.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(t, n));
    n.has(l) || (ar = !0, n.add(l), e = dg.bind(null, e, t, l), t.then(e, e));
  }
  function dg(e, t, l) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, qe === e && (Oe & l) === l && ((ke === 4 || ke === 3 && (Oe & 62914560) === Oe && 300 > Ot() - Hu) && (Re & 2) === 0 ? gn(e, 0) : Uu |= l, fn === Oe && (fn = 0)), fl(e);
  }
  function Am(e, t) {
    t === 0 && (t = fo()), e = ha(e, t), e !== null && (Dn(e, t), fl(e));
  }
  function mg(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), Am(e, l);
  }
  function hg(e, t) {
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
        throw Error(o(314));
    }
    a !== null && a.delete(t), Am(e, l);
  }
  function vg(e, t) {
    return gs(e, t);
  }
  var pn = null, bn = null, hr = !1, Vu = !1, vr = !1, ta = 0;
  function fl(e) {
    e !== bn && e.next === null && (bn === null ? pn = bn = e : bn = bn.next = e), Vu = !0, hr || (hr = !0, yg());
  }
  function di(e, t) {
    if (!vr && Vu) {
      vr = !0;
      do
        for (var l = !1, a = pn; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var s = a.suspendedLanes, r = a.pingedLanes;
              i = (1 << 31 - zt(42 | e) + 1) - 1, i &= n & ~(s & ~r), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, Dm(a, i));
          } else
            i = Oe, i = Ui(
              a,
              a === qe ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || wn(a, i) || (l = !0, Dm(a, i));
          a = a.next;
        }
      while (l);
      vr = !1;
    }
  }
  function gg() {
    zm();
  }
  function zm() {
    Vu = hr = !1;
    var e = 0;
    ta !== 0 && Ag() && (e = ta);
    for (var t = Ot(), l = null, a = pn; a !== null; ) {
      var n = a.next, i = Cm(a, t);
      i === 0 ? (a.next = null, l === null ? pn = n : l.next = n, n === null && (bn = l)) : (l = a, (e !== 0 || (i & 3) !== 0) && (Vu = !0)), a = n;
    }
    Ve !== 0 && Ve !== 5 || di(e), ta !== 0 && (ta = 0);
  }
  function Cm(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, n = e.expirationTimes, i = e.pendingLanes & -62914561; 0 < i; ) {
      var s = 31 - zt(i), r = 1 << s, d = n[s];
      d === -1 ? ((r & l) === 0 || (r & a) !== 0) && (n[s] = Rv(r, t)) : d <= t && (e.expiredLanes |= r), i &= ~r;
    }
    if (t = qe, l = Oe, l = Ui(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (He === 2 || He === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && ys(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || wn(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && ys(a), xs(l)) {
        case 2:
        case 8:
          l = co;
          break;
        case 32:
          l = wi;
          break;
        case 268435456:
          l = ro;
          break;
        default:
          l = wi;
      }
      return a = wm.bind(null, e), l = gs(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && ys(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function wm(e, t) {
    if (Ve !== 0 && Ve !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (Xu() && e.callbackNode !== l)
      return null;
    var a = Oe;
    return a = Ui(
      e,
      e === qe ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (gm(e, a, t), Cm(e, Ot()), e.callbackNode != null && e.callbackNode === l ? wm.bind(null, e) : null);
  }
  function Dm(e, t) {
    if (Xu()) return null;
    gm(e, t, !0);
  }
  function yg() {
    Cg(function() {
      (Re & 6) !== 0 ? gs(
        so,
        gg
      ) : zm();
    });
  }
  function gr() {
    if (ta === 0) {
      var e = xa;
      e === 0 && (e = Di, Di <<= 1, (Di & 261888) === 0 && (Di = 256)), ta = e;
    }
    return ta;
  }
  function _m(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : qi(e);
  }
  function pg(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var i = _m(
        (n[xt] || null).action
      ), s = a.submitter;
      s && (t = (t = s[xt] || null) ? _m(t.formAction) : s.getAttribute("formAction"), t !== null && (i = t, s = null));
      var r = new Vi(
        "action",
        "action",
        null,
        a,
        n
      );
      e.push({
        event: r,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (ta !== 0) {
                  var d = new FormData(n, s);
                  Ec(
                    l,
                    {
                      pending: !0,
                      data: d,
                      method: n.method,
                      action: i
                    },
                    null,
                    d
                  );
                }
              } else
                typeof i == "function" && (r.preventDefault(), d = new FormData(n, s), Ec(
                  l,
                  {
                    pending: !0,
                    data: d,
                    method: n.method,
                    action: i
                  },
                  i,
                  d
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var yr = 0; yr < Qs.length; yr++) {
    var pr = Qs[yr], bg = pr.toLowerCase(), xg = pr[0].toUpperCase() + pr.slice(1);
    Ft(
      bg,
      "on" + xg
    );
  }
  Ft(nf, "onAnimationEnd"), Ft(uf, "onAnimationIteration"), Ft(sf, "onAnimationStart"), Ft("dblclick", "onDoubleClick"), Ft("focusin", "onFocus"), Ft("focusout", "onBlur"), Ft(z0, "onTransitionRun"), Ft(C0, "onTransitionStart"), Ft(w0, "onTransitionCancel"), Ft(cf, "onTransitionEnd"), qa("onMouseEnter", ["mouseout", "mouseover"]), qa("onMouseLeave", ["mouseout", "mouseover"]), qa("onPointerEnter", ["pointerout", "pointerover"]), qa("onPointerLeave", ["pointerout", "pointerover"]), fa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), fa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), fa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), fa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), fa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), fa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var mi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Sg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mi)
  );
  function Rm(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l], n = a.event;
      a = a.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var s = a.length - 1; 0 <= s; s--) {
            var r = a[s], d = r.instance, j = r.currentTarget;
            if (r = r.listener, d !== i && n.isPropagationStopped())
              break e;
            i = r, n.currentTarget = j;
            try {
              i(n);
            } catch (T) {
              ki(T);
            }
            n.currentTarget = null, i = d;
          }
        else
          for (s = 0; s < a.length; s++) {
            if (r = a[s], d = r.instance, j = r.currentTarget, r = r.listener, d !== i && n.isPropagationStopped())
              break e;
            i = r, n.currentTarget = j;
            try {
              i(n);
            } catch (T) {
              ki(T);
            }
            n.currentTarget = null, i = d;
          }
      }
    }
  }
  function Me(e, t) {
    var l = t[po];
    l === void 0 && (l = t[po] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (Um(t, e, 2, !1), l.add(a));
  }
  function br(e, t, l) {
    var a = 0;
    t && (a |= 4), Um(
      l,
      e,
      a,
      t
    );
  }
  var Zu = "_reactListening" + Math.random().toString(36).slice(2);
  function xr(e) {
    if (!e[Zu]) {
      e[Zu] = !0, So.forEach(function(l) {
        l !== "selectionchange" && (Sg.has(l) || br(l, !1, e), br(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Zu] || (t[Zu] = !0, br("selectionchange", !1, t));
    }
  }
  function Um(e, t, l, a) {
    switch (Eh(t)) {
      case 2:
        var n = my;
        break;
      case 8:
        n = hy;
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
          var r = a.stateNode.containerInfo;
          if (r === n) break;
          if (s === 4)
            for (s = a.return; s !== null; ) {
              var d = s.tag;
              if ((d === 3 || d === 4) && s.stateNode.containerInfo === n)
                return;
              s = s.return;
            }
          for (; r !== null; ) {
            if (s = oa(r), s === null) return;
            if (d = s.tag, d === 5 || d === 6 || d === 26 || d === 27) {
              a = i = s;
              continue e;
            }
            r = r.parentNode;
          }
        }
        a = a.return;
      }
    Ro(function() {
      var j = i, T = Ms(l), D = [];
      e: {
        var x = rf.get(e);
        if (x !== void 0) {
          var E = Vi, K = e;
          switch (e) {
            case "keypress":
              if (Qi(l) === 0) break e;
            case "keydown":
            case "keyup":
              E = i0;
              break;
            case "focusin":
              K = "focus", E = Ds;
              break;
            case "focusout":
              K = "blur", E = Ds;
              break;
            case "beforeblur":
            case "afterblur":
              E = Ds;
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
              E = Bo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              E = kv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              E = o0;
              break;
            case nf:
            case uf:
            case sf:
              E = $v;
              break;
            case cf:
              E = d0;
              break;
            case "scroll":
            case "scrollend":
              E = Zv;
              break;
            case "wheel":
              E = h0;
              break;
            case "copy":
            case "cut":
            case "paste":
              E = Iv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              E = Yo;
              break;
            case "submit":
              E = c0;
              break;
            case "toggle":
            case "beforetoggle":
              E = g0;
          }
          var ae = (t & 4) !== 0, xe = !ae && (e === "scroll" || e === "scrollend"), S = ae ? x !== null ? x + "Capture" : null : x;
          ae = [];
          for (var v = j, N; v !== null; ) {
            var w = v;
            if (N = w.stateNode, w = w.tag, w !== 5 && w !== 26 && w !== 27 || N === null || S === null || (w = Un(v, S), w != null && ae.push(
              hi(v, w, N)
            )), xe) break;
            v = v.return;
          }
          0 < ae.length && (x = new E(
            x,
            K,
            null,
            l,
            T
          ), D.push({ event: x, listeners: ae }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (E = e === "mouseover" || e === "pointerover", x = e === "mouseout" || e === "pointerout", E && l !== Ts && (K = l.relatedTarget || l.fromElement) && (oa(K) || K[Ba]))
            break e;
          (x || E) && (K = T.window === T ? T : (E = T.ownerDocument) ? E.defaultView || E.parentWindow : window, x ? (E = l.relatedTarget || l.toElement, x = j, E = E ? oa(E) : null, E !== null && (xe = M(E), ae = E.tag, E !== xe || ae !== 5 && ae !== 27 && ae !== 6) && (E = null)) : (x = null, E = j), x !== E && (ae = Bo, w = "onMouseLeave", S = "onMouseEnter", v = "mouse", (e === "pointerout" || e === "pointerover") && (ae = Yo, w = "onPointerLeave", S = "onPointerEnter", v = "pointer"), xe = x == null ? K : Rn(x), N = E == null ? K : Rn(E), K = new ae(
            w,
            v + "leave",
            x,
            l,
            T
          ), K.target = xe, K.relatedTarget = N, w = null, oa(T) === j && (ae = new ae(
            S,
            v + "enter",
            E,
            l,
            T
          ), ae.target = N, ae.relatedTarget = xe, w = ae), xe = w, ae = x && E ? Ne(
            x,
            E,
            jg
          ) : null, x !== null && Hm(
            D,
            K,
            x,
            ae,
            !1
          ), E !== null && xe !== null && Hm(
            D,
            xe,
            E,
            ae,
            !0
          )));
        }
        e: {
          if (x = j ? Rn(j) : window, E = x.nodeName && x.nodeName.toLowerCase(), E === "select" || E === "input" && x.type === "file")
            var ee = ko;
          else if (Zo(x))
            if (Jo)
              ee = M0;
            else {
              ee = E0;
              var Ae = N0;
            }
          else
            E = x.nodeName, !E || E.toLowerCase() !== "input" || x.type !== "checkbox" && x.type !== "radio" ? j && Es(j.elementType) && (ee = ko) : ee = T0;
          if (ee && (ee = ee(e, j))) {
            Ko(
              D,
              ee,
              l,
              T
            );
            break e;
          }
          Ae && Ae(e, x, j);
        }
        switch (Ae = j ? Rn(j) : window, e) {
          case "focusin":
            (Zo(Ae) || Ae.contentEditable === "true") && (Ka = Ae, Ys = j, Xn = null);
            break;
          case "focusout":
            Xn = Ys = Ka = null;
            break;
          case "mousedown":
            qs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            qs = !1, lf(D, l, T);
            break;
          case "selectionchange":
            if (A0) break;
          case "keydown":
          case "keyup":
            lf(D, l, T);
        }
        var de;
        if (Rs)
          e: {
            switch (e) {
              case "compositionstart":
                var ve = "onCompositionStart";
                break e;
              case "compositionend":
                ve = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ve = "onCompositionUpdate";
                break e;
            }
            ve = void 0;
          }
        else
          Za ? Xo(e, l) && (ve = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (ve = "onCompositionStart");
        ve && (qo && l.locale !== "ko" && (Za || ve !== "onCompositionStart" ? ve === "onCompositionEnd" && Za && (de = Uo()) : (Hl = T, zs = "value" in Hl ? Hl.value : Hl.textContent, Za = !0)), Ae = Ku(j, ve), 0 < Ae.length && (ve = new Lo(
          ve,
          e,
          null,
          l,
          T
        ), D.push({ event: ve, listeners: Ae }), de ? ve.data = de : (de = Vo(l), de !== null && (ve.data = de)))), (de = p0 ? b0(e, l) : x0(e, l)) && (ve = Ku(j, "onBeforeInput"), 0 < ve.length && (Ae = new Lo(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          T
        ), D.push({
          event: Ae,
          listeners: ve
        }), Ae.data = de)), pg(
          D,
          e,
          j,
          l,
          T
        );
      }
      Rm(D, t);
    });
  }
  function hi(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function Ku(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = Un(e, l), n != null && a.unshift(
        hi(e, n, i)
      ), n = Un(e, t), n != null && a.push(
        hi(e, n, i)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function jg(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Hm(e, t, l, a, n) {
    for (var i = t._reactName, s = []; l !== null && l !== a; ) {
      var r = l, d = r.alternate, j = r.stateNode;
      if (r = r.tag, d !== null && d === a) break;
      r !== 5 && r !== 26 && r !== 27 || j === null || (d = j, n ? (j = Un(l, i), j != null && s.unshift(
        hi(l, j, d)
      )) : n || (j = Un(l, i), j != null && s.push(
        hi(l, j, d)
      ))), l = l.return;
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var Ng = /\r\n?/g, Eg = /\u0000|\uFFFD/g;
  function Bm(e) {
    return (typeof e == "string" ? e : "" + e).replace(Ng, `
`).replace(Eg, "");
  }
  function Lm(e, t) {
    return t = Bm(t), Bm(e) === t;
  }
  function Le(e, t, l, a, n, i) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Qa(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Qa(e, "" + a);
        else return;
        break;
      case "className":
        Yi(e, "class", a);
        break;
      case "tabIndex":
        Yi(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Yi(e, l, a);
        break;
      case "style":
        Do(e, a, i);
        return;
      case "data":
        if (t !== "object") {
          Yi(e, "data", a);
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
        a = qi(a), e.setAttribute(l, a);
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
          typeof i == "function" && (l === "formAction" ? (t !== "input" && Le(e, t, "name", n.name, n, null), Le(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Le(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Le(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Le(e, t, "encType", n.encType, n, null), Le(e, t, "method", n.method, n, null), Le(e, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = qi(a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = tl);
        return;
      case "onScroll":
        a != null && Me("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Me("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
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
        l = qi(a), e.setAttributeNS(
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
        Me("beforetoggle", e), Me("toggle", e), Li(e, "popover", a);
        break;
      case "xlinkActuate":
        yl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        yl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        yl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        yl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        yl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        yl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        yl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        yl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        yl(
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
          l = Xv.get(l) || l, Li(e, l, a);
        else return;
    }
    _e = !0;
  }
  function jr(e, t, l, a, n, i) {
    switch (l) {
      case "style":
        Do(e, a, i);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
            i?.__html !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Qa(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Qa(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Me("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Me("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = tl);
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
        if (!jo.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), i = l.slice(2, n ? l.length - 7 : void 0), t = e[xt] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(i, t, n), typeof a == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(i, a, n);
              break e;
            }
            _e = !0, l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : Li(e, l, a);
          }
        return;
    }
    _e = !0;
  }
  function rt(e, t, l) {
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
        Me("error", e), Me("load", e);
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
                  throw Error(o(137, t));
                default:
                  Le(e, t, i, s, l, null);
              }
          }
        n && Le(e, t, "srcSet", l.srcSet, l, null), a && Le(e, t, "src", l.src, l, null);
        return;
      case "input":
        Me("invalid", e);
        var r = i = s = n = null, d = null, j = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var T = l[a];
            if (T != null)
              switch (a) {
                case "name":
                  n = T;
                  break;
                case "type":
                  s = T;
                  break;
                case "checked":
                  d = T;
                  break;
                case "defaultChecked":
                  j = T;
                  break;
                case "value":
                  i = T;
                  break;
                case "defaultValue":
                  r = T;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (T != null)
                    throw Error(o(137, t));
                  break;
                default:
                  Le(e, t, a, T, l, null);
              }
          }
        Ao(
          e,
          i,
          r,
          d,
          j,
          s,
          n,
          !1
        );
        return;
      case "select":
        Me("invalid", e), a = s = i = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (r = l[n], r != null))
            switch (n) {
              case "value":
                i = r;
                break;
              case "defaultValue":
                s = r;
                break;
              case "multiple":
                a = r;
              default:
                Le(e, t, n, r, l, null);
            }
        t = i, l = s, e.multiple = !!a, t != null ? Ga(e, !!a, t, !1) : l != null && Ga(e, !!a, l, !0);
        return;
      case "textarea":
        Me("invalid", e), i = n = a = null;
        for (s in l)
          if (l.hasOwnProperty(s) && (r = l[s], r != null))
            switch (s) {
              case "value":
                a = r;
                break;
              case "defaultValue":
                n = r;
                break;
              case "children":
                i = r;
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(o(91));
                break;
              default:
                Le(e, t, s, r, l, null);
            }
        Co(e, a, n, i);
        return;
      case "option":
        for (d in l)
          l.hasOwnProperty(d) && (a = l[d], a != null) && (d === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : Le(e, t, d, a, l, null));
        return;
      case "dialog":
        Me("beforetoggle", e), Me("toggle", e), Me("cancel", e), Me("close", e);
        break;
      case "iframe":
      case "object":
        Me("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < mi.length; a++)
          Me(mi[a], e);
        break;
      case "image":
        Me("error", e), Me("load", e);
        break;
      case "details":
        Me("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Me("error", e), Me("load", e);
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
                throw Error(o(137, t));
              default:
                Le(e, t, j, a, l, null);
            }
        return;
      default:
        if (Es(t)) {
          for (T in l)
            l.hasOwnProperty(T) && (a = l[T], a !== void 0 && jr(
              e,
              t,
              T,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (r in l)
      l.hasOwnProperty(r) && (a = l[r], a != null && Le(e, t, r, a, l, null));
  }
  var Tg = {};
  function Mg(e, t, l, a) {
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
        var n = null, i = null, s = null, r = null, d = null, j = null, T = null;
        for (E in l) {
          var D = l[E];
          if (l.hasOwnProperty(E) && D != null)
            switch (E) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                d = D;
              default:
                a.hasOwnProperty(E) || Le(e, t, E, null, a, D);
            }
        }
        for (var x in a) {
          var E = a[x];
          if (D = l[x], a.hasOwnProperty(x) && (E != null || D != null))
            switch (x) {
              case "type":
                E !== D && (_e = !0), i = E;
                break;
              case "name":
                E !== D && (_e = !0), n = E;
                break;
              case "checked":
                E !== D && (_e = !0), j = E;
                break;
              case "defaultChecked":
                E !== D && (_e = !0), T = E;
                break;
              case "value":
                E !== D && (_e = !0), s = E;
                break;
              case "defaultValue":
                E !== D && (_e = !0), r = E;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null)
                  throw Error(o(137, t));
                break;
              default:
                E !== D && Le(
                  e,
                  t,
                  x,
                  E,
                  a,
                  D
                );
            }
        }
        js(
          e,
          s,
          r,
          d,
          j,
          T,
          i,
          n
        );
        return;
      case "select":
        E = s = r = x = null;
        for (i in l)
          if (d = l[i], l.hasOwnProperty(i) && d != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                E = d;
              default:
                a.hasOwnProperty(i) || Le(
                  e,
                  t,
                  i,
                  null,
                  a,
                  d
                );
            }
        for (n in a)
          if (i = a[n], d = l[n], a.hasOwnProperty(n) && (i != null || d != null))
            switch (n) {
              case "value":
                i !== d && (_e = !0), x = i;
                break;
              case "defaultValue":
                i !== d && (_e = !0), r = i;
                break;
              case "multiple":
                i !== d && (_e = !0), s = i;
              default:
                i !== d && Le(
                  e,
                  t,
                  n,
                  i,
                  a,
                  d
                );
            }
        t = r, l = s, a = E, x != null ? Ga(e, !!l, x, !1) : !!a != !!l && (t != null ? Ga(e, !!l, t, !0) : Ga(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        E = x = null;
        for (r in l)
          if (n = l[r], l.hasOwnProperty(r) && n != null && !a.hasOwnProperty(r))
            switch (r) {
              case "value":
                break;
              case "children":
                break;
              default:
                Le(e, t, r, null, a, n);
            }
        for (s in a)
          if (n = a[s], i = l[s], a.hasOwnProperty(s) && (n != null || i != null))
            switch (s) {
              case "value":
                n !== i && (_e = !0), x = n;
                break;
              case "defaultValue":
                n !== i && (_e = !0), E = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== i && Le(e, t, s, n, a, i);
            }
        zo(e, x, E);
        return;
      case "option":
        for (var K in l)
          x = l[K], l.hasOwnProperty(K) && x != null && !a.hasOwnProperty(K) && (K === "selected" ? e.selected = !1 : Le(
            e,
            t,
            K,
            null,
            a,
            x
          ));
        for (d in a)
          x = a[d], E = l[d], a.hasOwnProperty(d) && x !== E && (x != null || E != null) && (d === "selected" ? (x !== E && (_e = !0), e.selected = x && typeof x != "function" && typeof x != "symbol") : Le(
            e,
            t,
            d,
            x,
            a,
            E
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
        for (var ae in l)
          x = l[ae], l.hasOwnProperty(ae) && x != null && !a.hasOwnProperty(ae) && Le(e, t, ae, null, a, x);
        for (j in a)
          if (x = a[j], E = l[j], a.hasOwnProperty(j) && x !== E && (x != null || E != null))
            switch (j) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (x != null)
                  throw Error(o(137, t));
                break;
              default:
                Le(
                  e,
                  t,
                  j,
                  x,
                  a,
                  E
                );
            }
        return;
      default:
        if (Es(t)) {
          for (var xe in l)
            x = l[xe], l.hasOwnProperty(xe) && x !== void 0 && !a.hasOwnProperty(xe) && jr(
              e,
              t,
              xe,
              void 0,
              a,
              x
            );
          for (T in a)
            x = a[T], E = l[T], !a.hasOwnProperty(T) || x === E || x === void 0 && E === void 0 || jr(
              e,
              t,
              T,
              x,
              a,
              E
            );
          return;
        }
    }
    for (var S in l)
      x = l[S], l.hasOwnProperty(S) && x != null && !a.hasOwnProperty(S) && Le(e, t, S, null, a, x);
    for (D in a)
      x = a[D], E = l[D], !a.hasOwnProperty(D) || x === E || x == null && E == null || Le(e, t, D, x, a, E);
  }
  function Ym(e) {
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
  function Og() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], i = n.transferSize, s = n.initiatorType, r = n.duration;
        if (i && r && Ym(s)) {
          for (s = 0, r = n.responseEnd, a += 1; a < l.length; a++) {
            var d = l[a], j = d.startTime;
            if (j > r) break;
            var T = d.transferSize, D = d.initiatorType;
            T && Ym(D) && (d = d.responseEnd, s += T * (d < r ? 1 : (r - j) / (d - j)));
          }
          if (--a, t += 8 * (i + s) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Nr = null, Er = null;
  function vi(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function qm(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Gm(e, t) {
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
  function Qm(e, t, l, a) {
    return l = vi(
      l
    ).createElement(e), l[nt] = a, l[xt] = t, rt(l, e, t), et(l), l;
  }
  function Tr(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Mr = null;
  function Ag() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Mr ? !1 : (Mr = e, !0) : (Mr = null, !1);
  }
  var Or = typeof setTimeout == "function" ? setTimeout : void 0, zg = typeof clearTimeout == "function" ? clearTimeout : void 0, Xm = typeof Promise == "function" ? Promise : void 0, Vm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Or, Cg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Xm < "u" ? function(e) {
    return Xm.resolve(null).then(e).catch(wg);
  } : Or;
  function wg(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function la(e) {
    return e === "head";
  }
  function Zm(e, t) {
    var l = t, a = 0;
    do {
      var n = l.nextSibling;
      if (e.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(n), Mn(t);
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
            var s = i.nextSibling, r = i.nodeName;
            i[_n] || r === "SCRIPT" || r === "STYLE" || r === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = s;
          }
        } else
          l === "body" && Ur(e.ownerDocument.body);
      l = n;
    } while (l);
    Mn(t);
  }
  function Km(e, t) {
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
  function km(e, t, l) {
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
  function Jm(e, t) {
    e = e.style, t = t.style;
    var l = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (l = t.display, e.display = l == null || typeof l == "boolean" ? "" : l, l = t.margin, l != null ? e.margin = l : (l = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = l == null || typeof l == "boolean" ? "" : l, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Dg(e, t, l) {
    return l = l.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= l.innerHeight && e.left <= l.innerWidth
    };
  }
  function Ar(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return Dg(t, l, e);
  }
  function _g(e) {
    return e.documentElement.clientHeight;
  }
  function Rg(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Ug(e, t, l, a, n, i, s, r, d) {
    var j = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var T = j.startViewTransition({
        update: function() {
          var x = j.defaultView, E = x.navigation && x.navigation.transition, K = j.fonts.status;
          a();
          var ae = [];
          if (K === "loaded" && (_g(j), j.fonts.status === "loading" && ae.push(j.fonts.ready)), K = ae.length, e !== null)
            for (var xe = e.suspenseyImages, S = 0, v = 0; v < xe.length; v++) {
              var N = xe[v];
              if (!N.complete) {
                var w = N.getBoundingClientRect();
                if (0 < w.bottom && 0 < w.right && w.top < x.innerHeight && w.left < x.innerWidth) {
                  if (S += vh(N), S > Fu) {
                    ae.length = K;
                    break;
                  }
                  N = new Promise(
                    Rg.bind(N)
                  ), ae.push(N);
                }
              }
            }
          if (0 < ae.length)
            return x = Promise.race([
              Promise.all(ae),
              new Promise(function(ee) {
                return setTimeout(ee, 500);
              })
            ]).then(n, n), (E ? Promise.allSettled([E.finished, x]) : x).then(i, i);
          if (n(), E)
            return E.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      j.__reactViewTransition = T;
      var D = [];
      return T.ready.then(
        function() {
          for (var x = j.documentElement.getAnimations({
            subtree: !0
          }), E = 0; E < x.length; E++) {
            var K = x[E], ae = K.effect, xe = ae.pseudoElement;
            if (xe != null && xe.startsWith("::view-transition")) {
              D.push(K), K = ae.getKeyframes();
              for (var S = xe = void 0, v = !0, N = 0; N < K.length; N++) {
                var w = K[N], ee = w.width;
                if (xe === void 0) xe = ee;
                else if (xe !== ee) {
                  v = !1;
                  break;
                }
                if (ee = w.height, S === void 0) S = ee;
                else if (S !== ee) {
                  v = !1;
                  break;
                }
                delete w.width, delete w.height, w.transform === "none" && delete w.transform;
              }
              v && xe !== void 0 && S !== void 0 && (ae.setKeyframes(K), v = getComputedStyle(
                ae.target,
                ae.pseudoElement
              ), v.width !== xe || v.height !== S) && (v = K[0], v.width = xe, v.height = S, v = K[K.length - 1], v.width = xe, v.height = S, ae.setKeyframes(K));
            }
          }
          s();
        },
        function(x) {
          j.__reactViewTransition === T && (j.__reactViewTransition = null);
          try {
            typeof x == "object" && x !== null && x.name === "InvalidStateError" && (x.message === "View transition was skipped because document visibility state is hidden." || x.message === "Skipping view transition because document visibility state has become hidden." || x.message === "Skipping view transition because viewport size changed." || x.message === "Transition was aborted because of invalid state") && (x = null), x !== null && d(x);
          } finally {
            a(), n(), s();
          }
        }
      ), T.finished.finally(function() {
        for (var x = 0; x < D.length; x++)
          D[x].cancel();
        j.__reactViewTransition === T && (j.__reactViewTransition = null), r();
      }), T;
    } catch {
      return a(), n(), s(), null;
    }
  }
  function wa(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  wa.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : J({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, wa.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var i = l[n].effect;
      i !== null && i.target === e && i.pseudoElement === t && a.push(l[n]);
    }
    return a;
  }, wa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Fm(e) {
    return {
      name: e,
      group: new wa("group", e),
      imagePair: new wa("image-pair", e),
      old: new wa("old", e),
      new: new wa("new", e)
    };
  }
  function Bt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Bt.prototype.addEventListener = function(e, t, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (Wm(i, e, t, l) === -1) {
        var s = this, r = t;
        l != null && typeof l != "boolean" && l.once === !0 && (r = function(d) {
          s.removeEventListener(
            e,
            t,
            l
          ), typeof t == "function" ? t.call(this, d) : t.handleEvent(d);
        }), a !== null && (n = s.removeEventListener.bind(
          s,
          e,
          t,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = xn(l), i.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: r,
          cleanup: n
        }), b(
          this._fragmentFiber.child,
          !1,
          Hg,
          e,
          r,
          a
        );
      }
      this._eventListeners = i;
    }
  };
  function Hg(e, t, l, a) {
    return se(e).addEventListener(
      t,
      l,
      a
    ), !1;
  }
  Bt.prototype.removeEventListener = function(e, t, l) {
    var a = this._eventListeners;
    if (a !== null && (t = Wm(
      a,
      e,
      t,
      l
    ), t !== -1)) {
      var n = a[t];
      l = n.attachedListener;
      var i = n.cleanup;
      n = xn(n.optionsOrUseCapture), b(
        this._fragmentFiber.child,
        !1,
        Bg,
        e,
        l,
        n
      ), a.splice(t, 1), i !== null && i();
    }
  };
  function Bg(e, t, l, a) {
    return se(e).removeEventListener(
      t,
      l,
      a
    ), !1;
  }
  function xn(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function $m(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Wm(e, t, l, a) {
    if (e.length === 0) return -1;
    a = $m(a);
    for (var n = 0; n < e.length; n++) {
      var i = e[n];
      if (i.type === t && i.listener === l && $m(i.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Bt.prototype.dispatchEvent = function(e) {
    var t = O(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = se(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.addEventListener(
            i.type,
            i.attachedListener,
            xn(i.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), l)
        for (n = 0; n < l.length; n++)
          i = l[n], a.removeEventListener(
            i.type,
            i.attachedListener,
            xn(i.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Bt.prototype.focus = function(e) {
    b(
      this._fragmentFiber.child,
      !0,
      Im,
      e,
      void 0,
      void 0
    );
  };
  function Im(e, t) {
    return e.tag === 6 ? !1 : (e = se(e), Fg(e, t));
  }
  Bt.prototype.focusLast = function(e) {
    var t = [];
    b(
      this._fragmentFiber.child,
      !0,
      zr,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !Im(t[l], e); l--) ;
  };
  function zr(e, t) {
    return t.push(e), !1;
  }
  Bt.prototype.blur = function() {
    var e = O(
      this._fragmentFiber
    );
    e !== null && (e = se(e), e = vi(e).activeElement, e !== null && b(
      this._fragmentFiber.child,
      !1,
      Lg,
      e,
      void 0,
      void 0
    ));
  };
  function Lg(e, t) {
    return e.tag === 6 ? !1 : (e = se(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Bt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), b(
      this._fragmentFiber.child,
      !1,
      Yg,
      e,
      void 0,
      void 0
    );
  };
  function Yg(e, t) {
    return e.tag === 6 || (e = se(e), t.observe(e)), !1;
  }
  Bt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), b(
        this._fragmentFiber.child,
        !1,
        qg,
        e,
        void 0,
        void 0
      );
      for (var l = t = 0; l < el.length; l++) {
        var a = el[l];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : el[t++] = a;
      }
      el.length = t;
    }
  };
  function qg(e, t) {
    return e.tag === 6 || (e = se(e), t.unobserve(e)), !1;
  }
  var el = [], Cr = !1;
  function Gg(e, t, l) {
    el.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), Cr || (Cr = !0, $g(function() {
      Cr = !1;
      var a = el;
      el = [];
      for (var n = 0; n < a.length; n++) {
        var i = a[n];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  Bt.prototype.getClientRects = function() {
    var e = [];
    return b(
      this._fragmentFiber.child,
      !1,
      Qg,
      e,
      void 0,
      void 0
    ), e;
  };
  function Qg(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = se(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Bt.prototype.getRootNode = function(e) {
    var t = O(
      this._fragmentFiber
    );
    return t === null ? this : se(t).getRootNode(e);
  }, Bt.prototype.compareDocumentPosition = function(e) {
    var t = O(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    b(
      this._fragmentFiber.child,
      !1,
      zr,
      l,
      void 0,
      void 0
    );
    var a = se(t);
    if (l.length === 0) {
      if (l = a, L(this._fragmentFiber)) {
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
      return l === e ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = Y(t)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (e = se(l).compareDocumentPosition(
        e
      ), n = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = se(l[0]), n = se(l[l.length - 1]);
    var i = L(this._fragmentFiber) ? t.parentElement : a;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = i.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var s = t.compareDocumentPosition(e), r = n.compareDocumentPosition(e), d = s & Node.DOCUMENT_POSITION_CONTAINED_BY || r & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return r = a && i && s & Node.DOCUMENT_POSITION_FOLLOWING && r & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || i && n === e || d || r ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !i && n === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : s, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Xg(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Xg(e, t, l, a, n) {
    var i = oa(n);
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!i) && !(t = i === l) && (t = Ne(
      l,
      i,
      oe
    ), t === null ? t = !1 : (b(
      t,
      !0,
      P,
      i,
      l
    ), i = p, p = null, t = i !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!i) && !(t = i === a) && (t = Ne(
      a,
      i,
      oe
    ), t === null ? t = !1 : (b(
      t,
      !0,
      ne,
      i,
      a
    ), i = p, ie = p = null, t = i !== null)), t) : !1;
  }
  function Pm(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Bt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(o(566));
    var t = [];
    b(
      this._fragmentFiber.child,
      !1,
      zr,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var a = Y(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || O(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = se(a), Pm(e, l);
        return;
      }
      if (a = se(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = l ? t.length - 1 : 0; a !== (l ? -1 : t.length); ) {
      var n = t[a];
      n.tag === 6 ? (n = se(n), Pm(n, l)) : se(n).scrollIntoView(e), a += l ? -1 : 1;
    }
  };
  function Vg(e, t) {
    return e = se(e), eh(e, t), !1;
  }
  function eh(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function th(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.addEventListener(
          n.type,
          n.attachedListener,
          xn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(i) {
      for (var s = 0, r = 0; r < el.length; r++) {
        var d = el[r];
        (d.fragmentInstance !== t || d.observer !== i || d.instance !== e) && (el[s++] = d);
      }
      el.length = s, i.observe(e);
    }), eh(e, t));
  }
  function Zg(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.removeEventListener(
          n.type,
          n.attachedListener,
          xn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? Gg(
        t,
        i,
        e
      ) : i.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function wr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          wr(l), Bi(l);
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
  function Kg(e, t, l, a) {
    for (; e.nodeType === 1; ) {
      var n = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[_n])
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
      if (e = Kt(e.nextSibling), e === null) break;
    }
    return null;
  }
  function kg(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = Kt(e.nextSibling), e === null)) return null;
    return e;
  }
  function lh(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Kt(e.nextSibling), e === null)) return null;
    return e;
  }
  function Dr(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function _r(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Jg(e, t) {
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
  function Kt(e) {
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
  function ah(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return Kt(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function nh(e) {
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
  function Fg(e, t) {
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
  function $g(e) {
    Vm(function() {
      Vm(function(t) {
        return e(t);
      });
    });
  }
  function ih(e, t, l) {
    switch (t = vi(l), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(o(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(o(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function uh(e, t, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Le(e, t, a, null, Tg, n);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === tl && (e.onclick = null), Bi(e);
  }
  function Ur(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Bi(e);
  }
  var kt = /* @__PURE__ */ new Map(), sh = /* @__PURE__ */ new Set();
  function gi(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Cl = re.d;
  re.d = {
    f: Wg,
    r: Ig,
    D: Pg,
    C: ey,
    L: ty,
    m: ly,
    X: ny,
    S: ay,
    M: iy
  };
  function Wg() {
    var e = Cl.f(), t = qu();
    return e || t;
  }
  function Ig(e) {
    var t = La(e);
    t !== null && t.tag === 5 && t.type === "form" ? rd(t) : Cl.r(e);
  }
  var Sn = typeof document > "u" ? null : document;
  function ch(e, t, l) {
    var a = Sn;
    if (a && typeof t == "string" && t) {
      var n = Yt(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), sh.has(n) || (sh.add(n), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(n) === null && (t = a.createElement("link"), rt(t, "link", e), et(t), a.head.appendChild(t)));
    }
  }
  function Pg(e) {
    Cl.D(e), ch("dns-prefetch", e, null);
  }
  function ey(e, t) {
    Cl.C(e, t), ch("preconnect", e, t);
  }
  function ty(e, t, l) {
    Cl.L(e, t, l);
    var a = Sn;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + Yt(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Yt(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Yt(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Yt(e) + '"]';
      var i = n;
      switch (t) {
        case "style":
          i = jn(e);
          break;
        case "script":
          i = Nn(e);
      }
      if (!(kt.has(i) || (e = J(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), kt.set(i, e), a.querySelector(n) !== null || t === "style" && a.querySelector(yi(i)) || t === "script" && a.querySelector(pi(i))))) {
        var s = a.createElement("link");
        rt(s, "link", e), t === "style" && (s[Hi] = !0, s.onload = s.onerror = function() {
          xo(s);
        }), et(s), a.head.appendChild(s);
      }
    }
  }
  function ly(e, t) {
    Cl.m(e, t);
    var l = Sn;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + Yt(a) + '"][href="' + Yt(e) + '"]', i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = Nn(e);
      }
      if (!kt.has(i) && (e = J({ rel: "modulepreload", href: e }, t), kt.set(i, e), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(pi(i)))
              return;
        }
        a = l.createElement("link"), rt(a, "link", e), et(a), l.head.appendChild(a);
      }
    }
  }
  function ay(e, t, l) {
    Cl.S(e, t, l);
    var a = Sn;
    if (a && e) {
      var n = Ya(a).hoistableStyles, i = jn(e);
      t = t || "default";
      var s = n.get(i);
      if (!s) {
        var r = { loading: 0, preload: null };
        if (s = a.querySelector(
          yi(i)
        ))
          r.loading = 5;
        else {
          e = J(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = kt.get(i)) && Hr(e, l);
          var d = s = a.createElement("link");
          et(d), rt(d, "link", e), d._p = new Promise(function(j, T) {
            d.onload = j, d.onerror = T;
          }), d.addEventListener("load", function() {
            r.loading |= 1;
          }), d.addEventListener("error", function() {
            r.loading |= 2;
          }), r.loading |= 4, ku(s, t, a);
        }
        s = {
          type: "stylesheet",
          instance: s,
          count: 1,
          state: r
        }, n.set(i, s);
      }
    }
  }
  function ny(e, t) {
    Cl.X(e, t);
    var l = Sn;
    if (l && e) {
      var a = Ya(l).hoistableScripts, n = Nn(e), i = a.get(n);
      i || (i = l.querySelector(pi(n)), i || (e = J({ src: e, async: !0 }, t), (t = kt.get(n)) && Br(e, t), i = l.createElement("script"), et(i), rt(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function iy(e, t) {
    Cl.M(e, t);
    var l = Sn;
    if (l && e) {
      var a = Ya(l).hoistableScripts, n = Nn(e), i = a.get(n);
      i || (i = l.querySelector(pi(n)), i || (e = J({ src: e, async: !0, type: "module" }, t), (t = kt.get(n)) && Br(e, t), i = l.createElement("script"), et(i), rt(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function rh(e, t, l, a) {
    var n = (n = bt.current) ? gi(n) : null;
    if (!n) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = jn(l.href), t = Ya(
          n
        ).hoistableStyles, a = t.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = jn(l.href);
          var i = Ya(
            n
          ).hoistableStyles, s = i.get(e);
          if (s || (n = n.ownerDocument || n, s = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(e, s), (i = n.querySelector(
            yi(e)
          )) ? i._p || (s.instance = i, s.state.loading = 5) : (i = kt.get(e), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, kt.set(e, i)), uy(
            n,
            e,
            i,
            s.state
          ))), t && a === null)
            throw Error(o(528, ""));
          return s;
        }
        if (t && a !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = Nn(l), t = Ya(
          n
        ).hoistableScripts, a = t.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, e));
    }
  }
  function jn(e) {
    return 'href="' + Yt(e) + '"';
  }
  function yi(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function oh(e) {
    return J({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function uy(e, t, l, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Hi] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Hi] = !0, t.onload = t.onerror = xo.bind(null, t), rt(t, "link", l), et(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Nn(e) {
    return '[src="' + Yt(e) + '"]';
  }
  function pi(e) {
    return "script[async]" + e;
  }
  function fh(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Yt(l.href) + '"]'
          );
          if (a)
            return t.instance = a, et(a), a;
          var n = J({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), et(a), rt(a, "style", n), ku(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          n = jn(l.href);
          var i = e.querySelector(
            yi(n)
          );
          if (i)
            return t.state.loading |= 4, t.instance = i, et(i), i;
          a = oh(l), (n = kt.get(n)) && Hr(a, n), i = (e.ownerDocument || e).createElement("link"), et(i);
          var s = i;
          return s._p = new Promise(function(r, d) {
            s.onload = r, s.onerror = d;
          }), rt(i, "link", a), t.state.loading |= 4, ku(i, l.precedence, e), t.instance = i;
        case "script":
          return i = Nn(l.src), (n = e.querySelector(
            pi(i)
          )) ? (t.instance = n, et(n), n) : (a = l, (n = kt.get(i)) && (a = J({}, l), Br(a, n)), e = e.ownerDocument || e, n = e.createElement("script"), et(n), rt(n, "link", a), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, ku(a, l.precedence, e));
    return t.instance;
  }
  function ku(e, t, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, i = n, s = 0; s < a.length; s++) {
      var r = a[s];
      if (r.dataset.precedence === t) i = r;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(e, i.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function Hr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Br(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Ju = null;
  function dh(e, t, l) {
    if (Ju === null) {
      var a = /* @__PURE__ */ new Map(), n = Ju = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Ju, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), n = 0; n < l.length; n++) {
      var i = l[n];
      if (!(i[_n] || i[nt] || e === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var s = i.getAttribute(t) || "";
        s = e + s;
        var r = a.get(s);
        r ? r.push(i) : a.set(s, [i]);
      }
    }
    return a;
  }
  function Lr(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function sy(e, t, l) {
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
  function mh(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function hh(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function vh(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function gh(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += vh(t), e.suspenseyImages.push(t)), e = oy.bind(e), t.decode().then(e, e));
  }
  function cy(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = jn(a.href), i = t.querySelector(
          yi(n)
        );
        if (i) {
          t = i._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = bi.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = i, et(i);
          return;
        }
        i = t.ownerDocument || t, a = oh(a), (n = kt.get(n)) && Hr(a, n), i = i.createElement("link"), et(i);
        var s = i;
        s._p = new Promise(function(r, d) {
          s.onload = r, s.onerror = d;
        }), rt(i, "link", a), l.instance = i;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = bi.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var Fu = 0;
  function ry(e, t) {
    return e.stylesheets && e.count === 0 && Wu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && Wu(e, e.stylesheets), e.unsuspend) {
          var i = e.unsuspend;
          e.unsuspend = null, i();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Fu === 0 && (Fu = 62500 * Og());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Wu(e, e.stylesheets), e.unsuspend)) {
            var i = e.unsuspend;
            e.unsuspend = null, i();
          }
        },
        (e.imgBytes > Fu ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function yh(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Wu(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function bi() {
    this.count--, yh(this);
  }
  function oy() {
    this.imgCount--, yh(this);
  }
  var $u = null;
  function Wu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, $u = /* @__PURE__ */ new Map(), t.forEach(fy, e), $u = null, bi.call(e));
  }
  function fy(e, t) {
    if (!(t.state.loading & 4)) {
      var l = $u.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), $u.set(e, l);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var s = n[i];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (l.set(s.dataset.precedence, s), a = s);
        }
        a && l.set(null, a);
      }
      n = t.instance, s = n.getAttribute("data-precedence"), i = l.get(s) || a, i === a && l.set(null, n), l.set(s, n), this.count++, a = bi.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), i ? i.parentNode.insertBefore(n, i.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var En = {
    $$typeof: fe,
    Provider: null,
    Consumer: null,
    _currentValue: pt,
    _currentValue2: pt,
    _threadCount: 0
  };
  function dy(e, t, l, a, n, i, s, r, d) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ps(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ps(0), this.hiddenUpdates = ps(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = d, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function ph(e, t, l, a, n, i, s, r, d, j, T, D) {
    return e = new dy(
      e,
      t,
      l,
      s,
      d,
      j,
      T,
      D,
      r
    ), t = 1, i === !0 && (t |= 24), i = St(3, null, null, t), e.current = i, i.stateNode = e, t = Ps(), t.refCount++, e.pooledCache = t, t.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, ac(i), e;
  }
  function bh(e) {
    return e ? (e = Fa, e) : Fa;
  }
  function xh(e, t, l, a, n, i) {
    n = bh(n), a.context === null ? a.context = n : a.pendingContext = n, a = Vl(t), a.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (a.callback = i), l = Zl(e, a, t), l !== null && (Tt(l, e, t), $n(l, e, t));
  }
  function Sh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function Yr(e, t) {
    Sh(e, t), (e = e.alternate) && Sh(e, t);
  }
  function jh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ha(e, 67108864);
      t !== null && Tt(t, e, 67108864), Yr(e, 67108864);
    }
  }
  function Nh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ht();
      t = bs(t);
      var l = ha(e, t);
      l !== null && Tt(l, e, t), Yr(e, t);
    }
  }
  var Tn = !0;
  function my(e, t, l, a) {
    var n = ue.T;
    ue.T = null;
    var i = re.p;
    try {
      re.p = 2, qr(e, t, l, a);
    } finally {
      re.p = i, ue.T = n;
    }
  }
  function hy(e, t, l, a) {
    var n = ue.T;
    ue.T = null;
    var i = re.p;
    try {
      re.p = 8, qr(e, t, l, a);
    } finally {
      re.p = i, ue.T = n;
    }
  }
  function qr(e, t, l, a) {
    if (Tn) {
      var n = Gr(a);
      if (n === null)
        Sr(
          e,
          t,
          a,
          Iu,
          l
        ), Th(e, a);
      else if (gy(
        n,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (Th(e, a), t & 4 && -1 < vy.indexOf(e)) {
        for (; n !== null; ) {
          var i = La(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var s = ra(i.pendingLanes);
                  if (s !== 0) {
                    var r = i;
                    for (r.pendingLanes |= 2, r.entangledLanes |= 2; s; ) {
                      var d = 1 << 31 - zt(s);
                      r.entanglements[1] |= d, s &= ~d;
                    }
                    fl(i), (Re & 6) === 0 && (Bu = Ot() + 500, di(0));
                  }
                }
                break;
              case 31:
              case 13:
                r = ha(i, 2), r !== null && Tt(r, i, 2), qu(), Yr(i, 2);
            }
          if (i = Gr(a), i === null && Sr(
            e,
            t,
            a,
            Iu,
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
    return e = Ms(e), Qr(e);
  }
  var Iu = null;
  function Qr(e) {
    if (Iu = null, e = oa(e), e !== null) {
      var t = M(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = A(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = Q(t), e !== null) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Iu = e, null;
  }
  function Eh(e) {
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
        switch (Ov()) {
          case so:
            return 2;
          case co:
            return 8;
          case wi:
          case Av:
            return 32;
          case ro:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Xr = !1, aa = null, na = null, ia = null, xi = /* @__PURE__ */ new Map(), Si = /* @__PURE__ */ new Map(), ua = [], vy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Th(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        aa = null;
        break;
      case "dragenter":
      case "dragleave":
        na = null;
        break;
      case "mouseover":
      case "mouseout":
        ia = null;
        break;
      case "pointerover":
      case "pointerout":
        xi.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Si.delete(t.pointerId);
    }
  }
  function ji(e, t, l, a, n, i) {
    return e === null || e.nativeEvent !== i ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: i,
      targetContainers: [n]
    }, t !== null && (t = La(t), t !== null && jh(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function gy(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return aa = ji(
          aa,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return na = ji(
          na,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return ia = ji(
          ia,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var i = n.pointerId;
        return xi.set(
          i,
          ji(
            xi.get(i) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return i = n.pointerId, Si.set(
          i,
          ji(
            Si.get(i) || null,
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
  function Mh(e) {
    var t = oa(e.target);
    if (t !== null) {
      var l = M(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = A(l), t !== null) {
            e.blockedOn = t, yo(e.priority, function() {
              Nh(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = Q(l), t !== null) {
            e.blockedOn = t, yo(e.priority, function() {
              Nh(l);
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
  function Pu(e) {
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
        return t = La(l), t !== null && jh(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Oh(e, t, l) {
    Pu(e) && l.delete(t);
  }
  function yy() {
    Xr = !1, aa !== null && Pu(aa) && (aa = null), na !== null && Pu(na) && (na = null), ia !== null && Pu(ia) && (ia = null), xi.forEach(Oh), Si.forEach(Oh);
  }
  function es(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Xr || (Xr = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      yy
    )));
  }
  var ts = null;
  function Ah(e) {
    ts !== e && (ts = e, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        ts === e && (ts = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], n = e[t + 2];
          if (typeof a != "function") {
            if (Qr(a || l) === null)
              continue;
            break;
          }
          var i = La(l);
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
  function Mn(e) {
    function t(d) {
      return es(d, e);
    }
    aa !== null && es(aa, e), na !== null && es(na, e), ia !== null && es(ia, e), xi.forEach(t), Si.forEach(t);
    for (var l = 0; l < ua.length; l++) {
      var a = ua[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < ua.length && (l = ua[0], l.blockedOn === null); )
      Mh(l), l.blockedOn === null && ua.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], i = l[a + 1], s = n[xt] || null;
        if (typeof i == "function")
          s || Ah(l);
        else if (s) {
          var r = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, s = i[xt] || null)
              r = s.formAction;
            else if (Qr(n) !== null) continue;
          } else r = s.action;
          typeof r == "function" ? l[a + 1] = r : (l.splice(a, 3), a -= 3), Ah(l);
        }
      }
  }
  function zh() {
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
  ls.prototype.render = Vr.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var l = t.current, a = Ht();
    xh(l, a, e, t, null, null);
  }, ls.prototype.unmount = Vr.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      xh(e.current, 2, null, e, null, null), qu(), t[Ba] = null;
    }
  };
  function ls(e) {
    this._internalRoot = e;
  }
  ls.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = go();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < ua.length && t !== 0 && t < ua[l].priority; l++) ;
      ua.splice(l, 0, e), l === 0 && Mh(e);
    }
  };
  var Ch = f.version;
  if (Ch !== "19.3.1")
    throw Error(
      o(
        527,
        Ch,
        "19.3.1"
      )
    );
  re.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = G(t), e = e !== null ? z(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var py = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ue,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var as = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!as.isDisabled && as.supportsFiber)
      try {
        Cn = as.inject(
          py
        ), At = as;
      } catch {
      }
  }
  return Ei.createRoot = function(e, t) {
    if (!y(e)) throw Error(o(299));
    var l = !1, a = "", n = bd, i = xd, s = Sd;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (i = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = ph(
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
      zh
    ), e[Ba] = t.current, xr(e), new Vr(t);
  }, Ei.hydrateRoot = function(e, t, l) {
    if (!y(e)) throw Error(o(299));
    var a = !1, n = "", i = bd, s = xd, r = Sd, d = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (s = l.onCaughtError), l.onRecoverableError !== void 0 && (r = l.onRecoverableError), l.formState !== void 0 && (d = l.formState)), t = ph(
      e,
      1,
      !0,
      t,
      l ?? null,
      a,
      n,
      d,
      i,
      s,
      r,
      zh
    ), t.context = bh(null), l = t.current, a = Ht(), a = bs(a), n = Vl(a), n.callback = null, Zl(l, n, a), l = a, t.current.lanes = l, Dn(t, l), fl(t), e[Ba] = t.current, xr(e), new ls(t);
  }, Ei.version = "19.3.1", Ei;
}
var qh;
function Oy() {
  if (qh) return kr.exports;
  qh = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (f) {
        console.error(f);
      }
  }
  return c(), kr.exports = My(), kr.exports;
}
var Ay = Oy();
const Ti = `function solve(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
}`, Gh = [
  { name: "Arrays", x: 70, y: 70, line: "main" },
  { name: "Strings", x: 250, y: 70, line: "main" },
  { name: "Hashing", x: 430, y: 70, line: "main" },
  { name: "Stacks", x: 610, y: 70, line: "main" },
  { name: "Binary search", x: 770, y: 70, line: "main" },
  { name: "Linked lists", x: 250, y: 170, line: "exp" },
  { name: "Trees", x: 430, y: 170, line: "exp" },
  { name: "Dynamic programming", x: 650, y: 170, line: "exp" }
];
function zy({ paused: c }) {
  const f = _.useRef(null), h = _.useRef(null), [o, y] = _.useState(!1), [M, A] = _.useState(0);
  _.useEffect(() => {
    const C = new IntersectionObserver(
      (G) => {
        for (const z of G)
          z.isIntersecting && (z.target.classList.add("seen"), z.target === h.current && y(!0), C.unobserve(z.target));
      },
      { threshold: 0.15 }
    );
    return f.current?.querySelectorAll("section").forEach((G) => C.observe(G)), () => C.disconnect();
  }, []), _.useEffect(() => {
    const C = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (c || C) {
      A(Ti.length);
      return;
    }
    if (!o) return;
    let G = 0;
    const z = window.setInterval(() => {
      G = Math.min(Ti.length, G + 4), A(G), G >= Ti.length && clearInterval(z);
    }, 32);
    return () => clearInterval(z);
  }, [o, c]);
  const Q = M >= Ti.length;
  return /* @__PURE__ */ u.jsx("section", { className: "guide", ref: f, "data-paused": c, children: /* @__PURE__ */ u.jsxs("div", { className: "page", children: [
    /* @__PURE__ */ u.jsx("ul", { className: "languages", "aria-label": "Supported languages", children: ["JavaScript", "Python", "Java", "C++", "C"].map((C) => /* @__PURE__ */ u.jsx("li", { children: C }, C)) }),
    /* @__PURE__ */ u.jsxs("section", { ref: h, className: "story-section", children: [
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
          "data-active": o,
          "data-done": Q,
          children: [
            /* @__PURE__ */ u.jsxs("div", { className: "story-editor panel", children: [
              /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "1 · Code in 5 languages" }),
              /* @__PURE__ */ u.jsxs("pre", { className: "story-code", "aria-label": "Sample solution code", children: [
                Ti.slice(0, M),
                !Q && !c && /* @__PURE__ */ u.jsx("span", { className: "caret-block" })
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
            Gh.map((C) => /* @__PURE__ */ u.jsxs("g", { className: "metro-station", children: [
              /* @__PURE__ */ u.jsx(
                "circle",
                {
                  cx: C.x,
                  cy: C.y,
                  r: "10",
                  className: "station-dot " + C.line
                }
              ),
              /* @__PURE__ */ u.jsx(
                "text",
                {
                  x: C.x,
                  y: C.y + (C.y < 120 ? -22 : 28),
                  textAnchor: "middle",
                  children: C.name
                }
              )
            ] }, C.name))
          ]
        }
      ) }),
      /* @__PURE__ */ u.jsx("ul", { className: "metro-chips", "aria-label": "Problem topics", children: Gh.map((C) => /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsx("a", { href: "#problems", children: C.name }) }, C.name)) })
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
      ].map(([C, G]) => /* @__PURE__ */ u.jsxs("details", { children: [
        /* @__PURE__ */ u.jsx("summary", { children: C }),
        /* @__PURE__ */ u.jsx("p", { children: G })
      ] }, C))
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
function Cy(c, f, h) {
  const o = c.getContext("2d"), y = matchMedia("(prefers-reduced-motion: reduce)");
  let M = !1, A = !1, Q, C, G = 0;
  const z = [0, 1].map((X) => Array.from({ length: X ? 86 : 245 }, () => [Math.random() * 1910, Math.random() * 1e3, Math.random()]));
  function b(X, ce) {
    const V = ce === 1;
    o.strokeStyle = V ? "#aadfff55" : "#86bfff33", o.lineWidth = V ? 1.7 : 1, o.beginPath();
    for (const [U, Z, Se] of z[ce]) {
      const I = (Z + X * ((V ? 750 : 330) + Se * 130)) % 1e3, fe = U - I * 0.21, R = (V ? 25 : 10) + Se * 9;
      o.moveTo(fe, I), o.lineTo(fe - R * 0.21, I + R);
    }
    if (o.stroke(), o.lineWidth = 1, !!V)
      for (let U = 0; U < 16; U++) {
        const Z = (X * 2.8 + U * 0.731) % 1;
        if (Z > 0.56) continue;
        const Se = 154 + U * 67 % 352, I = 854 - (Se - 154) * 0.035;
        for (const fe of [-1, 1]) Y(Se + fe * Z * 12, I - 65 * Z * (0.56 - Z), 3, 2, "#c1eaff99");
      }
  }
  function O(X) {
    for (let ce = 0; ce < 26; ce++) {
      const V = 26 + ce % 5 * 7, U = X * 1.6 + ce * 3, Z = (ce * 173 + X * V) % 980, Se = (ce * 719 + X * V * 1.5) % 1760 + Math.sin(U) * 13 - 44, I = 2 + Math.abs(Math.cos(U)) * 6;
      Y(Se, Z, I, 4, "#ea7586bb"), Y(Se + 2, Z - 2, I * 0.6, 3, "#ffced3");
    }
  }
  let L = -1;
  function Y(X, ce, V, U, Z) {
    o.fillStyle = Z, o.fillRect(Math.round(X), Math.round(ce), Math.round(V), Math.round(U));
  }
  function k(X, ce, V, U) {
    const Z = o.createRadialGradient(X, ce, 0, X, ce, V);
    Z.addColorStop(0, U), Z.addColorStop(1, "transparent"), o.fillStyle = Z, o.fillRect(X - V, ce - V, V * 2, V * 2);
  }
  function se(X, ce, V, U, Z) {
    const Se = Math.floor(X * 12) % 6, I = Math.max(0, 1 - Math.abs(Z - Math.round(Z)) * 6), fe = I * (2 - I) * 6, R = [[-6, 0, 4, -3], [-4, -2, 2, 0], [-2, -4, 0, 0], [4, -3, -6, 0], [2, 0, -4, -2], [0, 0, -2, -4]][Se], H = "#080e21", g = "#8296b9", q = "#253755";
    o.save(), o.translate(ce, V), o.scale(U / 34, U / 34), Y(-6, -1, 12, 1, "#0008"), o.translate(0, -fe - (Se % 3 === 0 ? 1 : 0));
    function F(he, me, $, m, B) {
      const te = Math.max(Math.abs($ - he), Math.abs(m - me));
      for (let le = 0; le <= te; le++) Y(he + ($ - he) * le / te, me + (m - me) * le / te, 3, 3, B);
    }
    for (const he of [0, 2]) {
      const me = R[he], $ = Math.round(me / 2) + 1, m = he ? H : q;
      F(-2, -8, $, -6, m), F($, -6, me, R[he + 1] - 3, m), Y(me, R[he + 1] - 1, 4, 1, g);
    }
    F(-2, -9, 1, -13, H), F(1, -12, -6, -10, q), Y(-3, -9, 6, 2, "#c23322"), Y(0, -18, 7, 6, H), Y(1, -19, 5, 1, g), Y(1, -16, 6, 2, "#f4a55c"), Y(4, -16, 2, 1, "white"), Y(-1, -13, 6, 2, "#ff492a");
    for (let he = 0; he < 13; he++) {
      const me = -13 - he * 0.21 + Math.sin(X * 10 - he * 0.6) * he * 0.11;
      Y(-he, me, 1, 2, he < 7 ? "#ff5531" : "#dc2814");
    }
    F(2, -11, 5, -9, q), Y(6, -11, 2, 3, H), o.restore();
  }
  function p(X, ce) {
    const V = (X + 8) % 24, U = Math.floor((X + 8) / 24);
    f && V >= 6 && L !== U && (L = U, h(U));
    const Z = 3.04 - V * 0.19;
    if (Z < -1.65) return;
    const Se = (H) => 590 + 940 / Math.max(0.77, H), I = (H) => 710 + (H - 590) * 0.051, fe = (H) => (H - 590) * 0.205;
    function R(H, g, q, F, he) {
      o.fillStyle = he, o.beginPath(), o.moveTo(H, I(H) - fe(H) * q), o.lineTo(g, I(g) - fe(g) * q), o.lineTo(g, I(g) - fe(g) * F), o.lineTo(H, I(H) - fe(H) * F), o.closePath(), o.fill();
    }
    o.save(), o.beginPath(), o.rect(590, 440, 903, 330), o.clip(), o.globalAlpha = Math.min(1, V / 2);
    for (let H = 8; H >= 0; H--) {
      const g = Z + H * 0.31, q = Se(g), F = Se(g + 0.305);
      if (F >= 1493) continue;
      const he = (me) => F + (q - F) * me;
      R(F, q, 1, 0, ce ? "#acb9be" : "#475568"), R(F, q, 1, 0.97, "#bec7ce"), R(F, q, 0.94, 0.88, "#253040"), R(F, q, 0.25, 0.18, "#ec4931"), R(F, q, 0.1, 0, "#142331");
      for (let me = 0; me < 9; me++) {
        const $ = he((me + 0.14) / 9), m = he((me + 0.92) / 9);
        me % 3 === 0 && R($, m, 0.86, 0.12, "#273648"), R($, m, 0.78, 0.41, "#0c1625"), R($ + 1, m - 1, 0.75, 0.44, ce ? "#485c74" : me % 2 ? "#ffda98" : "#ffba77"), R($, m, 0.56, 0.53, "#533c4477"), R(($ + m) / 2, ($ + m) / 2 + 1, 0.77, 0.42, "#242733"), !ce && me % 3 === 1 && R($ + 2, m - 2, 0.53, 0.44, "#6c4540");
      }
      if (H === 0) {
        const me = fe(q), $ = me * 0.72, m = I(q) - me;
        Y(q, m, $, me, "#253340"), Y(q + 2, m + 3, $ - 4, me * 0.69, "#080f1c"), Y(q + $ * 0.21, m + me * 0.065, $ * 0.58, me * 0.067, "#fa603f"), Y(q, m + me * 0.73, $, me * 0.09, "#fa4425");
        for (const B of [0.07, 0.57])
          Y(q + B * $, m + me * 0.2, $ * 0.36, me * 0.37, "#18283b"), Y(q + B * $, m + me * 0.7, $ * 0.24, me * 0.09, "#fff1cf"), k(q + (B + 0.12) * $, m + me * 0.75, $ * 0.38, "#ff9556cc");
      }
    }
    if (f) {
      const H = 4.25 - V * 0.31, g = Se(Z + H * 0.31);
      H > 0 && g < 1470 && se(X, g, I(g) - fe(g), fe(g), H);
    }
    o.restore();
  }
  function ie(X, ce) {
    if (ce) return;
    const V = 520 + (X + 6) % 27 * 34, U = 205 - (V - 520) * 0.157;
    if (!(V >= 1220)) {
      o.save(), o.globalAlpha = Math.max(0, Math.min(1, (V - 520) / 130, (1220 - V) / 80));
      for (let Z = 0; Z < 12; Z++) Y(V - 9 - Z * 5, U + 2 + Z * 0.8, 5, 1, "#d2e5ff" + (85 - Z * 6).toString(16).padStart(2, "0"));
      Y(V - 10, U, 21, 3, "#111e32"), Y(V - 9, U - 4, 3, 5, "#111e32"), Y(V - 3, U - 3, 5, 9, "#111e32"), Y(V + 9, U, 3, 2, "#ffeed5"), X % 1.8 < 0.24 && (Y(V - 10, U - 5, 3, 3, "#ff5037"), k(V - 9, U - 4, 12, "#ff5037bb")), o.restore();
    }
  }
  function P(X) {
    const ce = document.documentElement.dataset.theme === "light";
    o.clearRect(0, 0, 1672, 941), f && ie(X, ce), ce || b(X, 0), p(X, ce);
    for (let V = 0; V < 17; V++) {
      const U = 739 + Math.sin(V * 0.27 - X * 3) * V * 0.42;
      Y(208 - V * 2, U, 2, 12 - V * 0.6, ce ? "#cc2716" : "#b92114"), Y(208 - V * 2, U, 2, 2, "#ff4627");
    }
    if (ce) {
      O(X);
      for (let V = 0; V < 5; V++) {
        const U = (X * 38 + 710 + V * 25) % 1800, Z = 145 + Math.abs(V - 2) * 12, Se = Math.sin(X * 6 + V) * 6;
        o.strokeStyle = "#2f4567", o.lineWidth = 2, o.beginPath(), o.moveTo(U - 8, Z + Se), o.lineTo(U, Z), o.lineTo(U + 8, Z + Se), o.stroke(), o.lineWidth = 1;
      }
    } else {
      o.globalAlpha = 0.68 + 0.23 * Math.sin(X * 2.4) + 0.08 * Math.sin(X * 13), k(1474, 350, 124, "#ff301642");
      for (let V = 0; V < 10; V++) {
        const U = 745 + V * 76, Z = 741 + (U - 745) * 0.082;
        o.globalAlpha = 0.25 + 0.2 * Math.sin(X * 3 + V * 1.7), Y(U, Z, 7, 5, "#ffc496"), Y(U - 2, Z + 8, 11, 2, "#ff835c");
      }
      o.globalAlpha = 0.45 + 0.3 * Math.cos(X * 2.3), k(307, 627, 32, "#ff472f"), k(1233, 29, 18, "#ff4828"), o.globalAlpha = 1, b(X, 1);
    }
  }
  function ne(X) {
    X - C >= 30 && (G += Math.min(X - C, 90) / 1e3 * (f ? 1 : 0.5), C = X, P(G)), Q = requestAnimationFrame(ne);
  }
  function oe() {
    cancelAnimationFrame(Q);
    const X = M || y.matches || !A || document.hidden;
    P(G), C = performance.now(), X || (Q = requestAnimationFrame(ne));
  }
  const Ne = new IntersectionObserver(([X]) => {
    A = X.isIntersecting, oe();
  });
  Ne.observe(c);
  const J = new MutationObserver(oe);
  return J.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme"] }), document.addEventListener("visibilitychange", oe), y.addEventListener("change", oe), oe(), { pause(X) {
    M = X, oe();
  }, dispose() {
    cancelAnimationFrame(Q), Ne.disconnect(), J.disconnect(), document.removeEventListener("visibilitychange", oe), y.removeEventListener("change", oe);
  } };
}
var wy = nv();
function Pr(c) {
  const f = (c % 24 + 24) % 24;
  return f >= 5 && f < 8 ? "sunrise" : f >= 8 && f < 17 ? "day" : f >= 17 && f < 19 ? "sunset" : "night";
}
function iv(c) {
  try {
    return localStorage.getItem("codekar:" + c);
  } catch {
    return null;
  }
}
const is = Pr((/* @__PURE__ */ new Date()).getHours()), ss = iv("theme");
let Ai = ss === "light" ? "light" : ss === "dark" || is === "night" ? "dark" : "light", uv = ss === "light" ? is === "night" ? "day" : is : ss === "dark" ? "night" : is;
const eo = /* @__PURE__ */ new Set();
function sv(c) {
  return eo.add(c), () => eo.delete(c);
}
function cv() {
  return _.useSyncExternalStore(sv, () => Ai);
}
function Dy() {
  return _.useSyncExternalStore(sv, () => uv);
}
function _y() {
  const c = cv(), f = Dy(), [h, o] = _.useState(() => iv("dissolve") !== "false"), y = _.useRef(!1);
  _.useLayoutEffect(() => {
    document.documentElement.dataset.theme = c, document.documentElement.dataset.phase = f;
    try {
      localStorage.setItem("codekar:dissolve", String(h));
    } catch {
    }
  }, [c, f, h]);
  async function M(A) {
    if (y.current) return;
    const Q = () => {
      Ai = Ai === "light" ? "dark" : "light", uv = Ai === "dark" ? "night" : Pr((/* @__PURE__ */ new Date()).getHours()) === "night" ? "day" : Pr((/* @__PURE__ */ new Date()).getHours());
      try {
        localStorage.setItem("codekar:theme", Ai);
      } catch {
      }
      eo.forEach((z) => z());
    };
    if (!h || !document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      Q();
      return;
    }
    y.current = !0;
    const C = Ry(A.getBoundingClientRect()), G = document.startViewTransition(() => wy.flushSync(Q));
    try {
      await G.ready, document.documentElement.animate(C, {
        duration: 580,
        pseudoElement: "::view-transition-new(root)"
      });
    } catch {
    } finally {
      try {
        await G.finished;
      } finally {
        y.current = !1;
      }
    }
  }
  return [c, M, h, o];
}
function Ry(c) {
  const f = innerWidth, h = innerHeight, o = Math.max(18, Math.ceil(Math.max(f, h) / 52)), y = c.left + c.width / 2, M = c.top + c.height / 2, A = Math.hypot(Math.max(y, f - y), Math.max(M, h - M)), Q = 26, C = Array.from(
    { length: Math.ceil(h / o) },
    (G, z) => Array.from({ length: Math.ceil(f / o) }, (b, O) => {
      const L = Math.hypot(
        (O + 0.5) * o - y,
        (z + 0.5) * o - M
      );
      return Math.min(1, 0.74 * L / A + 0.26 * Math.random());
    })
  );
  return Array.from({ length: Q + 1 }, (G, z) => {
    let b = "M0 0Z";
    return C.forEach((O, L) => {
      let Y = -1;
      for (let k = 0; k <= O.length; k++)
        k < O.length && O[k] <= z / Q ? Y < 0 && (Y = k) : Y >= 0 && (b += "M" + Y * o + " " + L * o + "H" + k * o + "v" + o + "H" + Y * o + "Z", Y = -1);
    }), { clipPath: 'path("' + b + '")', easing: "steps(1, end)" };
  });
}
const Qh = [
  ["two-sum", "Two Sum", "Easy"],
  ["coin-change", "Coin Change", "Medium"],
  ["minimum-window", "Minimum Window", "Hard"],
  ["mirror-check", "Mirror Check", "Easy"]
];
function rv({
  home: c,
  paused: f,
  toggle: h
}) {
  const o = cv(), y = _.useRef(null), M = _.useRef(null), [A, Q] = _.useState(0), [C, G, z] = Qh[A % Qh.length];
  _.useEffect(() => {
    const O = Cy(y.current, c, Q);
    return M.current = O, () => {
      O.dispose(), M.current = null;
    };
  }, [c]), _.useEffect(() => M.current?.pause(f), [f]);
  const b = f ? "Play animation" : "Pause animation";
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "city", "aria-hidden": "true", children: [
      /* @__PURE__ */ u.jsx(
        "img",
        {
          className: o === "light" ? "day" : "night",
          src: o === "light" ? "assets/sunrise.webp" : "assets/midnight-clean.webp",
          alt: "",
          fetchPriority: "high"
        }
      ),
      c && /* @__PURE__ */ u.jsx("span", { className: "robot-gaze" }),
      /* @__PURE__ */ u.jsx("canvas", { ref: y, id: "world", width: "1672", height: "941" })
    ] }),
    c && /* @__PURE__ */ u.jsx("a", { href: "#problem/" + C, className: "departure", children: /* @__PURE__ */ u.jsxs("span", { children: [
      "Next stop: ",
      G,
      " · ",
      z
    ] }, A) }),
    /* @__PURE__ */ u.jsx(
      "button",
      {
        type: "button",
        id: "motion-toggle",
        "aria-label": b,
        title: b,
        onClick: h,
        children: f ? "▶" : "Ⅱ"
      }
    )
  ] });
}
const Xh = [
  "One problem closer.",
  "Make it work. Then faster.",
  "Small wins stack up.",
  "Stuck? Trade a hint.",
  "One more test case."
];
function Uy({ paused: c }) {
  const [f, h] = _.useState(0), [o, y] = _.useState(!1);
  return _.useEffect(() => {
    if (c) return;
    const M = matchMedia("(prefers-reduced-motion: reduce)");
    let A;
    const Q = window.setInterval(() => {
      document.hidden || M.matches || (y(!0), A = window.setTimeout(() => {
        M.matches || h((C) => (C + 1) % Xh.length), y(!1);
      }, 260));
    }, 6500);
    return () => {
      clearInterval(Q), clearTimeout(A), y(!1);
    };
  }, [c]), /* @__PURE__ */ u.jsx("b", { id: "motivation", style: { opacity: o ? 0 : 1 }, children: Xh[f] });
}
let _a = "", fs = "", no = 0, ov, fv;
function dv() {
  _a && (ds(), window.dispatchEvent(new Event("signed-out")));
}
function Da() {
  _a && Date.now() >= no && dv();
}
function Hy(c) {
  try {
    const f = c.split(".")[1].replaceAll("-", "+").replaceAll("_", "/"), { exp: h } = JSON.parse(atob(f));
    if (Number.isSafeInteger(h) && h * 1e3 > Date.now()) return h * 1e3;
  } catch {
  }
  throw Error("Invalid or expired session. Please log in again.");
}
function ds() {
  clearTimeout(ov), clearTimeout(fv), no = 0, _a = "", fs = "";
}
async function _l(c, f, h = !0, o = "") {
  h && Da();
  const y = _a, M = { Accept: "application/json, text/plain" };
  if (h) {
    if (!y) throw Error("Log in to continue.");
    M.Authorization = "Bearer " + y;
  }
  o && (M["X-Demo"] = o), f && (M["Content-Type"] = "application/json");
  let A;
  try {
    A = await fetch("/api/" + c, {
      method: f ? "POST" : "GET",
      body: JSON.stringify(f),
      headers: M,
      cache: "no-store",
      redirect: "error",
      credentials: "omit",
      signal: AbortSignal.timeout(c === "arena" && f?.action === "attempt" ? 32e3 : 15e3)
    });
  } catch {
    throw Error(c === "arena" ? "Local arena unavailable." : f && h ? "Could not confirm submission. Check My submissions before retrying." : "Could not reach CodeKar. Check your connection and try again.");
  }
  if (h && y !== _a) throw Error("Session changed.");
  if (!A.ok)
    throw h && A.status === 401 && dv(), Error({
      400: "Check the fields and try again.",
      401: h ? "Please sign in again." : "Incorrect username or password.",
      403: "Access denied.",
      404: "This item is no longer available.",
      409: "That username or email is already registered.",
      429: "Too many attempts. Please wait before retrying."
    }[A.status] || "The server could not complete this request.");
  if (c === "auth/logout") return;
  if (f && c !== "auth/login" && c !== "arena") {
    if (A.status !== 201) throw Error("The server did not confirm the save. Check before retrying.");
    return;
  }
  if (!A.headers.get("content-type")?.includes("json")) throw Error("Expected a CodeKar API response. Open the Spring app.");
  let Q;
  try {
    Q = await A.json();
  } catch {
    throw Error("Invalid server response. Please try again.");
  }
  if (h && y !== _a) throw Error("Session changed.");
  return Q;
}
async function By(c, f) {
  const h = await _l("arena", c, !f, f);
  if (h.error) throw Error(h.error);
  return h;
}
async function mv(c, f, h = () => !0) {
  const o = await _l("auth/login", { username: c, password: f }, !1);
  if (typeof o?.token != "string" || typeof o.username != "string" || !o.username)
    throw Error("Incomplete login response.");
  if (!h()) return;
  const y = Hy(o.token);
  ds(), no = y;
  const M = y - Date.now();
  ov = setTimeout(() => window.dispatchEvent(new Event("session-warning")), Math.max(0, M - 12e4)), fv = setTimeout(Da, M + 10), _a = o.token, fs = o.username;
}
const hv = (c) => _l("auth/register", c, !1), vv = () => _l("auth/logout", {});
function ms(c) {
  if (!c) throw Error("Unexpected data from CodeKar. Try again.");
}
const gv = (c) => Number.isSafeInteger(c) && c > 0, yv = (c) => Ci(c?.slug) && typeof c.title == "string" && ["EASY", "MEDIUM", "HARD"].includes(c.difficulty);
async function Ly() {
  const c = await _l("problems");
  return ms(Array.isArray(c) && c.every(yv)), c;
}
async function Yy() {
  const c = await _l("users/me/submissions");
  return ms(Array.isArray(c) && c.every((f) => gv(f?.id) && typeof f.language == "string" && typeof f.verdict == "string")), c;
}
async function qy(c) {
  if (!gv(c)) throw Error("Invalid submission.");
  const f = await _l("submissions/" + c);
  return ms(f?.id === c && Ci(f.problemSlug) && typeof f.code == "string"), f;
}
function Ci(c) {
  return typeof c == "string" && /^[a-z0-9-]{1,220}$/i.test(c);
}
async function Gy(c) {
  if (!Ci(c)) throw Error("Invalid problem link.");
  const f = await _l("problems/" + c);
  return ms(yv(f) && f.slug === c && typeof f.statement == "string"), f;
}
async function Qy(c, f, h) {
  if (!Ci(c)) throw Error("Invalid problem.");
  await _l("problems/" + c + "/submissions", { language: f, code: h });
}
const Xy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: By,
  checkExpiry: Da,
  clearSession: ds,
  history: Yy,
  listProblems: Ly,
  login: mv,
  logout: vv,
  problem: Gy,
  register: hv,
  submission: qy,
  submit: Qy,
  get username() {
    return fs;
  },
  validSlug: Ci
}, Symbol.toStringTag, { value: "Module" })), us = document.documentElement.dataset.preview === "true";
function Vy({ motion: c }) {
  return /* @__PURE__ */ u.jsxs("section", { className: c.paused ? "hero still" : "hero", children: [
    /* @__PURE__ */ u.jsx(rv, { home: !0, ...c }),
    /* @__PURE__ */ u.jsxs("div", { className: "hero-content", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "hero-badge", children: [
        /* @__PURE__ */ u.jsx("span", { "aria-hidden": "true" }),
        /* @__PURE__ */ u.jsx(Uy, { paused: c.paused })
      ] }),
      /* @__PURE__ */ u.jsxs("h1", { className: "hero-title", children: [
        /* @__PURE__ */ u.jsx("strong", { children: "Less scroll." }),
        " ",
        /* @__PURE__ */ u.jsx("span", { children: "More code." })
      ] }),
      /* @__PURE__ */ u.jsx("p", { className: "hero-description", children: us ? "Practice in five languages. Try a battle against a simulated opponent." : "Practice DSA. Race a friend. Trade hints when you get stuck." }),
      /* @__PURE__ */ u.jsxs("div", { className: "hero-actions", children: [
        /* @__PURE__ */ u.jsx("a", { href: "#problems", className: "btn-primary", children: "Start practicing →" }),
        /* @__PURE__ */ u.jsx("a", { className: "btn-secondary", href: "#battles", children: "Try a battle" })
      ] })
    ] })
  ] });
}
function Zy({
  signup: c,
  motion: f,
  notice: h,
  done: o
}) {
  const [y, M] = _.useState(!1), [A, Q] = _.useState(!1), [C, G] = _.useState(h), z = _.useRef(!0);
  _.useEffect(
    () => () => {
      z.current = !1;
    },
    []
  );
  async function b(O) {
    if (O.preventDefault(), y || us) return;
    const L = Object.fromEntries(new FormData(O.currentTarget)), Y = String(L.password);
    if (!Y.trim() || Y.length < 8 || Y.length > 24 || new TextEncoder().encode(Y).length > 72) {
      G(
        "Use 8–24 characters, including a non-space character, within 72 bytes."
      ), O.currentTarget.querySelector("#password")?.focus();
      return;
    }
    M(!0), G("");
    try {
      c ? await hv(L) : await mv(L.username, Y, () => z.current), z.current && o(c);
    } catch (k) {
      z.current && G(String(k));
    } finally {
      z.current && M(!1);
    }
  }
  return /* @__PURE__ */ u.jsxs("section", { id: "auth", children: [
    /* @__PURE__ */ u.jsx(rv, { home: !1, ...f }),
    /* @__PURE__ */ u.jsxs("div", { className: "auth-card", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "ticket-line", children: [
        /* @__PURE__ */ u.jsx("img", { width: "36", height: "36", src: "assets/byte.svg", alt: "" }),
        /* @__PURE__ */ u.jsx("span", { children: "Practice club" })
      ] }),
      /* @__PURE__ */ u.jsx("h1", { id: "auth-title", children: c ? "Create account" : "Welcome back." }),
      /* @__PURE__ */ u.jsx("p", { id: "intro", children: us ? "Sign-in is unavailable on this preview. Continue as a guest." : c ? "Choose a username with letters, numbers or underscores." : "Log in to pick up where you left off." }),
      /* @__PURE__ */ u.jsxs("button", { type: "button", className: "action google", disabled: !0, children: [
        /* @__PURE__ */ u.jsx("b", { "aria-hidden": "true", children: "G" }),
        " Sign in with Google ",
        /* @__PURE__ */ u.jsx("small", { children: "Preview" })
      ] }),
      /* @__PURE__ */ u.jsxs("form", { onSubmit: b, method: "post", id: "credentials", children: [
        /* @__PURE__ */ u.jsxs("fieldset", { disabled: us || y, children: [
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
                type: A ? "text" : "password",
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
                onClick: () => Q(!A),
                "aria-label": A ? "Hide password" : "Show password",
                children: A ? "Hide" : "Show"
              }
            )
          ] }),
          /* @__PURE__ */ u.jsx("button", { className: "action primary", id: "authenticate", children: y ? "Please wait…" : c ? "Create account" : "Log in" })
        ] }),
        /* @__PURE__ */ u.jsx("p", { role: "status", id: "auth-status", children: C })
      ] }),
      /* @__PURE__ */ u.jsx("span", { id: "prompt", children: c ? "Already have an account?" : "New to CodeKar?" }),
      " ",
      /* @__PURE__ */ u.jsx("a", { id: "switch", href: c ? "#login" : "#signup", children: c ? "Log in" : "Create account" }),
      /* @__PURE__ */ u.jsx("div", { className: "ticket-bottom", children: /* @__PURE__ */ u.jsx("a", { className: "action primary", href: "#guest", children: "Continue as guest ↗" }) })
    ] })
  ] });
}
const Ky = [
  ["problems", "Practice"],
  ["battles", "Battles"],
  ["tournaments", "Tournaments"],
  ["dashboard", "Progress"],
  ["history", "Submissions"]
];
function ky({
  page: c,
  session: f
}) {
  const [h, o] = _.useState(
    null
  ), [y, M, A, Q] = _y(), C = _.useRef(null), G = _.useRef(null), z = _.useRef(null), b = _.useRef(null), [O, L] = _.useState({
    x: 0,
    visible: !1
  }), { username: Y, guest: k, onLogout: se } = f, p = h === "profile" || h === "settings", ie = c === "studio" ? "problems" : c, P = () => o(null);
  return _.useEffect(P, [c, Y]), _.useLayoutEffect(() => {
    const ne = G.current;
    if (!ne) return;
    const oe = () => {
      const J = ne.querySelector(
        'a[aria-current="page"]'
      );
      if (!J || ne.offsetParent === null) {
        L((ce) => ce.visible ? { x: 0, visible: !1 } : ce);
        return;
      }
      const X = Math.round(J.offsetLeft + J.offsetWidth / 2);
      L({ x: X, visible: !0 });
    };
    oe();
    const Ne = new ResizeObserver(oe);
    return Ne.observe(ne), () => Ne.disconnect();
  }, [ie]), _.useEffect(() => {
    if (!h) return;
    function ne(J) {
      C.current?.contains(J.target) || P();
    }
    function oe(J) {
      J.key === "Escape" && (P(), (h === "mobile" ? z : b).current?.focus());
    }
    const Ne = matchMedia("(max-width: 1020px)");
    return Ne.addEventListener("change", P), document.addEventListener("pointerdown", ne), document.addEventListener("focusin", ne), document.addEventListener("keydown", oe), () => {
      Ne.removeEventListener("change", P), document.removeEventListener("pointerdown", ne), document.removeEventListener("focusin", ne), document.removeEventListener("keydown", oe);
    };
  }, [h]), /* @__PURE__ */ u.jsx("header", { className: "shell", children: /* @__PURE__ */ u.jsxs(
    "nav",
    {
      ref: C,
      "aria-label": "Main",
      onClick: (ne) => {
        ne.target instanceof Element && ne.target.closest("a") && P();
      },
      children: [
        /* @__PURE__ */ u.jsxs("a", { className: "brand", href: "#home", children: [
          /* @__PURE__ */ u.jsx("img", { width: "32", height: "32", alt: "", src: "assets/byte.svg" }),
          " CodeKar"
        ] }),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            ref: z,
            className: "nav-icon mobile-toggle",
            "aria-label": "Navigation menu",
            "aria-controls": "destinations",
            "aria-expanded": h === "mobile",
            onClick: () => o(h === "mobile" ? null : "mobile"),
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
            ref: G,
            className: "links",
            "data-open": h === "mobile",
            children: [
              Ky.map(([ne, oe]) => /* @__PURE__ */ u.jsx(
                "a",
                {
                  href: "#" + ne,
                  "aria-current": ie === ne ? "page" : void 0,
                  children: oe
                },
                ne
              )),
              /* @__PURE__ */ u.jsx(
                "span",
                {
                  className: "nav-train",
                  "aria-hidden": "true",
                  "data-visible": O.visible,
                  style: { transform: `translateX(${O.x}px)` },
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
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              className: "nav-icon",
              id: "theme",
              "aria-label": "Switch to " + (y === "dark" ? "light" : "dark") + " mode",
              onClick: (ne) => {
                P(), M(ne.currentTarget);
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
              ref: b,
              className: "profile-trigger",
              "aria-label": "Profile menu, " + (Y || "signed out"),
              "aria-expanded": p,
              "aria-controls": "profile-panel",
              onClick: () => o(p ? null : "profile"),
              children: [
                /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ u.jsx("circle", { cx: "12", cy: "8", r: "4" }),
                  /* @__PURE__ */ u.jsx("path", { d: "M4 21a8 7 0 0 1 16 0" })
                ] }),
                /* @__PURE__ */ u.jsx("span", { children: k ? "Guest" : Y || "Account" }),
                /* @__PURE__ */ u.jsx("svg", { className: "caret", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx("path", { d: "m4 6 4 4 4-4" }) })
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { id: "profile-panel", hidden: !p, children: [
            /* @__PURE__ */ u.jsx(
              "a",
              {
                href: "#profile",
                "aria-current": c === "profile" ? "page" : void 0,
                children: "Profile"
              }
            ),
            !Y && /* @__PURE__ */ u.jsx("a", { href: "#guest", children: "Continue as guest" }),
            /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                "aria-controls": "preferences",
                "aria-expanded": h === "settings",
                onClick: () => o(h === "settings" ? "profile" : "settings"),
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
                    checked: A,
                    onChange: (ne) => Q(ne.target.checked)
                  }
                ),
                " ",
                "Pixel dissolve"
              ] }),
              /* @__PURE__ */ u.jsx("small", { children: "Reduced motion on your device takes priority." })
            ] }),
            (!Y || k) && /* @__PURE__ */ u.jsx("a", { href: "#login", children: "Log in" }),
            !Y && /* @__PURE__ */ u.jsx("a", { href: "#signup", children: "Create account" }),
            Y && /* @__PURE__ */ u.jsx(
              "button",
              {
                id: "logout",
                onClick: () => {
                  P(), se();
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
const Vh = ["#ff452d", "#ffae77", "#ffcd87", "#fff5e5", "#7ee0b8"];
function Jy({
  trigger: c,
  paused: f
}) {
  const h = _.useRef(null);
  return _.useEffect(() => {
    if (!c || f) return;
    const o = matchMedia("(prefers-reduced-motion: reduce)");
    if (o.matches) return;
    const y = h.current;
    if (!y) return;
    const M = y.getContext("2d");
    if (!M) return;
    const A = () => {
      y.width = window.innerWidth, y.height = window.innerHeight;
    };
    A(), window.addEventListener("resize", A);
    const Q = [], C = 5;
    for (let O = 0; O < C; O++) {
      const L = y.width * (0.2 + 0.6 * Math.random()), Y = y.height * (0.18 + 0.35 * Math.random()), k = Vh[O % Vh.length];
      for (let se = 0; se < 24; se++) {
        const p = Math.PI * 2 * se / 24 + (Math.random() - 0.5) * 0.2, ie = 2.2 + Math.random() * 4.2;
        Q.push({
          x: L,
          y: Y,
          vx: Math.cos(p) * ie,
          vy: Math.sin(p) * ie - 1,
          color: k,
          life: 1 + O * 0.14
        });
      }
    }
    let G = 0, z = performance.now();
    function b(O) {
      if (f || o.matches) {
        M.clearRect(0, 0, y.width, y.height);
        return;
      }
      const L = Math.min(0.05, (O - z) / 1e3);
      z = O, M.clearRect(0, 0, y.width, y.height);
      let Y = !1;
      for (const k of Q) {
        if (k.life > 1) {
          k.life -= L, Y = !0;
          continue;
        }
        k.life <= 0 || (Y = !0, k.x += k.vx * 60 * L, k.y += k.vy * 60 * L, k.vy += 4.5 * L, k.life -= L * 0.72, M.globalAlpha = Math.max(0, Math.min(1, k.life)), M.fillStyle = k.color, M.fillRect(Math.round(k.x / 3) * 3, Math.round(k.y / 3) * 3, 4, 4));
      }
      M.globalAlpha = 1, Y ? G = requestAnimationFrame(b) : M.clearRect(0, 0, y.width, y.height);
    }
    return G = requestAnimationFrame(b), () => {
      cancelAnimationFrame(G), window.removeEventListener("resize", A), M.clearRect(0, 0, y.width, y.height);
    };
  }, [c, f]), !c || f ? null : /* @__PURE__ */ u.jsx(
    "canvas",
    {
      ref: h,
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
function Fy({ route: c, label: f }) {
  const h = _.useRef(c), [o, y] = _.useState(!1);
  return _.useEffect(() => {
    if (h.current === c || (h.current = c, matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    y(!0);
    const M = window.setTimeout(() => y(!1), 420);
    return () => clearTimeout(M);
  }, [c]), o ? /* @__PURE__ */ u.jsxs("div", { className: "train-doors", "aria-hidden": "true", children: [
    /* @__PURE__ */ u.jsx("div", { className: "door left" }),
    /* @__PURE__ */ u.jsx("div", { className: "door right" }),
    /* @__PURE__ */ u.jsx("span", { className: "door-sign", children: f })
  ] }) : null;
}
function zi({ label: c, title: f }) {
  return /* @__PURE__ */ u.jsxs("div", { className: "page-heading", children: [
    /* @__PURE__ */ u.jsx("div", { className: "kicker", children: c }),
    /* @__PURE__ */ u.jsx("h1", { children: f })
  ] });
}
const Zh = /* @__PURE__ */ new Set([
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
]), $y = {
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
    hint1: "Compare matching characters from the outside in.",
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
}, Mi = [3, 7, 30];
function io(c = /* @__PURE__ */ new Date()) {
  const f = c.getFullYear(), h = String(c.getMonth() + 1).padStart(2, "0"), o = String(c.getDate()).padStart(2, "0");
  return `${f}-${h}-${o}`;
}
function dl(c, f) {
  const [h, o, y] = c.split("-").map(Number), M = new Date(Date.UTC(h, o - 1, y + f)), A = M.getUTCFullYear(), Q = String(M.getUTCMonth() + 1).padStart(2, "0"), C = String(M.getUTCDate()).padStart(2, "0");
  return `${A}-${Q}-${C}`;
}
function pv(c) {
  return "codekar:revision:" + c;
}
function bv(c) {
  try {
    const f = localStorage.getItem(pv(c));
    if (!f) return {};
    const h = JSON.parse(f);
    if (!h || typeof h != "object" || Array.isArray(h))
      return {};
    const o = {};
    for (const [y, M] of Object.entries(h)) {
      if (!M || typeof M != "object") continue;
      const A = M;
      (A.stage === 0 || A.stage === 1 || A.stage === 2 || A.stage === 3) && typeof A.dueDate == "string" && /^\d{4}-\d{2}-\d{2}$/.test(A.dueDate) && typeof A.lastReviewed == "string" && (o[y] = {
        slug: y,
        stage: A.stage,
        dueDate: A.dueDate,
        lastReviewed: A.lastReviewed
      });
    }
    return o;
  } catch {
    return {};
  }
}
function Wy(c, f) {
  try {
    return localStorage.setItem(pv(c), JSON.stringify(f)), !0;
  } catch {
    return !1;
  }
}
function Iy(c, f, h, o = io()) {
  const y = c[f];
  return y ? y.stage === 3 ? h ? c : {
    ...c,
    [f]: {
      slug: f,
      stage: 0,
      dueDate: dl(o, Mi[0]),
      lastReviewed: o
    }
  } : h && o < y.dueDate ? c : h ? y.stage === 0 ? {
    ...c,
    [f]: {
      slug: f,
      stage: 1,
      dueDate: dl(o, Mi[1]),
      lastReviewed: o
    }
  } : y.stage === 1 ? {
    ...c,
    [f]: {
      slug: f,
      stage: 2,
      dueDate: dl(o, Mi[2]),
      lastReviewed: o
    }
  } : {
    ...c,
    [f]: {
      slug: f,
      stage: 3,
      dueDate: o,
      lastReviewed: o
    }
  } : {
    ...c,
    [f]: {
      slug: f,
      stage: 0,
      dueDate: dl(o, Mi[0]),
      lastReviewed: o
    }
  } : h ? {
    ...c,
    [f]: {
      slug: f,
      stage: 0,
      dueDate: dl(o, Mi[0]),
      lastReviewed: o
    }
  } : c;
}
function Py(c = io()) {
  return {
    "two-sum": {
      slug: "two-sum",
      stage: 0,
      dueDate: c,
      lastReviewed: dl(c, -3)
    },
    "peak-profit": {
      slug: "peak-profit",
      stage: 1,
      dueDate: dl(c, 2),
      lastReviewed: dl(c, -5)
    },
    "max-streak": {
      slug: "max-streak",
      stage: 2,
      dueDate: dl(c, 12),
      lastReviewed: dl(c, -18)
    }
  };
}
const Oi = (c) => c && c[0].toUpperCase() + c.slice(1).toLowerCase();
function ep(c) {
  try {
    const f = localStorage.getItem(c);
    return new Set(f ? JSON.parse(f) : []);
  } catch {
    return /* @__PURE__ */ new Set();
  }
}
function Kh(c) {
  try {
    localStorage.setItem("codekar:last-problem", c);
  } catch {
  }
}
function tp() {
  try {
    return localStorage.getItem("codekar:last-problem");
  } catch {
    return null;
  }
}
function lp({
  rows: c,
  guest: f,
  ready: h,
  user: o = ""
}) {
  const [y, M] = _.useState({
    topic: "",
    difficulty: "",
    status: "",
    query: ""
  }), [A, Q] = _.useState(""), [C, G] = _.useState("Number"), [z, b] = _.useState(
    () => ep("codekar:bookmarks")
  ), [O, L] = _.useState(null), [Y, k] = _.useState({}), se = (g) => {
    b((q) => {
      const F = new Set(q);
      F.has(g) ? F.delete(g) : F.add(g);
      try {
        localStorage.setItem("codekar:bookmarks", JSON.stringify([...F]));
      } catch {
      }
      return F;
    });
  }, p = (g, q = !1) => {
    Kh(g);
    try {
      q ? sessionStorage.setItem("codekar:review-slug", g) : sessionStorage.removeItem("codekar:review-slug");
    } catch {
    }
    location.hash = "problem/" + g;
  }, ie = io(), P = _.useMemo(
    () => f ? Py(ie) : bv("account:" + o),
    [f, o, ie]
  ), ne = Object.values(P).filter((g) => g.stage < 3 && g.dueDate <= ie).map((g) => ({
    ...g,
    title: c.find((q) => q.slug === g.slug)?.title || g.slug
  })), oe = Object.values(P).filter((g) => g.stage < 3 && g.dueDate > ie).sort((g, q) => g.dueDate.localeCompare(q.dueDate)).slice(0, 4).map((g) => ({
    ...g,
    title: c.find((q) => q.slug === g.slug)?.title || g.slug
  })), Ne = Object.values(P).filter(
    (g) => g.stage === 3
  ).length, J = _.useMemo(() => [...new Set(c.map((g) => g.topic))], [c]), X = _.useMemo(
    () => [...new Set(c.map((g) => g.status))],
    [c]
  ), ce = ["EASY", "MEDIUM", "HARD"], V = c.map((g, q) => ({ ...g, n: q + 1 })).filter((g) => A === "start" && !Zh.has(g.slug) ? !1 : g.title.toLowerCase().includes(y.query.trim().toLowerCase()) && ["topic", "difficulty", "status"].every(
    (q) => !y[q] || g[q] === y[q]
  ));
  C === "Title" && V.sort((g, q) => g.title.localeCompare(q.title)), C === "Difficulty" && V.sort(
    (g, q) => ce.indexOf(g.difficulty) - ce.indexOf(q.difficulty)
  ), C === "Bookmarked" && V.sort(
    (g, q) => Number(z.has(q.slug)) - Number(z.has(g.slug))
  );
  const U = (g) => g.filter((q) => q.status === "Solved").length, Z = c.filter((g) => Zh.has(g.slug)), Se = c.length ? Math.floor(Date.now() / 864e5) % c.length : 0, I = c[Se], fe = tp(), R = c.find((g) => g.slug === fe) || c[0], H = Object.entries(y).filter(([, g]) => !!g);
  return /* @__PURE__ */ u.jsxs("div", { className: "practice-shell", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "practice-meta", children: [
      /* @__PURE__ */ u.jsx("p", { className: "practice-status-line", children: f ? "Guest mode · Sample progress (not graded)" : h ? "Local grading · Five languages" : "Local grading offline · Solutions still save" }),
      /* @__PURE__ */ u.jsxs("div", { className: "practice-quick", "aria-label": "Quick start", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "quick-card revision-card", children: [
          /* @__PURE__ */ u.jsxs("small", { children: [
            f ? "Revision queue · Sample" : "Revision queue",
            Ne > 0 ? ` · ${Ne} mastered` : ""
          ] }),
          /* @__PURE__ */ u.jsxs("strong", { children: [
            "Due today (",
            ne.length,
            ")"
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "revision-links", children: [
            ne.length > 0 ? ne.slice(0, 2).map((g) => /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                className: "revision-btn",
                onClick: () => p(g.slug, !0),
                children: [
                  "Review ",
                  g.title,
                  " →"
                ]
              },
              g.slug
            )) : /* @__PURE__ */ u.jsx("span", { className: "quick-muted", children: "Nothing due today" }),
            oe.length > 0 && /* @__PURE__ */ u.jsxs("span", { className: "quick-muted", children: [
              "Next:",
              " ",
              oe.slice(0, 2).map((g) => `${g.title} (${g.dueDate.slice(5)})`).join(", ")
            ] })
          ] })
        ] }),
        I && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "quick-card",
            onClick: () => p(I.slug),
            children: [
              /* @__PURE__ */ u.jsx("small", { children: "Problem of the day" }),
              /* @__PURE__ */ u.jsx("strong", { children: I.title }),
              /* @__PURE__ */ u.jsx("span", { className: I.difficulty, children: Oi(I.difficulty) })
            ]
          }
        ),
        R && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "quick-card",
            onClick: () => p(R.slug),
            children: [
              /* @__PURE__ */ u.jsx("small", { children: "Continue where you left off" }),
              /* @__PURE__ */ u.jsx("strong", { children: R.title }),
              /* @__PURE__ */ u.jsx("span", { className: "quick-link", children: "Resume →" })
            ]
          }
        ),
        c.length > 0 && /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "action secondary random-btn",
            onClick: () => p(c[Math.floor(Math.random() * c.length)].slug),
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
              className: A === "start" ? "sheet-btn active" : "sheet-btn",
              "aria-pressed": A === "start",
              onClick: () => Q(A === "start" ? "" : "start"),
              children: [
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsxs("strong", { children: [
                    "Start here (",
                    Z.length,
                    ")"
                  ] }),
                  /* @__PURE__ */ u.jsxs("small", { children: [
                    U(Z),
                    "/",
                    Z.length,
                    " solved"
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx(
                  "progress",
                  {
                    max: Math.max(1, Z.length),
                    value: U(Z)
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: A === "all" ? "sheet-btn active" : "sheet-btn",
              "aria-pressed": A === "all",
              onClick: () => Q(A === "all" ? "" : "all"),
              children: [
                /* @__PURE__ */ u.jsxs("div", { children: [
                  /* @__PURE__ */ u.jsxs("strong", { children: [
                    "Interview basics (",
                    c.length,
                    ")"
                  ] }),
                  /* @__PURE__ */ u.jsxs("small", { children: [
                    U(c),
                    "/",
                    c.length,
                    " solved"
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx(
                  "progress",
                  {
                    max: Math.max(1, c.length),
                    value: U(c)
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
              className: y.topic === "" ? "topic-btn active" : "topic-btn",
              onClick: () => M({ ...y, topic: "" }),
              children: [
                /* @__PURE__ */ u.jsx("span", { children: "All topics" }),
                /* @__PURE__ */ u.jsx("small", { children: c.length })
              ]
            }
          ) }),
          J.map((g) => {
            const q = c.filter((F) => F.topic === g).length;
            return /* @__PURE__ */ u.jsx("li", { children: /* @__PURE__ */ u.jsxs(
              "button",
              {
                type: "button",
                className: y.topic === g ? "topic-btn active" : "topic-btn",
                onClick: () => M({ ...y, topic: y.topic === g ? "" : g }),
                children: [
                  /* @__PURE__ */ u.jsx("span", { children: g }),
                  /* @__PURE__ */ u.jsx("small", { children: q })
                ]
              }
            ) }, g);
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
              value: y.query,
              onChange: (g) => M({ ...y, query: g.target.value })
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by topic",
              value: y.topic,
              onChange: (g) => M({ ...y, topic: g.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All topics" }),
                J.map((g) => /* @__PURE__ */ u.jsx("option", { value: g, children: g }, g))
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by difficulty",
              value: y.difficulty,
              onChange: (g) => M({ ...y, difficulty: g.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All difficulties" }),
                ce.map((g) => /* @__PURE__ */ u.jsx("option", { value: g, children: Oi(g) }, g))
              ]
            }
          ),
          /* @__PURE__ */ u.jsxs(
            "select",
            {
              "aria-label": "Filter by status",
              disabled: !h,
              value: y.status,
              onChange: (g) => M({ ...y, status: g.target.value }),
              children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "All statuses" }),
                X.map((g) => /* @__PURE__ */ u.jsx("option", { value: g, children: g }, g))
              ]
            }
          ),
          /* @__PURE__ */ u.jsx(
            "select",
            {
              "aria-label": "Sort by",
              value: C,
              onChange: (g) => G(g.target.value),
              children: ["Number", "Title", "Difficulty", "Bookmarked"].map((g) => /* @__PURE__ */ u.jsx("option", { children: g }, g))
            }
          )
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "practice-chips", role: "status", children: [
          /* @__PURE__ */ u.jsxs("span", { className: "chip-count", children: [
            V.length,
            " of ",
            c.length,
            " problems"
          ] }),
          A && /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: "chip",
              onClick: () => Q(""),
              children: [
                A === "start" ? "Start here (10)" : "Interview basics (25)",
                " ",
                "×"
              ]
            }
          ),
          H.map(([g, q]) => /* @__PURE__ */ u.jsxs(
            "button",
            {
              type: "button",
              className: "chip",
              onClick: () => M({ ...y, [g]: "" }),
              children: [
                g === "difficulty" ? Oi(q) : q,
                " ×"
              ]
            },
            g
          )),
          (H.length > 0 || A) && /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              className: "chip-clear",
              onClick: () => {
                M({ query: "", topic: "", difficulty: "", status: "" }), Q("");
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
          /* @__PURE__ */ u.jsx("tbody", { children: V.map((g) => {
            const q = O === g.slug, F = $y[g.slug], he = Y[g.slug] ?? 0, me = z.has(g.slug);
            return /* @__PURE__ */ u.jsxs(_.Fragment, { children: [
              /* @__PURE__ */ u.jsxs(
                "tr",
                {
                  className: q ? "practice-row selected" : "practice-row",
                  onClick: () => p(g.slug),
                  children: [
                    /* @__PURE__ */ u.jsx(
                      "td",
                      {
                        className: "col-status",
                        "aria-label": g.status,
                        title: g.status,
                        children: /* @__PURE__ */ u.jsx(
                          "span",
                          {
                            className: g.status === "Solved" ? "status-dot solved" : g.status === "Attempted" ? "status-dot tried" : "status-dot",
                            children: g.status === "Solved" ? "✓" : g.status === "Attempted" ? "◐" : "○"
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ u.jsx("td", { className: "col-title", children: /* @__PURE__ */ u.jsxs("div", { className: "row-title-cell", children: [
                      /* @__PURE__ */ u.jsxs("span", { className: "row-num", children: [
                        g.n,
                        "."
                      ] }),
                      /* @__PURE__ */ u.jsx(
                        "a",
                        {
                          href: "#problem/" + g.slug,
                          onClick: ($) => {
                            $.stopPropagation(), Kh(g.slug);
                          },
                          children: g.title
                        }
                      ),
                      F && /* @__PURE__ */ u.jsx(
                        "button",
                        {
                          type: "button",
                          className: "hint-toggle",
                          "aria-expanded": q,
                          onClick: ($) => {
                            $.stopPropagation(), L(q ? null : g.slug);
                          },
                          children: q ? "Hide hints" : "Hints"
                        }
                      )
                    ] }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-topic", children: /* @__PURE__ */ u.jsx("span", { className: "topic-tag", children: g.topic }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-diff", children: /* @__PURE__ */ u.jsx("span", { className: g.difficulty, children: Oi(g.difficulty) }) }),
                    /* @__PURE__ */ u.jsx("td", { className: "col-save", children: /* @__PURE__ */ u.jsx(
                      "button",
                      {
                        type: "button",
                        className: me ? "bookmark-btn on" : "bookmark-btn",
                        "aria-label": me ? `Remove bookmark for ${g.title}` : `Bookmark ${g.title}`,
                        "aria-pressed": me,
                        onClick: ($) => {
                          $.stopPropagation(), se(g.slug);
                        },
                        children: me ? "★" : "☆"
                      }
                    ) })
                  ]
                }
              ),
              q && F && /* @__PURE__ */ u.jsx("tr", { className: "hint-drawer-row", children: /* @__PURE__ */ u.jsx("td", { colSpan: 5, children: /* @__PURE__ */ u.jsxs("div", { className: "hint-drawer", children: [
                /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => k(($) => ({
                        ...$,
                        [g.slug]: Math.max(1, he)
                      })),
                      children: he >= 1 ? "Hint 1 shown" : "Show hint 1"
                    }
                  ),
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => k(($) => ({
                        ...$,
                        [g.slug]: Math.max(2, he)
                      })),
                      children: he >= 2 ? "Hint 2 shown" : "Show hint 2"
                    }
                  ),
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      onClick: () => k(($) => ({
                        ...$,
                        [g.slug]: 3
                      })),
                      children: he >= 3 ? "Approach shown" : "Show approach"
                    }
                  )
                ] }),
                he >= 1 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Hint 1:" }),
                  " ",
                  F.hint1
                ] }),
                he >= 2 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Hint 2:" }),
                  " ",
                  F.hint2
                ] }),
                he >= 3 && /* @__PURE__ */ u.jsxs("p", { children: [
                  /* @__PURE__ */ u.jsx("strong", { children: "Approach:" }),
                  " ",
                  F.approach,
                  " ",
                  /* @__PURE__ */ u.jsxs("span", { className: "complexity-pill", children: [
                    "Time ",
                    F.time,
                    " · Space ",
                    F.space
                  ] })
                ] })
              ] }) }) })
            ] }, g.slug);
          }) })
        ] }) }),
        !V.length && /* @__PURE__ */ u.jsx("p", { className: "empty-state", children: c.length ? "No matching problems. Try another title or clear your filters." : "No problems published yet." })
      ] }),
      /* @__PURE__ */ u.jsxs("aside", { className: "practice-progress panel", "aria-label": "Your progress", children: [
        /* @__PURE__ */ u.jsx("div", { className: "kicker", children: f ? "Progress · Sample data" : "Your progress" }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-total", children: [
          /* @__PURE__ */ u.jsxs("strong", { children: [
            U(c),
            " / ",
            c.length
          ] }),
          /* @__PURE__ */ u.jsx("span", { children: "solved" })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-section", children: [
          /* @__PURE__ */ u.jsx("h3", { children: "By difficulty" }),
          ce.map((g) => {
            const q = c.filter((he) => he.difficulty === g), F = U(q);
            return /* @__PURE__ */ u.jsxs("div", { className: "progress-row", children: [
              /* @__PURE__ */ u.jsx("span", { className: g, children: Oi(g) }),
              /* @__PURE__ */ u.jsx("progress", { max: Math.max(1, q.length), value: F }),
              /* @__PURE__ */ u.jsxs("small", { children: [
                F,
                "/",
                q.length
              ] })
            ] }, g);
          })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "progress-section", children: [
          /* @__PURE__ */ u.jsx("h3", { children: "By topic" }),
          J.map((g) => {
            const q = c.filter((he) => he.topic === g), F = U(q);
            return /* @__PURE__ */ u.jsxs("div", { className: "progress-row", children: [
              /* @__PURE__ */ u.jsx("span", { className: "progress-topic-name", children: g }),
              /* @__PURE__ */ u.jsx("progress", { max: Math.max(1, q.length), value: F }),
              /* @__PURE__ */ u.jsxs("small", { children: [
                F,
                "/",
                q.length
              ] })
            ] }, g);
          })
        ] })
      ] })
    ] })
  ] });
}
const ap = (c, f, h) => "codekar:draft:" + JSON.stringify([c, f, h]), cs = {
  JS: ["JavaScript", "js"],
  PYTHON: ["Python", "py"],
  JAVA: ["Java", "java"],
  CPP: ["C++", "cpp"],
  C: ["C", "c"]
}, rs = /* @__PURE__ */ new Map();
function kh(c, f) {
  if (rs.has(c)) return rs.get(c);
  try {
    return localStorage.getItem(c) ?? f;
  } catch {
    return f;
  }
}
function np(c, f) {
  rs.set(c, f);
  try {
    return localStorage.setItem(c, f), rs.delete(c), !0;
  } catch {
    return !1;
  }
}
function xv({ api: c, slug: f }) {
  const [h, o] = _.useState(""), [y, M] = _.useState(""), [A, Q] = _.useState(""), [C, G] = _.useState(), [z, b] = _.useState(), [O, L] = _.useState(""), [Y, k] = _.useState(0);
  if (_.useEffect(() => {
    let p = !0;
    async function ie() {
      const P = (await c.history()).slice().sort((oe, Ne) => Ne.id - oe.id), ne = [];
      for (let oe = 0; oe < P.length; oe += 4) {
        if (!p) return;
        const Ne = await Promise.all(
          P.slice(oe, oe + 4).map(async (J) => J.problemSlug && J.code !== void 0 ? J : { ...J, ...await c.submission(J.id) })
        );
        ne.push(...Ne.filter((J) => !f || J.problemSlug === f)), p && ne.length && b([...ne]);
      }
      p && b(ne);
    }
    return ie().catch((P) => {
      p && L(P.message);
    }), () => {
      p = !1;
    };
  }, [c, f, Y]), O)
    return /* @__PURE__ */ u.jsxs("p", { role: "alert", children: [
      O,
      " ",
      /* @__PURE__ */ u.jsx(
        "button",
        {
          className: "action",
          onClick: () => {
            L(""), k(Y + 1);
          },
          children: "Retry"
        }
      )
    ] });
  if (!z) return /* @__PURE__ */ u.jsx("p", { role: "status", children: "Loading submissions…" });
  const se = z.filter(
    (p) => (!h || p.language === h) && (!y || p.verdict === y) && p.problemSlug?.replaceAll("-", " ").toLowerCase().includes(A.trim().toLowerCase())
  );
  return /* @__PURE__ */ u.jsxs("div", { id: "records", className: "min-w-0", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "flex gap-2 flex-wrap my-4", children: [
      !f && /* @__PURE__ */ u.jsx(
        "input",
        {
          "aria-label": "Find problem",
          placeholder: "Find problem",
          type: "search",
          value: A,
          onChange: (p) => Q(p.target.value)
        }
      ),
      /* @__PURE__ */ u.jsxs(
        "select",
        {
          "aria-label": "Language filter",
          value: h,
          onChange: (p) => o(p.target.value),
          children: [
            /* @__PURE__ */ u.jsx("option", { value: "", children: "All languages" }),
            [...new Set(z.map((p) => p.language))].map((p) => /* @__PURE__ */ u.jsx("option", { value: p, children: cs[p]?.[0] || p }, p))
          ]
        }
      ),
      /* @__PURE__ */ u.jsxs(
        "select",
        {
          "aria-label": "Verdict filter",
          value: y,
          onChange: (p) => M(p.target.value),
          children: [
            /* @__PURE__ */ u.jsx("option", { value: "", children: "All verdicts" }),
            [...new Set(z.map((p) => p.verdict))].map((p) => /* @__PURE__ */ u.jsx("option", { children: p }, p))
          ]
        }
      )
    ] }),
    se.length ? /* @__PURE__ */ u.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ u.jsxs("table", { className: "text-left w-full", children: [
      /* @__PURE__ */ u.jsx("thead", { children: /* @__PURE__ */ u.jsxs("tr", { children: [
        /* @__PURE__ */ u.jsx("th", { children: "Problem" }),
        /* @__PURE__ */ u.jsx("th", { children: "Language" }),
        /* @__PURE__ */ u.jsx("th", { children: "Verdict" }),
        /* @__PURE__ */ u.jsx("th", { children: "Date" })
      ] }) }),
      /* @__PURE__ */ u.jsx("tbody", { children: se.map((p) => /* @__PURE__ */ u.jsxs(_.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("tr", { children: [
          /* @__PURE__ */ u.jsx("td", { children: /* @__PURE__ */ u.jsxs(
            "button",
            {
              className: "action capitalize",
              "aria-expanded": p.id === C,
              onClick: () => G(C === p.id ? void 0 : p.id),
              children: [
                "#",
                p.id,
                " ",
                p.problemSlug?.replaceAll("-", " ")
              ]
            }
          ) }),
          /* @__PURE__ */ u.jsx("td", { children: cs[p.language]?.[0] || p.language }),
          /* @__PURE__ */ u.jsx("td", { children: p.verdict }),
          /* @__PURE__ */ u.jsx("td", { children: p.createdAt ? new Date(p.createdAt).toLocaleString() : "—" })
        ] }),
        p.id === C && /* @__PURE__ */ u.jsx("tr", { children: /* @__PURE__ */ u.jsxs("td", { colSpan: 4, children: [
          /* @__PURE__ */ u.jsx("a", { href: "#problem/" + p.problemSlug, children: "Open problem →" }),
          /* @__PURE__ */ u.jsx("pre", { children: p.code })
        ] }) })
      ] }, p.id)) })
    ] }) }) : /* @__PURE__ */ u.jsxs("p", { className: "empty-state", children: [
      z.length ? "No matching submissions. Clear your filters to see all attempts." : "No submissions yet. Pick a problem to submit your first solution.",
      " ",
      /* @__PURE__ */ u.jsx("a", { href: "#problems", children: "Browse problems →" })
    ] })
  ] });
}
const Dl = {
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
}, ip = {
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
}, up = {
  CPP: { pair: "vector<int>", array: "vector<int>", bool: "bool", string: "string", tree: "Node*", list: "ListNode*" },
  C: { pair: "int*", array: "int*", bool: "bool", string: "char*", tree: "Node*", list: "ListNode*" },
  JAVA: { pair: "int[]", array: "int[]", bool: "boolean", string: "String", tree: "Node", list: "ListNode" }
};
function Jh(c, f) {
  const { args: h } = Dl[c];
  if (f === "JS") return "function solve(" + h + `) {
    
}`;
  if (f === "PYTHON") return "def solve(" + h + `):
    pass`;
  const [o, ...y] = ip[c], M = f === "JAVA", A = f === "C", Q = up[f], C = h.split(", ").map((G, z) => {
    const b = y[z];
    return A && b === "array" ? "int *" + G + ", int length" : (Q[b] || b) + " " + G;
  }).join(", ");
  return (M ? "public static " : "") + (Q[o] || o) + " solve(" + C + `) {
    
}`;
}
let Fh;
function sp() {
  return Fh ??= new Promise((c, f) => {
    const h = document.createElement("link");
    h.rel = "stylesheet", h.href = "assets/monaco.css", h.onload = () => c(), h.onerror = () => {
      Fh = void 0, h.remove(), f(Error("Styles unavailable"));
    }, document.head.append(h);
  });
}
function cp(c) {
  const f = Math.floor(c / 60), h = c % 60;
  return String(f).padStart(2, "0") + ":" + String(h).padStart(2, "0");
}
function rp({
  item: c,
  catalog: f = [],
  user: h,
  guest: o,
  api: y,
  children: M,
  submit: A,
  runBench: Q
}) {
  const { slug: C } = c, [G, z] = _.useState(!1), [b, O] = _.useState(() => {
    try {
      return sessionStorage.getItem("codekar:review-slug") === C;
    } catch {
      return !1;
    }
  }), [L, Y] = _.useState(
    "code"
  ), [k, se] = _.useState(44), [p, ie] = _.useState(62), [P, ne] = _.useState(!1), [oe, Ne] = _.useState("JS"), [J, X] = _.useState("cases"), [ce, V] = _.useState(!1), [U, Z] = _.useState(null), [Se, I] = _.useState(0), [fe, R] = _.useState(null), [H, g] = _.useState(""), [q, F] = _.useState(!1), [he, me] = _.useState(0), [$, m] = _.useState(null), B = _.useRef(null), te = _.useRef(0), le = ap(o ? "guest" : "account:" + h, C, oe), Ee = () => Object.hasOwn(Dl, C) ? Jh(C, oe) : "", [ye, ze] = _.useState(
    () => b ? Ee() : kh(le, Ee())
  ), [ue, re] = _.useState(
    o ? "Preview: code isn't graded here. Drafts stay in this browser." : "Drafts stay in this browser."
  ), pt = _.useRef(ye), Ra = _.useRef(null);
  _.useEffect(() => {
    const W = Object.hasOwn(Dl, C) ? Jh(C, oe) : "", pe = b ? W : kh(le, W);
    pt.current = pe, ze(pe), Ra.current?.(pe);
  }, [le, C, oe, b]), _.useEffect(() => {
    B.current?.focus({ preventScroll: !0 });
    let W = Date.now();
    const pe = () => {
      W = Date.now();
    }, De = ["keydown", "pointerdown", "wheel", "input"];
    De.forEach((ft) => document.addEventListener(ft, pe));
    const Jt = setInterval(() => {
      !document.hidden && Date.now() - W < 6e4 && (te.current++, me((ft) => ft + 1));
    }, 1e3);
    return () => {
      clearInterval(Jt), De.forEach((ft) => document.removeEventListener(ft, pe));
    };
  }, []), _.useEffect(() => {
    if (!P) return;
    const W = document.querySelectorAll(
      ".shell,#skip,#split article,#divider,#cases-panel,#h-divider,#studio > .studio-bar"
    );
    W.forEach((De) => De.inert = !0);
    const pe = (De) => {
      De.key === "Escape" && !De.defaultPrevented && ne(!1);
    };
    return document.addEventListener("keydown", pe), () => {
      document.removeEventListener("keydown", pe), W.forEach((De) => De.inert = !1);
    };
  }, [P]);
  const ml = (W) => se(Math.max(26, Math.min(62, Math.round(W)))), Mt = (W) => ie(Math.max(32, Math.min(78, Math.round(W)))), Ze = Dl[C], we = Ze?.example || "", [mt, Lt] = we.includes(" → ") ? we.split(" → ") : [we, ""], bt = f.findIndex((W) => W.slug === C), hl = bt > 0 ? f[bt - 1] : null, vl = bt >= 0 && bt < f.length - 1 ? f[bt + 1] : null;
  function Rl(W) {
    if (pt.current = W, ze(W), b) {
      re("Review mode · Old draft kept safely.");
      return;
    }
    re(
      np(le, W) ? "Draft saved locally." : "Storage unavailable. Download to keep your draft."
    );
  }
  async function zn() {
    if (!ye.trim() || ye.length > 5e4)
      return X("results"), Y("result"), re("Enter 1–50,000 characters.");
    const W = J === "custom" && H.trim() ? H.trim() : mt;
    if (J === "custom" && H.trim())
      try {
        JSON.parse(H);
      } catch {
        return X("results"), Y("result"), re("Custom input must be valid JSON.");
      }
    if (X("results"), Y("result"), o) {
      m({
        status: "preview",
        input: W || "—",
        output: "Preview: code isn't graded here",
        expected: Lt || "—"
      }), re("Preview: code isn't graded here.");
      return;
    }
    F(!0), re("Running…");
    const pe = performance.now();
    try {
      const De = await A(ye, oe, te.current), Jt = Math.max(1, Math.round(performance.now() - pe));
      te.current = 0;
      const ft = De.toUpperCase().includes("ACCEPTED"), Ha = De.match(/(\d+)\s*\/\s*(\d+)/);
      m({
        status: ft ? "pass" : "fail",
        input: W || "—",
        output: De,
        expected: Lt || "All tests pass",
        runtimeMs: Jt,
        passedCount: Ha ? Number(Ha[1]) : void 0,
        totalCount: Ha ? Number(Ha[2]) : void 0
      }), re(De);
    } catch (De) {
      m({
        status: "fail",
        input: W || "—",
        output: String(De),
        expected: Lt || "—"
      }), re(String(De));
    } finally {
      F(!1);
    }
  }
  async function Ua() {
    if (!ye.trim() || ye.length > 5e4)
      return X("results"), Y("result"), re("Enter 1–50,000 characters.");
    F(!0), X("results"), Y("result"), re("Submitting…");
    const W = performance.now();
    try {
      const pe = await A(ye, oe, te.current), De = Math.max(1, Math.round(performance.now() - W));
      if (te.current = 0, b) {
        O(!1);
        try {
          sessionStorage.removeItem("codekar:review-slug");
        } catch {
        }
      }
      if (z(!1), o)
        m({
          status: "preview",
          input: mt || "—",
          output: "Preview: code isn't graded here",
          expected: Lt || "—"
        });
      else {
        const Jt = pe.toUpperCase().includes("ACCEPTED"), ft = pe.match(/(\d+)\s*\/\s*(\d+)/);
        m({
          status: Jt ? "pass" : "fail",
          input: mt || "—",
          output: pe,
          expected: Lt || "All tests pass",
          runtimeMs: De,
          passedCount: ft ? Number(ft[1]) : void 0,
          totalCount: ft ? Number(ft[2]) : void 0
        });
      }
      re(
        pe + (pt.current !== ye ? " Submitted the previous draft." : "")
      );
    } catch (pe) {
      re(String(pe));
    } finally {
      F(!1);
    }
  }
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "studio-bar", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "studio-nav", children: [
        /* @__PURE__ */ u.jsx("a", { className: "action secondary", href: "#problems", children: "Problem list" }),
        /* @__PURE__ */ u.jsxs("div", { className: "studio-pager", "aria-label": "Problem navigation", children: [
          hl ? /* @__PURE__ */ u.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + hl.slug,
              "aria-label": "Previous problem: " + hl.title,
              title: "Prev: " + hl.title,
              children: "←"
            }
          ) : /* @__PURE__ */ u.jsx("span", { className: "icon-btn disabled", "aria-disabled": "true", children: "←" }),
          vl ? /* @__PURE__ */ u.jsx(
            "a",
            {
              className: "icon-btn",
              href: "#problem/" + vl.slug,
              "aria-label": "Next problem: " + vl.title,
              title: "Next: " + vl.title,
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
            disabled: q,
            onClick: zn,
            children: "Run"
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "primary action",
            id: "submit",
            disabled: q,
            onClick: Ua,
            children: o ? "Save attempt" : "Submit"
          }
        )
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "studio-timer", "aria-label": "Session timer", children: /* @__PURE__ */ u.jsx("span", { children: cp(he) }) })
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "mobile-tabs", role: "tablist", "aria-label": "Studio views", children: [
      ["problem", "Problem"],
      ["code", "Code"],
      ["result", "Result"]
    ].map(([W, pe]) => /* @__PURE__ */ u.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        className: "action",
        "aria-selected": L === W,
        onClick: () => Y(W),
        children: pe
      },
      W
    )) }),
    /* @__PURE__ */ u.jsxs(
      "div",
      {
        id: "split",
        "data-mobile-tab": L,
        style: {
          "--left": k + "%",
          "--editor-h": p + "%"
        },
        children: [
          /* @__PURE__ */ u.jsxs("article", { className: "panel studio-left", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "tools compact-tabs", children: [
              ["Description", ...b ? [] : ["Submissions"]].map(
                (W, pe) => /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": G === !!pe,
                    onClick: () => z(!!pe),
                    children: W
                  },
                  W
                )
              ),
              b && /* @__PURE__ */ u.jsx("span", { className: "preview-note", children: "Review mode · Submissions & hints hidden until submit" })
            ] }),
            /* @__PURE__ */ u.jsx("h1", { ref: B, tabIndex: -1, id: "title", children: c.title }),
            G ? /* @__PURE__ */ u.jsx(xv, { api: y, slug: C }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
              /* @__PURE__ */ u.jsxs("div", { className: "problem-tags", children: [
                /* @__PURE__ */ u.jsx("span", { className: c.difficulty, children: c.difficulty }),
                Ze?.topic && /* @__PURE__ */ u.jsx("span", { className: "topic-pill", children: Ze.topic }),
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
              we && !c.examples && /* @__PURE__ */ u.jsxs("p", { id: "example", children: [
                "Example · ",
                we
              ] })
            ] }),
            /* @__PURE__ */ u.jsx("div", { id: "match", children: M })
          ] }),
          /* @__PURE__ */ u.jsx(
            "div",
            {
              role: "separator",
              tabIndex: 0,
              "aria-orientation": "vertical",
              "aria-valuemin": 26,
              "aria-valuemax": 62,
              "aria-valuenow": k,
              id: "divider",
              "aria-label": "Resize problem panel",
              onPointerDown: (W) => W.currentTarget.setPointerCapture(W.pointerId),
              onPointerMove: (W) => {
                if (!W.currentTarget.hasPointerCapture(W.pointerId)) return;
                const pe = W.currentTarget.parentElement.getBoundingClientRect();
                ml(100 * (W.clientX - pe.left) / pe.width);
              },
              onKeyDown: (W) => {
                ["ArrowLeft", "ArrowRight"].includes(W.key) && (W.preventDefault(), ml(k + (W.key === "ArrowLeft" ? -2 : 2)));
              }
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { id: "right-pane", children: [
            /* @__PURE__ */ u.jsx("section", { id: "editor", className: "panel" + (P ? " full" : ""), children: /* @__PURE__ */ u.jsx(
              op,
              {
                lang: oe,
                language: Ne,
                slug: C,
                full: P,
                expand: ne,
                busy: q,
                code: ye,
                edit: Rl,
                initial: Ee,
                current: pt,
                sync: Ra,
                notify: re
              },
              oe
            ) }),
            /* @__PURE__ */ u.jsx(
              "div",
              {
                role: "separator",
                tabIndex: 0,
                "aria-orientation": "horizontal",
                "aria-valuemin": 32,
                "aria-valuemax": 78,
                "aria-valuenow": p,
                id: "h-divider",
                "aria-label": "Resize editor and console",
                onPointerDown: (W) => W.currentTarget.setPointerCapture(W.pointerId),
                onPointerMove: (W) => {
                  if (!W.currentTarget.hasPointerCapture(W.pointerId)) return;
                  const pe = W.currentTarget.parentElement.getBoundingClientRect();
                  Mt(100 * (W.clientY - pe.top) / pe.height);
                },
                onKeyDown: (W) => {
                  ["ArrowUp", "ArrowDown"].includes(W.key) && (W.preventDefault(), Mt(p + (W.key === "ArrowUp" ? -3 : 3)));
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
                    "aria-pressed": J === "cases",
                    onClick: () => X("cases"),
                    children: "Test cases"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": J === "custom",
                    onClick: () => X("custom"),
                    children: "Custom input"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": J === "results",
                    onClick: () => X("results"),
                    children: "Results"
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": J === "speed",
                    onClick: () => X("speed"),
                    children: "Speed check"
                  }
                ),
                o && /* @__PURE__ */ u.jsx("span", { className: "preview-note", children: "Preview: code isn't graded here" }),
                /* @__PURE__ */ u.jsx("a", { href: "#history", className: "ml-auto", children: "My submissions →" })
              ] }),
              J === "cases" ? /* @__PURE__ */ u.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ u.jsx("div", { className: "case-tabs", children: /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    className: "action",
                    "aria-pressed": Se === 0,
                    onClick: () => I(0),
                    children: "Case 1"
                  }
                ) }),
                /* @__PURE__ */ u.jsxs("div", { className: "case-grid", children: [
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Input" }),
                    /* @__PURE__ */ u.jsx("pre", { children: mt || "—" })
                  ] }),
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ u.jsx("pre", { children: Lt || "—" })
                  ] })
                ] })
              ] }) : J === "custom" ? /* @__PURE__ */ u.jsxs("div", { className: "case-box", children: [
                /* @__PURE__ */ u.jsxs("label", { className: "kicker", htmlFor: "custom-input", children: [
                  "Custom input (",
                  Ze?.args || "args",
                  ")"
                ] }),
                /* @__PURE__ */ u.jsx(
                  "textarea",
                  {
                    id: "custom-input",
                    rows: 3,
                    spellCheck: !1,
                    placeholder: "Enter JSON arguments...",
                    value: H,
                    onChange: (W) => g(W.target.value)
                  }
                )
              ] }) : J === "speed" ? /* @__PURE__ */ u.jsx("div", { className: "case-box speed-box", children: o || document.documentElement.dataset.preview === "true" ? /* @__PURE__ */ u.jsx("p", { className: "preview-note", children: "Speed check needs the local judge. No timings are shown in Guest Mode or the hosted preview." }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
                /* @__PURE__ */ u.jsxs("div", { className: "speed-head", children: [
                  /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      className: "action secondary",
                      disabled: ce || $?.status !== "pass" || !Q,
                      onClick: async () => {
                        if (Q) {
                          V(!0), Z(null);
                          try {
                            Z(await Q(ye));
                          } catch (W) {
                            Z({ error: String(W) });
                          } finally {
                            V(!1);
                          }
                        }
                      },
                      children: ce ? "Measuring…" : "Run speed check"
                    }
                  ),
                  $?.status !== "pass" && /* @__PURE__ */ u.jsx("small", { className: "quick-muted", children: "Pass all tests first to enable Speed check." }),
                  U?.estimate && /* @__PURE__ */ u.jsx("span", { className: "runtime-pill", children: U.estimate })
                ] }),
                U?.error && /* @__PURE__ */ u.jsx("p", { role: "alert", children: U.error }),
                U?.points && U.points.length > 0 && /* @__PURE__ */ u.jsxs("div", { className: "speed-grid", children: [
                  /* @__PURE__ */ u.jsx(fp, { points: U.points }),
                  /* @__PURE__ */ u.jsxs("table", { className: "speed-table", children: [
                    /* @__PURE__ */ u.jsx("thead", { children: /* @__PURE__ */ u.jsxs("tr", { children: [
                      /* @__PURE__ */ u.jsx("th", { children: "Size" }),
                      /* @__PURE__ */ u.jsx("th", { children: "Median (ms)" }),
                      /* @__PURE__ */ u.jsx("th", { children: "Status" })
                    ] }) }),
                    /* @__PURE__ */ u.jsx("tbody", { children: U.points.map((W) => /* @__PURE__ */ u.jsxs("tr", { children: [
                      /* @__PURE__ */ u.jsx("td", { children: W.size.toLocaleString() }),
                      /* @__PURE__ */ u.jsx("td", { children: W.ms === null ? "—" : W.ms }),
                      /* @__PURE__ */ u.jsx("td", { children: W.status })
                    ] }, W.size)) })
                  ] })
                ] })
              ] }) }) : /* @__PURE__ */ u.jsxs("div", { className: "case-box", children: [
                $ && /* @__PURE__ */ u.jsxs("div", { className: "result-head", children: [
                  /* @__PURE__ */ u.jsx("span", { className: "verdict-pill " + $.status, children: $.status === "pass" ? "Passed" : $.status === "fail" ? "Needs fix" : "Preview" }),
                  $.runtimeMs !== void 0 && /* @__PURE__ */ u.jsxs("span", { className: "runtime-pill", children: [
                    "Runtime: ",
                    $.runtimeMs,
                    " ms"
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx("p", { id: "result", role: "status", children: ue }),
                o && /* @__PURE__ */ u.jsxs(
                  "div",
                  {
                    className: "signal-track guest",
                    "aria-label": "Preview signals: code is not graded in Guest Mode",
                    children: [
                      /* @__PURE__ */ u.jsx("div", { className: "signal-lamps", children: [0, 1, 2, 3].map((W) => /* @__PURE__ */ u.jsx(
                        "span",
                        {
                          className: "signal-lamp grey",
                          title: `Case ${W + 1}: ungraded preview`
                        },
                        W
                      )) }),
                      /* @__PURE__ */ u.jsx("span", { className: "preview-note", children: "Preview: code isn't graded here" })
                    ]
                  }
                ),
                !o && $?.totalCount !== void 0 && $.totalCount > 0 && /* @__PURE__ */ u.jsxs(
                  "div",
                  {
                    className: "signal-track",
                    "aria-label": `Test signals: ${$.passedCount ?? 0} of ${$.totalCount} passed`,
                    children: [
                      /* @__PURE__ */ u.jsx("span", { className: "signal-train", "aria-hidden": "true", children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 24 12", fill: "none", children: [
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
                      ] }) }),
                      /* @__PURE__ */ u.jsx("div", { className: "signal-lamps", children: Array.from(
                        { length: $.totalCount },
                        (W, pe) => {
                          const De = pe < ($.passedCount ?? 0);
                          return /* @__PURE__ */ u.jsx(
                            "button",
                            {
                              type: "button",
                              className: De ? "signal-lamp pass" : "signal-lamp fail",
                              "aria-pressed": fe === pe,
                              "aria-label": De ? `Test ${pe + 1}: passed` : `Test ${pe + 1}: failed. Click for details`,
                              title: De ? `Test ${pe + 1}: passed` : `Test ${pe + 1}: failed`,
                              onClick: () => R(
                                (Jt) => Jt === pe ? null : pe
                              )
                            },
                            pe
                          );
                        }
                      ) })
                    ]
                  }
                ),
                !o && fe !== null && $ && /* @__PURE__ */ u.jsxs("div", { className: "case-grid signal-detail", children: [
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsxs("span", { className: "kicker", children: [
                      "Test ",
                      fe + 1,
                      " · Input"
                    ] }),
                    /* @__PURE__ */ u.jsx("pre", { children: $.input })
                  ] }),
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Your output" }),
                    /* @__PURE__ */ u.jsx("pre", { children: $.output })
                  ] }),
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ u.jsx("pre", { children: $.expected })
                  ] })
                ] }),
                $ && /* @__PURE__ */ u.jsxs("div", { className: "case-grid", children: [
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Input" }),
                    /* @__PURE__ */ u.jsx("pre", { children: $.input })
                  ] }),
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Your output" }),
                    /* @__PURE__ */ u.jsx("pre", { children: $.output })
                  ] }),
                  /* @__PURE__ */ u.jsxs("div", { children: [
                    /* @__PURE__ */ u.jsx("span", { className: "kicker", children: "Expected" }),
                    /* @__PURE__ */ u.jsx("pre", { children: $.expected })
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
function op({
  lang: c,
  language: f,
  slug: h,
  full: o,
  expand: y,
  busy: M,
  code: A,
  edit: Q,
  initial: C,
  current: G,
  sync: z,
  notify: b
}) {
  const [O, L] = _.useState(!1), Y = _.useRef(null), k = _.useRef(null);
  _.useEffect(() => {
    let p = !0, ie;
    const P = new URL("assets/monaco.js", document.baseURI).href;
    return Promise.all([
      import(
        /* @vite-ignore */
        P
      ),
      sp(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => [])
    ]).then(([ne]) => {
      if (!p) return;
      const oe = ne.mount(
        Y.current,
        G.current,
        c,
        Q,
        () => k.current?.click()
      );
      z.current = oe.set, ie = oe.dispose, L(!0);
    }).catch(() => {
      p && b("Basic editor active. Download and submit still work.");
    }), () => {
      p = !1, ie?.();
    };
  }, []);
  const se = cs[c][1];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsxs("div", { className: "tools editor-toolbar", children: [
      /* @__PURE__ */ u.jsx(
        "select",
        {
          id: "lang",
          disabled: M,
          "aria-label": "Programming language",
          value: c,
          onChange: (p) => f(p.target.value),
          children: Object.entries(cs).map(([p, ie]) => /* @__PURE__ */ u.jsx("option", { value: p, children: ie[0] }, p))
        }
      ),
      /* @__PURE__ */ u.jsxs("span", { id: "filename", children: [
        "solution.",
        se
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
                await navigator.clipboard.writeText(A), b("Code copied.");
              } catch {
                b("Clipboard unavailable. Copy manually.");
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
              confirm("Replace this draft with starter code?") && (Q(C()), z.current?.(C()));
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
            ref: k,
            "aria-label": "Download solution",
            title: "Download solution",
            onClick: () => {
              const p = document.createElement("a");
              p.download = h + "." + se, p.href = URL.createObjectURL(
                new Blob([A], { type: "text/plain" })
              ), p.click(), setTimeout(() => URL.revokeObjectURL(p.href), 1e4);
            },
            children: /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ u.jsx("path", { d: "M12 3v12m0 0-4-4m4 4 4-4M4 19h16" }) })
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "icon-btn",
            "aria-label": o ? "Exit fullscreen" : "Fullscreen editor",
            title: o ? "Exit fullscreen" : "Fullscreen",
            "aria-pressed": o,
            onClick: () => y(!o),
            children: /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: o ? /* @__PURE__ */ u.jsx("path", { d: "M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" }) : /* @__PURE__ */ u.jsx("path", { d: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" }) })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("div", { ref: Y, id: "monaco", hidden: !O }),
    /* @__PURE__ */ u.jsx(
      "textarea",
      {
        id: "source",
        hidden: O,
        "aria-label": "Solution",
        spellCheck: !1,
        value: A,
        maxLength: 5e4,
        onChange: (p) => Q(p.target.value)
      }
    )
  ] });
}
function fp({
  points: c
}) {
  const f = c.filter((G) => G.ms !== null);
  if (!f.length) return null;
  const h = Math.max(1, ...f.map((G) => G.ms)), o = Math.max(1, ...c.map((G) => G.size)), y = 280, M = 120, A = 18, Q = (G, z) => [
    A + G / o * (y - A * 2),
    M - A - z / h * (M - A * 2)
  ], C = f.map((G) => Q(G.size, G.ms).join(",")).join(" ");
  return /* @__PURE__ */ u.jsxs(
    "svg",
    {
      className: "speed-chart",
      viewBox: `0 0 ${y} ${M}`,
      role: "img",
      "aria-label": "Input size vs median runtime in milliseconds",
      children: [
        /* @__PURE__ */ u.jsx("line", { x1: A, y1: M - A, x2: y - A, y2: M - A, stroke: "var(--border)" }),
        /* @__PURE__ */ u.jsx("line", { x1: A, y1: A, x2: A, y2: M - A, stroke: "var(--border)" }),
        /* @__PURE__ */ u.jsx(
          "polyline",
          {
            fill: "none",
            stroke: "var(--signal)",
            strokeWidth: "2.5",
            points: C
          }
        ),
        f.map((G) => {
          const [z, b] = Q(G.size, G.ms);
          return /* @__PURE__ */ u.jsx("circle", { cx: z, cy: b, r: "3.5", fill: "var(--peach)" }, G.size);
        })
      ]
    }
  );
}
function $h({
  name: c,
  self: f,
  winner: h,
  sample: o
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
        o ? "Sample badges" : "Match badges",
        " ·",
        " ",
        h ? "Round winner" : "Contender"
      ] })
    ] })
  ] });
}
function Wh({ count: c }) {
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
function Ih({
  seconds: c,
  overtime: f
}) {
  const h = String(Math.floor(c / 60)).padStart(2, "0"), o = String(c % 60).padStart(2, "0");
  return /* @__PURE__ */ u.jsxs("div", { className: "flip-board", "aria-label": `Time left ${h}:${o}`, children: [
    f && /* @__PURE__ */ u.jsx("span", { className: "flip-ot", children: "OT" }),
    /* @__PURE__ */ u.jsxs("div", { className: "flip-digits", "aria-hidden": "true", children: [
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: h[0] }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: h[1] }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-sep", children: ":" }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: o[0] }),
      /* @__PURE__ */ u.jsx("span", { className: "flip-card", children: o[1] })
    ] })
  ] });
}
function Ph({ accent: c }) {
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
function ev({
  room: c,
  request: f,
  update: h,
  compact: o
}) {
  const [y, M] = _.useState(""), [A, Q] = _.useState(""), [C, G] = _.useState(!1), [z, b] = _.useState(!1), O = c.rounds.length - 1, L = c.rounds.findLastIndex(
    (U) => U.some((Z) => Z.seat >= 0)
  ), [Y, k] = _.useState(null);
  _.useEffect(() => k(null), [O, c.code]);
  const se = Y ?? L, p = c.rounds[se]?.find((U) => U.seat >= 0), ie = Math.max(0, Math.ceil(((p?.end || 0) - c.now) / 1e3)), P = p && !p.finished && O === se, ne = p?.tickets ?? [3, 3], oe = p && p.seat >= 0 ? p.seat : 0, Ne = ne[oe] ?? 3;
  async function J(U) {
    if (!C) {
      G(!0);
      try {
        h(
          await f({
            action: "chat",
            room: c.code,
            round: se,
            help: U,
            text: U ? "Could I get a hint?" : y
          })
        ), U || M((Z) => Z === y ? "" : Z), Q("");
      } catch (Z) {
        Q(String(Z));
      } finally {
        G(!1);
      }
    }
  }
  const X = p ? Math.max(4, ...p.scores) : 4, ce = (U) => p ? p.winner === p.players[U] ? 92 : Math.min(
    88,
    Math.max(8, Math.round(p.scores[U] / X * 84) + 8)
  ) : 8, V = p && /* @__PURE__ */ u.jsxs("div", { className: "chat-drawer-body", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "chat-drawer-head", children: [
      /* @__PURE__ */ u.jsx("h3", { children: P ? "Hint chat" : "Post-match discussion" }),
      /* @__PURE__ */ u.jsx(
        "button",
        {
          type: "button",
          className: "icon-btn",
          "aria-label": "Close chat drawer",
          onClick: () => b(!1),
          children: "✕"
        }
      )
    ] }),
    /* @__PURE__ */ u.jsxs("p", { className: "chat-subtitle", children: [
      c.sample ? "Simulated chat · " : "",
      P ? "Ask for a nudge without leaving your code. Tickets punch only when your rival replies." : "Compare approaches, complexity and edge cases here."
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "messages max-h-52 overflow-auto", role: "log", children: [
      p.messages.length === 0 && /* @__PURE__ */ u.jsx("p", { className: "empty-chat", children: "No messages yet. Ask for a hint to start." }),
      p.messages.map((U, Z) => /* @__PURE__ */ u.jsxs("p", { children: [
        /* @__PURE__ */ u.jsx("strong", { children: U.from }),
        " ",
        U.help ? " · Hint request · " : " · ",
        U.text
      ] }, Z))
    ] }),
    /* @__PURE__ */ u.jsxs(
      "form",
      {
        onSubmit: (U) => {
          U.preventDefault(), y.trim() && J(!1);
        },
        children: [
          /* @__PURE__ */ u.jsx(
            "input",
            {
              "aria-label": "Message opponent",
              placeholder: P ? "Share an approach…" : "Discuss your solution…",
              maxLength: 320,
              value: y,
              onChange: (U) => M(U.target.value)
            }
          ),
          /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
            /* @__PURE__ */ u.jsx("button", { className: "action", disabled: C || !y.trim(), children: "Send" }),
            P && /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                className: "action",
                disabled: C || Ne <= 0,
                onClick: (U) => {
                  U.detail < 2 && J(!0);
                },
                children: Ne <= 0 ? "No tickets left" : "Ask for help"
              }
            )
          ] })
        ]
      }
    ),
    A && /* @__PURE__ */ u.jsx("p", { role: "alert", children: A })
  ] });
  return o && p ? /* @__PURE__ */ u.jsxs("div", { className: "match-compact-strip", children: [
    /* @__PURE__ */ u.jsx("div", { className: "match-trains", "aria-label": "Match progress", children: p.players.map((U, Z) => /* @__PURE__ */ u.jsxs("div", { className: "train-lane", children: [
      /* @__PURE__ */ u.jsxs("span", { className: "train-label", children: [
        U,
        p.seat === Z ? " (you)" : "",
        " · ",
        p.scores[Z],
        " ·",
        " ",
        ne[Z] ?? 3,
        "/3"
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "train-track", children: /* @__PURE__ */ u.jsx(
        "span",
        {
          className: "train-runner",
          style: { left: ce(Z) + "%" },
          children: /* @__PURE__ */ u.jsx(Ph, { accent: p.seat === Z })
        }
      ) })
    ] }, U)) }),
    /* @__PURE__ */ u.jsxs("div", { className: "match-strip-actions", children: [
      P && /* @__PURE__ */ u.jsx(Ih, { seconds: ie, overtime: p.overtime }),
      /* @__PURE__ */ u.jsxs(
        "button",
        {
          type: "button",
          className: "action secondary",
          "aria-expanded": z,
          onClick: () => b((U) => !U),
          children: [
            "Hint chat (",
            p.messages.length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ u.jsx("a", { href: c.size > 2 ? "#tournaments" : "#battles", children: c.size > 2 ? "Bracket →" : "Room →" })
    ] }),
    z && /* @__PURE__ */ u.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: V })
  ] }) : /* @__PURE__ */ u.jsxs("div", { className: "match", children: [
    !o && /* @__PURE__ */ u.jsx(
      zi,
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
        p && /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            className: "action secondary",
            "aria-expanded": z,
            onClick: () => b((U) => !U),
            children: [
              P ? "Hint chat" : "Discussion",
              " (",
              p.messages.length,
              ")"
            ]
          }
        ),
        !o && /* @__PURE__ */ u.jsx("button", { className: "action", onClick: () => h(null), children: "Leave view" })
      ] })
    ] }),
    p ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      c.finished && /* @__PURE__ */ u.jsxs("div", { className: "match-end-banner", children: [
        /* @__PURE__ */ u.jsx("h2", { children: c.champion ? c.champion + " wins!" : "Draw" }),
        /* @__PURE__ */ u.jsx("p", { children: "Final scores, unused tickets, and discussion below." })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "battle-platforms", "aria-label": "Match platforms", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Platform 1" }),
          /* @__PURE__ */ u.jsx(
            $h,
            {
              name: p.players[0],
              sample: !!c.sample,
              self: p.seat === 0,
              winner: p.winner === p.players[0]
            }
          ),
          /* @__PURE__ */ u.jsx(Wh, { count: ne[0] ?? 3 }),
          /* @__PURE__ */ u.jsxs("div", { className: "platform-score", children: [
            p.scores[0],
            " ",
            c.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            p.tries[0],
            " ",
            p.tries[0] === 1 ? "try" : "tries"
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "platform-center", children: [
          /* @__PURE__ */ u.jsx(
            Ih,
            {
              seconds: P ? ie : 0,
              overtime: p.overtime
            }
          ),
          /* @__PURE__ */ u.jsx("small", { children: P ? "Match clock" : "Finished" })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "platform-card", children: [
          /* @__PURE__ */ u.jsx("div", { className: "kicker", children: "Platform 2" }),
          /* @__PURE__ */ u.jsx(
            $h,
            {
              name: p.players[1],
              sample: !!c.sample,
              self: p.seat === 1,
              winner: p.winner === p.players[1]
            }
          ),
          /* @__PURE__ */ u.jsx(Wh, { count: ne[1] ?? 3 }),
          /* @__PURE__ */ u.jsxs("div", { className: "platform-score", children: [
            p.scores[1],
            " ",
            c.sample ? "sample points" : "tests passed",
            " ·",
            " ",
            p.tries[1],
            " ",
            p.tries[1] === 1 ? "try" : "tries"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "match-trains", "aria-label": "Race progress", children: p.players.map((U, Z) => /* @__PURE__ */ u.jsxs("div", { className: "train-lane", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "train-label", children: [
          U,
          p.seat === Z ? " (you)" : "",
          " · ",
          p.scores[Z],
          " ",
          c.sample ? "pts" : "passed"
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "train-track", children: /* @__PURE__ */ u.jsx(
          "span",
          {
            className: "train-runner",
            style: { left: ce(Z) + "%" },
            children: /* @__PURE__ */ u.jsx(Ph, { accent: p.seat === Z })
          }
        ) })
      ] }, U)) }),
      c.size > 2 && !o && c.rounds.map((U, Z) => /* @__PURE__ */ u.jsxs("article", { className: "panel bracket", children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          "Round ",
          Z + 1,
          " / ",
          Math.log2(c.size),
          " ·",
          " ",
          U.length === 1 ? "Final" : U.length === 2 ? "Semifinals" : "Quarterfinals"
        ] }),
        U.map((Se, I) => /* @__PURE__ */ u.jsxs("p", { children: [
          Se.players.join(" vs "),
          " ·",
          " ",
          Se.winner ? Se.winner + (U.length === 1 ? " wins" : " advances") : "Playing",
          " ",
          Se.seat >= 0 && /* @__PURE__ */ u.jsx(
            "button",
            {
              className: "action",
              onClick: () => k(Z),
              "aria-pressed": se === Z,
              children: "View round"
            }
          )
        ] }, I))
      ] }, Z)),
      P && !o && /* @__PURE__ */ u.jsx("a", { className: "action primary", href: "#problem/" + p.slug, children: "Solve problem →" }),
      z ? /* @__PURE__ */ u.jsx("aside", { className: "chat-drawer", "aria-label": "Hint chat", children: V }) : /* @__PURE__ */ u.jsx("section", { className: "panel match-chat-inline", children: V })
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
function dp({
  tournament: c,
  request: f,
  catalog: h,
  stats: o,
  join: y,
  recent: M
}) {
  const [A, Q] = _.useState(""), [C, G] = _.useState(!1);
  async function z(O) {
    G(!0), Q("");
    try {
      y(await f({ action: "event", series: O }));
    } catch (L) {
      Q(String(L));
    } finally {
      G(!1);
    }
  }
  async function b(O) {
    O.preventDefault();
    const L = Object.fromEntries(new FormData(O.currentTarget));
    G(!0), Q("");
    try {
      y(
        await f(
          L.room ? { action: "join", room: String(L.room).trim().toUpperCase() } : {
            ...L,
            action: "create",
            size: Number(L.size),
            minutes: Number(L.minutes)
          }
        )
      );
    } catch (Y) {
      Q(String(Y));
    } finally {
      G(!1);
    }
  }
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(
      zi,
      {
        label: (c ? "Knockout series" : "Head to head") + " · " + o.name,
        title: c ? "Tournaments" : "1v1 battles"
      }
    ),
    o.sample && /* @__PURE__ */ u.jsx("div", { className: "sample-note", children: "Guest mode · Simulated opponents, chat and results" }),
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
        disabled: C,
        onClick: () => z("quick"),
        children: o.sample ? "Play a sample match →" : "Find an opponent →"
      }
    ),
    c && /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ u.jsx("h2", { children: "Open events" }),
      /* @__PURE__ */ u.jsxs("p", { children: [
        o.sample ? "Play a simulated bracket." : "Join the next open bracket.",
        " ",
        o.sample ? "Sample events start with Mirror Check." : "The opening problem rotates each week or month.",
        " ",
        "Rounds last 15 minutes. Four players play two rounds, eight play three."
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "tools", children: [
        /* @__PURE__ */ u.jsx(
          "button",
          {
            className: "action",
            disabled: C,
            onClick: () => z("weekly"),
            children: "Weekly Sprint · 4 players"
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            className: "action",
            disabled: C,
            onClick: () => z("monthly"),
            children: "Monthly Masters · 8 players"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ u.jsxs("form", { className: "panel", onSubmit: b, children: [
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
          /* @__PURE__ */ u.jsx("select", { name: "slug", children: h.filter((O) => Object.hasOwn(Dl, O.slug)).map((O) => /* @__PURE__ */ u.jsxs("option", { value: O.slug, children: [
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
        /* @__PURE__ */ u.jsx("button", { className: "action primary", disabled: C, children: "Create room →" })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsxs("form", { className: "panel", onSubmit: b, children: [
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
          /* @__PURE__ */ u.jsx("button", { className: "action", disabled: C, children: "Join room →" }),
          /* @__PURE__ */ u.jsx("p", { children: o.sample ? "Try CAFE2026 for a sample room. Opponents and results are simulated." : "Share your code with a signed-in player." })
        ] }),
        /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
          /* @__PURE__ */ u.jsx("h2", { children: "Match rules" }),
          /* @__PURE__ */ u.jsxs("p", { children: [
            o.sample ? "Save an attempt to preview a win. No code is graded." : "Any of the five languages. First full pass wins.",
            " ",
            "At timeout the most tests passed wins. Ties",
            " ",
            c ? "extend the round by two minutes." : "end in a draw."
          ] })
        ] })
      ] })
    ] }),
    A && /* @__PURE__ */ u.jsx("p", { role: "alert", children: A }),
    /* @__PURE__ */ u.jsx("h2", { children: "Recent matches" }),
    /* @__PURE__ */ u.jsxs("p", { children: [
      o.sample ? "Sample rooms" : "Your rooms",
      " · This session"
    ] }),
    M.some((O) => O.size > 2 === c) ? M.filter((O) => O.size > 2 === c).map((O) => /* @__PURE__ */ u.jsxs(
      "button",
      {
        className: "action my-2",
        disabled: C,
        onClick: async () => {
          G(!0);
          try {
            y(await f({ action: "state", room: O.code }));
          } catch (L) {
            Q(String(L));
          } finally {
            G(!1);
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
    /* @__PURE__ */ u.jsx("h2", { children: o.sample ? "Sample standings" : "Standings" }),
    o.ranking.length ? o.ranking.map((O, L) => /* @__PURE__ */ u.jsxs("div", { className: "timeRow", children: [
      "#",
      L + 1,
      " ",
      O.name,
      /* @__PURE__ */ u.jsxs("span", { children: [
        O.wins,
        " wins"
      ] }),
      L === 0 ? "Champion" : ""
    ] }, L)) : /* @__PURE__ */ u.jsx("p", { children: "Win a battle or tournament to appear here." })
  ] });
}
const Wr = (c) => Math.floor(c / 60) + "m " + Math.floor(c % 60) + "s", On = (c) => new Date(c).toLocaleDateString("sv-SE"), mp = (c, f) => f ? Math.round(100 * c / f) + "%" : "—", Ir = (c) => c.verdict === "ACCEPTED";
function hp({ stats: c, catalog: f }) {
  const h = c.attempts.filter((p) => p.verdict !== "SAVED"), o = new Set(h.filter(Ir).map((p) => p.slug)), y = new Set(h.map((p) => p.slug)), M = (p) => p.reduce((ie, P) => ie + P.seconds, 0), A = /* @__PURE__ */ new Date(), Q = /* @__PURE__ */ new Map();
  for (const p of h) Q.set(On(p.at), (Q.get(On(p.at)) || 0) + 1);
  let C = 0;
  for (Q.has(On(A)) || A.setDate(A.getDate() - 1); Q.has(On(A)); )
    C++, A.setDate(A.getDate() - 1);
  const G = f.reduce((p, ie) => {
    const P = Dl[ie.slug]?.topic || "Other";
    return (p[P] ??= []).push(ie), p;
  }, {}), z = Object.entries(G).map(([p, ie]) => {
    const P = h.filter((ne) => ie.some((oe) => oe.slug === ne.slug));
    return {
      name: p,
      items: ie,
      attempts: P,
      rate: P.filter(Ir).length / (P.length || 1)
    };
  }), b = z.filter((p) => p.attempts.length && p.rate < 1).sort((p, ie) => p.rate - ie.rate)[0], O = /* @__PURE__ */ new Date(), L = Array.from(
    { length: 14 },
    (p, ie) => On(
      new Date(O.getFullYear(), O.getMonth(), O.getDate() - 13 + ie)
    )
  ), Y = (p) => mp(p.filter(Ir).length, p.length), k = (p) => Y(
    h.filter((ie) => L.slice(p, p + 7).includes(On(ie.at)))
  ), se = [
    ["Solved", o.size + " / " + f.length],
    ["Success rate", Y(h)],
    [
      "Avg. per problem",
      y.size ? Wr(M(h) / y.size) : "—"
    ],
    ["Active streak", C + (C === 1 ? " day" : " days")]
  ];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(zi, { label: "Personal analytics", title: "Your progress" }),
    /* @__PURE__ */ u.jsxs("p", { children: [
      h.length ? h.length + (h.length === 1 ? " graded submission · " : " graded submissions · ") + Wr(M(h)) + " in the editor" : "Submit a solution to start tracking progress.",
      " ",
      "· ",
      c.sample ? "Sample activity · Guest mode" : "Local activity"
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4", children: se.map(([p, ie]) => /* @__PURE__ */ u.jsxs("div", { children: [
      p,
      /* @__PURE__ */ u.jsx("strong", { children: ie })
    ] }, p)) }),
    /* @__PURE__ */ u.jsxs("div", { className: "my-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
        /* @__PURE__ */ u.jsx("h2", { children: "Activity" }),
        /* @__PURE__ */ u.jsx("p", { children: "Graded submissions · 14 days" }),
        /* @__PURE__ */ u.jsx("div", { className: "bars", children: L.map((p) => /* @__PURE__ */ u.jsxs("div", { title: p + " · " + (Q.get(p) || 0), children: [
          /* @__PURE__ */ u.jsx("small", { children: Q.get(p) || "" }),
          /* @__PURE__ */ u.jsx(
            "i",
            {
              style: {
                height: Math.max(
                  3,
                  84 * (Q.get(p) || 0) / Math.max(1, ...Q.values())
                )
              }
            }
          ),
          /* @__PURE__ */ u.jsx("small", { children: p.slice(-2) })
        ] }, p)) }),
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
        z.map((p) => /* @__PURE__ */ u.jsxs("div", { className: "topicLine", children: [
          /* @__PURE__ */ u.jsx("span", { children: p.name }),
          /* @__PURE__ */ u.jsx("progress", { max: 1, value: p.rate }),
          Y(p.attempts)
        ] }, p.name)),
        b && /* @__PURE__ */ u.jsxs(
          "a",
          {
            href: "#problem/" + (b.items.find((p) => !o.has(p.slug)) || b.items[0]).slug,
            children: [
              "Review ",
              b.name,
              " →"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("h2", { children: "Achievements" }),
    /* @__PURE__ */ u.jsx("a", { href: "#profile", children: "Badge collection →" }),
    /* @__PURE__ */ u.jsx("p", { children: [
      o.size && "First solve",
      C >= 3 && "Three-day streak",
      c.wins && "Match winner",
      c.cups && "Cup champion"
    ].filter(Boolean).join(" · ") || "Pass every test on one problem to unlock First solve." }),
    /* @__PURE__ */ u.jsx("h2", { children: "Time by problem" }),
    f.map((p) => /* @__PURE__ */ u.jsxs("a", { className: "timeRow", href: "#problem/" + p.slug, children: [
      p.title,
      /* @__PURE__ */ u.jsx("span", { children: o.has(p.slug) ? "Solved" : y.has(p.slug) ? "Attempted" : "Unsolved" }),
      Wr(M(h.filter((ie) => ie.slug === p.slug)))
    ] }, p.slug)),
    /* @__PURE__ */ u.jsx("p", { children: "Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded." })
  ] });
}
const vp = (c) => c.verdict === "ACCEPTED";
function gp(c, f, h = Dl) {
  const o = /* @__PURE__ */ new Map();
  for (const y of c) {
    const M = h[y.slug]?.topic || "Other", A = o.get(M) ?? [];
    A.push(y.slug), o.set(M, A);
  }
  return Array.from(o.entries()).map(([y, M]) => ({
    topic: y,
    total: M.length,
    done: M.filter((A) => f.has(A)).length,
    earned: M.length > 0 && M.every((A) => f.has(A))
  }));
}
function yp(c, f, h) {
  const o = document.createElement("canvas");
  o.width = 640, o.height = 360;
  const y = o.getContext("2d");
  if (!y) return;
  y.fillStyle = "#090f18", y.fillRect(0, 0, 640, 360), y.strokeStyle = "#ff452d", y.lineWidth = 4, y.strokeRect(14, 14, 612, 332), y.fillStyle = "#ff715c", y.font = "bold 16px monospace", y.fillText("CODEKAR · TRAIN PASS", 38, 56), y.fillStyle = "#fff5e5", y.font = "bold 36px sans-serif", y.fillText(c, 38, 112), y.fillStyle = "#ffae77", y.font = "18px monospace", y.fillText(f, 38, 148), y.fillStyle = "#b3becc", y.font = "14px monospace", y.fillText("TOPIC STAMPS", 38, 198), h.forEach((A, Q) => {
    const C = Q % 4, G = Math.floor(Q / 4), z = 38 + C * 144, b = 216 + G * 56;
    y.strokeStyle = A.earned ? "#ff452d" : "#304054", y.lineWidth = 2, y.strokeRect(z, b, 134, 42), y.fillStyle = A.earned ? "#ffae77" : "#6c7a8d", y.font = "bold 12px monospace", y.fillText(A.topic.slice(0, 14), z + 10, b + 25);
  });
  const M = document.createElement("a");
  M.download = "codekar-train-pass.png", M.href = o.toDataURL("image/png"), M.click();
}
function pp({ stats: c, catalog: f }) {
  const h = c.custom || {}, [o, y] = _.useState(c.sample && h.name || c.name), [M, A] = _.useState(c.sample && h.icon || "byte"), Q = new Set(c.attempts.filter(vp).map((L) => L.slug)), C = gp(f, Q), G = c.ranking.findIndex((L) => L.name === c.name), z = c.sample ? `Sample rank: #${G >= 0 ? G + 1 : "—"}` : G >= 0 ? `Rank #${G + 1}` : "Sample rank: Unranked", b = o.trim() || "Guest", O = [
    ["terminal", "First commit", "Submit a solution", c.attempts.length],
    ["mountain", "Summit", "Solve three problems", Q.size >= 3],
    ["byte", "Duelist", "Win a match", c.wins],
    ["disk", "Cup holder", "Win a tournament", c.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      f.length && Q.size === f.length
    ]
  ];
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx("div", { className: "kicker", children: c.sample ? "Guest · sample activity" : "Account" }),
    /* @__PURE__ */ u.jsxs("div", { className: "profileBanner panel", children: [
      /* @__PURE__ */ u.jsx("img", { src: "assets/" + M + ".svg", alt: "", width: "74" }),
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("h1", { children: b }),
        /* @__PURE__ */ u.jsxs("span", { children: [
          Q.size,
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
          /* @__PURE__ */ u.jsx("h2", { children: b }),
          /* @__PURE__ */ u.jsx("p", { className: "pass-rank", children: z })
        ] }),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "action primary",
            onClick: () => yp(b, z, C),
            children: "Download PNG"
          }
        )
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "stamp-grid", children: C.map((L) => /* @__PURE__ */ u.jsxs(
        "div",
        {
          className: L.earned ? "stamp earned" : "stamp locked",
          children: [
            /* @__PURE__ */ u.jsx("strong", { children: L.topic }),
            /* @__PURE__ */ u.jsxs("small", { children: [
              L.done,
              "/",
              L.total,
              " ",
              L.earned ? "Stamped" : "Locked"
            ] })
          ]
        },
        L.topic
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
            value: o,
            onChange: (L) => {
              y(L.target.value), h.name = L.target.value;
            }
          }
        )
      ] }),
      ["byte", "mountain", "terminal", "disk"].map((L) => /* @__PURE__ */ u.jsx(
        "button",
        {
          className: "action",
          "aria-label": "Choose " + L,
          "aria-pressed": L === M,
          onClick: () => {
            A(L), h.icon = L;
          },
          children: /* @__PURE__ */ u.jsx("img", { alt: "", width: "26", src: "assets/" + L + ".svg" })
        },
        L
      ))
    ] }),
    /* @__PURE__ */ u.jsxs("details", { className: "panel my-4", children: [
      /* @__PURE__ */ u.jsx("summary", { children: "Public card preview" }),
      /* @__PURE__ */ u.jsxs("div", { className: "flex gap-3 items-center", children: [
        /* @__PURE__ */ u.jsx("img", { src: "assets/" + M + ".svg", alt: "", width: 48 }),
        /* @__PURE__ */ u.jsx("strong", { children: b })
      ] }),
      /* @__PURE__ */ u.jsxs("p", { children: [
        c.sample ? "Sample badges · " : "",
        O.filter((L) => L[3]).map((L) => L[1]).join(" · ") || "No badges yet"
      ] }),
      /* @__PURE__ */ u.jsx("small", { children: "Preview only. This card is not published." })
    ] }),
    /* @__PURE__ */ u.jsxs("h2", { children: [
      "Badge collection · ",
      O.filter((L) => L[3]).length,
      "/",
      O.length
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "awards", children: O.map(([L, Y, k, se]) => /* @__PURE__ */ u.jsxs("article", { className: "panel", children: [
      /* @__PURE__ */ u.jsx("img", { src: "assets/" + L + ".svg", width: "42", alt: "" }),
      /* @__PURE__ */ u.jsx("h3", { children: Y }),
      /* @__PURE__ */ u.jsx("p", { children: k }),
      /* @__PURE__ */ u.jsx("strong", { children: se ? "Unlocked" : "Locked" })
    ] }, Y)) }),
    /* @__PURE__ */ u.jsx("a", { href: "#dashboard", children: "View progress →" })
  ] });
}
function tv(c, { code: f, title: h, size: o, champion: y, finished: M }) {
  return [
    { code: f, title: h, size: o, champion: y, finished: M },
    ...c.filter((A) => A.code !== f)
  ].slice(0, 12);
}
const bp = [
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
function xp(c) {
  const f = c.replace(/^#/, "");
  return /^problem\/[a-z0-9-]+$/i.test(f) ? f : bp.find((h) => h === f) ?? "home";
}
let hs = "";
const ca = [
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
let An = [];
function Sv() {
  hs = "Guest", Ap(), to("mirror-check", "PYTHON", `def solve(word):
    return word == word[::-1]`, !0), to("two-sum", "JS", `function solve(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, !0);
}
function to(c, f, h, o = !1) {
  An.unshift({
    id: An.length + 1,
    problemSlug: c,
    language: f,
    code: h,
    verdict: o ? "SAMPLE" : "GUEST",
    createdAt: o ? null : (/* @__PURE__ */ new Date()).toISOString()
  });
}
const Sp = async () => ca, jp = (c) => ca.some((f) => f.slug === c);
async function jv(c) {
  const f = ca.find((h) => h.slug === c);
  if (!f) throw Error("This problem is unavailable in guest mode.");
  return f;
}
async function Nv(c, f, h, o = "GUEST") {
  await jv(c), to(c, f, h), An[0].verdict = o;
}
const Np = async () => An.slice(), Ep = async (c) => An.find((f) => f.id === c), Tp = () => {
}, Mp = async () => {
};
function lo() {
  hs = "", An = [], os.clear(), wl = null;
}
let wl;
const os = /* @__PURE__ */ new Map(), Op = [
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
function Ap() {
  os.clear();
  const c = [0, 1, 2, 0, 3, 1, 2, 0, 1, 2, 1, 0, 3, 1].map((f, h) => ({
    slug: ca[f].slug,
    seconds: 180 + h * 34,
    at: Date.now() - (13 - h) * 864e5,
    verdict: f === 3 || h % 4 === 0 ? "WRONG_ANSWER" : "ACCEPTED"
  }));
  wl = {
    custom: {},
    sample: !0,
    name: "Guest",
    wins: 5,
    cups: 1,
    attempts: c,
    ranking: [{ name: "Akira", wins: 12 }, { name: "Mika", wins: 9 }, { name: "Guest", wins: 5 }, { name: "Kai", wins: 3 }]
  };
}
function Ev(c, f, h) {
  c.rounds.push(Array.from({ length: f.length / 2 }, (o, y) => {
    const M = f.slice(y * 2, y * 2 + 2);
    return {
      players: M,
      seat: y ? -1 : 0,
      slug: h,
      end: Date.now() + c.duration,
      scores: y ? [4, 2] : [0, 2],
      tries: y ? [2, 1] : [0, 1],
      tickets: [3, 3],
      pendingHint: [!1, !1],
      winner: y ? M[0] : null,
      finished: !!y,
      messages: y ? [] : [{ from: M[1], text: "Need a hint? Just ask." }]
    };
  }));
}
function lv(c, f) {
  const h = c.rounds.at(-1), o = h[0];
  if (o.finished = !0, o.winner = o.players[f ? 0 : 1], f && h.length > 1) {
    const y = (ca.findIndex((M) => M.slug === o.slug) + 1) % ca.length;
    Ev(c, h.map((M) => M.winner), ca[y].slug);
  } else
    c.finished = !0, c.champion = f ? "Guest" : o.winner, f && (wl.wins++, c.size > 2 && wl.cups++, wl.ranking.find((y) => y.name === "Guest").wins++, wl.ranking.sort((y, M) => M.wins - y.wins));
}
function zp(c) {
  if (c.action === "stats") return { ...structuredClone(wl), custom: wl.custom };
  let f = os.get(c.room);
  if (c.action === "join" && !f && c.room !== "CAFE2026") throw Error("Use CAFE2026 for a sample room.");
  if (["create", "event"].includes(c.action) || c.action === "join" && !f) {
    const h = c.size || (c.series === "monthly" ? 8 : c.series === "weekly" ? 4 : 2), o = ["Guest", "Akira", "Mika", "Kai", "Ren", "Aya", "Rio", "Yuki"].slice(0, h), y = c.room || crypto.randomUUID().slice(0, 8).toUpperCase();
    f = {
      sample: !0,
      size: h,
      code: y,
      players: o,
      title: c.title || (h === 2 ? "Rooftop duel" : "Midnight cup"),
      rounds: [],
      duration: (c.minutes || 15) * 6e4
    }, Ev(f, o, c.slug || "mirror-check"), os.set(y, f);
  }
  if (f && !f.finished && Date.now() >= f.rounds.at(-1)[0].end && lv(f, !1), c.action === "attempt") {
    const h = { verdict: "SIMULATED", passed: 4, total: 4 };
    if (f) {
      const o = f.rounds.at(-1)[0];
      if (f.finished || c.round !== f.rounds.length - 1 || c.slug !== o.slug) throw Error("Round ended. Open the bracket.");
      o.tries[0]++, o.scores[0] = 4, lv(f, !0);
    }
    return wl.attempts.push({ slug: c.slug, at: Date.now(), seconds: c.seconds, verdict: "SAVED" }), h;
  }
  if (!f) throw Error("Guest room expired.");
  if (c.action === "chat") {
    const h = f.rounds[c.round][0];
    if (h.tickets ??= [3, 3], c.help) {
      if (h.tickets[0] <= 0) throw Error("No hint tickets left.");
      h.tickets[0] = Math.max(0, h.tickets[0] - 1);
    }
    h.messages.push({ from: "Guest", text: c.text, help: c.help }, {
      from: h.players[1],
      text: c.help ? Op[ca.findIndex((o) => o.slug === h.slug)] : "Try walking through the example with that approach."
    });
  }
  return structuredClone({ ...f, now: Date.now() });
}
const Cp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  arena: zp,
  checkExpiry: Tp,
  clearSession: lo,
  history: Np,
  listProblems: Sp,
  logout: Mp,
  problem: jv,
  startGuest: Sv,
  submission: Ep,
  submit: Nv,
  get username() {
    return hs;
  },
  validSlug: jp
}, Symbol.toStringTag, { value: "Module" }));
function wp(c) {
  return window.addEventListener("hashchange", c), () => window.removeEventListener("hashchange", c);
}
const ns = () => xp(location.hash), av = {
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
function Dp() {
  const c = _.useSyncExternalStore(wp, ns), f = c.startsWith("problem/") ? "studio" : c, [h, o] = _.useState(!1), [y, M] = _.useState(0), A = { paused: h, toggle: () => o((P) => !P) }, [Q, C] = _.useState("visitor"), [G, z] = _.useState(""), [b, O] = _.useState(!1), L = _.useRef("problems"), Y = _.useRef(null), k = f === "signup" || f === "login", se = !k && f !== "home";
  _.useEffect(() => {
    Q === "visitor" && se && c === ns() && (Sv(), C("guest")), (f === "guest" || k && Q === "account") && location.replace("#problems"), document.title = (av[f] ?? "Practice") + " | CodeKar", window.scrollTo(0, 0), Y.current?.focus({ preventScroll: !0 });
  }, [c, f, se, k, Q]), _.useEffect(() => {
    const P = () => {
      L.current = ["login", "signup", "guest", "home"].includes(ns()) ? "problems" : ns(), O(!1), z("Your session expired. Log in again to continue."), C("visitor"), location.replace("#login");
    }, ne = () => O(!0);
    return window.addEventListener("signed-out", P), window.addEventListener("session-warning", ne), window.addEventListener("pageshow", Da), document.addEventListener("visibilitychange", Da), () => {
      window.removeEventListener("signed-out", P), window.removeEventListener("session-warning", ne), window.removeEventListener("pageshow", Da), document.removeEventListener("visibilitychange", Da);
    };
  }, []);
  const p = Q === "guest";
  function ie() {
    p && !confirm("Exit and clear sample history? Drafts stay in this browser.") || (p ? lo() : (vv().catch(() => {
    }), ds()), C("visitor"), z(""), O(!1), L.current = "problems", location.replace(p ? "#home" : "#login"));
  }
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: (P) => {
          P.preventDefault(), Y.current?.focus();
        },
        children: "Skip to content"
      }
    ),
    /* @__PURE__ */ u.jsx(
      ky,
      {
        page: f,
        session: {
          username: p ? hs : fs,
          guest: p,
          onLogout: ie
        }
      }
    ),
    /* @__PURE__ */ u.jsxs("main", { ref: Y, id: "main", tabIndex: -1, children: [
      b && /* @__PURE__ */ u.jsx("p", { id: "expiry", role: "status", children: "Session ending soon. Drafts stay on this device." }),
      f === "home" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx(Vy, { motion: A }),
        /* @__PURE__ */ u.jsx(zy, { paused: h })
      ] }),
      k && /* @__PURE__ */ u.jsx(
        Zy,
        {
          motion: A,
          signup: f === "signup",
          notice: G,
          done: (P) => {
            if (P) {
              z("Account created. Log in with your new password."), location.hash = "login";
              return;
            }
            lo(), C("account"), z(""), location.hash = L.current, L.current = "problems";
          }
        },
        f
      ),
      Q !== "visitor" && /* @__PURE__ */ u.jsx(
        _p,
        {
          sample: p,
          route: c,
          page: f,
          onCelebrate: () => M((P) => P + 1)
        },
        Q
      )
    ] }),
    /* @__PURE__ */ u.jsx(Jy, { trigger: y, paused: h }),
    /* @__PURE__ */ u.jsx(Fy, { route: c, label: av[f] ?? "Practice" })
  ] });
}
function _p({
  sample: c,
  route: f,
  page: h,
  onCelebrate: o
}) {
  const y = c ? Cp : Xy, [M, A] = _.useState(null), [Q, C] = _.useState([]), [G, z] = _.useState(""), [b, O] = _.useState(""), [L, Y] = _.useState(0), [k, se] = _.useState(), p = _.useRef(!0), ie = _.useRef(/* @__PURE__ */ new Set()), P = _.useRef(!0), ne = _.useRef(null);
  _.useEffect(
    () => () => {
      P.current = !1;
    },
    []
  );
  const oe = async (I) => {
    const fe = await y.arena(I, "");
    if (!P.current) throw Error("Session ended.");
    return fe;
  };
  function Ne(I) {
    const fe = I?.rounds.at(-1)?.find((H) => H.seat >= 0), R = ne.current?.rounds.at(-1)?.find((H) => H.seat >= 0);
    I && fe?.finished && fe.winner === y.username && (ne.current?.code !== I.code || !R?.finished) && o(), ne.current = I, A(I), z(""), I && C((H) => tv(H, I));
  }
  _.useEffect(() => {
    if (!M) return;
    let I = !0, fe;
    async function R() {
      try {
        const H = await oe({ action: "state", room: M.code });
        I && Ne(H);
      } catch (H) {
        I && (z(String(H)), fe = window.setTimeout(R, 3e3));
      }
    }
    return fe = window.setTimeout(R, M.finished ? 2500 : 1e3), () => {
      I = !1, clearTimeout(fe);
    };
  }, [M]), _.useEffect(() => {
    let I = !0;
    O(""), se(void 0);
    async function fe() {
      if (h === "studio") {
        const [R, H] = await Promise.all([
          y.problem(f.slice(8)),
          y.listProblems().catch(() => [])
        ]);
        I && se({ route: f, item: R, catalog: H });
      } else if (["dashboard", "battles", "tournaments", "profile", "problems"].includes(
        h
      )) {
        const [R, H] = await Promise.all([
          y.listProblems(),
          Promise.resolve().then(() => y.arena({ action: "stats" }, "")).catch((g) => {
            if (h !== "problems") throw g;
          })
        ]);
        I && (p.current = !!H, se({ route: f, catalog: R, stats: H }));
      }
    }
    return fe().catch((R) => {
      I && O(String(R));
    }), () => {
      I = !1;
    };
  }, [h, f, L, y]);
  const J = M?.rounds.at(-1)?.find((I) => I.seat >= 0);
  async function X(I, fe, R) {
    const H = f.slice(8), g = M && J && !J.finished && J.slug === H;
    if (Object.hasOwn(Dl, H) && (p.current || g)) {
      const q = await y.arena(
        {
          action: "attempt",
          slug: H,
          code: I,
          language: fe,
          seconds: R,
          ...g ? { room: M.code, round: M.rounds.length - 1 } : {}
        },
        ""
      );
      if (!P.current) throw Error("Session ended.");
      if (c && await Nv(H, fe, I, "UNGRADED"), g)
        try {
          const me = await oe({ action: "state", room: M.code });
          A(
            ($) => $?.code === me.code && $.now <= me.now ? me : $
          ), C(($) => tv($, me));
        } catch {
          z("Waiting for a room update…");
        }
      if (c)
        return g ? "Sample round complete · View the room for results." : "Saved in guest history · Code was not graded.";
      q.verdict === "ACCEPTED" && o();
      const F = "account:" + y.username, he = Iy(
        bv(F),
        H,
        q.verdict === "ACCEPTED"
      );
      return Wy(F, he), q.verdict.replaceAll("_", " ") + " · " + q.passed + "/" + q.total + " tests passed.";
    }
    return await y.submit(H, fe, I), ie.current.add(H), "Saved without grading.";
  }
  if (h === "history")
    return /* @__PURE__ */ u.jsxs("section", { id: "history", className: "page", children: [
      /* @__PURE__ */ u.jsx("img", { className: "glyph", alt: "", src: "assets/disk.svg", width: 40 }),
      /* @__PURE__ */ u.jsx(zi, { label: "Code archive", title: "My submissions" }),
      /* @__PURE__ */ u.jsx("p", { children: c ? "Guest mode · Sample history and ungraded attempts reset on refresh or exit." : "Select a problem to view code. Pending solutions haven’t been graded." }),
      /* @__PURE__ */ u.jsx(xv, { api: y })
    ] });
  if (["home", "login", "signup", "guest"].includes(h)) return null;
  if (b)
    return /* @__PURE__ */ u.jsxs("p", { className: "page", role: "alert", children: [
      b,
      " ",
      /* @__PURE__ */ u.jsx("button", { className: "action", onClick: () => Y(L + 1), children: "Retry" })
    ] });
  if (!k || k.route !== f)
    return /* @__PURE__ */ u.jsx("p", { className: "page", role: "status", children: "Loading…" });
  const { catalog: ce, stats: V, item: U } = k, Z = { request: oe, update: Ne };
  if (U)
    return /* @__PURE__ */ u.jsx("section", { id: "studio", className: "page", children: /* @__PURE__ */ u.jsx(
      rp,
      {
        item: U,
        catalog: ce,
        api: y,
        guest: c,
        user: y.username,
        submit: X,
        runBench: (I) => y.arena({ action: "bench", slug: U.slug, code: I }, ""),
        children: M && J?.slug === U.slug && /* @__PURE__ */ u.jsx(ev, { room: M, compact: !0, ...Z })
      },
      f
    ) });
  if (h === "problems")
    return /* @__PURE__ */ u.jsxs("section", { className: "page", id: "library", children: [
      /* @__PURE__ */ u.jsx(zi, { label: "Problem library", title: "Practice" }),
      /* @__PURE__ */ u.jsx(
        lp,
        {
          guest: c,
          ready: !!V,
          user: y.username,
          rows: ce.map((I) => {
            const fe = V?.attempts.filter((R) => R.slug === I.slug);
            return {
              ...I,
              topic: Dl[I.slug]?.topic || "Other",
              status: fe ? fe.some((R) => R.verdict === "ACCEPTED") ? "Solved" : fe.length || ie.current.has(I.slug) ? "Attempted" : "Unsolved" : "Unrated"
            };
          })
        }
      )
    ] });
  if (!V) return null;
  const Se = h === "tournaments";
  return /* @__PURE__ */ u.jsxs("section", { id: "extra", className: "page", children: [
    /* @__PURE__ */ u.jsx("div", { id: "connection", role: "status", children: G }),
    h === "dashboard" ? /* @__PURE__ */ u.jsx(hp, { stats: V, catalog: ce }) : h === "profile" ? /* @__PURE__ */ u.jsx(pp, { stats: V, catalog: ce }) : M && M.size > 2 === Se ? /* @__PURE__ */ u.jsx(ev, { room: M, ...Z }) : /* @__PURE__ */ u.jsx(
      dp,
      {
        request: oe,
        recent: Q,
        tournament: Se,
        stats: V,
        catalog: ce,
        join: (I) => {
          Ne(I), location.hash = I.size > 2 ? "tournaments" : "battles";
        }
      },
      h
    )
  ] });
}
location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname) ? location.replace("http://127.0.0.1:8094/" + location.hash) : Ay.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ u.jsx(Dp, {}));
