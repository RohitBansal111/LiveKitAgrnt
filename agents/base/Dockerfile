FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Expose port (LiveKit agents typically use 8080)
EXPOSE 8080

# Start the agent
CMD ["node", "index.js"]
