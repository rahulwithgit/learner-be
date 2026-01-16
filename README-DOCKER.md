# Backend Docker Build Guide

## Prerequisites

1. Docker installed and running
2. DockerHub account
3. Logged in to DockerHub: `docker login`

## Configuration

Set your DockerHub username as an environment variable:

```bash
export DOCKERHUB_USERNAME=your-dockerhub-username
```

Or edit `build.sh` and change:
```bash
DOCKERHUB_USERNAME="your-dockerhub-username"
```

## Building and Pushing

Run the build script with a version number:

```bash
./build.sh <version>
```

### Examples

```bash
# Build and push version 1.0.0
./build.sh 1.0.0

# Build and push version 2.1.3
./build.sh 2.1.3

# Build and push latest
./build.sh latest
```

The script will:
1. Build the Docker image with the specified version tag
2. Also tag it as `latest`
3. Push both tags to DockerHub

## Image Tags

After building, your images will be available as:
- `your-dockerhub-username/dsa-sheet-backend:<version>`
- `your-dockerhub-username/dsa-sheet-backend:latest`

## Pulling the Image

```bash
docker pull your-dockerhub-username/dsa-sheet-backend:1.0.0
docker pull your-dockerhub-username/dsa-sheet-backend:latest
```

## Running the Container

```bash
docker run -d \
  --name dsa-sheet-backend \
  -p 5002:5002 \
  -e MONGODB_URI=mongodb://host.docker.internal:27017/dsa-sheet \
  -e JWT_SECRET=your-secret-key \
  your-dockerhub-username/dsa-sheet-backend:1.0.0
```

