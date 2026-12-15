// Notification History card: the notifications recorded by the notification_history
// integration, with their image, link and buttons. Data comes from the integration's
// WebSocket commands (notification_history/list and /subscribe), not from an entity.

const CARD_VERSION = "0.10.0";

const I18N = {
  en: {
    empty: "No notifications.",
    not_loaded: "The Notification History integration is not set up.",
    more: "Show more",
    search: "Search notifications",
    all_targets: "All targets",
    all_channels: "All channels",
    all_statuses: "All statuses",
    today: "Today",
    yesterday: "Yesterday",
    open: "Open",
    clip: "Watch clip",
    play: "Play",
    camera: "Camera now",
    run_confirm: (t) => `Run “${t}”?`,
    run_ok: (t) => `“${t}” sent`,
    run_ko: (e) => `Failed: ${e}`,
    now: "just now",
    min: (n) => `${n} min ago`,
    hour: (n) => `${n} h ago`,
    day: (n) => `${n} d ago`,
    status: { sent: "Sent", replaced: "Replaced", removed: "Removed by HA", cleared: "Dismissed", action: (t) => `Button: ${t}`, tapped: "Button tapped" },
    persistent: "Persistent notification",
    delete: "Delete",
    pin: "Pin (keep forever)",
    unpin: "Unpin",
    restore: "Restore",
    deleted: "Deleted",
    deleted_ok: "Notification deleted",
    undo: "Undo",
    clear_visible: "Clear visible",
    clear_confirm: (n) => `Delete ${n} visible notification${n === 1 ? "" : "s"}?`,
    cleared_ok: (n) => `${n} notification${n === 1 ? "" : "s"} deleted`,
    show_deleted: "Show deleted",
    hide_deleted: "Hide deleted",
    show_removed: "Show removed",
    hide_removed: "Hide removed",
    show_all: "Show all users",
    only_mine: "Only mine",
    replaced_by: "Show the notification that replaced this one",
    replacement_missing: "The replacing notification is not in the current list.",
    stack_show: (n) => `${n} earlier version${n === 1 ? "" : "s"}`,
    stack_hide: "Hide earlier versions",
    f_title: "Title",
    f_limit: "Notifications shown before “Show more”",
    f_max_height: "Maximum height (px, empty: no limit, then scroll)",
    f_targets: "Targets (empty: all)",
    f_show_target: "Show the target name",
    f_channels: "Android channels (empty: all)",
    f_channels_mode: "Android channels: show",
    f_show_channel: "Show the Android channel",
    f_groups: "Groups (data.group, empty: all)",
    f_groups_mode: "Groups: show",
    mode_include: "Only these",
    mode_exclude: "All except these",
    f_show_group: "Show the group",
    f_frigate: "“Watch clip” button for Frigate snapshots",
    f_delete: "Delete button (the notification stays in the history, see “Show deleted”)",
    f_pin: "Pin button (pinned notifications are never folded into a stack or purged)",
    f_show_deleted: "Show deleted notifications by default",
    f_show_removed: "Show notifications removed by Home Assistant by default",
    f_show_all: "Admins: show notifications for all users by default",
  },
  fr: {
    empty: "Aucune notification.",
    not_loaded: "L'intégration Notification History n'est pas configurée.",
    more: "Voir plus",
    search: "Rechercher dans les notifications",
    all_targets: "Toutes les cibles",
    all_channels: "Tous les canaux",
    all_statuses: "Tous les statuts",
    today: "Aujourd'hui",
    yesterday: "Hier",
    open: "Ouvrir",
    clip: "Voir le clip",
    play: "Écouter",
    camera: "Caméra maintenant",
    run_confirm: (t) => `Lancer « ${t} » ?`,
    run_ok: (t) => `« ${t} » envoyé`,
    run_ko: (e) => `Échec : ${e}`,
    now: "à l'instant",
    min: (n) => `il y a ${n} min`,
    hour: (n) => `il y a ${n} h`,
    day: (n) => `il y a ${n} j`,
    status: { sent: "Envoyée", replaced: "Remplacée", removed: "Retirée par HA", cleared: "Effacée", action: (t) => `Bouton : ${t}`, tapped: "Bouton appuyé" },
    persistent: "Notification persistante",
    delete: "Supprimer",
    pin: "Épingler (garder pour toujours)",
    unpin: "Détacher",
    restore: "Restaurer",
    deleted: "Supprimée",
    deleted_ok: "Notification supprimée",
    undo: "Annuler",
    clear_visible: "Effacer les visibles",
    clear_confirm: (n) => `Supprimer ${n} notification${n > 1 ? "s" : ""} visible${n > 1 ? "s" : ""} ?`,
    cleared_ok: (n) => `${n} notification${n > 1 ? "s" : ""} supprimée${n > 1 ? "s" : ""}`,
    show_deleted: "Afficher les supprimées",
    hide_deleted: "Masquer les supprimées",
    show_removed: "Afficher les retirées",
    hide_removed: "Masquer les retirées",
    show_all: "Tous les utilisateurs",
    only_mine: "Seulement les miennes",
    replaced_by: "Afficher la notification qui a remplacé celle-ci",
    replacement_missing: "La notification qui l'a remplacée n'est pas dans la liste actuelle.",
    stack_show: (n) => `${n} version${n > 1 ? "s" : ""} précédente${n > 1 ? "s" : ""}`,
    stack_hide: "Masquer les versions précédentes",
    f_title: "Titre",
    f_limit: "Notifications affichées avant « Voir plus »",
    f_max_height: "Hauteur maximale (px, vide : sans limite, puis défilement)",
    f_targets: "Cibles (vide : toutes)",
    f_show_target: "Afficher le nom de la cible",
    f_channels: "Canaux Android (vide : tous)",
    f_channels_mode: "Canaux Android : afficher",
    f_show_channel: "Afficher le canal Android",
    f_groups: "Groupes (data.group, vide : tous)",
    f_groups_mode: "Groupes : afficher",
    mode_include: "Seulement ceux-ci",
    mode_exclude: "Tous sauf ceux-ci",
    f_show_group: "Afficher le groupe",
    f_frigate: "Bouton « Voir le clip » pour les images Frigate",
    f_delete: "Bouton Supprimer (la notification reste dans l'historique, voir « Afficher les supprimées »)",
    f_pin: "Bouton Épingler (les notifications épinglées ne sont jamais repliées dans une pile ni purgées)",
    f_show_deleted: "Afficher les notifications supprimées par défaut",
    f_show_removed: "Afficher les notifications retirées par Home Assistant par défaut",
    f_show_all: "Admins : afficher les notifications de tous les utilisateurs par défaut",
  },
};

