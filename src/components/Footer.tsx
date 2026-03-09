import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t bg-surface">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-bold text-primary-foreground">OX</span>
              </div>
              <span className="text-lg font-bold">OfflineXP</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Discover real-life learning experiences and build meaningful connections.
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/events" className="hover:text-foreground transition-colors">Browse Events</Link></li>
              <li><Link to="/create-event" className="hover:text-foreground transition-colors">Host an Event</Link></li>
              <li><Link to="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold">Categories</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><span className="hover:text-foreground transition-colors cursor-pointer">Tech</span></li>
              <li><span className="hover:text-foreground transition-colors cursor-pointer">Business</span></li>
              <li><span className="hover:text-foreground transition-colors cursor-pointer">Creative</span></li>
              <li><span className="hover:text-foreground transition-colors cursor-pointer">Networking</span></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><span className="hover:text-foreground transition-colors cursor-pointer">About</span></li>
              <li><span className="hover:text-foreground transition-colors cursor-pointer">Blog</span></li>
              <li><span className="hover:text-foreground transition-colors cursor-pointer">Careers</span></li>
              <li><span className="hover:text-foreground transition-colors cursor-pointer">Contact</span></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} OfflineXP. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
