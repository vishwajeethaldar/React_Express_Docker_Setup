# Use an official Node.js runtime as a parent image
FROM node:24.3.0-alpine

# Set the working directory in the container
WORKDIR /app

# Copy package.json and package-lock.json to leverage Docker cache
COPY package*.json ./

# Install application dependencies
RUN npm install

# Copy the rest of the application source code
COPY . .

# Make port 5000 available to the world outside this container
EXPOSE 5001

# Define the command to run the app
CMD ["node", "index.js"]
