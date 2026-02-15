# Screenshot API - Ready to Launch! 🚀

## What's in This Folder?

```
my-screenshot-api/
├── server.js         ← Your API code
├── package.json      ← Lists what to install
├── .env.example      ← Settings template
├── test.js           ← Test script
└── README.md         ← This file
```

---

## 🚀 LAUNCH IN 3 STEPS

### Step 1: Install Node.js (If you haven't)

Check if you have it:
```bash
node --version
```

If not, download from: **https://nodejs.org** (get the LTS version)

---

### Step 2: Install Dependencies

Open terminal in THIS folder and run:

```bash
npm install
```

This will install:
- express (web server)
- puppeteer (screenshot engine)
- cors (API access)
- dotenv (settings)
- stripe (payments)

**⏰ Takes 2-5 minutes** (Puppeteer is 200MB+)

---

### Step 3: Start the Server

```bash
npm start
```

You should see:
```
Screenshot API running on port 3000
Health check: http://localhost:3000/health
```

**🎉 SUCCESS!** Your API is running!

---

## 🧪 Test It Works

Open your browser and go to:
```
http://localhost:3000/health
```

You should see:
```json
{"status":"ok","timestamp":"..."}
```

---

## 📝 How to Use the API

### Take a Screenshot

Use this code in your browser console or Node.js:

```javascript
fetch('http://localhost:3000/api/screenshot', {
  method: 'POST',
  headers: {
    'x-api-key': 'test_key_12345678901234567890',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    url: 'https://example.com',
    width: 1280,
    height: 720
  })
})
.then(res => res.json())
.then(data => console.log('Screenshot captured!', data))
.catch(err => console.error('Error:', err));
```

---

## ❌ Troubleshooting

### "npm: command not found"
→ Install Node.js from https://nodejs.org

### "Cannot find module 'express'"
→ Run `npm install` in this folder

### "Port 3000 already in use"
→ Change port in server.js: `const PORT = 3001`

### "EACCES: permission denied"
**On Mac/Linux:** 
```bash
sudo npm install
```

**On Windows:** 
Right-click Command Prompt → "Run as Administrator"

### Puppeteer won't install
**On Linux:** You need Chrome dependencies:
```bash
sudo apt-get install -y \
  ca-certificates \
  fonts-liberation \
  libappindicator3-1 \
  libasound2 \
  libatk-bridge2.0-0 \
  libatk1.0-0 \
  libc6 \
  libcairo2 \
  libcups2 \
  libdbus-1-3 \
  libexpat1 \
  libfontconfig1 \
  libgbm1 \
  libgcc1 \
  libglib2.0-0 \
  libgtk-3-0 \
  libnspr4 \
  libnss3 \
  libpango-1.0-0 \
  libpangocairo-1.0-0 \
  libstdc++6 \
  libx11-6 \
  libx11-xcb1 \
  libxcb1 \
  libxcomposite1 \
  libxcursor1 \
  libxdamage1 \
  libxext6 \
  libxfixes3 \
  libxi6 \
  libxrandr2 \
  libxrender1 \
  libxss1 \
  libxtst6 \
  lsb-release \
  wget \
  xdg-utils
```

---

## 🌐 Next Steps: Deploy Online

Once it works locally, deploy to Railway:

1. Install Railway CLI:
   ```bash
   npm install -g @railway/cli
   ```

2. Login:
   ```bash
   railway login
   ```

3. Deploy:
   ```bash
   railway init
   railway up
   ```

4. Get your URL:
   ```bash
   railway domain
   ```

---

## 💰 Add Payments (Later)

1. Sign up at https://stripe.com
2. Get your API key
3. Create `.env` file:
   ```
   PORT=3000
   STRIPE_SECRET_KEY=sk_test_your_key_here
   ```

---

## 📚 Need Help?

**What's your issue?**
1. Can't install Node.js?
2. npm install failing?
3. Server won't start?
4. API not responding?

Tell me the exact error message and I'll help!

---

## ✅ Quick Checklist

- [ ] Node.js installed (`node --version` works)
- [ ] In the right folder (my-screenshot-api)
- [ ] Ran `npm install` (wait for it to finish)
- [ ] Ran `npm start` (server running)
- [ ] Tested http://localhost:3000/health (shows "ok")

**All checked?** 🎉 YOU'RE READY TO LAUNCH!
