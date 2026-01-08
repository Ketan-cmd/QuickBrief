# QuickBrief

<div align="center">

![QuickBrief](https://img.shields.io/badge/QuickBrief-PDF%20Summarizer-blue?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-15.4-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-6.13-2D3748?style=for-the-badge&logo=prisma)

**Transform lengthy PDF documents into concise, actionable insights with AI-powered summarization.**

[Demo](#) · [Report Bug](https://github.com/Ketan-cmd/QuickBrief/issues) · [Request Feature](https://github.com/Ketan-cmd/QuickBrief/issues)

</div>

---

## 📖 About The Project

QuickBrief is an intelligent PDF summarization platform that leverages cutting-edge AI to help professionals, students, and researchers extract key insights from lengthy documents in seconds. Save time, enhance productivity, and focus on what matters most.

### ✨ Key Features

- 🤖 **AI-Powered Summarization** - Advanced Gemini API integration for accurate, contextual summaries
- 📄 **PDF Upload & Processing** - Seamless file handling with UploadThing
- 🔐 **Secure Authentication** - Robust user management with Clerk
- 💾 **Persistent Storage** - PostgreSQL database with Prisma ORM
- ⭐ **Favorite Summaries** - Bookmark and organize important documents
- 📱 **Responsive Design** - Beautiful, mobile-first UI with Tailwind CSS
- 🚀 **Fast & Modern** - Built with Next.js 15 and React 19

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | [Next.js 15.4](https://nextjs.org/) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **Database** | [PostgreSQL](https://www.postgresql.org/) |
| **ORM** | [Prisma 6.13](https://www.prisma.io/) |
| **Authentication** | [Clerk](https://clerk.com/) |
| **File Upload** | [UploadThing](https://uploadthing.com/) |
| **AI Model** | [Google Gemini API](https://ai.google.dev/) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) |
| **UI Components** | React 19, Lucide Icons |

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- **Node.js** 20.x or higher
- **npm** or **yarn** or **pnpm**
- **PostgreSQL** 14.x or higher
- **Git**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Ketan-cmd/QuickBrief.git
   cd QuickBrief
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:
   ```env
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key

   # UploadThing
   UPLOADTHING_TOKEN=your_uploadthing_token

   # Database
   DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE_NAME

   # Google Gemini AI (optional, add if using Gemini)
   GEMINI_API_KEY=your_gemini_api_key
   ```

   > 📝 See [.env.example](.env.example) for a template

4. **Set up the database**

   ```bash
   # Generate Prisma Client
   npm run prisma:generate

   # Run migrations
   npm run prisma:migrate

   # (Optional) Seed test data
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run prisma:pull` | Introspect database schema |
| `npm run prisma:generate` | Generate Prisma Client |
| `npm run prisma:migrate` | Create and apply migrations |
| `npm run db:check` | Test database connectivity |
| `npm run db:seed` | Seed database with test data |

---

## 📂 Project Structure

```
QuickBrief/
├── prisma/
│   ├── migrations/          # Database migrations
│   └── schema.prisma        # Prisma schema
├── public/                  # Static assets
├── scripts/                 # Utility scripts
│   ├── check-db.js         # DB connection test
│   └── seed-db.js          # Database seeding
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── api/            # API routes
│   │   ├── note/           # Note viewing page
│   │   ├── signin/         # Sign-in page
│   │   └── page.tsx        # Home page
│   ├── Components/         # React components
│   │   ├── Upload.tsx      # File upload
│   │   ├── Summary.tsx     # Summary display
│   │   └── ...
│   ├── actions/            # Server actions
│   ├── utils/              # Utility functions
│   ├── middleware.ts       # Auth middleware
│   └── prisma.ts           # Prisma client
├── .env.local              # Environment variables (not in git)
├── .env.example            # Environment template
├── next.config.ts          # Next.js configuration
├── package.json            # Dependencies
├── tailwind.config.js      # Tailwind configuration
└── tsconfig.json           # TypeScript configuration
```

---

## 🗄️ Database Schema

```prisma
model User {
  id        String    @id @default(uuid())
  name      String
  email     String
  clerkId   String    @unique
  image     String
  credits   Int       @default(10)
  createdAt DateTime  @default(now())
  summaries Summary[]
}

model Summary {
  id        String   @id @default(uuid())
  name      String
  url       String
  shortDesc String
  content   String
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  createdAt DateTime @default(now())
}
```

---

## 🔧 Configuration

### Clerk Authentication Setup

1. Sign up at [Clerk](https://clerk.com/)
2. Create a new application
3. Copy the publishable and secret keys to `.env.local`

### UploadThing Setup

1. Sign up at [UploadThing](https://uploadthing.com/)
2. Create a new app
3. Copy the token to `.env.local`

### Google Gemini API

1. Get API key from [Google AI Studio](https://ai.google.dev/)
2. Add to `.env.local` (if required by your implementation)

---

## 🤝 Contributing

Contributions are what make the open-source community amazing! Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 👤 Author

**Ketan**

- GitHub: [@Ketan-cmd](https://github.com/Ketan-cmd)
- Project Link: [https://github.com/Ketan-cmd/QuickBrief](https://github.com/Ketan-cmd/QuickBrief)

---

## 🙏 Acknowledgments

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Clerk Documentation](https://clerk.com/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [UploadThing](https://uploadthing.com/)
- [Google Gemini API](https://ai.google.dev/)

---

<div align="center">

Made with ❤️ by [Ketan](https://github.com/Ketan-cmd)

⭐ Star this repo if you find it helpful!

</div>
