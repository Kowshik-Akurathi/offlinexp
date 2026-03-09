import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { categories } from "@/lib/mock-data";
import { toast } from "sonner";

export default function CreateEventPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [seats, setSeats] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Event created!", { description: "Your event is now live." });
  };

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <div className="container py-8 md:py-12">
        <div className="mx-auto max-w-2xl">
          <h1 className="mb-2 text-3xl font-bold">Create Event</h1>
          <p className="mb-8 text-muted-foreground">Share your knowledge and bring people together</p>

          <form onSubmit={handleSubmit} className="rounded-2xl bg-card p-6 shadow-sm md:p-8">
            <div className="space-y-5">
              <div>
                <Label htmlFor="title">Event Title</Label>
                <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. React Workshop for Beginners" className="mt-1" />
              </div>

              <div>
                <Label htmlFor="desc">Description</Label>
                <Textarea id="desc" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe your event, what attendees will learn..." className="mt-1 min-h-[120px]" />
              </div>

              <div>
                <Label>Category</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <Button
                      key={cat.name}
                      type="button"
                      variant={category === cat.name ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCategory(cat.name)}
                    >
                      {cat.icon} {cat.name}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="date">Date</Label>
                  <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="time">Time</Label>
                  <Input id="time" type="time" value={time} onChange={(e) => setTime(e.target.value)} className="mt-1" />
                </div>
              </div>

              <div>
                <Label htmlFor="location">Location</Label>
                <Input id="location" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Innovation Hub, 123 Main St" className="mt-1" />
              </div>

              <div>
                <Label htmlFor="seats">Number of Seats</Label>
                <Input id="seats" type="number" value={seats} onChange={(e) => setSeats(e.target.value)} placeholder="30" className="mt-1" />
              </div>
            </div>

            <Button type="submit" variant="hero" size="lg" className="mt-8 w-full">
              Publish Event
            </Button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}
