# Stage 1: Build NestJS application and shared database dependency
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

# Install system dependencies needed for native modules
RUN apk add --no-cache libc6-compat openssl

# Copy root and workspace package files
COPY package*.json ./
COPY packages/database/package*.json ./packages/database/
COPY apps/api/package*.json ./apps/api/

# Install dependencies for the monorepo
RUN npm ci

# Copy the actual workspace source codes
COPY packages/database/ ./packages/database/
COPY apps/api/ ./apps/api/

# Generate Prisma Client inside packages/database
RUN npx prisma generate --schema=packages/database/prisma/schema.prisma

# Build the NestJS API application
RUN npm run build:api

# Stage 2: Production runner
FROM node:20-alpine AS runner

WORKDIR /usr/src/app

RUN apk add --no-cache openssl

ENV NODE_ENV=production

# Copy built outputs and root package information
COPY --from=builder /usr/src/app/package*.json ./
COPY --from=builder /usr/src/app/packages/database/package*.json ./packages/database/
COPY --from=builder /usr/src/app/packages/database/node_modules/ ./packages/database/node_modules/
COPY --from=builder /usr/src/app/apps/api/package*.json ./apps/api/
COPY --from=builder /usr/src/app/apps/api/dist/ ./apps/api/dist/

# Copy all node_modules (required for workspaces and dependencies)
COPY --from=builder /usr/src/app/node_modules/ ./node_modules/

# Expose NestJS backend port
EXPOSE 4000

# Execute backend NestJS production runner
CMD ["node", "apps/api/dist/src/main.js"]
