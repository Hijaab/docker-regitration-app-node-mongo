# FROM node

# ENV MONGO_DB_USERNAME=admin \
#     MONGO_DB_PASSWORD=qwerty 

# RUN mkdir -p testapp

# COPY . /testapp

# CMD ["node", "testapp/server.js"]


FROM node:18-alpine

WORKDIR /testapp

COPY package*.json ./
RUN npm install

COPY . .

CMD ["node", "server.js"]