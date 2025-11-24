import { FC } from "react";
import { NetworkStats } from "../types/vehicle.types";
import { motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  Shield,
  TrendingUp,
  Wifi,
  Server,
} from "lucide-react";

interface NetworkStatsProps {
  stats: NetworkStats;
}

const NetworkStatistics: FC<NetworkStatsProps> = ({ stats }) => {
  const statCards = [
    {
      icon: Wifi,
      label: "Total Vehicles",
      value: stats.totalVehicles,
      color: "text-cyber-blue",
      bgColor: "bg-blue-500/10",
    },
    {
      icon: Activity,
      label: "Active Vehicles",
      value: stats.activeVehicles,
      color: "text-cyber-green",
      bgColor: "bg-green-500/10",
    },
    {
      icon: AlertTriangle,
      label: "Compromised",
      value: stats.compromisedVehicles,
      color: "text-cyber-red",
      bgColor: "bg-red-500/10",
    },
    {
      icon: Shield,
      label: "Avg Trust Score",
      value: stats.averageTrustScore,
      suffix: "/100",
      color: "text-cyber-purple",
      bgColor: "bg-purple-500/10",
    },
    {
      icon: TrendingUp,
      label: "Network Health",
      value: stats.networkHealth,
      suffix: "%",
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/10",
    },
    {
      icon: Server,
      label: "Blockchain Txns",
      value: stats.blockchainTransactions.toLocaleString(),
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`${stat.bgColor} border border-current ${stat.color} p-4 rounded-lg backdrop-blur-sm`}
          >
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className="w-4 h-4" />
              <span className="text-xs font-semibold opacity-80">
                {stat.label}
              </span>
            </div>
            <div className="text-2xl font-bold">
              {stat.value}
              {stat.suffix || ""}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Attack Types Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white/5 border border-cyber-blue/30 p-6 rounded-lg backdrop-blur-sm"
      >
        <h3 className="text-lg font-bold text-cyber-blue mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Attack Detection Summary
          <span className="text-sm font-normal text-gray-400 ml-auto">
            Total: {stats.totalAttacksDetected} detected attacks
          </span>
        </h3>

        <div className="grid grid-cols-5 gap-3">
          {[
            {
              name: "Sybil",
              value: stats.attackTypes.sybil,
              color: "from-red-500 to-red-700",
            },
            {
              name: "Wormhole",
              value: stats.attackTypes.wormhole,
              color: "from-orange-500 to-orange-700",
            },
            {
              name: "Blackhole",
              value: stats.attackTypes.blackhole,
              color: "from-yellow-500 to-yellow-700",
            },
            {
              name: "Poison",
              value: stats.attackTypes.poison,
              color: "from-purple-500 to-purple-700",
            },
            {
              name: "Replay",
              value: stats.attackTypes.replay,
              color: "from-pink-500 to-pink-700",
            },
          ].map((attack) => (
            <div key={attack.name} className="text-center">
              <div
                className={`p-4 rounded-lg bg-gradient-to-br ${attack.color} bg-opacity-20 border border-current mb-2`}
              >
                <div className="text-3xl font-bold text-white">
                  {attack.value}
                </div>
              </div>
              <div className="text-sm text-gray-400">{attack.name}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Network Health Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-white/5 border border-cyber-green/30 p-6 rounded-lg backdrop-blur-sm"
      >
        <h3 className="text-lg font-bold text-cyber-green mb-4">
          Network Health Status
        </h3>
        <div className="relative">
          <div className="w-full bg-gray-700 rounded-full h-4">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${stats.networkHealth}%` }}
              transition={{ duration: 1, delay: 0.8 }}
              className={`h-4 rounded-full ${
                stats.networkHealth >= 90
                  ? "bg-gradient-to-r from-green-500 to-emerald-600"
                  : stats.networkHealth >= 70
                  ? "bg-gradient-to-r from-yellow-500 to-orange-600"
                  : "bg-gradient-to-r from-red-600 to-red-800"
              }`}
              style={{
                boxShadow:
                  stats.networkHealth >= 90
                    ? "0 0 10px #39ff14"
                    : stats.networkHealth >= 70
                    ? "0 0 10px #ffed4e"
                    : "0 0 10px #ff073a",
              }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-2">
            <span>Critical</span>
            <span>Warning</span>
            <span>Good</span>
            <span>Excellent</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default NetworkStatistics;
