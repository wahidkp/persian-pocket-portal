import { afterEach, describe, expect, it, vi } from "vitest";
import type { Server } from "@/lib/bot/db.server";
import { ThreeXUIClient } from "@/lib/bot/three-x-ui";

vi.mock("@/lib/bot/crypto", () => ({
  decryptSecret: (): Promise<string> => Promise.resolve("pw"),
}));

const server: Pick<Server, "panelUrl" | "username" | "encryptedPassword" | "inboundId"> = {
  panelUrl: "https://panel.example.com/root",
  username: "admin",
  encryptedPassword: "x",
  inboundId: "1",
};

function json(body: unknown, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), { status: 200, headers });
}

describe("panel sign-in", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("sends the signed-in session's CSRF token on writes, not the login-page token", async () => {
    const writes: (string | null)[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn((url: string, init: RequestInit = {}): Promise<Response> => {
        const path = new URL(url).pathname;
        const method = init.method ?? "GET";
        if (path.endsWith("/login")) {
          return Promise.resolve(
            json({ success: true }, { "set-cookie": "3x-ui=session; Path=/" }),
          );
        }
        if (path.endsWith("/panel/csrf-token")) {
          return Promise.resolve(json({ success: true, obj: "session-token" }));
        }
        if (method === "POST") {
          const token = new Headers(init.headers).get("x-csrf-token");
          writes.push(token);
          return Promise.resolve(
            token === "session-token" ? json({ success: true }) : new Response("", { status: 403 }),
          );
        }
        return Promise.resolve(
          new Response('<meta name="csrf-token" content="login-token">', { status: 200 }),
        );
      }),
    );

    // Server only needs the panel fields for this call.
    const client = new ThreeXUIClient({ ...server } as Server);
    await client.deleteClient("AX-123456");

    expect(writes).toEqual(["session-token"]);
  });
});
