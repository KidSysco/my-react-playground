# Dockerfile  (single-stage is fine & simple for development)

FROM node:24-slim

# Add a non-root user (good practice, matches node images)
USER node

WORKDIR /app

# Copy package files first → better caching
COPY --chown=node:node package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the source code
COPY --chown=node:node . .

# Expose Vite's default dev port
EXPOSE 5173

# Run the Vite dev server
CMD ["npm", "run", "dev"]