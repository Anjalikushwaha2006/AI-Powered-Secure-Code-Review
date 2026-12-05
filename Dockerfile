
FROM node:22-bookworm-slim

# Install Python and virtual environment support
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    python3-venv \
    && rm -rf /var/lib/apt/lists/*

# Install Semgrep in a virtual environment
RUN python3 -m venv /opt/semgrep-venv \
    && /opt/semgrep-venv/bin/pip install --no-cache-dir semgrep

# Make Semgrep available in PATH
ENV PATH="/opt/semgrep-venv/bin:${PATH}"

# Copy backend dependencies
WORKDIR /app
COPY server/package*.json ./server/

WORKDIR /app/server
RUN npm ci --omit=dev

# Copy backend source and custom Semgrep rules
WORKDIR /app
COPY server ./server
COPY semgrep-rules.yml ./semgrep-rules.yml

# Start backend
WORKDIR /app/server
ENV NODE_ENV=production
EXPOSE 5000

CMD ["npm", "start"]
