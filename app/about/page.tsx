import ImageWithFallback from "@/components/ImageWithFallback";
import SectionHeader from "@/components/SectionHeader";

type Experience = {
  role: string;
  period: string;
  summary: string;
  bullets: string[];
};

const experiences: Experience[] = [
  {
    role: "Milford — Swim Instructor",
    period: "2014–2018",
    summary:
      "I worked mostly with younger swimmers, focusing on foundational skills and early technique development.",
    bullets: [
      "Introduced stroke mechanics, breathing patterns, and stable body position",
      "Emphasized water safety, confidence, and repeatable fundamentals",
    ],
  },
  {
    role: "Sunsational Swim School — Swim Instructor",
    period: "2024–Present",
    summary:
      "I provide 1:1 and small-group instruction for young swimmers, reinforcing strong technical foundations.",
    bullets: [
      "Taught foundational skills with an emphasis on safety and correct technique",
      "Adapted instruction to individual learning styles and comfort levels",
    ],
  },
  {
    role: "Walker High School — Swim Coach & Instructor",
    period: "2020–Present",
    summary:
      "I work with youth and high school swimmers on technical refinement and disciplined habits.",
    bullets: [
      "Led technique-driven sessions emphasizing stroke efficiency and form",
      "Reinforced structured practice routines and long-term skill development",
    ],
  },
  {
    role: "Cherokee — Swim Coach",
    period: "2025–2026",
    summary:
      "I coached mixed-age swimmers with an emphasis on fundamentals and structured technique work.",
    bullets: [
      "Focused on stroke mechanics, consistency, and safe skill progression",
      "Maintained a disciplined yet supportive training environment",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="bg-light">
      <section className="mx-auto max-w-6xl px-6 pb-12 pt-12 md:px-10 md:pb-16 md:pt-16">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-start">
          <div>
            <SectionHeader
              eyebrow="About"
              title="Technique-first coaching with a calm, structured approach"
              description="I keep coaching clear and focused, helping swimmers build reliable mechanics with steady progress over time. Parents can expect straightforward communication and a long-term view that supports each athlete's growth."
            />
            <p className="mt-6 max-w-2xl text-base text-graytext md:text-lg">
              I swam competitively through high school, and I bring that perspective
              to every session. I care about thoughtful coaching, steady progress, and
              creating an environment where swimmers feel supported and prepared.
            </p>
          </div>
          <div className="mx-auto w-full max-w-sm p-0 md:max-w-none">
            <ImageWithFallback
              src="/images/headshot.jpg"
              alt="Coach headshot"
              width={520}
              height={600}
              className="h-[280px] w-full object-contain sm:h-[320px] md:h-[360px]"
              rounded={false}
              fallbackLabel="Headshot"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16 md:px-10 md:pb-20">
        <SectionHeader
          eyebrow="Experience"
          title="Coaching timeline"
          description="I have worked in swim instruction, youth development, and high school programs with a consistent focus on technique."
        />
        <div className="space-y-6">
          {experiences.map((experience) => (
            <div
              key={experience.role}
              className="rounded-2xl bg-white p-5 shadow-soft md:p-6"
            >
              <div className="flex flex-col justify-between gap-2 md:flex-row md:items-center">
                <h3 className="text-xl font-semibold text-navy">
                  {experience.role}
                </h3>
                <span className="text-sm font-medium text-accent">
                  {experience.period}
                </span>
              </div>
              <p className="mt-3 text-sm text-graytext">{experience.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-graytext">
                {experience.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
