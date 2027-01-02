!function (t) {
  var e = function (t, i) {
    return e = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (t, e) {
      t.__proto__ = e;
    } || function (t, e) {
      for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
    }, e(t, i);
  };
  function i(t, i) {
    if ("function" != typeof i && null !== i) throw new TypeError("Class extends value " + String(i) + " is not a constructor or null");
    function r() {
      this.constructor = t;
    }
    e(t, i), t.prototype = null === i ? Object.create(i) : (r.prototype = i.prototype, new r());
  }
  var r = function () {
    return r = Object.assign || function (t) {
      for (var e, i = 1, r = arguments.length; i < r; i++) for (var n in e = arguments[i]) Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
      return t;
    }, r.apply(this, arguments);
  };
  function n(t, e, i, r) {
    var n,
      o = arguments.length,
      s = o < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, i, r);else for (var a = t.length - 1; a >= 0; a--) (n = t[a]) && (s = (o < 3 ? n(s) : o > 3 ? n(e, i, s) : n(e, i)) || s);
    return o > 3 && s && Object.defineProperty(e, i, s), s;
  }
  function o(t, e, i) {
    if (i || 2 === arguments.length) for (var r, n = 0, o = e.length; n < o; n++) !r && n in e || (r || (r = Array.prototype.slice.call(e, 0, n)), r[n] = e[n]);
    return t.concat(r || Array.prototype.slice.call(e));
  }
  "function" == typeof SuppressedError && SuppressedError;
  /**
       * @license
       * Copyright 2019 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const s = globalThis,
    a = s.ShadowRoot && (void 0 === s.ShadyCSS || s.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype,
    l = Symbol(),
    c = new WeakMap();
  class h {
    constructor(t, e, i) {
      if (this._$cssResult$ = !0, i !== l) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
      this.cssText = t, this.t = e;
    }
    get styleSheet() {
      let t = this.o;
      const e = this.t;
      if (a && void 0 === t) {
        const i = void 0 !== e && 1 === e.length;
        i && (t = c.get(e)), void 0 === t && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && c.set(e, t));
      }
      return t;
    }
    toString() {
      return this.cssText;
    }
  }
  const d = t => new h("string" == typeof t ? t : t + "", void 0, l),
    p = (t, ...e) => {
      const i = 1 === t.length ? t[0] : e.reduce((e, i, r) => e + (t => {
        if (!0 === t._$cssResult$) return t.cssText;
        if ("number" == typeof t) return t;
        throw Error("Value passed to 'css' function must be a 'css' function result: " + t + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
      })(i) + t[r + 1], t[0]);
      return new h(i, t, l);
    },
    u = a ? t => t : t => t instanceof CSSStyleSheet ? (t => {
      let e = "";
      for (const i of t.cssRules) e += i.cssText;
      return d(e);
    })(t) : t
    /**
         * @license
         * Copyright 2017 Google LLC
         * SPDX-License-Identifier: BSD-3-Clause
         */,
    {
      is: g,
      defineProperty: m,
      getOwnPropertyDescriptor: v,
      getOwnPropertyNames: b,
      getOwnPropertySymbols: f,
      getPrototypeOf: y
    } = Object,
    A = globalThis,
    _ = A.trustedTypes,
    w = _ ? _.emptyScript : "",
    x = A.reactiveElementPolyfillSupport,
    P = (t, e) => t,
    E = {
      toAttribute(t, e) {
        switch (e) {
          case Boolean:
            t = t ? w : null;
            break;
          case Object:
          case Array:
            t = null == t ? t : JSON.stringify(t);
        }
        return t;
      },
      fromAttribute(t, e) {
        let i = t;
        switch (e) {
          case Boolean:
            i = null !== t;
            break;
          case Number:
            i = null === t ? null : Number(t);
            break;
          case Object:
          case Array:
            try {
              i = JSON.parse(t);
            } catch (t) {
              i = null;
            }
        }
        return i;
      }
    },
    S = (t, e) => !g(t, e),
    C = {
      attribute: !0,
      type: String,
      converter: E,
      reflect: !1,
      hasChanged: S
    };
  Symbol.metadata ??= Symbol("metadata"), A.litPropertyMetadata ??= new WeakMap();
  class F extends HTMLElement {
    static addInitializer(t) {
      this._$Ei(), (this.l ??= []).push(t);
    }
    static get observedAttributes() {
      return this.finalize(), this._$Eh && [...this._$Eh.keys()];
    }
    static createProperty(t, e = C) {
      if (e.state && (e.attribute = !1), this._$Ei(), this.elementProperties.set(t, e), !e.noAccessor) {
        const i = Symbol(),
          r = this.getPropertyDescriptor(t, i, e);
        void 0 !== r && m(this.prototype, t, r);
      }
    }
    static getPropertyDescriptor(t, e, i) {
      const {
        get: r,
        set: n
      } = v(this.prototype, t) ?? {
        get() {
          return this[e];
        },
        set(t) {
          this[e] = t;
        }
      };
      return {
        get() {
          return r?.call(this);
        },
        set(e) {
          const o = r?.call(this);
          n.call(this, e), this.requestUpdate(t, o, i);
        },
        configurable: !0,
        enumerable: !0
      };
    }
    static getPropertyOptions(t) {
      return this.elementProperties.get(t) ?? C;
    }
    static _$Ei() {
      if (this.hasOwnProperty(P("elementProperties"))) return;
      const t = y(this);
      t.finalize(), void 0 !== t.l && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
    }
    static finalize() {
      if (this.hasOwnProperty(P("finalized"))) return;
      if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(P("properties"))) {
        const t = this.properties,
          e = [...b(t), ...f(t)];
        for (const i of e) this.createProperty(i, t[i]);
      }
      const t = this[Symbol.metadata];
      if (null !== t) {
        const e = litPropertyMetadata.get(t);
        if (void 0 !== e) for (const [t, i] of e) this.elementProperties.set(t, i);
      }
      this._$Eh = new Map();
      for (const [t, e] of this.elementProperties) {
        const i = this._$Eu(t, e);
        void 0 !== i && this._$Eh.set(i, t);
      }
      this.elementStyles = this.finalizeStyles(this.styles);
    }
    static finalizeStyles(t) {
      const e = [];
      if (Array.isArray(t)) {
        const i = new Set(t.flat(1 / 0).reverse());
        for (const t of i) e.unshift(u(t));
      } else void 0 !== t && e.push(u(t));
      return e;
    }
    static _$Eu(t, e) {
      const i = e.attribute;
      return !1 === i ? void 0 : "string" == typeof i ? i : "string" == typeof t ? t.toLowerCase() : void 0;
    }
    constructor() {
      super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
    }
    _$Ev() {
      this._$ES = new Promise(t => this.enableUpdating = t), this._$AL = new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach(t => t(this));
    }
    addController(t) {
      (this._$EO ??= new Set()).add(t), void 0 !== this.renderRoot && this.isConnected && t.hostConnected?.();
    }
    removeController(t) {
      this._$EO?.delete(t);
    }
    _$E_() {
      const t = new Map(),
        e = this.constructor.elementProperties;
      for (const i of e.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
      t.size > 0 && (this._$Ep = t);
    }
    createRenderRoot() {
      const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
      return ((t, e) => {
        if (a) t.adoptedStyleSheets = e.map(t => t instanceof CSSStyleSheet ? t : t.styleSheet);else for (const i of e) {
          const e = document.createElement("style"),
            r = s.litNonce;
          void 0 !== r && e.setAttribute("nonce", r), e.textContent = i.cssText, t.appendChild(e);
        }
      })(t, this.constructor.elementStyles), t;
    }
    connectedCallback() {
      this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach(t => t.hostConnected?.());
    }
    enableUpdating(t) {}
    disconnectedCallback() {
      this._$EO?.forEach(t => t.hostDisconnected?.());
    }
    attributeChangedCallback(t, e, i) {
      this._$AK(t, i);
    }
    _$EC(t, e) {
      const i = this.constructor.elementProperties.get(t),
        r = this.constructor._$Eu(t, i);
      if (void 0 !== r && !0 === i.reflect) {
        const n = (void 0 !== i.converter?.toAttribute ? i.converter : E).toAttribute(e, i.type);
        this._$Em = t, null == n ? this.removeAttribute(r) : this.setAttribute(r, n), this._$Em = null;
      }
    }
    _$AK(t, e) {
      const i = this.constructor,
        r = i._$Eh.get(t);
      if (void 0 !== r && this._$Em !== r) {
        const t = i.getPropertyOptions(r),
          n = "function" == typeof t.converter ? {
            fromAttribute: t.converter
          } : void 0 !== t.converter?.fromAttribute ? t.converter : E;
        this._$Em = r, this[r] = n.fromAttribute(e, t.type), this._$Em = null;
      }
    }
    requestUpdate(t, e, i) {
      if (void 0 !== t) {
        if (i ??= this.constructor.getPropertyOptions(t), !(i.hasChanged ?? S)(this[t], e)) return;
        this.P(t, e, i);
      }
      !1 === this.isUpdatePending && (this._$ES = this._$ET());
    }
    P(t, e, i) {
      this._$AL.has(t) || this._$AL.set(t, e), !0 === i.reflect && this._$Em !== t && (this._$Ej ??= new Set()).add(t);
    }
    async _$ET() {
      this.isUpdatePending = !0;
      try {
        await this._$ES;
      } catch (t) {
        Promise.reject(t);
      }
      const t = this.scheduleUpdate();
      return null != t && (await t), !this.isUpdatePending;
    }
    scheduleUpdate() {
      return this.performUpdate();
    }
    performUpdate() {
      if (!this.isUpdatePending) return;
      if (!this.hasUpdated) {
        if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
          for (const [t, e] of this._$Ep) this[t] = e;
          this._$Ep = void 0;
        }
        const t = this.constructor.elementProperties;
        if (t.size > 0) for (const [e, i] of t) !0 !== i.wrapped || this._$AL.has(e) || void 0 === this[e] || this.P(e, this[e], i);
      }
      let t = !1;
      const e = this._$AL;
      try {
        t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach(t => t.hostUpdate?.()), this.update(e)) : this._$EU();
      } catch (e) {
        throw t = !1, this._$EU(), e;
      }
      t && this._$AE(e);
    }
    willUpdate(t) {}
    _$AE(t) {
      this._$EO?.forEach(t => t.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
    }
    _$EU() {
      this._$AL = new Map(), this.isUpdatePending = !1;
    }
    get updateComplete() {
      return this.getUpdateComplete();
    }
    getUpdateComplete() {
      return this._$ES;
    }
    shouldUpdate(t) {
      return !0;
    }
    update(t) {
      this._$Ej &&= this._$Ej.forEach(t => this._$EC(t, this[t])), this._$EU();
    }
    updated(t) {}
    firstUpdated(t) {}
  }
  F.elementStyles = [], F.shadowRootOptions = {
    mode: "open"
  }, F[P("elementProperties")] = new Map(), F[P("finalized")] = new Map(), x?.({
    ReactiveElement: F
  }), (A.reactiveElementVersions ??= []).push("2.0.4");
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const T = globalThis,
    k = T.trustedTypes,
    D = k ? k.createPolicy("lit-html", {
      createHTML: t => t
    }) : void 0,
    K = "$lit$",
    H = `lit$${Math.random().toFixed(9).slice(2)}$`,
    U = "?" + H,
    B = `<${U}>`,
    I = document,
    M = () => I.createComment(""),
    N = t => null === t || "object" != typeof t && "function" != typeof t,
    R = Array.isArray,
    $ = t => R(t) || "function" == typeof t?.[Symbol.iterator],
    z = "[ \t\n\f\r]",
    O = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,
    L = /-->/g,
    j = />/g,
    V = RegExp(`>|${z}(?:([^\\s"'>=/]+)(${z}*=${z}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"),
    X = /'/g,
    q = /"/g,
    W = /^(?:script|style|textarea|title)$/i,
    G = (t => (e, ...i) => ({
      _$litType$: t,
      strings: e,
      values: i
    }))(1),
    Q = Symbol.for("lit-noChange"),
    Z = Symbol.for("lit-nothing"),
    Y = new WeakMap(),
    J = I.createTreeWalker(I, 129);
  function tt(t, e) {
    if (!Array.isArray(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
    return void 0 !== D ? D.createHTML(e) : e;
  }
  const et = (t, e) => {
    const i = t.length - 1,
      r = [];
    let n,
      o = 2 === e ? "<svg>" : "",
      s = O;
    for (let e = 0; e < i; e++) {
      const i = t[e];
      let a,
        l,
        c = -1,
        h = 0;
      for (; h < i.length && (s.lastIndex = h, l = s.exec(i), null !== l);) h = s.lastIndex, s === O ? "!--" === l[1] ? s = L : void 0 !== l[1] ? s = j : void 0 !== l[2] ? (W.test(l[2]) && (n = RegExp("</" + l[2], "g")), s = V) : void 0 !== l[3] && (s = V) : s === V ? ">" === l[0] ? (s = n ?? O, c = -1) : void 0 === l[1] ? c = -2 : (c = s.lastIndex - l[2].length, a = l[1], s = void 0 === l[3] ? V : '"' === l[3] ? q : X) : s === q || s === X ? s = V : s === L || s === j ? s = O : (s = V, n = void 0);
      const d = s === V && t[e + 1].startsWith("/>") ? " " : "";
      o += s === O ? i + B : c >= 0 ? (r.push(a), i.slice(0, c) + K + i.slice(c) + H + d) : i + H + (-2 === c ? e : d);
    }
    return [tt(t, o + (t[i] || "<?>") + (2 === e ? "</svg>" : "")), r];
  };
  class it {
    constructor({
      strings: t,
      _$litType$: e
    }, i) {
      let r;
      this.parts = [];
      let n = 0,
        o = 0;
      const s = t.length - 1,
        a = this.parts,
        [l, c] = et(t, e);
      if (this.el = it.createElement(l, i), J.currentNode = this.el.content, 2 === e) {
        const t = this.el.content.firstChild;
        t.replaceWith(...t.childNodes);
      }
      for (; null !== (r = J.nextNode()) && a.length < s;) {
        if (1 === r.nodeType) {
          if (r.hasAttributes()) for (const t of r.getAttributeNames()) if (t.endsWith(K)) {
            const e = c[o++],
              i = r.getAttribute(t).split(H),
              s = /([.?@])?(.*)/.exec(e);
            a.push({
              type: 1,
              index: n,
              name: s[2],
              strings: i,
              ctor: "." === s[1] ? at : "?" === s[1] ? lt : "@" === s[1] ? ct : st
            }), r.removeAttribute(t);
          } else t.startsWith(H) && (a.push({
            type: 6,
            index: n
          }), r.removeAttribute(t));
          if (W.test(r.tagName)) {
            const t = r.textContent.split(H),
              e = t.length - 1;
            if (e > 0) {
              r.textContent = k ? k.emptyScript : "";
              for (let i = 0; i < e; i++) r.append(t[i], M()), J.nextNode(), a.push({
                type: 2,
                index: ++n
              });
              r.append(t[e], M());
            }
          }
        } else if (8 === r.nodeType) if (r.data === U) a.push({
          type: 2,
          index: n
        });else {
          let t = -1;
          for (; -1 !== (t = r.data.indexOf(H, t + 1));) a.push({
            type: 7,
            index: n
          }), t += H.length - 1;
        }
        n++;
      }
    }
    static createElement(t, e) {
      const i = I.createElement("template");
      return i.innerHTML = t, i;
    }
  }
  function rt(t, e, i = t, r) {
    if (e === Q) return e;
    let n = void 0 !== r ? i._$Co?.[r] : i._$Cl;
    const o = N(e) ? void 0 : e._$litDirective$;
    return n?.constructor !== o && (n?._$AO?.(!1), void 0 === o ? n = void 0 : (n = new o(t), n._$AT(t, i, r)), void 0 !== r ? (i._$Co ??= [])[r] = n : i._$Cl = n), void 0 !== n && (e = rt(t, n._$AS(t, e.values), n, r)), e;
  }
  class nt {
    constructor(t, e) {
      this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
    }
    get parentNode() {
      return this._$AM.parentNode;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    u(t) {
      const {
          el: {
            content: e
          },
          parts: i
        } = this._$AD,
        r = (t?.creationScope ?? I).importNode(e, !0);
      J.currentNode = r;
      let n = J.nextNode(),
        o = 0,
        s = 0,
        a = i[0];
      for (; void 0 !== a;) {
        if (o === a.index) {
          let e;
          2 === a.type ? e = new ot(n, n.nextSibling, this, t) : 1 === a.type ? e = new a.ctor(n, a.name, a.strings, this, t) : 6 === a.type && (e = new ht(n, this, t)), this._$AV.push(e), a = i[++s];
        }
        o !== a?.index && (n = J.nextNode(), o++);
      }
      return J.currentNode = I, r;
    }
    p(t) {
      let e = 0;
      for (const i of this._$AV) void 0 !== i && (void 0 !== i.strings ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
    }
  }
  class ot {
    get _$AU() {
      return this._$AM?._$AU ?? this._$Cv;
    }
    constructor(t, e, i, r) {
      this.type = 2, this._$AH = Z, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = r, this._$Cv = r?.isConnected ?? !0;
    }
    get parentNode() {
      let t = this._$AA.parentNode;
      const e = this._$AM;
      return void 0 !== e && 11 === t?.nodeType && (t = e.parentNode), t;
    }
    get startNode() {
      return this._$AA;
    }
    get endNode() {
      return this._$AB;
    }
    _$AI(t, e = this) {
      t = rt(this, t, e), N(t) ? t === Z || null == t || "" === t ? (this._$AH !== Z && this._$AR(), this._$AH = Z) : t !== this._$AH && t !== Q && this._(t) : void 0 !== t._$litType$ ? this.$(t) : void 0 !== t.nodeType ? this.T(t) : $(t) ? this.k(t) : this._(t);
    }
    S(t) {
      return this._$AA.parentNode.insertBefore(t, this._$AB);
    }
    T(t) {
      this._$AH !== t && (this._$AR(), this._$AH = this.S(t));
    }
    _(t) {
      this._$AH !== Z && N(this._$AH) ? this._$AA.nextSibling.data = t : this.T(I.createTextNode(t)), this._$AH = t;
    }
    $(t) {
      const {
          values: e,
          _$litType$: i
        } = t,
        r = "number" == typeof i ? this._$AC(t) : (void 0 === i.el && (i.el = it.createElement(tt(i.h, i.h[0]), this.options)), i);
      if (this._$AH?._$AD === r) this._$AH.p(e);else {
        const t = new nt(r, this),
          i = t.u(this.options);
        t.p(e), this.T(i), this._$AH = t;
      }
    }
    _$AC(t) {
      let e = Y.get(t.strings);
      return void 0 === e && Y.set(t.strings, e = new it(t)), e;
    }
    k(t) {
      R(this._$AH) || (this._$AH = [], this._$AR());
      const e = this._$AH;
      let i,
        r = 0;
      for (const n of t) r === e.length ? e.push(i = new ot(this.S(M()), this.S(M()), this, this.options)) : i = e[r], i._$AI(n), r++;
      r < e.length && (this._$AR(i && i._$AB.nextSibling, r), e.length = r);
    }
    _$AR(t = this._$AA.nextSibling, e) {
      for (this._$AP?.(!1, !0, e); t && t !== this._$AB;) {
        const e = t.nextSibling;
        t.remove(), t = e;
      }
    }
    setConnected(t) {
      void 0 === this._$AM && (this._$Cv = t, this._$AP?.(t));
    }
  }
  class st {
    get tagName() {
      return this.element.tagName;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    constructor(t, e, i, r, n) {
      this.type = 1, this._$AH = Z, this._$AN = void 0, this.element = t, this.name = e, this._$AM = r, this.options = n, i.length > 2 || "" !== i[0] || "" !== i[1] ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = Z;
    }
    _$AI(t, e = this, i, r) {
      const n = this.strings;
      let o = !1;
      if (void 0 === n) t = rt(this, t, e, 0), o = !N(t) || t !== this._$AH && t !== Q, o && (this._$AH = t);else {
        const r = t;
        let s, a;
        for (t = n[0], s = 0; s < n.length - 1; s++) a = rt(this, r[i + s], e, s), a === Q && (a = this._$AH[s]), o ||= !N(a) || a !== this._$AH[s], a === Z ? t = Z : t !== Z && (t += (a ?? "") + n[s + 1]), this._$AH[s] = a;
      }
      o && !r && this.j(t);
    }
    j(t) {
      t === Z ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
    }
  }
  class at extends st {
    constructor() {
      super(...arguments), this.type = 3;
    }
    j(t) {
      this.element[this.name] = t === Z ? void 0 : t;
    }
  }
  class lt extends st {
    constructor() {
      super(...arguments), this.type = 4;
    }
    j(t) {
      this.element.toggleAttribute(this.name, !!t && t !== Z);
    }
  }
  class ct extends st {
    constructor(t, e, i, r, n) {
      super(t, e, i, r, n), this.type = 5;
    }
    _$AI(t, e = this) {
      if ((t = rt(this, t, e, 0) ?? Z) === Q) return;
      const i = this._$AH,
        r = t === Z && i !== Z || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive,
        n = t !== Z && (i === Z || r);
      r && this.element.removeEventListener(this.name, this, i), n && this.element.addEventListener(this.name, this, t), this._$AH = t;
    }
    handleEvent(t) {
      "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
    }
  }
  class ht {
    constructor(t, e, i) {
      this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    _$AI(t) {
      rt(this, t);
    }
  }
  const dt = {
      P: K,
      A: H,
      C: U,
      M: 1,
      L: et,
      R: nt,
      D: $,
      V: rt,
      I: ot,
      H: st,
      N: lt,
      U: ct,
      B: at,
      F: ht
    },
    pt = T.litHtmlPolyfillSupport;
  pt?.(it, ot), (T.litHtmlVersions ??= []).push("3.1.4");
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  class ut extends F {
    constructor() {
      super(...arguments), this.renderOptions = {
        host: this
      }, this._$Do = void 0;
    }
    createRenderRoot() {
      const t = super.createRenderRoot();
      return this.renderOptions.renderBefore ??= t.firstChild, t;
    }
    update(t) {
      const e = this.render();
      this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = ((t, e, i) => {
        const r = i?.renderBefore ?? e;
        let n = r._$litPart$;
        if (void 0 === n) {
          const t = i?.renderBefore ?? null;
          r._$litPart$ = n = new ot(e.insertBefore(M(), t), t, void 0, i ?? {});
        }
        return n._$AI(t), n;
      })(e, this.renderRoot, this.renderOptions);
    }
    connectedCallback() {
      super.connectedCallback(), this._$Do?.setConnected(!0);
    }
    disconnectedCallback() {
      super.disconnectedCallback(), this._$Do?.setConnected(!1);
    }
    render() {
      return Q;
    }
  }
  ut._$litElement$ = !0, ut.finalized = !0, globalThis.litElementHydrateSupport?.({
    LitElement: ut
  });
  const gt = globalThis.litElementPolyfillSupport;
  gt?.({
    LitElement: ut
  }), (globalThis.litElementVersions ??= []).push("4.0.6");
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const mt = {
      attribute: !0,
      type: String,
      converter: E,
      reflect: !1,
      hasChanged: S
    },
    vt = (t = mt, e, i) => {
      const {
        kind: r,
        metadata: n
      } = i;
      let o = globalThis.litPropertyMetadata.get(n);
      if (void 0 === o && globalThis.litPropertyMetadata.set(n, o = new Map()), o.set(i.name, t), "accessor" === r) {
        const {
          name: r
        } = i;
        return {
          set(i) {
            const n = e.get.call(this);
            e.set.call(this, i), this.requestUpdate(r, n, t);
          },
          init(e) {
            return void 0 !== e && this.P(r, void 0, t), e;
          }
        };
      }
      if ("setter" === r) {
        const {
          name: r
        } = i;
        return function (i) {
          const n = this[r];
          e.call(this, i), this.requestUpdate(r, n, t);
        };
      }
      throw Error("Unsupported decorator location: " + r);
    };
  function bt(t) {
    return (e, i) => "object" == typeof i ? vt(t, e, i) : ((t, e, i) => {
      const r = e.hasOwnProperty(i);
      return e.constructor.createProperty(i, r ? {
        ...t,
        wrapped: !0
      } : t), r ? Object.getOwnPropertyDescriptor(e, i) : void 0;
    })(t, e, i);
  }
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  function ft(t) {
    return bt({
      ...t,
      state: !0,
      attribute: !1
    });
  }
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const yt = (t, e, i) => (i.configurable = !0, i.enumerable = !0, Reflect.decorate && "object" != typeof e && Object.defineProperty(t, e, i), i)
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */;
  function At(t, e) {
    return (i, r, n) => {
      const o = e => e.renderRoot?.querySelector(t) ?? null;
      if (e) {
        const {
          get: t,
          set: e
        } = "object" == typeof r ? i : n ?? (() => {
          const t = Symbol();
          return {
            get() {
              return this[t];
            },
            set(e) {
              this[t] = e;
            }
          };
        })();
        return yt(i, r, {
          get() {
            let i = t.call(this);
            return void 0 === i && (i = o(this), (null !== i || this.hasUpdated) && e.call(this, i)), i;
          }
        });
      }
      return yt(i, r, {
        get() {
          return o(this);
        }
      });
    };
  }
  const _t = 6048e5,
    wt = 864e5,
    xt = 6e4,
    Pt = 36e5,
    Et = Symbol.for("constructDateFrom");
  function St(t, e) {
    return "function" == typeof t ? t(e) : t && "object" == typeof t && Et in t ? t[Et](e) : t instanceof Date ? new t.constructor(e) : new Date(e);
  }
  function Ct(t, e) {
    return St(e || t, t);
  }
  function Ft(t, e, i) {
    const {
        years: r = 0,
        months: n = 0,
        weeks: o = 0,
        days: s = 0,
        hours: a = 0,
        minutes: l = 0,
        seconds: c = 0
      } = e,
      h = Ct(t, i?.in),
      d = n || r ? function (t, e, i) {
        const r = Ct(t, i?.in);
        if (isNaN(e)) return St(i?.in || t, NaN);
        if (!e) return r;
        const n = r.getDate(),
          o = St(i?.in || t, r.getTime());
        return o.setMonth(r.getMonth() + e + 1, 0), n >= o.getDate() ? o : (r.setFullYear(o.getFullYear(), o.getMonth(), n), r);
      }(h, n + 12 * r) : h,
      p = s || o ? function (t, e, i) {
        const r = Ct(t, i?.in);
        return isNaN(e) ? St(i?.in || t, NaN) : e ? (r.setDate(r.getDate() + e), r) : r;
      }(d, s + 7 * o) : d,
      u = 1e3 * (c + 60 * (l + 60 * a));
    return St(i?.in || t, +p + u);
  }
  let Tt = {};
  function kt() {
    return Tt;
  }
  function Dt(t, e) {
    const i = kt(),
      r = e?.weekStartsOn ?? e?.locale?.options?.weekStartsOn ?? i.weekStartsOn ?? i.locale?.options?.weekStartsOn ?? 0,
      n = Ct(t, e?.in),
      o = n.getDay(),
      s = (o < r ? 7 : 0) + o - r;
    return n.setDate(n.getDate() - s), n.setHours(0, 0, 0, 0), n;
  }
  function Kt(t, e) {
    return Dt(t, {
      ...e,
      weekStartsOn: 1
    });
  }
  function Ht(t, e) {
    const i = Ct(t, e?.in),
      r = i.getFullYear(),
      n = St(i, 0);
    n.setFullYear(r + 1, 0, 4), n.setHours(0, 0, 0, 0);
    const o = Kt(n),
      s = St(i, 0);
    s.setFullYear(r, 0, 4), s.setHours(0, 0, 0, 0);
    const a = Kt(s);
    return i.getTime() >= o.getTime() ? r + 1 : i.getTime() >= a.getTime() ? r : r - 1;
  }
  function Ut(t) {
    const e = Ct(t),
      i = new Date(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate(), e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()));
    return i.setUTCFullYear(e.getFullYear()), +t - +i;
  }
  function Bt(t, ...e) {
    const i = St.bind(null, t || e.find(t => "object" == typeof t));
    return e.map(i);
  }
  function It(t, e) {
    const i = Ct(t, e?.in);
    return i.setHours(0, 0, 0, 0), i;
  }
  function Mt(t, e, i) {
    const [r, n] = Bt(i?.in, t, e),
      o = It(r),
      s = It(n),
      a = +o - Ut(o),
      l = +s - Ut(s);
    return Math.round((a - l) / wt);
  }
  function Nt(t, e) {
    const i = +Ct(t) - +Ct(e);
    return i < 0 ? -1 : i > 0 ? 1 : i;
  }
  function Rt(t) {
    return !(!((e = t) instanceof Date || "object" == typeof e && "[object Date]" === Object.prototype.toString.call(e)) && "number" != typeof t || isNaN(+Ct(t)));
    var e;
  }
  function $t(t, e) {
    const i = t.getFullYear() - e.getFullYear() || t.getMonth() - e.getMonth() || t.getDate() - e.getDate() || t.getHours() - e.getHours() || t.getMinutes() - e.getMinutes() || t.getSeconds() - e.getSeconds() || t.getMilliseconds() - e.getMilliseconds();
    return i < 0 ? -1 : i > 0 ? 1 : i;
  }
  function zt(t) {
    return e => {
      const i = (t ? Math[t] : Math.trunc)(e);
      return 0 === i ? 0 : i;
    };
  }
  function Ot(t, e) {
    return +Ct(t) - +Ct(e);
  }
  function Lt(t, e) {
    const i = Ct(t, e?.in);
    return +function (t, e) {
      const i = Ct(t, e?.in);
      return i.setHours(23, 59, 59, 999), i;
    }(i, e) == +function (t, e) {
      const i = Ct(t, e?.in),
        r = i.getMonth();
      return i.setFullYear(i.getFullYear(), r + 1, 0), i.setHours(23, 59, 59, 999), i;
    }(i, e);
  }
  function jt(t, e, i) {
    const [r, n, o] = Bt(i?.in, t, t, e),
      s = Nt(n, o),
      a = Math.abs(function (t, e, i) {
        const [r, n] = Bt(i?.in, t, e);
        return 12 * (r.getFullYear() - n.getFullYear()) + (r.getMonth() - n.getMonth());
      }(n, o));
    if (a < 1) return 0;
    1 === n.getMonth() && n.getDate() > 27 && n.setDate(30), n.setMonth(n.getMonth() - s * a);
    let l = Nt(n, o) === -s;
    Lt(r) && 1 === a && 1 === Nt(r, o) && (l = !1);
    const c = s * (a - +l);
    return 0 === c ? 0 : c;
  }
  function Vt(t, e, i) {
    const [r, n] = Bt(i?.in, t, e),
      o = Nt(r, n),
      s = Math.abs(function (t, e, i) {
        const [r, n] = Bt(i?.in, t, e);
        return r.getFullYear() - n.getFullYear();
      }(r, n));
    r.setFullYear(1584), n.setFullYear(1584);
    const a = o * (s - +(Nt(r, n) === -o));
    return 0 === a ? 0 : a;
  }
  const Xt = {
    lessThanXSeconds: {
      one: "less than a second",
      other: "less than {{count}} seconds"
    },
    xSeconds: {
      one: "1 second",
      other: "{{count}} seconds"
    },
    halfAMinute: "half a minute",
    lessThanXMinutes: {
      one: "less than a minute",
      other: "less than {{count}} minutes"
    },
    xMinutes: {
      one: "1 minute",
      other: "{{count}} minutes"
    },
    aboutXHours: {
      one: "about 1 hour",
      other: "about {{count}} hours"
    },
    xHours: {
      one: "1 hour",
      other: "{{count}} hours"
    },
    xDays: {
      one: "1 day",
      other: "{{count}} days"
    },
    aboutXWeeks: {
      one: "about 1 week",
      other: "about {{count}} weeks"
    },
    xWeeks: {
      one: "1 week",
      other: "{{count}} weeks"
    },
    aboutXMonths: {
      one: "about 1 month",
      other: "about {{count}} months"
    },
    xMonths: {
      one: "1 month",
      other: "{{count}} months"
    },
    aboutXYears: {
      one: "about 1 year",
      other: "about {{count}} years"
    },
    xYears: {
      one: "1 year",
      other: "{{count}} years"
    },
    overXYears: {
      one: "over 1 year",
      other: "over {{count}} years"
    },
    almostXYears: {
      one: "almost 1 year",
      other: "almost {{count}} years"
    }
  };
  function qt(t) {
    return (e = {}) => {
      const i = e.width ? String(e.width) : t.defaultWidth;
      return t.formats[i] || t.formats[t.defaultWidth];
    };
  }
  const Wt = {
      date: qt({
        formats: {
          full: "EEEE, MMMM do, y",
          long: "MMMM do, y",
          medium: "MMM d, y",
          short: "MM/dd/yyyy"
        },
        defaultWidth: "full"
      }),
      time: qt({
        formats: {
          full: "h:mm:ss a zzzz",
          long: "h:mm:ss a z",
          medium: "h:mm:ss a",
          short: "h:mm a"
        },
        defaultWidth: "full"
      }),
      dateTime: qt({
        formats: {
          full: "{{date}} 'at' {{time}}",
          long: "{{date}} 'at' {{time}}",
          medium: "{{date}}, {{time}}",
          short: "{{date}}, {{time}}"
        },
        defaultWidth: "full"
      })
    },
    Gt = {
      lastWeek: "'last' eeee 'at' p",
      yesterday: "'yesterday at' p",
      today: "'today at' p",
      tomorrow: "'tomorrow at' p",
      nextWeek: "eeee 'at' p",
      other: "P"
    };
  function Qt(t) {
    return (e, i) => {
      let r;
      if ("formatting" === (i?.context ? String(i.context) : "standalone") && t.formattingValues) {
        const e = t.defaultFormattingWidth || t.defaultWidth,
          n = i?.width ? String(i.width) : e;
        r = t.formattingValues[n] || t.formattingValues[e];
      } else {
        const e = t.defaultWidth,
          n = i?.width ? String(i.width) : t.defaultWidth;
        r = t.values[n] || t.values[e];
      }
      return r[t.argumentCallback ? t.argumentCallback(e) : e];
    };
  }
  function Zt(t) {
    return (e, i = {}) => {
      const r = i.width,
        n = r && t.matchPatterns[r] || t.matchPatterns[t.defaultMatchWidth],
        o = e.match(n);
      if (!o) return null;
      const s = o[0],
        a = r && t.parsePatterns[r] || t.parsePatterns[t.defaultParseWidth],
        l = Array.isArray(a) ? function (t, e) {
          for (let i = 0; i < t.length; i++) if (e(t[i])) return i;
          return;
        }(a, t => t.test(s)) : function (t, e) {
          for (const i in t) if (Object.prototype.hasOwnProperty.call(t, i) && e(t[i])) return i;
          return;
        }(a, t => t.test(s));
      let c;
      c = t.valueCallback ? t.valueCallback(l) : l, c = i.valueCallback ? i.valueCallback(c) : c;
      return {
        value: c,
        rest: e.slice(s.length)
      };
    };
  }
  var Yt;
  const Jt = {
    code: "en-US",
    formatDistance: (t, e, i) => {
      let r;
      const n = Xt[t];
      return r = "string" == typeof n ? n : 1 === e ? n.one : n.other.replace("{{count}}", e.toString()), i?.addSuffix ? i.comparison && i.comparison > 0 ? "in " + r : r + " ago" : r;
    },
    formatLong: Wt,
    formatRelative: (t, e, i, r) => Gt[t],
    localize: {
      ordinalNumber: (t, e) => {
        const i = Number(t),
          r = i % 100;
        if (r > 20 || r < 10) switch (r % 10) {
          case 1:
            return i + "st";
          case 2:
            return i + "nd";
          case 3:
            return i + "rd";
        }
        return i + "th";
      },
      era: Qt({
        values: {
          narrow: ["B", "A"],
          abbreviated: ["BC", "AD"],
          wide: ["Before Christ", "Anno Domini"]
        },
        defaultWidth: "wide"
      }),
      quarter: Qt({
        values: {
          narrow: ["1", "2", "3", "4"],
          abbreviated: ["Q1", "Q2", "Q3", "Q4"],
          wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"]
        },
        defaultWidth: "wide",
        argumentCallback: t => t - 1
      }),
      month: Qt({
        values: {
          narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
          abbreviated: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
          wide: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
        },
        defaultWidth: "wide"
      }),
      day: Qt({
        values: {
          narrow: ["S", "M", "T", "W", "T", "F", "S"],
          short: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
          abbreviated: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
          wide: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
        },
        defaultWidth: "wide"
      }),
      dayPeriod: Qt({
        values: {
          narrow: {
            am: "a",
            pm: "p",
            midnight: "mi",
            noon: "n",
            morning: "morning",
            afternoon: "afternoon",
            evening: "evening",
            night: "night"
          },
          abbreviated: {
            am: "AM",
            pm: "PM",
            midnight: "midnight",
            noon: "noon",
            morning: "morning",
            afternoon: "afternoon",
            evening: "evening",
            night: "night"
          },
          wide: {
            am: "a.m.",
            pm: "p.m.",
            midnight: "midnight",
            noon: "noon",
            morning: "morning",
            afternoon: "afternoon",
            evening: "evening",
            night: "night"
          }
        },
        defaultWidth: "wide",
        formattingValues: {
          narrow: {
            am: "a",
            pm: "p",
            midnight: "mi",
            noon: "n",
            morning: "in the morning",
            afternoon: "in the afternoon",
            evening: "in the evening",
            night: "at night"
          },
          abbreviated: {
            am: "AM",
            pm: "PM",
            midnight: "midnight",
            noon: "noon",
            morning: "in the morning",
            afternoon: "in the afternoon",
            evening: "in the evening",
            night: "at night"
          },
          wide: {
            am: "a.m.",
            pm: "p.m.",
            midnight: "midnight",
            noon: "noon",
            morning: "in the morning",
            afternoon: "in the afternoon",
            evening: "in the evening",
            night: "at night"
          }
        },
        defaultFormattingWidth: "wide"
      })
    },
    match: {
      ordinalNumber: (Yt = {
        matchPattern: /^(\d+)(th|st|nd|rd)?/i,
        parsePattern: /\d+/i,
        valueCallback: t => parseInt(t, 10)
      }, (t, e = {}) => {
        const i = t.match(Yt.matchPattern);
        if (!i) return null;
        const r = i[0],
          n = t.match(Yt.parsePattern);
        if (!n) return null;
        let o = Yt.valueCallback ? Yt.valueCallback(n[0]) : n[0];
        return o = e.valueCallback ? e.valueCallback(o) : o, {
          value: o,
          rest: t.slice(r.length)
        };
      }),
      era: Zt({
        matchPatterns: {
          narrow: /^(b|a)/i,
          abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
          wide: /^(before christ|before common era|anno domini|common era)/i
        },
        defaultMatchWidth: "wide",
        parsePatterns: {
          any: [/^b/i, /^(a|c)/i]
        },
        defaultParseWidth: "any"
      }),
      quarter: Zt({
        matchPatterns: {
          narrow: /^[1234]/i,
          abbreviated: /^q[1234]/i,
          wide: /^[1234](th|st|nd|rd)? quarter/i
        },
        defaultMatchWidth: "wide",
        parsePatterns: {
          any: [/1/i, /2/i, /3/i, /4/i]
        },
        defaultParseWidth: "any",
        valueCallback: t => t + 1
      }),
      month: Zt({
        matchPatterns: {
          narrow: /^[jfmasond]/i,
          abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
          wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
        },
        defaultMatchWidth: "wide",
        parsePatterns: {
          narrow: [/^j/i, /^f/i, /^m/i, /^a/i, /^m/i, /^j/i, /^j/i, /^a/i, /^s/i, /^o/i, /^n/i, /^d/i],
          any: [/^ja/i, /^f/i, /^mar/i, /^ap/i, /^may/i, /^jun/i, /^jul/i, /^au/i, /^s/i, /^o/i, /^n/i, /^d/i]
        },
        defaultParseWidth: "any"
      }),
      day: Zt({
        matchPatterns: {
          narrow: /^[smtwf]/i,
          short: /^(su|mo|tu|we|th|fr|sa)/i,
          abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
          wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
        },
        defaultMatchWidth: "wide",
        parsePatterns: {
          narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
          any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
        },
        defaultParseWidth: "any"
      }),
      dayPeriod: Zt({
        matchPatterns: {
          narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
          any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
        },
        defaultMatchWidth: "any",
        parsePatterns: {
          any: {
            am: /^a/i,
            pm: /^p/i,
            midnight: /^mi/i,
            noon: /^no/i,
            morning: /morning/i,
            afternoon: /afternoon/i,
            evening: /evening/i,
            night: /night/i
          }
        },
        defaultParseWidth: "any"
      })
    },
    options: {
      weekStartsOn: 0,
      firstWeekContainsDate: 1
    }
  };
  function te(t, e) {
    const i = Ct(t, e?.in),
      r = Mt(i, function (t, e) {
        const i = Ct(t, e?.in);
        return i.setFullYear(i.getFullYear(), 0, 1), i.setHours(0, 0, 0, 0), i;
      }(i));
    return r + 1;
  }
  function ee(t, e) {
    const i = Ct(t, e?.in),
      r = +Kt(i) - +function (t, e) {
        const i = Ht(t, e),
          r = St(e?.in || t, 0);
        return r.setFullYear(i, 0, 4), r.setHours(0, 0, 0, 0), Kt(r);
      }(i);
    return Math.round(r / _t) + 1;
  }
  function ie(t, e) {
    const i = Ct(t, e?.in),
      r = i.getFullYear(),
      n = kt(),
      o = e?.firstWeekContainsDate ?? e?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1,
      s = St(e?.in || t, 0);
    s.setFullYear(r + 1, 0, o), s.setHours(0, 0, 0, 0);
    const a = Dt(s, e),
      l = St(e?.in || t, 0);
    l.setFullYear(r, 0, o), l.setHours(0, 0, 0, 0);
    const c = Dt(l, e);
    return +i >= +a ? r + 1 : +i >= +c ? r : r - 1;
  }
  function re(t, e) {
    const i = Ct(t, e?.in),
      r = +Dt(i, e) - +function (t, e) {
        const i = kt(),
          r = e?.firstWeekContainsDate ?? e?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1,
          n = ie(t, e),
          o = St(e?.in || t, 0);
        return o.setFullYear(n, 0, r), o.setHours(0, 0, 0, 0), Dt(o, e);
      }(i, e);
    return Math.round(r / _t) + 1;
  }
  function ne(t, e) {
    return (t < 0 ? "-" : "") + Math.abs(t).toString().padStart(e, "0");
  }
  const oe = {
      y(t, e) {
        const i = t.getFullYear(),
          r = i > 0 ? i : 1 - i;
        return ne("yy" === e ? r % 100 : r, e.length);
      },
      M(t, e) {
        const i = t.getMonth();
        return "M" === e ? String(i + 1) : ne(i + 1, 2);
      },
      d: (t, e) => ne(t.getDate(), e.length),
      a(t, e) {
        const i = t.getHours() / 12 >= 1 ? "pm" : "am";
        switch (e) {
          case "a":
          case "aa":
            return i.toUpperCase();
          case "aaa":
            return i;
          case "aaaaa":
            return i[0];
          default:
            return "am" === i ? "a.m." : "p.m.";
        }
      },
      h: (t, e) => ne(t.getHours() % 12 || 12, e.length),
      H: (t, e) => ne(t.getHours(), e.length),
      m: (t, e) => ne(t.getMinutes(), e.length),
      s: (t, e) => ne(t.getSeconds(), e.length),
      S(t, e) {
        const i = e.length,
          r = t.getMilliseconds();
        return ne(Math.trunc(r * Math.pow(10, i - 3)), e.length);
      }
    },
    se = "midnight",
    ae = "noon",
    le = "morning",
    ce = "afternoon",
    he = "evening",
    de = "night",
    pe = {
      G: function (t, e, i) {
        const r = t.getFullYear() > 0 ? 1 : 0;
        switch (e) {
          case "G":
          case "GG":
          case "GGG":
            return i.era(r, {
              width: "abbreviated"
            });
          case "GGGGG":
            return i.era(r, {
              width: "narrow"
            });
          default:
            return i.era(r, {
              width: "wide"
            });
        }
      },
      y: function (t, e, i) {
        if ("yo" === e) {
          const e = t.getFullYear(),
            r = e > 0 ? e : 1 - e;
          return i.ordinalNumber(r, {
            unit: "year"
          });
        }
        return oe.y(t, e);
      },
      Y: function (t, e, i, r) {
        const n = ie(t, r),
          o = n > 0 ? n : 1 - n;
        if ("YY" === e) {
          return ne(o % 100, 2);
        }
        return "Yo" === e ? i.ordinalNumber(o, {
          unit: "year"
        }) : ne(o, e.length);
      },
      R: function (t, e) {
        return ne(Ht(t), e.length);
      },
      u: function (t, e) {
        return ne(t.getFullYear(), e.length);
      },
      Q: function (t, e, i) {
        const r = Math.ceil((t.getMonth() + 1) / 3);
        switch (e) {
          case "Q":
            return String(r);
          case "QQ":
            return ne(r, 2);
          case "Qo":
            return i.ordinalNumber(r, {
              unit: "quarter"
            });
          case "QQQ":
            return i.quarter(r, {
              width: "abbreviated",
              context: "formatting"
            });
          case "QQQQQ":
            return i.quarter(r, {
              width: "narrow",
              context: "formatting"
            });
          default:
            return i.quarter(r, {
              width: "wide",
              context: "formatting"
            });
        }
      },
      q: function (t, e, i) {
        const r = Math.ceil((t.getMonth() + 1) / 3);
        switch (e) {
          case "q":
            return String(r);
          case "qq":
            return ne(r, 2);
          case "qo":
            return i.ordinalNumber(r, {
              unit: "quarter"
            });
          case "qqq":
            return i.quarter(r, {
              width: "abbreviated",
              context: "standalone"
            });
          case "qqqqq":
            return i.quarter(r, {
              width: "narrow",
              context: "standalone"
            });
          default:
            return i.quarter(r, {
              width: "wide",
              context: "standalone"
            });
        }
      },
      M: function (t, e, i) {
        const r = t.getMonth();
        switch (e) {
          case "M":
          case "MM":
            return oe.M(t, e);
          case "Mo":
            return i.ordinalNumber(r + 1, {
              unit: "month"
            });
          case "MMM":
            return i.month(r, {
              width: "abbreviated",
              context: "formatting"
            });
          case "MMMMM":
            return i.month(r, {
              width: "narrow",
              context: "formatting"
            });
          default:
            return i.month(r, {
              width: "wide",
              context: "formatting"
            });
        }
      },
      L: function (t, e, i) {
        const r = t.getMonth();
        switch (e) {
          case "L":
            return String(r + 1);
          case "LL":
            return ne(r + 1, 2);
          case "Lo":
            return i.ordinalNumber(r + 1, {
              unit: "month"
            });
          case "LLL":
            return i.month(r, {
              width: "abbreviated",
              context: "standalone"
            });
          case "LLLLL":
            return i.month(r, {
              width: "narrow",
              context: "standalone"
            });
          default:
            return i.month(r, {
              width: "wide",
              context: "standalone"
            });
        }
      },
      w: function (t, e, i, r) {
        const n = re(t, r);
        return "wo" === e ? i.ordinalNumber(n, {
          unit: "week"
        }) : ne(n, e.length);
      },
      I: function (t, e, i) {
        const r = ee(t);
        return "Io" === e ? i.ordinalNumber(r, {
          unit: "week"
        }) : ne(r, e.length);
      },
      d: function (t, e, i) {
        return "do" === e ? i.ordinalNumber(t.getDate(), {
          unit: "date"
        }) : oe.d(t, e);
      },
      D: function (t, e, i) {
        const r = te(t);
        return "Do" === e ? i.ordinalNumber(r, {
          unit: "dayOfYear"
        }) : ne(r, e.length);
      },
      E: function (t, e, i) {
        const r = t.getDay();
        switch (e) {
          case "E":
          case "EE":
          case "EEE":
            return i.day(r, {
              width: "abbreviated",
              context: "formatting"
            });
          case "EEEEE":
            return i.day(r, {
              width: "narrow",
              context: "formatting"
            });
          case "EEEEEE":
            return i.day(r, {
              width: "short",
              context: "formatting"
            });
          default:
            return i.day(r, {
              width: "wide",
              context: "formatting"
            });
        }
      },
      e: function (t, e, i, r) {
        const n = t.getDay(),
          o = (n - r.weekStartsOn + 8) % 7 || 7;
        switch (e) {
          case "e":
            return String(o);
          case "ee":
            return ne(o, 2);
          case "eo":
            return i.ordinalNumber(o, {
              unit: "day"
            });
          case "eee":
            return i.day(n, {
              width: "abbreviated",
              context: "formatting"
            });
          case "eeeee":
            return i.day(n, {
              width: "narrow",
              context: "formatting"
            });
          case "eeeeee":
            return i.day(n, {
              width: "short",
              context: "formatting"
            });
          default:
            return i.day(n, {
              width: "wide",
              context: "formatting"
            });
        }
      },
      c: function (t, e, i, r) {
        const n = t.getDay(),
          o = (n - r.weekStartsOn + 8) % 7 || 7;
        switch (e) {
          case "c":
            return String(o);
          case "cc":
            return ne(o, e.length);
          case "co":
            return i.ordinalNumber(o, {
              unit: "day"
            });
          case "ccc":
            return i.day(n, {
              width: "abbreviated",
              context: "standalone"
            });
          case "ccccc":
            return i.day(n, {
              width: "narrow",
              context: "standalone"
            });
          case "cccccc":
            return i.day(n, {
              width: "short",
              context: "standalone"
            });
          default:
            return i.day(n, {
              width: "wide",
              context: "standalone"
            });
        }
      },
      i: function (t, e, i) {
        const r = t.getDay(),
          n = 0 === r ? 7 : r;
        switch (e) {
          case "i":
            return String(n);
          case "ii":
            return ne(n, e.length);
          case "io":
            return i.ordinalNumber(n, {
              unit: "day"
            });
          case "iii":
            return i.day(r, {
              width: "abbreviated",
              context: "formatting"
            });
          case "iiiii":
            return i.day(r, {
              width: "narrow",
              context: "formatting"
            });
          case "iiiiii":
            return i.day(r, {
              width: "short",
              context: "formatting"
            });
          default:
            return i.day(r, {
              width: "wide",
              context: "formatting"
            });
        }
      },
      a: function (t, e, i) {
        const r = t.getHours() / 12 >= 1 ? "pm" : "am";
        switch (e) {
          case "a":
          case "aa":
            return i.dayPeriod(r, {
              width: "abbreviated",
              context: "formatting"
            });
          case "aaa":
            return i.dayPeriod(r, {
              width: "abbreviated",
              context: "formatting"
            }).toLowerCase();
          case "aaaaa":
            return i.dayPeriod(r, {
              width: "narrow",
              context: "formatting"
            });
          default:
            return i.dayPeriod(r, {
              width: "wide",
              context: "formatting"
            });
        }
      },
      b: function (t, e, i) {
        const r = t.getHours();
        let n;
        switch (n = 12 === r ? ae : 0 === r ? se : r / 12 >= 1 ? "pm" : "am", e) {
          case "b":
          case "bb":
            return i.dayPeriod(n, {
              width: "abbreviated",
              context: "formatting"
            });
          case "bbb":
            return i.dayPeriod(n, {
              width: "abbreviated",
              context: "formatting"
            }).toLowerCase();
          case "bbbbb":
            return i.dayPeriod(n, {
              width: "narrow",
              context: "formatting"
            });
          default:
            return i.dayPeriod(n, {
              width: "wide",
              context: "formatting"
            });
        }
      },
      B: function (t, e, i) {
        const r = t.getHours();
        let n;
        switch (n = r >= 17 ? he : r >= 12 ? ce : r >= 4 ? le : de, e) {
          case "B":
          case "BB":
          case "BBB":
            return i.dayPeriod(n, {
              width: "abbreviated",
              context: "formatting"
            });
          case "BBBBB":
            return i.dayPeriod(n, {
              width: "narrow",
              context: "formatting"
            });
          default:
            return i.dayPeriod(n, {
              width: "wide",
              context: "formatting"
            });
        }
      },
      h: function (t, e, i) {
        if ("ho" === e) {
          let e = t.getHours() % 12;
          return 0 === e && (e = 12), i.ordinalNumber(e, {
            unit: "hour"
          });
        }
        return oe.h(t, e);
      },
      H: function (t, e, i) {
        return "Ho" === e ? i.ordinalNumber(t.getHours(), {
          unit: "hour"
        }) : oe.H(t, e);
      },
      K: function (t, e, i) {
        const r = t.getHours() % 12;
        return "Ko" === e ? i.ordinalNumber(r, {
          unit: "hour"
        }) : ne(r, e.length);
      },
      k: function (t, e, i) {
        let r = t.getHours();
        return 0 === r && (r = 24), "ko" === e ? i.ordinalNumber(r, {
          unit: "hour"
        }) : ne(r, e.length);
      },
      m: function (t, e, i) {
        return "mo" === e ? i.ordinalNumber(t.getMinutes(), {
          unit: "minute"
        }) : oe.m(t, e);
      },
      s: function (t, e, i) {
        return "so" === e ? i.ordinalNumber(t.getSeconds(), {
          unit: "second"
        }) : oe.s(t, e);
      },
      S: function (t, e) {
        return oe.S(t, e);
      },
      X: function (t, e, i) {
        const r = t.getTimezoneOffset();
        if (0 === r) return "Z";
        switch (e) {
          case "X":
            return ge(r);
          case "XXXX":
          case "XX":
            return me(r);
          default:
            return me(r, ":");
        }
      },
      x: function (t, e, i) {
        const r = t.getTimezoneOffset();
        switch (e) {
          case "x":
            return ge(r);
          case "xxxx":
          case "xx":
            return me(r);
          default:
            return me(r, ":");
        }
      },
      O: function (t, e, i) {
        const r = t.getTimezoneOffset();
        switch (e) {
          case "O":
          case "OO":
          case "OOO":
            return "GMT" + ue(r, ":");
          default:
            return "GMT" + me(r, ":");
        }
      },
      z: function (t, e, i) {
        const r = t.getTimezoneOffset();
        switch (e) {
          case "z":
          case "zz":
          case "zzz":
            return "GMT" + ue(r, ":");
          default:
            return "GMT" + me(r, ":");
        }
      },
      t: function (t, e, i) {
        return ne(Math.trunc(+t / 1e3), e.length);
      },
      T: function (t, e, i) {
        return ne(+t, e.length);
      }
    };
  function ue(t, e = "") {
    const i = t > 0 ? "-" : "+",
      r = Math.abs(t),
      n = Math.trunc(r / 60),
      o = r % 60;
    return 0 === o ? i + String(n) : i + String(n) + e + ne(o, 2);
  }
  function ge(t, e) {
    if (t % 60 == 0) {
      return (t > 0 ? "-" : "+") + ne(Math.abs(t) / 60, 2);
    }
    return me(t, e);
  }
  function me(t, e = "") {
    const i = t > 0 ? "-" : "+",
      r = Math.abs(t);
    return i + ne(Math.trunc(r / 60), 2) + e + ne(r % 60, 2);
  }
  const ve = (t, e) => {
      switch (t) {
        case "P":
          return e.date({
            width: "short"
          });
        case "PP":
          return e.date({
            width: "medium"
          });
        case "PPP":
          return e.date({
            width: "long"
          });
        default:
          return e.date({
            width: "full"
          });
      }
    },
    be = (t, e) => {
      switch (t) {
        case "p":
          return e.time({
            width: "short"
          });
        case "pp":
          return e.time({
            width: "medium"
          });
        case "ppp":
          return e.time({
            width: "long"
          });
        default:
          return e.time({
            width: "full"
          });
      }
    },
    fe = {
      p: be,
      P: (t, e) => {
        const i = t.match(/(P+)(p+)?/) || [],
          r = i[1],
          n = i[2];
        if (!n) return ve(t, e);
        let o;
        switch (r) {
          case "P":
            o = e.dateTime({
              width: "short"
            });
            break;
          case "PP":
            o = e.dateTime({
              width: "medium"
            });
            break;
          case "PPP":
            o = e.dateTime({
              width: "long"
            });
            break;
          default:
            o = e.dateTime({
              width: "full"
            });
        }
        return o.replace("{{date}}", ve(r, e)).replace("{{time}}", be(n, e));
      }
    },
    ye = /^D+$/,
    Ae = /^Y+$/,
    _e = ["D", "DD", "YY", "YYYY"];
  const we = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,
    xe = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,
    Pe = /^'([^]*?)'?$/,
    Ee = /''/g,
    Se = /[a-zA-Z]/;
  function Ce(t, e, i) {
    const r = kt(),
      n = i?.locale ?? r.locale ?? Jt,
      o = i?.firstWeekContainsDate ?? i?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1,
      s = i?.weekStartsOn ?? i?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0,
      a = Ct(t, i?.in);
    if (!Rt(a)) throw new RangeError("Invalid time value");
    let l = e.match(xe).map(t => {
      const e = t[0];
      if ("p" === e || "P" === e) {
        return (0, fe[e])(t, n.formatLong);
      }
      return t;
    }).join("").match(we).map(t => {
      if ("''" === t) return {
        isToken: !1,
        value: "'"
      };
      const e = t[0];
      if ("'" === e) return {
        isToken: !1,
        value: Fe(t)
      };
      if (pe[e]) return {
        isToken: !0,
        value: t
      };
      if (e.match(Se)) throw new RangeError("Format string contains an unescaped latin alphabet character `" + e + "`");
      return {
        isToken: !1,
        value: t
      };
    });
    n.localize.preprocessor && (l = n.localize.preprocessor(a, l));
    const c = {
      firstWeekContainsDate: o,
      weekStartsOn: s,
      locale: n
    };
    return l.map(r => {
      if (!r.isToken) return r.value;
      const o = r.value;
      (!i?.useAdditionalWeekYearTokens && function (t) {
        return Ae.test(t);
      }(o) || !i?.useAdditionalDayOfYearTokens && function (t) {
        return ye.test(t);
      }(o)) && function (t, e, i) {
        const r = function (t, e, i) {
          const r = "Y" === t[0] ? "years" : "days of the month";
          return `Use \`${t.toLowerCase()}\` instead of \`${t}\` (in \`${e}\`) for formatting ${r} to the input \`${i}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
        }(t, e, i);
        if (console.warn(r), _e.includes(t)) throw new RangeError(r);
      }(o, e, String(t));
      return (0, pe[o[0]])(a, o, n.localize, c);
    }).join("");
  }
  function Fe(t) {
    const e = t.match(Pe);
    return e ? e[1].replace(Ee, "'") : t;
  }
  function Te(t, e) {
    const {
        start: i,
        end: r
      } = function (t, e) {
        const [i, r] = Bt(t, e.start, e.end);
        return {
          start: i,
          end: r
        };
      }(e?.in, t),
      n = {},
      o = Vt(r, i);
    o && (n.years = o);
    const s = Ft(i, {
        years: n.years
      }),
      a = jt(r, s);
    a && (n.months = a);
    const l = Ft(s, {
        months: n.months
      }),
      c = function (t, e, i) {
        const [r, n] = Bt(i?.in, t, e),
          o = $t(r, n),
          s = Math.abs(Mt(r, n));
        r.setDate(r.getDate() - o * s);
        const a = o * (s - Number($t(r, n) === -o));
        return 0 === a ? 0 : a;
      }(r, l);
    c && (n.days = c);
    const h = Ft(l, {
        days: n.days
      }),
      d = function (t, e, i) {
        const [r, n] = Bt(i?.in, t, e),
          o = (+r - +n) / Pt;
        return zt(i?.roundingMethod)(o);
      }(r, h);
    d && (n.hours = d);
    const p = Ft(h, {
        hours: n.hours
      }),
      u = function (t, e, i) {
        const r = Ot(t, e) / xt;
        return zt(i?.roundingMethod)(r);
      }(r, p);
    u && (n.minutes = u);
    const g = function (t, e, i) {
      const r = Ot(t, e) / 1e3;
      return zt(i?.roundingMethod)(r);
    }(r, Ft(p, {
      minutes: n.minutes
    }));
    return g && (n.seconds = g), n;
  }
  const ke = (t, e, i, r) => {
    const n = r || {},
      o = i ?? {},
      s = new Event(e, {
        bubbles: void 0 === n.bubbles || n.bubbles,
        cancelable: Boolean(n.cancelable),
        composed: void 0 === n.composed || n.composed
      });
    return s.detail = o, t.dispatchEvent(s), s;
  };
  var De, Ke, He, Ue, Be, Ie;
  !function (t) {
    t.ETA = "ETA", t.Elapsed = "Elapsed", t.Remaining = "Remaining";
  }(De || (De = {})), function (t) {
    t.F = "F", t.C = "C";
  }(Ke || (Ke = {})), function (t) {
    t.Status = "Status", t.PrinterOnline = "Online", t.Availability = "Availability", t.ProjectName = "Project", t.CurrentLayer = "Layer";
  }(He || (He = {})), function (t) {
    t.HotendCurrent = "Hotend", t.BedCurrent = "Bed", t.HotendTarget = "T Hotend", t.BedTarget = "T Bed", t.DryingStatus = "Dry Status", t.DryingTime = "Dry Time", t.SpeedMode = "Speed Mode", t.FanSpeed = "Fan Speed";
  }(Ue || (Ue = {})), function (t) {
    t.DryingStatus = "Dry Status", t.DryingTime = "Dry Time";
  }(Be || (Be = {})), function (t) {
    t.OnTime = "On Time", t.OffTime = "Off Time", t.BottomTime = "Bottom Time", t.ModelHeight = "Model Height", t.BottomLayers = "Bottom Layers", t.ZUpHeight = "Z Up Height", t.ZUpSpeed = "Z Up Speed", t.ZDownSpeed = "Z Down Speed";
  }(Ie || (Ie = {}));
  const Me = Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, De), He), Ue), Be), Ie);
  var Ne, Re;
  !function (t) {
    t.PLA = "PLA", t.PETG = "PETG", t.ABS = "ABS", t.PACF = "PACF", t.PC = "PC", t.ASA = "ASA", t.HIPS = "HIPS", t.PA = "PA", t.PLA_SE = "PLA_SE";
  }(Ne || (Ne = {})), function (t) {
    t.PAUSE = "pause", t.RESUME = "resume", t.CANCEL = "cancel";
  }(Re || (Re = {}));
  const $e = "anycubic_ha_integration",
    ze = {
      ace_run_out_refill: ["multi_color_box_runout_refill"],
      ace_firmware: ["multi_color_box_fw_version"],
      drying_active: ["dry_status_is_drying"],
      drying_remaining_time: ["dry_status_remaining_time"],
      drying_target_temperature: ["dry_status_target_temperature"],
      drying_total_duration: ["dry_status_total_duration"],
      fan_speed: ["fan_speed_pct"],
      file_list_udisk: ["file_list_usb_disk"],
      hotbed_temperature: ["curr_hotbed_temp"],
      job_image_url: ["job_preview"],
      nozzle_temperature: ["curr_nozzle_temp"],
      print_speed: ["print_speed_pct"],
      printer_firmware: ["fw_version"],
      request_file_list_udisk: ["request_file_list_usb_disk"],
      secondary_drying_active: ["secondary_dry_status_is_drying"],
      secondary_drying_remaining_time: ["secondary_dry_status_remaining_time"],
      secondary_drying_target_temperature: ["secondary_dry_status_target_temperature"],
      secondary_drying_total_duration: ["secondary_dry_status_total_duration"],
      secondary_ace_run_out_refill: ["secondary_multi_color_box_runout_refill"],
      secondary_multi_color_box_spools: ["secondary_ace_spools"],
      target_hotbed_temperature: ["target_hotbed_temp"],
      target_nozzle_temperature: ["target_nozzle_temp"]
    };
  function Oe(t) {
    var e;
    return [t, ...(null !== (e = ze[t]) && void 0 !== e ? e : [])];
  }
  const Le = ["width", "height", "left", "top"];
  function je(t, e) {
    Object.keys(e).forEach(t => {
      Le.includes(t) && !isNaN(e[t]) && (e[t] = e[t].toString() + "px");
    }), t && Object.assign(t.style, e);
  }
  function Ve(t) {
    return {
      state: t.state,
      attributes: t.attributes,
      entity_id: "invalid_domain.invalid_entity",
      last_changed: "",
      last_updated: "",
      context: {
        id: "",
        parent_id: null,
        user_id: null
      }
    };
  }
  function Xe(t) {
    return t.toLowerCase().split(" ").map(t => t.charAt(0).toUpperCase() + t.slice(1)).join(" ");
  }
  function qe(t, e) {
    return e ? t.states[e.entity_id] : void 0;
  }
  function We(t, e) {
    const i = qe(t, e);
    return i ? String(i.state) : "";
  }
  function Ge(t, e, i, r) {
    return "on" === We(t, e) ? i : r;
  }
  function Qe(t, e) {
    const i = {};
    if (e) for (const r in t.entities) {
      const n = t.entities[r];
      n.device_id === e && (i[n.entity_id] = n);
    }
    return i;
  }
  function Ze(t, e, i) {
    var r;
    const n = Oe(i);
    for (const i in t) {
      const o = t[i],
        s = i.split("."),
        a = s[0],
        l = s[1];
      if (a === e && n.includes(null !== (r = o.translation_key) && void 0 !== r ? r : "")) return o;
      if (a === e && n.some(t => l.endsWith(t))) return o;
    }
  }
  function Ye(t, e, i) {
    return e + "." + String(t) + i;
  }
  function Je(t, e, i, r) {
    var n;
    const o = Oe(r);
    for (const e in t) {
      const r = t[e];
      if (e.split(".")[0] === i && o.includes(null !== (n = r.translation_key) && void 0 !== n ? n : "")) return r;
    }
    if (e) for (const r in t) {
      const n = t[r],
        s = r.split("."),
        a = s[0],
        l = s[1].split(e)[1];
      if (a === i && o.includes(l)) return n;
    }
  }
  function ti(t) {
    for (const e in t) {
      const t = e.split("."),
        i = t[0],
        r = t[1],
        n = Oe("printer_online").find(t => r.endsWith(t));
      if ("binary_sensor" === i && n) return r.split(n)[0];
    }
  }
  function ei(t, e, i, r) {
    return function (t, e, i, r, n = "unavailable", o = {}) {
      return qe(t, Je(e, i, "button", r)) || Ve({
        state: String(n),
        attributes: o
      });
    }(t, e, i, r, "unavailable", {
      duration: 0,
      temperature: 0
    });
  }
  function ii(t) {
    return !["unavailable"].includes(t.state);
  }
  function ri(t, e, i, r) {
    const n = qe(t, Je(e, i, "image", r));
    return n ? function (t) {
      const e = t.attributes.access_token;
      return `${window.location.origin}/api/image_proxy/${t.entity_id}?token=${e}`;
    }(n) : void 0;
  }
  function ni(t, e, i, r, n = "unavailable", o = {}) {
    return qe(t, Je(e, i, "sensor", r)) || Ve({
      state: String(n),
      attributes: o
    });
  }
  function oi(t, e, i, r, n = !1) {
    const o = Je(e, i, "sensor", r);
    if (o) {
      const e = We(t, o);
      return n ? Xe(e) : e;
    }
  }
  function si(t, e, i, r) {
    const n = Je(e, i, "sensor", r);
    return n ? function (t, e) {
      const i = qe(t, e),
        r = i ? parseFloat(i.state) : 0;
      return isNaN(r) ? 0 : r;
    }(t, n) : void 0;
  }
  function ai(t, e, i, r, n, o, s = void 0) {
    const a = Je(e, i, "binary_sensor", r);
    return a ? Ge(t, a, n, o) : s;
  }
  function li(t, e, i, r) {
    const n = Je(e, i, "update", r);
    return n ? Ge(t, n, "Update Available", "Up To Date") : void 0;
  }
  function ci(t, e, i) {
    return "Filament" === ni(t, e, i, "current_status").attributes.material_type;
  }
  function hi(t) {
    const e = t.path.split("/");
    return e.length > 1 ? e[1] : void 0;
  }
  function di(t) {
    return t ? t.serial_number : void 0;
  }
  function pi(t) {
    const e = t.path.split("/");
    return e.length > 2 ? e[2] : "main";
  }
  function ui(t) {
    return ["printing", "preheating", "leveling", "paused", "downloading", "checking"].includes(t);
  }
  function gi(t) {
    return e = 1e3 * t, Te({
      start: new Date(0),
      end: new Date(e)
    });
    var e;
  }
  function mi(t) {
    if ("number" != typeof t && "string" != typeof t || "string" == typeof t && !t.trim()) return;
    const e = Number(t);
    return Number.isFinite(e) && e >= 0 && e <= 100 ? e : void 0;
  }
  function vi(t, e = !1) {
    const i = mi(t);
    return void 0 === i ? "-" : `${e ? Math.round(i) : i}%`;
  }
  const bi = (t, e) => {
      if ("number" != typeof t && "string" != typeof t || "string" == typeof t && !t.trim()) return "-";
      const i = Number(t),
        r = e ? 60 * Math.ceil(i / 60) : i;
      if (i < 0 || !Number.isFinite(new Date(1e3 * r).getTime())) return "-";
      const n = gi(r);
      return `${n.days && n.days > 0 ? `${n.days}d` : ""}${n.hours && n.hours > 0 ? `${n.hours}h` : ""}${n.minutes && n.minutes > 0 ? `${n.minutes}m` : ""}${n.seconds && n.seconds > 0 ? `${n.seconds}s` : e ? "" : "0s"}` || (e ? "0m" : "0s");
    },
    fi = (t, e, i = !1, r = !1) => {
      switch (e) {
        case De.Remaining:
          return bi(t, i);
        case De.ETA:
          return ((t, e, i) => {
            if ("number" != typeof t && "string" != typeof t || "string" == typeof t && !t.trim() || !Number.isFinite(Number(t)) || Number(t) < 0) return "-";
            const r = e ? "" : ":ss",
              n = i ? `HH:mm${r}` : `h:mm${r} a`,
              o = new Date();
            return o.setSeconds(o.getSeconds() + Number(t)), Number.isFinite(o.getTime()) ? Ce(o, n) : "-";
          })(t, i, r);
        case De.Elapsed:
          return bi(t, i);
        default:
          return "<unknown>";
      }
    };
  const yi = {
    [Ke.C]: {
      [Ke.C]: t => t,
      [Ke.F]: t => 9 * t / 5 + 32
    },
    [Ke.F]: {
      [Ke.C]: t => 5 * (t - 32) / 9,
      [Ke.F]: t => t
    }
  };
  function Ai(t) {
    if (!(null == t ? void 0 : t.trim())) return;
    const e = Number(t);
    return Number.isFinite(e) ? e : void 0;
  }
  const _i = (t, e, i = !1) => {
    const r = Ai(t.state);
    if (void 0 === r) return "-";
    const n = (t => {
        switch (t.attributes.unit_of_measurement) {
          case "°C":
          default:
            return Ke.C;
          case "°F":
            return Ke.F;
        }
      })(t),
      o = (s = r, l = e || n, yi[a = n] && yi[a][l] ? yi[a][l](s) : -1);
    var s, a, l;
    return Number.isFinite(o) ? `${i ? Math.round(o) : o.toFixed(2)}°${e || n}` : "-";
  };
  function wi() {
    return [Me.Status, Me.ETA, Me.Elapsed, Me.Remaining];
  }
  function xi() {
    return [...wi(), Me.HotendCurrent, Me.BedCurrent, Me.HotendTarget, Me.BedTarget, Me.PrinterOnline, Me.Availability, Me.ProjectName, Me.CurrentLayer];
  }
  function Pi(t) {
    var e;
    return (null !== (e = t.attributes.available_modes) && void 0 !== e ? e : []).reduce((t, e) => Object.assign(Object.assign({}, t), {
      [e.mode]: e.description
    }), {});
  }
  function Ei(t) {
    return t && Object.values(Ne).includes(t) ? Ne[t.toUpperCase()] : void 0;
  }
  const Si = t => e => "function" == typeof e ? ((t, e) => (window.customElements.get(t) || window.customElements.define(t, e), e))(t, e) : ((t, e) => {
    const {
      kind: i,
      elements: r
    } = e;
    return {
      kind: i,
      elements: r,
      finisher(e) {
        window.customElements.get(t) || window.customElements.define(t, e);
      }
    };
  })(t, e);
  let Ci = class extends ut {
    willUpdate(t) {
      super.willUpdate(t), t.has("selectedPrinterID") && (this.printerEntities = Qe(this.hass, this.selectedPrinterID));
    }
    render() {
      return G`
      <debug-data elevation="2">
        <p>There are ${Object.keys(this.hass.states).length} entities.</p>
        <p>The screen is${this.narrow ? "" : " not"} narrow.</p>
        Configured panel config
        <pre>${JSON.stringify(this.panel, void 0, 2)}</pre>
        Current route
        <pre>${JSON.stringify(this.route, void 0, 2)}</pre>
        Printers
        <pre>${JSON.stringify(this.printers, void 0, 2)}</pre>
        Printer Entities
        <pre>${JSON.stringify(this.printerEntities, void 0, 2)}</pre>
        Selected Printer
        <pre>${JSON.stringify(this.selectedPrinterDevice, void 0, 2)}</pre>
      </debug-data>
    `;
    }
    static get styles() {
      return p`
      :host {
        padding: 16px;
        display: block;
      }
      debug-data {
        padding: 16px;
        display: block;
        font-size: 18px;
        max-width: 600px;
        margin: 0 auto;
      }
    `;
    }
  };
  n([bt()], Ci.prototype, "hass", void 0), n([bt()], Ci.prototype, "language", void 0), n([bt({
    type: Boolean,
    reflect: !0
  })], Ci.prototype, "narrow", void 0), n([bt()], Ci.prototype, "route", void 0), n([bt()], Ci.prototype, "panel", void 0), n([bt()], Ci.prototype, "printers", void 0), n([bt({
    attribute: "selected-printer-id"
  })], Ci.prototype, "selectedPrinterID", void 0), n([bt({
    attribute: "selected-printer-device"
  })], Ci.prototype, "selectedPrinterDevice", void 0), n([ft()], Ci.prototype, "printerEntities", void 0), Ci = n([Si("anycubic-view-debug")], Ci);
  var Fi,
    Ti,
    ki,
    Di = {
      title: "Print options",
      auto_leveling: "Bed leveling",
      ai_detect: "AI detection",
      flow_calibration: "Flow calibration",
      vibration_compensation: "Vibration compensation",
      camera_timelapse: "Timelapse"
    },
    Ki = "Anycubic Cloud",
    Hi = {
      actions: {
        cancel: "Cancel",
        pause: "Pause",
        print: "Print",
        resume: "Resume",
        yes: "Yes",
        no: "No",
        save: "Save"
      },
      messages: {
        mqtt_unsupported: "This feature requires MQTT to retrieve data but unfortunately MQTT is not supported with the configured authentication mode."
      }
    },
    Ui = {
      controls: {
        fullscreen: "Fullscreen",
        play: "Start camera",
        reset_zoom: "Reset zoom",
        stop: "Stop camera",
        zoom_in: "Zoom in",
        zoom_out: "Zoom out"
      },
      errors: {
        camera_left: "The camera disconnected.",
        connection_lost: "The camera connection was lost.",
        secure_context_required: "The encrypted camera stream requires a secure Home Assistant connection. Use Home Assistant Cloud/Nabu Casa, HTTPS, or localhost.",
        session_expired: "The camera session expired.",
        session_renew_failed: "The camera session could not be renewed.",
        stream_interrupted: "The camera stream was interrupted.",
        unavailable: "Camera unavailable"
      },
      status: {
        connecting: "Connecting camera..."
      }
    },
    Bi = {
      actions: {
        delete: "Delete file",
        prepare_print: "Prepare print"
      },
      messages: {
        empty: "No files found.",
        loading: "Requesting file list...",
        not_loaded: "No file list loaded yet."
      },
      prepare: {
        ace_slot: "ACE {slot}",
        file: "File",
        filament_assignment: "Filament assignment",
        filament_assignment_help: "Select the loaded ACE colors in the order used by the model.",
        manual_slot_numbers: "Manual slot numbers",
        manual_slot_numbers_help: "Use this fallback for unsupported layouts or to assign the same ACE slot more than once.",
        path: "Path",
        preview_alt: "Print file preview",
        preview_loading: "Loading preview...",
        preview_unavailable: "No preview available.",
        print_failed: "The print could not be started.",
        printer: "Printer",
        slot_title: "Material access {display_slot}",
        material_rack: "Material rack",
        slot_numbers: "Slot number list",
        title: "Prepare print",
        unknown_printer: "Unknown printer"
      }
    },
    Ii = {
      ready: "Ready",
      power: {
        on: "Toggle power · On",
        off: "Toggle power · Off",
        unknown: "Toggle power · Unknown",
        unavailable: "Toggle power · Unavailable"
      },
      hardware: {
        build_plate: "Build plate",
        change_nozzle: "Change nozzle",
        nozzle_help: "Select the installed nozzle. Anycubic recommends PID tuning and bed leveling after a nozzle change.",
        nozzle_error: "Could not confirm the selected nozzle. Check the printer before trying again.",
        unavailable: "This setting is currently unavailable.",
        change_build_plate: "Change build plate type",
        build_plate_help: "Select the installed plate. Anycubic recommends leveling the bed after a change.",
        apply: "Apply",
        saving: "Applying…",
        build_plate_error: "Could not confirm the selected plate. Check the printer before trying again.",
        nozzle: "Nozzle",
        textured_pei_plate: "Textured PEI plate",
        smooth_transfer_plate: "Smooth / transfer plate",
        low_temperature_plate: "Low-temperature plate",
        brass: "Brass",
        hardened_steel: "Hardened steel",
        unmapped: "Unrecognized"
      },
      buttons: {
        print_settings: "Print Settings",
        dry: "Dry",
        runout_refill: "Refill"
      },
      spools: {
        ace_feed: "ACE Feed",
        fill_level: "Remaining filament",
        ace_temperature: "ACE temperature",
        ace_humidity: "Humidity",
        fill_unknown: "Unknown"
      },
      configure: {
        tabs: {
          main: "Main",
          stats: "Stats",
          colours: "ACE Colour Presets"
        },
        labels: {
          printer_id: "Select Printer",
          vertical: "Vertical Layout?",
          round: "Round Stats?",
          use_24hr: "Use 24hr Time?",
          show_settings_button: "Always show print settings button?",
          always_show: "Always show card?",
          temperature_unit: "Temperature Unit",
          light_entity_id: "Light Entity",
          power_entity_id: "Power Entity",
          camera_entity_id: "Camera Entity",
          scale_factor: "Scale Factor",
          slot_colors: "Slot Colour Presets"
        }
      },
      print_settings: {
        confirm_message: "Are you sure you want to {action} the print?",
        label_nozzle_temp: "Nozzle Temperature",
        label_hotbed_temp: "Hotbed Temperature",
        label_fan_speed: "Fan Speed",
        label_aux_fan_speed: "AUX Fan Speed",
        label_box_fan_speed: "Box Fan Speed",
        print_pause: "Pause Print",
        print_resume: "Resume Print",
        print_cancel: "Cancel Print",
        save_speed_mode: "Save Speed Mode",
        save_target_nozzle: "Save Target Nozzle",
        save_target_hotbed: "Save Target Hotbed",
        save_fan_speed: "Save Fan Speed",
        save_aux_fan_speed: "Save AUX Fan Speed",
        save_box_fan_speed: "Save Box Fan Speed"
      },
      drying_settings: {
        heading: "Drying Options",
        no_presets: "No drying preset is available for this ACE. Save a duration and temperature under Drying presets in the Anycubic Cloud integration options.",
        open_options: "Open Anycubic Cloud settings",
        button_preset: "Preset",
        button_stop_drying: "Stop Drying",
        button_minutes: "Mins"
      },
      spool_settings: {
        heading: "Editing Slot",
        label_select_material: "Select Material",
        label_select_colour: "Manually select colour"
      },
      monitored_stats: {
        ETA: "ETA",
        Elapsed: "Elapsed",
        Remaining: "Remaining",
        Status: "Status",
        Online: "Online",
        Availability: "Availability",
        Project: "Project",
        Layer: "Layer",
        Hotend: "Hotend",
        Bed: "Bed",
        "T Hotend": "T Hotend",
        "T Bed": "T Bed",
        "Dry Status": "Dry Status",
        "Dry Time": "Dry Time",
        "Speed Mode": "Speed Mode",
        "Fan Speed": "Fan Speed",
        "On Time": "On Time",
        "Off Time": "Off Time",
        "Bottom Time": "Bottom Time",
        "Model Height": "Model Height",
        "Bottom Layers": "Bottom Layers",
        "Z Up Height": "Z Up Height",
        "Z Up Speed": "Z Up Speed",
        "Z Down Speed": "Z Down Speed"
      }
    },
    Mi = {
      statistics: {
        title: "Print statistics",
        print_count: "Print count",
        total_print_time: "Total print time",
        total_material_used: "Filament used"
      },
      initial: {
        printer_select: "Select a printer."
      },
      main: {
        title: "Main",
        cards: {
          main: {
            description: "General information about the printer.",
            fields: {
              printer_name: "Name",
              printer_id: "ID",
              printer_mac: "MAC",
              printer_model: "Model",
              printer_fw_version: "FW Version",
              printer_fw_update_available: "FW Status",
              printer_online: "Online",
              printer_available: "Available",
              curr_nozzle_temp: "Current Nozzle Temperature",
              curr_hotbed_temp: "Current Hotbed Temperature",
              target_nozzle_temp: "Target Nozzle Temperature",
              target_hotbed_temp: "Target Hotbed Temperature",
              job_state: "Job State",
              job_progress: "Job Progress",
              ace_fw_version: "ACE FW Version",
              ace_fw_update_available: "ACE FW Status",
              drying_active: "ACE Drying Status",
              drying_progress: "ACE Drying Progress"
            }
          }
        }
      },
      side: {
        title: "Side View",
        cards: {}
      },
      files_cloud: {
        title: "Cloud Files",
        cards: {}
      },
      files_local: {
        title: "Local Files",
        cards: {}
      },
      files_udisk: {
        title: "USB Files",
        cards: {}
      },
      print_save_in_cloud: {
        title: "Print (Save in user cloud)",
        cards: {}
      },
      print_no_cloud_save: {
        title: "Print (No Cloud Save)",
        cards: {}
      },
      debug: {
        title: "Debug",
        cards: {}
      }
    },
    Ni = {
      start_options: Di,
      title: Ki,
      common: Hi,
      camera: Ui,
      files: Bi,
      card: Ii,
      panels: Mi
    },
    Ri = Object.freeze({
      __proto__: null,
      start_options: Di,
      title: Ki,
      common: Hi,
      camera: Ui,
      files: Bi,
      card: Ii,
      panels: Mi,
      default: Ni
    }),
    $i = {
      title: "Druckoptionen",
      auto_leveling: "Bettnivellierung",
      ai_detect: "KI-Erkennung",
      flow_calibration: "Flusskalibrierung",
      vibration_compensation: "Vibrationskompensation",
      camera_timelapse: "Zeitraffer"
    },
    zi = "Anycubic Cloud",
    Oi = {
      actions: {
        cancel: "Abbrechen",
        pause: "Pausieren",
        print: "Drucken",
        resume: "Fortsetzen",
        yes: "Ja",
        no: "Nein",
        save: "Speichern"
      },
      messages: {
        mqtt_unsupported: "Diese Funktion benötigt MQTT zum Abrufen der Daten. MQTT wird mit dem gewählten Authentifizierungsmodus leider nicht unterstützt."
      }
    },
    Li = {
      controls: {
        fullscreen: "Vollbild",
        play: "Kamera starten",
        reset_zoom: "Zoom zurücksetzen",
        stop: "Kamera stoppen",
        zoom_in: "Zoom vergrößern",
        zoom_out: "Zoom verkleinern"
      },
      errors: {
        camera_left: "Die Kamera hat die Verbindung getrennt.",
        connection_lost: "Die Kameraverbindung wurde getrennt.",
        secure_context_required: "Der verschlüsselte Kamerastream benötigt eine sichere Home-Assistant-Verbindung. Verwende Home Assistant Cloud/Nabu Casa, HTTPS oder localhost.",
        session_expired: "Die Kamera-Session ist abgelaufen.",
        session_renew_failed: "Die Kamera-Session konnte nicht erneuert werden.",
        stream_interrupted: "Der Kamerastream wurde unterbrochen.",
        unavailable: "Kamera nicht erreichbar"
      },
      status: {
        connecting: "Verbinde Kamera..."
      }
    },
    ji = {
      actions: {
        delete: "Datei löschen",
        prepare_print: "Druck vorbereiten"
      },
      messages: {
        empty: "Keine Dateien gefunden.",
        loading: "Dateiliste wird angefordert...",
        not_loaded: "Noch keine Dateiliste geladen."
      },
      prepare: {
        ace_slot: "ACE {slot}",
        file: "Datei",
        filament_assignment: "Filamentzuordnung",
        filament_assignment_help: "Wähle die geladenen ACE-Farben in der Reihenfolge aus, in der sie im Modell verwendet werden.",
        manual_slot_numbers: "Manuelle Slotnummern",
        manual_slot_numbers_help: "Nutze diesen Fallback für unbekannte Anordnungen oder um denselben ACE-Slot mehrfach zuzuordnen.",
        path: "Pfad",
        preview_alt: "Vorschau der Druckdatei",
        preview_loading: "Vorschau wird geladen...",
        preview_unavailable: "Keine Vorschau verfügbar.",
        print_failed: "Der Druck konnte nicht gestartet werden.",
        printer: "Drucker",
        slot_title: "Materialzugang {display_slot}",
        material_rack: "Regal",
        slot_numbers: "Slotnummernliste",
        title: "Druck vorbereiten",
        unknown_printer: "Unbekannter Drucker"
      }
    },
    Vi = {
      ready: "Bereit",
      power: {
        on: "Strom umschalten · An",
        off: "Strom umschalten · Aus",
        unknown: "Strom umschalten · Unbekannt",
        unavailable: "Strom umschalten · Nicht verfügbar"
      },
      hardware: {
        build_plate: "Druckplatte",
        change_nozzle: "Düse ändern",
        nozzle_help: "Wähle die montierte Düse. Anycubic empfiehlt nach einem Düsenwechsel PID-Tuning und Bettnivellierung.",
        nozzle_error: "Die Düsenauswahl konnte nicht bestätigt werden. Prüfe die Einstellung am Drucker.",
        unavailable: "Diese Einstellung ist gerade nicht verfügbar.",
        change_build_plate: "Druckplattentyp ändern",
        build_plate_help: "Wähle die montierte Platte. Anycubic empfiehlt nach einem Wechsel eine Bettnivellierung.",
        apply: "Übernehmen",
        saving: "Wird übernommen…",
        build_plate_error: "Die Auswahl konnte nicht bestätigt werden. Prüfe den Plattentyp am Drucker.",
        nozzle: "Düse",
        textured_pei_plate: "Texturierte PEI-Druckplatte",
        smooth_transfer_plate: "Glatte / Transfer-Platte",
        low_temperature_plate: "Niedertemperatur-Platte",
        brass: "Messing",
        hardened_steel: "Gehärteter Stahl",
        unmapped: "Ohne Zuordnung"
      },
      buttons: {
        print_settings: "Druckeinstellungen",
        dry: "Trocknen",
        runout_refill: "Nachfüllen"
      },
      spools: {
        ace_feed: "ACE-Zuleitung",
        fill_level: "Füllstand",
        ace_temperature: "ACE-Temperatur",
        ace_humidity: "Luftfeuchtigkeit",
        fill_unknown: "Unbe­kannt"
      },
      configure: {
        tabs: {
          main: "Hauptansicht",
          stats: "Statistiken",
          colours: "ACE-Farbprofile"
        },
        labels: {
          printer_id: "Drucker auswählen",
          vertical: "Vertikales Layout?",
          round: "Runde Statistiken?",
          use_24hr: "24-Stunden-Format verwenden?",
          show_settings_button: "Schaltfläche für Druckeinstellungen immer anzeigen?",
          always_show: "Karte immer anzeigen?",
          temperature_unit: "Temperatureinheit",
          light_entity_id: "Licht-Entität",
          power_entity_id: "Strom-Entität",
          camera_entity_id: "Kamera-Entität",
          scale_factor: "Skalierungsfaktor",
          slot_colors: "Slot-Farbprofile"
        }
      },
      print_settings: {
        confirm_message: "Möchtest du den Druck wirklich {action}?",
        label_nozzle_temp: "Düsentemperatur",
        label_hotbed_temp: "Heizbetttemperatur",
        label_fan_speed: "Lüftergeschwindigkeit",
        label_aux_fan_speed: "AUX-Lüftergeschwindigkeit",
        label_box_fan_speed: "Gehäuselüftergeschwindigkeit",
        print_pause: "Druck pausieren",
        print_resume: "Druck fortsetzen",
        print_cancel: "Druck abbrechen",
        save_speed_mode: "Geschwindigkeitsmodus speichern",
        save_target_nozzle: "Ziel-Düsentemperatur speichern",
        save_target_hotbed: "Ziel-Heizbetttemperatur speichern",
        save_fan_speed: "Lüftergeschwindigkeit speichern",
        save_aux_fan_speed: "AUX-Lüftergeschwindigkeit speichern",
        save_box_fan_speed: "Gehäuselüftergeschwindigkeit speichern"
      },
      drying_settings: {
        heading: "Trocknungseinstellungen",
        no_presets: "Für dieses ACE ist keine Trocknungsvorgabe verfügbar. Speichere Dauer und Temperatur unter Trocknungsvorgaben in den Integrationsoptionen.",
        open_options: "Anycubic-Cloud-Einstellungen öffnen",
        button_preset: "Voreinstellung",
        button_stop_drying: "Trocknung stoppen",
        button_minutes: "Min."
      },
      spool_settings: {
        heading: "Slot bearbeiten",
        label_select_material: "Material auswählen",
        label_select_colour: "Farbe manuell auswählen"
      },
      monitored_stats: {
        ETA: "ETA",
        Elapsed: "Vergangen",
        Remaining: "Verbleibend",
        Status: "Status",
        Online: "Online",
        Availability: "Verfügbarkeit",
        Project: "Projekt",
        Layer: "Schicht",
        Hotend: "Hotend",
        Bed: "Bett",
        "T Hotend": "Ziel-Hotend",
        "T Bed": "Ziel-Bett",
        "Dry Status": "Trocknungsstatus",
        "Dry Time": "Trocknungszeit",
        "Speed Mode": "Geschwindigkeitsmodus",
        "Fan Speed": "Lüftergeschwindigkeit",
        "On Time": "Belichtungszeit",
        "Off Time": "Ausschaltzeit",
        "Bottom Time": "Bodenzeit",
        "Model Height": "Modellhöhe",
        "Bottom Layers": "Bodenschichten",
        "Z Up Height": "Z-Hubhöhe",
        "Z Up Speed": "Z-Hubgeschwindigkeit",
        "Z Down Speed": "Z-Senkgeschwindigkeit"
      }
    },
    Xi = {
      statistics: {
        title: "Druckstatistik",
        print_count: "Druckanzahl",
        total_print_time: "Gesamtdruckzeit",
        total_material_used: "Verbrauchtes Filament"
      },
      initial: {
        printer_select: "Drucker auswählen."
      },
      main: {
        title: "Hauptansicht",
        cards: {
          main: {
            description: "Allgemeine Informationen zum Drucker.",
            fields: {
              printer_name: "Name",
              printer_id: "ID",
              printer_mac: "MAC",
              printer_model: "Modell",
              printer_fw_version: "FW-Version",
              printer_fw_update_available: "FW-Status",
              printer_online: "Online",
              printer_available: "Verfügbar",
              curr_nozzle_temp: "Aktuelle Düsentemperatur",
              curr_hotbed_temp: "Aktuelle Heizbetttemperatur",
              target_nozzle_temp: "Ziel-Düsentemperatur",
              target_hotbed_temp: "Ziel-Heizbetttemperatur",
              job_state: "Auftragsstatus",
              job_progress: "Auftragsfortschritt",
              ace_fw_version: "ACE-FW-Version",
              ace_fw_update_available: "ACE-FW-Status",
              drying_active: "ACE-Trocknungsstatus",
              drying_progress: "ACE-Trocknungsfortschritt"
            }
          }
        }
      },
      side: {
        title: "Nebenansicht",
        cards: {}
      },
      files_cloud: {
        title: "Cloud-Dateien",
        cards: {}
      },
      files_local: {
        title: "Lokale Dateien",
        cards: {}
      },
      files_udisk: {
        title: "USB-Dateien",
        cards: {}
      },
      print_save_in_cloud: {
        title: "Drucken (in Benutzer-Cloud speichern)",
        cards: {}
      },
      print_no_cloud_save: {
        title: "Drucken (nicht in Cloud speichern)",
        cards: {}
      },
      debug: {
        title: "Debug",
        cards: {}
      }
    },
    qi = {
      start_options: $i,
      title: zi,
      common: Oi,
      camera: Li,
      files: ji,
      card: Vi,
      panels: Xi
    },
    Wi = Object.freeze({
      __proto__: null,
      start_options: $i,
      title: zi,
      common: Oi,
      camera: Li,
      files: ji,
      card: Vi,
      panels: Xi,
      default: qi
    }),
    Gi = {
      ready: "Pronta"
    },
    Qi = {
      title: "Opzioni di stampa",
      auto_leveling: "Livellamento del piatto",
      ai_detect: "Rilevamento AI",
      flow_calibration: "Calibrazione del flusso",
      vibration_compensation: "Compensazione della risonanza",
      camera_timelapse: "Timelapse"
    },
    Zi = {
      card: Gi,
      start_options: Qi
    },
    Yi = Object.freeze({
      __proto__: null,
      card: Gi,
      start_options: Qi,
      default: Zi
    });
  function Ji(t) {
    return t.type === Ti.literal;
  }
  function tr(t) {
    return t.type === Ti.argument;
  }
  function er(t) {
    return t.type === Ti.number;
  }
  function ir(t) {
    return t.type === Ti.date;
  }
  function rr(t) {
    return t.type === Ti.time;
  }
  function nr(t) {
    return t.type === Ti.select;
  }
  function or(t) {
    return t.type === Ti.plural;
  }
  function sr(t) {
    return t.type === Ti.pound;
  }
  function ar(t) {
    return t.type === Ti.tag;
  }
  function lr(t) {
    return !(!t || "object" != typeof t || t.type !== ki.number);
  }
  function cr(t) {
    return !(!t || "object" != typeof t || t.type !== ki.dateTime);
  }
  !function (t) {
    t[t.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", t[t.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", t[t.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", t[t.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", t[t.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", t[t.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", t[t.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", t[t.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", t[t.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", t[t.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", t[t.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", t[t.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", t[t.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", t[t.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", t[t.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", t[t.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", t[t.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", t[t.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", t[t.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", t[t.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", t[t.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", t[t.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", t[t.INVALID_TAG = 23] = "INVALID_TAG", t[t.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", t[t.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", t[t.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
  }(Fi || (Fi = {})), function (t) {
    t[t.literal = 0] = "literal", t[t.argument = 1] = "argument", t[t.number = 2] = "number", t[t.date = 3] = "date", t[t.time = 4] = "time", t[t.select = 5] = "select", t[t.plural = 6] = "plural", t[t.pound = 7] = "pound", t[t.tag = 8] = "tag";
  }(Ti || (Ti = {})), function (t) {
    t[t.number = 0] = "number", t[t.dateTime = 1] = "dateTime";
  }(ki || (ki = {}));
  var hr = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/,
    dr = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
  function pr(t) {
    var e = {};
    return t.replace(dr, function (t) {
      var i = t.length;
      switch (t[0]) {
        case "G":
          e.era = 4 === i ? "long" : 5 === i ? "narrow" : "short";
          break;
        case "y":
          e.year = 2 === i ? "2-digit" : "numeric";
          break;
        case "Y":
        case "u":
        case "U":
        case "r":
          throw new RangeError("`Y/u/U/r` (year) patterns are not supported, use `y` instead");
        case "q":
        case "Q":
          throw new RangeError("`q/Q` (quarter) patterns are not supported");
        case "M":
        case "L":
          e.month = ["numeric", "2-digit", "short", "long", "narrow"][i - 1];
          break;
        case "w":
        case "W":
          throw new RangeError("`w/W` (week) patterns are not supported");
        case "d":
          e.day = ["numeric", "2-digit"][i - 1];
          break;
        case "D":
        case "F":
        case "g":
          throw new RangeError("`D/F/g` (day) patterns are not supported, use `d` instead");
        case "E":
          e.weekday = 4 === i ? "long" : 5 === i ? "narrow" : "short";
          break;
        case "e":
          if (i < 4) throw new RangeError("`e..eee` (weekday) patterns are not supported");
          e.weekday = ["short", "long", "narrow", "short"][i - 4];
          break;
        case "c":
          if (i < 4) throw new RangeError("`c..ccc` (weekday) patterns are not supported");
          e.weekday = ["short", "long", "narrow", "short"][i - 4];
          break;
        case "a":
          e.hour12 = !0;
          break;
        case "b":
        case "B":
          throw new RangeError("`b/B` (period) patterns are not supported, use `a` instead");
        case "h":
          e.hourCycle = "h12", e.hour = ["numeric", "2-digit"][i - 1];
          break;
        case "H":
          e.hourCycle = "h23", e.hour = ["numeric", "2-digit"][i - 1];
          break;
        case "K":
          e.hourCycle = "h11", e.hour = ["numeric", "2-digit"][i - 1];
          break;
        case "k":
          e.hourCycle = "h24", e.hour = ["numeric", "2-digit"][i - 1];
          break;
        case "j":
        case "J":
        case "C":
          throw new RangeError("`j/J/C` (hour) patterns are not supported, use `h/H/K/k` instead");
        case "m":
          e.minute = ["numeric", "2-digit"][i - 1];
          break;
        case "s":
          e.second = ["numeric", "2-digit"][i - 1];
          break;
        case "S":
        case "A":
          throw new RangeError("`S/A` (second) patterns are not supported, use `s` instead");
        case "z":
          e.timeZoneName = i < 4 ? "short" : "long";
          break;
        case "Z":
        case "O":
        case "v":
        case "V":
        case "X":
        case "x":
          throw new RangeError("`Z/O/v/V/X/x` (timeZone) patterns are not supported, use `z` instead");
      }
      return "";
    }), e;
  }
  var ur = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
  var gr = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g,
    mr = /^(@+)?(\+|#+)?[rs]?$/g,
    vr = /(\*)(0+)|(#+)(0+)|(0+)/g,
    br = /^(0+)$/;
  function fr(t) {
    var e = {};
    return "r" === t[t.length - 1] ? e.roundingPriority = "morePrecision" : "s" === t[t.length - 1] && (e.roundingPriority = "lessPrecision"), t.replace(mr, function (t, i, r) {
      return "string" != typeof r ? (e.minimumSignificantDigits = i.length, e.maximumSignificantDigits = i.length) : "+" === r ? e.minimumSignificantDigits = i.length : "#" === i[0] ? e.maximumSignificantDigits = i.length : (e.minimumSignificantDigits = i.length, e.maximumSignificantDigits = i.length + ("string" == typeof r ? r.length : 0)), "";
    }), e;
  }
  function yr(t) {
    switch (t) {
      case "sign-auto":
        return {
          signDisplay: "auto"
        };
      case "sign-accounting":
      case "()":
        return {
          currencySign: "accounting"
        };
      case "sign-always":
      case "+!":
        return {
          signDisplay: "always"
        };
      case "sign-accounting-always":
      case "()!":
        return {
          signDisplay: "always",
          currencySign: "accounting"
        };
      case "sign-except-zero":
      case "+?":
        return {
          signDisplay: "exceptZero"
        };
      case "sign-accounting-except-zero":
      case "()?":
        return {
          signDisplay: "exceptZero",
          currencySign: "accounting"
        };
      case "sign-never":
      case "+_":
        return {
          signDisplay: "never"
        };
    }
  }
  function Ar(t) {
    var e;
    if ("E" === t[0] && "E" === t[1] ? (e = {
      notation: "engineering"
    }, t = t.slice(2)) : "E" === t[0] && (e = {
      notation: "scientific"
    }, t = t.slice(1)), e) {
      var i = t.slice(0, 2);
      if ("+!" === i ? (e.signDisplay = "always", t = t.slice(2)) : "+?" === i && (e.signDisplay = "exceptZero", t = t.slice(2)), !br.test(t)) throw new Error("Malformed concise eng/scientific notation");
      e.minimumIntegerDigits = t.length;
    }
    return e;
  }
  function _r(t) {
    var e = yr(t);
    return e || {};
  }
  function wr(t) {
    for (var e = {}, i = 0, n = t; i < n.length; i++) {
      var o = n[i];
      switch (o.stem) {
        case "percent":
        case "%":
          e.style = "percent";
          continue;
        case "%x100":
          e.style = "percent", e.scale = 100;
          continue;
        case "currency":
          e.style = "currency", e.currency = o.options[0];
          continue;
        case "group-off":
        case ",_":
          e.useGrouping = !1;
          continue;
        case "precision-integer":
        case ".":
          e.maximumFractionDigits = 0;
          continue;
        case "measure-unit":
        case "unit":
          e.style = "unit", e.unit = o.options[0].replace(/^(.*?)-/, "");
          continue;
        case "compact-short":
        case "K":
          e.notation = "compact", e.compactDisplay = "short";
          continue;
        case "compact-long":
        case "KK":
          e.notation = "compact", e.compactDisplay = "long";
          continue;
        case "scientific":
          e = r(r(r({}, e), {
            notation: "scientific"
          }), o.options.reduce(function (t, e) {
            return r(r({}, t), _r(e));
          }, {}));
          continue;
        case "engineering":
          e = r(r(r({}, e), {
            notation: "engineering"
          }), o.options.reduce(function (t, e) {
            return r(r({}, t), _r(e));
          }, {}));
          continue;
        case "notation-simple":
          e.notation = "standard";
          continue;
        case "unit-width-narrow":
          e.currencyDisplay = "narrowSymbol", e.unitDisplay = "narrow";
          continue;
        case "unit-width-short":
          e.currencyDisplay = "code", e.unitDisplay = "short";
          continue;
        case "unit-width-full-name":
          e.currencyDisplay = "name", e.unitDisplay = "long";
          continue;
        case "unit-width-iso-code":
          e.currencyDisplay = "symbol";
          continue;
        case "scale":
          e.scale = parseFloat(o.options[0]);
          continue;
        case "rounding-mode-floor":
          e.roundingMode = "floor";
          continue;
        case "rounding-mode-ceiling":
          e.roundingMode = "ceil";
          continue;
        case "rounding-mode-down":
          e.roundingMode = "trunc";
          continue;
        case "rounding-mode-up":
          e.roundingMode = "expand";
          continue;
        case "rounding-mode-half-even":
          e.roundingMode = "halfEven";
          continue;
        case "rounding-mode-half-down":
          e.roundingMode = "halfTrunc";
          continue;
        case "rounding-mode-half-up":
          e.roundingMode = "halfExpand";
          continue;
        case "integer-width":
          if (o.options.length > 1) throw new RangeError("integer-width stems only accept a single optional option");
          o.options[0].replace(vr, function (t, i, r, n, o, s) {
            if (i) e.minimumIntegerDigits = r.length;else {
              if (n && o) throw new Error("We currently do not support maximum integer digits");
              if (s) throw new Error("We currently do not support exact integer digits");
            }
            return "";
          });
          continue;
      }
      if (br.test(o.stem)) e.minimumIntegerDigits = o.stem.length;else if (gr.test(o.stem)) {
        if (o.options.length > 1) throw new RangeError("Fraction-precision stems only accept a single optional option");
        o.stem.replace(gr, function (t, i, r, n, o, s) {
          return "*" === r ? e.minimumFractionDigits = i.length : n && "#" === n[0] ? e.maximumFractionDigits = n.length : o && s ? (e.minimumFractionDigits = o.length, e.maximumFractionDigits = o.length + s.length) : (e.minimumFractionDigits = i.length, e.maximumFractionDigits = i.length), "";
        });
        var s = o.options[0];
        "w" === s ? e = r(r({}, e), {
          trailingZeroDisplay: "stripIfInteger"
        }) : s && (e = r(r({}, e), fr(s)));
      } else if (mr.test(o.stem)) e = r(r({}, e), fr(o.stem));else {
        var a = yr(o.stem);
        a && (e = r(r({}, e), a));
        var l = Ar(o.stem);
        l && (e = r(r({}, e), l));
      }
    }
    return e;
  }
  var xr,
    Pr = {
      "001": ["H", "h"],
      AC: ["H", "h", "hb", "hB"],
      AD: ["H", "hB"],
      AE: ["h", "hB", "hb", "H"],
      AF: ["H", "hb", "hB", "h"],
      AG: ["h", "hb", "H", "hB"],
      AI: ["H", "h", "hb", "hB"],
      AL: ["h", "H", "hB"],
      AM: ["H", "hB"],
      AO: ["H", "hB"],
      AR: ["H", "h", "hB", "hb"],
      AS: ["h", "H"],
      AT: ["H", "hB"],
      AU: ["h", "hb", "H", "hB"],
      AW: ["H", "hB"],
      AX: ["H"],
      AZ: ["H", "hB", "h"],
      BA: ["H", "hB", "h"],
      BB: ["h", "hb", "H", "hB"],
      BD: ["h", "hB", "H"],
      BE: ["H", "hB"],
      BF: ["H", "hB"],
      BG: ["H", "hB", "h"],
      BH: ["h", "hB", "hb", "H"],
      BI: ["H", "h"],
      BJ: ["H", "hB"],
      BL: ["H", "hB"],
      BM: ["h", "hb", "H", "hB"],
      BN: ["hb", "hB", "h", "H"],
      BO: ["H", "hB", "h", "hb"],
      BQ: ["H"],
      BR: ["H", "hB"],
      BS: ["h", "hb", "H", "hB"],
      BT: ["h", "H"],
      BW: ["H", "h", "hb", "hB"],
      BY: ["H", "h"],
      BZ: ["H", "h", "hb", "hB"],
      CA: ["h", "hb", "H", "hB"],
      CC: ["H", "h", "hb", "hB"],
      CD: ["hB", "H"],
      CF: ["H", "h", "hB"],
      CG: ["H", "hB"],
      CH: ["H", "hB", "h"],
      CI: ["H", "hB"],
      CK: ["H", "h", "hb", "hB"],
      CL: ["H", "h", "hB", "hb"],
      CM: ["H", "h", "hB"],
      CN: ["H", "hB", "hb", "h"],
      CO: ["h", "H", "hB", "hb"],
      CP: ["H"],
      CR: ["H", "h", "hB", "hb"],
      CU: ["H", "h", "hB", "hb"],
      CV: ["H", "hB"],
      CW: ["H", "hB"],
      CX: ["H", "h", "hb", "hB"],
      CY: ["h", "H", "hb", "hB"],
      CZ: ["H"],
      DE: ["H", "hB"],
      DG: ["H", "h", "hb", "hB"],
      DJ: ["h", "H"],
      DK: ["H"],
      DM: ["h", "hb", "H", "hB"],
      DO: ["h", "H", "hB", "hb"],
      DZ: ["h", "hB", "hb", "H"],
      EA: ["H", "h", "hB", "hb"],
      EC: ["H", "hB", "h", "hb"],
      EE: ["H", "hB"],
      EG: ["h", "hB", "hb", "H"],
      EH: ["h", "hB", "hb", "H"],
      ER: ["h", "H"],
      ES: ["H", "hB", "h", "hb"],
      ET: ["hB", "hb", "h", "H"],
      FI: ["H"],
      FJ: ["h", "hb", "H", "hB"],
      FK: ["H", "h", "hb", "hB"],
      FM: ["h", "hb", "H", "hB"],
      FO: ["H", "h"],
      FR: ["H", "hB"],
      GA: ["H", "hB"],
      GB: ["H", "h", "hb", "hB"],
      GD: ["h", "hb", "H", "hB"],
      GE: ["H", "hB", "h"],
      GF: ["H", "hB"],
      GG: ["H", "h", "hb", "hB"],
      GH: ["h", "H"],
      GI: ["H", "h", "hb", "hB"],
      GL: ["H", "h"],
      GM: ["h", "hb", "H", "hB"],
      GN: ["H", "hB"],
      GP: ["H", "hB"],
      GQ: ["H", "hB", "h", "hb"],
      GR: ["h", "H", "hb", "hB"],
      GT: ["H", "h", "hB", "hb"],
      GU: ["h", "hb", "H", "hB"],
      GW: ["H", "hB"],
      GY: ["h", "hb", "H", "hB"],
      HK: ["h", "hB", "hb", "H"],
      HN: ["H", "h", "hB", "hb"],
      HR: ["H", "hB"],
      HU: ["H", "h"],
      IC: ["H", "h", "hB", "hb"],
      ID: ["H"],
      IE: ["H", "h", "hb", "hB"],
      IL: ["H", "hB"],
      IM: ["H", "h", "hb", "hB"],
      IN: ["h", "H"],
      IO: ["H", "h", "hb", "hB"],
      IQ: ["h", "hB", "hb", "H"],
      IR: ["hB", "H"],
      IS: ["H"],
      IT: ["H", "hB"],
      JE: ["H", "h", "hb", "hB"],
      JM: ["h", "hb", "H", "hB"],
      JO: ["h", "hB", "hb", "H"],
      JP: ["H", "K", "h"],
      KE: ["hB", "hb", "H", "h"],
      KG: ["H", "h", "hB", "hb"],
      KH: ["hB", "h", "H", "hb"],
      KI: ["h", "hb", "H", "hB"],
      KM: ["H", "h", "hB", "hb"],
      KN: ["h", "hb", "H", "hB"],
      KP: ["h", "H", "hB", "hb"],
      KR: ["h", "H", "hB", "hb"],
      KW: ["h", "hB", "hb", "H"],
      KY: ["h", "hb", "H", "hB"],
      KZ: ["H", "hB"],
      LA: ["H", "hb", "hB", "h"],
      LB: ["h", "hB", "hb", "H"],
      LC: ["h", "hb", "H", "hB"],
      LI: ["H", "hB", "h"],
      LK: ["H", "h", "hB", "hb"],
      LR: ["h", "hb", "H", "hB"],
      LS: ["h", "H"],
      LT: ["H", "h", "hb", "hB"],
      LU: ["H", "h", "hB"],
      LV: ["H", "hB", "hb", "h"],
      LY: ["h", "hB", "hb", "H"],
      MA: ["H", "h", "hB", "hb"],
      MC: ["H", "hB"],
      MD: ["H", "hB"],
      ME: ["H", "hB", "h"],
      MF: ["H", "hB"],
      MG: ["H", "h"],
      MH: ["h", "hb", "H", "hB"],
      MK: ["H", "h", "hb", "hB"],
      ML: ["H"],
      MM: ["hB", "hb", "H", "h"],
      MN: ["H", "h", "hb", "hB"],
      MO: ["h", "hB", "hb", "H"],
      MP: ["h", "hb", "H", "hB"],
      MQ: ["H", "hB"],
      MR: ["h", "hB", "hb", "H"],
      MS: ["H", "h", "hb", "hB"],
      MT: ["H", "h"],
      MU: ["H", "h"],
      MV: ["H", "h"],
      MW: ["h", "hb", "H", "hB"],
      MX: ["H", "h", "hB", "hb"],
      MY: ["hb", "hB", "h", "H"],
      MZ: ["H", "hB"],
      NA: ["h", "H", "hB", "hb"],
      NC: ["H", "hB"],
      NE: ["H"],
      NF: ["H", "h", "hb", "hB"],
      NG: ["H", "h", "hb", "hB"],
      NI: ["H", "h", "hB", "hb"],
      NL: ["H", "hB"],
      NO: ["H", "h"],
      NP: ["H", "h", "hB"],
      NR: ["H", "h", "hb", "hB"],
      NU: ["H", "h", "hb", "hB"],
      NZ: ["h", "hb", "H", "hB"],
      OM: ["h", "hB", "hb", "H"],
      PA: ["h", "H", "hB", "hb"],
      PE: ["H", "hB", "h", "hb"],
      PF: ["H", "h", "hB"],
      PG: ["h", "H"],
      PH: ["h", "hB", "hb", "H"],
      PK: ["h", "hB", "H"],
      PL: ["H", "h"],
      PM: ["H", "hB"],
      PN: ["H", "h", "hb", "hB"],
      PR: ["h", "H", "hB", "hb"],
      PS: ["h", "hB", "hb", "H"],
      PT: ["H", "hB"],
      PW: ["h", "H"],
      PY: ["H", "h", "hB", "hb"],
      QA: ["h", "hB", "hb", "H"],
      RE: ["H", "hB"],
      RO: ["H", "hB"],
      RS: ["H", "hB", "h"],
      RU: ["H"],
      RW: ["H", "h"],
      SA: ["h", "hB", "hb", "H"],
      SB: ["h", "hb", "H", "hB"],
      SC: ["H", "h", "hB"],
      SD: ["h", "hB", "hb", "H"],
      SE: ["H"],
      SG: ["h", "hb", "H", "hB"],
      SH: ["H", "h", "hb", "hB"],
      SI: ["H", "hB"],
      SJ: ["H"],
      SK: ["H"],
      SL: ["h", "hb", "H", "hB"],
      SM: ["H", "h", "hB"],
      SN: ["H", "h", "hB"],
      SO: ["h", "H"],
      SR: ["H", "hB"],
      SS: ["h", "hb", "H", "hB"],
      ST: ["H", "hB"],
      SV: ["H", "h", "hB", "hb"],
      SX: ["H", "h", "hb", "hB"],
      SY: ["h", "hB", "hb", "H"],
      SZ: ["h", "hb", "H", "hB"],
      TA: ["H", "h", "hb", "hB"],
      TC: ["h", "hb", "H", "hB"],
      TD: ["h", "H", "hB"],
      TF: ["H", "h", "hB"],
      TG: ["H", "hB"],
      TH: ["H", "h"],
      TJ: ["H", "h"],
      TL: ["H", "hB", "hb", "h"],
      TM: ["H", "h"],
      TN: ["h", "hB", "hb", "H"],
      TO: ["h", "H"],
      TR: ["H", "hB"],
      TT: ["h", "hb", "H", "hB"],
      TW: ["hB", "hb", "h", "H"],
      TZ: ["hB", "hb", "H", "h"],
      UA: ["H", "hB", "h"],
      UG: ["hB", "hb", "H", "h"],
      UM: ["h", "hb", "H", "hB"],
      US: ["h", "hb", "H", "hB"],
      UY: ["H", "h", "hB", "hb"],
      UZ: ["H", "hB", "h"],
      VA: ["H", "h", "hB"],
      VC: ["h", "hb", "H", "hB"],
      VE: ["h", "H", "hB", "hb"],
      VG: ["h", "hb", "H", "hB"],
      VI: ["h", "hb", "H", "hB"],
      VN: ["H", "h"],
      VU: ["h", "H"],
      WF: ["H", "hB"],
      WS: ["h", "H"],
      XK: ["H", "hB", "h"],
      YE: ["h", "hB", "hb", "H"],
      YT: ["H", "hB"],
      ZA: ["H", "h", "hb", "hB"],
      ZM: ["h", "hb", "H", "hB"],
      ZW: ["H", "h"],
      "af-ZA": ["H", "h", "hB", "hb"],
      "ar-001": ["h", "hB", "hb", "H"],
      "ca-ES": ["H", "h", "hB"],
      "en-001": ["h", "hb", "H", "hB"],
      "es-BO": ["H", "h", "hB", "hb"],
      "es-BR": ["H", "h", "hB", "hb"],
      "es-EC": ["H", "h", "hB", "hb"],
      "es-ES": ["H", "h", "hB", "hb"],
      "es-GQ": ["H", "h", "hB", "hb"],
      "es-PE": ["H", "h", "hB", "hb"],
      "fr-CA": ["H", "h", "hB"],
      "gl-ES": ["H", "h", "hB"],
      "gu-IN": ["hB", "hb", "h", "H"],
      "hi-IN": ["hB", "h", "H"],
      "it-CH": ["H", "h", "hB"],
      "it-IT": ["H", "h", "hB"],
      "kn-IN": ["hB", "h", "H"],
      "ml-IN": ["hB", "h", "H"],
      "mr-IN": ["hB", "hb", "h", "H"],
      "pa-IN": ["hB", "hb", "h", "H"],
      "ta-IN": ["hB", "h", "hb", "H"],
      "te-IN": ["hB", "h", "H"],
      "zu-ZA": ["H", "hB", "hb", "h"]
    };
  function Er(t) {
    var e = t.hourCycle;
    if (void 0 === e && t.hourCycles && t.hourCycles.length && (e = t.hourCycles[0]), e) switch (e) {
      case "h24":
        return "k";
      case "h23":
        return "H";
      case "h12":
        return "h";
      case "h11":
        return "K";
      default:
        throw new Error("Invalid hourCycle");
    }
    var i,
      r = t.language;
    return "root" !== r && (i = t.maximize().region), (Pr[i || ""] || Pr[r || ""] || Pr["".concat(r, "-001")] || Pr["001"])[0];
  }
  var Sr = new RegExp("^".concat(hr.source, "*")),
    Cr = new RegExp("".concat(hr.source, "*$"));
  function Fr(t, e) {
    return {
      start: t,
      end: e
    };
  }
  var Tr = !!String.prototype.startsWith && "_a".startsWith("a", 1),
    kr = !!String.fromCodePoint,
    Dr = !!Object.fromEntries,
    Kr = !!String.prototype.codePointAt,
    Hr = !!String.prototype.trimStart,
    Ur = !!String.prototype.trimEnd,
    Br = !!Number.isSafeInteger ? Number.isSafeInteger : function (t) {
      return "number" == typeof t && isFinite(t) && Math.floor(t) === t && Math.abs(t) <= 9007199254740991;
    },
    Ir = !0;
  try {
    Ir = "a" === (null === (xr = jr("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu").exec("a")) || void 0 === xr ? void 0 : xr[0]);
  } catch (j) {
    Ir = !1;
  }
  var Mr,
    Nr = Tr ? function (t, e, i) {
      return t.startsWith(e, i);
    } : function (t, e, i) {
      return t.slice(i, i + e.length) === e;
    },
    Rr = kr ? String.fromCodePoint : function () {
      for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
      for (var i, r = "", n = t.length, o = 0; n > o;) {
        if ((i = t[o++]) > 1114111) throw RangeError(i + " is not a valid code point");
        r += i < 65536 ? String.fromCharCode(i) : String.fromCharCode(55296 + ((i -= 65536) >> 10), i % 1024 + 56320);
      }
      return r;
    },
    $r = Dr ? Object.fromEntries : function (t) {
      for (var e = {}, i = 0, r = t; i < r.length; i++) {
        var n = r[i],
          o = n[0],
          s = n[1];
        e[o] = s;
      }
      return e;
    },
    zr = Kr ? function (t, e) {
      return t.codePointAt(e);
    } : function (t, e) {
      var i = t.length;
      if (!(e < 0 || e >= i)) {
        var r,
          n = t.charCodeAt(e);
        return n < 55296 || n > 56319 || e + 1 === i || (r = t.charCodeAt(e + 1)) < 56320 || r > 57343 ? n : r - 56320 + (n - 55296 << 10) + 65536;
      }
    },
    Or = Hr ? function (t) {
      return t.trimStart();
    } : function (t) {
      return t.replace(Sr, "");
    },
    Lr = Ur ? function (t) {
      return t.trimEnd();
    } : function (t) {
      return t.replace(Cr, "");
    };
  function jr(t, e) {
    return new RegExp(t, e);
  }
  if (Ir) {
    var Vr = jr("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
    Mr = function (t, e) {
      var i;
      return Vr.lastIndex = e, null !== (i = Vr.exec(t)[1]) && void 0 !== i ? i : "";
    };
  } else Mr = function (t, e) {
    for (var i = [];;) {
      var r = zr(t, e);
      if (void 0 === r || Gr(r) || Qr(r)) break;
      i.push(r), e += r >= 65536 ? 2 : 1;
    }
    return Rr.apply(void 0, i);
  };
  var Xr = function () {
    function t(t, e) {
      void 0 === e && (e = {}), this.message = t, this.position = {
        offset: 0,
        line: 1,
        column: 1
      }, this.ignoreTag = !!e.ignoreTag, this.locale = e.locale, this.requiresOtherClause = !!e.requiresOtherClause, this.shouldParseSkeletons = !!e.shouldParseSkeletons;
    }
    return t.prototype.parse = function () {
      if (0 !== this.offset()) throw Error("parser can only be used once");
      return this.parseMessage(0, "", !1);
    }, t.prototype.parseMessage = function (t, e, i) {
      for (var r = []; !this.isEOF();) {
        var n = this.char();
        if (123 === n) {
          if ((o = this.parseArgument(t, i)).err) return o;
          r.push(o.val);
        } else {
          if (125 === n && t > 0) break;
          if (35 !== n || "plural" !== e && "selectordinal" !== e) {
            if (60 === n && !this.ignoreTag && 47 === this.peek()) {
              if (i) break;
              return this.error(Fi.UNMATCHED_CLOSING_TAG, Fr(this.clonePosition(), this.clonePosition()));
            }
            if (60 === n && !this.ignoreTag && qr(this.peek() || 0)) {
              if ((o = this.parseTag(t, e)).err) return o;
              r.push(o.val);
            } else {
              var o;
              if ((o = this.parseLiteral(t, e)).err) return o;
              r.push(o.val);
            }
          } else {
            var s = this.clonePosition();
            this.bump(), r.push({
              type: Ti.pound,
              location: Fr(s, this.clonePosition())
            });
          }
        }
      }
      return {
        val: r,
        err: null
      };
    }, t.prototype.parseTag = function (t, e) {
      var i = this.clonePosition();
      this.bump();
      var r = this.parseTagName();
      if (this.bumpSpace(), this.bumpIf("/>")) return {
        val: {
          type: Ti.literal,
          value: "<".concat(r, "/>"),
          location: Fr(i, this.clonePosition())
        },
        err: null
      };
      if (this.bumpIf(">")) {
        var n = this.parseMessage(t + 1, e, !0);
        if (n.err) return n;
        var o = n.val,
          s = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !qr(this.char())) return this.error(Fi.INVALID_TAG, Fr(s, this.clonePosition()));
          var a = this.clonePosition();
          return r !== this.parseTagName() ? this.error(Fi.UNMATCHED_CLOSING_TAG, Fr(a, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: Ti.tag,
              value: r,
              children: o,
              location: Fr(i, this.clonePosition())
            },
            err: null
          } : this.error(Fi.INVALID_TAG, Fr(s, this.clonePosition())));
        }
        return this.error(Fi.UNCLOSED_TAG, Fr(i, this.clonePosition()));
      }
      return this.error(Fi.INVALID_TAG, Fr(i, this.clonePosition()));
    }, t.prototype.parseTagName = function () {
      var t = this.offset();
      for (this.bump(); !this.isEOF() && Wr(this.char());) this.bump();
      return this.message.slice(t, this.offset());
    }, t.prototype.parseLiteral = function (t, e) {
      for (var i = this.clonePosition(), r = "";;) {
        var n = this.tryParseQuote(e);
        if (n) r += n;else {
          var o = this.tryParseUnquoted(t, e);
          if (o) r += o;else {
            var s = this.tryParseLeftAngleBracket();
            if (!s) break;
            r += s;
          }
        }
      }
      var a = Fr(i, this.clonePosition());
      return {
        val: {
          type: Ti.literal,
          value: r,
          location: a
        },
        err: null
      };
    }, t.prototype.tryParseLeftAngleBracket = function () {
      return this.isEOF() || 60 !== this.char() || !this.ignoreTag && (qr(t = this.peek() || 0) || 47 === t) ? null : (this.bump(), "<");
      var t;
    }, t.prototype.tryParseQuote = function (t) {
      if (this.isEOF() || 39 !== this.char()) return null;
      switch (this.peek()) {
        case 39:
          return this.bump(), this.bump(), "'";
        case 123:
        case 60:
        case 62:
        case 125:
          break;
        case 35:
          if ("plural" === t || "selectordinal" === t) break;
          return null;
        default:
          return null;
      }
      this.bump();
      var e = [this.char()];
      for (this.bump(); !this.isEOF();) {
        var i = this.char();
        if (39 === i) {
          if (39 !== this.peek()) {
            this.bump();
            break;
          }
          e.push(39), this.bump();
        } else e.push(i);
        this.bump();
      }
      return Rr.apply(void 0, e);
    }, t.prototype.tryParseUnquoted = function (t, e) {
      if (this.isEOF()) return null;
      var i = this.char();
      return 60 === i || 123 === i || 35 === i && ("plural" === e || "selectordinal" === e) || 125 === i && t > 0 ? null : (this.bump(), Rr(i));
    }, t.prototype.parseArgument = function (t, e) {
      var i = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF()) return this.error(Fi.EXPECT_ARGUMENT_CLOSING_BRACE, Fr(i, this.clonePosition()));
      if (125 === this.char()) return this.bump(), this.error(Fi.EMPTY_ARGUMENT, Fr(i, this.clonePosition()));
      var r = this.parseIdentifierIfPossible().value;
      if (!r) return this.error(Fi.MALFORMED_ARGUMENT, Fr(i, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF()) return this.error(Fi.EXPECT_ARGUMENT_CLOSING_BRACE, Fr(i, this.clonePosition()));
      switch (this.char()) {
        case 125:
          return this.bump(), {
            val: {
              type: Ti.argument,
              value: r,
              location: Fr(i, this.clonePosition())
            },
            err: null
          };
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(Fi.EXPECT_ARGUMENT_CLOSING_BRACE, Fr(i, this.clonePosition())) : this.parseArgumentOptions(t, e, r, i);
        default:
          return this.error(Fi.MALFORMED_ARGUMENT, Fr(i, this.clonePosition()));
      }
    }, t.prototype.parseIdentifierIfPossible = function () {
      var t = this.clonePosition(),
        e = this.offset(),
        i = Mr(this.message, e),
        r = e + i.length;
      return this.bumpTo(r), {
        value: i,
        location: Fr(t, this.clonePosition())
      };
    }, t.prototype.parseArgumentOptions = function (t, e, i, n) {
      var o,
        s = this.clonePosition(),
        a = this.parseIdentifierIfPossible().value,
        l = this.clonePosition();
      switch (a) {
        case "":
          return this.error(Fi.EXPECT_ARGUMENT_TYPE, Fr(s, l));
        case "number":
        case "date":
        case "time":
          this.bumpSpace();
          var c = null;
          if (this.bumpIf(",")) {
            this.bumpSpace();
            var h = this.clonePosition();
            if ((f = this.parseSimpleArgStyleIfPossible()).err) return f;
            if (0 === (g = Lr(f.val)).length) return this.error(Fi.EXPECT_ARGUMENT_STYLE, Fr(this.clonePosition(), this.clonePosition()));
            c = {
              style: g,
              styleLocation: Fr(h, this.clonePosition())
            };
          }
          if ((y = this.tryParseArgumentClose(n)).err) return y;
          var d = Fr(n, this.clonePosition());
          if (c && Nr(null == c ? void 0 : c.style, "::", 0)) {
            var p = Or(c.style.slice(2));
            if ("number" === a) return (f = this.parseNumberSkeletonFromString(p, c.styleLocation)).err ? f : {
              val: {
                type: Ti.number,
                value: i,
                location: d,
                style: f.val
              },
              err: null
            };
            if (0 === p.length) return this.error(Fi.EXPECT_DATE_TIME_SKELETON, d);
            var u = p;
            this.locale && (u = function (t, e) {
              for (var i = "", r = 0; r < t.length; r++) {
                var n = t.charAt(r);
                if ("j" === n) {
                  for (var o = 0; r + 1 < t.length && t.charAt(r + 1) === n;) o++, r++;
                  var s = 1 + (1 & o),
                    a = o < 2 ? 1 : 3 + (o >> 1),
                    l = Er(e);
                  for ("H" != l && "k" != l || (a = 0); a-- > 0;) i += "a";
                  for (; s-- > 0;) i = l + i;
                } else i += "J" === n ? "H" : n;
              }
              return i;
            }(p, this.locale));
            var g = {
              type: ki.dateTime,
              pattern: u,
              location: c.styleLocation,
              parsedOptions: this.shouldParseSkeletons ? pr(u) : {}
            };
            return {
              val: {
                type: "date" === a ? Ti.date : Ti.time,
                value: i,
                location: d,
                style: g
              },
              err: null
            };
          }
          return {
            val: {
              type: "number" === a ? Ti.number : "date" === a ? Ti.date : Ti.time,
              value: i,
              location: d,
              style: null !== (o = null == c ? void 0 : c.style) && void 0 !== o ? o : null
            },
            err: null
          };
        case "plural":
        case "selectordinal":
        case "select":
          var m = this.clonePosition();
          if (this.bumpSpace(), !this.bumpIf(",")) return this.error(Fi.EXPECT_SELECT_ARGUMENT_OPTIONS, Fr(m, r({}, m)));
          this.bumpSpace();
          var v = this.parseIdentifierIfPossible(),
            b = 0;
          if ("select" !== a && "offset" === v.value) {
            if (!this.bumpIf(":")) return this.error(Fi.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, Fr(this.clonePosition(), this.clonePosition()));
            var f;
            if (this.bumpSpace(), (f = this.tryParseDecimalInteger(Fi.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, Fi.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE)).err) return f;
            this.bumpSpace(), v = this.parseIdentifierIfPossible(), b = f.val;
          }
          var y,
            A = this.tryParsePluralOrSelectOptions(t, a, e, v);
          if (A.err) return A;
          if ((y = this.tryParseArgumentClose(n)).err) return y;
          var _ = Fr(n, this.clonePosition());
          return "select" === a ? {
            val: {
              type: Ti.select,
              value: i,
              options: $r(A.val),
              location: _
            },
            err: null
          } : {
            val: {
              type: Ti.plural,
              value: i,
              options: $r(A.val),
              offset: b,
              pluralType: "plural" === a ? "cardinal" : "ordinal",
              location: _
            },
            err: null
          };
        default:
          return this.error(Fi.INVALID_ARGUMENT_TYPE, Fr(s, l));
      }
    }, t.prototype.tryParseArgumentClose = function (t) {
      return this.isEOF() || 125 !== this.char() ? this.error(Fi.EXPECT_ARGUMENT_CLOSING_BRACE, Fr(t, this.clonePosition())) : (this.bump(), {
        val: !0,
        err: null
      });
    }, t.prototype.parseSimpleArgStyleIfPossible = function () {
      for (var t = 0, e = this.clonePosition(); !this.isEOF();) {
        switch (this.char()) {
          case 39:
            this.bump();
            var i = this.clonePosition();
            if (!this.bumpUntil("'")) return this.error(Fi.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, Fr(i, this.clonePosition()));
            this.bump();
            break;
          case 123:
            t += 1, this.bump();
            break;
          case 125:
            if (!(t > 0)) return {
              val: this.message.slice(e.offset, this.offset()),
              err: null
            };
            t -= 1;
            break;
          default:
            this.bump();
        }
      }
      return {
        val: this.message.slice(e.offset, this.offset()),
        err: null
      };
    }, t.prototype.parseNumberSkeletonFromString = function (t, e) {
      var i = [];
      try {
        i = function (t) {
          if (0 === t.length) throw new Error("Number skeleton cannot be empty");
          for (var e = t.split(ur).filter(function (t) {
              return t.length > 0;
            }), i = [], r = 0, n = e; r < n.length; r++) {
            var o = n[r].split("/");
            if (0 === o.length) throw new Error("Invalid number skeleton");
            for (var s = o[0], a = o.slice(1), l = 0, c = a; l < c.length; l++) if (0 === c[l].length) throw new Error("Invalid number skeleton");
            i.push({
              stem: s,
              options: a
            });
          }
          return i;
        }(t);
      } catch (t) {
        return this.error(Fi.INVALID_NUMBER_SKELETON, e);
      }
      return {
        val: {
          type: ki.number,
          tokens: i,
          location: e,
          parsedOptions: this.shouldParseSkeletons ? wr(i) : {}
        },
        err: null
      };
    }, t.prototype.tryParsePluralOrSelectOptions = function (t, e, i, r) {
      for (var n, o = !1, s = [], a = new Set(), l = r.value, c = r.location;;) {
        if (0 === l.length) {
          var h = this.clonePosition();
          if ("select" === e || !this.bumpIf("=")) break;
          var d = this.tryParseDecimalInteger(Fi.EXPECT_PLURAL_ARGUMENT_SELECTOR, Fi.INVALID_PLURAL_ARGUMENT_SELECTOR);
          if (d.err) return d;
          c = Fr(h, this.clonePosition()), l = this.message.slice(h.offset, this.offset());
        }
        if (a.has(l)) return this.error("select" === e ? Fi.DUPLICATE_SELECT_ARGUMENT_SELECTOR : Fi.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, c);
        "other" === l && (o = !0), this.bumpSpace();
        var p = this.clonePosition();
        if (!this.bumpIf("{")) return this.error("select" === e ? Fi.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : Fi.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, Fr(this.clonePosition(), this.clonePosition()));
        var u = this.parseMessage(t + 1, e, i);
        if (u.err) return u;
        var g = this.tryParseArgumentClose(p);
        if (g.err) return g;
        s.push([l, {
          value: u.val,
          location: Fr(p, this.clonePosition())
        }]), a.add(l), this.bumpSpace(), l = (n = this.parseIdentifierIfPossible()).value, c = n.location;
      }
      return 0 === s.length ? this.error("select" === e ? Fi.EXPECT_SELECT_ARGUMENT_SELECTOR : Fi.EXPECT_PLURAL_ARGUMENT_SELECTOR, Fr(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !o ? this.error(Fi.MISSING_OTHER_CLAUSE, Fr(this.clonePosition(), this.clonePosition())) : {
        val: s,
        err: null
      };
    }, t.prototype.tryParseDecimalInteger = function (t, e) {
      var i = 1,
        r = this.clonePosition();
      this.bumpIf("+") || this.bumpIf("-") && (i = -1);
      for (var n = !1, o = 0; !this.isEOF();) {
        var s = this.char();
        if (!(s >= 48 && s <= 57)) break;
        n = !0, o = 10 * o + (s - 48), this.bump();
      }
      var a = Fr(r, this.clonePosition());
      return n ? Br(o *= i) ? {
        val: o,
        err: null
      } : this.error(e, a) : this.error(t, a);
    }, t.prototype.offset = function () {
      return this.position.offset;
    }, t.prototype.isEOF = function () {
      return this.offset() === this.message.length;
    }, t.prototype.clonePosition = function () {
      return {
        offset: this.position.offset,
        line: this.position.line,
        column: this.position.column
      };
    }, t.prototype.char = function () {
      var t = this.position.offset;
      if (t >= this.message.length) throw Error("out of bound");
      var e = zr(this.message, t);
      if (void 0 === e) throw Error("Offset ".concat(t, " is at invalid UTF-16 code unit boundary"));
      return e;
    }, t.prototype.error = function (t, e) {
      return {
        val: null,
        err: {
          kind: t,
          message: this.message,
          location: e
        }
      };
    }, t.prototype.bump = function () {
      if (!this.isEOF()) {
        var t = this.char();
        10 === t ? (this.position.line += 1, this.position.column = 1, this.position.offset += 1) : (this.position.column += 1, this.position.offset += t < 65536 ? 1 : 2);
      }
    }, t.prototype.bumpIf = function (t) {
      if (Nr(this.message, t, this.offset())) {
        for (var e = 0; e < t.length; e++) this.bump();
        return !0;
      }
      return !1;
    }, t.prototype.bumpUntil = function (t) {
      var e = this.offset(),
        i = this.message.indexOf(t, e);
      return i >= 0 ? (this.bumpTo(i), !0) : (this.bumpTo(this.message.length), !1);
    }, t.prototype.bumpTo = function (t) {
      if (this.offset() > t) throw Error("targetOffset ".concat(t, " must be greater than or equal to the current offset ").concat(this.offset()));
      for (t = Math.min(t, this.message.length);;) {
        var e = this.offset();
        if (e === t) break;
        if (e > t) throw Error("targetOffset ".concat(t, " is at invalid UTF-16 code unit boundary"));
        if (this.bump(), this.isEOF()) break;
      }
    }, t.prototype.bumpSpace = function () {
      for (; !this.isEOF() && Gr(this.char());) this.bump();
    }, t.prototype.peek = function () {
      if (this.isEOF()) return null;
      var t = this.char(),
        e = this.offset(),
        i = this.message.charCodeAt(e + (t >= 65536 ? 2 : 1));
      return null != i ? i : null;
    }, t;
  }();
  function qr(t) {
    return t >= 97 && t <= 122 || t >= 65 && t <= 90;
  }
  function Wr(t) {
    return 45 === t || 46 === t || t >= 48 && t <= 57 || 95 === t || t >= 97 && t <= 122 || t >= 65 && t <= 90 || 183 == t || t >= 192 && t <= 214 || t >= 216 && t <= 246 || t >= 248 && t <= 893 || t >= 895 && t <= 8191 || t >= 8204 && t <= 8205 || t >= 8255 && t <= 8256 || t >= 8304 && t <= 8591 || t >= 11264 && t <= 12271 || t >= 12289 && t <= 55295 || t >= 63744 && t <= 64975 || t >= 65008 && t <= 65533 || t >= 65536 && t <= 983039;
  }
  function Gr(t) {
    return t >= 9 && t <= 13 || 32 === t || 133 === t || t >= 8206 && t <= 8207 || 8232 === t || 8233 === t;
  }
  function Qr(t) {
    return t >= 33 && t <= 35 || 36 === t || t >= 37 && t <= 39 || 40 === t || 41 === t || 42 === t || 43 === t || 44 === t || 45 === t || t >= 46 && t <= 47 || t >= 58 && t <= 59 || t >= 60 && t <= 62 || t >= 63 && t <= 64 || 91 === t || 92 === t || 93 === t || 94 === t || 96 === t || 123 === t || 124 === t || 125 === t || 126 === t || 161 === t || t >= 162 && t <= 165 || 166 === t || 167 === t || 169 === t || 171 === t || 172 === t || 174 === t || 176 === t || 177 === t || 182 === t || 187 === t || 191 === t || 215 === t || 247 === t || t >= 8208 && t <= 8213 || t >= 8214 && t <= 8215 || 8216 === t || 8217 === t || 8218 === t || t >= 8219 && t <= 8220 || 8221 === t || 8222 === t || 8223 === t || t >= 8224 && t <= 8231 || t >= 8240 && t <= 8248 || 8249 === t || 8250 === t || t >= 8251 && t <= 8254 || t >= 8257 && t <= 8259 || 8260 === t || 8261 === t || 8262 === t || t >= 8263 && t <= 8273 || 8274 === t || 8275 === t || t >= 8277 && t <= 8286 || t >= 8592 && t <= 8596 || t >= 8597 && t <= 8601 || t >= 8602 && t <= 8603 || t >= 8604 && t <= 8607 || 8608 === t || t >= 8609 && t <= 8610 || 8611 === t || t >= 8612 && t <= 8613 || 8614 === t || t >= 8615 && t <= 8621 || 8622 === t || t >= 8623 && t <= 8653 || t >= 8654 && t <= 8655 || t >= 8656 && t <= 8657 || 8658 === t || 8659 === t || 8660 === t || t >= 8661 && t <= 8691 || t >= 8692 && t <= 8959 || t >= 8960 && t <= 8967 || 8968 === t || 8969 === t || 8970 === t || 8971 === t || t >= 8972 && t <= 8991 || t >= 8992 && t <= 8993 || t >= 8994 && t <= 9e3 || 9001 === t || 9002 === t || t >= 9003 && t <= 9083 || 9084 === t || t >= 9085 && t <= 9114 || t >= 9115 && t <= 9139 || t >= 9140 && t <= 9179 || t >= 9180 && t <= 9185 || t >= 9186 && t <= 9254 || t >= 9255 && t <= 9279 || t >= 9280 && t <= 9290 || t >= 9291 && t <= 9311 || t >= 9472 && t <= 9654 || 9655 === t || t >= 9656 && t <= 9664 || 9665 === t || t >= 9666 && t <= 9719 || t >= 9720 && t <= 9727 || t >= 9728 && t <= 9838 || 9839 === t || t >= 9840 && t <= 10087 || 10088 === t || 10089 === t || 10090 === t || 10091 === t || 10092 === t || 10093 === t || 10094 === t || 10095 === t || 10096 === t || 10097 === t || 10098 === t || 10099 === t || 10100 === t || 10101 === t || t >= 10132 && t <= 10175 || t >= 10176 && t <= 10180 || 10181 === t || 10182 === t || t >= 10183 && t <= 10213 || 10214 === t || 10215 === t || 10216 === t || 10217 === t || 10218 === t || 10219 === t || 10220 === t || 10221 === t || 10222 === t || 10223 === t || t >= 10224 && t <= 10239 || t >= 10240 && t <= 10495 || t >= 10496 && t <= 10626 || 10627 === t || 10628 === t || 10629 === t || 10630 === t || 10631 === t || 10632 === t || 10633 === t || 10634 === t || 10635 === t || 10636 === t || 10637 === t || 10638 === t || 10639 === t || 10640 === t || 10641 === t || 10642 === t || 10643 === t || 10644 === t || 10645 === t || 10646 === t || 10647 === t || 10648 === t || t >= 10649 && t <= 10711 || 10712 === t || 10713 === t || 10714 === t || 10715 === t || t >= 10716 && t <= 10747 || 10748 === t || 10749 === t || t >= 10750 && t <= 11007 || t >= 11008 && t <= 11055 || t >= 11056 && t <= 11076 || t >= 11077 && t <= 11078 || t >= 11079 && t <= 11084 || t >= 11085 && t <= 11123 || t >= 11124 && t <= 11125 || t >= 11126 && t <= 11157 || 11158 === t || t >= 11159 && t <= 11263 || t >= 11776 && t <= 11777 || 11778 === t || 11779 === t || 11780 === t || 11781 === t || t >= 11782 && t <= 11784 || 11785 === t || 11786 === t || 11787 === t || 11788 === t || 11789 === t || t >= 11790 && t <= 11798 || 11799 === t || t >= 11800 && t <= 11801 || 11802 === t || 11803 === t || 11804 === t || 11805 === t || t >= 11806 && t <= 11807 || 11808 === t || 11809 === t || 11810 === t || 11811 === t || 11812 === t || 11813 === t || 11814 === t || 11815 === t || 11816 === t || 11817 === t || t >= 11818 && t <= 11822 || 11823 === t || t >= 11824 && t <= 11833 || t >= 11834 && t <= 11835 || t >= 11836 && t <= 11839 || 11840 === t || 11841 === t || 11842 === t || t >= 11843 && t <= 11855 || t >= 11856 && t <= 11857 || 11858 === t || t >= 11859 && t <= 11903 || t >= 12289 && t <= 12291 || 12296 === t || 12297 === t || 12298 === t || 12299 === t || 12300 === t || 12301 === t || 12302 === t || 12303 === t || 12304 === t || 12305 === t || t >= 12306 && t <= 12307 || 12308 === t || 12309 === t || 12310 === t || 12311 === t || 12312 === t || 12313 === t || 12314 === t || 12315 === t || 12316 === t || 12317 === t || t >= 12318 && t <= 12319 || 12320 === t || 12336 === t || 64830 === t || 64831 === t || t >= 65093 && t <= 65094;
  }
  function Zr(t) {
    t.forEach(function (t) {
      if (delete t.location, nr(t) || or(t)) for (var e in t.options) delete t.options[e].location, Zr(t.options[e].value);else er(t) && lr(t.style) || (ir(t) || rr(t)) && cr(t.style) ? delete t.style.location : ar(t) && Zr(t.children);
    });
  }
  function Yr(t, e) {
    void 0 === e && (e = {}), e = r({
      shouldParseSkeletons: !0,
      requiresOtherClause: !0
    }, e);
    var i = new Xr(t, e).parse();
    if (i.err) {
      var n = SyntaxError(Fi[i.err.kind]);
      throw n.location = i.err.location, n.originalMessage = i.err.message, n;
    }
    return (null == e ? void 0 : e.captureLocation) || Zr(i.val), i.val;
  }
  function Jr(t, e) {
    var i = e && e.cache ? e.cache : ln,
      r = e && e.serializer ? e.serializer : on;
    return (e && e.strategy ? e.strategy : nn)(t, {
      cache: i,
      serializer: r
    });
  }
  function tn(t, e, i, r) {
    var n,
      o = null == (n = r) || "number" == typeof n || "boolean" == typeof n ? r : i(r),
      s = e.get(o);
    return void 0 === s && (s = t.call(this, r), e.set(o, s)), s;
  }
  function en(t, e, i) {
    var r = Array.prototype.slice.call(arguments, 3),
      n = i(r),
      o = e.get(n);
    return void 0 === o && (o = t.apply(this, r), e.set(n, o)), o;
  }
  function rn(t, e, i, r, n) {
    return i.bind(e, t, r, n);
  }
  function nn(t, e) {
    return rn(t, this, 1 === t.length ? tn : en, e.cache.create(), e.serializer);
  }
  var on = function () {
    return JSON.stringify(arguments);
  };
  function sn() {
    this.cache = Object.create(null);
  }
  sn.prototype.get = function (t) {
    return this.cache[t];
  }, sn.prototype.set = function (t, e) {
    this.cache[t] = e;
  };
  var an,
    ln = {
      create: function () {
        return new sn();
      }
    },
    cn = {
      variadic: function (t, e) {
        return rn(t, this, en, e.cache.create(), e.serializer);
      },
      monadic: function (t, e) {
        return rn(t, this, tn, e.cache.create(), e.serializer);
      }
    };
  !function (t) {
    t.MISSING_VALUE = "MISSING_VALUE", t.INVALID_VALUE = "INVALID_VALUE", t.MISSING_INTL_API = "MISSING_INTL_API";
  }(an || (an = {}));
  var hn,
    dn = function (t) {
      function e(e, i, r) {
        var n = t.call(this, e) || this;
        return n.code = i, n.originalMessage = r, n;
      }
      return i(e, t), e.prototype.toString = function () {
        return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
      }, e;
    }(Error),
    pn = function (t) {
      function e(e, i, r, n) {
        return t.call(this, 'Invalid values for "'.concat(e, '": "').concat(i, '". Options are "').concat(Object.keys(r).join('", "'), '"'), an.INVALID_VALUE, n) || this;
      }
      return i(e, t), e;
    }(dn),
    un = function (t) {
      function e(e, i, r) {
        return t.call(this, 'Value for "'.concat(e, '" must be of type ').concat(i), an.INVALID_VALUE, r) || this;
      }
      return i(e, t), e;
    }(dn),
    gn = function (t) {
      function e(e, i) {
        return t.call(this, 'The intl string context variable "'.concat(e, '" was not provided to the string "').concat(i, '"'), an.MISSING_VALUE, i) || this;
      }
      return i(e, t), e;
    }(dn);
  function mn(t) {
    return "function" == typeof t;
  }
  function vn(t, e, i, r, n, o, s) {
    if (1 === t.length && Ji(t[0])) return [{
      type: hn.literal,
      value: t[0].value
    }];
    for (var a = [], l = 0, c = t; l < c.length; l++) {
      var h = c[l];
      if (Ji(h)) a.push({
        type: hn.literal,
        value: h.value
      });else if (sr(h)) "number" == typeof o && a.push({
        type: hn.literal,
        value: i.getNumberFormat(e).format(o)
      });else {
        var d = h.value;
        if (!n || !(d in n)) throw new gn(d, s);
        var p = n[d];
        if (tr(h)) p && "string" != typeof p && "number" != typeof p || (p = "string" == typeof p || "number" == typeof p ? String(p) : ""), a.push({
          type: "string" == typeof p ? hn.literal : hn.object,
          value: p
        });else if (ir(h)) {
          var u = "string" == typeof h.style ? r.date[h.style] : cr(h.style) ? h.style.parsedOptions : void 0;
          a.push({
            type: hn.literal,
            value: i.getDateTimeFormat(e, u).format(p)
          });
        } else if (rr(h)) {
          u = "string" == typeof h.style ? r.time[h.style] : cr(h.style) ? h.style.parsedOptions : r.time.medium;
          a.push({
            type: hn.literal,
            value: i.getDateTimeFormat(e, u).format(p)
          });
        } else if (er(h)) {
          (u = "string" == typeof h.style ? r.number[h.style] : lr(h.style) ? h.style.parsedOptions : void 0) && u.scale && (p *= u.scale || 1), a.push({
            type: hn.literal,
            value: i.getNumberFormat(e, u).format(p)
          });
        } else {
          if (ar(h)) {
            var g = h.children,
              m = h.value,
              v = n[m];
            if (!mn(v)) throw new un(m, "function", s);
            var b = v(vn(g, e, i, r, n, o).map(function (t) {
              return t.value;
            }));
            Array.isArray(b) || (b = [b]), a.push.apply(a, b.map(function (t) {
              return {
                type: "string" == typeof t ? hn.literal : hn.object,
                value: t
              };
            }));
          }
          if (nr(h)) {
            if (!(f = h.options[p] || h.options.other)) throw new pn(h.value, p, Object.keys(h.options), s);
            a.push.apply(a, vn(f.value, e, i, r, n));
          } else if (or(h)) {
            var f;
            if (!(f = h.options["=".concat(p)])) {
              if (!Intl.PluralRules) throw new dn('Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n', an.MISSING_INTL_API, s);
              var y = i.getPluralRules(e, {
                type: h.pluralType
              }).select(p - (h.offset || 0));
              f = h.options[y] || h.options.other;
            }
            if (!f) throw new pn(h.value, p, Object.keys(h.options), s);
            a.push.apply(a, vn(f.value, e, i, r, n, p - (h.offset || 0)));
          } else ;
        }
      }
    }
    return function (t) {
      return t.length < 2 ? t : t.reduce(function (t, e) {
        var i = t[t.length - 1];
        return i && i.type === hn.literal && e.type === hn.literal ? i.value += e.value : t.push(e), t;
      }, []);
    }(a);
  }
  function bn(t, e) {
    return e ? Object.keys(t).reduce(function (i, n) {
      var o, s;
      return i[n] = (o = t[n], (s = e[n]) ? r(r(r({}, o || {}), s || {}), Object.keys(o).reduce(function (t, e) {
        return t[e] = r(r({}, o[e]), s[e] || {}), t;
      }, {})) : o), i;
    }, r({}, t)) : t;
  }
  function fn(t) {
    return {
      create: function () {
        return {
          get: function (e) {
            return t[e];
          },
          set: function (e, i) {
            t[e] = i;
          }
        };
      }
    };
  }
  !function (t) {
    t[t.literal = 0] = "literal", t[t.object = 1] = "object";
  }(hn || (hn = {}));
  var yn = function () {
      function t(e, i, n, s) {
        var a,
          l = this;
        if (void 0 === i && (i = t.defaultLocale), this.formatterCache = {
          number: {},
          dateTime: {},
          pluralRules: {}
        }, this.format = function (t) {
          var e = l.formatToParts(t);
          if (1 === e.length) return e[0].value;
          var i = e.reduce(function (t, e) {
            return t.length && e.type === hn.literal && "string" == typeof t[t.length - 1] ? t[t.length - 1] += e.value : t.push(e.value), t;
          }, []);
          return i.length <= 1 ? i[0] || "" : i;
        }, this.formatToParts = function (t) {
          return vn(l.ast, l.locales, l.formatters, l.formats, t, void 0, l.message);
        }, this.resolvedOptions = function () {
          var t;
          return {
            locale: (null === (t = l.resolvedLocale) || void 0 === t ? void 0 : t.toString()) || Intl.NumberFormat.supportedLocalesOf(l.locales)[0]
          };
        }, this.getAst = function () {
          return l.ast;
        }, this.locales = i, this.resolvedLocale = t.resolveLocale(i), "string" == typeof e) {
          if (this.message = e, !t.__parse) throw new TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");
          var c = s || {};
          c.formatters;
          var h = function (t, e) {
            var i = {};
            for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && e.indexOf(r) < 0 && (i[r] = t[r]);
            if (null != t && "function" == typeof Object.getOwnPropertySymbols) {
              var n = 0;
              for (r = Object.getOwnPropertySymbols(t); n < r.length; n++) e.indexOf(r[n]) < 0 && Object.prototype.propertyIsEnumerable.call(t, r[n]) && (i[r[n]] = t[r[n]]);
            }
            return i;
          }(c, ["formatters"]);
          this.ast = t.__parse(e, r(r({}, h), {
            locale: this.resolvedLocale
          }));
        } else this.ast = e;
        if (!Array.isArray(this.ast)) throw new TypeError("A message must be provided as a String or AST.");
        this.formats = bn(t.formats, n), this.formatters = s && s.formatters || (void 0 === (a = this.formatterCache) && (a = {
          number: {},
          dateTime: {},
          pluralRules: {}
        }), {
          getNumberFormat: Jr(function () {
            for (var t, e = [], i = 0; i < arguments.length; i++) e[i] = arguments[i];
            return new ((t = Intl.NumberFormat).bind.apply(t, o([void 0], e, !1)))();
          }, {
            cache: fn(a.number),
            strategy: cn.variadic
          }),
          getDateTimeFormat: Jr(function () {
            for (var t, e = [], i = 0; i < arguments.length; i++) e[i] = arguments[i];
            return new ((t = Intl.DateTimeFormat).bind.apply(t, o([void 0], e, !1)))();
          }, {
            cache: fn(a.dateTime),
            strategy: cn.variadic
          }),
          getPluralRules: Jr(function () {
            for (var t, e = [], i = 0; i < arguments.length; i++) e[i] = arguments[i];
            return new ((t = Intl.PluralRules).bind.apply(t, o([void 0], e, !1)))();
          }, {
            cache: fn(a.pluralRules),
            strategy: cn.variadic
          })
        });
      }
      return Object.defineProperty(t, "defaultLocale", {
        get: function () {
          return t.memoizedDefaultLocale || (t.memoizedDefaultLocale = new Intl.NumberFormat().resolvedOptions().locale), t.memoizedDefaultLocale;
        },
        enumerable: !1,
        configurable: !0
      }), t.memoizedDefaultLocale = null, t.resolveLocale = function (t) {
        if (void 0 !== Intl.Locale) {
          var e = Intl.NumberFormat.supportedLocalesOf(t);
          return e.length > 0 ? new Intl.Locale(e[0]) : new Intl.Locale("string" == typeof t ? t : t[0]);
        }
      }, t.__parse = Yr, t.formats = {
        number: {
          integer: {
            maximumFractionDigits: 0
          },
          currency: {
            style: "currency"
          },
          percent: {
            style: "percent"
          }
        },
        date: {
          short: {
            month: "numeric",
            day: "numeric",
            year: "2-digit"
          },
          medium: {
            month: "short",
            day: "numeric",
            year: "numeric"
          },
          long: {
            month: "long",
            day: "numeric",
            year: "numeric"
          },
          full: {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
          }
        },
        time: {
          short: {
            hour: "numeric",
            minute: "numeric"
          },
          medium: {
            hour: "numeric",
            minute: "numeric",
            second: "numeric"
          },
          long: {
            hour: "numeric",
            minute: "numeric",
            second: "numeric",
            timeZoneName: "short"
          },
          full: {
            hour: "numeric",
            minute: "numeric",
            second: "numeric",
            timeZoneName: "short"
          }
        }
      }, t;
    }(),
    An = yn,
    _n = {
      en: Ri,
      de: Wi,
      it: Yi
    };
  function wn(t, e, ...i) {
    const r = e.replace(/['"]+/g, ""),
      n = r.split("-")[0];
    var o;
    try {
      o = t.split(".").reduce((t, e) => t[e], _n[r] || _n[n]);
    } catch (e) {
      o = t.split(".").reduce((t, e) => t[e], _n.en);
    }
    if (void 0 === o && (o = t.split(".").reduce((t, e) => t[e], _n.en)), !i.length) return o;
    const s = {};
    for (let t = 0; t < i.length; t += 2) {
      let e = i[t];
      e = e.replace(/^{([^}]+)?}$/, "$1"), s[e] = i[t + 1];
    }
    try {
      return new An(o, e).format(s);
    } catch (t) {
      return "Translation " + t;
    }
  }
  function xn(t) {
    const e = null == t ? void 0 : t.trim();
    return !e || /^(unknown|unavailable|none|null|nan)$/i.test(e) ? "-" : e;
  }
  function Pn(t, e, i, r = "en") {
    const n = r => {
        var n;
        return null === (n = qe(t, Je(e, i, "binary_sensor", r))) || void 0 === n ? void 0 : n.state;
      },
      o = r => xn(oi(t, e, i, r)).toLowerCase(),
      s = o("job_state"),
      a = o("current_status"),
      l = n("printer_online"),
      c = n("is_available"),
      h = "busy" === a || "on" === n("is_busy"),
      d = "on" === n("job_in_progress") || "on" === n("job_is_paused"),
      p = !("-" !== s || "on" !== l || "available" !== a || "on" !== c && void 0 !== c || h || d),
      u = p ? wn("card.ready", r) : "off" === l ? "Offline" : "on" === l && (h || d) ? "Busy" : "-";
    return {
      status: "-" === s ? u : Xe(s),
      color: "off" === l ? "#f44336" : p ? "#4caf50" : "-" === s ? "#9e9e9e" : (g = s, "preheating" === g || "leveling" === g ? "#ffc107" : ui(g) ? "#4caf50" : "unknown" === g ? "#f44336" : "operational" === g || "finished" === g ? "#00bcd4" : "#f44336"),
      printing: ui(s),
      online: "on" === l ? "Online" : "off" === l ? "Offline" : "-",
      availability: "off" === l && "available" === a ? "-" : Xe(a)
    };
    var g;
  }
  var En = "M8,5.14V19.14L19,12.14L8,5.14Z";
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const Sn = 1,
    Cn = 2,
    Fn = t => (...e) => ({
      _$litDirective$: t,
      values: e
    });
  class Tn {
    constructor(t) {}
    get _$AU() {
      return this._$AM._$AU;
    }
    _$AT(t, e, i) {
      this._$Ct = t, this._$AM = e, this._$Ci = i;
    }
    _$AS(t, e) {
      return this.update(t, e);
    }
    update(t, e) {
      return this.render(...e);
    }
  }
  /**
       * @license
       * Copyright 2018 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const kn = Fn(class extends Tn {
      constructor(t) {
        if (super(t), t.type !== Sn || "class" !== t.name || t.strings?.length > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
      }
      render(t) {
        return " " + Object.keys(t).filter(e => t[e]).join(" ") + " ";
      }
      update(t, [e]) {
        if (void 0 === this.st) {
          this.st = new Set(), void 0 !== t.strings && (this.nt = new Set(t.strings.join(" ").split(/\s/).filter(t => "" !== t)));
          for (const t in e) e[t] && !this.nt?.has(t) && this.st.add(t);
          return this.render(e);
        }
        const i = t.element.classList;
        for (const t of this.st) t in e || (i.remove(t), this.st.delete(t));
        for (const t in e) {
          const r = !!e[t];
          r === this.st.has(t) || this.nt?.has(t) || (r ? (i.add(t), this.st.add(t)) : (i.remove(t), this.st.delete(t)));
        }
        return Q;
      }
    }),
    {
      I: Dn
    } = dt,
    Kn = () => document.createComment(""),
    Hn = (t, e, i) => {
      const r = t._$AA.parentNode,
        n = void 0 === e ? t._$AB : e._$AA;
      if (void 0 === i) {
        const e = r.insertBefore(Kn(), n),
          o = r.insertBefore(Kn(), n);
        i = new Dn(e, o, t, t.options);
      } else {
        const e = i._$AB.nextSibling,
          o = i._$AM,
          s = o !== t;
        if (s) {
          let e;
          i._$AQ?.(t), i._$AM = t, void 0 !== i._$AP && (e = t._$AU) !== o._$AU && i._$AP(e);
        }
        if (e !== n || s) {
          let t = i._$AA;
          for (; t !== e;) {
            const e = t.nextSibling;
            r.insertBefore(t, n), t = e;
          }
        }
      }
      return i;
    },
    Un = (t, e, i = t) => (t._$AI(e, i), t),
    Bn = {},
    In = (t, e = Bn) => t._$AH = e,
    Mn = t => {
      t._$AP?.(!1, !0);
      let e = t._$AA;
      const i = t._$AB.nextSibling;
      for (; e !== i;) {
        const t = e.nextSibling;
        e.remove(), e = t;
      }
    },
    Nn = Fn(class extends Tn {
      constructor() {
        super(...arguments), this.key = Z;
      }
      render(t, e) {
        return this.key = t, e;
      }
      update(t, [e, i]) {
        return e !== this.key && (In(t), this.key = e), i;
      }
    }),
    Rn = "important",
    $n = " !" + Rn,
    zn = Fn(class extends Tn {
      constructor(t) {
        if (super(t), t.type !== Sn || "style" !== t.name || t.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
      }
      render(t) {
        return Object.keys(t).reduce((e, i) => {
          const r = t[i];
          return null == r ? e : e + `${i = i.includes("-") ? i : i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${r};`;
        }, "");
      }
      update(t, [e]) {
        const {
          style: i
        } = t.element;
        if (void 0 === this.ft) return this.ft = new Set(Object.keys(e)), this.render(e);
        for (const t of this.ft) null == e[t] && (this.ft.delete(t), t.includes("-") ? i.removeProperty(t) : i[t] = null);
        for (const t in e) {
          const r = e[t];
          if (null != r) {
            this.ft.add(t);
            const e = "string" == typeof r && r.endsWith($n);
            t.includes("-") || e ? i.setProperty(t, e ? r.slice(0, -11) : r, e ? Rn : "") : i[t] = r;
          }
        }
        return Q;
      }
    }),
    On = (t, e) => {
      const i = t._$AN;
      if (void 0 === i) return !1;
      for (const t of i) t._$AO?.(e, !1), On(t, e);
      return !0;
    },
    Ln = t => {
      let e, i;
      do {
        if (void 0 === (e = t._$AM)) break;
        i = e._$AN, i.delete(t), t = e;
      } while (0 === i?.size);
    },
    jn = t => {
      for (let e; e = t._$AM; t = e) {
        let i = e._$AN;
        if (void 0 === i) e._$AN = i = new Set();else if (i.has(t)) break;
        i.add(t), qn(e);
      }
    };
  /**
       * @license
       * Copyright 2020 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  function Vn(t) {
    void 0 !== this._$AN ? (Ln(this), this._$AM = t, jn(this)) : this._$AM = t;
  }
  function Xn(t, e = !1, i = 0) {
    const r = this._$AH,
      n = this._$AN;
    if (void 0 !== n && 0 !== n.size) if (e) {
      if (Array.isArray(r)) for (let t = i; t < r.length; t++) On(r[t], !1), Ln(r[t]);else null != r && (On(r, !1), Ln(r));
    } else On(this, t);
  }
  const qn = t => {
    t.type == Cn && (t._$AP ??= Xn, t._$AQ ??= Vn);
  };
  class Wn extends Tn {
    constructor() {
      super(...arguments), this._$AN = void 0;
    }
    _$AT(t, e, i) {
      super._$AT(t, e, i), jn(this), this.isConnected = t._$AU;
    }
    _$AO(t, e = !0) {
      t !== this.isConnected && (this.isConnected = t, t ? this.reconnected?.() : this.disconnected?.()), e && (On(this, t), Ln(this));
    }
    setValue(t) {
      if ((t => void 0 === t.strings)(this._$Ct)) this._$Ct._$AI(t, this);else {
        const e = [...this._$Ct._$AH];
        e[this._$Ci] = t, this._$Ct._$AI(e, this, 0);
      }
    }
    disconnected() {}
    reconnected() {}
  }
  const Gn = new WeakMap();
  let Qn = 0;
  const Zn = new Map(),
    Yn = new WeakSet(),
    Jn = () => new Promise(t => requestAnimationFrame(t)),
    to = (t, e) => {
      const i = t - e;
      return 0 === i ? void 0 : i;
    },
    eo = (t, e) => {
      const i = t / e;
      return 1 === i ? void 0 : i;
    },
    io = {
      left: (t, e) => {
        const i = to(t, e);
        return {
          value: i,
          transform: null == i || isNaN(i) ? void 0 : `translateX(${i}px)`
        };
      },
      top: (t, e) => {
        const i = to(t, e);
        return {
          value: i,
          transform: null == i || isNaN(i) ? void 0 : `translateY(${i}px)`
        };
      },
      width: (t, e) => {
        let i;
        0 === e && (e = 1, i = {
          width: "1px"
        });
        const r = eo(t, e);
        return {
          value: r,
          overrideFrom: i,
          transform: null == r || isNaN(r) ? void 0 : `scaleX(${r})`
        };
      },
      height: (t, e) => {
        let i;
        0 === e && (e = 1, i = {
          height: "1px"
        });
        const r = eo(t, e);
        return {
          value: r,
          overrideFrom: i,
          transform: null == r || isNaN(r) ? void 0 : `scaleY(${r})`
        };
      }
    },
    ro = {
      duration: 333,
      easing: "ease-in-out"
    },
    no = ["left", "top", "width", "height", "opacity", "color", "background"],
    oo = new WeakMap();
  const so = Fn(class extends Wn {
    constructor(t) {
      if (super(t), this.t = !1, this.i = null, this.o = null, this.h = !0, this.shouldLog = !1, t.type === Cn) throw Error("The `animate` directive must be used in attribute position.");
      this.createFinished();
    }
    createFinished() {
      this.resolveFinished?.(), this.finished = new Promise(t => {
        this.l = t;
      });
    }
    async resolveFinished() {
      this.l?.(), this.l = void 0;
    }
    render(t) {
      return Z;
    }
    getController() {
      return Gn.get(this.u);
    }
    isDisabled() {
      return this.options.disabled || this.getController()?.disabled;
    }
    update(t, [e]) {
      const i = void 0 === this.u;
      return i && (this.u = t.options?.host, this.u.addController(this), this.u.updateComplete.then(t => this.t = !0), this.element = t.element, oo.set(this.element, this)), this.optionsOrCallback = e, (i || "function" != typeof e) && this.p(e), this.render(e);
    }
    p(t) {
      t = t ?? {};
      const e = this.getController();
      void 0 !== e && ((t = {
        ...e.defaultOptions,
        ...t
      }).keyframeOptions = {
        ...e.defaultOptions.keyframeOptions,
        ...t.keyframeOptions
      }), t.properties ??= no, this.options = t;
    }
    m() {
      const t = {},
        e = this.element.getBoundingClientRect(),
        i = getComputedStyle(this.element);
      return this.options.properties.forEach(r => {
        const n = e[r] ?? (io[r] ? void 0 : i[r]),
          o = Number(n);
        t[r] = isNaN(o) ? n + "" : o;
      }), t;
    }
    v() {
      let t,
        e = !0;
      return this.options.guard && (t = this.options.guard(), e = ((t, e) => {
        if (Array.isArray(t)) {
          if (Array.isArray(e) && e.length === t.length && t.every((t, i) => t === e[i])) return !1;
        } else if (e === t) return !1;
        return !0;
      })(t, this._)), this.h = this.t && !this.isDisabled() && !this.isAnimating() && e && this.element.isConnected, this.h && (this._ = Array.isArray(t) ? Array.from(t) : t), this.h;
    }
    hostUpdate() {
      "function" == typeof this.optionsOrCallback && this.p(this.optionsOrCallback()), this.v() && (this.A = this.m(), this.i = this.i ?? this.element.parentNode, this.o = this.element.nextSibling);
    }
    async hostUpdated() {
      if (!this.h || !this.element.isConnected || this.options.skipInitial && !this.isHostRendered) return;
      let t;
      this.prepare(), await Jn;
      const e = this.O(),
        i = this.j(this.options.keyframeOptions, e),
        r = this.m();
      if (void 0 !== this.A) {
        const {
          from: i,
          to: n
        } = this.N(this.A, r, e);
        this.log("measured", [this.A, r, i, n]), t = this.calculateKeyframes(i, n);
      } else {
        const i = Zn.get(this.options.inId);
        if (i) {
          Zn.delete(this.options.inId);
          const {
            from: n,
            to: o
          } = this.N(i, r, e);
          t = this.calculateKeyframes(n, o), t = this.options.in ? [{
            ...this.options.in[0],
            ...t[0]
          }, ...this.options.in.slice(1), t[1]] : t, Qn++, t.forEach(t => t.zIndex = Qn);
        } else this.options.in && (t = [...this.options.in, {}]);
      }
      this.animate(t, i);
    }
    resetStyles() {
      void 0 !== this.P && (this.element.setAttribute("style", this.P ?? ""), this.P = void 0);
    }
    commitStyles() {
      this.P = this.element.getAttribute("style"), this.webAnimation?.commitStyles(), this.webAnimation?.cancel();
    }
    reconnected() {}
    async disconnected() {
      if (!this.h) return;
      if (void 0 !== this.options.id && Zn.set(this.options.id, this.A), void 0 === this.options.out) return;
      if (this.prepare(), await Jn(), this.i?.isConnected) {
        const t = this.o && this.o.parentNode === this.i ? this.o : null;
        if (this.i.insertBefore(this.element, t), this.options.stabilizeOut) {
          const t = this.m();
          this.log("stabilizing out");
          const e = this.A.left - t.left,
            i = this.A.top - t.top;
          !("static" === getComputedStyle(this.element).position) || 0 === e && 0 === i || (this.element.style.position = "relative"), 0 !== e && (this.element.style.left = e + "px"), 0 !== i && (this.element.style.top = i + "px");
        }
      }
      const t = this.j(this.options.keyframeOptions);
      await this.animate(this.options.out, t), this.element.remove();
    }
    prepare() {
      this.createFinished();
    }
    start() {
      this.options.onStart?.(this);
    }
    didFinish(t) {
      t && this.options.onComplete?.(this), this.A = void 0, this.animatingProperties = void 0, this.frames = void 0, this.resolveFinished();
    }
    O() {
      const t = [];
      for (let e = this.element.parentNode; e; e = e?.parentNode) {
        const i = oo.get(e);
        i && !i.isDisabled() && i && t.push(i);
      }
      return t;
    }
    get isHostRendered() {
      const t = Yn.has(this.u);
      return t || this.u.updateComplete.then(() => {
        Yn.add(this.u);
      }), t;
    }
    j(t, e = this.O()) {
      const i = {
        ...ro
      };
      return e.forEach(t => Object.assign(i, t.options.keyframeOptions)), Object.assign(i, t), i;
    }
    N(t, e, i) {
      t = {
        ...t
      }, e = {
        ...e
      };
      const r = i.map(t => t.animatingProperties).filter(t => void 0 !== t);
      let n = 1,
        o = 1;
      return r.length > 0 && (r.forEach(t => {
        t.width && (n /= t.width), t.height && (o /= t.height);
      }), void 0 !== t.left && void 0 !== e.left && (t.left = n * t.left, e.left = n * e.left), void 0 !== t.top && void 0 !== e.top && (t.top = o * t.top, e.top = o * e.top)), {
        from: t,
        to: e
      };
    }
    calculateKeyframes(t, e, i = !1) {
      const r = {},
        n = {};
      let o = !1;
      const s = {};
      for (const i in e) {
        const a = t[i],
          l = e[i];
        if (i in io) {
          const t = io[i];
          if (void 0 === a || void 0 === l) continue;
          const e = t(a, l);
          void 0 !== e.transform && (s[i] = e.value, o = !0, r.transform = `${r.transform ?? ""} ${e.transform}`, void 0 !== e.overrideFrom && Object.assign(r, e.overrideFrom));
        } else a !== l && void 0 !== a && void 0 !== l && (o = !0, r[i] = a, n[i] = l);
      }
      return r.transformOrigin = n.transformOrigin = i ? "center center" : "top left", this.animatingProperties = s, o ? [r, n] : void 0;
    }
    async animate(t, e = this.options.keyframeOptions) {
      this.start(), this.frames = t;
      let i = !1;
      if (!this.isAnimating() && !this.isDisabled() && (this.options.onFrames && (this.frames = t = this.options.onFrames(this), this.log("modified frames", t)), void 0 !== t)) {
        this.log("animate", [t, e]), i = !0, this.webAnimation = this.element.animate(t, e);
        const r = this.getController();
        r?.add(this);
        try {
          await this.webAnimation.finished;
        } catch (t) {}
        r?.remove(this);
      }
      return this.didFinish(i), i;
    }
    isAnimating() {
      return "running" === this.webAnimation?.playState || this.webAnimation?.pending;
    }
    log(t, e) {
      this.shouldLog && !this.isDisabled() && console.log(t, this.options.id, e);
    }
  });
  function ao(t, e, i, r) {
    const n = new RTCPeerConnection({
      iceServers: t.ice_servers
    });
    let o;
    try {
      o = new WebSocket(t.signaling_url);
    } catch (t) {
      throw n.close(), t;
    }
    const s = document.createElement("video");
    s.muted = !0, s.autoplay = !0, s.playsInline = !0, e.append(s);
    let a = !1,
      l = !1,
      c = "signaling connection";
    const h = {
        id: 0
      },
      d = [],
      p = [];
    function u() {
      a || (a = !0, window.clearTimeout(h.id), o.close(), n.close(), s.srcObject = null, s.remove());
    }
    function g(t, e, i = "connection") {
      if (!a) {
        const n = ["[Anycubic Kinesis]", t];
        void 0 !== e && n.push(e), window.console.debug(...n), u(), r(i);
      }
    }
    function m(t, e) {
      o.send(JSON.stringify({
        action: t,
        messagePayload: window.btoa(JSON.stringify(e))
      }));
    }
    n.addTransceiver("video", {
      direction: "recvonly"
    }), n.addEventListener("icecandidate", ({
      candidate: t
    }) => {
      if (t && !a) if (l) try {
        m("ICE_CANDIDATE", t);
      } catch (t) {
        g("Could not send ICE candidate");
      } else d.push(t);
    }), n.addEventListener("track", ({
      track: t,
      streams: e
    }) => {
      var i;
      a || "video" !== t.kind || (c = "video playback", s.srcObject = null !== (i = e[0]) && void 0 !== i ? i : new MediaStream([t]));
    }), n.addEventListener("connectionstatechange", () => {
      "failed" === n.connectionState && g("Peer connection failed");
    }), s.addEventListener("playing", () => {
      a || (window.clearTimeout(h.id), i());
    }), s.addEventListener("error", () => {
      var t;
      g("Video playback failed", null === (t = s.error) || void 0 === t ? void 0 : t.code);
    });
    let v = Promise.resolve();
    return o.addEventListener("open", () => {
      (async function () {
        await n.setLocalDescription(await n.createOffer()), !a && n.localDescription && (c = "SDP answer", m("SDP_OFFER", n.localDescription), l = !0, d.splice(0).forEach(t => {
          m("ICE_CANDIDATE", t);
        }));
      })().catch(() => {
        g("Could not send SDP offer");
      });
    }), o.addEventListener("message", t => {
      v = v.then(() => async function ({
        data: t
      }) {
        var e;
        if (a) return;
        if ("string" != typeof t || !t.trim()) return;
        let i;
        try {
          i = JSON.parse(t);
        } catch (t) {
          return;
        }
        if ("string" == typeof (null == i ? void 0 : i.messageType)) if ("STATUS_RESPONSE" !== i.messageType) {
          if ("string" == typeof i.messagePayload && i.messagePayload) if ("SDP_ANSWER" === i.messageType) {
            const t = JSON.parse(window.atob(i.messagePayload));
            c = "video track", await n.setRemoteDescription(t);
            for (const t of p.splice(0)) await n.addIceCandidate(t);
          } else if ("ICE_CANDIDATE" === i.messageType) {
            const t = JSON.parse(window.atob(i.messagePayload));
            n.remoteDescription ? await n.addIceCandidate(t) : p.push(t);
          }
        } else {
          const t = null === (e = i.statusResponse) || void 0 === e ? void 0 : e.statusCode;
          "number" == typeof t && t >= 400 && g("Signaling request rejected", t);
        }
      }(t)).catch(() => {
        g("Could not apply signaling message");
      });
    }), o.addEventListener("error", () => {
      g("Signaling socket error");
    }), o.addEventListener("close", ({
      code: t
    }) => {
      g("Signaling socket closed", t);
    }), h.id = window.setTimeout(() => {
      g("Timed out waiting for " + c, void 0, "timeout");
    }, 2e4), u;
  }
  let lo = class extends ut {
    constructor() {
      super(...arguments), this.showControls = !1, this.camImgString = "none", this.cloudCameraStatus = "idle", this._startRequest = 0, this._zoom = 1, this._handleToggleClick = () => {
        this.toggleVideo && this.toggleVideo();
      }, this._stopClickPropagation = t => {
        t.stopPropagation();
      }, this._zoomIn = t => {
        t.stopPropagation(), this._zoom = Math.min(4, Math.round(100 * (this._zoom + .25)) / 100), this.requestUpdate();
      }, this._zoomOut = t => {
        t.stopPropagation(), this._zoom = Math.max(1, Math.round(100 * (this._zoom - .25)) / 100), this.requestUpdate();
      }, this._resetZoom = t => {
        t.stopPropagation(), this._zoom = 1, this.requestUpdate();
      }, this._toggleFullscreen = t => {
        t.stopPropagation(), document.fullscreenElement ? document.exitFullscreen() : this._cameraWrapper.requestFullscreen();
      };
    }
    willUpdate(t) {
      super.willUpdate(t), (t.has("showVideo") || t.has("cameraEntity")) && (this.camImgString = this.showVideo && this.cameraEntity ? `url('${function (t) {
        const e = t.attributes.access_token;
        return `${window.location.origin}/api/camera_proxy_stream/${t.entity_id}?token=${e}`;
      }(this.cameraEntity)}')` : "none");
    }
    updated(t) {
      super.updated(t), (t.has("showVideo") || t.has("cameraEntity") || t.has("configEntryId") || t.has("printerId")) && this._syncCloudCamera();
    }
    disconnectedCallback() {
      super.disconnectedCallback(), this._stopCloudCamera();
    }
    render() {
      const t = {
        display: this.showVideo ? "block" : "none"
      };
      return G`
      <div
        class="ac-printercard-cameraview"
        style=${zn(t)}
        @click=${this._handleToggleClick}
      >
        ${this.showVideo ? this._renderInner() : Z}
      </div>
    `;
    }
    _renderInner() {
      const t = {
          transform: `scale(${this._zoom})`
        },
        e = Object.assign({
          "background-image": this.camImgString
        }, t);
      return G`
      <div class="ac-camera-wrapper">
        ${this.cameraEntity ? Z : G`
              <div
                class="ac-camera-video ac-camera-media"
                style=${zn(t)}
              ></div>
              ${"connected" !== this.cloudCameraStatus ? G`<div class="ac-camera-status">
                    ${"error" === this.cloudCameraStatus ? this.cloudCameraError || this._localize("camera.errors.unavailable") : this._localize("camera.status.connecting")}
                  </div>` : Z}
            `}
        ${this.cameraEntity ? G`<div
              class="ac-camera-media ac-camera-image-zoom"
              style=${zn(e)}
            ></div>` : Z}
        ${this.showControls ? this._renderControls() : Z}
      </div>
    `;
    }
    _renderControls() {
      return G`
      <div class="ac-camera-controls" @click=${this._stopClickPropagation}>
        <button
          class="ac-camera-control"
          @click=${this._zoomOut}
          title=${this._localize("camera.controls.zoom_out")}
          aria-label=${this._localize("camera.controls.zoom_out")}
        >
          <ha-svg-icon .path=${"M15.5,14H14.71L14.43,13.73C15.41,12.59 16,11.11 16,9.5A6.5,6.5 0 0,0 9.5,3A6.5,6.5 0 0,0 3,9.5A6.5,6.5 0 0,0 9.5,16C11.11,16 12.59,15.41 13.73,14.43L14,14.71V15.5L19,20.5L20.5,19L15.5,14M9.5,14C7,14 5,12 5,9.5C5,7 7,5 9.5,5C12,5 14,7 14,9.5C14,12 12,14 9.5,14M7,9H12V10H7V9Z"}></ha-svg-icon>
        </button>
        <span class="ac-camera-zoom">${Math.round(100 * this._zoom)}%</span>
        <button
          class="ac-camera-control"
          @click=${this._zoomIn}
          title=${this._localize("camera.controls.zoom_in")}
          aria-label=${this._localize("camera.controls.zoom_in")}
        >
          <ha-svg-icon .path=${"M15.5,14L20.5,19L19,20.5L14,15.5V14.71L13.73,14.43C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.43,13.73L14.71,14H15.5M9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14M12,10H10V12H9V10H7V9H9V7H10V9H12V10Z"}></ha-svg-icon>
        </button>
        <button
          class="ac-camera-control"
          @click=${this._resetZoom}
          title=${this._localize("camera.controls.reset_zoom")}
          aria-label=${this._localize("camera.controls.reset_zoom")}
        >
          <ha-svg-icon .path=${"M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z"}></ha-svg-icon>
        </button>
        <button
          class="ac-camera-control"
          @click=${this._toggleFullscreen}
          title=${this._localize("camera.controls.fullscreen")}
          aria-label=${this._localize("camera.controls.fullscreen")}
        >
          <ha-svg-icon .path=${"M5,5H10V7H7V10H5V5M14,5H19V10H17V7H14V5M17,14H19V19H14V17H17V14M10,17V19H5V14H7V17H10Z"}></ha-svg-icon>
        </button>
      </div>
    `;
    }
    _hasCloudCameraConfig() {
      return !(!this.configEntryId || !this.printerId);
    }
    _syncCloudCamera() {
      this.cameraEntity ? this._stopCloudCamera() : this.showVideo && this._hasCloudCameraConfig() ? this._startCloudCamera() : this._stopCloudCamera();
    }
    async _startCloudCamera(t = !0) {
      const e = ++this._startRequest;
      if (await this._stopCloudCamera(!1), this._hasCloudCameraConfig()) {
        this.cloudCameraStatus = "connecting", this.cloudCameraError = void 0;
        try {
          const i = await this.hass.callWS({
            type: "anycubic_ha_integration/camera_session",
            config_entry: this.configEntryId,
            printer_id: Number(this.printerId)
          });
          if (e !== this._startRequest || !this.showVideo) return;
          if ("kinesis" === i.transport) return void (this._stopKinesisViewer = ao(i, this._videoElement, () => {
            e === this._startRequest && (this.cloudCameraStatus = "connected");
          }, i => {
            if (e === this._startRequest && this.showVideo) {
              if ("timeout" === i && t) return void this._startCloudCamera(!1);
              this.cloudCameraError = this._localize("camera.errors.connection_lost"), this.cloudCameraStatus = "error";
            }
          }));
          if (!window.isSecureContext) throw new Error("secure_context_required");
          const r = "/anycubic-cloud-agora-sdk.mjs",
            {
              default: n
            } = await import(r);
          if (e !== this._startRequest) return;
          const o = n.createClient({
            mode: "live",
            codec: "h264",
            role: "host"
          });
          if (this._agoraClient = o, o.on("user-published", (t, e) => {
            "video" === e && this._subscribeRemoteVideo(t);
          }), o.on("user-unpublished", () => {
            var t;
            null === (t = this._remoteVideoTrack) || void 0 === t || t.stop(), this._remoteVideoTrack = void 0, this.cloudCameraStatus = "error", this.cloudCameraError = this._localize("camera.errors.stream_interrupted");
          }), o.on("user-left", () => {
            var t;
            null === (t = this._remoteVideoTrack) || void 0 === t || t.stop(), this._remoteVideoTrack = void 0, this.cloudCameraStatus = "error", this.cloudCameraError = this._localize("camera.errors.camera_left");
          }), o.on("connection-state-change", t => {
            ["DISCONNECTED", "FAILED"].includes(t) && (this.cloudCameraStatus = "error", this.cloudCameraError = this._localize("camera.errors.connection_lost"));
          }), o.on("token-privilege-will-expire", () => {
            this._renewCloudCameraToken();
          }), o.on("token-privilege-did-expire", () => {
            this.cloudCameraStatus = "error", this.cloudCameraError = this._localize("camera.errors.session_expired");
          }), o.setEncryptionConfig(this._normaliseEncryptionMode(i.encryption_mode), i.encryption_key, this._base64ToUint8Array(i.encryption_kdf_salt)), await o.setClientRole("host"), await o.join(i.appid, i.channel, i.rtc_token || null, i.client_uid || null), e !== this._startRequest) return void (await this._stopCloudCamera(!1));
          await Promise.all(o.remoteUsers.filter(t => t.hasVideo).map(t => this._subscribeRemoteVideo(t))), e === this._startRequest && (this.cloudCameraStatus = "connected");
        } catch (t) {
          if (e !== this._startRequest) return;
          this.cloudCameraError = this._formatCloudCameraError(t), this.cloudCameraStatus = "error", await this._stopCloudCamera(!1);
        }
      }
    }
    async _subscribeRemoteVideo(t) {
      var e;
      if (!this._agoraClient) return;
      const i = await this._agoraClient.subscribe(t, "video");
      null === (e = this._remoteVideoTrack) || void 0 === e || e.stop(), this._remoteVideoTrack = i, i.play(this._videoElement), this.cloudCameraStatus = "connected";
    }
    async _stopCloudCamera(t = !0) {
      var e, i;
      t && this._startRequest++, null === (e = this._stopKinesisViewer) || void 0 === e || e.call(this), this._stopKinesisViewer = void 0, null === (i = this._remoteVideoTrack) || void 0 === i || i.stop(), this._remoteVideoTrack = void 0;
      const r = this._agoraClient;
      if (this._agoraClient = void 0, r) {
        r.removeAllListeners();
        try {
          await r.leave();
        } catch (t) {}
      }
      this.showVideo || (this.cloudCameraStatus = "idle", this.cloudCameraError = void 0);
    }
    _normaliseEncryptionMode(t) {
      return t.toLowerCase().replace(/_/g, "-");
    }
    _base64ToUint8Array(t) {
      const e = window.atob(t),
        i = new Uint8Array(e.length);
      for (let t = 0; t < e.length; t++) i[t] = e.charCodeAt(t);
      return i;
    }
    async _renewCloudCameraToken() {
      if (this._agoraClient && this._hasCloudCameraConfig()) try {
        const t = await this.hass.callWS({
          type: "anycubic_ha_integration/camera_session",
          config_entry: this.configEntryId,
          printer_id: Number(this.printerId)
        });
        await this._agoraClient.renewToken(t.rtc_token);
      } catch (t) {
        this.cloudCameraStatus = "error", this.cloudCameraError = this._localize("camera.errors.session_renew_failed");
      }
    }
    _formatCloudCameraError(t) {
      const e = t && "object" == typeof t && "message" in t ? t.message : t;
      return "string" == typeof e && e ? e.includes("secure_context_required") || e.includes("importKey") || e.includes("crypto") ? this._localize("camera.errors.secure_context_required") : e : this._localize("camera.errors.unavailable");
    }
    _localize(t) {
      return wn(t, this.language || this.hass.language || "en");
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        display: block;
        position: absolute;
        top: 0px;
        left: 0px;
        width: 100%;
        height: 100%;
      }

      .ac-printercard-cameraview {
        background-color: black;
        cursor: pointer;
        width: 100%;
        height: 100%;
      }

      .ac-camera-wrapper {
        width: 100%;
        height: 100%;
        position: relative;
        overflow: hidden;
      }

      .ac-camera-video {
        width: 100%;
        height: 100%;
        position: absolute;
        inset: 0;
        overflow: hidden;
      }

      .ac-camera-media {
        transform-origin: center;
        transition: transform 160ms ease;
      }

      .ac-camera-image-zoom {
        background-position: center;
        background-size: cover;
        position: absolute;
        inset: 0;
      }

      .ac-camera-video video {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .ac-camera-status {
        color: white;
        font-size: 14px;
        left: 50%;
        line-height: 1.3;
        max-width: min(80%, 320px);
        position: absolute;
        text-align: center;
        text-shadow: 0 1px 2px rgb(0 0 0 / 70%);
        top: 50%;
        transform: translate(-50%, -50%);
      }

      .ac-camera-controls {
        align-items: center;
        background: rgb(0 0 0 / 62%);
        border-radius: 8px;
        bottom: 12px;
        color: white;
        display: flex;
        gap: 6px;
        left: 50%;
        padding: 6px;
        position: absolute;
        transform: translateX(-50%);
        z-index: 2;
      }

      .ac-camera-control {
        align-items: center;
        appearance: none;
        background: transparent;
        border: 0;
        border-radius: 6px;
        color: white;
        cursor: pointer;
        display: inline-flex;
        height: 36px;
        justify-content: center;
        padding: 0;
        width: 36px;
      }

      .ac-camera-control:hover,
      .ac-camera-control:focus-visible {
        background: rgb(255 255 255 / 18%);
      }

      .ac-camera-control ha-svg-icon {
        width: 22px;
        height: 22px;
      }

      .ac-camera-zoom {
        font-size: 13px;
        font-weight: 700;
        min-width: 42px;
        text-align: center;
      }
    `;
    }
  };
  /**
       * @license
       * Copyright 2021 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  function* co(t, e) {
    if (void 0 !== t) {
      let i = 0;
      for (const r of t) yield e(r, i++);
    }
  }
  n([At(".ac-camera-video")], lo.prototype, "_videoElement", void 0), n([At(".ac-camera-wrapper")], lo.prototype, "_cameraWrapper", void 0), n([bt()], lo.prototype, "hass", void 0), n([bt()], lo.prototype, "language", void 0), n([bt({
    attribute: "show-video"
  })], lo.prototype, "showVideo", void 0), n([bt({
    attribute: "toggle-video"
  })], lo.prototype, "toggleVideo", void 0), n([bt({
    attribute: "camera-entity"
  })], lo.prototype, "cameraEntity", void 0), n([bt({
    attribute: "config-entry-id"
  })], lo.prototype, "configEntryId", void 0), n([bt({
    attribute: "printer-id"
  })], lo.prototype, "printerId", void 0), n([bt({
    attribute: "show-controls",
    type: Boolean
  })], lo.prototype, "showControls", void 0), n([ft()], lo.prototype, "camImgString", void 0), n([ft()], lo.prototype, "cloudCameraStatus", void 0), n([ft()], lo.prototype, "cloudCameraError", void 0), lo = n([Si("anycubic-printercard-camera_view")], lo);
  const ho = "secondary_",
    po = "ace_run_out_refill",
    uo = ho + po,
    go = "ace_spools",
    mo = ho + go;
  let vo = class extends ut {
    constructor() {
      super(...arguments), this.box_id = 0, this.showControls = !0, this.allowSpoolEdit = !0, this._runoutRefillId = po, this._spoolsEntityId = go, this.spoolList = [], this.selectedIndex = -1, this.selectedMaterialType = "", this.selectedColor = [0, 0, 0], this._openDryingModal = () => {
        ke(this, "ac-mcbdry-modal", {
          modalOpen: !0,
          box_id: this.box_id
        });
      }, this._editSpool = t => {
        var e, i, r;
        if (!this.allowSpoolEdit) return;
        if (t.currentTarget.reserved_by_ace) return;
        const n = t.currentTarget.index,
          o = null !== (e = t.currentTarget.local_slot) && void 0 !== e ? e : n + 1,
          s = null !== (i = t.currentTarget.display_slot) && void 0 !== i ? i : o,
          a = null !== (r = t.currentTarget.box_id) && void 0 !== r ? r : this.box_id,
          l = t.currentTarget.material_type,
          c = t.currentTarget.color;
        ke(this, "ac-mcb-modal", {
          modalOpen: !0,
          box_id: a,
          spool_index: o - 1,
          display_slot: s,
          material_type: l,
          color: c
        });
      };
    }
    willUpdate(t) {
      var e, i, r, n, o;
      if (super.willUpdate(t), t.has("language") && (this._buttonRefill = wn("card.buttons.runout_refill", this.language), this._buttonDry = wn("card.buttons.dry", this.language), this._labelAceFeed = wn("card.spools.ace_feed", this.language)), t.has("box_id") || t.has("spoolsEntityId")) {
        const t = 1 === this.box_id;
        this._runoutRefillId = t ? uo : po, this._spoolsEntityId = null !== (e = this.spoolsEntityId) && void 0 !== e ? e : t ? mo : go;
      }
      (t.has("hass") || t.has("printerEntities") || t.has("printerEntityIdPart") || t.has("box_id") || t.has("spoolsEntityId")) && (this.spoolList = ni(this.hass, this.printerEntities, this.printerEntityIdPart, this._spoolsEntityId, "not loaded", {
        spool_info: []
      }).attributes.spool_info, this._runoutRefillState = (i = this.hass, r = this.printerEntities, n = this.printerEntityIdPart, o = this._runoutRefillId, qe(i, Je(r, n, "switch", o))));
    }
    render() {
      const t = {
        "grid-template-columns": `repeat(${Math.min(Math.max(this.spoolList.length, 1), 4)}, minmax(0, 1fr))`
      };
      return G`
      ${this._renderAceMeasurements()}
      <div class="ac-printercard-mcbview">
        ${this.showControls ? G`
              <div class="ac-printercard-mcbmenu ac-printercard-menuleft">
                <div class="ac-switch">
                  <div class="ac-switch-label">${this._buttonRefill}</div>
                  <ha-entity-toggle
                    .hass=${this.hass}
                    .stateObj=${this._runoutRefillState}
                  ></ha-entity-toggle>
                </div>
              </div>
            ` : G`<div class="ac-printercard-mcbmenu"></div>`}
        <div
          class="ac-printercard-spoolcont"
          style=${zn(t)}
        >
          ${this._renderSpools()}
        </div>
        ${this.showControls ? G`
              <div class="ac-printercard-mcbmenu ac-printercard-menuright">
                <ha-control-button @click=${this._openDryingModal}>
                  <ha-svg-icon .path=${"M7.95,3L6.53,5.19L7.95,7.4H7.94L5.95,10.5L4.22,9.6L5.64,7.39L4.22,5.19L6.22,2.09L7.95,3M13.95,2.89L12.53,5.1L13.95,7.3L13.94,7.31L11.95,10.4L10.22,9.5L11.64,7.3L10.22,5.1L12.22,2L13.95,2.89M20,2.89L18.56,5.1L20,7.3V7.31L18,10.4L16.25,9.5L17.67,7.3L16.25,5.1L18.25,2L20,2.89M2,22V14A2,2 0 0,1 4,12H20A2,2 0 0,1 22,14V22H20V20H4V22H2M6,14A1,1 0 0,0 5,15V17A1,1 0 0,0 6,18A1,1 0 0,0 7,17V15A1,1 0 0,0 6,14M10,14A1,1 0 0,0 9,15V17A1,1 0 0,0 10,18A1,1 0 0,0 11,17V15A1,1 0 0,0 10,14M14,14A1,1 0 0,0 13,15V17A1,1 0 0,0 14,18A1,1 0 0,0 15,17V15A1,1 0 0,0 14,14M18,14A1,1 0 0,0 17,15V17A1,1 0 0,0 18,18A1,1 0 0,0 19,17V15A1,1 0 0,0 18,14Z"}></ha-svg-icon>
                  ${this._buttonDry}
                </ha-control-button>
              </div>
            ` : G`<div class="ac-printercard-mcbmenu"></div>`}
      </div>
    `;
    }
    _renderAceMeasurements() {
      var t;
      if (!this.showControls || !1 === ai(this.hass, this.printerEntities, this.printerEntityIdPart, "printer_online", !0, !1)) return Z;
      const e = 1 === this.box_id ? ho : "",
        i = t => ni(this.hass, this.printerEntities, this.printerEntityIdPart, e + t),
        r = i("ace_current_temperature"),
        n = i("ace_humidity"),
        o = Number(r.state.trim() || NaN),
        s = Number(n.state.trim() || NaN),
        a = Number.isFinite(o),
        l = s >= 0 && s <= 100;
      if (!a && !l) return Z;
      const c = {
        maximumFractionDigits: 1
      };
      return G`
      <div class="ac-ace-measurements">
        ${a ? G`
              <span>
                ${wn("card.spools.ace_temperature", this.language)}:
                <strong>
                  ${new Intl.NumberFormat(this.language, c).format(o)}
                  ${null !== (t = r.attributes.unit_of_measurement) && void 0 !== t ? t : ""}
                </strong>
              </span>
            ` : Z}
        ${l ? G`
              <span>
                ${wn("card.spools.ace_humidity", this.language)}:
                <strong>
                  ${new Intl.NumberFormat(this.language, Object.assign(Object.assign({}, c), {
        style: "percent"
      })).format(s / 100)}
                </strong>
              </span>
            ` : Z}
      </div>
    `;
    }
    _renderSpools() {
      const t = wn("card.spools.fill_level", this.language),
        e = new Intl.NumberFormat(this.language, {
          style: "percent",
          maximumFractionDigits: 1
        });
      return co(this.spoolList, (i, r) => {
        var n, o, s, a;
        const l = null !== (o = null !== (n = i.display_slot) && void 0 !== n ? n : i.slot) && void 0 !== o ? o : r + 1,
          c = !0 === i.reserved_by_ace,
          h = {
            "background-color": c ? "#5f6b7a" : i.spool_loaded ? `rgb(${i.color[0]}, ${i.color[1]}, ${i.color[2]})` : "#aaa"
          },
          d = c ? this._labelAceFeed : i.spool_loaded ? i.material_type : "---",
          p = i.consumables_percent,
          u = "number" == typeof p && Number.isFinite(p) && p >= 0 && p <= 100 ? e.format(p / 100) : void 0;
        return G`
          <div
            class="ac-spool-info ${c ? "ac-spool-reserved" : ""}"
            .index=${r}
            .local_slot=${null !== (s = i.local_slot) && void 0 !== s ? s : r + 1}
            .display_slot=${l}
            .box_id=${null !== (a = i.box_id) && void 0 !== a ? a : this.box_id}
            .material_type=${i.material_type}
            .color=${i.color}
            .reserved_by_ace=${c}
            @click=${this._editSpool}
          >
            <div class="ac-spool-color-ring-cont">
              <div
                class="ac-spool-color-ring-inner"
                style=${zn(h)}
              >
                <div class="ac-spool-color-num">${l}</div>
              </div>
            </div>
            <div class="ac-spool-material-type">
              ${d}
              ${i.spool_loaded && !c && void 0 !== u ? G`<span
                    class="ac-spool-fill"
                    title=${`${t} · ${u}`}
                    >${u}</span
                  >` : Z}
            </div>
          </div>
        `;
      });
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
      }

      .ac-ace-measurements {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 2px 12px;
        margin-bottom: 6px;
        font-size: 0.8em;
        color: var(--secondary-text-color);
      }

      .ac-ace-measurements strong {
        color: var(--primary-text-color);
        white-space: nowrap;
      }

      .ac-printercard-mcbview {
        height: 100%;
        display: flex;
        justify-content: space-around;
        align-items: center;
        box-sizing: border-box;
        width: 100%;
      }

      .ac-printercard-mcbmenu {
        height: 100%;
        position: relative;
        width: 10.42%;
      }

      .ac-printercard-spoolcont {
        height: 100%;
        display: grid;
        align-content: center;
        justify-content: center;
        align-items: start;
        box-sizing: border-box;
        gap: 8px 6px;
        width: 72%;
      }

      .ac-spool-info {
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-self: center;
        height: 100%;
        cursor: pointer;
        width: 100%;
        max-width: 76px;
        min-width: 0;
        padding: 3px;
      }

      .ac-spool-info.ac-spool-reserved {
        cursor: default;
        opacity: 0.82;
      }

      .ac-spool-color-ring-cont {
        position: relative;
        width: min(100%, var(--ac-printer-card-preview-size, 60px));
        box-sizing: border-box;
        flex: 0 0 auto;
      }

      .ac-spool-color-ring-cont:before {
        content: "";
        display: block;
        padding-top: 100%;
      }

      .ac-spool-color-ring-inner {
        position: absolute;
        top: 0px;
        left: 0px;
        bottom: 0px;
        right: 0px;
        background-color: #aaa;
        border-radius: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
      }

      .ac-spool-color-num {
        font-weight: 900;
        box-sizing: border-box;
        border-radius: 50%;
        background-color: #eee;
        width: 46.5%;
        height: 46.5%;
        color: #222;
        text-align: center;
      }

      .ac-spool-color-num:before {
        content: "";
        display: inline-block;
        height: 100%;
        vertical-align: middle;
        padding-top: 2.5px;
      }

      .ac-spool-material-type {
        min-height: 34px;
        text-align: center;
        font-weight: 900;
        font-size: 14px;
        line-height: 1.15;
        overflow-wrap: anywhere;
        word-break: normal;
      }

      .ac-spool-fill {
        display: block;
        margin-top: 2px;
        color: var(--secondary-text-color, var(--primary-text-color));
        font-size: 0.75rem;
        font-weight: 400;
      }

      .ac-printercard-mcbmenu ha-control-button {
        font-size: 12px;
        margin: 0px;
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        min-width: 48px;
        min-height: 48px;
        width: 100%;
      }

      .ac-printercard-menuright ha-control-button {
        right: 0px;
      }

      .ac-printercard-mcbmenu .ac-switch-label {
        font-size: 12px;
      }

      .ac-printercard-mcbmenu .ac-switch {
        display: flex;
        flex-wrap: wrap;
        text-align: center;
        margin: 0px;
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        box-sizing: border-box;
        padding: 4px 4px;
        justify-content: center;
        background-color: #8686862e;
        border-radius: 8px;
      }
    `;
    }
  };
  n([bt()], vo.prototype, "hass", void 0), n([bt()], vo.prototype, "language", void 0), n([bt({
    attribute: "printer-entities"
  })], vo.prototype, "printerEntities", void 0), n([bt({
    attribute: "printer-entity-id-part"
  })], vo.prototype, "printerEntityIdPart", void 0), n([bt()], vo.prototype, "box_id", void 0), n([bt({
    attribute: "spools-entity-id"
  })], vo.prototype, "spoolsEntityId", void 0), n([bt({
    attribute: "show-controls",
    type: Boolean
  })], vo.prototype, "showControls", void 0), n([bt({
    attribute: "allow-spool-edit",
    type: Boolean
  })], vo.prototype, "allowSpoolEdit", void 0), n([ft()], vo.prototype, "_runoutRefillId", void 0), n([ft()], vo.prototype, "_spoolsEntityId", void 0), n([ft()], vo.prototype, "spoolList", void 0), n([ft()], vo.prototype, "selectedIndex", void 0), n([ft()], vo.prototype, "selectedMaterialType", void 0), n([ft()], vo.prototype, "selectedColor", void 0), n([ft()], vo.prototype, "_runoutRefillState", void 0), n([ft()], vo.prototype, "_buttonRefill", void 0), n([ft()], vo.prototype, "_buttonDry", void 0), n([ft()], vo.prototype, "_labelAceFeed", void 0), vo = n([Si("anycubic-printercard-multicolorbox_view")], vo);
  class bo {
    constructor(t) {
      this.scale_factor = t;
    }
    val(t) {
      return this.scale_factor * t;
    }
    og(t) {
      return t / this.scale_factor;
    }
    scaleFactor() {
      return this.scale_factor;
    }
  }
  const fo = {
    top: {
      width: 340,
      height: 20
    },
    bottom: {
      width: 340,
      height: 52.3
    },
    left: {
      width: 30,
      height: 400
    },
    right: {
      width: 30,
      height: 380
    },
    buildplate: {
      maxWidth: 250,
      maxHeight: 260,
      verticalOffset: 55
    },
    xAxis: {
      stepper: !0,
      width: 400,
      offsetLeft: -30,
      height: 30,
      extruder: {
        width: 60,
        height: 100
      }
    }
  };
  class yo {
    constructor(t, {
      target: e,
      config: i,
      callback: r,
      skipInitial: n
    }) {
      this.t = new Set(), this.o = !1, this.i = !1, this.h = t, null !== e && this.t.add(e ?? t), this.l = i, this.o = n ?? this.o, this.callback = r, window.ResizeObserver ? (this.u = new ResizeObserver(t => {
        this.handleChanges(t), this.h.requestUpdate();
      }), t.addController(this)) : console.warn("ResizeController error: browser does not support ResizeObserver.");
    }
    handleChanges(t) {
      this.value = this.callback?.(t, this.u);
    }
    hostConnected() {
      for (const t of this.t) this.observe(t);
    }
    hostDisconnected() {
      this.disconnect();
    }
    async hostUpdated() {
      !this.o && this.i && this.handleChanges([]), this.i = !1;
    }
    observe(t) {
      this.t.add(t), this.u.observe(t, this.l), this.i = !0, this.h.requestUpdate();
    }
    unobserve(t) {
      this.t.delete(t), this.u.unobserve(t);
    }
    disconnect() {
      this.u.disconnect();
    }
  }
  const Ao = {
      keyframeOptions: {
        duration: 2e3,
        direction: "alternate",
        composite: "add"
      },
      properties: ["left"]
    },
    _o = {
      keyframeOptions: {
        duration: 100,
        composite: "add"
      },
      properties: ["top"]
    };
  let wo = class extends ut {
    constructor() {
      super(...arguments), this._progressNum = 0, this.animKeyframeGantry = 0, this._isPrinting = !1, this._gantryAnimOptions = () => Object.assign(Object.assign({}, Ao), {
        onComplete: this._moveGantry,
        disabled: !(this.dimensions && this._isPrinting)
      }), this._onResizeEvent = () => {
        if (this._rootElement) {
          const t = this._rootElement.clientHeight,
            e = this._rootElement.clientWidth;
          this._setDimensions(e, t);
        }
      }, this._moveGantry = () => {
        this.animKeyframeGantry = this._isPrinting ? Number(!this.animKeyframeGantry) : 0;
      };
    }
    connectedCallback() {
      super.connectedCallback(), this.resizeObserver = new yo(this, {
        callback: this._onResizeEvent
      }), this.dimensions && this._isPrinting && this._moveGantry();
    }
    disconnectedCallback() {
      super.disconnectedCallback();
    }
    willUpdate(t) {
      var e;
      if (super.willUpdate(t), t.has("scaleFactor") && this._onResizeEvent(), t.has("hass") || t.has("printerEntities") || t.has("printerEntityIdPart")) {
        const t = ri(this.hass, this.printerEntities, this.printerEntityIdPart, "job_preview");
        this.imagePreviewUrl !== t && (this.imagePreviewUrl = t, this.imagePreviewBgUrl = this.imagePreviewUrl ? `url('${t}')` : void 0), this._progressNum = (null !== (e = mi(ni(this.hass, this.printerEntities, this.printerEntityIdPart, "job_progress", 0).state)) && void 0 !== e ? e : 0) / 100;
        const i = ui(ni(this.hass, this.printerEntities, this.printerEntityIdPart, "job_state").state.toLowerCase());
        this.dimensions && !this._isPrinting && i && this._moveGantry(), this._isPrinting = i;
      }
    }
    update(t) {
      if (super.update(t), (t.has("dimensions") || t.has("animKeyframeGantry") || t.has("hass")) && this.dimensions) {
        const e = -1 * this._progressNum * this.dimensions.BuildArea.height;
        je(this._elAcAPr_xaxis, Object.assign(Object.assign({}, this.dimensions.XAxis), {
          top: this.dimensions.XAxis.top + e
        })), je(this._elAcAPr_gantry, Object.assign(Object.assign({}, this.dimensions.Gantry), {
          left: 0 !== this.animKeyframeGantry ? this.dimensions.Gantry.left + this.dimensions.BuildPlate.width : this.dimensions.Gantry.left,
          top: this.dimensions.Gantry.top + e
        })), je(this._elAcAPr_animprint, {
          height: 100 * this._progressNum + "%"
        }), t.has("dimensions") && this.dimensions && (je(this._elAcAPr_scalable, Object.assign({}, this.dimensions.Scalable)), je(this._elAcAPr_frame, Object.assign({}, this.dimensions.Frame)), je(this._elAcAPr_hole, Object.assign({}, this.dimensions.Hole)), je(this._elAcAPr_buildarea, Object.assign({}, this.dimensions.BuildArea)), je(this._elAcAPr_buildplate, Object.assign({}, this.dimensions.BuildPlate)), je(this._elAcAPr_nozzle, Object.assign({}, this.dimensions.Nozzle)));
      }
    }
    render() {
      const t = {
        "background-image": this.imagePreviewBgUrl
      };
      return G`
      <div class="ac-printercard-animatedprinter">
        ${this.dimensions ? G` <div class="ac-apr-scalable">
              <div class="ac-apr-frame">
                <div class="ac-apr-hole"></div>
              </div>
              <div class="ac-apr-buildarea">
                <div class="ac-apr-animprint">
                  ${this.imagePreviewBgUrl ? G`
                        <div
                          class="ac-apr-imgprev"
                          style=${zn(t)}
                        ></div>
                      ` : Z}
                </div>
              </div>
              <div class="ac-apr-buildplate"></div>
              <div
                class="ac-apr-xaxis"
                ${so(Object.assign({}, _o))}
              ></div>
              <div
                class="ac-apr-gantry"
                ${so(Object.assign({}, _o))}
                ${so(this._gantryAnimOptions)}
              >
                <div class="ac-apr-nozzle"></div>
              </div>
            </div>` : Z}
      </div>
    `;
    }
    _setDimensions(t, e) {
      this.dimensions = function (t, e, i) {
        const r = e.height / (t.top.height + t.bottom.height + t.left.height),
          n = e.width / (t.top.width + t.left.width + t.right.width),
          o = new bo(Math.min(r, n) * i),
          s = o.val(t.top.width),
          a = o.val(t.top.height + t.bottom.height + t.left.height),
          l = o.val(t.top.width - (t.left.width + t.right.width)),
          c = o.val(t.left.height),
          h = o.val(t.left.width),
          d = o.val(t.top.height),
          p = o.val(t.top.height - t.buildplate.verticalOffset) + c,
          u = p + o.val((t.xAxis.extruder.height - t.xAxis.height) / 2 - (t.xAxis.extruder.height + 12)),
          g = o.val(t.buildplate.maxWidth),
          m = o.val(t.buildplate.maxHeight),
          v = o.val(t.left.width + (o.og(l) - t.buildplate.maxWidth) / 2),
          b = p - o.val(t.buildplate.maxHeight),
          f = g,
          y = v,
          A = p,
          _ = o.val(t.xAxis.width),
          w = o.val(t.xAxis.height),
          x = o.val(t.xAxis.offsetLeft),
          P = _,
          E = w,
          S = o.val(t.xAxis.extruder.width),
          C = o.val(t.xAxis.extruder.height),
          F = y - S / 2,
          T = F + g,
          k = o.val(12),
          D = o.val(12),
          K = A - C - D;
        return {
          Scalable: {
            width: s,
            height: a
          },
          Frame: {
            width: s,
            height: a
          },
          Hole: {
            width: l,
            height: c,
            left: h,
            top: d
          },
          BuildArea: {
            width: g,
            height: m,
            left: v,
            top: b
          },
          BuildPlate: {
            width: f,
            left: y,
            top: A
          },
          XAxis: {
            width: _,
            height: w,
            left: x,
            top: K + .7 * C - w / 2
          },
          Track: {
            width: P,
            height: E
          },
          Basis: {
            Y: p,
            X: u
          },
          Gantry: {
            width: S,
            height: C,
            left: F,
            top: K
          },
          Nozzle: {
            width: k,
            height: D,
            left: (S - k) / 2,
            top: C
          },
          GantryMaxLeft: T
        };
      }(this.printerConfig, {
        width: t,
        height: e
      }, this.scaleFactor || 1);
    }
    static get styles() {
      return p`
      :host {
        display: block;
        width: 100%;
        height: 100%;
        box-sizing: border-box;
      }

      .ac-printercard-animatedprinter {
        width: 100%;
        height: 100%;
        box-sizing: border-box;
        display: flex;
        justify-content: center;
        align-items: center;
      }

      .ac-apr-scalable {
        position: relative;
      }

      .ac-apr-frame {
        top: 0px;
        left: 0px;
        border-radius: 8px;
        background-color: #bbbbbb;
        position: absolute;
      }

      .ac-apr-hole {
        position: absolute;
        top: 0px;
        left: 0px;
        background-color: var(
          --ha-card-background,
          var(--card-background-color, white)
        );
        border-radius: 8px;
      }

      .ac-apr-buildarea {
        background-color: rgba(0, 0, 0, 0.075);
        box-sizing: border-box;
        position: absolute;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        align-items: center;
        border-radius: 8px;
        overflow: hidden;
      }

      .ac-apr-buildplate {
        box-sizing: border-box;
        border-radius: 8px;
        position: absolute;
        background-color: #333333;
        height: 8px;
      }

      .ac-apr-xaxis {
        position: absolute;
        border-radius: 8px;
        background-color: #aaaaaa;
      }

      .ac-apr-animprint {
        background-color: var(--primary-text-color);
        width: 100%;
      }

      .ac-apr-imgprev {
        height: 100%;
        width: 100%;
        background-size: 100%;
        background-repeat: no-repeat;
        background-position-y: 100%;
      }

      .ac-apr-gantry {
        background-color: #333333;
        border-radius: 4px;
        box-sizing: border-box;
        position: absolute;
      }

      .ac-apr-nozzle {
        background-color: #aaaaaa;
        position: absolute;
        width: 12px;
        height: 12px;
        clip-path: polygon(100% 0, 100% 50%, 50% 75%, 0 50%, 0 0);
      }
    `;
    }
  };
  n([At(".ac-printercard-animatedprinter")], wo.prototype, "_rootElement", void 0), n([At(".ac-apr-scalable")], wo.prototype, "_elAcAPr_scalable", void 0), n([At(".ac-apr-frame")], wo.prototype, "_elAcAPr_frame", void 0), n([At(".ac-apr-hole")], wo.prototype, "_elAcAPr_hole", void 0), n([At(".ac-apr-buildarea")], wo.prototype, "_elAcAPr_buildarea", void 0), n([At(".ac-apr-animprint")], wo.prototype, "_elAcAPr_animprint", void 0), n([At(".ac-apr-buildplate")], wo.prototype, "_elAcAPr_buildplate", void 0), n([At(".ac-apr-xaxis")], wo.prototype, "_elAcAPr_xaxis", void 0), n([At(".ac-apr-gantry")], wo.prototype, "_elAcAPr_gantry", void 0), n([At(".ac-apr-nozzle")], wo.prototype, "_elAcAPr_nozzle", void 0), n([bt()], wo.prototype, "hass", void 0), n([bt({
    attribute: "scale-factor"
  })], wo.prototype, "scaleFactor", void 0), n([bt({
    attribute: "printer-config"
  })], wo.prototype, "printerConfig", void 0), n([bt({
    attribute: "printer-entities"
  })], wo.prototype, "printerEntities", void 0), n([bt({
    attribute: "printer-entity-id-part"
  })], wo.prototype, "printerEntityIdPart", void 0), n([ft()], wo.prototype, "dimensions", void 0), n([ft()], wo.prototype, "resizeObserver", void 0), n([ft()], wo.prototype, "_progressNum", void 0), n([ft()], wo.prototype, "animKeyframeGantry", void 0), n([ft()], wo.prototype, "_isPrinting", void 0), n([ft()], wo.prototype, "imagePreviewUrl", void 0), n([ft()], wo.prototype, "imagePreviewBgUrl", void 0), wo = n([Si("anycubic-printercard-animated_printer")], wo);
  let xo = class extends ut {
    constructor() {
      super(...arguments), this._viewClick = () => {
        this.toggleVideo && this.toggleVideo();
      };
    }
    render() {
      return G`
      <div class="ac-printercard-printerview" @click=${this._viewClick}>
        <anycubic-printercard-animated_printer
          .hass=${this.hass}
          .scaleFactor=${this.scaleFactor}
          .printerEntities=${this.printerEntities}
          .printerEntityIdPart=${this.printerEntityIdPart}
          .printerConfig=${fo}
        ></anycubic-printercard-animated_printer>
      </div>
    `;
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
      }

      .ac-printercard-printerview {
        height: 100%;
        box-sizing: border-box;
      }
    `;
    }
  };
  n([bt()], xo.prototype, "hass", void 0), n([bt({
    attribute: "toggle-video",
    type: Function
  })], xo.prototype, "toggleVideo", void 0), n([bt({
    attribute: "printer-entities"
  })], xo.prototype, "printerEntities", void 0), n([bt({
    attribute: "printer-entity-id-part"
  })], xo.prototype, "printerEntityIdPart", void 0), n([bt({
    attribute: "scale-factor"
  })], xo.prototype, "scaleFactor", void 0), xo = n([Si("anycubic-printercard-printer_view")], xo);
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const Po = (t, e, i) => {
      const r = new Map();
      for (let n = e; n <= i; n++) r.set(t[n], n);
      return r;
    },
    Eo = Fn(class extends Tn {
      constructor(t) {
        if (super(t), t.type !== Cn) throw Error("repeat() can only be used in text expressions");
      }
      dt(t, e, i) {
        let r;
        void 0 === i ? i = e : void 0 !== e && (r = e);
        const n = [],
          o = [];
        let s = 0;
        for (const e of t) n[s] = r ? r(e, s) : s, o[s] = i(e, s), s++;
        return {
          values: o,
          keys: n
        };
      }
      render(t, e, i) {
        return this.dt(t, e, i).values;
      }
      update(t, [e, i, r]) {
        const n = (t => t._$AH)(t),
          {
            values: o,
            keys: s
          } = this.dt(e, i, r);
        if (!Array.isArray(n)) return this.ut = s, o;
        const a = this.ut ??= [],
          l = [];
        let c,
          h,
          d = 0,
          p = n.length - 1,
          u = 0,
          g = o.length - 1;
        for (; d <= p && u <= g;) if (null === n[d]) d++;else if (null === n[p]) p--;else if (a[d] === s[u]) l[u] = Un(n[d], o[u]), d++, u++;else if (a[p] === s[g]) l[g] = Un(n[p], o[g]), p--, g--;else if (a[d] === s[g]) l[g] = Un(n[d], o[g]), Hn(t, l[g + 1], n[d]), d++, g--;else if (a[p] === s[u]) l[u] = Un(n[p], o[u]), Hn(t, n[d], n[p]), p--, u++;else if (void 0 === c && (c = Po(s, u, g), h = Po(a, d, p)), c.has(a[d])) {
          if (c.has(a[p])) {
            const e = h.get(s[u]),
              i = void 0 !== e ? n[e] : null;
            if (null === i) {
              const e = Hn(t, n[d]);
              Un(e, o[u]), l[u] = e;
            } else l[u] = Un(i, o[u]), Hn(t, n[d], i), n[e] = null;
            u++;
          } else Mn(n[p]), p--;
        } else Mn(n[d]), d++;
        for (; u <= g;) {
          const e = Hn(t, l[g + 1]);
          Un(e, o[u]), l[u++] = e;
        }
        for (; d <= p;) {
          const t = n[d++];
          null !== t && Mn(t);
        }
        return this.ut = s, In(t, l), Q;
      }
    });
  let So = class extends ut {
    render() {
      const t = {
        width: String(this.progress) + "%"
      };
      return G`
      <div class="ac-stat-line">
        <p class="ac-stat-heading">${this.name}</p>
        <div class="ac-stat-value">
          <div class="ac-progress-bar">
            <div class="ac-stat-text">${this.value}</div>
            <div
              class="ac-progress-line"
              style=${zn(t)}
            ></div>
          </div>
        </div>
      </div>
    `;
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
      }

      .ac-stat-line {
        box-sizing: border-box;
        display: flex;
        width: 100%;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        margin: 2px 0;
      }

      .ac-stat-value {
        margin: 0;
        display: inline-block;
        max-width: calc(100% - 120px);
        width: 100%;
        position: relative;
      }

      .ac-stat-text {
        margin: 0;
        font-size: 16px;
        display: block;
        position: relative;
        top: 3px;
        left: 0px;
        z-index: 1;
        text-align: center;
      }

      .ac-stat-heading {
        margin: 0;
        font-size: 16px;
        display: block;
        font-weight: bold;
      }

      .ac-progress-bar {
        display: block;
        width: 100%;
        height: 30px;
        background-color: #8b8b8b6e;
        position: relative;
      }

      .ac-progress-line {
        position: absolute;
        top: 0px;
        left: 0px;
        display: block;
        height: 100%;
        background-color: #ee8f36e6;
        border-right: 2px solid #ffd151e6;
        box-shadow: 4px 0px 6px 0px rgb(255 245 126 / 25%);
      }
    `;
    }
  };
  n([bt({
    type: String
  })], So.prototype, "name", void 0), n([bt({
    type: Number
  })], So.prototype, "value", void 0), n([bt({
    type: Number
  })], So.prototype, "progress", void 0), So = n([Si("anycubic-printercard-progress-line")], So);
  let Co = class extends ut {
    constructor() {
      super(...arguments), this.unit = "";
    }
    render() {
      return G`
      <div class="ac-stat-line">
        <p class="ac-stat-text ac-stat-heading">${this.name}</p>
        <p class="ac-stat-text">${this.value}${this.unit}</p>
      </div>
    `;
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
      }

      .ac-stat-line {
        box-sizing: border-box;
        display: flex;
        width: 100%;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        margin: 2px 0;
      }

      .ac-stat-text {
        margin: 0;
        font-size: 16px;
        display: inline-block;
        max-width: calc(100% - 120px);
        text-align: right;
        word-wrap: break-word;
      }

      .ac-stat-heading {
        font-weight: bold;
        max-width: unset;
        overflow: unset;
      }
    `;
    }
  };
  n([bt({
    type: String
  })], Co.prototype, "name", void 0), n([bt({
    type: String
  })], Co.prototype, "value", void 0), n([bt({
    type: String
  })], Co.prototype, "unit", void 0), Co = n([Si("anycubic-printercard-stat-line")], Co);
  let Fo = class extends ut {
    render() {
      return G`<anycubic-printercard-stat-line
      .name=${this.name}
      .value=${_i(this.temperatureEntity, this.temperatureUnit, this.round)}
    ></anycubic-printercard-stat-line>`;
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
      }
    `;
    }
  };
  n([bt({
    type: String
  })], Fo.prototype, "name", void 0), n([bt({
    attribute: "temperature-entity"
  })], Fo.prototype, "temperatureEntity", void 0), n([bt({
    type: Boolean
  })], Fo.prototype, "round", void 0), n([bt({
    attribute: "temperature-unit",
    type: String
  })], Fo.prototype, "temperatureUnit", void 0), Fo = n([Si("anycubic-printercard-stat-temperature")], Fo);
  let To = class extends ut {
    constructor() {
      super(...arguments), this.running = !0, this.lastIntervalId = -1;
    }
    willUpdate(t) {
      super.willUpdate(t), t.has("timeEntity") && (-1 !== this.lastIntervalId && (clearInterval(this.lastIntervalId), this.lastIntervalId = -1), this.currentTime = function (t, e = !1) {
        if ("string" != typeof (null == t ? void 0 : t.state) || !t.state.trim()) return;
        const i = t.state.trim(),
          r = i.match(/^(?:(\d+) days?, )?(\d+):(\d{2}):(\d{2}(?:\.\d+)?)$/);
        let n;
        if (r) {
          const [, t, e, i, o] = r;
          if (Number(i) >= 60 || Number(o) >= 60) return;
          n = 86400 * Number(t || 0) + 3600 * Number(e) + 60 * Number(i) + Number(o);
        } else n = Number(i) * (e ? 1 : 60);
        return Number.isFinite(n) && n >= 0 ? n : void 0;
      }(this.timeEntity, this.isSeconds), this._updateInterval());
    }
    connectedCallback() {
      super.connectedCallback(), this._updateInterval();
    }
    updated(t) {
      super.updated(t), t.has("running") && this._updateInterval();
    }
    _updateInterval() {
      this.running && void 0 !== this.currentTime ? -1 === this.lastIntervalId && (this.lastIntervalId = setInterval(() => {
        this._incTime();
      }, 1e3)) : -1 !== this.lastIntervalId && (clearInterval(this.lastIntervalId), this.lastIntervalId = -1);
    }
    disconnectedCallback() {
      super.disconnectedCallback(), -1 !== this.lastIntervalId && (clearInterval(this.lastIntervalId), this.lastIntervalId = -1);
    }
    render() {
      return G`<anycubic-printercard-stat-line
      .name=${this.name}
      .value=${fi(this.currentTime, this.timeType, this.round, this.use_24hr)}
    ></anycubic-printercard-stat-line>`;
    }
    _incTime() {
      void 0 !== this.currentTime && Number.isFinite(this.currentTime) && (this.currentTime = Math.max(0, this.currentTime + this.direction));
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
      }
    `;
    }
  };
  n([bt({
    attribute: "time-entity"
  })], To.prototype, "timeEntity", void 0), n([bt({
    attribute: "time-type"
  })], To.prototype, "timeType", void 0), n([bt({
    type: String
  })], To.prototype, "name", void 0), n([bt({
    type: Number
  })], To.prototype, "direction", void 0), n([bt({
    type: Boolean
  })], To.prototype, "round", void 0), n([bt({
    type: Boolean
  })], To.prototype, "use_24hr", void 0), n([bt({
    attribute: "is-seconds",
    type: Boolean
  })], To.prototype, "isSeconds", void 0), n([bt({
    type: Boolean
  })], To.prototype, "running", void 0), n([ft()], To.prototype, "currentTime", void 0), n([ft()], To.prototype, "lastIntervalId", void 0), To = n([Si("anycubic-printercard-stat-time")], To);
  let ko = class extends ut {
    constructor() {
      super(...arguments), this.round = !0, this.temperatureUnit = Ke.C, this._valDryProgress = 0, this._timersRunning = !1;
    }
    willUpdate(t) {
      var e;
      if (super.willUpdate(t), t.has("hass") || t.has("language") || t.has("printerEntities") || t.has("printerEntityIdPart")) {
        this._entETA = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "job_time_remaining"), this._entElapsed = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "job_time_elapsed"), this._entRemaining = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "job_time_remaining"), this._entBedCurrent = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "hotbed_temperature"), this._entHotendCurrent = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "nozzle_temperature"), this._entBedTarget = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "target_hotbed_temperature"), this._entHotendTarget = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "target_nozzle_temperature");
        const t = Pn(this.hass, this.printerEntities, this.printerEntityIdPart, this.language);
        this._valStatus = t.status, this._timersRunning = t.printing, this._valOnline = t.online, this._valAvailability = t.availability, this._valJobName = xn(ni(this.hass, this.printerEntities, this.printerEntityIdPart, "job_name").state);
        const i = Ai(ni(this.hass, this.printerEntities, this.printerEntityIdPart, "job_current_layer").state);
        this._valCurrentLayer = void 0 !== i && Number.isInteger(i) && i >= 0 ? String(i) : "-";
        const r = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "job_speed_mode", "", {
            available_modes: [],
            print_speed_mode_code: -1
          }),
          n = Pi(r),
          o = null !== (e = r.attributes.print_speed_mode_code) && void 0 !== e ? e : 0;
        this._valSpeedMode = o >= 0 && o in n ? n[o] : "Unknown";
        const s = Ai(ni(this.hass, this.printerEntities, this.printerEntityIdPart, "fan_speed").state);
        this._valFanSpeed = void 0 === s ? "-" : String(s), this._valDryStatus = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "drying_active", "Drying", "Not Drying", "unknown");
        const a = Number(ni(this.hass, this.printerEntities, this.printerEntityIdPart, "drying_total_duration", 0).state),
          l = Number(ni(this.hass, this.printerEntities, this.printerEntityIdPart, "drying_remaining_time", 0).state);
        this._valDryRemain = isNaN(l) ? "" : `${l} Mins`, this._valDryProgress = !isNaN(a) && a > 0 ? l / a * 100 : 0, this._valOnTime = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "job_on_time", 0).state, this._valOffTime = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "job_off_time", 0).state, this._valBottomTime = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "job_bottom_time", 0).state, this._valModelHeight = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "job_model_height", 0).state, this._valBottomLayers = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "job_bottom_layers", 0).state, this._valZUpHeight = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "job_z_up_height", 0).state, this._valZUpSpeed = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "job_z_up_speed", 0).state, this._valZDownSpeed = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "job_z_down_speed", 0).state;
      }
      (t.has("language") || t.has("monitoredStats")) && (this._statTranslations = this.monitoredStats.reduce((t, e) => (t[e] = wn(`card.monitored_stats.${e}`, this.language), t), {}));
    }
    render() {
      return G`
      <div class="ac-stats-box ac-stats-section">
        ${this.showPercent ? G`
              <div class="ac-stats-box ac-stats-part-percent">
                <p class="ac-stats-part-percent-text">
                  ${vi(this.progressPercent, this.round)}
                </p>
              </div>
            ` : null}
        <div class="ac-stats-box ac-stats-section">${this._renderStats()}</div>
      </div>
    `;
    }
    _renderStats() {
      return Eo(this.monitoredStats, t => t, (t, e) => {
        switch (t) {
          case Me.Status:
            return G`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valStatus}
              ></anycubic-printercard-stat-line>
            `;
          case Me.ETA:
            return this._timersRunning ? G`
              <anycubic-printercard-stat-time
                .timeEntity=${this._entETA}
                .timeType=${t}
                .name=${this._statTranslations[t]}
                .direction=${0}
                .round=${this.round}
                .use_24hr=${this.use_24hr}
                .running=${this._timersRunning}
              ></anycubic-printercard-stat-time>
            ` : G`
                <anycubic-printercard-stat-line
                  .name=${this._statTranslations[t]}
                  .value=${"-"}
                ></anycubic-printercard-stat-line>
              `;
          case Me.Elapsed:
            return G`
              <anycubic-printercard-stat-time
                .timeEntity=${this._entElapsed}
                .timeType=${t}
                .name=${this._statTranslations[t]}
                .direction=${1}
                .round=${this.round}
                .use_24hr=${this.use_24hr}
                .running=${this._timersRunning}
              ></anycubic-printercard-stat-time>
            `;
          case Me.Remaining:
            return G`
              <anycubic-printercard-stat-time
                .timeEntity=${this._entRemaining}
                .timeType=${t}
                .name=${this._statTranslations[t]}
                .direction=${-1}
                .round=${this.round}
                .use_24hr=${this.use_24hr}
                .running=${this._timersRunning}
              ></anycubic-printercard-stat-time>
            `;
          case Me.BedCurrent:
            return G`
              <anycubic-printercard-stat-temperature
                .name=${this._statTranslations[t]}
                .temperatureEntity=${this._entBedCurrent}
                .round=${this.round}
                .temperatureUnit=${this.temperatureUnit}
              ></anycubic-printercard-stat-temperature>
            `;
          case Me.HotendCurrent:
            return G`
              <anycubic-printercard-stat-temperature
                .name=${this._statTranslations[t]}
                .temperatureEntity=${this._entHotendCurrent}
                .round=${this.round}
                .temperatureUnit=${this.temperatureUnit}
              ></anycubic-printercard-stat-temperature>
            `;
          case Me.BedTarget:
            return G`
              <anycubic-printercard-stat-temperature
                .name=${this._statTranslations[t]}
                .temperatureEntity=${this._entBedTarget}
                .round=${this.round}
                .temperatureUnit=${this.temperatureUnit}
              ></anycubic-printercard-stat-temperature>
            `;
          case Me.HotendTarget:
            return G`
              <anycubic-printercard-stat-temperature
                .name=${this._statTranslations[t]}
                .temperatureEntity=${this._entHotendTarget}
                .round=${this.round}
                .temperatureUnit=${this.temperatureUnit}
              ></anycubic-printercard-stat-temperature>
            `;
          case Me.PrinterOnline:
            return G`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valOnline}
              ></anycubic-printercard-stat-line>
            `;
          case Me.Availability:
            return G`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valAvailability}
              ></anycubic-printercard-stat-line>
            `;
          case Me.ProjectName:
            return G`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valJobName}
              ></anycubic-printercard-stat-line>
            `;
          case Me.CurrentLayer:
            return G`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valCurrentLayer}
              ></anycubic-printercard-stat-line>
            `;
          case Me.SpeedMode:
            return G`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valSpeedMode}
              ></anycubic-printercard-stat-line>
            `;
          case Me.FanSpeed:
            return G`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valFanSpeed}
                .unit=${"-" === this._valFanSpeed ? "" : "%"}
              ></anycubic-printercard-stat-line>
            `;
          case Me.DryingStatus:
            return G`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valDryStatus}
              ></anycubic-printercard-stat-line>
            `;
          case Me.DryingTime:
            return G`
              <anycubic-printercard-progress-line
                .name=${this._statTranslations[t]}
                .value=${this._valDryRemain}
                .progress=${this._valDryProgress}
              ></anycubic-printercard-progress-line>
            `;
          case Me.OnTime:
            return G`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valOnTime}
                .unit=${"s"}
              ></anycubic-printercard-stat-line>
            `;
          case Me.OffTime:
            return G`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valOffTime}
                .unit=${"s"}
              ></anycubic-printercard-stat-line>
            `;
          case Me.BottomTime:
            return G`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valBottomTime}
                .unit=${"s"}
              ></anycubic-printercard-stat-line>
            `;
          case Me.ModelHeight:
            return G`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valModelHeight}
                .unit=${"mm"}
              ></anycubic-printercard-stat-line>
            `;
          case Me.BottomLayers:
            return G`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valBottomLayers}
                .unit=${"layers"}
              ></anycubic-printercard-stat-line>
            `;
          case Me.ZUpHeight:
            return G`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valZUpHeight}
                .unit=${"mm"}
              ></anycubic-printercard-stat-line>
            `;
          case Me.ZUpSpeed:
            return G`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valZUpSpeed}
              ></anycubic-printercard-stat-line>
            `;
          case Me.ZDownSpeed:
            return G`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valZDownSpeed}
              ></anycubic-printercard-stat-line>
            `;
          default:
            return G`
              <anycubic-printercard-stat-line
                .name=${"Unknown"}
                .value=${"<unknown>"}
              ></anycubic-printercard-stat-line>
            `;
        }
      });
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
      }

      .ac-stats-box {
        box-sizing: border-box;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
      }

      .ac-stats-section {
        flex-direction: column;
        justify-content: center;
      }

      .ac-stats-part-percent {
        justify-content: center;
        margin-bottom: 20px;
      }
      .ac-stats-part-percent-text {
        margin: 0px;
        font-size: 42px;
        font-weight: bold;
        height: 44px;
        line-height: 44px;
      }
    `;
    }
  };
  n([bt()], ko.prototype, "hass", void 0), n([bt()], ko.prototype, "language", void 0), n([bt({
    attribute: "monitored-stats"
  })], ko.prototype, "monitoredStats", void 0), n([bt({
    attribute: "show-percent",
    type: Boolean
  })], ko.prototype, "showPercent", void 0), n([bt({
    type: Boolean
  })], ko.prototype, "round", void 0), n([bt({
    type: Boolean
  })], ko.prototype, "use_24hr", void 0), n([bt({
    attribute: "temperature-unit",
    type: String
  })], ko.prototype, "temperatureUnit", void 0), n([bt({
    attribute: "printer-entities"
  })], ko.prototype, "printerEntities", void 0), n([bt({
    attribute: "printer-entity-id-part"
  })], ko.prototype, "printerEntityIdPart", void 0), n([bt({
    attribute: "progress-percent"
  })], ko.prototype, "progressPercent", void 0), n([ft()], ko.prototype, "_statTranslations", void 0), n([ft()], ko.prototype, "_entETA", void 0), n([ft()], ko.prototype, "_entElapsed", void 0), n([ft()], ko.prototype, "_entRemaining", void 0), n([ft()], ko.prototype, "_entBedCurrent", void 0), n([ft()], ko.prototype, "_entHotendCurrent", void 0), n([ft()], ko.prototype, "_entBedTarget", void 0), n([ft()], ko.prototype, "_entHotendTarget", void 0), n([ft()], ko.prototype, "_valStatus", void 0), n([ft()], ko.prototype, "_valOnline", void 0), n([ft()], ko.prototype, "_valAvailability", void 0), n([ft()], ko.prototype, "_valJobName", void 0), n([ft()], ko.prototype, "_valCurrentLayer", void 0), n([ft()], ko.prototype, "_valSpeedMode", void 0), n([ft()], ko.prototype, "_valFanSpeed", void 0), n([ft()], ko.prototype, "_valDryStatus", void 0), n([ft()], ko.prototype, "_valDryRemain", void 0), n([ft()], ko.prototype, "_valDryProgress", void 0), n([ft()], ko.prototype, "_valOnTime", void 0), n([ft()], ko.prototype, "_valOffTime", void 0), n([ft()], ko.prototype, "_valBottomTime", void 0), n([ft()], ko.prototype, "_valModelHeight", void 0), n([ft()], ko.prototype, "_valBottomLayers", void 0), n([ft()], ko.prototype, "_valZUpHeight", void 0), n([ft()], ko.prototype, "_valZUpSpeed", void 0), n([ft()], ko.prototype, "_valZDownSpeed", void 0), n([ft()], ko.prototype, "_timersRunning", void 0), ko = n([Si("anycubic-printercard-stats-component")], ko);
  const Do = p`
  :host {
    display: none;
    position: fixed;
    z-index: 10;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    overflow: auto;
    background-color: rgb(0, 0, 0);
    background-color: rgba(0, 0, 0, 0.2);
    backdrop-filter: blur(3px);
  }

  .ac-modal-container {
    border-radius: 16px;
    background-color: var(--primary-background-color);
    margin: auto;
    padding: 50px;
    width: 80%;
    min-height: 150px;
    max-width: 600px;
    margin-top: 50px;
    box-shadow: 0px 0px 15px 5px rgba(0, 0, 0, 0.3);
  }

  .ac-modal-card {
    padding: 20px;
  }
  .ac-modal-close {
    color: #aaa;
    float: right;
    font-size: 28px;
    font-weight: bold;
  }

  .ac-modal-close:hover,
  .ac-modal-close:focus {
    color: black;
    text-decoration: none;
    cursor: pointer;
  }

  .ac-modal-label {
  }

  @media (max-width: 599px) {
    .ac-modal-container {
      width: 95%;
      padding: 6px;
    }
  }
`;
  let Ko = class extends ut {
    constructor() {
      super(...arguments), this._isActive = !1, this._setActive = () => {
        this._isActive = !0;
      }, this._setInactive = () => {
        this._isActive = !1;
      };
    }
    render() {
      const t = {
        filter: this._isActive ? "brightness(80%)" : "brightness(100%)"
      };
      return G`
      <button
        class="ac-ui-seld-select"
        style=${zn(t)}
        @mouseenter=${this._setActive}
        @mousedown=${this._setActive}
        @mouseup=${this._setInactive}
        @mouseleave=${this._setInactive}
      >
        ${this.item}
      </button>
    `;
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
      }

      .ac-ui-seld-select {
        width: 100%;
        border: none;
        outline: none;
        background: var(
          --ha-card-background,
          var(--card-background-color, white)
        );
        padding: 0 16px;
        box-sizing: border-box;
        font-size: 16px;
        font-weight: bold;
        line-height: 48px;
        text-align: left;
        cursor: pointer;
        color: var(--primary-text-color);
      }
    `;
    }
  };
  n([bt()], Ko.prototype, "item", void 0), n([ft()], Ko.prototype, "_isActive", void 0), Ko = n([Si("anycubic-ui-select-dropdown-item")], Ko);
  let Ho = class extends ut {
    constructor() {
      super(...arguments), this._active = !1, this._hidden = !1, this._showOptions = () => {
        this._hidden = !1;
      }, this._hideOptions = () => {
        this._hidden = !0;
      }, this._setActive = () => {
        this._active = !0;
      }, this._setInactive = () => {
        this._active = !1;
      }, this._selectItem = t => {
        if (!this.availableOptions) return;
        const e = t.currentTarget.item_key;
        this._selectedItem = this.availableOptions[e], ke(this, "ac-select-dropdown", {
          key: e,
          value: this.availableOptions[e]
        }), this._hidden = !0;
      };
    }
    async firstUpdated() {
      this._selectedItem = this.initialItem, this._hidden = !0, this._active = !1, this.requestUpdate();
    }
    render() {
      const t = {
          backgroundColor: this._active ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0.15)"
        },
        e = {
          opacity: this._hidden ? 0 : 1,
          transform: this._hidden ? "scaleY(0.0)" : "scaleY(1.0)"
        };
      return this.availableOptions ? G`
          <button
            class="ac-ui-select-button"
            style=${zn(t)}
            @click=${this._showOptions}
            @mouseenter=${this._setActive}
            @mouseleave=${this._setInactive}
          >
            ${this._selectedItem ? this._selectedItem : this.placeholder}
            <ha-svg-icon .path=${"M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z"}></ha-svg-icon>
          </button>
          <div class="ac-ui-select-options" style=${zn(e)}>
            ${this._renderOptions()}
          </div>
        ` : Z;
    }
    _renderOptions() {
      return co(Object.keys(this.availableOptions), (t, e) => G`
          <anycubic-ui-select-dropdown-item
            .item=${this.availableOptions[t]}
            .item_key=${t}
            @click=${this._selectItem}
          ></anycubic-ui-select-dropdown-item>
        `);
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        width: 100%;
        position: relative;
        background: var(
          --ha-card-background,
          var(--card-background-color, white)
        );
        border-radius: 8px;
      }

      .ac-ui-select-button {
        width: 100%;
        border: none;
        outline: none;
        padding: 0 16px;
        box-sizing: border-box;
        font-size: 16px;
        font-weight: bold;
        line-height: 48px;
        border-radius: 8px;
        text-align: left;
        cursor: pointer;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        background-color: rgba(0, 0, 0, 0.05);
        align-items: center;
        color: var(--primary-text-color);
      }

      .ac-ui-select-options {
        width: 100%;
        position: absolute;
        top: 0px;
        left: 0px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        border-radius: 8px;
        overflow: hidden;
        box-shadow:
          0px 10px 20px rgba(0, 0, 0, 0.19),
          0px 6px 6px rgba(0, 0, 0, 0.23);
        z-index: 11;
        opacity: 0;
        transform: scaleY(0);
        transform-origin: top center;
      }
    `;
    }
  };
  n([bt({
    attribute: "available-options"
  })], Ho.prototype, "availableOptions", void 0), n([bt()], Ho.prototype, "placeholder", void 0), n([bt({
    attribute: "initial-item"
  })], Ho.prototype, "initialItem", void 0), n([ft()], Ho.prototype, "_selectedItem", void 0), n([ft()], Ho.prototype, "_active", void 0), n([ft()], Ho.prototype, "_hidden", void 0), Ho = n([Si("anycubic-ui-select-dropdown")], Ho);
  const Uo = {
      keyframeOptions: {
        duration: 250,
        direction: "alternate",
        easing: "ease-in-out"
      },
      properties: ["height", "opacity", "scale"]
    },
    Bo = "drying_start_preset_1",
    Io = "drying_start_preset_2",
    Mo = "drying_start_preset_3",
    No = "drying_start_preset_4",
    Ro = "drying_stop",
    $o = "secondary_",
    zo = $o + Bo,
    Oo = $o + Io,
    Lo = $o + Mo,
    jo = $o + No,
    Vo = $o + Ro;
  let Xo = class extends ut {
    constructor() {
      super(...arguments), this.box_id = 0, this._dryingPresetId1 = Bo, this._dryingPresetId2 = Io, this._dryingPresetId3 = Mo, this._dryingPresetId4 = No, this._dryingStopId = Ro, this._hasDryingPreset1 = !1, this._hasDryingPreset2 = !1, this._hasDryingPreset3 = !1, this._hasDryingPreset4 = !1, this._hasDryingStop = !1, this._dryingPresetTemp1 = "", this._dryingPresetDur1 = "", this._dryingPresetTemp2 = "", this._dryingPresetDur2 = "", this._dryingPresetTemp3 = "", this._dryingPresetDur3 = "", this._dryingPresetTemp4 = "", this._dryingPresetDur4 = "", this._isOpen = !1, this._handleDryingPreset1 = () => {
        this._pressHassButton(this._dryingPresetId1), this._closeModal();
      }, this._handleDryingPreset2 = () => {
        this._pressHassButton(this._dryingPresetId2), this._closeModal();
      }, this._handleDryingPreset3 = () => {
        this._pressHassButton(this._dryingPresetId3), this._closeModal();
      }, this._handleDryingPreset4 = () => {
        this._pressHassButton(this._dryingPresetId4), this._closeModal();
      }, this._handleDryingStop = () => {
        this._pressHassButton(this._dryingStopId), this._closeModal();
      }, this._handleModalEvent = t => {
        const e = t;
        e.stopPropagation(), e.detail.modalOpen && (this._isOpen = !0, this.box_id = Number(e.detail.box_id));
      }, this._closeModal = t => {
        t && t.stopPropagation(), this._isOpen = !1, this.box_id = 0;
      }, this._cardClick = t => {
        t.stopPropagation();
      };
    }
    async firstUpdated() {
      this.addEventListener("click", t => {
        this._closeModal(t);
      });
    }
    connectedCallback() {
      var t;
      super.connectedCallback(), null === (t = this.parentElement) || void 0 === t || t.addEventListener("ac-mcbdry-modal", this._handleModalEvent);
    }
    disconnectedCallback() {
      var t;
      null === (t = this.parentElement) || void 0 === t || t.removeEventListener("ac-mcbdry-modal", this._handleModalEvent), super.disconnectedCallback();
    }
    willUpdate(t) {
      if (super.willUpdate(t), t.has("language") && (this._heading = wn("card.drying_settings.heading", this.language), this._buttonTextPreset = wn("card.drying_settings.button_preset", this.language), this._buttonTextMinutes = wn("card.drying_settings.button_minutes", this.language), this._buttonStopDrying = wn("card.drying_settings.button_stop_drying", this.language)), t.has("box_id") && (1 === this.box_id ? (this._dryingPresetId1 = zo, this._dryingPresetId2 = Oo, this._dryingPresetId3 = Lo, this._dryingPresetId4 = jo, this._dryingStopId = Vo) : (this._dryingPresetId1 = Bo, this._dryingPresetId2 = Io, this._dryingPresetId3 = Mo, this._dryingPresetId4 = No, this._dryingStopId = Ro)), t.has("hass") || t.has("selectedPrinterDevice") || t.has("printerEntities") || t.has("printerEntityIdPart") || t.has("box_id")) {
        const t = ei(this.hass, this.printerEntities, this.printerEntityIdPart, this._dryingPresetId1);
        this._hasDryingPreset1 = ii(t), this._dryingPresetTemp1 = String(t.attributes.temperature), this._dryingPresetDur1 = String(t.attributes.duration);
        const e = ei(this.hass, this.printerEntities, this.printerEntityIdPart, this._dryingPresetId2);
        this._hasDryingPreset2 = ii(e), this._dryingPresetTemp2 = String(e.attributes.temperature), this._dryingPresetDur2 = String(e.attributes.duration);
        const i = ei(this.hass, this.printerEntities, this.printerEntityIdPart, this._dryingPresetId3);
        this._hasDryingPreset3 = ii(i), this._dryingPresetTemp3 = String(i.attributes.temperature), this._dryingPresetDur3 = String(i.attributes.duration);
        const r = ei(this.hass, this.printerEntities, this.printerEntityIdPart, this._dryingPresetId4);
        this._hasDryingPreset4 = ii(r), this._dryingPresetTemp4 = String(r.attributes.temperature), this._dryingPresetDur4 = String(r.attributes.duration);
        const n = ei(this.hass, this.printerEntities, this.printerEntityIdPart, this._dryingStopId);
        this._hasDryingStop = ii(n);
      }
    }
    update(t) {
      super.update(t), this._isOpen ? this.style.display = "block" : this.style.display = "none";
    }
    render() {
      return G`
      <div
        class="ac-modal-container"
        style=${zn({
        height: "auto",
        opacity: 1,
        scale: 1
      })}
        ${so(Object.assign({}, Uo))}
      >
        <span class="ac-modal-close" @click=${this._closeModal}>&times;</span>
        <div class="ac-modal-card" @click=${this._cardClick}>
          ${this._renderCard()}
        </div>
      </div>
    `;
    }
    _renderCard() {
      return G`
      <div>
        <div class="ac-drying-header">${this._heading}</div>
        ${this._hasDryingPreset1 || this._hasDryingPreset2 || this._hasDryingPreset3 || this._hasDryingPreset4 ? Z : G`
              <p class="ac-drying-hint">
                ${wn("card.drying_settings.no_presets", this.language)}
                <a
                  href="/config/integrations/integration/anycubic_ha_integration"
                >
                  ${wn("card.drying_settings.open_options", this.language)}
                </a>
              </p>
            `}
        <div class="ac-drying-buttonscont">
          ${this._hasDryingPreset1 ? G`
                <div class="ac-drying-buttoncont">
                  <ha-control-button @click=${this._handleDryingPreset1}>
                    ${this._buttonTextPreset} 1<br />
                    ${this._dryingPresetDur1} ${this._buttonTextMinutes} @
                    ${this._dryingPresetTemp1}°C
                  </ha-control-button>
                </div>
              ` : Z}
          ${this._hasDryingPreset2 ? G`
                <div class="ac-drying-buttoncont">
                  <ha-control-button @click=${this._handleDryingPreset2}>
                    ${this._buttonTextPreset} 2<br />
                    ${this._dryingPresetDur2} ${this._buttonTextMinutes} @
                    ${this._dryingPresetTemp2}°C
                  </ha-control-button>
                </div>
              ` : Z}
          ${this._hasDryingPreset3 ? G`
                <div class="ac-drying-buttoncont">
                  <ha-control-button @click=${this._handleDryingPreset3}>
                    ${this._buttonTextPreset} 3<br />
                    ${this._dryingPresetDur3} ${this._buttonTextMinutes} @
                    ${this._dryingPresetTemp3}°C
                  </ha-control-button>
                </div>
              ` : Z}
          ${this._hasDryingPreset4 ? G`
                <div class="ac-drying-buttoncont">
                  <ha-control-button @click=${this._handleDryingPreset4}>
                    ${this._buttonTextPreset} 4<br />
                    ${this._dryingPresetDur4} ${this._buttonTextMinutes} @
                    ${this._dryingPresetTemp4}°C
                  </ha-control-button>
                </div>
              ` : Z}
          ${this._hasDryingStop ? G`
                <div class="ac-flex-break"></div>
                <div class="ac-drying-buttoncont">
                  <ha-control-button @click=${this._handleDryingStop}>
                    ${this._buttonStopDrying}
                  </ha-control-button>
                </div>
              ` : Z}
        </div>
      </div>
    `;
    }
    _pressHassButton(t) {
      const e = ei(this.hass, this.printerEntities, this.printerEntityIdPart, t);
      ii(e) && this.hass.callService("button", "press", {
        entity_id: e.entity_id
      }).then().catch(t => {});
    }
    static get styles() {
      return p`
      ${Do}

      .ac-drying-header {
        font-size: 24px;
        text-align: center;
        font-weight: 600;
      }

      .ac-drying-hint {
        max-width: 32rem;
        margin: 1rem auto 0;
        text-align: center;
      }

      ha-control-button {
        min-width: 150px;
        font-size: 14px;
        min-height: 55px;
        width: 100%;
        box-sizing: border-box;
      }

      .ac-flex-break {
        flex-basis: 100%;
        height: 0;
      }

      .ac-drying-buttonscont {
        display: flex;
        flex-wrap: wrap;
        margin-top: 30px;
        align-items: center;
        justify-content: center;
      }

      .ac-drying-buttoncont {
        width: 50%;
        margin: 0;
        position: relative;
        box-sizing: border-box;
        padding: 10px;
      }
    `;
    }
  };
  n([bt()], Xo.prototype, "hass", void 0), n([bt()], Xo.prototype, "language", void 0), n([bt({
    attribute: "selected-printer-device"
  })], Xo.prototype, "selectedPrinterDevice", void 0), n([bt({
    attribute: "printer-entities"
  })], Xo.prototype, "printerEntities", void 0), n([bt({
    attribute: "printer-entity-id-part"
  })], Xo.prototype, "printerEntityIdPart", void 0), n([ft()], Xo.prototype, "box_id", void 0), n([ft()], Xo.prototype, "_dryingPresetId1", void 0), n([ft()], Xo.prototype, "_dryingPresetId2", void 0), n([ft()], Xo.prototype, "_dryingPresetId3", void 0), n([ft()], Xo.prototype, "_dryingPresetId4", void 0), n([ft()], Xo.prototype, "_dryingStopId", void 0), n([ft()], Xo.prototype, "_hasDryingPreset1", void 0), n([ft()], Xo.prototype, "_hasDryingPreset2", void 0), n([ft()], Xo.prototype, "_hasDryingPreset3", void 0), n([ft()], Xo.prototype, "_hasDryingPreset4", void 0), n([ft()], Xo.prototype, "_hasDryingStop", void 0), n([ft()], Xo.prototype, "_dryingPresetTemp1", void 0), n([ft()], Xo.prototype, "_dryingPresetDur1", void 0), n([ft()], Xo.prototype, "_dryingPresetTemp2", void 0), n([ft()], Xo.prototype, "_dryingPresetDur2", void 0), n([ft()], Xo.prototype, "_dryingPresetTemp3", void 0), n([ft()], Xo.prototype, "_dryingPresetDur3", void 0), n([ft()], Xo.prototype, "_dryingPresetTemp4", void 0), n([ft()], Xo.prototype, "_dryingPresetDur4", void 0), n([ft()], Xo.prototype, "_isOpen", void 0), n([ft()], Xo.prototype, "_heading", void 0), n([ft()], Xo.prototype, "_buttonTextPreset", void 0), n([ft()], Xo.prototype, "_buttonTextMinutes", void 0), n([ft()], Xo.prototype, "_buttonStopDrying", void 0), Xo = n([Si("anycubic-printercard-multicolorbox_modal_drying")], Xo);
  const qo = t => Qo(255, Math.round(Number(t))),
    Wo = t => qo(255 * t),
    Go = t => Qo(1, t / 255),
    Qo = (t, e) => Math.max(0, Math.min(t, e)),
    Zo = t => void 0 === t ? 1 : ("string" == typeof t && t.indexOf("%") > 0 && (t = Number(t.split("%")[0]) / 100), t = Number(Number(t).toFixed(3)), isNaN(t) ? 1 : Qo(1, t)),
    Yo = {
      aliceblue: "#F0F8FF",
      antiquewhite: "#FAEBD7",
      aqua: "#00FFFF",
      aquamarine: "#7FFFD4",
      azure: "#F0FFFF",
      beige: "#F5F5DC",
      bisque: "#FFE4C4",
      black: "#000000",
      blanchedalmond: "#FFEBCD",
      blue: "#0000FF",
      blueviolet: "#8A2BE2",
      brown: "#A52A2A",
      burlywood: "#DEB887",
      cadetblue: "#5F9EA0",
      chartreuse: "#7FFF00",
      chocolate: "#D2691E",
      coral: "#FF7F50",
      cornflowerblue: "#6495ED",
      cornsilk: "#FFF8DC",
      crimson: "#DC143C",
      cyan: "#00FFFF",
      darkblue: "#00008B",
      darkcyan: "#008B8B",
      darkgoldenrod: "#B8860B",
      darkgray: "#A9A9A9",
      darkgrey: "#A9A9A9",
      darkgreen: "#006400",
      darkkhaki: "#BDB76B",
      darkmagenta: "#8B008B",
      darkolivegreen: "#556B2F",
      darkorange: "#FF8C00",
      darkorchid: "#9932CC",
      darkred: "#8B0000",
      darksalmon: "#E9967A",
      darkseagreen: "#8FBC8F",
      darkslateblue: "#483D8B",
      darkslategray: "#2F4F4F",
      darkslategrey: "#2F4F4F",
      darkturquoise: "#00CED1",
      darkviolet: "#9400D3",
      deeppink: "#FF1493",
      deepskyblue: "#00BFFF",
      dimgray: "#696969",
      dimgrey: "#696969",
      dodgerblue: "#1E90FF",
      firebrick: "#B22222",
      floralwhite: "#FFFAF0",
      forestgreen: "#228B22",
      fuchsia: "#FF00FF",
      gainsboro: "#DCDCDC",
      ghostwhite: "#F8F8FF",
      gold: "#FFD700",
      goldenrod: "#DAA520",
      gray: "#808080",
      grey: "#808080",
      green: "#008000",
      greenyellow: "#ADFF2F",
      honeydew: "#F0FFF0",
      hotpink: "#FF69B4",
      indianred: "#CD5C5C",
      indigo: "#4B0082",
      ivory: "#FFFFF0",
      khaki: "#F0E68C",
      lavender: "#E6E6FA",
      lavenderblush: "#FFF0F5",
      lawngreen: "#7CFC00",
      lemonchiffon: "#FFFACD",
      lightblue: "#ADD8E6",
      lightcoral: "#F08080",
      lightcyan: "#E0FFFF",
      lightgoldenrodyellow: "#FAFAD2",
      lightgray: "#D3D3D3",
      lightgrey: "#D3D3D3",
      lightgreen: "#90EE90",
      lightpink: "#FFB6C1",
      lightsalmon: "#FFA07A",
      lightseagreen: "#20B2AA",
      lightskyblue: "#87CEFA",
      lightslategray: "#778899",
      lightslategrey: "#778899",
      lightsteelblue: "#B0C4DE",
      lightyellow: "#FFFFE0",
      lime: "#00FF00",
      limegreen: "#32CD32",
      linen: "#FAF0E6",
      magenta: "#FF00FF",
      maroon: "#800000",
      mediumaquamarine: "#66CDAA",
      mediumblue: "#0000CD",
      mediumorchid: "#BA55D3",
      mediumpurple: "#9370DB",
      mediumseagreen: "#3CB371",
      mediumslateblue: "#7B68EE",
      mediumspringgreen: "#00FA9A",
      mediumturquoise: "#48D1CC",
      mediumvioletred: "#C71585",
      midnightblue: "#191970",
      mintcream: "#F5FFFA",
      mistyrose: "#FFE4E1",
      moccasin: "#FFE4B5",
      navajowhite: "#FFDEAD",
      navy: "#000080",
      oldlace: "#FDF5E6",
      olive: "#808000",
      olivedrab: "#6B8E23",
      orange: "#FFA500",
      orangered: "#FF4500",
      orchid: "#DA70D6",
      palegoldenrod: "#EEE8AA",
      palegreen: "#98FB98",
      paleturquoise: "#AFEEEE",
      palevioletred: "#DB7093",
      papayawhip: "#FFEFD5",
      peachpuff: "#FFDAB9",
      peru: "#CD853F",
      pink: "#FFC0CB",
      plum: "#DDA0DD",
      powderblue: "#B0E0E6",
      purple: "#800080",
      rebeccapurple: "#663399",
      red: "#FF0000",
      rosybrown: "#BC8F8F",
      royalblue: "#4169E1",
      saddlebrown: "#8B4513",
      salmon: "#FA8072",
      sandybrown: "#F4A460",
      seagreen: "#2E8B57",
      seashell: "#FFF5EE",
      sienna: "#A0522D",
      silver: "#C0C0C0",
      skyblue: "#87CEEB",
      slateblue: "#6A5ACD",
      slategray: "#708090",
      slategrey: "#708090",
      snow: "#FFFAFA",
      springgreen: "#00FF7F",
      steelblue: "#4682B4",
      tan: "#D2B48C",
      teal: "#008080",
      thistle: "#D8BFD8",
      tomato: "#FF6347",
      turquoise: "#40E0D0",
      violet: "#EE82EE",
      wheat: "#F5DEB3",
      white: "#FFFFFF",
      whitesmoke: "#F5F5F5",
      yellow: "#FFFF00",
      yellowgreen: "#9ACD32"
    };
  class Jo {
    constructor(t, e, i, r) {
      return Jo.isBaseConstructor(t) ? (this.r = qo(t.r), this.g = qo(t.g), this.b = qo(t.b), void 0 !== t.a && (this.a = Zo(t.a)), this) : Jo.parse(t, e, i, r);
    }
    static parse(t, e, i, r) {
      if (Jo.isBaseConstructor(t)) return new Jo(t);
      if (void 0 !== e && void 0 !== i) {
        let n = qo(t);
        return e = qo(e), i = qo(i), void 0 !== r && (r = Zo(r)), new Jo({
          r: n,
          g: e,
          b: i,
          a: r
        });
      }
      if (Array.isArray(t)) return Jo.fromArray(t);
      if ("string" == typeof t) {
        let i;
        if (void 0 !== e && Number(e) <= 1 && Number(e) >= 0 && (i = Number(e)), t.startsWith("#")) return Jo.fromHex(t, i);
        if (Yo[t.toLowerCase()]) return Jo.fromNamed(t, i);
        if (t.startsWith("rgb")) return Jo.fromRgbString(t);
        if ("transparent" === t) {
          let t, e, i, r;
          return t = e = i = r = 0, new Jo({
            r: t,
            g: e,
            b: i,
            a: r
          });
        }
        return null;
      }
      if ("object" == typeof t) {
        if (void 0 !== t.a && (this.a = Zo(t.a)), void 0 !== t.h) {
          let e = {};
          if (void 0 !== t.v) e = Jo.fromHsv(t);else {
            if (void 0 === t.l) return Jo.fromArray([0, 0, 0]);
            e = Jo.fromHsl(t);
          }
          return e.a = void 0 !== t.a ? Zo(t.a) : void 0, new Jo(e);
        }
        return void 0 !== t.c ? Jo.fromCMYK(t) : this;
      }
      return Jo.fromArray([0, 0, 0]);
    }
    static isBaseConstructor(t) {
      return "object" == typeof t && void 0 !== t.r && void 0 !== t.g && void 0 !== t.b;
    }
    static fromNamed(t, e) {
      return Jo.fromHex(Yo[t.toLowerCase()], e);
    }
    static fromArray(t) {
      t = t.filter(t => "" !== t && isFinite(t));
      const e = {
        r: qo(t[0]),
        g: qo(t[1]),
        b: qo(t[2])
      };
      return void 0 !== t[3] && (e.a = Zo(t[3])), new Jo(e);
    }
    static fromHex(t, e) {
      3 !== (t = t.replace("#", "")).length && 4 !== t.length || (t = t.split("").map(t => t + t).join(""));
      let i = t.match(/[A-Za-z0-9]{2}/g).map(t => parseInt(t, 16));
      return 4 === i.length ? i[3] /= 255 : void 0 !== e && (i[3] = e), Jo.fromArray(i);
    }
    static fromRgbString(t) {
      if (t.includes(",")) return Jo.fromArray(t.split("(")[1].split(")")[0].split(","));
      const e = t.replace("/", " ").split("(")[1].replace(")", "").split(" ").filter(t => "" !== t && isFinite(Number(t)));
      return Jo.fromArray(e);
    }
    static fromHsv({
      h: t,
      s: e,
      v: i
    }) {
      e /= 100, i /= 100;
      const r = Math.floor(t / 60 % 6),
        n = t / 60 - r,
        o = i * (1 - e),
        s = i * (1 - n * e),
        a = i * (1 - (1 - n) * e),
        l = [[i, a, o], [s, i, o], [o, i, a], [o, s, i], [a, o, i], [i, o, s]][r].map(t => Math.round(256 * t));
      return new Jo({
        r: qo(l[0]),
        g: qo(l[1]),
        b: qo(l[2])
      });
    }
    static fromHsl({
      h: t,
      s: e,
      l: i
    }) {
      e /= 100, i /= 100;
      const r = (1 - Math.abs(2 * i - 1)) * e,
        n = r * (1 - Math.abs(t / 60 % 2 - 1)),
        o = i - r / 2;
      let s = 0,
        a = 0,
        l = 0;
      return 0 <= t && t < 60 ? (s = r, a = n, l = 0) : 60 <= t && t < 120 ? (s = n, a = r, l = 0) : 120 <= t && t < 180 ? (s = 0, a = r, l = n) : 180 <= t && t < 240 ? (s = 0, a = n, l = r) : 240 <= t && t < 300 ? (s = n, a = 0, l = r) : 300 <= t && t < 360 && (s = r, a = 0, l = n), new Jo({
        r: Wo(o + s),
        g: Wo(o + a),
        b: Wo(o + l)
      });
    }
    static fromCMYK({
      c: t,
      m: e,
      y: i,
      k: r,
      a: n
    }) {
      const o = t => Wo(1 - Math.min(1, t / 100 * (1 - r) + r));
      return new Jo({
        r: o(t),
        b: o(e),
        g: o(i),
        a: n
      });
    }
    get alpha() {
      return void 0 === this.a ? 1 : this.a;
    }
    get rgb() {
      return [this.r, this.g, this.b];
    }
    get rgba() {
      return [this.r, this.g, this.b, this.alpha];
    }
    get rgbObj() {
      let {
        r: t,
        g: e,
        b: i
      } = this;
      return {
        r: t,
        g: e,
        b: i,
        a: this.alpha
      };
    }
    get css() {
      return this.rgbString;
    }
    get rgbString() {
      return void 0 === this.a ? `rgb(${this.rgb.join(",")})` : `rgba(${this.rgba.join(",")})`;
    }
    get rgbaString() {
      return `rgba(${this.rgba.join(",")})`;
    }
    get hex() {
      return `#${this.rgb.map(t => t.toString(16).padStart(2, "0")).join("")}`.toUpperCase();
    }
    get hexa() {
      return this.rgbaHex;
    }
    get rgbaHex() {
      let t = this.rgba;
      return t[3] = Wo(t[3]), `#${t.map(t => t.toString(16).padStart(2, "0")).join("")}`.toUpperCase();
    }
    get hsv() {
      const t = Go(this.r),
        e = Go(this.g),
        i = Go(this.b),
        r = Math.min(t, e, i),
        n = Math.max(t, e, i);
      let o;
      const s = n,
        a = n - r;
      o = 0 === a ? 0 : n === t ? (e - i) / a * 60 % 360 : n === e ? (i - t) / a * 60 + 120 : n === i ? (t - e) / a * 60 + 240 : 0, o < 0 && (o += 360);
      const l = 0 === n ? 0 : 1 - r / n;
      return {
        h: Math.round(o),
        s: Math.round(100 * l),
        v: Math.round(100 * s),
        a: this.alpha
      };
    }
    get hsl() {
      const t = Go(this.r),
        e = Go(this.g),
        i = Go(this.b),
        r = Math.max(t, e, i),
        n = Math.min(t, e, i);
      let o, s;
      const a = (r + n) / 2;
      if (r === n) o = s = 0;else {
        const l = r - n;
        switch (s = a > .5 ? l / (2 - r - n) : l / (r + n), r) {
          case t:
            o = (e - i) / l + (e < i ? 6 : 0);
            break;
          case e:
            o = (i - t) / l + 2;
            break;
          case i:
            o = (t - e) / l + 4;
        }
        o /= 6;
      }
      return {
        h: Math.round(360 * o),
        s: Math.round(100 * s),
        l: Math.round(100 * a),
        a: this.alpha
      };
    }
    get cmyk() {
      let t, e, i, r;
      const n = parseFloat(this.r) / 255,
        o = parseFloat(this.g) / 255,
        s = parseFloat(this.b) / 255;
      return r = 1 - Math.max(n, o, s), 1 === r ? t = e = i = 0 : (t = (1 - n - r) / (1 - r), e = (1 - o - r) / (1 - r), i = (1 - s - r) / (1 - r)), t = Math.round(100 * t), e = Math.round(100 * e), i = Math.round(100 * i), r = Math.round(100 * r), this.alpha ? {
        c: t,
        m: e,
        y: i,
        k: r,
        a: this.alpha
      } : {
        c: t,
        m: e,
        y: i,
        k: r
      };
    }
    get hslString() {
      const t = this.hsl;
      return `hsl(${t.h}, ${t.s}%, ${t.l}%)`;
    }
    get hslaString() {
      const t = this.hsl;
      return `hsla(${t.h}, ${t.s}%, ${t.l}%, ${t.a})`;
    }
    get cmykString() {
      const t = this.cmyk;
      return `cmyk(${t.c}%, ${t.m}%, ${t.y}%, ${t.k}%)`;
    }
    get cmykaString() {
      const t = this.cmyk;
      return `cmyka(${t.c}%, ${t.m}%, ${t.y}%, ${t.k}%, ${t.a})`;
    }
    toString(t = "rgb") {
      let e;
      switch (t) {
        case "rgb":
        default:
          e = this.rgbString;
          break;
        case "hex":
          e = this.hex;
          break;
        case "rgbaHex":
          e = this.hexa;
          break;
        case "hsl":
          e = this.hslString;
          break;
        case "hsla":
          e = this.hslaString;
          break;
        case "cmyk":
          e = this.cmykString;
          break;
        case "cmyka":
          e = this.cmykaString;
      }
      return e;
    }
    mix(t, e = .5) {
      const i = this.rgba;
      i[3] = Wo(i[3]);
      const r = new Jo(t).rgba;
      r[3] = Wo(r[3]), e = Zo(e);
      const n = i.map((t, i) => {
        const n = r[i],
          o = n < t,
          s = o ? t - n : n - t,
          a = Math.round(s * e);
        return o ? t - a : a + t;
      });
      return n[3] = Go(n[3]), Jo.fromArray(n);
    }
    adjustSatLum(t, e, i) {
      const r = this.hsl;
      let n = r[t],
        o = (i ? n : 100 - n) * e;
      return r[t] = Qo(100, i ? n - o : n + o), r.a = this.a, new Jo(r);
    }
    lighten(t, e = !1) {
      return this.adjustSatLum("l", t, e);
    }
    darken(t) {
      return this.lighten(t, !0);
    }
    saturate(t, e = !1) {
      return this.adjustSatLum("s", t, e);
    }
    desaturate(t) {
      return this.saturate(t, !0);
    }
    grayscale() {
      return this.desaturate(1);
    }
    rotate(t) {
      return this.hue(t);
    }
    hue(t) {
      const e = this.hsl;
      return e.h = Math.round(e.h + t) % 360, e.a = this.a, new Jo(e);
    }
    fadeIn(t, e) {
      let i = this.alpha;
      const {
        r,
        g: n,
        b: o
      } = this;
      let s = (1 - i) * t;
      return i = e ? i - s : i + s, Jo({
        r,
        g: n,
        b: o,
        a: i
      });
    }
    fadeOut(t) {
      return this.fadeIn(t, !0);
    }
    negate() {
      let t = this.rgb.map(t => 255 - t);
      return void 0 !== this.a && t.push(this.alpha), Jo.fromArray(t);
    }
  }
  const ts = (t, e, i = "color-update") => {
      const r = i.includes("color") ? {
          color: e
        } : e,
        n = new CustomEvent(i, {
          bubbles: !0,
          composed: !0,
          detail: r
        });
      t.dispatchEvent(n);
    },
    es = (t = 3, e) => {
      let i = 0,
        r = 100,
        n = 50,
        o = null,
        s = !1;
      e && (r = e.s, e.hasOwnProperty("v") ? (o = e.v, n = null, s = !0) : n = e.l);
      const a = [];
      let l, c;
      const h = (t, e) => `${t.css} ${(100 * e).toFixed(1)}%`;
      for (; i < 360;) l = Jo.parse(s ? {
        h: i,
        s: r,
        v: o
      } : {
        h: i,
        s: r,
        l: n
      }), c = i / 360, a.push(h(l, c)), i += t;
      return i = 359, l = Jo.parse(s ? {
        h: i,
        s: r,
        v: o
      } : {
        h: i,
        s: r,
        l: n
      }), c = 1, a.push(h(l, c)), a.join(", ");
    },
    is = G`<svg
  stroke="currentColor"
  fill="none"
  stroke-width="0"
  viewBox="0 0 24 24"
>
  <path d="M13 7H7V5H13V7Z" fill="currentColor"></path>
  <path d="M13 11H7V9H13V11Z" fill="currentColor"></path>
  <path d="M7 15H13V13H7V15Z" fill="currentColor"></path>
  <path
    fill-rule="evenodd"
    clip-rule="evenodd"
    d="M3 19V1H17V5H21V23H7V19H3ZM15 17V3H5V17H15ZM17 7V19H9V21H19V7H17Z"
    fill="currentColor"
  ></path>
</svg>`;
  class rs extends ut {
    static properties = {
      hue: {
        type: Number
      },
      color: {
        type: Object
      },
      gradient: {
        type: String,
        attribute: !1
      },
      sliderStyle: {
        type: String,
        attribute: !1
      },
      sliderBounds: {
        type: Object
      },
      width: {
        type: Number,
        attribute: !1
      }
    };
    static styles = p`
    :host > div {
      display: block;
      width: ${d(this.width)}px;
      height: 15px;
      cursor: pointer;
      position: relative;
    }

    :host .slider {
      position: absolute;
      top: -1px;
      height: 17px;
      width: 8px;
      margin-left: -4px;
      box-shadow:
        0 0 3px #111,
        inset 0 0 2px white;
    }
  `;
    constructor() {
      super(), this.gradient = {
        backgroundImage: `linear-gradient(90deg, ${es(24)})`
      }, this.width = 400, this.sliderStyle = {
        display: "none"
      };
    }
    firstUpdated() {
      const t = this.renderRoot.querySelector("lit-movable");
      t.onmovestart = () => {
        ts(this.renderRoot, {
          sliding: !0
        }, "sliding-hue");
      }, t.onmoveend = () => {
        ts(this.renderRoot, {
          sliding: !1
        }, "sliding-hue");
      }, t.onmove = ({
        posLeft: t
      }) => this.selectHue({
        offsetX: t
      }), this.sliderStyle = this.sliderCss(this.hue);
    }
    get sliderBounds() {
      const t = this.width / 360,
        e = Number(this.hue) * t;
      return {
        min: 0 - e,
        max: this.width - e,
        posLeft: e
      };
    }
    get sliderCss() {
      return t => {
        this.color.hsx && (t = this.color.hsx.h), void 0 === t && (t = this.color.hsl.h);
        return {
          backgroundColor: Jo.parse({
            h: t,
            s: 100,
            l: 50
          }).css
        };
      };
    }
    willUpdate(t) {
      if (t.get("hue") && isFinite(this.hue)) {
        if (this.color?.hsx) return;
        const t = this.hue;
        this.sliderStyle = this.sliderCss(t);
      }
    }
    selectHue(t) {
      const e = 360 / this.width,
        i = t.offsetX,
        r = Math.max(0, Math.min(359, Math.round(i * e))),
        n = this.renderRoot.querySelector("a"),
        o = new CustomEvent("hue-update", {
          bubbles: !0,
          composed: !0,
          detail: {
            h: r
          }
        });
      n.dispatchEvent(o), this.sliderStyle = this.sliderCss(r);
    }
    render() {
      return G` <div
      style=${zn(this.gradient)}
      class="bar"
      @click="${this.selectHue}"
    >
      <lit-movable
        horizontal="${this.sliderBounds.min}, ${this.sliderBounds.max}"
        posLeft="${this.sliderBounds.posLeft}"
      >
        <a class="slider" style=${zn(this.sliderCss(this.h))}></a>
      </lit-movable>
    </div>`;
    }
  }
  customElements.get("hue-bar") || customElements.define("hue-bar", rs);
  const ns = p`
  height: 100%;
  width: 100%;
  position: absolute;
  z-index: -1;
  background: linear-gradient(
      45deg,
      rgba(0, 0, 0, 0.125) 25%,
      transparent 0,
      transparent 75%,
      rgba(0, 0, 0, 0.125) 0,
      rgba(0, 0, 0, 0.125) 0
    ),
    linear-gradient(
      45deg,
      rgba(0, 0, 0, 0.125) 25%,
      transparent 0,
      transparent 75%,
      rgba(0, 0, 0, 0.125) 0,
      rgba(0, 0, 0, 0.125) 0
    ),
    #fff;
  background-repeat: repeat, repeat;
  background-position:
    0 0,
    6px 6px;
  background-size:
    12px 12px,
    12px 12px;
`,
    os = p`
  display: inline-block;
  width: 69px;
  padding: 0.325rem 0.5rem;
  font-size: 0.9rem;
  font-weight: 400;
  line-height: 1.5;
  color: var(--input-color);
  appearance: none;
  background-color: var(--input-bg);
  background-clip: padding-box;
  border: 1px solid var(--form-border-color);
  border-radius: 3px;
  transition:
    border-color 0.15s ease-in-out,
    box-shadow 0.15s ease-in-out;
`,
    ss = p`
  color: var(--input-active-color);
  background-color: var(--input-active-bg);
  border-color: var(--input-active-border-color);
  outline: 0;
  box-shadow: var(--input-active-box-shadow);
`,
    as = p`
  :host {
    --font-fam: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue",
      "Noto Sans", "Liberation Sans", Arial, sans-serif, "Apple Color Emoji",
      "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
    --bg-color: rgb(30 41 59);
    --label-color: #ccc;
    --form-border-color: #495057;
    --input-active-border-color: #86b7fe;
    --input-bg: #020617;
    --input-active-bg: #4682b4;
    --input-color: #ccc;
    --input-active-color: #333;
    --input-active-box-shadow: 0 2px 5px #ccc;
    --button-active-bg: #0c5b9d;
    --button-active-color: white;
    --outer-box-shadow: 0 4px 12px #111;
  }
  :host > .outer {
    position: relative;
    background-color: var(--bg-color);
    height: 250px;
    width: 400px;
    display: block;
    padding: 10px;
    margin: 10px;
    box-shadow: var(--outer-box-shadow);
  }
  .d-flex {
    display: flex;
    width: 100%;
    margin-top: 15px;
  }
  .w-30 {
    width: 30%;
  }
  .w-40 {
    width: 40%;
    position: relative;
    height: 210px;
  }
  :host .form-control {
    ${os}
  }
  :host .form-control:focus {
    ${ss}
  }
  :host label {
    width: 12px;
    display: inline-block;
    color: var(--label-color);
    font-family: var(--font-fam);
  }
  :host .hsl-mode {
    padding-left: 16px;
    margin-top: 18px;
  }
  :host .button {
    padding: 0.325rem 0.5rem;
    background-color: var(--input-bg);
    border: 1px solid var(--form-border-color);
    font-family: var(--font-fam);
    color: var(--input-color);
    cursor: pointer;
    font-size: 0.9rem;
  }
  :host div.hex {
    margin-top: 27px;
    white-space: nowrap;
    position: relative;
  }
  :host dialog {
    opacity: 0;
    width: 177px;
    position: absolute;
    bottom: 30px;
    left: 0px;
    z-index: 3;
    border: 1px solid transparent;
    outline: transparent;
    box-shadow: var(--outer-box-shadow);
    background-color: var(--input-bg);
    transition: opacity 0.3s;
  }
  :host dialog.open {
    opacity: 1;
  }
  :host dialog * {
    color: var(--input-color);
  }
  :host dialog a.copy-item {
    margin-bottom: 5px;
    white-space: nowrap;
    display: block;
    width: 180px;
    cursor: pointer;
  }
  :host dialog input.form-control {
    font-size: 12px;
    display: inline-block;
    vertical-align: middle;
    width: 132px;
    padding-bottom: 2px;
    border-bottom-right-radius: 4px;
    border-top-right-radius: 4px;
    pointer-events: none;
  }
  :host dialog button.button {
    display: inline-block;
    vertical-align: middle;
    margin-left: -5px;
    font-size: 12px;
    height: 27px;
    width: 27px;
    border-bottom-right-radius: 3px;
    border-top-right-radius: 3px;
    box-sizing: border-box;
    overflow: hidden;
    outline: none;
    background-color: transparent;
  }
  :host dialog a.copy-item:hover .button,
  :host dialog a.copy-item:hover input.form-control,
  :host dialog a.copy-item:hover path {
    color: var(--button-active-color);
    background-color: var(--button-active-bg);
    fill: var(--button-active-color);
    cursor: pointer;
  }
  :host dialog .button svg {
    height: 15px;
    width: 15px;
    margin-left: -3px;
  }
  :host div.hex input {
    border-bottom-right-radius: 0;
    border-top-right-radius: 0;
    vertical-align: middle;
    display: inline-block;
  }
  :host .button.copy {
    padding: 8px 6px 5px 5px;
    position: relative;
    position: relative;
    border-left: 0;
    border-bottom-right-radius: 3px;
    border-top-right-radius: 3px;
    height: 34px;
    display: inline-block;
    box-sizing: border-box;
    overflow: hidden;
    vertical-align: middle;
  }
  :host .button.copy svg {
    height: 16px;
    width: 15px;
    margin-right: -2px;
  }
  :host .button.copy span {
    font-size: 10px;
    position: relative;
    top: -3px;
  }
  :host a.button.l {
    border-top-left-radius: 3px;
    border-bottom-left-radius: 3px;
  }
  :host a.button.r {
    border-top-right-radius: 3px;
    border-bottom-right-radius: 3px;
    border-left: none;
  }
  :host a.button.active {
    color: #eee;
    background-color: var(--button-active-bg);
    cursor: default;
  }
  :host .ok {
    position: absolute;
    bottom: 0;
    right: 0;
  }
  :host .ok a {
    border-radius: 3px;
    padding: 6px 12px;
  }
  :host .swatch {
    height: 14px;
    width: 14px;
    display: inline-block;
    position: relative;
    top: 2px;
    margin-left: 3px;
  }
  :host .swatch span {
    position: absolute;
    z-index: 1;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
  }
  :host .swatch span.checky {
    ${ns}
    z-index: 0;
  }
`,
    ls = p`
  :host > div {
    margin-bottom: 8px;
    display: block;
    position: relative;
  }

  :host label {
    width: 12px;
    display: inline-block;
    color: var(--label-color);
    font-family: var(--font-fam);
  }

  :host .form-control {
    ${os}
  }

  :host .form-control:focus {
    ${ss}
  }

  :host .preview-bar {
    height: 4px;
    width: 85.5px;
    position: absolute;
    bottom: 0px;
    right: 17.5px;
    --pct: 0;
    pointer-events: none;
    z-index: 2;
  }

  :host .preview-bar:after {
    position: absolute;
    content: "";
    background-image: var(--preview);
    background-color: transparent;
    border-bottom-left-radius: 3px;
    border-bottom-right-radius: 3px;
    box-shadow: inset 0 -1px 1px var(--form-border-color);
    height: 100%;
    width: 100%;
  }

  :host > div.active .preview-bar {
    width: 128px;
    bottom: -23px;
    right: -9px;
    height: 10px;
    border: 8px solid var(--input-bg);
    box-shadow: var(--input-active-box-shadow);
    pointer-events: all;
    z-index: 2;
    cursor: pointer;
  }
  :host > div.active .preview-bar:after {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }
  :host .preview-bar .pct {
    bottom: -3px;
    margin-top: -0.75px;
    position: absolute;
    width: 3px;
    height: 11px;
    background: 0 0;
    left: var(--pct);
    display: inline-block;
    z-index: 3;
    pointer-events: none;
  }

  :host .preview-bar .pct:before {
    content: "";
    height: 7px;
    width: 5px;
    position: absolute;
    left: -2.5px;
    top: 2.5px;
    background-color: #fff;
    clip-path: polygon(50% 0, 100% 100%, 0 100%);
  }
  :host .active .preview-bar .pct:before {
    width: 7px;
    height: 11px;
    left: -3.5px;
    top: -1px;
  }
  :host .transparent-checks {
    ${ns}
    border-bottom-left-radius: 3px;
    border-bottom-right-radius: 3px;
  }
  :host div.active .transparent-checks {
    border-bottom-left-radius: 0px;
    border-bottom-right-radius: 0px;
  }
`,
    cs = {
      r: "R (red) channel",
      g: "G (green) channel",
      b: "B (blue) channel",
      h: "H (hue) channel",
      s: "S (saturation) channel",
      v: "V (value / brightness) channel",
      l: "L (luminosity) channel",
      a: "A (alpha / opacity) channel"
    };
  class hs extends ut {
    static properties = {
      group: {
        type: String
      },
      channel: {
        type: String
      },
      color: {
        type: Object
      },
      isHsl: {
        type: Boolean
      },
      c: {
        type: Object,
        state: !0,
        attribute: !1
      },
      previewGradient: {
        type: Object,
        state: !0,
        attribute: !1
      },
      active: {
        type: Boolean,
        state: !0,
        attribute: !1
      },
      max: {
        type: Number,
        state: !0,
        attribute: !1
      },
      v: {
        type: Number,
        state: !0,
        attribute: !1
      }
    };
    static styles = ls;
    clickPreview(t) {
      const e = Math.max(0, Math.min(t.offsetX, 128));
      let i = Math.round(e / 128 * this.max);
      "a" === this.channel && (i = Number((e / 127).toFixed(2))), this.valueChange(null, i), this.setActive(!1);
    }
    valueChange = (t, e = null) => {
      e = e ?? Number(this.renderRoot.querySelector("input").value), "a" === this.channel && (e /= 100), this.c[this.channel] = e;
      const i = Jo.parse(this.c);
      "rgb" !== this.group && (i.hsx = this.c), this.c = "rgb" === this.group ? this.color.rgbObj : this.isHsl ? this.color.hsl : this.color.hsv, ts(this.renderRoot, i);
    };
    setActive(t) {
      this.active = t, t && this.renderRoot.querySelector("input").select();
    }
    constructor() {
      super();
    }
    setPreviewGradient() {
      let t;
      t = "rgb" === this.group ? this.color.rgbObj : this.color.hsx ? this.color.hsx : this.isHsl ? this.color.hsl : this.color.hsv, this.c = t;
      const e = this.group,
        i = this.channel,
        r = "a" === i;
      this.v = t[i], r && (this.v *= 100);
      let n,
        o,
        s = 255;
      if ("rgb" !== e || "a" === i) {
        if ("h" === i) return s = this.max = 359, void (this.previewGradient = {
          "--preview": `linear-gradient(90deg, ${es(24, t)})`,
          "--pct": t.h / s * 100 + "%"
        });
        s = r ? 1 : 100;
      }
      if (this.max = s, n = {
        ...t
      }, o = n, n[this.channel] = 0, n = Jo.parse(n), o[this.channel] = s, o = Jo.parse(o), "l" === this.channel) {
        const e = {
          ...t
        };
        e.l = 50, this.previewGradient = {
          "--preview": `linear-gradient(90deg, ${n.hex}, ${Jo.parse(e).hex}, ${o.hex})`,
          "--pct": t[this.channel] / s * 100 + "%"
        };
      } else this.previewGradient = {
        "--preview": `linear-gradient(90deg, ${r ? n.css : n.hex}, ${r ? o.css : o.hex})`,
        "--pct": t[this.channel] / s * 100 + "%"
      };
    }
    willUpdate(t) {
      this.setPreviewGradient();
    }
    render() {
      const t = "a" === this.channel ? G`<div class="transparent-checks"></div>` : null,
        e = "a" === this.channel ? 100 : this.max;
      return G` <div class="${kn({
        active: this.active
      })}">
      <label for="channel_${this.ch}">${this.channel.toUpperCase()}</label>
      <input
        id="channel_${this.ch}"
        aria-label="${cs[this.channel]}"
        class="form-control"
        .value="${Math.round(this.v)}"
        type="number"
        min="0"
        max="${e}"
        @input="${this.valueChange}"
        @focus="${() => this.setActive(!0)}"
        @blur="${() => this.setActive(!1)}"
      />
      <div
        class="preview-bar"
        style="${zn(this.previewGradient)}"
        @mousedown="${this.clickPreview}"
      >
        <div class="pct"></div>
        ${t}
      </div>
    </div>`;
    }
  }
  customElements.get("color-input-channel") || customElements.define("color-input-channel", hs);
  class ds extends ut {
    static properties = {
      color: {
        type: Object
      },
      isHsl: {
        type: Boolean
      },
      size: {
        type: Number
      },
      debounceMode: {
        type: Boolean
      },
      ctx: {
        type: Object,
        state: !0,
        attribute: !1
      },
      hsw: {
        type: Object,
        state: !0,
        attribute: !1
      },
      circlePos: {
        type: Object,
        state: !0,
        attribute: !1
      }
    };
    static styles = p`
    :host .outer {
      position: absolute;
      top: 0;
      right: 0;
    }

    :host .outer canvas {
      height: inherit;
      width: inherit;
      cursor: pointer;
    }

    :host .circle {
      height: 12px;
      width: 12px;
      border: solid 2px #eee;
      border-radius: 50%;
      box-shadow:
        0 0 3px #000,
        inset 0 0 1px #fff;
      position: absolute;
      margin: -8px;
      mix-blend-mode: difference;
    }
  `;
    constructor() {
      super(), this.isHsl = !0, this.circlePos = {
        top: 0,
        left: 0,
        bounds: {
          x: "",
          y: ""
        }
      }, this.size = 160;
    }
    setColor(t) {
      ts(this.renderRoot, t);
    }
    setCircleCss(t, e) {
      const i = `${t}`,
        r = `${e}`,
        n = {
          x: `0, ${this.size}`,
          y: `0,${this.size}`
        };
      this.circlePos = {
        top: r,
        left: i,
        bounds: n
      };
    }
    pickCoord({
      offsetX: t,
      offsetY: e
    }) {
      const i = t,
        r = e,
        {
          size: n,
          hsw: o,
          isHsl: s,
          color: a
        } = this;
      let l = (n - r) / n;
      l = Math.round(100 * l);
      const c = Math.round(i / n * 100),
        h = {
          h: o.h,
          s: c,
          [s ? "l" : "v"]: l
        },
        d = s ? Jo.fromHsl(h) : Jo.fromHsv(h);
      this.setCircleCss(i, r), d.a = a.alpha, d.hsx = h, d.fromHSLCanvas = !0, this.setColor(d);
    }
    debouncePaintDetail(t) {
      clearTimeout(this.bouncer), this.bouncer = setTimeout(() => this.paintHSL(t, !0), 50), this.paintHSL(t, !1);
    }
    paintHSL(t, e = null) {
      if (this.debounceMode && null === e) return this.debouncePaintDetail(t);
      const {
        ctx: i,
        color: r,
        isHsl: n,
        size: o
      } = this;
      if (!i) return;
      const s = r;
      (t = t ?? n ? s.hsl : s.hsv).w = n ? t.l : t.v;
      const {
          h: a,
          s: l,
          w: c
        } = t,
        h = this.hsw = {
          h: a,
          s: l,
          w: c
        },
        d = o / 100,
        p = n ? (t, e, i) => `hsl(${t}, ${e}%, ${100 - i}%)` : (t, e, i) => Jo.fromHsv({
          h: t,
          s: e,
          v: 100 - i
        }).hex,
        u = !1 === e ? 4 : 1;
      for (let t = 0; t < 100; t += u) for (let e = 0; e < 100; e += u) i.fillStyle = p(a, t, e), i.fillRect(t, e, t + u, e + u);
      this.setCircleCss(h.s * d, o - t.w * d);
    }
    willUpdate(t) {
      if (t.has("color") || t.has("isHsl")) {
        if (this.color?.hsx) return this.color.fromHSLCanvas ? void delete this.color.fromHSLCanvas : this.paintHSL(this.color.hsx);
        this.paintHSL();
      }
    }
    firstUpdated(t) {
      const e = this.renderRoot.querySelector("canvas");
      this.ctx = e.getContext("2d"), this.paintHSL();
    }
    circleMove({
      posTop: t,
      posLeft: e
    }) {
      this.pickCoord({
        offsetX: e,
        offsetY: t
      });
    }
    render() {
      const t = {
          height: this.size + "p",
          width: this.size + "px"
        },
        {
          top: e,
          left: i,
          bounds: r
        } = this.circlePos;
      return G` <div
      class="outer"
      @click="${this.pickCoord}"
      style="${zn(t)}"
    >
      <canvas height="100" width="100"></canvas>
      <lit-movable
        boundsX="${r.x}"
        boundsY="${r.y}"
        posTop="${e}"
        posLeft="${i}"
        .onmove="${t => this.circleMove(t)}"
      >
        <div class="circle"></div>
      </lit-movable>
    </div>`;
    }
  }
  customElements.get("hsl-canvas") || customElements.define("hsl-canvas", ds);
  const ps = t => isFinite(t) ? Number(t) : Number(t.replace(/[^0-9.\-]/g, "")),
    us = t => (t = Number(t), (isNaN(t) || [void 0, null].includes(t)) && (t = 0), t);
  class gs {
    constructor(t, e) {
      this.x = us(t), this.y = us(e);
    }
    static fromPointerEvent(t) {
      const {
        pageX: e,
        pageY: i
      } = t;
      return new gs(e, i);
    }
    static fromElementStyle(t) {
      const e = ps(t.style.left ?? 0),
        i = ps(t.style.top ?? 0);
      return new gs(e, i);
    }
    static fromObject({
      x: t,
      y: e
    }) {
      return new gs(t, e);
    }
    get top() {
      return this.y;
    }
    set top(t) {
      this.y = t;
    }
    get left() {
      return this.x;
    }
    set left(t) {
      this.x = t;
    }
  }
  class ms {
    constructor(t = -1 / 0, e = 1 / 0) {
      this.min = t, this.max = e, this.attr = "";
    }
    get constrained() {
      return this.min === this.max;
    }
    get unconstrained() {
      return this.min === -1 / 0 && this.max === 1 / 0;
    }
    static fromString(t = null, e = 0) {
      if (!t) return new ms();
      if ("null" === t) return new ms(0, 0);
      const [i, r] = t.split(",").map(t => Number(t.trim()) + e),
        n = new ms(i, r);
      return n.attr = t, n;
    }
  }
  class vs extends ut {
    _target;
    _targetSelector = null;
    _boundsX = new ms();
    _boundsY = new ms();
    isMoving = !1;
    moveState = {};
    _vertical = null;
    _horizontal = null;
    _posTop = null;
    _posLeft = null;
    _grid = 1;
    pointerId;
    constructor() {
      super();
    }
    get vertical() {
      return this._vertical;
    }
    set vertical(t) {
      this.boundsY = t, this.boundsX = "null", this._vertical = t;
    }
    get horizontal() {
      return this._horizontal;
    }
    set horizontal(t) {
      this.boundsX = t, this.boundsY = "null", this._horizontal = t;
    }
    set posTop(t) {
      t = Number(t), this._posTop = t, this.target && (this.target.style.top = t + "px");
    }
    get posTop() {
      return this._posTop;
    }
    set posLeft(t) {
      t = Number(t), this._posLeft = t, this.target && (this.target.style.left = t + "px");
    }
    get posLeft() {
      return this._posLeft;
    }
    get grid() {
      return this._grid;
    }
    set grid(t) {
      this._grid = t > 0 && t < 1 / 0 ? t : 1;
    }
    get bounds() {
      return {
        left: this._boundsX,
        top: this._boundsY
      };
    }
    set targetSelector(t) {
      this._targetSelector = t, this._retryTarget = null === document.querySelector(t), this._target = document.querySelector(t);
    }
    get targetSelector() {
      return this._targetSelector;
    }
    get target() {
      return this._target ?? this;
    }
    set target(t) {
      this._target = t;
    }
    get boundsX() {
      return this._boundsX;
    }
    set boundsX(t) {
      this._boundsX = ms.fromString(t, ps(this.target?.style.left ?? 0)), this.bounds.left = this._boundsX;
    }
    get boundsY() {
      return this._boundsY;
    }
    set boundsY(t) {
      this._boundsY = ms.fromString(t, ps(this.target?.style.top ?? 0)), this.bounds.top = this._boundsY;
    }
    static properties = {
      posLeft: {
        type: Number
      },
      posTop: {
        type: Number
      },
      target: {
        type: Object,
        attribute: !1,
        state: !0
      },
      targetSelector: {
        type: String
      },
      bounds: {
        type: Object,
        attribute: !1,
        state: !0
      },
      boundsX: {
        type: String
      },
      boundsY: {
        type: String
      },
      vertical: {
        type: String
      },
      horizontal: {
        type: String
      },
      grid: {
        type: Number
      },
      shiftBehavior: {
        type: Boolean
      },
      disabled: {
        type: Boolean
      },
      eventsOnly: {
        type: Boolean
      },
      listening: {
        type: Boolean
      },
      onmovestart: {
        type: Object
      },
      onmoveend: {
        type: Object
      },
      onmove: {
        type: Object
      }
    };
    firstUpdated(t) {
      this._retryTarget && (this.target = document.querySelector(this.targetSelector));
      const {
          bounds: e,
          target: i,
          posTop: r,
          posLeft: n
        } = this,
        {
          offsetLeft: o,
          offsetTop: s,
          style: {
            left: a,
            top: l
          }
        } = this.target;
      i.classList.add("--movable-base"), this.renderRoot.addEventListener("pointerdown", t => this.pointerdown(t)), i.style.position = "absolute", i.style.cursor = "pointer", n ? i.style.left = n + "px" : !a && o && (i.style.left = o + "px", e.left.constrained && (e.left.min = e.left.max = o)), r ? i.style.top = r + "px" : !l && s && (i.style.top = s + "px", e.top.constrained && (e.top.min = e.top.max = s));
    }
    reposition(t) {
      if ("object" == typeof t) {
        const {
          eventsOnly: e,
          target: i
        } = this;
        this.posTop = t.top, this.posLeft = t.left, i && !e && (i.style.left = t.left + "px", i.style.top = t.top + "px");
      } else this.isMoving = t;
    }
    moveInit(t) {
      const e = this.moveState,
        {
          target: i,
          bounds: r
        } = this;
      e.mouseCoord = gs.fromPointerEvent(t), e.startCoord = gs.fromElementStyle(i), e.moveDist = new gs(0, 0), e.totalDist = new gs(0, 0), e.clickOffset = (t => {
        const e = gs.fromPointerEvent(t),
          i = t.target.getBoundingClientRect(),
          r = e.x - (i.left + document.body.scrollLeft),
          n = e.y - (i.top + document.body.scrollTop);
        return new gs(r, n);
      })(t), e.coords = gs.fromObject(e.startCoord), e.maxX = isFinite(r.left.min) && isFinite(r.left.max) ? r.left.min + r.left.max : 1 / 0, e.maxY = isFinite(r.top.min) && isFinite(r.top.max) ? r.top.min + r.top.max : 1 / 0, this.isMoving = !0, this.reposition(!0), this.eventBroker("movestart", t);
    }
    eventBroker(t, e) {
      this.moveState.posTop = this.posTop, this.moveState.posLeft = this.posLeft;
      const i = new CustomEvent(t, {
        bubbles: !0,
        composed: !0,
        detail: {
          ...e,
          ...this.moveState,
          element: this
        }
      });
      this.renderRoot.dispatchEvent(i);
      const r = this[`on${t}`];
      r && r({
        ...e,
        ...this.moveState,
        me: this
      });
    }
    unbind(t) {
      this.pointerId = null, document.body.removeEventListener("pointermove", t => this.motionHandler(t)), this.moveEnd(t);
    }
    moveEnd(t) {
      this.isMoving && (this.isMoving = this.moveState.isMoving = !1, this.reposition(!1), this.eventBroker("moveend", t));
    }
    motionHandler(t) {
      t.stopPropagation();
      const e = gs.fromPointerEvent(t),
        i = this.moveState,
        {
          grid: r,
          bounds: n,
          shiftBehavior: o,
          boundsX: s,
          boundsY: a
        } = this;
      if (i.moveDist = gs.fromObject({
        x: e.x - i.mouseCoord.x,
        y: e.y - i.mouseCoord.y
      }), i.mouseCoord = e, i.totalDist = gs.fromObject({
        x: i.totalDist.x + i.moveDist.x,
        y: i.totalDist.y + i.moveDist.y
      }), i.coords = gs.fromObject({
        x: Math.round(i.totalDist.x / r) * r + i.startCoord.x,
        y: Math.round(i.totalDist.y / r) * r + i.startCoord.y
      }), o && t.shiftKey && s.unconstrained && a.unconstrained) {
        const {
          x: t,
          y: e
        } = i.totalDist;
        Math.abs(t) > Math.abs(e) ? i.coords.top = i.startCoord.y : i.coords.left = i.startCoord.x;
      } else i.coords.y = Math.min(Math.max(n.top.min, i.coords.top), n.top.max), i.coords.x = Math.min(Math.max(n.left.min, i.coords.left), n.left.max);
      isFinite(i.maxX) && (i.pctX = Math.max(n.left.min, i.coords.left) / i.maxX), isFinite(i.maxY) && (i.pctY = Math.max(n.top.min, i.coords.top) / i.maxY), this.reposition(i.coords), this.eventBroker("move", t);
    }
    pointerdown(t) {
      document.body.setPointerCapture(t.pointerId), t.preventDefault(), t.stopPropagation(), void 0 !== t.pointerId && (this.pointerId = t.pointerId), this.listening || (document.body.addEventListener("pointerup", t => {
        this.isMoving && this.unbind(t);
      }, !1), document.body.addEventListener("pointermove", t => {
        void 0 !== this.pointerId && t.pointerId === this.pointerId && this.motionHandler(t);
      }, !1)), this.listening = !0, this.moveInit(t);
    }
    render() {
      return G`<slot></slot>`;
    }
  }
  window.customElements.get("lit-movable") || window.customElements.define("lit-movable", vs);
  class bs extends ut {
    static properties = {
      color: {
        type: Object,
        state: !0,
        attribute: !1
      },
      hex: {
        type: String,
        state: !0,
        attribute: !1
      },
      value: {
        type: String
      },
      isHsl: {
        type: Boolean,
        state: !0,
        attribute: !1
      },
      copied: {
        type: String
      },
      debounceMode: {
        type: Boolean
      },
      buttonDisabled: {
        attribute: "button-disabled",
        type: Boolean
      }
    };
    static styles = as;
    _color;
    constructor() {
      super(), this._color = Jo.parse(Yo.slateblue), this.isHsl = !0, this.buttonDisabled = !1;
    }
    firstUpdated(t) {
      this.debounceMode = !1, t.has("value") && (this.color = Jo.parse(this.value));
    }
    get color() {
      return this._color;
    }
    set color(t) {
      (t = t.hsx ? t : t.rgba ? Jo.parse(...t.rgba) : Jo.parse(t)) && (this.hex = t.hex, this._color = t, ts(this.renderRoot, t, "colorchanged"));
    }
    updateColor({
      detail: {
        color: t
      }
    }) {
      this.color = t;
    }
    setColor(t) {
      const e = this.renderRoot.querySelector("input#hex").value,
        i = Jo.parse(e);
      i ? this.color = i : console.log(`ignored unparsable input: ${e}`);
    }
    setHue({
      detail: {
        h: t
      }
    }) {
      let {
        s: e,
        l: i,
        a: r
      } = this.color.hsl;
      1 === r && (r = void 0), this.color = {
        h: t,
        s: e,
        l: i,
        a: r
      };
    }
    setHsl(t) {
      this.isHsl = t;
    }
    okColor() {
      ts(this.renderRoot, this.color, "colorpicked");
    }
    showCopyDialog() {
      if (this.copied = null, this.dlg = this.dlg ?? this.renderRoot.querySelector("dialog"), this.dlg.open) return this.dlg.classList.remove("open"), this.dlg.close();
      this.dlg.show(), this.dlg.classList.add("open");
    }
    clipboard(t) {
      const e = this.color.toString(t);
      window.navigator.clipboard.writeText(e).then(() => {
        this.hideCopyDialog(e);
      });
    }
    hideCopyDialog(t) {
      if (t) return this.copied = t, setTimeout(() => this.dlg.classList.remove("open"), 400), void setTimeout(() => this.hideCopyDialog(), 1200);
      this.dlg.classList.remove("open"), this.dlg.close(), this.copied = null;
    }
    setSliding({
      detail: t
    }) {
      this.debounceMode = t.sliding;
    }
    render() {
      const t = this.isHsl ? ["h", "s", "l"] : ["h", "s", "v"],
        e = {
          button: !0,
          active: !this.isHsl,
          l: !0
        },
        i = {
          button: !0,
          active: this.isHsl,
          r: !0
        },
        r = {
          backgroundColor: this.color
        },
        n = this.copied ? {
          textAlign: "center",
          display: "block"
        } : {
          display: "none"
        },
        o = this.debounceMode;
      return G` <div class="outer">
      <hue-bar
        @sliding-hue="${this.setSliding}"
        hue="${this.color.hsx ? this.color.hsx.h : this.color.hsl.h}"
        @hue-update="${this.setHue}"
        .color="${this.color}"
      ></hue-bar>
      <div class="d-flex">
        <div class="col w-30">
          ${["r", "g", "b", "a"].map(t => G`
              <color-input-channel
                group="rgb"
                channel="${t}"
                isHsl="${this.isHsl}"
                .color="${this.color}"
                @color-update="${this.updateColor}"
              />
            `)}
          <div class="hex">
            <dialog @blur="${() => this.hideCopyDialog()}" tabindex="0">
              <sub class="copied" style="${zn(n)}"
                >copied <em>${this.copied}</em></sub
              >
              ${this.copied ? G`` : G`
                    <a
                      class="copy-item"
                      @click=${t => this.clipboard("hex", t)}
                      id="copyHex"
                    >
                      <input
                        class="form-control"
                        disabled="disabled"
                        value="${this.color.hex}"
                      />
                      <button
                        title="Copy HEX String"
                        class="button"
                        tabindex="0"
                      >
                        ${is}
                      </button>
                    </a>
                    <a
                      class="copy-item"
                      @click=${t => this.clipboard("css", t)}
                      id="copyRgb"
                    >
                      <input
                        class="form-control"
                        disabled="disabled"
                        value="${this.color.css}"
                      />
                      <button
                        title="Copy RGB String"
                        class="button"
                        tabindex="0"
                      >
                        ${is}
                      </button>
                    </a>
                    <a
                      class="copy-item"
                      id="copyHsl"
                      @click=${t => this.clipboard(this.color.alpha < 1 ? "hsla" : "hsl", t)}
                    >
                      <input
                        class="form-control"
                        disabled="disabled"
                        value="${this.color.toString(this.color.alpha < 1 ? "hsla" : "hsl")}"
                      />
                      <button
                        title="Copy HSL String"
                        class="button"
                        tabindex="0"
                      >
                        ${is}
                      </button>
                    </a>
                  `}
            </dialog>
            <label for="hex">#</label>
            <input
              aria-label="Hexadecimal value (editable - accepts any valid color string)"
              @input="${this.setColor}"
              class="form-control"
              id="hex"
              placeholder="Set color"
              value="${this.hex}"
            /><a
              title="Show copy to clipboard menu"
              @click="${this.showCopyDialog}"
              class="button copy"
            >
              ${is}
              <span>&#11205;</span>
            </a>
          </div>
        </div>
        <div class="col w-30">
          ${t.map(t => G`
              <color-input-channel
                group="hsl"
                channel="${t}"
                .isHsl="${this.isHsl}"
                .color="${this.color}"
                @color-update="${this.updateColor}"
              />
            `)}
          <div class="hsl-mode">
            <a
              title="Use hue / saturation / value (brightness) mode"
              class="${kn(e)}"
              @click="${() => this.setHsl(!1)}"
              >HSV</a
            ><a
              title="Use hue / saturation / luminosity mode"
              class="${kn(i)}"
              @click="${() => this.setHsl(!0)}"
              >HSL</a
            >
          </div>
        </div>
        <div class="w-40">
          <hsl-canvas
            .debounceMode="${o}"
            size="${160}"
            .isHsl="${this.isHsl}"
            .color="${this.color}"
            @color-update="${this.updateColor}"
          ></hsl-canvas>
          <div class="ok">
            <a
              class="button"
              .disabled=${this.buttonDisabled}
              @click="${this.okColor}"
              >OK
              <span class="swatch">
                <span style="${zn(r)}"></span>
                <span class="checky"></span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>`;
    }
  }
  window.customElements.get("color-picker") || window.customElements.define("color-picker", bs);
  const fs = {
    keyframeOptions: {
      duration: 250,
      direction: "alternate",
      easing: "ease-in-out"
    },
    properties: ["height", "opacity", "scale"]
  };
  let ys = class extends ut {
    constructor() {
      super(...arguments), this.box_id = 0, this.spoolList = [], this.spool_index = -1, this.display_slot = -1, this._isOpen = !1, this._changingSlot = !1, this._colourPresetChange = t => {
        this.color = t.currentTarget.preset, this._elColorPicker && (this._elColorPicker.color = this.color);
      }, this._handleModalEvent = t => {
        var e;
        const i = t;
        i.stopPropagation(), i.detail.modalOpen && (this._isOpen = !0, this.box_id = Number(i.detail.box_id), this.spool_index = Number(i.detail.spool_index), this.display_slot = Number(null !== (e = i.detail.display_slot) && void 0 !== e ? e : this.spool_index + 1), this.material_type = Ei(i.detail.material_type), this.color = i.detail.color);
      }, this._handleDropdownEvent = t => {
        const e = t;
        e.stopPropagation(), e.detail.value && (this.material_type = Ei(e.detail.value));
      }, this._handleColourEvent = t => {
        const e = t;
        e.stopPropagation(), e.detail.color && (this.color = e.detail.color.rgb);
      }, this._handleColourPickEvent = t => {
        this._handleColourEvent(t), this._changingSlot || this._submitSlotChanges();
      }, this._handleSaveButton = () => {
        this._submitSlotChanges();
      }, this._closeModal = t => {
        t && t.stopPropagation(), this._isOpen = !1, this.spool_index = -1, this.display_slot = -1, this.material_type = void 0, this.color = void 0, this.box_id = 0;
      }, this._cardClick = t => {
        t.stopPropagation();
      };
    }
    async firstUpdated() {
      this.addEventListener("click", t => {
        this._closeModal(t);
      }), this.addEventListener("ac-select-dropdown", this._handleDropdownEvent), this.addEventListener("colorchanged", this._handleColourEvent), this.addEventListener("colorpicked", this._handleColourPickEvent);
    }
    connectedCallback() {
      var t;
      super.connectedCallback(), null === (t = this.parentElement) || void 0 === t || t.addEventListener("ac-mcb-modal", this._handleModalEvent);
    }
    disconnectedCallback() {
      var t;
      null === (t = this.parentElement) || void 0 === t || t.removeEventListener("ac-mcb-modal", this._handleModalEvent), super.disconnectedCallback();
    }
    willUpdate(t) {
      super.willUpdate(t), t.has("language") && (this._heading = wn("card.spool_settings.heading", this.language), this._labelSelectMaterial = wn("card.spool_settings.label_select_material", this.language), this._labelSelectColour = wn("card.spool_settings.label_select_colour", this.language), this._buttonSave = wn("common.actions.save", this.language));
    }
    update(t) {
      super.update(t), this._isOpen ? this.style.display = "block" : this.style.display = "none";
    }
    render() {
      return G`
      <div
        class="ac-modal-container"
        style=${zn({
        height: "auto",
        opacity: 1,
        scale: 1
      })}
        ${so(Object.assign({}, fs))}
      >
        <span class="ac-modal-close" @click=${this._closeModal}>&times;</span>
        <div class="ac-modal-card" @click=${this._cardClick}>
          ${this.color ? this._renderCard() : Z}
        </div>
      </div>
    `;
    }
    _renderCard() {
      return this.spool_index >= 0 ? G`
          <div>
            <div class="ac-slot-title">
              ${this._heading}:
              ${this.display_slot > 0 ? this.display_slot : this.spool_index + 1}
            </div>
            <div>
              <div>
                <p class="ac-modal-label">${this._labelSelectMaterial}:</p>
                <anycubic-ui-select-dropdown
                  .availableOptions=${Ne}
                  .placeholder=${Ne.PLA}
                  .initialItem=${this.material_type}
                ></anycubic-ui-select-dropdown>
              </div>
              ${this._renderPresets()}
              <div>
                <p class="ac-modal-label">${this._labelSelectColour}:</p>
                <color-picker .value=${this.color}></color-picker>
              </div>
            </div>
            <div class="ac-save-settings">
              <ha-control-button
                .disabled=${this._changingSlot}
                @click=${this._handleSaveButton}
              >
                ${this._buttonSave}
              </ha-control-button>
            </div>
          </div>
        ` : Z;
    }
    _renderPresets() {
      return G`
      <div>
        <p class="ac-modal-label">Choose Preset Colour:</p>
        <div class="ac-mcb-presets">
          ${this.slotColors ? co(this.slotColors, (t, e) => G`
                  <div
                    class="ac-mcb-preset-color"
                    style=${zn({
        "background-color": t
      })}
                    .preset=${t}
                    @click=${this._colourPresetChange}
                  >
                    &nbsp;
                  </div>
                `) : Z}
        </div>
      </div>
    `;
    }
    _submitSlotChanges() {
      if (this.selectedPrinterDevice && this.material_type && this.spool_index >= 0 && this.color && this.color.length >= 3) {
        const t = `multi_color_box_set_slot_${this.material_type.toLowerCase()}`;
        this._changingSlot = !0, this.hass.callService($e, t, {
          config_entry: this.selectedPrinterDevice.primary_config_entry,
          device_id: this.selectedPrinterDevice.id,
          box_id: this.box_id,
          slot_number: this.spool_index + 1,
          slot_color_red: this.color[0],
          slot_color_green: this.color[1],
          slot_color_blue: this.color[2]
        }).then(() => {
          this._changingSlot = !1;
        }).catch(t => {
          this._changingSlot = !1;
        }), this._closeModal();
      }
    }
    static get styles() {
      return p`
      ${Do}

      .ac-slot-title {
        font-size: 24px;
        text-align: center;
        font-weight: 600;
      }

      .ac-mcb-presets {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
      }

      .ac-mcb-preset-color {
        width: 30px;
        height: 30px;
        border-radius: 15px;
        margin: 20px 10px;
      }

      ha-control-button {
        min-width: 150px;
        margin: 30px auto 0px;
        font-size: 14px;
      }

      color-picker {
        --font-fam: var(--token-font-family-primary);
        --bg-color: var(--ha-card-background);
        --label-color: var(--secondary-text-color);
        --form-border-color: var(--ha-card-background);
        --input-active-border-color: var(--primary-color);
        --input-bg: var(--primary-background-color);
        --input-active-bg: var(--ha-card-background);
        --input-color: var(--secondary-text-color);
        --input-active-color: var(--primary-text-color);
        --input-active-box-shadow: 0 2px 5px #ccc;
        --button-active-bg: var(--state-active-color);
        --button-active-color: var(--token-color-icon-primary);
        --outer-box-shadow: 0 4px 12px #111;
      }
    `;
    }
  };
  n([At("color-picker")], ys.prototype, "_elColorPicker", void 0), n([bt()], ys.prototype, "hass", void 0), n([bt()], ys.prototype, "language", void 0), n([bt({
    attribute: "selected-printer-device"
  })], ys.prototype, "selectedPrinterDevice", void 0), n([bt({
    attribute: "slot-colors"
  })], ys.prototype, "slotColors", void 0), n([ft()], ys.prototype, "box_id", void 0), n([ft()], ys.prototype, "spoolList", void 0), n([ft()], ys.prototype, "spool_index", void 0), n([ft()], ys.prototype, "display_slot", void 0), n([ft()], ys.prototype, "material_type", void 0), n([ft()], ys.prototype, "color", void 0), n([ft()], ys.prototype, "_isOpen", void 0), n([ft()], ys.prototype, "_heading", void 0), n([ft()], ys.prototype, "_labelSelectMaterial", void 0), n([ft()], ys.prototype, "_labelSelectColour", void 0), n([ft()], ys.prototype, "_buttonSave", void 0), n([ft()], ys.prototype, "_changingSlot", void 0), ys = n([Si("anycubic-printercard-multicolorbox_modal_spool")], ys);
  const As = {
    keyframeOptions: {
      duration: 250,
      direction: "alternate",
      easing: "ease-in-out"
    },
    properties: ["height", "opacity", "scale"]
  };
  let _s = class extends ut {
    constructor() {
      super(...arguments), this.availableSpeedModes = {}, this.isFDM = !1, this.currentSpeedModeKey = 0, this.currentSpeedModeDescr = void 0, this._userEditSpeedMode = !1, this.currentFanSpeed = 0, this._userEditFanSpeed = !1, this.currentAuxFanSpeed = 0, this._userEditAuxFanSpeed = !1, this.currentBoxFanSpeed = 0, this._userEditBoxFanSpeed = !1, this.currentTargetTempNozzle = 0, this.minTargetTempNozzle = 0, this.maxTargetTempNozzle = 0, this._userEditTargetTempNozzle = !1, this.currentTargetTempHotbed = 0, this.minTargetTempHotbed = 0, this.maxTargetTempHotbed = 0, this._userEditTargetTempHotbed = !1, this._isOpen = !1, this._changingSettings = !1, this._setConfirmationMode = t => {
        this._confirmationType = t.currentTarget.confirmation_type, this._confirmMessage = wn("card.print_settings.confirm_message", this.language, "action", wn("common.actions." + this._confirmationType, this.language));
      }, this._handleConfirmApprove = () => {
        switch (this._confirmationType) {
          case Re.PAUSE:
            this._pressHassButton("pause_print");
            break;
          case Re.RESUME:
            this._pressHassButton("resume_print");
            break;
          case Re.CANCEL:
            this._pressHassButton("cancel_print");
        }
        this._confirmationType = void 0, this._closeModal();
      }, this._handleConfirmCancel = () => {
        this._confirmationType = void 0;
      }, this._handleFanSpeedChange = t => {
        const e = t.currentTarget.value;
        this.currentFanSpeed = Number(e), this._userEditFanSpeed = !0;
      }, this._handleAuxFanSpeedChange = t => {
        const e = t.currentTarget.value;
        this.currentAuxFanSpeed = Number(e), this._userEditAuxFanSpeed = !0;
      }, this._handleBoxFanSpeedChange = t => {
        const e = t.currentTarget.value;
        this.currentBoxFanSpeed = Number(e), this._userEditBoxFanSpeed = !0;
      }, this._handleFanSpeedKeyDown = t => {
        "Enter" === t.code ? (t.preventDefault(), this._submitChangedFanSpeed()) : this._userEditFanSpeed = !0;
      }, this._handleAuxFanSpeedKeyDown = t => {
        "Enter" === t.code ? (t.preventDefault(), this._submitChangedAuxFanSpeed()) : this._userEditAuxFanSpeed = !0;
      }, this._handleBoxFanSpeedKeyDown = t => {
        "Enter" === t.code ? (t.preventDefault(), this._submitChangedBoxFanSpeed()) : this._userEditBoxFanSpeed = !0;
      }, this._handleTargetTempNozzleChange = t => {
        const e = t.currentTarget.value;
        this.currentTargetTempNozzle = Number(e), this._userEditTargetTempNozzle = !0;
      }, this._handleTargetTempHotbedChange = t => {
        const e = t.currentTarget.value;
        this.currentTargetTempHotbed = Number(e), this._userEditTargetTempHotbed = !0;
      }, this._handleTargetTempNozzleKeyDown = t => {
        "Enter" === t.code ? (t.preventDefault(), this._submitChangedTargetTempNozzle()) : this._userEditTargetTempNozzle = !0;
      }, this._handleTargetTempHotbedKeyDown = t => {
        "Enter" === t.code ? (t.preventDefault(), this._submitChangedTargetTempHotbed()) : this._userEditTargetTempHotbed = !0;
      }, this._handleModalEvent = t => {
        const e = t;
        e.stopPropagation(), e.detail.modalOpen && (this._isOpen = !0, this._resetUserEdits());
      }, this._handleDropdownEvent = t => {
        const e = t;
        e.stopPropagation(), this._userEditSpeedMode = !0, void 0 !== e.detail.key && (this.currentSpeedModeKey = e.detail.key, this.currentSpeedModeDescr = this.currentSpeedModeKey >= 0 && this.currentSpeedModeKey in this.availableSpeedModes ? this.availableSpeedModes[this.currentSpeedModeKey] : void 0);
      }, this._handleSaveFanSpeedButton = () => {
        this._submitChangedFanSpeed(), this._resetUserEdits();
      }, this._handleSaveAuxFanSpeedButton = () => {
        this._submitChangedAuxFanSpeed(), this._resetUserEdits();
      }, this._handleSaveBoxFanSpeedButton = () => {
        this._submitChangedBoxFanSpeed(), this._resetUserEdits();
      }, this._handleSaveSpeedModeButton = () => {
        this._submitChangedSpeedMode(), this._resetUserEdits();
      }, this._handleSaveTargetTempNozzleButton = () => {
        this._submitChangedTargetTempNozzle(), this._resetUserEdits();
      }, this._handleSaveTargetTempHotbedButton = () => {
        this._submitChangedTargetTempHotbed(), this._resetUserEdits();
      }, this._closeModal = t => {
        t && t.stopPropagation(), this._isOpen = !1, this._resetUserEdits();
      }, this._cardClick = t => {
        t.stopPropagation();
      };
    }
    async firstUpdated() {
      this.addEventListener("ac-select-dropdown", this._handleDropdownEvent), this.addEventListener("click", t => {
        this._closeModal(t);
      });
    }
    connectedCallback() {
      var t;
      super.connectedCallback(), null === (t = this.parentElement) || void 0 === t || t.addEventListener("ac-printset-modal", this._handleModalEvent);
    }
    disconnectedCallback() {
      var t;
      null === (t = this.parentElement) || void 0 === t || t.removeEventListener("ac-printset-modal", this._handleModalEvent), super.disconnectedCallback();
    }
    willUpdate(t) {
      if (super.willUpdate(t), t.has("language") && (this._labelNozzleTemperature = wn("card.print_settings.label_nozzle_temp", this.language), this._labelHotbedTemperature = wn("card.print_settings.label_hotbed_temp", this.language), this._labelFanSpeed = wn("card.print_settings.label_fan_speed", this.language), this._labelAuxFanSpeed = wn("card.print_settings.label_aux_fan_speed", this.language), this._labelBoxFanSpeed = wn("card.print_settings.label_box_fan_speed", this.language), this._buttonYes = wn("common.actions.yes", this.language), this._buttonNo = wn("common.actions.no", this.language), this._buttonPrintPause = wn("card.print_settings.print_pause", this.language), this._buttonPrintResume = wn("card.print_settings.print_resume", this.language), this._buttonPrintCancel = wn("card.print_settings.print_cancel", this.language), this._buttonSaveSpeedMode = wn("card.print_settings.save_speed_mode", this.language), this._buttonSaveTargetNozzle = wn("card.print_settings.save_target_nozzle", this.language), this._buttonSaveTargetHotbed = wn("card.print_settings.save_target_hotbed", this.language), this._buttonSaveFanSpeed = wn("card.print_settings.save_fan_speed", this.language), this._buttonSaveAuxFanSpeed = wn("card.print_settings.save_aux_fan_speed", this.language), this._buttonSaveBoxFanSpeed = wn("card.print_settings.save_box_fan_speed", this.language)), t.has("hass") || t.has("printerEntities") || t.has("printerEntityIdPart")) {
        if (this.isFDM = ci(this.hass, this.printerEntities, this.printerEntityIdPart), this._userEditFanSpeed || (this.currentFanSpeed = Number(ni(this.hass, this.printerEntities, this.printerEntityIdPart, "fan_speed", 0).state)), !this._userEditTargetTempNozzle) {
          const t = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "target_nozzle_temperature", 0, {
            limit_min: 0,
            limit_max: 0
          });
          this.currentTargetTempNozzle = Number(t.state), this.minTargetTempNozzle = t.attributes.limit_min, this.maxTargetTempNozzle = t.attributes.limit_max;
        }
        if (!this._userEditTargetTempHotbed) {
          const t = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "target_hotbed_temperature", 0, {
            limit_min: 0,
            limit_max: 0
          });
          this.currentTargetTempHotbed = Number(t.state), this.minTargetTempHotbed = t.attributes.limit_min, this.maxTargetTempHotbed = t.attributes.limit_max;
        }
        if (!this._userEditSpeedMode) {
          const t = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "job_speed_mode", "", {
            available_modes: [],
            job_speed_mode_code: -1
          });
          this.availableSpeedModes = Pi(t), this.currentSpeedModeKey = t.attributes.print_speed_mode_code, this.currentSpeedModeDescr = this.currentSpeedModeKey >= 0 && this.currentSpeedModeKey in this.availableSpeedModes ? this.availableSpeedModes[this.currentSpeedModeKey] : void 0;
        }
      }
    }
    update(t) {
      super.update(t), this._isOpen ? this.style.display = "block" : this.style.display = "none";
    }
    render() {
      return G`
      <div
        class="ac-modal-container"
        style=${zn({
        height: "auto",
        opacity: 1,
        scale: 1
      })}
        ${so(Object.assign({}, As))}
      >
        <span class="ac-modal-close" @click=${this._closeModal}>&times;</span>
        <div class="ac-modal-card" @click=${this._cardClick}>
          ${this._renderCard()}
        </div>
      </div>
    `;
    }
    _renderCard() {
      return this._confirmationType ? this._renderConfirm() : this._renderSettings();
    }
    _renderConfirm() {
      return G`
      <div>
        <div class="ac-settings-header">Confirm Action</div>
        <div>
          <div class="ac-confirm-description">${this._confirmMessage}</div>
          <div class="ac-confirm-buttons">
            <ha-control-button
              @click=${this._handleConfirmApprove}
              .disabled=${this._changingSettings}
            >
              ${this._buttonYes}
            </ha-control-button>
            <ha-control-button @click=${this._handleConfirmCancel}>
              ${this._buttonNo}
            </ha-control-button>
          </div>
        </div>
      </div>
    `;
    }
    _renderSettings() {
      return G`
      <div>
        <div class="ac-settings-header">Print Settings</div>
        <div>
          <div class="ac-settings-row ac-settings-buttonrow">
            <ha-control-button
              .confirmation_type=${Re.PAUSE}
              @click=${this._setConfirmationMode}
            >
              ${this._buttonPrintPause}
            </ha-control-button>
          </div>
          <div class="ac-settings-row ac-settings-buttonrow">
            <ha-control-button
              .confirmation_type=${Re.RESUME}
              @click=${this._setConfirmationMode}
            >
              ${this._buttonPrintResume}
            </ha-control-button>
          </div>
          <div class="ac-settings-row ac-settings-buttonrow">
            <ha-control-button
              .confirmation_type=${Re.CANCEL}
              @click=${this._setConfirmationMode}
            >
              ${this._buttonPrintCancel}
            </ha-control-button>
          </div>
          ${this.isFDM ? G`
                <div class="ac-settings-row">
                  <anycubic-ui-select-dropdown
                    .availableOptions=${this.availableSpeedModes}
                    .placeholder=${this.currentSpeedModeDescr}
                    .initialItem=${this.currentSpeedModeDescr}
                  ></anycubic-ui-select-dropdown>
                  <ha-control-button
                    .disabled=${this._changingSettings}
                    @click=${this._handleSaveSpeedModeButton}
                  >
                    ${this._buttonSaveSpeedMode}
                  </ha-control-button>
                </div>
                <div class="ac-settings-row">
                  <ha-textfield
                    .value=${this.currentTargetTempNozzle}
                    .placeholder=${this.currentTargetTempNozzle}
                    .label=${this._labelNozzleTemperature}
                    .type=${"number"}
                    .min=${this.minTargetTempNozzle}
                    .max=${this.maxTargetTempNozzle}
                    @input=${this._handleTargetTempNozzleChange}
                    @keydown=${this._handleTargetTempNozzleKeyDown}
                  ></ha-textfield>
                  <ha-control-button
                    .disabled=${this._changingSettings}
                    @click=${this._handleSaveTargetTempNozzleButton}
                  >
                    ${this._buttonSaveTargetNozzle}
                  </ha-control-button>
                </div>
                <div class="ac-settings-row">
                  <ha-textfield
                    .value=${this.currentTargetTempHotbed}
                    .placeholder=${this.currentTargetTempHotbed}
                    .label=${this._labelHotbedTemperature}
                    .type=${"number"}
                    .min=${this.minTargetTempHotbed}
                    .max=${this.maxTargetTempHotbed}
                    @input=${this._handleTargetTempHotbedChange}
                    @keydown=${this._handleTargetTempHotbedKeyDown}
                  ></ha-textfield>
                  <ha-control-button
                    .disabled=${this._changingSettings}
                    @click=${this._handleSaveTargetTempHotbedButton}
                  >
                    ${this._buttonSaveTargetHotbed}
                  </ha-control-button>
                </div>
                <div class="ac-settings-row">
                  <ha-textfield
                    .value=${this.currentFanSpeed}
                    .placeholder=${this.currentFanSpeed}
                    .label=${this._labelFanSpeed}
                    .type=${"number"}
                    .min=${0}
                    .max=${100}
                    @input=${this._handleFanSpeedChange}
                    @keydown=${this._handleFanSpeedKeyDown}
                  ></ha-textfield>
                  <ha-control-button
                    .disabled=${this._changingSettings}
                    @click=${this._handleSaveFanSpeedButton}
                  >
                    ${this._buttonSaveFanSpeed}
                  </ha-control-button>
                </div>
                <div class="ac-settings-row ac-disabled-feature">
                  <ha-textfield
                    .value=${this.currentAuxFanSpeed}
                    .placeholder=${this.currentAuxFanSpeed}
                    .label=${this._labelAuxFanSpeed}
                    .type=${"number"}
                    .min=${0}
                    .max=${100}
                    @input=${this._handleAuxFanSpeedChange}
                    @keydown=${this._handleAuxFanSpeedKeyDown}
                  ></ha-textfield>
                  <ha-control-button
                    .disabled=${this._changingSettings}
                    @click=${this._handleSaveAuxFanSpeedButton}
                  >
                    ${this._buttonSaveAuxFanSpeed}
                  </ha-control-button>
                </div>
                <div class="ac-settings-row ac-disabled-feature">
                  <ha-textfield
                    .value=${this.currentBoxFanSpeed}
                    .placeholder=${this.currentBoxFanSpeed}
                    .label=${this._labelBoxFanSpeed}
                    .type=${"number"}
                    .min=${0}
                    .max=${100}
                    @input=${this._handleBoxFanSpeedChange}
                    @keydown=${this._handleBoxFanSpeedKeyDown}
                  ></ha-textfield>
                  <ha-control-button
                    .disabled=${this._changingSettings}
                    @click=${this._handleSaveBoxFanSpeedButton}
                  >
                    ${this._buttonSaveBoxFanSpeed}
                  </ha-control-button>
                </div>
              ` : Z}
        </div>
      </div>
    `;
    }
    _pressHassButton(t) {
      this._changingSettings = !0, this.hass.callService("button", "press", {
        entity_id: Ye(this.printerEntityIdPart, "button", t)
      }).then(() => {
        this._changingSettings = !1;
      }).catch(t => {
        this._changingSettings = !1;
      });
    }
    _resetUserEdits() {
      this._userEditFanSpeed = !1, this._userEditAuxFanSpeed = !1, this._userEditBoxFanSpeed = !1, this._userEditTargetTempNozzle = !1, this._userEditTargetTempHotbed = !1, this._userEditSpeedMode = !1;
    }
    _submitChangedSpeedMode() {
      if (this._userEditSpeedMode && this.selectedPrinterDevice) {
        const t = "change_print_speed_mode";
        this._changingSettings = !0, this.hass.callService($e, t, {
          config_entry: this.selectedPrinterDevice.primary_config_entry,
          device_id: this.selectedPrinterDevice.id,
          speed_mode: this.currentSpeedModeKey
        }).then(() => {
          this._changingSettings = !1;
        }).catch(t => {
          this._changingSettings = !1;
        }), this._closeModal();
      }
    }
    _submitChangedFanSpeed() {
      if (this._userEditFanSpeed && this.selectedPrinterDevice) {
        const t = "change_print_fan_speed";
        this._changingSettings = !0, this.hass.callService($e, t, {
          config_entry: this.selectedPrinterDevice.primary_config_entry,
          device_id: this.selectedPrinterDevice.id,
          speed: this.currentFanSpeed
        }).then(() => {
          this._changingSettings = !1;
        }).catch(t => {
          this._changingSettings = !1;
        }), this._closeModal();
      }
    }
    _submitChangedAuxFanSpeed() {
      if (this._userEditAuxFanSpeed && this.selectedPrinterDevice) {
        const t = "change_print_aux_fan_speed";
        this._changingSettings = !0, this.hass.callService($e, t, {
          config_entry: this.selectedPrinterDevice.primary_config_entry,
          device_id: this.selectedPrinterDevice.id,
          speed: this.currentAuxFanSpeed
        }).then(() => {
          this._changingSettings = !1;
        }).catch(t => {
          this._changingSettings = !1;
        }), this._closeModal();
      }
    }
    _submitChangedBoxFanSpeed() {
      if (this._userEditBoxFanSpeed && this.selectedPrinterDevice) {
        const t = "change_print_box_fan_speed";
        this._changingSettings = !0, this.hass.callService($e, t, {
          config_entry: this.selectedPrinterDevice.primary_config_entry,
          device_id: this.selectedPrinterDevice.id,
          speed: this.currentBoxFanSpeed
        }).then(() => {
          this._changingSettings = !1;
        }).catch(t => {
          this._changingSettings = !1;
        }), this._closeModal();
      }
    }
    _submitChangedTargetTempNozzle() {
      if (this._userEditTargetTempNozzle && this.selectedPrinterDevice) {
        const t = "change_print_target_nozzle_temperature";
        this._changingSettings = !0, this.hass.callService($e, t, {
          config_entry: this.selectedPrinterDevice.primary_config_entry,
          device_id: this.selectedPrinterDevice.id,
          temperature: this.currentTargetTempNozzle
        }).then(() => {
          this._changingSettings = !1;
        }).catch(t => {
          this._changingSettings = !1;
        }), this._closeModal();
      }
    }
    _submitChangedTargetTempHotbed() {
      if (this._userEditTargetTempHotbed && this.selectedPrinterDevice) {
        const t = "change_print_target_hotbed_temperature";
        this._changingSettings = !0, this.hass.callService($e, t, {
          config_entry: this.selectedPrinterDevice.primary_config_entry,
          device_id: this.selectedPrinterDevice.id,
          temperature: this.currentTargetTempHotbed
        }).then(() => {
          this._changingSettings = !1;
        }).catch(t => {
          this._changingSettings = !1;
        }), this._closeModal();
      }
    }
    static get styles() {
      return p`
      ${Do}

      .ac-settings-header {
        font-size: 24px;
        text-align: center;
        font-weight: 600;
        margin-bottom: 20px;
      }

      .ac-settings-row {
        margin-bottom: 20px;
        display: flex;
        justify-content: space-between;
      }

      .ac-disabled-feature {
        display: none;
      }

      ha-textfield {
        min-width: 150px;
        width: 100%;
      }

      ha-control-button {
        min-width: 150px;
        margin: 8px 0px 0px 8px;
        font-size: 14px;
      }

      .ac-settings-buttonrow ha-control-button {
        min-width: 100%;
        margin: 8px 0px 0px 8px;
        font-size: 14px;
      }

      .ac-confirm-description {
        font-size: 16px;
        text-align: center;
      }

      .ac-confirm-buttons {
        display: flex;
        justify-content: center;
      }

      .ac-confirm-buttons ha-control-button {
        margin: 20px 30px 0px 30px;
      }
    `;
    }
  };
  n([bt()], _s.prototype, "hass", void 0), n([bt()], _s.prototype, "language", void 0), n([bt({
    attribute: "selected-printer-device"
  })], _s.prototype, "selectedPrinterDevice", void 0), n([bt({
    attribute: "printer-entities"
  })], _s.prototype, "printerEntities", void 0), n([bt({
    attribute: "printer-entity-id-part"
  })], _s.prototype, "printerEntityIdPart", void 0), n([ft()], _s.prototype, "availableSpeedModes", void 0), n([ft()], _s.prototype, "isFDM", void 0), n([ft()], _s.prototype, "currentSpeedModeKey", void 0), n([ft()], _s.prototype, "currentSpeedModeDescr", void 0), n([ft()], _s.prototype, "_userEditSpeedMode", void 0), n([ft()], _s.prototype, "currentFanSpeed", void 0), n([ft()], _s.prototype, "_userEditFanSpeed", void 0), n([ft()], _s.prototype, "currentAuxFanSpeed", void 0), n([ft()], _s.prototype, "_userEditAuxFanSpeed", void 0), n([ft()], _s.prototype, "currentBoxFanSpeed", void 0), n([ft()], _s.prototype, "_userEditBoxFanSpeed", void 0), n([ft()], _s.prototype, "currentTargetTempNozzle", void 0), n([ft()], _s.prototype, "minTargetTempNozzle", void 0), n([ft()], _s.prototype, "maxTargetTempNozzle", void 0), n([ft()], _s.prototype, "_userEditTargetTempNozzle", void 0), n([ft()], _s.prototype, "currentTargetTempHotbed", void 0), n([ft()], _s.prototype, "minTargetTempHotbed", void 0), n([ft()], _s.prototype, "maxTargetTempHotbed", void 0), n([ft()], _s.prototype, "_userEditTargetTempHotbed", void 0), n([ft()], _s.prototype, "_confirmationType", void 0), n([ft()], _s.prototype, "_isOpen", void 0), n([ft()], _s.prototype, "_confirmMessage", void 0), n([ft()], _s.prototype, "_labelNozzleTemperature", void 0), n([ft()], _s.prototype, "_labelHotbedTemperature", void 0), n([ft()], _s.prototype, "_labelFanSpeed", void 0), n([ft()], _s.prototype, "_labelAuxFanSpeed", void 0), n([ft()], _s.prototype, "_labelBoxFanSpeed", void 0), n([ft()], _s.prototype, "_buttonYes", void 0), n([ft()], _s.prototype, "_buttonNo", void 0), n([ft()], _s.prototype, "_buttonPrintPause", void 0), n([ft()], _s.prototype, "_buttonPrintResume", void 0), n([ft()], _s.prototype, "_buttonPrintCancel", void 0), n([ft()], _s.prototype, "_buttonSaveSpeedMode", void 0), n([ft()], _s.prototype, "_buttonSaveTargetNozzle", void 0), n([ft()], _s.prototype, "_buttonSaveTargetHotbed", void 0), n([ft()], _s.prototype, "_buttonSaveFanSpeed", void 0), n([ft()], _s.prototype, "_buttonSaveAuxFanSpeed", void 0), n([ft()], _s.prototype, "_buttonSaveBoxFanSpeed", void 0), n([ft()], _s.prototype, "_changingSettings", void 0), _s = n([Si("anycubic-printercard-printsettings_modal")], _s);
  const ws = {
      keyframeOptions: {
        duration: 250,
        direction: "normal",
        easing: "ease-in-out"
      },
      properties: ["height", "opacity", "scale"]
    },
    xs = wi(),
    Ps = ["textured_pei_plate", "smooth_transfer_plate", "low_temperature_plate"],
    Es = ["brass", "hardened_steel"],
    Ss = {
      steel_04: ["hardened_steel", .4],
      steel_06: ["hardened_steel", .6],
      steel_08: ["hardened_steel", .8],
      brass_02: ["brass", .2],
      brass_025: ["brass", .25],
      brass_04: ["brass", .4],
      brass_06: ["brass", .6],
      brass_08: ["brass", .8]
    };
  let Cs = class extends ut {
    constructor() {
      super(...arguments), this._hardwareDraft = "", this._hardwareSaving = !1, this._hardwareError = !1, this.monitoredStats = xs, this.round = !0, this.temperatureUnit = Ke.C, this._showVideo = !1, this.cameraEntityState = void 0, this.isHidden = !1, this.isPrinting = !1, this.hiddenOverride = !1, this.hasColorbox = !1, this.hasSecondaryColorbox = !1, this.hasMaterialRack = !1, this.lightIsOn = !1, this.statusColor = "#ffc107", this._togglingLight = !1, this._togglingPower = !1, this._hardwareText = t => wn(`card.hardware.${t}`, this.language), this._openHardwareSelect = async t => {
        const e = t.currentTarget.dataset.kind;
        if ("nozzle" !== e && "build_plate" !== e) return;
        const i = this._hardwareSelect(e);
        !i || this._hardwareSaving || this._hardwareDialog.open || (this._hardwareTarget = {
          kind: e,
          entityId: i.entity_id
        }, this._hardwareDraft = i.state, this._hardwareError = !1, await this.updateComplete, this.isConnected && this._hardwareDialog.showModal());
      }, this._selectHardwareDraft = t => {
        this._hardwareDraft = t.target.value, this._hardwareError = !1;
      }, this._cancelHardwareDialog = t => {
        this._hardwareSaving && t.preventDefault();
      }, this._closeHardwareDialog = () => {
        this._hardwareSaving || this._hardwareDialog.close();
      }, this._resetHardwareDialog = () => {
        this._hardwareDialog.open || (this._hardwareTarget = void 0);
      }, this._submitHardware = async t => {
        t.preventDefault();
        const e = this._hardwareTarget;
        if (!e) return;
        const i = this._hardwareSelect(e.kind),
          r = this._hardwareDraft;
        if (!this._hardwareSaving && i && i.entity_id === e.entityId && this._hardwareOptions(e.kind, i).includes(r) && i.state !== r) {
          this._hardwareSaving = !0, this._hardwareError = !1;
          try {
            await this.hass.callService("select", "select_option", {
              option: r
            }, {
              entity_id: i.entity_id
            }), this._hardwareDialog.close();
          } catch (t) {
            this._hardwareError = !0;
          } finally {
            this._hardwareSaving = !1;
          }
        }
      }, this._updateHardwareImage = t => {
        const e = t.currentTarget,
          i = e.dataset.bundledSrc;
        "error" === t.type && i && e.getAttribute("src") !== i ? e.src = i : e.hidden = "error" === t.type;
      }, this._toggleVideo = () => {
        var t;
        const e = !(!(null === (t = this.selectedPrinterDevice) || void 0 === t ? void 0 : t.serial_number) || !this.selectedPrinterDevice.primary_config_entry && !this.selectedPrinterDevice.config_entries[0]);
        this._showVideo = !(!this.cameraEntityState && !e || this._showVideo);
      }, this._openPrintSettingsModal = () => {
        ke(this._printerCardContainer, "ac-printset-modal", {
          modalOpen: !0
        });
      }, this._toggleLightEntity = () => {
        this.lightEntityId && (this._togglingLight = !0, this.hass.callService("homeassistant", "toggle", {
          entity_id: this.lightEntityId
        }).then(() => {
          this._togglingLight = !1;
        }).catch(t => {
          this._togglingLight = !1;
        }));
      }, this._togglePowerEntity = () => {
        this.powerEntityId && (this._togglingPower = !0, this.hass.callService("homeassistant", "toggle", {
          entity_id: this.powerEntityId
        }).then(() => {
          this._togglingPower = !1;
        }).catch(t => {
          this._togglingPower = !1;
        }));
      }, this._toggleHiddenOveride = () => {
        this.hiddenOverride = !this.hiddenOverride;
      };
    }
    willUpdate(t) {
      var e, i, r, n;
      if (super.willUpdate(t), t.has("language") && (this._buttonPrintSettings = wn("card.buttons.print_settings", this.language)), t.has("monitoredStats") && (this.monitoredStats = (r = this.monitoredStats, n = xs, void 0 === r ? n : r)), (t.has("hass") || t.has("selectedPrinterID")) && (this.printerEntities = Qe(this.hass, this.selectedPrinterID), this.printerEntityIdPart = ti(this.printerEntities)), t.has("hass") || t.has("alwaysShow") || t.has("hiddenOverride") || t.has("selectedPrinterID")) {
        this.progressPercent = this._percentComplete(), this.hasColorbox = "active" === ni(this.hass, this.printerEntities, this.printerEntityIdPart, "ace_spools", "inactive").state, this.hasMaterialRack = "active" === ni(this.hass, this.printerEntities, this.printerEntityIdPart, "material_rack_spools", "inactive").state, this.hasSecondaryColorbox = "active" === ni(this.hass, this.printerEntities, this.printerEntityIdPart, "secondary_multi_color_box_spools", "inactive").state, this.cameraEntityId && (this.cameraEntityState = qe(this.hass, {
          entity_id: this.cameraEntityId
        })), this.lightIsOn = Ge(this.hass, {
          entity_id: null !== (e = this.lightEntityId) && void 0 !== e ? e : ""
        }, !0, !1);
        const t = Pn(this.hass, this.printerEntities, this.printerEntityIdPart, this.language);
        this.isPrinting = t.printing, this.isHidden = !this.alwaysShow && !this.hiddenOverride && !this.isPrinting, this.statusColor = t.color, this.lightIsOn = Ge(this.hass, {
          entity_id: null !== (i = this.lightEntityId) && void 0 !== i ? i : ""
        }, !0, !1);
      }
    }
    render() {
      var t, e, i;
      const r = {
        "ac-hidden": !this._showVideo
      };
      return G`
      <div class="ac-printer-card">
        <div class="ac-printer-card-mainview">
          ${this._renderHeader()} ${this._renderPrinterContainer()}
        </div>
        ${this._renderHardwareDialog()}
        <anycubic-printercard-camera_view
          class=${kn(r)}
          .hass=${this.hass}
          .language=${this.language}
          .showVideo=${this._showVideo}
          .toggleVideo=${this._toggleVideo}
          .cameraEntity=${this.cameraEntityState}
          .configEntryId=${(null === (t = this.selectedPrinterDevice) || void 0 === t ? void 0 : t.primary_config_entry) || (null === (e = this.selectedPrinterDevice) || void 0 === e ? void 0 : e.config_entries[0])}
          .printerId=${null === (i = this.selectedPrinterDevice) || void 0 === i ? void 0 : i.serial_number}
        ></anycubic-printercard-camera_view>
        <anycubic-printercard-multicolorbox_modal_spool
          .hass=${this.hass}
          .language=${this.language}
          .selectedPrinterDevice=${this.selectedPrinterDevice}
          .slotColors=${this.slotColors}
        ></anycubic-printercard-multicolorbox_modal_spool>
        <anycubic-printercard-printsettings_modal
          .hass=${this.hass}
          .language=${this.language}
          .selectedPrinterDevice=${this.selectedPrinterDevice}
          .printerEntities=${this.printerEntities}
          .printerEntityIdPart=${this.printerEntityIdPart}
        ></anycubic-printercard-printsettings_modal>
        <anycubic-printercard-multicolorbox_modal_drying
          .hass=${this.hass}
          .language=${this.language}
          .selectedPrinterDevice=${this.selectedPrinterDevice}
          .printerEntities=${this.printerEntities}
          .printerEntityIdPart=${this.printerEntityIdPart}
        ></anycubic-printercard-multicolorbox_modal_drying>
      </div>
    `;
    }
    _renderHeader() {
      var t, e;
      const i = {
          "ac-h-justifycenter": !(this.powerEntityId && this.lightEntityId)
        },
        r = {
          "background-color": this.statusColor
        },
        n = null === (t = qe(this.hass, this.powerEntityId ? {
          entity_id: this.powerEntityId
        } : void 0)) || void 0 === t ? void 0 : t.state,
        o = "on" === n || "off" === n || "unavailable" === n ? n : "unknown",
        s = this.powerEntityId ? wn(`card.power.${o}`, this.language) : "";
      return G`
      <div class="ac-printer-card-header ${kn(i)}">
        ${this.powerEntityId ? G`
              <button
                class="ac-printer-card-button-small ac-printer-card-button-power"
                data-power-state=${o}
                aria-label=${s}
                title=${s}
                .disabled=${this._togglingPower}
                @click=${this._togglePowerEntity}
              >
                <ha-svg-icon
                  .path=${"off" === o ? "M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A9,9 0 0,0 21,12A9,9 0 0,0 12,3M12,19A7,7 0 0,1 5,12A7,7 0 0,1 12,5A7,7 0 0,1 19,12A7,7 0 0,1 12,19Z" : "M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13"}
                  aria-hidden="true"
                ></ha-svg-icon>
              </button>
            ` : Z}

        <button
          class="ac-printer-card-button-name"
          @click=${this._toggleHiddenOveride}
        >
          <div
            class="ac-printer-card-header-status-dot"
            style=${zn(r)}
          ></div>
          <p class="ac-printer-card-header-status-text">
            ${null === (e = this.selectedPrinterDevice) || void 0 === e ? void 0 : e.name}
          </p>
        </button>
        ${this.lightEntityId ? G`
              <button
                class="ac-printer-card-button-small"
                .disabled=${this._togglingLight}
                @click=${this._toggleLightEntity}
              >
                <ha-svg-icon
                  .path=${this.lightIsOn ? "M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z" : "M12,2C9.76,2 7.78,3.05 6.5,4.68L16.31,14.5C17.94,13.21 19,11.24 19,9A7,7 0 0,0 12,2M3.28,4L2,5.27L5.04,8.3C5,8.53 5,8.76 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H14.73L18.73,22L20,20.72L3.28,4M9,20V21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9Z"}
                ></ha-svg-icon>
              </button>
            ` : Z}
      </div>
    `;
    }
    _renderPrinterContainer() {
      const t = {
          "ac-card-vertical": !!this.vertical
        },
        e = {
          height: this.isHidden ? "1px" : "auto",
          opacity: this.isHidden ? 0 : 1,
          scale: this.isHidden ? 0 : 1
        },
        i = {
          width: this.vertical ? "100%" : this.scaleFactor ? String(50 * this.scaleFactor) + "%" : "50%"
        },
        r = {
          width: this.vertical ? "100%" : this.scaleFactor ? String(50 / this.scaleFactor) + "%" : "50%"
        };
      return G`
      <div
        class="ac-printer-card-infocontainer ${kn(t)}"
        style=${zn(e)}
        ${so(Object.assign({}, ws))}
      >
        <div
          class="ac-printer-card-info-animcontainer ${kn(t)}"
          style=${zn(i)}
        >
          <anycubic-printercard-printer_view
            .hass=${this.hass}
            .printerEntities=${this.printerEntities}
            .printerEntityIdPart=${this.printerEntityIdPart}
            .scaleFactor=${this.scaleFactor}
            .toggleVideo=${this._toggleVideo}
          ></anycubic-printercard-printer_view>
          ${this.vertical ? G`<p class="ac-printer-card-info-vertprog">
                ${vi(this.progressPercent, this.round)}
              </p>` : Z}
        </div>
        <div
          class="ac-printer-card-info-statscontainer ${kn(t)}"
          style=${zn(r)}
        >
          <anycubic-printercard-stats-component
            .hass=${this.hass}
            .language=${this.language}
            .monitoredStats=${this.monitoredStats}
            .printerEntities=${this.printerEntities}
            .printerEntityIdPart=${this.printerEntityIdPart}
            .progressPercent=${this.progressPercent}
            .showPercent=${!this.vertical}
            .round=${this.round}
            .use_24hr=${this.use_24hr}
            .temperatureUnit=${this.temperatureUnit}
          ></anycubic-printercard-stats-component>
        </div>
      </div>
      ${this.isHidden ? Z : this._renderHardwareSettings()}
      ${this._renderPrintSettingsContainer()}
      ${this._renderMaterialRackContainer()}
      ${this._renderMultiColorBoxContainer()}
      ${this._renderSecondaryMultiColorBoxContainer()}
    `;
    }
    _renderHardwareSettings() {
      var t;
      const e = t => ni(this.hass, this.printerEntities, this.printerEntityIdPart, t),
        i = this._hardwareText,
        r = t => !["", "unknown", "unavailable"].includes(t),
        n = e("build_plate_type").state,
        o = e("nozzle_material").state,
        s = e("nozzle_diameter"),
        a = Number(s.state),
        l = Number.isFinite(a) && a > 0 ? `${new Intl.NumberFormat(this.language, {
          maximumFractionDigits: 2
        }).format(a)} ${null !== (t = s.attributes.unit_of_measurement) && void 0 !== t ? t : "mm"}` : "",
        c = [r(o) ? i(Es.includes(o) ? o : "unmapped") : "", l].filter(Boolean).join(" · "),
        h = r(n) ? i(Ps.includes(n) ? n : "unmapped") : "";
      return h || c ? G`
          <div class="ac-printer-card-hardware">
            ${this._renderHardwareItem("build_plate", h, n, Ps)}
            ${this._renderHardwareItem("nozzle", c, o, Es)}
          </div>
        ` : Z;
    }
    _renderHardwareItem(t, e, i, r) {
      if (!e) return Z;
      const n = `${this._hardwareText(t)} · ${e}`,
        o = G`<span class="ac-hardware-fallback">${e}</span>`;
      return this._hardwareSelect(t) ? G`<button
          type="button"
          class="ac-hardware-select"
          data-kind=${t}
          aria-haspopup="dialog"
          aria-label=${`${this._hardwareText(`change_${t}`)} · ${e}`}
          title=${n}
          @click=${this._openHardwareSelect}
        >
          ${this._renderHardwareImage(i, r)} ${o}
        </button>` : G`<div title=${n}>
          ${this._renderHardwareImage(i, r, e)} ${o}
        </div>`;
    }
    _hardwareSelect(t) {
      const e = qe(this.hass, Je(this.printerEntities, this.printerEntityIdPart, "select", `${t}_selection`));
      return e && this._hardwareOptions(t, e).includes(e.state) ? e : void 0;
    }
    _hardwareOptions(t, e) {
      const i = null == e ? void 0 : e.attributes.options,
        r = "nozzle" === t ? Object.keys(Ss) : Ps;
      return Array.isArray(i) ? r.filter(t => i.includes(t)) : [];
    }
    _renderHardwareDialog() {
      var t;
      const e = this._hardwareTarget,
        i = null !== (t = null == e ? void 0 : e.kind) && void 0 !== t ? t : "build_plate",
        r = e ? this._hardwareSelect(i) : void 0,
        n = !!r && r.entity_id === (null == e ? void 0 : e.entityId),
        o = this._hardwareOptions(i, r),
        s = o.map(t => {
          const [e, r] = "nozzle" === i ? Ss[t] : [t],
            n = void 0 === r ? "" : `${new Intl.NumberFormat(this.language).format(r)} mm`;
          return G`
        <label>
          <input
            type="radio"
            name="hardware-option"
            .value=${t}
            .checked=${this._hardwareDraft === t}
          />
          ${this._renderHardwareImage(e, "nozzle" === i ? Es : Ps)}
          <span>
            ${n ? G`<strong>${n}</strong>` : Z}
            ${this._hardwareText(e)}
          </span>
        </label>
      `;
        });
      return G`
      <dialog
        class="ac-hardware-dialog"
        data-kind=${i}
        aria-labelledby="ac-hardware-dialog-title"
        aria-describedby="ac-hardware-dialog-help"
        @cancel=${this._cancelHardwareDialog}
        @close=${this._resetHardwareDialog}
      >
        <form @submit=${this._submitHardware}>
          <h2 id="ac-hardware-dialog-title">
            ${this._hardwareText(`change_${i}`)}
          </h2>
          <p id="ac-hardware-dialog-help">
            ${this._hardwareText(`${i}_help`)}
          </p>
          <div class="ac-hardware-dialog-scroll">
            <fieldset
              class="ac-hardware-dialog-options"
              aria-labelledby="ac-hardware-dialog-title"
              ?disabled=${!n || this._hardwareSaving}
              @change=${this._selectHardwareDraft}
            >
              ${s}
            </fieldset>
          </div>
          ${!n || this._hardwareError ? G`<p role="alert" class="ac-hardware-dialog-error">
                ${this._hardwareText(n ? `${i}_error` : "unavailable")}
              </p>` : Z}
          <div class="ac-hardware-dialog-actions">
            <button
              type="button"
              ?disabled=${this._hardwareSaving}
              @click=${this._closeHardwareDialog}
            >
              ${wn("common.actions.cancel", this.language)}
            </button>
            <button
              type="submit"
              ?disabled=${!n || this._hardwareSaving || !o.includes(this._hardwareDraft) || this._hardwareDraft === r.state}
            >
              ${this._hardwareText(this._hardwareSaving ? "saving" : "apply")}
            </button>
          </div>
        </form>
      </dialog>
    `;
    }
    _renderHardwareImage(t, e, i = "") {
      const r = "string" == typeof this.hardwareImagePath ? this.hardwareImagePath.replace(/\/$/, "") : "";
      if (!e.includes(t)) return Z;
      const n = `/anycubic-cloud-hardware/${t}.png`,
        o = (/^\/local(?:\/[a-z0-9_-]+)+$/i.test(r) ? `${r}/${t}.png` : "") || n;
      return G`${Nn(o, G`<img
        src=${o}
        data-bundled-src=${n}
        alt=${i}
        width="44"
        height="44"
        hidden
        @load=${this._updateHardwareImage}
        @error=${this._updateHardwareImage}
      />`)}`;
    }
    _renderPrintSettingsContainer() {
      const t = {
          "ac-card-vertical": !!this.vertical
        },
        e = {
          height: this.isHidden ? "1px" : "auto",
          opacity: this.isHidden ? 0 : 1,
          scale: this.isHidden ? 0 : 1
        };
      return this.showSettingsButton || this.isPrinting ? G`
          <div
            class="ac-printer-card-infocontainer ${kn(t)}"
            style=${zn(e)}
            ${so(Object.assign({}, ws))}
          >
            <div
              class="ac-printer-card-settingssection ${kn(t)}"
            >
              <button
                class="ac-printer-card-button-settings"
                @click=${this._openPrintSettingsModal}
              >
                <ha-svg-icon .path=${"M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z"}></ha-svg-icon>
                ${this._buttonPrintSettings}
              </button>
            </div>
          </div>
        ` : Z;
    }
    _renderMaterialRackContainer() {
      const t = {
          "ac-card-vertical": !!this.vertical
        },
        e = {
          height: this.isHidden ? "1px" : "auto",
          opacity: this.isHidden ? 0 : 1,
          scale: this.isHidden ? 0 : 1
        };
      return this.hasMaterialRack ? G`
          <div
            class="ac-printer-card-infocontainer ${kn(t)}"
            style=${zn(e)}
            ${so(Object.assign({}, ws))}
          >
            <div class="ac-printer-card-mcbsection ${kn(t)}">
              <anycubic-printercard-multicolorbox_view
                .hass=${this.hass}
                .language=${this.language}
                .printerEntities=${this.printerEntities}
                .printerEntityIdPart=${this.printerEntityIdPart}
                .spoolsEntityId=${"material_rack_spools"}
                .showControls=${!1}
                .allowSpoolEdit=${!0}
              ></anycubic-printercard-multicolorbox_view>
            </div>
          </div>
        ` : Z;
    }
    _renderMultiColorBoxContainer() {
      const t = {
          "ac-card-vertical": !!this.vertical
        },
        e = {
          height: this.isHidden ? "1px" : "auto",
          opacity: this.isHidden ? 0 : 1,
          scale: this.isHidden ? 0 : 1
        };
      return this.hasColorbox ? G`
          <div
            class="ac-printer-card-infocontainer ${kn(t)}"
            style=${zn(e)}
            ${so(Object.assign({}, ws))}
          >
            <div class="ac-printer-card-mcbsection ${kn(t)}">
              <anycubic-printercard-multicolorbox_view
                .hass=${this.hass}
                .language=${this.language}
                .printerEntities=${this.printerEntities}
                .printerEntityIdPart=${this.printerEntityIdPart}
                .box_id=${0}
              ></anycubic-printercard-multicolorbox_view>
            </div>
          </div>
        ` : Z;
    }
    _renderSecondaryMultiColorBoxContainer() {
      const t = {
          "ac-card-vertical": !!this.vertical
        },
        e = {
          height: this.isHidden ? "1px" : "auto",
          opacity: this.isHidden ? 0 : 1,
          scale: this.isHidden ? 0 : 1
        };
      return this.hasSecondaryColorbox ? G`
          <div
            class="ac-printer-card-infocontainer ${kn(t)}"
            style=${zn(e)}
            ${so(Object.assign({}, ws))}
          >
            <div class="ac-printer-card-mcbsection ${kn(t)}">
              <anycubic-printercard-multicolorbox_view
                .hass=${this.hass}
                .language=${this.language}
                .printerEntities=${this.printerEntities}
                .printerEntityIdPart=${this.printerEntityIdPart}
                .box_id=${1}
              ></anycubic-printercard-multicolorbox_view>
            </div>
          </div>
        ` : Z;
    }
    _percentComplete() {
      return mi(ni(this.hass, this.printerEntities, this.printerEntityIdPart, "job_progress", -1).state);
    }
    static get styles() {
      return p`
      :host {
        display: block;
        --ac-printer-card-preview-size: 60px;
      }

      .ac-printer-card {
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: stretch;
        box-sizing: border-box;
        background: var(
          --ha-card-background,
          var(--card-background-color, white)
        );
        position: relative;
        overflow: hidden;
        border-radius: 16px;
        margin: 0px;
        box-shadow: var(
          --ha-card-box-shadow,
          0px 2px 1px -1px rgba(0, 0, 0, 0.2),
          0px 1px 1px 0px rgba(0, 0, 0, 0.14),
          0px 1px 3px 0px rgba(0, 0, 0, 0.12)
        );
      }

      .ac-printer-card-mainview {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        width: 100%;
      }

      .ac-printer-card-header {
        display: flex;
        flex-direction: row;
        align-items: center;
        box-sizing: border-box;
        width: 100%;
        justify-content: space-between;
      }

      .ac-h-justifycenter {
        justify-content: center;
      }

      .ac-printer-card-button-small {
        border: none;
        outline: none;
        background-color: transparent;
        width: 32px;
        height: 32px;
        font-size: 22px;
        line-height: 22px;
        box-sizing: border-box;
        padding: 0px;
        margin-right: 24px;
        margin-left: 24px;
        cursor: pointer;
        color: var(--primary-text-color);
      }

      .ac-printer-card-button-power[data-power-state="on"] {
        color: var(--success-color, #2e7d32);
      }

      .ac-printer-card-button-power ha-svg-icon {
        --icon-primary-color: currentColor;
      }

      .ac-printer-card-button-power[data-power-state="unknown"],
      .ac-printer-card-button-power[data-power-state="unavailable"] {
        color: var(--secondary-text-color, var(--primary-text-color));
      }

      .ac-printer-card-button-power:focus-visible {
        outline: 2px solid var(--primary-text-color);
        outline-offset: 2px;
      }

      .ac-printer-card-button-settings {
        border: none;
        border-radius: 6px;
        outline: none;
        background-color: transparent;
        font-size: 18px;
        box-sizing: border-box;
        padding: 4px 12px;
        margin-right: 24px;
        margin-left: 24px;
        cursor: pointer;
        color: var(--primary-text-color);
      }

      .ac-printer-card-button-settings:hover {
        background-color: #7f7f7f36;
      }

      .ac-printer-card-button-settings:active {
        background-color: #7f7f7f5e;
      }

      .ac-printer-card-button-name {
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        border: none;
        outline: none;
        background-color: transparent;
        padding: 24px;
      }
      .ac-printer-card-header-status-dot {
        margin: 0px 10px;
        height: 10px;
        width: 10px;
        border-radius: 5px;
        box-sizing: border-box;
      }

      .ac-printer-card-header-status-text {
        font-weight: bold;
        font-size: 22px;
        margin: 0px;
        color: var(--primary-text-color);
      }

      .ac-printer-card-infocontainer {
        width: 100%;
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
      }

      .ac-printer-card-infocontainer.ac-card-vertical {
        flex-direction: column;
      }

      .ac-printer-card-info-animcontainer {
        box-sizing: border-box;
        padding: 0px 8px 32px 8px;
        width: 50%;
        height: 100%;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
      }

      .ac-printer-card-info-animcontainer.ac-card-vertical {
        width: 100%;
        height: auto;
        padding-left: 64px;
        padding-right: 64px;
      }

      anycubic-printercard-printer_view {
        width: 100%;
        flex-grow: 1;
      }

      .ac-printer-card-info-vertprog {
        width: 50%;
        font-size: 36px;
        text-align: center;
        font-weight: bold;
      }

      anycubic-printercard-printer_view.ac-card-vertical {
        width: auto;
      }

      .ac-printer-card-info-statscontainer {
        box-sizing: border-box;
        padding: 0px 16px 32px 8px;
        width: 50%;
        height: 100%;
      }

      .ac-printer-card-info-statscontainer.ac-card-vertical {
        padding-left: 32px;
        padding-right: 32px;
        width: 100%;
        height: auto;
      }

      .ac-printer-card-hardware {
        align-self: stretch;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 8px 12px;
        margin: 0 16px 12px;
        padding: 8px 0 0;
        border-top: 1px solid var(--divider-color);
      }

      .ac-printer-card-hardware > * {
        display: inline-flex;
        align-items: center;
        min-width: 0;
      }

      .ac-printer-card-hardware img {
        width: var(--ac-printer-card-preview-size);
        height: var(--ac-printer-card-preview-size);
        object-fit: contain;
        border-radius: 6px;
      }

      .ac-printer-card-hardware img:not([hidden]) + .ac-hardware-fallback {
        display: none;
      }

      .ac-hardware-fallback {
        overflow-wrap: anywhere;
      }

      .ac-hardware-select {
        background: transparent;
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        padding: 2px;
        min-height: 44px;
        color: inherit;
        cursor: pointer;
        font: inherit;
      }

      .ac-hardware-select:hover {
        border-color: var(--primary-color);
      }

      .ac-hardware-select .ac-hardware-fallback {
        padding: 0 6px;
      }

      .ac-hardware-dialog {
        box-sizing: border-box;
        width: min(calc(100% - 24px), 560px);
        max-height: calc(100% - 24px);
        border: 0;
        border-radius: 16px;
        padding: 20px;
        background: var(
          --ha-card-background,
          var(--card-background-color, Canvas)
        );
        color: var(--primary-text-color);
        box-shadow: 0 12px 36px rgb(0 0 0 / 28%);
      }

      .ac-hardware-dialog::backdrop {
        background: rgb(0 0 0 / 42%);
      }

      .ac-hardware-dialog form {
        display: flex;
        flex-direction: column;
        max-height: calc(100dvh - 64px);
      }

      .ac-hardware-dialog h2 {
        margin: 0;
        font-size: 1.25rem;
        line-height: 1.3;
      }

      .ac-hardware-dialog p {
        margin: 8px 0 16px;
        line-height: 1.45;
      }

      .ac-hardware-dialog-scroll {
        min-height: 0;
        overflow-y: auto;
      }

      .ac-hardware-dialog-options {
        display: grid;
        grid-template-columns: repeat(
          auto-fit,
          minmax(min(100%, 4.75rem), 1fr)
        );
        gap: 8px;
        min-inline-size: 0;
        margin: 0;
        padding: 2px;
        border: 0;
      }

      .ac-hardware-dialog-options label {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        border: 1px solid var(--divider-color);
        border-radius: 12px;
        padding: 12px 8px;
        cursor: pointer;
        font-size: 0.875rem;
        text-align: center;
        overflow-wrap: anywhere;
      }

      .ac-hardware-dialog[data-kind="nozzle"] .ac-hardware-dialog-options {
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 7rem), 1fr));
      }

      .ac-hardware-dialog-options strong {
        display: block;
        margin-bottom: 2px;
      }

      .ac-hardware-dialog[data-kind="nozzle"] .ac-hardware-dialog-options img {
        width: min(100%, 62px);
      }

      .ac-hardware-dialog-options:disabled label {
        cursor: default;
      }

      .ac-hardware-dialog-options input {
        margin: 0;
        align-self: flex-end;
        accent-color: var(--primary-color, Highlight);
      }

      .ac-hardware-dialog-options label:has(input:checked) {
        border-color: var(--primary-color, Highlight);
      }

      .ac-hardware-dialog-options img {
        width: min(100%, 88px);
        height: auto;
        aspect-ratio: 1;
        object-fit: contain;
        border-radius: 6px;
      }

      .ac-hardware-dialog-actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 16px;
      }

      .ac-hardware-dialog-actions button {
        min-height: 44px;
        padding: 0 14px;
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        background: transparent;
        color: inherit;
        font: inherit;
        cursor: pointer;
      }

      .ac-hardware-dialog-actions button[type="submit"]:not(:disabled) {
        border-color: transparent;
        background: var(--primary-color, Highlight);
        color: var(--text-primary-color, HighlightText);
      }

      .ac-hardware-dialog-actions button:disabled {
        color: var(--disabled-text-color);
        cursor: default;
      }

      .ac-hardware-dialog .ac-hardware-dialog-error {
        margin-bottom: 0;
        color: var(--error-color);
      }

      .ac-printer-card-mcbsection {
        box-sizing: border-box;
        padding: 6px;
        width: 100%;
        height: 100%;
      }

      .ac-printer-card-mcbsection.ac-card-vertical {
        height: auto;
      }

      .ac-hidden {
        display: none;
      }
    `;
    }
  };
  n([At(".ac-printer-card")], Cs.prototype, "_printerCardContainer", void 0), n([At(".ac-hardware-dialog")], Cs.prototype, "_hardwareDialog", void 0), n([ft()], Cs.prototype, "_hardwareDraft", void 0), n([ft()], Cs.prototype, "_hardwareTarget", void 0), n([ft()], Cs.prototype, "_hardwareSaving", void 0), n([ft()], Cs.prototype, "_hardwareError", void 0), n([bt()], Cs.prototype, "hass", void 0), n([bt()], Cs.prototype, "language", void 0), n([bt({
    attribute: "monitored-stats"
  })], Cs.prototype, "monitoredStats", void 0), n([bt({
    attribute: !1
  })], Cs.prototype, "hardwareImagePath", void 0), n([bt({
    attribute: "selected-printer-id"
  })], Cs.prototype, "selectedPrinterID", void 0), n([bt({
    attribute: "selected-printer-device"
  })], Cs.prototype, "selectedPrinterDevice", void 0), n([bt({
    type: Boolean
  })], Cs.prototype, "round", void 0), n([bt({
    type: Boolean
  })], Cs.prototype, "use_24hr", void 0), n([bt({
    attribute: "show-settings-button",
    type: Boolean
  })], Cs.prototype, "showSettingsButton", void 0), n([bt({
    attribute: "always-show",
    type: Boolean
  })], Cs.prototype, "alwaysShow", void 0), n([bt({
    attribute: "temperature-unit",
    type: String
  })], Cs.prototype, "temperatureUnit", void 0), n([bt({
    attribute: "light-entity-id",
    type: String
  })], Cs.prototype, "lightEntityId", void 0), n([bt({
    attribute: "power-entity-id",
    type: String
  })], Cs.prototype, "powerEntityId", void 0), n([bt({
    attribute: "camera-entity-id",
    type: String
  })], Cs.prototype, "cameraEntityId", void 0), n([bt({
    type: Boolean
  })], Cs.prototype, "vertical", void 0), n([bt({
    attribute: "scale-factor"
  })], Cs.prototype, "scaleFactor", void 0), n([bt({
    attribute: "slot-colors"
  })], Cs.prototype, "slotColors", void 0), n([ft()], Cs.prototype, "_showVideo", void 0), n([ft()], Cs.prototype, "cameraEntityState", void 0), n([ft()], Cs.prototype, "isHidden", void 0), n([ft()], Cs.prototype, "isPrinting", void 0), n([ft()], Cs.prototype, "hiddenOverride", void 0), n([ft()], Cs.prototype, "hasColorbox", void 0), n([ft()], Cs.prototype, "hasSecondaryColorbox", void 0), n([ft()], Cs.prototype, "hasMaterialRack", void 0), n([ft()], Cs.prototype, "lightIsOn", void 0), n([ft()], Cs.prototype, "statusColor", void 0), n([ft()], Cs.prototype, "printerEntities", void 0), n([ft()], Cs.prototype, "printerEntityIdPart", void 0), n([ft()], Cs.prototype, "progressPercent", void 0), n([ft()], Cs.prototype, "_buttonPrintSettings", void 0), n([ft()], Cs.prototype, "_togglingLight", void 0), n([ft()], Cs.prototype, "_togglingPower", void 0), Cs = n([Si("anycubic-printercard-card")], Cs);
  const Fs = [...xi(), Me.DryingStatus, Me.DryingTime],
    Ts = [...wi(), Me.PrinterOnline, Me.Availability, Me.ProjectName, Me.CurrentLayer],
    ks = xi(),
    Ds = ["printer_name", "printer_id", "printer_mac", "printer_model", "printer_fw_version", "printer_fw_update_available", "printer_online", "printer_available", "curr_nozzle_temp", "curr_hotbed_temp", "target_nozzle_temp", "target_hotbed_temp", "job_state", "job_progress", "ace_fw_version", "ace_fw_update_available", "drying_active", "drying_progress"];
  let Ks = class extends ut {
    constructor() {
      super(...arguments), this.isFDM = !1, this.monitoredStats = Ts;
    }
    willUpdate(t) {
      var e;
      if (super.willUpdate(t), t.has("language") && (this._statTranslations = Ds.reduce((t, e) => (t[e] = wn(`panels.main.cards.main.fields.${e}`, this.language), t), {})), t.has("selectedPrinterDevice") && (this.printerID = di(this.selectedPrinterDevice), this.printerMAC = (e = this.selectedPrinterDevice) && e.connections.length > 0 && e.connections[0].length > 1 ? e.connections[0][1] : null), (t.has("hass") || t.has("selectedPrinterID")) && (this.printerEntities = Qe(this.hass, this.selectedPrinterID), this.printerEntityIdPart = ti(this.printerEntities)), t.has("hass") || t.has("selectedPrinterID") || t.has("language")) {
        this.isFDM = ci(this.hass, this.printerEntities, this.printerEntityIdPart), this.printerStateFwUpdateAvailable = li(this.hass, this.printerEntities, this.printerEntityIdPart, "printer_firmware");
        const t = Pn(this.hass, this.printerEntities, this.printerEntityIdPart, this.language);
        this.printerStateAvailable = t.availability, this.printerStateOnline = t.online, this.jobStatePrintState = t.status;
        const e = t => Ai(oi(this.hass, this.printerEntities, this.printerEntityIdPart, t));
        this.printerStateCurrNozzleTemp = e("nozzle_temperature"), this.printerStateCurrHotbedTemp = e("hotbed_temperature"), this.printerStateTargetNozzleTemp = e("target_nozzle_temperature"), this.printerStateTargetHotbedTemp = e("target_hotbed_temperature");
        const i = oi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_progress");
        this.jobStateProgress = vi(i), this.aceStateFwUpdateAvailable = li(this.hass, this.printerEntities, this.printerEntityIdPart, "ace_firmware"), this.aceStateDryingActive = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "drying_active", "Drying", "Not Drying"), this.aceStateDryingRemaining = si(this.hass, this.printerEntities, this.printerEntityIdPart, "drying_remaining_time"), this.aceStateDryingTotal = si(this.hass, this.printerEntities, this.printerEntityIdPart, "drying_total_duration"), this.aceDryingProgress = void 0 !== this.aceStateDryingRemaining && void 0 !== this.aceStateDryingTotal ? String((this.aceStateDryingTotal > 0 ? Math.round(1e4 * (1 - this.aceStateDryingRemaining / this.aceStateDryingTotal)) / 100 : 0).toFixed(2)) + "%" : void 0, this.aceStateFwUpdateAvailable ? this.monitoredStats = Fs : this.isFDM ? this.monitoredStats = ks : this.monitoredStats = Ts;
      }
    }
    _renderInfoRow(t, e) {
      return G`
      <div class="info-row">
        <span class="info-heading"> ${this._statTranslations[t]}:</span>
        <span class="info-detail">${e}</span>
      </div>
    `;
    }
    _renderOptionalInfoRow(t, e) {
      return void 0 !== e ? this._renderInfoRow(t, e) : null;
    }
    render() {
      var t, e, i, r, n, o, s, a, l;
      return G`
      <printer-card elevation="2">
        <anycubic-printercard-card
          .hass=${this.hass}
          .language=${this.language}
          .selectedPrinterID=${this.selectedPrinterID}
          .selectedPrinterDevice=${this.selectedPrinterDevice}
          .vertical=${null !== (t = this.panel.config.vertical) && void 0 !== t && t}
          .round=${null !== (e = this.panel.config.round) && void 0 !== e && e}
          .use_24hr=${null === (i = this.panel.config.use_24hr) || void 0 === i || i}
          .temperatureUnit=${this.panel.config.temperatureUnit}
          .lightEntityId=${this.panel.config.lightEntityId}
          .powerEntityId=${this.panel.config.powerEntityId}
          .cameraEntityId=${this.panel.config.cameraEntityId}
          .monitoredStats=${null !== (r = this.panel.config.monitoredStats) && void 0 !== r ? r : this.monitoredStats}
          .scaleFactor=${this.panel.config.scaleFactor}
          .slotColors=${this.panel.config.slotColors}
          .showSettingsButton=${null === (n = this.panel.config.showSettingsButton) || void 0 === n || n}
          .alwaysShow=${this.panel.config.alwaysShow}
        ></anycubic-printercard-card>
        <div class="ac-extra-printer-info">
          ${this._renderInfoRow("printer_name", this.selectedPrinterDevice ? this.selectedPrinterDevice.name : null)}
          ${this._renderInfoRow("printer_id", this.printerID)}
          ${this._renderInfoRow("printer_mac", this.printerMAC)}
          ${this._renderInfoRow("printer_model", this.selectedPrinterDevice ? this.selectedPrinterDevice.model : null)}
          ${this._renderInfoRow("printer_fw_version", this.selectedPrinterDevice ? this.selectedPrinterDevice.sw_version : null)}
          ${this._renderInfoRow("printer_fw_update_available", this.printerStateFwUpdateAvailable)}
          ${this._renderInfoRow("printer_online", this.printerStateOnline)}
          ${this._renderInfoRow("printer_available", this.printerStateAvailable)}
          ${this.isFDM ? G`
                ${this._renderInfoRow("curr_nozzle_temp", null !== (o = this.printerStateCurrNozzleTemp) && void 0 !== o ? o : "-")}
                ${this._renderInfoRow("curr_hotbed_temp", null !== (s = this.printerStateCurrHotbedTemp) && void 0 !== s ? s : "-")}
                ${this._renderInfoRow("target_nozzle_temp", null !== (a = this.printerStateTargetNozzleTemp) && void 0 !== a ? a : "-")}
                ${this._renderInfoRow("target_hotbed_temp", null !== (l = this.printerStateTargetHotbedTemp) && void 0 !== l ? l : "-")}
              ` : Z}
          ${this._renderInfoRow("job_state", this.jobStatePrintState)}
          ${this._renderInfoRow("job_progress", this.jobStateProgress)}
          ${this._renderOptionalInfoRow("ace_fw_update_available", this.aceStateFwUpdateAvailable)}
          ${this._renderOptionalInfoRow("drying_active", this.aceStateDryingActive)}
          ${this._renderOptionalInfoRow("drying_progress", this.aceDryingProgress)}
        </div>
      </printer-card>
    `;
    }
    static get styles() {
      return p`
      :host {
        padding: 16px;
        display: block;
      }
      printer-card {
        padding: 16px;
        display: block;
        font-size: 18px;
        max-width: 600px;
        margin: 0 auto;
      }

      anycubic-printercard-card {
        margin: 24px;
      }

      .ac-extra-printer-info {
        padding: 20px 40px;
      }

      .info-row {
        margin-bottom: 6px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-direction: row;
        box-sizing: border-box;
        width: 100%;
      }

      .info-heading {
        margin-right: 10px;
        font-size: 0.85em;
      }

      .info-detail {
        font-weight: 700;
      }
    `;
    }
  };
  n([bt()], Ks.prototype, "hass", void 0), n([bt()], Ks.prototype, "language", void 0), n([bt({
    type: Boolean,
    reflect: !0
  })], Ks.prototype, "narrow", void 0), n([bt()], Ks.prototype, "route", void 0), n([bt()], Ks.prototype, "panel", void 0), n([bt({
    attribute: "selected-printer-id"
  })], Ks.prototype, "selectedPrinterID", void 0), n([bt({
    attribute: "selected-printer-device"
  })], Ks.prototype, "selectedPrinterDevice", void 0), n([ft()], Ks.prototype, "printerEntities", void 0), n([ft()], Ks.prototype, "printerEntityIdPart", void 0), n([ft()], Ks.prototype, "printerID", void 0), n([ft()], Ks.prototype, "printerMAC", void 0), n([ft()], Ks.prototype, "printerStateFwUpdateAvailable", void 0), n([ft()], Ks.prototype, "printerStateAvailable", void 0), n([ft()], Ks.prototype, "printerStateOnline", void 0), n([ft()], Ks.prototype, "printerStateCurrNozzleTemp", void 0), n([ft()], Ks.prototype, "printerStateCurrHotbedTemp", void 0), n([ft()], Ks.prototype, "printerStateTargetNozzleTemp", void 0), n([ft()], Ks.prototype, "printerStateTargetHotbedTemp", void 0), n([ft()], Ks.prototype, "jobStateProgress", void 0), n([ft()], Ks.prototype, "jobStatePrintState", void 0), n([ft()], Ks.prototype, "aceStateFwUpdateAvailable", void 0), n([ft()], Ks.prototype, "aceStateDryingActive", void 0), n([ft()], Ks.prototype, "aceStateDryingRemaining", void 0), n([ft()], Ks.prototype, "aceStateDryingTotal", void 0), n([ft()], Ks.prototype, "aceDryingProgress", void 0), n([ft()], Ks.prototype, "isFDM", void 0), n([ft()], Ks.prototype, "monitoredStats", void 0), n([ft()], Ks.prototype, "_statTranslations", void 0), Ks = n([Si("anycubic-view-main")], Ks);
  let Hs = class extends ut {
    constructor() {
      super(...arguments), this._showCamera = !1, this._startCamera = () => {
        this._showCamera = !0;
      }, this._stopCamera = t => {
        t.stopPropagation(), this._showCamera = !1;
      };
    }
    willUpdate(t) {
      super.willUpdate(t), t.has("language") && (this._title = wn("panels.side.title", this.language)), (t.has("hass") || t.has("panel") || t.has("selectedPrinterID") || t.has("selectedPrinterDevice")) && (this._cameraEntity = this._getConfiguredCameraEntity()), (t.has("selectedPrinterID") || t.has("selectedPrinterDevice")) && (this._showCamera = !1);
    }
    render() {
      var t, e;
      return G`
      <section class="side-view">
        <header class="side-header">
          <h1>${this._title}</h1>
          <span>${null !== (e = null === (t = this.selectedPrinterDevice) || void 0 === t ? void 0 : t.name) && void 0 !== e ? e : ""}</span>
        </header>
        <div class="camera-stage">
          ${this._showCamera ? this._renderCamera() : this._renderCameraPlaceholder()}
        </div>
      </section>
    `;
    }
    _renderCamera() {
      var t, e, i;
      return G`
      <anycubic-printercard-camera_view
        .hass=${this.hass}
        .language=${this.language}
        .showVideo=${!0}
        .showControls=${!0}
        .cameraEntity=${this._cameraEntity}
        .configEntryId=${(null === (t = this.selectedPrinterDevice) || void 0 === t ? void 0 : t.primary_config_entry) || (null === (e = this.selectedPrinterDevice) || void 0 === e ? void 0 : e.config_entries[0])}
        .printerId=${null === (i = this.selectedPrinterDevice) || void 0 === i ? void 0 : i.serial_number}
      ></anycubic-printercard-camera_view>
      <button
        class="camera-stop"
        @click=${this._stopCamera}
        title=${wn("camera.controls.stop", this.language)}
        aria-label=${wn("camera.controls.stop", this.language)}
      >
        <ha-svg-icon .path=${"M18,18H6V6H18V18Z"}></ha-svg-icon>
      </button>
    `;
    }
    _renderCameraPlaceholder() {
      return G`
      <button
        class="camera-play"
        @click=${this._startCamera}
        title=${wn("camera.controls.play", this.language)}
        aria-label=${wn("camera.controls.play", this.language)}
      >
        <ha-svg-icon .path=${En}></ha-svg-icon>
      </button>
    `;
    }
    _getConfiguredCameraEntity() {
      const t = this._getConfiguredCameraEntityId();
      return t ? qe(this.hass, {
        entity_id: t
      }) : void 0;
    }
    _getConfiguredCameraEntityId() {
      var t;
      const e = this.panel.config.cameraEntityIds;
      return (e ? (this.selectedPrinterID ? e[this.selectedPrinterID] : void 0) || ((null === (t = this.selectedPrinterDevice) || void 0 === t ? void 0 : t.serial_number) ? e[this.selectedPrinterDevice.serial_number] : void 0) : void 0) || this.panel.config.cameraEntityId;
    }
    static get styles() {
      return p`
      :host {
        box-sizing: border-box;
        display: block;
        width: 100%;
      }

      .side-view {
        box-sizing: border-box;
        display: grid;
        gap: 16px;
        grid-template-rows: auto minmax(320px, 1fr);
        height: 100%;
        padding: 16px;
        width: 100%;
      }

      .side-header {
        align-items: baseline;
        display: flex;
        gap: 12px;
        justify-content: space-between;
        min-width: 0;
      }

      .side-header h1 {
        color: var(--primary-text-color);
        font-size: 22px;
        font-weight: 600;
        line-height: 1.2;
        margin: 0;
      }

      .side-header span {
        color: var(--secondary-text-color);
        font-size: 14px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .camera-stage {
        background: black;
        border-radius: 8px;
        min-height: 320px;
        overflow: hidden;
        position: relative;
        width: 100%;
      }

      .camera-play,
      .camera-stop {
        align-items: center;
        background: rgb(255 255 255 / 12%);
        border: 1px solid rgb(255 255 255 / 28%);
        border-radius: 50%;
        color: #fff;
        cursor: pointer;
        display: inline-flex;
        height: 52px;
        justify-content: center;
        padding: 0;
        transition:
          background 140ms ease,
          border-color 140ms ease,
          transform 140ms ease;
        width: 52px;
      }

      .camera-play {
        left: 50%;
        position: absolute;
        top: 50%;
        transform: translate(-50%, -50%);
      }

      .camera-stop {
        height: 36px;
        position: absolute;
        right: 14px;
        top: 14px;
        width: 36px;
        z-index: 2;
      }

      .camera-play:hover,
      .camera-stop:hover {
        background: rgb(255 255 255 / 20%);
        border-color: rgb(255 255 255 / 46%);
      }

      .camera-play ha-svg-icon {
        height: 30px;
        width: 30px;
      }

      .camera-stop ha-svg-icon {
        height: 22px;
        width: 22px;
      }

      @media (max-width: 599px) {
        .side-view {
          gap: 12px;
          grid-template-rows: auto minmax(260px, 62vh);
          padding: 12px 0;
        }

        .side-header {
          align-items: start;
          flex-direction: column;
          gap: 4px;
          padding: 0 12px;
        }
      }
    `;
    }
  };
  n([bt()], Hs.prototype, "hass", void 0), n([bt()], Hs.prototype, "language", void 0), n([bt({
    type: Boolean,
    reflect: !0
  })], Hs.prototype, "narrow", void 0), n([bt()], Hs.prototype, "route", void 0), n([bt()], Hs.prototype, "panel", void 0), n([bt({
    attribute: "selected-printer-id"
  })], Hs.prototype, "selectedPrinterID", void 0), n([bt({
    attribute: "selected-printer-device"
  })], Hs.prototype, "selectedPrinterDevice", void 0), n([ft()], Hs.prototype, "_title", void 0), n([ft()], Hs.prototype, "_cameraEntity", void 0), n([ft()], Hs.prototype, "_showCamera", void 0), Hs = n([Si("anycubic-view-side")], Hs);
  const Us = p`
  :host {
    padding: 16px;
    display: block;
  }

  .files-card {
    padding: 16px;
    display: block;
    font-size: 18px;
    margin: 0 auto;
    text-align: center;
  }

  .files-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    flex-wrap: wrap;
    padding: 0;
    margin: 0;
  }

  .file-toolbar {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-bottom: 20px;
  }

  .file-status-msg {
    color: var(--secondary-text-color);
    font-size: 16px;
    font-weight: 700;
    margin: 16px 0 24px;
  }

  .file-info {
    display: flex;
    min-height: 20px;
    min-width: 250px;
    border: 2px solid #ccc3;
    border-radius: 16px;
    padding: 16px 32px;
    line-height: 20px;
    text-align: center;
    font-weight: 900;
    margin: 6px;
    width: 100%;
    justify-content: space-between;
    gap: 12px;
    align-items: center;
  }

  .file-actions {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: flex-end;
    gap: 12px;
  }

  .file-name {
    display: flex;
    flex: 1 1 auto;
    align-items: center;
    gap: 8px;
    line-height: 20px;
    text-align: left;
    font-weight: 900;
    margin: 6px;
    word-wrap: break-word;
    max-width: none;
    min-width: 0;
  }

  .file-name span {
    overflow-wrap: anywhere;
  }

  .file-open-button {
    border: 0;
    background: none;
    color: inherit;
    cursor: pointer;
    font: inherit;
    width: 100%;
    max-width: none;
    padding: 0;
  }

  .file-info:hover {
    background-color: #ccc3;
    border-color: #ccc9;
  }

  .file-refresh-button {
    padding: 10px;
  }

  .file-refresh-icon {
    --mdc-icon-size: 50px;
  }

  .file-delete-button {
    padding: 4px;
    margin-left: 10px;
  }

  .file-action-button {
    padding: 4px;
    min-width: 40px;
    min-height: 40px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .print-preparation {
    max-width: 760px;
    text-align: left;
  }

  .print-preparation-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
  }

  .print-preparation-header h2 {
    margin: 0;
    font-size: 24px;
  }

  .print-preparation-details {
    display: grid;
    gap: 12px;
    margin: 24px 0;
  }

  .print-preparation-details div {
    display: grid;
    grid-template-columns: minmax(120px, 180px) 1fr;
    gap: 16px;
    align-items: start;
  }

  .print-preparation-details dt {
    font-weight: 700;
    color: var(--secondary-text-color);
  }

  .print-preparation-details dd {
    margin: 0;
    overflow-wrap: anywhere;
  }

  .slot-list-label {
    display: block;
    font-weight: 700;
    margin-bottom: 8px;
  }

  .print-slot-selection {
    margin-top: 24px;
  }

  .print-slot-selection h3 {
    margin: 0 0 6px;
    font-size: 18px;
  }

  .print-slot-selection p,
  .manual-slot-entry p {
    margin: 0 0 14px;
    color: var(--secondary-text-color);
  }

  .print-slot-options {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(104px, 1fr));
    gap: 10px;
  }

  .print-slot-option {
    position: relative;
    display: grid;
    min-width: 0;
    min-height: 118px;
    padding: 12px 8px 10px;
    place-items: center;
    align-content: start;
    gap: 5px;
    border: 1px solid var(--divider-color);
    border-radius: 6px;
    background: var(--card-background-color);
    color: var(--primary-text-color);
    font: inherit;
    cursor: pointer;
  }

  .print-slot-option:hover,
  .print-slot-option.selected {
    border-color: var(--primary-color);
  }

  .print-slot-option.selected {
    background: color-mix(
      in srgb,
      var(--primary-color) 10%,
      var(--card-background-color)
    );
  }

  .print-slot-color {
    display: grid;
    width: 46px;
    height: 46px;
    place-items: center;
    border: 2px solid
      color-mix(in srgb, var(--slot-color) 70%, var(--primary-text-color));
    border-radius: 50%;
    background: var(--slot-color);
    color: var(--slot-contrast);
    font-weight: 700;
  }

  .print-slot-material {
    width: 100%;
    overflow-wrap: anywhere;
    font-weight: 700;
    line-height: 1.15;
    text-align: center;
  }

  .print-slot-source {
    color: var(--secondary-text-color);
    font-size: 12px;
  }

  .print-slot-order {
    position: absolute;
    top: 6px;
    right: 6px;
    display: grid;
    width: 24px;
    height: 24px;
    place-items: center;
    border-radius: 50%;
    background: var(--primary-color);
    color: var(--text-primary-color);
    font-size: 12px;
    font-weight: 700;
  }

  .manual-slot-entry {
    margin-top: 20px;
    padding-top: 2px;
  }

  .manual-slot-entry summary {
    width: fit-content;
    color: var(--secondary-text-color);
    cursor: pointer;
    font-weight: 700;
  }

  .manual-slot-entry[open] summary {
    margin-bottom: 10px;
  }

  .print-preview {
    display: flex;
    width: 100%;
    min-height: 220px;
    max-height: 360px;
    margin: 0 0 24px;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border: 1px solid var(--divider-color);
    border-radius: 6px;
    background: var(--secondary-background-color);
  }

  .print-preview img {
    display: block;
    width: 100%;
    height: 100%;
    max-height: 360px;
    object-fit: contain;
  }

  .print-preview-status {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 24px;
    color: var(--secondary-text-color);
    text-align: center;
  }

  .slot-list-input {
    width: 100%;
    box-sizing: border-box;
    padding: 12px;
    border: 1px solid var(--divider-color);
    border-radius: 6px;
    background: var(--card-background-color);
    color: var(--primary-text-color);
    font: inherit;
  }

  .task-options {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
    gap: 8px 16px;
    margin: 20px 0 0;
    border: 1px solid var(--divider-color);
    border-radius: 12px;
    padding: 12px;
    min-width: 0;
  }

  .task-options label {
    display: flex;
    gap: 8px;
    align-items: center;
    min-height: 36px;
    cursor: pointer;
  }

  .task-options input {
    accent-color: var(--primary-color);
    width: 18px;
    height: 18px;
  }

  .print-preparation-actions {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    margin-top: 24px;
  }

  .primary-button,
  .secondary-button {
    min-height: 44px;
    padding: 0 18px;
    border-radius: 6px;
    border: 1px solid var(--divider-color);
    font: inherit;
    font-weight: 700;
    cursor: pointer;
  }

  .primary-button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    border-color: var(--primary-color);
    background: var(--primary-color);
    color: var(--text-primary-color);
  }

  .secondary-button {
    background: transparent;
    color: var(--primary-text-color);
  }

  .no-mqtt-msg {
  }

  @media (max-width: 599px) {
    :host {
      padding: 6px;
    }

    .files-card {
      padding: 0px;
    }

    .file-info {
      padding: 6px 6px;
      margin: 6px 0px;
    }

    .print-preparation-details div {
      grid-template-columns: 1fr;
      gap: 4px;
    }

    .print-preparation-actions {
      flex-direction: column-reverse;
    }

    .print-preview {
      min-height: 180px;
      max-height: 280px;
    }
  }
`,
    Bs = ["auto_leveling", "ai_detect", "flow_calibration", "vibration_compensation", "camera_timelapse"];
  class Is extends ut {
    constructor() {
      super(...arguments), this._isRefreshing = !1, this._supportsMQTT = !1, this._httpResponse = !1, this._currentPath = "/", this._printSlotNumbers = "", this._taskOptions = {}, this._isPrinting = !1, this._printPreviewLoading = !1, this._printPreviewRequest = 0, this._printPreparationRevision = 0, this.refreshList = () => {
        this.requestFileList(this._currentPath);
      }, this.requestFileList = t => {
        this._listRefreshEntity && (this.startRefreshWait(), this.hass.callService("button", "press", {
          entity_id: this._listRefreshEntity.entity_id
        }).catch(t => {
          this.finishRefreshWait();
        }));
      }, this.requestFileListService = (t, e) => {
        this.selectedPrinterDevice && (this.startRefreshWait(), this.normalizePath(e) !== this._currentPath && (this._fileArray = void 0), this.hass.callService($e, t, {
          config_entry: this.selectedPrinterDevice.primary_config_entry,
          device_id: this.selectedPrinterDevice.id,
          path: e
        }).catch(t => {
          this.finishRefreshWait();
        }));
      }, this.updateFileArray = t => {
        this._fileArray = null != t ? t : void 0, null != t && this.finishRefreshWait();
      }, this.startRefreshWait = () => {
        this._isRefreshing = !0, void 0 !== this._refreshTimeoutId && window.clearTimeout(this._refreshTimeoutId), this._refreshTimeoutId = window.setTimeout(() => {
          this._refreshTimeoutId = void 0, this._isRefreshing = !1;
        }, Is.REFRESH_TIMEOUT_MS);
      }, this.finishRefreshWait = () => {
        void 0 !== this._refreshTimeoutId && (window.clearTimeout(this._refreshTimeoutId), this._refreshTimeoutId = void 0), this._isRefreshing = !1;
      }, this.autoLoadInitialFileList = () => {
        if (!this.selectedPrinterDevice || !this.hasFileListRequestTarget() || this._isRefreshing || void 0 !== this._fileArray || !this._httpResponse && !this._supportsMQTT) return;
        const t = this.getAutoLoadRequestTarget();
        if (!t) return;
        const e = [this.tagName.toLowerCase(), this.selectedPrinterID, t].join(":"),
          i = Is.autoLoadAttemptedAt.get(e);
        i && Date.now() - i < Is.AUTO_LOAD_RETRY_MS || (Is.autoLoadAttemptedAt.set(e, Date.now()), this.requestFileList("/"));
      }, this.hasFileListRequestTarget = () => Boolean(this._listRefreshEntity), this.getAutoLoadRequestTarget = () => {
        var t;
        return null === (t = this._listRefreshEntity) || void 0 === t ? void 0 : t.entity_id;
      }, this.normalizePath = t => {
        if (!t) return "/";
        let e = t.replace(/\\/g, "/").trim();
        return e ? (e.startsWith("/") || (e = `/${e}`), e = e.replace(/\/+/g, "/"), e.length > 1 && (e = e.replace(/\/$/g, "")), e || "/") : "/";
      }, this.joinPath = (t, e) => {
        const i = this.normalizePath(t);
        return this.normalizePath("/" === i ? `/${e}` : `${i}/${e}`);
      }, this.canPrintFile = t => {
        if (t.is_dir || !t.name) return !1;
        const e = t.name.toLowerCase();
        return e.endsWith(".gcode") || e.endsWith(".gcode.gz") || e.endsWith(".3mf");
      }, this.parseSlotNumbers = () => {
        const t = this._printSlotNumbers.trim();
        if (!t) return;
        const e = t.split(/[,\s]+/).map(t => Number.parseInt(t, 10)).filter(t => Number.isInteger(t) && t > 0);
        return e.length > 0 ? e : void 0;
      }, this.renderTaskOption = t => G`
    <label>
      <input
        type="checkbox"
        name=${t}
        .checked=${!0 === this._taskOptions[t]}
        @change=${this.updateTaskOption}
      />
      ${wn(`start_options.${t}`, this.language)}
    </label>
  `, this.updateTaskOption = t => {
        const e = t.currentTarget;
        this._taskOptions = Object.assign(Object.assign({}, this._taskOptions), {
          [e.name]: e.checked
        });
      }, this.renderPrintSlotOptions = (t, e) => co(t, t => {
        const i = e.indexOf(t.serviceSlot),
          r = i >= 0,
          n = {
            "--slot-color": this.getPrintSlotColor(t.color),
            "--slot-contrast": this.getPrintSlotContrast(t.color)
          };
        return G`
        <button
          type="button"
          class="print-slot-option ${r ? "selected" : ""}"
          style=${zn(n)}
          aria-pressed=${r ? "true" : "false"}
          .disabled=${this._isPrinting}
          .slotNumber=${t.serviceSlot}
          title=${wn("files.prepare.slot_title", this.language, "{display_slot}", t.displaySlot)}
          @click=${this.togglePrintSlot}
        >
          <span class="print-slot-color">
            <span>${t.displaySlot}</span>
          </span>
          <span class="print-slot-material">${t.material_type}</span>
          <span class="print-slot-source">
            ${"ace" === t.source ? wn("files.prepare.ace_slot", this.language, "{slot}", t.localSlot) : wn("files.prepare.material_rack", this.language)}
          </span>
          ${r ? G`<span class="print-slot-order">${i + 1}</span>` : Z}
        </button>
      `;
      }), this.getPrintSlotOptions = () => {
        const t = ni(this.hass, this.printerEntities, this.printerEntityIdPart, "material_rack_spools", "not loaded", {
            spool_info: []
          }),
          e = Array.isArray(t.attributes.spool_info) ? t.attributes.spool_info : [],
          i = [];
        return [{
          suffix: "material_rack_spools",
          spoolInfo: e
        }, {
          suffix: "ace_spools"
        }, {
          suffix: "secondary_multi_color_box_spools"
        }].forEach(({
          suffix: t,
          spoolInfo: e
        }) => {
          const r = e ? void 0 : ni(this.hass, this.printerEntities, this.printerEntityIdPart, t, "not loaded", {
              spool_info: []
            }),
            n = e || (Array.isArray(null == r ? void 0 : r.attributes.spool_info) ? r.attributes.spool_info : []);
          i.push(...n.map((t, e) => {
            var i, r, n;
            const o = Number(null !== (i = t.local_slot) && void 0 !== i ? i : e + 1),
              s = Number(null !== (n = null !== (r = t.display_slot) && void 0 !== r ? r : t.slot) && void 0 !== n ? n : o),
              a = s;
            if (!(!t.spool_loaded || !0 === t.reserved_by_ace || !Number.isInteger(a) || a < 1 || !Number.isInteger(s) || s < 1 || !Array.isArray(t.color) || t.color.length < 3)) return Object.assign(Object.assign({}, t), {
              displaySlot: s,
              localSlot: o,
              serviceSlot: a
            });
          }).filter(t => void 0 !== t));
        }), i;
      }, this.getPrintSlotColor = t => {
        const [e, i, r] = t.map(t => Math.min(255, Math.max(0, Number(t) || 0)));
        return `rgb(${e}, ${i}, ${r})`;
      }, this.getPrintSlotContrast = t => {
        const [e, i, r] = t.map(t => Math.min(255, Math.max(0, Number(t) || 0)));
        return (299 * e + 587 * i + 114 * r) / 1e3 > 150 ? "#111" : "#fff";
      }, this.togglePrintSlot = t => {
        var e;
        const i = t.currentTarget.slotNumber,
          r = null !== (e = this.parseSlotNumbers()) && void 0 !== e ? e : [],
          n = r.indexOf(i);
        n >= 0 ? r.splice(n, 1) : r.push(i), this._printSlotNumbers = r.join(", ");
      }, this.openPrintPreparation = t => {
        const e = t.currentTarget.file_info;
        this.selectedPrinterDevice && !this._isPrinting && this.canPrintFile(e) && (this.resetPrintPreparation(), this._printPreparationPrinterId = this.selectedPrinterDevice.id, this._printPreparationFile = e, this.loadPrintPreview(e));
      }, this.closePrintPreparation = () => {
        this._isPrinting || this.resetPrintPreparation();
      }, this.resetPrintPreparation = () => {
        this._printPreparationRevision += 1, this._printPreparationPrinterId = void 0, this._printPreparationFile = void 0, this._isPrinting = !1, this._taskOptions = {}, this._printSlotNumbers = "", this._printError = void 0, this._printPreviewImage = void 0, this._printPreviewLoading = !1, this._printPreviewRequest += 1;
      }, this.updatePrintSlotNumbers = t => {
        this._printSlotNumbers = t.currentTarget.value;
      }, this.confirmPrintFile = () => {
        var t;
        if (this._printPreparationFile && this._printPreparationPrinterId !== (null === (t = this.selectedPrinterDevice) || void 0 === t ? void 0 : t.id)) return void this.resetPrintPreparation();
        if (this._isPrinting || !this._printPreparationFile || !this.selectedPrinterDevice) return;
        this._isPrinting = !0, this._printError = void 0;
        const e = this._printPreparationRevision,
          i = this._printPreparationPrinterId,
          r = () => {
            var t;
            return e === this._printPreparationRevision && i === (null === (t = this.selectedPrinterDevice) || void 0 === t ? void 0 : t.id);
          };
        this.printFile(this._printPreparationFile, this.parseSlotNumbers()).then(() => {
          r() && this.resetPrintPreparation();
        }).catch(t => {
          r() && (this._printError = t.message || wn("files.prepare.print_failed", this.language), this._isPrinting = !1);
        });
      }, this.openFolder = t => {
        const e = t.currentTarget.file_info;
        e.name && this.requestFileList(this.joinPath(this._currentPath, e.name));
      }, this.goUp = () => {
        const t = this.normalizePath(this._currentPath);
        if ("/" === t) return;
        const e = t.split("/").slice(0, -1).join("/") || "/";
        this.requestFileList(e);
      }, this.deleteFile = t => {}, this.printFile = (t, e) => Promise.resolve(), this.getFilePreviewSource = () => {}, this.loadPrintPreview = async t => {
        const e = this.getFilePreviewSource(),
          i = Number.parseInt(di(this.selectedPrinterDevice) || "", 10);
        if (!(e && t.name && this.selectedPrinterDevice && Number.isInteger(i))) return;
        const r = ++this._printPreviewRequest;
        this._printPreviewLoading = !0;
        try {
          const n = await this.hass.callWS({
            type: `${$e}/file_preview`,
            config_entry: this.selectedPrinterDevice.primary_config_entry,
            printer_id: i,
            source: e,
            filename: t.name
          });
          r === this._printPreviewRequest && (this._printPreviewImage = n.image || void 0);
        } catch (t) {
          r === this._printPreviewRequest && (this._printPreviewImage = void 0);
        } finally {
          r === this._printPreviewRequest && (this._printPreviewLoading = !1);
        }
      };
    }
    willUpdate(t) {
      var e, i;
      super.willUpdate(t), t.has("selectedPrinterDevice") && (null === (e = t.get("selectedPrinterDevice")) || void 0 === e ? void 0 : e.id) !== (null === (i = this.selectedPrinterDevice) || void 0 === i ? void 0 : i.id) && this._printPreparationFile && this.resetPrintPreparation(), t.has("language") && (this._noMqttMessage = wn("common.messages.mqtt_unsupported", this.language)), (t.has("hass") || t.has("selectedPrinterID")) && (this.printerEntities = Qe(this.hass, this.selectedPrinterID), this.printerEntityIdPart = ti(this.printerEntities), this._supportsMQTT = function (t, e, i) {
        const r = qe(t, Je(e, i, "binary_sensor", "mqtt_connection_active"));
        return !!r && !!r.attributes.supports_mqtt_login;
      }(this.hass, this.printerEntities, this.printerEntityIdPart));
    }
    updated(t) {
      super.updated(t), (t.has("hass") || t.has("selectedPrinterID") || t.has("selectedPrinterDevice")) && this.autoLoadInitialFileList();
    }
    disconnectedCallback() {
      super.disconnectedCallback(), void 0 !== this._refreshTimeoutId && (window.clearTimeout(this._refreshTimeoutId), this._refreshTimeoutId = void 0);
    }
    render() {
      var t, e;
      return this._printPreparationFile ? this.renderPrintPreparation() : G`
      <div class="files-card" elevation="2">
        <div class="file-toolbar">
          <button
            .disabled=${!this._httpResponse && !this._supportsMQTT || this._isRefreshing || "/" === this._currentPath}
            class="file-refresh-button"
            @click=${this.goUp}
          >
            <ha-icon class="file-refresh-icon" icon="mdi:arrow-up"> </ha-icon>
          </button>
          <button
            .disabled=${!this._httpResponse && !this._supportsMQTT || this._isRefreshing}
            class="file-refresh-button"
            @click=${this.refreshList}
          >
            <ha-icon class="file-refresh-icon" icon="mdi:refresh"> </ha-icon>
          </button>
        </div>
        ${this._httpResponse || this._supportsMQTT ? Z : G` <div class="no-mqtt-msg">${this._noMqttMessage}</div> `}
        ${this._isRefreshing ? G`
              <div class="file-status-msg">
                ${wn("files.messages.loading", this.language)}
              </div>
            ` : Z}
        ${this._isRefreshing || void 0 !== this._fileArray ? Z : G`
              <div class="file-status-msg">
                ${wn("files.messages.not_loaded", this.language)}
              </div>
            `}
        ${this._isRefreshing || 0 !== (null === (t = this._fileArray) || void 0 === t ? void 0 : t.length) ? Z : G`
              <div class="file-status-msg">
                ${wn("files.messages.empty", this.language)}
              </div>
            `}
        <ul class="files-container">
          ${(null === (e = this._fileArray) || void 0 === e ? void 0 : e.length) ? this._fileArray.map(t => G`
                  <li class="file-info">
                    ${t.is_dir ? G`
                          <button
                            class="file-open-button file-name"
                            .disabled=${this._isRefreshing}
                            .file_info=${t}
                            @click=${this.openFolder}
                          >
                            <ha-icon icon="mdi:folder"></ha-icon>
                            <span>${t.name}</span>
                          </button>
                        ` : G`
                          <div class="file-name">
                            <ha-icon icon="mdi:file-outline"></ha-icon>
                            <span>${t.name}</span>
                          </div>
                          <div class="file-actions">
                            ${this.canPrintFile(t) ? G`
                                  <button
                                    class="file-action-button"
                                    .disabled=${this._isPrinting}
                                    .file_info=${t}
                                    title=${wn("files.actions.prepare_print", this.language)}
                                    @click=${this.openPrintPreparation}
                                  >
                                    <ha-icon icon="mdi:play"></ha-icon>
                                  </button>
                                ` : Z}
                            <button
                              class="file-action-button"
                              .disabled=${this._isDeleting}
                              .file_info=${t}
                              title=${wn("files.actions.delete", this.language)}
                              @click=${this.deleteFile}
                            >
                              <ha-icon icon="mdi:delete"></ha-icon>
                            </button>
                          </div>
                        `}
                  </li>
                `) : null}
        </ul>
      </div>
    `;
    }
    renderPrintPreparation() {
      var t, e;
      const i = this._printPreparationFile,
        r = (null === (t = this.selectedPrinterDevice) || void 0 === t ? void 0 : t.name) || wn("files.prepare.unknown_printer", this.language),
        n = this.getPrintSlotOptions(),
        o = null !== (e = this.parseSlotNumbers()) && void 0 !== e ? e : [];
      return G`
      <div class="files-card print-preparation" elevation="2">
        <div class="print-preparation-header">
          <h2>${wn("files.prepare.title", this.language)}</h2>
          <button
            class="file-action-button"
            .disabled=${this._isPrinting}
            title=${wn("common.actions.cancel", this.language)}
            @click=${this.closePrintPreparation}
          >
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>

        <dl class="print-preparation-details">
          <div>
            <dt>${wn("files.prepare.printer", this.language)}</dt>
            <dd>${r}</dd>
          </div>
          <div>
            <dt>${wn("files.prepare.file", this.language)}</dt>
            <dd>${null == i ? void 0 : i.name}</dd>
          </div>
          <div>
            <dt>${wn("files.prepare.path", this.language)}</dt>
            <dd>${(null == i ? void 0 : i.path) || this._currentPath}</dd>
          </div>
        </dl>

        <div class="print-preview" aria-live="polite">
          ${this._printPreviewLoading ? G`
                <div class="print-preview-status">
                  ${wn("files.prepare.preview_loading", this.language)}
                </div>
              ` : this._printPreviewImage ? G`
                  <img
                    src=${this._printPreviewImage}
                    alt=${wn("files.prepare.preview_alt", this.language)}
                  />
                ` : G`
                  <div class="print-preview-status">
                    <ha-icon icon="mdi:image-off-outline"></ha-icon>
                    ${wn("files.prepare.preview_unavailable", this.language)}
                  </div>
                `}
        </div>

        ${n.length > 0 ? G`
              <section class="print-slot-selection">
                <h3>
                  ${wn("files.prepare.filament_assignment", this.language)}
                </h3>
                <p>
                  ${wn("files.prepare.filament_assignment_help", this.language)}
                </p>
                <div class="print-slot-options">
                  ${this.renderPrintSlotOptions(n, o)}
                </div>
              </section>
            ` : Z}

        <details class="manual-slot-entry" ?open=${0 === n.length}>
          <summary>
            ${wn("files.prepare.manual_slot_numbers", this.language)}
          </summary>
          <p>
            ${wn("files.prepare.manual_slot_numbers_help", this.language)}
          </p>
          <label class="slot-list-label" for="slot-number-list">
            ${wn("files.prepare.slot_numbers", this.language)}
          </label>
          <input
            id="slot-number-list"
            class="slot-list-input"
            .value=${this._printSlotNumbers}
            placeholder="1, 2"
            .disabled=${this._isPrinting}
            @input=${this.updatePrintSlotNumbers}
          />
        </details>

        <fieldset class="task-options" ?disabled=${this._isPrinting}>
          <legend>${wn("start_options.title", this.language)}</legend>
          ${co(Bs, this.renderTaskOption)}
        </fieldset>

        ${this._printError ? G`<ha-alert alert-type="error">${this._printError}</ha-alert>` : Z}

        <div class="print-preparation-actions">
          <button
            class="secondary-button"
            .disabled=${this._isPrinting}
            @click=${this.closePrintPreparation}
          >
            ${wn("common.actions.cancel", this.language)}
          </button>
          <button
            class="primary-button"
            .disabled=${this._isPrinting || !this.selectedPrinterDevice}
            @click=${this.confirmPrintFile}
          >
            <ha-icon icon="mdi:play"></ha-icon>
            ${wn("common.actions.print", this.language)}
          </button>
        </div>
      </div>
    `;
    }
    static get styles() {
      return p`
      ${Us}
    `;
    }
  }
  Is.autoLoadAttemptedAt = new Map(), Is.AUTO_LOAD_RETRY_MS = 3e4, Is.REFRESH_TIMEOUT_MS = 75e3, n([bt()], Is.prototype, "hass", void 0), n([bt()], Is.prototype, "language", void 0), n([bt({
    type: Boolean,
    reflect: !0
  })], Is.prototype, "narrow", void 0), n([bt()], Is.prototype, "route", void 0), n([bt()], Is.prototype, "panel", void 0), n([bt({
    attribute: "selected-printer-id"
  })], Is.prototype, "selectedPrinterID", void 0), n([bt({
    attribute: "selected-printer-device"
  })], Is.prototype, "selectedPrinterDevice", void 0), n([ft()], Is.prototype, "printerEntities", void 0), n([ft()], Is.prototype, "printerEntityIdPart", void 0), n([ft()], Is.prototype, "_fileArray", void 0), n([ft()], Is.prototype, "_listRefreshEntity", void 0), n([ft()], Is.prototype, "_isRefreshing", void 0), n([ft()], Is.prototype, "_isDeleting", void 0), n([ft()], Is.prototype, "_noMqttMessage", void 0), n([ft()], Is.prototype, "_supportsMQTT", void 0), n([ft()], Is.prototype, "_httpResponse", void 0), n([ft()], Is.prototype, "_currentPath", void 0), n([ft()], Is.prototype, "_printPreparationFile", void 0), n([ft()], Is.prototype, "_printSlotNumbers", void 0), n([ft()], Is.prototype, "_taskOptions", void 0), n([ft()], Is.prototype, "_isPrinting", void 0), n([ft()], Is.prototype, "_printError", void 0), n([ft()], Is.prototype, "_printPreviewImage", void 0), n([ft()], Is.prototype, "_printPreviewLoading", void 0);
  let Ms = class extends Is {
    constructor() {
      super(...arguments), this._httpResponse = !0, this.canPrintFile = t => !1, this.deleteFile = t => {
        const e = t.currentTarget.file_info;
        this.selectedPrinterDevice && e.id && (this._isDeleting = !0, this.hass.callService($e, "delete_file_cloud", {
          config_entry: this.selectedPrinterDevice.primary_config_entry,
          device_id: this.selectedPrinterDevice.id,
          file_id: e.id
        }).then(() => {
          this._isDeleting = !1;
        }).catch(t => {
          this._isDeleting = !1;
        }));
      };
    }
    willUpdate(t) {
      if (super.willUpdate(t), t.has("hass") || t.has("selectedPrinterID")) {
        const t = qe(this.hass, Ze(this.printerEntities, "sensor", "file_list_cloud"));
        this._fileArray = t ? t.attributes.file_info : void 0, this._listRefreshEntity = function (t) {
          return Ze(t, "button", "request_file_list_cloud");
        }(this.printerEntities);
      }
    }
  };
  n([ft()], Ms.prototype, "_fileArray", void 0), n([ft()], Ms.prototype, "_httpResponse", void 0), Ms = n([Si("anycubic-view-files_cloud")], Ms);
  let Ns = class extends Is {
    constructor() {
      super(...arguments), this.requestFileList = t => {
        this.requestFileListService("request_file_list_local", t);
      }, this.hasFileListRequestTarget = () => Boolean(this.selectedPrinterDevice), this.getAutoLoadRequestTarget = () => {
        var t;
        return null === (t = this.selectedPrinterDevice) || void 0 === t ? void 0 : t.id;
      }, this.getFilePreviewSource = () => "local", this.deleteFile = t => {
        const e = t.currentTarget.file_info;
        this.selectedPrinterDevice && e.name && (this._isDeleting = !0, this.hass.callService($e, "delete_file_local", {
          config_entry: this.selectedPrinterDevice.primary_config_entry,
          device_id: this.selectedPrinterDevice.id,
          filename: e.name,
          path: this._currentPath
        }).then(() => {
          this._isDeleting = !1;
        }).catch(t => {
          this._isDeleting = !1;
        }));
      }, this.printFile = (t, e) => this.selectedPrinterDevice && t.name ? this.hass.callService($e, "print_file_local", Object.assign(Object.assign(Object.assign({}, this._taskOptions), {
        config_entry: this.selectedPrinterDevice.primary_config_entry,
        device_id: this.selectedPrinterDevice.id,
        filename: t.name,
        path: t.path || this._currentPath
      }), e ? {
        slot_number: e
      } : {})) : Promise.resolve();
    }
    willUpdate(t) {
      if (super.willUpdate(t), t.has("hass") || t.has("selectedPrinterID")) {
        const t = qe(this.hass, Ze(this.printerEntities, "sensor", "file_list_local"));
        this.updateFileArray(null == t ? void 0 : t.attributes.file_info), this._currentPath = this.normalizePath(null == t ? void 0 : t.attributes.path), this._listRefreshEntity = function (t) {
          return Ze(t, "button", "request_file_list_local");
        }(this.printerEntities);
      }
    }
  };
  Ns = n([Si("anycubic-view-files_local")], Ns);
  let Rs = class extends Is {
    constructor() {
      super(...arguments), this.requestFileList = t => {
        this.requestFileListService("request_file_list_udisk", t);
      }, this.hasFileListRequestTarget = () => Boolean(this.selectedPrinterDevice), this.getAutoLoadRequestTarget = () => {
        var t;
        return null === (t = this.selectedPrinterDevice) || void 0 === t ? void 0 : t.id;
      }, this.getFilePreviewSource = () => "udisk", this.deleteFile = t => {
        const e = t.currentTarget.file_info;
        this.selectedPrinterDevice && e.name && (this._isDeleting = !0, this.hass.callService($e, "delete_file_udisk", {
          config_entry: this.selectedPrinterDevice.primary_config_entry,
          device_id: this.selectedPrinterDevice.id,
          filename: e.name,
          path: this._currentPath
        }).then(() => {
          this._isDeleting = !1;
        }).catch(t => {
          this._isDeleting = !1;
        }));
      }, this.printFile = (t, e) => this.selectedPrinterDevice && t.name ? this.hass.callService($e, "print_file_udisk", Object.assign(Object.assign(Object.assign({}, this._taskOptions), {
        config_entry: this.selectedPrinterDevice.primary_config_entry,
        device_id: this.selectedPrinterDevice.id,
        filename: t.name,
        path: t.path || this._currentPath
      }), e ? {
        slot_number: e
      } : {})) : Promise.resolve();
    }
    willUpdate(t) {
      if (super.willUpdate(t), t.has("hass") || t.has("selectedPrinterID")) {
        const t = qe(this.hass, Ze(this.printerEntities, "sensor", "file_list_udisk"));
        this.updateFileArray(null == t ? void 0 : t.attributes.file_info), this._currentPath = this.normalizePath(null == t ? void 0 : t.attributes.path), this._listRefreshEntity = function (t) {
          return Ze(t, "button", "request_file_list_udisk");
        }(this.printerEntities);
      }
    }
  };
  Rs = n([Si("anycubic-view-files_udisk")], Rs);
  const $s = p`
  :host {
    padding: 16px;
    display: block;
  }
  ac-print-view {
    padding: 16px;
    display: block;
    font-size: 18px;
    max-width: 1024px;
    margin: 0 auto;
  }

  ha-alert {
    margin-top: 10px;
    margin-bottom: 10px;
  }

  .print-button {
    margin: auto;
    width: 100px;
    height: 40px;
    display: block;
    margin-top: 20px;
  }
`;
  var zs;
  !function (t) {
    t.Light = "light", t.Medium = "medium", t.Heavy = "heavy";
  }(zs || (zs = {}));
  class Os extends ut {
    constructor() {
      super(...arguments), this._scriptData = {}, this._serviceName = "", this._buttonProgress = !1, this._scriptDataChanged = t => {
        this._scriptData = Object.assign(Object.assign({}, this._scriptData), t.detail.value), this._error = void 0;
      }, this._runScript = t => {
        if (this._buttonProgress) return;
        const e = t.currentTarget;
        this._error = void 0, t.stopPropagation(), this._buttonProgress = !0, ((t = zs.Medium) => {
          const e = new Event("haptic");
          e.detail = t, window && window.dispatchEvent(e);
        })(), this.hass.callService($e, this._serviceName, this._scriptData.data).then(() => {
          e.actionSuccess(), this._buttonProgress = !1;
        }).catch(t => {
          this._error = t.message, e.actionError(), this._buttonProgress = !1;
        });
      };
    }
    async firstUpdated() {
      await (async () => {
        var t, e, i, r, n, o, s, a;
        if (customElements.get("ha-service-control")) return;
        const l = document.createElement("partial-panel-resolver").getRoutes([{
          component_name: "developer-tools",
          url_path: "a"
        }]);
        await (null === (i = null === (e = null === (t = null == l ? void 0 : l.routes) || void 0 === t ? void 0 : t.a) || void 0 === e ? void 0 : e.load) || void 0 === i ? void 0 : i.call(e));
        const c = document.createElement("developer-tools-router"),
          h = null === (r = null == c ? void 0 : c.routerOptions) || void 0 === r ? void 0 : r.routes;
        (null == h ? void 0 : h.service) && (await (null === (o = null === (n = null == h ? void 0 : h.service) || void 0 === n ? void 0 : n.load) || void 0 === o ? void 0 : o.call(n))), (null == h ? void 0 : h.action) && (await (null === (a = null === (s = null == h ? void 0 : h.action) || void 0 === s ? void 0 : s.load) || void 0 === a ? void 0 : a.call(s)));
      })();
    }
    willUpdate(t) {
      var e, i;
      if (super.willUpdate(t), t.has("language") && (this._buttonPrint = wn("common.actions.print", this.language)), t.has("selectedPrinterDevice") && (null === (e = t.get("selectedPrinterDevice")) || void 0 === e ? void 0 : e.id) !== (null === (i = this.selectedPrinterDevice) || void 0 === i ? void 0 : i.id) && (this._scriptData = {}, this.selectedPrinterDevice)) {
        const t = `${$e}.${this._serviceName}`;
        this._scriptData = {
          action: t,
          service: t,
          data: {
            config_entry: this.selectedPrinterDevice.primary_config_entry,
            device_id: this.selectedPrinterDevice.id
          }
        };
      }
    }
    render() {
      return G`
      <ac-print-view elevation="2">
        <ha-service-control
          hidePicker
          .hass=${this.hass}
          .value=${this._scriptData}
          .showAdvanced=${!0}
          .narrow=${this.narrow}
          @value-changed=${this._scriptDataChanged}
        ></ha-service-control>
        ${void 0 !== this._error ? G`<ha-alert alert-type="error">${this._error}</ha-alert>` : Z}
        <ha-progress-button
          class="print-button"
          raised
          @click=${this._runScript}
          .progress=${this._buttonProgress}
        >
          <ha-svg-icon .path=${En}></ha-svg-icon>
          ${this._buttonPrint}
        </ha-progress-button>
      </ac-print-view>
    `;
    }
    static get styles() {
      return p`
      ${$s}
    `;
    }
  }
  n([bt({
    attribute: !1
  })], Os.prototype, "hass", void 0), n([bt()], Os.prototype, "language", void 0), n([bt({
    type: Boolean,
    reflect: !0
  })], Os.prototype, "narrow", void 0), n([bt()], Os.prototype, "route", void 0), n([bt()], Os.prototype, "panel", void 0), n([bt({
    attribute: "selected-printer-id"
  })], Os.prototype, "selectedPrinterID", void 0), n([bt({
    attribute: "selected-printer-device"
  })], Os.prototype, "selectedPrinterDevice", void 0), n([ft()], Os.prototype, "_scriptData", void 0), n([ft()], Os.prototype, "_error", void 0), n([ft()], Os.prototype, "_serviceName", void 0), n([ft()], Os.prototype, "_buttonPrint", void 0), n([ft()], Os.prototype, "_buttonProgress", void 0);
  let Ls = class extends Os {
    constructor() {
      super(...arguments), this._serviceName = "print_and_upload_no_cloud_save";
    }
  };
  n([ft()], Ls.prototype, "_serviceName", void 0), Ls = n([Si("anycubic-view-print-no_cloud_save")], Ls);
  let js = class extends Os {
    constructor() {
      super(...arguments), this._serviceName = "print_and_upload_save_in_cloud";
    }
  };
  n([ft()], js.prototype, "_serviceName", void 0), js = n([Si("anycubic-view-print-save_in_cloud")], js);
  var Vs = "0.5.7-beta.6";
  const Xs = ["print_count", "total_print_time", "total_material_used"];
  window.console.info(`%c ANYCUBIC-PANEL %c v${Vs} `, "color: orange; font-weight: bold; background: black", "color: white; font-weight: bold; background: dimgray"), t.AnycubicCloudPanel = class extends ut {
    constructor() {
      super(...arguments), this.selectedPage = "main", this._handleLocationChange = () => {
        window.location.pathname.includes("anycubic-cloud") && this.requestUpdate();
      }, this._handlePrinterClick = t => {
        ((t, e, i = !1) => {
          const r = `${t.route.prefix}/${e ? `${e}/main` : ""}`;
          i ? history.replaceState(null, "", r) : history.pushState(null, "", r), ke(window, "location-changed", {
            replace: i
          });
        })(this, t.currentTarget.printer_id), this.requestUpdate();
      }, this.handlePageSelected = t => {
        const e = t.currentTarget.dataset.page;
        e !== pi(this.route) ? (((t, e, i = !1) => {
          const r = t.route.prefix,
            n = hi(t.route),
            o = `${r}/${n ? `${n}/${e}` : ""}`;
          i ? history.replaceState(null, "", o) : history.pushState(null, "", o), ke(window, "location-changed", {
            replace: i
          });
        })(this, e), this.requestUpdate()) : scrollTo(0, 0);
      };
    }
    connectedCallback() {
      super.connectedCallback(), window.addEventListener("location-changed", this._handleLocationChange);
    }
    disconnectedCallback() {
      window.removeEventListener("location-changed", this._handleLocationChange), super.disconnectedCallback();
    }
    willUpdate(t) {
      var e, i;
      super.willUpdate(t), t.has("hass") && this.hass.language !== this.language && (this.language = this.hass.language, this._tabMain = wn("panels.main.title", this.language), this._tabSide = wn("panels.side.title", this.language), this._tabFilesLocal = wn("panels.files_local.title", this.language), this._tabFilesUdisk = wn("panels.files_udisk.title", this.language), this._tabFilesCloud = wn("panels.files_cloud.title", this.language), this._tabPrintNoSave = wn("panels.print_no_cloud_save.title", this.language), this._tabPrintSave = wn("panels.print_save_in_cloud.title", this.language), this._tabDebug = wn("panels.debug.title", this.language), this._mainTitle = wn("title", this.language), this._selectPrinter = wn("panels.initial.printer_select", this.language)), t.has("route") && (this.printers = function (t) {
        const e = {},
          i = new Set(Object.values(t.entities).filter(t => t.platform === $e && t.device_id).map(t => t.device_id));
        for (const r in t.devices) {
          const n = t.devices[r];
          "Anycubic" === n.manufacturer && i.has(n.id) && (e[n.id] = n);
        }
        return e;
      }(this.hass), this.selectedPage = pi(this.route), this.selectedPrinterID = hi(this.route), this.selectedPrinterDevice = (e = this.printers, i = this.selectedPrinterID, e && i ? e[i] : void 0));
    }
    render() {
      return this.getInitialView();
    }
    renderPrinterPage() {
      const t = this._getPrintStatistics(),
        e = "statistics" !== this.selectedPage || t.length ? this.selectedPage : "main";
      return G`
      <div class="header">
        ${this.renderToolbar()}
        <nav class="tabs" role="tablist">
          ${this._renderTab("main", this._tabMain, e)}
          ${this._renderTab("side", this._tabSide)}
          ${t.length ? this._renderTab("statistics", wn("panels.statistics.title", this.language)) : Z}
          ${this._renderTab("local-files", this._tabFilesLocal)}
          ${this._renderTab("udisk-files", this._tabFilesUdisk)}
          ${this._renderTab("cloud-files", this._tabFilesCloud)}
          ${this._renderTab("print-no_cloud_save", this._tabPrintNoSave)}
          ${this._renderTab("print-save_in_cloud", this._tabPrintSave)}
          ${null}
        </nav>
      </div>
      <div class="view">
        ${"statistics" === e ? this._renderPrintStatistics(t) : this.getView(this.route, e)}
      </div>
    `;
    }
    _renderTab(t, e, i = this.selectedPage) {
      return G`
      <button
        class=${i === t ? "tab selected" : "tab"}
        data-page=${t}
        role="tab"
        aria-selected=${i === t ? "true" : "false"}
        @click=${this.handlePageSelected}
      >
        ${e}
      </button>
    `;
    }
    _getPrintStatistics() {
      const t = Qe(this.hass, this.selectedPrinterID),
        e = [];
      for (const i of Xs) {
        const r = ni(this.hass, t, void 0, i),
          n = Number(r.state);
        if (!r.state.trim() || !Number.isFinite(n) || n < 0) continue;
        const o = r.attributes.unit_of_measurement;
        e.push({
          key: i,
          value: n,
          unit: "string" == typeof o ? o : void 0
        });
      }
      return e;
    }
    _renderPrintStatistics(t) {
      const e = this.selectedPrinterDevice,
        i = this._getPrinterImage(e),
        r = new Intl.NumberFormat(this.language, {
          maximumFractionDigits: 2
        }),
        n = t.map(({
          key: t,
          value: e,
          unit: i
        }) => G`
        <div>
          <dt>${wn(`panels.statistics.${t}`, this.language)}</dt>
          <dd>
            ${r.format(e)}${i ? G` <span>${i}</span>` : Z}
          </dd>
        </div>
      `);
      return G`
      <section
        class="printer-statistics"
        role="tabpanel"
        aria-label=${wn("panels.statistics.title", this.language)}
      >
        <ha-card>
          <h2>${null == e ? void 0 : e.name}</h2>
          <div class="printer-statistics-body">
            ${i ? G`<img src=${i} alt="" />` : Z}
            <dl>${n}</dl>
          </div>
        </ha-card>
      </section>
    `;
    }
    renderToolbar() {
      return G`
      <div class="toolbar">
        <ha-menu-button
          .hass=${this.hass}
          .narrow=${this.narrow}
        ></ha-menu-button>
        <div class="main-title">${this._mainTitle}</div>
        <div class="version">v${Vs}</div>
      </div>
    `;
    }
    _getPrinterImage(t) {
      var e, i;
      const r = `${null !== (e = null == t ? void 0 : t.name) && void 0 !== e ? e : ""} ${null !== (i = null == t ? void 0 : t.model) && void 0 !== i ? i : ""}`.toLowerCase();
      return r.includes("kobra x") ? "data:image/webp;base64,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" : r.includes("kobra 3") ? "data:image/webp;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAIAAgADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD3+iiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAor588Z/ELWrrxrqtjbTzWlpp0v2aNIZnQsQTudipGST09APrWH/wAJhr3/AEFb7/wMl/8AiqAPp+ivmJPGniOF1lg1e7WVCGQvcSOuRzgqzEEHoQa9/wDDHiMa54asNTuohaz3EW54s5AOSMg+hxke1AG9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pRQB4X/worV/+g3Y/wDfl/8AGgfArV/+g3Y/9+X/AMa90ooA8M/4UXq3/Qbsf+/L/wCNL/wozV/+g1Y/9+X/AMa9yooA8O/4Ubq//Qasf+/L/wCNL/wo7Vv+g1Zf9+X/AMa9wooA8Q/4Udq3/Qasv+/L/wCNH/Cj9W/6DVl/35f/ABr2+igDxH/hSGrf9Bmy/wC/L/40v/CkNW/6DNl/35f/ABr22igDxL/hSOrf9Bmy/wC/T/40D4I6sCD/AGzZf9+X/wAa9tooA+SdYvbjSNU1TTI1id9Pl8oynJDnOMgdq29DTz9c8Ned863GoQpMjD5XUnkEdMe1ex6z8JvCut6ld389vcxXF2wedoJyodh3xyB+FTaf8MfDunXVlcRrdyPZSiWHzJyQGHQnAGfxoA6i002xsAws7O3tg33vJiCZ+uKtUUUAZd/4b0PVZvO1DR7C6l/vzW6u35kZqp/wg3hT/oW9J/8AARP8K36KAMD/AIQbwn/0Lek/+Aif4Uf8IN4T/wChb0n/AMBE/wAK36KAMD/hBvCf/Qt6T/4CJ/hR/wAIN4T/AOhb0n/wET/Ct+igClp2j6ZpEbR6bp9rZo33hbwqmfrgc1doooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP//Z" : void 0;
    }
    _renderPrinterSelectBox(t) {
      var e, i;
      const r = null === (e = this.printers) || void 0 === e ? void 0 : e[t],
        n = this._getPrinterImage(r);
      return G`<li
      class="printer-select-box"
      .printer_id=${t}
      @click=${this._handlePrinterClick}
    >
      ${n ? G`<img
            class="printer-select-image"
            src=${n}
            alt=""
            loading="lazy"
          />` : G`<div class="printer-select-placeholder"></div>`}
      <div class="printer-select-name">${null !== (i = null == r ? void 0 : r.name) && void 0 !== i ? i : ""}</div>
    </li>`;
    }
    getInitialView() {
      return this.selectedPrinterID ? this.renderPrinterPage() : G`
        <div class="header">${this.renderToolbar()}</div>
        <printer-select elevation="2">
          <p>${this._selectPrinter}</p>
          <ul class="printers-container">
            ${this.printers ? Object.keys(this.printers).map(t => this._renderPrinterSelectBox(t)) : null}
          </ul>
        </printer-select>
      `;
    }
    getView(t, e) {
      switch (e) {
        case "side":
          return G`
          <anycubic-view-side
            class="ac_wide_view"
            .hass=${this.hass}
            .language=${this.language}
            .narrow=${this.narrow}
            .route=${t}
            .panel=${this.panel}
            .selectedPrinterID=${this.selectedPrinterID}
            .selectedPrinterDevice=${this.selectedPrinterDevice}
          ></anycubic-view-side>
        `;
        case "local-files":
          return G`
          <anycubic-view-files_local
            class="ac_wide_view"
            .hass=${this.hass}
            .language=${this.language}
            .narrow=${this.narrow}
            .route=${t}
            .panel=${this.panel}
            .selectedPrinterID=${this.selectedPrinterID}
            .selectedPrinterDevice=${this.selectedPrinterDevice}
          ></anycubic-view-files_local>
        `;
        case "udisk-files":
          return G`
          <anycubic-view-files_udisk
            class="ac_wide_view"
            .hass=${this.hass}
            .language=${this.language}
            .narrow=${this.narrow}
            .route=${t}
            .panel=${this.panel}
            .selectedPrinterID=${this.selectedPrinterID}
            .selectedPrinterDevice=${this.selectedPrinterDevice}
          ></anycubic-view-files_udisk>
        `;
        case "cloud-files":
          return G`
          <anycubic-view-files_cloud
            class="ac_wide_view"
            .hass=${this.hass}
            .language=${this.language}
            .narrow=${this.narrow}
            .route=${t}
            .panel=${this.panel}
            .selectedPrinterID=${this.selectedPrinterID}
            .selectedPrinterDevice=${this.selectedPrinterDevice}
          ></anycubic-view-files_cloud>
        `;
        case "print-no_cloud_save":
          return G`
          <anycubic-view-print-no_cloud_save
            class="ac_wide_view"
            .hass=${this.hass}
            .language=${this.language}
            .narrow=${this.narrow}
            .route=${t}
            .panel=${this.panel}
            .selectedPrinterID=${this.selectedPrinterID}
            .selectedPrinterDevice=${this.selectedPrinterDevice}
          ></anycubic-view-print-no_cloud_save>
        `;
        case "print-save_in_cloud":
          return G`
          <anycubic-view-print-save_in_cloud
            class="ac_wide_view"
            .hass=${this.hass}
            .language=${this.language}
            .narrow=${this.narrow}
            .route=${t}
            .panel=${this.panel}
            .selectedPrinterID=${this.selectedPrinterID}
            .selectedPrinterDevice=${this.selectedPrinterDevice}
          ></anycubic-view-print-save_in_cloud>
        `;
        case "main":
          return G`
          <anycubic-view-main
            .hass=${this.hass}
            .language=${this.language}
            .narrow=${this.narrow}
            .route=${t}
            .panel=${this.panel}
            .selectedPrinterID=${this.selectedPrinterID}
            .selectedPrinterDevice=${this.selectedPrinterDevice}
          ></anycubic-view-main>
        `;
        case "debug":
          return G`
          <anycubic-view-debug
            .hass=${this.hass}
            .language=${this.language}
            .narrow=${this.narrow}
            .route=${t}
            .panel=${this.panel}
            .printers=${this.printers}
            .selectedPrinterID=${this.selectedPrinterID}
            .selectedPrinterDevice=${this.selectedPrinterDevice}
          ></anycubic-view-debug>
        `;
        default:
          return G`
          <ha-card header="Page not found">
            <div class="card-content">
              The page you are trying to reach cannot be found. Please select a
              page from the menu above to continue.
            </div>
          </ha-card>
        `;
      }
    }
    static get styles() {
      return p`
      :host {
        padding: 16px;
        display: block;
      }
      .header {
        background-color: var(--app-header-background-color);
        color: var(--app-header-text-color, white);
        border-bottom: var(--app-header-border-bottom, none);
      }
      .toolbar {
        height: var(--header-height);
        display: flex;
        align-items: center;
        font-size: 20px;
        padding: 0 16px;
        font-weight: 400;
        box-sizing: border-box;
      }
      .main-title {
        margin: 0 0 0 24px;
        line-height: 20px;
        flex-grow: 1;
      }
      .tabs {
        margin-left: max(env(safe-area-inset-left), 24px);
        margin-right: max(env(safe-area-inset-right), 24px);
        display: flex;
        align-items: end;
        gap: 18px;
        overflow-x: auto;
        scrollbar-width: thin;
      }

      .tab {
        position: relative;
        appearance: none;
        border: 0;
        background: transparent;
        color: var(--secondary-text-color);
        cursor: pointer;
        font: inherit;
        font-size: 14px;
        font-weight: 500;
        min-height: 48px;
        padding: 0;
        text-transform: uppercase;
        white-space: nowrap;
      }

      .tab:hover,
      .tab:focus-visible {
        color: var(--primary-text-color);
      }

      .tab.selected {
        color: var(--primary-text-color);
        font-weight: 700;
      }

      .tab.selected::after {
        background: var(--app-header-selection-bar-color, var(--primary-color));
        bottom: 0;
        content: "";
        height: 2px;
        left: 0;
        position: absolute;
        right: 0;
      }

      .version {
        font-size: 14px;
        font-weight: 500;
        color: rgba(var(--rgb-text-primary-color), 0.9);
      }

      printer-select {
        padding: 16px;
        display: block;
        font-size: 18px;
        max-width: 1024px;
        margin: 0 auto;
      }

      .view {
        height: calc(100vh - 112px);
        display: flex;
        justify-content: center;
      }

      .view > * {
        min-width: 600px;
        max-width: 1024px;
      }

      .view > *:last-child {
        margin-bottom: 20px;
      }

      .ac_wide_view {
        width: 100%;
      }

      .view > .printer-statistics {
        width: min(100%, 720px);
        min-width: 0;
        align-self: flex-start;
        margin-top: 24px;
      }

      .printer-statistics ha-card {
        padding: clamp(16px, 4vw, 28px);
      }

      .printer-statistics h2 {
        margin: 0 0 16px;
        font-size: 1.25rem;
      }

      .printer-statistics-body {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 16px 24px;
      }

      .printer-statistics-body img {
        display: block;
        width: min(100%, 220px);
        height: 156px;
        object-fit: contain;
        border-radius: 12px;
        background: white;
      }

      .printer-statistics-body dl {
        flex: 1 1 170px;
        margin: 0;
      }

      .printer-statistics-body dl > div + div {
        border-top: 1px solid var(--divider-color);
        margin-top: 8px;
        padding-top: 8px;
      }

      .printer-statistics-body dt {
        color: var(--secondary-text-color);
      }

      .printer-statistics-body dd {
        margin: 2px 0 0;
        color: var(--primary-text-color);
        font-size: 1.5rem;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }

      .printer-statistics-body dd span {
        font-size: 0.9rem;
        font-weight: 400;
      }

      .printers-container {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 16px;
        list-style: none;
        margin: 0;
        padding: 0;
      }

      .printer-select-box {
        cursor: pointer;
        display: grid;
        grid-template-rows: 150px auto;
        gap: 12px;
        min-height: 218px;
        min-width: 250px;
        max-width: 280px;
        border: 2px solid #ccc3;
        border-radius: 16px;
        padding: 16px;
        text-align: center;
        font-weight: 900;
        box-sizing: border-box;
        overflow: hidden;
      }

      .printer-select-box:hover {
        background-color: #ccc3;
        border-color: #ccc9;
      }

      .printer-select-image,
      .printer-select-placeholder {
        width: 100%;
        height: 150px;
        border-radius: 10px;
      }

      .printer-select-image {
        display: block;
        object-fit: contain;
        background: #fff;
      }

      .printer-select-placeholder {
        background: rgba(var(--rgb-primary-text-color), 0.08);
      }

      .printer-select-name {
        align-self: center;
        line-height: 1.25;
        overflow-wrap: anywhere;
      }
      @media (max-width: 599px) {
        .view > * {
          min-width: 100%;
          max-width: 100%;
        }

        .printer-select-box {
          width: 100%;
          max-width: 320px;
        }
      }
    `;
    }
  }, n([bt()], t.AnycubicCloudPanel.prototype, "hass", void 0), n([bt({
    type: Boolean,
    reflect: !0
  })], t.AnycubicCloudPanel.prototype, "narrow", void 0), n([bt()], t.AnycubicCloudPanel.prototype, "route", void 0), n([bt()], t.AnycubicCloudPanel.prototype, "panel", void 0), n([ft()], t.AnycubicCloudPanel.prototype, "printers", void 0), n([ft()], t.AnycubicCloudPanel.prototype, "selectedPage", void 0), n([ft()], t.AnycubicCloudPanel.prototype, "selectedPrinterID", void 0), n([ft()], t.AnycubicCloudPanel.prototype, "selectedPrinterDevice", void 0), n([ft()], t.AnycubicCloudPanel.prototype, "language", void 0), n([ft()], t.AnycubicCloudPanel.prototype, "_tabMain", void 0), n([ft()], t.AnycubicCloudPanel.prototype, "_tabSide", void 0), n([ft()], t.AnycubicCloudPanel.prototype, "_tabFilesLocal", void 0), n([ft()], t.AnycubicCloudPanel.prototype, "_tabFilesUdisk", void 0), n([ft()], t.AnycubicCloudPanel.prototype, "_tabFilesCloud", void 0), n([ft()], t.AnycubicCloudPanel.prototype, "_tabPrintNoSave", void 0), n([ft()], t.AnycubicCloudPanel.prototype, "_tabPrintSave", void 0), n([ft()], t.AnycubicCloudPanel.prototype, "_tabDebug", void 0), n([ft()], t.AnycubicCloudPanel.prototype, "_mainTitle", void 0), n([ft()], t.AnycubicCloudPanel.prototype, "_selectPrinter", void 0), t.AnycubicCloudPanel = n([Si("anycubic-cloud-panel")], t.AnycubicCloudPanel), Object.defineProperty(t, "__esModule", {
    value: !0
  });
}({});
