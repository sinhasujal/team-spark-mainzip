import { useSelector } from 'react-redux';
import { Card, CardContent } from "./ui/card";
import { CheckSquare, Clock, Ban, FileEdit } from "lucide-react";

export const AvailabilityTiles = () => {
  const availability = useSelector((state) => state.analytics.availability);
  
  const tiles = [
    { icon: CheckSquare, label: "Attendance", value: availability.attendance, tileBg: "bg-blue-50", iconBg: "bg-white", iconColor: "text-blue-600", key: "attendance" },
    { icon: Clock, label: "Late Coming", value: availability.lateComing, tileBg: "bg-purple-50", iconBg: "bg-white", iconColor: "text-purple-600", key: "lateComing" },
    { icon: Ban, label: "Absent", value: availability.absent, tileBg: "bg-gray-100", iconBg: "bg-white", iconColor: "text-gray-600", key: "absent" },
    { icon: FileEdit, label: "Leave Apply", value: availability.leaveApply, tileBg: "bg-pink-50", iconBg: "bg-white", iconColor: "text-pink-600", key: "leaveApply" },
  ];

  return (
    <Card className="shadow-card">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-4">Employees Availability</h3>
        <div className="grid grid-cols-2 gap-4">
          {tiles.map((tile) => (
            <div 
              key={tile.key}
              className={`p-4 rounded-xl ${tile.tileBg} hover-lift cursor-pointer`}
            >
              <div className={`w-10 h-10 rounded-lg ${tile.iconBg} shadow-sm flex items-center justify-center mb-3`}>
                <tile.icon className={`w-5 h-5 ${tile.iconColor}`} />
              </div>
              <p className="text-sm text-muted-foreground mb-1">{tile.label}</p>
              <p className="text-xl font-bold">{tile.value}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
