# 🚀 Railway Deployment Guide

## Quick Start (3 Steps)

### Step 1: Login to Railway
```bash
railway login
```
This will open your browser. Complete the login process.

### Step 2: Create & Link Project
```bash
cd /home/gururaj/Music/files

# Initialize Railway project
railway init

# Select "Create a new project"
# Enter project name: "PremortemAI"
```

### Step 3: Deploy
```bash
# Deploy to Railway
railway up

# Get your live URL
railway open
```

---

## What Gets Deployed

✅ **Backend Server** (Node.js Express)
- Runs on port 3001 internally
- Railway assigns public URL (e.g., https://premortem-ai-xxxxxxx.railway.app)

✅ **Frontend** (index.html)
- Serves static files from `/public`
- Automatically available at root path

✅ **All APIs**
- `/api/ping`
- `/api/health-data`
- `/api/chat`
- `/api/analyze-labs`
- `/api/analyze-voice`
- `/api/alerts`
- `/api/sensors`
- `/api/risk-score`

---

## Environment Variables

Railway automatically detects:
- `PORT=3001` (Railway sets this)
- `CORS_ORIGIN=*` (default, auto-configured)
- `ANTHROPIC_API_KEY` → Set in Railway dashboard after deploy

### Add API Key After Deployment

1. Go to: https://railway.app
2. Select your PremortemAI project
3. Go to "Variables" tab
4. Add: `ANTHROPIC_API_KEY=sk-ant-YOUR_KEY_HERE`
5. Redeploy or restart

---

## After Deployment

Your app will be available at:
```
https://premortem-ai-xxxxxxx.railway.app
```

Test endpoints:
```bash
curl https://premortem-ai-xxxxxxx.railway.app/api/ping

curl https://premortem-ai-xxxxxxx.railway.app/api/health-data

# Open in browser
https://premortem-ai-xxxxxxx.railway.app
```

---

## Troubleshooting

### Build Fails
```bash
# Check logs
railway logs --follow

# Redeploy
railway up --force
```

### Can't Connect to API
- Check if `ANTHROPIC_API_KEY` is set in Railway dashboard
- Verify CORS is enabled (it is by default)
- Check Railway logs for errors

### Port Issues
- Railway auto-assigns a port to `process.env.PORT`
- Our server.js already handles this: `const PORT = process.env.PORT || 3001`

---

## Free Tier Benefits

✅ Up to 5GB/month free
✅ No credit card required
✅ Automatic deployment on git push (if connected)
✅ Custom domains available
✅ Auto-restart on crashes
✅ Environment variable management built-in

---

## Next Steps

1. **Follow the steps above** in your terminal
2. **Get your Railway URL** from `railway open`
3. **Set ANTHROPIC_API_KEY** in Railway dashboard
4. **Test endpoints** to confirm deployment
5. **Share the URL** with others!

Need help? Visit: https://docs.railway.app/
