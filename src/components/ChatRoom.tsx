import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  MapPin,
  Users,
  ExternalLink,
  Calendar,
  Filter,
} from "lucide-react";

interface Event {
  id: string;
  title: string;
  time: string;
  location: string;
  attendees: number;
  category: string;
  description: string;
  imageUrl: string;
  lumaUrl?: string;
}

interface ChatRoomProps {
  cityId?: string;
  cityName?: string;
  messages?: any[];
}

const ChatRoom = ({ cityId = "1", cityName = "Tokyo" }: ChatRoomProps) => {
  // Mock event data for the city
  const [todaysEvents] = useState<Event[]>([
    {
      id: "e1",
      title: "Digital Nomad Meetup",
      time: "18:00",
      location: "Shibuya Crossing",
      attendees: 45,
      category: "Networking",
      description:
        "Connect with fellow digital nomads and remote workers. Share experiences, tips, and build your network.",
      imageUrl:
        "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400&q=80",
      lumaUrl: "https://lu.ma/tokyo-nomads",
    },
    {
      id: "e2",
      title: "Shibuya Food Tour",
      time: "19:30",
      location: "Shibuya District",
      attendees: 32,
      category: "Food",
      description:
        "Explore the best local food spots in Shibuya with fellow travelers and food enthusiasts.",
      imageUrl:
        "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=400&q=80",
      lumaUrl: "https://lu.ma/tokyo-food",
    },
    {
      id: "e3",
      title: "Karaoke Night",
      time: "20:30",
      location: "Harajuku",
      attendees: 28,
      category: "Entertainment",
      description:
        "Join us for a fun karaoke night in one of Tokyo's most vibrant districts.",
      imageUrl:
        "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=400&q=80",
      lumaUrl: "https://lu.ma/tokyo-karaoke",
    },
  ]);

  const handleJoinEvent = (lumaUrl?: string) => {
    if (lumaUrl) {
      window.open(lumaUrl, "_blank");
    }
  };

  const handleViewAllEvents = () => {
    window.open(`https://lu.ma/${cityName.toLowerCase()}`, "_blank");
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-background">
      {/* Header */}
      <div className="bg-primary border-b-4 border-foreground">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-black uppercase text-primary-foreground mb-2">
              {cityName} EVENTS
            </h1>
            <p className="text-lg font-bold text-primary-foreground uppercase tracking-wide">
              TODAY'S EVENT TIMELINE
            </p>
            <div className="mt-3 flex justify-center items-center gap-2 text-primary-foreground">
              <Clock className="h-5 w-5" />
              <span className="font-bold uppercase tracking-wide">
                LIVE FROM LUMA
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Card */}
        <Card className="mb-8 border-4 border-foreground neo-shadow bg-secondary">
          <CardHeader>
            <CardTitle className="text-2xl font-black uppercase text-foreground flex items-center gap-3">
              <Filter className="h-6 w-6" />
              EVENT OVERVIEW
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-3xl font-black text-primary">
                  {todaysEvents.length}
                </div>
                <div className="text-sm font-black uppercase text-foreground">
                  EVENTS TODAY
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black text-warning">
                  {todaysEvents.reduce(
                    (sum, event) => sum + event.attendees,
                    0,
                  )}
                </div>
                <div className="text-sm font-black uppercase text-foreground">
                  TOTAL ATTENDEES
                </div>
              </div>
              <div className="text-center">
                <Button
                  onClick={handleViewAllEvents}
                  className="font-black uppercase flex items-center gap-2"
                >
                  VIEW ALL ON LUMA
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Event Timeline */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-black uppercase text-foreground">
              TODAY'S TIMELINE
            </h2>
            <Badge
              variant="outline"
              className="font-black border-2 border-foreground"
            >
              {todaysEvents.length} EVENTS
            </Badge>
          </div>

          {todaysEvents.length === 0 ? (
            <Card className="border-4 border-foreground neo-shadow bg-muted text-center py-12">
              <CardContent>
                <Calendar className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-xl font-black uppercase text-foreground mb-4">
                  NO EVENTS TODAY
                </p>
                <p className="text-sm font-bold text-muted-foreground uppercase">
                  CHECK BACK TOMORROW OR EXPLORE OTHER CITIES
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {todaysEvents.map((event) => (
                <Card
                  key={event.id}
                  className="border-4 border-foreground neo-shadow bg-background"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="text-center min-w-[80px]">
                        <div className="text-2xl font-black text-primary">
                          {event.time}
                        </div>
                        <Badge
                          variant="outline"
                          className="mt-1 font-bold border-foreground"
                        >
                          {event.category}
                        </Badge>
                      </div>

                      <div
                        className="w-20 h-20 bg-cover bg-center rounded-lg border-2 border-foreground"
                        style={{ backgroundImage: `url(${event.imageUrl})` }}
                      />

                      <div className="flex-1">
                        <h4 className="text-xl font-black text-foreground mb-2">
                          {event.title}
                        </h4>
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
                          className="font-black uppercase flex items-center gap-2"
                        >
                          JOIN EVENT
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatRoom;
