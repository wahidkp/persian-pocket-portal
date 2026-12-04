import { adminDb, unwrap } from "./db.server";

/** Renewal: every alert of the service may be sent again for the new period. */
export async function resetRenewalFlags(serviceId: string): Promise<void> {
  unwrap(
    await (adminDb() as any)
      .from("apexnet_services")
      .update({ warned_85: false, warned_100: false, warned_exp5: false, warned_expired: false })
      .eq("id", serviceId)
      .select("id"),
  );
}
/** Extra volume / admin volume change: only the volume alerts are re-armed. */
export async function resetVolumeFlags(serviceId: string): Promise<void> {
  unwrap(
    await (adminDb() as any)
      .from("apexnet_services")
      .update({ warned_85: false, warned_100: false })
      .eq("id", serviceId)
      .select("id"),
  );
}
/** Per-service mute of user alerts 1–4 (🔕 / 🔔 buttons under the alert). */
export async function setServiceAlertsMuted(serviceId: string, muted: boolean): Promise<void> {
  unwrap(
    await (adminDb() as any)
      .from("apexnet_services")
      .update({ alerts_muted: muted })
      .eq("id", serviceId)
      .select("id"),
  );
}
