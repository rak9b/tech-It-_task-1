import { useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  UsersIcon, 
  EyeIcon, 
  DocumentTextIcon, 
  ArrowTrendingUpIcon 
} from '@heroicons/react/24/outline';
import { useAppSelector } from '@/lib/redux/hooks';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar } from 'recharts';

// Sample data for charts
const performanceData = [
  { name: 'Jan', visits: 4000, pageViews: 2400, uniqueUsers: 1200 },
  { name: 'Feb', visits: 3000, pageViews: 1398, uniqueUsers: 900 },
  { name: 'Mar', visits: 2000, pageViews: 9800, uniqueUsers: 1600 },
  { name: 'Apr', visits: 2780, pageViews: 3908, uniqueUsers: 2000 },
  { name: 'May', visits: 1890, pageViews: 4800, uniqueUsers: 1500 },
  { name: 'Jun', visits: 2390, pageViews: 3800, uniqueUsers: 1700 },
  { name: 'Jul', visits: 3490, pageViews: 4300, uniqueUsers: 2100 },
];

const userRoleData = [
  { name: 'Admin', count: 4 },
  { name: 'Editor', count: 15 },
  { name: 'Viewer', count: 25 },
];

interface StatCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: React.ReactNode;
  className?: string;
}

function StatCard({ title, value, description, icon, className }: StatCardProps) {
  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-sm font-medium text-slate-500">{title}</CardTitle>
        <div className="p-2 bg-slate-100 rounded-md">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-slate-500 mt-1">{description}</p>
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  const { users } = useAppSelector(state => state.users);
  
  const activeUsers = users.filter(user => user.status === 'active').length;
  const inactiveUsers = users.filter(user => user.status === 'inactive').length;
  
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-slate-500 mt-1">Welcome back! Here's an overview of your admin panel</p>
        </div>
        
        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Users"
            value={users.length}
            description="Total registered users"
            icon={<UsersIcon className="h-4 w-4 text-blue-600" />}
          />
          <StatCard
            title="Active Users"
            value={activeUsers}
            description={`${Math.round((activeUsers / users.length) * 100)}% of total users`}
            icon={<EyeIcon className="h-4 w-4 text-green-600" />}
          />
          <StatCard
            title="Inactive Users"
            value={inactiveUsers}
            description={`${Math.round((inactiveUsers / users.length) * 100)}% of total users`}
            icon={<DocumentTextIcon className="h-4 w-4 text-yellow-600" />}
          />
          <StatCard
            title="New Users"
            value="+12%"
            description="Increase from last month"
            icon={<ArrowTrendingUpIcon className="h-4 w-4 text-indigo-600" />}
          />
        </div>
        
        {/* Charts */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Performance Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Performance Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={performanceData}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="visits" stroke="#8884d8" strokeWidth={2} />
                    <Line type="monotone" dataKey="pageViews" stroke="#82ca9d" strokeWidth={2} />
                    <Line type="monotone" dataKey="uniqueUsers" stroke="#ffc658" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          {/* User Roles Chart */}
          <Card>
            <CardHeader>
              <CardTitle>User Roles Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={userRoleData}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#8884d8" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {users.slice(0, 5).map((user) => (
                <div key={user.id} className="flex items-center space-x-4">
                  <div className={`w-2 h-2 rounded-full ${user.status === 'active' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-slate-500">Last login: {user.lastLogin}</p>
                  </div>
                  <div className="text-xs font-medium text-slate-500">
                    {user.role}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}