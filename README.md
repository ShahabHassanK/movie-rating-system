# 🎬 Movie Rating System

A full-stack MERN application for rating and reviewing movies, deployed on Kubernetes with auto-scaling capabilities.

## 📖 Overview

This project is a Movie Rating System built with the MERN stack (MongoDB, Express.js, React, Node.js) and deployed on a Kubernetes cluster using minikube. Users can register, login, and manage their movie ratings and reviews with full CRUD operations.

## ✨ Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Movie Management**: Add, edit, and delete movie ratings
- **Star Rating System**: Rate movies from 1 to 5 stars
- **Detailed Reviews**: Write comprehensive reviews for each movie
- **Responsive Design**: Modern UI with glassmorphism effects
- **Auto-scaling**: Kubernetes HPA for automatic pod scaling based on traffic
- **Cloud Database**: MongoDB Atlas integration for persistent data storage

## 🛠️ Technology Stack

### Backend
- **Node.js** with Express.js
- **MongoDB Atlas** for database
- **JWT** for authentication
- **bcryptjs** for password hashing

### Frontend
- **React** 18
- **React Router** for navigation
- **Axios** for API calls
- **Modern CSS** with gradients and animations

### DevOps
- **Docker** for containerization
- **Kubernetes** for orchestration
- **minikube** for local cluster
- **HorizontalPodAutoscaler** for auto-scaling
- **ngrok** for external access

## 📁 Project Structure

```
movie-rating-system/
├── backend/
│   ├── models/          # MongoDB models (User, Movie)
│   ├── routes/          # API routes (auth, movies)
│   ├── middleware/      # JWT authentication middleware
│   ├── server.js        # Express server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # React components (Navbar, MovieCard)
│   │   ├── pages/       # Pages (Auth, Dashboard)
│   │   └── utils/       # API config and utilities
│   └── package.json
├── k8s/
│   ├── configmap.yaml           # Environment variables
│   ├── web-deployment.yaml      # Web server deployment
│   ├── web-service.yaml         # NodePort service
│   └── hpa.yaml                 # HorizontalPodAutoscaler
├── Dockerfile           # Multi-stage Docker build
└── README.md
```

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)

### Backend Setup

```bash
cd backend
npm install
# Create .env file with your MongoDB credentials
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

The application will be available at `http://localhost:3000`

## 🐳 Docker Build

```bash
# Build the Docker image
docker build -t movie-rating-system:latest .

# Run the container
docker run -p 5000:5000 \
  -e MONGO_URI="your_mongodb_uri" \
  -e JWT_SECRET="your_jwt_secret" \
  movie-rating-system:latest
```

## ☸️ Kubernetes Deployment

For complete deployment instructions on AWS EC2 with minikube, see the [Deployment Guide](../deployment-guide.md).

### Quick Deploy

```bash
# Apply all configurations
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/web-deployment.yaml
kubectl apply -f k8s/web-service.yaml
kubectl apply -f k8s/hpa.yaml

# Verify deployment
kubectl get all
```

## 📊 Kubernetes Resources

### Deployment
- **Name**: `movie-web-deployment`
- **Replicas**: 2 (min) to 10 (max) with HPA
- **Image**: `movie-rating-system:latest`
- **Resources**: 
  - Requests: 100m CPU, 128Mi memory
  - Limits: 500m CPU, 512Mi memory

### Service
- **Name**: `movie-web-service`
- **Type**: NodePort
- **Port**: 5000
- **NodePort**: 30080

### HorizontalPodAutoscaler
- **Name**: `movie-web-hpa`
- **Metrics**: CPU (70%) and Memory (80%)
- **Min Replicas**: 2
- **Max Replicas**: 10

## 🌐 External Access

The application is exposed externally using ngrok tunnels:
1. **Web Application**: Access the Movie Rating System
2. **Kubernetes Dashboard**: Monitor cluster resources

## 🔒 Environment Variables

Required environment variables (stored in ConfigMap):

```yaml
MONGO_URI: MongoDB Atlas connection string
JWT_SECRET: Secret key for JWT token generation
NODE_ENV: production
PORT: 5000
```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Movies (Protected)
- `GET /api/movies` - Get all user's movies
- `POST /api/movies` - Add new movie
- `PUT /api/movies/:id` - Update movie
- `DELETE /api/movies/:id` - Delete movie

### Health Check
- `GET /health` - Application health status

## 🎨 UI Features

- **Gradient Background**: Purple gradient with glassmorphism
- **Star Rating**: Interactive 5-star rating system
- **Smooth Animations**: Hover effects and transitions
- **Responsive Cards**: Grid layout for movie cards
- **Inline Editing**: Edit movies without page reload

## 🔄 Auto-scaling

The HPA monitors CPU and memory usage:
- **Scale Up**: When CPU > 70% or Memory > 80%
- **Scale Down**: After 5 minutes of low usage
- **Max Pods**: 10
- **Min Pods**: 2

## 🧪 Testing

1. Register a new account
2. Login with credentials
3. Add a movie with rating and review
4. Edit the movie details
5. Delete the movie
6. Verify data persistence

## 📚 Assignment Requirements

This project fulfills the following requirements:
- ✅ MERN stack web application
- ✅ MongoDB for data persistence (Atlas)
- ✅ Docker containerization
- ✅ Kubernetes deployment and service YAMLs
- ✅ NodePort services for external access
- ✅ HorizontalPodAutoscaler for auto-scaling
- ✅ Deployed on minikube cluster
- ✅ External access via ngrok tunnels

## 🐛 Troubleshooting

See the [Deployment Guide](../deployment-guide.md) for detailed troubleshooting steps.

Common issues:
- **Pods not starting**: Check image is loaded in minikube
- **Service not accessible**: Verify minikube status and service
- **HPA not working**: Enable metrics-server addon
- **MongoDB connection**: Verify ConfigMap credentials

## 📄 License

This project is created for educational purposes as part of a DevOps course assignment.

## 👨‍💻 Author

Created for BDS 7 DevOps Assignment 4

---

**Note**: This application uses MongoDB Atlas (cloud database) instead of a local MongoDB deployment, which simplifies the Kubernetes setup and provides better reliability and persistence.
