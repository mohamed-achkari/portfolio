export type ProjectId =
  | "golden-sweet"
  | "coworkflow"
  | "dvpn"
  | "code-execution"
  | "falcon-wings";

export type Project = {
  id: ProjectId;
  number: string;
  title: string;
  kind: string;
  headline: string;
  summary: string;
  detailLead: string;
  detailSections: Array<{
    label: string;
    title: string;
    body: string;
  }>;
  technologies: string[];
  closingNote: string;
};

export const projects: Project[] = [
  {
    id: "golden-sweet",
    number: "01",
    title: "Golden Sweet",
    kind: "Real-business partnership",
    headline: "A website became ongoing technical ownership.",
    summary:
      "A multilingual product-discovery experience for a healthy pastry business in Tétouan, connected to search, Maps and WhatsApp—and evolving toward AI-assisted dietary discovery.",
    detailLead:
      "The technical work follows the business relationship: make dietary products easier to discover, connect customers to the business, operate the website, then explore a more intelligent guidance layer.",
    detailSections: [
      {
        label: "Context",
        title: "Dietary discovery has to be clear.",
        body:
          "Golden Sweet serves different nutritional lifestyles, including sugar-free, gluten-free, keto and vegan categories. The website work brings product information and business context together across Arabic and English.",
      },
      {
        label: "System",
        title: "Discovery continues beyond the website.",
        body:
          "SEO, Google Maps and WhatsApp form part of the customer path. Hosting, maintenance, monitoring and client communication extend the work into ongoing technical ownership rather than a one-off interface delivery.",
      },
      {
        label: "Next direction",
        title: "Structured product knowledge can become conversational.",
        body:
          "The project is evolving toward an AI assistant that could interpret natural-language questions and guide customers toward relevant dietary categories or products. This is an active direction, not presented here as a deployed medical-advice system.",
      },
    ],
    technologies: [
      "Web application development",
      "Node.js",
      "Express",
      "Internationalization",
      "SEO",
      "Vercel / server hosting",
    ],
    closingNote:
      "The strongest engineering signal is continuity: product, infrastructure and business needs remain part of the same system.",
  },
  {
    id: "coworkflow",
    number: "02",
    title: "coWorkflow",
    kind: "Connected production system",
    headline: "The interface is only the visible edge.",
    summary:
      "A typed full-stack application connecting frontend architecture, authentication, relational data, file storage, scheduled operations and production deployment.",
    detailLead:
      "coWorkflow is evidence of production-oriented full-stack work: each visible interaction depends on contracts across validation, services, data, storage and infrastructure.",
    detailSections: [
      {
        label: "Interface contract",
        title: "Typed inputs cross a validated boundary.",
        body:
          "React and Next.js provide the component architecture. TypeScript, React Hook Form and Zod help keep interface state, form input and server expectations aligned.",
      },
      {
        label: "Application core",
        title: "Identity, APIs and data belong to one flow.",
        body:
          "Authentication, Next.js API routes, PostgreSQL and Drizzle ORM connect the product surface to relational state. TanStack Query manages client/server data flow while Recharts supports data visualization.",
      },
      {
        label: "Operations",
        title: "Storage and schedules continue the workflow.",
        body:
          "Cloudflare R2 supports file storage, cron jobs handle scheduled operations, and Vercel provides the production deployment layer. The result is best understood as a connected system rather than a standalone dashboard.",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Passport.js",
      "Supabase",
      "Cloudflare R2",
      "Cron jobs",
    ],
    closingNote:
      "Its breadth is coherent because every technology answers a production responsibility inside the same application.",
  },
  {
    id: "dvpn",
    number: "03",
    title: "Decentralized VPN research",
    kind: "Privacy architecture research",
    headline: "How much of a route should any one participant know?",
    summary:
      "An investigation into progressive multi-hop routing, distributed trust, node selection and the privacy-performance trade-offs of a decentralized network.",
    detailLead:
      "The research asks whether a route can be constructed progressively so that no single intermediary easily knows both the user and the final destination.",
    detailSections: [
      {
        label: "Route construction",
        title: "The client chooses a depth, not necessarily every hop.",
        body:
          "A client sends traffic to an entry node with a desired hop count. Each participant selects a suitable next node and decrements the counter. When the target depth is reached, the final participant becomes the exit node.",
      },
      {
        label: "Selection",
        title: "Privacy has to coexist with practical routing.",
        body:
          "The architecture explores bandwidth, latency, reputation, reliability and availability as possible inputs to node selection. These criteria expose a real design tension: stronger distribution cannot ignore network performance.",
      },
      {
        label: "Open questions",
        title: "The hard problems remain visible.",
        body:
          "Exit-node responsibility, abuse, logging, traffic correlation, fingerprinting and operator risk are not treated as solved. Traffic obfuscation and multiple exits are research directions that require careful validation.",
      },
      {
        label: "Simulation",
        title: "Docker makes a distributed idea testable locally.",
        body:
          "Multiple Debian containers can represent independent nodes on virtual networks, allowing local investigation of peer communication, route construction, exit behavior and performance without a fleet of physical machines.",
      },
    ],
    technologies: [
      "Docker",
      "Debian containers",
      "Virtual networking",
      "Multi-hop routing",
      "Node selection",
      "Traffic analysis research",
    ],
    closingNote:
      "This is architecture research: the value is in making trust boundaries and unresolved trade-offs explicit.",
  },
  {
    id: "code-execution",
    number: "04",
    title: "Code Execution Platform",
    kind: "Containerized runtime",
    headline: "Run is a lifecycle, not a button.",
    summary:
      "A Next.js and Spring Boot programming environment that routes Python, Java, C and C++ submissions through temporary Docker execution environments.",
    detailLead:
      "The visible editor is the beginning of a backend lifecycle that detects the selected language, prepares an environment, compiles when needed, executes within constraints and removes temporary resources.",
    detailSections: [
      {
        label: "Boundary",
        title: "A submission becomes an execution request.",
        body:
          "The frontend sends source code and language information to a Spring Boot API. The backend resolves the appropriate language path and prepares a temporary Docker environment.",
      },
      {
        label: "Execution",
        title: "Different languages need different lifecycles.",
        body:
          "Python can move directly to execution, while Java, C and C++ require a compilation stage. Standard input, standard output, language-specific environments and execution timeouts form part of the runtime flow.",
      },
      {
        label: "Cleanup",
        title: "Temporary infrastructure must stay temporary.",
        body:
          "Output is captured and returned through the API, then the temporary container can be removed. Cleanup is a first-class lifecycle step rather than an afterthought.",
      },
    ],
    technologies: [
      "Next.js",
      "Spring Boot",
      "Docker",
      "Python",
      "Java",
      "C",
      "C++",
      "REST APIs",
    ],
    closingNote:
      "The project connects interface, process execution and infrastructure while keeping language differences visible in the architecture.",
  },
  {
    id: "falcon-wings",
    number: "05",
    title: "Falcon Wings",
    kind: "Real-business web project",
    headline: "A digital front door for physical production.",
    summary:
      "Website improvements for a custom-printing business in Tangier, translating services, work examples and production steps into a clearer customer journey.",
    detailLead:
      "The work connects brand presentation to a practical path: browse the business’s work, understand the printing process, then start a conversation through WhatsApp.",
    detailSections: [
      {
        label: "Browse",
        title: "The gallery makes physical output legible online.",
        body:
          "Interface, gallery and responsive presentation work help customers understand the range of custom-printing services through a digital surface.",
      },
      {
        label: "Understand",
        title: "Process explanation reduces uncertainty.",
        body:
          "Navigation, services, website structure and production explanation organize the path from initial interest to a clearer understanding of what happens next.",
      },
      {
        label: "Contact",
        title: "The journey ends in a real business channel.",
        body:
          "Official brand integration and WhatsApp contact functionality connect the refined website experience to the company’s customer conversation.",
      },
    ],
    technologies: [
      "Responsive web development",
      "Interface design",
      "Brand integration",
      "Gallery",
      "WhatsApp integration",
      "Customer journey",
    ],
    closingNote:
      "It is another example of adapting software and interface decisions to an operating business rather than an invented brief.",
  },
];

export const projectById = Object.fromEntries(
  projects.map((project) => [project.id, project]),
) as Record<ProjectId, Project>;
