import { Cloud, Droplets, Wind, Eye, Gauge, Sun, Moon, MapPin, Calendar } from "lucide-react";
import { WeatherData } from "@/data/mockWeatherData";
import { Card } from "@/components/ui/card";

interface WeatherCardProps {
  data: WeatherData;
  isCelsius: boolean;
}

export const WeatherCard = ({ data, isCelsius }: WeatherCardProps) => {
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
    const labels = ["Good", "Fair", "Moderate", "Poor", "Very Poor"];
    return labels[aqi - 1] || "Unknown";
  };

  const getAQIColor = (aqi: number) => {
    const colors = [
      "bg-green-500",
      "bg-yellow-500",
      "bg-orange-500",
      "bg-red-500",
      "bg-purple-500",
    ];
    return colors[aqi - 1] || "bg-gray-500";
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Main Weather Card */}
      <Card className="glass-card-strong border-white/40 p-8 hover:border-white/50 transition-all duration-300">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="h-6 w-6 text-white/90 drop-shadow-lg" />
              <h2 className="text-4xl font-bold text-white drop-shadow-lg">{data.name}</h2>
              <span className="text-xl text-white/80 drop-shadow-lg">{data.sys.country}</span>
            </div>
            <p className="text-white/90 capitalize text-xl mb-6 drop-shadow">
              {data.weather[0].description}
            </p>
            <div className="flex items-baseline gap-3">
              <span className="text-8xl font-bold text-white drop-shadow-2xl">
                {convertTemp(data.main.temp)}°
              </span>
              <span className="text-4xl text-white/80 drop-shadow-lg">
                {isCelsius ? "C" : "F"}
              </span>
            </div>
            <p className="text-white/80 mt-3 text-lg drop-shadow">
              Feels like {convertTemp(data.main.feels_like)}°
            </p>
            <div className="flex gap-6 mt-5 text-base">
              <span className="text-white/90 font-medium drop-shadow">
                ↑ {convertTemp(data.main.temp_max)}°
              </span>
              <span className="text-white/90 font-medium drop-shadow">
                ↓ {convertTemp(data.main.temp_min)}°
              </span>
            </div>
          </div>

          <div className="text-center animate-float">
            <div className="text-9xl mb-4 drop-shadow-2xl">
              {data.weather[0].main === "Clear" && "☀️"}
              {data.weather[0].main === "Rain" && "🌧️"}
              {data.weather[0].main === "Clouds" && "☁️"}
              {data.weather[0].main === "Snow" && "❄️"}
              {data.weather[0].main === "Thunderstorm" && "⛈️"}
            </div>
            <p className="text-xl font-bold text-white drop-shadow-lg">{data.weather[0].main}</p>
          </div>
        </div>
      </Card>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="glass-card border-white/30 p-5 hover:scale-105 hover:border-white/50 transition-all duration-300">
          <div className="flex items-center gap-3 mb-3">
            <Droplets className="h-6 w-6 text-cyan-300 drop-shadow-lg" />
            <span className="text-sm font-medium text-white/90">Humidity</span>
          </div>
          <p className="text-3xl font-bold text-white drop-shadow-lg">{data.main.humidity}%</p>
        </Card>

        <Card className="glass-card border-white/30 p-5 hover:scale-105 hover:border-white/50 transition-all duration-300">
          <div className="flex items-center gap-3 mb-3">
            <Wind className="h-6 w-6 text-blue-300 drop-shadow-lg" />
            <span className="text-sm font-medium text-white/90">Wind</span>
          </div>
          <p className="text-3xl font-bold text-white drop-shadow-lg">
            {data.wind.speed} <span className="text-base">m/s</span>
          </p>
          <p className="text-xs text-white/80 mt-1 font-medium">
            {getWindDirection(data.wind.deg)}
          </p>
        </Card>

        <Card className="glass-card border-white/30 p-5 hover:scale-105 hover:border-white/50 transition-all duration-300">
          <div className="flex items-center gap-3 mb-3">
            <Gauge className="h-6 w-6 text-purple-300 drop-shadow-lg" />
            <span className="text-sm font-medium text-white/90">Pressure</span>
          </div>
          <p className="text-3xl font-bold text-white drop-shadow-lg">
            {data.main.pressure} <span className="text-base">hPa</span>
          </p>
        </Card>

        <Card className="glass-card border-white/30 p-5 hover:scale-105 hover:border-white/50 transition-all duration-300">
          <div className="flex items-center gap-3 mb-3">
            <Eye className="h-6 w-6 text-green-300 drop-shadow-lg" />
            <span className="text-sm font-medium text-white/90">Visibility</span>
          </div>
          <p className="text-3xl font-bold text-white drop-shadow-lg">
            {(data.visibility / 1000).toFixed(1)} <span className="text-base">km</span>
          </p>
        </Card>

        <Card className="glass-card border-white/30 p-5 hover:scale-105 hover:border-white/50 transition-all duration-300">
          <div className="flex items-center gap-3 mb-3">
            <Cloud className="h-6 w-6 text-slate-300 drop-shadow-lg" />
            <span className="text-sm font-medium text-white/90">Cloudiness</span>
          </div>
          <p className="text-3xl font-bold text-white drop-shadow-lg">{data.clouds.all}%</p>
        </Card>

        <Card className="glass-card border-white/30 p-5 hover:scale-105 hover:border-white/50 transition-all duration-300">
          <div className="flex items-center gap-3 mb-3">
            <Sun className="h-6 w-6 text-yellow-300 drop-shadow-lg" />
            <span className="text-sm font-medium text-white/90">UV Index</span>
          </div>
          <p className="text-3xl font-bold text-white drop-shadow-lg">{data.uv}</p>
          <p className="text-xs text-white/80 mt-1 font-medium">
            {data.uv < 3 ? "Low" : data.uv < 6 ? "Moderate" : data.uv < 8 ? "High" : "Very High"}
          </p>
        </Card>

        <Card className="glass-card border-white/30 p-5 hover:scale-105 hover:border-white/50 transition-all duration-300">
          <div className="flex items-center gap-3 mb-3">
            <Sun className="h-6 w-6 text-orange-300 drop-shadow-lg" />
            <span className="text-sm font-medium text-white/90">Sunrise</span>
          </div>
          <p className="text-xl font-bold text-white drop-shadow-lg">{formatTime(data.sys.sunrise)}</p>
        </Card>

        <Card className="glass-card border-white/30 p-5 hover:scale-105 hover:border-white/50 transition-all duration-300">
          <div className="flex items-center gap-3 mb-3">
            <Moon className="h-6 w-6 text-indigo-300 drop-shadow-lg" />
            <span className="text-sm font-medium text-white/90">Sunset</span>
          </div>
          <p className="text-xl font-bold text-white drop-shadow-lg">{formatTime(data.sys.sunset)}</p>
        </Card>
      </div>

      {/* Air Quality */}
      <Card className="glass-card border-white/30 p-6 hover:border-white/50 transition-all duration-300">
        <h3 className="text-xl font-bold mb-5 flex items-center gap-2 text-white drop-shadow-lg">
          <Calendar className="h-6 w-6 text-pink-300" />
          Air Quality Index
        </h3>
        <div className="flex items-center gap-4">
          <div className={`w-4 h-4 rounded-full ${getAQIColor(data.aqi)} drop-shadow-lg`}></div>
          <div className="flex-1">
            <div className="flex justify-between mb-3">
              <span className="font-bold text-white text-lg drop-shadow">{getAQILabel(data.aqi)}</span>
              <span className="text-white/80 font-medium">{data.aqi}/5</span>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
              <div
                className={`h-full ${getAQIColor(data.aqi)} transition-all duration-500 shadow-lg`}
                style={{ width: `${(data.aqi / 5) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};