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
      s = arguments.length,
      o = s < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, i, r);else for (var a = t.length - 1; a >= 0; a--) (n = t[a]) && (o = (s < 3 ? n(o) : s > 3 ? n(e, i, o) : n(e, i)) || o);
    return s > 3 && o && Object.defineProperty(e, i, o), o;
  }
  function s(t, e, i) {
    if (i || 2 === arguments.length) for (var r, n = 0, s = e.length; n < s; n++) !r && n in e || (r || (r = Array.prototype.slice.call(e, 0, n)), r[n] = e[n]);
    return t.concat(r || Array.prototype.slice.call(e));
  }
  "function" == typeof SuppressedError && SuppressedError;
  /**
       * @license
       * Copyright 2019 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const o = globalThis,
    a = o.ShadowRoot && (void 0 === o.ShadyCSS || o.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype,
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
    u = (t, ...e) => {
      const i = 1 === t.length ? t[0] : e.reduce((e, i, r) => e + (t => {
        if (!0 === t._$cssResult$) return t.cssText;
        if ("number" == typeof t) return t;
        throw Error("Value passed to 'css' function must be a 'css' function result: " + t + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
      })(i) + t[r + 1], t[0]);
      return new h(i, t, l);
    },
    p = a ? t => t : t => t instanceof CSSStyleSheet ? (t => {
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
      getOwnPropertyDescriptor: b,
      getOwnPropertyNames: _,
      getOwnPropertySymbols: y,
      getPrototypeOf: v
    } = Object,
    f = globalThis,
    w = f.trustedTypes,
    x = w ? w.emptyScript : "",
    E = f.reactiveElementPolyfillSupport,
    S = (t, e) => t,
    $ = {
      toAttribute(t, e) {
        switch (e) {
          case Boolean:
            t = t ? x : null;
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
    C = (t, e) => !g(t, e),
    A = {
      attribute: !0,
      type: String,
      converter: $,
      reflect: !1,
      hasChanged: C
    };
  Symbol.metadata ??= Symbol("metadata"), f.litPropertyMetadata ??= new WeakMap();
  class P extends HTMLElement {
    static addInitializer(t) {
      this._$Ei(), (this.l ??= []).push(t);
    }
    static get observedAttributes() {
      return this.finalize(), this._$Eh && [...this._$Eh.keys()];
    }
    static createProperty(t, e = A) {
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
      } = b(this.prototype, t) ?? {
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
          const s = r?.call(this);
          n.call(this, e), this.requestUpdate(t, s, i);
        },
        configurable: !0,
        enumerable: !0
      };
    }
    static getPropertyOptions(t) {
      return this.elementProperties.get(t) ?? A;
    }
    static _$Ei() {
      if (this.hasOwnProperty(S("elementProperties"))) return;
      const t = v(this);
      t.finalize(), void 0 !== t.l && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
    }
    static finalize() {
      if (this.hasOwnProperty(S("finalized"))) return;
      if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(S("properties"))) {
        const t = this.properties,
          e = [..._(t), ...y(t)];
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
        for (const t of i) e.unshift(p(t));
      } else void 0 !== t && e.push(p(t));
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
            r = o.litNonce;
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
        const n = (void 0 !== i.converter?.toAttribute ? i.converter : $).toAttribute(e, i.type);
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
          } : void 0 !== t.converter?.fromAttribute ? t.converter : $;
        this._$Em = r, this[r] = n.fromAttribute(e, t.type), this._$Em = null;
      }
    }
    requestUpdate(t, e, i) {
      if (void 0 !== t) {
        if (i ??= this.constructor.getPropertyOptions(t), !(i.hasChanged ?? C)(this[t], e)) return;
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
  P.elementStyles = [], P.shadowRootOptions = {
    mode: "open"
  }, P[S("elementProperties")] = new Map(), P[S("finalized")] = new Map(), E?.({
    ReactiveElement: P
  }), (f.reactiveElementVersions ??= []).push("2.0.4");
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const T = globalThis,
    k = T.trustedTypes,
    H = k ? k.createPolicy("lit-html", {
      createHTML: t => t
    }) : void 0,
    M = "$lit$",
    I = `lit$${Math.random().toFixed(9).slice(2)}$`,
    D = "?" + I,
    F = `<${D}>`,
    B = document,
    L = () => B.createComment(""),
    N = t => null === t || "object" != typeof t && "function" != typeof t,
    O = Array.isArray,
    z = t => O(t) || "function" == typeof t?.[Symbol.iterator],
    U = "[ \t\n\f\r]",
    R = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,
    j = /-->/g,
    V = />/g,
    G = RegExp(`>|${U}(?:([^\\s"'>=/]+)(${U}*=${U}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"),
    Y = /'/g,
    W = /"/g,
    q = /^(?:script|style|textarea|title)$/i,
    K = (t => (e, ...i) => ({
      _$litType$: t,
      strings: e,
      values: i
    }))(1),
    Z = Symbol.for("lit-noChange"),
    X = Symbol.for("lit-nothing"),
    Q = new WeakMap(),
    J = B.createTreeWalker(B, 129);
  function tt(t, e) {
    if (!Array.isArray(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
    return void 0 !== H ? H.createHTML(e) : e;
  }
  const et = (t, e) => {
    const i = t.length - 1,
      r = [];
    let n,
      s = 2 === e ? "<svg>" : "",
      o = R;
    for (let e = 0; e < i; e++) {
      const i = t[e];
      let a,
        l,
        c = -1,
        h = 0;
      for (; h < i.length && (o.lastIndex = h, l = o.exec(i), null !== l);) h = o.lastIndex, o === R ? "!--" === l[1] ? o = j : void 0 !== l[1] ? o = V : void 0 !== l[2] ? (q.test(l[2]) && (n = RegExp("</" + l[2], "g")), o = G) : void 0 !== l[3] && (o = G) : o === G ? ">" === l[0] ? (o = n ?? R, c = -1) : void 0 === l[1] ? c = -2 : (c = o.lastIndex - l[2].length, a = l[1], o = void 0 === l[3] ? G : '"' === l[3] ? W : Y) : o === W || o === Y ? o = G : o === j || o === V ? o = R : (o = G, n = void 0);
      const d = o === G && t[e + 1].startsWith("/>") ? " " : "";
      s += o === R ? i + F : c >= 0 ? (r.push(a), i.slice(0, c) + M + i.slice(c) + I + d) : i + I + (-2 === c ? e : d);
    }
    return [tt(t, s + (t[i] || "<?>") + (2 === e ? "</svg>" : "")), r];
  };
  class it {
    constructor({
      strings: t,
      _$litType$: e
    }, i) {
      let r;
      this.parts = [];
      let n = 0,
        s = 0;
      const o = t.length - 1,
        a = this.parts,
        [l, c] = et(t, e);
      if (this.el = it.createElement(l, i), J.currentNode = this.el.content, 2 === e) {
        const t = this.el.content.firstChild;
        t.replaceWith(...t.childNodes);
      }
      for (; null !== (r = J.nextNode()) && a.length < o;) {
        if (1 === r.nodeType) {
          if (r.hasAttributes()) for (const t of r.getAttributeNames()) if (t.endsWith(M)) {
            const e = c[s++],
              i = r.getAttribute(t).split(I),
              o = /([.?@])?(.*)/.exec(e);
            a.push({
              type: 1,
              index: n,
              name: o[2],
              strings: i,
              ctor: "." === o[1] ? at : "?" === o[1] ? lt : "@" === o[1] ? ct : ot
            }), r.removeAttribute(t);
          } else t.startsWith(I) && (a.push({
            type: 6,
            index: n
          }), r.removeAttribute(t));
          if (q.test(r.tagName)) {
            const t = r.textContent.split(I),
              e = t.length - 1;
            if (e > 0) {
              r.textContent = k ? k.emptyScript : "";
              for (let i = 0; i < e; i++) r.append(t[i], L()), J.nextNode(), a.push({
                type: 2,
                index: ++n
              });
              r.append(t[e], L());
            }
          }
        } else if (8 === r.nodeType) if (r.data === D) a.push({
          type: 2,
          index: n
        });else {
          let t = -1;
          for (; -1 !== (t = r.data.indexOf(I, t + 1));) a.push({
            type: 7,
            index: n
          }), t += I.length - 1;
        }
        n++;
      }
    }
    static createElement(t, e) {
      const i = B.createElement("template");
      return i.innerHTML = t, i;
    }
  }
  function rt(t, e, i = t, r) {
    if (e === Z) return e;
    let n = void 0 !== r ? i._$Co?.[r] : i._$Cl;
    const s = N(e) ? void 0 : e._$litDirective$;
    return n?.constructor !== s && (n?._$AO?.(!1), void 0 === s ? n = void 0 : (n = new s(t), n._$AT(t, i, r)), void 0 !== r ? (i._$Co ??= [])[r] = n : i._$Cl = n), void 0 !== n && (e = rt(t, n._$AS(t, e.values), n, r)), e;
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
        r = (t?.creationScope ?? B).importNode(e, !0);
      J.currentNode = r;
      let n = J.nextNode(),
        s = 0,
        o = 0,
        a = i[0];
      for (; void 0 !== a;) {
        if (s === a.index) {
          let e;
          2 === a.type ? e = new st(n, n.nextSibling, this, t) : 1 === a.type ? e = new a.ctor(n, a.name, a.strings, this, t) : 6 === a.type && (e = new ht(n, this, t)), this._$AV.push(e), a = i[++o];
        }
        s !== a?.index && (n = J.nextNode(), s++);
      }
      return J.currentNode = B, r;
    }
    p(t) {
      let e = 0;
      for (const i of this._$AV) void 0 !== i && (void 0 !== i.strings ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
    }
  }
  class st {
    get _$AU() {
      return this._$AM?._$AU ?? this._$Cv;
    }
    constructor(t, e, i, r) {
      this.type = 2, this._$AH = X, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
      t = rt(this, t, e), N(t) ? t === X || null == t || "" === t ? (this._$AH !== X && this._$AR(), this._$AH = X) : t !== this._$AH && t !== Z && this._(t) : void 0 !== t._$litType$ ? this.$(t) : void 0 !== t.nodeType ? this.T(t) : z(t) ? this.k(t) : this._(t);
    }
    S(t) {
      return this._$AA.parentNode.insertBefore(t, this._$AB);
    }
    T(t) {
      this._$AH !== t && (this._$AR(), this._$AH = this.S(t));
    }
    _(t) {
      this._$AH !== X && N(this._$AH) ? this._$AA.nextSibling.data = t : this.T(B.createTextNode(t)), this._$AH = t;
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
      let e = Q.get(t.strings);
      return void 0 === e && Q.set(t.strings, e = new it(t)), e;
    }
    k(t) {
      O(this._$AH) || (this._$AH = [], this._$AR());
      const e = this._$AH;
      let i,
        r = 0;
      for (const n of t) r === e.length ? e.push(i = new st(this.S(L()), this.S(L()), this, this.options)) : i = e[r], i._$AI(n), r++;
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
  class ot {
    get tagName() {
      return this.element.tagName;
    }
    get _$AU() {
      return this._$AM._$AU;
    }
    constructor(t, e, i, r, n) {
      this.type = 1, this._$AH = X, this._$AN = void 0, this.element = t, this.name = e, this._$AM = r, this.options = n, i.length > 2 || "" !== i[0] || "" !== i[1] ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = X;
    }
    _$AI(t, e = this, i, r) {
      const n = this.strings;
      let s = !1;
      if (void 0 === n) t = rt(this, t, e, 0), s = !N(t) || t !== this._$AH && t !== Z, s && (this._$AH = t);else {
        const r = t;
        let o, a;
        for (t = n[0], o = 0; o < n.length - 1; o++) a = rt(this, r[i + o], e, o), a === Z && (a = this._$AH[o]), s ||= !N(a) || a !== this._$AH[o], a === X ? t = X : t !== X && (t += (a ?? "") + n[o + 1]), this._$AH[o] = a;
      }
      s && !r && this.j(t);
    }
    j(t) {
      t === X ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
    }
  }
  class at extends ot {
    constructor() {
      super(...arguments), this.type = 3;
    }
    j(t) {
      this.element[this.name] = t === X ? void 0 : t;
    }
  }
  class lt extends ot {
    constructor() {
      super(...arguments), this.type = 4;
    }
    j(t) {
      this.element.toggleAttribute(this.name, !!t && t !== X);
    }
  }
  class ct extends ot {
    constructor(t, e, i, r, n) {
      super(t, e, i, r, n), this.type = 5;
    }
    _$AI(t, e = this) {
      if ((t = rt(this, t, e, 0) ?? X) === Z) return;
      const i = this._$AH,
        r = t === X && i !== X || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive,
        n = t !== X && (i === X || r);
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
      P: M,
      A: I,
      C: D,
      M: 1,
      L: et,
      R: nt,
      D: z,
      V: rt,
      I: st,
      H: ot,
      N: lt,
      U: ct,
      B: at,
      F: ht
    },
    ut = T.litHtmlPolyfillSupport;
  ut?.(it, st), (T.litHtmlVersions ??= []).push("3.1.4");
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  class pt extends P {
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
          r._$litPart$ = n = new st(e.insertBefore(L(), t), t, void 0, i ?? {});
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
      return Z;
    }
  }
  pt._$litElement$ = !0, pt.finalized = !0, globalThis.litElementHydrateSupport?.({
    LitElement: pt
  });
  const gt = globalThis.litElementPolyfillSupport;
  gt?.({
    LitElement: pt
  }), (globalThis.litElementVersions ??= []).push("4.0.6");
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const mt = {
      attribute: !0,
      type: String,
      converter: $,
      reflect: !1,
      hasChanged: C
    },
    bt = (t = mt, e, i) => {
      const {
        kind: r,
        metadata: n
      } = i;
      let s = globalThis.litPropertyMetadata.get(n);
      if (void 0 === s && globalThis.litPropertyMetadata.set(n, s = new Map()), s.set(i.name, t), "accessor" === r) {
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
  function _t(t) {
    return (e, i) => "object" == typeof i ? bt(t, e, i) : ((t, e, i) => {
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
  function yt(t) {
    return _t({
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
  const vt = (t, e, i) => (i.configurable = !0, i.enumerable = !0, Reflect.decorate && "object" != typeof e && Object.defineProperty(t, e, i), i)
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */;
  function ft(t, e) {
    return (i, r, n) => {
      const s = e => e.renderRoot?.querySelector(t) ?? null;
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
        return vt(i, r, {
          get() {
            let i = t.call(this);
            return void 0 === i && (i = s(this), (null !== i || this.hasUpdated) && e.call(this, i)), i;
          }
        });
      }
      return vt(i, r, {
        get() {
          return s(this);
        }
      });
    };
  }
  const wt = 6048e5,
    xt = 864e5,
    Et = 6e4,
    St = 36e5,
    $t = Symbol.for("constructDateFrom");
  function Ct(t, e) {
    return "function" == typeof t ? t(e) : t && "object" == typeof t && $t in t ? t[$t](e) : t instanceof Date ? new t.constructor(e) : new Date(e);
  }
  function At(t, e) {
    return Ct(e || t, t);
  }
  function Pt(t, e, i) {
    const {
        years: r = 0,
        months: n = 0,
        weeks: s = 0,
        days: o = 0,
        hours: a = 0,
        minutes: l = 0,
        seconds: c = 0
      } = e,
      h = At(t, i?.in),
      d = n || r ? function (t, e, i) {
        const r = At(t, i?.in);
        if (isNaN(e)) return Ct(i?.in || t, NaN);
        if (!e) return r;
        const n = r.getDate(),
          s = Ct(i?.in || t, r.getTime());
        return s.setMonth(r.getMonth() + e + 1, 0), n >= s.getDate() ? s : (r.setFullYear(s.getFullYear(), s.getMonth(), n), r);
      }(h, n + 12 * r) : h,
      u = o || s ? function (t, e, i) {
        const r = At(t, i?.in);
        return isNaN(e) ? Ct(i?.in || t, NaN) : e ? (r.setDate(r.getDate() + e), r) : r;
      }(d, o + 7 * s) : d,
      p = 1e3 * (c + 60 * (l + 60 * a));
    return Ct(i?.in || t, +u + p);
  }
  let Tt = {};
  function kt() {
    return Tt;
  }
  function Ht(t, e) {
    const i = kt(),
      r = e?.weekStartsOn ?? e?.locale?.options?.weekStartsOn ?? i.weekStartsOn ?? i.locale?.options?.weekStartsOn ?? 0,
      n = At(t, e?.in),
      s = n.getDay(),
      o = (s < r ? 7 : 0) + s - r;
    return n.setDate(n.getDate() - o), n.setHours(0, 0, 0, 0), n;
  }
  function Mt(t, e) {
    return Ht(t, {
      ...e,
      weekStartsOn: 1
    });
  }
  function It(t, e) {
    const i = At(t, e?.in),
      r = i.getFullYear(),
      n = Ct(i, 0);
    n.setFullYear(r + 1, 0, 4), n.setHours(0, 0, 0, 0);
    const s = Mt(n),
      o = Ct(i, 0);
    o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
    const a = Mt(o);
    return i.getTime() >= s.getTime() ? r + 1 : i.getTime() >= a.getTime() ? r : r - 1;
  }
  function Dt(t) {
    const e = At(t),
      i = new Date(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate(), e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()));
    return i.setUTCFullYear(e.getFullYear()), +t - +i;
  }
  function Ft(t, ...e) {
    const i = Ct.bind(null, t || e.find(t => "object" == typeof t));
    return e.map(i);
  }
  function Bt(t, e) {
    const i = At(t, e?.in);
    return i.setHours(0, 0, 0, 0), i;
  }
  function Lt(t, e, i) {
    const [r, n] = Ft(i?.in, t, e),
      s = Bt(r),
      o = Bt(n),
      a = +s - Dt(s),
      l = +o - Dt(o);
    return Math.round((a - l) / xt);
  }
  function Nt(t, e) {
    const i = +At(t) - +At(e);
    return i < 0 ? -1 : i > 0 ? 1 : i;
  }
  function Ot(t) {
    return !(!((e = t) instanceof Date || "object" == typeof e && "[object Date]" === Object.prototype.toString.call(e)) && "number" != typeof t || isNaN(+At(t)));
    var e;
  }
  function zt(t, e) {
    const i = t.getFullYear() - e.getFullYear() || t.getMonth() - e.getMonth() || t.getDate() - e.getDate() || t.getHours() - e.getHours() || t.getMinutes() - e.getMinutes() || t.getSeconds() - e.getSeconds() || t.getMilliseconds() - e.getMilliseconds();
    return i < 0 ? -1 : i > 0 ? 1 : i;
  }
  function Ut(t) {
    return e => {
      const i = (t ? Math[t] : Math.trunc)(e);
      return 0 === i ? 0 : i;
    };
  }
  function Rt(t, e) {
    return +At(t) - +At(e);
  }
  function jt(t, e) {
    const i = At(t, e?.in);
    return +function (t, e) {
      const i = At(t, e?.in);
      return i.setHours(23, 59, 59, 999), i;
    }(i, e) == +function (t, e) {
      const i = At(t, e?.in),
        r = i.getMonth();
      return i.setFullYear(i.getFullYear(), r + 1, 0), i.setHours(23, 59, 59, 999), i;
    }(i, e);
  }
  function Vt(t, e, i) {
    const [r, n, s] = Ft(i?.in, t, t, e),
      o = Nt(n, s),
      a = Math.abs(function (t, e, i) {
        const [r, n] = Ft(i?.in, t, e);
        return 12 * (r.getFullYear() - n.getFullYear()) + (r.getMonth() - n.getMonth());
      }(n, s));
    if (a < 1) return 0;
    1 === n.getMonth() && n.getDate() > 27 && n.setDate(30), n.setMonth(n.getMonth() - o * a);
    let l = Nt(n, s) === -o;
    jt(r) && 1 === a && 1 === Nt(r, s) && (l = !1);
    const c = o * (a - +l);
    return 0 === c ? 0 : c;
  }
  function Gt(t, e, i) {
    const [r, n] = Ft(i?.in, t, e),
      s = Nt(r, n),
      o = Math.abs(function (t, e, i) {
        const [r, n] = Ft(i?.in, t, e);
        return r.getFullYear() - n.getFullYear();
      }(r, n));
    r.setFullYear(1584), n.setFullYear(1584);
    const a = s * (o - +(Nt(r, n) === -s));
    return 0 === a ? 0 : a;
  }
  const Yt = {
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
  function Wt(t) {
    return (e = {}) => {
      const i = e.width ? String(e.width) : t.defaultWidth;
      return t.formats[i] || t.formats[t.defaultWidth];
    };
  }
  const qt = {
      date: Wt({
        formats: {
          full: "EEEE, MMMM do, y",
          long: "MMMM do, y",
          medium: "MMM d, y",
          short: "MM/dd/yyyy"
        },
        defaultWidth: "full"
      }),
      time: Wt({
        formats: {
          full: "h:mm:ss a zzzz",
          long: "h:mm:ss a z",
          medium: "h:mm:ss a",
          short: "h:mm a"
        },
        defaultWidth: "full"
      }),
      dateTime: Wt({
        formats: {
          full: "{{date}} 'at' {{time}}",
          long: "{{date}} 'at' {{time}}",
          medium: "{{date}}, {{time}}",
          short: "{{date}}, {{time}}"
        },
        defaultWidth: "full"
      })
    },
    Kt = {
      lastWeek: "'last' eeee 'at' p",
      yesterday: "'yesterday at' p",
      today: "'today at' p",
      tomorrow: "'tomorrow at' p",
      nextWeek: "eeee 'at' p",
      other: "P"
    };
  function Zt(t) {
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
  function Xt(t) {
    return (e, i = {}) => {
      const r = i.width,
        n = r && t.matchPatterns[r] || t.matchPatterns[t.defaultMatchWidth],
        s = e.match(n);
      if (!s) return null;
      const o = s[0],
        a = r && t.parsePatterns[r] || t.parsePatterns[t.defaultParseWidth],
        l = Array.isArray(a) ? function (t, e) {
          for (let i = 0; i < t.length; i++) if (e(t[i])) return i;
          return;
        }(a, t => t.test(o)) : function (t, e) {
          for (const i in t) if (Object.prototype.hasOwnProperty.call(t, i) && e(t[i])) return i;
          return;
        }(a, t => t.test(o));
      let c;
      c = t.valueCallback ? t.valueCallback(l) : l, c = i.valueCallback ? i.valueCallback(c) : c;
      return {
        value: c,
        rest: e.slice(o.length)
      };
    };
  }
  var Qt;
  const Jt = {
    code: "en-US",
    formatDistance: (t, e, i) => {
      let r;
      const n = Yt[t];
      return r = "string" == typeof n ? n : 1 === e ? n.one : n.other.replace("{{count}}", e.toString()), i?.addSuffix ? i.comparison && i.comparison > 0 ? "in " + r : r + " ago" : r;
    },
    formatLong: qt,
    formatRelative: (t, e, i, r) => Kt[t],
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
      era: Zt({
        values: {
          narrow: ["B", "A"],
          abbreviated: ["BC", "AD"],
          wide: ["Before Christ", "Anno Domini"]
        },
        defaultWidth: "wide"
      }),
      quarter: Zt({
        values: {
          narrow: ["1", "2", "3", "4"],
          abbreviated: ["Q1", "Q2", "Q3", "Q4"],
          wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"]
        },
        defaultWidth: "wide",
        argumentCallback: t => t - 1
      }),
      month: Zt({
        values: {
          narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
          abbreviated: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
          wide: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
        },
        defaultWidth: "wide"
      }),
      day: Zt({
        values: {
          narrow: ["S", "M", "T", "W", "T", "F", "S"],
          short: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
          abbreviated: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
          wide: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
        },
        defaultWidth: "wide"
      }),
      dayPeriod: Zt({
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
      ordinalNumber: (Qt = {
        matchPattern: /^(\d+)(th|st|nd|rd)?/i,
        parsePattern: /\d+/i,
        valueCallback: t => parseInt(t, 10)
      }, (t, e = {}) => {
        const i = t.match(Qt.matchPattern);
        if (!i) return null;
        const r = i[0],
          n = t.match(Qt.parsePattern);
        if (!n) return null;
        let s = Qt.valueCallback ? Qt.valueCallback(n[0]) : n[0];
        return s = e.valueCallback ? e.valueCallback(s) : s, {
          value: s,
          rest: t.slice(r.length)
        };
      }),
      era: Xt({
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
      quarter: Xt({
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
      month: Xt({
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
      day: Xt({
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
      dayPeriod: Xt({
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
    const i = At(t, e?.in),
      r = Lt(i, function (t, e) {
        const i = At(t, e?.in);
        return i.setFullYear(i.getFullYear(), 0, 1), i.setHours(0, 0, 0, 0), i;
      }(i));
    return r + 1;
  }
  function ee(t, e) {
    const i = At(t, e?.in),
      r = +Mt(i) - +function (t, e) {
        const i = It(t, e),
          r = Ct(e?.in || t, 0);
        return r.setFullYear(i, 0, 4), r.setHours(0, 0, 0, 0), Mt(r);
      }(i);
    return Math.round(r / wt) + 1;
  }
  function ie(t, e) {
    const i = At(t, e?.in),
      r = i.getFullYear(),
      n = kt(),
      s = e?.firstWeekContainsDate ?? e?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1,
      o = Ct(e?.in || t, 0);
    o.setFullYear(r + 1, 0, s), o.setHours(0, 0, 0, 0);
    const a = Ht(o, e),
      l = Ct(e?.in || t, 0);
    l.setFullYear(r, 0, s), l.setHours(0, 0, 0, 0);
    const c = Ht(l, e);
    return +i >= +a ? r + 1 : +i >= +c ? r : r - 1;
  }
  function re(t, e) {
    const i = At(t, e?.in),
      r = +Ht(i, e) - +function (t, e) {
        const i = kt(),
          r = e?.firstWeekContainsDate ?? e?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1,
          n = ie(t, e),
          s = Ct(e?.in || t, 0);
        return s.setFullYear(n, 0, r), s.setHours(0, 0, 0, 0), Ht(s, e);
      }(i, e);
    return Math.round(r / wt) + 1;
  }
  function ne(t, e) {
    return (t < 0 ? "-" : "") + Math.abs(t).toString().padStart(e, "0");
  }
  const se = {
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
    oe = "midnight",
    ae = "noon",
    le = "morning",
    ce = "afternoon",
    he = "evening",
    de = "night",
    ue = {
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
        return se.y(t, e);
      },
      Y: function (t, e, i, r) {
        const n = ie(t, r),
          s = n > 0 ? n : 1 - n;
        if ("YY" === e) {
          return ne(s % 100, 2);
        }
        return "Yo" === e ? i.ordinalNumber(s, {
          unit: "year"
        }) : ne(s, e.length);
      },
      R: function (t, e) {
        return ne(It(t), e.length);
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
            return se.M(t, e);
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
        }) : se.d(t, e);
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
          s = (n - r.weekStartsOn + 8) % 7 || 7;
        switch (e) {
          case "e":
            return String(s);
          case "ee":
            return ne(s, 2);
          case "eo":
            return i.ordinalNumber(s, {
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
          s = (n - r.weekStartsOn + 8) % 7 || 7;
        switch (e) {
          case "c":
            return String(s);
          case "cc":
            return ne(s, e.length);
          case "co":
            return i.ordinalNumber(s, {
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
        switch (n = 12 === r ? ae : 0 === r ? oe : r / 12 >= 1 ? "pm" : "am", e) {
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
        return se.h(t, e);
      },
      H: function (t, e, i) {
        return "Ho" === e ? i.ordinalNumber(t.getHours(), {
          unit: "hour"
        }) : se.H(t, e);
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
        }) : se.m(t, e);
      },
      s: function (t, e, i) {
        return "so" === e ? i.ordinalNumber(t.getSeconds(), {
          unit: "second"
        }) : se.s(t, e);
      },
      S: function (t, e) {
        return se.S(t, e);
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
            return "GMT" + pe(r, ":");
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
            return "GMT" + pe(r, ":");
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
  function pe(t, e = "") {
    const i = t > 0 ? "-" : "+",
      r = Math.abs(t),
      n = Math.trunc(r / 60),
      s = r % 60;
    return 0 === s ? i + String(n) : i + String(n) + e + ne(s, 2);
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
  const be = (t, e) => {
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
    _e = (t, e) => {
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
    ye = {
      p: _e,
      P: (t, e) => {
        const i = t.match(/(P+)(p+)?/) || [],
          r = i[1],
          n = i[2];
        if (!n) return be(t, e);
        let s;
        switch (r) {
          case "P":
            s = e.dateTime({
              width: "short"
            });
            break;
          case "PP":
            s = e.dateTime({
              width: "medium"
            });
            break;
          case "PPP":
            s = e.dateTime({
              width: "long"
            });
            break;
          default:
            s = e.dateTime({
              width: "full"
            });
        }
        return s.replace("{{date}}", be(r, e)).replace("{{time}}", _e(n, e));
      }
    },
    ve = /^D+$/,
    fe = /^Y+$/,
    we = ["D", "DD", "YY", "YYYY"];
  const xe = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,
    Ee = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,
    Se = /^'([^]*?)'?$/,
    $e = /''/g,
    Ce = /[a-zA-Z]/;
  function Ae(t, e, i) {
    const r = kt(),
      n = i?.locale ?? r.locale ?? Jt,
      s = i?.firstWeekContainsDate ?? i?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1,
      o = i?.weekStartsOn ?? i?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0,
      a = At(t, i?.in);
    if (!Ot(a)) throw new RangeError("Invalid time value");
    let l = e.match(Ee).map(t => {
      const e = t[0];
      if ("p" === e || "P" === e) {
        return (0, ye[e])(t, n.formatLong);
      }
      return t;
    }).join("").match(xe).map(t => {
      if ("''" === t) return {
        isToken: !1,
        value: "'"
      };
      const e = t[0];
      if ("'" === e) return {
        isToken: !1,
        value: Pe(t)
      };
      if (ue[e]) return {
        isToken: !0,
        value: t
      };
      if (e.match(Ce)) throw new RangeError("Format string contains an unescaped latin alphabet character `" + e + "`");
      return {
        isToken: !1,
        value: t
      };
    });
    n.localize.preprocessor && (l = n.localize.preprocessor(a, l));
    const c = {
      firstWeekContainsDate: s,
      weekStartsOn: o,
      locale: n
    };
    return l.map(r => {
      if (!r.isToken) return r.value;
      const s = r.value;
      (!i?.useAdditionalWeekYearTokens && function (t) {
        return fe.test(t);
      }(s) || !i?.useAdditionalDayOfYearTokens && function (t) {
        return ve.test(t);
      }(s)) && function (t, e, i) {
        const r = function (t, e, i) {
          const r = "Y" === t[0] ? "years" : "days of the month";
          return `Use \`${t.toLowerCase()}\` instead of \`${t}\` (in \`${e}\`) for formatting ${r} to the input \`${i}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
        }(t, e, i);
        if (console.warn(r), we.includes(t)) throw new RangeError(r);
      }(s, e, String(t));
      return (0, ue[s[0]])(a, s, n.localize, c);
    }).join("");
  }
  function Pe(t) {
    const e = t.match(Se);
    return e ? e[1].replace($e, "'") : t;
  }
  function Te(t, e) {
    const {
        start: i,
        end: r
      } = function (t, e) {
        const [i, r] = Ft(t, e.start, e.end);
        return {
          start: i,
          end: r
        };
      }(e?.in, t),
      n = {},
      s = Gt(r, i);
    s && (n.years = s);
    const o = Pt(i, {
        years: n.years
      }),
      a = Vt(r, o);
    a && (n.months = a);
    const l = Pt(o, {
        months: n.months
      }),
      c = function (t, e, i) {
        const [r, n] = Ft(i?.in, t, e),
          s = zt(r, n),
          o = Math.abs(Lt(r, n));
        r.setDate(r.getDate() - s * o);
        const a = s * (o - Number(zt(r, n) === -s));
        return 0 === a ? 0 : a;
      }(r, l);
    c && (n.days = c);
    const h = Pt(l, {
        days: n.days
      }),
      d = function (t, e, i) {
        const [r, n] = Ft(i?.in, t, e),
          s = (+r - +n) / St;
        return Ut(i?.roundingMethod)(s);
      }(r, h);
    d && (n.hours = d);
    const u = Pt(h, {
        hours: n.hours
      }),
      p = function (t, e, i) {
        const r = Rt(t, e) / Et;
        return Ut(i?.roundingMethod)(r);
      }(r, u);
    p && (n.minutes = p);
    const g = function (t, e, i) {
      const r = Rt(t, e) / 1e3;
      return Ut(i?.roundingMethod)(r);
    }(r, Pt(u, {
      minutes: n.minutes
    }));
    return g && (n.seconds = g), n;
  }
  const ke = (t, e, i, r) => {
    const n = r || {},
      s = i ?? {},
      o = new Event(e, {
        bubbles: void 0 === n.bubbles || n.bubbles,
        cancelable: Boolean(n.cancelable),
        composed: void 0 === n.composed || n.composed
      });
    return o.detail = s, t.dispatchEvent(o), o;
  };
  var He, Me, Ie, De, Fe, Be;
  !function (t) {
    t.ETA = "ETA", t.Elapsed = "Elapsed", t.Remaining = "Remaining";
  }(He || (He = {})), function (t) {
    t.F = "F", t.C = "C";
  }(Me || (Me = {})), function (t) {
    t.Status = "Status", t.PrinterOnline = "Online", t.Availability = "Availability", t.ProjectName = "Project", t.CurrentLayer = "Layer";
  }(Ie || (Ie = {})), function (t) {
    t.HotendCurrent = "Hotend", t.BedCurrent = "Bed", t.HotendTarget = "T Hotend", t.BedTarget = "T Bed", t.DryingStatus = "Dry Status", t.DryingTime = "Dry Time", t.SpeedMode = "Speed Mode", t.FanSpeed = "Fan Speed";
  }(De || (De = {})), function (t) {
    t.DryingStatus = "Dry Status", t.DryingTime = "Dry Time";
  }(Fe || (Fe = {})), function (t) {
    t.OnTime = "On Time", t.OffTime = "Off Time", t.BottomTime = "Bottom Time", t.ModelHeight = "Model Height", t.BottomLayers = "Bottom Layers", t.ZUpHeight = "Z Up Height", t.ZUpSpeed = "Z Up Speed", t.ZDownSpeed = "Z Down Speed";
  }(Be || (Be = {}));
  const Le = Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, He), Ie), De), Fe), Be);
  var Ne, Oe;
  !function (t) {
    t.PLA = "PLA", t.PETG = "PETG", t.ABS = "ABS", t.PACF = "PACF", t.PC = "PC", t.ASA = "ASA", t.HIPS = "HIPS", t.PA = "PA", t.PLA_SE = "PLA_SE";
  }(Ne || (Ne = {})), function (t) {
    t.PAUSE = "pause", t.RESUME = "resume", t.CANCEL = "cancel";
  }(Oe || (Oe = {}));
  const ze = "anycubic_ha_integration",
    Ue = ["light"],
    Re = ["switch"],
    je = ["camera"],
    Ve = {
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
  function Ge(t) {
    var e;
    return [t, ...(null !== (e = Ve[t]) && void 0 !== e ? e : [])];
  }
  const Ye = ["width", "height", "left", "top"];
  function We(t, e) {
    Object.keys(e).forEach(t => {
      Ye.includes(t) && !isNaN(e[t]) && (e[t] = e[t].toString() + "px");
    }), t && Object.assign(t.style, e);
  }
  function qe(t) {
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
  function Ke(t) {
    return t.toLowerCase().split(" ").map(t => t.charAt(0).toUpperCase() + t.slice(1)).join(" ");
  }
  function Ze(t, e) {
    return e ? t.states[e.entity_id] : void 0;
  }
  function Xe(t, e) {
    const i = Ze(t, e);
    return i ? String(i.state) : "";
  }
  function Qe(t, e, i, r) {
    return "on" === Xe(t, e) ? i : r;
  }
  function Je(t) {
    const e = {},
      i = new Set(Object.values(t.entities).filter(t => t.platform === ze && t.device_id).map(t => t.device_id));
    for (const r in t.devices) {
      const n = t.devices[r];
      "Anycubic" === n.manufacturer && i.has(n.id) && (e[n.id] = n);
    }
    return e;
  }
  function ti(t, e) {
    const i = {};
    if (e) for (const r in t.entities) {
      const n = t.entities[r];
      n.device_id === e && (i[n.entity_id] = n);
    }
    return i;
  }
  function ei(t, e, i) {
    return e + "." + String(t) + i;
  }
  function ii(t, e, i, r) {
    var n;
    const s = Ge(r);
    for (const e in t) {
      const r = t[e];
      if (e.split(".")[0] === i && s.includes(null !== (n = r.translation_key) && void 0 !== n ? n : "")) return r;
    }
    if (e) for (const r in t) {
      const n = t[r],
        o = r.split("."),
        a = o[0],
        l = o[1].split(e)[1];
      if (a === i && s.includes(l)) return n;
    }
  }
  function ri(t) {
    for (const e in t) {
      const t = e.split("."),
        i = t[0],
        r = t[1],
        n = Ge("printer_online").find(t => r.endsWith(t));
      if ("binary_sensor" === i && n) return r.split(n)[0];
    }
  }
  function ni(t, e, i, r) {
    return function (t, e, i, r, n = "unavailable", s = {}) {
      return Ze(t, ii(e, i, "button", r)) || qe({
        state: String(n),
        attributes: s
      });
    }(t, e, i, r, "unavailable", {
      duration: 0,
      temperature: 0
    });
  }
  function si(t) {
    return !["unavailable"].includes(t.state);
  }
  function oi(t, e, i, r) {
    const n = Ze(t, ii(e, i, "image", r));
    return n ? function (t) {
      const e = t.attributes.access_token;
      return `${window.location.origin}/api/image_proxy/${t.entity_id}?token=${e}`;
    }(n) : void 0;
  }
  function ai(t, e, i, r, n = "unavailable", s = {}) {
    return Ze(t, ii(e, i, "sensor", r)) || qe({
      state: String(n),
      attributes: s
    });
  }
  function li(t, e, i, r, n, s, o = void 0) {
    const a = ii(e, i, "binary_sensor", r);
    return a ? Qe(t, a, n, s) : o;
  }
  function ci(t) {
    return ["printing", "preheating", "leveling", "paused", "downloading", "checking"].includes(t);
  }
  function hi(t) {
    return e = 1e3 * t, Te({
      start: new Date(0),
      end: new Date(e)
    });
    var e;
  }
  function di(t) {
    if ("number" != typeof t && "string" != typeof t || "string" == typeof t && !t.trim()) return;
    const e = Number(t);
    return Number.isFinite(e) && e >= 0 && e <= 100 ? e : void 0;
  }
  function ui(t, e = !1) {
    const i = di(t);
    return void 0 === i ? "-" : `${e ? Math.round(i) : i}%`;
  }
  const pi = (t, e) => {
      if ("number" != typeof t && "string" != typeof t || "string" == typeof t && !t.trim()) return "-";
      const i = Number(t),
        r = e ? 60 * Math.ceil(i / 60) : i;
      if (i < 0 || !Number.isFinite(new Date(1e3 * r).getTime())) return "-";
      const n = hi(r);
      return `${n.days && n.days > 0 ? `${n.days}d` : ""}${n.hours && n.hours > 0 ? `${n.hours}h` : ""}${n.minutes && n.minutes > 0 ? `${n.minutes}m` : ""}${n.seconds && n.seconds > 0 ? `${n.seconds}s` : e ? "" : "0s"}` || (e ? "0m" : "0s");
    },
    gi = (t, e, i = !1, r = !1) => {
      switch (e) {
        case He.Remaining:
          return pi(t, i);
        case He.ETA:
          return ((t, e, i) => {
            if ("number" != typeof t && "string" != typeof t || "string" == typeof t && !t.trim() || !Number.isFinite(Number(t)) || Number(t) < 0) return "-";
            const r = e ? "" : ":ss",
              n = i ? `HH:mm${r}` : `h:mm${r} a`,
              s = new Date();
            return s.setSeconds(s.getSeconds() + Number(t)), Number.isFinite(s.getTime()) ? Ae(s, n) : "-";
          })(t, i, r);
        case He.Elapsed:
          return pi(t, i);
        default:
          return "<unknown>";
      }
    };
  const mi = {
    [Me.C]: {
      [Me.C]: t => t,
      [Me.F]: t => 9 * t / 5 + 32
    },
    [Me.F]: {
      [Me.C]: t => 5 * (t - 32) / 9,
      [Me.F]: t => t
    }
  };
  function bi(t) {
    if (!(null == t ? void 0 : t.trim())) return;
    const e = Number(t);
    return Number.isFinite(e) ? e : void 0;
  }
  const _i = (t, e, i = !1) => {
    const r = bi(t.state);
    if (void 0 === r) return "-";
    const n = (t => {
        switch (t.attributes.unit_of_measurement) {
          case "°C":
          default:
            return Me.C;
          case "°F":
            return Me.F;
        }
      })(t),
      s = (o = r, l = e || n, mi[a = n] && mi[a][l] ? mi[a][l](o) : -1);
    var o, a, l;
    return Number.isFinite(s) ? `${i ? Math.round(s) : s.toFixed(2)}°${e || n}` : "-";
  };
  function yi() {
    return [Le.Status, Le.ETA, Le.Elapsed, Le.Remaining];
  }
  function vi() {
    return {
      vertical: !1,
      round: !1,
      use_24hr: !0,
      temperatureUnit: Me.C,
      monitoredStats: yi(),
      scaleFactor: 1,
      slotColors: [],
      showSettingsButton: !1,
      alwaysShow: !1
    };
  }
  function fi(t, e) {
    return void 0 === t ? e : t;
  }
  function wi(t) {
    var e;
    return (null !== (e = t.attributes.available_modes) && void 0 !== e ? e : []).reduce((t, e) => Object.assign(Object.assign({}, t), {
      [e.mode]: e.description
    }), {});
  }
  function xi(t) {
    return t && Object.values(Ne).includes(t) ? Ne[t.toUpperCase()] : void 0;
  }
  const Ei = t => e => "function" == typeof e ? ((t, e) => (window.customElements.get(t) || window.customElements.define(t, e), e))(t, e) : ((t, e) => {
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
  var Si = "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const $i = 1,
    Ci = 2,
    Ai = t => (...e) => ({
      _$litDirective$: t,
      values: e
    });
  class Pi {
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
  const Ti = Ai(class extends Pi {
      constructor(t) {
        if (super(t), t.type !== $i || "class" !== t.name || t.strings?.length > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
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
        return Z;
      }
    }),
    {
      I: ki
    } = dt,
    Hi = () => document.createComment(""),
    Mi = (t, e, i) => {
      const r = t._$AA.parentNode,
        n = void 0 === e ? t._$AB : e._$AA;
      if (void 0 === i) {
        const e = r.insertBefore(Hi(), n),
          s = r.insertBefore(Hi(), n);
        i = new ki(e, s, t, t.options);
      } else {
        const e = i._$AB.nextSibling,
          s = i._$AM,
          o = s !== t;
        if (o) {
          let e;
          i._$AQ?.(t), i._$AM = t, void 0 !== i._$AP && (e = t._$AU) !== s._$AU && i._$AP(e);
        }
        if (e !== n || o) {
          let t = i._$AA;
          for (; t !== e;) {
            const e = t.nextSibling;
            r.insertBefore(t, n), t = e;
          }
        }
      }
      return i;
    },
    Ii = (t, e, i = t) => (t._$AI(e, i), t),
    Di = {},
    Fi = (t, e = Di) => t._$AH = e,
    Bi = t => {
      t._$AP?.(!1, !0);
      let e = t._$AA;
      const i = t._$AB.nextSibling;
      for (; e !== i;) {
        const t = e.nextSibling;
        e.remove(), e = t;
      }
    },
    Li = Ai(class extends Pi {
      constructor() {
        super(...arguments), this.key = X;
      }
      render(t, e) {
        return this.key = t, e;
      }
      update(t, [e, i]) {
        return e !== this.key && (Fi(t), this.key = e), i;
      }
    }),
    Ni = "important",
    Oi = " !" + Ni,
    zi = Ai(class extends Pi {
      constructor(t) {
        if (super(t), t.type !== $i || "style" !== t.name || t.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
            const e = "string" == typeof r && r.endsWith(Oi);
            t.includes("-") || e ? i.setProperty(t, e ? r.slice(0, -11) : r, e ? Ni : "") : i[t] = r;
          }
        }
        return Z;
      }
    }),
    Ui = (t, e) => {
      const i = t._$AN;
      if (void 0 === i) return !1;
      for (const t of i) t._$AO?.(e, !1), Ui(t, e);
      return !0;
    },
    Ri = t => {
      let e, i;
      do {
        if (void 0 === (e = t._$AM)) break;
        i = e._$AN, i.delete(t), t = e;
      } while (0 === i?.size);
    },
    ji = t => {
      for (let e; e = t._$AM; t = e) {
        let i = e._$AN;
        if (void 0 === i) e._$AN = i = new Set();else if (i.has(t)) break;
        i.add(t), Yi(e);
      }
    };
  /**
       * @license
       * Copyright 2020 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  function Vi(t) {
    void 0 !== this._$AN ? (Ri(this), this._$AM = t, ji(this)) : this._$AM = t;
  }
  function Gi(t, e = !1, i = 0) {
    const r = this._$AH,
      n = this._$AN;
    if (void 0 !== n && 0 !== n.size) if (e) {
      if (Array.isArray(r)) for (let t = i; t < r.length; t++) Ui(r[t], !1), Ri(r[t]);else null != r && (Ui(r, !1), Ri(r));
    } else Ui(this, t);
  }
  const Yi = t => {
    t.type == Ci && (t._$AP ??= Gi, t._$AQ ??= Vi);
  };
  class Wi extends Pi {
    constructor() {
      super(...arguments), this._$AN = void 0;
    }
    _$AT(t, e, i) {
      super._$AT(t, e, i), ji(this), this.isConnected = t._$AU;
    }
    _$AO(t, e = !0) {
      t !== this.isConnected && (this.isConnected = t, t ? this.reconnected?.() : this.disconnected?.()), e && (Ui(this, t), Ri(this));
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
  const qi = new WeakMap();
  let Ki = 0;
  const Zi = new Map(),
    Xi = new WeakSet(),
    Qi = () => new Promise(t => requestAnimationFrame(t)),
    Ji = (t, e) => {
      const i = t - e;
      return 0 === i ? void 0 : i;
    },
    tr = (t, e) => {
      const i = t / e;
      return 1 === i ? void 0 : i;
    },
    er = {
      left: (t, e) => {
        const i = Ji(t, e);
        return {
          value: i,
          transform: null == i || isNaN(i) ? void 0 : `translateX(${i}px)`
        };
      },
      top: (t, e) => {
        const i = Ji(t, e);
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
        const r = tr(t, e);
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
        const r = tr(t, e);
        return {
          value: r,
          overrideFrom: i,
          transform: null == r || isNaN(r) ? void 0 : `scaleY(${r})`
        };
      }
    },
    ir = {
      duration: 333,
      easing: "ease-in-out"
    },
    rr = ["left", "top", "width", "height", "opacity", "color", "background"],
    nr = new WeakMap();
  const sr = Ai(class extends Wi {
    constructor(t) {
      if (super(t), this.t = !1, this.i = null, this.o = null, this.h = !0, this.shouldLog = !1, t.type === Ci) throw Error("The `animate` directive must be used in attribute position.");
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
      return X;
    }
    getController() {
      return qi.get(this.u);
    }
    isDisabled() {
      return this.options.disabled || this.getController()?.disabled;
    }
    update(t, [e]) {
      const i = void 0 === this.u;
      return i && (this.u = t.options?.host, this.u.addController(this), this.u.updateComplete.then(t => this.t = !0), this.element = t.element, nr.set(this.element, this)), this.optionsOrCallback = e, (i || "function" != typeof e) && this.p(e), this.render(e);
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
      }), t.properties ??= rr, this.options = t;
    }
    m() {
      const t = {},
        e = this.element.getBoundingClientRect(),
        i = getComputedStyle(this.element);
      return this.options.properties.forEach(r => {
        const n = e[r] ?? (er[r] ? void 0 : i[r]),
          s = Number(n);
        t[r] = isNaN(s) ? n + "" : s;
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
      this.prepare(), await Qi;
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
        const i = Zi.get(this.options.inId);
        if (i) {
          Zi.delete(this.options.inId);
          const {
            from: n,
            to: s
          } = this.N(i, r, e);
          t = this.calculateKeyframes(n, s), t = this.options.in ? [{
            ...this.options.in[0],
            ...t[0]
          }, ...this.options.in.slice(1), t[1]] : t, Ki++, t.forEach(t => t.zIndex = Ki);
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
      if (void 0 !== this.options.id && Zi.set(this.options.id, this.A), void 0 === this.options.out) return;
      if (this.prepare(), await Qi(), this.i?.isConnected) {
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
        const i = nr.get(e);
        i && !i.isDisabled() && i && t.push(i);
      }
      return t;
    }
    get isHostRendered() {
      const t = Xi.has(this.u);
      return t || this.u.updateComplete.then(() => {
        Xi.add(this.u);
      }), t;
    }
    j(t, e = this.O()) {
      const i = {
        ...ir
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
        s = 1;
      return r.length > 0 && (r.forEach(t => {
        t.width && (n /= t.width), t.height && (s /= t.height);
      }), void 0 !== t.left && void 0 !== e.left && (t.left = n * t.left, e.left = n * e.left), void 0 !== t.top && void 0 !== e.top && (t.top = s * t.top, e.top = s * e.top)), {
        from: t,
        to: e
      };
    }
    calculateKeyframes(t, e, i = !1) {
      const r = {},
        n = {};
      let s = !1;
      const o = {};
      for (const i in e) {
        const a = t[i],
          l = e[i];
        if (i in er) {
          const t = er[i];
          if (void 0 === a || void 0 === l) continue;
          const e = t(a, l);
          void 0 !== e.transform && (o[i] = e.value, s = !0, r.transform = `${r.transform ?? ""} ${e.transform}`, void 0 !== e.overrideFrom && Object.assign(r, e.overrideFrom));
        } else a !== l && void 0 !== a && void 0 !== l && (s = !0, r[i] = a, n[i] = l);
      }
      return r.transformOrigin = n.transformOrigin = i ? "center center" : "top left", this.animatingProperties = o, s ? [r, n] : void 0;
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
  var or,
    ar,
    lr,
    cr = {
      title: "Print options",
      auto_leveling: "Bed leveling",
      ai_detect: "AI detection",
      flow_calibration: "Flow calibration",
      vibration_compensation: "Vibration compensation",
      camera_timelapse: "Timelapse"
    },
    hr = "Anycubic Cloud",
    dr = {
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
    ur = {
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
    pr = {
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
    gr = {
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
    mr = {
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
    br = {
      start_options: cr,
      title: hr,
      common: dr,
      camera: ur,
      files: pr,
      card: gr,
      panels: mr
    },
    _r = Object.freeze({
      __proto__: null,
      start_options: cr,
      title: hr,
      common: dr,
      camera: ur,
      files: pr,
      card: gr,
      panels: mr,
      default: br
    }),
    yr = {
      title: "Druckoptionen",
      auto_leveling: "Bettnivellierung",
      ai_detect: "KI-Erkennung",
      flow_calibration: "Flusskalibrierung",
      vibration_compensation: "Vibrationskompensation",
      camera_timelapse: "Zeitraffer"
    },
    vr = "Anycubic Cloud",
    fr = {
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
    wr = {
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
    xr = {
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
    Er = {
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
    Sr = {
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
    $r = {
      start_options: yr,
      title: vr,
      common: fr,
      camera: wr,
      files: xr,
      card: Er,
      panels: Sr
    },
    Cr = Object.freeze({
      __proto__: null,
      start_options: yr,
      title: vr,
      common: fr,
      camera: wr,
      files: xr,
      card: Er,
      panels: Sr,
      default: $r
    }),
    Ar = {
      ready: "Pronta"
    },
    Pr = {
      title: "Opzioni di stampa",
      auto_leveling: "Livellamento del piatto",
      ai_detect: "Rilevamento AI",
      flow_calibration: "Calibrazione del flusso",
      vibration_compensation: "Compensazione della risonanza",
      camera_timelapse: "Timelapse"
    },
    Tr = {
      card: Ar,
      start_options: Pr
    },
    kr = Object.freeze({
      __proto__: null,
      card: Ar,
      start_options: Pr,
      default: Tr
    });
  function Hr(t) {
    return t.type === ar.literal;
  }
  function Mr(t) {
    return t.type === ar.argument;
  }
  function Ir(t) {
    return t.type === ar.number;
  }
  function Dr(t) {
    return t.type === ar.date;
  }
  function Fr(t) {
    return t.type === ar.time;
  }
  function Br(t) {
    return t.type === ar.select;
  }
  function Lr(t) {
    return t.type === ar.plural;
  }
  function Nr(t) {
    return t.type === ar.pound;
  }
  function Or(t) {
    return t.type === ar.tag;
  }
  function zr(t) {
    return !(!t || "object" != typeof t || t.type !== lr.number);
  }
  function Ur(t) {
    return !(!t || "object" != typeof t || t.type !== lr.dateTime);
  }
  !function (t) {
    t[t.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE", t[t.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT", t[t.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT", t[t.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE", t[t.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE", t[t.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE", t[t.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON", t[t.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON", t[t.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON", t[t.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON", t[t.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE", t[t.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS", t[t.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE", t[t.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE", t[t.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR", t[t.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR", t[t.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT", t[t.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT", t[t.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR", t[t.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR", t[t.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR", t[t.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE", t[t.INVALID_TAG = 23] = "INVALID_TAG", t[t.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME", t[t.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG", t[t.UNCLOSED_TAG = 27] = "UNCLOSED_TAG";
  }(or || (or = {})), function (t) {
    t[t.literal = 0] = "literal", t[t.argument = 1] = "argument", t[t.number = 2] = "number", t[t.date = 3] = "date", t[t.time = 4] = "time", t[t.select = 5] = "select", t[t.plural = 6] = "plural", t[t.pound = 7] = "pound", t[t.tag = 8] = "tag";
  }(ar || (ar = {})), function (t) {
    t[t.number = 0] = "number", t[t.dateTime = 1] = "dateTime";
  }(lr || (lr = {}));
  var Rr = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/,
    jr = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
  function Vr(t) {
    var e = {};
    return t.replace(jr, function (t) {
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
  var Gr = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
  var Yr = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g,
    Wr = /^(@+)?(\+|#+)?[rs]?$/g,
    qr = /(\*)(0+)|(#+)(0+)|(0+)/g,
    Kr = /^(0+)$/;
  function Zr(t) {
    var e = {};
    return "r" === t[t.length - 1] ? e.roundingPriority = "morePrecision" : "s" === t[t.length - 1] && (e.roundingPriority = "lessPrecision"), t.replace(Wr, function (t, i, r) {
      return "string" != typeof r ? (e.minimumSignificantDigits = i.length, e.maximumSignificantDigits = i.length) : "+" === r ? e.minimumSignificantDigits = i.length : "#" === i[0] ? e.maximumSignificantDigits = i.length : (e.minimumSignificantDigits = i.length, e.maximumSignificantDigits = i.length + ("string" == typeof r ? r.length : 0)), "";
    }), e;
  }
  function Xr(t) {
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
  function Qr(t) {
    var e;
    if ("E" === t[0] && "E" === t[1] ? (e = {
      notation: "engineering"
    }, t = t.slice(2)) : "E" === t[0] && (e = {
      notation: "scientific"
    }, t = t.slice(1)), e) {
      var i = t.slice(0, 2);
      if ("+!" === i ? (e.signDisplay = "always", t = t.slice(2)) : "+?" === i && (e.signDisplay = "exceptZero", t = t.slice(2)), !Kr.test(t)) throw new Error("Malformed concise eng/scientific notation");
      e.minimumIntegerDigits = t.length;
    }
    return e;
  }
  function Jr(t) {
    var e = Xr(t);
    return e || {};
  }
  function tn(t) {
    for (var e = {}, i = 0, n = t; i < n.length; i++) {
      var s = n[i];
      switch (s.stem) {
        case "percent":
        case "%":
          e.style = "percent";
          continue;
        case "%x100":
          e.style = "percent", e.scale = 100;
          continue;
        case "currency":
          e.style = "currency", e.currency = s.options[0];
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
          e.style = "unit", e.unit = s.options[0].replace(/^(.*?)-/, "");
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
          }), s.options.reduce(function (t, e) {
            return r(r({}, t), Jr(e));
          }, {}));
          continue;
        case "engineering":
          e = r(r(r({}, e), {
            notation: "engineering"
          }), s.options.reduce(function (t, e) {
            return r(r({}, t), Jr(e));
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
          e.scale = parseFloat(s.options[0]);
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
          if (s.options.length > 1) throw new RangeError("integer-width stems only accept a single optional option");
          s.options[0].replace(qr, function (t, i, r, n, s, o) {
            if (i) e.minimumIntegerDigits = r.length;else {
              if (n && s) throw new Error("We currently do not support maximum integer digits");
              if (o) throw new Error("We currently do not support exact integer digits");
            }
            return "";
          });
          continue;
      }
      if (Kr.test(s.stem)) e.minimumIntegerDigits = s.stem.length;else if (Yr.test(s.stem)) {
        if (s.options.length > 1) throw new RangeError("Fraction-precision stems only accept a single optional option");
        s.stem.replace(Yr, function (t, i, r, n, s, o) {
          return "*" === r ? e.minimumFractionDigits = i.length : n && "#" === n[0] ? e.maximumFractionDigits = n.length : s && o ? (e.minimumFractionDigits = s.length, e.maximumFractionDigits = s.length + o.length) : (e.minimumFractionDigits = i.length, e.maximumFractionDigits = i.length), "";
        });
        var o = s.options[0];
        "w" === o ? e = r(r({}, e), {
          trailingZeroDisplay: "stripIfInteger"
        }) : o && (e = r(r({}, e), Zr(o)));
      } else if (Wr.test(s.stem)) e = r(r({}, e), Zr(s.stem));else {
        var a = Xr(s.stem);
        a && (e = r(r({}, e), a));
        var l = Qr(s.stem);
        l && (e = r(r({}, e), l));
      }
    }
    return e;
  }
  var en,
    rn = {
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
  function nn(t) {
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
    return "root" !== r && (i = t.maximize().region), (rn[i || ""] || rn[r || ""] || rn["".concat(r, "-001")] || rn["001"])[0];
  }
  var sn = new RegExp("^".concat(Rr.source, "*")),
    on = new RegExp("".concat(Rr.source, "*$"));
  function an(t, e) {
    return {
      start: t,
      end: e
    };
  }
  var ln = !!String.prototype.startsWith && "_a".startsWith("a", 1),
    cn = !!String.fromCodePoint,
    hn = !!Object.fromEntries,
    dn = !!String.prototype.codePointAt,
    un = !!String.prototype.trimStart,
    pn = !!String.prototype.trimEnd,
    gn = !!Number.isSafeInteger ? Number.isSafeInteger : function (t) {
      return "number" == typeof t && isFinite(t) && Math.floor(t) === t && Math.abs(t) <= 9007199254740991;
    },
    mn = !0;
  try {
    mn = "a" === (null === (en = En("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu").exec("a")) || void 0 === en ? void 0 : en[0]);
  } catch (V) {
    mn = !1;
  }
  var bn,
    _n = ln ? function (t, e, i) {
      return t.startsWith(e, i);
    } : function (t, e, i) {
      return t.slice(i, i + e.length) === e;
    },
    yn = cn ? String.fromCodePoint : function () {
      for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
      for (var i, r = "", n = t.length, s = 0; n > s;) {
        if ((i = t[s++]) > 1114111) throw RangeError(i + " is not a valid code point");
        r += i < 65536 ? String.fromCharCode(i) : String.fromCharCode(55296 + ((i -= 65536) >> 10), i % 1024 + 56320);
      }
      return r;
    },
    vn = hn ? Object.fromEntries : function (t) {
      for (var e = {}, i = 0, r = t; i < r.length; i++) {
        var n = r[i],
          s = n[0],
          o = n[1];
        e[s] = o;
      }
      return e;
    },
    fn = dn ? function (t, e) {
      return t.codePointAt(e);
    } : function (t, e) {
      var i = t.length;
      if (!(e < 0 || e >= i)) {
        var r,
          n = t.charCodeAt(e);
        return n < 55296 || n > 56319 || e + 1 === i || (r = t.charCodeAt(e + 1)) < 56320 || r > 57343 ? n : r - 56320 + (n - 55296 << 10) + 65536;
      }
    },
    wn = un ? function (t) {
      return t.trimStart();
    } : function (t) {
      return t.replace(sn, "");
    },
    xn = pn ? function (t) {
      return t.trimEnd();
    } : function (t) {
      return t.replace(on, "");
    };
  function En(t, e) {
    return new RegExp(t, e);
  }
  if (mn) {
    var Sn = En("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
    bn = function (t, e) {
      var i;
      return Sn.lastIndex = e, null !== (i = Sn.exec(t)[1]) && void 0 !== i ? i : "";
    };
  } else bn = function (t, e) {
    for (var i = [];;) {
      var r = fn(t, e);
      if (void 0 === r || Pn(r) || Tn(r)) break;
      i.push(r), e += r >= 65536 ? 2 : 1;
    }
    return yn.apply(void 0, i);
  };
  var $n = function () {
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
          if ((s = this.parseArgument(t, i)).err) return s;
          r.push(s.val);
        } else {
          if (125 === n && t > 0) break;
          if (35 !== n || "plural" !== e && "selectordinal" !== e) {
            if (60 === n && !this.ignoreTag && 47 === this.peek()) {
              if (i) break;
              return this.error(or.UNMATCHED_CLOSING_TAG, an(this.clonePosition(), this.clonePosition()));
            }
            if (60 === n && !this.ignoreTag && Cn(this.peek() || 0)) {
              if ((s = this.parseTag(t, e)).err) return s;
              r.push(s.val);
            } else {
              var s;
              if ((s = this.parseLiteral(t, e)).err) return s;
              r.push(s.val);
            }
          } else {
            var o = this.clonePosition();
            this.bump(), r.push({
              type: ar.pound,
              location: an(o, this.clonePosition())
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
          type: ar.literal,
          value: "<".concat(r, "/>"),
          location: an(i, this.clonePosition())
        },
        err: null
      };
      if (this.bumpIf(">")) {
        var n = this.parseMessage(t + 1, e, !0);
        if (n.err) return n;
        var s = n.val,
          o = this.clonePosition();
        if (this.bumpIf("</")) {
          if (this.isEOF() || !Cn(this.char())) return this.error(or.INVALID_TAG, an(o, this.clonePosition()));
          var a = this.clonePosition();
          return r !== this.parseTagName() ? this.error(or.UNMATCHED_CLOSING_TAG, an(a, this.clonePosition())) : (this.bumpSpace(), this.bumpIf(">") ? {
            val: {
              type: ar.tag,
              value: r,
              children: s,
              location: an(i, this.clonePosition())
            },
            err: null
          } : this.error(or.INVALID_TAG, an(o, this.clonePosition())));
        }
        return this.error(or.UNCLOSED_TAG, an(i, this.clonePosition()));
      }
      return this.error(or.INVALID_TAG, an(i, this.clonePosition()));
    }, t.prototype.parseTagName = function () {
      var t = this.offset();
      for (this.bump(); !this.isEOF() && An(this.char());) this.bump();
      return this.message.slice(t, this.offset());
    }, t.prototype.parseLiteral = function (t, e) {
      for (var i = this.clonePosition(), r = "";;) {
        var n = this.tryParseQuote(e);
        if (n) r += n;else {
          var s = this.tryParseUnquoted(t, e);
          if (s) r += s;else {
            var o = this.tryParseLeftAngleBracket();
            if (!o) break;
            r += o;
          }
        }
      }
      var a = an(i, this.clonePosition());
      return {
        val: {
          type: ar.literal,
          value: r,
          location: a
        },
        err: null
      };
    }, t.prototype.tryParseLeftAngleBracket = function () {
      return this.isEOF() || 60 !== this.char() || !this.ignoreTag && (Cn(t = this.peek() || 0) || 47 === t) ? null : (this.bump(), "<");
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
      return yn.apply(void 0, e);
    }, t.prototype.tryParseUnquoted = function (t, e) {
      if (this.isEOF()) return null;
      var i = this.char();
      return 60 === i || 123 === i || 35 === i && ("plural" === e || "selectordinal" === e) || 125 === i && t > 0 ? null : (this.bump(), yn(i));
    }, t.prototype.parseArgument = function (t, e) {
      var i = this.clonePosition();
      if (this.bump(), this.bumpSpace(), this.isEOF()) return this.error(or.EXPECT_ARGUMENT_CLOSING_BRACE, an(i, this.clonePosition()));
      if (125 === this.char()) return this.bump(), this.error(or.EMPTY_ARGUMENT, an(i, this.clonePosition()));
      var r = this.parseIdentifierIfPossible().value;
      if (!r) return this.error(or.MALFORMED_ARGUMENT, an(i, this.clonePosition()));
      if (this.bumpSpace(), this.isEOF()) return this.error(or.EXPECT_ARGUMENT_CLOSING_BRACE, an(i, this.clonePosition()));
      switch (this.char()) {
        case 125:
          return this.bump(), {
            val: {
              type: ar.argument,
              value: r,
              location: an(i, this.clonePosition())
            },
            err: null
          };
        case 44:
          return this.bump(), this.bumpSpace(), this.isEOF() ? this.error(or.EXPECT_ARGUMENT_CLOSING_BRACE, an(i, this.clonePosition())) : this.parseArgumentOptions(t, e, r, i);
        default:
          return this.error(or.MALFORMED_ARGUMENT, an(i, this.clonePosition()));
      }
    }, t.prototype.parseIdentifierIfPossible = function () {
      var t = this.clonePosition(),
        e = this.offset(),
        i = bn(this.message, e),
        r = e + i.length;
      return this.bumpTo(r), {
        value: i,
        location: an(t, this.clonePosition())
      };
    }, t.prototype.parseArgumentOptions = function (t, e, i, n) {
      var s,
        o = this.clonePosition(),
        a = this.parseIdentifierIfPossible().value,
        l = this.clonePosition();
      switch (a) {
        case "":
          return this.error(or.EXPECT_ARGUMENT_TYPE, an(o, l));
        case "number":
        case "date":
        case "time":
          this.bumpSpace();
          var c = null;
          if (this.bumpIf(",")) {
            this.bumpSpace();
            var h = this.clonePosition();
            if ((y = this.parseSimpleArgStyleIfPossible()).err) return y;
            if (0 === (g = xn(y.val)).length) return this.error(or.EXPECT_ARGUMENT_STYLE, an(this.clonePosition(), this.clonePosition()));
            c = {
              style: g,
              styleLocation: an(h, this.clonePosition())
            };
          }
          if ((v = this.tryParseArgumentClose(n)).err) return v;
          var d = an(n, this.clonePosition());
          if (c && _n(null == c ? void 0 : c.style, "::", 0)) {
            var u = wn(c.style.slice(2));
            if ("number" === a) return (y = this.parseNumberSkeletonFromString(u, c.styleLocation)).err ? y : {
              val: {
                type: ar.number,
                value: i,
                location: d,
                style: y.val
              },
              err: null
            };
            if (0 === u.length) return this.error(or.EXPECT_DATE_TIME_SKELETON, d);
            var p = u;
            this.locale && (p = function (t, e) {
              for (var i = "", r = 0; r < t.length; r++) {
                var n = t.charAt(r);
                if ("j" === n) {
                  for (var s = 0; r + 1 < t.length && t.charAt(r + 1) === n;) s++, r++;
                  var o = 1 + (1 & s),
                    a = s < 2 ? 1 : 3 + (s >> 1),
                    l = nn(e);
                  for ("H" != l && "k" != l || (a = 0); a-- > 0;) i += "a";
                  for (; o-- > 0;) i = l + i;
                } else i += "J" === n ? "H" : n;
              }
              return i;
            }(u, this.locale));
            var g = {
              type: lr.dateTime,
              pattern: p,
              location: c.styleLocation,
              parsedOptions: this.shouldParseSkeletons ? Vr(p) : {}
            };
            return {
              val: {
                type: "date" === a ? ar.date : ar.time,
                value: i,
                location: d,
                style: g
              },
              err: null
            };
          }
          return {
            val: {
              type: "number" === a ? ar.number : "date" === a ? ar.date : ar.time,
              value: i,
              location: d,
              style: null !== (s = null == c ? void 0 : c.style) && void 0 !== s ? s : null
            },
            err: null
          };
        case "plural":
        case "selectordinal":
        case "select":
          var m = this.clonePosition();
          if (this.bumpSpace(), !this.bumpIf(",")) return this.error(or.EXPECT_SELECT_ARGUMENT_OPTIONS, an(m, r({}, m)));
          this.bumpSpace();
          var b = this.parseIdentifierIfPossible(),
            _ = 0;
          if ("select" !== a && "offset" === b.value) {
            if (!this.bumpIf(":")) return this.error(or.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, an(this.clonePosition(), this.clonePosition()));
            var y;
            if (this.bumpSpace(), (y = this.tryParseDecimalInteger(or.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, or.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE)).err) return y;
            this.bumpSpace(), b = this.parseIdentifierIfPossible(), _ = y.val;
          }
          var v,
            f = this.tryParsePluralOrSelectOptions(t, a, e, b);
          if (f.err) return f;
          if ((v = this.tryParseArgumentClose(n)).err) return v;
          var w = an(n, this.clonePosition());
          return "select" === a ? {
            val: {
              type: ar.select,
              value: i,
              options: vn(f.val),
              location: w
            },
            err: null
          } : {
            val: {
              type: ar.plural,
              value: i,
              options: vn(f.val),
              offset: _,
              pluralType: "plural" === a ? "cardinal" : "ordinal",
              location: w
            },
            err: null
          };
        default:
          return this.error(or.INVALID_ARGUMENT_TYPE, an(o, l));
      }
    }, t.prototype.tryParseArgumentClose = function (t) {
      return this.isEOF() || 125 !== this.char() ? this.error(or.EXPECT_ARGUMENT_CLOSING_BRACE, an(t, this.clonePosition())) : (this.bump(), {
        val: !0,
        err: null
      });
    }, t.prototype.parseSimpleArgStyleIfPossible = function () {
      for (var t = 0, e = this.clonePosition(); !this.isEOF();) {
        switch (this.char()) {
          case 39:
            this.bump();
            var i = this.clonePosition();
            if (!this.bumpUntil("'")) return this.error(or.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, an(i, this.clonePosition()));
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
          for (var e = t.split(Gr).filter(function (t) {
              return t.length > 0;
            }), i = [], r = 0, n = e; r < n.length; r++) {
            var s = n[r].split("/");
            if (0 === s.length) throw new Error("Invalid number skeleton");
            for (var o = s[0], a = s.slice(1), l = 0, c = a; l < c.length; l++) if (0 === c[l].length) throw new Error("Invalid number skeleton");
            i.push({
              stem: o,
              options: a
            });
          }
          return i;
        }(t);
      } catch (t) {
        return this.error(or.INVALID_NUMBER_SKELETON, e);
      }
      return {
        val: {
          type: lr.number,
          tokens: i,
          location: e,
          parsedOptions: this.shouldParseSkeletons ? tn(i) : {}
        },
        err: null
      };
    }, t.prototype.tryParsePluralOrSelectOptions = function (t, e, i, r) {
      for (var n, s = !1, o = [], a = new Set(), l = r.value, c = r.location;;) {
        if (0 === l.length) {
          var h = this.clonePosition();
          if ("select" === e || !this.bumpIf("=")) break;
          var d = this.tryParseDecimalInteger(or.EXPECT_PLURAL_ARGUMENT_SELECTOR, or.INVALID_PLURAL_ARGUMENT_SELECTOR);
          if (d.err) return d;
          c = an(h, this.clonePosition()), l = this.message.slice(h.offset, this.offset());
        }
        if (a.has(l)) return this.error("select" === e ? or.DUPLICATE_SELECT_ARGUMENT_SELECTOR : or.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, c);
        "other" === l && (s = !0), this.bumpSpace();
        var u = this.clonePosition();
        if (!this.bumpIf("{")) return this.error("select" === e ? or.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : or.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, an(this.clonePosition(), this.clonePosition()));
        var p = this.parseMessage(t + 1, e, i);
        if (p.err) return p;
        var g = this.tryParseArgumentClose(u);
        if (g.err) return g;
        o.push([l, {
          value: p.val,
          location: an(u, this.clonePosition())
        }]), a.add(l), this.bumpSpace(), l = (n = this.parseIdentifierIfPossible()).value, c = n.location;
      }
      return 0 === o.length ? this.error("select" === e ? or.EXPECT_SELECT_ARGUMENT_SELECTOR : or.EXPECT_PLURAL_ARGUMENT_SELECTOR, an(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !s ? this.error(or.MISSING_OTHER_CLAUSE, an(this.clonePosition(), this.clonePosition())) : {
        val: o,
        err: null
      };
    }, t.prototype.tryParseDecimalInteger = function (t, e) {
      var i = 1,
        r = this.clonePosition();
      this.bumpIf("+") || this.bumpIf("-") && (i = -1);
      for (var n = !1, s = 0; !this.isEOF();) {
        var o = this.char();
        if (!(o >= 48 && o <= 57)) break;
        n = !0, s = 10 * s + (o - 48), this.bump();
      }
      var a = an(r, this.clonePosition());
      return n ? gn(s *= i) ? {
        val: s,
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
      var e = fn(this.message, t);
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
      if (_n(this.message, t, this.offset())) {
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
      for (; !this.isEOF() && Pn(this.char());) this.bump();
    }, t.prototype.peek = function () {
      if (this.isEOF()) return null;
      var t = this.char(),
        e = this.offset(),
        i = this.message.charCodeAt(e + (t >= 65536 ? 2 : 1));
      return null != i ? i : null;
    }, t;
  }();
  function Cn(t) {
    return t >= 97 && t <= 122 || t >= 65 && t <= 90;
  }
  function An(t) {
    return 45 === t || 46 === t || t >= 48 && t <= 57 || 95 === t || t >= 97 && t <= 122 || t >= 65 && t <= 90 || 183 == t || t >= 192 && t <= 214 || t >= 216 && t <= 246 || t >= 248 && t <= 893 || t >= 895 && t <= 8191 || t >= 8204 && t <= 8205 || t >= 8255 && t <= 8256 || t >= 8304 && t <= 8591 || t >= 11264 && t <= 12271 || t >= 12289 && t <= 55295 || t >= 63744 && t <= 64975 || t >= 65008 && t <= 65533 || t >= 65536 && t <= 983039;
  }
  function Pn(t) {
    return t >= 9 && t <= 13 || 32 === t || 133 === t || t >= 8206 && t <= 8207 || 8232 === t || 8233 === t;
  }
  function Tn(t) {
    return t >= 33 && t <= 35 || 36 === t || t >= 37 && t <= 39 || 40 === t || 41 === t || 42 === t || 43 === t || 44 === t || 45 === t || t >= 46 && t <= 47 || t >= 58 && t <= 59 || t >= 60 && t <= 62 || t >= 63 && t <= 64 || 91 === t || 92 === t || 93 === t || 94 === t || 96 === t || 123 === t || 124 === t || 125 === t || 126 === t || 161 === t || t >= 162 && t <= 165 || 166 === t || 167 === t || 169 === t || 171 === t || 172 === t || 174 === t || 176 === t || 177 === t || 182 === t || 187 === t || 191 === t || 215 === t || 247 === t || t >= 8208 && t <= 8213 || t >= 8214 && t <= 8215 || 8216 === t || 8217 === t || 8218 === t || t >= 8219 && t <= 8220 || 8221 === t || 8222 === t || 8223 === t || t >= 8224 && t <= 8231 || t >= 8240 && t <= 8248 || 8249 === t || 8250 === t || t >= 8251 && t <= 8254 || t >= 8257 && t <= 8259 || 8260 === t || 8261 === t || 8262 === t || t >= 8263 && t <= 8273 || 8274 === t || 8275 === t || t >= 8277 && t <= 8286 || t >= 8592 && t <= 8596 || t >= 8597 && t <= 8601 || t >= 8602 && t <= 8603 || t >= 8604 && t <= 8607 || 8608 === t || t >= 8609 && t <= 8610 || 8611 === t || t >= 8612 && t <= 8613 || 8614 === t || t >= 8615 && t <= 8621 || 8622 === t || t >= 8623 && t <= 8653 || t >= 8654 && t <= 8655 || t >= 8656 && t <= 8657 || 8658 === t || 8659 === t || 8660 === t || t >= 8661 && t <= 8691 || t >= 8692 && t <= 8959 || t >= 8960 && t <= 8967 || 8968 === t || 8969 === t || 8970 === t || 8971 === t || t >= 8972 && t <= 8991 || t >= 8992 && t <= 8993 || t >= 8994 && t <= 9e3 || 9001 === t || 9002 === t || t >= 9003 && t <= 9083 || 9084 === t || t >= 9085 && t <= 9114 || t >= 9115 && t <= 9139 || t >= 9140 && t <= 9179 || t >= 9180 && t <= 9185 || t >= 9186 && t <= 9254 || t >= 9255 && t <= 9279 || t >= 9280 && t <= 9290 || t >= 9291 && t <= 9311 || t >= 9472 && t <= 9654 || 9655 === t || t >= 9656 && t <= 9664 || 9665 === t || t >= 9666 && t <= 9719 || t >= 9720 && t <= 9727 || t >= 9728 && t <= 9838 || 9839 === t || t >= 9840 && t <= 10087 || 10088 === t || 10089 === t || 10090 === t || 10091 === t || 10092 === t || 10093 === t || 10094 === t || 10095 === t || 10096 === t || 10097 === t || 10098 === t || 10099 === t || 10100 === t || 10101 === t || t >= 10132 && t <= 10175 || t >= 10176 && t <= 10180 || 10181 === t || 10182 === t || t >= 10183 && t <= 10213 || 10214 === t || 10215 === t || 10216 === t || 10217 === t || 10218 === t || 10219 === t || 10220 === t || 10221 === t || 10222 === t || 10223 === t || t >= 10224 && t <= 10239 || t >= 10240 && t <= 10495 || t >= 10496 && t <= 10626 || 10627 === t || 10628 === t || 10629 === t || 10630 === t || 10631 === t || 10632 === t || 10633 === t || 10634 === t || 10635 === t || 10636 === t || 10637 === t || 10638 === t || 10639 === t || 10640 === t || 10641 === t || 10642 === t || 10643 === t || 10644 === t || 10645 === t || 10646 === t || 10647 === t || 10648 === t || t >= 10649 && t <= 10711 || 10712 === t || 10713 === t || 10714 === t || 10715 === t || t >= 10716 && t <= 10747 || 10748 === t || 10749 === t || t >= 10750 && t <= 11007 || t >= 11008 && t <= 11055 || t >= 11056 && t <= 11076 || t >= 11077 && t <= 11078 || t >= 11079 && t <= 11084 || t >= 11085 && t <= 11123 || t >= 11124 && t <= 11125 || t >= 11126 && t <= 11157 || 11158 === t || t >= 11159 && t <= 11263 || t >= 11776 && t <= 11777 || 11778 === t || 11779 === t || 11780 === t || 11781 === t || t >= 11782 && t <= 11784 || 11785 === t || 11786 === t || 11787 === t || 11788 === t || 11789 === t || t >= 11790 && t <= 11798 || 11799 === t || t >= 11800 && t <= 11801 || 11802 === t || 11803 === t || 11804 === t || 11805 === t || t >= 11806 && t <= 11807 || 11808 === t || 11809 === t || 11810 === t || 11811 === t || 11812 === t || 11813 === t || 11814 === t || 11815 === t || 11816 === t || 11817 === t || t >= 11818 && t <= 11822 || 11823 === t || t >= 11824 && t <= 11833 || t >= 11834 && t <= 11835 || t >= 11836 && t <= 11839 || 11840 === t || 11841 === t || 11842 === t || t >= 11843 && t <= 11855 || t >= 11856 && t <= 11857 || 11858 === t || t >= 11859 && t <= 11903 || t >= 12289 && t <= 12291 || 12296 === t || 12297 === t || 12298 === t || 12299 === t || 12300 === t || 12301 === t || 12302 === t || 12303 === t || 12304 === t || 12305 === t || t >= 12306 && t <= 12307 || 12308 === t || 12309 === t || 12310 === t || 12311 === t || 12312 === t || 12313 === t || 12314 === t || 12315 === t || 12316 === t || 12317 === t || t >= 12318 && t <= 12319 || 12320 === t || 12336 === t || 64830 === t || 64831 === t || t >= 65093 && t <= 65094;
  }
  function kn(t) {
    t.forEach(function (t) {
      if (delete t.location, Br(t) || Lr(t)) for (var e in t.options) delete t.options[e].location, kn(t.options[e].value);else Ir(t) && zr(t.style) || (Dr(t) || Fr(t)) && Ur(t.style) ? delete t.style.location : Or(t) && kn(t.children);
    });
  }
  function Hn(t, e) {
    void 0 === e && (e = {}), e = r({
      shouldParseSkeletons: !0,
      requiresOtherClause: !0
    }, e);
    var i = new $n(t, e).parse();
    if (i.err) {
      var n = SyntaxError(or[i.err.kind]);
      throw n.location = i.err.location, n.originalMessage = i.err.message, n;
    }
    return (null == e ? void 0 : e.captureLocation) || kn(i.val), i.val;
  }
  function Mn(t, e) {
    var i = e && e.cache ? e.cache : zn,
      r = e && e.serializer ? e.serializer : Ln;
    return (e && e.strategy ? e.strategy : Bn)(t, {
      cache: i,
      serializer: r
    });
  }
  function In(t, e, i, r) {
    var n,
      s = null == (n = r) || "number" == typeof n || "boolean" == typeof n ? r : i(r),
      o = e.get(s);
    return void 0 === o && (o = t.call(this, r), e.set(s, o)), o;
  }
  function Dn(t, e, i) {
    var r = Array.prototype.slice.call(arguments, 3),
      n = i(r),
      s = e.get(n);
    return void 0 === s && (s = t.apply(this, r), e.set(n, s)), s;
  }
  function Fn(t, e, i, r, n) {
    return i.bind(e, t, r, n);
  }
  function Bn(t, e) {
    return Fn(t, this, 1 === t.length ? In : Dn, e.cache.create(), e.serializer);
  }
  var Ln = function () {
    return JSON.stringify(arguments);
  };
  function Nn() {
    this.cache = Object.create(null);
  }
  Nn.prototype.get = function (t) {
    return this.cache[t];
  }, Nn.prototype.set = function (t, e) {
    this.cache[t] = e;
  };
  var On,
    zn = {
      create: function () {
        return new Nn();
      }
    },
    Un = {
      variadic: function (t, e) {
        return Fn(t, this, Dn, e.cache.create(), e.serializer);
      },
      monadic: function (t, e) {
        return Fn(t, this, In, e.cache.create(), e.serializer);
      }
    };
  !function (t) {
    t.MISSING_VALUE = "MISSING_VALUE", t.INVALID_VALUE = "INVALID_VALUE", t.MISSING_INTL_API = "MISSING_INTL_API";
  }(On || (On = {}));
  var Rn,
    jn = function (t) {
      function e(e, i, r) {
        var n = t.call(this, e) || this;
        return n.code = i, n.originalMessage = r, n;
      }
      return i(e, t), e.prototype.toString = function () {
        return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
      }, e;
    }(Error),
    Vn = function (t) {
      function e(e, i, r, n) {
        return t.call(this, 'Invalid values for "'.concat(e, '": "').concat(i, '". Options are "').concat(Object.keys(r).join('", "'), '"'), On.INVALID_VALUE, n) || this;
      }
      return i(e, t), e;
    }(jn),
    Gn = function (t) {
      function e(e, i, r) {
        return t.call(this, 'Value for "'.concat(e, '" must be of type ').concat(i), On.INVALID_VALUE, r) || this;
      }
      return i(e, t), e;
    }(jn),
    Yn = function (t) {
      function e(e, i) {
        return t.call(this, 'The intl string context variable "'.concat(e, '" was not provided to the string "').concat(i, '"'), On.MISSING_VALUE, i) || this;
      }
      return i(e, t), e;
    }(jn);
  function Wn(t) {
    return "function" == typeof t;
  }
  function qn(t, e, i, r, n, s, o) {
    if (1 === t.length && Hr(t[0])) return [{
      type: Rn.literal,
      value: t[0].value
    }];
    for (var a = [], l = 0, c = t; l < c.length; l++) {
      var h = c[l];
      if (Hr(h)) a.push({
        type: Rn.literal,
        value: h.value
      });else if (Nr(h)) "number" == typeof s && a.push({
        type: Rn.literal,
        value: i.getNumberFormat(e).format(s)
      });else {
        var d = h.value;
        if (!n || !(d in n)) throw new Yn(d, o);
        var u = n[d];
        if (Mr(h)) u && "string" != typeof u && "number" != typeof u || (u = "string" == typeof u || "number" == typeof u ? String(u) : ""), a.push({
          type: "string" == typeof u ? Rn.literal : Rn.object,
          value: u
        });else if (Dr(h)) {
          var p = "string" == typeof h.style ? r.date[h.style] : Ur(h.style) ? h.style.parsedOptions : void 0;
          a.push({
            type: Rn.literal,
            value: i.getDateTimeFormat(e, p).format(u)
          });
        } else if (Fr(h)) {
          p = "string" == typeof h.style ? r.time[h.style] : Ur(h.style) ? h.style.parsedOptions : r.time.medium;
          a.push({
            type: Rn.literal,
            value: i.getDateTimeFormat(e, p).format(u)
          });
        } else if (Ir(h)) {
          (p = "string" == typeof h.style ? r.number[h.style] : zr(h.style) ? h.style.parsedOptions : void 0) && p.scale && (u *= p.scale || 1), a.push({
            type: Rn.literal,
            value: i.getNumberFormat(e, p).format(u)
          });
        } else {
          if (Or(h)) {
            var g = h.children,
              m = h.value,
              b = n[m];
            if (!Wn(b)) throw new Gn(m, "function", o);
            var _ = b(qn(g, e, i, r, n, s).map(function (t) {
              return t.value;
            }));
            Array.isArray(_) || (_ = [_]), a.push.apply(a, _.map(function (t) {
              return {
                type: "string" == typeof t ? Rn.literal : Rn.object,
                value: t
              };
            }));
          }
          if (Br(h)) {
            if (!(y = h.options[u] || h.options.other)) throw new Vn(h.value, u, Object.keys(h.options), o);
            a.push.apply(a, qn(y.value, e, i, r, n));
          } else if (Lr(h)) {
            var y;
            if (!(y = h.options["=".concat(u)])) {
              if (!Intl.PluralRules) throw new jn('Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n', On.MISSING_INTL_API, o);
              var v = i.getPluralRules(e, {
                type: h.pluralType
              }).select(u - (h.offset || 0));
              y = h.options[v] || h.options.other;
            }
            if (!y) throw new Vn(h.value, u, Object.keys(h.options), o);
            a.push.apply(a, qn(y.value, e, i, r, n, u - (h.offset || 0)));
          } else ;
        }
      }
    }
    return function (t) {
      return t.length < 2 ? t : t.reduce(function (t, e) {
        var i = t[t.length - 1];
        return i && i.type === Rn.literal && e.type === Rn.literal ? i.value += e.value : t.push(e), t;
      }, []);
    }(a);
  }
  function Kn(t, e) {
    return e ? Object.keys(t).reduce(function (i, n) {
      var s, o;
      return i[n] = (s = t[n], (o = e[n]) ? r(r(r({}, s || {}), o || {}), Object.keys(s).reduce(function (t, e) {
        return t[e] = r(r({}, s[e]), o[e] || {}), t;
      }, {})) : s), i;
    }, r({}, t)) : t;
  }
  function Zn(t) {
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
  }(Rn || (Rn = {}));
  var Xn = function () {
      function t(e, i, n, o) {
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
            return t.length && e.type === Rn.literal && "string" == typeof t[t.length - 1] ? t[t.length - 1] += e.value : t.push(e.value), t;
          }, []);
          return i.length <= 1 ? i[0] || "" : i;
        }, this.formatToParts = function (t) {
          return qn(l.ast, l.locales, l.formatters, l.formats, t, void 0, l.message);
        }, this.resolvedOptions = function () {
          var t;
          return {
            locale: (null === (t = l.resolvedLocale) || void 0 === t ? void 0 : t.toString()) || Intl.NumberFormat.supportedLocalesOf(l.locales)[0]
          };
        }, this.getAst = function () {
          return l.ast;
        }, this.locales = i, this.resolvedLocale = t.resolveLocale(i), "string" == typeof e) {
          if (this.message = e, !t.__parse) throw new TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");
          var c = o || {};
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
        this.formats = Kn(t.formats, n), this.formatters = o && o.formatters || (void 0 === (a = this.formatterCache) && (a = {
          number: {},
          dateTime: {},
          pluralRules: {}
        }), {
          getNumberFormat: Mn(function () {
            for (var t, e = [], i = 0; i < arguments.length; i++) e[i] = arguments[i];
            return new ((t = Intl.NumberFormat).bind.apply(t, s([void 0], e, !1)))();
          }, {
            cache: Zn(a.number),
            strategy: Un.variadic
          }),
          getDateTimeFormat: Mn(function () {
            for (var t, e = [], i = 0; i < arguments.length; i++) e[i] = arguments[i];
            return new ((t = Intl.DateTimeFormat).bind.apply(t, s([void 0], e, !1)))();
          }, {
            cache: Zn(a.dateTime),
            strategy: Un.variadic
          }),
          getPluralRules: Mn(function () {
            for (var t, e = [], i = 0; i < arguments.length; i++) e[i] = arguments[i];
            return new ((t = Intl.PluralRules).bind.apply(t, s([void 0], e, !1)))();
          }, {
            cache: Zn(a.pluralRules),
            strategy: Un.variadic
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
      }, t.__parse = Hn, t.formats = {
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
    Qn = Xn,
    Jn = {
      en: _r,
      de: Cr,
      it: kr
    };
  function ts(t, e, ...i) {
    const r = e.replace(/['"]+/g, ""),
      n = r.split("-")[0];
    var s;
    try {
      s = t.split(".").reduce((t, e) => t[e], Jn[r] || Jn[n]);
    } catch (e) {
      s = t.split(".").reduce((t, e) => t[e], Jn.en);
    }
    if (void 0 === s && (s = t.split(".").reduce((t, e) => t[e], Jn.en)), !i.length) return s;
    const o = {};
    for (let t = 0; t < i.length; t += 2) {
      let e = i[t];
      e = e.replace(/^{([^}]+)?}$/, "$1"), o[e] = i[t + 1];
    }
    try {
      return new Qn(s, e).format(o);
    } catch (t) {
      return "Translation " + t;
    }
  }
  function es(t) {
    const e = null == t ? void 0 : t.trim();
    return !e || /^(unknown|unavailable|none|null|nan)$/i.test(e) ? "-" : e;
  }
  function is(t, e, i, r = "en") {
    const n = r => {
        var n;
        return null === (n = Ze(t, ii(e, i, "binary_sensor", r))) || void 0 === n ? void 0 : n.state;
      },
      s = r => es(function (t, e, i, r, n = !1) {
        const s = ii(e, i, "sensor", r);
        if (s) {
          const e = Xe(t, s);
          return n ? Ke(e) : e;
        }
      }(t, e, i, r)).toLowerCase(),
      o = s("job_state"),
      a = s("current_status"),
      l = n("printer_online"),
      c = n("is_available"),
      h = "busy" === a || "on" === n("is_busy"),
      d = "on" === n("job_in_progress") || "on" === n("job_is_paused"),
      u = !("-" !== o || "on" !== l || "available" !== a || "on" !== c && void 0 !== c || h || d),
      p = u ? ts("card.ready", r) : "off" === l ? "Offline" : "on" === l && (h || d) ? "Busy" : "-";
    return {
      status: "-" === o ? p : Ke(o),
      color: "off" === l ? "#f44336" : u ? "#4caf50" : "-" === o ? "#9e9e9e" : (g = o, "preheating" === g || "leveling" === g ? "#ffc107" : ci(g) ? "#4caf50" : "unknown" === g ? "#f44336" : "operational" === g || "finished" === g ? "#00bcd4" : "#f44336"),
      printing: ci(o),
      online: "on" === l ? "Online" : "off" === l ? "Offline" : "-",
      availability: "off" === l && "available" === a ? "-" : Ke(a)
    };
    var g;
  }
  function rs(t, e, i, r) {
    const n = new RTCPeerConnection({
      iceServers: t.ice_servers
    });
    let s;
    try {
      s = new WebSocket(t.signaling_url);
    } catch (t) {
      throw n.close(), t;
    }
    const o = document.createElement("video");
    o.muted = !0, o.autoplay = !0, o.playsInline = !0, e.append(o);
    let a = !1,
      l = !1,
      c = "signaling connection";
    const h = {
        id: 0
      },
      d = [],
      u = [];
    function p() {
      a || (a = !0, window.clearTimeout(h.id), s.close(), n.close(), o.srcObject = null, o.remove());
    }
    function g(t, e, i = "connection") {
      if (!a) {
        const n = ["[Anycubic Kinesis]", t];
        void 0 !== e && n.push(e), window.console.debug(...n), p(), r(i);
      }
    }
    function m(t, e) {
      s.send(JSON.stringify({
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
      a || "video" !== t.kind || (c = "video playback", o.srcObject = null !== (i = e[0]) && void 0 !== i ? i : new MediaStream([t]));
    }), n.addEventListener("connectionstatechange", () => {
      "failed" === n.connectionState && g("Peer connection failed");
    }), o.addEventListener("playing", () => {
      a || (window.clearTimeout(h.id), i());
    }), o.addEventListener("error", () => {
      var t;
      g("Video playback failed", null === (t = o.error) || void 0 === t ? void 0 : t.code);
    });
    let b = Promise.resolve();
    return s.addEventListener("open", () => {
      (async function () {
        await n.setLocalDescription(await n.createOffer()), !a && n.localDescription && (c = "SDP answer", m("SDP_OFFER", n.localDescription), l = !0, d.splice(0).forEach(t => {
          m("ICE_CANDIDATE", t);
        }));
      })().catch(() => {
        g("Could not send SDP offer");
      });
    }), s.addEventListener("message", t => {
      b = b.then(() => async function ({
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
            for (const t of u.splice(0)) await n.addIceCandidate(t);
          } else if ("ICE_CANDIDATE" === i.messageType) {
            const t = JSON.parse(window.atob(i.messagePayload));
            n.remoteDescription ? await n.addIceCandidate(t) : u.push(t);
          }
        } else {
          const t = null === (e = i.statusResponse) || void 0 === e ? void 0 : e.statusCode;
          "number" == typeof t && t >= 400 && g("Signaling request rejected", t);
        }
      }(t)).catch(() => {
        g("Could not apply signaling message");
      });
    }), s.addEventListener("error", () => {
      g("Signaling socket error");
    }), s.addEventListener("close", ({
      code: t
    }) => {
      g("Signaling socket closed", t);
    }), h.id = window.setTimeout(() => {
      g("Timed out waiting for " + c, void 0, "timeout");
    }, 2e4), p;
  }
  let ns = class extends pt {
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
      return K`
      <div
        class="ac-printercard-cameraview"
        style=${zi(t)}
        @click=${this._handleToggleClick}
      >
        ${this.showVideo ? this._renderInner() : X}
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
      return K`
      <div class="ac-camera-wrapper">
        ${this.cameraEntity ? X : K`
              <div
                class="ac-camera-video ac-camera-media"
                style=${zi(t)}
              ></div>
              ${"connected" !== this.cloudCameraStatus ? K`<div class="ac-camera-status">
                    ${"error" === this.cloudCameraStatus ? this.cloudCameraError || this._localize("camera.errors.unavailable") : this._localize("camera.status.connecting")}
                  </div>` : X}
            `}
        ${this.cameraEntity ? K`<div
              class="ac-camera-media ac-camera-image-zoom"
              style=${zi(e)}
            ></div>` : X}
        ${this.showControls ? this._renderControls() : X}
      </div>
    `;
    }
    _renderControls() {
      return K`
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
          if ("kinesis" === i.transport) return void (this._stopKinesisViewer = rs(i, this._videoElement, () => {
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
          const s = n.createClient({
            mode: "live",
            codec: "h264",
            role: "host"
          });
          if (this._agoraClient = s, s.on("user-published", (t, e) => {
            "video" === e && this._subscribeRemoteVideo(t);
          }), s.on("user-unpublished", () => {
            var t;
            null === (t = this._remoteVideoTrack) || void 0 === t || t.stop(), this._remoteVideoTrack = void 0, this.cloudCameraStatus = "error", this.cloudCameraError = this._localize("camera.errors.stream_interrupted");
          }), s.on("user-left", () => {
            var t;
            null === (t = this._remoteVideoTrack) || void 0 === t || t.stop(), this._remoteVideoTrack = void 0, this.cloudCameraStatus = "error", this.cloudCameraError = this._localize("camera.errors.camera_left");
          }), s.on("connection-state-change", t => {
            ["DISCONNECTED", "FAILED"].includes(t) && (this.cloudCameraStatus = "error", this.cloudCameraError = this._localize("camera.errors.connection_lost"));
          }), s.on("token-privilege-will-expire", () => {
            this._renewCloudCameraToken();
          }), s.on("token-privilege-did-expire", () => {
            this.cloudCameraStatus = "error", this.cloudCameraError = this._localize("camera.errors.session_expired");
          }), s.setEncryptionConfig(this._normaliseEncryptionMode(i.encryption_mode), i.encryption_key, this._base64ToUint8Array(i.encryption_kdf_salt)), await s.setClientRole("host"), await s.join(i.appid, i.channel, i.rtc_token || null, i.client_uid || null), e !== this._startRequest) return void (await this._stopCloudCamera(!1));
          await Promise.all(s.remoteUsers.filter(t => t.hasVideo).map(t => this._subscribeRemoteVideo(t))), e === this._startRequest && (this.cloudCameraStatus = "connected");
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
      return ts(t, this.language || this.hass.language || "en");
    }
    static get styles() {
      return u`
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
  function* ss(t, e) {
    if (void 0 !== t) {
      let i = 0;
      for (const r of t) yield e(r, i++);
    }
  }
  n([ft(".ac-camera-video")], ns.prototype, "_videoElement", void 0), n([ft(".ac-camera-wrapper")], ns.prototype, "_cameraWrapper", void 0), n([_t()], ns.prototype, "hass", void 0), n([_t()], ns.prototype, "language", void 0), n([_t({
    attribute: "show-video"
  })], ns.prototype, "showVideo", void 0), n([_t({
    attribute: "toggle-video"
  })], ns.prototype, "toggleVideo", void 0), n([_t({
    attribute: "camera-entity"
  })], ns.prototype, "cameraEntity", void 0), n([_t({
    attribute: "config-entry-id"
  })], ns.prototype, "configEntryId", void 0), n([_t({
    attribute: "printer-id"
  })], ns.prototype, "printerId", void 0), n([_t({
    attribute: "show-controls",
    type: Boolean
  })], ns.prototype, "showControls", void 0), n([yt()], ns.prototype, "camImgString", void 0), n([yt()], ns.prototype, "cloudCameraStatus", void 0), n([yt()], ns.prototype, "cloudCameraError", void 0), ns = n([Ei("anycubic-printercard-camera_view")], ns);
  const os = "secondary_",
    as = "ace_run_out_refill",
    ls = os + as,
    cs = "ace_spools",
    hs = os + cs;
  let ds = class extends pt {
    constructor() {
      super(...arguments), this.box_id = 0, this.showControls = !0, this.allowSpoolEdit = !0, this._runoutRefillId = as, this._spoolsEntityId = cs, this.spoolList = [], this.selectedIndex = -1, this.selectedMaterialType = "", this.selectedColor = [0, 0, 0], this._openDryingModal = () => {
        ke(this, "ac-mcbdry-modal", {
          modalOpen: !0,
          box_id: this.box_id
        });
      }, this._editSpool = t => {
        var e, i, r;
        if (!this.allowSpoolEdit) return;
        if (t.currentTarget.reserved_by_ace) return;
        const n = t.currentTarget.index,
          s = null !== (e = t.currentTarget.local_slot) && void 0 !== e ? e : n + 1,
          o = null !== (i = t.currentTarget.display_slot) && void 0 !== i ? i : s,
          a = null !== (r = t.currentTarget.box_id) && void 0 !== r ? r : this.box_id,
          l = t.currentTarget.material_type,
          c = t.currentTarget.color;
        ke(this, "ac-mcb-modal", {
          modalOpen: !0,
          box_id: a,
          spool_index: s - 1,
          display_slot: o,
          material_type: l,
          color: c
        });
      };
    }
    willUpdate(t) {
      var e, i, r, n, s;
      if (super.willUpdate(t), t.has("language") && (this._buttonRefill = ts("card.buttons.runout_refill", this.language), this._buttonDry = ts("card.buttons.dry", this.language), this._labelAceFeed = ts("card.spools.ace_feed", this.language)), t.has("box_id") || t.has("spoolsEntityId")) {
        const t = 1 === this.box_id;
        this._runoutRefillId = t ? ls : as, this._spoolsEntityId = null !== (e = this.spoolsEntityId) && void 0 !== e ? e : t ? hs : cs;
      }
      (t.has("hass") || t.has("printerEntities") || t.has("printerEntityIdPart") || t.has("box_id") || t.has("spoolsEntityId")) && (this.spoolList = ai(this.hass, this.printerEntities, this.printerEntityIdPart, this._spoolsEntityId, "not loaded", {
        spool_info: []
      }).attributes.spool_info, this._runoutRefillState = (i = this.hass, r = this.printerEntities, n = this.printerEntityIdPart, s = this._runoutRefillId, Ze(i, ii(r, n, "switch", s))));
    }
    render() {
      const t = {
        "grid-template-columns": `repeat(${Math.min(Math.max(this.spoolList.length, 1), 4)}, minmax(0, 1fr))`
      };
      return K`
      ${this._renderAceMeasurements()}
      <div class="ac-printercard-mcbview">
        ${this.showControls ? K`
              <div class="ac-printercard-mcbmenu ac-printercard-menuleft">
                <div class="ac-switch">
                  <div class="ac-switch-label">${this._buttonRefill}</div>
                  <ha-entity-toggle
                    .hass=${this.hass}
                    .stateObj=${this._runoutRefillState}
                  ></ha-entity-toggle>
                </div>
              </div>
            ` : K`<div class="ac-printercard-mcbmenu"></div>`}
        <div
          class="ac-printercard-spoolcont"
          style=${zi(t)}
        >
          ${this._renderSpools()}
        </div>
        ${this.showControls ? K`
              <div class="ac-printercard-mcbmenu ac-printercard-menuright">
                <ha-control-button @click=${this._openDryingModal}>
                  <ha-svg-icon .path=${"M7.95,3L6.53,5.19L7.95,7.4H7.94L5.95,10.5L4.22,9.6L5.64,7.39L4.22,5.19L6.22,2.09L7.95,3M13.95,2.89L12.53,5.1L13.95,7.3L13.94,7.31L11.95,10.4L10.22,9.5L11.64,7.3L10.22,5.1L12.22,2L13.95,2.89M20,2.89L18.56,5.1L20,7.3V7.31L18,10.4L16.25,9.5L17.67,7.3L16.25,5.1L18.25,2L20,2.89M2,22V14A2,2 0 0,1 4,12H20A2,2 0 0,1 22,14V22H20V20H4V22H2M6,14A1,1 0 0,0 5,15V17A1,1 0 0,0 6,18A1,1 0 0,0 7,17V15A1,1 0 0,0 6,14M10,14A1,1 0 0,0 9,15V17A1,1 0 0,0 10,18A1,1 0 0,0 11,17V15A1,1 0 0,0 10,14M14,14A1,1 0 0,0 13,15V17A1,1 0 0,0 14,18A1,1 0 0,0 15,17V15A1,1 0 0,0 14,14M18,14A1,1 0 0,0 17,15V17A1,1 0 0,0 18,18A1,1 0 0,0 19,17V15A1,1 0 0,0 18,14Z"}></ha-svg-icon>
                  ${this._buttonDry}
                </ha-control-button>
              </div>
            ` : K`<div class="ac-printercard-mcbmenu"></div>`}
      </div>
    `;
    }
    _renderAceMeasurements() {
      var t;
      if (!this.showControls || !1 === li(this.hass, this.printerEntities, this.printerEntityIdPart, "printer_online", !0, !1)) return X;
      const e = 1 === this.box_id ? os : "",
        i = t => ai(this.hass, this.printerEntities, this.printerEntityIdPart, e + t),
        r = i("ace_current_temperature"),
        n = i("ace_humidity"),
        s = Number(r.state.trim() || NaN),
        o = Number(n.state.trim() || NaN),
        a = Number.isFinite(s),
        l = o >= 0 && o <= 100;
      if (!a && !l) return X;
      const c = {
        maximumFractionDigits: 1
      };
      return K`
      <div class="ac-ace-measurements">
        ${a ? K`
              <span>
                ${ts("card.spools.ace_temperature", this.language)}:
                <strong>
                  ${new Intl.NumberFormat(this.language, c).format(s)}
                  ${null !== (t = r.attributes.unit_of_measurement) && void 0 !== t ? t : ""}
                </strong>
              </span>
            ` : X}
        ${l ? K`
              <span>
                ${ts("card.spools.ace_humidity", this.language)}:
                <strong>
                  ${new Intl.NumberFormat(this.language, Object.assign(Object.assign({}, c), {
        style: "percent"
      })).format(o / 100)}
                </strong>
              </span>
            ` : X}
      </div>
    `;
    }
    _renderSpools() {
      const t = ts("card.spools.fill_level", this.language),
        e = new Intl.NumberFormat(this.language, {
          style: "percent",
          maximumFractionDigits: 1
        });
      return ss(this.spoolList, (i, r) => {
        var n, s, o, a;
        const l = null !== (s = null !== (n = i.display_slot) && void 0 !== n ? n : i.slot) && void 0 !== s ? s : r + 1,
          c = !0 === i.reserved_by_ace,
          h = {
            "background-color": c ? "#5f6b7a" : i.spool_loaded ? `rgb(${i.color[0]}, ${i.color[1]}, ${i.color[2]})` : "#aaa"
          },
          d = c ? this._labelAceFeed : i.spool_loaded ? i.material_type : "---",
          u = i.consumables_percent,
          p = "number" == typeof u && Number.isFinite(u) && u >= 0 && u <= 100 ? e.format(u / 100) : void 0;
        return K`
          <div
            class="ac-spool-info ${c ? "ac-spool-reserved" : ""}"
            .index=${r}
            .local_slot=${null !== (o = i.local_slot) && void 0 !== o ? o : r + 1}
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
                style=${zi(h)}
              >
                <div class="ac-spool-color-num">${l}</div>
              </div>
            </div>
            <div class="ac-spool-material-type">
              ${d}
              ${i.spool_loaded && !c && void 0 !== p ? K`<span
                    class="ac-spool-fill"
                    title=${`${t} · ${p}`}
                    >${p}</span
                  >` : X}
            </div>
          </div>
        `;
      });
    }
    static get styles() {
      return u`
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
  n([_t()], ds.prototype, "hass", void 0), n([_t()], ds.prototype, "language", void 0), n([_t({
    attribute: "printer-entities"
  })], ds.prototype, "printerEntities", void 0), n([_t({
    attribute: "printer-entity-id-part"
  })], ds.prototype, "printerEntityIdPart", void 0), n([_t()], ds.prototype, "box_id", void 0), n([_t({
    attribute: "spools-entity-id"
  })], ds.prototype, "spoolsEntityId", void 0), n([_t({
    attribute: "show-controls",
    type: Boolean
  })], ds.prototype, "showControls", void 0), n([_t({
    attribute: "allow-spool-edit",
    type: Boolean
  })], ds.prototype, "allowSpoolEdit", void 0), n([yt()], ds.prototype, "_runoutRefillId", void 0), n([yt()], ds.prototype, "_spoolsEntityId", void 0), n([yt()], ds.prototype, "spoolList", void 0), n([yt()], ds.prototype, "selectedIndex", void 0), n([yt()], ds.prototype, "selectedMaterialType", void 0), n([yt()], ds.prototype, "selectedColor", void 0), n([yt()], ds.prototype, "_runoutRefillState", void 0), n([yt()], ds.prototype, "_buttonRefill", void 0), n([yt()], ds.prototype, "_buttonDry", void 0), n([yt()], ds.prototype, "_labelAceFeed", void 0), ds = n([Ei("anycubic-printercard-multicolorbox_view")], ds);
  class us {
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
  const ps = {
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
  class gs {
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
  const ms = {
      keyframeOptions: {
        duration: 2e3,
        direction: "alternate",
        composite: "add"
      },
      properties: ["left"]
    },
    bs = {
      keyframeOptions: {
        duration: 100,
        composite: "add"
      },
      properties: ["top"]
    };
  let _s = class extends pt {
    constructor() {
      super(...arguments), this._progressNum = 0, this.animKeyframeGantry = 0, this._isPrinting = !1, this._gantryAnimOptions = () => Object.assign(Object.assign({}, ms), {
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
      super.connectedCallback(), this.resizeObserver = new gs(this, {
        callback: this._onResizeEvent
      }), this.dimensions && this._isPrinting && this._moveGantry();
    }
    disconnectedCallback() {
      super.disconnectedCallback();
    }
    willUpdate(t) {
      var e;
      if (super.willUpdate(t), t.has("scaleFactor") && this._onResizeEvent(), t.has("hass") || t.has("printerEntities") || t.has("printerEntityIdPart")) {
        const t = oi(this.hass, this.printerEntities, this.printerEntityIdPart, "job_preview");
        this.imagePreviewUrl !== t && (this.imagePreviewUrl = t, this.imagePreviewBgUrl = this.imagePreviewUrl ? `url('${t}')` : void 0), this._progressNum = (null !== (e = di(ai(this.hass, this.printerEntities, this.printerEntityIdPart, "job_progress", 0).state)) && void 0 !== e ? e : 0) / 100;
        const i = ci(ai(this.hass, this.printerEntities, this.printerEntityIdPart, "job_state").state.toLowerCase());
        this.dimensions && !this._isPrinting && i && this._moveGantry(), this._isPrinting = i;
      }
    }
    update(t) {
      if (super.update(t), (t.has("dimensions") || t.has("animKeyframeGantry") || t.has("hass")) && this.dimensions) {
        const e = -1 * this._progressNum * this.dimensions.BuildArea.height;
        We(this._elAcAPr_xaxis, Object.assign(Object.assign({}, this.dimensions.XAxis), {
          top: this.dimensions.XAxis.top + e
        })), We(this._elAcAPr_gantry, Object.assign(Object.assign({}, this.dimensions.Gantry), {
          left: 0 !== this.animKeyframeGantry ? this.dimensions.Gantry.left + this.dimensions.BuildPlate.width : this.dimensions.Gantry.left,
          top: this.dimensions.Gantry.top + e
        })), We(this._elAcAPr_animprint, {
          height: 100 * this._progressNum + "%"
        }), t.has("dimensions") && this.dimensions && (We(this._elAcAPr_scalable, Object.assign({}, this.dimensions.Scalable)), We(this._elAcAPr_frame, Object.assign({}, this.dimensions.Frame)), We(this._elAcAPr_hole, Object.assign({}, this.dimensions.Hole)), We(this._elAcAPr_buildarea, Object.assign({}, this.dimensions.BuildArea)), We(this._elAcAPr_buildplate, Object.assign({}, this.dimensions.BuildPlate)), We(this._elAcAPr_nozzle, Object.assign({}, this.dimensions.Nozzle)));
      }
    }
    render() {
      const t = {
        "background-image": this.imagePreviewBgUrl
      };
      return K`
      <div class="ac-printercard-animatedprinter">
        ${this.dimensions ? K` <div class="ac-apr-scalable">
              <div class="ac-apr-frame">
                <div class="ac-apr-hole"></div>
              </div>
              <div class="ac-apr-buildarea">
                <div class="ac-apr-animprint">
                  ${this.imagePreviewBgUrl ? K`
                        <div
                          class="ac-apr-imgprev"
                          style=${zi(t)}
                        ></div>
                      ` : X}
                </div>
              </div>
              <div class="ac-apr-buildplate"></div>
              <div
                class="ac-apr-xaxis"
                ${sr(Object.assign({}, bs))}
              ></div>
              <div
                class="ac-apr-gantry"
                ${sr(Object.assign({}, bs))}
                ${sr(this._gantryAnimOptions)}
              >
                <div class="ac-apr-nozzle"></div>
              </div>
            </div>` : X}
      </div>
    `;
    }
    _setDimensions(t, e) {
      this.dimensions = function (t, e, i) {
        const r = e.height / (t.top.height + t.bottom.height + t.left.height),
          n = e.width / (t.top.width + t.left.width + t.right.width),
          s = new us(Math.min(r, n) * i),
          o = s.val(t.top.width),
          a = s.val(t.top.height + t.bottom.height + t.left.height),
          l = s.val(t.top.width - (t.left.width + t.right.width)),
          c = s.val(t.left.height),
          h = s.val(t.left.width),
          d = s.val(t.top.height),
          u = s.val(t.top.height - t.buildplate.verticalOffset) + c,
          p = u + s.val((t.xAxis.extruder.height - t.xAxis.height) / 2 - (t.xAxis.extruder.height + 12)),
          g = s.val(t.buildplate.maxWidth),
          m = s.val(t.buildplate.maxHeight),
          b = s.val(t.left.width + (s.og(l) - t.buildplate.maxWidth) / 2),
          _ = u - s.val(t.buildplate.maxHeight),
          y = g,
          v = b,
          f = u,
          w = s.val(t.xAxis.width),
          x = s.val(t.xAxis.height),
          E = s.val(t.xAxis.offsetLeft),
          S = w,
          $ = x,
          C = s.val(t.xAxis.extruder.width),
          A = s.val(t.xAxis.extruder.height),
          P = v - C / 2,
          T = P + g,
          k = s.val(12),
          H = s.val(12),
          M = f - A - H;
        return {
          Scalable: {
            width: o,
            height: a
          },
          Frame: {
            width: o,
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
            left: b,
            top: _
          },
          BuildPlate: {
            width: y,
            left: v,
            top: f
          },
          XAxis: {
            width: w,
            height: x,
            left: E,
            top: M + .7 * A - x / 2
          },
          Track: {
            width: S,
            height: $
          },
          Basis: {
            Y: u,
            X: p
          },
          Gantry: {
            width: C,
            height: A,
            left: P,
            top: M
          },
          Nozzle: {
            width: k,
            height: H,
            left: (C - k) / 2,
            top: A
          },
          GantryMaxLeft: T
        };
      }(this.printerConfig, {
        width: t,
        height: e
      }, this.scaleFactor || 1);
    }
    static get styles() {
      return u`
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
  n([ft(".ac-printercard-animatedprinter")], _s.prototype, "_rootElement", void 0), n([ft(".ac-apr-scalable")], _s.prototype, "_elAcAPr_scalable", void 0), n([ft(".ac-apr-frame")], _s.prototype, "_elAcAPr_frame", void 0), n([ft(".ac-apr-hole")], _s.prototype, "_elAcAPr_hole", void 0), n([ft(".ac-apr-buildarea")], _s.prototype, "_elAcAPr_buildarea", void 0), n([ft(".ac-apr-animprint")], _s.prototype, "_elAcAPr_animprint", void 0), n([ft(".ac-apr-buildplate")], _s.prototype, "_elAcAPr_buildplate", void 0), n([ft(".ac-apr-xaxis")], _s.prototype, "_elAcAPr_xaxis", void 0), n([ft(".ac-apr-gantry")], _s.prototype, "_elAcAPr_gantry", void 0), n([ft(".ac-apr-nozzle")], _s.prototype, "_elAcAPr_nozzle", void 0), n([_t()], _s.prototype, "hass", void 0), n([_t({
    attribute: "scale-factor"
  })], _s.prototype, "scaleFactor", void 0), n([_t({
    attribute: "printer-config"
  })], _s.prototype, "printerConfig", void 0), n([_t({
    attribute: "printer-entities"
  })], _s.prototype, "printerEntities", void 0), n([_t({
    attribute: "printer-entity-id-part"
  })], _s.prototype, "printerEntityIdPart", void 0), n([yt()], _s.prototype, "dimensions", void 0), n([yt()], _s.prototype, "resizeObserver", void 0), n([yt()], _s.prototype, "_progressNum", void 0), n([yt()], _s.prototype, "animKeyframeGantry", void 0), n([yt()], _s.prototype, "_isPrinting", void 0), n([yt()], _s.prototype, "imagePreviewUrl", void 0), n([yt()], _s.prototype, "imagePreviewBgUrl", void 0), _s = n([Ei("anycubic-printercard-animated_printer")], _s);
  let ys = class extends pt {
    constructor() {
      super(...arguments), this._viewClick = () => {
        this.toggleVideo && this.toggleVideo();
      };
    }
    render() {
      return K`
      <div class="ac-printercard-printerview" @click=${this._viewClick}>
        <anycubic-printercard-animated_printer
          .hass=${this.hass}
          .scaleFactor=${this.scaleFactor}
          .printerEntities=${this.printerEntities}
          .printerEntityIdPart=${this.printerEntityIdPart}
          .printerConfig=${ps}
        ></anycubic-printercard-animated_printer>
      </div>
    `;
    }
    static get styles() {
      return u`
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
  n([_t()], ys.prototype, "hass", void 0), n([_t({
    attribute: "toggle-video",
    type: Function
  })], ys.prototype, "toggleVideo", void 0), n([_t({
    attribute: "printer-entities"
  })], ys.prototype, "printerEntities", void 0), n([_t({
    attribute: "printer-entity-id-part"
  })], ys.prototype, "printerEntityIdPart", void 0), n([_t({
    attribute: "scale-factor"
  })], ys.prototype, "scaleFactor", void 0), ys = n([Ei("anycubic-printercard-printer_view")], ys);
  /**
       * @license
       * Copyright 2017 Google LLC
       * SPDX-License-Identifier: BSD-3-Clause
       */
  const vs = (t, e, i) => {
      const r = new Map();
      for (let n = e; n <= i; n++) r.set(t[n], n);
      return r;
    },
    fs = Ai(class extends Pi {
      constructor(t) {
        if (super(t), t.type !== Ci) throw Error("repeat() can only be used in text expressions");
      }
      dt(t, e, i) {
        let r;
        void 0 === i ? i = e : void 0 !== e && (r = e);
        const n = [],
          s = [];
        let o = 0;
        for (const e of t) n[o] = r ? r(e, o) : o, s[o] = i(e, o), o++;
        return {
          values: s,
          keys: n
        };
      }
      render(t, e, i) {
        return this.dt(t, e, i).values;
      }
      update(t, [e, i, r]) {
        const n = (t => t._$AH)(t),
          {
            values: s,
            keys: o
          } = this.dt(e, i, r);
        if (!Array.isArray(n)) return this.ut = o, s;
        const a = this.ut ??= [],
          l = [];
        let c,
          h,
          d = 0,
          u = n.length - 1,
          p = 0,
          g = s.length - 1;
        for (; d <= u && p <= g;) if (null === n[d]) d++;else if (null === n[u]) u--;else if (a[d] === o[p]) l[p] = Ii(n[d], s[p]), d++, p++;else if (a[u] === o[g]) l[g] = Ii(n[u], s[g]), u--, g--;else if (a[d] === o[g]) l[g] = Ii(n[d], s[g]), Mi(t, l[g + 1], n[d]), d++, g--;else if (a[u] === o[p]) l[p] = Ii(n[u], s[p]), Mi(t, n[d], n[u]), u--, p++;else if (void 0 === c && (c = vs(o, p, g), h = vs(a, d, u)), c.has(a[d])) {
          if (c.has(a[u])) {
            const e = h.get(o[p]),
              i = void 0 !== e ? n[e] : null;
            if (null === i) {
              const e = Mi(t, n[d]);
              Ii(e, s[p]), l[p] = e;
            } else l[p] = Ii(i, s[p]), Mi(t, n[d], i), n[e] = null;
            p++;
          } else Bi(n[u]), u--;
        } else Bi(n[d]), d++;
        for (; p <= g;) {
          const e = Mi(t, l[g + 1]);
          Ii(e, s[p]), l[p++] = e;
        }
        for (; d <= u;) {
          const t = n[d++];
          null !== t && Bi(t);
        }
        return this.ut = o, Fi(t, l), Z;
      }
    });
  let ws = class extends pt {
    render() {
      const t = {
        width: String(this.progress) + "%"
      };
      return K`
      <div class="ac-stat-line">
        <p class="ac-stat-heading">${this.name}</p>
        <div class="ac-stat-value">
          <div class="ac-progress-bar">
            <div class="ac-stat-text">${this.value}</div>
            <div
              class="ac-progress-line"
              style=${zi(t)}
            ></div>
          </div>
        </div>
      </div>
    `;
    }
    static get styles() {
      return u`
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
  n([_t({
    type: String
  })], ws.prototype, "name", void 0), n([_t({
    type: Number
  })], ws.prototype, "value", void 0), n([_t({
    type: Number
  })], ws.prototype, "progress", void 0), ws = n([Ei("anycubic-printercard-progress-line")], ws);
  let xs = class extends pt {
    constructor() {
      super(...arguments), this.unit = "";
    }
    render() {
      return K`
      <div class="ac-stat-line">
        <p class="ac-stat-text ac-stat-heading">${this.name}</p>
        <p class="ac-stat-text">${this.value}${this.unit}</p>
      </div>
    `;
    }
    static get styles() {
      return u`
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
  n([_t({
    type: String
  })], xs.prototype, "name", void 0), n([_t({
    type: String
  })], xs.prototype, "value", void 0), n([_t({
    type: String
  })], xs.prototype, "unit", void 0), xs = n([Ei("anycubic-printercard-stat-line")], xs);
  let Es = class extends pt {
    render() {
      return K`<anycubic-printercard-stat-line
      .name=${this.name}
      .value=${_i(this.temperatureEntity, this.temperatureUnit, this.round)}
    ></anycubic-printercard-stat-line>`;
    }
    static get styles() {
      return u`
      :host {
        box-sizing: border-box;
        width: 100%;
      }
    `;
    }
  };
  n([_t({
    type: String
  })], Es.prototype, "name", void 0), n([_t({
    attribute: "temperature-entity"
  })], Es.prototype, "temperatureEntity", void 0), n([_t({
    type: Boolean
  })], Es.prototype, "round", void 0), n([_t({
    attribute: "temperature-unit",
    type: String
  })], Es.prototype, "temperatureUnit", void 0), Es = n([Ei("anycubic-printercard-stat-temperature")], Es);
  let Ss = class extends pt {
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
          const [, t, e, i, s] = r;
          if (Number(i) >= 60 || Number(s) >= 60) return;
          n = 86400 * Number(t || 0) + 3600 * Number(e) + 60 * Number(i) + Number(s);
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
      return K`<anycubic-printercard-stat-line
      .name=${this.name}
      .value=${gi(this.currentTime, this.timeType, this.round, this.use_24hr)}
    ></anycubic-printercard-stat-line>`;
    }
    _incTime() {
      void 0 !== this.currentTime && Number.isFinite(this.currentTime) && (this.currentTime = Math.max(0, this.currentTime + this.direction));
    }
    static get styles() {
      return u`
      :host {
        box-sizing: border-box;
        width: 100%;
      }
    `;
    }
  };
  n([_t({
    attribute: "time-entity"
  })], Ss.prototype, "timeEntity", void 0), n([_t({
    attribute: "time-type"
  })], Ss.prototype, "timeType", void 0), n([_t({
    type: String
  })], Ss.prototype, "name", void 0), n([_t({
    type: Number
  })], Ss.prototype, "direction", void 0), n([_t({
    type: Boolean
  })], Ss.prototype, "round", void 0), n([_t({
    type: Boolean
  })], Ss.prototype, "use_24hr", void 0), n([_t({
    attribute: "is-seconds",
    type: Boolean
  })], Ss.prototype, "isSeconds", void 0), n([_t({
    type: Boolean
  })], Ss.prototype, "running", void 0), n([yt()], Ss.prototype, "currentTime", void 0), n([yt()], Ss.prototype, "lastIntervalId", void 0), Ss = n([Ei("anycubic-printercard-stat-time")], Ss);
  let $s = class extends pt {
    constructor() {
      super(...arguments), this.round = !0, this.temperatureUnit = Me.C, this._valDryProgress = 0, this._timersRunning = !1;
    }
    willUpdate(t) {
      var e;
      if (super.willUpdate(t), t.has("hass") || t.has("language") || t.has("printerEntities") || t.has("printerEntityIdPart")) {
        this._entETA = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "job_time_remaining"), this._entElapsed = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "job_time_elapsed"), this._entRemaining = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "job_time_remaining"), this._entBedCurrent = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "hotbed_temperature"), this._entHotendCurrent = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "nozzle_temperature"), this._entBedTarget = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "target_hotbed_temperature"), this._entHotendTarget = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "target_nozzle_temperature");
        const t = is(this.hass, this.printerEntities, this.printerEntityIdPart, this.language);
        this._valStatus = t.status, this._timersRunning = t.printing, this._valOnline = t.online, this._valAvailability = t.availability, this._valJobName = es(ai(this.hass, this.printerEntities, this.printerEntityIdPart, "job_name").state);
        const i = bi(ai(this.hass, this.printerEntities, this.printerEntityIdPart, "job_current_layer").state);
        this._valCurrentLayer = void 0 !== i && Number.isInteger(i) && i >= 0 ? String(i) : "-";
        const r = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "job_speed_mode", "", {
            available_modes: [],
            print_speed_mode_code: -1
          }),
          n = wi(r),
          s = null !== (e = r.attributes.print_speed_mode_code) && void 0 !== e ? e : 0;
        this._valSpeedMode = s >= 0 && s in n ? n[s] : "Unknown";
        const o = bi(ai(this.hass, this.printerEntities, this.printerEntityIdPart, "fan_speed").state);
        this._valFanSpeed = void 0 === o ? "-" : String(o), this._valDryStatus = li(this.hass, this.printerEntities, this.printerEntityIdPart, "drying_active", "Drying", "Not Drying", "unknown");
        const a = Number(ai(this.hass, this.printerEntities, this.printerEntityIdPart, "drying_total_duration", 0).state),
          l = Number(ai(this.hass, this.printerEntities, this.printerEntityIdPart, "drying_remaining_time", 0).state);
        this._valDryRemain = isNaN(l) ? "" : `${l} Mins`, this._valDryProgress = !isNaN(a) && a > 0 ? l / a * 100 : 0, this._valOnTime = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "job_on_time", 0).state, this._valOffTime = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "job_off_time", 0).state, this._valBottomTime = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "job_bottom_time", 0).state, this._valModelHeight = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "job_model_height", 0).state, this._valBottomLayers = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "job_bottom_layers", 0).state, this._valZUpHeight = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "job_z_up_height", 0).state, this._valZUpSpeed = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "job_z_up_speed", 0).state, this._valZDownSpeed = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "job_z_down_speed", 0).state;
      }
      (t.has("language") || t.has("monitoredStats")) && (this._statTranslations = this.monitoredStats.reduce((t, e) => (t[e] = ts(`card.monitored_stats.${e}`, this.language), t), {}));
    }
    render() {
      return K`
      <div class="ac-stats-box ac-stats-section">
        ${this.showPercent ? K`
              <div class="ac-stats-box ac-stats-part-percent">
                <p class="ac-stats-part-percent-text">
                  ${ui(this.progressPercent, this.round)}
                </p>
              </div>
            ` : null}
        <div class="ac-stats-box ac-stats-section">${this._renderStats()}</div>
      </div>
    `;
    }
    _renderStats() {
      return fs(this.monitoredStats, t => t, (t, e) => {
        switch (t) {
          case Le.Status:
            return K`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valStatus}
              ></anycubic-printercard-stat-line>
            `;
          case Le.ETA:
            return this._timersRunning ? K`
              <anycubic-printercard-stat-time
                .timeEntity=${this._entETA}
                .timeType=${t}
                .name=${this._statTranslations[t]}
                .direction=${0}
                .round=${this.round}
                .use_24hr=${this.use_24hr}
                .running=${this._timersRunning}
              ></anycubic-printercard-stat-time>
            ` : K`
                <anycubic-printercard-stat-line
                  .name=${this._statTranslations[t]}
                  .value=${"-"}
                ></anycubic-printercard-stat-line>
              `;
          case Le.Elapsed:
            return K`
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
          case Le.Remaining:
            return K`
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
          case Le.BedCurrent:
            return K`
              <anycubic-printercard-stat-temperature
                .name=${this._statTranslations[t]}
                .temperatureEntity=${this._entBedCurrent}
                .round=${this.round}
                .temperatureUnit=${this.temperatureUnit}
              ></anycubic-printercard-stat-temperature>
            `;
          case Le.HotendCurrent:
            return K`
              <anycubic-printercard-stat-temperature
                .name=${this._statTranslations[t]}
                .temperatureEntity=${this._entHotendCurrent}
                .round=${this.round}
                .temperatureUnit=${this.temperatureUnit}
              ></anycubic-printercard-stat-temperature>
            `;
          case Le.BedTarget:
            return K`
              <anycubic-printercard-stat-temperature
                .name=${this._statTranslations[t]}
                .temperatureEntity=${this._entBedTarget}
                .round=${this.round}
                .temperatureUnit=${this.temperatureUnit}
              ></anycubic-printercard-stat-temperature>
            `;
          case Le.HotendTarget:
            return K`
              <anycubic-printercard-stat-temperature
                .name=${this._statTranslations[t]}
                .temperatureEntity=${this._entHotendTarget}
                .round=${this.round}
                .temperatureUnit=${this.temperatureUnit}
              ></anycubic-printercard-stat-temperature>
            `;
          case Le.PrinterOnline:
            return K`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valOnline}
              ></anycubic-printercard-stat-line>
            `;
          case Le.Availability:
            return K`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valAvailability}
              ></anycubic-printercard-stat-line>
            `;
          case Le.ProjectName:
            return K`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valJobName}
              ></anycubic-printercard-stat-line>
            `;
          case Le.CurrentLayer:
            return K`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valCurrentLayer}
              ></anycubic-printercard-stat-line>
            `;
          case Le.SpeedMode:
            return K`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valSpeedMode}
              ></anycubic-printercard-stat-line>
            `;
          case Le.FanSpeed:
            return K`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valFanSpeed}
                .unit=${"-" === this._valFanSpeed ? "" : "%"}
              ></anycubic-printercard-stat-line>
            `;
          case Le.DryingStatus:
            return K`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valDryStatus}
              ></anycubic-printercard-stat-line>
            `;
          case Le.DryingTime:
            return K`
              <anycubic-printercard-progress-line
                .name=${this._statTranslations[t]}
                .value=${this._valDryRemain}
                .progress=${this._valDryProgress}
              ></anycubic-printercard-progress-line>
            `;
          case Le.OnTime:
            return K`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valOnTime}
                .unit=${"s"}
              ></anycubic-printercard-stat-line>
            `;
          case Le.OffTime:
            return K`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valOffTime}
                .unit=${"s"}
              ></anycubic-printercard-stat-line>
            `;
          case Le.BottomTime:
            return K`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valBottomTime}
                .unit=${"s"}
              ></anycubic-printercard-stat-line>
            `;
          case Le.ModelHeight:
            return K`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valModelHeight}
                .unit=${"mm"}
              ></anycubic-printercard-stat-line>
            `;
          case Le.BottomLayers:
            return K`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valBottomLayers}
                .unit=${"layers"}
              ></anycubic-printercard-stat-line>
            `;
          case Le.ZUpHeight:
            return K`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valZUpHeight}
                .unit=${"mm"}
              ></anycubic-printercard-stat-line>
            `;
          case Le.ZUpSpeed:
            return K`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valZUpSpeed}
              ></anycubic-printercard-stat-line>
            `;
          case Le.ZDownSpeed:
            return K`
              <anycubic-printercard-stat-line
                .name=${this._statTranslations[t]}
                .value=${this._valZDownSpeed}
              ></anycubic-printercard-stat-line>
            `;
          default:
            return K`
              <anycubic-printercard-stat-line
                .name=${"Unknown"}
                .value=${"<unknown>"}
              ></anycubic-printercard-stat-line>
            `;
        }
      });
    }
    static get styles() {
      return u`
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
  n([_t()], $s.prototype, "hass", void 0), n([_t()], $s.prototype, "language", void 0), n([_t({
    attribute: "monitored-stats"
  })], $s.prototype, "monitoredStats", void 0), n([_t({
    attribute: "show-percent",
    type: Boolean
  })], $s.prototype, "showPercent", void 0), n([_t({
    type: Boolean
  })], $s.prototype, "round", void 0), n([_t({
    type: Boolean
  })], $s.prototype, "use_24hr", void 0), n([_t({
    attribute: "temperature-unit",
    type: String
  })], $s.prototype, "temperatureUnit", void 0), n([_t({
    attribute: "printer-entities"
  })], $s.prototype, "printerEntities", void 0), n([_t({
    attribute: "printer-entity-id-part"
  })], $s.prototype, "printerEntityIdPart", void 0), n([_t({
    attribute: "progress-percent"
  })], $s.prototype, "progressPercent", void 0), n([yt()], $s.prototype, "_statTranslations", void 0), n([yt()], $s.prototype, "_entETA", void 0), n([yt()], $s.prototype, "_entElapsed", void 0), n([yt()], $s.prototype, "_entRemaining", void 0), n([yt()], $s.prototype, "_entBedCurrent", void 0), n([yt()], $s.prototype, "_entHotendCurrent", void 0), n([yt()], $s.prototype, "_entBedTarget", void 0), n([yt()], $s.prototype, "_entHotendTarget", void 0), n([yt()], $s.prototype, "_valStatus", void 0), n([yt()], $s.prototype, "_valOnline", void 0), n([yt()], $s.prototype, "_valAvailability", void 0), n([yt()], $s.prototype, "_valJobName", void 0), n([yt()], $s.prototype, "_valCurrentLayer", void 0), n([yt()], $s.prototype, "_valSpeedMode", void 0), n([yt()], $s.prototype, "_valFanSpeed", void 0), n([yt()], $s.prototype, "_valDryStatus", void 0), n([yt()], $s.prototype, "_valDryRemain", void 0), n([yt()], $s.prototype, "_valDryProgress", void 0), n([yt()], $s.prototype, "_valOnTime", void 0), n([yt()], $s.prototype, "_valOffTime", void 0), n([yt()], $s.prototype, "_valBottomTime", void 0), n([yt()], $s.prototype, "_valModelHeight", void 0), n([yt()], $s.prototype, "_valBottomLayers", void 0), n([yt()], $s.prototype, "_valZUpHeight", void 0), n([yt()], $s.prototype, "_valZUpSpeed", void 0), n([yt()], $s.prototype, "_valZDownSpeed", void 0), n([yt()], $s.prototype, "_timersRunning", void 0), $s = n([Ei("anycubic-printercard-stats-component")], $s);
  const Cs = u`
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
  let As = class extends pt {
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
      return K`
      <button
        class="ac-ui-seld-select"
        style=${zi(t)}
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
      return u`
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
  n([_t()], As.prototype, "item", void 0), n([yt()], As.prototype, "_isActive", void 0), As = n([Ei("anycubic-ui-select-dropdown-item")], As);
  let Ps = class extends pt {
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
      return this.availableOptions ? K`
          <button
            class="ac-ui-select-button"
            style=${zi(t)}
            @click=${this._showOptions}
            @mouseenter=${this._setActive}
            @mouseleave=${this._setInactive}
          >
            ${this._selectedItem ? this._selectedItem : this.placeholder}
            <ha-svg-icon .path=${Si}></ha-svg-icon>
          </button>
          <div class="ac-ui-select-options" style=${zi(e)}>
            ${this._renderOptions()}
          </div>
        ` : X;
    }
    _renderOptions() {
      return ss(Object.keys(this.availableOptions), (t, e) => K`
          <anycubic-ui-select-dropdown-item
            .item=${this.availableOptions[t]}
            .item_key=${t}
            @click=${this._selectItem}
          ></anycubic-ui-select-dropdown-item>
        `);
    }
    static get styles() {
      return u`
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
  n([_t({
    attribute: "available-options"
  })], Ps.prototype, "availableOptions", void 0), n([_t()], Ps.prototype, "placeholder", void 0), n([_t({
    attribute: "initial-item"
  })], Ps.prototype, "initialItem", void 0), n([yt()], Ps.prototype, "_selectedItem", void 0), n([yt()], Ps.prototype, "_active", void 0), n([yt()], Ps.prototype, "_hidden", void 0), Ps = n([Ei("anycubic-ui-select-dropdown")], Ps);
  const Ts = {
      keyframeOptions: {
        duration: 250,
        direction: "alternate",
        easing: "ease-in-out"
      },
      properties: ["height", "opacity", "scale"]
    },
    ks = "drying_start_preset_1",
    Hs = "drying_start_preset_2",
    Ms = "drying_start_preset_3",
    Is = "drying_start_preset_4",
    Ds = "drying_stop",
    Fs = "secondary_",
    Bs = Fs + ks,
    Ls = Fs + Hs,
    Ns = Fs + Ms,
    Os = Fs + Is,
    zs = Fs + Ds;
  let Us = class extends pt {
    constructor() {
      super(...arguments), this.box_id = 0, this._dryingPresetId1 = ks, this._dryingPresetId2 = Hs, this._dryingPresetId3 = Ms, this._dryingPresetId4 = Is, this._dryingStopId = Ds, this._hasDryingPreset1 = !1, this._hasDryingPreset2 = !1, this._hasDryingPreset3 = !1, this._hasDryingPreset4 = !1, this._hasDryingStop = !1, this._dryingPresetTemp1 = "", this._dryingPresetDur1 = "", this._dryingPresetTemp2 = "", this._dryingPresetDur2 = "", this._dryingPresetTemp3 = "", this._dryingPresetDur3 = "", this._dryingPresetTemp4 = "", this._dryingPresetDur4 = "", this._isOpen = !1, this._handleDryingPreset1 = () => {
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
      if (super.willUpdate(t), t.has("language") && (this._heading = ts("card.drying_settings.heading", this.language), this._buttonTextPreset = ts("card.drying_settings.button_preset", this.language), this._buttonTextMinutes = ts("card.drying_settings.button_minutes", this.language), this._buttonStopDrying = ts("card.drying_settings.button_stop_drying", this.language)), t.has("box_id") && (1 === this.box_id ? (this._dryingPresetId1 = Bs, this._dryingPresetId2 = Ls, this._dryingPresetId3 = Ns, this._dryingPresetId4 = Os, this._dryingStopId = zs) : (this._dryingPresetId1 = ks, this._dryingPresetId2 = Hs, this._dryingPresetId3 = Ms, this._dryingPresetId4 = Is, this._dryingStopId = Ds)), t.has("hass") || t.has("selectedPrinterDevice") || t.has("printerEntities") || t.has("printerEntityIdPart") || t.has("box_id")) {
        const t = ni(this.hass, this.printerEntities, this.printerEntityIdPart, this._dryingPresetId1);
        this._hasDryingPreset1 = si(t), this._dryingPresetTemp1 = String(t.attributes.temperature), this._dryingPresetDur1 = String(t.attributes.duration);
        const e = ni(this.hass, this.printerEntities, this.printerEntityIdPart, this._dryingPresetId2);
        this._hasDryingPreset2 = si(e), this._dryingPresetTemp2 = String(e.attributes.temperature), this._dryingPresetDur2 = String(e.attributes.duration);
        const i = ni(this.hass, this.printerEntities, this.printerEntityIdPart, this._dryingPresetId3);
        this._hasDryingPreset3 = si(i), this._dryingPresetTemp3 = String(i.attributes.temperature), this._dryingPresetDur3 = String(i.attributes.duration);
        const r = ni(this.hass, this.printerEntities, this.printerEntityIdPart, this._dryingPresetId4);
        this._hasDryingPreset4 = si(r), this._dryingPresetTemp4 = String(r.attributes.temperature), this._dryingPresetDur4 = String(r.attributes.duration);
        const n = ni(this.hass, this.printerEntities, this.printerEntityIdPart, this._dryingStopId);
        this._hasDryingStop = si(n);
      }
    }
    update(t) {
      super.update(t), this._isOpen ? this.style.display = "block" : this.style.display = "none";
    }
    render() {
      return K`
      <div
        class="ac-modal-container"
        style=${zi({
        height: "auto",
        opacity: 1,
        scale: 1
      })}
        ${sr(Object.assign({}, Ts))}
      >
        <span class="ac-modal-close" @click=${this._closeModal}>&times;</span>
        <div class="ac-modal-card" @click=${this._cardClick}>
          ${this._renderCard()}
        </div>
      </div>
    `;
    }
    _renderCard() {
      return K`
      <div>
        <div class="ac-drying-header">${this._heading}</div>
        ${this._hasDryingPreset1 || this._hasDryingPreset2 || this._hasDryingPreset3 || this._hasDryingPreset4 ? X : K`
              <p class="ac-drying-hint">
                ${ts("card.drying_settings.no_presets", this.language)}
                <a
                  href="/config/integrations/integration/anycubic_ha_integration"
                >
                  ${ts("card.drying_settings.open_options", this.language)}
                </a>
              </p>
            `}
        <div class="ac-drying-buttonscont">
          ${this._hasDryingPreset1 ? K`
                <div class="ac-drying-buttoncont">
                  <ha-control-button @click=${this._handleDryingPreset1}>
                    ${this._buttonTextPreset} 1<br />
                    ${this._dryingPresetDur1} ${this._buttonTextMinutes} @
                    ${this._dryingPresetTemp1}°C
                  </ha-control-button>
                </div>
              ` : X}
          ${this._hasDryingPreset2 ? K`
                <div class="ac-drying-buttoncont">
                  <ha-control-button @click=${this._handleDryingPreset2}>
                    ${this._buttonTextPreset} 2<br />
                    ${this._dryingPresetDur2} ${this._buttonTextMinutes} @
                    ${this._dryingPresetTemp2}°C
                  </ha-control-button>
                </div>
              ` : X}
          ${this._hasDryingPreset3 ? K`
                <div class="ac-drying-buttoncont">
                  <ha-control-button @click=${this._handleDryingPreset3}>
                    ${this._buttonTextPreset} 3<br />
                    ${this._dryingPresetDur3} ${this._buttonTextMinutes} @
                    ${this._dryingPresetTemp3}°C
                  </ha-control-button>
                </div>
              ` : X}
          ${this._hasDryingPreset4 ? K`
                <div class="ac-drying-buttoncont">
                  <ha-control-button @click=${this._handleDryingPreset4}>
                    ${this._buttonTextPreset} 4<br />
                    ${this._dryingPresetDur4} ${this._buttonTextMinutes} @
                    ${this._dryingPresetTemp4}°C
                  </ha-control-button>
                </div>
              ` : X}
          ${this._hasDryingStop ? K`
                <div class="ac-flex-break"></div>
                <div class="ac-drying-buttoncont">
                  <ha-control-button @click=${this._handleDryingStop}>
                    ${this._buttonStopDrying}
                  </ha-control-button>
                </div>
              ` : X}
        </div>
      </div>
    `;
    }
    _pressHassButton(t) {
      const e = ni(this.hass, this.printerEntities, this.printerEntityIdPart, t);
      si(e) && this.hass.callService("button", "press", {
        entity_id: e.entity_id
      }).then().catch(t => {});
    }
    static get styles() {
      return u`
      ${Cs}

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
  n([_t()], Us.prototype, "hass", void 0), n([_t()], Us.prototype, "language", void 0), n([_t({
    attribute: "selected-printer-device"
  })], Us.prototype, "selectedPrinterDevice", void 0), n([_t({
    attribute: "printer-entities"
  })], Us.prototype, "printerEntities", void 0), n([_t({
    attribute: "printer-entity-id-part"
  })], Us.prototype, "printerEntityIdPart", void 0), n([yt()], Us.prototype, "box_id", void 0), n([yt()], Us.prototype, "_dryingPresetId1", void 0), n([yt()], Us.prototype, "_dryingPresetId2", void 0), n([yt()], Us.prototype, "_dryingPresetId3", void 0), n([yt()], Us.prototype, "_dryingPresetId4", void 0), n([yt()], Us.prototype, "_dryingStopId", void 0), n([yt()], Us.prototype, "_hasDryingPreset1", void 0), n([yt()], Us.prototype, "_hasDryingPreset2", void 0), n([yt()], Us.prototype, "_hasDryingPreset3", void 0), n([yt()], Us.prototype, "_hasDryingPreset4", void 0), n([yt()], Us.prototype, "_hasDryingStop", void 0), n([yt()], Us.prototype, "_dryingPresetTemp1", void 0), n([yt()], Us.prototype, "_dryingPresetDur1", void 0), n([yt()], Us.prototype, "_dryingPresetTemp2", void 0), n([yt()], Us.prototype, "_dryingPresetDur2", void 0), n([yt()], Us.prototype, "_dryingPresetTemp3", void 0), n([yt()], Us.prototype, "_dryingPresetDur3", void 0), n([yt()], Us.prototype, "_dryingPresetTemp4", void 0), n([yt()], Us.prototype, "_dryingPresetDur4", void 0), n([yt()], Us.prototype, "_isOpen", void 0), n([yt()], Us.prototype, "_heading", void 0), n([yt()], Us.prototype, "_buttonTextPreset", void 0), n([yt()], Us.prototype, "_buttonTextMinutes", void 0), n([yt()], Us.prototype, "_buttonStopDrying", void 0), Us = n([Ei("anycubic-printercard-multicolorbox_modal_drying")], Us);
  const Rs = t => Gs(255, Math.round(Number(t))),
    js = t => Rs(255 * t),
    Vs = t => Gs(1, t / 255),
    Gs = (t, e) => Math.max(0, Math.min(t, e)),
    Ys = t => void 0 === t ? 1 : ("string" == typeof t && t.indexOf("%") > 0 && (t = Number(t.split("%")[0]) / 100), t = Number(Number(t).toFixed(3)), isNaN(t) ? 1 : Gs(1, t)),
    Ws = {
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
  class qs {
    constructor(t, e, i, r) {
      return qs.isBaseConstructor(t) ? (this.r = Rs(t.r), this.g = Rs(t.g), this.b = Rs(t.b), void 0 !== t.a && (this.a = Ys(t.a)), this) : qs.parse(t, e, i, r);
    }
    static parse(t, e, i, r) {
      if (qs.isBaseConstructor(t)) return new qs(t);
      if (void 0 !== e && void 0 !== i) {
        let n = Rs(t);
        return e = Rs(e), i = Rs(i), void 0 !== r && (r = Ys(r)), new qs({
          r: n,
          g: e,
          b: i,
          a: r
        });
      }
      if (Array.isArray(t)) return qs.fromArray(t);
      if ("string" == typeof t) {
        let i;
        if (void 0 !== e && Number(e) <= 1 && Number(e) >= 0 && (i = Number(e)), t.startsWith("#")) return qs.fromHex(t, i);
        if (Ws[t.toLowerCase()]) return qs.fromNamed(t, i);
        if (t.startsWith("rgb")) return qs.fromRgbString(t);
        if ("transparent" === t) {
          let t, e, i, r;
          return t = e = i = r = 0, new qs({
            r: t,
            g: e,
            b: i,
            a: r
          });
        }
        return null;
      }
      if ("object" == typeof t) {
        if (void 0 !== t.a && (this.a = Ys(t.a)), void 0 !== t.h) {
          let e = {};
          if (void 0 !== t.v) e = qs.fromHsv(t);else {
            if (void 0 === t.l) return qs.fromArray([0, 0, 0]);
            e = qs.fromHsl(t);
          }
          return e.a = void 0 !== t.a ? Ys(t.a) : void 0, new qs(e);
        }
        return void 0 !== t.c ? qs.fromCMYK(t) : this;
      }
      return qs.fromArray([0, 0, 0]);
    }
    static isBaseConstructor(t) {
      return "object" == typeof t && void 0 !== t.r && void 0 !== t.g && void 0 !== t.b;
    }
    static fromNamed(t, e) {
      return qs.fromHex(Ws[t.toLowerCase()], e);
    }
    static fromArray(t) {
      t = t.filter(t => "" !== t && isFinite(t));
      const e = {
        r: Rs(t[0]),
        g: Rs(t[1]),
        b: Rs(t[2])
      };
      return void 0 !== t[3] && (e.a = Ys(t[3])), new qs(e);
    }
    static fromHex(t, e) {
      3 !== (t = t.replace("#", "")).length && 4 !== t.length || (t = t.split("").map(t => t + t).join(""));
      let i = t.match(/[A-Za-z0-9]{2}/g).map(t => parseInt(t, 16));
      return 4 === i.length ? i[3] /= 255 : void 0 !== e && (i[3] = e), qs.fromArray(i);
    }
    static fromRgbString(t) {
      if (t.includes(",")) return qs.fromArray(t.split("(")[1].split(")")[0].split(","));
      const e = t.replace("/", " ").split("(")[1].replace(")", "").split(" ").filter(t => "" !== t && isFinite(Number(t)));
      return qs.fromArray(e);
    }
    static fromHsv({
      h: t,
      s: e,
      v: i
    }) {
      e /= 100, i /= 100;
      const r = Math.floor(t / 60 % 6),
        n = t / 60 - r,
        s = i * (1 - e),
        o = i * (1 - n * e),
        a = i * (1 - (1 - n) * e),
        l = [[i, a, s], [o, i, s], [s, i, a], [s, o, i], [a, s, i], [i, s, o]][r].map(t => Math.round(256 * t));
      return new qs({
        r: Rs(l[0]),
        g: Rs(l[1]),
        b: Rs(l[2])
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
        s = i - r / 2;
      let o = 0,
        a = 0,
        l = 0;
      return 0 <= t && t < 60 ? (o = r, a = n, l = 0) : 60 <= t && t < 120 ? (o = n, a = r, l = 0) : 120 <= t && t < 180 ? (o = 0, a = r, l = n) : 180 <= t && t < 240 ? (o = 0, a = n, l = r) : 240 <= t && t < 300 ? (o = n, a = 0, l = r) : 300 <= t && t < 360 && (o = r, a = 0, l = n), new qs({
        r: js(s + o),
        g: js(s + a),
        b: js(s + l)
      });
    }
    static fromCMYK({
      c: t,
      m: e,
      y: i,
      k: r,
      a: n
    }) {
      const s = t => js(1 - Math.min(1, t / 100 * (1 - r) + r));
      return new qs({
        r: s(t),
        b: s(e),
        g: s(i),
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
      return t[3] = js(t[3]), `#${t.map(t => t.toString(16).padStart(2, "0")).join("")}`.toUpperCase();
    }
    get hsv() {
      const t = Vs(this.r),
        e = Vs(this.g),
        i = Vs(this.b),
        r = Math.min(t, e, i),
        n = Math.max(t, e, i);
      let s;
      const o = n,
        a = n - r;
      s = 0 === a ? 0 : n === t ? (e - i) / a * 60 % 360 : n === e ? (i - t) / a * 60 + 120 : n === i ? (t - e) / a * 60 + 240 : 0, s < 0 && (s += 360);
      const l = 0 === n ? 0 : 1 - r / n;
      return {
        h: Math.round(s),
        s: Math.round(100 * l),
        v: Math.round(100 * o),
        a: this.alpha
      };
    }
    get hsl() {
      const t = Vs(this.r),
        e = Vs(this.g),
        i = Vs(this.b),
        r = Math.max(t, e, i),
        n = Math.min(t, e, i);
      let s, o;
      const a = (r + n) / 2;
      if (r === n) s = o = 0;else {
        const l = r - n;
        switch (o = a > .5 ? l / (2 - r - n) : l / (r + n), r) {
          case t:
            s = (e - i) / l + (e < i ? 6 : 0);
            break;
          case e:
            s = (i - t) / l + 2;
            break;
          case i:
            s = (t - e) / l + 4;
        }
        s /= 6;
      }
      return {
        h: Math.round(360 * s),
        s: Math.round(100 * o),
        l: Math.round(100 * a),
        a: this.alpha
      };
    }
    get cmyk() {
      let t, e, i, r;
      const n = parseFloat(this.r) / 255,
        s = parseFloat(this.g) / 255,
        o = parseFloat(this.b) / 255;
      return r = 1 - Math.max(n, s, o), 1 === r ? t = e = i = 0 : (t = (1 - n - r) / (1 - r), e = (1 - s - r) / (1 - r), i = (1 - o - r) / (1 - r)), t = Math.round(100 * t), e = Math.round(100 * e), i = Math.round(100 * i), r = Math.round(100 * r), this.alpha ? {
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
      i[3] = js(i[3]);
      const r = new qs(t).rgba;
      r[3] = js(r[3]), e = Ys(e);
      const n = i.map((t, i) => {
        const n = r[i],
          s = n < t,
          o = s ? t - n : n - t,
          a = Math.round(o * e);
        return s ? t - a : a + t;
      });
      return n[3] = Vs(n[3]), qs.fromArray(n);
    }
    adjustSatLum(t, e, i) {
      const r = this.hsl;
      let n = r[t],
        s = (i ? n : 100 - n) * e;
      return r[t] = Gs(100, i ? n - s : n + s), r.a = this.a, new qs(r);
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
      return e.h = Math.round(e.h + t) % 360, e.a = this.a, new qs(e);
    }
    fadeIn(t, e) {
      let i = this.alpha;
      const {
        r,
        g: n,
        b: s
      } = this;
      let o = (1 - i) * t;
      return i = e ? i - o : i + o, qs({
        r,
        g: n,
        b: s,
        a: i
      });
    }
    fadeOut(t) {
      return this.fadeIn(t, !0);
    }
    negate() {
      let t = this.rgb.map(t => 255 - t);
      return void 0 !== this.a && t.push(this.alpha), qs.fromArray(t);
    }
  }
  const Ks = (t, e, i = "color-update") => {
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
    Zs = (t = 3, e) => {
      let i = 0,
        r = 100,
        n = 50,
        s = null,
        o = !1;
      e && (r = e.s, e.hasOwnProperty("v") ? (s = e.v, n = null, o = !0) : n = e.l);
      const a = [];
      let l, c;
      const h = (t, e) => `${t.css} ${(100 * e).toFixed(1)}%`;
      for (; i < 360;) l = qs.parse(o ? {
        h: i,
        s: r,
        v: s
      } : {
        h: i,
        s: r,
        l: n
      }), c = i / 360, a.push(h(l, c)), i += t;
      return i = 359, l = qs.parse(o ? {
        h: i,
        s: r,
        v: s
      } : {
        h: i,
        s: r,
        l: n
      }), c = 1, a.push(h(l, c)), a.join(", ");
    },
    Xs = K`<svg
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
  class Qs extends pt {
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
    static styles = u`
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
        backgroundImage: `linear-gradient(90deg, ${Zs(24)})`
      }, this.width = 400, this.sliderStyle = {
        display: "none"
      };
    }
    firstUpdated() {
      const t = this.renderRoot.querySelector("lit-movable");
      t.onmovestart = () => {
        Ks(this.renderRoot, {
          sliding: !0
        }, "sliding-hue");
      }, t.onmoveend = () => {
        Ks(this.renderRoot, {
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
          backgroundColor: qs.parse({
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
        s = new CustomEvent("hue-update", {
          bubbles: !0,
          composed: !0,
          detail: {
            h: r
          }
        });
      n.dispatchEvent(s), this.sliderStyle = this.sliderCss(r);
    }
    render() {
      return K` <div
      style=${zi(this.gradient)}
      class="bar"
      @click="${this.selectHue}"
    >
      <lit-movable
        horizontal="${this.sliderBounds.min}, ${this.sliderBounds.max}"
        posLeft="${this.sliderBounds.posLeft}"
      >
        <a class="slider" style=${zi(this.sliderCss(this.h))}></a>
      </lit-movable>
    </div>`;
    }
  }
  customElements.get("hue-bar") || customElements.define("hue-bar", Qs);
  const Js = u`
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
    to = u`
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
    eo = u`
  color: var(--input-active-color);
  background-color: var(--input-active-bg);
  border-color: var(--input-active-border-color);
  outline: 0;
  box-shadow: var(--input-active-box-shadow);
`,
    io = u`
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
    ${to}
  }
  :host .form-control:focus {
    ${eo}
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
    ${Js}
    z-index: 0;
  }
`,
    ro = u`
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
    ${to}
  }

  :host .form-control:focus {
    ${eo}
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
    ${Js}
    border-bottom-left-radius: 3px;
    border-bottom-right-radius: 3px;
  }
  :host div.active .transparent-checks {
    border-bottom-left-radius: 0px;
    border-bottom-right-radius: 0px;
  }
`,
    no = {
      r: "R (red) channel",
      g: "G (green) channel",
      b: "B (blue) channel",
      h: "H (hue) channel",
      s: "S (saturation) channel",
      v: "V (value / brightness) channel",
      l: "L (luminosity) channel",
      a: "A (alpha / opacity) channel"
    };
  class so extends pt {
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
    static styles = ro;
    clickPreview(t) {
      const e = Math.max(0, Math.min(t.offsetX, 128));
      let i = Math.round(e / 128 * this.max);
      "a" === this.channel && (i = Number((e / 127).toFixed(2))), this.valueChange(null, i), this.setActive(!1);
    }
    valueChange = (t, e = null) => {
      e = e ?? Number(this.renderRoot.querySelector("input").value), "a" === this.channel && (e /= 100), this.c[this.channel] = e;
      const i = qs.parse(this.c);
      "rgb" !== this.group && (i.hsx = this.c), this.c = "rgb" === this.group ? this.color.rgbObj : this.isHsl ? this.color.hsl : this.color.hsv, Ks(this.renderRoot, i);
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
        s,
        o = 255;
      if ("rgb" !== e || "a" === i) {
        if ("h" === i) return o = this.max = 359, void (this.previewGradient = {
          "--preview": `linear-gradient(90deg, ${Zs(24, t)})`,
          "--pct": t.h / o * 100 + "%"
        });
        o = r ? 1 : 100;
      }
      if (this.max = o, n = {
        ...t
      }, s = n, n[this.channel] = 0, n = qs.parse(n), s[this.channel] = o, s = qs.parse(s), "l" === this.channel) {
        const e = {
          ...t
        };
        e.l = 50, this.previewGradient = {
          "--preview": `linear-gradient(90deg, ${n.hex}, ${qs.parse(e).hex}, ${s.hex})`,
          "--pct": t[this.channel] / o * 100 + "%"
        };
      } else this.previewGradient = {
        "--preview": `linear-gradient(90deg, ${r ? n.css : n.hex}, ${r ? s.css : s.hex})`,
        "--pct": t[this.channel] / o * 100 + "%"
      };
    }
    willUpdate(t) {
      this.setPreviewGradient();
    }
    render() {
      const t = "a" === this.channel ? K`<div class="transparent-checks"></div>` : null,
        e = "a" === this.channel ? 100 : this.max;
      return K` <div class="${Ti({
        active: this.active
      })}">
      <label for="channel_${this.ch}">${this.channel.toUpperCase()}</label>
      <input
        id="channel_${this.ch}"
        aria-label="${no[this.channel]}"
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
        style="${zi(this.previewGradient)}"
        @mousedown="${this.clickPreview}"
      >
        <div class="pct"></div>
        ${t}
      </div>
    </div>`;
    }
  }
  customElements.get("color-input-channel") || customElements.define("color-input-channel", so);
  class oo extends pt {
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
    static styles = u`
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
      Ks(this.renderRoot, t);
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
          hsw: s,
          isHsl: o,
          color: a
        } = this;
      let l = (n - r) / n;
      l = Math.round(100 * l);
      const c = Math.round(i / n * 100),
        h = {
          h: s.h,
          s: c,
          [o ? "l" : "v"]: l
        },
        d = o ? qs.fromHsl(h) : qs.fromHsv(h);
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
        size: s
      } = this;
      if (!i) return;
      const o = r;
      (t = t ?? n ? o.hsl : o.hsv).w = n ? t.l : t.v;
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
        d = s / 100,
        u = n ? (t, e, i) => `hsl(${t}, ${e}%, ${100 - i}%)` : (t, e, i) => qs.fromHsv({
          h: t,
          s: e,
          v: 100 - i
        }).hex,
        p = !1 === e ? 4 : 1;
      for (let t = 0; t < 100; t += p) for (let e = 0; e < 100; e += p) i.fillStyle = u(a, t, e), i.fillRect(t, e, t + p, e + p);
      this.setCircleCss(h.s * d, s - t.w * d);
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
      return K` <div
      class="outer"
      @click="${this.pickCoord}"
      style="${zi(t)}"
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
  customElements.get("hsl-canvas") || customElements.define("hsl-canvas", oo);
  const ao = t => isFinite(t) ? Number(t) : Number(t.replace(/[^0-9.\-]/g, "")),
    lo = t => (t = Number(t), (isNaN(t) || [void 0, null].includes(t)) && (t = 0), t);
  class co {
    constructor(t, e) {
      this.x = lo(t), this.y = lo(e);
    }
    static fromPointerEvent(t) {
      const {
        pageX: e,
        pageY: i
      } = t;
      return new co(e, i);
    }
    static fromElementStyle(t) {
      const e = ao(t.style.left ?? 0),
        i = ao(t.style.top ?? 0);
      return new co(e, i);
    }
    static fromObject({
      x: t,
      y: e
    }) {
      return new co(t, e);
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
  class ho {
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
      if (!t) return new ho();
      if ("null" === t) return new ho(0, 0);
      const [i, r] = t.split(",").map(t => Number(t.trim()) + e),
        n = new ho(i, r);
      return n.attr = t, n;
    }
  }
  class uo extends pt {
    _target;
    _targetSelector = null;
    _boundsX = new ho();
    _boundsY = new ho();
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
      this._boundsX = ho.fromString(t, ao(this.target?.style.left ?? 0)), this.bounds.left = this._boundsX;
    }
    get boundsY() {
      return this._boundsY;
    }
    set boundsY(t) {
      this._boundsY = ho.fromString(t, ao(this.target?.style.top ?? 0)), this.bounds.top = this._boundsY;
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
          offsetLeft: s,
          offsetTop: o,
          style: {
            left: a,
            top: l
          }
        } = this.target;
      i.classList.add("--movable-base"), this.renderRoot.addEventListener("pointerdown", t => this.pointerdown(t)), i.style.position = "absolute", i.style.cursor = "pointer", n ? i.style.left = n + "px" : !a && s && (i.style.left = s + "px", e.left.constrained && (e.left.min = e.left.max = s)), r ? i.style.top = r + "px" : !l && o && (i.style.top = o + "px", e.top.constrained && (e.top.min = e.top.max = o));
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
      e.mouseCoord = co.fromPointerEvent(t), e.startCoord = co.fromElementStyle(i), e.moveDist = new co(0, 0), e.totalDist = new co(0, 0), e.clickOffset = (t => {
        const e = co.fromPointerEvent(t),
          i = t.target.getBoundingClientRect(),
          r = e.x - (i.left + document.body.scrollLeft),
          n = e.y - (i.top + document.body.scrollTop);
        return new co(r, n);
      })(t), e.coords = co.fromObject(e.startCoord), e.maxX = isFinite(r.left.min) && isFinite(r.left.max) ? r.left.min + r.left.max : 1 / 0, e.maxY = isFinite(r.top.min) && isFinite(r.top.max) ? r.top.min + r.top.max : 1 / 0, this.isMoving = !0, this.reposition(!0), this.eventBroker("movestart", t);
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
      const e = co.fromPointerEvent(t),
        i = this.moveState,
        {
          grid: r,
          bounds: n,
          shiftBehavior: s,
          boundsX: o,
          boundsY: a
        } = this;
      if (i.moveDist = co.fromObject({
        x: e.x - i.mouseCoord.x,
        y: e.y - i.mouseCoord.y
      }), i.mouseCoord = e, i.totalDist = co.fromObject({
        x: i.totalDist.x + i.moveDist.x,
        y: i.totalDist.y + i.moveDist.y
      }), i.coords = co.fromObject({
        x: Math.round(i.totalDist.x / r) * r + i.startCoord.x,
        y: Math.round(i.totalDist.y / r) * r + i.startCoord.y
      }), s && t.shiftKey && o.unconstrained && a.unconstrained) {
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
      return K`<slot></slot>`;
    }
  }
  window.customElements.get("lit-movable") || window.customElements.define("lit-movable", uo);
  class po extends pt {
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
    static styles = io;
    _color;
    constructor() {
      super(), this._color = qs.parse(Ws.slateblue), this.isHsl = !0, this.buttonDisabled = !1;
    }
    firstUpdated(t) {
      this.debounceMode = !1, t.has("value") && (this.color = qs.parse(this.value));
    }
    get color() {
      return this._color;
    }
    set color(t) {
      (t = t.hsx ? t : t.rgba ? qs.parse(...t.rgba) : qs.parse(t)) && (this.hex = t.hex, this._color = t, Ks(this.renderRoot, t, "colorchanged"));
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
        i = qs.parse(e);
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
      Ks(this.renderRoot, this.color, "colorpicked");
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
        s = this.debounceMode;
      return K` <div class="outer">
      <hue-bar
        @sliding-hue="${this.setSliding}"
        hue="${this.color.hsx ? this.color.hsx.h : this.color.hsl.h}"
        @hue-update="${this.setHue}"
        .color="${this.color}"
      ></hue-bar>
      <div class="d-flex">
        <div class="col w-30">
          ${["r", "g", "b", "a"].map(t => K`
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
              <sub class="copied" style="${zi(n)}"
                >copied <em>${this.copied}</em></sub
              >
              ${this.copied ? K`` : K`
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
                        ${Xs}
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
                        ${Xs}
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
                        ${Xs}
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
              ${Xs}
              <span>&#11205;</span>
            </a>
          </div>
        </div>
        <div class="col w-30">
          ${t.map(t => K`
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
              class="${Ti(e)}"
              @click="${() => this.setHsl(!1)}"
              >HSV</a
            ><a
              title="Use hue / saturation / luminosity mode"
              class="${Ti(i)}"
              @click="${() => this.setHsl(!0)}"
              >HSL</a
            >
          </div>
        </div>
        <div class="w-40">
          <hsl-canvas
            .debounceMode="${s}"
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
                <span style="${zi(r)}"></span>
                <span class="checky"></span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>`;
    }
  }
  window.customElements.get("color-picker") || window.customElements.define("color-picker", po);
  const go = {
    keyframeOptions: {
      duration: 250,
      direction: "alternate",
      easing: "ease-in-out"
    },
    properties: ["height", "opacity", "scale"]
  };
  let mo = class extends pt {
    constructor() {
      super(...arguments), this.box_id = 0, this.spoolList = [], this.spool_index = -1, this.display_slot = -1, this._isOpen = !1, this._changingSlot = !1, this._colourPresetChange = t => {
        this.color = t.currentTarget.preset, this._elColorPicker && (this._elColorPicker.color = this.color);
      }, this._handleModalEvent = t => {
        var e;
        const i = t;
        i.stopPropagation(), i.detail.modalOpen && (this._isOpen = !0, this.box_id = Number(i.detail.box_id), this.spool_index = Number(i.detail.spool_index), this.display_slot = Number(null !== (e = i.detail.display_slot) && void 0 !== e ? e : this.spool_index + 1), this.material_type = xi(i.detail.material_type), this.color = i.detail.color);
      }, this._handleDropdownEvent = t => {
        const e = t;
        e.stopPropagation(), e.detail.value && (this.material_type = xi(e.detail.value));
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
      super.willUpdate(t), t.has("language") && (this._heading = ts("card.spool_settings.heading", this.language), this._labelSelectMaterial = ts("card.spool_settings.label_select_material", this.language), this._labelSelectColour = ts("card.spool_settings.label_select_colour", this.language), this._buttonSave = ts("common.actions.save", this.language));
    }
    update(t) {
      super.update(t), this._isOpen ? this.style.display = "block" : this.style.display = "none";
    }
    render() {
      return K`
      <div
        class="ac-modal-container"
        style=${zi({
        height: "auto",
        opacity: 1,
        scale: 1
      })}
        ${sr(Object.assign({}, go))}
      >
        <span class="ac-modal-close" @click=${this._closeModal}>&times;</span>
        <div class="ac-modal-card" @click=${this._cardClick}>
          ${this.color ? this._renderCard() : X}
        </div>
      </div>
    `;
    }
    _renderCard() {
      return this.spool_index >= 0 ? K`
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
        ` : X;
    }
    _renderPresets() {
      return K`
      <div>
        <p class="ac-modal-label">Choose Preset Colour:</p>
        <div class="ac-mcb-presets">
          ${this.slotColors ? ss(this.slotColors, (t, e) => K`
                  <div
                    class="ac-mcb-preset-color"
                    style=${zi({
        "background-color": t
      })}
                    .preset=${t}
                    @click=${this._colourPresetChange}
                  >
                    &nbsp;
                  </div>
                `) : X}
        </div>
      </div>
    `;
    }
    _submitSlotChanges() {
      if (this.selectedPrinterDevice && this.material_type && this.spool_index >= 0 && this.color && this.color.length >= 3) {
        const t = `multi_color_box_set_slot_${this.material_type.toLowerCase()}`;
        this._changingSlot = !0, this.hass.callService(ze, t, {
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
      return u`
      ${Cs}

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
  n([ft("color-picker")], mo.prototype, "_elColorPicker", void 0), n([_t()], mo.prototype, "hass", void 0), n([_t()], mo.prototype, "language", void 0), n([_t({
    attribute: "selected-printer-device"
  })], mo.prototype, "selectedPrinterDevice", void 0), n([_t({
    attribute: "slot-colors"
  })], mo.prototype, "slotColors", void 0), n([yt()], mo.prototype, "box_id", void 0), n([yt()], mo.prototype, "spoolList", void 0), n([yt()], mo.prototype, "spool_index", void 0), n([yt()], mo.prototype, "display_slot", void 0), n([yt()], mo.prototype, "material_type", void 0), n([yt()], mo.prototype, "color", void 0), n([yt()], mo.prototype, "_isOpen", void 0), n([yt()], mo.prototype, "_heading", void 0), n([yt()], mo.prototype, "_labelSelectMaterial", void 0), n([yt()], mo.prototype, "_labelSelectColour", void 0), n([yt()], mo.prototype, "_buttonSave", void 0), n([yt()], mo.prototype, "_changingSlot", void 0), mo = n([Ei("anycubic-printercard-multicolorbox_modal_spool")], mo);
  const bo = {
    keyframeOptions: {
      duration: 250,
      direction: "alternate",
      easing: "ease-in-out"
    },
    properties: ["height", "opacity", "scale"]
  };
  let _o = class extends pt {
    constructor() {
      super(...arguments), this.availableSpeedModes = {}, this.isFDM = !1, this.currentSpeedModeKey = 0, this.currentSpeedModeDescr = void 0, this._userEditSpeedMode = !1, this.currentFanSpeed = 0, this._userEditFanSpeed = !1, this.currentAuxFanSpeed = 0, this._userEditAuxFanSpeed = !1, this.currentBoxFanSpeed = 0, this._userEditBoxFanSpeed = !1, this.currentTargetTempNozzle = 0, this.minTargetTempNozzle = 0, this.maxTargetTempNozzle = 0, this._userEditTargetTempNozzle = !1, this.currentTargetTempHotbed = 0, this.minTargetTempHotbed = 0, this.maxTargetTempHotbed = 0, this._userEditTargetTempHotbed = !1, this._isOpen = !1, this._changingSettings = !1, this._setConfirmationMode = t => {
        this._confirmationType = t.currentTarget.confirmation_type, this._confirmMessage = ts("card.print_settings.confirm_message", this.language, "action", ts("common.actions." + this._confirmationType, this.language));
      }, this._handleConfirmApprove = () => {
        switch (this._confirmationType) {
          case Oe.PAUSE:
            this._pressHassButton("pause_print");
            break;
          case Oe.RESUME:
            this._pressHassButton("resume_print");
            break;
          case Oe.CANCEL:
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
      if (super.willUpdate(t), t.has("language") && (this._labelNozzleTemperature = ts("card.print_settings.label_nozzle_temp", this.language), this._labelHotbedTemperature = ts("card.print_settings.label_hotbed_temp", this.language), this._labelFanSpeed = ts("card.print_settings.label_fan_speed", this.language), this._labelAuxFanSpeed = ts("card.print_settings.label_aux_fan_speed", this.language), this._labelBoxFanSpeed = ts("card.print_settings.label_box_fan_speed", this.language), this._buttonYes = ts("common.actions.yes", this.language), this._buttonNo = ts("common.actions.no", this.language), this._buttonPrintPause = ts("card.print_settings.print_pause", this.language), this._buttonPrintResume = ts("card.print_settings.print_resume", this.language), this._buttonPrintCancel = ts("card.print_settings.print_cancel", this.language), this._buttonSaveSpeedMode = ts("card.print_settings.save_speed_mode", this.language), this._buttonSaveTargetNozzle = ts("card.print_settings.save_target_nozzle", this.language), this._buttonSaveTargetHotbed = ts("card.print_settings.save_target_hotbed", this.language), this._buttonSaveFanSpeed = ts("card.print_settings.save_fan_speed", this.language), this._buttonSaveAuxFanSpeed = ts("card.print_settings.save_aux_fan_speed", this.language), this._buttonSaveBoxFanSpeed = ts("card.print_settings.save_box_fan_speed", this.language)), t.has("hass") || t.has("printerEntities") || t.has("printerEntityIdPart")) {
        if (this.isFDM = (e = this.hass, i = this.printerEntities, r = this.printerEntityIdPart, "Filament" === ai(e, i, r, "current_status").attributes.material_type), this._userEditFanSpeed || (this.currentFanSpeed = Number(ai(this.hass, this.printerEntities, this.printerEntityIdPart, "fan_speed", 0).state)), !this._userEditTargetTempNozzle) {
          const t = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "target_nozzle_temperature", 0, {
            limit_min: 0,
            limit_max: 0
          });
          this.currentTargetTempNozzle = Number(t.state), this.minTargetTempNozzle = t.attributes.limit_min, this.maxTargetTempNozzle = t.attributes.limit_max;
        }
        if (!this._userEditTargetTempHotbed) {
          const t = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "target_hotbed_temperature", 0, {
            limit_min: 0,
            limit_max: 0
          });
          this.currentTargetTempHotbed = Number(t.state), this.minTargetTempHotbed = t.attributes.limit_min, this.maxTargetTempHotbed = t.attributes.limit_max;
        }
        if (!this._userEditSpeedMode) {
          const t = ai(this.hass, this.printerEntities, this.printerEntityIdPart, "job_speed_mode", "", {
            available_modes: [],
            job_speed_mode_code: -1
          });
          this.availableSpeedModes = wi(t), this.currentSpeedModeKey = t.attributes.print_speed_mode_code, this.currentSpeedModeDescr = this.currentSpeedModeKey >= 0 && this.currentSpeedModeKey in this.availableSpeedModes ? this.availableSpeedModes[this.currentSpeedModeKey] : void 0;
        }
      }
      var e, i, r;
    }
    update(t) {
      super.update(t), this._isOpen ? this.style.display = "block" : this.style.display = "none";
    }
    render() {
      return K`
      <div
        class="ac-modal-container"
        style=${zi({
        height: "auto",
        opacity: 1,
        scale: 1
      })}
        ${sr(Object.assign({}, bo))}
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
      return K`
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
      return K`
      <div>
        <div class="ac-settings-header">Print Settings</div>
        <div>
          <div class="ac-settings-row ac-settings-buttonrow">
            <ha-control-button
              .confirmation_type=${Oe.PAUSE}
              @click=${this._setConfirmationMode}
            >
              ${this._buttonPrintPause}
            </ha-control-button>
          </div>
          <div class="ac-settings-row ac-settings-buttonrow">
            <ha-control-button
              .confirmation_type=${Oe.RESUME}
              @click=${this._setConfirmationMode}
            >
              ${this._buttonPrintResume}
            </ha-control-button>
          </div>
          <div class="ac-settings-row ac-settings-buttonrow">
            <ha-control-button
              .confirmation_type=${Oe.CANCEL}
              @click=${this._setConfirmationMode}
            >
              ${this._buttonPrintCancel}
            </ha-control-button>
          </div>
          ${this.isFDM ? K`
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
              ` : X}
        </div>
      </div>
    `;
    }
    _pressHassButton(t) {
      this._changingSettings = !0, this.hass.callService("button", "press", {
        entity_id: ei(this.printerEntityIdPart, "button", t)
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
        this._changingSettings = !0, this.hass.callService(ze, t, {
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
        this._changingSettings = !0, this.hass.callService(ze, t, {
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
        this._changingSettings = !0, this.hass.callService(ze, t, {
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
        this._changingSettings = !0, this.hass.callService(ze, t, {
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
        this._changingSettings = !0, this.hass.callService(ze, t, {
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
        this._changingSettings = !0, this.hass.callService(ze, t, {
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
      return u`
      ${Cs}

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
  n([_t()], _o.prototype, "hass", void 0), n([_t()], _o.prototype, "language", void 0), n([_t({
    attribute: "selected-printer-device"
  })], _o.prototype, "selectedPrinterDevice", void 0), n([_t({
    attribute: "printer-entities"
  })], _o.prototype, "printerEntities", void 0), n([_t({
    attribute: "printer-entity-id-part"
  })], _o.prototype, "printerEntityIdPart", void 0), n([yt()], _o.prototype, "availableSpeedModes", void 0), n([yt()], _o.prototype, "isFDM", void 0), n([yt()], _o.prototype, "currentSpeedModeKey", void 0), n([yt()], _o.prototype, "currentSpeedModeDescr", void 0), n([yt()], _o.prototype, "_userEditSpeedMode", void 0), n([yt()], _o.prototype, "currentFanSpeed", void 0), n([yt()], _o.prototype, "_userEditFanSpeed", void 0), n([yt()], _o.prototype, "currentAuxFanSpeed", void 0), n([yt()], _o.prototype, "_userEditAuxFanSpeed", void 0), n([yt()], _o.prototype, "currentBoxFanSpeed", void 0), n([yt()], _o.prototype, "_userEditBoxFanSpeed", void 0), n([yt()], _o.prototype, "currentTargetTempNozzle", void 0), n([yt()], _o.prototype, "minTargetTempNozzle", void 0), n([yt()], _o.prototype, "maxTargetTempNozzle", void 0), n([yt()], _o.prototype, "_userEditTargetTempNozzle", void 0), n([yt()], _o.prototype, "currentTargetTempHotbed", void 0), n([yt()], _o.prototype, "minTargetTempHotbed", void 0), n([yt()], _o.prototype, "maxTargetTempHotbed", void 0), n([yt()], _o.prototype, "_userEditTargetTempHotbed", void 0), n([yt()], _o.prototype, "_confirmationType", void 0), n([yt()], _o.prototype, "_isOpen", void 0), n([yt()], _o.prototype, "_confirmMessage", void 0), n([yt()], _o.prototype, "_labelNozzleTemperature", void 0), n([yt()], _o.prototype, "_labelHotbedTemperature", void 0), n([yt()], _o.prototype, "_labelFanSpeed", void 0), n([yt()], _o.prototype, "_labelAuxFanSpeed", void 0), n([yt()], _o.prototype, "_labelBoxFanSpeed", void 0), n([yt()], _o.prototype, "_buttonYes", void 0), n([yt()], _o.prototype, "_buttonNo", void 0), n([yt()], _o.prototype, "_buttonPrintPause", void 0), n([yt()], _o.prototype, "_buttonPrintResume", void 0), n([yt()], _o.prototype, "_buttonPrintCancel", void 0), n([yt()], _o.prototype, "_buttonSaveSpeedMode", void 0), n([yt()], _o.prototype, "_buttonSaveTargetNozzle", void 0), n([yt()], _o.prototype, "_buttonSaveTargetHotbed", void 0), n([yt()], _o.prototype, "_buttonSaveFanSpeed", void 0), n([yt()], _o.prototype, "_buttonSaveAuxFanSpeed", void 0), n([yt()], _o.prototype, "_buttonSaveBoxFanSpeed", void 0), n([yt()], _o.prototype, "_changingSettings", void 0), _o = n([Ei("anycubic-printercard-printsettings_modal")], _o);
  const yo = {
      keyframeOptions: {
        duration: 250,
        direction: "normal",
        easing: "ease-in-out"
      },
      properties: ["height", "opacity", "scale"]
    },
    vo = yi(),
    fo = ["textured_pei_plate", "smooth_transfer_plate", "low_temperature_plate"],
    wo = ["brass", "hardened_steel"],
    xo = {
      steel_04: ["hardened_steel", .4],
      steel_06: ["hardened_steel", .6],
      steel_08: ["hardened_steel", .8],
      brass_02: ["brass", .2],
      brass_025: ["brass", .25],
      brass_04: ["brass", .4],
      brass_06: ["brass", .6],
      brass_08: ["brass", .8]
    };
  let Eo = class extends pt {
    constructor() {
      super(...arguments), this._hardwareDraft = "", this._hardwareSaving = !1, this._hardwareError = !1, this.monitoredStats = vo, this.round = !0, this.temperatureUnit = Me.C, this._showVideo = !1, this.cameraEntityState = void 0, this.isHidden = !1, this.isPrinting = !1, this.hiddenOverride = !1, this.hasColorbox = !1, this.hasSecondaryColorbox = !1, this.hasMaterialRack = !1, this.lightIsOn = !1, this.statusColor = "#ffc107", this._togglingLight = !1, this._togglingPower = !1, this._hardwareText = t => ts(`card.hardware.${t}`, this.language), this._openHardwareSelect = async t => {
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
      var e, i;
      if (super.willUpdate(t), t.has("language") && (this._buttonPrintSettings = ts("card.buttons.print_settings", this.language)), t.has("monitoredStats") && (this.monitoredStats = fi(this.monitoredStats, vo)), (t.has("hass") || t.has("selectedPrinterID")) && (this.printerEntities = ti(this.hass, this.selectedPrinterID), this.printerEntityIdPart = ri(this.printerEntities)), t.has("hass") || t.has("alwaysShow") || t.has("hiddenOverride") || t.has("selectedPrinterID")) {
        this.progressPercent = this._percentComplete(), this.hasColorbox = "active" === ai(this.hass, this.printerEntities, this.printerEntityIdPart, "ace_spools", "inactive").state, this.hasMaterialRack = "active" === ai(this.hass, this.printerEntities, this.printerEntityIdPart, "material_rack_spools", "inactive").state, this.hasSecondaryColorbox = "active" === ai(this.hass, this.printerEntities, this.printerEntityIdPart, "secondary_multi_color_box_spools", "inactive").state, this.cameraEntityId && (this.cameraEntityState = Ze(this.hass, {
          entity_id: this.cameraEntityId
        })), this.lightIsOn = Qe(this.hass, {
          entity_id: null !== (e = this.lightEntityId) && void 0 !== e ? e : ""
        }, !0, !1);
        const t = is(this.hass, this.printerEntities, this.printerEntityIdPart, this.language);
        this.isPrinting = t.printing, this.isHidden = !this.alwaysShow && !this.hiddenOverride && !this.isPrinting, this.statusColor = t.color, this.lightIsOn = Qe(this.hass, {
          entity_id: null !== (i = this.lightEntityId) && void 0 !== i ? i : ""
        }, !0, !1);
      }
    }
    render() {
      var t, e, i;
      const r = {
        "ac-hidden": !this._showVideo
      };
      return K`
      <div class="ac-printer-card">
        <div class="ac-printer-card-mainview">
          ${this._renderHeader()} ${this._renderPrinterContainer()}
        </div>
        ${this._renderHardwareDialog()}
        <anycubic-printercard-camera_view
          class=${Ti(r)}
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
        n = null === (t = Ze(this.hass, this.powerEntityId ? {
          entity_id: this.powerEntityId
        } : void 0)) || void 0 === t ? void 0 : t.state,
        s = "on" === n || "off" === n || "unavailable" === n ? n : "unknown",
        o = this.powerEntityId ? ts(`card.power.${s}`, this.language) : "";
      return K`
      <div class="ac-printer-card-header ${Ti(i)}">
        ${this.powerEntityId ? K`
              <button
                class="ac-printer-card-button-small ac-printer-card-button-power"
                data-power-state=${s}
                aria-label=${o}
                title=${o}
                .disabled=${this._togglingPower}
                @click=${this._togglePowerEntity}
              >
                <ha-svg-icon
                  .path=${"off" === s ? "M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A9,9 0 0,0 21,12A9,9 0 0,0 12,3M12,19A7,7 0 0,1 5,12A7,7 0 0,1 12,5A7,7 0 0,1 19,12A7,7 0 0,1 12,19Z" : "M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13"}
                  aria-hidden="true"
                ></ha-svg-icon>
              </button>
            ` : X}

        <button
          class="ac-printer-card-button-name"
          @click=${this._toggleHiddenOveride}
        >
          <div
            class="ac-printer-card-header-status-dot"
            style=${zi(r)}
          ></div>
          <p class="ac-printer-card-header-status-text">
            ${null === (e = this.selectedPrinterDevice) || void 0 === e ? void 0 : e.name}
          </p>
        </button>
        ${this.lightEntityId ? K`
              <button
                class="ac-printer-card-button-small"
                .disabled=${this._togglingLight}
                @click=${this._toggleLightEntity}
              >
                <ha-svg-icon
                  .path=${this.lightIsOn ? "M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z" : "M12,2C9.76,2 7.78,3.05 6.5,4.68L16.31,14.5C17.94,13.21 19,11.24 19,9A7,7 0 0,0 12,2M3.28,4L2,5.27L5.04,8.3C5,8.53 5,8.76 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H14.73L18.73,22L20,20.72L3.28,4M9,20V21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9Z"}
                ></ha-svg-icon>
              </button>
            ` : X}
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
      return K`
      <div
        class="ac-printer-card-infocontainer ${Ti(t)}"
        style=${zi(e)}
        ${sr(Object.assign({}, yo))}
      >
        <div
          class="ac-printer-card-info-animcontainer ${Ti(t)}"
          style=${zi(i)}
        >
          <anycubic-printercard-printer_view
            .hass=${this.hass}
            .printerEntities=${this.printerEntities}
            .printerEntityIdPart=${this.printerEntityIdPart}
            .scaleFactor=${this.scaleFactor}
            .toggleVideo=${this._toggleVideo}
          ></anycubic-printercard-printer_view>
          ${this.vertical ? K`<p class="ac-printer-card-info-vertprog">
                ${ui(this.progressPercent, this.round)}
              </p>` : X}
        </div>
        <div
          class="ac-printer-card-info-statscontainer ${Ti(t)}"
          style=${zi(r)}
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
      ${this.isHidden ? X : this._renderHardwareSettings()}
      ${this._renderPrintSettingsContainer()}
      ${this._renderMaterialRackContainer()}
      ${this._renderMultiColorBoxContainer()}
      ${this._renderSecondaryMultiColorBoxContainer()}
    `;
    }
    _renderHardwareSettings() {
      var t;
      const e = t => ai(this.hass, this.printerEntities, this.printerEntityIdPart, t),
        i = this._hardwareText,
        r = t => !["", "unknown", "unavailable"].includes(t),
        n = e("build_plate_type").state,
        s = e("nozzle_material").state,
        o = e("nozzle_diameter"),
        a = Number(o.state),
        l = Number.isFinite(a) && a > 0 ? `${new Intl.NumberFormat(this.language, {
          maximumFractionDigits: 2
        }).format(a)} ${null !== (t = o.attributes.unit_of_measurement) && void 0 !== t ? t : "mm"}` : "",
        c = [r(s) ? i(wo.includes(s) ? s : "unmapped") : "", l].filter(Boolean).join(" · "),
        h = r(n) ? i(fo.includes(n) ? n : "unmapped") : "";
      return h || c ? K`
          <div class="ac-printer-card-hardware">
            ${this._renderHardwareItem("build_plate", h, n, fo)}
            ${this._renderHardwareItem("nozzle", c, s, wo)}
          </div>
        ` : X;
    }
    _renderHardwareItem(t, e, i, r) {
      if (!e) return X;
      const n = `${this._hardwareText(t)} · ${e}`,
        s = K`<span class="ac-hardware-fallback">${e}</span>`;
      return this._hardwareSelect(t) ? K`<button
          type="button"
          class="ac-hardware-select"
          data-kind=${t}
          aria-haspopup="dialog"
          aria-label=${`${this._hardwareText(`change_${t}`)} · ${e}`}
          title=${n}
          @click=${this._openHardwareSelect}
        >
          ${this._renderHardwareImage(i, r)} ${s}
        </button>` : K`<div title=${n}>
          ${this._renderHardwareImage(i, r, e)} ${s}
        </div>`;
    }
    _hardwareSelect(t) {
      const e = Ze(this.hass, ii(this.printerEntities, this.printerEntityIdPart, "select", `${t}_selection`));
      return e && this._hardwareOptions(t, e).includes(e.state) ? e : void 0;
    }
    _hardwareOptions(t, e) {
      const i = null == e ? void 0 : e.attributes.options,
        r = "nozzle" === t ? Object.keys(xo) : fo;
      return Array.isArray(i) ? r.filter(t => i.includes(t)) : [];
    }
    _renderHardwareDialog() {
      var t;
      const e = this._hardwareTarget,
        i = null !== (t = null == e ? void 0 : e.kind) && void 0 !== t ? t : "build_plate",
        r = e ? this._hardwareSelect(i) : void 0,
        n = !!r && r.entity_id === (null == e ? void 0 : e.entityId),
        s = this._hardwareOptions(i, r),
        o = s.map(t => {
          const [e, r] = "nozzle" === i ? xo[t] : [t],
            n = void 0 === r ? "" : `${new Intl.NumberFormat(this.language).format(r)} mm`;
          return K`
        <label>
          <input
            type="radio"
            name="hardware-option"
            .value=${t}
            .checked=${this._hardwareDraft === t}
          />
          ${this._renderHardwareImage(e, "nozzle" === i ? wo : fo)}
          <span>
            ${n ? K`<strong>${n}</strong>` : X}
            ${this._hardwareText(e)}
          </span>
        </label>
      `;
        });
      return K`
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
              ${o}
            </fieldset>
          </div>
          ${!n || this._hardwareError ? K`<p role="alert" class="ac-hardware-dialog-error">
                ${this._hardwareText(n ? `${i}_error` : "unavailable")}
              </p>` : X}
          <div class="ac-hardware-dialog-actions">
            <button
              type="button"
              ?disabled=${this._hardwareSaving}
              @click=${this._closeHardwareDialog}
            >
              ${ts("common.actions.cancel", this.language)}
            </button>
            <button
              type="submit"
              ?disabled=${!n || this._hardwareSaving || !s.includes(this._hardwareDraft) || this._hardwareDraft === r.state}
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
      if (!e.includes(t)) return X;
      const n = `/anycubic-cloud-hardware/${t}.png`,
        s = (/^\/local(?:\/[a-z0-9_-]+)+$/i.test(r) ? `${r}/${t}.png` : "") || n;
      return K`${Li(s, K`<img
        src=${s}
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
      return this.showSettingsButton || this.isPrinting ? K`
          <div
            class="ac-printer-card-infocontainer ${Ti(t)}"
            style=${zi(e)}
            ${sr(Object.assign({}, yo))}
          >
            <div
              class="ac-printer-card-settingssection ${Ti(t)}"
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
        ` : X;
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
      return this.hasMaterialRack ? K`
          <div
            class="ac-printer-card-infocontainer ${Ti(t)}"
            style=${zi(e)}
            ${sr(Object.assign({}, yo))}
          >
            <div class="ac-printer-card-mcbsection ${Ti(t)}">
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
        ` : X;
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
      return this.hasColorbox ? K`
          <div
            class="ac-printer-card-infocontainer ${Ti(t)}"
            style=${zi(e)}
            ${sr(Object.assign({}, yo))}
          >
            <div class="ac-printer-card-mcbsection ${Ti(t)}">
              <anycubic-printercard-multicolorbox_view
                .hass=${this.hass}
                .language=${this.language}
                .printerEntities=${this.printerEntities}
                .printerEntityIdPart=${this.printerEntityIdPart}
                .box_id=${0}
              ></anycubic-printercard-multicolorbox_view>
            </div>
          </div>
        ` : X;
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
      return this.hasSecondaryColorbox ? K`
          <div
            class="ac-printer-card-infocontainer ${Ti(t)}"
            style=${zi(e)}
            ${sr(Object.assign({}, yo))}
          >
            <div class="ac-printer-card-mcbsection ${Ti(t)}">
              <anycubic-printercard-multicolorbox_view
                .hass=${this.hass}
                .language=${this.language}
                .printerEntities=${this.printerEntities}
                .printerEntityIdPart=${this.printerEntityIdPart}
                .box_id=${1}
              ></anycubic-printercard-multicolorbox_view>
            </div>
          </div>
        ` : X;
    }
    _percentComplete() {
      return di(ai(this.hass, this.printerEntities, this.printerEntityIdPart, "job_progress", -1).state);
    }
    static get styles() {
      return u`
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
  n([ft(".ac-printer-card")], Eo.prototype, "_printerCardContainer", void 0), n([ft(".ac-hardware-dialog")], Eo.prototype, "_hardwareDialog", void 0), n([yt()], Eo.prototype, "_hardwareDraft", void 0), n([yt()], Eo.prototype, "_hardwareTarget", void 0), n([yt()], Eo.prototype, "_hardwareSaving", void 0), n([yt()], Eo.prototype, "_hardwareError", void 0), n([_t()], Eo.prototype, "hass", void 0), n([_t()], Eo.prototype, "language", void 0), n([_t({
    attribute: "monitored-stats"
  })], Eo.prototype, "monitoredStats", void 0), n([_t({
    attribute: !1
  })], Eo.prototype, "hardwareImagePath", void 0), n([_t({
    attribute: "selected-printer-id"
  })], Eo.prototype, "selectedPrinterID", void 0), n([_t({
    attribute: "selected-printer-device"
  })], Eo.prototype, "selectedPrinterDevice", void 0), n([_t({
    type: Boolean
  })], Eo.prototype, "round", void 0), n([_t({
    type: Boolean
  })], Eo.prototype, "use_24hr", void 0), n([_t({
    attribute: "show-settings-button",
    type: Boolean
  })], Eo.prototype, "showSettingsButton", void 0), n([_t({
    attribute: "always-show",
    type: Boolean
  })], Eo.prototype, "alwaysShow", void 0), n([_t({
    attribute: "temperature-unit",
    type: String
  })], Eo.prototype, "temperatureUnit", void 0), n([_t({
    attribute: "light-entity-id",
    type: String
  })], Eo.prototype, "lightEntityId", void 0), n([_t({
    attribute: "power-entity-id",
    type: String
  })], Eo.prototype, "powerEntityId", void 0), n([_t({
    attribute: "camera-entity-id",
    type: String
  })], Eo.prototype, "cameraEntityId", void 0), n([_t({
    type: Boolean
  })], Eo.prototype, "vertical", void 0), n([_t({
    attribute: "scale-factor"
  })], Eo.prototype, "scaleFactor", void 0), n([_t({
    attribute: "slot-colors"
  })], Eo.prototype, "slotColors", void 0), n([yt()], Eo.prototype, "_showVideo", void 0), n([yt()], Eo.prototype, "cameraEntityState", void 0), n([yt()], Eo.prototype, "isHidden", void 0), n([yt()], Eo.prototype, "isPrinting", void 0), n([yt()], Eo.prototype, "hiddenOverride", void 0), n([yt()], Eo.prototype, "hasColorbox", void 0), n([yt()], Eo.prototype, "hasSecondaryColorbox", void 0), n([yt()], Eo.prototype, "hasMaterialRack", void 0), n([yt()], Eo.prototype, "lightIsOn", void 0), n([yt()], Eo.prototype, "statusColor", void 0), n([yt()], Eo.prototype, "printerEntities", void 0), n([yt()], Eo.prototype, "printerEntityIdPart", void 0), n([yt()], Eo.prototype, "progressPercent", void 0), n([yt()], Eo.prototype, "_buttonPrintSettings", void 0), n([yt()], Eo.prototype, "_togglingLight", void 0), n([yt()], Eo.prototype, "_togglingPower", void 0), Eo = n([Ei("anycubic-printercard-card")], Eo);
  let So = class extends pt {
    constructor() {
      super(...arguments), this._toggle_item = () => {
        this.toggle(this.item);
      }, this._reorder_item = t => {
        this._isActive && this.reorder(this.item, t.currentTarget.direction);
      };
    }
    willUpdate(t) {
      super.willUpdate(t), (t.has("selectedItems") || t.has("item")) && (this._isActive = this.selectedItems.includes(this.item));
    }
    update(t) {
      super.update(t), (t.has("_isActive") || t.has("selectedItems") || t.has("unusedItems") || t.has("item")) && (this.style.top = String(this._isActive ? 56 * this.selectedItems.indexOf(this.item) : 56 * (this.selectedItems.length + this.unusedItems.indexOf(this.item))) + "px");
    }
    render() {
      const t = {
        "ac-ui-deselected": !this._isActive
      };
      return K`
      <button class="ac-ui-msr-select" @click=${this._toggle_item}>
        ${this._isActive ? K`<ha-svg-icon .path=${"M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"}></ha-svg-icon>` : X}
      </button>
      <p class="ac-ui-msr-itemtext ${Ti(t)}">
        ${this.item}
      </p>
      <div>
        <button
          class="ac-ui-msr-position"
          .direction=${1}
          @click=${this._reorder_item}
        >
          <ha-svg-icon .path=${Si}></ha-svg-icon>
        </button>
        <button
          class="ac-ui-msr-position"
          .direction=${-1}
          @click=${this._reorder_item}
        >
          <ha-svg-icon .path=${"M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z"}></ha-svg-icon>
        </button>
      </div>
    `;
    }
    static get styles() {
      return u`
      :host {
        box-sizing: border-box;
        width: 100%;
        position: absolute;
        top: 0px;
        left: 0px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .ac-ui-msr-itemtext {
        flex-grow: 1;
        font-size: 16px;
        font-weight: bold;
        line-height: 24px;
      }

      .ac-ui-msr-select {
        box-sizing: border-box;
        width: 24px;
        height: 24px;
        border-radius: 8px;
        background-color: rgba(0, 0, 0, 0.1);
        outline: none;
        border: none;
        margin-right: 16px;
        padding: 0px;
        display: flex;
        justify-content: center;
        align-items: center;
        color: var(--primary-text-color);
        cursor: pointer;
      }

      .ac-ui-msr-position {
        box-sizing: border-box;
        width: 24px;
        height: 24px;
        border-radius: 8px;
        background-color: transparent;
        outline: none;
        border: none;
        margin-left: 16px;
        color: var(--primary-text-color);
        cursor: pointer;
      }
    `;
    }
  };
  n([_t()], So.prototype, "item", void 0), n([_t({
    attribute: "selected-items"
  })], So.prototype, "selectedItems", void 0), n([_t({
    attribute: "unused-items"
  })], So.prototype, "unusedItems", void 0), n([_t()], So.prototype, "reorder", void 0), n([_t()], So.prototype, "toggle", void 0), n([yt()], So.prototype, "_isActive", void 0), So = n([Ei("anycubic-ui-multi-select-reorder-item")], So);
  let $o = class extends pt {
    constructor() {
      super(...arguments), this._reorder = (t, e) => {
        const i = this._selectedItems.indexOf(t),
          r = i + e;
        if (r < 0 || r > this._selectedItems.length - 1) return;
        const n = this._selectedItems.slice(0),
          s = n[r];
        n[r] = t, n[i] = s, this._setSelectedItems(n);
      }, this._toggle = t => {
        if (this._selectedItems.includes(t)) {
          const e = this._selectedItems.indexOf(t);
          this._setSelectedItems([...this._selectedItems.slice(0, e), ...this._selectedItems.slice(e + 1)]), this._unusedItems = [t, ...this._unusedItems];
        } else {
          const e = this._unusedItems.indexOf(t);
          this._unusedItems = [...this._unusedItems.slice(0, e), ...this._unusedItems.slice(e + 1)], this._setSelectedItems([...this._selectedItems, t]);
        }
      };
    }
    async firstUpdated() {
      this._allOptions = Object.values(this.availableOptions), this._setSelectedItems([...this.initialItems].filter(t => this._allOptions.includes(t))), this._unusedItems = this._allOptions.filter(t => !this.initialItems.includes(t)), this.requestUpdate();
    }
    willUpdate(t) {
      super.willUpdate(t);
    }
    render() {
      const t = {
        height: this._allOptions ? String(56 * this._allOptions.length) + "px" : "0px"
      };
      return this._allOptions ? K`
          <div style=${zi(t)}>
            ${ss(this._allOptions, (t, e) => K`
                <anycubic-ui-multi-select-reorder-item
                  .item=${t}
                  .selectedItems=${this._selectedItems}
                  .unusedItems=${this._unusedItems}
                  .reorder=${this._reorder}
                  .toggle=${this._toggle}
                ></anycubic-ui-multi-select-reorder-item>
              `)}
          </div>
        ` : X;
    }
    _setSelectedItems(t) {
      this._selectedItems = t, this.onChange(this._selectedItems);
    }
    static get styles() {
      return u`
      :host {
        box-sizing: border-box;
        width: 100%;
        display: flex;
        flex-direction: column;
        position: relative;
      }
    `;
    }
  };
  n([_t({
    attribute: "available-options"
  })], $o.prototype, "availableOptions", void 0), n([_t({
    attribute: "initial-items"
  })], $o.prototype, "initialItems", void 0), n([_t({
    attribute: "on-change"
  })], $o.prototype, "onChange", void 0), n([yt()], $o.prototype, "_allOptions", void 0), n([yt()], $o.prototype, "_selectedItems", void 0), n([yt()], $o.prototype, "_unusedItems", void 0), $o = n([Ei("anycubic-ui-multi-select-reorder")], $o);
  const Co = vi();
  let Ao = class extends pt {
    constructor() {
      super(...arguments), this.configPage = "main", this.availableStats = {}, this.formSchemaMain = [], this.formSchemaColours = [], this.hasColorbox = !1, this.isLCD = !1, this._handlePageSelected = t => {
        const e = t.detail.item.getAttribute("page-name");
        e !== this.configPage && (this.configPage = e);
      }, this._selectedStatsChanged = t => {
        this.cardConfig.monitoredStats = t, this._configChanged(this.cardConfig);
      }, this._formValueChanged = t => {
        this.cardConfig = t.detail.value, this._configChanged(this.cardConfig);
      }, this._computeLabel = t => {
        switch (t.name) {
          case "printer_id":
          default:
            return this._labelPrinter_id;
          case "vertical":
            return this._labelVertical;
          case "round":
            return this._labelRound;
          case "use_24hr":
            return this._labelUse_24hr;
          case "showSettingsButton":
            return this._labelShowSettingsButton;
          case "alwaysShow":
            return this._labelAlwaysShow;
          case "temperatureUnit":
            return this._labelTemperatureUnit;
          case "lightEntityId":
            return this._labelLightEntityId;
          case "powerEntityId":
            return this._labelPowerEntityId;
          case "cameraEntityId":
            return this._labelCameraEntityId;
          case "scaleFactor":
            return this._labelScaleFactor;
          case "slotColors":
            return this._labelSlotColors;
        }
      };
    }
    willUpdate(t) {
      var e, i, r;
      super.willUpdate(t), t.has("language") && (this._tabMain = ts("card.configure.tabs.main", this.language), this._tabStats = ts("card.configure.tabs.stats", this.language), this._tabColours = ts("card.configure.tabs.colours", this.language), this._labelPrinter_id = ts("card.configure.labels.printer_id", this.language), this._labelVertical = ts("card.configure.labels.vertical", this.language), this._labelRound = ts("card.configure.labels.round", this.language), this._labelUse_24hr = ts("card.configure.labels.use_24hr", this.language), this._labelShowSettingsButton = ts("card.configure.labels.show_settings_button", this.language), this._labelAlwaysShow = ts("card.configure.labels.always_show", this.language), this._labelTemperatureUnit = ts("card.configure.labels.temperature_unit", this.language), this._labelLightEntityId = ts("card.configure.labels.light_entity_id", this.language), this._labelPowerEntityId = ts("card.configure.labels.power_entity_id", this.language), this._labelCameraEntityId = ts("card.configure.labels.camera_entity_id", this.language), this._labelScaleFactor = ts("card.configure.labels.scale_factor", this.language), this._labelSlotColors = ts("card.configure.labels.slot_colors", this.language)), (t.has("hass") || t.has("cardConfig")) && (this.printerEntities = ti(this.hass, this.cardConfig.printer_id), this.printerEntityIdPart = ri(this.printerEntities), this.isLCD = (e = this.hass, i = this.printerEntities, r = this.printerEntityIdPart, "Resin" === ai(e, i, r, "current_status").attributes.material_type), this.hasColorbox = "active" === ai(this.hass, this.printerEntities, this.printerEntityIdPart, "ace_spools", "inactive").state, this.availableStats = Object.assign(Object.assign({}, Ie), He), this.isLCD ? this.availableStats = Object.assign(Object.assign({}, this.availableStats), Be) : this.availableStats = Object.assign(Object.assign({}, this.availableStats), De), this.hasColorbox && (this.availableStats = Object.assign(Object.assign({}, this.availableStats), Fe))), (t.has("printers") || t.has("language")) && (this.formSchemaMain = this._computeSchemaMain(), this.formSchemaColours = this._computeSchemaColours());
    }
    render() {
      return K`
      <div class="ac-printer-card-configure-cont">
        ${this._renderMenu()} ${this._renderConfMain()}
        ${this._renderConfColours()} ${this._renderConfStats()}
      </div>
    `;
    }
    _renderConfMain() {
      return "main" === this.configPage ? K`
          <div class="ac-printer-card-configure-conf">
            <ha-form
              .hass=${this.hass}
              .data=${this.cardConfig}
              .schema=${this.formSchemaMain}
              .computeLabel=${this._computeLabel}
              @value-changed=${this._formValueChanged}
            ></ha-form>
          </div>
        ` : X;
    }
    _renderConfStats() {
      return "stats" === this.configPage ? K`
          <div class="ac-printer-card-configure-conf">
            <p class="ac-cconf-label">Choose Monitored Stats</p>
            <anycubic-ui-multi-select-reorder
              .availableOptions=${this.availableStats}
              .initialItems=${this.cardConfig.monitoredStats}
              .onChange=${this._selectedStatsChanged}
            ></anycubic-ui-multi-select-reorder>
          </div>
        ` : X;
    }
    _renderConfColours() {
      return "colours" === this.configPage ? K`
          <div class="ac-printer-card-configure-conf">
            <ha-form
              .hass=${this.hass}
              .data=${this.cardConfig}
              .schema=${this.formSchemaColours}
              .computeLabel=${this._computeLabel}
              @value-changed=${this._formValueChanged}
            ></ha-form>
          </div>
        ` : X;
    }
    _renderMenu() {
      return K`
      <div class="header">
        <ha-tabs
          scrollable
          attr-for-selected="page-name"
          .selected=${this.configPage}
          @iron-activate=${this._handlePageSelected}
        >
          <paper-tab page-name="main">${this._tabMain}</paper-tab>
          <paper-tab page-name="stats">${this._tabStats}</paper-tab>
          ${this.hasColorbox ? K`<paper-tab page-name="colours">
                ${this._tabColours}
              </paper-tab>` : X}
        </ha-tabs>
      </div>
    `;
    }
    _configChanged(t) {
      const e = Object.keys(t).filter(e => t[e] !== Co[e]).reduce((e, i) => (e[i] = t[i], e), {});
      ke(this, "config-changed", {
        config: e
      });
    }
    _computeSchemaMain() {
      if (!this.printers) return [];
      return [{
        name: "printer_id",
        selector: {
          select: {
            options: Object.keys(this.printers).map((t, e) => ({
              value: t,
              label: this.printers[t].name
            })),
            mode: "dropdown",
            multiple: !1
          }
        }
      }, {
        name: "vertical",
        selector: {
          boolean: {}
        }
      }, {
        name: "round",
        selector: {
          boolean: {}
        }
      }, {
        name: "use_24hr",
        selector: {
          boolean: {}
        }
      }, {
        name: "temperatureUnit",
        selector: {
          select: {
            options: [{
              value: Me.C,
              label: `°${Me.C}`
            }, {
              value: Me.F,
              label: `°${Me.F}`
            }],
            mode: "list",
            multiple: !1
          }
        }
      }, {
        name: "alwaysShow",
        selector: {
          boolean: {}
        }
      }, {
        name: "showSettingsButton",
        selector: {
          boolean: {}
        }
      }, {
        name: "scaleFactor",
        selector: {
          select: {
            options: [{
              value: 1,
              label: "1"
            }, {
              value: .75,
              label: "0.75"
            }, {
              value: .5,
              label: "0.5"
            }],
            mode: "list",
            multiple: !1
          }
        }
      }, {
        name: "lightEntityId",
        selector: {
          entity: {
            domain: Ue
          }
        }
      }, {
        name: "powerEntityId",
        selector: {
          entity: {
            domain: Re
          }
        }
      }, {
        name: "cameraEntityId",
        selector: {
          entity: {
            domain: je
          }
        }
      }];
    }
    _computeSchemaColours() {
      return this.printers ? [{
        name: "slotColors",
        selector: {
          text: {
            multiple: !0
          }
        }
      }] : [];
    }
    static get styles() {
      return u`
      :host {
        display: block;
      }

      .header {
        color: var(--primary-text-color);
      }

      ha-tabs {
        margin-left: max(env(safe-area-inset-left), 24px);
        margin-right: max(env(safe-area-inset-right), 24px);
        --paper-tabs-selection-bar-color: var(--primary-color);
        text-transform: uppercase;
      }

      .ac-printer-card-configure-conf {
        margin-top: 10px;
      }

      .ac-cconf-label {
        margin-bottom: 4px;
        font-weight: bold;
        font-size: 14px;
      }
    `;
    }
  };
  n([_t()], Ao.prototype, "hass", void 0), n([_t()], Ao.prototype, "language", void 0), n([_t({
    attribute: "card-config"
  })], Ao.prototype, "cardConfig", void 0), n([_t()], Ao.prototype, "printers", void 0), n([yt()], Ao.prototype, "configPage", void 0), n([yt()], Ao.prototype, "availableStats", void 0), n([yt()], Ao.prototype, "formSchemaMain", void 0), n([yt()], Ao.prototype, "formSchemaColours", void 0), n([yt()], Ao.prototype, "printerEntities", void 0), n([yt()], Ao.prototype, "printerEntityIdPart", void 0), n([yt()], Ao.prototype, "hasColorbox", void 0), n([yt()], Ao.prototype, "isLCD", void 0), n([yt()], Ao.prototype, "_tabMain", void 0), n([yt()], Ao.prototype, "_tabStats", void 0), n([yt()], Ao.prototype, "_tabColours", void 0), n([yt()], Ao.prototype, "_labelPrinter_id", void 0), n([yt()], Ao.prototype, "_labelVertical", void 0), n([yt()], Ao.prototype, "_labelRound", void 0), n([yt()], Ao.prototype, "_labelUse_24hr", void 0), n([yt()], Ao.prototype, "_labelShowSettingsButton", void 0), n([yt()], Ao.prototype, "_labelAlwaysShow", void 0), n([yt()], Ao.prototype, "_labelTemperatureUnit", void 0), n([yt()], Ao.prototype, "_labelLightEntityId", void 0), n([yt()], Ao.prototype, "_labelPowerEntityId", void 0), n([yt()], Ao.prototype, "_labelCameraEntityId", void 0), n([yt()], Ao.prototype, "_labelScaleFactor", void 0), n([yt()], Ao.prototype, "_labelSlotColors", void 0), Ao = n([Ei("anycubic-printercard-configure")], Ao), window.console.info("%c ANYCUBIC-CARD %c v0.5.7-beta.6 ", "color: orange; font-weight: bold; background: black", "color: white; font-weight: bold; background: dimgray");
  const Po = vi();
  t.AnycubicPrintercardEditor = class extends pt {
    constructor() {
      super(...arguments), this.config = {};
    }
    async firstUpdated() {
      this.printers = Je(this.hass);
    }
    willUpdate(t) {
      super.willUpdate(t), t.has("hass") && this.hass.language !== this.language && (this.language = this.hass.language), t.has("config") && (this.config.vertical = fi(this.config.vertical, Po.vertical), this.config.round = fi(this.config.round, Po.round), this.config.use_24hr = fi(this.config.use_24hr, Po.use_24hr), this.config.alwaysShow = fi(this.config.alwaysShow, Po.alwaysShow), this.config.showSettingsButton = fi(this.config.showSettingsButton, Po.showSettingsButton), this.config.temperatureUnit = fi(this.config.temperatureUnit, Po.temperatureUnit), this.config.monitoredStats = fi(this.config.monitoredStats, Po.monitoredStats), this.config.slotColors = fi(this.config.slotColors, Po.slotColors), this.config.scaleFactor = fi(this.config.scaleFactor, Po.scaleFactor));
    }
    setConfig(t) {
      this.config = t;
    }
    render() {
      return K`
      <anycubic-printercard-configure
        .hass=${this.hass}
        .language=${this.language}
        .printers=${this.printers}
        .cardConfig=${this.config}
      ></anycubic-printercard-configure>
    `;
    }
  }, n([_t()], t.AnycubicPrintercardEditor.prototype, "hass", void 0), n([_t()], t.AnycubicPrintercardEditor.prototype, "config", void 0), n([yt()], t.AnycubicPrintercardEditor.prototype, "printers", void 0), n([yt()], t.AnycubicPrintercardEditor.prototype, "language", void 0), t.AnycubicPrintercardEditor = n([Ei("anycubic-card-editor")], t.AnycubicPrintercardEditor), t.AnycubicCard = class extends pt {
    constructor() {
      super(...arguments), this.config = {};
    }
    async firstUpdated() {
      this.printers = Je(this.hass), this.requestUpdate();
    }
    willUpdate(t) {
      var e, i;
      super.willUpdate(t), t.has("hass") && this.hass.language !== this.language && (this.language = this.hass.language), (t.has("config") || t.has("printers")) && (this.vertical = fi(this.config.vertical, Po.vertical), this.round = fi(this.config.round, Po.round), this.use_24hr = fi(this.config.use_24hr, Po.use_24hr), this.alwaysShow = fi(this.config.alwaysShow, Po.alwaysShow), this.showSettingsButton = fi(this.config.showSettingsButton, Po.showSettingsButton), this.temperatureUnit = fi(this.config.temperatureUnit, Po.temperatureUnit), this.lightEntityId = this.config.lightEntityId, this.powerEntityId = this.config.powerEntityId, this.cameraEntityId = this.config.cameraEntityId, this.scaleFactor = this.config.scaleFactor, this.slotColors = this.config.slotColors, this.monitoredStats = this.config.monitoredStats, this.config.printer_id && this.printers && (this.selectedPrinterID = this.config.printer_id, this.selectedPrinterDevice = (e = this.printers, i = this.config.printer_id, e && i ? e[i] : void 0)));
    }
    setConfig(t) {
      this.config = t;
    }
    render() {
      return K`
      <anycubic-printercard-card
        .hass=${this.hass}
        .language=${this.language}
        .monitoredStats=${this.config.monitoredStats}
        .selectedPrinterID=${this.selectedPrinterID}
        .selectedPrinterDevice=${this.selectedPrinterDevice}
        .vertical=${this.vertical}
        .round=${this.round}
        .use_24hr=${this.use_24hr}
        .showSettingsButton=${this.showSettingsButton}
        .alwaysShow=${this.alwaysShow}
        .temperatureUnit=${this.temperatureUnit}
        .lightEntityId=${this.lightEntityId}
        .powerEntityId=${this.powerEntityId}
        .cameraEntityId=${this.cameraEntityId}
        .hardwareImagePath=${this.config.hardwareImagePath}
        .scaleFactor=${this.scaleFactor}
        .slotColors=${this.slotColors}
      ></anycubic-printercard-card>
    `;
    }
    getCardSize() {
      return 2;
    }
    static getConfigElement() {
      return document.createElement("anycubic-card-editor");
    }
    static getStubConfig(t, e, i) {
      return {
        printer_id: Object.keys(Je(t))[0]
      };
    }
  }, n([_t()], t.AnycubicCard.prototype, "hass", void 0), n([_t()], t.AnycubicCard.prototype, "config", void 0), n([yt()], t.AnycubicCard.prototype, "printers", void 0), n([yt()], t.AnycubicCard.prototype, "language", void 0), n([yt()], t.AnycubicCard.prototype, "selectedPrinterID", void 0), n([yt()], t.AnycubicCard.prototype, "selectedPrinterDevice", void 0), n([yt()], t.AnycubicCard.prototype, "vertical", void 0), n([yt()], t.AnycubicCard.prototype, "round", void 0), n([yt()], t.AnycubicCard.prototype, "use_24hr", void 0), n([yt()], t.AnycubicCard.prototype, "showSettingsButton", void 0), n([yt()], t.AnycubicCard.prototype, "alwaysShow", void 0), n([yt()], t.AnycubicCard.prototype, "temperatureUnit", void 0), n([yt()], t.AnycubicCard.prototype, "lightEntityId", void 0), n([yt()], t.AnycubicCard.prototype, "powerEntityId", void 0), n([yt()], t.AnycubicCard.prototype, "cameraEntityId", void 0), n([yt()], t.AnycubicCard.prototype, "scaleFactor", void 0), n([yt()], t.AnycubicCard.prototype, "slotColors", void 0), n([yt()], t.AnycubicCard.prototype, "monitoredStats", void 0), t.AnycubicCard = n([Ei("anycubic-card")], t.AnycubicCard);
  const To = window;
  To.customCards = To.customCards || [], To.customCards.push({
    type: "anycubic-card",
    name: "Anycubic Cloud Card",
    preview: !0,
    description: "Printer status, ACE controls and camera view for Anycubic Cloud."
  }), Object.defineProperty(t, "__esModule", {
    value: !0
  });
}({});
