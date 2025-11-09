FROM node:18-alpine

# Create app directory and give permission to node user
RUN mkdir -p /usr/src/node-app && chown -R node:node /usr/src/node-app

WORKDIR /usr/src/node-app

# Copy only package files first for caching
COPY package.json yarn.lock ./

# Switch to non-root user
USER node

# Install dependencies
RUN yarn install --pure-lockfile

# Copy the rest of the application code
COPY --chown=node:node . .

EXPOSE 3000

# Start the app
CMD ["yarn", "start"]
