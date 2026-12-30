import Link from "next/link";

const featuredEvents = [
  {
    slug: "nextjs-workshop",
    title: "Next.js 16 & App Router Deep Dive",
    date: "Jan 18, 2027",
    location: "Dhaka / Online",
    tag: "Workshop",
  },
  {
    slug: "ai-frontend-lab",
    title: "AI-Powered Frontend Build Session",
    date: "Jan 25, 2027",
    location: "Online",
    tag: "Live Lab",
  },
  {
    slug: "fullstack-hackathon",
    title: "Weekend Full-Stack Sprint",
    date: "Feb 02, 2027",
    location: "Dhaka",
    tag: "Hackathon",
  },
];

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section
        id="home"
        className="flex flex-col items-center justify-center py-20 text-center"
      >
        <h1>
          Build Faster. <br /> Ship Smarter.
        </h1>

        <p className="subheading max-w-2xl">
          Discover developer events, hands-on workshops, and community sprints.
          Track what matters and reserve your spot in seconds.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
          {/* Hook this button up to PostHog capture later */}
          <div id="explore-btn">
            <a href="#events">Explore Events</a>
          </div>

          <Link
            href="/signup"
            className="rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-black transition hover:opacity-90"
          >
            Sign Up
          </Link>
        </div>
      </section>

      {/* Featured Events Section */}
      <section id="events" className="mt-16 flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <h3>Upcoming Events</h3>
          <span className="pill">{featuredEvents.length} live</span>
        </div>

        <div className="events">
          {featuredEvents.map((event) => (
            <article key={event.slug} id="event-card" className="glass p-5">
              <div className="flex items-center justify-between">
                <span className="pill">{event.tag}</span>
                <p>{event.date}</p>
              </div>

              <h4 className="title mt-2">{event.title}</h4>
              <p>{event.location}</p>

              <Link
                href={`/signup?event=${event.slug}`}
                className="mt-4 inline-flex w-fit items-center text-sm font-medium text-primary hover:underline"
              >
                Reserve spot →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}