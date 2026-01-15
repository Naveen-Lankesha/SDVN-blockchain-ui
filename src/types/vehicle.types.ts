export interface Vehicle {
  id: string;
  trustedScoreSybil: number;
  trustedScoreWormhole: number;
  trustScoreBlackhole: number;
  trustScorePoison: number;
  trustScoreReplay: number;
  overallTrustScore: number;
  location: {
    latitude: number | null;
    longitude: number | null;
  };
  speed: number | null;
  status: "active" | "inactive" | "compromised";
  lastUpdate: string;
  detectedAttacks: string[];
  blockchainTransactions: number;
}

export interface NetworkStats {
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

export type TrustScoreLevel = "critical" | "warning" | "good" | "excellent";

export interface TrustScoreRange {
  min: number;
  max: number;
  level: TrustScoreLevel;
  color: string;
  glowColor: string;
}
