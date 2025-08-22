import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  Heart, 
  PiggyBank, 
  Activity, 
  Calendar,
  AlertCircle,
  CheckCircle2,
  Clock
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

// Sample data
const monthlyData = [
  { month: 'Jan', piglets: 12, mortality: 1 },
  { month: 'Feb', piglets: 15, mortality: 2 },
  { month: 'Mar', piglets: 18, mortality: 1 },
  { month: 'Apr', piglets: 20, mortality: 3 },
  { month: 'May', piglets: 22, mortality: 2 },
  { month: 'Jun', piglets: 25, mortality: 1 },
];

const breedingData = [
  { stage: 'Pregnant', count: 8, color: '#22c55e' },
  { stage: 'In Heat', count: 3, color: '#f59e0b' },
  { stage: 'Open', count: 5, color: '#64748b' },
  { stage: 'Nursing', count: 4, color: '#3b82f6' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Farm Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Overview of your swine breeding operation
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="outline" className="px-3 py-1">
            <Activity className="w-4 h-4 mr-2" />
            20 Active Sows
          </Badge>
          <Button className="bg-gradient-primary hover:bg-primary-hover">
            <Calendar className="w-4 h-4 mr-2" />
            Schedule Activity
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium">Total Breeding Stock</CardTitle>
            <Heart className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <div className="flex items-center mt-2">
              <TrendingUp className="h-4 w-4 text-success mr-1" />
              <p className="text-xs text-success">+2 this month</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium">Average Litter Size</CardTitle>
            <Activity className="h-5 w-5 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">9.2</div>
            <div className="flex items-center mt-2">
              <p className="text-xs text-muted-foreground">Industry avg: 8.5</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <PiggyBank className="h-5 w-5 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₱45,200</div>
            <div className="flex items-center mt-2">
              <TrendingUp className="h-4 w-4 text-success mr-1" />
              <p className="text-xs text-success">+12% from last month</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium">Mortality Rate</CardTitle>
            <AlertCircle className="h-5 w-5 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.2%</div>
            <div className="flex items-center mt-2">
              <p className="text-xs text-muted-foreground">Target: &lt;5%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Production Trends */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Production Trends</CardTitle>
            <CardDescription>Piglet births and mortality over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="piglets" fill="hsl(var(--primary))" name="Piglets Born" />
                <Bar dataKey="mortality" fill="hsl(var(--destructive))" name="Mortality" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Breeding Status */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Breeding Status Distribution</CardTitle>
            <CardDescription>Current status of breeding sows</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={breedingData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="count"
                  label={({ stage, count }) => `${stage}: ${count}`}
                >
                  {breedingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Upcoming Activities</CardTitle>
            <CardDescription>Scheduled breeding and health activities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-3 p-3 bg-warning/10 rounded-lg border border-warning/20">
              <Clock className="h-5 w-5 text-warning" />
              <div>
                <p className="font-medium text-sm">AI Recheck - Sow #104</p>
                <p className="text-xs text-muted-foreground">Due in 2 days</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-success/10 rounded-lg border border-success/20">
              <CheckCircle2 className="h-5 w-5 text-success" />
              <div>
                <p className="font-medium text-sm">Vaccination - Batch A</p>
                <p className="text-xs text-muted-foreground">Tomorrow at 9:00 AM</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-primary/10 rounded-lg border border-primary/20">
              <Heart className="h-5 w-5 text-primary" />
              <div>
                <p className="font-medium text-sm">Expected Farrowing - Sow #112</p>
                <p className="text-xs text-muted-foreground">In 5 days</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Performance Indicators</CardTitle>
            <CardDescription>Key breeding performance metrics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Conception Rate</span>
                <span className="text-sm text-muted-foreground">85%</span>
              </div>
              <Progress value={85} className="h-2" />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Weaning Success</span>
                <span className="text-sm text-muted-foreground">92%</span>
              </div>
              <Progress value={92} className="h-2" />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Feed Efficiency</span>
                <span className="text-sm text-muted-foreground">78%</span>
              </div>
              <Progress value={78} className="h-2" />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Financial Target</span>
                <span className="text-sm text-muted-foreground">₱38k / ₱50k</span>
              </div>
              <Progress value={76} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}