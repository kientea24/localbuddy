import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  MapPin,
  Users,
  Filter,
  Globe,
  Calendar,
  Clock,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import CityCard from "@/components/CityCard";

interface Event {
  id: string;
  title: string;
  time: string;
  location: string;
  attendees: number;
  category: string;
  imageUrl: string;
  lumaUrl?: string;
}

interface City {
  id: string;
  name: string;
  country: string;
  continent: string;
  eventAttendees: number;
  totalEvents: number;
  imageUrl: string;
  isPopular?: boolean;
  todaysEvents: Event[];
}

interface AllEventsProps {
  // Props can be added as needed
}

const AllEvents: React.FC<AllEventsProps> = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedContinent, setSelectedContinent] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("popular");

  // Mock data for all cities with event information from Luma
  const allCities: City[] = [
    {
      id: "1",
      name: "Paris",
      country: "France",
      continent: "Europe",
      eventAttendees: 324,
      totalEvents: 12,
      imageUrl:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
      isPopular: true,
      todaysEvents: [
        {
          id: "e1",
          title: "Digital Nomad Meetup",
          time: "18:00",
          location: "Le Marais",
          attendees: 45,
          category: "Networking",
          imageUrl:
            "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400&q=80",
          lumaUrl: "https://lu.ma/paris-nomads",
        },
        {
          id: "e2",
          title: "Seine River Walk",
          time: "19:30",
          location: "Notre-Dame",
          attendees: 23,
          category: "Social",
          imageUrl:
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=80",
          lumaUrl: "https://lu.ma/seine-walk",
        },
      ],
    },
    {
      id: "2",
      name: "Tokyo",
      country: "Japan",
      continent: "Asia",
      eventAttendees: 298,
      totalEvents: 15,
      imageUrl:
        "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&q=80",
      isPopular: true,
      todaysEvents: [
        {
          id: "e3",
          title: "Shibuya Food Tour",
          time: "17:00",
          location: "Shibuya Crossing",
          attendees: 32,
          category: "Food",
          imageUrl:
            "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=400&q=80",
          lumaUrl: "https://lu.ma/tokyo-food",
        },
        {
          id: "e4",
          title: "Karaoke Night",
          time: "20:00",
          location: "Harajuku",
          attendees: 18,
          category: "Entertainment",
          imageUrl:
            "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=400&q=80",
          lumaUrl: "https://lu.ma/tokyo-karaoke",
        },
      ],
    },
    {
      id: "3",
      name: "New York",
      country: "USA",
      continent: "North America",
      eventAttendees: 456,
      totalEvents: 18,
      imageUrl:
        "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
      isPopular: true,
      todaysEvents: [
        {
          id: "e5",
          title: "Brooklyn Bridge Walk",
          time: "16:00",
          location: "Brooklyn Bridge",
          attendees: 67,
          category: "Sightseeing",
          imageUrl:
            "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&q=80",
          lumaUrl: "https://lu.ma/nyc-bridge",
        },
      ],
    },
    {
      id: "4",
      name: "Barcelona",
      country: "Spain",
      continent: "Europe",
      eventAttendees: 187,
      totalEvents: 9,
      imageUrl:
        "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&q=80",
      isPopular: true,
      todaysEvents: [
        {
          id: "e6",
          title: "Tapas & Wine Tour",
          time: "19:00",
          location: "Gothic Quarter",
          attendees: 28,
          category: "Food",
          imageUrl:
            "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=400&q=80",
          lumaUrl: "https://lu.ma/barcelona-tapas",
        },
      ],
    },
    {
      id: "5",
      name: "Bangkok",
      country: "Thailand",
      continent: "Asia",
      eventAttendees: 173,
      totalEvents: 8,
      imageUrl:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      todaysEvents: [],
    },
    {
      id: "6",
      name: "Rome",
      country: "Italy",
      continent: "Europe",
      eventAttendees: 165,
      totalEvents: 7,
      imageUrl:
        "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80",
      todaysEvents: [],
    },
    {
      id: "7",
      name: "Sydney",
      country: "Australia",
      continent: "Oceania",
      eventAttendees: 154,
      totalEvents: 6,
      imageUrl:
        "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&q=80",
      todaysEvents: [],
    },
    {
      id: "8",
      name: "Dubai",
      country: "UAE",
      continent: "Asia",
      eventAttendees: 189,
      totalEvents: 10,
      imageUrl:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
      todaysEvents: [],
    },
    {
      id: "9",
      name: "London",
      country: "UK",
      continent: "Europe",
      eventAttendees: 312,
      totalEvents: 14,
      imageUrl:
        "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80",
      todaysEvents: [],
    },
    {
      id: "10",
      name: "Rio de Janeiro",
      country: "Brazil",
      continent: "South America",
      eventAttendees: 167,
      totalEvents: 8,
      imageUrl:
        "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800&q=80",
      todaysEvents: [],
    },
    {
      id: "11",
      name: "Cairo",
      country: "Egypt",
      continent: "Africa",
      eventAttendees: 143,
      totalEvents: 5,
      imageUrl:
        "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=800&q=80",
      todaysEvents: [],
    },
    {
      id: "12",
      name: "Mumbai",
      country: "India",
      continent: "Asia",
      eventAttendees: 191,
      totalEvents: 11,
      imageUrl:
        "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&q=80",
      todaysEvents: [],
    },
  ];

  const continents = [
    "Europe",
    "Asia",
    "North America",
    "South America",
    "Africa",
    "Oceania",
  ];

  // Filter and sort cities
  const filteredCities = allCities
    .filter((city) => {
      const matchesSearch =
        city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        city.country.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesContinent =
        selectedContinent === "all" || city.continent === selectedContinent;
      return matchesSearch && matchesContinent;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "popular":
          return b.eventAttendees - a.eventAttendees;
        case "events":
          return b.totalEvents - a.totalEvents;
        case "alphabetical":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

  const popularCities = filteredCities.filter((city) => city.isPopular);
  const otherCities = filteredCities.filter((city) => !city.isPopular);

  const handleViewEvents = (cityId: string) => {
    // Navigate to city events page
    window.location.href = `/city/${cityId}`;
  };

  const handleJoinEvent = (eventId: string, lumaUrl?: string) => {
    if (lumaUrl) {
      window.open(lumaUrl, "_blank");
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-background">
      {/* Header */}
      <div className="bg-primary border-b-4 border-foreground">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-black uppercase text-primary-foreground mb-4">
              FIND EVENTS
            </h1>
            <p className="text-xl font-bold text-primary-foreground uppercase tracking-wide">
              DISCOVER TODAY'S EVENTS & CONNECT WITH TRAVELERS
            </p>
            <div className="mt-4 flex justify-center items-center gap-2 text-primary-foreground">
              <Clock className="h-5 w-5" />
              <span className="font-bold uppercase tracking-wide">
                LIVE EVENT TIMELINE FROM LUMA
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="container mx-auto px-4 py-8">
        <Card className="mb-8 border-4 border-foreground neo-shadow bg-secondary">
          <CardHeader>
            <CardTitle className="text-2xl font-black uppercase text-foreground flex items-center gap-3">
              <Filter className="h-6 w-6" />
              DISCOVER TODAY'S EVENTS
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="SEARCH CITIES OR COUNTRIES..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 font-black uppercase placeholder:font-black"
                />
              </div>

              <Select
                value={selectedContinent}
                onValueChange={setSelectedContinent}
              >
                <SelectTrigger className="font-black uppercase">
                  <SelectValue placeholder="SELECT CONTINENT" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" className="font-black uppercase">
                    ALL CONTINENTS
                  </SelectItem>
                  {continents.map((continent) => (
                    <SelectItem
                      key={continent}
                      value={continent}
                      className="font-black uppercase"
                    >
                      {continent}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="font-black uppercase">
                  <SelectValue placeholder="SORT BY" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular" className="font-black uppercase">
                    MOST ACTIVE
                  </SelectItem>
                  <SelectItem value="events" className="font-black uppercase">
                    MOST EVENTS
                  </SelectItem>
                  <SelectItem
                    value="alphabetical"
                    className="font-black uppercase"
                  >
                    ALPHABETICAL
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-4 border-foreground neo-shadow bg-accent">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary border-4 border-foreground neo-shadow">
                  <Globe className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-3xl font-black text-foreground">
                    {allCities.length}
                  </p>
                  <p className="text-sm font-black uppercase text-foreground">
                    TOTAL CITIES
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-4 border-foreground neo-shadow bg-warning">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary border-4 border-foreground neo-shadow">
                  <Users className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-3xl font-black text-foreground">
                    {allCities.reduce(
                      (sum, city) => sum + city.eventAttendees,
                      0,
                    )}
                  </p>
                  <p className="text-sm font-black uppercase text-foreground">
                    EVENT ATTENDEES
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-4 border-foreground neo-shadow bg-success">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary border-4 border-foreground neo-shadow">
                  <Calendar className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-3xl font-black text-foreground">
                    {allCities.reduce((sum, city) => sum + city.totalEvents, 0)}
                  </p>
                  <p className="text-sm font-black uppercase text-foreground">
                    TOTAL EVENTS
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Popular Cities */}
        {popularCities.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-3xl font-black uppercase text-foreground">
                🔥 HOTTEST EVENT DESTINATIONS
              </h2>
              <Badge
                variant="destructive"
                className="font-black uppercase border-2 border-foreground"
              >
                TRENDING NOW
              </Badge>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {popularCities.map((city) => (
                <CityCard
                  key={city.id}
                  id={city.id}
                  name={city.name}
                  activeUsers={city.eventAttendees}
                  imageUrl={city.imageUrl}
                  onJoinChat={handleViewEvents}
                />
              ))}
            </div>
          </div>
        )}

        {/* Event Timeline */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-black uppercase text-foreground">
              TODAY'S EVENT TIMELINE
            </h2>
            <Badge
              variant="outline"
              className="font-black border-2 border-foreground"
            >
              {filteredCities.reduce(
                (sum, city) => sum + city.todaysEvents.length,
                0,
              )}{" "}
              EVENTS TODAY
            </Badge>
          </div>

          {filteredCities.length === 0 ? (
            <Card className="border-4 border-foreground neo-shadow bg-muted text-center py-12">
              <CardContent>
                <p className="text-xl font-black uppercase text-foreground mb-4">
                  NO EVENTS FOUND
                </p>
                <p className="text-sm font-bold text-muted-foreground uppercase">
                  TRY ADJUSTING YOUR SEARCH OR FILTERS
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-8">
              {filteredCities.map((city) => (
                <EventTimelineCard key={city.id} city={city} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Event Timeline Card Component
const EventTimelineCard = ({ city }: { city: City }) => {
  return (
    <Card className="border-4 border-foreground neo-shadow bg-background">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 bg-cover bg-center rounded-lg border-2 border-foreground"
              style={{ backgroundImage: `url(${city.imageUrl})` }}
            />
            <div>
              <CardTitle className="text-2xl font-black uppercase text-foreground">
                {city.name}, {city.country}
              </CardTitle>
              <p className="text-sm font-bold text-muted-foreground uppercase">
                {city.todaysEvents.length} EVENTS TODAY • {city.eventAttendees}{" "}
                TOTAL ATTENDEES
              </p>
            </div>
          </div>
          <Button
            onClick={() => (window.location.href = `/city/${city.id}`)}
            className="font-black uppercase"
          >
            VIEW ALL
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {city.todaysEvents.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p className="font-bold uppercase">NO EVENTS TODAY</p>
          </div>
        ) : (
          <div className="space-y-4">
            {city.todaysEvents.map((event) => (
              <div
                key={event.id}
                className="flex items-center gap-4 p-4 bg-secondary border-2 border-foreground neo-shadow"
              >
                <div className="text-center min-w-[60px]">
                  <div className="text-lg font-black text-primary">
                    {event.time}
                  </div>
                  <Badge
                    variant="outline"
                    className="text-xs font-bold border-foreground"
                  >
                    {event.category}
                  </Badge>
                </div>
                <div
                  className="w-12 h-12 bg-cover bg-center rounded border-2 border-foreground"
                  style={{ backgroundImage: `url(${event.imageUrl})` }}
                />
                <div className="flex-1">
                  <h4 className="font-black text-foreground">{event.title}</h4>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {event.location}
                  </p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {event.attendees} attending
                  </p>
                </div>
                <Button
                  onClick={() => handleJoinEvent(event.id, event.lumaUrl)}
                  size="sm"
                  className="font-black uppercase flex items-center gap-2"
                >
                  JOIN
                  <ExternalLink className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AllEvents;
