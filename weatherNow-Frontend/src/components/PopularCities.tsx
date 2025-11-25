import { Card } from "@/components/ui/card";
import { mockCities } from "@/data/mockWeatherData";

interface PopularCitiesProps {
  onCitySelect: (city: string) => void;
  isCelsius: boolean;
}

export const PopularCities = ({ onCitySelect, isCelsius }: PopularCitiesProps) => {
  const convertTemp = (temp: number) => {
    return isCelsius ? temp : Math.round((temp * 9) / 5 + 32);
  };

  const getWeatherEmoji = (weatherMain: string) => {
    const weather = weatherMain.toLowerCase();
    if (weather.includes("clear")) return "☀️";
    if (weather.includes("rain")) return "🌧️";
    if (weather.includes("cloud")) return "☁️";
    if (weather.includes("snow")) return "❄️";
    if (weather.includes("thunder")) return "⛈️";
    return "🌤️";
  };

  return (
    <div>
      <h3 className="text-4xl font-bold mb-10 text-center">
        <span className="gradient-text">Popular Destinations</span>
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
        {mockCities.slice(0, 10).map((city, index) => (
          <Card
            key={index}
            onClick={() => onCitySelect(city.name)}
            className="glass-card border-white/10 p-6 cursor-pointer hover:scale-110 hover:glow-strong hover:border-primary/50 transition-all duration-300 group"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="text-center">
              <div className="text-5xl mb-4 animate-float group-hover:scale-110 transition-transform" style={{ animationDelay: `${index * 100}ms` }}>
                {getWeatherEmoji(city.weather[0].main)}
              </div>
              <h4 className="font-bold text-xl mb-1">{city.name}</h4>
              <p className="text-sm text-muted-foreground mb-3">{city.sys.country}</p>
              <p className="text-3xl font-bold gradient-text">
                {convertTemp(city.main.temp)}°
              </p>
              <p className="text-xs text-muted-foreground capitalize mt-2">
                {city.weather[0].description}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};