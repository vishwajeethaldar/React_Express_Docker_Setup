# Stage 1: Build the React application
FROM node:24.3.0-alpine AS builder

WORKDIR /app

# Copy package.json and install dependencies
COPY package.json ./
COPY package-lock.json ./
RUN npm install

# Copy the rest of the application source code
COPY . .

# Build the production-ready static files
RUN npm run build

# Stage 2: Serve the static files with a lightweight server (nginx)
FROM nginx:stable-alpine

# Copy the built files from the 'builder' stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Nginx listens on port 80 by default
EXPOSE 80

# When the container starts, nginx will run automatically
CMD ["nginx", "-g", "daemon off;"]
