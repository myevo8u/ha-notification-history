// Stacks of replaced notifications and the Clear visible action, without a browser.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const src = fs.readFileSync(path.join(here, "../../custom_components/notification_history/www/notification-history-card.js"), "utf8");
globalThis.window = { location: { origin: "http://ha.local" }, confirm: () => true };
globalThis.HTMLElement = class {};
globalThis.document = { querySelector: () => null };
let Card;
globalThis.customElements = { define: (_n, c) => (Card = c) };
const info = console.info;
console.info = () => {};
new Function(src)();
console.info = info;

const card = new Card();
card._hass = { locale: { language: "en" } };
card._config = { limit: 15, delete: true, show_target: true };
card._expanded = new Set();
card._signed = new Map();

// A chain a -> b -> c and an unrelated notification d.
const rec = (id, ts, extra = {}) => ({ id, ts, ...extra });
const a = rec("a", 1, { status: "replaced", replaced_by: "b" });
const b = rec("b", 2, { status: "replaced", replaced_by: "c" });
const c = rec("c", 3, { status: "sent" });
const d = rec("d", 4, { status: "sent" });
const items = [d, c, b, a];
const { children, childIds } = card._stackMap(items);
assert.deepEqual([...childIds], ["b", "a"]);
assert.deepEqual(card._descendants("c", children).map((x) => x.id), ["b", "a"]); // newest first
assert.deepEqual(card._descendants("d", children), []);
// A missing parent leaves the child as a top-level entry.
const orphan = card._stackMap([a, b]);
assert.equal(orphan.childIds.has("b"), false);
// A pinned notification is never folded into a stack.
const pinned = rec("p", 1, { status: "replaced", replaced_by: "b", pinned: true });
const pm = card._stackMap([d, c, b, a, pinned]);
assert.equal(pm.childIds.has("p"), false);
assert.equal(pm.childIds.has("a"), true);
// Day headings: today and the date of an older notification.
assert.equal(card._dayLabel(Date.now() / 1000), "Today");
assert.ok(card._dayLabel(0).length > 0);
// Pin button toggles between pin and unpin.
assert.match(card._itemHtml(rec("p", 1, { message: "m", pinned: true }), []), /data-pin="unpin"/);
assert.match(card._itemHtml(rec("p", 1, { message: "m" }), []), /data-pin="pin"/);
card._config.pin = false;
assert.doesNotMatch(card._itemHtml(rec("p", 1, { message: "m" }), []), /data-pin/);
card._config.pin = true;

// Stack button and stacked look on a collapsed parent; children are indented.
const html = card._itemHtml(c, [], { stack: { count: 2, expanded: false } });
assert.match(html, /class="item has-stack"/);
assert.match(html, /data-stack="c"/);
assert.match(html, />2 earlier versions</);
const openHtml = card._itemHtml(c, [], { stack: { count: 2, expanded: true } });
assert.doesNotMatch(openHtml, /has-stack/);
assert.match(openHtml, /Hide earlier versions/);
assert.match(card._itemHtml(b, [], { child: true }), /class="item dim child"/);

// Clear visible sends only the loaded/visible ids and soft-deletes them; undo restores.
const calls = [];
card._hass.callWS = async (msg) => {
  calls.push(msg);
  return { records: msg.record_ids.map((id) => rec(id, 1, { deleted_ts: msg.deleted ? 99 : null })) };
};
const events = [];
card._onEvent = (ev) => events.push(ev.record.id);
const toasts = [];
card._toast = (message, action) => toasts.push({ message, action });
card._items = [d, c, b, a, rec("e", 0, { deleted_ts: 5 })];
await card._clearVisible();
assert.deepEqual(calls[0], {
  type: "notification_history/delete_many",
  record_ids: ["d", "c", "b", "a"],
  deleted: true,
});
assert.deepEqual(events, ["d", "c", "b", "a"]);
assert.equal(toasts[0].message, "4 notifications deleted");
await toasts[0].action.action();
assert.equal(calls[1].deleted, false);
assert.deepEqual(calls[1].record_ids, ["d", "c", "b", "a"]);

// Nothing to clear: no confirmation, no websocket call.
calls.length = 0;
card._items = [rec("e", 0, { deleted_ts: 5 })];
await card._clearVisible();
assert.deepEqual(calls, []);

console.log("card stack/clear: ok");
