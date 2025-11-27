import { useSelector, useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  Ticket, 
  Users, 
  UserCheck, 
  DollarSign, 
  Wallet,
  Package,
  FileText,
  Settings,
  ChevronRight,
  Moon,
  Sun,
  Languages,
  CheckSquare
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { toggleDarkMode, toggleRTLMode, setActiveRoute } from '../redux/slices/uiSlice';
import { cn } from "@/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: FolderKanban, label: "Projects", path: "/projects" },
  { icon: Ticket, label: "Tickets", path: "/tickets" },
  { icon: Users, label: "Our Clients", path: "/clients" },
  { icon: UserCheck, label: "Employees", path: "/employees" },
  { icon: Wallet, label: "Accounts", path: "/accounts" },
  { icon: DollarSign, label: "Payroll", path: "/payroll" },
  { icon: Package, label: "App", path: "/app" },
  { icon: FileText, label: "Other Pages", path: "/pages" },
  { icon: Settings, label: "UI Components", path: "/components" },
];

export const Sidebar = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const { darkMode, rtlMode, activeRoute } = useSelector((state) => state.ui);

  const handleNavClick = (path) => {
    dispatch(setActiveRoute(path));
    if (path === '/' || path === '/app') {
      navigate(path);
    }
  };

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/' || activeRoute === '/';
    return location.pathname === path || activeRoute === path;
  };

  return (
    <aside className="w-[240px] min-w-[240px] bg-sidebar text-sidebar-foreground flex flex-col border-r border-sidebar-border hidden md:flex animate-slide-in-left">
      <div className="p-5 flex items-center gap-3 border-b border-sidebar-border/50">
        <div className="w-11 h-11 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center shadow-lg">
          <CheckSquare className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-xl font-bold tracking-tight">My-Task</h1>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item, index) => {
          const active = isActive(item.path);
          return (
            <button
              key={item.path}
              onClick={() => handleNavClick(item.path)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 group",
                active 
                  ? "bg-white/15 text-white font-medium shadow-md" 
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200",
                active ? "bg-white/20" : "group-hover:bg-white/10"
              )}>
                <item.icon className="w-4 h-4" />
              </div>
              <span className="flex-1 text-left">{item.label}</span>
              <ChevronRight className={cn(
                "w-4 h-4 transition-all duration-200",
                active ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 group-hover:opacity-50 group-hover:translate-x-0"
              )} />
            </button>
          );
        })}
      </nav>

      <div className="p-4 space-y-3 border-t border-sidebar-border/50 bg-sidebar-accent/30">
        <div className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors">
          <Label htmlFor="dark-mode" className="text-sm cursor-pointer flex items-center gap-2 text-white/80">
            {darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            Enable Dark Mode!
          </Label>
          <Switch 
            id="dark-mode" 
            checked={darkMode}
            onCheckedChange={() => dispatch(toggleDarkMode())}
            className="data-[state=checked]:bg-white/30"
          />
        </div>
        <div className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors">
          <Label htmlFor="rtl-mode" className="text-sm cursor-pointer flex items-center gap-2 text-white/80">
            <Languages className="w-4 h-4" />
            Enable RTL Mode!
          </Label>
          <Switch 
            id="rtl-mode"
            checked={rtlMode}
            onCheckedChange={() => dispatch(toggleRTLMode())}
            className="data-[state=checked]:bg-white/30"
          />
        </div>
      </div>
    </aside>
  );
};
