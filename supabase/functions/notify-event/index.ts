// Sends a push notification when someone creates a new dogodek.
//
// Called by the notify_new_event trigger on kv_store (see
// supabase-schema.sql), which posts through pg_net. The dashboard's Database
// Webhooks UI would have been the obvious route, but this project never had
// webhooks enabled and so has no supabase_functions schema for them to hang
// off. Going straight to pg_net turned out better anyway: the trigger filters
// on the key, so availability saves, comments and photos never reach this
// function at all, where a webhook would have invoked it for every insert.
//
// The key is re-checked here regardless. The trigger is not the only thing
// that can reach a public function URL.
//
// Deploy: Supabase dashboard -> Edge Functions -> notify-event -> Edit. Select
// everything already in the editor and delete it first, THEN paste this whole
// file. Pasting below the existing contents leaves two copies in one file and
// the worker dies on boot with "Identifier 'webpush' has already been
// declared" and every call 503s -- which is exactly how this function sat
// silently dead, sending nothing to anyone. After deploying, set the three
// secrets listed below.
//
// An editor here will flag "Cannot find name 'Deno'" and the npm: imports.
// That is expected and not worth fixing: this file never runs against the
// repo's toolchain, only inside Supabase's Deno runtime, where both resolve.
// A clean deploy is the check that matters.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are injected by the platform.
// The service_role key bypasses RLS, which is how this reads subscription rows
// that the browser deliberately cannot enumerate.
const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

// Configured once, but guarded: setVapidDetails throws on a missing or
// malformed key, and at module scope that throw is a boot failure -- the
// whole function then 503s on every call with nothing in the logs pointing
// at the keys. Caught here instead, so a bad secret becomes a plain logged
// line from the handler below and the rest of the function still loads.
let vapidError = "";
try {
  const pub = Deno.env.get("VAPID_PUBLIC_KEY");
  const priv = Deno.env.get("VAPID_PRIVATE_KEY");
  if (!pub || !priv) {
    vapidError =
      "VAPID_PUBLIC_KEY / VAPID_PRIVATE_KEY are not set in the function secrets";
  } else {
    webpush.setVapidDetails(
      Deno.env.get("VAPID_SUBJECT") ?? "mailto:tina.brdnik@gmail.com",
      pub,
      priv
    );
  }
} catch (e) {
  vapidError = `setVapidDetails rejected the keys: ${String(e)}`;
}

// Mirrors skupni-koledar.jsx. A day's events, comments and photos all live
// under the "avail:" prefix with a reserved person segment; only one of them
// should notify anyone.
const EVENT_MARKER = "__event__";

// A push service holds a message this long for a device it cannot reach.
// Sixty seconds -- the default -- would mean a phone in a pocket misses the
// notification entirely rather than getting it when it wakes.
const TTL_SECONDS = 86400;

type Subscription = {
  name?: string;
  // Account id, on rows saved since hub notifications existed. Older rows have
  // only the name, so the name match below stays as the fallback.
  userId?: string;
  subscription?: { endpoint: string; keys?: { p256dh: string; auth: string } };
};

// One row of hub_push_targets() (Bitneverse/supabase/016_push.sql): a device
// where someone turned notifications on in the hub rather than in this app.
type HubTarget = {
  endpoint: string;
  user_id: string;
  name: string | null;
  p256dh: string;
  auth: string;
};

// Hub notifications are shown by the hub's service worker, so a relative URL
// would resolve against the hub, not against this app. Both are absolute.
const APP_URL = "https://zig4to.github.io/masCajt/";
const APP_ICON = `${APP_URL}icon-192.png`;

// The test button in the hub calls this from a browser on another origin, so
// every response carries CORS headers and a preflight is answered. The
// trigger, calling from inside Postgres, never needed them.
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

// Always 200. A webhook that sees a failure retries, and a retry here would
// mean sending the notification twice -- worse than dropping one. Failures are
// logged instead, where the function's log will show them.
const ok = (note: string) => {
  console.log(note);
  return new Response(JSON.stringify({ ok: true, note }), {
    headers: { ...CORS, "Content-Type": "application/json" },
  });
};

