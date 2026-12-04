import qrcode from "qrcode-generator";
import type { Server } from "./db.server";
import { normalizePanelUrl } from "./three-x-ui";

/** Base URL of the server's 3X-UI Subscription Service, from the per-server settings. */
export function subscriptionBase(server: Server): string {
  const panel = new URL(normalizePanelUrl(server.panelUrl));
  let host = (server.subDomain ?? "")
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/.*$/, "");
  // Settings use a literal dash for the existing panel-domain fallback.
  if (host === "-") host = "";
  if (!host) {
    host = panel.hostname;
    // Admin hosts named 3x-ui-* serve subscriptions from the matching sub-* host.
    if (host.toLowerCase().startsWith("3x-ui-")) host = `sub-${host.slice("3x-ui-".length)}`;
  }
  const scheme = server.subUseTls ? "https" : "http";
  const port = server.subPort ?? 2096;
  const std = (server.subUseTls && port === 443) || (!server.subUseTls && port === 80);
  const path = (server.subPath ?? "sub").trim().replace(/^\/+|\/+$/g, "");
  return `${scheme}://${host}${std ? "" : `:${port}`}/${path ? `${path}/` : ""}`;
}

/** The only subscription URL format we ever deliver: base + confirmed subId. */
export function buildSubscriptionLink(server: Server, subId: string): string {
  const id = subId.trim();
  if (!id) throw new Error("Missing subId");
  return `${subscriptionBase(server)}${encodeURIComponent(id)}`;
}

/** The single QR generation site: base64 GIF of the subscription link. */
export function createSubscriptionQr(link: string): string {
  const qr = qrcode(0, "M");
  qr.addData(link, "Byte");
  qr.make();
  const dataUrl = qr.createDataURL(8, 16);
  return dataUrl.slice(dataUrl.indexOf(",") + 1);
}

/** Checks that the Subscription Service answers (any HTTP response below 500 counts as up). */
export async function checkSubscriptionService(
  server: Server,
): Promise<{ ok: boolean; url: string; error?: string }> {
  const url = subscriptionBase(server);
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "manual",
      signal: AbortSignal.timeout(10_000),
    });
    if (res.status >= 500) return { ok: false, url, error: `HTTP ${res.status}` };
    return { ok: true, url };
  } catch (e) {
    return { ok: false, url, error: (e instanceof Error ? e.message : String(e)).slice(0, 80) };
  }
}
