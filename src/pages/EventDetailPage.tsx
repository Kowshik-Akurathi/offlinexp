import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { events } from "@/lib/mock-data";
import { Calendar, MapPin, Users, Clock, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

export default function EventDetailPage() {
  const { id } = useParams();
  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold">Event not found</h1>
          <Link to="/events"><Button className="mt-4">Back to Events</Button></Link>
        </div>
        <Footer />
      </div>
    );
  }

  const spotsPercent = ((event.seats - event.seatsAvailable) / event.seats) * 100;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="relative h-64 md:h-96 overflow-hidden">
        <img src={event.image} alt={event.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
      </div>

      <div className="container -mt-16 relative z-10 pb-16">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="rounded-2xl bg-card p-6 shadow-lg md:p-8">
              <Link to="/events" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <ArrowLeft className="h-4 w-4" /> Back to events
              </Link>
              <div className="mb-2">
                <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  {event.category}
                </span>
              </div>
              <h1 className="mb-4 text-3xl font-bold md:text-4xl">{event.title}</h1>
              <p className="mb-6 text-muted-foreground leading-relaxed">{event.description}</p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl bg-surface p-4">
                  <Calendar className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Date</p>
                    <p className="font-medium">{event.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-surface p-4">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Time</p>
                    <p className="font-medium">{event.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-surface p-4">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium">{event.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-surface p-4">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Seats</p>
                    <p className="font-medium">{event.seatsAvailable} of {event.seats} available</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="sticky top-20 rounded-2xl bg-card p-6 shadow-lg">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
                  {event.hostAvatar}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Hosted by</p>
                  <p className="font-semibold">{event.host}</p>
                </div>
              </div>

              <div className="mb-4">
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-muted-foreground">Spots filled</span>
                  <span className="font-medium">{event.seats - event.seatsAvailable}/{event.seats}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-secondary">
                  <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${spotsPercent}%` }} />
                </div>
              </div>

              <div className="mb-6 text-center">
                <span className="text-3xl font-bold">{event.price}</span>
                {event.price !== "Free" && <span className="text-muted-foreground"> / person</span>}
              </div>

              <Button
                className="w-full"
                variant="hero"
                size="lg"
                onClick={() => toast.success("You've registered for this event!", { description: `See you at ${event.title}` })}
              >
                Join Event
              </Button>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                {event.seatsAvailable} seats remaining
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
