import { Search, Info, Bell, Plus, Menu } from "lucide-react";
import { useSelector, useDispatch } from 'react-redux';
import { setSearchQuery, toggleSidebar } from '../redux/slices/uiSlice';
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { RoleToggle } from "./RoleToggle";
import { Badge } from "./ui/badge";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const Header = () => {
  const dispatch = useDispatch();
  const { currentUser, teamMembers } = useSelector((state) => state.role);
  const searchQuery = useSelector((state) => state.ui.searchQuery);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <header className="h-16 border-b border-border bg-card/80 backdrop-blur-sm flex items-center px-4 md:px-6 gap-4 justify-between sticky top-0 z-40">
      <Button 
        variant="ghost" 
        size="icon" 
        className="md:hidden"
        onClick={() => dispatch(toggleSidebar())}
      >
        <Menu className="w-5 h-5" />
      </Button>

      <div className={cn(
        "flex-1 max-w-md relative transition-all duration-300",
        isSearchFocused && "max-w-lg"
      )}>
        <Search className={cn(
          "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-200",
          isSearchFocused ? "text-primary" : "text-muted-foreground"
        )} />
        <Input 
          placeholder="Search employees, tasks, interviews..." 
          className={cn(
            "pl-10 bg-background/50 border-muted transition-all duration-300",
            isSearchFocused && "ring-2 ring-primary/20 border-primary/50"
          )}
          value={searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          onFocus={() => setIsSearchFocused(true)}
          onBlur={() => setIsSearchFocused(false)}
        />
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <div className="hidden lg:block">
          <RoleToggle />
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors">
            <Info className="w-5 h-5" />
          </Button>

          <div className="hidden sm:flex items-center -space-x-2">
            {teamMembers.slice(0, 4).map((member, i) => (
              <Avatar 
                key={i} 
                className="w-8 h-8 border-2 border-card ring-2 ring-transparent hover:ring-primary/20 transition-all duration-200 hover:z-10 hover:scale-110 cursor-pointer"
              >
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}`} />
                <AvatarFallback className="text-xs bg-gradient-to-br from-primary to-purple-400 text-white">
                  {member.avatar}
                </AvatarFallback>
              </Avatar>
            ))}
            <Button 
              size="icon" 
              variant="outline" 
              className="w-8 h-8 rounded-full border-2 hover:bg-primary hover:text-white hover:border-primary transition-all duration-200"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground relative group">
            <Bell className="w-5 h-5 group-hover:animate-pulse" />
            <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-gradient-to-r from-pink-500 to-orange-400 text-white text-[10px] border-0">
              3
            </Badge>
          </Button>

          <div className="flex items-center gap-2 md:gap-3 ml-1 md:ml-2 pl-2 md:pl-3 border-l">
            <Avatar className="w-9 h-9 ring-2 ring-offset-2 ring-primary/20 cursor-pointer hover:ring-primary transition-all duration-200">
              <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser.name}`} />
              <AvatarFallback className="bg-gradient-to-br from-primary to-purple-400 text-white">
                {currentUser.avatar}
              </AvatarFallback>
            </Avatar>
            <div className="hidden md:block">
              <p className="text-sm font-semibold">{currentUser.name}</p>
              <p className="text-xs text-muted-foreground">{currentUser.role}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