// "Pošlji testno obvestilo" in the Bitneverse hub: one push to the caller's
// own hub devices and nobody else's. The caller is whoever the access token
// in the Authorization header belongs to, checked with Auth here -- the JWT
// gate in front of the function also lets the publishable key through, so it
// alone says nothing about who is asking. With no body field naming a target,
// there is no way to aim this at anyone but yourself.
async function sendTest(req: Request): Promise<Response> {
  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  const { data: auth, error: authError } = await supabase.auth.getUser(token);
  const user = auth?.user;
  if (authError || !user) return ok("test: not signed in");

  const { data: subs, error } = await supabase
    .from("hub_push_subscriptions")
    .select("endpoint,p256dh,auth")
    .eq("user_id", user.id);
  if (error) return ok(`test: could not read subscriptions: ${error.message}`);

  const today = new Date().toISOString().slice(0, 10);
  const payload = JSON.stringify({
    title: "maš Cajt?",
    body: "Testno obvestilo: obvestila o dogodkih delujejo.",
    url: `${APP_URL}#${today}`,
    icon: APP_ICON,
    tag: "test",
  });

  let sent = 0;
  const dead: string[] = [];
  await Promise.all(
    (subs ?? []).map(async (s: { endpoint: string; p256dh: string; auth: string }) => {
      try {
        await webpush.sendNotification(
          { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } } as never,
          payload,
          { TTL: 300, urgency: "high" }
        );
        sent++;
      } catch (e) {
        const status = (e as { statusCode?: number }).statusCode;
        if (status === 404 || status === 410) dead.push(s.endpoint);
        else console.error(`test send failed for ${user.id}:`, status, String(e));
      }
    })
  );
  if (dead.length) {
    await supabase.from("hub_push_subscriptions").delete().in("endpoint", dead);
  }
  return new Response(
    JSON.stringify({ ok: true, sent, devices: (subs ?? []).length, removed: dead.length }),
    { headers: { ...CORS, "Content-Type": "application/json" } }
  );
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  let body: { type?: string; record?: { key?: string; value?: string } };
  try {
    body = await req.json();
  } catch {
    return ok("unparseable body");
  }

  if (body.type === "TEST") {
    if (vapidError) return ok(`cannot send push: ${vapidError}`);
    return sendTest(req);
  }
  if (body.type !== "INSERT") return ok(`ignored: ${body.type}`);

  // No point re-reading the event and walking the subscription list if there
  // is no way to sign a push. Surfaced as an ordinary log line rather than a
  // boot crash (see the setVapidDetails guard above).
  if (vapidError) return ok(`cannot send push: ${vapidError}`);

  const key = body.record?.key ?? "";
  const parts = key.split(":");
  if (parts[0] !== "avail" || parts.length < 3) return ok("not an avail key");

  // The person segment can itself contain colons, so rejoin everything after
  // the date rather than taking parts[2].
  const person = parts.slice(2).join(":");
  if (!person.startsWith(EVENT_MARKER)) return ok("not an event");

  const iso = parts[1];
  const eventId = person.slice(EVENT_MARKER.length);

  // The row is re-read rather than trusted. This function's URL is public and
  // it would otherwise notify the whole group on the say-so of anyone who
  // posted a plausible body at it. Reading the event back means a
  // notification requires an event that actually exists.
  const { data: row, error: rowError } = await supabase
    .from("kv_store")
    .select("value")
    .eq("key", key)
    .maybeSingle();
  if (rowError) return ok(`could not re-read the event: ${rowError.message}`);
  if (!row) return ok("no such event -- ignoring");

  let parsed: {
    title?: string;
    place?: string;
    image?: string;
    createdBy?: string;
    createdById?: string;
    moveSkipNotify?: boolean;
  };
  try {
    parsed = JSON.parse(row.value ?? "{}");
  } catch {
    return ok("event value was not json");
  }

  // "Ni potrebno obvestiti" on a reschedule: the row is still an INSERT on the
  // new day, so the trigger fired, but the person moving it asked for no push.
  if (parsed.moveSkipNotify === true) return ok("move marked as no-notify");

  const creator = parsed.createdBy ?? "";

  // Matches the app's greeting, which also shows the first name only.
  const firstName = creator.trim().split(/\s+/)[0] || "Nekdo";

  // The line above these two is written by the system, not by us, and it is
  // not dependable branding: an installed app is labelled with the manifest's
  // short_name, but anything short of a real install is labelled with the
  // origin instead -- "github.io", which tells nobody anything. Carrying the
  // name ourselves costs one line and reads correctly either way.
  const title = "maš Cajt?";
  // Žiga vabi na "Tour de Kranj", 18. 12. · Kranj -- what, when and where in
  // the one line a collapsed notification shows. The place is free text
  // ("Pri Jerneju", "Šmarna gora") that cannot be declined after "v", so it
  // follows a dot instead. Missing parts are left out, never shown empty.
  const eventTitle = (parsed.title ?? "").trim();
  const place = (parsed.place ?? "").trim();
  const [, month, day] = iso.split("-");
  const when = day && month ? `${Number(day)}. ${Number(month)}.` : "";
  const messageBody =
    `${firstName} vabi na ${eventTitle ? `"${eventTitle}"` : "nov dogodek"}` +
    (when ? `, ${when}` : "") +
    (place ? ` · ${place}` : "");

  // The event's picture as the notification's large image. Stored as a path
  // in the photo bucket (see eventImageUrl in the app); absolute addresses
  // pass through. Only Android and desktop Chrome draw it -- iOS ignores the
  // field -- so it is a bonus, never the only place something is said.
  const rawImage = (parsed.image ?? "").trim();
  const image = !rawImage
    ? undefined
    : /^https?:\/\//i.test(rawImage)
    ? rawImage
    : supabase.storage.from("arhiv").getPublicUrl(rawImage).data.publicUrl;

  const { data: rows, error } = await supabase
    .from("kv_store")
    .select("key,value")
    .like("key", "push:%");
  if (error) return ok(`could not read subscriptions: ${error.message}`);

  // Hub devices, already narrowed to people who still have access to this
  // app. A failure here is logged, not fatal: the app's own subscribers are
  // still worth notifying when the hub side cannot be read.
  const { data: hubRows, error: hubError } = await supabase.rpc(
    "hub_push_targets",
    { p_app: "mascajt" }
  );
  if (hubError) console.error("could not read hub subscriptions:", hubError.message);
  const hubTargets = (hubRows ?? []) as HubTarget[];

  const base = {
    title,
    body: messageBody,
    image,
    // Per event, so a second event stacks beside the first instead of
    // replacing it. A constant tag would collapse them into one.
    tag: `event:${iso}:${eventId}`,
  };
  // Opens the calendar on that day rather than at the top; the app reads
  // this hash on load.
  const payload = JSON.stringify({ ...base, url: `./#${iso}` });
  const hubPayload = JSON.stringify({ ...base, url: `${APP_URL}#${iso}`, icon: APP_ICON });

  const creatorKey = creator.trim().toLowerCase();
  const creatorId = parsed.createdById ?? "";
  // Nobody needs telling about their own event. This drops every device that
  // person has, which is the intent. When both sides carry an account id, the
  // id alone decides: the name on an event is the device's saved my-name,
  // which wins over the account's, so a second account used in the same
  // browser files its events under the first account's name. Matching by
  // name as well then skipped that first person as if they had created it
  // (first seen with a test account on 2026-12-14). The name is only the
  // fallback for events or rows from before ids were stored.
  const isCreator = (userId?: string | null, name?: string | null) => {
    if (creatorId && userId) return userId === creatorId;
    return !!creatorKey && (name ?? "").trim().toLowerCase() === creatorKey;
  };

  // Someone with notifications on in the hub gets them there only. Without
  // this, a person with both the hub and this app installed would get every
  // event twice, from two different apps -- the browser cannot merge them,
  // because a tag only groups notifications from the same service worker.
  const hubUserIds = new Set(hubTargets.map((t) => t.user_id));
  const hubNames = new Set(
    hubTargets.map((t) => (t.name ?? "").trim().toLowerCase()).filter(Boolean)
  );

  let sent = 0;
  let skipped = 0;
  let deduped = 0;
  const dead: string[] = [];
  const deadHub: string[] = [];

  // 404/410 mean the push service has expired this subscription: the browser
  // was reinstalled, the app removed, permission revoked. 403 means it was
  // made with a different VAPID key (the pair was replaced on 2026-12-14);
  // the device renews itself on its next open, under the same row key. None
  // of them will ever work again as they are, so the row is dropped rather
  // than retried on every future event.
  const send = async (
    subscription: unknown,
    body: string,
    label: string,
    onDead: () => void
  ) => {
    try {
      await webpush.sendNotification(subscription as never, body, {
        TTL: TTL_SECONDS,
        urgency: "high",
      });
      sent++;
    } catch (e) {
      const status = (e as { statusCode?: number }).statusCode;
      if (status === 403 || status === 404 || status === 410) onDead();
      else console.error(`send failed for ${label}:`, status, String(e));
    }
  };

  await Promise.all([
    ...(rows ?? []).map(async (row: { key: string; value: string }) => {
      let sub: Subscription;
      try {
        sub = JSON.parse(row.value);
      } catch {
        return;
      }
      if (!sub.subscription?.endpoint) return;
      if (isCreator(sub.userId, sub.name)) {
        skipped++;
        return;
      }
      const nameKey = (sub.name ?? "").trim().toLowerCase();
      if ((sub.userId && hubUserIds.has(sub.userId)) || (nameKey && hubNames.has(nameKey))) {
        deduped++;
        return;
      }
      await send(sub.subscription, payload, row.key, () => dead.push(row.key));
    }),
    ...hubTargets.map(async (t) => {
      if (isCreator(t.user_id, t.name)) {
        skipped++;
        return;
      }
      await send(
        { endpoint: t.endpoint, keys: { p256dh: t.p256dh, auth: t.auth } },
        hubPayload,
        `hub ${t.user_id}`,
        () => deadHub.push(t.endpoint)
      );
    }),
  ]);

  if (dead.length) {
    const { error: delError } = await supabase.from("kv_store").delete().in("key", dead);
    if (delError) console.error("could not remove dead subscriptions:", delError.message);
  }
  if (deadHub.length) {
    const { error: delError } = await supabase
      .from("hub_push_subscriptions")
      .delete()
      .in("endpoint", deadHub);
    if (delError) console.error("could not remove dead hub subscriptions:", delError.message);
  }

  return ok(
    `event ${iso}/${eventId} by ${creator}: sent ${sent} (hub devices ${hubTargets.length}), ` +
      `skipped ${skipped}, deduped ${deduped}, removed ${dead.length + deadHub.length}`
  );
});
