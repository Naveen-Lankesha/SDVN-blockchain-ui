# 🚗 SDVN Blockchain UI - Complete Project Documentation

## ✅ Project Status: READY TO USE

Your React TypeScript frontend for the **Blockchain-based Credible Scheme to Mitigate Routing Attacks in Software-Defined Vehicular Networks** is now complete and running!

## 🌐 Access Your Application

**The development server is currently running at:**

- 🔗 Local: http://localhost:3000/
- 🔗 Network: http://192.168.1.10:3000/

## ✨ Features Implemented

### 🎨 Eye-Catching Landing Page

- ✅ Cyberpunk/hacking-themed design with neon cyan, purple, red, and green accents
- ✅ Animated scanline effect across the screen
- ✅ Glowing borders on interactive elements
- ✅ Dark gradient background (cyber-dark theme)
- ✅ Smooth animations using Framer Motion

### 🚙 Vehicle Node Components (120 vehicles)

- ✅ Grid layout optimized for 100-130 vehicle nodes
- ✅ Color-coded boxes based on trust score ranges:
  - 🔴 **0-89**: Critical (Red with red glow) - Compromised vehicles
  - 🟡 **90-94**: Warning (Yellow/Orange with yellow glow) - Requires monitoring
  - 🔵 **95-98**: Good (Blue/Cyan with blue glow) - Trustworthy
  - 🟢 **99-100**: Excellent (Green with green glow) - Perfect trust

### 📊 Trust Score Display

Each vehicle shows:

- ✅ **Overall Trust Score** (large, prominent number)
- ✅ **5 Individual Trust Scores** in mini grid:
  - S = Sybil Attack Defense Score
  - W = Wormhole Attack Defense Score
  - B = Blackhole Attack Defense Score
  - P = Poison Attack Defense Score
  - R = Replay Attack Defense Score
- ✅ Vehicle ID (VEH-0001 to VEH-0120)
- ✅ Status indicator (Active/Inactive/Compromised)
- ✅ Attack warning indicator

### 🔍 Vehicle Detail Popup

Click any vehicle to see:

- ✅ Complete trust score breakdown with progress bars
- ✅ GPS location coordinates
- ✅ Current speed
- ✅ Last update timestamp
- ✅ Blockchain transaction count
- ✅ List of detected attacks (if any)
- ✅ Overall status and health

### 📈 Network Statistics Dashboard

- ✅ Total vehicle count
- ✅ Active vehicles count
- ✅ Compromised vehicles count
- ✅ Average network trust score
- ✅ Network health percentage (with color-coded bar)
- ✅ Total blockchain transactions
- ✅ Attack type breakdown chart showing:
  - Sybil attacks detected
  - Wormhole attacks detected
  - Blackhole attacks detected
  - Poison attacks detected
  - Replay attacks detected

### 🔄 Real-time Updates

- ✅ Auto-refresh every 30 seconds
- ✅ Manual refresh button with loading animation
- ✅ Smooth transitions and animations

## 📁 Project Structure

```
SDVN-blockchain-ui/
├── src/
│   ├── components/
│   │   ├── VehicleCard.tsx          # Individual vehicle box component
│   │   ├── VehicleModal.tsx         # Detail popup modal
│   │   └── NetworkStatistics.tsx    # Network overview dashboard
│   ├── services/
│   │   └── api.service.ts           # Mock API (120 vehicles) + endpoint definitions
│   ├── types/
│   │   └── vehicle.types.ts         # TypeScript interfaces
│   ├── utils/
│   │   └── trustScore.utils.ts      # Trust score color logic
│   ├── App.tsx                      # Main application
│   ├── main.tsx                     # Entry point
│   └── index.css                    # Global styles + animations
├── public/                           # Static assets
├── index.html                        # HTML template
├── package.json                      # Dependencies
├── vite.config.ts                   # Vite configuration
├── tailwind.config.js               # Tailwind + custom colors
├── tsconfig.json                    # TypeScript config
├── README.md                        # Full documentation
└── SETUP.md                         # Setup instructions
```

## 🎨 Color Scheme (Hacking Theme)

```javascript
cyber-dark: '#0a0e27'      // Main background
cyber-blue: '#00d9ff'      // Primary accent (cyan)
cyber-purple: '#b026ff'    // Secondary accent
cyber-green: '#39ff14'     // Success/active
cyber-red: '#ff073a'       // Danger/compromised
cyber-yellow: '#ffed4e'    // Warning
```

## 🔌 API Integration Guide

### Current Setup (Mock Data)

The app currently uses 120 mock vehicles with randomized trust scores. The mock API is in `src/services/api.service.ts`.

### Connecting to Your Backend

1. **Update API endpoints** in `src/services/api.service.ts`:

```typescript
export const API_ENDPOINTS = {
  GET_VEHICLES: "https://your-backend.com/api/vehicles",
  GET_VEHICLE_BY_ID: "https://your-backend.com/api/vehicles/:id",
  GET_NETWORK_STATS: "https://your-backend.com/api/network/stats",
  REFRESH_VEHICLES: "https://your-backend.com/api/vehicles/refresh",
};
```

2. **Replace mock API with real calls**:

