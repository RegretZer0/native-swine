import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  PieChart as PieChartIcon, 
  Plus,
  Receipt,
  Banknote
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

// Sample financial data
const monthlyFinancials = [
  { month: 'Jan', income: 35000, expenses: 28000, profit: 7000 },
  { month: 'Feb', income: 42000, expenses: 31000, profit: 11000 },
  { month: 'Mar', income: 38000, expenses: 29000, profit: 9000 },
  { month: 'Apr', income: 45000, expenses: 33000, profit: 12000 },
  { month: 'May', income: 48000, expenses: 35000, profit: 13000 },
  { month: 'Jun', income: 52000, expenses: 37000, profit: 15000 },
];

const expenseBreakdown = [
  { category: 'Feed', amount: 18500, color: '#8b5cf6', percentage: 50 },
  { category: 'Medicine', amount: 5550, color: '#06b6d4', percentage: 15 },
  { category: 'Labor', amount: 7400, color: '#10b981', percentage: 20 },
  { category: 'Utilities', amount: 3700, color: '#f59e0b', percentage: 10 },
  { category: 'Others', amount: 1850, color: '#ef4444', percentage: 5 },
];

const recentTransactions = [
  {
    id: "T001",
    type: "income",
    description: "Pig Sales - 4 Market Pigs",
    amount: 24000,
    date: "2024-02-20",
    category: "livestock_sales"
  },
  {
    id: "T002",
    type: "expense", 
    description: "Feed Purchase - 20 bags",
    amount: 8500,
    date: "2024-02-18",
    category: "feed"
  },
  {
    id: "T003",
    type: "income",
    description: "Breeding Fee - Boar Service",
    amount: 2500,
    date: "2024-02-15",
    category: "breeding_services"
  },
  {
    id: "T004",
    type: "expense",
    description: "Vaccination - FMD Vaccine",
    amount: 1200,
    date: "2024-02-12",
    category: "medicine"
  }
];

export default function Finance() {
  const totalIncome = monthlyFinancials.reduce((sum, month) => sum + month.income, 0);
  const totalExpenses = monthlyFinancials.reduce((sum, month) => sum + month.expenses, 0);
  const netProfit = totalIncome - totalExpenses;
  const profitMargin = ((netProfit / totalIncome) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Financial Management</h1>
          <p className="text-muted-foreground mt-1">
            Track income, expenses, and farm profitability
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="outline" className="px-3 py-1">
            <PieChartIcon className="w-4 h-4 mr-2" />
            {profitMargin}% Profit Margin
          </Badge>
          <Button className="bg-gradient-primary hover:bg-primary-hover">
            <Plus className="w-4 h-4 mr-2" />
            Add Transaction
          </Button>
        </div>
      </div>

      {/* Key Financial Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium">Total Income</CardTitle>
            <TrendingUp className="h-5 w-5 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₱{totalIncome.toLocaleString()}</div>
            <div className="flex items-center mt-2">
              <TrendingUp className="h-4 w-4 text-success mr-1" />
              <p className="text-xs text-success">+8.7% from last period</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <TrendingDown className="h-5 w-5 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₱{totalExpenses.toLocaleString()}</div>
            <div className="flex items-center mt-2">
              <TrendingUp className="h-4 w-4 text-warning mr-1" />
              <p className="text-xs text-warning">+5.2% from last period</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
            <DollarSign className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₱{netProfit.toLocaleString()}</div>
            <div className="flex items-center mt-2">
              <TrendingUp className="h-4 w-4 text-success mr-1" />
              <p className="text-xs text-success">+15.3% from last period</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-medium">Avg Monthly ROI</CardTitle>
            <TrendingUp className="h-5 w-5 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{profitMargin}%</div>
            <div className="flex items-center mt-2">
              <p className="text-xs text-muted-foreground">Target: 25%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Financial Overview</TabsTrigger>
          <TabsTrigger value="income">Income Tracking</TabsTrigger>
          <TabsTrigger value="expenses">Expense Management</TabsTrigger>
          <TabsTrigger value="analysis">Profitability Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Financial Trends */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Monthly Financial Trends</CardTitle>
              <CardDescription>Income, expenses, and profit over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={monthlyFinancials}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`₱${Number(value).toLocaleString()}`, '']} />
                  <Bar dataKey="income" fill="hsl(var(--success))" name="Income" />
                  <Bar dataKey="expenses" fill="hsl(var(--destructive))" name="Expenses" />
                  <Bar dataKey="profit" fill="hsl(var(--primary))" name="Profit" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Recent Transactions & Expense Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Transactions */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Latest income and expense entries</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg border">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        transaction.type === "income" 
                          ? "bg-success/10 text-success" 
                          : "bg-destructive/10 text-destructive"
                      }`}>
                        {transaction.type === "income" ? 
                          <Banknote className="h-4 w-4" /> : 
                          <Receipt className="h-4 w-4" />
                        }
                      </div>
                      <div>
                        <p className="font-medium text-sm">{transaction.description}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(transaction.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className={`font-semibold ${
                      transaction.type === "income" ? "text-success" : "text-destructive"
                    }`}>
                      {transaction.type === "income" ? "+" : "-"}₱{transaction.amount.toLocaleString()}
                    </div>
                  </div>
                ))}
                
                <Button variant="outline" className="w-full mt-4">
                  View All Transactions
                </Button>
              </CardContent>
            </Card>

            {/* Expense Breakdown */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Expense Breakdown</CardTitle>
                <CardDescription>Current month expense categories</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={expenseBreakdown}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="amount"
                      label={({ category, percentage }) => `${category}: ${percentage}%`}
                    >
                      {expenseBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: any) => [`₱${Number(value).toLocaleString()}`, 'Amount']} />
                  </PieChart>
                </ResponsiveContainer>
                
                <div className="space-y-2 mt-4">
                  {expenseBreakdown.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        />
                        <span>{item.category}</span>
                      </div>
                      <span className="font-medium">₱{item.amount.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="income">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Income Tracking</CardTitle>
              <CardDescription>
                Monitor revenue from pig sales, breeding services, and other sources
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-8">
                Detailed income tracking coming soon...
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="expenses">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Expense Management</CardTitle>
              <CardDescription>
                Track and categorize all farm operating expenses
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-8">
                Detailed expense management coming soon...
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analysis">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Profitability Analysis</CardTitle>
              <CardDescription>
                Analyze cost-effectiveness and identify improvement opportunities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-8">
                Profitability analysis dashboard coming soon...
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}