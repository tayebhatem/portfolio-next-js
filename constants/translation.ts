import { LanguageType } from "@/types";

export const headerTranslation = (language: LanguageType) => {
  const translations = {
    en: {
      home: "Home",
      technologies: "Technologies",
      about: "About",
      projects: "Projects",
      contact: "Hire me",
    },
    fr: {
      home: "Accueil",
      technologies: "Technologies",
      about: "À propos",
      projects: "Projets",
      contact: "Embauchez moi",
    },

  };

  return translations[language.id] || translations.en; 
};

export const homeSectionTranslation = (language: LanguageType) => {
    const translations = {
      en: {
        title: "I'm a",
        words: ["web developer", "mobile developer"],
        description: "I am a passionate and dedicated web and mobile developer, creating dynamic and user-friendly digital solutions. My expertise lies in crafting responsive websites and intuitive mobile applications that not only meet user needs but also drive business success.",
        downloadCv: "Resume",
        hireMe:'Hire me'
      },
      fr: {
        title: "Je suis un",
        words: ["développeur web", "développeur mobile"],
        description: "Je suis un développeur web et mobile passionné et dévoué, créant des solutions numériques dynamiques et conviviales. Mon expertise réside dans la création de sites web réactifs et d'applications mobiles intuitives qui répondent non seulement aux besoins des utilisateurs, mais contribuent également au succès des entreprises.",
        downloadCv: "CV",
        hireMe:'Embauche moi'
      },
      
    };
  
    return translations[language.id] || translations.en;
  };

  export const technologiesSectionTranslation = (language: LanguageType) => {
    const translations = {
      en: {
        title: "Technologies",
        description: "Technologies I've used in my projects",
      },
      fr: {
        title: "Technologies",
        description: "Technologies que j'ai utilisées dans mes projets",
      },
    
    };
  
    return translations[language.id] || translations.en;
  };


  export const aboutSectionTranslation = (language: LanguageType) => {
    const translations = {
      en: {
        title: "About",
        description: "Information about my profile",
        educationTitle: "Education",
        experienceTitle: "Experience",
        skillsTitle: "Skills",
        jobTitle: "Full Stack Software Developer",
        profile:
          "Full Stack Software Developer with a Master's degree in Software Engineering, specialized in designing and building web, mobile and desktop applications. Experienced in frontend and backend development, UI/UX design, API integration and database management. Proficient with modern development technologies and able to design software solutions tailored to user needs. Autonomous and rigorous, with strong analytical and problem-solving skills.",
        education: [
          {
            degree: "Master's degree in Software Engineering",
            years: "2020-2022",
            institution: "Ibn Khaldoun University - Tiaret",
          },
          {
            degree: "Bachelor's degree in Computer Systems",
            years: "2017-2020",
            institution: "Ibn Khaldoun University - Tiaret",
          },
        ],
        experience: [
          {
            title: "Full Stack Developer — EduConnectUp",
            years: "Jun 2025 - Present",
            details: [
              "Built a digital platform for recruitment and application management.",
              "Frontend: Next.js, React, TypeScript and Material UI.",
              "Backend: Supabase, PostgreSQL, REST APIs, Edge Functions, Webhooks.",
              "UI/UX design and interactive Figma mockups; responsive interfaces.",
              "Authentication, roles and permissions; dashboards for each user type.",
              "Stripe and AI integrations, SEO optimization, testing, maintenance.",
            ],
            description:
              "Design and development of a digital platform for recruitment and application management. Frontend with Next.js, React, TypeScript and Material UI; backend with Supabase and PostgreSQL. UI/UX design and interactive mockups in Figma, REST APIs, Edge Functions and Webhooks, authentication with roles and permissions, dashboards for candidates, recruiters and companies, Stripe and AI integrations, and SEO optimization.",
          },
          {
            title: "Full Stack Developer — Study Contact",
            years: "Feb 2025 - Jan 2026 · Algiers",
            details: [
              "Built and maintained web applications (Next.js, React, TypeScript).",
              "Frontend and backend features with responsive interfaces (NextUI).",
              "Database integration, services and REST APIs with Appwrite.",
              "Bug fixing, performance optimization and continuous improvement.",
            ],
            description:
              "Development and maintenance of web applications: frontend and backend features, modern responsive interfaces, database integration, services and APIs, bug fixing and performance optimization. Stack: Next.js, React, TypeScript, Appwrite, NextUI.",
          },
          {
            title: "Frontend Developer (Internship) — Vosyn",
            years: "Jan 2025 - Apr 2025",
            details: [
              "Developed and improved user interfaces with Next.js and JavaScript.",
              "Built reusable UI components with Material UI (MUI).",
              "Analyzed and fixed frontend bugs, display and behavior issues.",
              "Improved the user experience; source control with Git and GitHub.",
            ],
            description:
              "Developed and improved user interfaces with Next.js and JavaScript, built reusable UI components with Material UI (MUI), fixed frontend bugs and display issues, and optimized the user experience. Source control with Git and GitHub.",
          },
          {
            title: "Computer Science Teacher — Groupement Scolaire Kateb",
            years: "Jan 2024 - Jul 2024 · Algiers",
            details: [
              "Taught the fundamentals of algorithmics and programming logic.",
              "Trained students in Python programming, including desktop GUI apps.",
              "Introduced relational database design and management with SQL.",
              "Supervised students on practical projects and problem solving.",
            ],
            description:
              "Taught algorithmics, programming logic and Python. Supervised students in designing and building applications, including desktop GUIs with Python, and introduced relational database design and management with SQL.",
          },
        ]
        
      },

      fr: {
        title: "À propos",
        description: "Informations sur mon profil",
        educationTitle: "Éducation",
        experienceTitle: "Expérience",
        skillsTitle: "Compétences",
        jobTitle: "Développeur logiciel Full Stack",
        profile:
          "Développeur logiciel Full Stack titulaire d'un Master en Génie logiciel, spécialisé dans la conception et le développement d'applications web, mobiles et desktop. Expérience en développement frontend et backend, conception UI/UX, intégration d'API et gestion de bases de données. Maîtrise des technologies modernes de développement et capacité à concevoir des solutions logicielles adaptées aux besoins des utilisateurs. Autonome et rigoureux, doté d'un bon esprit d'analyse et de solides compétences en résolution de problèmes.",
        education: [
          {
            degree: "Master en Génie Logiciel",
            years: "2020-2022",
            institution: "Université Ibn Khaldoun - Tiaret",
          },
          {
            degree: "Licence en Systèmes Informatiques",
            years: "2017-2020",
            institution: "Université Ibn Khaldoun - Tiaret",
          },
        ],
        experience: [
          {
            title: "Développeur Full Stack — EduConnectUp",
            years: "Juin 2025 - Aujourd'hui",
            details: [
              "Développement d'une plateforme de recrutement et de gestion des candidatures.",
              "Frontend : Next.js, React, TypeScript et Material UI.",
              "Backend : Supabase, PostgreSQL, API REST, fonctions Edge, Webhooks.",
              "Conception UI/UX et maquettes interactives Figma ; interfaces responsives.",
              "Authentification, rôles et permissions ; tableaux de bord par profil.",
              "Intégration de Stripe et de l'IA, optimisation SEO, tests, maintenance.",
            ],
            description:
              "Conception et développement d'une plateforme numérique dédiée au recrutement et à la gestion des candidatures. Frontend avec Next.js, React, TypeScript et Material UI ; backend avec Supabase et PostgreSQL. Conception UI/UX et maquettes interactives avec Figma, API REST, fonctions Edge et Webhooks, authentification avec rôles et permissions, tableaux de bord pour les candidats, recruteurs et entreprises, intégration de Stripe et de solutions d'IA, et optimisation SEO.",
          },
          {
            title: "Développeur Full Stack — Study Contact",
            years: "Févr. 2025 - Janv. 2026 · Alger",
            details: [
              "Développement et maintenance d'applications web (Next.js, React, TypeScript).",
              "Fonctionnalités frontend et backend, interfaces responsives (NextUI).",
              "Intégration de bases de données, services et API REST avec Appwrite.",
              "Correction de bugs, optimisation des performances, amélioration continue.",
            ],
            description:
              "Développement et maintenance d'applications web : fonctionnalités frontend et backend, interfaces modernes et responsives, intégration de bases de données, services et API, correction de bugs et optimisation des performances. Stack : Next.js, React, TypeScript, Appwrite, NextUI.",
          },
          {
            title: "Développeur Frontend (Stage) — Vosyn",
            years: "Janv. 2025 - Avr. 2025",
            details: [
              "Développement et amélioration des interfaces avec Next.js et JavaScript.",
              "Création de composants UI réutilisables avec Material UI (MUI).",
              "Analyse et correction des bugs frontend, d'affichage et de comportement.",
              "Optimisation de l'expérience utilisateur ; code géré avec Git et GitHub.",
            ],
            description:
              "Développement et amélioration des interfaces utilisateur avec Next.js et JavaScript, création de composants UI réutilisables avec Material UI (MUI), correction de bugs et d'anomalies d'affichage, et optimisation de l'expérience utilisateur. Gestion du code source avec Git et GitHub.",
          },
          {
            title: "Professeur d'informatique — Groupement Scolaire Kateb",
            years: "Janv. 2024 - Juil. 2024 · Alger",
            details: [
              "Enseignement de l'algorithmique et de la logique de programmation.",
              "Formation à la programmation Python, dont des applications desktop.",
              "Initiation à la conception et à la gestion de bases de données avec SQL.",
              "Encadrement des étudiants sur des projets pratiques.",
            ],
            description:
              "Enseignement de l'algorithmique, de la logique de programmation et de Python. Encadrement des étudiants dans la conception et le développement d'applications, dont des interfaces graphiques desktop avec Python, et initiation à la conception et à la gestion de bases de données relationnelles avec SQL.",
          },
        ],
      },
   
    };
  
    return translations[language.id] || translations.en;
  };

  export const projectsSectionTranslation = (language: LanguageType) => {
    const translations = {
      en: {
        title: "Projects",
        description: "Projects I've built recently",
      },
      fr: {
        title: "Projets",
        description: "Projets que j'ai réalisés récemment",
      }

    }

    return translations[language.id] || translations.en;
    }
    export const contactSectionTranslation = (language: LanguageType) => {
        const translations = {
          en: {
            title: "Hire me",
            description: "Get in touch with me",
          },
          fr: {
            title: "Embauchez moi",
            description: "Prenez contact avec moi",
          },
         
        };
      
        return translations[language.id] || translations.en;
      };
      
