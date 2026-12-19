# premium-sims

Put PRO (paid) simulations here as `premium-sims/<id>/index.html`.
This folder is NOT inside `public/`, so it is never published by the static build.
The deploy workflow copies it to a protected path on the VPS; the web server serves it
only after an access check. See docs/subscriptions.md.
