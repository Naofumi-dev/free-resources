import { Navigation, Footer } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { useState } from "react";

type CategoryId =
  | "hvac"
  | "roofing"
  | "plumbing"
  | "med-spa"
  | "dentistry"
  | "ophthalmology"
  | "therapy";

const categories: Array<{
  id: CategoryId;
  label: string;
  group: "Contractors" | "Health";
  status: "Live" | "In production";
  headline: string;
  description: string;
}> = [
  {
    id: "hvac",
    label: "HVAC",
    group: "Contractors",
    status: "Live",
    headline: "HVAC growth assets for Scalgent subscribers.",
    description:
      "Download the live HVAC resource pack for missed calls, speed-to-lead, lead leaks, reviews, and revenue recovery.",
  },
  {
    id: "roofing",
    label: "Roofing",
    group: "Contractors",
    status: "In production",
    headline: "Roofing resources built around urgent demand.",
    description:
      "Storm response, inspection follow-up, quote recovery, and review generation resources are queued for roofing teams.",
  },
  {
    id: "plumbing",
    label: "Plumbing",
    group: "Contractors",
    status: "In production",
    headline: "Plumbing playbooks for fast-moving service calls.",
    description:
      "The plumbing track will focus on missed emergency calls, service reminders, estimate follow-up, and local review growth.",
  },
  {
    id: "med-spa",
    label: "Med Spa",
    group: "Health",
    status: "In production",
    headline: "Med spa assets for consults, reactivation, and reviews.",
    description:
      "Subscriber resources will help med spas recover inquiries, nurture consults, fill calendars, and bring lapsed clients back.",
  },
  {
    id: "dentistry",
    label: "Dentistry",
    group: "Health",
    status: "In production",
    headline: "Dental practice resources for patient follow-up.",
    description:
      "The dentistry track will cover missed-call recovery, hygiene recall, treatment-plan follow-up, and reputation workflows.",
  },
  {
    id: "ophthalmology",
    label: "Ophthalmology",
    group: "Health",
    status: "In production",
    headline: "Ophthalmology systems for appointment and referral flow.",
    description:
      "Resources will focus on consultation follow-up, appointment reminders, referral routing, and patient review capture.",
  },
  {
    id: "therapy",
    label: "Therapy",
    group: "Health",
    status: "In production",
    headline: "Therapy practice resources for steady client intake.",
    description:
      "The therapy track will help practices respond to new inquiries, reduce intake friction, and keep waitlist communication clear.",
  },
];

const resources = [
  {
    category: "hvac" as const,
    title: "Review Machine Guide",
    eyebrow: "Reputation engine",
    description:
      "A practical system for turning completed HVAC jobs into a steady stream of public reviews without adding admin drag.",
    image: "/resources/covers/cover-review-machine.png",
    pdf: "/resources/pdfs/scalgent_hvac_guide_review-machine.pdf",
    meta: "Guide",
    span: "lg:col-span-7",
  },
  {
    category: "hvac" as const,
    title: "Missed Lead Revenue Calculator",
    eyebrow: "Revenue model",
    description:
      "Estimate what slow responses, missed calls, and unworked inquiries are costing the business each month.",
    image: "/resources/covers/cover-revenue-calculator.png",
    pdf: "/resources/pdfs/scalgent_hvac_calculator_missed-lead-revenue.pdf",
    meta: "Calculator",
    span: "lg:col-span-5",
  },
  {
    category: "hvac" as const,
    title: "Missed Call Textback Templates",
    eyebrow: "Response scripts",
    description:
      "Ready-to-adapt follow-up language for missed calls, estimate requests, maintenance leads, and after-hours inquiries.",
    image: "/resources/covers/cover-textback-templates.png",
    pdf: "/resources/pdfs/scalgent_hvac_template_missed-call-textback.pdf",
    meta: "Template",
    span: "lg:col-span-5",
  },
  {
    category: "hvac" as const,
    title: "5-Minute Lead Recovery Playbook",
    eyebrow: "Speed to lead",
    description:
      "A compact recovery workflow for reaching new HVAC leads while intent is still fresh and the job is still winnable.",
    image: "/resources/covers/cover-5-minute-playbook.png",
    pdf: "/resources/pdfs/scalgent_hvac_playbook_5-minute-lead-recovery.pdf",
    meta: "Playbook",
    span: "lg:col-span-7",
  },
  {
    category: "hvac" as const,
    title: "Lead Leak Audit Checklist",
    eyebrow: "Pipeline audit",
    description:
      "A step-by-step checklist for finding where leads slip away across calls, forms, messages, dispatch, and follow-up.",
    image: "/resources/covers/cover-lead-leak-checklist.png",
    pdf: "/resources/pdfs/scalgent_hvac_checklist_lead-leak-audit.pdf",
    meta: "Checklist",
    span: "lg:col-span-12",
  },
];

