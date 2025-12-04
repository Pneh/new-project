# 🚀 Quick Start Guide - CVE Analysis Dashboard

## What This Application Does

This is a **CVE Analysis Dashboard** that helps you:
- 🔍 **Analyze CVEs** - Search for vulnerabilities and see their severity, exploitation probability, and affected products
- 📊 **Generate Reports** - Create threat intelligence dashboards for any vendor (Microsoft, Oracle, etc.)

---

## ⚡ Quick Setup (5 Minutes)

### Step 1: Open Two Terminal Windows

You need **2 terminal windows** - one for the backend, one for the frontend.

---

### Step 2: Start the Backend (Terminal 1)

```bash
# Navigate to the server folder
cd /Users/firasdaly/Desktop/nuitdinfo/server

# Install dependencies (only needed first time)
npm install

# Start the backend server
npm run dev
```

✅ **You should see**: `Server running on port 5001`

> **Keep this terminal running!** Don't close it.

---

### Step 3: Start the Frontend (Terminal 2)

Open a **new terminal window** and run:

```bash
# Navigate to the client folder
cd /Users/firasdaly/Desktop/nuitdinfo/client

# Install dependencies (only needed first time)
npm install

# Start the frontend
npm run dev
```

✅ **You should see**: `Local: http://localhost:5173/`

> **Keep this terminal running too!**

---

### Step 4: Open the Application

Open your web browser and go to:

```
http://localhost:5173
```

🎉 **Done!** The application is now running.

---

## 📖 How to Use

### Option 1: CVE Explorer (Analyze Individual CVEs)

1. You'll see a search box on the homepage
2. Enter a CVE ID, for example:
   ```
   CVE-2021-44228
   ```
3. Click **"Analyze"**
4. Wait a few seconds for the data to load
5. You'll see:
   - ⚠️ Severity score (Critical/High/Medium/Low)
   - 📈 Exploitation probability (EPSS)
   - 🔴 Whether it's actively exploited
   - 🐛 Weaknesses (CWE)
   - 💻 Affected products

**Try multiple CVEs at once:**
```
CVE-2021-44228, CVE-2023-23397, CVE-2024-3094
```

---

### Option 2: Threat Overview (Generate Reports)

1. Click **"Threat Overview"** in the top navigation
2. Enter a vendor or product name:
   - Examples: `Microsoft`, `Oracle`, `Linux`, `Apache`, `VMware`
3. Select a time period:
   - Last 30 Days
   - Last 3 Months
   - Last 6 Months
   - Last Year
4. Click **"Generate Report"**
5. Wait for the dashboard to load (may take 10-20 seconds)
6. You'll see:
   - 📊 Total vulnerabilities found
   - 📈 Average severity score
   - 🔥 Top 10 most critical vulnerabilities
   - 💥 Top 10 most likely to be exploited
   - 📉 Charts showing trends and distribution

---

## 🛑 How to Stop the Application

When you're done:

1. Go to **Terminal 1** (backend) and press `Ctrl + C`
2. Go to **Terminal 2** (frontend) and press `Ctrl + C`

---

## 🔄 How to Restart

Just repeat Steps 2 and 3:

**Terminal 1:**
```bash
cd /Users/firasdaly/Desktop/nuitdinfo/server
npm run dev
```

**Terminal 2:**
```bash
cd /Users/firasdaly/Desktop/nuitdinfo/client
npm run dev
```

---

## ❓ Troubleshooting

### Problem: "Port 5001 already in use"

**Solution:** Something else is using port 5001. Either:
- Stop the other application using that port, OR
- Change the port:
  1. Open `/Users/firasdaly/Desktop/nuitdinfo/server/.env`
  2. Change `PORT=5001` to `PORT=5002`
  3. Update the frontend files to use port 5002 instead

### Problem: "Cannot find module"

**Solution:** You forgot to install dependencies. Run:
```bash
npm install
```

### Problem: Data loads very slowly

**Reason:** The NVD API has rate limits (5 requests per 30 seconds without an API key).

**Solution (Optional):** Get a free NVD API key:
1. Go to: https://nvd.nist.gov/developers/request-an-api-key
2. Request a key (it's free)
3. Add it to `/Users/firasdaly/Desktop/nuitdinfo/server/.env`:
   ```
   NVD_API_KEY=your-key-here
   ```
4. Restart the backend server

### Problem: Page shows "Failed to fetch"

**Solution:** Make sure the backend is running (Terminal 1). Check that you see "Server running on port 5001".

---

## 📝 Example Searches to Try

### CVE Explorer:
- `CVE-2021-44228` - Log4Shell (Critical vulnerability)
- `CVE-2024-3094` - XZ Utils backdoor
- `CVE-2023-23397` - Microsoft Outlook vulnerability

### Threat Overview:
- **Vendor**: `Microsoft` | **Period**: Last 3 Months
- **Vendor**: `Oracle` | **Period**: Last 6 Months  
- **Vendor**: `Linux` | **Period**: Last 30 Days
- **Product**: `Windows` | **Period**: Last Year

---

## 🎯 What Each Part Does

| Component | What It Does | Port |
|-----------|-------------|------|
| **Backend** (server) | Fetches data from NVD, EPSS, and CISA APIs | 5001 |
| **Frontend** (client) | Shows the web interface you interact with | 5173 |

Both need to be running at the same time!

---

## 📂 Project Structure

```
nuitdinfo/
├── server/          ← Backend (Terminal 1)
│   ├── src/
│   └── package.json
│
└── client/          ← Frontend (Terminal 2)
    ├── src/
    └── package.json
```

---

## 🎓 Understanding the Data

### CVSS Score
- **0.0 - 3.9**: Low (Green)
- **4.0 - 6.9**: Medium (Yellow)
- **7.0 - 8.9**: High (Orange)
- **9.0 - 10.0**: Critical (Red)

### EPSS Score
- Probability that a vulnerability will be exploited in the next 30 days
- Higher percentage = more likely to be exploited

### KEV (Known Exploited Vulnerabilities)
- If marked "Exploited in Wild", it means attackers are actively using this vulnerability
- These should be patched immediately!

---

## 💡 Tips

1. **Start with famous CVEs** like Log4Shell (CVE-2021-44228) to see how the system works
2. **Be patient** when generating reports - it may take 10-20 seconds to fetch all the data
3. **Use specific vendor names** for better results (e.g., "Microsoft" instead of "MS")
4. **Keep both terminals running** while using the application

---

## ✅ Checklist

- [ ] Backend running on port 5001
- [ ] Frontend running on port 5173
- [ ] Browser open to http://localhost:5173
- [ ] Tried searching for a CVE
- [ ] Tried generating a threat report

---

**Need more help?** Check the main README.md for detailed documentation.
