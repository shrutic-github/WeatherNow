import { Card } from "@/components/ui/card";
import { HourlyForecast as HourlyData } from "@/data/mockWeatherData";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface HourlyForecastProps {
  data: HourlyData[];
  isCelsius: boolean;
}

export const HourlyForecast = ({ data, isCelsius }: HourlyForecastProps) => {
  const convertTemp = (temp: number) => {
    return isCelsius ? temp : Math.round((temp * 9) / 5 + 32);
  };

  const chartData = data.map((item) => ({
    time: item.time,
    temp: convertTemp(item.temp),
  }));

  return (
    <Card className="glass-card-strong border-white/10 p-8 glow">
      <h3 className="text-2xl font-bold mb-6 gradient-text">24-Hour Forecast</h3>
      
      <div className="h-64 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis
              dataKey="time"
              stroke="rgba(255, 255, 255, 0.8)"
              style={{ fontSize: "13px", fontWeight: 500 }}
              tick={{ fill: "rgba(255, 255, 255, 0.9)" }}
            />
            <YAxis
              stroke="rgba(255, 255, 255, 0.8)"
              style={{ fontSize: "13px", fontWeight: 500 }}
              tick={{ fill: "rgba(255, 255, 255, 0.9)" }}
              label={{ 
                value: `°${isCelsius ? "C" : "F"}`, 
                angle: -90, 
                position: "insideLeft",
                fill: "rgba(255, 255, 255, 0.9)",
                fontWeight: 600
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255, 255, 255, 0.25)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.4)",
                borderRadius: "12px",
                color: "#fff",
                fontWeight: 600,
                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
              }}
            />
            <Line
              type="monotone"
              dataKey="temp"
              stroke="#a78bfa"
              strokeWidth={4}
              dot={{ fill: "#c4b5fd", r: 5, strokeWidth: 2, stroke: "#fff" }}
              activeDot={{ r: 7, fill: "#fff", stroke: "#a78bfa", strokeWidth: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {data.slice(0, 12).map((item, index) => (
          <div
            key={index}
            className="flex-shrink-0 glass-card border-white/10 p-5 rounded-xl min-w-[100px] text-center hover:scale-110 hover:glow transition-all duration-300 cursor-pointer"
          >
            <p className="text-sm font-semibold mb-3 text-muted-foreground">{item.time}</p>
            <div className="text-4xl mb-3">
              {item.icon.includes("d") ? "☀️" : "🌙"}
            </div>
            <p className="text-2xl font-bold">
              {convertTemp(item.temp)}°
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
};