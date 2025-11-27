import { useSelector } from 'react-redux';
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { FileText, Users, UserCheck, Clock } from "lucide-react";

export const KPIPanel = () => {
  const { applications, interviews: interviewCount, hired, upcomingInterviews } = useSelector((state) => state.kpi);
  
  const kpis = [
    { icon: Users, label: "Interviews", value: interviewCount, bgColor: "bg-purple-100", iconColor: "text-purple-600" },
    { icon: UserCheck, label: "Hired", value: hired, bgColor: "bg-teal-100", iconColor: "text-teal-600" },
  ];

  return (
    <div className="space-y-4">
      <Card className="gradient-primary shadow-card text-white overflow-hidden relative">
        <CardContent className="p-6 relative z-10">
          <div className="flex items-start justify-between">
            <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center mb-3">
              <FileText className="w-6 h-6" />
            </div>
          </div>
          <p className="text-5xl font-bold mb-1">{applications}</p>
          <p className="text-sm opacity-90">Applications</p>
        </CardContent>
      </Card>

      <div className="grid gap-3">
        {kpis.map((kpi) => (
          <Card key={kpi.label} className="shadow-card hover-lift cursor-pointer">
            <CardContent className="p-4 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl ${kpi.bgColor} flex items-center justify-center`}>
                <kpi.icon className={`w-6 h-6 ${kpi.iconColor}`} />
              </div>
              <div>
                <p className="text-2xl font-bold">{kpi.value}</p>
                <p className="text-sm text-muted-foreground">{kpi.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-card">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-4">Upcomming Interviews</h3>
          {upcomingInterviews.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              No upcoming interviews
            </p>
          ) : (
            <div className="space-y-4">
              {upcomingInterviews.map((interview) => (
                <div key={interview.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-smooth cursor-pointer">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${interview.name}`} />
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                      {interview.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{interview.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{interview.role}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap">
                    <Clock className="w-3 h-3" />
                    {interview.time}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
