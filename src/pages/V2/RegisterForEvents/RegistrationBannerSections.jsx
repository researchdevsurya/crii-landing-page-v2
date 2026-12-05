import { ArrowRight, CheckCircle2, Image as ImageIcon } from "lucide-react";

// Section content
const sections = [
  {
    tag: "ABOUT THE INITIATIVE",
    title: "What is Career Ready India?",
    description:
      "Career Ready India is a higher education and school partnership initiative designed to help students make informed education and career decisions. For select schools, CRI and a consortium of leading Indian private universities cover the cost of assessments, counselling, expert sessions, counsellor certification and career education.",
    points: [
      "Supporting students from Grade 8 onwards",
      "Psychometric assessments and personalised reports",
      "Career counselling and expert guidance",
      "Exploration of careers, specialisations and degrees",
    ],
    image: "What is CRI?",
    reverse: false,
  },
  {
    tag: "PARTICIPATING SCHOOLS",
    title: "What Will Participating Schools Receive?",
    description:
      "Schools become part of a collaborative initiative that brings career awareness, structured guidance and higher education resources directly to their students, without additional programme costs.",
    points: [
      "Psychometric assessments and detailed student reports",
      "Career counselling and academic guidance",
      "Expert sessions and university interactions",
      "Counsellor Practitioner Programme",
      "Career education books and smartboard resources",
    ],
    image: "School Benefits",
    reverse: true,
  },
  {
    tag: "THE CRI CONCLAVE",
    title: "What Will Happen at the Conclave?",
    description:
      "The CRI Conclave brings together school leaders, educators and higher education stakeholders to understand the initiative, exchange ideas and explore opportunities to make students career ready.",
    points: [
      "Introduction to Career Ready India",
      "Insights into career readiness and higher education",
      "Interactions with education leaders and experts",
      "Understanding the school partnership programme",
      "Networking and collaboration opportunities",
    ],
    image: "CRI Conclave",
    reverse: false,
  },
];

// Image placeholder
const ImagePlaceholder = ({ title }) => (
  <div className="relative flex aspect-[5/4] items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-[#F7F7F8]">
    <div className="text-center">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-white">
        <ImageIcon className="h-7 w-7 text-gray-400" />
      </div>
      <p className="text-sm font-semibold text-gray-700">{title}</p>
      <p className="mt-1 text-xs text-gray-400">Image placeholder</p>
    </div>
  </div>
);

// Individual feature section
const FeatureSection = ({ section }) => (
  <div
    className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
      section.reverse ? "lg:[&>div:first-child]:order-2" : ""
    }`}
  >
    <ImagePlaceholder title={section.image} />

    <div>
      <span className="text-sm font-semibold text-gray-600">{section.tag}</span>

      <h2 className="mt-4 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
        {section.title}
      </h2>

      <p className="mt-5 text-base leading-8 text-gray-600">
        {section.description}
      </p>

      <div className="mt-7 space-y-4">
        {section.points.map((point) => (
          <div key={point} className="flex items-start gap-3">
            <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-gray-500" />
            <span className="text-sm leading-6 text-gray-700">{point}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Main component
export const RegistrationBannerSections = () => {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl space-y-20 px-5 sm:px-8 lg:space-y-28">
        {/* Times Network Partnership */}
        <div className="rounded-2xl border border-gray-200 bg-[#F7F7F8] p-7 sm:p-12">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <span className="text-sm font-semibold text-gray-600">
                OUR MEDIA PARTNER
              </span>

              <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
                Together for a More Informed Future.
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-gray-600">
                Career Ready India is proud to be partnered with Times Network
                to bring greater awareness to career readiness, education
                opportunities and informed decision-making.
              </p>
            </div>

            <div className="flex min-h-28 min-w-48 items-center justify-center rounded-xl border border-gray-200 bg-white p-6">
              <span className="text-center text-xl font-bold text-gray-900">
                TIMES
                <span className="block text-sm font-medium text-gray-500">
                  NETWORK
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Introduction */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold text-gray-600">
            DISCOVER CAREER READY INDIA
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-gray-900 sm:text-5xl">
            Better Understanding.
            <span className="block text-gray-500">
              Better Decisions. Better Futures.
            </span>
          </h2>

          <p className="mt-5 text-base leading-8 text-gray-600">
            Understand the initiative, explore the benefits for participating
            schools and discover the CRI Conclave.
          </p>
        </div>

        {/* Alternating Sections */}
        {sections.map((section) => (
          <FeatureSection key={section.tag} section={section} />
        ))}
      </div>
    </section>
  );
};

export default RegistrationBannerSections;
