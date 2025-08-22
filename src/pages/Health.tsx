import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Plus, 
  Calendar as CalendarIcon, 
  Activity, 
  Syringe, 
  AlertCircle,
  CheckCircle2,
  Pill,
  Thermometer,
  Search,
  Filter
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

// Sample health records
const healthRecords = [
  {
    id: "VH001",
    pigId: "YH-104",
    type: "vaccination",
    product: "FMD Vaccine",
    date: "2024-01-15",
    nextDue: "2024-07-15",
    status: "completed",
    notes: "No adverse reactions observed"
  },
  {
    id: "DW002",
    pigId: "YH-112", 
    type: "deworming",
    product: "Ivermectin",
    date: "2024-02-01",
    nextDue: "2024-05-01",
    status: "completed",
    notes: "Standard dosage administered"
  },
  {
    id: "TR003",
    pigId: "YH-098",
    type: "treatment",
    product: "Antibiotic Treatment",
    date: "2024-02-10",
    nextDue: null,
    status: "ongoing",
    notes: "Treating respiratory infection, 5-day course"
  },
  {
    id: "VH004",
    pigId: "DU-001",
    type: "vaccination",
    product: "Swine Flu Vaccine", 
    date: "2024-02-05",
    nextDue: "2024-08-05",
    status: "due",
    notes: "Annual vaccination due"
  }
];

const upcomingSchedule = [
  {
    pigId: "YH-104",
    activity: "Deworming",
    dueDate: "2024-03-01",
    priority: "high"
  },
  {
    pigId: "YH-112", 
    activity: "FMD Vaccination",
    dueDate: "2024-03-05",
    priority: "medium"
  },
  {
    pigId: "Batch A",
    activity: "Health Check",
    dueDate: "2024-03-10",
    priority: "low"
  }
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "completed":
      return <Badge className="bg-success text-success-foreground">Completed</Badge>;
    case "ongoing":
      return <Badge className="bg-primary text-primary-foreground">Ongoing</Badge>;
    case "due":
      return <Badge className="bg-warning text-warning-foreground">Due</Badge>;
    case "overdue":
      return <Badge className="bg-destructive text-destructive-foreground">Overdue</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

const getTypeIcon = (type: string) => {
  switch (type) {
    case "vaccination":
      return <Syringe className="h-5 w-5 text-primary" />;
    case "deworming":
      return <Pill className="h-5 w-5 text-success" />;
    case "treatment":
      return <Thermometer className="h-5 w-5 text-warning" />;
    default:
      return <Activity className="h-5 w-5 text-muted-foreground" />;
  }
};

export default function Health() {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const filteredRecords = healthRecords.filter(record => {
    const matchesSearch = record.pigId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.product.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "all" || record.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Health Management</h1>
          <p className="text-muted-foreground mt-1">
            Track vaccinations, treatments, and health records
          </p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary hover:bg-primary-hover">
              <Plus className="w-4 h-4 mr-2" />
              Add Health Record
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add Health Record</DialogTitle>
              <DialogDescription>
                Record vaccination, deworming, or treatment
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="pig-id">Pig ID</Label>
                  <Input id="pig-id" placeholder="e.g., YH-104" />
                </div>
                <div>
                  <Label>Record Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vaccination">Vaccination</SelectItem>
                      <SelectItem value="deworming">Deworming</SelectItem>
                      <SelectItem value="treatment">Treatment</SelectItem>
                      <SelectItem value="checkup">Health Checkup</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label htmlFor="product">Product/Medicine</Label>
                <Input id="product" placeholder="e.g., FMD Vaccine" />
              </div>

              <div>
                <Label>Date Administered</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !selectedDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {selectedDate ? format(selectedDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="dosage">Dosage</Label>
                  <Input id="dosage" placeholder="e.g., 2ml" />
                </div>
                <div>
                  <Label htmlFor="weight">Animal Weight (kg)</Label>
                  <Input id="weight" type="number" placeholder="180" />
                </div>
              </div>

              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Any observations or notes..."
                  rows={3}
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline">Cancel</Button>
              <Button className="bg-gradient-primary hover:bg-primary-hover">Save Record</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="records" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="records">Health Records</TabsTrigger>
          <TabsTrigger value="schedule">Vaccination Schedule</TabsTrigger>
          <TabsTrigger value="analytics">Health Analytics</TabsTrigger>
          <TabsTrigger value="protocols">Protocols</TabsTrigger>
        </TabsList>

        <TabsContent value="records" className="space-y-4">
          {/* Filters */}
          <Card className="shadow-card">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Search by pig ID or product..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-full sm:w-48">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="vaccination">Vaccination</SelectItem>
                    <SelectItem value="deworming">Deworming</SelectItem>
                    <SelectItem value="treatment">Treatment</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Records List */}
          <div className="grid gap-4">
            {filteredRecords.map((record) => (
              <Card key={record.id} className="shadow-card hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                        {getTypeIcon(record.type)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{record.id}</h3>
                        <p className="text-sm text-muted-foreground capitalize">
                          {record.type} • {record.pigId}
                        </p>
                      </div>
                    </div>
                    {getStatusBadge(record.status)}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
                    <div>
                      <Label className="text-xs text-muted-foreground">PRODUCT</Label>
                      <p className="font-medium">{record.product}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">DATE ADMINISTERED</Label>
                      <p className="font-medium">{format(new Date(record.date), "MMM dd, yyyy")}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">NEXT DUE</Label>
                      <p className="font-medium">
                        {record.nextDue ? format(new Date(record.nextDue), "MMM dd, yyyy") : "N/A"}
                      </p>
                    </div>
                  </div>

                  {record.notes && (
                    <div className="mb-4">
                      <Label className="text-xs text-muted-foreground">NOTES</Label>
                      <p className="text-sm text-muted-foreground mt-1">{record.notes}</p>
                    </div>
                  )}

                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                    <Button variant="outline" size="sm">
                      Edit Record
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="schedule" className="space-y-4">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Upcoming Health Activities</CardTitle>
              <CardDescription>
                Scheduled vaccinations, dewormings, and health checks
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingSchedule.map((item, index) => (
                <div
                  key={index}
                  className={cn(
                    "flex items-center justify-between p-4 rounded-lg border",
                    item.priority === "high" && "bg-destructive/10 border-destructive/20",
                    item.priority === "medium" && "bg-warning/10 border-warning/20",
                    item.priority === "low" && "bg-success/10 border-success/20"
                  )}
                >
                  <div className="flex items-center space-x-3">
                    {item.priority === "high" ? (
                      <AlertCircle className="h-5 w-5 text-destructive" />
                    ) : item.priority === "medium" ? (
                      <Syringe className="h-5 w-5 text-warning" />
                    ) : (
                      <CheckCircle2 className="h-5 w-5 text-success" />
                    )}
                    <div>
                      <p className="font-medium">{item.activity} - {item.pigId}</p>
                      <p className="text-sm text-muted-foreground">
                        Due: {format(new Date(item.dueDate), "MMM dd, yyyy")}
                      </p>
                    </div>
                  </div>
                  <Button size="sm" className="bg-gradient-primary hover:bg-primary-hover">
                    Schedule
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Health Analytics</CardTitle>
              <CardDescription>
                Health trends and vaccination coverage analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-8">
                Health analytics dashboard coming soon...
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="protocols">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Health Protocols</CardTitle>
              <CardDescription>
                Standard health management protocols and guidelines
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-8">
                Health protocols library coming soon...
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}