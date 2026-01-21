import ImageWithFallback from "@/components/ImageWithFallback";
import SectionHeader from "@/components/SectionHeader";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Link from "next/link";

const gainBullets = [
  "Stroke mechanics that are consistent, repeatable, and easy to reinforce",
  "Practice habits that emphasize focus, structure, and steady progress",
  "Confidence built through clear instruction and calm, patient coaching",
];

const programPreview = [
  {
    title: "Fundamentals",
    description:
      "Comfort in the water and the earliest technical skills that set the tone.",
  },
  {
    title: "Technique Development",
    description:
      "Controlled movement, breathing coordination, and purposeful practice.",
  },
  {
    title: "Performance Preparation",
    description:
      "Sharpened mechanics and habits that stay reliable as training intensifies.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-light">
      <section className="relative min-h-[60vh] overflow-hidden md:min-h-[70vh]">
        <ImageWithFallback
          src="/images/action.jpg"
          alt="Swimmer training in the pool"
          fill
          priority
          className="absolute inset-0 h-full w-full object-cover"
          rounded={false}
          fallbackLabel="Action"
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative mx-auto flex min-h-[60vh] max-w-6xl items-end px-6 pb-12 pt-20 md:min-h-[70vh] md:px-10 md:pb-16 md:pt-24">
          <div className="max-w-2xl text-white">
            <p className="text-xs font-semibold tracking-[0.2em] text-white/80 sm:text-sm">
              Cameron Nelson
            </p>
            <h1 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
              Performance &amp; Technique Swim Coach
            </h1>
            <p className="mt-4 text-sm text-white/90 sm:text-base md:text-lg">
              Technique-first coaching that helps swimmers build repeatable
              mechanics, disciplined habits, and long-term confidence in the
              water.
            </p>
            <p className="mt-4 text-xs text-white/70 sm:text-sm">
              10+ years coaching swimmers of all ages
            </p>
            <Button href="/contact" className="mt-8 w-full sm:w-auto">
              Request Training Information
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
        <SectionHeader
          eyebrow="What swimmers gain"
          title="Technique-first growth with calm, consistent structure"
          description="I focus on clear instruction and repeatable mechanics so swimmers can build trust in their strokes, develop disciplined habits, and approach each session with confidence."
        />
        <ul className="grid gap-4 text-sm text-graytext md:grid-cols-3">
          {gainBullets.map((bullet) => (
            <li key={bullet} className="rounded-xl bg-white p-4 shadow-soft sm:p-5">
              {bullet}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16 md:px-10 md:pb-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Programs"
            title="Structured pathways for every stage"
            description="I organize training by skill level so swimmers build strong foundations before progressing to more demanding work."
          />
          <Link
            href="/programs"
            className="text-sm font-semibold text-accent hover:text-blue-600"
          >
            View full programs
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {programPreview.map((program) => (
            <Card key={program.title} title={program.title} description={program.description} />
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-12 text-center md:px-10 md:py-16">
          <h2 className="text-2xl font-semibold text-navy sm:text-3xl">
            A steady, technique-focused path for your swimmer
          </h2>
          <p className="max-w-2xl text-sm text-graytext sm:text-base">
            Share your swimmer's background and goals, and I will respond with a
            clear, parent-friendly plan for next steps.
          </p>
          <Button href="/contact" className="w-full sm:w-auto">
            Request Training Information
          </Button>
        </div>
      </section>
    </div>
  );
}
