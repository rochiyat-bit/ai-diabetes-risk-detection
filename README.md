# 🩺 DiabetesCheck - Aplikasi Screening Risiko Diabetes

Platform screening risiko diabetes yang membantu mendeteksi potensi diabetes sejak dini. Aplikasi fullstack modern yang dibangun dengan Next.js 14+, TypeScript, PostgreSQL, dan Sequelize ORM.

## 🌟 Fitur Utama

- ✅ **Multi-Step Screening Form** - Form screening yang user-friendly dengan 3 tahap
- 📊 **Risk Assessment** - Algoritma penilaian risiko berbasis faktor kesehatan
- 🎯 **Personalized Recommendations** - Rekomendasi kesehatan yang dipersonalisasi
- 📈 **History Tracking** - Tracking riwayat screening per email
- 📱 **Responsive Design** - Optimal di desktop, tablet, dan mobile
- 🎨 **Modern UI** - Menggunakan shadcn/ui dan Tailwind CSS
- 🔐 **Type-Safe** - Full TypeScript dengan strict mode
- 🗄️ **PostgreSQL Database** - Database relasional yang robust

## 🛠️ Tech Stack

### Frontend
- **Next.js 14+** - React framework dengan App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Re-usable component library
- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **Chart.js** - Data visualization

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **PostgreSQL** - Relational database
- **Sequelize ORM** - Database ORM
- **UUID** - Unique identifiers

## 📋 Prerequisites

Sebelum memulai, pastikan Anda telah menginstall:

- **Node.js** >= 18.0.0
- **npm** atau **yarn**
- **PostgreSQL** >= 12

## 🚀 Installation

### 1. Clone Repository

```bash
git clone <repository-url>
cd ai-diabetes-risk-detection
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment Variables

Salin file `.env.example` menjadi `.env.local`:

```bash
cp .env.example .env.local
```

Edit `.env.local` dengan konfigurasi database Anda:

```env
# Database Configuration
DATABASE_URL=postgresql://user:password@localhost:5432/diabetes_screening

# Application Configuration
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Database Connection Pool
DB_POOL_MAX=5
DB_POOL_MIN=0
DB_POOL_ACQUIRE=30000
DB_POOL_IDLE=10000
```

### 4. Setup Database

#### Create Database

```bash
# Login ke PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE diabetes_screening;

# Exit psql
\q
```

#### Run Migrations

```bash
npm run db:migrate
```

#### (Optional) Seed Data

```bash
npm run db:seed
```

### 5. Run Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## 📂 Project Structure

```
ai-diabetes-risk-detection/
├── app/                          # Next.js App Router
│   ├── (marketing)/             # Marketing pages group
│   │   └── info/                # Info page
│   ├── api/                     # API routes
│   │   ├── users/              # User endpoints
│   │   ├── screenings/         # Screening endpoints
│   │   └── stats/              # Statistics endpoints
│   ├── screening/              # Screening form page
│   ├── result/[id]/            # Result detail page
│   ├── history/                # History page
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Landing page
│   └── globals.css             # Global styles
├── components/                  # React components
│   ├── ui/                     # shadcn/ui components
│   ├── forms/                  # Form components
│   ├── results/                # Result components
│   ├── layout/                 # Layout components
│   └── shared/                 # Shared components
├── lib/                        # Utility libraries
│   ├── db/                     # Database configuration
│   │   ├── models/            # Sequelize models
│   │   ├── sequelize.ts       # Sequelize instance
│   │   └── init.ts            # Database initialization
│   ├── validations/           # Zod validation schemas
│   ├── utils/                 # Utility functions
│   │   ├── risk-calculator.ts # Risk scoring algorithm
│   │   ├── recommendations.ts # Recommendation generator
│   │   └── formatters.ts      # Data formatters
│   ├── constants.ts           # App constants
│   └── utils.ts               # General utilities
├── types/                      # TypeScript type definitions
├── scripts/                    # Database scripts
│   ├── migrate.js             # Migration script
│   ├── seed.js                # Seeding script
│   └── reset.js               # Database reset script
├── hooks/                      # React hooks
├── public/                     # Static assets
├── .env.example               # Environment variables template
├── .env.local                 # Local environment (gitignored)
├── next.config.js             # Next.js configuration
├── tailwind.config.ts         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies and scripts
```

## 🗄️ Database Schema

### Table: users

| Column      | Type      | Description           |
|-------------|-----------|----------------------|
| id          | UUID      | Primary key          |
| email       | VARCHAR   | Unique email         |
| full_name   | VARCHAR   | Full name            |
| created_at  | TIMESTAMP | Creation timestamp   |
| updated_at  | TIMESTAMP | Update timestamp     |

### Table: health_screenings

| Column               | Type      | Description              |
|---------------------|-----------|--------------------------|
| id                  | UUID      | Primary key              |
| user_id             | UUID      | Foreign key to users     |
| age                 | INTEGER   | Age (1-120)              |
| gender              | ENUM      | 'male' or 'female'       |
| bmi                 | DECIMAL   | Body Mass Index (10-50)  |
| waist_circumference | DECIMAL   | Waist in cm (40-200)     |
| has_family_history  | BOOLEAN   | Family history of diabetes |
| physical_activity   | ENUM      | 'low', 'medium', 'high'  |
| diet_quality        | ENUM      | 'poor', 'fair', 'good', 'excellent' |
| smoking_status      | ENUM      | 'never', 'former', 'current' |
| blood_pressure      | ENUM      | 'normal', 'elevated', 'high' |
| cholesterol_level   | ENUM      | 'normal', 'borderline', 'high' |
| risk_score          | DECIMAL   | Calculated risk (0-100)  |
| risk_category       | ENUM      | 'low', 'moderate', 'high', 'very_high' |
| recommendations     | TEXT      | JSON string of recommendations |
| created_at          | TIMESTAMP | Creation timestamp       |
| updated_at          | TIMESTAMP | Update timestamp         |

## 📡 API Documentation

### POST /api/users

Create or find user by email.

**Request Body:**
```json
{
  "email": "user@example.com",
  "full_name": "John Doe"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "full_name": "John Doe",
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  },
  "message": "User created successfully"
}
```

### POST /api/screenings

Submit a new health screening.

**Request Body:**
```json
{
  "email": "user@example.com",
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

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "user_id": "uuid",
    "age": 45,
    "risk_score": 65,
    "risk_category": "high",
    "recommendations": [...],
    ...
  },
  "message": "Screening completed successfully"
}
```

### GET /api/screenings/[id]

Get screening detail by ID.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "risk_score": 65,
    "risk_category": "high",
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "full_name": "John Doe"
    },
    "recommendations": [...]
  }
}
```

