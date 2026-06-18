

# Student Registration Portal (Node.js + MongoDB + Docker)

A full-stack **Student Registration System** built using **Node.js, Express, MongoDB**, containerized with **Docker & Docker Compose**.

Users can register with their email, name, and password through a simple UI. Data is stored in MongoDB and can be managed using Mongo Express.

---

# Live Docker Image

Docker Hub Image:
`[hijaab/registration-app-node-mongo](https://hub.docker.com/r/hijaab/registration-app-node-mongo)`
Pull it using:

```bash id="r1"
docker pull hijaab/registration-app-node-mongo:latest
```

---

# Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongo Express
* HTML5 + CSS3
* Docker
* Docker Compose

---

# Project Structure

```
registration-app-node-mongo/
│
├── public/              # Frontend (HTML/CSS)
├── server.js           # Backend logic
├── Dockerfile
├── docker-compose.yml
├── package.json
└── README.md
```

---

# How to Run with Docker Compose

### Clone the repository

```bash id="r2"
git clone https://github.com/hijaab/registration-app-node-mongo.git
cd registration-app-node-mongo
```

---

### Start containers

```bash id="r3"
docker-compose up -d
```

---

### Open in browser

* Frontend:
  [http://localhost:5050](http://localhost:5050)

* Mongo Express:
  [http://localhost:8081](http://localhost:8081)

---

# How to Run Docker Image Only (Node App)

If you only want the app:

```bash id="r4"
docker run -p 5050:5050 hijaab/registration-app-node-mongo:latest
```

---

# Environment Variables

MongoDB connection:

```env id="r5"
MONGO_URL=mongodb://admin:qwerty@mongo:27017/?authSource=admin
```

---

# Docker Commands Used

### Build image

```bash id="r6"
docker build -t registration-app-node .
```

### Run containers

```bash id="r7"
docker-compose up -d
```

### Stop containers

```bash id="r8"
docker-compose down
```

---

# Features

* User registration form
* Store data in MongoDB
* Dockerized full-stack setup
* Persistent database using volumes
* Mongo Express dashboard
* Responsive UI

---

# Deployment Options

You can deploy this project on:

* Render (recommended for beginners)
* Railway
* AWS EC2 (Docker-based deployment)

---

# Author

Hijaab Sikander
Docker + Node.js Learning Project
GitHub: [https://github.com/your-username](https://github.com/your-username)
Docker Hub: [https://hub.docker.com/r/your-dockerhub-username](https://hub.docker.com/r/your-dockerhub-username)

---
