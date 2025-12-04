# CVE Analysis Dashboard

A full-stack web application for analyzing CVEs and generating threat intelligence reports. Aggregates data from NVD, FIRST EPSS, and CISA KEV to provide comprehensive vulnerability insights.

![CVE Intelligence Dashboard](https://img.shields.io/badge/Status-Production%20Ready-success)
![Node.js](https://img.shields.io/badge/Node.js-v18+-green)
![React](https://img.shields.io/badge/React-18-blue)

## Features

### 🔍 CVE Explorer
- Analyze individual or multiple CVEs simultaneously
- Visual CVSS score gauge with color-coded severity
- EPSS exploitation probability scores
- CISA KEV exploitation status
- CWE weakness mappings
- Affected products and versions
- Exploitability vs Impact visualization

### 📊 Threat Overview Dashboard
- Search vulnerabilities by vendor/product/keyword
- Configurable time periods (30 days to 1 year)
- Top 10 vulnerabilities by CVSS and EPSS
- Severity distribution charts
- Vulnerability trend analysis
- Average CVSS and EPSS metrics
- Most common CWE identification
- KEV count tracking

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend                             │
│                    React + Vite (Port 5173)                  │
│  ┌──────────────────┐          ┌──────────────────┐         │
│  │  CVE Explorer    │          │ Threat Overview  │         │
│  │  - Search CVEs   │          │ - Vendor Search  │         │
│  │  - Display Data  │          │ - Analytics      │         │
│  └──────────────────┘          └──────────────────┘         │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                         Backend                              │
│                  Node.js + Express (Port 5001)               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  API Routes                                          │   │
│  │  - GET /api/cves/details?ids=CVE-2024-1234          │   │
│  │  - GET /api/overview?keyword=Microsoft&days=90      │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Services                                            │   │
│  │  - NVD Service    - EPSS Service    - KEV Service    │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      External APIs                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │  NVD API    │  │  EPSS API   │  │  CISA KEV Catalog   │ │
│  │  (CVSS,     │  │  (Exploit   │  │  (Known Exploited   │ │
│  │   CWE, CPE) │  │   Prob.)    │  │   Vulnerabilities)  │ │
│  └─────────────┘  └─────────────┘  └─────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## Prerequisites

- **Node.js**: v18 or higher
- **npm**: v9 or higher
- **Internet connection**: Required for API calls to NVD, EPSS, and KEV

## Installation

### 1. Clone the Repository

```bash
cd /Users/firasdaly/Desktop/nuitdinfo
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../client
npm install
```

### 4. Configure Environment Variables (Optional)

Create a `.env` file in the `server` directory:

```bash
cd ../server
touch .env
```

Add the following (optional):

```env
PORT=5001
NVD_API_KEY=your_nvd_api_key_here  # Optional: Increases rate limits
```

> **Note**: Without an NVD API key, you're limited to 5 requests per 30 seconds. Request a free API key at https://nvd.nist.gov/developers/request-an-api-key

## Running the Application

### Development Mode

**Terminal 1 - Start Backend:**
```bash
cd server
npm run dev
```
Server will run on `http://localhost:5001`

**Terminal 2 - Start Frontend:**
```bash
cd client
npm run dev
```
Frontend will run on `http://localhost:5173`

### Production Mode

**Build Frontend:**
```bash
cd client
npm run build
```

**Start Backend:**
```bash
cd ../server
npm start
```

## Usage

### CVE Explorer

1. Navigate to `http://localhost:5173`
2. Enter one or more CVE IDs (comma-separated)
   - Example: `CVE-2021-44228, CVE-2023-23397`
3. Click **Analyze**
4. View detailed vulnerability information including:
   - CVSS score and severity
   - EPSS exploitation probability
   - KEV exploitation status
   - Associated weaknesses (CWE)
   - Affected products

### Threat Overview

1. Click **Threat Overview** in the navigation
2. Enter a vendor/product keyword
   - Examples: `Microsoft`, `Oracle`, `Linux`, `Apache`
3. Select a time period
   - Options: Last 30 Days, 3 Months, 6 Months, 1 Year
4. Click **Generate Report**
5. View comprehensive analytics:
   - Total vulnerabilities
   - Average CVSS severity
   - Exploited vulnerabilities count
   - Top 10 by CVSS and EPSS
   - Severity distribution
   - Vulnerability trends

## API Documentation

### GET `/api/cves/details`

Fetch detailed information for one or more CVEs.

**Query Parameters:**
- `ids` (required): Comma-separated CVE IDs

**Example Request:**
```bash
curl "http://localhost:5001/api/cves/details?ids=CVE-2021-44228"
```

**Example Response:**
```json
[
  {
    "cveId": "CVE-2021-44228",
    "description": "Apache Log4j2 2.0-beta9 through 2.15.0...",
    "published": "2021-12-10T10:15:09.143",
    "cvss": {
      "score": 10,
      "severity": "CRITICAL",
      "vector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H",
      "exploitabilityScore": 3.9,
      "impactScore": 6
    },
    "epss": {
      "score": "0.943580000",
      "percentile": "0.999560000"
    },
    "kev": {
      "isExploited": true,
      "dateAdded": "2021-12-10",
      "vendorProject": "Apache",
      "product": "Log4j2"
    },
    "weaknesses": ["CWE-20", "CWE-917"],
    "configurations": [...]
  }
]
```

### GET `/api/overview`

Generate threat intelligence report for a vendor/product.

**Query Parameters:**
- `keyword` (required): Vendor or product name
- `days` (optional): Number of days to look back (default: 90)

**Example Request:**
```bash
curl "http://localhost:5001/api/overview?keyword=Microsoft&days=30"
```

**Example Response:**
```json
{
  "total": 26,
  "kevCount": 0,
  "top10Cvss": [
    {"id": "CVE-2025-60724", "score": 9.8, "epss": 0.00129},
    ...
  ],
  "top10Epss": [
    {"id": "CVE-2025-62204", "score": 8, "epss": 0.00473},
    ...
  ],
  "averages": {
    "cvss": "7.59",
    "epss": "0.0012"
  },
  "distribution": {
    "CRITICAL": 2,
    "HIGH": 17,
    "MEDIUM": 4,
    "LOW": 0,
    "NONE": 0
  },
  "mostCommonCwe": "CWE-125",
  "trend": [
    {"month": "2025-11", "count": 24, "avgScore": "6.58"},
    {"month": "2025-12", "count": 2, "avgScore": "8.35"}
  ]
}
```

## Project Structure

```
nuitdinfo/
├── server/                    # Backend (Node.js + Express)
│   ├── src/
│   │   ├── server.js         # Entry point
│   │   ├── routes/
│   │   │   └── api.js        # API routes
│   │   ├── services/
│   │   │   ├── nvdService.js    # NVD API integration
│   │   │   ├── epssService.js   # EPSS API integration
│   │   │   └── kevService.js    # KEV catalog integration
│   │   └── utils/
│   │       └── aggregator.js    # Data aggregation logic
│   ├── package.json
│   └── .env                  # Environment variables
│
└── client/                    # Frontend (React + Vite)
    ├── src/
    │   ├── App.jsx           # Main app component
    │   ├── index.css         # Global styles
    │   ├── pages/
    │   │   ├── CVEExplorer.jsx      # CVE search page
    │   │   └── ThreatOverview.jsx   # Dashboard page
    │   └── components/
    │       ├── SeverityBadge.jsx    # Severity indicator
    │       ├── CVSSGauge.jsx        # Score visualization
    │       └── ProductCard.jsx      # Affected products
    └── package.json
```

## Technologies Used

### Backend
- **Express**: Web framework
- **Axios**: HTTP client for API calls
- **CORS**: Cross-origin resource sharing
- **dotenv**: Environment variable management
- **Nodemon**: Development auto-reload

### Frontend
- **React**: UI library
- **React Router**: Client-side routing
- **Recharts**: Data visualization
- **Axios**: HTTP client
- **Lucide React**: Icon library
- **Vite**: Build tool and dev server

## Design System

### Color Palette
- **Background**: `#0f172a`, `#1e293b`, `#334155`
- **Text**: `#f8fafc`, `#94a3b8`
- **Accent**: `#3b82f6`
- **Severity Colors**:
  - Critical: `#ef4444`
  - High: `#f97316`
  - Medium: `#eab308`
  - Low: `#22c55e`

### Typography
- **Font Family**: Inter, system-ui
- **Responsive**: Mobile-first design
- **Dark Mode**: Default theme

## Performance Considerations

- **KEV Caching**: 24-hour cache to reduce API calls
- **Batch Requests**: EPSS scores fetched in batches
- **Rate Limiting**: Respects NVD API rate limits
- **Lazy Loading**: Charts render only when data is available

## Troubleshooting

### Port Already in Use
If port 5001 is already in use, modify the `PORT` in `server/.env`:
```env
PORT=5002
```
Then update the API URLs in the frontend files to match.

### API Rate Limiting
If you encounter rate limit errors from NVD:
1. Request a free API key from NVD
2. Add it to `server/.env` as `NVD_API_KEY`
3. Restart the backend server

### CORS Errors
Ensure the backend is running on port 5001 and frontend on 5173. The backend is configured to allow requests from the frontend.

## Future Enhancements

- [ ] Export reports to PDF
- [ ] Save favorite searches
- [ ] Email notifications for new CVEs
- [ ] Historical data comparison
- [ ] Custom severity thresholds
- [ ] Multi-language support
- [ ] Dark/Light mode toggle

## License

MIT License - Feel free to use this project for educational or commercial purposes.

## Acknowledgments

- **NVD** - National Vulnerability Database
- **FIRST** - Forum of Incident Response and Security Teams (EPSS)
- **CISA** - Cybersecurity and Infrastructure Security Agency (KEV)