### GET /api/screenings/user/[email]

Get all screenings by user email.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "risk_score": 65,
      "risk_category": "high",
      "created_at": "2024-01-01T00:00:00.000Z",
      ...
    }
  ]
}
```

### GET /api/stats

Get public statistics.

**Response:**
```json
{
  "success": true,
  "data": {
    "total_screenings": 100,
    "risk_distribution": {
      "low": 30,
      "moderate": 40,
      "high": 20,
      "very_high": 10
    },
    "average_risk_score": 45.5
  }
}
```

## 🧮 Risk Scoring Algorithm

Algoritma scoring menggunakan bobot sebagai berikut:

| Faktor                | Bobot Maksimal |
|----------------------|----------------|
| Age                  | 15 points      |
| BMI                  | 20 points      |
| Waist Circumference  | 15 points      |
| Family History       | 20 points      |
| Physical Activity    | 10 points      |
| Diet Quality         | 10 points      |
| Smoking Status       | 5 points       |
| Blood Pressure       | 10 points      |
| Cholesterol Level    | 10 points      |
| **TOTAL**            | **100 points** |

### Risk Categories

| Kategori      | Score Range |
|--------------|-------------|
| Low          | 0 - 24      |
| Moderate     | 25 - 49     |
| High         | 50 - 74     |
| Very High    | 75 - 100    |

## 📜 Available Scripts

### Development

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
```

### Database

```bash
npm run db:migrate # Run database migrations
npm run db:seed    # Seed database with sample data
npm run db:reset   # Reset database (drop all tables)
```

## 🧪 Testing

### Manual Testing Checklist

- [ ] User can create account via screening form
- [ ] Form validation works correctly
- [ ] BMI calculator computes accurately
- [ ] Risk score calculates correctly
- [ ] Recommendations are personalized
- [ ] Result page displays properly
- [ ] History page shows user's screenings
- [ ] Responsive on mobile devices
- [ ] API endpoints return correct data
- [ ] Error handling works as expected

## 🚀 Deployment

### Environment Setup

1. Set up PostgreSQL database (Supabase, Railway, Neon, atau AWS RDS)
2. Configure environment variables di platform deployment
3. Run migrations: `npm run db:migrate`

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Deploy to Other Platforms

Aplikasi ini compatible dengan platform deployment lain seperti:
- Railway
- Render
- DigitalOcean App Platform
- AWS Amplify

## 🔒 Security

- ✅ Input sanitization dengan Zod
- ✅ SQL injection prevention via Sequelize
- ✅ XSS prevention via React auto-escaping
- ✅ HTTPS enforced di production
- ✅ Environment variables untuk sensitive data
- ✅ Rate limiting (recommended untuk production)

## 📊 Performance

- **Lighthouse Score**: Target 90+ pada semua metrik
- **First Contentful Paint**: < 1.8s
- **Time to Interactive**: < 3.8s
- **Server Response Time**: < 600ms

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **DiabetesCheck Team**

## 🙏 Acknowledgments

- Data diabetes Indonesia dari RISKESDAS
- Algoritma screening berdasarkan standar internasional
- shadcn/ui untuk komponen UI yang beautiful
- Komunitas Next.js dan TypeScript

## 📧 Contact

Untuk pertanyaan atau dukungan, hubungi: info@diabetescheck.id

## ⚠️ Disclaimer

**Penting:** Aplikasi ini hanya untuk tujuan edukasi dan screening awal. Hasil screening bukan merupakan diagnosis medis. Selalu konsultasikan dengan tenaga medis profesional untuk diagnosis dan treatment yang akurat.

---

Made with ❤️ by DiabetesCheck Team
