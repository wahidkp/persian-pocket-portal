import { expect, it } from "vitest";
import { mapServer } from "@/lib/bot/db.server";
import { subscriptionBase } from "@/lib/bot/subscription";
it("stored '-' uses the existing panel-domain fallback, never a '-' host", () => {
  const s = mapServer({
    panel_url: "https://panel.example.com:2053",
    sub_domain: "-",
    sub_port: 2096,
    sub_path: "sub",
    sub_use_tls: true,
  });
  expect(subscriptionBase(s)).toBe("https://panel.example.com:2096/sub/");
  expect(subscriptionBase({ ...s, subDomain: null })).toBe(subscriptionBase(s));
});
