import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { useAppSelector } from '@/lib/redux/hooks';
import { InactiveUsersAlert } from '@/components/dashboard/InactiveUsersAlert';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated } = useAppSelector(state => state.auth);
  const { users } = useAppSelector(state => state.users);
  
  const inactiveUsersCount = users.filter(user => user.status === 'inactive').length;
  const showWarning = inactiveUsersCount > 5;
  
  useEffect(() => {
    // Redirect to login if not authenticated
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile sidebar */}
      <Sidebar 
        open={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
        className="lg:hidden"
      />
      
      {/* Desktop sidebar */}
      <Sidebar className="hidden lg:flex" />
      
      {/* Main content */}
      <div className={cn(
        "flex flex-col min-h-screen",
        "lg:ml-64" // Adjust based on sidebar width
      )}>
        <Navbar 
          onMenuClick={() => setSidebarOpen(true)}
        />
        
        <main className="flex-1 p-4 md:p-6">
          {/* Notification Banner */}
          {inactiveUsersCount > 0 && (
            <InactiveUsersAlert 
              count={inactiveUsersCount} 
              showWarning={showWarning}
            />
          )}
          
          {children}
        </main>
      </div>
    </div>
  );
}