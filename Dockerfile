# PROFESSIONAL COMPOSITE DOCKERFILE
# =================================

# STAGE 1: BUILD FRONTEND
# Builds the Vite project into a static bundle in /dist
FROM node:20-slim AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# STAGE 2: PRODUCTION RUNTIME
# Lightweight image with only essential dependencies for streaming
FROM node:20-slim
WORKDIR /app

# Install system binaries (ffmpeg for transcoding, python for yt-dlp)
RUN apt-get update && apt-get install -y \
    python3 \
    ffmpeg \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Install latest yt-dlp binary
RUN curl -L https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp -o /usr/local/bin/yt-dlp \
    && chmod a+rx /usr/local/bin/yt-dlp

# Set Production Environment Variables
ENV PORT=3001
ENV NODE_ENV=production

# Install only production node modules (removes devDependencies like vite)
COPY package*.json ./
RUN npm install --omit=dev

# Copy build artifacts from previous stage
COPY --from=builder /app/dist ./dist

# Copy core backend logic
# (Only copying specific files to keep the image slim)
COPY server.js extractor.js transcoder.js ./
COPY middleware ./middleware

# Expose standardized production port
EXPOSE 3001

# Start the CyberDown Core Engine
CMD ["node", "server.js"]
