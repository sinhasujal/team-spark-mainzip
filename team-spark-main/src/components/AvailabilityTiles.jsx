import { useSelector, useDispatch } from 'react-redux';
import { Card, CardContent } from "./ui/card";
import { CheckSquare, Clock, Ban, FileEdit, Plus, Minus } from "lucide-react";
import { incrementAvailability, decrementAvailability } from '../redux/slices/analyticsSlice';
import { Button } from "./ui/button";
import { useState } from 'react';
import { cn } from "@/lib/utils";

export const AvailabilityTiles = () => {
  const dispatch = useDispatch();
  const availability = useSelector((state) => state.analytics.availability);
  const [hoveredTile, setHoveredTile] = useState(null);
  
  const tiles = [
    { icon: CheckSquare, label: "Attendance", value: availability.attendance, tileBg: "bg-gradient-to-br from-blue-50 to-blue-100", iconBg: "bg-white", iconColor: "text-blue-600", hoverBg: "hover:from-blue-100 hover:to-blue-200", key: "attendance" },
    { icon: Clock, label: "Late Coming", value: availability.lateComing, tileBg: "bg-gradient-to-br from-purple-50 to-purple-100", iconBg: "bg-white", iconColor: "text-purple-600", hoverBg: "hover:from-purple-100 hover:to-purple-200", key: "lateComing" },
    { icon: Ban, label: "Absent", value: availability.absent, tileBg: "bg-gradient-to-br from-gray-50 to-gray-100", iconBg: "bg-white", iconColor: "text-gray-600", hoverBg: "hover:from-gray-100 hover:to-gray-200", key: "absent" },
    { icon: FileEdit, label: "Leave Apply", value: availability.leaveApply, tileBg: "bg-gradient-to-br from-pink-50 to-pink-100", iconBg: "bg-white", iconColor: "text-pink-600", hoverBg: "hover:from-pink-100 hover:to-pink-200", key: "leaveApply" },
  ];

  const handleIncrement = (type) => {
    dispatch(incrementAvailability({ type }));
  };

  const handleDecrement = (type) => {
    dispatch(decrementAvailability({ type }));
  };

  return (
    <Card className="shadow-card hover-scale animate-slide-up">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-4">Employees Availability</h3>
        <div className="grid grid-cols-2 gap-4">
          {tiles.map((tile, index) => (
            <div 
              key={tile.key}
              className={cn(
                `p-4 rounded-xl transition-all duration-300 cursor-pointer relative overflow-hidden`,
                tile.tileBg,
                tile.hoverBg
              )}
              onMouseEnter={() => setHoveredTile(tile.key)}
              onMouseLeave={() => setHoveredTile(null)}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={cn(
                `w-10 h-10 rounded-lg shadow-sm flex items-center justify-center mb-3 transition-transform duration-300`,
                tile.iconBg,
                hoveredTile === tile.key && "scale-110"
              )}>
                <tile.icon className={`w-5 h-5 ${tile.iconColor}`} />
              </div>
              <p className="text-sm text-muted-foreground mb-1">{tile.label}</p>
              <p className="text-2xl font-bold">{tile.value}</p>
              
              <div className={cn(
                "absolute bottom-2 right-2 flex gap-1 transition-all duration-300",
                hoveredTile === tile.key ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
              )}>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7 rounded-full bg-white/80 hover:bg-white shadow-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDecrement(tile.key);
                  }}
                >
                  <Minus className="h-3 w-3" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7 rounded-full bg-white/80 hover:bg-white shadow-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleIncrement(tile.key);
                  }}
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