```typescript
import axios from "axios";

export const vehicleAPI = {
  async getVehicles(): Promise<Vehicle[]> {
    const response = await axios.get(API_ENDPOINTS.GET_VEHICLES);
    return response.data;
  },

  async getNetworkStats(): Promise<NetworkStats> {
    const response = await axios.get(API_ENDPOINTS.GET_NETWORK_STATS);
    return response.data;
  },

  // ... other methods
};
```

### Expected Data Format

**Vehicle Object:**

```json
{
  "id": "VEH-0001",
  "trustedScoreSybil": 95,
  "trustedScoreWormhole": 98,
  "trustScoreBlackhole": 100,
  "trustScorePoison": 92,
  "trustScoreReplay": 97,
  "overallTrustScore": 96,
  "location": {
    "latitude": 6.9271,
    "longitude": 79.8612
  },
  "speed": 65,
  "status": "active",
  "lastUpdate": "2025-11-25T10:30:00Z",
  "detectedAttacks": [],
  "blockchainTransactions": 1543
}
```

**Network Stats Object:**

```json
{
  "totalVehicles": 120,
  "activeVehicles": 115,
  "compromisedVehicles": 3,
  "averageTrustScore": 94,
  "totalAttacksDetected": 8,
  "networkHealth": 96,
  "blockchainTransactions": 185640,
  "attackTypes": {
    "sybil": 2,
    "wormhole": 1,
    "blackhole": 3,
    "poison": 1,
    "replay": 1
  }
}
```

## 🚀 Quick Commands

```bash
# Start development server (already running)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## 🎯 Trust Score Ranges (Business Logic)

```
 0-89:  Critical  🔴 Vehicle is compromised or highly suspicious
90-94:  Warning   🟡 Vehicle requires monitoring
95-98:  Good      🔵 Vehicle is trustworthy
99-100: Excellent 🟢 Vehicle has perfect trust score
```

## 🔧 Customization Options

### Change Vehicle Count

Edit `src/services/api.service.ts`:

```typescript
private vehicleCount: number = 130; // Change this number
```

### Adjust Trust Score Ranges

Edit `src/utils/trustScore.utils.ts`:

```typescript
export const TRUST_SCORE_RANGES: TrustScoreRange[] = [
  { min: 0, max: 89, level: "critical", color: "...", glowColor: "..." },
  // Modify ranges here
];
```

### Change Theme Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  'cyber-dark': '#0a0e27',
  'cyber-blue': '#00d9ff',
  // Add or modify colors
}
```

### Adjust Auto-Refresh Interval

Edit `src/App.tsx`:

```typescript
const interval = setInterval(() => {
  refreshData();
}, 30000); // Change milliseconds (30000 = 30 seconds)
```

## 📦 Dependencies

### Core

- **react** ^18.2.0 - UI framework
- **react-dom** ^18.2.0 - React DOM renderer
- **typescript** ^5.2.2 - Type safety

### Styling

- **tailwindcss** ^3.3.6 - Utility-first CSS
- **autoprefixer** ^10.4.16 - CSS vendor prefixes
- **postcss** ^8.4.32 - CSS processor

### Animations

- **framer-motion** ^10.16.16 - Animation library

### Icons

- **lucide-react** ^0.294.0 - Icon library

### HTTP

- **axios** ^1.6.2 - HTTP client (ready for API integration)

### Build Tool

- **vite** ^5.0.8 - Fast build tool
- **@vitejs/plugin-react** ^4.2.1 - React plugin for Vite

## 🎓 Usage Examples

### Example 1: Viewing Network Health

1. Open http://localhost:3000
2. Look at the top statistics panel
3. Check "Network Health Status" bar at the bottom

### Example 2: Finding Compromised Vehicles

1. Scroll through the vehicle grid
2. Red boxes = compromised vehicles
3. Click any red box to see which attacks were detected

### Example 3: Checking Individual Trust Scores

1. Click any vehicle box
2. Modal opens with detailed breakdown
3. See progress bars for each attack type defense

### Example 4: Monitoring Attack Patterns

1. Look at "Attack Detection Summary" panel
2. See which attack types are most common
3. Numbers show how many vehicles detected each attack

## 🐛 Troubleshooting

### Server won't start

```bash
# Kill any process on port 3000
killall node
# Or change port in vite.config.ts
```

### CSS not loading

```bash
# Rebuild Tailwind
npm run build
```

### Type errors

```bash
# Restart TypeScript server in VS Code
Ctrl+Shift+P -> "TypeScript: Restart TS Server"
```

## 📝 Next Steps

1. ✅ **Test the UI** - Click around, test the popup, check responsiveness
2. 🔌 **Connect Backend** - Replace mock API with your real endpoints
3. 🎨 **Customize Theme** - Adjust colors if needed
4. 📊 **Add More Stats** - Extend NetworkStatistics component
5. 🚀 **Deploy** - Build and deploy to your hosting platform

## 🎉 You're All Set!

Your SDVN Blockchain monitoring interface is ready! The application is currently displaying 120 vehicle nodes with realistic mock data. Simply integrate your backend API endpoints when ready.

**Current Status:** ✅ Development server running at http://localhost:3000/

---

**Project:** Blockchain-based Credible Scheme to Mitigate Routing Attacks in SDVN
**Built with:** React + TypeScript + Vite + Tailwind CSS + Framer Motion
**Theme:** Cybersecurity/Hacking inspired with neon effects
**Date:** November 25, 2025
