import { motion } from "framer-motion";
import { Cloud, Droplets, Wind, Eye, Gauge, Sun, Moon, MapPin, Activity } from "lucide-react";
import { WeatherData } from "@/data/mockWeatherData";
import { Card } from "@/components/ui/card";
import { WeatherIcon } from "./WeatherIcon";

interface ModernWeatherCardProps {
  data: any;
  isCelsius: boolean;
}

export const ModernWeatherCard = ({ data, isCelsius }: ModernWeatherCardProps) => {
  const convertTemp = (temp: number) => {
    return isCelsius ? temp : Math.round((temp * 9) / 5 + 32);
  };

  const getWindDirection = (deg: number) => {
    const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    const index = Math.round(deg / 45) % 8;
    return directions[index];
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getAQILabel = (aqi: number) => {
    const labels = ["Excellent", "Good", "Moderate", "Poor", "Hazardous"];
    return labels[aqi - 1] || "Unknown";
  };

  const getAQIColor = (aqi: number) => {
    const colors = [
      "from-green-500 to-emerald-500",
      "from-yellow-500 to-amber-500",
      "from-orange-500 to-red-500",
      "from-red-500 to-rose-600",
      "from-purple-600 to-fuchsia-600",
    ];
    return colors[aqi - 1] || "from-gray-500 to-gray-600";
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-2"
    >
      {/* Hero Card with 3D */}
      <motion.div
        variants={itemVariants}
        className="flex flex-row gap-8 justify-evenly flex-wrap"
      >
        <Card className="glass-card-premium border-white/10 p-4 glow-strong overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />

          <div className="grid md:grid-cols-2 gap-3 relative z-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <MapPin className="h-7 w-7 text-primary" />
                <div>
                  <h2 className="text-4xl font-bold">{data.name}</h2>
                  <p className="text-muted-foreground text-lg">{data.sys.country}</p>
                </div>


              </div>

              <p className="text-xl text-muted-foreground capitalize mb-8">
                {data.weather[0].description}
              </p>

              <div className="flex items-baseline gap-2 mb-2">
                <motion.span
                  className="text-6xl font-bold gradient-text"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 100 }}
                >
                  {convertTemp(data.main.temp)}°
                </motion.span>
                <span className="text-1xl text-muted-foreground">
                  {isCelsius ? "C" : "F"}
                </span>
              </div>

              <div className="flex gap-6 text-lg">
                <div>
                  <p className="text-muted-foreground">Feels like</p>
                  <p className="text-2xl font-semibold">{convertTemp(data.main.feels_like)}°</p>
                </div>
                <div>
                  <p className="text-muted-foreground">High / Low</p>
                  <p className="text-2xl font-semibold">
                    {convertTemp(data.main.temp_max)}° / {convertTemp(data.main.temp_min)}°
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <WeatherIcon weatherType={data.weather[0].main} size={120} />
            </div>
          </div>
        </Card>
        <Card className="glass-card-strong border-white/10 p-8 glow w-1/2">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Activity className="h-6 w-6 text-primary" />
            Advanced Metrics
          </h3>
          <div className="grid grid-cols-2 gap-6">
            <div className="text-center">
              <div className="text-5xl font-bold gradient-text mb-2">
                {data.main.humidity}%
              </div>
              <p className="text-sm text-muted-foreground">Relative Humidity</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold gradient-text mb-2">
                {data.main.pressure}
              </div>
              <p className="text-sm text-muted-foreground">Pressure (hPa)</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold gradient-text mb-2">
                {data.wind.speed}
              </div>
              <p className="text-sm text-muted-foreground">Wind Speed (m/s)</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold gradient-text mb-2">
                {data.uv}
              </div>
              <p className="text-sm text-muted-foreground">UV Index</p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Bento Grid Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-8 gap-2">
        {[
          { icon: Droplets, label: "Humidity", value: `${data.main.humidity}%`, color: "text-cyan-400" },
          { icon: Wind, label: "Wind Speed", value: `${data.wind.speed} m/s`, subValue: getWindDirection(data.wind.deg), color: "text-blue-400" },
          { icon: Gauge, label: "Pressure", value: `${data.main.pressure}`, subValue: "hPa", color: "text-purple-400" },
          { icon: Eye, label: "Visibility", value: `${(data.visibility / 1000).toFixed(1)}`, subValue: "km", color: "text-green-400" },
          { icon: Cloud, label: "Cloudiness", value: `${data.clouds.all}%`, color: "text-slate-400" },
          { icon: Sun, label: "UV Index", value: data.uv.toString(), subValue: data.uv < 3 ? "Low" : data.uv < 6 ? "Moderate" : "High", color: "text-yellow-400" },
          { icon: Sun, label: "Sunrise", value: formatTime(data.sys.sunrise), color: "text-orange-400" },
          { icon: Moon, label: "Sunset", value: formatTime(data.sys.sunset), color: "text-indigo-400" },
        ].map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Card className="glass-card border-white/10 p-5 glow cursor-pointer h-[22vh]">
              <item.icon className={`h-7 w-7 ${item.color} mb-3`} />
              <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
              <p className="text-2xl font-bold mb-1">{item.value}</p>
              {item.subValue && (
                <p className="text-xs text-muted-foreground">{item.subValue}</p>
              )}
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Air Quality */}
      <motion.div variants={itemVariants}>
        <Card className="glass-card-strong border-white/10 p-6 glow">
          <h3 className="text-xl font-bold mb-6">Air Quality Index</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-2xl font-bold">{getAQILabel(data.aqi)}</p>
                <p className="text-sm text-muted-foreground">AQI: {data.aqi}/5</p>
              </div>
              <motion.div
                className={`px-6 py-3 rounded-full bg-gradient-to-r ${getAQIColor(data.aqi)} text-white font-semibold`}
                whileHover={{ scale: 1.1 }}
              >
                {data.aqi}/5
              </motion.div>
            </div>
            <div className="relative h-3 bg-muted rounded-full overflow-hidden">
              <motion.div
                className={`h-full bg-gradient-to-r ${getAQIColor(data.aqi)}`}
                initial={{ width: 0 }}
                animate={{ width: `${(data.aqi / 5) * 100}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
};