const FRIGATE_RE = /\/api\/frigate\/(?:[^/]+\/)?notifications\/([^/]+)\/(?:thumbnail|snapshot)\.(?:jpg|png|webp)/;

// Paths of this Home Assistant that a notification can point to.
// Public: loaded as they are. Signed: they need a login, so the card asks Home Assistant for a
// short-lived signed URL (auth/sign_path) rather than requesting them without credentials, which
// would fail and count as a failed login (and can get the IP banned). Any other /api/ or /auth/
// path is dropped: the card never requests or signs arbitrary API endpoints.
// The Frigate notification proxy is public on purpose (phones load it without a login).
const PUBLIC_RE = /^\/(?:local\/|api\/frigate\/(?:[^/]+\/)?notifications\/)/;
const SIGNED_PATHS = [
  "/media/",
  "/api/camera_proxy/",
  "/api/image_proxy/",
  "/api/image/serve/",
  "/api/media_player_proxy/",
  "/api/frigate/",
];
const BLOCKED_PATHS = ["/api/", "/auth/"];
const SIGN_EXPIRES = 3600; // seconds
const SIGN_RENEW = 600; // renew a signed URL when it has less than this left
const IMAGE_RE = /\.(jpe?g|png|gif|webp|bmp|svg)$/i;
const VIDEO_RE = /\.(mp4|webm|mov)$/i;
const AUDIO_RE = /\.(mp3|m4a|wav|aac)$/i;
const CAMERA_RE = /^camera\.[a-z0-9_]+$/;

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

