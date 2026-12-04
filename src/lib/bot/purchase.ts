import { adminDb, mapServer, type Draft, type Server } from "./db.server";

export class PurchaseError extends Error {
  constructor(
    message: string,
    readonly code:
      | "not_found"
      | "expired"
      | "invalid_state"
      | "server_unavailable"
      | "insufficient_balance"
      | "already_processing"
      | "discount_invalid"
      | "trial_already_used"
      | "trial_disabled",
    readonly details?: { required: number; balance: number },
    readonly discount?: {
      reason: string;
      minOrderToman?: number | undefined;
      appliesTo?: string | undefined;
    },
  ) {
    super(message);
    this.name = "PurchaseError";
  }
}

export type ReservedPurchase = {
  serviceId: string;
  publicId: string;
  clientUuid: string;
  clientEmail: string;
  userId: number;
  server: Server;
  volumeGb: number;
  durationDays: number;
  amountToman: number;
  baseAmountToman: number;
  discountAmountToman: number;
  discountCode: string | null;
};

export type ReservedRenewal = {
  idempotencyKey: string;
  serviceId: string;
  clientUuid: string;
  clientEmail: string;
  userId: number;
  server: Server;
  volumeGb: number;
  durationDays: number;
  amountToman: number;
  baseAmountToman: number;
  discountAmountToman: number;
  discountCode: string | null;
  previousExpiresAt: Date;
  nextExpiresAt: Date;
};

const ERROR_MESSAGES: Record<string, string> = {
  not_found: "The requested record was not found.",
  expired: "Purchase draft expired.",
  invalid_state: "Purchase details are incomplete.",
  server_unavailable: "The selected server is not available.",
  insufficient_balance: "Insufficient wallet balance.",
  already_processing: "Purchase is already processing.",
  discount_invalid: "The discount code is no longer valid.",
  trial_already_used: "The free trial was already used.",
  trial_disabled: "The free trial is disabled.",
};

function throwIfError(payload: any): any {
  if (payload && typeof payload === "object" && payload.error) {
    const code = payload.error as PurchaseError["code"];
    throw new PurchaseError(
      ERROR_MESSAGES[code] ?? "The request could not be completed.",
      code,
      code === "insufficient_balance"
        ? { required: Number(payload.required), balance: Number(payload.balance) }
        : undefined,
      code === "discount_invalid"
        ? {
            reason: String(payload.reason),
            minOrderToman: payload.minOrder == null ? undefined : Number(payload.minOrder),
            appliesTo: payload.appliesTo ?? undefined,
          }
        : undefined,
    );
  }
  return payload;
}

async function callRpc(name: string, args: Record<string, unknown>): Promise<any> {
  const { data, error } = await adminDb().rpc(name, args);
  if (error) throw new Error(error.message);
  return throwIfError(data);
}

export function quotePrice(server: Server, volumeGb: number, durationDays: number): number {
  if (
    !Number.isInteger(volumeGb) ||
    volumeGb < 1 ||
    volumeGb > 50 ||
    ![30, 60, 90, 180].includes(durationDays) ||
    server.pricePerGbDayToman < 1
  ) {
    throw new PurchaseError("The selected price is invalid.", "invalid_state");
  }
  const amount = server.pricePerGbDayToman * volumeGb * durationDays;
  if (!Number.isSafeInteger(amount) || amount < 1) {
    throw new PurchaseError("The calculated price is invalid.", "invalid_state");
  }
  return amount;
}

export async function reservePurchase(userId: number, draft: Draft): Promise<ReservedPurchase> {
  if (draft.expiresAt.getTime() <= Date.now()) {
    throw new PurchaseError("Purchase draft expired.", "expired");
  }
  if (draft.step === "processing") {
    throw new PurchaseError("Purchase is already processing.", "already_processing");
  }
  if (draft.step !== "review" || !draft.serverId || !draft.volumeGb || !draft.durationDays) {
    throw new PurchaseError("Purchase details are incomplete.", "invalid_state");
  }

  const result = await callRpc("apexnet_reserve_purchase", {
    p_user_id: userId,
    p_idempotency_key: draft.idempotencyKey,
    p_service_id: crypto.randomUUID(),
    p_client_uuid: crypto.randomUUID(),
  });

  return {
    serviceId: result.serviceId,
    publicId: String(result.publicId),
    clientUuid: result.clientUuid,
    clientEmail: result.clientEmail,
    userId: result.userId,
    server: mapServer(result.server),
    volumeGb: Number(result.volumeGb),
    durationDays: Number(result.durationDays),
    amountToman: Number(result.amountToman),
    baseAmountToman: Number(result.baseAmountToman ?? result.amountToman),
    discountAmountToman: Number(result.discountAmountToman ?? 0),
    discountCode: result.discountCode ?? null,
  };
}

