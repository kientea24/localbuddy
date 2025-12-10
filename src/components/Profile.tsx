import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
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
  Camera,
  MapPin,
  Calendar,
  Globe,
  Star,
  Edit3,
  Settings,
  Award,
  Plane,
  Plus,
  Home,
  MessageSquare,
  Share2,
  Copy,
  Mail,
  Phone,
  MessageCircle,
} from "lucide-react";

interface ProfileProps {
  userId?: string;
  userName?: string;
  userEmail?: string;
  userAvatar?: string;
  isOwnProfile?: boolean;
}

interface VisitedLocation {
  id: string;
  name: string;
  country: string;
  flag: string;
  visitDate: string;
  type: "country" | "city";
  rating?: number;
}

interface Review {
  id: string;
  placeName: string;
  placeType: "restaurant" | "attraction" | "hotel" | "other";
  reviewerType: "traveler" | "native";
  rating: number;
  review: string;
  location: string;
  date: string;
  reviewerName: string;
}

const Profile = ({
  userId = "1",
  userName = "Alex Morgan",
  userEmail = "alex.morgan@example.com",
  userAvatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=alex",
  isOwnProfile = true,
}: ProfileProps) => {
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: "1",
      placeName: "Café de Flore",
      placeType: "restaurant",
      reviewerType: "traveler",
      rating: 5,
      review:
        "Amazing coffee and pastries! The atmosphere is quintessentially Parisian. Perfect spot for people watching.",
      location: "Paris, France",
      date: "2024-01-15",
      reviewerName: "Alex Morgan",
    },
    {
      id: "2",
      placeName: "Senso-ji Temple",
      placeType: "attraction",
      reviewerType: "traveler",
      rating: 5,
      review:
        "Breathtaking temple with incredible architecture. The morning visit was peaceful and spiritual.",
      location: "Tokyo, Japan",
      date: "2023-03-16",
      reviewerName: "Alex Morgan",
    },
    {
      id: "3",
      placeName: "Trattoria da Luigi",
      placeType: "restaurant",
      reviewerType: "traveler",
      rating: 4,
      review:
        "Authentic Italian cuisine in the heart of Rome. The pasta was incredible!",
      location: "Rome, Italy",
      date: "2022-09-06",
      reviewerName: "Alex Morgan",
    },
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    placeName: "",
    placeType: "restaurant" as const,
    reviewerType: "traveler" as const,
    rating: 5,
    review: "",
    location: "",
  });
  const [contactInfo] = useState({
    email: userEmail,
    phone: "+1 (555) 123-4567",
    social: "@alexmorgan",
    whatsapp: "+1 (555) 123-4567",
  });

  const [visitedLocations] = useState<VisitedLocation[]>([
    {
      id: "1",
      name: "Japan",
      country: "Japan",
      flag: "🇯🇵",
      visitDate: "2023-03-15",
      type: "country",
      rating: 5,
    },
    {
      id: "2",
      name: "Tokyo",
      country: "Japan",
      flag: "🇯🇵",
      visitDate: "2023-03-15",
      type: "city",
      rating: 5,
    },
    {
      id: "3",
      name: "France",
      country: "France",
      flag: "🇫🇷",
      visitDate: "2023-07-20",
      type: "country",
      rating: 4,
    },
    {
      id: "4",
      name: "Paris",
      country: "France",
      flag: "🇫🇷",
      visitDate: "2023-07-20",
      type: "city",
      rating: 4,
    },
    {
      id: "5",
      name: "Thailand",
      country: "Thailand",
      flag: "🇹🇭",
      visitDate: "2023-11-10",
      type: "country",
      rating: 5,
    },
    {
      id: "6",
      name: "Bangkok",
      country: "Thailand",
      flag: "🇹🇭",
      visitDate: "2023-11-10",
      type: "city",
      rating: 5,
    },
    {
      id: "7",
      name: "Italy",
      country: "Italy",
      flag: "🇮🇹",
      visitDate: "2022-09-05",
      type: "country",
      rating: 5,
    },
    {
      id: "8",
      name: "Rome",
      country: "Italy",
      flag: "🇮🇹",
      visitDate: "2022-09-05",
      type: "city",
      rating: 5,
    },
  ]);

  const countries = visitedLocations.filter((loc) => loc.type === "country");
  const cities = visitedLocations.filter((loc) => loc.type === "city");

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
    });
  };

  const handleSubmitReview = () => {
    const review: Review = {
      id: Date.now().toString(),
      ...newReview,
      date: new Date().toISOString().split("T")[0],
      reviewerName: userName,
    };

    setReviews([review, ...reviews]);
    setNewReview({
      placeName: "",
      placeType: "restaurant",
      reviewerType: "traveler",
      rating: 5,
      review: "",
      location: "",
    });
    setIsDialogOpen(false);
  };

  const handleShareContact = (method: string) => {
    const contactText = `Contact ${userName}:\nEmail: ${contactInfo.email}\nPhone: ${contactInfo.phone}\nSocial: ${contactInfo.social}`;

    if (method === "copy") {
      navigator.clipboard.writeText(contactText);
      alert("Contact info copied to clipboard!");
    } else if (method === "share" && navigator.share) {
      navigator.share({
        title: `${userName}'s Contact Info`,
        text: contactText,
      });
    }
  };

  const handleDirectMessage = () => {
    // In a real app, this would open a DM interface
    alert(`Starting direct message with ${userName}`);
  };

  const getReviewerIcon = (type: string) => {
    switch (type) {
      case "traveler":
        return <Plane className="w-4 h-4" />;
      case "native":
        return <Home className="w-4 h-4" />;
      default:
        return <Plane className="w-4 h-4" />;
    }
  };

  const getReviewerBadgeColor = (type: string) => {
    switch (type) {
      case "traveler":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "native":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
      />
    ));
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-background p-4">
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="relative">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={userAvatar} alt={userName} />
                  <AvatarFallback className="text-2xl">
                    {userName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                {isOwnProfile && (
                  <Button
                    size="icon"
                    variant="outline"
                    className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full"
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                )}
              </div>

              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-bold">{userName}</h1>
                    <p className="text-muted-foreground">{userEmail}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Globe className="h-4 w-4" />
                        <span>{countries.length} countries</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{cities.length} cities</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>Joined March 2023</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {isOwnProfile ? (
                      <>
                        <Button variant="outline" size="sm">
                          <Edit3 className="h-4 w-4 mr-2" />
                          Edit Profile
                        </Button>
                        <Button variant="outline" size="sm">
                          <Settings className="h-4 w-4 mr-2" />
                          Settings
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleDirectMessage}
                        >
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Message
                        </Button>
                        <Dialog
                          open={isContactDialogOpen}
                          onOpenChange={setIsContactDialogOpen}
                        >
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Share2 className="h-4 w-4 mr-2" />
                              Contact
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-md">
                            <DialogHeader>
                              <DialogTitle>Contact {userName}</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="space-y-3">
                                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                                  <div className="flex items-center gap-3">
                                    <Mail className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm">
                                      {contactInfo.email}
                                    </span>
                                  </div>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() =>
                                      navigator.clipboard.writeText(
                                        contactInfo.email,
                                      )
                                    }
                                  >
                                    <Copy className="h-4 w-4" />
                                  </Button>
                                </div>

                                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                                  <div className="flex items-center gap-3">
                                    <Phone className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm">
                                      {contactInfo.phone}
                                    </span>
                                  </div>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() =>
                                      navigator.clipboard.writeText(
                                        contactInfo.phone,
                                      )
                                    }
                                  >
                                    <Copy className="h-4 w-4" />
                                  </Button>
                                </div>

                                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                                  <div className="flex items-center gap-3">
                                    <Globe className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm">
                                      {contactInfo.social}
                                    </span>
                                  </div>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() =>
                                      navigator.clipboard.writeText(
                                        contactInfo.social,
                                      )
                                    }
                                  >
                                    <Copy className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>

                              <div className="flex gap-2">
                                <Button
                                  onClick={() => handleShareContact("copy")}
                                  className="flex-1"
                                  variant="outline"
                                >
                                  <Copy className="h-4 w-4 mr-2" />
                                  Copy All
                                </Button>
                                <Button
                                  onClick={() => handleShareContact("share")}
                                  className="flex-1"
                                >
                                  <Share2 className="h-4 w-4 mr-2" />
                                  Share
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Travel Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Globe className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{countries.length}</p>
                  <p className="text-sm text-muted-foreground">
                    Countries Visited
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <MapPin className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{cities.length}</p>
                  <p className="text-sm text-muted-foreground">
                    Cities Explored
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Award className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">12</p>
                  <p className="text-sm text-muted-foreground">Travel Badges</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Travel History */}
        <Card className="bg-accent border-4 border-foreground neo-shadow-lg">
          <CardHeader className="text-center border-b-4 border-foreground bg-primary">
            <CardTitle className="flex items-center justify-center gap-4 text-3xl text-primary-foreground font-black uppercase">
              <div className="p-4 bg-secondary border-4 border-foreground neo-shadow">
                <Plane className="h-8 w-8 text-foreground" />
              </div>
              TRAVEL COLLECTION
            </CardTitle>
            <CardDescription className="text-lg font-bold text-primary-foreground uppercase tracking-wide">
              YOUR EPIC JOURNEY ACROSS THE GLOBE
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="countries" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-transparent border-0 p-2 gap-2">
                <TabsTrigger
                  value="countries"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-4 data-[state=active]:border-foreground data-[state=active]:neo-shadow font-black uppercase text-sm bg-transparent border-4 border-transparent hover:border-foreground transition-all"
                >
                  COUNTRIES ({countries.length})
                </TabsTrigger>
                <TabsTrigger
                  value="cities"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-4 data-[state=active]:border-foreground data-[state=active]:neo-shadow font-black uppercase text-sm bg-transparent border-4 border-transparent hover:border-foreground transition-all"
                >
                  CITIES ({cities.length})
                </TabsTrigger>
                <TabsTrigger
                  value="reviews"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-4 data-[state=active]:border-foreground data-[state=active]:neo-shadow font-black uppercase text-sm bg-transparent border-4 border-transparent hover:border-foreground transition-all"
                >
                  REVIEWS ({reviews.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="countries" className="mt-6">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                  {countries.map((country) => {
                    const getCountryStyle = (countryName: string) => {
                      switch (countryName.toLowerCase()) {
                        case "japan":
                          return "bg-destructive";
                        case "france":
                          return "bg-primary";
                        case "thailand":
                          return "bg-warning";
                        case "italy":
                          return "bg-success";
                        default:
                          return "bg-accent";
                      }
                    };

                    const bgColor = getCountryStyle(country.name);

                    return (
                      <div
                        key={country.id}
                        className="group cursor-pointer neo-hover"
                      >
                        <div className="relative">
                          <div
                            className={`w-32 h-32 mx-auto ${bgColor} border-4 border-foreground neo-shadow-lg transition-all duration-300 group-hover:neo-shadow-xl`}
                          >
                            <div className="flex flex-col items-center justify-center h-full text-foreground p-4">
                              <div className="text-3xl mb-2 font-black">
                                {country.flag}
                              </div>
                              <div className="text-sm font-black text-center leading-tight uppercase">
                                {country.name}
                              </div>
                            </div>
                          </div>

                          <div className="text-center mt-4 space-y-2">
                            <Badge
                              variant="outline"
                              className="font-black text-xs"
                            >
                              {formatDate(country.visitDate)}
                            </Badge>
                            {country.rating && (
                              <div className="flex items-center justify-center gap-1">
                                {renderStars(country.rating)}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </TabsContent>

              <TabsContent value="cities" className="mt-6">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                  {cities.map((city) => {
                    const getCityStyle = (cityName: string) => {
                      switch (cityName.toLowerCase()) {
                        case "tokyo":
                          return { bg: "bg-accent", icon: "🏯" };
                        case "paris":
                          return { bg: "bg-secondary", icon: "🗼" };
                        case "bangkok":
                          return { bg: "bg-warning", icon: "🛕" };
                        case "rome":
                          return { bg: "bg-success", icon: "🏛️" };
                        default:
                          return { bg: "bg-muted", icon: "🏙️" };
                      }
                    };

                    const style = getCityStyle(city.name);

                    return (
                      <div
                        key={city.id}
                        className="group cursor-pointer neo-hover"
                      >
                        <div className="relative">
                          <div
                            className={`w-32 h-32 mx-auto ${style.bg} border-4 border-foreground neo-shadow-lg transition-all duration-300 group-hover:neo-shadow-xl`}
                          >
                            <div className="flex flex-col items-center justify-center h-full text-foreground p-4">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-xl font-black">
                                  {city.flag}
                                </span>
                                <span className="text-xl">{style.icon}</span>
                              </div>
                              <div className="text-sm font-black text-center leading-tight uppercase">
                                {city.name}
                              </div>
                            </div>
                          </div>

                          <div className="text-center mt-4 space-y-2">
                            <Badge
                              variant="outline"
                              className="font-black text-xs"
                            >
                              {formatDate(city.visitDate)}
                            </Badge>
                            {city.rating && (
                              <div className="flex items-center justify-center gap-1">
                                {renderStars(city.rating)}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="mt-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-black uppercase text-foreground">
                    MY EPIC TRAVEL REVIEWS
                  </h3>
                  <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-primary text-primary-foreground border-4 border-foreground neo-shadow font-black uppercase">
                        <Plus className="w-4 h-4 mr-2" />
                        ADD REVIEW
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>Add New Review</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="placeName">Place Name</Label>
                          <Input
                            id="placeName"
                            value={newReview.placeName}
                            onChange={(e) =>
                              setNewReview({
                                ...newReview,
                                placeName: e.target.value,
                              })
                            }
                            placeholder="Enter place name"
                          />
                        </div>

                        <div>
                          <Label htmlFor="location">Location</Label>
                          <Input
                            id="location"
                            value={newReview.location}
                            onChange={(e) =>
                              setNewReview({
                                ...newReview,
                                location: e.target.value,
                              })
                            }
                            placeholder="City, Country"
                          />
                        </div>

                        <div>
                          <Label>Place Type</Label>
                          <Select
                            value={newReview.placeType}
                            onValueChange={(value: any) =>
                              setNewReview({ ...newReview, placeType: value })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="restaurant">
                                Restaurant
                              </SelectItem>
                              <SelectItem value="attraction">
                                Attraction
                              </SelectItem>
                              <SelectItem value="hotel">Hotel</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label>Reviewer Type</Label>
                          <Select
                            value={newReview.reviewerType}
                            onValueChange={(value: any) =>
                              setNewReview({
                                ...newReview,
                                reviewerType: value,
                              })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="traveler">Traveler</SelectItem>
                              <SelectItem value="native">Native</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label>Rating</Label>
                          <Select
                            value={newReview.rating.toString()}
                            onValueChange={(value) =>
                              setNewReview({
                                ...newReview,
                                rating: parseInt(value),
                              })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1">1 Star</SelectItem>
                              <SelectItem value="2">2 Stars</SelectItem>
                              <SelectItem value="3">3 Stars</SelectItem>
                              <SelectItem value="4">4 Stars</SelectItem>
                              <SelectItem value="5">5 Stars</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label htmlFor="review">Review</Label>
                          <Textarea
                            id="review"
                            value={newReview.review}
                            onChange={(e) =>
                              setNewReview({
                                ...newReview,
                                review: e.target.value,
                              })
                            }
                            placeholder="Share your experience..."
                            rows={3}
                          />
                        </div>

                        <Button
                          onClick={handleSubmitReview}
                          className="w-full bg-primary text-primary-foreground border-4 border-foreground neo-shadow font-black uppercase"
                        >
                          SUBMIT REVIEW
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {reviews.map((review) => (
                    <Card
                      key={review.id}
                      className="neo-hover border-4 border-foreground neo-shadow bg-background"
                    >
                      <CardHeader className="pb-3 border-b-4 border-foreground bg-secondary">
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-lg font-black uppercase text-foreground">
                              {review.placeName}
                            </CardTitle>
                            <p className="text-sm font-bold text-foreground flex items-center mt-1">
                              <MapPin className="w-3 h-3 mr-1" />
                              {review.location}
                            </p>
                          </div>
                          <Badge
                            variant="outline"
                            className="capitalize font-black border-2 border-foreground"
                          >
                            {review.placeType}
                          </Badge>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center space-x-1">
                            {renderStars(review.rating)}
                          </div>
                          <Badge
                            variant="secondary"
                            className="capitalize font-black border-2 border-foreground flex items-center gap-1"
                          >
                            {getReviewerIcon(review.reviewerType)}
                            {review.reviewerType}
                          </Badge>
                        </div>
                      </CardHeader>

                      <CardContent>
                        <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                          {review.review}
                        </p>
                        <div className="flex justify-between items-center text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <MessageSquare className="w-3 h-3" />
                            Review
                          </span>
                          <span>
                            {new Date(review.date).toLocaleDateString()}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Profile;
