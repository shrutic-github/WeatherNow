export interface WeatherData {
  name: string;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  weather: Array<{
    main: string;
    description: string;
    icon: string;
  }>;
  wind: {
    speed: number;
    deg: number;
  };
  clouds: {
    all: number;
  };
  visibility: number;
  sys: {
    sunrise: number;
    sunset: number;
    country: string;
  };
  coord: {
    lat: number;
    lon: number;
  };
  timezone: number;
  dt: number;
  aqi: number;
  uv: number;
}

export interface HourlyForecast {
  time: string;
  temp: number;
  icon: string;
}

export const mockCities: WeatherData[] = [
  {
    name: "New York",
    main: {
      temp: 22,
      feels_like: 21,
      temp_min: 18,
      temp_max: 25,
      pressure: 1013,
      humidity: 65,
    },
    weather: [
      {
        main: "Clear",
        description: "clear sky",
        icon: "01d",
      },
    ],
    wind: {
      speed: 3.5,
      deg: 220,
    },
    clouds: {
      all: 10,
    },
    visibility: 10000,
    sys: {
      sunrise: 1699000800,
      sunset: 1699041600,
      country: "US",
    },
    coord: {
      lat: 40.7128,
      lon: -74.006,
    },
    timezone: -18000,
    dt: Date.now() / 1000,
    aqi: 2,
    uv: 5,
  },
  {
    name: "London",
    main: {
      temp: 15,
      feels_like: 13,
      temp_min: 12,
      temp_max: 17,
      pressure: 1015,
      humidity: 78,
    },
    weather: [
      {
        main: "Rain",
        description: "light rain",
        icon: "10d",
      },
    ],
    wind: {
      speed: 5.2,
      deg: 180,
    },
    clouds: {
      all: 85,
    },
    visibility: 8000,
    sys: {
      sunrise: 1699000200,
      sunset: 1699037400,
      country: "GB",
    },
    coord: {
      lat: 51.5074,
      lon: -0.1278,
    },
    timezone: 0,
    dt: Date.now() / 1000,
    aqi: 3,
    uv: 2,
  },
  {
    name: "Tokyo",
    main: {
      temp: 18,
      feels_like: 17,
      temp_min: 16,
      temp_max: 20,
      pressure: 1020,
      humidity: 60,
    },
    weather: [
      {
        main: "Clouds",
        description: "few clouds",
        icon: "02d",
      },
    ],
    wind: {
      speed: 4.1,
      deg: 90,
    },
    clouds: {
      all: 35,
    },
    visibility: 10000,
    sys: {
      sunrise: 1698976800,
      sunset: 1699015200,
      country: "JP",
    },
    coord: {
      lat: 35.6762,
      lon: 139.6503,
    },
    timezone: 32400,
    dt: Date.now() / 1000,
    aqi: 2,
    uv: 4,
  },
  {
    name: "Paris",
    main: {
      temp: 16,
      feels_like: 15,
      temp_min: 14,
      temp_max: 18,
      pressure: 1012,
      humidity: 72,
    },
    weather: [
      {
        main: "Clouds",
        description: "overcast clouds",
        icon: "04d",
      },
    ],
    wind: {
      speed: 3.8,
      deg: 270,
    },
    clouds: {
      all: 90,
    },
    visibility: 9000,
    sys: {
      sunrise: 1699001400,
      sunset: 1699038000,
      country: "FR",
    },
    coord: {
      lat: 48.8566,
      lon: 2.3522,
    },
    timezone: 3600,
    dt: Date.now() / 1000,
    aqi: 2,
    uv: 3,
  },
  {
    name: "Dubai",
    main: {
      temp: 32,
      feels_like: 35,
      temp_min: 30,
      temp_max: 34,
      pressure: 1010,
      humidity: 45,
    },
    weather: [
      {
        main: "Clear",
        description: "clear sky",
        icon: "01d",
      },
    ],
    wind: {
      speed: 2.5,
      deg: 45,
    },
    clouds: {
      all: 5,
    },
    visibility: 10000,
    sys: {
      sunrise: 1698982800,
      sunset: 1699021200,
      country: "AE",
    },
    coord: {
      lat: 25.2048,
      lon: 55.2708,
    },
    timezone: 14400,
    dt: Date.now() / 1000,
    aqi: 3,
    uv: 9,
  },
  {
    name: "Mumbai",
    main: {
      temp: 28,
      feels_like: 31,
      temp_min: 26,
      temp_max: 30,
      pressure: 1008,
      humidity: 80,
    },
    weather: [
      {
        main: "Rain",
        description: "moderate rain",
        icon: "10d",
      },
    ],
    wind: {
      speed: 6.2,
      deg: 200,
    },
    clouds: {
      all: 75,
    },
    visibility: 7000,
    sys: {
      sunrise: 1698977400,
      sunset: 1699018200,
      country: "IN",
    },
    coord: {
      lat: 19.076,
      lon: 72.8777,
    },
    timezone: 19800,
    dt: Date.now() / 1000,
    aqi: 4,
    uv: 6,
  },
  {
    name: "Sydney",
    main: {
      temp: 24,
      feels_like: 24,
      temp_min: 22,
      temp_max: 26,
      pressure: 1018,
      humidity: 55,
    },
    weather: [
      {
        main: "Clear",
        description: "clear sky",
        icon: "01d",
      },
    ],
    wind: {
      speed: 4.5,
      deg: 135,
    },
    clouds: {
      all: 15,
    },
    visibility: 10000,
    sys: {
      sunrise: 1698954000,
      sunset: 1699000800,
      country: "AU",
    },
    coord: {
      lat: -33.8688,
      lon: 151.2093,
    },
    timezone: 39600,
    dt: Date.now() / 1000,
    aqi: 1,
    uv: 7,
  },
  {
    name: "Reykjavik",
    main: {
      temp: 2,
      feels_like: -2,
      temp_min: 0,
      temp_max: 4,
      pressure: 1005,
      humidity: 88,
    },
    weather: [
      {
        main: "Snow",
        description: "light snow",
        icon: "13d",
      },
    ],
    wind: {
      speed: 7.5,
      deg: 315,
    },
    clouds: {
      all: 95,
    },
    visibility: 5000,
    sys: {
      sunrise: 1699008000,
      sunset: 1699032000,
      country: "IS",
    },
    coord: {
      lat: 64.1466,
      lon: -21.9426,
    },
    timezone: 0,
    dt: Date.now() / 1000,
    aqi: 1,
    uv: 1,
  },
  {
    name: "Singapore",
    main: {
      temp: 30,
      feels_like: 35,
      temp_min: 28,
      temp_max: 32,
      pressure: 1009,
      humidity: 75,
    },
    weather: [
      {
        main: "Thunderstorm",
        description: "thunderstorm with rain",
        icon: "11d",
      },
    ],
    wind: {
      speed: 5.8,
      deg: 160,
    },
    clouds: {
      all: 80,
    },
    visibility: 8000,
    sys: {
      sunrise: 1698972000,
      sunset: 1699014000,
      country: "SG",
    },
    coord: {
      lat: 1.3521,
      lon: 103.8198,
    },
    timezone: 28800,
    dt: Date.now() / 1000,
    aqi: 3,
    uv: 8,
  },
  {
    name: "Moscow",
    main: {
      temp: -5,
      feels_like: -10,
      temp_min: -7,
      temp_max: -3,
      pressure: 1025,
      humidity: 85,
    },
    weather: [
      {
        main: "Snow",
        description: "heavy snow",
        icon: "13d",
      },
    ],
    wind: {
      speed: 8.2,
      deg: 0,
    },
    clouds: {
      all: 100,
    },
    visibility: 3000,
    sys: {
      sunrise: 1699000800,
      sunset: 1699030800,
      country: "RU",
    },
    coord: {
      lat: 55.7558,
      lon: 37.6173,
    },
    timezone: 10800,
    dt: Date.now() / 1000,
    aqi: 3,
    uv: 0,
  },
];

