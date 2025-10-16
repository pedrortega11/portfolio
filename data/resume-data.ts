export type WorkExperience = {
  title: string
  company: string
  period: string
  location: string
  responsibilities: string[]
}

export type Language = {
  name: string
  level: string
  certificate?: string
}

export type Publication = {
  title: string
  description: string
  year: string
  link?: string
}

export type ResumeData = {
  personalInfo: {
    name: string
    title: string
    email: string
    location: string
    linkedin: string
    github: string | null
    website: string
    photo?: string
    yearsOfExperience: string
    teamLeadExperience: string
  }
  summary: string[]
  skills: {
    languages: string[]
    architecture: string[]
    cloud: string[]
    data: string[]
    quality: string[]
  }
  experience: WorkExperience[]
  hardSkills: string[]
  softSkills: string[]
  languages: Language[]
  publications: Publication[]
}

const resumeData: ResumeData = {
  personalInfo: {
    name: "Pedro Ortega Moyano",
    title: "Senior Java Developer | AI expert",
    email: "pedrortega11@outlook.com",
    location: "Granada, Spain",
    linkedin: "https://www.linkedin.com/in/pedro-ortega-00000r2d2/",
    github: null,
    website: "https://pedroortega.dev",
    photo: "/images/profile.png",
    yearsOfExperience: "8+ years of coding experience",
    teamLeadExperience: "2+ years as Senior Developer & Architect leading Java/Spring teams",
  },
  summary: [
    "I'm Pedro Ortega Moyano, a **Senior Java Developer | AI expert** with over **8 years of experience** specializing in backend development. I'm passionate about **clean code, solid design principles, and leading teams** toward technical excellence.",
    "I work well under pressure and bring energy, a friendly attitude, and a collaborative spirit to every project. My **strong communication and teamwork skills** enable me to connect effectively with colleagues and stakeholders, driving successful results in demanding environments.",
    "I leverage **AI tools** like GitHub Copilot, ChatGPT, and Claude to enhance productivity and code quality, staying at the forefront of modern development practices.",
  ],
  skills: {
    languages: [
      "Java 21",
      "Spring Boot",
      "Spring MVC",
      "Spring Cloud",
      "Spring Data",
      "Spring Batch",
      "Spring Security",
      "Kafka",
      "SQL",
    ],
    architecture: [
      "Microservices",
      "Hexagonal Architecture",
      "API REST",
      "API First (Swagger/OpenAPI)",
      "SOLID Principles",
      "Clean Architecture",
    ],
    cloud: ["Docker", "Kubernetes", "Jenkins", "Maven", "Nexus", "Sonar"],
    data: ["PostgreSQL", "MySQL", "Oracle", "Hibernate", "JPA", "JDBC"],
    quality: ["JUnit", "Mockito", "TDD", "SCRUM", "Git", "Jira", "Confluence", "Bitbucket"],
  },
  experience: [
    {
      title: "Senior Developer & Architect",
      company: "Izertis",
      period: "February 2023 - April 2025",
      location: "Granada, Spain (Hybrid)",
      responsibilities: [
        "Designed and implemented microservices architecture using Java 21, Spring 6, and hexagonal architecture patterns",
        "Led development of Grupo Caja Rural - RSI project with focus on scalability and maintainability",
        "Implemented API REST services with Spring Security and comprehensive logging using Log4j2 and Kibana",
        "Managed artifact repository with Nexus and implemented CI/CD pipelines with Jenkins",
      ],
    },
    {
      title: "Senior Developer",
      company: "Secutix (ELCA Group)",
      period: "February 2021 - February 2023",
      location: "Granada, Spain (Hybrid)",
      responsibilities: [
        "Developed backend services for FIFA World Cup Qatar 2022 project using Java 17 and Spring framework",
        "Implemented API First approach with Swagger/OpenAPI specifications",
        "Designed and optimized database schemas using PostgreSQL and Hibernate ORM",
        "Collaborated with international teams following SCRUM methodology",
      ],
    },
    {
      title: "Senior Developer",
      company: "Hawkers",
      period: "July 2018 - August 2019",
      location: "Full Remote",
      responsibilities: [
        "Developed microservices using Java 8/11, Spring, and Kafka for event-driven architecture",
        "Implemented Docker containerization and orchestration for deployment",
        "Designed and maintained MySQL databases with Hibernate ORM",
        "Managed CI/CD pipelines using Jenkins and Git version control",
      ],
    },
    {
      title: "Developer",
      company: "BBVA Bank",
      period: "April 2017 - July 2018",
      location: "Madrid, Spain",
      responsibilities: [
        "Developed J2EE applications using Java, JSP, and HTML5/CSS3",
        "Implemented frontend features with Knockout JS, jQuery, and Ajax",
        "Integrated with APX platform for banking services",
        "Collaborated with cross-functional teams using SCRUM methodology",
      ],
    },
    {
      title: "Developer",
      company: "Indra",
      period: "February 2016 - April 2017",
      location: "Ciudad Real, Spain",
      responsibilities: [
        "Developed full-stack applications for Alcampo and E-Leclerc projects",
        "Built REST and SOAP web services using Spring MVC and Spring Boot",
        "Implemented frontend with HTML/CSS, JavaScript, and jQuery",
        "Managed PostgreSQL databases with Hibernate ORM",
      ],
    },
  ],
  hardSkills: [
    "Java 21",
    "Spring Boot",
    "Spring MVC",
    "Spring Cloud",
    "Spring Data",
    "Spring Batch",
    "Spring Security",
    "Microservices",
    "Kafka",
    "Docker",
    "Kubernetes",
    "PostgreSQL",
    "MySQL",
    "Oracle",
    "Hibernate",
    "JPA",
    "REST API",
    "Swagger/OpenAPI",
    "Jenkins",
    "Maven",
    "Git",
    "JUnit",
    "Mockito",
  ],
  softSkills: [
    "Problem Solving",
    "Team Leadership",
    "Architecture Design",
    "Communication",
    "Adaptability",
    "Critical Thinking",
    "Mentoring",
  ],
  languages: [
    {
      name: "Spanish",
      level: "Native",
    },
    {
      name: "English",
      level: "Professional",
    },
  ],
  publications: [],
}

export default resumeData
