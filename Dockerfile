# ===== Stage 1 : build =====
FROM node:20-alpine AS builder

WORKDIR /app

# Install bun for fast install (matches lockfile)
RUN npm install -g bun@1.3.3

# Copy manifests first for cache
COPY package.json bun.lockb* ./

RUN bun install --frozen-lockfile || bun install

# Copy source
COPY . .

# Build
RUN bun run build

# ===== Stage 2 : serve via nginx =====
FROM nginx:1.27-alpine AS runner

# Custom nginx conf for SPA fallback
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Static files
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost/ >/dev/null || exit 1

CMD ["nginx", "-g", "daemon off;"]
