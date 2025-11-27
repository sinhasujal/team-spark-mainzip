import { useSelector, useDispatch } from 'react-redux';
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { FileText, Users, UserCheck, Clock, Plus, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useState } from "react";
import { addUpcomingInterview, removeUpcomingInterview, incrementApplications, incrementInterviews, incrementHired } from '../redux/slices/kpiSlice';
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export const KPIPanel = () => {
  const dispatch = useDispatch();
  const { toast } = useToast();
  const { applications, interviews: interviewCount, hired, upcomingInterviews } = useSelector((state) => state.kpi);
  const [newInterview, setNewInterview] = useState({ name: '', role: '', time: '' });
  const [hoveredKpi, setHoveredKpi] = useState(null);
  
  const kpis = [
    { icon: Users, label: "Interviews", value: interviewCount, bgColor: "bg-gradient-to-br from-purple-100 to-purple-200", iconColor: "text-purple-600", action: incrementInterviews },
    { icon: UserCheck, label: "Hired", value: hired, bgColor: "bg-gradient-to-br from-teal-100 to-teal-200", iconColor: "text-teal-600", action: incrementHired },
  ];

  const handleAddInterview = () => {
    if (newInterview.name && newInterview.role && newInterview.time) {
      dispatch(addUpcomingInterview({
        name: newInterview.name,
        role: newInterview.role,
        time: newInterview.time,
        initials: newInterview.name.split(' ').map(n => n[0]).join('').toUpperCase(),
        date: new Date().toISOString().split('T')[0]
      }));
      setNewInterview({ name: '', role: '', time: '' });
      toast({
        title: "Interview Scheduled",
        description: `Interview with ${newInterview.name} has been added.`,
      });
    }
  };

  const handleRemoveInterview = (id) => {
    dispatch(removeUpcomingInterview(id));
    toast({
      title: "Interview Removed",
      description: "The interview has been removed from the schedule.",
    });
  };

  const handleKpiClick = (action) => {
    dispatch(action());
  };

  return (
    <div className="space-y-4 animate-slide-up">
      <Card 
        className="gradient-primary shadow-glow-primary text-white overflow-hidden relative cursor-pointer hover-scale"
        onClick={() => dispatch(incrementApplications())}
        onMouseEnter={() => setHoveredKpi('applications')}
        onMouseLeave={() => setHoveredKpi(null)}
      >
        <CardContent className="p-6 relative z-10">
          <div className={cn(
            "w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center mb-4 transition-transform duration-300",
            hoveredKpi === 'applications' && "scale-110 rotate-3"
          )}>
            <FileText className="w-6 h-6" />
          </div>
          <p className="text-5xl font-bold mb-1 transition-transform duration-300">{applications}</p>
          <p className="text-sm opacity-90">Applications</p>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        </CardContent>
      </Card>

      <div className="grid gap-3">
        {kpis.map((kpi, index) => (
          <Card 
            key={kpi.label} 
            className="shadow-card hover-lift cursor-pointer transition-all duration-300"
            onClick={() => handleKpiClick(kpi.action)}
            onMouseEnter={() => setHoveredKpi(kpi.label)}
            onMouseLeave={() => setHoveredKpi(null)}
            style={{ animationDelay: `${(index + 1) * 100}ms` }}
          >
            <CardContent className="p-4 flex items-center gap-4">
              <div className={cn(
                `w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300`,
                kpi.bgColor,
                hoveredKpi === kpi.label && "scale-110"
              )}>
                <kpi.icon className={`w-6 h-6 ${kpi.iconColor}`} />
              </div>
              <div className="flex-1">
                <p className="text-2xl font-bold">{kpi.value}</p>
                <p className="text-sm text-muted-foreground">{kpi.label}</p>
              </div>
              <div className={cn(
                "text-xs text-muted-foreground transition-opacity duration-300",
                hoveredKpi === kpi.label ? "opacity-100" : "opacity-0"
              )}>
                Click to add
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-card">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Upcoming Interviews</h3>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm" variant="outline" className="gap-1 hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Plus className="w-4 h-4" />
                  Add
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Schedule New Interview</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Candidate Name</Label>
                    <Input
                      id="name"
                      placeholder="Enter candidate name"
                      value={newInterview.name}
                      onChange={(e) => setNewInterview({ ...newInterview, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role">Position</Label>
                    <Input
                      id="role"
                      placeholder="Enter position"
                      value={newInterview.role}
                      onChange={(e) => setNewInterview({ ...newInterview, role: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Time</Label>
                    <Input
                      id="time"
                      placeholder="e.g., 9:00 - 10:00"
                      value={newInterview.time}
                      onChange={(e) => setNewInterview({ ...newInterview, time: e.target.value })}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button onClick={handleAddInterview} className="gradient-primary text-white border-0">
                      Schedule Interview
                    </Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          
          {upcomingInterviews.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              No upcoming interviews
            </p>
          ) : (
            <div className="space-y-3">
              {upcomingInterviews.map((interview, index) => (
                <div 
                  key={interview.id} 
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-all duration-200 group animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Avatar className="w-10 h-10 ring-2 ring-offset-2 ring-primary/20">
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${interview.name}`} />
                    <AvatarFallback className="bg-gradient-to-br from-primary to-purple-400 text-white text-sm">
                      {interview.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{interview.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{interview.role}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap bg-muted px-2 py-1 rounded-full">
                      <Clock className="w-3 h-3" />
                      {interview.time}
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
                      onClick={() => handleRemoveInterview(interview.id)}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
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
