# LEMON Manuals MCP docs

This branch moves the LEMON Manuals MCP docs from Mintlify to **Astro + Starlight** so they can be built and hosted independently. Starlight uses `src/content/docs/` for documentation pages and Astro generates the production site.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The generated static site is placed in `dist/`.

## UGREEN NAS + Cloudflare Tunnel

The intended NAS deployment is:

```
Internet
   |
Cloudflare
   |
Cloudflare Tunnel (outbound connection)
   |
cloudflared container
   |
docs container
   |
Nginx serving Astro's dist/
```

Cloudflare Tunnel uses outbound connections, so the NAS does not need an inbound port-forwarding rule. Cloudflare's current Docker guidance recommends a remotely-managed tunnel.

### 1. Create the Cloudflare tunnel

In Cloudflare:

1. Add your domain to Cloudflare.
2. Go to **Networking → Tunnels**.
3. Create a remotely-managed tunnel.
4. Add a published application route.
5. Set the public hostname to something such as `docs.yourdomain.com`.
6. Set the service URL to `http://docs:80`.

Cloudflare's published-application route maps the public hostname to the local service.

### 2. Put the tunnel token in an environment file

Copy `.env.example` to `.env` and replace the placeholder:

```bash
cp .env.example .env
```

Do **not** commit the real token.

### 3. Deploy on the NAS

From the repository directory:

```bash
docker compose up -d --build
```

Check the containers:

```bash
docker compose ps
docker compose logs -f cloudflared
```

The Cloudflare tunnel and the docs container share a private Docker network. The docs container is not published directly to the NAS host, so there is no need to expose port 80 or 443 to your LAN/router.

### 4. DNS / hostname

Use the hostname configured in the Cloudflare tunnel, for example:

```
https://docs.yourdomain.com
```

Cloudflare handles the public HTTPS endpoint and sends traffic through the tunnel to the NAS.

## Files

- `src/content/docs/` — documentation
- `src/assets/logo/` — light/dark branding
- `src/components/mintlify/` — Starlight versions of the Mintlify components used by the pages
- `src/styles/custom.css` — colors
- `nginx.conf` — web server settings
- `astro.config.mjs` — Starlight configuration
- `Dockerfile` — production image
- `docker-compose.yml` — NAS + Cloudflare deployment
- `.env.example` — tunnel-token template

The pages were copied from the `master` branch, which Mintlify deploys. After switching over, edit them here: later Mintlify edits on `master` do not carry across. The root `docs.json`, `index.mdx` and `quickstart.mdx` are the unused starter files.
