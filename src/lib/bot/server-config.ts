import { adminDb } from "./db.server";
import { encryptSecret } from "./crypto";

type ServerInput = {
  name: string;
  location: string;
  flag: string;
  panelUrl: string;
  username: string;
  password: string;
  inboundId: string;
  pricePerGbDayToman: number;
  enabled?: boolean;
};

function parseServerConfig(raw: string): ServerInput[] {
  const value: unknown = JSON.parse(raw);
  if (!Array.isArray(value) || value.length > 20) {
    throw new Error("APEXNET_SERVERS_JSON must be an array of at most 20 servers.");
  }
  return value.map((item): ServerInput => {
    if (!item || typeof item !== "object") {
      throw new Error("A server entry is invalid.");
    }
    const row = item as Record<string, unknown>;
    const fields = [
      "name",
      "location",
      "flag",
      "panelUrl",
      "username",
      "password",
      "inboundId",
    ] as const;
    for (const field of fields) {
      if (typeof row[field] !== "string" || (row[field] as string).length === 0) {
        throw new Error(`Server configuration field ${field} is required.`);
      }
    }
    const panelUrl = String(row["panelUrl"]);
    const url = new URL(panelUrl);
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.search ||
      url.hash
    ) {
      throw new Error("3X-UI panels must use an HTTPS URL without embedded credentials.");
    }
    const price = row["pricePerGbDayToman"];
    if (typeof price !== "number" || !Number.isSafeInteger(price) || price < 1) {
      throw new Error("Server pricing must be a positive whole number in toman.");
    }
    if (row["enabled"] !== undefined && typeof row["enabled"] !== "boolean") {
      throw new Error("Server enabled must be a boolean.");
    }
    return {
      name: String(row["name"]).slice(0, 80),
      location: String(row["location"]).slice(0, 80),
      flag: String(row["flag"]).slice(0, 12),
      panelUrl: url.toString().replace(/\/$/, ""),
      username: String(row["username"]).slice(0, 160),
      password: String(row["password"]),
      inboundId: String(row["inboundId"]).slice(0, 64),
      pricePerGbDayToman: price,
      enabled: (row["enabled"] as boolean | undefined) ?? false,
    };
  });
}

export async function syncConfiguredServers(): Promise<number> {
  const raw = process.env["APEXNET_SERVERS_JSON"];
  if (!raw) return 0;
  const rows = parseServerConfig(raw);
  const db = adminDb();
  for (const server of rows) {
    const encryptedPassword = await encryptSecret(server.password);
    const { error } = await db.from("apexnet_servers").upsert(
      {
        name: server.name,
        location: server.location,
        flag: server.flag,
        panel_url: server.panelUrl,
        username: server.username,
        encrypted_password: encryptedPassword,
        inbound_id: server.inboundId,
        price_per_gb_day_toman: server.pricePerGbDayToman,
        enabled: server.enabled ?? false,
        health_status: "unknown",
        updated_at: new Date().toISOString(),
      },
      { onConflict: "panel_url,inbound_id" },
    );
    if (error) throw new Error(error.message);
  }
  return rows.length;
}

export async function isServerConfigured(serverId: string): Promise<boolean> {
  const { data, error } = await adminDb()
    .from("apexnet_servers")
    .select("id")
    .eq("id", serverId)
    .eq("enabled", true)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return Boolean(data);
}
