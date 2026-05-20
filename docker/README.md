# AATITHYA360 VPS & Production Deployment Guide

This directory houses the containerized deployment blueprints and proxy servers to spin up the production **AATITHYA360** ecosystem.

## Architecture Topology

The deployment maps a multi-tier structure inside an isolated Docker internal network, routed through a secured, rate-limited Nginx reverse proxy:

```mermaid
graph TD
    Client[Internet Browser / Search Bots] -->|Port 80/443| Nginx[Nginx Reverse Proxy]
    Nginx -->|Domain Route| Web[Next.js Web Client: Port 3000]
    Nginx -->|API Route| API[NestJS App Server: Port 4000]
    API -->|Data Reads/Writes| PG[(PostgreSQL Database)]
    API -->|Caching & BullMQ Jobs| Redis[(Redis Memory Broker)]
```

---

## Prerequisites (Hostinger VPS / Ubuntu 22.04 LTS)

Ensure the following packages are active on your virtual private server before deploying:

1. **Docker Engine**: `>= 24.0.0`
2. **Docker Compose**: `>= 2.20.0`
3. **Let's Encrypt Certbot**: For automated SSL administration.
4. **DNS Setup**:
   - `A` Record mapping `aatithya360.com` to your VPS Public IP.
   - `A` Record mapping `www.aatithya360.com` to your VPS Public IP.
   - `A` Record mapping `api.aatithya360.com` to your VPS Public IP.

---

## Step-by-Step Deployment Protocol

### Step 1: Clone Repository & Setup Environmental Parameters
Connect via SSH to your VPS and navigate to the project directory:
```bash
cd /var/www/aatithya360
```
Create a production `.env` file at the root containing the credentials matching those defined in `docker-compose.yml`:
```env
GOOGLE_CLIENT_ID=your_real_google_client_id
GOOGLE_CLIENT_SECRET=your_real_google_client_secret
RAZORPAY_KEY_ID=your_production_razorpay_key_id
RAZORPAY_KEY_SECRET=your_production_razorpay_key_secret
EMAIL_HOST=smtp.mailgun.org
EMAIL_PORT=587
EMAIL_USER=postmaster@aatithya360.com
EMAIL_PASS=your_secured_smtp_pass
```

### Step 2: Establish Temporary ACME Nginx config (Bootstrap SSL)
Before generating SSL certificates, Nginx requires a simple virtual host to complete the Let's Encrypt challenge. 

1. Create a dummy certificate directory to prevent Nginx from failing to start due to missing certificates:
```bash
mkdir -p /etc/letsencrypt/live/aatithya360.com
openssl req -x509 -nodes -newkey rsa:2048 -days 1\
  -keyout /etc/letsencrypt/live/aatithya360.com/privkey.pem \
  -out /etc/letsencrypt/live/aatithya360.com/fullchain.pem \
  -subj '/CN=localhost'
```

2. Build and launch the container ecosystem:
```bash
docker compose up -d --build
```

3. Reconcile the database tables and apply migrations:
```bash
docker compose exec api npm run db:migrate
docker compose exec api npm run db:seed
```

### Step 3: Procure Let's Encrypt Production SSL Certificates
Now that Nginx is running and listening on port 80, issue the Certbot challenge:
```bash
docker run -it --rm --name certbot \
  -v "/var/www/aatithya360/docker/certbot/conf:/etc/letsencrypt" \
  -v "/var/www/aatithya360/docker/certbot/www:/var/www/certbot" \
  certbot/certbot certonly --webroot -w /var/www/certbot \
  -d aatithya360.com -d www.aatithya360.com -d api.aatithya360.com \
  --email domains@aatithya360.com --agree-tos --no-eff-email
```

Once the certificates are generated, Certbot will save the actual `.pem` files, replacing the dummy certificates in your volume mount.

### Step 4: Reload Nginx Gateway Proxy
Reload Nginx to read the genuine secure certificates and activate full HTTPS and HSTS protocols:
```bash
docker compose exec nginx nginx -s reload
```

---

## Alternative PM2 Local Deployment (Non-Docker Method)

If you prefer to run services bare-metal on the Hostinger VPS using **PM2** process supervisor, follow these steps:

1. **Install Node.js 20 & PM2 Globally**:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt-get install -y nodejs
   sudo npm install pm2 -g
   ```

2. **Launch PostgreSQL & Redis locally on the VPS**:
   ```bash
   sudo apt install postgresql redis-server -y
   ```

3. **Install Dependencies and Compile Applications**:
   ```bash
   npm install
   npm run db:migrate
   npm run db:seed
   npm run build:api
   npm run build:web
   ```

4. **Create a `ecosystem.config.js` File**:
   Create this file at the root of the workspace:
   ```javascript
   module.exports = {
     apps: [
       {
         name: 'aatithya-api',
         script: 'apps/api/dist/src/main.js',
         env: {
           PORT: 4000,
           DATABASE_URL: 'postgresql://aatithya_admin:pass@localhost:5432/aatithya_prod',
           NODE_ENV: 'production'
         }
       },
       {
         name: 'aatithya-web',
         script: 'node_modules/next/dist/bin/next',
         args: 'start apps/web -p 3000',
         env: {
           NODE_ENV: 'production',
           NEXT_PUBLIC_API_URL: 'https://api.aatithya360.com'
         }
       }
     ]
   };
   ```

5. **Spin up using PM2**:
   ```bash
   pm2 start ecosystem.config.js
   pm2 save
   pm2 startup
   ```

---

## Production Health Maintenance & Diagnostics

- **Inspect Running Container Statuses**:
  ```bash
  docker compose ps
  ```
- **Inspect Live Event Log Streams**:
  ```bash
  docker compose logs -f api
  ```
- **Force Database Schema Refactoring**:
  ```bash
  docker compose exec api npx prisma db push
  ```
- **Cronjob for Automated Certificate Renewal**:
  Add this line to your crontab (`crontab -e`) to execute certificate checkups twice every month automatically:
  ```cron
  0 0 1,15 * * docker run --rm -v "/var/www/aatithya360/docker/certbot/conf:/etc/letsencrypt" -v "/var/www/aatithya360/docker/certbot/www:/var/www/certbot" certbot/certbot renew && docker compose exec nginx nginx -s reload
  ```
