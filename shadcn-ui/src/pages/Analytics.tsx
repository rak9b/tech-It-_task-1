import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowDownTrayIcon,
  CalendarIcon,
  FunnelIcon
} from '@heroicons/react/24/outline';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  AreaChart, 
  Area 
} from 'recharts';
import { format } from 'date-fns';
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

// Sample data for charts
const monthlyData = [
  { month: 'Jan', users: 400, pageViews: 2400, sessions: 1800 },
  { month: 'Feb', users: 300, pageViews: 1800, sessions: 1400 },
  { month: 'Mar', users: 500, pageViews: 3200, sessions: 2200 },
  { month: 'Apr', users: 280, pageViews: 1900, sessions: 1300 },
  { month: 'May', users: 590, pageViews: 4100, sessions: 2800 },
  { month: 'Jun', users: 350, pageViews: 2200, sessions: 1600 },
  { month: 'Jul', users: 470, pageViews: 3100, sessions: 2100 },
  { month: 'Aug', users: 620, pageViews: 4300, sessions: 3000 },
  { month: 'Sep', users: 510, pageViews: 3400, sessions: 2300 },
  { month: 'Oct', users: 580, pageViews: 3800, sessions: 2700 },
  { month: 'Nov', users: 680, pageViews: 4500, sessions: 3200 },
  { month: 'Dec', users: 790, pageViews: 5100, sessions: 3700 },
];

