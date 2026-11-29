# Production Dockerfile for NirmanSathi Cloud Run Deployment
FROM node:20-alpine AS runner

WORKDIR /app

# Set production environment
ENV NODE_ENV=production
ENV PORT=8080

# Copy root and package definitions
COPY server/package*.json ./server/
RUN cd server && npm install --only=production

# Copy application files
COPY brief ./brief
COPY contract ./contract
COPY knowledge ./knowledge
COPY samples ./samples
COPY rule-engine ./rule-engine
COPY app ./app
COPY server ./server

EXPOSE 8080

CMD ["node", "server/src/server.js"]
