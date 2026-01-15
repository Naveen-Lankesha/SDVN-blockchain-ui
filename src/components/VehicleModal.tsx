import { FC } from "react";
import { Vehicle } from "../types/vehicle.types";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Shield,
  MapPin,
  Gauge,
  Clock,
  AlertTriangle,
  Activity,
} from "lucide-react";
import { getTrustScoreLevel } from "../utils/trustScore.utils";

interface VehicleModalProps {
  vehicle: Vehicle | null;
  isOpen: boolean;
  onClose: () => void;
}

const VehicleModal: FC<VehicleModalProps> = ({ vehicle, isOpen, onClose }) => {
  if (!vehicle) return null;

  const trustLevel = getTrustScoreLevel(vehicle.overallTrustScore);

  const trustScores = [
    {
      name: "Sybil Attack Defense",
      value: vehicle.trustedScoreSybil,
      icon: Shield,
    },
    {
      name: "Wormhole Attack Defense",
      value: vehicle.trustedScoreWormhole,
      icon: Shield,
    },
    {
      name: "Blackhole Attack Defense",
      value: vehicle.trustScoreBlackhole,
      icon: Shield,
    },
    {
      name: "Poison Attack Defense",
      value: vehicle.trustScorePoison,
      icon: Shield,
    },
    {
      name: "Replay Attack Defense",
      value: vehicle.trustScoreReplay,
      icon: Shield,
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-4xl max-h-[90vh] overflow-hidden"
            >
              <div
                className="bg-gradient-to-br from-cyber-dark to-gray-900 border-2 border-cyber-blue rounded-lg shadow-2xl max-h-[90vh] overflow-y-auto"
                style={{ boxShadow: "0 0 30px rgba(0, 217, 255, 0.3)" }}
              >
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-cyber-blue/30">
                  <div>
                    <h2 className="text-2xl font-bold text-cyber-blue font-mono">
                      {vehicle.id}
                    </h2>
                    <p className="text-sm text-gray-400 mt-1">
                      Vehicle Network Node Details
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <X className="w-6 h-6 text-cyber-blue" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                  {/* Overall Trust Score */}
                  <div
                    className={`p-6 rounded-lg bg-gradient-to-br ${trustLevel.color} bg-opacity-20 border border-current`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-2">
                          Overall Trust Score
                        </h3>
                        <div className="text-5xl font-bold text-white">
                          {vehicle.overallTrustScore}/100
                        </div>
                      </div>
                      <div
                        className={`px-4 py-2 rounded-lg text-sm font-bold ${
                          vehicle.status === "active"
                            ? "bg-green-500/30 text-cyber-green"
                            : vehicle.status === "compromised"
                            ? "bg-red-500/30 text-cyber-red"
                            : "bg-gray-500/30 text-gray-400"
                        }`}
                      >
                        STATUS: {vehicle.status.toUpperCase()}
                      </div>
                    </div>
                  </div>

                  {/* Trust Scores Breakdown */}
                  <div>
                    <h3 className="text-lg font-semibold text-cyber-blue mb-4 flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Security Trust Scores
                    </h3>
                    <div className="space-y-3">
                      {trustScores.map((score) => {
                        const scoreLevel = getTrustScoreLevel(score.value);
                        return (
                          <div
                            key={score.name}
                            className="bg-white/5 p-4 rounded-lg"
                          >
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-sm text-gray-300">
                                {score.name}
                              </span>
                              <span className="text-lg font-bold text-white">
                                {score.value}/100
                              </span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-2">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${score.value}%` }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                                className={`h-2 rounded-full bg-gradient-to-r ${scoreLevel.color}`}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Vehicle Information */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 p-4 rounded-lg">
                      <div className="flex items-center gap-2 text-cyber-blue mb-2">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm font-semibold">Location</span>
                      </div>
                      <p className="text-white font-mono text-sm">
                        {vehicle.location.latitude === 0 ||
                        vehicle.location.latitude === null
                          ? "Pending"
                          : `${vehicle.location.latitude.toFixed(
                              4
                            )}°N, ${vehicle.location.longitude?.toFixed(4)}°E`}
                      </p>
                    </div>

                    <div className="bg-white/5 p-4 rounded-lg">
                      <div className="flex items-center gap-2 text-cyber-blue mb-2">
                        <Gauge className="w-4 h-4" />
                        <span className="text-sm font-semibold">Speed</span>
                      </div>
                      <p className="text-white font-mono text-sm">
                        {vehicle.speed === 0 || vehicle.speed === null
                          ? "Pending"
                          : `${vehicle.speed} km/h`}
                      </p>
                    </div>

                    <div className="bg-white/5 p-4 rounded-lg">
                      <div className="flex items-center gap-2 text-cyber-blue mb-2">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm font-semibold">
                          Last Update
                        </span>
                      </div>
                      <p className="text-white font-mono text-sm">
                        {new Date(vehicle.lastUpdate).toLocaleString()}
                      </p>
                    </div>

                    <div className="bg-white/5 p-4 rounded-lg">
                      <div className="flex items-center gap-2 text-cyber-blue mb-2">
                        <Activity className="w-4 h-4" />
                        <span className="text-sm font-semibold">
                          Blockchain Txns
                        </span>
                      </div>
                      <p className="text-white font-mono text-sm">
                        {vehicle.blockchainTransactions === 0
                          ? "Pending"
                          : vehicle.blockchainTransactions.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Detected Attacks */}
                  {vehicle.detectedAttacks.length > 0 && (
                    <div className="bg-red-500/10 border border-red-500/30 p-4 rounded-lg">
                      <div className="flex items-center gap-2 text-cyber-red mb-3">
                        <AlertTriangle className="w-5 h-5" />
                        <span className="font-semibold">Detected Attacks</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {vehicle.detectedAttacks.map((attack, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-red-500/20 text-cyber-red text-sm rounded-full border border-red-500/30"
                          >
                            {attack}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {vehicle.detectedAttacks.length === 0 && (
                    <div className="bg-green-500/10 border border-green-500/30 p-4 rounded-lg">
                      <div className="flex items-center gap-2 text-cyber-green">
                        <Shield className="w-5 h-5" />
                        <span className="font-semibold">
                          No security threats detected
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default VehicleModal;