const deviceData = [
  { name: 'Desktop', value: 55 },
  { name: 'Mobile', value: 35 },
  { name: 'Tablet', value: 10 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

const sourceData = [
  { name: 'Direct', value: 30 },
  { name: 'Social Media', value: 25 },
  { name: 'Email', value: 15 },
  { name: 'Organic Search', value: 20 },
  { name: 'Referral', value: 10 },
];

const SOURCE_COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A288E3'];

const engagementData = [
  { day: '1', pageViews: 500, avgTimeOnPage: 75 },
  { day: '2', pageViews: 450, avgTimeOnPage: 95 },
  { day: '3', pageViews: 550, avgTimeOnPage: 70 },
  { day: '4', pageViews: 580, avgTimeOnPage: 68 },
  { day: '5', pageViews: 650, avgTimeOnPage: 74 },
  { day: '6', pageViews: 590, avgTimeOnPage: 80 },
  { day: '7', pageViews: 470, avgTimeOnPage: 85 },
  { day: '8', pageViews: 510, avgTimeOnPage: 77 },
  { day: '9', pageViews: 580, avgTimeOnPage: 72 },
  { day: '10', pageViews: 630, avgTimeOnPage: 78 },
  { day: '11', pageViews: 590, avgTimeOnPage: 82 },
  { day: '12', pageViews: 560, avgTimeOnPage: 85 },
  { day: '13', pageViews: 590, avgTimeOnPage: 83 },
  { day: '14', pageViews: 620, avgTimeOnPage: 80 },
];

export default function Analytics() {
  const [dateRange, setDateRange] = useState<{ from: Date; to: Date }>({
    from: new Date(new Date().setDate(new Date().getDate() - 30)),
    to: new Date(),
  });
  
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedMetric, setSelectedMetric] = useState('users');
  
  const formatDateRange = () => {
    return `${format(dateRange.from, 'MMM dd, yyyy')} - ${format(dateRange.to, 'MMM dd, yyyy')}`;
  };
  
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
            <p className="text-slate-500 mt-1">Monitor and analyze your application performance</p>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Date Range Picker */}
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-[240px] justify-start text-left font-normal">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {formatDateRange()}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="range"
                  selected={dateRange}
                  onSelect={(range) => {
                    if (range?.from && range?.to) {
                      setDateRange(range as { from: Date; to: Date });
                    }
                  }}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            
            {/* Export Button */}
            <Button variant="outline">
              <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
        
        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="engagement">Engagement</TabsTrigger>
              <TabsTrigger value="audience">Audience</TabsTrigger>
            </TabsList>
            
            {/* Filters */}
            {activeTab === 'overview' && (
              <div className="flex items-center gap-2">
                <FunnelIcon className="h-4 w-4 text-slate-500" />
                <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select metric" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="users">Users</SelectItem>
                    <SelectItem value="pageViews">Page Views</SelectItem>
                    <SelectItem value="sessions">Sessions</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
          
          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            {/* Key Metrics */}
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-slate-500">Total Users</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">8,204</div>
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <span className="font-medium">↑ 12%</span>
                    <span className="text-slate-500 ml-1">vs last period</span>
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-slate-500">Page Views</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">42,304</div>
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <span className="font-medium">↑ 8%</span>
                    <span className="text-slate-500 ml-1">vs last period</span>
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-slate-500">Sessions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">18,439</div>
                  <p className="text-xs text-red-600 flex items-center mt-1">
                    <span className="font-medium">↓ 3%</span>
                    <span className="text-slate-500 ml-1">vs last period</span>
                  </p>
                </CardContent>
              </Card>
            </div>
            
            {/* Main Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly {selectedMetric === 'users' ? 'User' : selectedMetric === 'pageViews' ? 'Page View' : 'Session'} Trends</CardTitle>
                <CardDescription>
                  Data shown for the last 12 months
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={monthlyData}
                      margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="month" />
                      <YAxis />
                      <CartesianGrid strokeDasharray="3 3" />
                      <Tooltip />
                      <Area 
                        type="monotone" 
                        dataKey={selectedMetric} 
                        stroke="#8884d8" 
                        fillOpacity={1} 
                        fill="url(#colorMetric)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Engagement Tab */}
          <TabsContent value="engagement" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {/* Engagement Metrics */}
              <Card>
                <CardHeader>
                  <CardTitle>User Engagement</CardTitle>
                  <CardDescription>
                    Daily page views and average time on page
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={engagementData}
                        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="day" />
                        <YAxis yAxisId="left" />
                        <YAxis yAxisId="right" orientation="right" />
                        <Tooltip />
                        <Legend />
                        <Line 
                          yAxisId="left"
                          type="monotone" 
                          dataKey="pageViews" 
                          stroke="#8884d8" 
                          strokeWidth={2}
                          activeDot={{ r: 8 }}
                        />
                        <Line 
                          yAxisId="right"
                          type="monotone" 
                          dataKey="avgTimeOnPage" 
                          stroke="#82ca9d" 
                          strokeWidth={2}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
              
              {/* Bounce Rate */}
              <Card>
                <CardHeader>
                  <CardTitle>Bounce Rate</CardTitle>
                  <CardDescription>
                    Percentage of visitors who navigate away after viewing only one page
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center h-[300px]">
                  <div className="text-6xl font-bold text-blue-600">42%</div>
                  <p className="text-sm text-slate-500 mt-4">
                    5% lower than industry average
                  </p>
                  <div className="w-full max-w-xs bg-slate-200 rounded-full h-2.5 mt-6">
                    <div 
                      className="bg-blue-600 h-2.5 rounded-full" 
                      style={{ width: '42%' }}
                    ></div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Most Visited Pages */}
            <Card>
              <CardHeader>
                <CardTitle>Most Visited Pages</CardTitle>
              </CardHeader>
              <CardContent>
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-slate-500 text-sm">
                      <th className="pb-3">Page</th>
                      <th className="pb-3">Views</th>
                      <th className="pb-3">Avg. Time</th>
                      <th className="pb-3">Bounce Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-slate-200">
                      <td className="py-3">/dashboard</td>
                      <td>12,543</td>
                      <td>2m 10s</td>
                      <td>24%</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="py-3">/users</td>
                      <td>8,271</td>
                      <td>1m 45s</td>
                      <td>32%</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="py-3">/analytics</td>
                      <td>6,392</td>
                      <td>3m 12s</td>
                      <td>18%</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="py-3">/settings</td>
                      <td>4,128</td>
                      <td>1m 34s</td>
                      <td>45%</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="py-3">/login</td>
                      <td>3,985</td>
                      <td>0m 42s</td>
                      <td>62%</td>
                    </tr>
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Audience Tab */}
          <TabsContent value="audience" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {/* Device Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Device Distribution</CardTitle>
                  <CardDescription>
                    Users by device type
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={deviceData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        >
                          {deviceData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
              
              {/* Traffic Sources */}
              <Card>
                <CardHeader>
                  <CardTitle>Traffic Sources</CardTitle>
                  <CardDescription>
                    Where your visitors come from
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={sourceData}
                        layout="vertical"
                        margin={{ top: 5, right: 30, left: 60, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" />
                        <YAxis dataKey="name" type="category" />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="value" name="Percentage" fill="#8884d8" radius={[0, 4, 4, 0]}>
                          {sourceData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={SOURCE_COLORS[index % SOURCE_COLORS.length]} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Geographic Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Geographic Distribution</CardTitle>
                <CardDescription>
                  Users by country
                </CardDescription>
              </CardHeader>
              <CardContent>
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-slate-500 text-sm">
                      <th className="pb-3">Country</th>
                      <th className="pb-3">Users</th>
                      <th className="pb-3">% of Total</th>
                      <th className="pb-3">Conversion Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-slate-200">
                      <td className="py-3">United States</td>
                      <td>3,240</td>
                      <td>39.5%</td>
                      <td>4.8%</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="py-3">United Kingdom</td>
                      <td>1,120</td>
                      <td>13.7%</td>
                      <td>3.2%</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="py-3">Germany</td>
                      <td>940</td>
                      <td>11.5%</td>
                      <td>2.7%</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="py-3">Canada</td>
                      <td>725</td>
                      <td>8.8%</td>
                      <td>3.9%</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="py-3">Australia</td>
                      <td>680</td>
                      <td>8.3%</td>
                      <td>3.5%</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="py-3">Other</td>
                      <td>1,499</td>
                      <td>18.2%</td>
                      <td>1.8%</td>
                    </tr>
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}