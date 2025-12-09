import { Vehicle, NetworkStats } from "../types/vehicle.types";

// API Configuration
const API_BASE_URL = "http://localhost:5000";
const DEFAULT_USER_ID = "controller1";
const DEFAULT_ORG_ID = "Org1";

// Backend API Response Interface
interface BackendVehicleResponse {
  VIN: string;
  createdAt: string;
  locations: any[];
  neighborArray: any[];
  neighborArrayBlackholeVotes: any[];
  neighborArrayRoutingData: any[];
  overallTrustScore: number;
  publicKey: string;
  registrationStatus: string;
  trustScoreBlackhole: number;
  trustScorePoison: number;
  trustScoreReplay: number;
  trustedScoreSybil: number;
  trustedScoreWromehole: number;
}

// Transform backend response to frontend Vehicle type
const transformVehicleData = (backendData: BackendVehicleResponse): Vehicle => {
  const {
    VIN,
    trustedScoreSybil,
    trustedScoreWromehole,
    trustScoreBlackhole,
    trustScorePoison,
    trustScoreReplay,
    overallTrustScore,
    createdAt,
    registrationStatus,
  } = backendData;

  const detectedAttacks: string[] = [];
  if (trustedScoreSybil < 90) detectedAttacks.push("Sybil Attack");
  if (trustedScoreWromehole < 90) detectedAttacks.push("Wormhole Attack");
  if (trustScoreBlackhole < 90) detectedAttacks.push("Blackhole Attack");
  if (trustScorePoison < 90) detectedAttacks.push("Poison Attack");
  if (trustScoreReplay < 90) detectedAttacks.push("Replay Attack");

  const status =
    registrationStatus === "active"
      ? overallTrustScore < 85
        ? "compromised"
        : "active"
      : "inactive";

  return {
    id: `VEH-${VIN.padStart(4, "0")}`,
    trustedScoreSybil,
    trustedScoreWormhole: trustedScoreWromehole,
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
    lastUpdate: createdAt,
    detectedAttacks,
    blockchainTransactions: Math.floor(Math.random() * 1000) + 100,
  };
};

// API class
class VehicleAPI {
  private baseUrl: string;
  private userId: string;
  private orgId: string;

  constructor(
    baseUrl: string = API_BASE_URL,
    userId: string = DEFAULT_USER_ID,
    orgId: string = DEFAULT_ORG_ID
  ) {
    this.baseUrl = baseUrl;
    this.userId = userId;
    this.orgId = orgId;
  }

  // Get all vehicles
  async getVehicles(): Promise<Vehicle[]> {
    try {
      // Fetch multiple vehicles (assuming VINs 1-120)
      const vehiclePromises = [];
      for (let i = 1; i <= 120; i++) {
        vehiclePromises.push(this.fetchVehicle(i.toString()));
      }

      const results = await Promise.allSettled(vehiclePromises);
      const vehicles = results
        .filter(
          (result): result is PromiseFulfilledResult<Vehicle> =>
            result.status === "fulfilled"
        )
        .map((result) => result.value);

      return vehicles;
    } catch (error) {
      console.error("Error fetching vehicles:", error);
      throw error;
    }
  }

  // Fetch single vehicle from backend
  private async fetchVehicle(vin: string): Promise<Vehicle> {
    const url = `${this.baseUrl}/vehicles/${vin}?userId=${this.userId}&orgID=${this.orgId}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch vehicle ${vin}: ${response.statusText}`);
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error(`API returned error for vehicle ${vin}`);
    }

    return transformVehicleData(data.data);
  }

  // Get single vehicle by ID
  async getVehicleById(id: string): Promise<Vehicle | null> {
    try {
      // Extract VIN from id format (VEH-0001 -> 1)
      const vin = id.replace("VEH-", "").replace(/^0+/, "");
      return await this.fetchVehicle(vin);
    } catch (error) {
      console.error(`Error fetching vehicle ${id}:`, error);
      return null;
    }
  }

  // Get network statistics
  async getNetworkStats(): Promise<NetworkStats> {
    try {
      const vehicles = await this.getVehicles();

      const activeVehicles = vehicles.filter(
        (v) => v.status === "active"
      ).length;
      const compromisedVehicles = vehicles.filter(
        (v) => v.status === "compromised"
      ).length;

      const averageTrustScore =
        vehicles.length > 0
          ? Math.floor(
              vehicles.reduce((sum, v) => sum + v.overallTrustScore, 0) /
                vehicles.length
            )
          : 0;

      const attackTypes = {
        sybil: vehicles.filter((v) =>
          v.detectedAttacks.includes("Sybil Attack")
        ).length,
        wormhole: vehicles.filter((v) =>
          v.detectedAttacks.includes("Wormhole Attack")
        ).length,
        blackhole: vehicles.filter((v) =>
          v.detectedAttacks.includes("Blackhole Attack")
        ).length,
        poison: vehicles.filter((v) =>
          v.detectedAttacks.includes("Poison Attack")
        ).length,
        replay: vehicles.filter((v) =>
          v.detectedAttacks.includes("Replay Attack")
        ).length,
      };

      const totalAttacksDetected = Object.values(attackTypes).reduce(
        (a, b) => a + b,
        0
      );

      return {
        totalVehicles: vehicles.length,
        activeVehicles,
        compromisedVehicles,
        averageTrustScore,
        totalAttacksDetected,
        networkHealth:
          vehicles.length > 0
            ? Math.floor((activeVehicles / vehicles.length) * 100)
            : 0,
        blockchainTransactions: vehicles.reduce(
          (sum, v) => sum + v.blockchainTransactions,
          0
        ),
        attackTypes,
      };
    } catch (error) {
      console.error("Error calculating network stats:", error);
      throw error;
    }
  }

  // Refresh vehicle data
  async refreshVehicles(): Promise<Vehicle[]> {
    return this.getVehicles();
  }
}

export const vehicleAPI = new VehicleAPI();

// Export API configuration for customization
export { API_BASE_URL, DEFAULT_USER_ID, DEFAULT_ORG_ID };

// Export for easy endpoint replacement
export const API_ENDPOINTS = {
  GET_VEHICLES: "/vehicles",
  GET_VEHICLE_BY_ID: "/vehicles/:id",
  GET_NETWORK_STATS: "/network/stats",
  REFRESH_VEHICLES: "/vehicles/refresh",
};
