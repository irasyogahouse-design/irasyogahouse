import { createFileRoute } from "@tanstack/react-router";
import { Compass, Feather, Sprout, ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/components/booking";
import { stats } from "@/data/site";
import pranayama from "@/assets/pranayama.jpg";

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About IRA's yoga house",
  description:
    "The founding ethos, mindful teaching principles, and teacher philosophy behind IRA's yoga house.",
  url: "https://irasyogahouse.vercel.app/about",
  mainEntity: {
    "@type": "YogaStudio",
    name: "IRA's yoga house",
    url: "https://irasyogahouse.vercel.app",
    foundingLocation: "India",
  },
};

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Our Philosophy & Sanctuary — IRA's yoga house" },
      {
        name: "description",
        content:
          "Learn the ethos behind IRA's yoga house. We provide an unhurried, breath-anchored sanctuary with patient guidance and no mirrors or performance pressure.",
      },
      {
        name: "keywords",
        content:
          "about yoga sanctuary, mindful yoga ethos, yoga philosophy, slow living, restorative yoga studio, experienced yoga teachers",
      },
      { property: "og:title", content: "About Our Philosophy & Sanctuary — IRA's yoga house" },
      {
        property: "og:description",
        content:
          "Discover the patient, breath-led approach behind IRA's yoga house for schools, teams, and everyday practitioners.",
      },
      { property: "og:url", content: "https://irasyogahouse.vercel.app/about" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://irasyogahouse.vercel.app/assets/pranayama.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "About Our Philosophy & Sanctuary — IRA's yoga house" },
      {
        name: "twitter:description",
        content:
          "Discover the patient, breath-led approach behind IRA's yoga house for schools, teams, and everyday practitioners.",
      },
      { name: "twitter:image", content: "https://irasyogahouse.vercel.app/assets/pranayama.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://irasyogahouse.vercel.app/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(aboutSchema),
      },
    ],
  }),
  component: About,
});

const approach = [
  {
    icon: Feather,
    title: "Patience Before Depth",
    text: "We never force the body into rigid shapes. Postures are adapted around your comfort and mobility, favoring steady ease over aggressive stretching.",
  },
  {
    icon: Compass,
    title: "Breath as the Living Anchor",
    text: "If breath becomes shallow or strained, the pose has gone too far. Movement stays paired with calm, steady breathing.",
  },
  {
    icon: Sprout,
    title: "No Performance, No Competition",
    text: "No mirrors, no comparison, and no rush to 'level up.' Just a quiet, welcoming space to listen to your body and build a sustainable habit.",
  },
];

function About() {
  const { openBooking } = useBooking();

  return (
    <>
      <PageHero
        eyebrow="Our Story & Vision"
        title="A calm space to pause, breathe, and reset"
        intro="IRA's yoga house was built for busy students, working professionals, and everyday practitioners who want simple, practical yoga without rush or pressure."
      />

      {/* Story Narrative */}
      <section className="container-x grid items-center gap-8 pb-16 sm:gap-12 sm:pb-24 lg:grid-cols-2">
        {/* Clean Edge-to-Edge Story Image (Zero Border Band) */}
        <div className="overflow-hidden rounded-[2rem] shadow-[0_20px_45px_-12px_rgba(35,48,38,0.16)] max-w-lg ring-1 ring-black/[0.06]">
          <img
            src={pranayama}
            alt="Practitioner seated in peaceful meditation at IRA's yoga house"
            loading="lazy"
            width={1024}
            height={1024}
            className="aspect-square w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] hover:scale-102"
          />
        </div>

        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <SectionHeading
            eyebrow="Why We Exist"
            title="Created for real bodies, real stress, and lasting calm"
          />
          <p>
            Long hours at desks, constant screens, and heavy schedules take a toll: tight
            shoulders, restless minds, shallow breathing, and poor sleep.
          </p>
          <p>
            We started <strong className="font-medium text-foreground">IRA&apos;s yoga house</strong>{" "}
            to keep yoga approachable: steady pacing, clear cues, and practices you can actually
            use between classes or meetings.
          </p>
          <p>
            Whether you are stepping onto a mat for the very first time or returning after years
            away, our small-group and on-site sessions give you clear, attentive guidance.
          </p>

          <div className="pt-2">
            <Button
              variant="pill"
              size="xl"
              onClick={() => openBooking()}
              className="group pr-4 pl-6"
            >
              <span>Begin Your Practice With Us</span>
              <span className="grid size-6 place-items-center rounded-full bg-primary-foreground/15 text-primary-foreground transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="size-3" />
              </span>
            </Button>
          </div>
        </div>
      </section>

      {/* Philosophy Pillars */}
      <section className="bg-secondary/60 py-12 sm:py-16 md:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Teaching Philosophy"
            title="How we guide every session"
            center
            intro="Yoga is not about touching your toes. It is about how you feel and breathe along the way."
          />
          <ul className="mt-16 grid gap-6 md:grid-cols-3">
            {approach.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <div className="rounded-[2rem] border border-border/60 bg-card p-8 shadow-xs h-full transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 hover:shadow-soft">
                  <div className="grid size-12 place-items-center rounded-2xl bg-accent text-olive">
                    <Icon className="size-6" aria-hidden />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl text-primary">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Studio Space & Standards */}
      <section className="container-x py-12 sm:py-16 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="The Practice Environment"
              title="A calm setting built for focus"
            />
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Every session is kept simple and distraction-free so you can settle into your
              practice right away:
            </p>
            <ul className="mt-6 grid gap-3.5 text-sm text-foreground/80">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="size-4 text-olive shrink-0 mt-0.5" />
                <span>Quiet, comfortable space suited for seated or floor-based practice</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="size-4 text-olive shrink-0 mt-0.5" />
                <span>No phone interruptions, loud music, or rushed transitions</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="size-4 text-olive shrink-0 mt-0.5" />
                <span>Clean mats and basic props arranged for mat-based sessions</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="size-4 text-olive shrink-0 mt-0.5" />
                <span>A few quiet minutes to settle in before and unwind after each class</span>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-[2rem] border border-border/70 bg-card p-6 shadow-xs text-center flex flex-col justify-center"
              >
                <dd className="font-serif text-3xl sm:text-4xl text-primary">{s.value}</dd>
                <dt className="mt-2 text-xs uppercase tracking-wider text-muted-foreground font-medium">
                  {s.label}
                </dt>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
