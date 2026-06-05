// import ogCard from "/og-images/og-card.png";
import avatarSamkit from "~/assets/Images/testimonials/samkit-jain.webp";
import avatarJijo from "~/assets/Images/testimonials/jijo-bose.webp";

const RESUME_LINK: string = "https://drive.google.com/file/d/1WQ22Wp_rAZKw3HHLZaaJ7deYoQtKWr3U/view?usp=drive_link";

interface IConfig {
  app: {
    site_name: string;
    twitter_handle: string;
    author: string;
    keywords: string;
    description: string;
    long_description: string;
  };
  me: {
    avatar: string;
    name: string;
    about: string | string[];
    job: string;
    started: string;
    yearsOfExperience: string | number;
    stack: string;
    hobby: string;
    projectLink: string;
    resumeLink: string;
  };
  about: {
    workExperiences: WorkExperienceObj[];
    educationDetails: EducationObj[];
    skills: SkillObj[];
  };
  website: string;
  pages: LinkObj[];
  socials: {
    [name: string]: string;
  };
  projects: ProjectObj[];
  testimonials: TestimonialsObj[];
  og: {
    image: string;
  };
}

interface ProjectObj {
  appName: string;
  url: string;
  tags: string[];
  about: string;
}

interface LinkObj {
  title: string;
  url: string;
  external?: boolean;
  displayInDrawerOnly?: boolean;
}

interface WorkExperienceObj {
  title: string;
  company: string;
  years: string;
  contributions: string[];
}

interface EducationObj {
  title: string;
  institute: string;
  address: string;
  years: string;
}

interface SkillObj {
  title: string;
  icon?: string;
  svg?: string;
}

interface TestimonialsObj {
  avatar: any;
  role: string;
  name: string;
  message: string;
  link: string;
}

const AboutMe: string[] = [
  "Fullstack and mobile engineer with 9 years of experience.",
  "Specialist in web and mobile architectures: REST APIs, microservices, MVVM, and Clean Architecture.",
  "Expert in health, insurance, and fintech with a strong application security mindset.",
  "I design and build React, Angular, Spring Boot, Node.js, iOS SwiftUI, and Android Jetpack Compose applications.",
];

const Pages: LinkObj[] = [
  {
    title: "Home",
    url: "/",
  },
  {
    title: "Profile",
    url: "/profile",
  },
  {
    title: "Blog",
    url: "/blogs",
  },
  {
    title: "Projects",
    url: "/projects",
  },
  {
    title: "Resume",
    url: RESUME_LINK,
    external: true,
  },
  {
    title: "GitHub",
    url: "https://github.com/razac-toure",
    external: true,
    displayInDrawerOnly: true,
  },
  {
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/toure-razac",
    external: true,
    displayInDrawerOnly: true,
  },
  

  {
    title: "rt@razactoure.fr",
    url: "mailto:rt@razactoure.fr",
    external: true,
    displayInDrawerOnly: true,
  },
];

