# CartoonForge Backend

## Environment Variables

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/cartoonforge

# OpenAI
OPENAI_API_KEY=sk-your-openai-api-key

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000

# Port
PORT=4000
```

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Start MongoDB:
```bash
docker run -d -p 27017:27017 --name cartoonforge-mongo mongo:7
```

3. Create `.env` file with your API keys

4. Run in development mode:
```bash
npm run start:dev
```

5. Open GraphQL Playground:
```
http://localhost:4000/graphql
```

## Docker

```bash
docker-compose up --build
```

## API Endpoints

### GraphQL Queries

```graphql
# Get all ads
query {
  ads(userId: "demo-user") {
    _id
    productDescription
    style
    imageUrl
    status
    createdAt
  }
}

# Get ad stats
query {
  adStats(userId: "demo-user") {
    total
    pending
    ready
    failed
  }
}

# Get videos
query {
  videos(userId: "demo-user") {
    _id
    platform
    videoUrl
    status
  }
}
```

### GraphQL Mutations

```graphql
# Create ad
mutation {
  createAd(input: {
    userId: "demo-user"
    productDescription: "Family-owned Italian restaurant"
    style: cartoon
  }) {
    _id
    status
  }
}

# Generate image
mutation {
  generateAdImage(id: "ad-id") {
    imageUrl
    publicId
  }
}

# Connect social account
mutation {
  createAccount(input: {
    userId: "demo-user"
    platform: tiktok
    accessToken: "your-token"
  }) {
    _id
  }
}
```

## Deploy to Render

1. Create Render account at render.com

2. Create a new Web Service

3. Connect your GitHub repo

4. Set build command: `npm run build`

5. Set start command: `npm run start:prod`

6. Add environment variables from `.env`

## Deploy to Railway

1. Create Railway account at railway.app

2. Link GitHub repo

3. Railway will auto-detect NestJS

4. Add environment variables

## Tech Stack

- NestJS + GraphQL + MongoDB
- OpenAI (DALL-E 3 for image generation)
- Cloudinary (image storage & CDN)
- TikTok/Instagram/YouTube APIs (video publishing)
