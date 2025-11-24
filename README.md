# SDVN Blockchain UI

A React TypeScript frontend for monitoring and managing a Blockchain-based Credible Scheme to Mitigate Routing Attacks in Software-Defined Vehicular Networks (SDVN).

## Features

- 🚗 **Real-time Vehicle Monitoring**: Display 100-130+ vehicle nodes with live trust scores
- 🎯 **Trust Score Visualization**: Color-coded vehicle cards based on trust score ranges (0-89: Red, 90-94: Yellow, 95-98: Blue, 99-100: Green)
- 🛡️ **Multi-Attack Detection**: Monitor 5 types of attacks:
  - Sybil Attack
  - Wormhole Attack
  - Blackhole Attack
  - Poison Attack
  - Replay Attack
- 📊 **Network Statistics**: Real-time overview of network health and attack patterns
- 🎨 **Hacking Theme**: Cyberpunk/cybersecurity-inspired UI with glowing effects
- 🔍 **Detailed Vehicle View**: Click any vehicle to see comprehensive details
- ⚡ **Auto-refresh**: Network data updates every 30 seconds

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Lucide React** for icons
- **Axios** for API calls (ready for backend integration)

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn/pnpm

### Installation

```bash
# Install dependencies
npm install
# or
yarn install
# or
pnpm install
```

### Development

```bash
# Start development server
npm run dev
# or
yarn dev
# or
pnpm dev
```

The application will be available at `http://localhost:3000`

### Build

```bash
# Build for production
npm run build
# or
yarn build
# or
pnpm build
```

### Preview Production Build

```bash
# Preview production build
npm run preview
# or
yarn preview
# or
pnpm preview
```

## API Integration

The application currently uses mock data from `src/services/api.service.ts`. To integrate with your backend:

1. Update the `API_ENDPOINTS` object in `src/services/api.service.ts`:

```typescript
export const API_ENDPOINTS = {
  GET_VEHICLES: "http://your-backend-url/api/vehicles",
  GET_VEHICLE_BY_ID: "http://your-backend-url/api/vehicles/:id",
  GET_NETWORK_STATS: "http://your-backend-url/api/network/stats",
  REFRESH_VEHICLES: "http://your-backend-url/api/vehicles/refresh",
};
```

2. Replace the mock API class with real Axios calls:

```typescript
import axios from "axios";

export const getVehicles = async (): Promise<Vehicle[]> => {
  const response = await axios.get(API_ENDPOINTS.GET_VEHICLES);
  return response.data;
};

export const getNetworkStats = async (): Promise<NetworkStats> => {
  const response = await axios.get(API_ENDPOINTS.GET_NETWORK_STATS);
  return response.data;
};
```

## Data Structure

### Vehicle Object

```typescript
interface Vehicle {
  id: string;
  trustedScoreSybil: number;
  trustedScoreWormhole: number;
  trustScoreBlackhole: number;
  trustScorePoison: number;
  trustScoreReplay: number;
  overallTrustScore: number;
  location: { latitude: number; longitude: number };
  speed: number;
  status: "active" | "inactive" | "compromised";
  lastUpdate: string;
  detectedAttacks: string[];
  blockchainTransactions: number;
}
```

### Network Stats Object

```typescript
interface NetworkStats {
  totalVehicles: number;
  activeVehicles: number;
  compromisedVehicles: number;
  averageTrustScore: number;
  totalAttacksDetected: number;
  networkHealth: number;
  blockchainTransactions: number;
  attackTypes: {
    sybil: number;
    wormhole: number;
    blackhole: number;
    poison: number;
    replay: number;
  };
}
```

## Trust Score Ranges

- **0-89**: Critical (Red) - Vehicle is compromised or highly suspicious
- **90-94**: Warning (Yellow) - Vehicle requires monitoring
- **95-98**: Good (Blue) - Vehicle is trustworthy
- **99-100**: Excellent (Green) - Vehicle has perfect trust score

## Project Structure

```
src/
├── components/
│   ├── VehicleCard.tsx       # Individual vehicle display card
│   ├── VehicleModal.tsx      # Detailed vehicle information modal
│   └── NetworkStatistics.tsx # Network overview statistics
├── services/
│   └── api.service.ts        # API calls and mock data
├── types/
│   └── vehicle.types.ts      # TypeScript interfaces
├── utils/
│   └── trustScore.utils.ts   # Trust score calculation utilities
├── App.tsx                   # Main application component
├── main.tsx                  # Application entry point
└── index.css                 # Global styles and animations
```

## License

MIT

## Author

University of Ruhuna - Department of Engineering
Final Year Project - 2025
# SDVN-blockchain-ui
# SDVN-blockchain-ui
# SDVN-blockchain-ui
