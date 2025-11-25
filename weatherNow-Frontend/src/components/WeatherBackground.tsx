import { useEffect, useState } from "react";

interface WeatherBackgroundProps {
  weatherMain: string;
}

export const WeatherBackground = ({ weatherMain }: WeatherBackgroundProps) => {
  const [particles, setParticles] = useState<Array<{ id: number; left: number; delay: number }>>([]);

  useEffect(() => {
    const weather = weatherMain.toLowerCase();
    
    if (weather.includes("rain") || weather.includes("thunder")) {
      const rainParticles = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
      }));
      setParticles(rainParticles);
    } else if (weather.includes("snow")) {
      const snowParticles = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 3,
      }));
      setParticles(snowParticles);
    } else {
      setParticles([]);
    }
  }, [weatherMain]);

  const weather = weatherMain.toLowerCase();

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Rain Effect */}
      {(weather.includes("rain") || weather.includes("thunder")) && (
        <div className="absolute inset-0">
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="absolute w-0.5 h-12 bg-gradient-to-b from-blue-200/50 to-transparent"
              style={{
                left: `${particle.left}%`,
                animation: `fall 1s linear infinite`,
                animationDelay: `${particle.delay}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Snow Effect */}
      {weather.includes("snow") && (
        <div className="absolute inset-0">
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="absolute w-2 h-2 bg-white rounded-full opacity-70"
              style={{
                left: `${particle.left}%`,
                animation: `snowfall 5s linear infinite`,
                animationDelay: `${particle.delay}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Lightning Flash for Thunderstorms */}
      {weather.includes("thunder") && (
        <div className="absolute inset-0 animate-pulse bg-white/5" />
      )}

      <style>{`
        @keyframes fall {
          0% {
            top: -50px;
            opacity: 1;
          }
          100% {
            top: 100%;
            opacity: 0.3;
          }
        }

        @keyframes snowfall {
          0% {
            top: -20px;
            opacity: 1;
          }
          100% {
            top: 100%;
            opacity: 0;
            transform: translateX(50px);
          }
        }
      `}</style>
    </div>
  );
};