import { useDispatch, useSelector } from 'react-redux';
import { toggleRole } from '../redux/slices/roleSlice';
import { Button } from './ui/button';
import { Users, User } from 'lucide-react';
import { cn } from "@/lib/utils";

export const RoleToggle = () => {
  const dispatch = useDispatch();
  const currentRole = useSelector((state) => state.role.currentUserRole);
  const isTeamLead = currentRole === 'team_lead';

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 bg-card border border-border rounded-xl shadow-sm">
      <span className="text-sm text-muted-foreground hidden xl:inline">Current Role:</span>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => dispatch(toggleRole())}
        className={cn(
          "gap-2 rounded-lg transition-all duration-300",
          isTeamLead 
            ? "bg-gradient-to-r from-primary to-purple-500 text-white hover:opacity-90" 
            : "bg-muted hover:bg-muted"
        )}
      >
        {isTeamLead ? <Users className="w-4 h-4" /> : <User className="w-4 h-4" />}
        <span className="hidden sm:inline">{isTeamLead ? 'Team Lead' : 'Team Member'}</span>
      </Button>
    </div>
  );
};
