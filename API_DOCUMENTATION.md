# 📡 API Documentation - DiabetesCheck

Complete API documentation untuk DiabetesCheck platform.

## Base URL

```
Development: http://localhost:3000/api
Production: https://yourdomain.com/api
```

## Authentication

Saat ini aplikasi tidak menggunakan authentication. Tracking user berdasarkan email address.

## Response Format

Semua endpoint mengembalikan JSON dengan format berikut:

### Success Response

```json
{
  "success": true,
  "data": {...},
  "message": "Optional success message"
}
```

### Error Response

```json
{
  "success": false,
  "error": "Error message",
  "details": [...] // Optional validation errors
}
```

## Endpoints

---

## 1. Users

### Create or Find User

**Endpoint:** `POST /api/users`

**Description:** Create new user atau find existing user berdasarkan email.

**Request Body:**

```json
{
  "email": "john.doe@example.com",
  "full_name": "John Doe"
}
```

**Validation Rules:**
- `email`: Required, valid email format
- `full_name`: Required, min 3 characters, max 100 characters

**Success Response (201):**

```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "john.doe@example.com",
    "full_name": "John Doe",
    "created_at": "2024-01-01T10:00:00.000Z",
    "updated_at": "2024-01-01T10:00:00.000Z"
  },
  "message": "User created successfully"
}
```

**Error Responses:**

400 - Validation Error:
```json
{
  "success": false,
  "error": "Validation error",
  "details": [
    {
      "path": ["email"],
      "message": "Format email tidak valid"
    }
  ]
}
```

---

## 2. Screenings

### Create Screening

**Endpoint:** `POST /api/screenings`

**Description:** Submit screening baru dan dapatkan hasil risk assessment.

**Request Body:**

```json
{
  "email": "john.doe@example.com",
  "full_name": "John Doe",
  "age": 45,
  "gender": "male",
  "bmi": 28.5,
  "waist_circumference": 95,
  "has_family_history": true,
  "physical_activity": "low",
  "diet_quality": "fair",
  "smoking_status": "former",
  "blood_pressure": "elevated",
  "cholesterol_level": "borderline"
}
```

**Validation Rules:**
- `email`: Required, valid email
- `full_name`: Required, 3-100 chars
- `age`: Required, integer, 1-120
- `gender`: Required, enum: 'male' | 'female'
- `bmi`: Required, decimal, 10-50
- `waist_circumference`: Required, decimal, 40-200
- `has_family_history`: Required, boolean
- `physical_activity`: Required, enum: 'low' | 'medium' | 'high'
- `diet_quality`: Required, enum: 'poor' | 'fair' | 'good' | 'excellent'
- `smoking_status`: Required, enum: 'never' | 'former' | 'current'
- `blood_pressure`: Required, enum: 'normal' | 'elevated' | 'high'
- `cholesterol_level`: Required, enum: 'normal' | 'borderline' | 'high'

**Success Response (201):**

```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "user_id": "550e8400-e29b-41d4-a716-446655440000",
    "age": 45,
    "gender": "male",
    "bmi": "28.50",
    "waist_circumference": "95.00",
    "has_family_history": true,
    "physical_activity": "low",
    "diet_quality": "fair",
    "smoking_status": "former",
    "blood_pressure": "elevated",
    "cholesterol_level": "borderline",
    "risk_score": "65.00",
    "risk_category": "high",
    "recommendations": [
      {
        "category": "Konsultasi Medis",
        "title": "Periksa gula darah Anda",
        "description": "Risiko Anda tinggi. Lakukan pemeriksaan...",
        "priority": "high"
      }
    ],
    "created_at": "2024-01-01T10:00:00.000Z",
    "updated_at": "2024-01-01T10:00:00.000Z",
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "email": "john.doe@example.com",
      "full_name": "John Doe"
    },
    "risk_result": {
      "score": 65,
      "category": "high",
      "factors": [
        {
          "category": "Usia",
          "points": 15,
          "description": "Usia ≥45 tahun meningkatkan risiko diabetes"
        }
      ],
      "recommendations": [...]
    }
  },
  "message": "Screening completed successfully"
}
```

### Get Screening by ID

**Endpoint:** `GET /api/screenings/[id]`

**Description:** Get detail screening berdasarkan ID.

