import SectionHeader from "@/components/SectionHeader";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="bg-light">
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-12 md:px-10 md:pb-20 md:pt-16">
        <div className="grid gap-10 md:grid-cols-[1.05fr_0.95fr]">
          <div>
            <SectionHeader
              eyebrow="Contact"
              title="Start with a clear, parent-friendly plan"
              description="Share your swimmer's experience, goals, and schedule. I will follow up with a straightforward plan and answers to any questions."
            />
            <div className="rounded-2xl bg-white p-5 text-sm text-graytext shadow-soft md:p-6">
              <p className="text-sm font-semibold text-navy sm:text-base">
                cameron.nelson5445@gmail.com
              </p>
              <p className="mt-3">
                I respond personally to parent inquiries with clear expectations,
                thoughtful scheduling guidance, and a focus on technique-first
                development. You can use the form or email directly.
              </p>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-soft md:p-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
