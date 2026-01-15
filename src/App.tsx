import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { RefreshCw, Shield, Terminal } from "lucide-react";
import VehicleCard from "./components/VehicleCard";
import VehicleModal from "./components/VehicleModal";
import NetworkStatistics from "./components/NetworkStatistics";
import { Vehicle, NetworkStats } from "./types/vehicle.types";
import { vehicleAPI } from "./services/api.service";

function App() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [networkStats, setNetworkStats] = useState<NetworkStats | null>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    loadData();

    // Auto-refresh every 30 seconds
    const interval = setInterval(() => {
      refreshData();
    }, 300000);

    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [vehiclesData, statsData] = await Promise.all([
        vehicleAPI.getVehicles(),
        vehicleAPI.getNetworkStats(),
      ]);
      setVehicles(vehiclesData);
      setNetworkStats(statsData);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshData = async () => {
    setIsRefreshing(true);
    try {
      const [vehiclesData, statsData] = await Promise.all([
        vehicleAPI.refreshVehicles(),
        vehicleAPI.getNetworkStats(),
      ]);
      setVehicles(vehiclesData);
      setNetworkStats(statsData);
    } catch (error) {
      console.error("Error refreshing data:", error);
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleVehicleClick = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedVehicle(null), 300);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyber-dark to-gray-900">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-4"
          >
            <Shield className="w-16 h-16 text-cyber-blue" />
          </motion.div>
          <div className="text-cyber-blue text-xl font-mono">
            Initializing SDVN Network...
          </div>
          <div className="text-gray-400 text-sm mt-2">
            Establishing secure blockchain connection
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyber-dark via-gray-900 to-cyber-dark text-white">
      {/* Scanline effect */}
      <div className="scanline" />

      {/* Header */}
      <header className="border-b border-cyber-blue/30 bg-black/50 backdrop-blur-sm sticky top-0 z-30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <Shield className="w-8 h-8 text-cyber-blue" />
              <div>
                <h1 className="text-2xl font-bold text-cyber-blue font-mono">
                  SDVN BLOCKCHAIN
                </h1>
                <p className="text-xs text-gray-400">
                  Software-Defined Vehicular Network Security Monitor
                </p>
              </div>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={refreshData}
              disabled={isRefreshing}
              className="flex items-center gap-2 px-4 py-2 bg-cyber-blue/20 border border-cyber-blue text-cyber-blue rounded-lg hover:bg-cyber-blue/30 transition-all disabled:opacity-50"
            >
              <RefreshCw
                className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`}
              />
              <span className="font-mono text-sm">
                {isRefreshing ? "REFRESHING..." : "REFRESH"}
              </span>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Network Statistics */}
        {networkStats && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-2 mb-6">
              <Terminal className="w-6 h-6 text-cyber-blue" />
              <h2 className="text-2xl font-bold text-cyber-blue font-mono">
                NETWORK OVERVIEW
              </h2>
            </div>
            <NetworkStatistics stats={networkStats} />
          </motion.div>
        )}

        {/* Vehicles Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-cyber-green" />
              <h2 className="text-2xl font-bold text-cyber-green font-mono">
                VEHICLE NODES
              </h2>
            </div>
            <div className="text-sm text-gray-400 font-mono">
              Showing {vehicles.length} vehicles
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-4">
            {vehicles.map((vehicle, index) => (
              <motion.div
                key={vehicle.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.01 }}
              >
                <VehicleCard vehicle={vehicle} onClick={handleVehicleClick} />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Footer Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 text-center text-gray-500 text-sm font-mono border-t border-gray-800 pt-6"
        >
          <p>
            Blockchain-based Credible Scheme to Mitigate Routing Attacks in SDVN
          </p>
          <p className="mt-1">Real-time Trust Score Monitoring System</p>
        </motion.div>
      </main>

      {/* Vehicle Detail Modal */}
      <VehicleModal
        vehicle={selectedVehicle}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
