import { useSelector } from 'react-redux';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { TrendingUp } from "lucide-react";

export const EmployeeChart = () => {
  const data = useSelector((state) => state.analytics.employeeData);
  const darkMode = useSelector((state) => state.ui.darkMode);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-xl p-3 shadow-glow">
          <p className="text-sm font-medium">{label}</p>
          <p className="text-lg font-bold text-primary">{payload[0].value} employees</p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="shadow-card hover-scale animate-slide-up overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-semibold">Employees Info</CardTitle>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <TrendingUp className="w-4 h-4 text-green-500" />
          <span className="text-green-500 font-medium">+12.5%</span>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(343 89% 77%)" stopOpacity={0.4}/>
                <stop offset="50%" stopColor="hsl(25 100% 67%)" stopOpacity={0.2}/>
                <stop offset="100%" stopColor="hsl(25 100% 67%)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="strokeGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="hsl(343 89% 77%)" />
                <stop offset="100%" stopColor="hsl(25 100% 67%)" />
              </linearGradient>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke={darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.06)"} 
              vertical={false}
            />
            <XAxis 
              dataKey="date" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              dx={-10}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="url(#strokeGradient)" 
              strokeWidth={3}
              fill="url(#colorValue)"
              dot={{ 
                fill: 'white', 
                stroke: 'hsl(343 89% 77%)', 
                strokeWidth: 2, 
                r: 4 
              }}
              activeDot={{ 
                fill: 'hsl(343 89% 77%)', 
                stroke: 'white', 
                strokeWidth: 2, 
                r: 6,
                className: "drop-shadow-lg"
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
