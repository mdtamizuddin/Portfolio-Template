## Portfolio with Admin and API

This project is a Next.js 16 + TypeScript + Tailwind CSS portfolio with a built-in backend using Next API routes and an admin dashboard.

### Features
- Dynamic content via API: projects and posts (CRUD)
- Admin dashboard at `/admin` with login
- JWT cookie auth (simple) and logout
- AWS S3 image uploads via pre-signed URLs

### Environment Variables
Create `.env.local` with:

```
AUTH_SECRET=replace_with_strong_random_string
ADMIN_USER=admin
ADMIN_PASS=change_me
NEXT_PUBLIC_BASE_URL=http://localhost:3000
AWS_REGION=ap-south-1
AWS_S3_BUCKET=your-bucket-name
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
MONGODB_URI=mongodb+srv://USER:PASS@CLUSTER/dbname
MONGODB_DB=portfolio
```

### Scripts
```
pnpm dev
pnpm build
pnpm start
```

### Notes
- Data is stored in `data/*.json` for development simplicity. Use a proper database for production.
- The admin project form supports S3 upload or a direct image URL.
