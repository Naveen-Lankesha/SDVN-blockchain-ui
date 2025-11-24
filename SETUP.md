# SDVN Blockchain UI - Setup Instructions

## Quick Start

Follow these steps to get the application running:

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:

- React 18 with TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- Framer Motion (animations)
- Lucide React (icons)
- Axios (HTTP client)

### 2. Start Development Server

```bash
npm run dev
```

The application will start at `http://localhost:3000`

### 3. Open in Browser

Navigate to `http://localhost:3000` to see your SDVN Blockchain monitoring dashboard.

## What You'll See

✅ **Eye-catching landing page** with hacking/cybersecurity theme
✅ **120 vehicle nodes** displayed as colored box components
✅ **Trust scores** for each vehicle:

- trustedScoreSybil
- trustedScoreWormhole
- trustScoreBlackhole
- trustScorePoison
- trustScoreReplay
- overallTrustScore

✅ **Color-coded boxes** based on trust scores:

- 🔴 Red (0-89): Critical/Compromised
- 🟡 Yellow (90-94): Warning
- 🔵 Blue (95-98): Good
- 🟢 Green (99-100): Excellent

✅ **Vehicle details popup** when clicking any vehicle box
✅ **Network statistics** showing overall health and attack patterns
✅ **Auto-refresh** every 30 seconds

## Features

### Landing Page Elements

- Cyberpunk/hacking themed design with neon effects
- Scanline animation effect
- Glowing borders on vehicle cards
- Network statistics dashboard at the top
- Grid layout optimized for 100-130 vehicles

### Vehicle Box Components

- Display vehicle ID
- Show overall trust score prominently
- Mini indicators for all 5 trust score types
- Color changes based on score ranges
- Attack warnings for compromised vehicles
- Click to open detailed modal

### Vehicle Detail Modal

- Complete trust score breakdown
- Progress bars for each attack type defense
- Vehicle location, speed, and status
- Blockchain transaction count
- List of detected attacks
- Last update timestamp

### Network Statistics

- Total, active, and compromised vehicle counts
- Average trust score across network
- Network health percentage
- Attack type distribution chart
- Total blockchain transactions

## Customizing API Endpoints

The app currently uses mock data. To connect to your backend:

1. Open `src/services/api.service.ts`
2. Update the `API_ENDPOINTS` constant:

```typescript
export const API_ENDPOINTS = {
  GET_VEHICLES: "https://your-api.com/api/vehicles",
  GET_VEHICLE_BY_ID: "https://your-api.com/api/vehicles/:id",
  GET_NETWORK_STATS: "https://your-api.com/api/network/stats",
  REFRESH_VEHICLES: "https://your-api.com/api/vehicles/refresh",
};
```

3. Replace the mock API class with real API calls using axios

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## Preview Production Build

```bash
npm run preview
```

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, Vite will automatically use the next available port.

### Dependencies Installation Issues

Try clearing npm cache and reinstalling:

```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors

Make sure you're using Node.js 16 or higher:

```bash
node --version
```

## Project Structure

```
SDVN-blockchain-ui/
├── src/
│   ├── components/          # React components
│   │   ├── VehicleCard.tsx
│   │   ├── VehicleModal.tsx
│   │   └── NetworkStatistics.tsx
│   ├── services/            # API and data services
│   │   └── api.service.ts
│   ├── types/               # TypeScript types
│   │   └── vehicle.types.ts
│   ├── utils/               # Utility functions
│   │   └── trustScore.utils.ts
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html               # HTML template
├── package.json             # Dependencies
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind CSS config
└── tsconfig.json            # TypeScript config
```

## Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Start dev server: `npm run dev`
3. 🔧 Customize API endpoints for your backend
4. 🎨 Adjust colors/theme if needed in `tailwind.config.js`
5. 📊 Add more statistics or features as needed

## Need Help?

Check the README.md for more detailed information about:

- API data structures
- Trust score algorithms
- Component architecture
- Styling customization
