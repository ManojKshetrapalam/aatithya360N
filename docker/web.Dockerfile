# Stage 1: Build Next.js application
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

RUN apk add --no-cache libc6-compat

# Copy root and workspace package files
COPY package*.json ./
COPY packages/database/package*.json ./packages/database/
COPY apps/web/package*.json ./apps/web/

# Install dependencies for the monorepo
RUN npm ci

# Copy the actual workspace source codes
COPY packages/database/ ./packages/database/
COPY apps/web/ ./apps/web/

# Build Next.js application
RUN npm run build:web

# Stage 2: Production runner
FROM node:20-alpine AS runner

WORKDIR /usr/src/app

ENV NODE_ENV=production

# Copy build files and node modules
COPY --from=builder /usr/src/app/package*.json ./
COPY --from=builder /usr/src/app/apps/web/package*.json ./apps/web/
COPY --from=builder /usr/src/app/apps/web/.next/ ./apps/web/.next/
COPY --from=builder /usr/src/app/apps/web/public/ ./apps/web/public/
COPY --from=builder /usr/src/app/node_modules/ ./node_modules/

# Expose Next.js client port
EXPOSE 3000

# Execute frontend server
CMD ["npx", "next", "start", "apps/web", "-p", "3000"]