const WorkExperiences: WorkExperienceObj[] = [
  {
    years: "January 2025 - Present",
    title: "Senior Engineer (Freelance)",
    company: "Malakoff Humanis",
    contributions: [
      "Architecting cloud-native applications on GCP and AWS with scalable, secure microservices.",
      "Building Spring Boot/Hibernate microservices and resilient APIs with NestJS and FastAPI.",
      "Delivering smooth user interfaces with React.js, Redux, Angular, and TypeScript.",
      "Automating Kubernetes/Docker/Jenkins deployments and implementing efficient CI/CD pipelines.",
      "Securing access and containers with JWT, OAuth2, and strong DevOps practices.",
      "Leading technical teams, training in DevOps best practices, and guiding project delivery.",
      "Monitoring performance and observability with Kibana to ensure availability and resilience.",
    ],
  },
  {
    years: "January 2024 - January 2025",
    title: "Data Engineer",
    company: "Malakoff Humanis",
    contributions: [
      "Integrating Agirc-Arrco APIs and automating secure XML data retrieval.",
      "Orchestrating parallel processing for high-volume data ingestion.",
      "Splitting XML files, running parallel Bash scripts, and bulk-loading SQL databases.",
      "Developing stored procedures to normalize, clean, and validate imported data.",
      "Designing a transformation pipeline for technical, staging, and business tables.",
      "Automating flat-file generation in the required RNI format.",
      "Implementing traceability, anomaly tracking, and reporting for business operations.",
    ],
  },
  {
    years: "December 2023 - January 2024",
    title: "Software Engineer - Mobile iOS/Android",
    company: "Malakoff Humanis",
    contributions: [
      "Contributing to the development and evolution of iOS and Android mobile apps for over 2 million members.",
      "Adding secure features via REST APIs and optimizing application performance.",
      "Supporting application maintenance and releases in a quality-driven Agile environment.",
      "Collaborating with the product team to improve user experience and security.",
    ],
  },
  {
    years: "January 2021 - October 2023",
    title: "Full Stack Engineer",
    company: "Bank of Africa - Groupe Bank of Africa",
    contributions: [
      "Developing and evolving BOA banking mobile apps deployed across multiple African subsidiaries.",
      "Implementing account viewing, transfers, secure authentication, and digital services.",
      "Integrating REST APIs, optimizing app performance, and continuously improving user experience.",
      "Contributing to application maintenance and software quality for iOS and Android apps.",
      "Working in an Agile environment with a strong emphasis on reliability, security, and performance.",
    ],
  },
  {
    years: "July 2019 - December 2021",
    title: "Senior Developer / Web & Mobile Developer",
    company: "OPISMS SARL",
    contributions: [
      "Responsible for maintenance, updates, and feature development for the electronic vaccination record platform.",
      "Web development with PHP/MySQL, HTML, Bootstrap, and jQuery for OPICARE and OPIS Subscription Management.",
      "Designing mobile apps in Kotlin and Swift using Storyboard and XIB for digital services.",
      "Managing Linux administration and network infrastructure during internship and integration periods.",
      "Working hybrid and on-site in Côte d’Ivoire with a focus on quality, performance, and user experience.",
    ],
  },
];

const EducationDetails: EducationObj[] = [
  {
    title: "CKA Certification – Kubernetes Administrator",
    institute: "Certification in progress",
    address: "",
    years: "Ongoing",
  },
  {
    title: "Computer Science Engineering",
    institute: "Engineering institution",
    address: "",
    years: "2015",
  },
  {
    title: "Telecom & IT Networks",
    institute: "Higher education institution",
    address: "",
    years: "2013",
  },
];

const Skills: SkillObj[] = [
  { title: "React.js", icon: "react-plain group-hover:bg-black p-1 rounded-full" },
  { title: "React Native", icon: "react-original" },
  { title: "Angular", icon: "angularjs-plain" },
  { title: "Next.js", icon: "nextjs-plain bg-white font-normal rounded-full" },
  { title: "Spring Boot", icon: "spring-plain" },
  { title: "Node.js", icon: "nodejs-plain-wordmark p-1 group-hover:bg-slate-800 rounded-full" },
  { title: "Java", icon: "java-plain" },
  { title: "Kotlin", icon: "kotlin-plain" },
  { title: "Swift", icon: "swift-plain" },
  { title: "SwiftUI", icon: "swift-plain" },
  { title: "Jetpack Compose", icon: "android-plain" },
  { title: "Docker", icon: "docker-plain" },
  { title: "Kubernetes", icon: "kubernetes-plain" },
  { title: "Terraform", icon: "terraform-plain" },
  { title: "OAuth2", icon: "oauth" },
  { title: "JWT", icon: "json-web-token" },
  { title: "PostgreSQL", icon: "postgresql-plain" },
  { title: "MongoDB", icon: "mongodb-plain" },
  { title: "CI/CD", icon: "gitlab" },
  { title: "Jenkins", icon: "jenkins-plain" },
  { title: "SonarQube", icon: "sonarqube-plain" },
  { title: "Git", icon: "github-original bg-white font-normal rounded-full" },
];

