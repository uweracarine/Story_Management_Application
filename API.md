# API Documentation

## Authentication Endpoints

### Login User
**POST** `/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "accessToken": "eyJhbGcOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Status Codes:**
- `200` - Login successful
- `401` - Invalid credentials
- `400` - Missing email or password

---

## Story Management Endpoints

### Get All Stories
**GET** `/stories`

**Response:**
```json
[
  {
    "id": 1,
    "authorName": "John Doe",
    "content": "Story content here..."
  }
]
```

**Status Codes:**
- `200` - Success
- `500` - Server error

---

### Get Single Story
**GET** `/stories/:id`

**URL Parameters:**
- `id` (required) - Story ID

**Response:**
```json
{
  "id": 1,
  "authorName": "John Doe",
  "content": "Story content here..."
}
```

**Status Codes:**
- `200` - Success
- `404` - Story not found
- `500` - Server error

---

### Create Story
**POST** `/stories`

**Request Body:**
```json
{
  "authorName": "John Doe",
  "content": "This is my story..."
}
```

**Response:**
```json
{
  "id": 6,
  "authorName": "John Doe",
  "content": "This is my story..."
}
```

**Status Codes:**
- `201` - Story created
- `400` - Invalid input
- `500` - Server error

---

### Update Story
**PUT** `/stories/:id`

**URL Parameters:**
- `id` (required) - Story ID

**Request Body:**
```json
{
  "authorName": "Updated Author",
  "content": "Updated content..."
}
```

**Response:**
```json
{
  "id": 1,
  "authorName": "Updated Author",
  "content": "Updated content..."
}
```

**Status Codes:**
- `200` - Story updated
- `404` - Story not found
- `400` - Invalid input
- `500` - Server error

---

### Delete Story
**DELETE** `/stories/:id`

**URL Parameters:**
- `id` (required) - Story ID

**Response:**
```json
{
  "id": 1,
  "message": "Story deleted successfully"
}
```

**Status Codes:**
- `200` - Story deleted
- `404` - Story not found
- `500` - Server error

---

## Error Response Format

All error responses follow this format:

```json
{
  "error": "Error message",
  "status": 400,
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

## Base URL

- **Development**: `https://sms-express-app-1-production-a843.up.railway.app`
- **Local**: `http://localhost:3000` (when running backend locally)

---

## Authentication

- Include access token in request headers: `Authorization: Bearer {token}`
- Token is stored in localStorage after login
- Token is sent automatically with API requests via Axios interceptors

---

## Rate Limiting

Currently no rate limiting implemented. To be added in future versions.

---

## Versioning

Current API Version: **v1.0.0**

Future versions will use `/api/v2/` prefix for breaking changes.
