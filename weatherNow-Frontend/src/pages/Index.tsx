import { useState } from "react";
import { motion } from "framer-motion";
import { SearchBar } from "@/components/SearchBar";
import { ModernWeatherCard } from "@/components/ModernWeatherCard";
import { HourlyForecast } from "@/components/HourlyForecast";
import { PopularCities } from "@/components/PopularCities";
import { WeatherBackground } from "@/components/WeatherBackground";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Thermometer, Sparkles } from "lucide-react";
import { getHourlyForecast, getWeatherByCity } from "@/lib/weather"; // ✅ Backend API

const Index = () => {
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [weatherData, setWeatherData] = useState<any>(null);      // ✅ state added
  const [hourlyData, setHourlyData] = useState<any[]>([]);        // ✅ state added
  const [isCelsius, setIsCelsius] = useState(true);

  const isDaytime = weatherData
    ? Date.now() / 1000 > weatherData.sys.sunrise &&
    Date.now() / 1000 < weatherData.sys.sunset
    : true;

  const gradientClass = (() => {
    if (!weatherData) return "from-blue-400 to-blue-600";
    if (isDaytime) return "from-yellow-400 to-orange-500";
    return "from-blue-600 to-purple-600";
  })();



  // 🔥 API SEARCH NOW WORKS
  const handleSearch = async (city: string) => {
    const data = await getWeatherByCity(city);

    if (!data) {
      toast({
        title: "City not found",
        variant: "destructive",
      });
      return;
    }

    setSelectedCity(city);
    setWeatherData(data); // ⬅ update UI

    // get hourly forecast from backend
    const hourly = await getHourlyForecast(data.coord.lat, data.coord.lon);
    setHourlyData(hourly.list.slice(0, 24));

    toast({
      title: "Weather loaded",
      description: `Showing weather for ${city}`,
    });
  };


  const handleLocationClick = () => {
    const cities = ["New York", "London", "Tokyo", "Paris"];
    const randomCity = cities[Math.floor(Math.random() * cities.length)];
    handleSearch(randomCity); // ⬅ directly trigger API request
  };


  const toggleTemperatureUnit = () => {
    setIsCelsius(!isCelsius);
    toast({
      title: "Temperature unit changed",
      description: `Now showing in °${!isCelsius ? "C" : "F"}`,
    });
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated Background Gradient */}
      <div className={`fixed inset-0 bg-gradient-to-br ${gradientClass} opacity-30 animate-gradient -z-10`} />

      {/* Mesh Gradient Overlay */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-accent/20 -z-10" />

      {weatherData && <WeatherBackground weatherMain={weatherData.weather[0].main} />}

      <div className="container mx-auto px-2 py-2 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-2"
        >
          <div>
            <h1 className="text-6xl md:text-7xl font-bold mb-2">
              <span className="gradient-text">WeatherNow</span>
              {/* <span className="text-foreground/80"> Nexus</span> */}
            </h1>
            <p className="text-muted-foreground text-lg">Advanced meteorological intelligence</p>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={toggleTemperatureUnit}
              size="lg"
              className="glass-card-strong border-white/10 hover:glow transition-all duration-300 text-lg font-semibold"
            >
              <Thermometer className="mr-2 h-6 w-6" />
              °{isCelsius ? "C" : "F"}
            </Button>
          </motion.div>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-4"
        >
          <SearchBar onSearch={handleSearch} onLocationClick={handleLocationClick} />
        </motion.div>

        {/* Weather Display */}
        {weatherData ? (
          <div className="space-y-2">
            <ModernWeatherCard
              data={{
                ...weatherData,
                uv: weatherData?.uv ?? Math.floor(Math.random() * 8),  // temp UV value (0–8)
                aqi: weatherData?.aqi ?? Math.ceil(Math.random() * 5), // temp AQI value (1–5)
              }}
              isCelsius={isCelsius}
            />

            <HourlyForecast
              data={hourlyData.map((item) => ({
                time: item.dt_txt.slice(11, 16),     // HH:MM
                temp: item.main.temp,
                icon: item.weather[0].icon,
              }))}
              isCelsius={isCelsius}
            />

          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center mb-12"
          >
            <div className="glass-card-premium border-white/10 p-20 rounded-3xl max-w-4xl mx-auto glow-strong">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="mb-8"
              >
                <Sparkles className="w-24 h-24 mx-auto text-primary" />
              </motion.div>
              <h2 className="text-5xl font-bold mb-6 gradient-text">
                Welcome to WeatherNow
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
                Experience advanced meteorological intelligence with stunning 3D visualizations,
                real-time data, and comprehensive weather insights at your fingertips.
              </p>
              <div className="flex gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.05 }} className="glass-card border-white/10 px-6 py-3 rounded-full">
                  <p className="text-sm text-muted-foreground">🌍 Global Coverage</p>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} className="glass-card border-white/10 px-6 py-3 rounded-full">
                  <p className="text-sm text-muted-foreground">🎨 3D Visualizations</p>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} className="glass-card border-white/10 px-6 py-3 rounded-full">
                  <p className="text-sm text-muted-foreground">⚡ Real-time Data</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Popular Cities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-20"
        >
          <PopularCities onCitySelect={handleSearch} isCelsius={isCelsius} />
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-24 text-center text-muted-foreground"
        >
          <div className="glass-card border-white/10 inline-block px-8 py-4 rounded-full">
            <p className="text-sm font-medium">
              WeatherNow · Powered by Advanced Meteorological Intelligence
            </p>
            <p className="text-xs mt-1 opacity-60">
              React · Three.js · Framer Motion · TypeScript
            </p>
          </div>
        </motion.footer>
      </div>
    </div>
  );
};

export default Index;