import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Upload, 
  Camera, 
  Image as ImageIcon, 
  Eye, 
  Download,
  Search,
  Filter,
  Calendar,
  MapPin
} from "lucide-react";

// Sample photo data
const photoGallery = [
  {
    id: "IMG001",
    title: "Pig House A - Before Renovation",
    category: "infrastructure",
    date: "2024-01-15",
    location: "Pen Block A",
    description: "Initial state of pig house before improvements",
    tags: ["infrastructure", "before", "housing"]
  },
  {
    id: "IMG002", 
    title: "Sow YH-104 with Piglets",
    category: "livestock",
    date: "2024-02-01",
    location: "Farrowing Pen 1",
    description: "Healthy litter of 9 piglets, day 3 post-farrowing",
    tags: ["breeding", "piglets", "sow"]
  },
  {
    id: "IMG003",
    title: "Forage Plot - Sweet Potato Vines", 
    category: "forage",
    date: "2024-02-10",
    location: "South Field",
    description: "Sweet potato vine plantation for supplemental feed",
    tags: ["forage", "feed", "crops"]
  },
  {
    id: "IMG004",
    title: "Vaccination Activity - Batch A",
    category: "activities",
    date: "2024-02-15", 
    location: "Treatment Area",
    description: "FMD vaccination for breeding stock",
    tags: ["health", "vaccination", "activities"]
  },
  {
    id: "IMG005",
    title: "Pig House A - After Renovation",
    category: "infrastructure", 
    date: "2024-02-20",
    location: "Pen Block A",
    description: "Improved ventilation and concrete flooring",
    tags: ["infrastructure", "after", "improvements"]
  }
];

const categories = [
  { id: "all", name: "All Photos", count: photoGallery.length },
  { id: "livestock", name: "Livestock", count: 1 },
  { id: "infrastructure", name: "Infrastructure", count: 2 },
  { id: "forage", name: "Forage Plots", count: 1 },
  { id: "activities", name: "Activities", count: 1 }
];

export default function Photos() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPhotos = photoGallery.filter(photo => {
    const matchesCategory = selectedCategory === "all" || photo.category === selectedCategory;
    const matchesSearch = photo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         photo.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "livestock":
        return "🐷";
      case "infrastructure":
        return "🏠";
      case "forage":
        return "🌱";
      case "activities":
        return "⚡";
      default:
        return "📸";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Photo Documentation</h1>
          <p className="text-muted-foreground mt-1">
            Visual records of farm activities and progress
          </p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary hover:bg-primary-hover">
              <Upload className="w-4 h-4 mr-2" />
              Upload Photos
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Upload New Photos</DialogTitle>
              <DialogDescription>
                Add photos with descriptions and categorization
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="border-2 border-dashed border-muted rounded-lg p-8 text-center">
                <Camera className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground mb-2">
                  Drag and drop photos here, or click to browse
                </p>
                <Button variant="outline">
                  <Upload className="w-4 h-4 mr-2" />
                  Select Files
                </Button>
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline">Cancel</Button>
              <Button className="bg-gradient-primary hover:bg-primary-hover">Upload</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="gallery" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="gallery">Photo Gallery</TabsTrigger>
          <TabsTrigger value="comparison">Before/After</TabsTrigger>
          <TabsTrigger value="timeline">Timeline View</TabsTrigger>
        </TabsList>

        <TabsContent value="gallery" className="space-y-4">
          {/* Search and Filter */}
          <Card className="shadow-card">
            <CardContent className="p-4">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Search photos by title or tags..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
                
                {/* Categories */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Button
                      key={category.id}
                      variant={selectedCategory === category.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category.id)}
                      className={selectedCategory === category.id ? "bg-primary text-primary-foreground" : ""}
                    >
                      {getCategoryIcon(category.name)} {category.name} ({category.count})
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPhotos.map((photo) => (
              <Card key={photo.id} className="shadow-card hover:shadow-lg transition-shadow overflow-hidden">
                {/* Photo Placeholder */}
                <div className="aspect-video bg-gradient-warm flex items-center justify-center">
                  <ImageIcon className="h-16 w-16 text-muted-foreground" />
                </div>
                
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="text-xs">
                      {photo.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {new Date(photo.date).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <h3 className="font-semibold text-sm mb-2">{photo.title}</h3>
                  <p className="text-xs text-muted-foreground mb-3">{photo.description}</p>
                  
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                    <div className="flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {photo.location}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {photo.date}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {photo.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        #{tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Eye className="w-3 h-3 mr-1" />
                      View
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredPhotos.length === 0 && (
            <Card className="shadow-card">
              <CardContent className="p-8 text-center">
                <Camera className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                <h3 className="font-semibold text-lg mb-2">No photos found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchTerm || selectedCategory !== "all" 
                    ? "Try adjusting your search or filter criteria"
                    : "Start by uploading your first photo"}
                </p>
                <Button className="bg-gradient-primary hover:bg-primary-hover">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Photos
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="comparison">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Before & After Comparisons</CardTitle>
              <CardDescription>
                Visual progress documentation for impact assessment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Infrastructure Comparison */}
                <Card className="bg-muted/30">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Pig House A Renovation</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Before */}
                    <div>
                      <Badge variant="outline" className="mb-2">Before</Badge>
                      <div className="aspect-video bg-gradient-warm flex items-center justify-center rounded-lg">
                        <ImageIcon className="h-12 w-12 text-muted-foreground" />
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">Jan 15, 2024</p>
                    </div>
                    
                    {/* After */}
                    <div>
                      <Badge className="mb-2 bg-success text-success-foreground">After</Badge>
                      <div className="aspect-video bg-gradient-success flex items-center justify-center rounded-lg">
                        <ImageIcon className="h-12 w-12 text-success-foreground" />
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">Feb 20, 2024</p>
                    </div>
                    
                    <div className="pt-2 border-t">
                      <p className="text-sm font-medium mb-1">Improvements Made:</p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• Enhanced ventilation system</li>
                        <li>• Concrete flooring installation</li>
                        <li>• Improved drainage</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* Placeholder for additional comparisons */}
                <Card className="bg-muted/30">
                  <CardContent className="p-8 text-center">
                    <Camera className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-sm text-muted-foreground">
                      More before/after comparisons coming soon...
                    </p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Photo Timeline</CardTitle>
              <CardDescription>
                Chronological view of all farm documentation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-8">
                Timeline view coming soon...
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}