import React from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users } from "lucide-react";

interface CityCardProps {
  id: string;
  name: string;
  imageUrl: string;
  activeUsers: number;
  onJoinChat?: (id: string) => void;
}

const CityCard = ({
  id = "1",
  name = "Paris",
  imageUrl = "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80",
  activeUsers = 24,
  onJoinChat = () => {},
}: CityCardProps) => {
  return (
    <Card className="w-[350px] h-[320px] overflow-hidden bg-background border-4 border-foreground neo-shadow neo-hover">
      <div
        className="h-[180px] w-full bg-cover bg-center border-b-4 border-foreground"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />
      <CardContent className="p-4 flex-1">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-black uppercase">{name}</h3>
          <Badge
            variant="secondary"
            className="flex items-center gap-1 font-black border-2 border-foreground"
          >
            <Users size={14} />
            <span>{activeUsers}</span>
          </Badge>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-2 pb-6">
        <Button
          className="w-full font-black uppercase"
          onClick={() => onJoinChat(id)}
        >
          VIEW EVENTS
        </Button>
      </CardFooter>
    </Card>
  );
};

export default CityCard;
