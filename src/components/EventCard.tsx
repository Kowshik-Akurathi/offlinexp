import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users } from "lucide-react";
import type { Event } from "@/lib/mock-data";

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl border bg-card shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
      <div className="relative aspect-[3/2] overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <span className="rounded-full bg-background/90 px-3 py-1 text-xs font-medium backdrop-blur-sm">
            {event.category}
          </span>
        </div>
        {event.price !== "Free" ? (
          <div className="absolute top-3 right-3">
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
              {event.price}
            </span>
          </div>
        ) : (
          <div className="absolute top-3 right-3">
            <span className="rounded-full bg-success px-3 py-1 text-xs font-bold text-success-foreground">
              Free
            </span>
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="mb-2 text-lg font-semibold leading-tight line-clamp-2">{event.title}</h3>
        <div className="mb-3 space-y-1.5 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 shrink-0" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0" />
            <span className="truncate">{event.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 shrink-0" />
            <span>{event.seatsAvailable} seats left</span>
          </div>
        </div>
        <Link to={`/event/${event.id}`}>
          <Button className="w-full" size="sm">Join Event</Button>
        </Link>
      </div>
    </div>
  );
}
