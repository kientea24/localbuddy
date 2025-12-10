import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { MapPin, Star, Plus, User, Plane, Home } from "lucide-react";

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

const MapPage = () => {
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
      reviewerName: "Sarah M.",
    },
    {
      id: "2",
      placeName: "Central Park",
      placeType: "attraction",
      reviewerType: "native",
      rating: 4,
      review:
        "Great place for morning jogs and weekend picnics. Can get crowded during summer but still worth it.",
      location: "New York, USA",
      date: "2024-01-10",
      reviewerName: "Mike R.",
    },
    {
      id: "3",
      placeName: "Ramen Ichiran",
      placeType: "restaurant",
      reviewerType: "traveler",
      rating: 5,
      review:
        "Best ramen I've had during my business trip. The tonkotsu broth is incredible!",
      location: "Tokyo, Japan",
      date: "2024-01-08",
      reviewerName: "David L.",
    },
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    placeName: "",
    placeType: "restaurant" as const,
    reviewerType: "traveler" as const,
    rating: 5,
    review: "",
    location: "",
    reviewerName: "",
  });

  const handleSubmitReview = () => {
    const review: Review = {
      id: Date.now().toString(),
      ...newReview,
      date: new Date().toISOString().split("T")[0],
    };

    setReviews([review, ...reviews]);
    setNewReview({
      placeName: "",
      placeType: "restaurant",
      reviewerType: "traveler",
      rating: 5,
      review: "",
      location: "",
      reviewerName: "",
    });
    setIsDialogOpen(false);
  };

  const getReviewerIcon = (type: string) => {
    switch (type) {
      case "traveler":
        return <Plane className="w-4 h-4" />;
      case "native":
        return <Home className="w-4 h-4" />;
      default:
        return <User className="w-4 h-4" />;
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
        className={`w-4 h-4 ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
      />
    ));
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-background p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Travel Reviews Map
            </h1>
            <p className="text-gray-600">
              Discover and share reviews of restaurants and places around the
              world
            </p>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-rose-500 hover:bg-rose-600 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Add Review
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
                      setNewReview({ ...newReview, placeName: e.target.value })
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
                      setNewReview({ ...newReview, location: e.target.value })
                    }
                    placeholder="City, Country"
                  />
                </div>

                <div>
                  <Label htmlFor="reviewerName">Your Name</Label>
                  <Input
                    id="reviewerName"
                    value={newReview.reviewerName}
                    onChange={(e) =>
                      setNewReview({
                        ...newReview,
                        reviewerName: e.target.value,
                      })
                    }
                    placeholder="Enter your name"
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
                      <SelectItem value="restaurant">Restaurant</SelectItem>
                      <SelectItem value="attraction">Attraction</SelectItem>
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
                      setNewReview({ ...newReview, reviewerType: value })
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
                      setNewReview({ ...newReview, rating: parseInt(value) })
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
                      setNewReview({ ...newReview, review: e.target.value })
                    }
                    placeholder="Share your experience..."
                    rows={3}
                  />
                </div>

                <Button
                  onClick={handleSubmitReview}
                  className="w-full bg-rose-500 hover:bg-rose-600"
                >
                  Submit Review
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Map Placeholder */}
        <Card className="mb-8">
          <CardContent className="p-0">
            <div className="h-96 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 text-lg">
                  Interactive Map Coming Soon
                </p>
                <p className="text-gray-500 text-sm">
                  Reviews will be displayed as pins on the map
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reviews List */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Recent Reviews
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <Card
                key={review.id}
                className="hover:shadow-lg transition-shadow"
              >
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">
                        {review.placeName}
                      </CardTitle>
                      <p className="text-sm text-gray-600 flex items-center mt-1">
                        <MapPin className="w-3 h-3 mr-1" />
                        {review.location}
                      </p>
                    </div>
                    <Badge variant="secondary" className="capitalize">
                      {review.placeType}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center space-x-1">
                      {renderStars(review.rating)}
                    </div>
                    <Badge
                      className={`capitalize ${getReviewerBadgeColor(review.reviewerType)}`}
                    >
                      <span className="mr-1">
                        {getReviewerIcon(review.reviewerType)}
                      </span>
                      {review.reviewerType}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="text-gray-700 text-sm mb-3">{review.review}</p>
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>By {review.reviewerName}</span>
                    <span>{new Date(review.date).toLocaleDateString()}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapPage;
