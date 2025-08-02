import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  BellIcon, 
  Bars3Icon,
  MagnifyingGlassIcon 
} from '@heroicons/react/24/outline';
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAppSelector } from "@/lib/redux/hooks";

interface NavbarProps {
  onMenuClick?: () => void;
  className?: string;
}

export function Navbar({ onMenuClick, className }: NavbarProps) {
  const { user } = useAppSelector(state => state.auth);
  
  return (
    <header className={cn(
      "sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-slate-200 bg-white px-4 shadow-sm sm:px-6 lg:px-8",
      className
    )}>
      {/* Mobile menu button */}
      <Button
        variant="outline"
        size="icon"
        className="lg:hidden"
        onClick={onMenuClick}
      >
        <Bars3Icon className="h-5 w-5" />
      </Button>

      {/* Search */}
      <div className="hidden md:flex flex-1 items-center gap-2 rounded-md bg-slate-100 px-2 py-1.5">
        <MagnifyingGlassIcon className="h-4 w-4 text-slate-500" />
        <Input
          type="search"
          placeholder="Search..."
          className="h-8 border-0 bg-transparent shadow-none focus-visible:ring-0"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <Button 
          variant="ghost" 
          size="icon" 
          className="relative"
          aria-label="Notifications"
        >
          <BellIcon className="h-5 w-5" />
          <span className="absolute right-1 top-1 flex h-2 w-2 rounded-full bg-red-500"></span>
        </Button>

        <div className="flex items-center gap-4">
          <div className="hidden md:block text-right">
            <p className="text-sm font-medium">{user?.name || 'User'}</p>
            <p className="text-xs text-slate-500">{user?.role || 'Role'}</p>
          </div>
          <Avatar className="h-9 w-9">
            <AvatarImage src="" alt={user?.name || 'User'} />
            <AvatarFallback>{user?.name?.[0] || 'U'}</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}