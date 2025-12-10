import React from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Users, ArrowRight } from "lucide-react";

import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardFooter } from "./ui/card";
import CityCard from "./CityCard";

const Home = () => {
  // Mock data for popular cities
  const popularCities = [
    {
      id: "1",
      name: "Paris",
      activeUsers: 124,
      imageUrl:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
    },
    {
      id: "2",
      name: "Tokyo",
      activeUsers: 98,
      imageUrl:
        "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&q=80",
    },
    {
      id: "3",
      name: "New York",
      activeUsers: 156,
      imageUrl:
        "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
    },
    {
      id: "4",
      name: "Barcelona",
      activeUsers: 87,
      imageUrl:
        "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&q=80",
    },
  ];

  // Mock data for trending opportunities
  const trendingOpportunities = [
    {
      id: "1",
      title: "Paris Food Festival",
      type: "Event",
      date: "June 15-18, 2023",
      city: "Paris",
      imageUrl:
        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
    },
    {
      id: "2",
      title: "Tokyo Night Tour",
      type: "Tour",
      date: "Daily, 8PM-11PM",
      city: "Tokyo",
      imageUrl:
        "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=800&q=80",
    },
    {
      id: "3",
      title: "Brooklyn Art Walk",
      type: "Event",
      date: "Weekends, May-August",
      city: "New York",
      imageUrl:
        "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=800&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Experience a More Immersive Adventure Outside Your Comfort Zone
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Experience what the locals experience. Discover authentic events,
            connect with communities, and immerse yourself in the true culture
            of each destination.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg">
              <Link to="/cities">Explore Cities</Link>
            </Button>
            <Button size="lg" variant="outline">
              <Link to="/opportunities">View Opportunities</Link>
            </Button>
            <Button size="lg" variant="secondary">
              <Link to="/reviews-map">Browse Reviews</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Popular Cities Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Popular Cities</h2>
            <Link
              to="/cities"
              className="flex items-center text-primary hover:underline"
            >
              View all cities <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularCities.map((city) => (
              <CityCard
                key={city.id}
                id={city.id}
                name={city.name}
                activeUsers={city.activeUsers}
                imageUrl={city.imageUrl}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Opportunities Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Trending Opportunities</h2>
            <Link
              to="/opportunities"
              className="flex items-center text-primary hover:underline"
            >
              View all opportunities <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trendingOpportunities.map((opportunity) => (
              <Card key={opportunity.id} className="overflow-hidden">
                <div className="relative h-48 w-full">
                  <img
                    src={opportunity.imageUrl}
                    alt={opportunity.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold">
                      {opportunity.title}
                    </h3>
                    <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                      {opportunity.type}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {opportunity.date}
                  </p>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 text-muted-foreground mr-1" />
                    <span className="text-sm">{opportunity.city}</span>
                  </div>
                </CardContent>
                <CardFooter className="border-t pt-4">
                  <Button variant="outline" size="sm" className="w-full">
                    View Details
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Join Community Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Join Our Travel Community Today
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Connect with travelers, share experiences, and discover new
            opportunities around the world.
          </p>
          <Button size="lg" variant="secondary">
            Sign Up Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between">
            <div className="mb-8 md:mb-0">
              <div className="flex items-center space-x-2 mb-4">
                <MapPin className="h-6 w-6 text-primary" />
                <h2 className="text-xl font-bold">TravelChat</h2>
              </div>
              <p className="text-muted-foreground max-w-md">
                Connect with travelers worldwide through city-specific chat
                rooms and discover exciting opportunities.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-semibold mb-4">Navigation</h3>
                <ul className="space-y-2">
                  <li>
                    <Link
                      to="/"
                      className="text-muted-foreground hover:text-foreground"
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/cities"
                      className="text-muted-foreground hover:text-foreground"
                    >
                      Cities
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/opportunities"
                      className="text-muted-foreground hover:text-foreground"
                    >
                      Opportunities
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/reviews-map"
                      className="text-muted-foreground hover:text-foreground"
                    >
                      Reviews Map
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/qanda"
                      className="text-muted-foreground hover:text-foreground"
                    >
                      Q&A
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/profile"
                      className="text-muted-foreground hover:text-foreground"
                    >
                      Profile
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Popular Cities</h3>
                <ul className="space-y-2">
                  {popularCities.slice(0, 4).map((city) => (
                    <li key={city.id}>
                      <Link
                        to={`/city/${city.id}`}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        {city.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Contact</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>support@travelchat.com</li>
                  <li>+1 (555) 123-4567</li>
                  <li>123 Travel Street</li>
                  <li>New York, NY 10001</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground">
            <p>
              &copy; {new Date().getFullYear()} TravelChat. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
