import { TrustScoreRange } from "../types/vehicle.types";

export const TRUST_SCORE_RANGES: TrustScoreRange[] = [
  {
    min: 0,
    max: 89,
    level: "critical",
    color: "from-red-600 to-red-800",
    glowColor: "0 0 20px #ff073a, 0 0 40px #ff073a",
  },
  {
    min: 90,
    max: 94,
    level: "warning",
    color: "from-yellow-500 to-orange-600",
    glowColor: "0 0 20px #ffed4e, 0 0 40px #ffed4e",
  },
  {
    min: 95,
    max: 98,
    level: "good",
    color: "from-blue-500 to-cyan-600",
    glowColor: "0 0 20px #00d9ff, 0 0 40px #00d9ff",
  },
  {
    min: 99,
    max: 100,
    level: "excellent",
    color: "from-green-500 to-emerald-600",
    glowColor: "0 0 20px #39ff14, 0 0 40px #39ff14",
  },
];

export const getTrustScoreLevel = (score: number): TrustScoreRange => {
  const range = TRUST_SCORE_RANGES.find(
    (r) => score >= r.min && score <= r.max
  );
  return range || TRUST_SCORE_RANGES[0];
};

export const getStatusColor = (status: string): string => {
  switch (status) {
    case "active":
      return "text-cyber-green";
    case "compromised":
      return "text-cyber-red";
    default:
      return "text-gray-500";
  }
};
