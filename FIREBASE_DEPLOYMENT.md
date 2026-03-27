# Firebase Deployment Guide — Modern Approach (2026+)

## ✅ Step 1: Set Your API Key Using Firebase Secrets (NEW WAY)

```bash
cd /home/gururaj/Music/files

# Set the secret via Firebase Secrets Manager
firebase functions:secrets:set ANTHROPIC_API_KEY

# This will prompt you to paste your API key:
# Paste your key: sk-ant-YOUR_KEY_HERE
```

## ✅ Step 2: Verify Secret Was Set

```bash
firebase functions:secrets:get ANTHROPIC_API_KEY
# Should display: ****** (masked for security)

firebase functions:secrets:list
# Should show: ANTHROPIC_API_KEY [available]
```

## ✅ Step 3: Deploy Functions & Hosting

```bash
# Deploy both functions and hosting in one command
firebase deploy

# Or deploy only functions
firebase deploy --only functions

# Or deploy only hosting
firebase deploy --only hosting
```

## ✅ Step 4: Verify Deployment

```bash
# Check function logs
firebase functions:log

# Test the proxy endpoint
curl -X POST https://YOUR_PROJECT.cloudfunctions.net/claudeProxy \
  -H "Content-Type: application/json" \
  -d '{"model": "claude-3-5-sonnet", "messages": [{"role": "user", "content": "Hello"}]}'
```

---

## ❌ OLD WAY (Deprecated - Don't Use)

```bash
# ⚠️ This is deprecated and will break in March 2027:
firebase functions:config:set anthropic.key="sk-ant-..."
firebase deploy --only functions
```

---

## 🔐 How Firebase Secrets Work (Modern)

1. **Stored securely** in Google Cloud Secret Manager
2. **Injected at runtime** as environment variables
3. **Never exposed** in source code or logs
4. **Audit trail** for all access
5. **Automatic rotation** support

---

## 📝 Environment Variables

Your `functions/index.js` automatically receives:

```javascript
process.env.ANTHROPIC_API_KEY  // Injected from Firebase Secrets
process.env.FIREBASE_PROJECT_ID  // Automatic from Firebase
process.env.FUNCTIONS_REGION  // Automatic from Firebase
```

---

## 🚨 If Deployment Fails

### Check Firebase Initialization
```bash
cd /home/gururaj/Music/files
firebase projects:list
firebase use YOUR_PROJECT_ID  # If multiple projects
```

### Check Functions Configuration
```bash
# Verify functions/index.js exists
ls -la functions/

# Verify package.json in functions folder
cat functions/package.json

# Check that firebase.json has functions config
cat firebase.json | grep -A5 "functions"
```

### Enable Required APIs
```bash
gcloud services:enable cloudfunctions.googleapis.com
gcloud services:enable cloudbuild.googleapis.com
gcloud services:enable secretmanager.googleapis.com
```

---

## ✅ Complete Checklist Before Deploy

- [ ] `functions/index.js` uses `process.env.ANTHROPIC_API_KEY`
- [ ] `functions/package.json` exists with dependencies
- [ ] `firebase.json` has `"functions": { "source": "functions" }`
- [ ] Run `firebase functions:secrets:set ANTHROPIC_API_KEY`
- [ ] Run `firebase deploy`
- [ ] Check logs: `firebase functions:log`
