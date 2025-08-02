import { cn } from "@/lib/utils";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { NavLink } from "react-router-dom";
import { 
  ChartBarIcon, 
  Cog6ToothIcon, 
  HomeIcon, 
  UsersIcon, 
  XMarkIcon
} from '@heroicons/react/24/outline';
import { useAppDispatch } from "@/lib/redux/hooks";
import { logout } from "@/lib/redux/slices/authSlice";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
  className?: string;
}

interface NavigationItem {
  name: string;
  href: string;
  icon: React.ForwardRefExoticComponent<React.SVGProps<SVGSVGElement>>;
}

const navigation: NavigationItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
  { name: 'User Management', href: '/users', icon: UsersIcon },
  { name: 'Analytics', href: '/analytics', icon: ChartBarIcon },
  { name: 'Settings', href: '/settings', icon: Cog6ToothIcon },
];

export function Sidebar({ open = false, onClose, className }: SidebarProps) {
  const dispatch = useAppDispatch();
  
  const handleLogout = () => {
    dispatch(logout());
  };
  
  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo and header */}
      <div className="px-4 py-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-800">Admin Panel</h2>
          {onClose && (
            <button 
              onClick={onClose}
              className="lg:hidden p-2 rounded-md text-slate-500 hover:text-slate-700"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          )}
        </div>
      </div>
      
      {/* Navigation */}
      <ScrollArea className="flex-1 px-3">
        <nav className="space-y-1">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) => cn(
                isActive
                  ? "bg-slate-100 text-slate-900"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                "group flex items-center px-3 py-2 text-sm font-medium rounded-md"
              )}
            >
              {({ isActive }) => (
                <>
                  <item.icon 
                    className={cn(
                      isActive ? "text-blue-600" : "text-slate-400 group-hover:text-slate-500",
                      "mr-3 h-5 w-5 flex-shrink-0"
                    )}
                    aria-hidden="true"
                  />
                  {item.name}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </ScrollArea>
      
      {/* Logout button */}
      <div className="border-t border-slate-200 p-4">
        <Button 
          onClick={handleLogout}
          variant="outline"
          className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
        >
          <span className="mr-2">Logout</span>
        </Button>
      </div>
    </div>
  );
  
  return (
    <>
      {/* Mobile sidebar */}
      {onClose && (
        <Sheet open={open} onOpenChange={onClose}>
          <SheetContent side="left" className="p-0 w-72">
            {sidebarContent}
          </SheetContent>
        </Sheet>
      )}
      
      {/* Desktop sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-10 w-64 border-r border-slate-200 bg-white",
        className
      )}>
        {sidebarContent}
      </aside>
    </>
  );
}