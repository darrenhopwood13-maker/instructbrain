import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * The front door is the Instruct family launcher, not the instructBrain
 * product page.
 *
 * Dal's call, 30 November 2026: someone who opens instructbrain.com should
 * understand the whole family in one screen - four products, the promo reel
 * for each, and a link they can send on. The product page still exists, at
 * /brain, but it is no longer what a stranger lands on.
 *
 * A redirect rather than a duplicate render: the launcher stays the single
 * implementation in routes/hub.tsx, so the tiles, the share sheet and the
 * reels can never drift between two copies of the same page.
 */
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/hub" });
  },
});
