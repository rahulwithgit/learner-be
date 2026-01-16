#!/bin/bash

# Backend Docker Build and Push Script (Multi-Arch)
# Usage: ./build.sh <version>

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

if [ -z "$1" ]; then
    echo -e "${RED}Error: Version number is required${NC}"
    echo -e "${YELLOW}Usage: ./build.sh <version>${NC}"
    exit 1
fi

VERSION=$1

DOCKERHUB_USERNAME="${DOCKERHUB_USERNAME:-dockerstartrahul}"
IMAGE_NAME="${BACKEND_IMAGE_NAME:-dsa-sheet-backend}"

IMAGE_LATEST="${DOCKERHUB_USERNAME}/${IMAGE_NAME}:latest"
IMAGE_VERSIONED="${DOCKERHUB_USERNAME}/${IMAGE_NAME}:${VERSION}"

echo -e "${GREEN}=== Multi-Arch Docker Build ===${NC}"
echo -e "Image: ${IMAGE_VERSIONED}\n"

# Check Docker
if ! docker info > /dev/null 2>&1; then
    echo -e "${RED}Docker is not running${NC}"
    exit 1
fi

# Ensure buildx is available
if ! docker buildx inspect > /dev/null 2>&1; then
    echo -e "${YELLOW}Setting up docker buildx...${NC}"
    docker buildx create --use
fi

# Login reminder
if ! docker info | grep -q "Username"; then
    echo -e "${YELLOW}WARNING: Not logged in to Docker Hub${NC}"
    echo -e "${YELLOW}Run: docker login${NC}\n"
fi

# Build & Push
echo -e "${GREEN}Building & pushing multi-arch image...${NC}"

docker buildx build \
  --platform linux/amd64,linux/arm64 \
  -t "${IMAGE_VERSIONED}" \
  -t "${IMAGE_LATEST}" \
  -f Dockerfile \
  --push .

if [ $? -ne 0 ]; then
    echo -e "${RED}Build failed${NC}"
    exit 1
fi

echo -e "\n${GREEN}=== Build & Push Successful ===${NC}"
echo -e "✔ ${IMAGE_VERSIONED}"
echo -e "✔ ${IMAGE_LATEST}"

echo -e "\n${YELLOW}Pull from EC2:${NC}"
echo -e "docker pull ${IMAGE_LATEST}"
