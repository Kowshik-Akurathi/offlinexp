import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EventCard } from "@/components/EventCard";
import { events } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { User, Calendar, Plus } from "lucide-react";

export default function DashboardPage() {
  const upcomingEvents = events.slice(0, 2);
  const joinedEvents = events.slice(2, 5);

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <div className="container py-8 md:py-12">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">Manage your events and profile</p>
          </div>
          <Link to="/create-event">
            <Button variant="hero">
              <Plus className="mr-2 h-4 w-4" /> Create Event
            </Button>
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="rounded-2xl bg-card p-6 shadow-sm">
              <div className="mb-4 flex flex-col items-center text-center">
                <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                  <User className="h-10 w-10 text-primary" />
                </div>
                <h2 className="text-xl font-bold">Alex Thompson</h2>
                <p className="text-sm text-muted-foreground">alex@example.com</p>
              </div>
              <div className="space-y-3 border-t pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Events Joined</span>
                  <span className="font-semibold">5</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Events Hosted</span>
                  <span className="font-semibold">2</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Member Since</span>
                  <span className="font-semibold">Jan 2026</span>
                </div>
              </div>
              <Button variant="outline" className="mt-4 w-full" size="sm">Edit Profile</Button>
            </div>
          </div>

          {/* Events */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-bold">Upcoming Events</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {upcomingEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-4 text-xl font-bold">Events You've Joined</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {joinedEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
