import { motion } from "framer-motion";
import { Sun, Cloud, CloudRain, CloudSnow, CloudLightning, CloudFog } from "lucide-react";

interface WeatherIconProps {
  weatherType: string;
  size?: number;
}

export const WeatherIcon = ({ weatherType, size = 120 }: WeatherIconProps) => {
  const type = weatherType.toLowerCase();

  const iconVariants = {
    initial: { scale: 0, rotate: -180 },
    animate: { 
      scale: 1, 
      rotate: 0
    },
    hover: { 
      scale: 1.1,
      rotate: 5
    }
  };

  const glowVariants = {
    animate: {
      opacity: [0.5, 1, 0.5],
      scale: [1, 1.2, 1]
    }
  };

  const renderIcon = () => {
    if (type.includes('clear') || type.includes('sun')) {
      return (
        <div className="relative">
          <motion.div
            className="absolute inset-0 rounded-full bg-yellow-500/30 blur-3xl"
            variants={glowVariants}
            animate="animate"
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            variants={iconVariants}
            initial="initial"
            animate="animate"
            whileHover="hover"
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <Sun 
              size={size} 
              className="text-yellow-400 drop-shadow-2xl relative z-10" 
              strokeWidth={1.5}
            />
          </motion.div>
        </div>
      );
    }
    
    if (type.includes('rain')) {
      return (
        <div className="relative">
          <motion.div
            className="absolute inset-0 rounded-full bg-blue-500/30 blur-3xl"
            variants={glowVariants}
            animate="animate"
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            variants={iconVariants}
            initial="initial"
            animate="animate"
            whileHover="hover"
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <CloudRain 
              size={size} 
              className="text-blue-400 drop-shadow-2xl relative z-10" 
              strokeWidth={1.5}
            />
          </motion.div>
        </div>
      );
    }
    
    if (type.includes('snow')) {
      return (
        <div className="relative">
          <motion.div
            className="absolute inset-0 rounded-full bg-cyan-500/30 blur-3xl"
            variants={glowVariants}
            animate="animate"
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            variants={iconVariants}
            initial="initial"
            animate="animate"
            whileHover="hover"
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <CloudSnow 
              size={size} 
              className="text-cyan-300 drop-shadow-2xl relative z-10" 
              strokeWidth={1.5}
            />
          </motion.div>
        </div>
      );
    }
    
    if (type.includes('thunder') || type.includes('storm')) {
      return (
        <div className="relative">
          <motion.div
            className="absolute inset-0 rounded-full bg-purple-500/30 blur-3xl"
            variants={glowVariants}
            animate="animate"
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            variants={iconVariants}
            initial="initial"
            animate="animate"
            whileHover="hover"
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <CloudLightning 
              size={size} 
              className="text-purple-400 drop-shadow-2xl relative z-10" 
              strokeWidth={1.5}
            />
          </motion.div>
        </div>
      );
    }
    
    if (type.includes('fog') || type.includes('mist')) {
      return (
        <div className="relative">
          <motion.div
            className="absolute inset-0 rounded-full bg-gray-500/30 blur-3xl"
            variants={glowVariants}
            animate="animate"
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            variants={iconVariants}
            initial="initial"
            animate="animate"
            whileHover="hover"
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <CloudFog 
              size={size} 
              className="text-gray-400 drop-shadow-2xl relative z-10" 
              strokeWidth={1.5}
            />
          </motion.div>
        </div>
      );
    }
    
    return (
      <div className="relative">
          <motion.div
            className="absolute inset-0 rounded-full bg-gray-500/30 blur-3xl"
            variants={glowVariants}
            animate="animate"
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            variants={iconVariants}
            initial="initial"
            animate="animate"
            whileHover="hover"
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
          <Cloud 
            size={size} 
            className="text-gray-400 drop-shadow-2xl relative z-10" 
            strokeWidth={1.5}
          />
        </motion.div>
      </div>
    );
  };

  return (
    <div className="flex items-center justify-center">
      {renderIcon()}
    </div>
  );
};