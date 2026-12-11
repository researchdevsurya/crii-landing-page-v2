import { useEffect } from "react";
import AOS from "aos";
import { CheckCircle2 } from "lucide-react";
import img1 from "../../../assets/eventimages/img1.webp";
import img2 from "../../../assets/eventimages/img2.webp";
import img3 from "../../../assets/eventimages/img3.webp";
import img4 from "../../../assets/eventimages/img4.webp";
import img5 from "../../../assets/eventimages/img5.webp";
import img6 from "../../../assets/eventimages/img6.webp";
import eventLogo from "../../../assets/eventimages/event_logo.png";
import bannerStudents from "../../../assets/eventimages/banner_students.jpg";

// Section content
const sections_old = [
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
    image: img1,
    imageAlt: "What is Career Ready India?",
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
    image: img2,
    imageAlt: "What Will Participating Schools Receive?",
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
    image: img3,
    imageAlt: "What Will Happen at the Conclave?",
    reverse: false,
  },
];

const sections = [
  {
    tag: "ABOUT THE INITIATIVE",
    title: "What is Career Ready India?",
    description:
      "Career Ready India is a programme for schools that helps students make informed education decisions and become career ready. As part of our commitment to making quality career guidance accessible, the programme is provided at no cost to participating schools or students.",
    points: [
      "Structured career guidance for students in Grades 9–12",
      "Psychometric assessments and personalised reports",
      "Career counselling and field-specific expert guidance",
      "Continuing individual guidance for students and parents",
      "No hidden charges, now or in the future",
    ],
    image: img1,
    imageAlt: "What is Career Ready India?",
    reverse: false,
  },
  {
    tag: "THE CRI CONCLAVE",
    title: "What is Times Network Career Ready India Conclave?",
    description:
      "Times Network Career Ready India Conclave invites school principals to join the Career Ready India Initiative and honours their commitment to bringing the programme to their schools.",
    points: [
      "Introduction to the Career Ready India Initiative",
      "Exchange of ideas on making school students career ready",
      "Commitment signing ceremony",
      "Recognition of principals and their schools",
      "Panel discussions, networking and dinner",
    ],
    image: img2,
    imageAlt: "Times Network Career Ready India Conclave",
    reverse: true,
  },
  {
    tag: "SCHOOL'S COMMITMENT",
    title: "What is Expected from Participating Schools?",
    description:
      "Participating schools commit to integrating structured career guidance into their academic year by facilitating student assessments and allocating time for counselling and expert guidance.",
    points: [
      "Ensure students in Grades 9–12 complete their onboarding and psychometric tests",
      "Allocate five hours per grade per academic year after testing",
      "Facilitate classroom counselling and field-specific career guidance workshops",
      "Coordinate with CRI counsellors on mutually agreed session dates",
    ],
    image: img3,
    imageAlt: "School's Commitment to Career Ready India",
    reverse: false,
  },
  {
    tag: "SCHOOL'S BENEFITS",
    title: "What Will Participating Schools Receive?",
    description:
      "Participating schools receive comprehensive career guidance resources, assessments, counselling and continuing individual support for their students, entirely at no cost.",
    points: [
      "Psychometric tests and personalised student reports",
      "Classroom group counselling for every class in Grades 9–12",
      "Academic counselling and field-specific expert guidance",
      "Individual education decision platform access for students, principals and school counsellors",
      "Grade-wise career guidance content for classroom smartboards, available on request",
      "Continuing individual guidance for students and parents through a panel of career counsellors and university academic counsellors",
    ],
    image: img4,
    imageAlt: "Benefits for Participating Schools",
    reverse: true,
  },
  {
    tag: "PROGRAMME IMPLEMENTATION",
    title: "How Does the Programme Work?",
    description:
      "Career Ready India follows a structured approach to career guidance, combining individual assessments, classroom counselling, expert interactions and continuing personalised support throughout Grades 9–12.",
    points: [
      "Individual platform access for every student, principal and school counsellor",
      "Student onboarding and completion of psychometric assessments",
      "Psychometric report interpretation by qualified career psychologists",
      "Academic counselling and field-specific career guidance workshops at school",
      "Guidance sessions scheduled on mutually agreed dates within the five-hour annual commitment per grade",
      "Continuing individual guidance through the CRI WhatsApp number via chat or voice",
      "Smartboard-based career guidance content available on request",
    ],
    image: img5,
    imageAlt: "Career Ready India Programme Implementation",
    reverse: false,
  },
  {
    tag: "PRINCIPAL RECOGNITION",
    title: "What Will Participating Principals Receive?",
    description:
      "Times Network Career Ready India Conclave recognises school principals for their educational leadership, vision and commitment to making students career ready, while providing a platform to share their ideas nationally.",
    points: [
      "Digital feature on the Times Now Career Ready India platform, including your profile, school name and vision through a write-up of up to 200 words",
      "A 30-second video recording of your idea on making school students career ready, published on the Times Now Career Ready India digital platform",
      "Principals behind the three best ideas nationally will be invited to the Times Now studio for a 20-minute discussion",
      "Certificate of Commitment upon signing the programme implementation commitment",
      "Appreciation Award recognising your educational leadership and commitment to career readiness",
      "An opportunity to participate in a wider panel discussion on career readiness for India",
      "Networking and dinner with fellow school principals",
    ],
    image: img6,
    imageAlt: "Recognition for Participating Principals",
    reverse: true,
  },
];

