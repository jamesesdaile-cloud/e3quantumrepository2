# E3 Quantum Strategy Engine

AI-powered strategic analysis platform by E3 Quantum Research, LLC.

## Deploy to Vercel

### Option 1: Deploy via GitHub (Recommended)

1. Create a new GitHub repository
2. Upload all these files to the repository
3. Go to [vercel.com](https://vercel.com) and sign in
4. Click "Add New Project"
5. Import your GitHub repository
6. Vercel will auto-detect the settings
7. Add your environment variable (see below)
8. Click Deploy

### Option 2: Deploy via Vercel CLI

```bash
npm install -g vercel
cd e3-strategy-engine
vercel
```

## Environment Variables

In Vercel Dashboard → Project Settings → Environment Variables:

| Name | Value |
|------|-------|
| `ANTHROPIC_API_KEY` | Your key from console.anthropic.com |

**Important:** After adding the environment variable, redeploy the project.

## Connect Your Domain

1. In Vercel: Settings → Domains
2. Add: `engine.e3quantum.com`
3. In your DNS (Wix): Add CNAME record
   - Host: `engine`
   - Value: `cname.vercel-dns.com`

## File Structure

```
e3-strategy-engine/
├── api/
│   └── analyze.js      # Serverless API (protects API key)
├── public/
│   └── index.html      # HTML template
├── src/
│   ├── App.js          # Main React application
│   └── index.js        # Entry point
├── package.json        # Dependencies
├── vercel.json         # Vercel config
└── README.md           # This file
```

## Support

Contact: info@e3quantum.com

---

**E3 Quantum Research, LLC**
*Interfacing Imagination and Mathematics*
