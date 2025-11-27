import { useSelector } from 'react-redux';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

export const EmployeeDonutChart = () => {
  const employeeStats = useSelector((state) => state.analytics.employeeStats);
  
  const data = [
    { name: "Man", value: employeeStats.male, color: "#60a5fa" },
    { name: "Women", value: employeeStats.female, color: "#f472b6" },
  ];
  
  const total = employeeStats.total;

  return (
    <Card className="shadow-card hover-lift">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-semibold">Total Employees</CardTitle>
        <span className="text-3xl font-bold">{total}</span>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={75}
              paddingAngle={2}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="flex justify-center gap-8 mt-2">
          {data.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-muted-foreground">{item.name}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
