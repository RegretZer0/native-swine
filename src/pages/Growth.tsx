import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, Scale, Calendar, Target } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

// Sample growth data
const growthData = [
  { age: 0, weight: 1.2, avgWeight: 1.1, bmi: 12.5 },
  { age: 21, weight: 6.8, avgWeight: 6.2, bmi: 15.2 },
  { age: 42, weight: 15.4, avgWeight: 14.8, bmi: 18.8 },
  { age: 63, weight: 28.2, avgWeight: 27.1, bmi: 22.4 },
  { age: 84, weight: 42.5, avgWeight: 40.8, bmi: 25.1 },
  { age: 105, weight: 58.9, avgWeight: 56.2, bmi: 27.8 },
];

const performanceMetrics = [
  {
    id: "P001",
    pigId: "YH-104-01",
    birthWeight: 1.3,
    weaningWeight: 7.2,
    currentWeight: 45.8,
    age: 98,
    dailyGain: 0.48,
    bmi: 28.2,
    grade: "A"
  },
  {
    id: "P002", 
    pigId: "YH-104-02",
    birthWeight: 1.1,
    weaningWeight: 6.8,
    currentWeight: 42.1,
    age: 98,
    dailyGain: 0.44,
    bmi: 26.8,
    grade: "B+"
  },
  {
    id: "P003",
    pigId: "YH-112-01", 
    birthWeight: 1.4,
    weaningWeight: 7.8,
    currentWeight: 48.3,
    age: 91,
    dailyGain: 0.52,
    bmi: 29.1,
    grade: "A+"
  }
];

const getGradeBadge = (grade: string) => {
  switch (grade) {
    case "A+":
      return <Badge className="bg-success text-success-foreground">A+</Badge>;
    case "A":
      return <Badge className="bg-primary text-primary-foreground">A</Badge>;
    case "B+":
      return <Badge className="bg-warning text-warning-foreground">B+</Badge>;
    case "B":
      return <Badge variant="outline">B</Badge>;
    default:
      return <Badge variant="outline">{grade}</Badge>;
  }
};

export default function Growth() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Growth Monitoring</h1>
          <p className="text-muted-foreground mt-1">
            Track weight gain, BMI, and performance metrics
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="outline" className="px-3 py-1">
            <Scale className="w-4 h-4 mr-2" />
            125 Animals Tracked
          </Badge>
          <Button className="bg-gradient-primary hover:bg-primary-hover">
            <TrendingUp className="w-4 h-4 mr-2" />
            Record Weight
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium">Average Daily Gain</CardTitle>
            <TrendingUp className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0.48 kg</div>
            <div className="flex items-center mt-2">
              <TrendingUp className="h-4 w-4 text-success mr-1" />
              <p className="text-xs text-success">+5% from last month</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium">Average BMI</CardTitle>
            <Scale className="h-5 w-5 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">27.4</div>
            <div className="flex items-center mt-2">
              <p className="text-xs text-muted-foreground">Optimal range: 25-30</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium">Days to Market</CardTitle>
            <Calendar className="h-5 w-5 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">142</div>
            <div className="flex items-center mt-2">
              <p className="text-xs text-muted-foreground">Target: &lt;150 days</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium">Feed Conversion</CardTitle>
            <Target className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.8:1</div>
            <div className="flex items-center mt-2">
              <TrendingUp className="h-4 w-4 text-success mr-1" />
              <p className="text-xs text-success">Improving efficiency</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="tracking" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="tracking">Growth Tracking</TabsTrigger>
          <TabsTrigger value="performance">Performance Analysis</TabsTrigger>
          <TabsTrigger value="selection">Selection Criteria</TabsTrigger>
          <TabsTrigger value="forecasting">Growth Forecasting</TabsTrigger>
        </TabsList>

        <TabsContent value="tracking" className="space-y-6">
          {/* Growth Chart */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Growth Curve Analysis</CardTitle>
              <CardDescription>Weight progression compared to breed standards</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={growthData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="age" label={{ value: 'Age (days)', position: 'insideBottom', offset: -5 }} />
                  <YAxis label={{ value: 'Weight (kg)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="weight" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    name="Actual Weight"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="avgWeight" 
                    stroke="hsl(var(--muted-foreground))" 
                    strokeDasharray="5 5"
                    name="Breed Average"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* BMI Trends */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>BMI Development</CardTitle>
              <CardDescription>Body Mass Index trends over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={growthData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="age" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="bmi" fill="hsl(var(--success))" name="BMI" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Individual Performance Metrics</CardTitle>
              <CardDescription>Detailed performance analysis for breeding selection</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {performanceMetrics.map((pig) => (
                  <Card key={pig.id} className="bg-muted/30">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                            <Scale className="h-5 w-5 text-primary-foreground" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">{pig.pigId}</h3>
                            <p className="text-sm text-muted-foreground">{pig.age} days old</p>
                          </div>
                        </div>
                        {getGradeBadge(pig.grade)}
                      </div>

                      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
                        <div>
                          <p className="text-xs text-muted-foreground">BIRTH WEIGHT</p>
                          <p className="font-medium">{pig.birthWeight} kg</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">WEANING WEIGHT</p>
                          <p className="font-medium">{pig.weaningWeight} kg</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">CURRENT WEIGHT</p>
                          <p className="font-medium">{pig.currentWeight} kg</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">DAILY GAIN</p>
                          <p className="font-medium">{pig.dailyGain} kg/day</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">BMI</p>
                          <p className="font-medium">{pig.bmi}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">GRADE</p>
                          <p className="font-medium">{pig.grade}</p>
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t flex justify-end space-x-2">
                        <Button variant="outline" size="sm">
                          View History
                        </Button>
                        <Button size="sm" className="bg-gradient-primary hover:bg-primary-hover">
                          Update Weight
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="selection">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Breeding Selection Criteria</CardTitle>
              <CardDescription>
                Performance-based selection for breeding stock
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-8">
                Selection criteria analysis coming soon...
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="forecasting">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Growth Forecasting</CardTitle>
              <CardDescription>
                Predictive analytics for market readiness
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-8">
                Growth forecasting dashboard coming soon...
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}