const Testimonials: TestimonialsObj[] = [
  {
    avatar: avatarJijo.src,
    role: "Senior Software Developer at Saeloun",
    name: "Jijo Bose",
    message: `I have worked with Sanjib to build a desktop app built using ElectronJS. 
    
    Sanjib possesses a deep understanding of the Ruby on Rails, ElectronJS and Typescript. He consistently wrote clean, maintainable, and well-documented code, adhering to best practices and industry standards.`,
    link: "https://www.linkedin.com/in/sanjibroy360/details/recommendations",
  },
  {
    avatar: avatarSamkit.src,
    role: "Principal Engineer at Juvoxa",
    name: "Samkit Jain",
    message:
      "Sanjib showed tremendous growth during his tenure at Juvoxa. He is a quick learner and knows JavaScript very well. Able to convert Figma designs into reusable components to the T and regularly employed code optimisation techniques. Apart from the technical requirements, he also showcased managerial qualities by leading sprints for new product features.",
    link: "https://www.linkedin.com/in/sanjibroy360/details/recommendations",
  },
];

const Projects: ProjectObj[] = [
  {
    appName: "ASAP Modernization",
    url: "#",
    about: "Modernizing a legacy J2EE application into Angular 19 and Spring Boot.",
    tags: ["Angular", "Spring Boot", "Docker", "Kubernetes"],
  },
  {
    appName: "CI/CD Observability Platform",
    url: "#",
    about: "Centralized platform to monitor Jenkins builds, SonarQube, and pipeline health.",
    tags: ["React.js", "Node.js", "Docker", "SonarQube"],
  },
  {
    appName: "Health Insurance / Services Mobile App",
    url: "#",
    about: "iOS/Android mobile app for members consuming REST APIs with MVVM architecture.",
    tags: ["Kotlin", "SwiftUI", "Jetpack Compose", "MVVM"],
  },
  {
    appName: "MyMHSanté",
    url: "#",
    about: "Health services mobile app for members, managing reimbursements and digital documents.",
    tags: ["SwiftUI", "Kotlin", "REST API", "CI/CD"],
  },
  {
    appName: "World Virtual Banking",
    url: "#",
    about: "E-money platform for Banque de l’Habitat with Angular backoffice and Spring Boot backend.",
    tags: ["Java", "Angular", "Spring Boot", "AWS"],
  },
];

export const Config: IConfig = {
  app: {
    author: "Abdoul Razac TOURE",
    site_name: "Abdoul Razac TOURE",
    twitter_handle: "@razac_toure",
    description: `Fullstack and mobile engineer with 9 years of experience, specializing in React/Angular, Spring Boot/Node.js, iOS SwiftUI, and Android Jetpack Compose. I deliver high-performance solutions for health, insurance, and fintech domains.`,
    long_description: `I am Abdoul Razac TOURE, a fullstack and mobile engineer with 9 years of experience. I design and build secure, scalable web and mobile applications for healthcare, insurance, and fintech industries. My expertise includes Angular, React, Spring Boot, Node.js, Kotlin, SwiftUI, Jetpack Compose, Docker, Kubernetes, CI/CD, and microservices architecture.`,
    keywords:
      "Abdoul Razac TOURE, fullstack engineer, mobile developer, React, Angular, Spring Boot, Node.js, Kotlin, SwiftUI, Jetpack Compose, Kubernetes, fintech, insurance, healthcare, portfolio",
  },
  me: {
    avatar: "/src/assets/Images/avatar.webp",
    name: "Abdoul Razac TOURE",
    about: AboutMe,
    job: "Fullstack and Mobile Engineer",
    started: "2017-01-01",
    yearsOfExperience: 9,
    stack: "React/Angular · Spring Boot/Node.js · iOS SwiftUI · Android Jetpack Compose",
    hobby: "Software and mobile architecture",
    projectLink: "/projects",
    resumeLink: RESUME_LINK,
  },
  about: {
    workExperiences: WorkExperiences,
    educationDetails: EducationDetails,
    skills: Skills,
  },
  website: "https://razactoure.fr",
  pages: Pages,
  socials: {
    GitHub: "https://github.com/razac-toure",
    LinkedIn: "https://www.linkedin.com/in/toure-razac",
    Email: "mailto:rt@razactoure.fr",
    
  },
  projects: Projects,
  testimonials: Testimonials,
  og: {
    image: "/og/og-card.png",
  },
};
