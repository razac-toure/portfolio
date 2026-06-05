FROM node:20-bullseye-slim

WORKDIR /app

RUN apt-get update \
  && apt-get install -y python3 make g++ libc6-dev libvips-dev \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json* ./

RUN npm install

COPY . .

EXPOSE 4321

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "4321"]
