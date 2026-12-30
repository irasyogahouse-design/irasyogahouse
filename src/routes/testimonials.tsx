import { createFileRoute, Link } from "@tanstack/react-router";
import { Quote, ArrowRight, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/layout";
import { useBooking } from "@/components/booking";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Student Reflections — IRA's yoga house" },
      {
        name: "description",
        content:
          "Read practitioner and workshop reflections from IRA's yoga house as they are published, or reach out to book a session.",
      },
      {
        name: "keywords",
        content:
          "yoga reviews, student testimonials, yoga house experiences, yoga for stress relief, beginner yoga",
      },
      { property: "og:title", content: "Student Reflections — IRA's yoga house" },
      {
        property: "og:description",
        content:
          "Practitioner reflections from IRA's yoga house. Reach out to share your experience or book an introductory session.",
      },
      { property: "og:url", content: "https://irasyogahouse.vercel.app/testimonials" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://irasyogahouse.vercel.app/assets/hero.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Student Reflections — IRA's yoga house" },
      {
        name: "twitter:description",
        content:
          "Practitioner reflections from IRA's yoga house. Reach out to share your experience or book an introductory session.",
      },
      { name: "twitter:image", content: "https://irasyogahouse.vercel.app/assets/hero.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://irasyogahouse.vercel.app/testimonials" }],
  }),
  component: Testimonials,
});

function Testimonials() {
  const { openBooking } = useBooking();

  return (
    <>
      <PageHero
        eyebrow="Student Reflections"
        title="Stories from our community"
        intro="We publish real reflections from students, schools, and workplace teams as they come in."
      />

      <section className="container-x max-w-4xl pb-32">
        <div className="rounded-[2.75rem] p-2 bg-black/[0.02] ring-1 ring-black/[0.06] shadow-bezel">
          <div className="rounded-[calc(2.75rem-0.5rem)] bg-card p-8 sm:p-14 text-center shadow-soft">
            <div className="mx-auto grid size-16 place-items-center rounded-full bg-accent/60 text-primary ring-1 ring-olive/20 shadow-xs">
              <Quote className="size-8" aria-hidden />
            </div>

            <h2 className="mt-6 font-serif font-semibold text-3xl sm:text-4xl text-primary">
              Reflections Coming Soon
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
              We are gathering verified feedback from our practitioners, partner schools, and
              corporate sessions. If you have attended a class or workshop and would like to share
              your experience, we would love to hear from you.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button
                variant="pill"
                size="xl"
                onClick={() => openBooking()}
                className="group pr-4 pl-7 shadow-soft"
              >
                <span>Begin Your Practice</span>
                <span className="grid size-7 place-items-center rounded-full bg-primary-foreground/15 text-primary-foreground transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="size-3.5" />
                </span>
              </Button>
              <Button asChild variant="pillOutline" size="xl">
                <Link to="/contact">
                  <MessageSquare className="size-4" /> Share Your Feedback
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