export async function reserveRenewal(
  userId: number,
  draft: Draft,
  panelExpiryTime: number,
): Promise<ReservedRenewal> {
  if (
    draft.expiresAt.getTime() <= Date.now() ||
    draft.step !== "renew:review" ||
    !draft.serviceId ||
    !draft.durationDays
  ) {
    throw new PurchaseError("Renewal details are incomplete or expired.", "invalid_state");
  }
  if (!Number.isFinite(panelExpiryTime)) {
    throw new PurchaseError(
      "The panel and database expiry differ; manual reconciliation is required.",
      "server_unavailable",
    );
  }

  const result = await callRpc("apexnet_reserve_renewal", {
    p_user_id: userId,
    p_idempotency_key: draft.idempotencyKey,
    p_panel_expiry_ms: Math.trunc(panelExpiryTime),
  });

  return {
    idempotencyKey: result.idempotencyKey,
    serviceId: result.serviceId,
    clientUuid: result.clientUuid,
    clientEmail: result.clientEmail,
    userId: result.userId,
    server: mapServer(result.server),
    volumeGb: Number(result.volumeGb),
    durationDays: Number(result.durationDays),
    amountToman: Number(result.amountToman),
    baseAmountToman: Number(result.baseAmountToman ?? result.amountToman),
    discountAmountToman: Number(result.discountAmountToman ?? 0),
    discountCode: result.discountCode ?? null,
    previousExpiresAt: new Date(result.previousExpiresAt),
    nextExpiresAt: new Date(result.nextExpiresAt),
  };
}

export async function completePurchase(
  reservation: ReservedPurchase,
  configLink: string,
): Promise<void> {
  await callRpc("apexnet_complete_purchase", {
    p_service_id: reservation.serviceId,
    p_user_id: reservation.userId,
    p_config_link: configLink,
  });
}

export async function completeRenewal(renewal: ReservedRenewal): Promise<void> {
  await callRpc("apexnet_complete_renewal", {
    p_service_id: renewal.serviceId,
    p_user_id: renewal.userId,
    p_duration_days: renewal.durationDays,
    p_next_expires: renewal.nextExpiresAt.toISOString(),
  });
}

export async function failAndRefundPurchase(
  reservation: ReservedPurchase,
  reasonCode: string,
): Promise<void> {
  await callRpc("apexnet_refund_purchase", {
    p_service_id: reservation.serviceId,
    p_user_id: reservation.userId,
    p_amount: reservation.amountToman,
    p_reason: reasonCode,
  });
}

export async function failAndRefundRenewal(
  renewal: ReservedRenewal,
  reasonCode: string,
): Promise<void> {
  await callRpc("apexnet_refund_renewal", {
    p_user_id: renewal.userId,
    p_service_id: renewal.serviceId,
    p_amount: renewal.amountToman,
    p_idempotency_key: renewal.idempotencyKey,
    p_reason: reasonCode,
  });
}

export type ReservedTrial = {
  serviceId: string;
  publicId: string;
  clientUuid: string;
  clientEmail: string;
  userId: number;
  server: Server;
  volumeGb: number;
  durationDays: number;
};

export async function reserveTrial(userId: number): Promise<ReservedTrial> {
  const result = await callRpc("apexnet_reserve_trial", {
    p_user_id: userId,
    p_idempotency_key: crypto.randomUUID(),
    p_service_id: crypto.randomUUID(),
    p_client_uuid: crypto.randomUUID(),
  });
  return {
    serviceId: result.serviceId,
    publicId: String(result.publicId),
    clientUuid: result.clientUuid,
    clientEmail: result.clientEmail,
    userId: result.userId,
    server: mapServer(result.server),
    volumeGb: Number(result.volumeGb),
    durationDays: Number(result.durationDays),
  };
}

export async function completeTrial(reservation: ReservedTrial, configLink: string): Promise<void> {
  await callRpc("apexnet_complete_trial", {
    p_service_id: reservation.serviceId,
    p_user_id: reservation.userId,
    p_config_link: configLink,
  });
}

export async function failAndRevertTrial(
  reservation: ReservedTrial,
  reasonCode: string,
): Promise<void> {
  await callRpc("apexnet_refund_trial", {
    p_service_id: reservation.serviceId,
    p_user_id: reservation.userId,
    p_reason: reasonCode,
  });
}
