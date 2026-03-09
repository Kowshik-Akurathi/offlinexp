import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EventCard } from "@/components/EventCard";
import { events, categories } from "@/lib/mock-data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

const cities = ["All Cities", "San Francisco", "New York", "Chicago", "Austin", "Los Angeles"];

export default function EventsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCity, setSelectedCity] = useState("All Cities");

  const filtered = events.filter((e) => {
    const matchSearch = e.title.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === "All" || e.category === selectedCategory;
    const matchCity = selectedCity === "All Cities" || e.city === selectedCity;
    return matchSearch && matchCat && matchCity;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container py-8 md:py-12">
        <h1 className="mb-2 text-3xl font-bold">Explore Events</h1>
        <p className="mb-8 text-muted-foreground">Find your next in-person learning experience</p>

        {/* Search & Filters */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search events..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {["All", ...categories.map((c) => c.name)].map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {cities.map((city) => (
            <Button
              key={city}
              variant={selectedCity === city ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setSelectedCity(city)}
            >
              {city}
            </Button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center text-muted-foreground">
            <p className="text-lg">No events found matching your filters.</p>
            <Button variant="ghost" className="mt-4" onClick={() => { setSearch(""); setSelectedCategory("All"); setSelectedCity("All Cities"); }}>
              Clear filters
            </Button>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