const plannedTracks: Record<Exclude<CategoryId, "hvac">, Array<{ title: string; description: string }>> = {
  roofing: [
    {
      title: "Storm Lead Recovery Kit",
      description: "Respond to high-intent storm inquiries before another contractor gets the inspection.",
    },
    {
      title: "Estimate Follow-Up Templates",
      description: "Keep open roof quotes warm without making the office chase every prospect manually.",
    },
    {
      title: "Review Request Sequence",
      description: "Turn completed installs and repairs into public proof across local search surfaces.",
    },
  ],
  plumbing: [
    {
      title: "Emergency Call Textback Pack",
      description: "Recover urgent missed calls with quick, calm messages that move customers to scheduling.",
    },
    {
      title: "Service Reminder Checklist",
      description: "Map reminders for water heaters, drains, inspections, and maintenance memberships.",
    },
    {
      title: "Lead Leak Audit",
      description: "Find where phone, form, and dispatch handoffs lose booked plumbing jobs.",
    },
  ],
  "med-spa": [
    {
      title: "Consult Booking Recovery",
      description: "Follow up with new inquiries while interest is still high and appointment slots are open.",
    },
    {
      title: "Lapsed Client Reactivation",
      description: "Bring previous clients back with timing-sensitive treatment reminders and offers.",
    },
    {
      title: "Review Flow Guide",
      description: "Capture compliant, experience-based feedback after completed visits.",
    },
  ],
  dentistry: [
    {
      title: "Hygiene Recall System",
      description: "Create a simple recall rhythm for overdue patients without overloading the front desk.",
    },
    {
      title: "Treatment Plan Follow-Up",
      description: "Keep accepted and pending treatment plans from disappearing after the consult.",
    },
    {
      title: "New Patient Inquiry Scripts",
      description: "Respond to missed calls and web forms with clear steps toward booking.",
    },
  ],
  ophthalmology: [
    {
      title: "Consult Follow-Up Flow",
      description: "Guide prospects from inquiry to exam, consult, or procedure scheduling.",
    },
    {
      title: "Referral Routing Checklist",
      description: "Reduce confusion between referral intake, scheduling, reminders, and follow-up.",
    },
    {
      title: "Patient Review Workflow",
      description: "Request reviews at the right point in the patient journey with clean handoffs.",
    },
  ],
  therapy: [
    {
      title: "New Inquiry Response Pack",
      description: "Reply to sensitive intake inquiries clearly, calmly, and quickly.",
    },
    {
      title: "Waitlist Communication Guide",
      description: "Keep prospective clients informed when immediate availability is limited.",
    },
    {
      title: "Intake Friction Audit",
      description: "Spot the steps that make it harder for clients to book, confirm, or prepare.",
    },
  ],
};

const newsletterTopics = [
  "Missed-call recovery scripts that can be deployed the same week",
  "Seasonal HVAC lead follow-up ideas before demand spikes",
  "Review, referral, and reactivation plays for service teams",
];

const ArrowIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none">
    <path
      d="M6 14 14 6M8 6h6v6"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CheckIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none">
    <path
      d="m5 10.4 3.1 3.1L15.5 6"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const FreeResources = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("hvac");
  const selectedCategory = categories.find((category) => category.id === activeCategory) ?? categories[0];
  const activeResources = resources.filter((resource) => resource.category === activeCategory);
  const activePlannedTracks = activeCategory === "hvac" ? [] : plannedTracks[activeCategory];

  return (
    <div className="min-h-screen overflow-hidden bg-[#f8fafc] text-zinc-950 selection:bg-primary/10">
      <Navigation />

      <main className="pb-24 pt-28 md:pt-36">
        <section className="container mx-auto px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
            <div className="max-w-3xl">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-primary">
                Free Resources
              </p>
              <h1 className="max-w-4xl text-4xl font-bold leading-none tracking-tight text-zinc-950 md:text-6xl">
                Resource library for contractors and health practices.
              </h1>
            </div>

            <div className="rounded-[2rem] border border-slate-200/80 bg-white/78 p-6 shadow-[0_20px_50px_-28px_rgba(15,23,42,0.28)] backdrop-blur-xl md:p-8">
              <p className="text-lg leading-relaxed text-zinc-700">
                When a client subscribes to Scalgent, they get a vertical-specific resource library plus a weekly newsletter with practical follow-up, review, and lead recovery plays.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-zinc-700">
                  5 subscriber assets
                </span>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-zinc-700">
                  Contractor and health tracks
                </span>
              </div>
            </div>
          </div>

          <div className="mt-14 overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-3 shadow-[0_20px_50px_-34px_rgba(15,23,42,0.32)]">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:flex lg:flex-wrap">
                {categories.map((category) => {
                  const isActive = category.id === activeCategory;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setActiveCategory(category.id)}
                      className={`rounded-full border px-4 py-3 text-left transition-[transform,border-color,background-color,color,box-shadow] duration-300 ease-out active:translate-y-px ${
                        isActive
                          ? "border-zinc-950 bg-zinc-950 text-white shadow-[0_14px_34px_-22px_rgba(15,23,42,0.75)]"
                          : "border-slate-200 bg-slate-50 text-zinc-700 hover:border-primary/30 hover:bg-white"
                      }`}
                      aria-pressed={isActive}
                    >
                      <span className="block text-sm font-bold leading-none">{category.label}</span>
                      <span className={`mt-1 block text-[0.68rem] uppercase tracking-[0.18em] ${isActive ? "text-white/55" : "text-zinc-400"}`}>
                        {category.group}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 px-5 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">Current Filter</p>
                <p className="mt-1 text-sm font-semibold text-zinc-900">
                  {selectedCategory.label} · {selectedCategory.status}
                </p>
              </div>
            </div>
          </div>

          <section className="mt-8 grid gap-5 rounded-[2rem] border border-slate-200/80 bg-white/70 p-6 shadow-[0_20px_50px_-34px_rgba(15,23,42,0.25)] backdrop-blur md:grid-cols-[0.78fr_1.22fr] md:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                {selectedCategory.group}
              </p>
              <h2 className="mt-3 max-w-xl text-3xl font-bold leading-tight tracking-tight text-zinc-950 md:text-4xl">
                {selectedCategory.headline}
              </h2>
            </div>
            <div className="flex flex-col justify-end">
              <p className="max-w-3xl text-base leading-relaxed text-zinc-600 md:text-lg">{selectedCategory.description}</p>
            </div>
          </section>

          <div id="resources" className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {activeResources.map((resource, index) => (
              <article
                key={resource.title}
                className={`group ${resource.span} animate-fade-up overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_24px_70px_-42px_rgba(15,23,42,0.35)] transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_30px_80px_-46px_rgba(15,23,42,0.45)]`}
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <div className="grid min-h-full gap-0 md:grid-cols-[1.1fr_0.9fr]">
                  <div className="relative min-h-[220px] overflow-hidden bg-slate-100 md:min-h-[320px]">
                    <img
                      src={resource.image}
                      alt={`${resource.title} cover`}
                      className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
                      loading={index < 2 ? "eager" : "lazy"}
                    />
                    <div className="absolute left-5 top-5 rounded-full border border-white/60 bg-white/75 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md">
                      {resource.meta}
                    </div>
                  </div>

                  <div className="flex min-h-full flex-col justify-between p-6 md:p-8">
                    <div>
                      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                        {resource.eyebrow}
                      </p>
                      <h2 className="text-2xl font-bold leading-tight tracking-tight text-zinc-950 md:text-3xl">
                        {resource.title}
                      </h2>
                      <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-zinc-600">
                        {resource.description}
                      </p>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <Button
                        asChild
                        className="h-11 rounded-full bg-zinc-950 px-5 text-white transition-transform duration-200 active:translate-y-px hover:bg-zinc-800"
                      >
                        <a href={resource.pdf} target="_blank" rel="noopener noreferrer">
                          Open PDF
                          <span className="ml-2 inline-flex">
                            <ArrowIcon />
                          </span>
                        </a>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        className="h-11 rounded-full border-slate-200 bg-white px-5 text-zinc-800 transition-transform duration-200 active:translate-y-px hover:bg-slate-50"
                      >
                        <a href={resource.pdf} download>
                          Download
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            ))}

            {activeResources.length === 0 && (
              <article className="lg:col-span-12 overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_24px_70px_-42px_rgba(15,23,42,0.35)]">
                <div className="grid gap-0 lg:grid-cols-[0.76fr_1.24fr]">
                  <div className="bg-zinc-950 p-7 text-white md:p-10">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/50">
                      In Production
                    </p>
                    <h3 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                      {selectedCategory.label} resources are queued next.
                    </h3>
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-white/68">
                      This tab is ready for the upcoming subscriber assets. Until the PDFs are produced, it previews the resource tracks Scalgent can publish for this vertical.
                    </p>
                  </div>

                  <div className="grid gap-4 p-6 md:p-8">
                    {activePlannedTracks.map((track, index) => (
                      <div
                        key={track.title}
                        className="animate-fade-up rounded-2xl border border-slate-200 bg-slate-50 p-5"
                        style={{ animationDelay: `${index * 80}ms` }}
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                              Planned Asset
                            </p>
                            <h4 className="mt-2 text-xl font-bold tracking-tight text-zinc-950">{track.title}</h4>
                          </div>
                          <span className="w-fit rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-500">
                            Coming Soon
                          </span>
                        </div>
                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 md:text-base">
                          {track.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            )}
          </div>

          <section className="mt-8 overflow-hidden rounded-[2rem] border border-slate-200/80 bg-zinc-950 text-white shadow-[0_24px_70px_-42px_rgba(15,23,42,0.65)]">
            <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="p-7 md:p-10">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-white/60">
                  Weekly Newsletter
                </p>
                <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                  Field-tested ideas sent once a week.
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
                  Subscribers receive a concise Scalgent newsletter with practical ways to capture more HVAC demand, respond faster, and keep leads from leaking out of the pipeline.
                </p>
              </div>

              <div className="border-t border-white/10 bg-white/[0.04] p-7 md:p-10 lg:border-l lg:border-t-0">
                <div className="grid gap-4">
                  {newsletterTopics.map((topic) => (
                    <div key={topic} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-zinc-950">
                        <CheckIcon />
                      </span>
                      <p className="text-sm leading-relaxed text-white/78 md:text-base">{topic}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default FreeResources;
