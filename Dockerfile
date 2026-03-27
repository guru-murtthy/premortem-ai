# ─────────────────────────────────────────
#  PremortemAI Backend — Dockerfile
#  Used for Cloud Run / any container host
# ─────────────────────────────────────────

FROM node:20-alpine AS base
WORKDIR /app

# Install dependencies (production only)
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

# Copy source
COPY server.js ./

# Create public dir for optional static serving
RUN mkdir -p public

# Cloud Run uses PORT env var (default 8080)
ENV PORT=8080
ENV NODE_ENV=production

EXPOSE 8080

# Health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s \
  CMD wget -qO- http://localhost:${PORT}/api/ping || exit 1

CMD ["node", "server.js"]