export const generateHourlyForecast = (baseTemp: number): HourlyForecast[] => {
  const hours: HourlyForecast[] = [];
  const now = new Date();
  
  for (let i = 0; i < 24; i++) {
    const hour = new Date(now.getTime() + i * 60 * 60 * 1000);
    const variation = Math.sin(i / 24 * Math.PI * 2) * 5;
    hours.push({
      time: hour.getHours() === 0 ? "12 AM" : hour.getHours() < 12 ? `${hour.getHours()} AM` : hour.getHours() === 12 ? "12 PM" : `${hour.getHours() - 12} PM`,
      temp: Math.round(baseTemp + variation),
      icon: hour.getHours() >= 6 && hour.getHours() < 18 ? "01d" : "01n",
    });
  }
  
  return hours;
};

export const getWeatherGradient = (weatherMain: string, isDaytime: boolean): string => {
  const weather = weatherMain.toLowerCase();
  
  if (weather.includes("clear")) {
    return isDaytime 
      ? "from-[hsl(var(--sunny-start))] via-[hsl(var(--sunny-mid))] to-[hsl(var(--sunny-end))]"
      : "from-[hsl(var(--clear-night-start))] via-[hsl(var(--clear-night-mid))] to-[hsl(var(--clear-night-end))]";
  }
  
  if (weather.includes("rain")) {
    return "from-[hsl(var(--rainy-start))] via-[hsl(var(--rainy-mid))] to-[hsl(var(--rainy-end))]";
  }
  
  if (weather.includes("thunder") || weather.includes("storm")) {
    return "from-[hsl(var(--stormy-start))] via-[hsl(var(--stormy-mid))] to-[hsl(var(--stormy-end))]";
  }
  
  if (weather.includes("snow")) {
    return "from-[hsl(var(--snowy-start))] via-[hsl(var(--snowy-mid))] to-[hsl(var(--snowy-end))]";
  }
  
  if (weather.includes("cloud")) {
    return "from-[hsl(var(--cloudy-start))] via-[hsl(var(--cloudy-mid))] to-[hsl(var(--cloudy-end))]";
  }
  
  return "from-violet-500 via-purple-500 to-fuchsia-500";
};

export const searchCities = (query: string): string[] => {
  if (!query) return [];
  
  const lowerQuery = query.toLowerCase();
  return mockCities
    .filter(city => city.name.toLowerCase().includes(lowerQuery))
    .map(city => city.name)
    .slice(0, 5);
};

export const getCityWeather = (cityName: string): WeatherData | undefined => {
  return mockCities.find(city => city.name.toLowerCase() === cityName.toLowerCase());
};