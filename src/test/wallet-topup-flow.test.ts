import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { Bot } from "grammy";
import type { User } from "@/lib/bot/db.server";
import { handleAdminPanelCallback, handleAdminText } from "@/lib/bot/admin";
import {
  handleCardPayCallback,
  handleCardPayPhoto,
  handleCardPayText,
  parseAmount,
  amountError,
} from "@/lib/bot/card-payments";

const store = vi.hoisted(
  (): {
    state: string | null;
    payment: Record<string, unknown> | null;
    amount: number;
    notifications: number;
    failSave: boolean;
    balance: number;
    calls: { method: string; payload: Record<string, unknown> }[];
    lastId: number;
    media: number[];
    reply: { ok: boolean; id: number };
  } => ({
    lastId: 100,
    media: [],
    reply: { ok: true, id: 1 },
    state: null,
    payment: null,
    amount: 0,
    notifications: 0,
    failSave: false,
    balance: 75000,
    calls: [],
  }),
);

vi.mock("@/lib/bot/repository", () => ({
  setChatState: async (_id: number, state: string | null): Promise<void> => {
    store.state = state;
  },
}));
vi.mock("@/lib/bot/admin-permissions", async (original) => ({
  ...(await original<typeof import("@/lib/bot/admin-permissions")>()),
  requireAdmin: vi.fn().mockResolvedValue({ telegram_id: "99", level: "owner", status: "active" }),
  getAdminRecord: vi
    .fn()
    .mockResolvedValue({ telegram_id: "99", level: "owner", status: "active" }),
}));
vi.mock("@/lib/bot/db.server", async (original) => ({
  ...(await original<typeof import("@/lib/bot/db.server")>()),
  unwrap: (result: { data: unknown }): unknown => result.data,
  adminDb: () => ({
    rpc: async (name: string, args: { p_user_id: number; p_amount: number }) => {
      if (name === "apexnet_approve_card_payment") {
        if (store.payment?.["status"] !== "pending") {
          return { data: { error: "already_handled" }, error: null };
        }
        store.balance += Number(store.payment["amount_toman"]);
        store.payment["status"] = "approved";
        return { data: { after: store.balance }, error: null };
      }
      store.amount = args.p_amount;
      store.payment = {
        id: "11111111-1111-4111-8111-111111111111",
        user_id: args.p_user_id,
        amount_toman: args.p_amount,
        public_id: "AX-123456",
        status: "pending_receipt",
        card_id: "card",
        expires_at: new Date(Date.now() + 30 * 60_000).toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      return { data: { id: store.payment["id"] }, error: null };
    },
    from: (table: string) => {
      let patch: Record<string, unknown> | null = null;
      let status: string | null = null;
      let deadline: string | null = null;
      let expiredBefore: string | null = null;
      let adminLookup = false;
      const result = () => {
        if (table === "apexnet_users") {
          return {
            data: adminLookup
              ? { id: 99, telegram_id: "99", first_name: "Admin", chat_state: store.state }
              : { id: 2, telegram_id: "2", first_name: "Ali", balance_toman: store.balance },
            error: null,
          };
        }
        if (table === "apexnet_admin_audit_log") {
          return { data: null, error: null };
        }
        if (table === "apexnet_payment_settings") {
          return {
            data: {
              card_enabled: true,
              min_amount_toman: 50000,
              max_amount_toman: 10000000,
              pay_window_minutes: 30,
            },
            error: null,
          };
        }
        if (table === "apexnet_payment_cards") {
          return {
            data: {
              id: "card",
              bank: "ملی",
              owner_name: "احمدی",
              card_number: "6037991234567890",
              enabled: true,
            },
            error: null,
          };
        }
        if (patch !== null && store.failSave) {
          return { data: null, error: { message: "save failed" } };
        }
        if (status !== null && store.payment?.["status"] !== status) {
          return { data: null, error: null };
        }
        const expiry = store.payment?.["expires_at"];
        if (expiredBefore !== null && typeof expiry === "string" && expiry >= expiredBefore) {
          return { data: null, error: null };
        }
        if (deadline !== null && typeof expiry === "string" && expiry <= deadline) {
          return { data: null, error: null };
        }
        if (patch !== null && store.payment !== null) {
          Object.assign(store.payment, patch);
        }
        return { data: store.payment, error: null };
      };
      const query = {
        select: () => query,
        insert: () => query,
        eq: (column: string, value: string | boolean | number) => {
          if (column === "status" && typeof value === "string") {
            status = value;
          }
          if (table === "apexnet_users" && column === "id" && value === 99) {
            adminLookup = true;
          }
          return query;
        },
        update: (value: Record<string, unknown>) => {
          patch = value;
          return query;
        },
        lt: (_column: string, value: string) => {
          expiredBefore = value;
          return query;
        },
        gt: (_column: string, value: string) => {
          deadline = value;
          return query;
        },
        maybeSingle: async () => result(),
        then: (
          resolve: (value: {
            data: unknown;
            error: { message: string } | null;
            count: number;
          }) => void,
        ) => resolve({ ...result(), count: 1 }),
      };
      return query;
    },
  }),
}));

function user(): User {
  return {
    id: 2,
    telegramId: "2",
    username: null,
    firstName: "Ali",
    lastName: null,
    language: "fa",
    balanceToman: 75000,
    referralCode: "ref",
    referredById: null,
    serviceNotifications: true,
    paymentNotifications: true,
    expiryNotifications: true,
    status: "active",
    chatState: store.state,
    chatStateExpiresAt: new Date(Date.now() + 60_000),
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}

function flow() {
  const bot = new Bot("123456:test", {
    client: {
      fetch: async (): Promise<Response> => {
        return new Response(
          JSON.stringify(
            store.reply.ok
              ? {
                  ok: true,
                  result: { message_id: store.reply.id, chat: { id: 2, type: "private" }, date: 1 },
                }
              : { ok: false, error_code: 400, description: "Bad Request: wrong message type" },
          ),
          { headers: { "content-type": "application/json" } },
        );
      },
    },
    botInfo: {
      id: 123456,
      is_bot: true,
      first_name: "Test",
      username: "test_bot",
      can_join_groups: false,
      can_read_all_group_messages: false,
      supports_inline_queries: false,
      can_connect_to_business: false,
      has_main_web_app: false,
      has_topics_enabled: false,
      allows_users_to_create_topics: false,
      can_manage_bots: false,
      supports_guest_queries: false,
      needs_inline_query_location: false,
      has_topic_sidebar: false,
      supports_join_request_queries: false,
    },
  });
  bot.api.config.use(async (previous, method, payload, signal) => {
    store.calls.push({ method, payload: { ...payload } });
    // A small stand-in for Telegram: media messages have no text, text messages have no caption.
    const target = "message_id" in payload ? Number(payload.message_id) : 0;
    const isMedia = store.media.includes(target);
    store.reply = { ok: true, id: target };
    if (method === "sendPhoto" || method === "sendDocument" || method === "sendMessage") {
      store.lastId += 1;
      store.reply = { ok: true, id: store.lastId };
      if (method !== "sendMessage") {
        store.media.push(store.lastId);
      }
    } else if (method === "editMessageText") {
      store.reply = { ok: !isMedia, id: target };
    } else if (method === "editMessageCaption") {
      store.reply = { ok: isMedia, id: target };
    } else if (method === "deleteMessage") {
      store.media = store.media.filter((id) => id !== target);
    }
    if (
      (method === "sendPhoto" || method === "sendDocument") &&
      "chat_id" in payload &&
      String(payload.chat_id) === "99"
    ) {
      store.notifications += 1;
    }
    return previous(method, payload, signal);
  });
  bot.on("callback_query:data", async (ctx) => {
    if (ctx.callbackQuery.data.startsWith("admin:")) {
      await handleAdminPanelCallback(ctx, ctx.callbackQuery.data, 99);
    } else {
      await handleCardPayCallback(ctx, ctx.callbackQuery.data, user());
    }
  });
  bot.on("message:photo", async (ctx) => {
    const photo = ctx.message.photo[0];
    if (photo !== undefined) {
      await handleCardPayPhoto(ctx, user(), photo.file_id, ["99"]);
    }
  });
  bot.on("message:text", async (ctx) => {
    if (ctx.from.id === 99) {
      await handleAdminText(ctx, { ...user(), id: 99, telegramId: "99" }, ctx.message.text);
      return;
    }
    await handleCardPayText(ctx, user(), ctx.message.text);
  });
  bot.on("message:document", async (ctx) => {
    const document = ctx.message.document;
    if (document.mime_type?.startsWith("image/") === true) {
      await handleCardPayPhoto(ctx, user(), document.file_id, ["99"], true);
    } else {
      await handleCardPayText(ctx, user(), "");
    }
  });
  bot.on("message", async (ctx) => {
    await handleCardPayText(ctx, user(), "");
  });
  const from = { id: 2, is_bot: false, first_name: "Ali" };
  const chat: { id: number; type: "private"; first_name: string } = {
    id: 2,
    type: "private",
    first_name: "Ali",
  };
  let id = 0;
  const alertId = (): number => {
    const alerts = store.payment?.["admin_alerts"];
    const first: unknown = Array.isArray(alerts) ? alerts[0] : undefined;
    return typeof first === "object" && first !== null && "message_id" in first
      ? Number(first.message_id)
      : 1;
  };
  return {
    alertId,
    tap: async (data: string): Promise<void> =>
      bot.handleUpdate({
        update_id: ++id,
        callback_query: {
          id: String(id),
          data,
          from: data.startsWith("admin:") ? { ...from, id: 99 } : from,
          chat_instance: "c",
          message: {
            message_id: data.startsWith("admin:") ? alertId() : 1,
            date: 1,
            chat: data.startsWith("admin:") ? { ...chat, id: 99 } : chat,
            text: "x",
          },
        },
      }),
    say: async (text: string): Promise<void> =>
      bot.handleUpdate({ update_id: ++id, message: { message_id: id, date: 1, chat, from, text } }),
    adminSay: async (text: string): Promise<void> =>
      bot.handleUpdate({
        update_id: ++id,
        message: {
          message_id: 500 + id,
          date: 1,
          chat: { ...chat, id: 99 },
          from: { ...from, id: 99 },
          text,
        },
      }),
    document: async (mimeType: string): Promise<void> =>
      bot.handleUpdate({
        update_id: ++id,
        message: {
          message_id: id,
          date: 1,
          chat,
          from,
          document: {
            file_id: "receipt-document",
            file_unique_id: "document",
            mime_type: mimeType,
          },
        },
      }),
    contact: async (): Promise<void> =>
      bot.handleUpdate({
        update_id: ++id,
        message: {
          message_id: id,
          date: 1,
          chat,
          from,
          contact: { first_name: "Ali", phone_number: "test" },
        },
      }),
    photo: async (): Promise<void> =>
      bot.handleUpdate({
        update_id: ++id,
        message: {
          message_id: id,
          date: 1,
          chat,
          from,
          photo: [{ file_id: "receipt", file_unique_id: "receipt", width: 100, height: 100 }],
        },
      }),
  };
}

describe("wallet top-up rules", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-11T17:00:00Z"));
    store.state = null;
    store.payment = null;
    store.amount = 0;
    store.notifications = 0;
    store.failSave = false;
    store.balance = 75000;
    store.calls = [];
    store.lastId = 100;
    store.media = [];
    store.reply = { ok: true, id: 1 };
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("starts with no input state and custom back clears input without creating a payment", async () => {
    const bot = flow();
    store.state = "cpay:receipt:old";
    await bot.tap("wallet:add");
    expect(store.state).toBeNull();
    await bot.tap("cpay:custom");
    expect(store.state).toBe("cpay:amount");
    await bot.tap("wallet:add");
    expect(store.state).toBeNull();
    expect(store.payment).toBeNull();
  });
  it("custom input stays retryable until a valid amount is sent and method selection creates no payment", async () => {
    const bot = flow();
    await bot.tap("cpay:custom");
    await bot.say("not a number");
    expect(store.state).toBe("cpay:amount");
    await bot.say("۴۹٬۹۹۹");
    expect(store.state).toBe("cpay:amount");
    await bot.say("۱۰٬۰۰۰٬۰۰۱");
    expect(store.state).toBe("cpay:amount");
    await bot.say("٢٠٠٬٠٠٠");
    expect(store.state).toBeNull();
    expect(store.payment).toBeNull();
  });
  it("accepts Persian, Arabic and English digits with commas and spaces", () => {
    expect(parseAmount("۵۰٬۰۰۰")).toBe(50000);
    expect(parseAmount("١٠٠,٠٠٠")).toBe(100000);
    expect(parseAmount("200 000")).toBe(200000);
  });
  it("does not turn negative or fractional input into positive whole amounts", () => {
    expect(parseAmount("-50000")).toBeNull();
    expect(parseAmount("50000.5")).toBeNull();
  });
  it("enforces the minimum of 50,000 toman", () => {
    const limits = { minAmount: 50000, maxAmount: 10000000 };
    expect(amountError(49999, limits)).not.toBeNull();
    expect(amountError(50000, limits)).toBeNull();
  });
  it("enforces the maximum of 10,000,000 toman", () => {
    const limits = { minAmount: 50000, maxAmount: 10000000 };
    expect(amountError(10000001, limits)).not.toBeNull();
    expect(amountError(10000000, limits)).toBeNull();
  });
  it("completes preset → method → card → receipt → review and notifies an administrator", async () => {
    const bot = flow();
    await bot.tap("wallet:add");
    await bot.tap("cpay:amt:100000");
    expect(store.payment).toBeNull();
    await bot.tap("cpay:card:100000");
    expect(store.amount).toBe(100000);
    expect(store.payment?.["expires_at"]).toBe("2026-12-11T17:30:00.000Z");
    await bot.tap("cpay:rcpt:11111111-1111-4111-8111-111111111111");
    expect(store.state).toBe("cpay:receipt:11111111-1111-4111-8111-111111111111");
    await bot.say("text is not a receipt");
    expect(store.payment?.["status"]).toBe("pending_receipt");
    await bot.photo();
    expect(store.payment?.["status"]).toBe("pending");
    expect(store.payment?.["receipt_file_id"]).toBe("receipt");
    expect(store.notifications).toBe(1);
    expect(store.state).toBeNull();
  });
  it("rejects receipt-button clicks at exactly 30 minutes", async () => {
    const bot = flow();
    await bot.tap("cpay:card:50000");
    vi.setSystemTime(new Date("2026-12-11T17:30:00Z"));
    await bot.tap("cpay:rcpt:11111111-1111-4111-8111-111111111111");
    expect(store.state).toBeNull();
    expect(store.notifications).toBe(0);
  });
  it("accepts an image document as a receipt and notifies the administrator", async () => {
    const bot = flow();
    await bot.tap("cpay:card:50000");
    await bot.tap("cpay:rcpt:11111111-1111-4111-8111-111111111111");
    await bot.document("image/jpeg");
    expect(store.payment?.["status"]).toBe("pending");
    expect(store.payment?.["receipt_file_id"]).toBe("receipt-document");
    expect(store.notifications).toBe(1);
    expect(store.state).toBeNull();
  });
  it("does not accept non-image files or other message types as receipts", async () => {
    const bot = flow();
    await bot.tap("cpay:card:50000");
    await bot.tap("cpay:rcpt:11111111-1111-4111-8111-111111111111");
    await bot.document("application/pdf");
    await bot.contact();
    expect(store.payment?.["status"]).toBe("pending_receipt");
    expect(store.notifications).toBe(0);
    expect(store.state).toBe("cpay:receipt:11111111-1111-4111-8111-111111111111");
    vi.setSystemTime(new Date("2026-12-11T17:30:00Z"));
    await bot.contact();
    expect(store.state).toBeNull();
    expect(store.notifications).toBe(0);
  });
  it("rejects photos sent after the original deadline", async () => {
    const bot = flow();
    await bot.tap("cpay:card:50000");
    await bot.tap("cpay:rcpt:11111111-1111-4111-8111-111111111111");
    vi.setSystemTime(new Date("2026-12-11T17:30:01Z"));
    await bot.photo();
    expect(store.payment?.["status"]).toBe("expired");
    expect(store.notifications).toBe(0);
    expect(store.state).toBeNull();
  });
  it("retains receipt state when saving fails so the customer can retry", async () => {
    const bot = flow();
    await bot.tap("cpay:card:50000");
    await bot.tap("cpay:rcpt:11111111-1111-4111-8111-111111111111");
    store.failSave = true;
    await expect(bot.photo()).rejects.toThrow("save failed");
    expect(store.state).toBe("cpay:receipt:11111111-1111-4111-8111-111111111111");
  });
  it("sends the receipt photo itself as the admin alert, with approve and reject only", async () => {
    const bot = flow();
    await bot.tap("cpay:card:100000");
    await bot.tap("cpay:rcpt:11111111-1111-4111-8111-111111111111");
    await bot.photo();
    const alert = store.calls.find((call) => call.method === "sendPhoto")?.payload;
    expect(alert).toMatchObject({ chat_id: "99", photo: "receipt", parse_mode: "HTML" });
    expect(String(alert?.["caption"])).toContain("رسید جدید");
    expect(JSON.stringify(alert?.["reply_markup"])).toContain("admin:payokc:");
    expect(JSON.stringify(alert?.["reply_markup"])).toContain("admin:payno:");
    expect(JSON.stringify(alert?.["reply_markup"])).not.toContain("admin:payimg:");
    expect(store.payment?.["status"]).toBe("pending");
  });
  it("attaches a receipt sent as an image file to the admin alert as a file", async () => {
    const bot = flow();
    await bot.tap("cpay:card:50000");
    await bot.tap("cpay:rcpt:11111111-1111-4111-8111-111111111111");
    await bot.document("image/jpeg");
    expect(store.calls.find((call) => call.method === "sendDocument")?.payload).toMatchObject({
      chat_id: "99",
      document: "receipt-document",
    });
  });
  const PAYMENT = "11111111-1111-4111-8111-111111111111";
  const submitted = async (): Promise<ReturnType<typeof flow>> => {
    const bot = flow();
    await bot.tap("cpay:card:100000");
    await bot.tap(`cpay:rcpt:${PAYMENT}`);
    await bot.photo();
    store.calls = [];
    return bot;
  };
  const sent = (method: string, chat: string): Record<string, unknown>[] =>
    store.calls
      .filter((call) => call.method === method && String(call.payload["chat_id"]) === chat)
      .map((call) => call.payload);
  it("approval credits 100,000 toman once, removes the receipt photo and notifies the user", async () => {
    const bot = await submitted();
    const photo = bot.alertId();
    await bot.tap(`admin:payokc:${PAYMENT}`);
    expect(store.balance).toBe(175000);
    expect(store.payment?.["status"]).toBe("approved");
    expect(sent("sendMessage", "2")).toHaveLength(1);
    expect(sent("deleteMessage", "99")[0]).toMatchObject({ message_id: photo });
    const result = sent("sendMessage", "99")[0];
    expect(String(result?.["text"])).toContain("رسید تأیید شد");
    expect(String(result?.["text"])).toContain("👤 وضعیت: تأیید شده");
    expect(result?.["reply_markup"]).toBeUndefined();
    expect(store.media).toEqual([]);
    await bot.tap(`admin:payokc:${PAYMENT}`);
    expect(store.balance).toBe(175000);
    expect(sent("sendMessage", "2")).toHaveLength(1);
  });
  it("tapping reject replaces the photo with a text reason list and rejects nothing yet", async () => {
    const bot = await submitted();
    const photo = bot.alertId();
    await bot.tap(`admin:payno:${PAYMENT}`);
    expect(store.payment?.["status"]).toBe("pending");
    expect(sent("sendMessage", "2")).toHaveLength(0);
    expect(sent("deleteMessage", "99")[0]).toMatchObject({ message_id: photo });
    expect(store.media).toEqual([]);
    expect(bot.alertId()).not.toBe(photo);
    const asked = sent("sendMessage", "99")[0];
    expect(String(asked?.["text"])).toContain("دلیل رد رسید را انتخاب کنید:");
    const markup = JSON.stringify(asked?.["reply_markup"]);
    for (const code of ["inv", "img", "dup", "amt", "date"]) {
      expect(markup).toContain(`admin:payrj:${PAYMENT}:${code}`);
    }
    expect(markup).toContain(`admin:payrjc:${PAYMENT}`);
    expect(markup).toContain(`admin:payrjb:${PAYMENT}`);
  });
  it("back from the reason list deletes it and sends the receipt photo again", async () => {
    const bot = await submitted();
    await bot.tap(`admin:payno:${PAYMENT}`);
    const list = bot.alertId();
    store.calls = [];
    await bot.tap(`admin:payrjb:${PAYMENT}`);
    expect(store.payment?.["status"]).toBe("pending");
    expect(sent("deleteMessage", "99")[0]).toMatchObject({ message_id: list });
    const restored = sent("sendPhoto", "99")[0];
    expect(restored?.["photo"]).toBe("receipt");
    expect(String(restored?.["caption"])).toContain("رسید جدید");
    expect(JSON.stringify(restored?.["reply_markup"])).toContain(`admin:payokc:${PAYMENT}`);
    expect(JSON.stringify(restored?.["reply_markup"])).toContain(`admin:payno:${PAYMENT}`);
    expect(store.media).toEqual([bot.alertId()]);
  });
  it("a preset reason rejects at once on the text message, without crediting the wallet", async () => {
    const bot = await submitted();
    await bot.tap(`admin:payno:${PAYMENT}`);
    const list = bot.alertId();
    store.calls = [];
    await bot.tap(`admin:payrj:${PAYMENT}:dup`);
    expect(store.payment?.["status"]).toBe("rejected");
    expect(store.payment?.["reject_reason"]).toBe("🔁 رسید تکراری");
    expect(store.balance).toBe(75000);
    const notice = sent("sendMessage", "2")[0];
    expect(String(notice?.["text"])).toContain("📝 دلیل رد : 🔁 رسید تکراری");
    const done = sent("editMessageText", "99")[0];
    expect(done).toMatchObject({ message_id: list, reply_markup: { inline_keyboard: [] } });
    expect(String(done?.["text"])).toContain("رسید رد شد");
    expect(sent("sendMessage", "99")).toHaveLength(0);
    await bot.tap(`admin:payokc:${PAYMENT}`);
    expect(store.balance).toBe(75000);
    expect(store.payment?.["status"]).toBe("rejected");
  });
  it("a typed custom reason rejects the receipt on the text message", async () => {
    const bot = await submitted();
    await bot.tap(`admin:payno:${PAYMENT}`);
    const list = bot.alertId();
    await bot.tap(`admin:payrjc:${PAYMENT}`);
    expect(store.state).toBe(`admin:payrjc:${PAYMENT}:${list}`);
    expect(store.payment?.["status"]).toBe("pending");
    store.calls = [];
    await bot.adminSay("کارت مقصد اشتباه است");
    expect(store.state).toBeNull();
    expect(store.payment?.["status"]).toBe("rejected");
    expect(store.payment?.["reject_reason"]).toBe("کارت مقصد اشتباه است");
    expect(sent("deleteMessage", "99")).toHaveLength(1);
    expect(String(sent("sendMessage", "2")[0]?.["text"])).toContain(
      "📝 دلیل رد : کارت مقصد اشتباه است",
    );
    expect(sent("editMessageText", "99")[0]).toMatchObject({
      message_id: list,
      reply_markup: { inline_keyboard: [] },
    });
    expect(store.balance).toBe(75000);
  });
  it("back from custom reason clears the pending input and shows the reason list", async () => {
    const bot = await submitted();
    await bot.tap(`admin:payno:${PAYMENT}`);
    await bot.tap(`admin:payrjc:${PAYMENT}`);
    store.calls = [];
    await bot.tap(`admin:payno:${PAYMENT}`);
    expect(store.state).toBeNull();
    expect(store.payment?.["status"]).toBe("pending");
    expect(String(sent("editMessageText", "99")[0]?.["text"])).toContain(
      "دلیل رد رسید را انتخاب کنید:",
    );
    expect(sent("deleteMessage", "99")).toHaveLength(0);
  });
  it("a custom reason over 200 characters is refused and the receipt stays pending", async () => {
    const bot = await submitted();
    await bot.tap(`admin:payno:${PAYMENT}`);
    await bot.tap(`admin:payrjc:${PAYMENT}`);
    await bot.adminSay("ا".repeat(201));
    expect(store.payment?.["status"]).toBe("pending");
    expect(store.state).toBe(`admin:payrjc:${PAYMENT}:${bot.alertId()}`);
  });
});
