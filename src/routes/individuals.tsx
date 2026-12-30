import { createFileRoute } from "@tanstack/react-router";
import {
  User,
  ArrowRight,
  CheckCircle2,
  Clock,
  HeartHandshake,
  ShieldCheck,
  Compass,
  Feather,
  Calendar,
  Smile,
  Activity,
  Layers,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero, SectionHeading } from "@/components/layout";
import { useBooking } from "@/components/booking";
import { packages } from "@/data/site";
import personalHero from "@/assets/personal.jpg";

export const Route = createFileRoute("/individuals")({
  head: () => ({
    meta: [
      {
        title: "Personalized Yoga for Individuals & Private Guidance — IRA's yoga house",
      },
      {
        name: "description",
        content:
          "Dedicated 1-on-1 yoga instruction, beginner-friendly foundations, and restorative practice shaped around your body, lifestyle, and goals in Pune & online.",
      },
      {
        name: "keywords",
        content:
          "personal yoga trainer pune, 1-on-1 yoga guidance, private yoga classes, beginner yoga pune, restorative yoga for back pain, customized yoga sessions",
      },
      {
        property: "og:title",
        content: "Personalized Yoga for Individuals — IRA's yoga house",
      },
      {
        property: "og:description",
        content:
          "Unhurried breath and mindful movement for real everyday strength. Dedicated 1-on-1 guidance and beginner small batches with no pressure.",
      },
      { property: "og:url", content: "https://irasyogahouse.vercel.app/individuals" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://irasyogahouse.vercel.app/assets/personal.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://irasyogahouse.vercel.app/individuals" }],
  }),
  component: IndividualsPage,
});

const individualPrograms = [
  {
    id: "personal-one-on-one",
    title: "Personalized 1-on-1 Guidance",
    badge: "Most Tailored",
    timing: "By Appointment • 60 MIN",
    description:
      "Dedicated one-to-one coaching built around your body, posture habits, and personal goals. Ideal for targeted alignment, building a steady routine, or practicing with focused attention.",
    deliverables: [
      "Individual posture and mobility check-in",
      "Custom sequences adapted to your comfort and range of motion",
      "Attentive 1-on-1 cues and practical modifications",
      "Simple daily home practice and breathing routine",
    ],
  },
  {
    id: "beginner-foundations",
    title: "Beginner Foundations Series",
    badge: "First-Timers",
    timing: "Small Batches • 60 MIN",
    description:
      "A welcoming, unhurried environment for newcomers and those returning after a break. We break down fundamental postures, breathing cues, and safe alignment so you build confidence at your own pace.",
    deliverables: [
      "Small batches where questions are always welcome",
      "Essential foundation postures taught step by step",
      "Optional prop support when helpful for comfort",
      "Gradual focus on mobility, balance, and steadiness",
    ],
  },
  {
    id: "restorative-breath",
    title: "Restorative Breath & Deep Sleep",
    badge: "Stress & Sleep",
    timing: "Weekly Batches • 45 MIN",
    description:
      "A calm evening session designed to help you slow down after a busy day. Slow breathing is paired with 20 minutes of guided Yoga Nidra to release tension and prepare the body for restful sleep.",
    deliverables: [
      "Simple breathing practices to quiet racing thoughts",
      "Gentle Anulom Vilom and Bhramari to encourage steady relaxation",
      "Helpful for evening restlessness and tired minds",
      "Comfortable seated or lying-down guided relaxation",
    ],
  },
  {
    id: "mindful-asana",
    title: "Classical Mindful Asana (Hatha & Ashtanga)",
    badge: "Strength & Balance",
    timing: "Morning & Evening • 60–75 MIN",
    description:
      "Classical postures held with steady breath and attentive alignment. We prioritize joint comfort and functional mobility over extreme flexibility, building calm strength for everyday life.",
    deliverables: [
      "Steady postures that build strength and balance",
      "Breath-to-movement rhythm that settles the mind",
      "Gentle stretches for tight hips and lower back",
      "Paced sequencing that respects your daily energy",
    ],
  },
];

const pillarsOfPractice = [
  {
    icon: Smile,
    title: "No Comparison, No Mirrors",
    desc: "A comfortable setting where your practice stays your own. No competitive energy — just honest attention to your breath and body.",
  },
  {
    icon: Compass,
    title: "Body-First Adjustments",
    desc: "Every body moves differently. Our teachers offer practical variations suited to your comfort and mobility.",
  },
  {
    icon: Feather,
    title: "Mats & Props Ready",
    desc: "Clean mats and basic props are arranged for on-site mat sessions so you can arrive light.",
  },
  {
    icon: Activity,
    title: "Flexible Practice Modality",
    desc: "Choose between in-studio sessions in Pune or live interactive online classes from home.",
  },
];

export function IndividualsPage() {
  const { openBooking } = useBooking();

  return (
    <>
      <PageHero
        eyebrow="For Individuals & Private Guidance"
        title="Personalized Yoga for Real Bodies & Lasting Calm"
        intro="Dedicated 1-on-1 private attention and beginner-friendly small batches shaped around your body, health objectives, and daily routine. No performance pressure, no mirrors — just patient, breath-anchored guidance."
        image={personalHero}
        imageAlt="Attentive yoga instructor providing gentle personalized alignment adjustments to a student in a tranquil studio"
        quote="Unhurried breath and mindful movement for real everyday strength."
        quoteAuthor="Personalized Practice Pathway"
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="pill"
            size="xl"
            onClick={() => openBooking("personal")}
            className="bg-[#183820] text-[#FFF8EC] hover:bg-[#102A1B]"
          >
            <User className="size-4" />
            <span>Book Personal Session</span>
            <ArrowRight className="size-4 ml-1" />
          </Button>

          <Button asChild variant="pillOutline" size="xl">
            <a href="#programs">
              <span>View Individual Programs</span>
              <ArrowRight className="size-4 ml-1" />
            </a>
          </Button>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-medium text-[#142F1C]">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="size-3.5 text-[#285732]" />
            100% Customized Routine
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="size-3.5 text-[#285732]" />
            All Props &amp; Mats Provided
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="size-3.5 text-[#285732]" />
            Flexible Timings (Studio &amp; Online)
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="size-3.5 text-[#285732]" />
            Beginner Friendly
          </span>
        </div>
      </PageHero>

      {/* Sanctuary Pillars */}
      <section className="border-b border-[#B69A58]/30 bg-[#F5EBDD]/40 py-12 sm:py-16">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillarsOfPractice.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#B69A58]/30 bg-[#FFFDF9] p-6 shadow-xs"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-[#183820] text-[#FFF8EC] shadow-xs">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 font-['Cormorant_Garamond',Georgia,serif] text-xl font-bold text-[#142F1C]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4E5C48]">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Individual Programs Section */}
      <section id="programs" className="container-x scroll-mt-24 py-14 sm:py-20 md:py-24">
        <div className="max-w-2xl">
          <SectionHeading
            eyebrow="Curated Pathways"
            title="Individual programs built around your body and schedule"
            intro="Whether you are completely new to yoga, recovering from chronic postural strain, or looking for dedicated 1-on-1 biomechanical coaching."
          />
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {individualPrograms.map((prog) => (
            <div
              key={prog.id}
              className="group relative flex flex-col justify-between rounded-3xl border border-[#B69A58]/40 bg-[#FFFDF9] p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#183820] hover:shadow-soft"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full bg-[#183820]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#183820]">
                    {prog.badge}
                  </span>
                  <span className="text-xs font-medium text-[#777B50] flex items-center gap-1">
                    <Clock className="size-3.5" />
                    {prog.timing}
                  </span>
                </div>

                <h3 className="mt-4 font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#142F1C]">
                  {prog.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4E5C48]">{prog.description}</p>

                <div className="mt-6 border-t border-[#B69A58]/20 pt-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#183820]">
                    What You Experience &amp; Receive:
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {prog.deliverables.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs text-[#2D3A29] leading-relaxed"
                      >
                        <CheckCircle2 className="size-4 shrink-0 text-[#285732] mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 border-t border-[#B69A58]/20 pt-6">
                <Button
                  variant="pill"
                  size="default"
                  onClick={() => openBooking("personal")}
                  className="w-full justify-center bg-[#183820] text-[#FFF8EC] hover:bg-[#102A1B]"
                >
                  <User className="size-4 mr-1.5" />
                  <span>Inquire for {prog.title.split(" ")[0]} Guidance</span>
                  <ArrowRight className="size-4 ml-1" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Formats & Membership Packages */}
      <section className="bg-[#FAF6EF] py-14 sm:py-20 border-y border-[#B69A58]/30">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#777B50]">
              Flexible Studio Access
            </span>
            <h2 className="mt-1 font-['Cormorant_Garamond',Georgia,serif] text-3xl sm:text-4xl font-bold text-[#142F1C]">
              Membership &amp; Session Passes
            </h2>
            <p className="mt-2 text-sm text-[#4E5C48]">
              Flexible options that fit your schedule, with mats and basic props ready for on-site
              sessions.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`relative flex flex-col justify-between rounded-3xl p-7 transition-all duration-300 ${
                  pkg.featured
                    ? "border-2 border-[#183820] bg-[#FFFDF9] shadow-soft"
                    : "border border-[#B69A58]/40 bg-[#FFFDF9]/80 shadow-xs"
                }`}
              >
                <div>
                  {pkg.featured && (
                    <span className="absolute -top-3 left-7 rounded-full bg-[#183820] px-3 py-0.5 text-[11px] font-semibold text-[#FFF8EC]">
                      Most Popular Pass
                    </span>
                  )}
                  <span className="text-xs font-medium uppercase tracking-wider text-[#777B50]">
                    {pkg.note}
                  </span>
                  <h3 className="mt-1 font-['Cormorant_Garamond',Georgia,serif] text-2xl font-bold text-[#142F1C]">
                    {pkg.name}
                  </h3>

                  <ul className="mt-6 space-y-2.5">
                    {pkg.perks.map((perk, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-[#2D3A29]">
                        <CheckCircle2 className="size-3.5 text-[#285732]" />
                        <span>{perk}</span>
                      </li>
                    ))}
                    <li className="flex items-center gap-2 text-xs text-[#2D3A29]">
                      <CheckCircle2 className="size-3.5 text-[#285732]" />
                      <span>Quiet, welcoming space to settle in before class</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 border-t border-[#B69A58]/20 pt-6">
                  <Button
                    variant={pkg.featured ? "pill" : "pillOutline"}
                    size="sm"
                    onClick={() => openBooking("personal")}
                    className="w-full justify-center"
                  >
                    <span>Reserve Your Pass</span>
                    <ArrowRight className="size-3.5 ml-1" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-[#183820] py-16 text-[#FFF8EC]">
        <div className="container-x text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
            Begin Where You Are
          </span>
          <h2 className="mt-2 font-['Cormorant_Garamond',Georgia,serif] text-3xl sm:text-4xl font-bold leading-tight text-[#FFF8EC]">
            Ready to Begin Your Personal Practice?
          </h2>
          <p className="mt-3 text-sm text-[#FFF8EC]/85 leading-relaxed">
            Whether you want to ease chronic desk stiffness, recover deep sleep, or build disciplined strength,
            our teachers are here to hold attentive space for you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              variant="pill"
              size="xl"
              onClick={() => openBooking("personal")}
              className="bg-[#FFF8EC] text-[#183820] hover:bg-[#FFFDF9]"
            >
              <User className="size-4" />
              <span>Book Your 1-on-1 Consultation</span>
              <ArrowRight className="size-4 ml-1" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
