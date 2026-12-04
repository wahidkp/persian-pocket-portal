import type { Api } from "grammy";
/** grammY declares its abort-controller shim; native Worker AbortSignal has the same cancellation contract. */
export function botDeadline(
  deadline: number,
  maxMs = 8000,
): NonNullable<Parameters<Api["sendMessage"]>[3]> {
  return AbortSignal.timeout(
    Math.max(1, Math.min(maxMs, deadline - Date.now())),
  ) as unknown as NonNullable<Parameters<Api["sendMessage"]>[3]>;
}
