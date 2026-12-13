import type { Server } from "./db.server";

import { decryptSecret } from "./crypto";
import { buildSubscriptionLink } from "./subscription";

type ApiEnvelope = {
  success?: boolean;
  msg?: string;
  obj?: unknown;
};

type Inbound = {
  id: number;
  remark?: string;
  port?: number;
  protocol?: string;
  settings?: unknown;
  streamSettings?: unknown;
};

function object(value: unknown): Record<string, unknown> | undefined {
  return value !== null && typeof value === "object"
    ? (value as Record<string, unknown>)
    : undefined;
}

function parseJsonObject(value: unknown): Record<string, unknown> {
  if (typeof value === "string") {
    try {
      return object(JSON.parse(value)) ?? {};
    } catch {
      return {};
    }
  }
  return object(value) ?? {};
}

function responseObject(value: unknown): ApiEnvelope {
  return object(value) as ApiEnvelope;
}

/** Normalises panel URLs: keeps custom root paths (/xui, /abc123), drops trailing slashes. */
export function normalizePanelUrl(raw: string): string {
  let v = raw.trim();
  if (!/^https?:\/\//i.test(v)) v = `https://${v}`;
  const u = new URL(v);
  u.search = "";
  u.hash = "";
  return u.toString().replace(/\/+$/, "");
}

function checkedUrl(baseUrl: string, path: string): string {
  const normalized = `${normalizePanelUrl(baseUrl)}/`;
  return new URL(path.replace(/^\/+/, ""), normalized).toString();
}

export class PanelError extends Error {
  constructor(
    public readonly fa: string,
    message: string,
  ) {
    super(message);
  }
}

const CSRF_META = /<meta\s+name=["']csrf-token["']\s+content=["']([^"']+)["']/i;

export class ThreeXUIClient {
  private cookie = "";
  private csrfToken = "";
  /** "panel/api/inbounds" (3x-ui) or "xui/API/inbounds" (Alireza0 / x-ui). */
  private apiBase = "panel/api/inbounds";

  constructor(private readonly server: Server) {}

  private async request(
    path: string,
    init: RequestInit = {},
    authenticated = true,
  ): Promise<Response> {
    if (authenticated && !this.cookie) await this.login();
    const headers = new Headers(init.headers);
    if (this.cookie) headers.set("cookie", this.cookie);
    // Spoof a real browser: edge proxies (Railway/Cloudflare) 403 bare fetches.
    if (!headers.has("user-agent"))
      headers.set(
        "user-agent",
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
      );
    headers.set("accept", "application/json, text/plain, */*");
    headers.set("accept-language", "en-US,en;q=0.9");
    headers.set("x-requested-with", "XMLHttpRequest");
    if (
      this.csrfToken &&
      !["GET", "HEAD", "OPTIONS"].includes(String(init.method ?? "GET").toUpperCase())
    ) {
      headers.set("x-csrf-token", this.csrfToken);
    }
    let response: Response;
    try {
      response = await fetch(checkedUrl(this.server.panelUrl, path), {
        ...init,
        headers,
        signal: AbortSignal.timeout(15_000),
        redirect: "manual",
      });
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      throw new PanelError(`پنل در دسترس نیست (${msg.slice(0, 80)})`, `Panel unreachable: ${msg}`);
    }
    this.captureCookies(response);
    if (response.status >= 300 && response.status < 400) {
      throw new PanelError(
        `پنل ریدایرکت کرد (HTTP ${response.status}) — آدرس یا مسیر پنل را بررسی کنید`,
        `Redirect ${response.status}`,
      );
    }
    if (response.status === 404)
      throw new PanelError(`مسیر پیدا نشد (HTTP 404): ${path}`, `404 ${path}`);
    if (response.status === 530 || response.status === 1003) {
      const host = (() => {
        try {
          return new URL(normalizePanelUrl(this.server.panelUrl)).hostname;
        } catch {
          return "";
        }
      })();
      const isIp = /^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.includes(":");
      throw new PanelError(
        isIp
          ? "خطای HTTP 530: سرور ربات اجازهٔ اتصال مستقیم به آدرس IP را ندارد. برای پنل یک دامنه (مثلاً panel.example.com) تنظیم کنید و آدرس پنل را با دامنه وارد کنید."
          : "خطای HTTP 530: دامنهٔ پنل به سرور وصل نیست (DNS دامنه یا پروکسی Cloudflare را بررسی کنید و مطمئن شوید پنل روشن است).",
        `3X-UI returned HTTP 530 (host ${host}).`,
      );
    }
    if (!response.ok)
      throw new PanelError(
        `پنل خطای HTTP ${response.status} داد`,
        `3X-UI returned HTTP ${response.status}.`,
      );
    return response;
  }

  private captureCookies(response: Response): void {
    const values =
      typeof (response.headers as Headers & { getSetCookie?: () => string[] }).getSetCookie ===
      "function"
        ? (response.headers as Headers & { getSetCookie: () => string[] }).getSetCookie()
        : [response.headers.get("set-cookie") ?? ""];
    const cookies = new Map(
      this.cookie
        .split(";")
        .map((part) => part.trim())
        .filter(Boolean)
        .map((part) => {
          const separator = part.indexOf("=");
          return separator > 0 ? [part.slice(0, separator), part.slice(separator + 1)] : [part, ""];
        }),
    );
    for (const value of values) {
      const pair = value.split(";")[0]?.trim();
      if (!pair) continue;
      const separator = pair.indexOf("=");
      if (separator > 0) cookies.set(pair.slice(0, separator), pair.slice(separator + 1));
    }
    this.cookie = [...cookies].map(([name, value]) => `${name}=${value}`).join("; ");
  }

  private async json(response: Response): Promise<ApiEnvelope> {
    const text = await response.text();
    try {
      return responseObject(JSON.parse(text)) ?? {};
    } catch {
      throw new PanelError(
        "پاسخ پنل JSON نیست — آدرس پنل احتمالاً اشتباه است",
        "Non-JSON panel response",
      );
    }
  }

  private async login(): Promise<void> {
    const page = await this.request("", { method: "GET" }, false);
    const html = await page.text();
    this.csrfToken = html.match(CSRF_META)?.[1] ?? "";
    if (!this.csrfToken) {
      throw new PanelError(
        "توکن امنیتی صفحه ورود پنل پیدا نشد",
        "3X-UI login page did not provide a CSRF token.",
      );
    }
    const password = await decryptSecret(this.server.encryptedPassword);
    const body = new URLSearchParams({ username: this.server.username, password });
    const response = await this.request(
      "login",
      {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body,
      },
      false,
    );
    const envelope = await this.json(response);
    if (envelope.success !== true) {
      throw new PanelError(
        "نام کاربری یا رمز پنل اشتباه است",
        "3X-UI rejected the configured credentials.",
      );
    }
    if (!this.cookie)
      throw new PanelError("پنل کوکی نشست صادر نکرد", "3X-UI did not issue a session cookie.");
    await this.refreshCsrfToken();
  }

  /**
   * The panel issues a new CSRF token for the signed-in session; the login-page token
   * is rejected with HTTP 403 on every write. Older panels without the endpoint keep
   * the login-page token.
   */
  private async refreshCsrfToken(): Promise<void> {
    try {
      const envelope = await this.json(
        await this.request("panel/csrf-token", { method: "GET" }, false),
      );
      if (envelope.success === true && typeof envelope.obj === "string" && envelope.obj !== "") {
        this.csrfToken = envelope.obj;
        return;
      }
    } catch {
      // Fall through to the panel page.
    }
    try {
      const html = await (await this.request("panel/", { method: "GET" }, false)).text();
      const token = html.match(CSRF_META)?.[1] ?? "";
      if (token !== "") {
        this.csrfToken = token;
      }
    } catch {
      // Keep the login-page token.
    }
  }

  private async inbounds(): Promise<Inbound[]> {
    let response: Response;
    try {
      response = await this.request(`${this.apiBase}/list`);
    } catch (e) {
      if (!(e instanceof PanelError) || !e.message.startsWith("404")) throw e;
      this.apiBase = "xui/API/inbounds";
      response = await this.request(`${this.apiBase}/list`);
    }
    const envelope = await this.json(response);
    if (envelope.success !== true || !Array.isArray(envelope.obj)) {
      throw new Error("3X-UI did not return an inbound list.");
    }
    return envelope.obj as Inbound[];
  }

  /** Logs in and checks the inbound; returns an exact Persian error on failure. */
  async verify(): Promise<
    { ok: true; protocol: string; port: number; remark: string } | { ok: false; error: string }
  > {
    try {
      const rows = await this.inbounds();
      const row = rows.find((r) => String(r.id) === this.server.inboundId);
      if (!row)
        return {
          ok: false,
          error: `Inbound با شماره ${this.server.inboundId} در پنل وجود ندارد (موجود: ${rows.map((r) => r.id).join("، ") || "هیچ"})`,
        };
      const protocol = String(row.protocol ?? "").toLowerCase();
      if (!["vless", "vmess", "trojan", "shadowsocks"].includes(protocol))
        return { ok: false, error: `پروتکل ${protocol || "نامشخص"} پشتیبانی نمی‌شود` };
      return { ok: true, protocol, port: Number(row.port) || 0, remark: String(row.remark ?? "") };
    } catch (e) {
      return {
        ok: false,
        error: e instanceof PanelError ? e.fa : e instanceof Error ? e.message : String(e),
      };
    }
  }

  async testConnection(): Promise<boolean> {
    const rows = await this.inbounds();
    return rows.some((row) => String(row.id) === this.server.inboundId);
  }

  /** Real overview of inbounds and clients read directly from the panel. */
  async overview(): Promise<{
    inboundsActive: number;
    inboundsInactive: number;
    configuredFound: boolean;
    clientsTotal: number;
    clientsActive: number;
    clientsExpired: number;
    upBytes: number;
    downBytes: number;
    inboundList: { id: string; remark: string; port: number; enabled: boolean }[];
  }> {
    const rows = (await this.inbounds()) as (Inbound & {
      enable?: boolean;
      up?: number;
      down?: number;
      clientStats?: unknown;
    })[];
    const now = Date.now();
    let inboundsActive = 0,
      inboundsInactive = 0,
      up = 0,
      down = 0;
    for (const r of rows) {
      if (r.enable === false) inboundsInactive++;
      else inboundsActive++;
      up += Number(r.up) || 0;
      down += Number(r.down) || 0;
    }
    const target = rows.find((row) => String(row.id) === this.server.inboundId);
    const settings = parseJsonObject(target?.settings);
    const clients = (Array.isArray(settings["clients"]) ? settings["clients"] : []).map(object);
    let clientsActive = 0,
      clientsExpired = 0;
    for (const c of clients) {
      const exp = Number(c?.["expiryTime"]);
      const expired = Number.isFinite(exp) && exp > 0 && exp < now;
      if (expired) clientsExpired++;
      else if (c?.["enable"] !== false) clientsActive++;
    }
    const inboundList = rows.slice(0, 30).map((r) => {
      const x = r as unknown as Record<string, unknown>;
      return {
        id: String(x["id"] ?? ""),
        remark: String(x["remark"] ?? x["tag"] ?? ""),
        port: Number(x["port"]) || 0,
        enabled: x["enable"] !== false,
      };
    });
    return {
      inboundsActive,
      inboundsInactive,
      configuredFound: Boolean(target),
      clientsTotal: clients.length,
      clientsActive,
      clientsExpired,
      upBytes: up,
      downBytes: down,
      inboundList,
    };
  }

  /** Tries the legacy per-inbound endpoint, falls back to the new /panel/api/clients API (3x-ui 2026+). */
  private async legacyOrModern(
    legacy: () => Promise<Response>,
    modern: () => Promise<Response>,
  ): Promise<ApiEnvelope> {
    try {
      return responseObject(await (await legacy()).json());
    } catch (e) {
      if (!(e instanceof PanelError) || !e.message.startsWith("404")) throw e;
      const env = responseObject(await (await modern()).json());
      if (env.success !== true)
        throw new PanelError(
          `پنل خطا داد: ${String(env.msg ?? "").slice(0, 150)}`,
          `3X-UI: ${String(env.msg ?? "")}`,
        );
      return env;
    }
  }

  private jsonPost(path: string, body: unknown): Promise<Response> {
    return this.request(path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
  }

  async provision(input: {
    userId: number;
    serviceId: string;
    clientUuid: string;
    volumeGb: number;
    durationDays: number;
    displayName?: string | undefined;
    /** Panel email: the service's public id, e.g. "AX-583214". */
    clientEmail?: string | undefined;
    /** Buyer's numeric Telegram id; written verbatim into the client comment. */
    telegramUserId: string | number;
  }): Promise<{ clientEmail: string; subId: string; subscriptionLink: string }> {
    const inbounds = await this.inbounds();
    const inbound = inbounds.find((row) => String(row.id) === this.server.inboundId);
    if (!inbound) throw new Error("Configured 3X-UI inbound was not found.");

    const protocol = inbound.protocol?.toLowerCase();
    if (!protocol || !["vless", "vmess", "trojan", "shadowsocks"].includes(protocol)) {
      throw new Error("This server inbound protocol is not supported yet.");
    }
    const inboundSettings = parseJsonObject(inbound.settings);
    // Fresh subId per client; sent to the panel and verified after creation.
    const subId = crypto.randomUUID();
    const expiresAt = Date.now() + input.durationDays * 24 * 60 * 60 * 1000;
    const clientEmail = input.clientEmail ?? `apex-${input.userId}-${input.serviceId.slice(0, 12)}`;
    if (!/^[A-Za-z0-9._@-]{3,64}$/.test(clientEmail))
      throw new Error(`Invalid 3X-UI client email: ${clientEmail}`);
    const taken = inbounds.some((row) => {
      const cl = parseJsonObject(row.settings)["clients"];
      return Array.isArray(cl) && cl.some((c) => object(c)?.["email"] === clientEmail);
    });
    if (taken) {
      throw new Error(
        `3X-UI already has a client named ${clientEmail}; refusing to create a duplicate.`,
      );
    }
    const settings = {
      clients: [
        {
          ...(protocol === "trojan"
            ? { password: input.clientUuid }
            : protocol === "shadowsocks"
              ? { password: ssPassword(String(inboundSettings["method"] ?? "")), method: "" }
              : { id: input.clientUuid }),
          ...(protocol === "vless" ? { flow: firstFlow(inboundSettings) } : {}),
          email: clientEmail,
          subId,
          tgId: "",
          limitIp: 0,
          totalGB: Math.round(input.volumeGb * 1024 ** 3),
          expiryTime: expiresAt,
          enable: true,
          comment: sanitizeTelegramId(input.telegramUserId),
        },
      ],
    };
    const payload = new URLSearchParams({
      id: this.server.inboundId,
      settings: JSON.stringify(settings),
    });
    const result = await this.legacyOrModern(
      () =>
        this.request(`${this.apiBase}/addClient`, {
          method: "POST",
          headers: { "content-type": "application/x-www-form-urlencoded" },
          body: payload,
        }),
      () =>
        this.jsonPost("panel/api/clients/add", {
          client: { ...settings.clients[0], tgId: 0 },
          inboundIds: [Number(this.server.inboundId)],
        }),
    );
    if (result.success !== true) {
      const msg = String((result as { msg?: unknown }).msg ?? "");
      throw new Error(`3X-UI did not confirm client creation${msg ? `: ${msg}` : "."}`);
    }

    const refreshed = await this.inbounds();
    const actualInbound = refreshed.find((row) => String(row.id) === this.server.inboundId);
    if (!actualInbound) throw new Error("Created client could not be verified.");
    const actualSettings = parseJsonObject(actualInbound.settings);
    const clients = Array.isArray(actualSettings["clients"]) ? actualSettings["clients"] : [];
    const actualClient = clients.map(object).find((client) => client?.["email"] === clientEmail);
    if (!actualClient) {
      throw new Error("3X-UI did not return the newly created client.");
    }

    if (String(actualInbound.id) !== this.server.inboundId) {
      throw new Error("Client was verified on an unexpected inbound.");
    }
    // The panel must have stored the exact subId we sent; never fall back to a hand-built config.
    const panelSubId = String(actualClient["subId"] ?? "").trim();
    if (panelSubId !== subId) {
      await this.deleteClientIfPresent(clientEmail, input.clientUuid);
      throw new Error(
        `3X-UI did not store the subId we sent (got "${panelSubId || "empty"}"); client removed.`,
      );
    }
    return { clientEmail, subId, subscriptionLink: buildSubscriptionLink(this.server, subId) };
  }

  async deleteClientIfPresent(clientEmail: string, clientUuid: string): Promise<boolean> {
    try {
      const current = await this.inbounds();
      if (!this.findClient(current, clientEmail, clientUuid)) return true;
      await this.deleteClient(clientEmail);
      const refreshed = await this.inbounds();
      return !this.findClient(refreshed, clientEmail, clientUuid);
    } catch {
      return false;
    }
  }

  async deleteClient(clientEmail: string): Promise<void> {
    const path = `${this.apiBase}/${encodeURIComponent(this.server.inboundId)}/delClientByEmail/${encodeURIComponent(clientEmail)}`;
    const envelope = await this.legacyOrModern(
      () => this.request(path, { method: "POST" }),
      () =>
        this.request(`panel/api/clients/del/${encodeURIComponent(clientEmail)}`, {
          method: "POST",
        }),
    );
    if (envelope.success !== true) {
      throw new Error("3X-UI did not confirm client deletion.");
    }
  }

  /** Read-only: used bytes (up + down) of every client of this server's inbound, from one inbound-list request. */
  async getAllClientTraffics(): Promise<Map<string, number>> {
    const rows = (await this.inbounds()) as (Inbound & { clientStats?: unknown })[];
    const row = rows.find((r) => String(r.id) === this.server.inboundId);
    const result = new Map<string, number>();
    if (!row || !Array.isArray(row.clientStats)) return result;
    for (const raw of row.clientStats) {
      const c = object(raw);
      const email = c?.["email"],
        up = Number(c?.["up"]),
        down = Number(c?.["down"]);
      if (
        typeof email === "string" &&
        Number.isFinite(up) &&
        Number.isFinite(down) &&
        up >= 0 &&
        down >= 0
      )
        result.set(email, up + down);
    }
    return result;
  }

  async getUsedBytes(clientEmail: string): Promise<number> {
    const path = `${this.apiBase}/getClientTraffics/${encodeURIComponent(clientEmail)}`;
    let traffic: Record<string, unknown> | undefined;
    try {
      const envelope = responseObject(await (await this.request(path)).json());
      if (envelope.success !== true) throw new Error("3X-UI did not return client traffic.");
      traffic = object(envelope.obj);
    } catch (e) {
      if (!(e instanceof PanelError) || !e.message.startsWith("404")) throw e;
      const rows = (await this.inbounds()) as (Inbound & { clientStats?: unknown })[];
      const row = rows.find((r) => String(r.id) === this.server.inboundId);
      const stats = Array.isArray(row?.clientStats) ? row.clientStats.map(object) : [];
      traffic = stats.find((c) => c?.["email"] === clientEmail) ?? { up: 0, down: 0 };
    }
    const upload = Number(traffic?.["up"]);
    const download = Number(traffic?.["down"]);
    if (
      traffic === undefined ||
      !Number.isFinite(upload) ||
      !Number.isFinite(download) ||
      upload < 0 ||
      download < 0
    ) {
      throw new Error("3X-UI returned invalid client traffic data.");
    }
    return upload + download;
  }

  async getClientExpiryTime(clientEmail: string, clientUuid: string): Promise<number | undefined> {
    const inbounds = await this.inbounds();
    const client = this.findClient(inbounds, clientEmail, clientUuid);
    if (!client) return undefined;
    const expiryTime = Number(client["expiryTime"]);
    return Number.isFinite(expiryTime) ? expiryTime : undefined;
  }

  async updateClientExpiryTime(
    clientEmail: string,
    clientUuid: string,
    expiryTime: number,
    comment?: string,
  ): Promise<void> {
    const inbounds = await this.inbounds();
    const inbound = inbounds.find((row) => String(row.id) === this.server.inboundId);
    const client = this.findClient(inbounds, clientEmail, clientUuid);
    if (!inbound || !client) {
      throw new Error("The existing 3X-UI client could not be found.");
    }

    const updatedClient = { ...client, expiryTime, ...(comment ? { comment } : {}) };
    const payload = new URLSearchParams({
      id: this.server.inboundId,
      settings: JSON.stringify({ clients: [updatedClient] }),
    });
    const result = await this.legacyOrModern(
      () =>
        this.request(`${this.apiBase}/updateClient/${encodeURIComponent(clientUuid)}`, {
          method: "POST",
          headers: { "content-type": "application/x-www-form-urlencoded" },
          body: payload,
        }),
      () =>
        this.jsonPost(`panel/api/clients/update/${encodeURIComponent(clientEmail)}`, {
          ...updatedClient,
          tgId: Number((updatedClient as Record<string, unknown>)["tgId"]) || 0,
        }),
    );
    if (result.success !== true) {
      throw new Error("3X-UI did not confirm the client expiry update.");
    }

    const verifiedExpiry = await this.getClientExpiryTime(clientEmail, clientUuid);
    if (verifiedExpiry !== expiryTime) {
      throw new Error("3X-UI did not persist the requested client expiry.");
    }
  }

  /** Best-effort refresh of the 3X-UI display name (comment) only; never throws. */
  async syncClientName(clientEmail: string, clientUuid: string, comment: string): Promise<void> {
    try {
      const inbounds = await this.inbounds();
      const client = this.findClient(inbounds, clientEmail, clientUuid);
      if (!client || client["comment"] === comment) return;
      const expiry = Number(client["expiryTime"]);
      await this.updateClientExpiryTime(
        clientEmail,
        clientUuid,
        Number.isFinite(expiry) ? expiry : 0,
        comment,
      );
    } catch (error) {
      console.warn(
        JSON.stringify({ scope: "client_name_sync", clientEmail, error: String(error) }),
      );
    }
  }

  private findClient(
    inbounds: Inbound[],
    clientEmail: string,
    clientUuid: string,
  ): Record<string, unknown> | undefined {
    const inbound = inbounds.find((row) => String(row.id) === this.server.inboundId);
    if (!inbound) return undefined;
    const settings = parseJsonObject(inbound.settings);
    const clients = Array.isArray(settings["clients"]) ? settings["clients"] : [];
    return clients
      .map(object)
      .find(
        (client) =>
          client?.["email"] === clientEmail &&
          (client?.["id"] === clientUuid || client?.["password"] === clientUuid || !client?.["id"]),
      );
  }
}

export function newClientUuid(): string {
  return crypto.randomUUID();
}
function firstFlow(settings: Record<string, unknown>): string {
  const clients = Array.isArray(settings["clients"]) ? settings["clients"] : [];
  const f = clients.map(object).find((c) => c?.["flow"]);
  return String(f?.["flow"] ?? "");
}

function ssPassword(method: string): string {
  const len = method.includes("128") ? 16 : 32;
  const bytes = crypto.getRandomValues(new Uint8Array(len));
  return method.startsWith("2022")
    ? btoa(String.fromCharCode(...bytes))
    : Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Pure numeric Telegram user id as a clean string ("8461877328"); throws on anything else. */
export function sanitizeTelegramId(value: unknown): string {
  const raw =
    typeof value === "number"
      ? Number.isSafeInteger(value)
        ? String(value)
        : ""
      : String(value ?? "");
  const clean = raw.replace(/[^\d]/g, "");
  if (!/^[1-9]\d{0,19}$/.test(clean) || (typeof value === "string" && value.trim() !== clean)) {
    throw new Error(`Invalid Telegram user id: ${JSON.stringify(value)}`);
  }
  return clean;
}

/** 3X-UI client comment: exactly the buyer's numeric Telegram id, nothing else. */
export function clientDisplayName(
  _publicId: string,
  _volumeGb: number,
  _expiresAtMs: number,
  telegramId: string | number,
): string {
  return sanitizeTelegramId(telegramId);
}
