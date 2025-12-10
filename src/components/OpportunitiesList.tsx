import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import {
  BookmarkIcon,
  ShareIcon,
  CalendarIcon,
  MapPinIcon,
  ExternalLinkIcon,
  Plus,
} from "lucide-react";

interface Opportunity {
  id: string;
  title: string;
  description: string;
  type: "job" | "program" | "free-travel" | "budget-travel";
  date?: string;
  location?: string;
  imageUrl: string;
  price?: string;
  company?: string;
  duration?: string;
}

interface Reason {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  imageUrl: string;
  category: string;
  attendees?: string;
}

interface OpportunitiesListProps {
  cityId?: string;
  cityName?: string;
  opportunities?: Opportunity[];
  reasons?: Reason[];
}

const OpportunitiesList = ({
  cityId = "1",
  cityName = "Paris",
  opportunities = defaultOpportunities,
  reasons = defaultReasons,
}: OpportunitiesListProps) => {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [opportunitiesList, setOpportunitiesList] = useState(opportunities);
  const [newOpportunity, setNewOpportunity] = useState({
    title: "",
    description: "",
    type: "job" as const,
    location: "",
    price: "",
    company: "",
    duration: "",
    date: "",
  });

  const filteredOpportunities =
    activeTab === "all"
      ? opportunitiesList
      : opportunitiesList.filter((opp) => opp.type === activeTab);

  const handleSubmitOpportunity = () => {
    const opportunity: Opportunity = {
      id: Date.now().toString(),
      ...newOpportunity,
      imageUrl:
        "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80",
    };

    setOpportunitiesList([opportunity, ...opportunitiesList]);
    setNewOpportunity({
      title: "",
      description: "",
      type: "job",
      location: "",
      price: "",
      company: "",
      duration: "",
      date: "",
    });
    setIsDialogOpen(false);
  };

  return (
    <div className="w-full bg-background p-4 md:p-6">
      <div className="mb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-2xl font-bold mb-2">Opportunities</h2>
            <p className="text-muted-foreground">
              Find travel jobs, affordable programs, and free or low-cost travel
              opportunities.
            </p>
          </div>
          <div className="flex gap-2">
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Opportunity
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Add New Opportunity</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={newOpportunity.title}
                      onChange={(e) =>
                        setNewOpportunity({
                          ...newOpportunity,
                          title: e.target.value,
                        })
                      }
                      placeholder="Enter opportunity title"
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={newOpportunity.description}
                      onChange={(e) =>
                        setNewOpportunity({
                          ...newOpportunity,
                          description: e.target.value,
                        })
                      }
                      placeholder="Describe the opportunity..."
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label>Type</Label>
                    <Select
                      value={newOpportunity.type}
                      onValueChange={(value: any) =>
                        setNewOpportunity({ ...newOpportunity, type: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="job">Travel Job</SelectItem>
                        <SelectItem value="program">Program</SelectItem>
                        <SelectItem value="free-travel">Free Travel</SelectItem>
                        <SelectItem value="budget-travel">
                          Budget Travel
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={newOpportunity.location}
                      onChange={(e) =>
                        setNewOpportunity({
                          ...newOpportunity,
                          location: e.target.value,
                        })
                      }
                      placeholder="Location"
                    />
                  </div>

                  <div>
                    <Label htmlFor="price">Price/Compensation</Label>
                    <Input
                      id="price"
                      value={newOpportunity.price}
                      onChange={(e) =>
                        setNewOpportunity({
                          ...newOpportunity,
                          price: e.target.value,
                        })
                      }
                      placeholder="e.g., $2000/month, Free accommodation"
                    />
                  </div>

                  <div>
                    <Label htmlFor="company">Company/Organization</Label>
                    <Input
                      id="company"
                      value={newOpportunity.company}
                      onChange={(e) =>
                        setNewOpportunity({
                          ...newOpportunity,
                          company: e.target.value,
                        })
                      }
                      placeholder="Company or organization name"
                    />
                  </div>

                  <div>
                    <Label htmlFor="duration">Duration</Label>
                    <Input
                      id="duration"
                      value={newOpportunity.duration}
                      onChange={(e) =>
                        setNewOpportunity({
                          ...newOpportunity,
                          duration: e.target.value,
                        })
                      }
                      placeholder="e.g., 3 months, 1-6 weeks"
                    />
                  </div>

                  <Button onClick={handleSubmitOpportunity} className="w-full">
                    Create Opportunity
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
            <Button
              onClick={() =>
                window.open(`https://lu.ma/${cityName.toLowerCase()}`, "_blank")
              }
              variant="default"
              size="sm"
              className="flex items-center gap-2"
            >
              <CalendarIcon className="h-4 w-4" />
              Events
              <ExternalLinkIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="job">Travel Jobs</TabsTrigger>
          <TabsTrigger value="program">Programs</TabsTrigger>
          <TabsTrigger value="free-travel">Free Travel</TabsTrigger>
          <TabsTrigger value="budget-travel">Budget Travel</TabsTrigger>
          <TabsTrigger value="reasons">Reasons</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-0">
          <OpportunityGrid opportunities={filteredOpportunities} />
        </TabsContent>
        <TabsContent value="job" className="mt-0">
          <OpportunityGrid opportunities={filteredOpportunities} />
        </TabsContent>
        <TabsContent value="program" className="mt-0">
          <OpportunityGrid opportunities={filteredOpportunities} />
        </TabsContent>
        <TabsContent value="free-travel" className="mt-0">
          <OpportunityGrid opportunities={filteredOpportunities} />
        </TabsContent>
        <TabsContent value="budget-travel" className="mt-0">
          <OpportunityGrid opportunities={filteredOpportunities} />
        </TabsContent>
        <TabsContent value="reasons" className="mt-0">
          <ReasonsGrid reasons={reasons} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

const OpportunityGrid = ({
  opportunities,
}: {
  opportunities: Opportunity[];
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {opportunities.map((opportunity) => (
        <OpportunityCard key={opportunity.id} opportunity={opportunity} />
      ))}
    </div>
  );
};

const ReasonsGrid = ({ reasons }: { reasons: Reason[] }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {reasons.map((reason) => (
        <ReasonCard key={reason.id} reason={reason} />
      ))}
    </div>
  );
};

const OpportunityCard = ({ opportunity }: { opportunity: Opportunity }) => {
  const {
    title,
    description,
    type,
    date,
    location,
    imageUrl,
    price,
    company,
    duration,
  } = opportunity;

  const typeColors = {
    job: "bg-blue-100 text-blue-800",
    program: "bg-green-100 text-green-800",
    "free-travel": "bg-purple-100 text-purple-800",
    "budget-travel": "bg-amber-100 text-amber-800",
  };

  const typeLabels = {
    job: "Travel Job",
    program: "Program",
    "free-travel": "Free Travel",
    "budget-travel": "Budget Travel",
  };

  return (
    <Card className="overflow-hidden h-full flex flex-col">
      <div className="relative h-48 w-full overflow-hidden">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform hover:scale-105"
        />
        <Badge
          className={`absolute top-2 right-2 ${typeColors[type]}`}
          variant="outline"
        >
          {typeLabels[type]}
        </Badge>
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="text-xl">{title}</CardTitle>
        {price && <div className="font-medium text-primary">{price}</div>}
      </CardHeader>
      <CardContent className="pb-2 flex-grow">
        <CardDescription className="line-clamp-2 mb-2">
          {description}
        </CardDescription>
        {company && (
          <div className="text-sm font-medium text-foreground mb-2">
            {company}
          </div>
        )}
        {(date || location || duration) && (
          <div className="flex flex-col gap-1 mt-2 text-sm text-muted-foreground">
            {date && (
              <div className="flex items-center gap-1">
                <CalendarIcon className="h-4 w-4" />
                <span>{date}</span>
              </div>
            )}
            {duration && (
              <div className="flex items-center gap-1">
                <CalendarIcon className="h-4 w-4" />
                <span>{duration}</span>
              </div>
            )}
            {location && (
              <div className="flex items-center gap-1">
                <MapPinIcon className="h-4 w-4" />
                <span>{location}</span>
              </div>
            )}
          </div>
        )}
      </CardContent>
      <CardFooter className="pt-2">
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <BookmarkIcon className="h-4 w-4 mr-2" />
            Save
          </Button>
          <Button variant="ghost" size="sm">
            <ShareIcon className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

const ReasonCard = ({ reason }: { reason: Reason }) => {
  const { title, description, date, location, imageUrl, category, attendees } =
    reason;

  return (
    <Card className="overflow-hidden h-full flex flex-col">
      <div className="relative h-48 w-full overflow-hidden">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform hover:scale-105"
        />
        <Badge
          className="absolute top-2 right-2 bg-red-100 text-red-800"
          variant="outline"
        >
          {category}
        </Badge>
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="pb-2 flex-grow">
        <CardDescription className="line-clamp-2 mb-2">
          {description}
        </CardDescription>
        <div className="flex flex-col gap-1 mt-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <CalendarIcon className="h-4 w-4" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPinIcon className="h-4 w-4" />
            <span>{location}</span>
          </div>
          {attendees && (
            <div className="text-sm font-medium text-foreground mt-1">
              Expected: {attendees}
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter className="pt-2">
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <BookmarkIcon className="h-4 w-4 mr-2" />
            Save
          </Button>
          <Button variant="ghost" size="sm">
            <ShareIcon className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

// Default opportunities data for demonstration
const defaultOpportunities: Opportunity[] = [
  {
    id: "1",
    title: "Digital Nomad Content Creator",
    description:
      "Remote content creation role for travel company. Create engaging social media content while traveling to exotic destinations.",
    type: "job",
    company: "Wanderlust Media",
    duration: "6 months contract",
    location: "Remote - Southeast Asia",
    imageUrl:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80",
    price: "$3,000/month + expenses",
  },
  {
    id: "2",
    title: "Volunteer Teaching Program",
    description:
      "Teach English to local communities while experiencing authentic culture. Accommodation and meals provided.",
    type: "program",
    duration: "2-12 weeks",
    location: "Costa Rica",
    imageUrl:
      "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800&q=80",
    price: "$299 program fee",
  },
  {
    id: "3",
    title: "House Sitting in Tuscany",
    description:
      "Free accommodation in beautiful Italian countryside villa in exchange for pet and house care.",
    type: "free-travel",
    duration: "3 weeks",
    location: "Tuscany, Italy",
    imageUrl:
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&q=80",
    price: "Free accommodation",
  },
  {
    id: "4",
    title: "Backpacker Hostel Work Exchange",
    description:
      "Work 20 hours per week at beachfront hostel in exchange for free bed and breakfast.",
    type: "free-travel",
    duration: "1-6 months",
    location: "Bali, Indonesia",
    imageUrl:
      "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800&q=80",
    price: "Free bed + breakfast",
  },
  {
    id: "5",
    title: "Budget Europe Rail Pass",
    description:
      "Special discount on Eurail passes for students and young travelers. Explore 33 countries affordably.",
    type: "budget-travel",
    date: "Valid until Dec 31, 2024",
    location: "Europe",
    imageUrl:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
    price: "From $185 (40% off)",
  },
  {
    id: "6",
    title: "Cruise Ship Photographer",
    description:
      "Document passenger experiences on luxury cruise ships. Travel the world while building your photography portfolio.",
    type: "job",
    company: "Ocean Adventures",
    duration: "6-8 month contracts",
    location: "Caribbean & Mediterranean",
    imageUrl:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
    price: "$2,200/month + room/board",
  },
  {
    id: "7",
    title: "Farm Stay Work Program",
    description:
      "Learn sustainable farming while staying on organic farms worldwide. Cultural exchange and skill building.",
    type: "program",
    duration: "2-8 weeks",
    location: "New Zealand",
    imageUrl:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    price: "$150 registration fee",
  },
  {
    id: "8",
    title: "Couchsurfing Network",
    description:
      "Connect with local hosts offering free accommodation. Experience authentic local culture and make lifelong friends.",
    type: "free-travel",
    location: "Worldwide",
    imageUrl:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    price: "Free accommodation",
  },
];

// Default reasons data for demonstration
const defaultReasons: Reason[] = [
  {
    id: "r1",
    title: "Oktoberfest Munich",
    description:
      "The world's largest beer festival and traveling funfair. Experience authentic Bavarian culture, traditional music, and incredible atmosphere.",
    date: "September 16 - October 3, 2024",
    location: "Munich, Germany",
    category: "Festival",
    attendees: "6+ million visitors",
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  },
  {
    id: "r2",
    title: "Cherry Blossom Season",
    description:
      "Witness the breathtaking beauty of sakura in full bloom. Join hanami parties and experience this iconic Japanese tradition.",
    date: "March 20 - May 10, 2024",
    location: "Tokyo, Japan",
    category: "Natural Event",
    attendees: "Millions of visitors",
    imageUrl:
      "https://images.unsplash.com/photo-1522383225653-ed111181a951?w=800&q=80",
  },
  {
    id: "r3",
    title: "Rio Carnival",
    description:
      "The world's biggest carnival celebration with spectacular parades, samba dancing, and vibrant street parties.",
    date: "February 10 - February 17, 2024",
    location: "Rio de Janeiro, Brazil",
    category: "Carnival",
    attendees: "2+ million participants",
    imageUrl:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80",
  },
  {
    id: "r4",
    title: "Northern Lights Season",
    description:
      "Experience the magical aurora borealis dancing across the Arctic sky. Best viewing conditions during winter months.",
    date: "September - March",
    location: "Reykjavik, Iceland",
    category: "Natural Phenomenon",
    imageUrl:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80",
  },
  {
    id: "r5",
    title: "Diwali Festival of Lights",
    description:
      "Celebrate the triumph of light over darkness in this spectacular Hindu festival with fireworks, lights, and traditional sweets.",
    date: "November 12, 2024",
    location: "New Delhi, India",
    category: "Religious Festival",
    attendees: "Millions celebrate",
    imageUrl:
      "https://images.unsplash.com/photo-1605379399642-870262d3d051?w=800&q=80",
  },
  {
    id: "r6",
    title: "Edinburgh Festival Fringe",
    description:
      "The world's largest arts festival featuring thousands of performances across comedy, theatre, music, and dance.",
    date: "August 2-26, 2024",
    location: "Edinburgh, Scotland",
    category: "Arts Festival",
    attendees: "3+ million tickets sold",
    imageUrl:
      "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=800&q=80",
  },
  {
    id: "r7",
    title: "Burning Man",
    description:
      "A unique cultural event in the Nevada desert focused on art, self-expression, and community. Experience radical self-reliance.",
    date: "August 25 - September 2, 2024",
    location: "Black Rock Desert, Nevada",
    category: "Cultural Event",
    attendees: "70,000+ participants",
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  },
  {
    id: "r8",
    title: "La Tomatina",
    description:
      "The world's biggest tomato fight! Join thousands in this messy, fun-filled Spanish tradition in the streets of Buñol.",
    date: "August 28, 2024",
    location: "Buñol, Spain",
    category: "Cultural Festival",
    attendees: "20,000+ participants",
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  },
];

export default OpportunitiesList;
