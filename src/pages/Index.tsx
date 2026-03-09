import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EventCard } from "@/components/EventCard";
import { events, categories } from "@/lib/mock-data";
import { Search, Users, CalendarCheck, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-event.jpg";

const howItWorks = [
  { icon: Search, title: "Discover", desc: "Browse curated events near you across multiple categories." },
  { icon: CalendarCheck, title: "Register", desc: "Sign up with one click and save your spot instantly." },
  { icon: Users, title: "Connect", desc: "Show up, learn, and build meaningful relationships." },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="People networking at an event" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 to-foreground/40" />
        </div>
        <div className="container relative py-24 md:py-36">
          <div className="max-w-2xl">
            <h1 className="mb-4 text-4xl font-extrabold leading-tight text-primary-foreground md:text-6xl animate-fade-in">
              Real Connections.<br />Real Growth.
            </h1>
            <p className="mb-8 text-lg text-primary-foreground/80 md:text-xl animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Discover curated workshops, meetups, and skill-sharing sessions happening near you. Step offline and start learning.
            </p>
            <div className="flex flex-wrap gap-3 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <Link to="/events">
                <Button variant="hero" size="lg">
                  <Sparkles className="mr-2 h-5 w-5" /> Explore Events
                </Button>
              </Link>
              <Link to="/create-event">
                <Button variant="outline" size="lg" className="border-primary-foreground/30 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground">
                  Host an Event
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="mb-10 text-center">
            <h2 className="mb-2 text-3xl font-bold">Browse by Category</h2>
            <p className="text-muted-foreground">Find events that match your interests</p>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {categories.map((cat) => (
              <Link to={`/events?category=${cat.name}`} key={cat.name}>
                <div className={`flex flex-col items-center gap-3 rounded-2xl border p-6 text-center transition-all hover:shadow-md hover:-translate-y-1 ${cat.color}`}>
                  <span className="text-4xl">{cat.icon}</span>
                  <span className="font-semibold">{cat.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="bg-surface py-16 md:py-24">
        <div className="container">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="mb-2 text-3xl font-bold">Featured Events</h2>
              <p className="text-muted-foreground">Hand-picked experiences you don't want to miss</p>
            </div>
            <Link to="/events" className="hidden md:block">
              <Button variant="ghost">View all →</Button>
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.slice(0, 3).map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link to="/events">
              <Button variant="outline">View all events</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-2 text-3xl font-bold">How It Works</h2>
            <p className="text-muted-foreground">Three simple steps to your next experience</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {howItWorks.map((step, i) => (
              <div key={step.title} className="text-center animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">{step.title}</h3>
                <p className="text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16 md:py-20">
        <div className="container text-center">
          <h2 className="mb-4 text-3xl font-bold text-primary-foreground md:text-4xl">
            Ready to step offline?
          </h2>
          <p className="mb-8 text-lg text-primary-foreground/80">
            Join thousands of learners and hosts creating real-world experiences.
          </p>
          <Link to="/auth?mode=signup">
            <Button variant="warm" size="lg" className="text-base font-semibold">
              Get Started — It's Free
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
