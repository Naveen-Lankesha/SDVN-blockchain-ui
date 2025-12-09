import { FC } from "react";
import { Vehicle } from "../types/vehicle.types";
import { getTrustScoreLevel } from "../utils/trustScore.utils";
import { motion } from "framer-motion";

interface VehicleCardProps {
  vehicle: Vehicle;
  onClick: (vehicle: Vehicle) => void;
}

const VehicleCard: FC<VehicleCardProps> = ({ vehicle, onClick }) => {
  const trustLevel = getTrustScoreLevel(vehicle.overallTrustScore);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
      onClick={() => onClick(vehicle)}
      className={`relative p-4 rounded-lg cursor-pointer border-2 border-opacity-30 
                  bg-gradient-to-br ${trustLevel.color} bg-opacity-10 backdrop-blur-sm
                  hover:border-opacity-60 transition-all duration-300`}
      style={{
        borderColor: trustLevel.color.includes("red")
          ? "#cc0530"
          : trustLevel.color.includes("yellow")
          ? "#ccbe3e"
          : trustLevel.color.includes("blue")
          ? "#00a8cc"
          : "#2acc10",
        boxShadow: "none",
      }}
    >
      {/* Vehicle ID Header */}
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm font-bold text-white font-mono">{vehicle.id}</h3>
        <span
          className={`text-xs px-2 py-1 rounded ${
            vehicle.status === "active"
              ? "bg-green-500/30 text-cyber-green"
              : vehicle.status === "compromised"
              ? "bg-red-500/30 text-cyber-red"
              : "bg-gray-500/30 text-gray-400"
          }`}
        >
          {vehicle.status.toUpperCase()}
        </span>
      </div>

      {/* Overall Trust Score */}
      <div className="text-center mb-3">
        <div className="text-3xl font-bold text-white mb-1">
          {Math.round(vehicle.overallTrustScore)}
        </div>
        <div className="text-xs text-gray-800">Overall Trust Score</div>
      </div>

      {/* Mini Trust Scores Grid */}
      <div className="grid grid-cols-5 gap-1 mb-2">
        {[
          { label: "S", value: vehicle.trustedScoreSybil, title: "Sybil" },
          {
            label: "W",
            value: vehicle.trustedScoreWormhole,
            title: "Wormhole",
          },
          {
            label: "B",
            value: vehicle.trustScoreBlackhole,
            title: "Blackhole",
          },
          { label: "P", value: vehicle.trustScorePoison, title: "Poison" },
          { label: "R", value: vehicle.trustScoreReplay, title: "Replay" },
        ].map((score) => (
          <div
            key={score.label}
            title={`${score.title}: ${score.value}`}
            className={`text-center p-1 rounded text-xs ${
              score.value >= 95
                ? "bg-green-500/30 text-green-400"
                : score.value >= 90
                ? "bg-blue-500/30 text-blue-400"
                : score.value >= 85
                ? "bg-yellow-500/30 text-yellow-400"
                : "bg-red-500/30 text-red-400"
            }`}
          >
            <div className="font-bold">{score.label}</div>
            <div className="text-[10px]">{Math.round(score.value)}</div>
          </div>
        ))}
      </div>

      {/* Attack Indicator */}
      {vehicle.detectedAttacks.length > 0 && (
        <div className="text-xs text-gray-800 flex items-center gap-1 mt-2">
          <span className="animate-pulse">⚠</span>
          <span>{vehicle.detectedAttacks.length} attack(s)</span>
        </div>
      )}

      {/* Hover Indicator */}
      {/* <div className="absolute bottom-2 right-2 text-xs text-gray-500">
        Click for details
      </div> */}
    </motion.div>
  );
};

export default VehicleCard;
