import Nav from "../components/nav";
import Footer from "../components/footer";
import Reveal from "../components/reveal";

export const metadata = {
  title: "About — Saleem Jibril",
  description:
    "Software Engineer with 4 years of experience building high-performance, scalable web applications and WordPress websites across fintech, blockchain, sustainability, agriculture, e-commerce, and professional services.",
};

const links = [
  { label: "saleemjibril5@gmail.com", url: "mailto:saleemjibril5@gmail.com" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/saleemjibril/" },
  { label: "GitHub", url: "https://github.com/saleemjibril" },
  { label: "Medium", url: "https://medium.com/@saleemjibril" },
];

const experience = [
  {
    role: "WordPress Developer",
    company: "Freelance",
    type: "Contract · Trinidad & Tobago, Nigeria, United States",
    bullets: [
      "Built and launched WordPress websites for nine clients across food manufacturing, fashion retail, auto parts, logistics, glass fabrication, startup investment, and legal services.",
      "Developed WooCommerce stores with multi-currency pricing (NGN/USD), points and rewards, a store wallet, refer-a-friend referrals with AutomateWoo, and purchasable e-gift cards.",
      "Replaced standard checkout with request-a-quote flows for B2B catalogues, and added live AJAX product search (FiboSearch) and vehicle-make product filtering.",
      "Modelled custom post types and taxonomies with JetEngine to power dynamic product catalogues and project portfolios filterable by service and client.",
      "Built custom Elementor Pro themes, child themes, and templates; set up lead and quote forms with Gravity Forms and MetForm; tuned performance and tracking with WP Rocket and PixelYourSite.",
    ],
  },
  {
    role: "Lead Fullstack Engineer",
    company: "TracTrac",
    companyUrl: "https://tractrac.co/",
    period: "June 2025 – Present",
    type: "Full-time",
    bullets: [
      "Building applications to provide easy access to mechanization for over 90,000 small-to-large holder farmers.",
      "Built a training system used to train and empower 2,500+ smallholder farmers and individuals interested in agricultural mechanization.",
      "Built a biometric system and integrated fingerprint scanning and storage through a physical fingerprint scanner.",
      "Revamped the TracTrac website, user dashboard, and admin dashboard to improve speed and SEO compatibility.",
    ],
  },
  {
    role: "Senior Frontend Developer & Co-Founder",
    company: "LaunchLegends",
    companyUrl: "https://launchlegends.io/",
    period: "May 2025 – Present",
    type: "Part-time · Wyoming, United States",
    bullets: [
      "Building pioneering software to bring businesses on chain, such as SDKs and web3 applications across different sectors.",
      "Building web3 and blockchain technology to bridge the gap between web3 and web2 systems.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Netzence",
    companyUrl: "https://netzence.com/",
    period: "August 2023 – June 2025",
    type: "Full-time",
    bullets: [
      "Led the team developing a web3 carbon emission tracking platform with React, TypeScript, and Redux for state management.",
      "Integrated blockchain functionality using ethers.js, including a Uniswap-powered token swapping interface.",
      "Built three interconnected dashboards featuring carbon monitoring, calculation, reporting, validation, verification, and credit issuance with Chart.js visualizations.",
      "Developed a component library and admin dashboard with multi-level role-based access control.",
      "Implemented a real-time ID verification system using Onfido and REST API integration.",
      "Created the CloseCarbon website with GSAP animations and a CMS dashboard for content monitoring.",
      "Tested APIs across AWS Lambda and Node.js environments; authored technical documentation for developer onboarding.",
    ],
  },
  {
    role: "Software Engineer",
    company: "The Bulb",
    companyUrl: "https://thebulb.africa/",
    period: "September 2024 – January 2025",
    type: "Contract",
    bullets: [
      "Developed event ticketing web applications integrating Paystack and Flutterwave payment gateways.",
      "Implemented REST and GraphQL APIs for event management, ticket payments, and gifting functionality.",
      "Built Chart.js dashboards visualizing user, event, and ticket analytics for business clients.",
      "Managed session state across user and business portals; tested APIs on AWS Lambda and Node.js platforms.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Finclusion",
    companyUrl: "https://finclusion.ai/",
    period: "May 2024 – September 2024",
    type: "Contract · Maryland, United States",
    bullets: [
      "Engineered a financial services platform enabling interbank transfers, bill payments, card/POS issuance, and investments.",
      "Built an identity verification system as the core authentication product using Next.js with role-based access levels.",
      "Integrated REST and GraphQL APIs across multiple financial products with centralized state management.",
      "Established a scalable framework for multi-product development; tested APIs on AWS Lambda and Node.js environments.",
    ],
  },
  {
    role: "Lead Software Engineer",
    company: "Tinkoko Global Services",
    companyUrl: "https://tinkoko.com/",
    period: "June 2022 – August 2023",
    type: "Full-time",
    bullets: [
      "Built and maintained the software of the company's core products, with over 300 active users and 1,000+ products listed. Built using HTML, CSS, TypeScript, JavaScript, React, Material UI, Firebase, and AWS.",
      "Built an in-app wallet system that enabled users to deposit, transfer, and withdraw funds earned on the platform through sales.",
      "Set up an escrow system to ensure safe transfers of funds between buyers and sellers to prevent fraud and scams.",
      "Built a real-time chat application using Firebase that enabled buyers and sellers to exchange information, including images and videos.",
    ],
  },
];

const wordpressSkills = [
  "WordPress",
  "WooCommerce",
  "Elementor Pro",
  "Custom Themes & Child Themes",
  "JetEngine (Custom Post Types & Taxonomies)",
  "WPBakery",
  "Slider Revolution",
  "Gravity Forms",
  "MetForm",
  "FiboSearch",
  "AutomateWoo",
  "Multi-Currency Stores",
  "Request-a-Quote Flows",
  "WP Rocket",
  "PixelYourSite",
  "Site Performance Optimization",
];

const technicalSkills = [
  "JavaScript ES6+",
  "TypeScript",
  "React",
  "React Hooks",
  "Next.js",
  "Remix",
  "React Native",
  "Redux",
  "Redux Saga",
  "RTK Query",
  "Styled Components",
  "Emotion",
  "Tailwind CSS",
  "Material UI",
  "Component-Based Architecture",
  "State Management",
  "Functional Programming",
  "REST APIs",
  "GraphQL",
  "Firebase",
  "Expo",
  "HTML5",
  "CSS3",
  "Sass / SCSS",
  "Git",
  "Jest",
  "Testing Library",
  "Vitest",
  "Playwright",
  "Cypress",
  "End-to-End Testing",
  "Unit Testing",
  "Integration Testing",
  "AWS",
  "Vercel",
  "Performance Optimization",
  "Responsive Design",
  "Cross-Browser Compatibility",
  "CI/CD Pipelines",
  "Agile Methodologies",
];

const professionalSkills = [
  "Developing high-quality React applications in agile, collaborative team environments.",
  "Communicating clearly on technical topics with strong teamwork skills, working eye-to-eye with clients and cross-functional teams.",
  "Building scalable, maintainable code with a focus on quality and performance.",
  "Participating in code reviews and following best practices.",
  "Working effectively in remote-first environments across EU and US time zones, adapting quickly to client engineering teams and workflows.",
  "Continuous learning and professional development, with mentoring.",
  "Delivering production-ready solutions with comprehensive testing coverage.",
  "Collaborating with distributed teams on technical architecture and product decisions.",
];

const certifications = [
  {
    name: "Diploma in Software Engineering",
    org: "Abutech Training Academy",
    year: "2019",
  },
  {
    name: "JavaScript Algorithms and Data Structures Certificate",
    org: "freeCodeCamp",
    year: "2019",
  },
  {
    name: "Responsive Web Design Certificate",
    org: "freeCodeCamp",
    year: "2019",
  },
];

export default function AboutPage() {
  return (
    <>
      <div className="about-page">
        <Nav />
        <div className="about-page__inner">
          <Reveal as="header" className="about-page__header">
            <p className="about-page__eyebrow">About me</p>
            <h1 className="about-page__title">
              JIBRIL SaLEEM
              <br />
              MoHAMMED
            </h1>
            <p className="about-page__profile">
              Software Engineer with 4 years of experience building
              high-performance, scalable web applications and WordPress
              websites across fintech, blockchain, sustainability,
              agriculture, e-commerce, and professional services. Strong
              background in distributed systems, end-to-end and unit testing,
              code reviews, architectural design, and collaborating with
              distributed teams to solve complex business problems with
              innovative solutions.
            </p>
            <ul className="about-page__links">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    target={link.url.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer"
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="section" className="about-page__section">
            <h2>EXPERIENCE</h2>
            <ul className="about-page__experience">
              {experience.map((job) => (
                <li key={`${job.company}-${job.role}`}>
                  <div className="about-page__job-when">
                    {job.period && <span>{job.period}</span>}
                    <span className="about-page__job-type">{job.type}</span>
                  </div>
                  <div className="about-page__job-what">
                    <h3>{job.role}</h3>
                    {job.companyUrl ? (
                      <a
                        className="about-page__job-company"
                        href={job.companyUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {job.company} <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <span className="about-page__job-company">{job.company}</span>
                    )}
                    <ul className="about-page__job-bullets">
                      {job.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="section" className="about-page__section">
            <h2>WoRDPRESS SKILLS</h2>
            <ul className="about-page__chips">
              {wordpressSkills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="section" className="about-page__section">
            <h2>TECHNICaL SKILLS</h2>
            <ul className="about-page__chips">
              {technicalSkills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="section" className="about-page__section">
            <h2>PRoFESSIoNAL SKILLS</h2>
            <ul className="about-page__list">
              {professionalSkills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="section" className="about-page__section">
            <h2>EDUCaTION</h2>
            <div className="about-page__rows">
              <div className="about-page__row">
                <div>
                  <h3>
                    B.Tech, Industrial and Technology Education
                    (Electrical/Electronics Technology)
                  </h3>
                  <p>Federal University of Technology, Minna</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal as="section" className="about-page__section">
            <h2>HaCKATHONS</h2>
            <div className="about-page__rows">
              <div className="about-page__row">
                <div>
                  <h3>Block Magic: A Chainlink Hackathon</h3>
                  <p>
                    Chainlink&apos;s Block Magic hackathon accelerates
                    developers&apos; onchain journey.{" "}
                    <a
                      href="https://devpost.com/software/chainsphere-vpn4ze"
                      target="_blank"
                      rel="noreferrer"
                    >
                      View submission ↗
                    </a>
                  </p>
                </div>
                <span className="about-page__row-year">2024</span>
              </div>
            </div>
          </Reveal>

          <Reveal as="section" className="about-page__section">
            <h2>CERTIFICaTIONS</h2>
            <div className="about-page__rows">
              {certifications.map((cert) => (
                <div className="about-page__row" key={cert.name}>
                  <div>
                    <h3>{cert.name}</h3>
                    <p>{cert.org}</p>
                  </div>
                  <span className="about-page__row-year">{cert.year}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
      <Footer />
    </>
  );
}