class NotificationHistoryCard extends HTMLElement {
  static getConfigForm() {
    // Labels follow the language of the user editing the card.
    const t = (k) => (I18N[(document.querySelector("home-assistant")?.hass?.locale?.language || "en").slice(0, 2)] || I18N.en)[k];
    const modes = ["include", "exclude"].map((value) => ({ value, label: t(`mode_${value}`) }));
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        { name: "limit", selector: { number: { min: 1, max: 200, mode: "box" } } },
        { name: "max_height", selector: { number: { min: 100, max: 3000, step: 10, mode: "box", unit_of_measurement: "px" } } },
        { name: "targets", selector: { text: { multiple: true } } },
        { name: "show_target", selector: { boolean: {} } },
        { name: "channels", selector: { text: { multiple: true } } },
        { name: "channels_mode", selector: { select: { mode: "dropdown", options: modes } } },
        { name: "show_channel", selector: { boolean: {} } },
        { name: "groups", selector: { text: { multiple: true } } },
        { name: "groups_mode", selector: { select: { mode: "dropdown", options: modes } } },
        { name: "show_group", selector: { boolean: {} } },
        { name: "frigate", selector: { boolean: {} } },
        { name: "delete", selector: { boolean: {} } },
        { name: "pin", selector: { boolean: {} } },
        { name: "show_deleted", selector: { boolean: {} } },
        { name: "show_removed", selector: { boolean: {} } },
        { name: "show_all", selector: { boolean: {} } },
      ],
      computeLabel: (s) => t(`f_${s.name}`),
    };
  }

  static getStubConfig() {
    return { limit: 15 };
  }

  setConfig(config) {
    this._config = { limit: 15, show_target: true, frigate: true, delete: true, pin: true, ...config };
    this._showDeleted = !!this._config.show_deleted; // switched from the card, not saved
    this._showRemoved = !!this._config.show_removed; // switched from the card, not saved
    this._showAll = !!this._config.show_all; // admins only; switched from the card, not saved
    this._expanded = new Set(); // stack parents whose earlier versions are shown
    this._search = ""; // runtime search, not saved
    this._targetFilter = "";
    this._channelFilter = "";
    this._statusFilter = "";
    this._items = null;
    this._more = false;
    this._list = null; // the shell (title, styles) depends on the config: built again
    this._error = null;
    this._signed = this._signed || new Map(); // path -> { url, until } or { pending: true }
    this._prefsApplied = false;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    if (this._hass) {
      this._applyPrefs();
      this._resubscribe();
    }
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first) {
      this._applyPrefs();
      this._loadOptions();
    }
    if (first || hass.connection !== this._conn) this._resubscribe();
  }

  connectedCallback() {
    if (this._hass && !this._unsub) this._resubscribe();
    // Refresh relative dates once a minute.
    this._timer = setInterval(() => this._dates(), 60000);
  }

  disconnectedCallback() {
    clearInterval(this._timer);
    clearTimeout(this._searchTimer);
    this._unsubscribe();
  }

  getCardSize() {
    return 6;
  }

  // Sections view: the height follows the content by default; when the card is given a
  // fixed number of rows, the list scrolls inside it.
  getGridOptions() {
    return { columns: 12, min_columns: 4, rows: "auto", min_rows: 2 };
  }

  // max_height: a number of pixels, or a CSS length ("60vh", "30em"). Anything else is ignored.
  _maxHeight() {
    const v = this._config.max_height;
    if (typeof v === "number" && v > 0) return `${v}px`;
    if (typeof v !== "string") return "";
    const m = v.trim().match(/^(\d+(?:\.\d+)?)\s*(px|vh|dvh|svh|lvh|em|rem)?$/);
    return m && Number(m[1]) > 0 ? `${m[1]}${m[2] || "px"}` : "";
  }

  get _t() {
    return I18N[(this._hass?.locale?.language || "en").slice(0, 2)] || I18N.en;
  }

  // Header toggles are remembered per Home Assistant user in this browser (card config
  // still provides the default for a user who has never toggled them).
  _prefKey(name) {
    return `notification_history.${this._hass?.user?.id || "default"}.${name}`;
  }

  _readPref(name) {
    try {
      const v = localStorage.getItem(this._prefKey(name));
      return v === null ? null : v === "1";
    } catch (e) {
      return null;
    }
  }

  _writePref(name, value) {
    try {
      localStorage.setItem(this._prefKey(name), value ? "1" : "0");
    } catch (e) {
      // storage unavailable: the preference just isn't remembered
    }
  }

  _applyPrefs() {
    if (this._prefsApplied || !this._hass?.user) return;
    this._prefsApplied = true;
    for (const [name, prop] of [["show_deleted", "_showDeleted"], ["show_removed", "_showRemoved"], ["show_all", "_showAll"]]) {
      const v = this._readPref(name);
      if (v !== null) this[prop] = v;
    }
  }

  _filters() {
    const f = {};
    if (Array.isArray(this._config.targets) && this._config.targets.length) f.targets = this._config.targets;
    if (Array.isArray(this._config.devices) && this._config.devices.length) f.devices = this._config.devices;
    // channels_mode / groups_mode: "include" (default, only these) or "exclude" (all except these).
    for (const k of ["channels", "groups"]) {
      const list = this._config[k];
      if (Array.isArray(list) && list.length) f[this._config[`${k}_mode`] === "exclude" ? `exclude_${k}` : k] = list;
    }
    if (this._targetFilter) f.targets = [this._targetFilter];
    if (this._channelFilter) f.channels = [this._channelFilter];
    if (this._statusFilter) f.statuses = [this._statusFilter];
    if (this._search) f.search = this._search;
    // Admins default to their own notifications; the card toggle switches to everyone's.
    if (this._hass?.user?.is_admin && !this._showAll) f.only_mine = true;
    return f;
  }

  // The list is paged and subscribes to updates: a filter must be applied on the server for
  // "Show more" and the count to be right. "Removed by HA" is only filtered from the list; the
  // subscription still sends the update so the card can take a newly removed notification out.
  _listFilters() {
    const f = this._filters();
    if (!this._showRemoved && this._statusFilter !== "removed") f.exclude_statuses = ["removed"];
    return f;
  }

  _unsubscribe() {
    if (this._unsub) {
      this._unsub.then((u) => u()).catch(() => {});
      this._unsub = null;
    }
  }

  _resubscribe() {
    if (!this._config || !this._hass) return;
    this._unsubscribe();
    this._conn = this._hass.connection;
    this._load();
    this._unsub = this._hass.connection.subscribeMessage((ev) => this._onEvent(ev), {
      type: "notification_history/subscribe",
      ...this._filters(),
    });
    this._unsub.catch((e) => {
      this._error = e;
      this._render();
    });
  }

  // Targets and channels for the filter dropdowns (same commands as the card editor).
  async _loadOptions() {
    if (this._optionsLoaded || !this._hass) return;
    this._optionsLoaded = true;
    try {
      const [t, c] = await Promise.all([
        this._hass.callWS({ type: "notification_history/targets" }),
        this._hass.callWS({ type: "notification_history/channels" }),
      ]);
      this._targetOptions = t.targets || [];
      this._channelOptions = c.channels || [];
      this._fillSelects();
    } catch (e) {
      this._optionsLoaded = false;
    }
  }

  _fillSelects() {
    if (!this._list) return;
    const t = this._t;
    const set = (sel, current, options) => {
      if (!sel) return;
      sel.innerHTML = options
        .map(([v, label]) => `<option value="${esc(v)}"${v === current ? " selected" : ""}>${esc(label)}</option>`)
        .join("");
      if (options[0]) sel.setAttribute("aria-label", options[0][1]);
    };
    set(this._targetSel, this._targetFilter, [["", t.all_targets], ...(this._targetOptions || []).map((o) => [o.target, o.name || o.target])]);
    set(this._channelSel, this._channelFilter, [["", t.all_channels], ...(this._channelOptions || []).map((c) => [c, c])]);
    set(this._statusSel, this._statusFilter, [
      ["", t.all_statuses],
      ["sent", t.status.sent],
      ["replaced", t.status.replaced],
      ["removed", t.status.removed],
      ["cleared", t.status.cleared],
      ["action", t.status.tapped],
    ]);
  }

  async _load(beforeId) {
    try {
      const res = await this._hass.callWS({
        type: "notification_history/list",
        limit: beforeId ? 50 : this._config.limit,
        include_deleted: this._showDeleted,
        ...(beforeId ? { before_id: beforeId } : {}),
        ...this._listFilters(),
      });
      this._error = null;
      this._items = beforeId ? [...(this._items || []), ...res.notifications] : res.notifications;
      this._more = res.more;
    } catch (e) {
      this._error = e;
    }
    this._render();
  }

  _onEvent(ev) {
    if (ev.reload) return this._load();
    const r = ev.record;
    if (!r || !this._items) return;
    const i = this._items.findIndex((x) => x.id === r.id);
    // Hidden by the "Removed by HA" filter: take it out (it may have just been removed).
    if (!this._showRemoved && r.status === "removed") {
      if (i < 0) return;
      this._items.splice(i, 1);
    } else if (r.deleted_ts && !this._showDeleted) {
      if (i < 0) return;
      this._items.splice(i, 1);
    } else if (i >= 0) this._items[i] = r;
    else {
      // New, or restored from another card: in date order (newest first). One older than the
      // last loaded notification comes with "Show more", so the paging stays right.
      const at = this._items.findIndex((x) => x.ts < r.ts);
      if (at >= 0) this._items.splice(at, 0, r);
      else if (!this._more) this._items.push(r);
      else return;
    }
    this._render();
  }

  // URLs come from notify service calls, which any user or automation can make:
  // only http(s) is kept (null otherwise, so no javascript: or data: links).
  // Absolute URLs pointing at this Home Assistant become a same-origin path
  // starting with a single "/", so they work both at home and away with the
  // current session.
  _local(u) {
    if (!u || typeof u !== "string") return null;
    let url;
    try {
      url = new URL(u, window.location.origin);
    } catch (e) {
      return null;
    }
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    const own = [window.location.origin, this._hass?.config?.external_url, this._hass?.config?.internal_url]
      .filter(Boolean)
      .map((o) => {
        try {
          return new URL(o).origin;
        } catch (e) {
          return null;
        }
      });
    if (!own.includes(url.origin)) return url.href;
    return url.pathname.replace(/^\/+/, "/") + url.search + url.hash;
  }

  // What to do with a URL kept by _local(): "external" (another site), "nav" (a page of
  // Home Assistant, opened in the app), "public" or "signed" (a file of Home Assistant),
  // or null (dropped).
  _kind(u) {
    if (!u) return null;
    if (!u.startsWith("/")) return "external";
    if (u.startsWith("//")) return null; // never produced by _local(), refused anyway
    const path = u.split(/[?#]/, 1)[0];
    if (PUBLIC_RE.test(path)) return "public";
    if (SIGNED_PATHS.some((p) => path.startsWith(p))) return "signed";
    if (BLOCKED_PATHS.some((p) => path.startsWith(p))) return null;
    return "nav";
  }

  // The URL to use for a path of Home Assistant: as is, signed, or null while the signature is
  // being fetched (the card renders again when it arrives) or if the path is not allowed.
  _src(u) {
    const kind = this._kind(u);
    if (kind === "external" || kind === "public" || kind === "nav") return u;
    if (kind !== "signed") return null;
    const path = u.split("#", 1)[0];
    const hit = this._signed.get(path);
    const now = Date.now();
    // Ask for a signature: none yet, the current one ends soon, or a refusal is old enough to retry.
    if (!hit || (!hit.pending && (hit.url ? hit.until - now <= SIGN_RENEW * 1000 : now > hit.until))) {
      this._sign(path);
    }
    return hit && hit.url && hit.until > now ? hit.url : null;
  }

  async _sign(path) {
    const old = this._signed.get(path);
    this._signed.set(path, { ...old, pending: true });
    try {
      const res = await this._hass.callWS({ type: "auth/sign_path", path, expires: SIGN_EXPIRES });
      this._signed.set(path, { url: res.path, until: Date.now() + SIGN_EXPIRES * 1000 });
    } catch (e) {
      this._signed.set(path, { url: null, until: Date.now() + SIGN_RENEW * 1000 }); // retried later
      return;
    }
    if (!old || !old.url) this._render();
  }

  // http(s) URLs and markdown [text](url) links in a message become links.
  // Each URL goes through _local(), _kind() and _src(), like the buttons: a rejected one stays
  // text, and a file of this Home Assistant that needs a login gets a signed URL (plain text
  // until the signature arrives).
  _linkify(text) {
    const re = /\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)|https?:\/\/[^\s<>"'\])]+/g;
    let out = "";
    let last = 0;
    for (const m of text.matchAll(re)) {
      let url = m[2] || m[0];
      let label = m[1] || url;
      let trail = "";
      if (!m[2]) {
        // Sentence punctuation after a bare URL is not part of it.
        trail = (url.match(/[.,;:!?]+$/) || [""])[0];
        if (trail) label = url = url.slice(0, -trail.length);
      }
      const safe = this._local(url);
      const kind = this._kind(safe);
      const href = kind && this._src(safe);
      out += esc(text.slice(last, m.index));
      out += href ? `<a href="${esc(href)}" data-l="${kind}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>` : esc(label);
      out += esc(trail);
      last = m.index + m[0].length;
    }
    return (out + esc(text.slice(last))).replace(/\n/g, "<br>");
  }

  _icon(n) {
    if (n.video || (this._config.frigate && FRIGATE_RE.test(n.image || ""))) return "mdi:cctv";
    if (n.image) return "mdi:image-outline";
    if (n.audio) return "mdi:volume-high";
    if ((n.target || "").includes("mobile_app") || n.device_id) return "mdi:cellphone-message";
    return "mdi:bell-outline";
  }

  _when(ts) {
    const t = this._t;
    const d = new Date(ts * 1000);
    const s = Math.max(0, (Date.now() - d.getTime()) / 1000);
    const rel = s < 60 ? t.now : s < 3600 ? t.min(Math.floor(s / 60)) : s < 86400 ? t.hour(Math.floor(s / 3600)) : t.day(Math.floor(s / 86400));
    const abs = d.toLocaleString(this._hass?.locale?.language || undefined, {
      weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
    });
    return `${rel} · ${abs}`;
  }

  _buttons(n) {
    const t = this._t;
    const out = [];
    const seen = new Set();
    const add = (b) => {
      // A link whose URL was rejected by _local() or _kind() gets no button, nor one whose
      // signed URL is not there yet (it appears when the card renders again).
      if ("url" in b) {
        b.kind = this._kind(b.url);
        b.url = this._src(b.url);
        if (!b.url) return;
      }
      const key = b.url || `action:${b.action}`;
      if (!seen.has(key)) {
        seen.add(key);
        out.push(b);
      }
    };
    if (n.link) add({ url: this._local(n.link), label: VIDEO_RE.test(n.link.split(/[?#]/, 1)[0]) ? t.clip : t.open, icon: "mdi:open-in-app" });
    if (n.video) add({ url: this._local(n.video), label: t.clip, icon: "mdi:play-circle-outline" });
    if (n.audio) add({ url: this._local(n.audio), label: t.play, icon: "mdi:play" });
    if (this._config.frigate && FRIGATE_RE.test(n.image || "") && this._local(n.image)) {
      add({ url: this._local(n.image).replace(/(thumbnail|snapshot)\.(jpg|png|webp).*$/, "clip.mp4"), label: t.clip, icon: "mdi:play-circle-outline" });
    }
    // iOS camera notification (data.entity_id): the camera's image now, not the one at sending time.
    if (n.camera && CAMERA_RE.test(n.camera)) {
      add({ url: this._local(`/api/camera_proxy/${n.camera}`), label: t.camera, icon: "mdi:cctv", image: true });
    }
    for (const a of n.actions || []) {
      if (a.action === "REPLY") continue;
      if (a.action === "URI" && a.uri) add({ url: this._local(a.uri), label: a.title, icon: "mdi:open-in-new" });
      else if (a.action !== "URI") add({ action: a.action, label: a.title, icon: "mdi:gesture-tap-button", record: n.id });
    }
    return out;
  }

  _targetName(n) {
    return n.target === "persistent_notification" ? this._t.persistent : n.target_name || n.target;
  }

  _status(n) {
    const s = this._t.status;
    if (n.status === "action") return s.action(n.action_title || "");
    return s[n.status] || "";
  }

  // The shell (styles, title, list) is built once per config. Then each render only swaps the
  // list's children and keeps the element of a notification that did not change, so the scroll
  // position, loaded images and an open viewer survive new notifications and "Show more".
  _build() {
    const mh = this._maxHeight();
    this.shadowRoot.innerHTML = `<style>
        :host { display: block; height: 100%; }
        ha-card { padding: 12px; height: 100%; box-sizing: border-box; display: flex; flex-direction: column; }
        .header { display: flex; align-items: flex-start; flex-wrap: wrap; gap: 8px; flex: none; }
        .toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; flex: none; margin-bottom: 12px; }
        .searchbar { display: flex; align-items: center; gap: 8px; flex: 1 1 220px; margin-bottom: 0; padding: 6px 12px;
                     border-radius: 999px; border: 1px solid var(--divider-color); background: var(--secondary-background-color);
                     color: var(--secondary-text-color); }
        .toolbar select { max-width: 190px; border-radius: 999px; border: 1px solid var(--divider-color);
                          background: var(--secondary-background-color); color: var(--primary-text-color);
                          font: inherit; font-size: 12px; padding: 6px 10px; }
        .searchbar ha-icon { --mdc-icon-size: 18px; flex: none; }
        .searchbar input { flex: 1; min-width: 0; border: none; background: none; outline: none;
                           color: var(--primary-text-color); font: inherit; font-size: 14px; }
        .title-card { font-size: 20px; font-weight: 500; padding: 4px 4px 12px; color: var(--primary-text-color); flex: 1; min-width: 0; }
        .toggle { flex: none; margin-bottom: 12px; font-weight: 500; font-size: 12px; padding: 4px 10px; }
        .toggle.on { border-color: var(--primary-color); }
        .toggle.clear { color: var(--error-color); }
        .toggle.clear ha-icon { color: var(--error-color); }
        .icon { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px;
                margin: -6px -8px -6px 0; padding: 0; border: none; border-radius: 50%; background: none; cursor: pointer;
                color: var(--secondary-text-color); }
        .icon:hover { background: var(--secondary-background-color); }
        .icon ha-icon { --mdc-icon-size: 18px; color: inherit; }
        .icon.pinned { color: var(--primary-color); }
        .list { display: flex; flex-direction: column; gap: 8px; flex: 1 1 auto; min-height: 0; overflow-y: auto;
                overflow-anchor: none; position: relative; scrollbar-width: thin;${mh ? ` max-height: ${mh};` : ""} }
        .list > * { flex: none; }
        .day { font-size: 12px; font-weight: 600; color: var(--secondary-text-color); padding: 6px 2px 0; }
        .item { padding: 12px 14px; border-radius: 12px; border: 1px solid var(--divider-color);
                display: flex; flex-direction: column; gap: 8px; }
        .item.dim { opacity: 0.6; }
        .item.has-stack { margin-bottom: 12px;
                   box-shadow: 0 4px 0 -1px var(--card-background-color), 0 5px 0 0 var(--divider-color),
                               0 8px 0 -1px var(--card-background-color), 0 9px 0 0 var(--divider-color); }
        .item.child { margin-left: 22px; border-left: 3px solid var(--primary-color); }
        .stack-btn { align-self: flex-start; margin-top: -2px; }
        .item.hl { opacity: 1; border-color: var(--primary-color); box-shadow: 0 0 0 2px var(--primary-color);
                   transition: box-shadow 0.3s, border-color 0.3s; }
        .head { display: flex; align-items: center; gap: 12px; }
        .head ha-icon { --mdc-icon-size: 22px; color: var(--state-icon-color, var(--primary-color)); flex: none; }
        .txt { flex: 1; min-width: 0; }
        .title { font-size: 15px; font-weight: 600; color: var(--primary-text-color); overflow-wrap: anywhere; }
        .meta { font-size: 12px; color: var(--secondary-text-color); margin-top: 2px; }
        .status { font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 999px; flex: none;
                  color: var(--secondary-text-color); border: 1px solid var(--divider-color); }
        button.status { background: none; font-family: inherit; cursor: pointer; }
        button.status:hover { border-color: var(--primary-color); color: var(--primary-color); }
        .msg { font-size: 14px; color: var(--primary-text-color); line-height: 1.4; overflow-wrap: anywhere; }
        .msg a { color: var(--primary-color); }
        .img { width: 100%; max-height: 220px; object-fit: cover; border-radius: 10px; cursor: zoom-in;
               background: var(--secondary-background-color); }
        .img.ko { display: none; }
        .btns { display: flex; flex-wrap: wrap; gap: 8px; }
        .btn { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 999px;
               border: 1px solid var(--divider-color); background: var(--secondary-background-color);
               color: var(--primary-text-color); font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; }
        .btn ha-icon { --mdc-icon-size: 18px; color: var(--primary-color); }
        .more { align-self: center; }
        .empty { padding: 16px; text-align: center; color: var(--secondary-text-color); }
        .overlay { position: fixed; inset: 0; z-index: 9999; background: rgba(0, 0, 0, 0.88); display: flex;
                   align-items: center; justify-content: center; padding: 16px; }
        .overlay img, .overlay video { max-width: 100%; max-height: 100%; border-radius: 10px; }
      </style>
      <ha-card>
        <div class="header">
          <div class="title-card">${esc(this._config.title || "")}</div>
          <button class="btn toggle" data-toggle-removed><ha-icon></ha-icon><span></span></button>
          ${this._hass?.user?.is_admin ? `<button class="btn toggle" data-toggle-all><ha-icon></ha-icon><span></span></button>` : ""}
          ${this._config.delete !== false ? `<button class="btn toggle" data-toggle><ha-icon></ha-icon><span></span></button>` : ""}
          ${this._config.delete !== false ? `<button class="btn toggle clear" data-clear-visible><ha-icon icon="mdi:delete-sweep-outline"></ha-icon><span></span></button>` : ""}
        </div>
        <div class="toolbar">
          <div class="searchbar">
            <ha-icon icon="mdi:magnify"></ha-icon>
            <input type="search" data-search aria-label="">
          </div>
          <select data-f-target aria-label=""></select>
          <select data-f-channel aria-label=""></select>
          <select data-f-status aria-label=""></select>
        </div>
        <div class="list"></div>
      </ha-card>`;
    this._list = this.shadowRoot.querySelector(".list");
    this._toggle = this.shadowRoot.querySelector("[data-toggle]");
    this._toggle?.addEventListener("click", () => {
      this._showDeleted = !this._showDeleted;
      this._writePref("show_deleted", this._showDeleted);
      this._load();
    });
    this._toggleRemoved = this.shadowRoot.querySelector("[data-toggle-removed]");
    this._toggleRemoved?.addEventListener("click", () => {
      this._showRemoved = !this._showRemoved;
      this._writePref("show_removed", this._showRemoved);
      this._resubscribe();
    });
    this._toggleAll = this.shadowRoot.querySelector("[data-toggle-all]");
    this._toggleAll?.addEventListener("click", () => {
      this._showAll = !this._showAll;
      this._writePref("show_all", this._showAll);
      this._resubscribe();
    });
    this._clearBtn = this.shadowRoot.querySelector("[data-clear-visible]");
    this._clearBtn?.addEventListener("click", () => this._clearVisible());
    this._searchInput = this.shadowRoot.querySelector("[data-search]");
    this._searchInput?.addEventListener("input", () => {
      clearTimeout(this._searchTimer);
      this._searchTimer = setTimeout(() => {
        const q = this._searchInput.value.trim();
        if (q === this._search) return;
        this._search = q;
        this._resubscribe();
      }, 250);
    });
    this._targetSel = this.shadowRoot.querySelector("[data-f-target]");
    this._channelSel = this.shadowRoot.querySelector("[data-f-channel]");
    this._statusSel = this.shadowRoot.querySelector("[data-f-status]");
    this._targetSel?.addEventListener("change", () => {
      this._targetFilter = this._targetSel.value;
      this._resubscribe();
    });
    this._channelSel?.addEventListener("change", () => {
      this._channelFilter = this._channelSel.value;
      this._resubscribe();
    });
    this._statusSel?.addEventListener("change", () => {
      this._statusFilter = this._statusSel.value;
      this._resubscribe();
    });
    this._fillSelects();
    this._nodes = new Map(); // notification id -> its element
  }

  _el(html) {
    const tpl = document.createElement("template");
    tpl.innerHTML = html.trim();
    return tpl.content.firstElementChild;
  }

  // The HTML of a notification, without its relative date (filled in by _dates()).
  _itemHtml(n, btns, opts = {}) {
    const status = this._status(n);
    const head = n.title || n.message || "";
    const img = this._src(this._local(n.image));
    const buttons = btns
      .map((b, i) => `<button class="btn" data-b="${i}"><ha-icon icon="${b.icon}"></ha-icon>${esc(b.label)}</button>`)
      .join("");
    const del = this._config.delete !== false;
    const pin = this._config.pin !== false;
    const dim = n.deleted_ts || n.status === "replaced" || n.status === "removed";
    const repl = n.status === "replaced" && n.replaced_by;
    const stack = opts.stack;
    const cls = `item${dim ? " dim" : ""}${opts.child ? " child" : ""}${stack && !stack.expanded ? " has-stack" : ""}`;
    return `<div class="${cls}">
            <div class="head">
              <ha-icon icon="${this._icon(n)}"></ha-icon>
              <div class="txt">
                <div class="title">${esc(head)}</div>
                <div class="meta"><span data-ts="${Number(n.ts) || 0}"></span>${this._config.show_target ? ` · ${esc(this._targetName(n))}` : ""}${this._config.show_channel && n.channel ? ` · ${esc(n.channel)}` : ""}${this._config.show_group && n.group ? ` · ${esc(n.group)}` : ""}</div>
              </div>
              ${status ? (repl
                ? `<button class="status" data-repl="${esc(n.replaced_by)}" title="${esc(this._t.replaced_by)}" aria-label="${esc(this._t.replaced_by)}">${esc(status)}</button>`
                : `<span class="status">${esc(status)}</span>`) : ""}
              ${n.deleted_ts ? `<span class="status">${esc(this._t.deleted)}</span>` : ""}
              ${pin ? `<button class="icon${n.pinned ? " pinned" : ""}" data-pin="${n.pinned ? "unpin" : "pin"}" title="${esc(n.pinned ? this._t.unpin : this._t.pin)}" aria-label="${esc(n.pinned ? this._t.unpin : this._t.pin)}"><ha-icon icon="${n.pinned ? "mdi:pin" : "mdi:pin-outline"}"></ha-icon></button>` : ""}
              ${del ? `<button class="icon" data-del="${n.deleted_ts ? "restore" : "delete"}" title="${esc(n.deleted_ts ? this._t.restore : this._t.delete)}" aria-label="${esc(n.deleted_ts ? this._t.restore : this._t.delete)}"><ha-icon icon="${n.deleted_ts ? "mdi:restore" : "mdi:close"}"></ha-icon></button>` : ""}
            </div>
            ${n.title && n.message ? `<div class="msg">${this._linkify(n.message)}</div>` : ""}
            ${img ? `<img class="img" loading="lazy" src="${esc(img)}" alt="">` : ""}
            ${buttons ? `<div class="btns">${buttons}</div>` : ""}
            ${stack ? `<button class="btn stack-btn" data-stack="${esc(n.id)}"><ha-icon icon="${stack.expanded ? "mdi:chevron-up" : "mdi:layers-triple-outline"}"></ha-icon>${esc(stack.expanded ? this._t.stack_hide : this._t.stack_show(stack.count))}</button>` : ""}
          </div>`;
  }

  _item(id, html, btns) {
    const el = this._el(html);
    el._html = html;
    el._id = id;
    el.querySelectorAll("img.img").forEach((im) => {
      // Image gone (e.g. purged camera event): hide it rather than show a broken icon.
      im.addEventListener("error", () => im.classList.add("ko"));
      im.addEventListener("click", () => this._overlay(`<img src="${esc(im.getAttribute("src"))}" alt="">`));
    });
    el.querySelectorAll("button[data-b]").forEach((b) => b.addEventListener("click", () => this._run(btns[Number(b.dataset.b)])));
    el.querySelectorAll("button[data-del]").forEach((b) =>
      b.addEventListener("click", () => this._delete(el._id, b.dataset.del === "delete"))
    );
    el.querySelectorAll("button[data-pin]").forEach((b) =>
      b.addEventListener("click", () => this._pin(el._id, b.dataset.pin === "pin"))
    );
    el.querySelectorAll("button[data-repl]").forEach((b) =>
      b.addEventListener("click", () => this._highlight(b.dataset.repl))
    );
    el.querySelectorAll("button[data-stack]").forEach((b) =>
      b.addEventListener("click", () => {
        const id = b.dataset.stack;
        if (this._expanded.has(id)) this._expanded.delete(id);
        else this._expanded.add(id);
        this._render();
      })
    );
    // Same handling as the link buttons (same-origin paths open in HA, not a new tab).
    el.querySelectorAll("a[data-l]").forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        this._run({ url: a.getAttribute("href"), kind: a.dataset.l });
      })
    );
    return el;
  }

  // Group replaced notifications under the notification that replaced them. A parent can itself
  // have been replaced (same tag chain): _descendants() walks the whole chain, newest first.
  _stackMap(items) {
    const byId = new Map(items.map((n) => [n.id, n]));
    const children = new Map();
    const childIds = new Set();
    for (const n of items) {
      const p = n.replaced_by;
      if (!p || p === n.id || !byId.has(p) || n.pinned) continue;
      if (!children.has(p)) children.set(p, []);
      children.get(p).push(n);
      childIds.add(n.id);
    }
    return { children, childIds };
  }

  _descendants(id, children, out = [], seen = new Set()) {
    for (const c of children.get(id) || []) {
      if (seen.has(c.id)) continue;
      seen.add(c.id);
      out.push(c);
      this._descendants(c.id, children, out, seen);
    }
    return out;
  }

  // Local calendar day of a timestamp: used to insert "Today" / "Yesterday" / date headings.
  _dayKey(ts) {
    const d = new Date(ts * 1000);
    return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  }

  _dayLabel(ts) {
    const t = this._t;
    const d = new Date(ts * 1000);
    const startOf = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
    const diff = Math.round((startOf(new Date()) - startOf(d)) / 86400000);
    if (diff === 0) return t.today;
    if (diff === 1) return t.yesterday;
    return d.toLocaleDateString(this._hass?.locale?.language || undefined, { weekday: "short", day: "numeric", month: "short" });
  }

  _dates() {
    if (!this._list) return;
    this._list.querySelectorAll("[data-ts]").forEach((s) => (s.textContent = this._when(Number(s.dataset.ts))));
  }

  _render() {
    if (!this.shadowRoot || !this._config) return;
    const t = this._t;
    if (!this._list) this._build();
    const list = this._list;
    if (this._toggle) {
      this._toggle.classList.toggle("on", this._showDeleted);
      this._toggle.querySelector("ha-icon").setAttribute("icon", this._showDeleted ? "mdi:eye-off-outline" : "mdi:delete-clock-outline");
      this._toggle.querySelector("span").textContent = this._showDeleted ? t.hide_deleted : t.show_deleted;
    }
    if (this._toggleRemoved) {
      this._toggleRemoved.classList.toggle("on", this._showRemoved);
      this._toggleRemoved.querySelector("ha-icon").setAttribute("icon", this._showRemoved ? "mdi:eye-off-outline" : "mdi:eye-outline");
      this._toggleRemoved.querySelector("span").textContent = this._showRemoved ? t.hide_removed : t.show_removed;
    }
    if (this._toggleAll) {
      this._toggleAll.classList.toggle("on", this._showAll);
      this._toggleAll.querySelector("ha-icon").setAttribute("icon", this._showAll ? "mdi:account-group-outline" : "mdi:account-outline");
      this._toggleAll.querySelector("span").textContent = this._showAll ? t.only_mine : t.show_all;
    }
    if (this._clearBtn) {
      this._clearBtn.style.display = (this._items || []).some((n) => !n.deleted_ts) ? "" : "none";
      this._clearBtn.querySelector("span").textContent = t.clear_visible;
    }
    if (this._searchInput) this._searchInput.setAttribute("placeholder", t.search);
    const next = new Map();
    let nodes = [];
    if (this._error) {
      nodes = [this._el(`<div class="empty">${esc(this._error.code === "not_loaded" || this._error.code === "unknown_command" ? t.not_loaded : this._error.message || this._error)}</div>`)];
    } else if (this._items && !this._items.length) {
      nodes = [this._el(`<div class="empty">${t.empty}</div>`)];
    } else if (this._items) {
      const { children, childIds } = this._stackMap(this._items);
      const make = (n, opts) => {
        const btns = this._buttons(n);
        const html = this._itemHtml(n, btns, opts);
        let el = this._nodes.get(n.id);
        if (!el || el._html !== html) el = this._item(n.id, html, btns);
        next.set(n.id, el);
        return el;
      };
      let lastDay = null;
      for (const n of this._items) {
        if (childIds.has(n.id)) continue; // folded under the notification that replaced it
        const day = this._dayKey(n.ts);
        if (day !== lastDay) {
          lastDay = day;
          nodes.push(this._el(`<div class="day">${esc(this._dayLabel(n.ts))}</div>`));
        }
        const kids = this._descendants(n.id, children);
        const expanded = kids.length > 0 && this._expanded.has(n.id);
        nodes.push(make(n, kids.length ? { stack: { count: kids.length, expanded } } : {}));
        if (expanded) for (const c of kids) nodes.push(make(c, { child: true }));
      }
      if (this._more) {
        const more = this._el(`<button class="btn more" data-more>${esc(t.more)}</button>`);
        more.addEventListener("click", () => this._load(this._items[this._items.length - 1].id));
        nodes.push(more);
      }
    }
    // Keep what the user is reading in place when the list scrolls: the first visible
    // notification stays where it was, even if new ones arrive above it.
    const top = list.scrollTop;
    const anchor = top > 0 ? [...list.children].find((c) => c.offsetTop + c.offsetHeight > top) : null;
    const shift = anchor ? anchor.offsetTop - top : 0;
    list.replaceChildren(...nodes);
    this._nodes = next;
    this._dates();
    if (anchor && anchor.parentNode === list) list.scrollTop = anchor.offsetTop - shift;
    else if (top > 0) list.scrollTop = top;
  }

  // A replaced notification's "Replaced" badge scrolls to and flashes the notification that
  // replaced it (newer, so normally already loaded above it).
  _highlight(id) {
    const el = this._nodes?.get(id);
    if (!el) {
      this._toast(this._t.replacement_missing);
      return;
    }
    el.scrollIntoView?.({ behavior: "smooth", block: "center" });
    el.classList.add("hl");
    clearTimeout(this._hlTimer);
    this._hlTimer = setTimeout(() => el.classList.remove("hl"), 2500);
  }

  _overlay(html) {
    const o = document.createElement("div");
    o.className = "overlay";
    o.innerHTML = html;
    o.addEventListener("click", (e) => {
      if (e.target === o || e.target.tagName === "IMG") o.remove();
    });
    this.shadowRoot.appendChild(o);
  }

  _toast(message, action) {
    this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message, action }, bubbles: true, composed: true }));
  }

  // Soft delete (or restore): the notification stays in the history, hidden unless
  // "Show deleted" is on. The subscription brings the change to every card.
  async _delete(id, deleted) {
    const t = this._t;
    try {
      const res = await this._hass.callWS({ type: "notification_history/delete", record_id: id, deleted });
      this._onEvent({ record: res.record });
      if (deleted) this._toast(t.deleted_ok, { text: t.undo, action: () => this._delete(id, false) });
    } catch (e) {
      this._toast(t.run_ko(e.message || e));
    }
  }

  // Soft delete every notification loaded and visible in the card (the active filters, the
  // admin "only mine" toggle and the page limit decide what that is). Filtered-out and not yet
  // loaded notifications are left alone. Same as the row's delete button: undo restores them.
  async _clearVisible() {
    const t = this._t;
    const ids = (this._items || []).filter((n) => !n.deleted_ts).map((n) => n.id);
    if (!ids.length || !window.confirm(t.clear_confirm(ids.length))) return;
    try {
      const res = await this._hass.callWS({ type: "notification_history/delete_many", record_ids: ids, deleted: true });
      for (const r of res.records || []) this._onEvent({ record: r });
      const n = (res.records || []).length;
      if (n) this._toast(t.cleared_ok(n), { text: t.undo, action: () => this._deleteMany(ids, false) });
    } catch (e) {
      this._toast(t.run_ko(e.message || e));
    }
  }

  async _deleteMany(ids, deleted) {
    try {
      const res = await this._hass.callWS({ type: "notification_history/delete_many", record_ids: ids, deleted });
      for (const r of res.records || []) this._onEvent({ record: r });
    } catch (e) {
      this._toast(this._t.run_ko(e.message || e));
    }
  }

  // Pin / unpin: pinned notifications are never folded into a stack and never purged.
  async _pin(id, pinned) {
    try {
      const res = await this._hass.callWS({ type: "notification_history/pin", record_id: id, pinned });
      this._onEvent({ record: res.record });
    } catch (e) {
      this._toast(this._t.run_ko(e.message || e));
    }
  }

  async _run(b) {
    if (!b) return;
    const t = this._t;
    if (b.url) {
      const path = b.url.split(/[?#]/, 1)[0];
      if (VIDEO_RE.test(path)) this._overlay(`<video src="${esc(b.url)}" controls autoplay playsinline></video>`);
      else if (AUDIO_RE.test(path)) this._overlay(`<audio src="${esc(b.url)}" controls autoplay></audio>`);
      else if (b.image || (b.kind !== "external" && IMAGE_RE.test(path))) this._overlay(`<img src="${esc(b.url)}" alt="">`);
      else if (b.kind === "nav" && b.url.startsWith("/") && !b.url.startsWith("//")) {
        // Only pages of the Home Assistant app go through its router; files never do.
        window.history.pushState(null, "", b.url);
        window.dispatchEvent(new CustomEvent("location-changed"));
      } else window.open(b.url, "_blank", "noopener");
      return;
    }
    if (!window.confirm(t.run_confirm(b.label))) return;
    try {
      await this._hass.callWS({ type: "notification_history/run_action", record_id: b.record, action: b.action });
      this._toast(t.run_ok(b.label));
    } catch (e) {
      this._toast(t.run_ko(e.message || e));
    }
  }
}

customElements.define("notification-history-card", NotificationHistoryCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "notification-history-card",
  name: "Notification History",
  description: "Notifications sent by Home Assistant, with image, link and buttons.",
  documentationURL: "https://github.com/Patafoin/ha-notification-history",
});
console.info(`%c NOTIFICATION-HISTORY-CARD %c ${CARD_VERSION} `, "background:#03a9f4;color:#fff", "");
