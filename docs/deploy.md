# Deploy (GitHub -> VPS)

1. Create a GitHub repo, then in this folder: `git remote add origin <url>` and `git push -u origin main`.
2. VPS (Ubuntu): create a deploy user, install Caddy, point your domain's DNS A record at the VPS.
   Caddyfile example:
   ```
   yourdomain.com {
     root * /var/www/learnwithsim
     file_server
     encode gzip
   }
   ```
3. Create an SSH key pair for deploys (on your own, outside this repo). Put the public key in the
   deploy user's `~/.ssh/authorized_keys`.
4. GitHub repo -> Settings -> Secrets and variables -> Actions:
   Secrets: `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY` (private key), `VPS_PATH` (e.g. /var/www/learnwithsim)
   Variables: `SITE_URL`, `PUBLIC_BOOKING_URL`, `PUBLIC_COMMUNITY_URL`, `PUBLIC_GISCUS_*`.
5. Push to `main`: the site builds and uploads automatically.

## GitHub Pages (current)
Site: https://devbots2.github.io/learnwithsim/ . Repo Settings -> Pages -> Source = GitHub Actions.
Every push to `main` runs `.github/workflows/pages.yml`. The VPS workflow (`deploy-vps.yml`) is manual-only for later.