// Individual feature section
const FeatureSection = ({ section }) => (
  <div className="mx-auto grid grid-cols-1 gap-y-6 sm:gap-y-8 md:max-w-[80%] lg:grid-cols-2 lg:gap-x-16 lg:gap-y-0">
    {/* Eyebrow & Title (top on mobile/tablet; paired above content on desktop) */}
    <div
      data-aos="fade"
      data-aos-delay="150"
      data-aos-duration="1200"
      className={
        section.reverse
          ? "lg:col-start-1 lg:row-start-1 lg:self-end"
          : "lg:col-start-2 lg:row-start-1 lg:self-end"
      }
    >
      <span className="text-sm font-semibold text-slate-800">
        {section.tag}
      </span>

      <h2 className="mt-4 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
        {section.title}
      </h2>
    </div>

    {/* Image (middle on mobile/tablet; full column on desktop) */}
    <div
      className={`relative overflow-hidden rounded-2xl border-gray-200/80 bg-white lg:row-start-1 lg:row-span-2 lg:self-center ${
        section.reverse ? "lg:col-start-2" : "lg:col-start-1"
      }`}
    >
      <img
        src={section.image}
        alt={section.imageAlt}
        data-aos="fade"
        data-aos-duration="1300"
        data-aos-delay="100"
        onLoad={() => AOS.refresh()}
        className="block h-auto w-full object-contain"
      />
    </div>

    {/* Content: Description & Points (bottom on mobile/tablet; below title on desktop) */}
    <div
      data-aos="fade"
      data-aos-delay="200"
      data-aos-duration="1200"
      className={
        section.reverse
          ? "lg:col-start-1 lg:row-start-2 lg:self-start"
          : "lg:col-start-2 lg:row-start-2 lg:self-start"
      }
    >
      <p className="text-base leading-8 text-gray-600 lg:mt-5">
        {section.description}
      </p>

      <div className="mt-7 space-y-4">
        {section.points.map((point, index) => (
          <div
            key={point}
            data-aos="fade"
            data-aos-duration="1100"
            data-aos-delay={250 + index * 100}
            className="flex items-start gap-3"
          >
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
  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <section className="bg-white pt-12 pb-16 sm:pt-14 sm:pb-20 lg:pb-24">
      {/* Times Network Partnership Banner */}
      <div className="relative w-full overflow-hidden border-b border-[#EFE5D8] bg-[#FCF5ED] md:flex md:min-h-[360px] md:items-center lg:min-h-[430px] xl:min-h-[470px]">
        {/* Student illustration on the right with seamless left fade */}
        <div className="pointer-events-none hidden md:block md:absolute md:inset-y-0 md:right-0 md:w-[56%] lg:w-[52%]">
          <img
            src={bannerStudents}
            alt="Students looking towards a bright future"
            data-aos="fade"
            data-aos-duration="1400"
            data-aos-delay="150"
            className="h-full w-full object-cover object-top"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, #FCF5ED 0%, rgba(252, 245, 237, 0.85) 20%, rgba(252, 245, 237, 0) 55%)",
            }}
          />
        </div>

        {/* Left overlay: Event Logo + Text */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-12 md:py-14 lg:py-16">
          <div className="mx-auto flex max-w-lg flex-col items-center text-center md:mx-0 md:max-w-[48%] md:items-start md:text-left">
            <img
              src={eventLogo}
              alt="Times Network Career Ready India Conclave"
              data-aos="fade"
              data-aos-duration="1200"
              data-aos-delay="100"
              className="h-32 w-auto object-contain mix-blend-multiply sm:h-40 lg:h-44"
            />

            <div
              data-aos="fade"
              data-aos-duration="1200"
              data-aos-delay="200"
              className="my-4 h-px w-14 bg-slate-900/15 sm:my-5"
            />

            <h2
              data-aos="fade"
              data-aos-duration="1200"
              data-aos-delay="250"
              className="max-w-md text-2xl font-extrabold leading-[1.18] tracking-tight text-slate-800 sm:text-3xl lg:text-[36px]"
            >
              Together for a More Informed Future.
            </h2>

            <p
              data-aos="fade"
              data-aos-duration="1200"
              data-aos-delay="350"
              className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-[15px]"
            >
              Career Ready India is proud to be partnered with Times Network to
              bring greater awareness to career readiness, education
              opportunities and informed decision-making.
            </p>
          </div>
        </div>

        {/* Mobile student illustration */}
        <div className="relative h-48 w-full md:hidden">
          <img
            src={bannerStudents}
            alt="Students looking towards a bright future"
            data-aos="fade"
            data-aos-delay="200"
            data-aos-duration="1400"
            className="h-full w-full object-cover object-top"
          />
          <div
            className="absolute inset-x-0 top-0 h-14"
            style={{
              background:
                "linear-gradient(to bottom, #FCF5ED 0%, rgba(252, 245, 237, 0) 100%)",
            }}
          />
        </div>
      </div>

      <div className="mx-auto max-w-9xl space-y-20 px-5 pt-16 sm:px-8 sm:pt-20 lg:space-y-28 lg:pt-24">
        {/* Introduction */}
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-aos="fade"
            data-aos-duration="1200"
            data-aos-delay="100"
            className="inline-block text-sm font-semibold text-gray-600"
          >
            DISCOVER CAREER READY INDIA
          </span>

          <h2
            data-aos="fade"
            data-aos-duration="1200"
            data-aos-delay="200"
            className="mt-5 text-3xl font-bold leading-tight text-gray-900 sm:text-5xl"
          >
            Better Understanding.
            <span className="block text-gray-500">
              Better Decisions. Better Futures.
            </span>
          </h2>

          <p
            data-aos="fade"
            data-aos-duration="1200"
            data-aos-delay="300"
            className="mt-5 text-base leading-8 text-gray-600"
          >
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
