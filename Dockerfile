# The website in site/, served at praxy.me/resources. Built from the repo root because it copies ../kits.
FROM node:22-slim
WORKDIR /app
COPY site/package.json site/package-lock.json site/
RUN npm ci --prefix site
COPY kits kits
COPY site site
RUN npm run build --prefix site
ENV NODE_ENV=production
WORKDIR /app/site
CMD ["npm", "start"]
