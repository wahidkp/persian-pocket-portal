// The scheduler tick, called once per minute by the managed schedule (see src/lib/bot/sched-engine.ts).
import { createFileRoute } from "@tanstack/react-router";
import { authenticateCronRequest } from "@/integrations/supabase/cron-auth";
import { botToken } from "@/lib/bot";
import { runTick } from "@/lib/bot/sched-engine";

export const Route = createFileRoute("/api/public/cron/tick")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const authFailure = await authenticateCronRequest(request);
        if (authFailure) return authFailure;
        const result = await runTick(botToken());
        return Response.json(result);
      },
    },
  },
});
