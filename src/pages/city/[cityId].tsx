import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, MapPin, Users, ExternalLink, Calendar } from "lucide-react";
import OpportunitiesList from "@/components/OpportunitiesList";

interface CityPageProps {
  // Props can be added as needed
}

const CityPage: React.FC<CityPageProps> = () => {
  const { cityId } = useParams<{ cityId: string }>();
  const [activeTab, setActiveTab] = useState<string>("events");

  // Mock city data with Luma events - in a real app, this would be fetched based on cityId
  const cityData = {
    id: cityId || "1",
    name: cityId
      ? `${cityId.charAt(0).toUpperCase()}${cityId.slice(1)}`
      : "Paris",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80",
    description:
      "Discover today's events and connect with fellow travelers in real-time.",
    eventAttendees: 328,
    totalEvents: 15,
    todaysEvents: [
      {
        id: "e1",
        title: "Digital Nomad Meetup",
        time: "18:00",
        location: "Le Marais",
        attendees: 45,
        category: "Networking",
        description:
          "Connect with fellow digital nomads and remote workers. Share experiences, tips, and build your network.",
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
        description:
          "Evening walk along the Seine with stunning views of Paris landmarks. Perfect for photography and socializing.",
        imageUrl:
          "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=80",
        lumaUrl: "https://lu.ma/seine-walk",
      },
      {
        id: "e3",
        title: "French Language Exchange",
        time: "20:30",
        location: "Montmartre",
        attendees: 31,
        category: "Learning",
        description:
          "Practice French with locals and other travelers in a relaxed café setting.",
        imageUrl:
          "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400&q=80",
        lumaUrl: "https://lu.ma/french-exchange",
      },
    ],
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-background">
      {/* Hero Banner */}
      <div
        className="relative h-64 md:h-80 w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${cityData.image})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40">
          <div className="container mx-auto h-full flex items-end pb-8 px-4">
            <div className="text-white">
              <h1 className="text-4xl md:text-5xl font-bold">
                {cityData.name}
              </h1>
              <p className="mt-2 text-sm md:text-base max-w-2xl">
                {cityData.description}
              </p>
              <div className="mt-2 flex items-center gap-4">
                <div className="flex items-center">
                  <div className="bg-green-500 rounded-full h-2 w-2 mr-2"></div>
                  <span className="text-sm">
                    {cityData.todaysEvents.length} events happening today
                  </span>
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  <span className="text-sm">
                    {cityData.eventAttendees} total attendees
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="container mx-auto px-4 py-6">
        <Tabs
          defaultValue="timeline"
          value={activeTab}
          onValueChange={setActiveTab}
        >
          <TabsList className="mb-6">
            <TabsTrigger value="timeline">Today's Timeline</TabsTrigger>
            <TabsTrigger value="opportunities">All Opportunities</TabsTrigger>
          </TabsList>

          <TabsContent value="timeline" className="focus:outline-none">
            <EventTimeline
              events={cityData.todaysEvents}
              cityName={cityData.name}
            />
          </TabsContent>

          <TabsContent value="opportunities" className="focus:outline-none">
            <OpportunitiesList cityId={cityData.id} cityName={cityData.name} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

// Event Timeline Component
const EventTimeline = ({
  events,
  cityName,
}: {
  events: any[];
  cityName: string;
}) => {
  const handleJoinEvent = (lumaUrl?: string) => {
    if (lumaUrl) {
      window.open(lumaUrl, "_blank");
    }
  };

  if (events.length === 0) {
    return (
      <Card className="text-center py-12">
        <CardContent>
          <Calendar className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-xl font-semibold mb-2">No Events Today</h3>
          <p className="text-muted-foreground mb-4">
            Check back tomorrow or explore opportunities in other cities.
          </p>
          <Button
            onClick={() =>
              window.open(`https://lu.ma/${cityName.toLowerCase()}`, "_blank")
            }
            className="flex items-center gap-2 mx-auto"
          >
            <ExternalLink className="h-4 w-4" />
            Browse Luma Events
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold">Today's Event Timeline</h3>
        <Button
          onClick={() =>
            window.open(`https://lu.ma/${cityName.toLowerCase()}`, "_blank")
          }
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
        >
          <ExternalLink className="h-4 w-4" />
          View on Luma
        </Button>
      </div>

      <div className="space-y-4">
        {events.map((event, index) => (
          <Card key={event.id} className="overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="text-center min-w-[80px]">
                  <div className="text-2xl font-bold text-primary">
                    {event.time}
                  </div>
                  <Badge variant="outline" className="mt-1">
                    {event.category}
                  </Badge>
                </div>

                <div
                  className="w-20 h-20 bg-cover bg-center rounded-lg border-2 border-border"
                  style={{ backgroundImage: `url(${event.imageUrl})` }}
                />

                <div className="flex-1">
                  <h4 className="text-xl font-semibold mb-2">{event.title}</h4>
                  <p className="text-muted-foreground mb-3">
                    {event.description}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {event.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {event.attendees} attending
                    </div>
                  </div>

                  <Button
                    onClick={() => handleJoinEvent(event.lumaUrl)}
                    className="flex items-center gap-2"
                  >
                    Join Event
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CityPage;
