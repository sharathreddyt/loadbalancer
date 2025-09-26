# Load Balancer Tutorial

A simple Node.js application with Nginx load balancing demonstration using Podman Compose.

## Overview

This project demonstrates how to set up a load balancer using:

- **Node.js/Express** - Backend application
- **Nginx** - Load balancer and reverse proxy
- **Podman Compose** - Container orchestration

## Architecture

```
Internet → Nginx (Port 8080) → Node.js App Replicas (Port 3000)
```

- **Nginx** runs on port 8080 and distributes requests
- **Node.js App** runs multiple replicas on port 3000
- **Load balancing** distributes requests across all app instances

## Project Structure

```
load-balancer/
├── docker-compose.yml    # Container orchestration
├── dockerfile           # Node.js app container
├── nginx.conf          # Nginx load balancer config
├── server.js           # Express application
├── package.json        # Node.js dependencies
└── README.md          # This file
```

## Features

- **Load Balancing**: Distributes requests across multiple app instances
- **Health Checks**: Built-in health endpoint
- **System Info**: Displays hostname, memory, CPU, and uptime
- **Container Scaling**: Easy to scale up/down replicas

## Prerequisites

- [Podman](https://podman.io/) installed
- [Podman Compose](https://github.com/containers/podman-compose) installed

## Quick Start

### 1. Clone and Setup

```bash
git clone <your-repo>
cd load-balancer
```

### 2. Start with Load Balancing

```bash
# Start 3 replicas with load balancing
podman compose up -d --scale load-balancer=3
```

### 3. Test the Application

```bash
# Access through load balancer
curl http://localhost:8080

# Check health
curl http://localhost:8080/health
```

## Usage

### Starting Services

```bash
# Start with 3 replicas (recommended)
podman compose up -d --scale load-balancer=3

# Start with 5 replicas
podman compose up -d --scale load-balancer=5

# Start with 1 replica (no load balancing)
podman compose up -d --scale load-balancer=1
```

### Testing Load Balancing

```bash
# Test request distribution (should show different hostnames)
for i in {1..10}; do
  curl -s http://localhost:8080 | jq '.hostname'
done
```

### Monitoring

```bash
# Check running containers
podman compose ps

# View logs
podman compose logs -f

# View specific service logs
podman compose logs load-balancer
podman compose logs nginx
```

### Stopping Services

```bash
# Stop all services
podman compose down

# Stop and remove volumes
podman compose down -v
```

## API Endpoints

### GET /

Returns system information and app details:

```json
{
  "message": "Hello from load balancer",
  "hostname": "container-id",
  "port": 3000,
  "timestamp": "2024-01-01T12:00:00.000Z",
  "uptime": 3600,
  "freeMemory": 1073741824,
  "totalMemory": 2147483648,
  "cpu": [...]
}
```

### GET /health

Returns health status:

```json
{
  "message": "Healthy",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## Configuration

### Environment Variables

- `PORT`: Application port (default: 3000)
- `NODE_ENV`: Environment mode (default: development)

### Scaling

The application supports dynamic scaling:

```bash
# Scale to 3 replicas
podman compose up -d --scale load-balancer=3

# Scale to 5 replicas
podman compose up -d --scale load-balancer=5
```

### Nginx Configuration

The `nginx.conf` file configures:

- **Upstream servers**: Points to load-balancer service
- **Load balancing**: Distributes requests across replicas
- **Proxy headers**: Preserves client information
- **Health checks**: Built-in health endpoint

## Troubleshooting

### Load Balancing Not Working

1. **Check replicas are running**:

   ```bash
   podman compose ps
   ```

2. **Verify different hostnames**:

   ```bash
   curl -s http://localhost:8080 | jq '.hostname'
   ```

3. **Check nginx logs**:
   ```bash
   podman compose logs nginx
   ```

### Port Issues

- **Port 8080**: Nginx load balancer (external access)
- **Port 3000**: Node.js app (internal container port)

### Common Issues

1. **Same hostname in all requests**: Only 1 replica running
2. **Connection refused**: Services not started
3. **Port already in use**: Stop other services using port 8080

## Development

### Local Development

```bash
# Install dependencies
yarn install

# Run locally
node server.js

# Access at http://localhost:3000
```

### Building Images

```bash
# Build app image
podman build -t load-balancer-app .

# Build and start
podman compose up -d --build --scale load-balancer=3
```

## Why Podman Compose?

This project uses Podman Compose instead of Docker Compose because:

1. **Rootless containers**: More secure
2. **No daemon**: Lighter resource usage
3. **Compatible**: Works with existing Docker Compose files

**Note**: The `deploy.replicas` feature doesn't work with Podman Compose, so we use the `--scale` command instead.

## Learning Objectives

This tutorial demonstrates:

- ✅ Container orchestration with Podman Compose
- ✅ Load balancing with Nginx
- ✅ Horizontal scaling of applications
- ✅ Service discovery and networking
- ✅ Health checks and monitoring
- ✅ Environment configuration

## Next Steps

- Add database integration
- Implement session persistence
- Add SSL/TLS termination
- Set up monitoring and metrics
- Implement blue-green deployments

## License

MIT License - feel free to use this for learning and experimentation!
