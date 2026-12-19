# Subscriptions (future)

Already in place: `access: free|pro` on posts and sims, `src/lib/access.ts`, and `premium-sims/` kept
out of the public build. The workflow uploads it to `<VPS_PATH>-premium/`.

To switch on later:
1. Add a small auth service (login, Stripe/Lemon Squeezy webhook -> marks user as pro, session cookie).
2. Caddy/Nginx: route `/premium/<id>/` through `forward_auth` to that service, then serve from the premium folder.
3. Set `SUBSCRIPTIONS_ENABLED = true` and make `getUser()` read the session.
NOTE: gated post BODIES are still in the static build today; before charging for articles, move pro post
content behind the same protected path. Pro SIMULATIONS are already protected by design.
