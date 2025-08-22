import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Plus, 
  Calendar as CalendarIcon, 
  Heart, 
  Clock, 
  CheckCircle2,
  AlertTriangle,
  Filter,
  Search
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

// Sample breeding data
const breedingRecords = [
  {
    id: "BR001",
    sowId: "S104",
    sowEarTag: "YH-104",
    boarId: "B001",
    boarEarTag: "DU-001",
    matingDate: "2024-01-15",
    expectedFarrowing: "2024-05-03",
    status: "pregnant",
    cycle: 2,
    aiMethod: "Natural Service"
  },
  {
    id: "BR002", 
    sowId: "S112",
    sowEarTag: "YH-112",
    boarId: "B002",
    boarEarTag: "DU-002",
    matingDate: "2024-01-20",
    expectedFarrowing: "2024-05-08",
    status: "confirmed",
    cycle: 1,
    aiMethod: "Artificial Insemination"
  },
  {
    id: "BR003",
    sowId: "S098",
    sowEarTag: "YH-098", 
    boarId: "B001",
    boarEarTag: "DU-001",
    matingDate: "2024-02-01",
    expectedFarrowing: "2024-05-20",
    status: "recheck",
    cycle: 3,
    aiMethod: "Natural Service"
  }
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "pregnant":
      return <Badge className="bg-success text-success-foreground">Pregnant</Badge>;
    case "confirmed":
      return <Badge className="bg-primary text-primary-foreground">Confirmed</Badge>;
    case "recheck":
      return <Badge className="bg-warning text-warning-foreground">Recheck Due</Badge>;
    case "open":
      return <Badge variant="outline">Open</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

export default function Breeding() {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredRecords = breedingRecords.filter(record => {
    const matchesSearch = record.sowEarTag.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.boarEarTag.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || record.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Breeding Management</h1>
          <p className="text-muted-foreground mt-1">
            Track mating, AI, and reproductive cycles
          </p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary hover:bg-primary-hover">
              <Plus className="w-4 h-4 mr-2" />
              New Breeding Record
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New Breeding Record</DialogTitle>
              <DialogDescription>
                Record new mating or artificial insemination
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="sow">Sow ID</Label>
                  <Input id="sow" placeholder="e.g., YH-104" />
                </div>
                <div>
                  <Label htmlFor="boar">Boar ID</Label>
                  <Input id="boar" placeholder="e.g., DU-001" />
                </div>
              </div>
              
              <div>
                <Label>Mating Date</Label>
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

              <div>
                <Label>Method</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select breeding method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="natural">Natural Service</SelectItem>
                    <SelectItem value="ai">Artificial Insemination</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="cycle">Breeding Cycle</Label>
                  <Input id="cycle" type="number" placeholder="1" />
                </div>
                <div>
                  <Label htmlFor="weight">Sow Weight (kg)</Label>
                  <Input id="weight" type="number" placeholder="180" />
                </div>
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
          <TabsTrigger value="records">Breeding Records</TabsTrigger>
          <TabsTrigger value="calendar">Breeding Calendar</TabsTrigger>
          <TabsTrigger value="analysis">Performance Analysis</TabsTrigger>
          <TabsTrigger value="selection">Selection Criteria</TabsTrigger>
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
                      placeholder="Search by sow or boar ID..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-48">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pregnant">Pregnant</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="recheck">Recheck Due</SelectItem>
                    <SelectItem value="open">Open</SelectItem>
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
                        <Heart className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{record.id}</h3>
                        <p className="text-sm text-muted-foreground">
                          Cycle {record.cycle} • {record.aiMethod}
                        </p>
                      </div>
                    </div>
                    {getStatusBadge(record.status)}
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <Label className="text-xs text-muted-foreground">SOW</Label>
                      <p className="font-medium">{record.sowEarTag}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">BOAR</Label>
                      <p className="font-medium">{record.boarEarTag}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">MATING DATE</Label>
                      <p className="font-medium">{format(new Date(record.matingDate), "MMM dd, yyyy")}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">EXPECTED FARROWING</Label>
                      <p className="font-medium">{format(new Date(record.expectedFarrowing), "MMM dd, yyyy")}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {Math.ceil((new Date(record.expectedFarrowing).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days to farrowing
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                      {record.status === "recheck" && (
                        <Button size="sm" className="bg-warning text-warning-foreground hover:bg-warning/80">
                          <CheckCircle2 className="w-4 h-4 mr-1" />
                          Schedule Recheck
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="calendar">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Breeding Calendar</CardTitle>
              <CardDescription>
                Visual timeline of breeding activities and due dates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-8">
                Breeding calendar view coming soon...
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analysis">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Performance Analysis</CardTitle>
              <CardDescription>
                Analyze breeding performance and genetic trends
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-8">
                Performance analysis dashboard coming soon...
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="selection">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Selection Criteria</CardTitle>
              <CardDescription>
                Breeding selection recommendations based on performance data
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-8">
                Selection criteria dashboard coming soon...
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}