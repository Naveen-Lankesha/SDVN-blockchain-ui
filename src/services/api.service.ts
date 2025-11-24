import { Vehicle, NetworkStats } from "../types/vehicle.types";

// Generate random vehicle data
const generateVehicleData = (count: number): Vehicle[] => {
  const vehicles: Vehicle[] = [];

  for (let i = 1; i <= count; i++) {
    const trustedScoreSybil = Math.floor(Math.random() * 30) + 70;
    const trustedScoreWormhole = Math.floor(Math.random() * 30) + 70;
    const trustScoreBlackhole = Math.floor(Math.random() * 30) + 70;
    const trustScorePoison = Math.floor(Math.random() * 30) + 70;
    const trustScoreReplay = Math.floor(Math.random() * 30) + 70;

    const overallTrustScore = Math.floor(
      (trustedScoreSybil +
        trustedScoreWormhole +
        trustScoreBlackhole +
        trustScorePoison +
        trustScoreReplay) /
        5
    );

    const detectedAttacks: string[] = [];
    if (trustedScoreSybil < 90) detectedAttacks.push("Sybil Attack");
    if (trustedScoreWormhole < 90) detectedAttacks.push("Wormhole Attack");
    if (trustScoreBlackhole < 90) detectedAttacks.push("Blackhole Attack");
    if (trustScorePoison < 90) detectedAttacks.push("Poison Attack");
    if (trustScoreReplay < 90) detectedAttacks.push("Replay Attack");

    const status =
      overallTrustScore < 85
        ? "compromised"
        : Math.random() > 0.1
        ? "active"
        : "inactive";

    vehicles.push({
      id: `VEH-${String(i).padStart(4, "0")}`,
      trustedScoreSybil,
      trustedScoreWormhole,
      trustScoreBlackhole,
      trustScorePoison,
      trustScoreReplay,
      overallTrustScore,
      location: {
        latitude: 6.9271 + (Math.random() - 0.5) * 0.1,
        longitude: 79.8612 + (Math.random() - 0.5) * 0.1,
      },
      speed: Math.floor(Math.random() * 80) + 20,
      status,
      lastUpdate: new Date(Date.now() - Math.random() * 300000).toISOString(),
      detectedAttacks,
      blockchainTransactions: Math.floor(Math.random() * 1000) + 100,
    });
  }

  return vehicles;
};

// Mock API class
class VehicleAPI {
  private vehicles: Vehicle[] = [];
  private vehicleCount: number = 120;

  constructor() {
    this.vehicles = generateVehicleData(this.vehicleCount);
  }

  // Get all vehicles
  async getVehicles(): Promise<Vehicle[]> {
    // Simulate network delay
    await this.delay(300);
    return this.vehicles;
  }

  // Get single vehicle by ID
  async getVehicleById(id: string): Promise<Vehicle | null> {
    await this.delay(200);
    return this.vehicles.find((v) => v.id === id) || null;
  }

  // Get network statistics
  async getNetworkStats(): Promise<NetworkStats> {
    await this.delay(250);

    const activeVehicles = this.vehicles.filter(
      (v) => v.status === "active"
    ).length;
    const compromisedVehicles = this.vehicles.filter(
      (v) => v.status === "compromised"
    ).length;
    const averageTrustScore = Math.floor(
      this.vehicles.reduce((sum, v) => sum + v.overallTrustScore, 0) /
        this.vehicles.length
    );

    const attackTypes = {
      sybil: this.vehicles.filter((v) =>
        v.detectedAttacks.includes("Sybil Attack")
      ).length,
      wormhole: this.vehicles.filter((v) =>
        v.detectedAttacks.includes("Wormhole Attack")
      ).length,
      blackhole: this.vehicles.filter((v) =>
        v.detectedAttacks.includes("Blackhole Attack")
      ).length,
      poison: this.vehicles.filter((v) =>
        v.detectedAttacks.includes("Poison Attack")
      ).length,
      replay: this.vehicles.filter((v) =>
        v.detectedAttacks.includes("Replay Attack")
      ).length,
    };

    const totalAttacksDetected = Object.values(attackTypes).reduce(
      (a, b) => a + b,
      0
    );

    return {
      totalVehicles: this.vehicles.length,
      activeVehicles,
      compromisedVehicles,
      averageTrustScore,
      totalAttacksDetected,
      networkHealth: Math.floor((activeVehicles / this.vehicles.length) * 100),
      blockchainTransactions: this.vehicles.reduce(
        (sum, v) => sum + v.blockchainTransactions,
        0
      ),
      attackTypes,
    };
  }

  // Refresh vehicle data (simulate real-time updates)
  async refreshVehicles(): Promise<Vehicle[]> {
    await this.delay(500);
    this.vehicles = this.vehicles
      .map((vehicle) => ({
        ...vehicle,
        trustedScoreSybil: Math.max(
          70,
          Math.min(100, vehicle.trustedScoreSybil + (Math.random() - 0.5) * 5)
        ),
        trustedScoreWormhole: Math.max(
          70,
          Math.min(
            100,
            vehicle.trustedScoreWormhole + (Math.random() - 0.5) * 5
          )
        ),
        trustScoreBlackhole: Math.max(
          70,
          Math.min(100, vehicle.trustScoreBlackhole + (Math.random() - 0.5) * 5)
        ),
        trustScorePoison: Math.max(
          70,
          Math.min(100, vehicle.trustScorePoison + (Math.random() - 0.5) * 5)
        ),
        trustScoreReplay: Math.max(
          70,
          Math.min(100, vehicle.trustScoreReplay + (Math.random() - 0.5) * 5)
        ),
        lastUpdate: new Date().toISOString(),
      }))
      .map((vehicle) => ({
        ...vehicle,
        overallTrustScore: Math.floor(
          (vehicle.trustedScoreSybil +
            vehicle.trustedScoreWormhole +
            vehicle.trustScoreBlackhole +
            vehicle.trustScorePoison +
            vehicle.trustScoreReplay) /
            5
        ),
      }));
    return this.vehicles;
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

export const vehicleAPI = new VehicleAPI();

// Export for easy endpoint replacement
export const API_ENDPOINTS = {
  GET_VEHICLES: "/api/vehicles",
  GET_VEHICLE_BY_ID: "/api/vehicles/:id",
  GET_NETWORK_STATS: "/api/network/stats",
  REFRESH_VEHICLES: "/api/vehicles/refresh",
};
