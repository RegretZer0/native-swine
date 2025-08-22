import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  User, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar, 
  Award,
  BookOpen,
  Settings,
  Camera
} from "lucide-react";

export default function Profile() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Farmer Profile</h1>
          <p className="text-muted-foreground mt-1">
            Manage your personal and farm information
          </p>
        </div>
        <Button className="bg-gradient-primary hover:bg-primary-hover">
          <Settings className="w-4 h-4 mr-2" />
          Edit Profile
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Summary */}
        <Card className="shadow-card lg:col-span-1">
          <CardContent className="p-6">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-12 w-12 text-primary-foreground" />
              </div>
              <h2 className="text-xl font-bold">Juan dela Cruz</h2>
              <p className="text-muted-foreground">Swine Breeder</p>
              <Badge className="mt-2 bg-success text-success-foreground">Certified Farmer</Badge>
            </div>

            <div className="space-y-4 mt-6">
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">Barangay San Jose, Bataan</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">+63 912 345 6789</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">juan.delacruz@email.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">Member since Jan 2023</span>
              </div>
            </div>

            <Button variant="outline" className="w-full mt-6">
              <Camera className="w-4 h-4 mr-2" />
              Update Photo
            </Button>
          </CardContent>
        </Card>

        {/* Detailed Information */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="personal" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="personal">Personal Info</TabsTrigger>
              <TabsTrigger value="farm">Farm Details</TabsTrigger>
              <TabsTrigger value="trainings">Trainings</TabsTrigger>
              <TabsTrigger value="certifications">Certificates</TabsTrigger>
            </TabsList>

            <TabsContent value="personal">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>
                    Update your personal contact and identification details
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" value="Juan" />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" value="dela Cruz" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" value="juan.delacruz@email.com" />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" value="+63 912 345 6789" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="address">Complete Address</Label>
                    <Textarea 
                      id="address" 
                      value="123 Rural Road, Barangay San Jose, Bataan, Philippines"
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label>Province</Label>
                      <Select defaultValue="bataan">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bataan">Bataan</SelectItem>
                          <SelectItem value="pampanga">Pampanga</SelectItem>
                          <SelectItem value="bulacan">Bulacan</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Municipality</Label>
                      <Select defaultValue="bagac">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bagac">Bagac</SelectItem>
                          <SelectItem value="balanga">Balanga</SelectItem>
                          <SelectItem value="hermosa">Hermosa</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Barangay</Label>
                      <Select defaultValue="san-jose">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="san-jose">San Jose</SelectItem>
                          <SelectItem value="poblacion">Poblacion</SelectItem>
                          <SelectItem value="quinawan">Quinawan</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button className="bg-gradient-primary hover:bg-primary-hover">
                    Save Changes
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="farm">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Farm Information</CardTitle>
                  <CardDescription>
                    Details about your farm operation and facilities
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="farmName">Farm Name</Label>
                      <Input id="farmName" value="Dela Cruz Swine Farm" />
                    </div>
                    <div>
                      <Label htmlFor="farmSize">Farm Size (hectares)</Label>
                      <Input id="farmSize" type="number" value="2.5" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Production Type</Label>
                      <Select defaultValue="both">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="breeder">Breeder Only</SelectItem>
                          <SelectItem value="fattener">Fattener Only</SelectItem>
                          <SelectItem value="both">Breeder & Fattener</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="totalPens">Number of Pens</Label>
                      <Input id="totalPens" type="number" value="12" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="breedingStock">Breeding Stock</Label>
                      <Input id="breedingStock" type="number" value="24" />
                    </div>
                    <div>
                      <Label htmlFor="totalCapacity">Total Capacity</Label>
                      <Input id="totalCapacity" type="number" value="150" />
                    </div>
                    <div>
                      <Label htmlFor="currentStock">Current Stock</Label>
                      <Input id="currentStock" type="number" value="128" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="farmDescription">Farm Description</Label>
                    <Textarea 
                      id="farmDescription" 
                      placeholder="Describe your farm operation, breeds raised, and key features..."
                      rows={4}
                    />
                  </div>

                  <Button className="bg-gradient-primary hover:bg-primary-hover">
                    Update Farm Details
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="trainings">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Training Records</CardTitle>
                  <CardDescription>
                    Track attended trainings and workshops
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Sample Training Records */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                          <BookOpen className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <div>
                          <h4 className="font-medium">Modern Swine Breeding Techniques</h4>
                          <p className="text-sm text-muted-foreground">DA-BAR Training Center</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-success text-success-foreground mb-1">Completed</Badge>
                        <p className="text-xs text-muted-foreground">Jan 15-20, 2024</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                          <BookOpen className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <div>
                          <h4 className="font-medium">Biosecurity in Swine Production</h4>
                          <p className="text-sm text-muted-foreground">Provincial Veterinary Office</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-success text-success-foreground mb-1">Completed</Badge>
                        <p className="text-xs text-muted-foreground">Nov 10-12, 2023</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                          <BookOpen className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <div>
                          <h4 className="font-medium">Financial Management for Farmers</h4>
                          <p className="text-sm text-muted-foreground">Agricultural Training Institute</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline">Registered</Badge>
                        <p className="text-xs text-muted-foreground">Mar 15-18, 2024</p>
                      </div>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full">
                    Add Training Record
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="certifications">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Certifications & Awards</CardTitle>
                  <CardDescription>
                    Professional certifications and recognition received
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-success rounded-lg flex items-center justify-center">
                          <Award className="h-5 w-5 text-success-foreground" />
                        </div>
                        <div>
                          <h4 className="font-medium">Certified Swine Breeder</h4>
                          <p className="text-sm text-muted-foreground">Department of Agriculture</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-success text-success-foreground mb-1">Active</Badge>
                        <p className="text-xs text-muted-foreground">Expires: Dec 2025</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-success rounded-lg flex items-center justify-center">
                          <Award className="h-5 w-5 text-success-foreground" />
                        </div>
                        <div>
                          <h4 className="font-medium">Outstanding Farmer Award 2023</h4>
                          <p className="text-sm text-muted-foreground">Municipal Agriculture Office</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-warning text-warning-foreground mb-1">Achievement</Badge>
                        <p className="text-xs text-muted-foreground">Awarded: Oct 2023</p>
                      </div>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full">
                    Upload Certificate
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}