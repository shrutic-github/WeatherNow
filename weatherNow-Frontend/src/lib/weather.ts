const BASE_URL = "http://localhost:5000"; // backend

export const getWeatherByCity = async (city: string) => {
  const res = await fetch(`${BASE_URL}/weather?city=${city}`);
  if (!res.ok) return null;
  return res.json();
};

export const getHourlyForecast = async (lat: number, lon: number) => {
  const res = await fetch(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}`);
  if (!res.ok) return null;
  return res.json();
};
