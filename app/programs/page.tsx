import Card from "@/components/Card";
import ImageWithFallback from "@/components/ImageWithFallback";
import SectionHeader from "@/components/SectionHeader";

type Program = {
  title: string;
  description: string;
  points: string[];
};

const programs: Program[] = [
  {
    title: "Fundamentals",
    description:
      "For swimmers who are building comfort in the water and learning the earliest technical habits.",
    points: [
      "Water safety, calm breathing, and comfort in the pool",
      "Body position and basic stroke mechanics",
      "Simple, repeatable routines that build confidence",
    ],
  },
  {
    title: "Technique Development",
    description:
      "For swimmers who are ready to refine their strokes and develop consistent, coachable habits.",
    points: [
      "Stroke efficiency with controlled movement",
      "Breathing coordination and measured endurance work",
      "Structured practice habits and clear feedback",
    ],
  },
  {
    title: "Performance Preparation",
    description:
      "For swimmers who are training with more intensity and need reliable technique under fatigue.",
    points: [
      "Technical precision under fatigue",
      "Consistency, discipline, and strong mechanics",
      "Repeatable execution with structured progressions",
    ],
  },
];

export default function ProgramsPage() {
  return (
    <div className="bg-light">
      <section className="mx-auto max-w-6xl px-6 pb-8 pt-12 md:px-10 md:pb-10 md:pt-16">
        <SectionHeader
          eyebrow="Programs"
          title="Process-first training built around skill level"
          description="I organize sessions by skill level so swimmers can master fundamentals before adding more demanding work."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {programs.map((program) => (
            <Card
              key={program.title}
              title={program.title}
              description={program.description}
            >
              <ul className="space-y-2 text-sm text-graytext">
                {program.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16 md:px-10 md:pb-20">
        <div className="grid gap-8 rounded-2xl bg-white p-5 shadow-soft md:grid-cols-[1.1fr_0.9fr] md:items-center md:p-6">
          <div>
            <SectionHeader
              eyebrow="Approach"
              title="Clear expectations and steady progression"
              description="I communicate progress in straightforward terms so parents understand what their swimmer is practicing, why it matters, and what comes next."
            />
            <p className="max-w-3xl text-sm text-graytext">
              Each program builds on the previous level with consistent cues and
              repeatable drills. That structure keeps sessions calm, measurable, and
              focused on long-term development rather than short-term pressure.
            </p>
          </div>
          <ImageWithFallback
            src="/images/team.jpg"
            alt="Swim team during practice"
            width={520}
            height={360}
            className="h-[220px] w-full object-cover sm:h-[240px] md:h-[260px]"
            fallbackLabel="Team"
          />
        </div>
      </section>
    </div>
  );
}