**Parameters:**
- `id` (path): Screening UUID

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "user_id": "550e8400-e29b-41d4-a716-446655440000",
    "age": 45,
    "risk_score": "65.00",
    "risk_category": "high",
    "recommendations": [...],
    "created_at": "2024-01-01T10:00:00.000Z",
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "email": "john.doe@example.com",
      "full_name": "John Doe"
    }
  }
}
```

**Error Response (404):**

```json
{
  "success": false,
  "error": "Screening not found"
}
```

### Get Screenings by User Email

**Endpoint:** `GET /api/screenings/user/[email]`

**Description:** Get semua screening history untuk satu user.

**Parameters:**
- `email` (path): URL-encoded email address

**Example:**
```
GET /api/screenings/user/john.doe%40example.com
```

**Success Response (200):**

```json
{
  "success": true,
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440001",
      "user_id": "550e8400-e29b-41d4-a716-446655440000",
      "age": 45,
      "risk_score": "65.00",
      "risk_category": "high",
      "created_at": "2024-01-01T10:00:00.000Z",
      "user": {...},
      "recommendations": [...]
    },
    {
      "id": "550e8400-e29b-41d4-a716-446655440002",
      ...
    }
  ]
}
```

**Notes:**
- Results are sorted by `created_at DESC` (newest first)
- Returns empty array if no screenings found

---

## 3. Statistics

### Get Public Statistics

**Endpoint:** `GET /api/stats`

**Description:** Get statistik umum platform (public endpoint).

**Success Response (200):**

```json
{
  "success": true,
  "data": {
    "total_screenings": 1250,
    "risk_distribution": {
      "low": 450,
      "moderate": 500,
      "high": 200,
      "very_high": 100
    },
    "average_risk_score": 42.5
  }
}
```

---

## Error Codes

| Code | Description |
|------|-------------|
| 200  | Success |
| 201  | Created |
| 400  | Bad Request (validation error) |
| 404  | Not Found |
| 500  | Internal Server Error |

## Rate Limiting

**Development:** No rate limiting

**Production (Recommended):**
- 100 requests per 15 minutes per IP
- 10 POST requests per minute per IP

## Data Types

### Enums

**Gender:**
- `male`
- `female`

**Physical Activity:**
- `low` - Jarang olahraga
- `medium` - 1-3x per minggu
- `high` - 4-7x per minggu

**Diet Quality:**
- `poor` - Buruk
- `fair` - Cukup
- `good` - Baik
- `excellent` - Sangat Baik

**Smoking Status:**
- `never` - Tidak pernah
- `former` - Mantan perokok
- `current` - Perokok aktif

**Blood Pressure:**
- `normal` - <120/80
- `elevated` - 120-139/80-89
- `high` - ≥140/90

**Cholesterol Level:**
- `normal` - <200 mg/dL
- `borderline` - 200-239 mg/dL
- `high` - ≥240 mg/dL

**Risk Category:**
- `low` - Score 0-24
- `moderate` - Score 25-49
- `high` - Score 50-74
- `very_high` - Score 75-100

---

## Example Usage

### JavaScript/TypeScript (fetch)

```typescript
// Create screening
const response = await fetch('/api/screenings', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'john@example.com',
    full_name: 'John Doe',
    age: 45,
    gender: 'male',
    bmi: 28.5,
    waist_circumference: 95,
    has_family_history: true,
    physical_activity: 'low',
    diet_quality: 'fair',
    smoking_status: 'former',
    blood_pressure: 'elevated',
    cholesterol_level: 'borderline',
  }),
});

const data = await response.json();
console.log(data);
```

### cURL

```bash
# Create screening
curl -X POST http://localhost:3000/api/screenings \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "full_name": "John Doe",
    "age": 45,
    "gender": "male",
    "bmi": 28.5,
    "waist_circumference": 95,
    "has_family_history": true,
    "physical_activity": "low",
    "diet_quality": "fair",
    "smoking_status": "former",
    "blood_pressure": "elevated",
    "cholesterol_level": "borderline"
  }'

# Get screening by ID
curl http://localhost:3000/api/screenings/550e8400-e29b-41d4-a716-446655440001

# Get user screenings
curl http://localhost:3000/api/screenings/user/john%40example.com

# Get statistics
curl http://localhost:3000/api/stats
```

---

## Notes

- Semua timestamps dalam format ISO 8601 (UTC)
- UUIDs digunakan untuk semua primary keys
- Recommendations disimpan sebagai JSON string di database
- Email digunakan sebagai identifier untuk user tracking (no authentication)
