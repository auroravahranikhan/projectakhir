/**
 * VINIX SKILL RADAR - Skill Database
 * Data standar industri berdasarkan:
 * - Analisis 50+ job postings (LinkedIn, JobStreet, Glints)
 * - Stack Overflow Developer Survey 2024
 * - Curriculum benchmark bootcamp
 * - Validasi mentor industri Vinix7
 */

const skillCategories = {
  "web-development": {
    id: "web-development",
    name: "Web Development",
    icon: "fa-solid fa-laptop-code",
    description: "Frontend & Backend Development",
    color: "#3B82F6", // Blue
    skills: [
      {
        id: 1,
        name: "HTML",
        category: "Frontend",
        industryStandard: 8,
        description: "Markup language untuk struktur website",
        importance: "high",
        levels: {
          beginner: "1-3: Paham tag dasar (div, p, h1, a, img, form)",
          intermediate: "4-6: Semantic HTML5, forms validation, accessibility basics",
          advanced: "7-10: SEO optimization, meta tags, microdata, web components"
        },
        resources: [
          { title: "MDN HTML Guide", url: "https://developer.mozilla.org/en-US/docs/Web/HTML", type: "docs" },
          { title: "HTML Crash Course", url: "https://www.youtube.com/watch?v=UB1O30fR-EE", type: "video" }
        ]
      },
      {
        id: 2,
        name: "CSS",
        category: "Frontend",
        industryStandard: 8,
        description: "Styling dan layout website",
        importance: "high",
        levels: {
          beginner: "1-3: Selector, color, font, margin/padding, basic layout",
          intermediate: "4-6: Flexbox, Grid, responsive design, CSS variables",
          advanced: "7-10: Animations, transitions, preprocessors (SASS), architecture (BEM)"
        },
        resources: [
          { title: "CSS Tricks", url: "https://css-tricks.com/", type: "article" },
          { title: "Flexbox Froggy", url: "https://flexboxfroggy.com/", type: "interactive" }
        ]
      },
      {
        id: 3,
        name: "JavaScript",
        category: "Frontend",
        industryStandard: 7,
        description: "Programming language untuk interaktivitas web",
        importance: "critical",
        levels: {
          beginner: "1-3: Variables, functions, loops, DOM manipulation dasar",
          intermediate: "4-6: ES6+, async/await, fetch API, event handling",
          advanced: "7-10: Closures, prototypes, design patterns, performance optimization"
        },
        resources: [
          { title: "JavaScript.info", url: "https://javascript.info/", type: "docs" },
          { title: "You Don't Know JS", url: "https://github.com/getify/You-Dont-Know-JS", type: "book" }
        ]
      },
      {
        id: 4,
        name: "React",
        category: "Frontend",
        industryStandard: 7,
        description: "JavaScript library untuk building UI",
        importance: "high",
        levels: {
          beginner: "1-3: Components, JSX, props, basic state",
          intermediate: "4-6: Hooks (useState, useEffect), lifecycle, routing",
          advanced: "7-10: Context API, custom hooks, performance optimization, testing"
        },
        resources: [
          { title: "React Official Docs", url: "https://react.dev/", type: "docs" },
          { title: "React Course - Scrimba", url: "https://scrimba.com/learn/learnreact", type: "course" }
        ]
      },
      {
        id: 5,
        name: "Tailwind CSS",
        category: "Frontend",
        industryStandard: 6,
        description: "Utility-first CSS framework",
        importance: "medium",
        levels: {
          beginner: "1-3: Utility classes, spacing, colors",
          intermediate: "4-6: Responsive design, custom config, dark mode",
          advanced: "7-10: Custom plugins, optimization, design systems"
        },
        resources: [
          { title: "Tailwind Docs", url: "https://tailwindcss.com/docs", type: "docs" },
          { title: "Tailwind Labs YouTube", url: "https://www.youtube.com/@TailwindLabs", type: "video" }
        ]
      },
      {
        id: 6,
        name: "Git & GitHub",
        category: "Tools",
        industryStandard: 7,
        description: "Version control system",
        importance: "critical",
        levels: {
          beginner: "1-3: Clone, commit, push, pull basics",
          intermediate: "4-6: Branching, merging, pull requests, conflict resolution",
          advanced: "7-10: Rebase, cherry-pick, CI/CD integration, Git workflows"
        },
        resources: [
          { title: "Git Handbook", url: "https://guides.github.com/introduction/git-handbook/", type: "docs" },
          { title: "Learn Git Branching", url: "https://learngitbranching.js.org/", type: "interactive" }
        ]
      },
      {
        id: 7,
        name: "PHP",
        category: "Backend",
        industryStandard: 6,
        description: "Server-side scripting language",
        importance: "medium",
        levels: {
          beginner: "1-3: Syntax dasar, variables, functions, arrays",
          intermediate: "4-6: OOP, MVC pattern, database connection",
          advanced: "7-10: Design patterns, security best practices, performance tuning"
        },
        resources: [
          { title: "PHP Official Docs", url: "https://www.php.net/docs.php", type: "docs" },
          { title: "PHP The Right Way", url: "https://phptherightway.com/", type: "guide" }
        ]
      },
      {
        id: 8,
        name: "Laravel",
        category: "Backend",
        industryStandard: 7,
        description: "PHP web application framework",
        importance: "high",
        levels: {
          beginner: "1-3: Routes, controllers, views (Blade), migrations",
          intermediate: "4-6: Eloquent ORM, authentication, middleware, validation",
          advanced: "7-10: API development, queues, events, testing, deployment"
        },
        resources: [
          { title: "Laravel Docs", url: "https://laravel.com/docs", type: "docs" },
          { title: "Laracasts", url: "https://laracasts.com/", type: "course" }
        ]
      },
      {
        id: 9,
        name: "MySQL / Database",
        category: "Backend",
        industryStandard: 7,
        description: "Relational database management",
        importance: "high",
        levels: {
          beginner: "1-3: CRUD operations, basic queries, table creation",
          intermediate: "4-6: Joins, indexes, relationships, normalization",
          advanced: "7-10: Query optimization, transactions, stored procedures, scaling"
        },
        resources: [
          { title: "MySQL Tutorial", url: "https://www.mysqltutorial.org/", type: "docs" },
          { title: "SQL Bolt", url: "https://sqlbolt.com/", type: "interactive" }
        ]
      },
      {
        id: 10,
        name: "REST API",
        category: "Backend",
        industryStandard: 7,
        description: "API design dan implementation",
        importance: "high",
        levels: {
          beginner: "1-3: HTTP methods, JSON, basic endpoints",
          intermediate: "4-6: Authentication (JWT, OAuth), status codes, versioning",
          advanced: "7-10: Rate limiting, caching, documentation (OpenAPI), security"
        },
        resources: [
          { title: "RESTful API Design", url: "https://restfulapi.net/", type: "guide" },
          { title: "Postman Learning", url: "https://learning.postman.com/", type: "docs" }
        ]
      }
    ]
  },

  "ui-ux-design": {
    id: "ui-ux-design",
    name: "UI/UX Design",
    icon: "fa-solid fa-palette",
    description: "User Interface & User Experience Design",
    color: "#EC4899", // Pink
    skills: [
      {
        id: 11,
        name: "Figma",
        category: "Design Tools",
        industryStandard: 8,
        description: "Collaborative design tool",
        importance: "critical",
        levels: {
          beginner: "1-3: Frames, shapes, text, basic components",
          intermediate: "4-6: Auto-layout, variants, prototyping, design systems",
          advanced: "7-10: Advanced prototyping, plugins, collaborative workflows"
        },
        resources: [
          { title: "Figma Official Tutorial", url: "https://help.figma.com/", type: "docs" },
          { title: "Figma for Beginners", url: "https://www.youtube.com/watch?v=FTFaQWZBqQ8", type: "video" }
        ]
      },
      {
        id: 12,
        name: "UI Design Principles",
        category: "Design Theory",
        industryStandard: 8,
        description: "Visual design fundamentals",
        importance: "critical",
        levels: {
          beginner: "1-3: Color theory, typography basics, spacing",
          intermediate: "4-6: Visual hierarchy, contrast, alignment, consistency",
          advanced: "7-10: Design systems, accessibility (WCAG), responsive design"
        },
        resources: [
          { title: "Refactoring UI", url: "https://www.refactoringui.com/", type: "book" },
          { title: "Laws of UX", url: "https://lawsofux.com/", type: "guide" }
        ]
      },
      {
        id: 13,
        name: "UX Research",
        category: "UX Methods",
        industryStandard: 7,
        description: "User research dan testing",
        importance: "high",
        levels: {
          beginner: "1-3: User interviews, surveys, basic usability testing",
          intermediate: "4-6: Personas, user journey mapping, A/B testing",
          advanced: "7-10: Analytics interpretation, research synthesis, heuristic evaluation"
        },
        resources: [
          { title: "Nielsen Norman Group", url: "https://www.nngroup.com/", type: "article" },
          { title: "UX Research Methods", url: "https://www.interaction-design.org/", type: "course" }
        ]
      },
      {
        id: 14,
        name: "Prototyping",
        category: "Design Tools",
        industryStandard: 7,
        description: "Interactive mockups",
        importance: "high",
        levels: {
          beginner: "1-3: Low-fidelity wireframes, clickable prototypes",
          intermediate: "4-6: High-fidelity prototypes, micro-interactions",
          advanced: "7-10: Advanced animations, user flow simulation, testing"
        },
        resources: [
          { title: "Prototyping in Figma", url: "https://help.figma.com/hc/en-us/sections/4403935299351", type: "docs" },
          { title: "ProtoPie Academy", url: "https://academy.protopie.io/", type: "course" }
        ]
      },
      {
        id: 15,
        name: "Wireframing",
        category: "UX Methods",
        industryStandard: 7,
        description: "Layout structure planning",
        importance: "medium",
        levels: {
          beginner: "1-3: Paper sketching, basic digital wireframes",
          intermediate: "4-6: Component-based wireframes, annotations",
          advanced: "7-10: Responsive wireframes, design specifications"
        },
        resources: [
          { title: "Wireframing Guide", url: "https://careerfoundry.com/en/blog/ux-design/wireframing-guide/", type: "guide" }
        ]
      },
      {
        id: 16,
        name: "Design Systems",
        category: "Design Theory",
        industryStandard: 6,
        description: "Scalable design frameworks",
        importance: "medium",
        levels: {
          beginner: "1-3: Understanding components, style guides",
          intermediate: "4-6: Creating component libraries, documentation",
          advanced: "7-10: Governance, versioning, cross-platform systems"
        },
        resources: [
          { title: "Design Systems Handbook", url: "https://www.designbetter.co/design-systems-handbook", type: "book" },
          { title: "Material Design", url: "https://material.io/design", type: "docs" }
        ]
      },
      {
        id: 17,
        name: "Accessibility (A11y)",
        category: "UX Methods",
        industryStandard: 7,
        description: "Inclusive design practices",
        importance: "high",
        levels: {
          beginner: "1-3: Color contrast, font size, alt text",
          intermediate: "4-6: WCAG guidelines, keyboard navigation, screen reader testing",
          advanced: "7-10: ARIA labels, compliance audits, inclusive research"
        },
        resources: [
          { title: "WebAIM", url: "https://webaim.org/", type: "docs" },
          { title: "A11y Project", url: "https://www.a11yproject.com/", type: "guide" }
        ]
      }
    ]
  },

  "mobile-development": {
    id: "mobile-development",
    name: "Mobile Development",
    icon: "fa-solid fa-mobile-screen-button",
    description: "iOS & Android App Development",
    color: "#10B981", // Green
    skills: [
      {
        id: 18,
        name: "React Native",
        category: "Cross-Platform",
        industryStandard: 7,
        description: "Build native apps using React",
        importance: "high",
        levels: {
          beginner: "1-3: Components, navigation, basic styling",
          intermediate: "4-6: Native modules, API integration, state management",
          advanced: "7-10: Performance optimization, native code bridging, deployment"
        },
        resources: [
          { title: "React Native Docs", url: "https://reactnative.dev/docs/getting-started", type: "docs" },
          { title: "React Native Course", url: "https://www.udemy.com/course/react-native-the-practical-guide/", type: "course" }
        ]
      },
      {
        id: 19,
        name: "Flutter",
        category: "Cross-Platform",
        industryStandard: 7,
        description: "Google's UI toolkit for mobile",
        importance: "high",
        levels: {
          beginner: "1-3: Widgets, layouts, basic navigation",
          intermediate: "4-6: State management (Provider, Bloc), Firebase integration",
          advanced: "7-10: Custom animations, platform channels, performance tuning"
        },
        resources: [
          { title: "Flutter Docs", url: "https://docs.flutter.dev/", type: "docs" },
          { title: "Flutter Codelabs", url: "https://docs.flutter.dev/codelabs", type: "interactive" }
        ]
      },
      {
        id: 20,
        name: "Mobile UI/UX",
        category: "Design",
        industryStandard: 7,
        description: "Mobile design patterns",
        importance: "high",
        levels: {
          beginner: "1-3: Touch targets, navigation patterns, basic layouts",
          intermediate: "4-6: Material Design, iOS HIG, responsive layouts",
          advanced: "7-10: Gesture design, micro-interactions, platform-specific patterns"
        },
        resources: [
          { title: "Material Design", url: "https://material.io/", type: "docs" },
          { title: "iOS Human Interface Guidelines", url: "https://developer.apple.com/design/human-interface-guidelines/", type: "docs" }
        ]
      },
      {
        id: 21,
        name: "Mobile APIs",
        category: "Backend Integration",
        industryStandard: 6,
        description: "API consumption in mobile apps",
        importance: "high",
        levels: {
          beginner: "1-3: REST API calls, JSON parsing, basic error handling",
          intermediate: "4-6: Authentication, offline storage, state management",
          advanced: "7-10: GraphQL, real-time data, caching strategies"
        },
        resources: [
          { title: "Mobile API Best Practices", url: "https://restfulapi.net/", type: "guide" }
        ]
      },
      {
        id: 22,
        name: "Firebase",
        category: "Backend Services",
        industryStandard: 6,
        description: "Google's mobile backend platform",
        importance: "medium",
        levels: {
          beginner: "1-3: Authentication, Firestore basics, hosting",
          intermediate: "4-6: Cloud functions, storage, push notifications",
          advanced: "7-10: Security rules, performance monitoring, analytics"
        },
        resources: [
          { title: "Firebase Docs", url: "https://firebase.google.com/docs", type: "docs" },
          { title: "Firebase YouTube", url: "https://www.youtube.com/@Firebase", type: "video" }
        ]
      }
    ]
  },

  "data-analytics": {
    id: "data-analytics",
    name: "Data Analytics",
    icon: "fa-solid fa-chart-pie",
    description: "Data Analysis & Visualization",
    color: "#F59E0B", // Amber
    skills: [
      {
        id: 23,
        name: "Excel / Spreadsheets",
        category: "Tools",
        industryStandard: 8,
        description: "Data manipulation & analysis",
        importance: "critical",
        levels: {
          beginner: "1-3: Formulas (SUM, AVERAGE), sorting, filtering",
          intermediate: "4-6: VLOOKUP, pivot tables, charts, conditional formatting",
          advanced: "7-10: Macros, Power Query, advanced formulas, dashboards"
        },
        resources: [
          { title: "Excel Easy", url: "https://www.excel-easy.com/", type: "docs" },
          { title: "ExcelJet", url: "https://exceljet.net/", type: "guide" }
        ]
      },
      {
        id: 24,
        name: "SQL",
        category: "Database",
        industryStandard: 8,
        description: "Database querying language",
        importance: "critical",
        levels: {
          beginner: "1-3: SELECT, WHERE, ORDER BY, basic aggregations",
          intermediate: "4-6: JOINs, GROUP BY, subqueries, CASE statements",
          advanced: "7-10: Window functions, CTEs, query optimization, performance"
        },
        resources: [
          { title: "Mode SQL Tutorial", url: "https://mode.com/sql-tutorial/", type: "interactive" },
          { title: "SQL Zoo", url: "https://sqlzoo.net/", type: "interactive" }
        ]
      },
      {
        id: 25,
        name: "Python (Data Analysis)",
        category: "Programming",
        industryStandard: 7,
        description: "Python for data manipulation",
        importance: "high",
        levels: {
          beginner: "1-3: Pandas basics, data loading, basic operations",
          intermediate: "4-6: Data cleaning, groupby, merging, visualization (Matplotlib)",
          advanced: "7-10: Advanced Pandas, NumPy, statistical analysis, automation"
        },
        resources: [
          { title: "Pandas Docs", url: "https://pandas.pydata.org/docs/", type: "docs" },
          { title: "Python Data Science Handbook", url: "https://jakevdp.github.io/PythonDataScienceHandbook/", type: "book" }
        ]
      },
      {
        id: 26,
        name: "Data Visualization",
        category: "Visualization",
        industryStandard: 7,
        description: "Creating meaningful charts & dashboards",
        importance: "high",
        levels: {
          beginner: "1-3: Bar charts, line graphs, pie charts",
          intermediate: "4-6: Dashboard design, choosing right chart types, interactivity",
          advanced: "7-10: Advanced visualizations, storytelling with data, tools (Tableau, Power BI)"
        },
        resources: [
          { title: "Data Viz Catalogue", url: "https://datavizcatalogue.com/", type: "guide" },
          { title: "Storytelling with Data", url: "https://www.storytellingwithdata.com/", type: "book" }
        ]
      },
      {
        id: 27,
        name: "Statistics Basics",
        category: "Math & Theory",
        industryStandard: 6,
        description: "Statistical concepts for analysis",
        importance: "medium",
        levels: {
          beginner: "1-3: Mean, median, mode, standard deviation",
          intermediate: "4-6: Probability, distributions, correlation, hypothesis testing",
          advanced: "7-10: Regression, A/B testing, statistical inference"
        },
        resources: [
          { title: "Khan Academy Statistics", url: "https://www.khanacademy.org/math/statistics-probability", type: "course" },
          { title: "StatQuest YouTube", url: "https://www.youtube.com/@statquest", type: "video" }
        ]
      },
      {
        id: 28,
        name: "Tableau / Power BI",
        category: "Visualization",
        industryStandard: 6,
        description: "Business intelligence tools",
        importance: "medium",
        levels: {
          beginner: "1-3: Connecting data, basic charts, filters",
          intermediate: "4-6: Calculated fields, parameters, interactive dashboards",
          advanced: "7-10: Advanced calculations, performance optimization, publishing"
        },
        resources: [
          { title: "Tableau Learning", url: "https://www.tableau.com/learn", type: "course" },
          { title: "Power BI Docs", url: "https://learn.microsoft.com/en-us/power-bi/", type: "docs" }
        ]
      }
    ]
  },

  "general": {
    id: "general",
    name: "General Tech Skills",
    icon: "fa-solid fa-rocket",
    description: "Cross-functional Tech Skills",
    color: "#8B5CF6", // Purple
    skills: [
      {
        id: 29,
        name: "Problem Solving",
        category: "Soft Skills",
        industryStandard: 8,
        description: "Analytical thinking & debugging",
        importance: "critical",
        levels: {
          beginner: "1-3: Basic troubleshooting, searching for solutions",
          intermediate: "4-6: Breaking down problems, systematic debugging",
          advanced: "7-10: Complex problem decomposition, algorithm design"
        },
        resources: [
          { title: "How to Think Like a Programmer", url: "https://www.freecodecamp.org/news/how-to-think-like-a-programmer/", type: "article" }
        ]
      },
      {
        id: 30,
        name: "Communication",
        category: "Soft Skills",
        industryStandard: 8,
        description: "Technical communication & collaboration",
        importance: "critical",
        levels: {
          beginner: "1-3: Basic documentation, asking questions",
          intermediate: "4-6: Clear technical writing, presentations, code reviews",
          advanced: "7-10: Technical leadership, mentoring, stakeholder management"
        },
        resources: [
          { title: "Technical Writing Guide", url: "https://developers.google.com/tech-writing", type: "course" }
        ]
      },
      {
        id: 31,
        name: "Version Control (Git)",
        category: "Tools",
        industryStandard: 8,
        description: "Code versioning & collaboration",
        importance: "critical",
        levels: {
          beginner: "1-3: Clone, commit, push, pull",
          intermediate: "4-6: Branching, merging, pull requests, conflict resolution",
          advanced: "7-10: Git workflows, rebase, cherry-pick, CI/CD"
        },
        resources: [
          { title: "Pro Git Book", url: "https://git-scm.com/book/en/v2", type: "book" },
          { title: "Learn Git Branching", url: "https://learngitbranching.js.org/", type: "interactive" }
        ]
      },
      {
        id: 32,
        name: "Agile / Scrum",
        category: "Methodology",
        industryStandard: 6,
        description: "Project management methodology",
        importance: "medium",
        levels: {
          beginner: "1-3: Understanding sprints, stand-ups, backlogs",
          intermediate: "4-6: Sprint planning, retrospectives, estimation",
          advanced: "7-10: Scrum master skills, scaling agile, metrics"
        },
        resources: [
          { title: "Scrum Guide", url: "https://scrumguides.org/", type: "docs" },
          { title: "Atlassian Agile Coach", url: "https://www.atlassian.com/agile", type: "guide" }
        ]
      },
      {
        id: 33,
        name: "Testing & QA",
        category: "Quality Assurance",
        industryStandard: 7,
        description: "Software testing practices",
        importance: "high",
        levels: {
          beginner: "1-3: Manual testing, bug reporting",
          intermediate: "4-6: Test cases, unit testing basics, automation",
          advanced: "7-10: TDD, integration testing, CI/CD testing, performance testing"
        },
        resources: [
          { title: "Software Testing Help", url: "https://www.softwaretestinghelp.com/", type: "guide" }
        ]
      }
    ]
  }
};

/**
 * Get all skills from a specific category
 * @param {string} categoryId - Category ID
 * @returns {Array} Array of skills
 */
function getSkillsByCategory(categoryId) {
  return skillCategories[categoryId]?.skills || [];
}

/**
 * Get category information
 * @param {string} categoryId - Category ID
 * @returns {Object} Category object
 */
function getCategoryInfo(categoryId) {
  const category = skillCategories[categoryId];
  return {
    id: category.id,
    name: category.name,
    icon: category.icon,
    description: category.description,
    color: category.color,
    skillCount: category.skills.length
  };
}

/**
 * Calculate gap for a skill
 * @param {number} userRating - User's self-rating (1-10)
 * @param {number} industryStandard - Industry standard (1-10)
 * @returns {Object} Gap analysis
 */
function calculateSkillGap(userRating, industryStandard) {
  const gap = userRating - industryStandard;
  let status, priority, message;

  if (gap >= 0) {
    status = "on-par";
    priority = "low";
    message = "Great! You meet or exceed industry standards.";
  } else if (gap >= -2) {
    status = "close";
    priority = "medium";
    message = "You're close! A bit more practice to reach the standard.";
  } else if (gap >= -4) {
    status = "gap";
    priority = "high";
    message = "Focus area. Prioritize learning this skill.";
  } else {
    status = "critical";
    priority = "critical";
    message = "Critical gap. This should be your top priority.";
  }

  return {
    gap,
    status,
    priority,
    message,
    percentage: Math.round((userRating / industryStandard) * 100)
  };
}

/**
 * Get recommended learning path based on gaps
 * @param {Array} assessmentResults - Array of {skillId, rating}
 * @param {string} categoryId - Category ID
 * @returns {Array} Sorted array of recommendations
 */
function getRecommendations(assessmentResults, categoryId) {
  const skills = getSkillsByCategory(categoryId);
  
  const recommendations = assessmentResults.map(result => {
    const skill = skills.find(s => s.id === result.skillId);
    if (!skill) return null;

    const gapAnalysis = calculateSkillGap(result.rating, skill.industryStandard);
    
    return {
      skill: skill.name,
      currentRating: result.rating,
      targetRating: skill.industryStandard,
      gap: gapAnalysis.gap,
      priority: gapAnalysis.priority,
      status: gapAnalysis.status,
      resources: skill.resources,
      importance: skill.importance
    };
  }).filter(Boolean);

  // Sort by priority (critical > high > medium > low)
  const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
  return recommendations.sort((a, b) => {
    if (a.priority !== b.priority) {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    // If same priority, sort by gap (bigger gap first)
    return a.gap - b.gap;
  });
}

/**
 * Get suitable job roles based on assessment
 * @param {Array} assessmentResults - Array of {skillId, rating}
 * @param {string} categoryId - Category ID
 * @returns {Array} Job role recommendations with fit percentage
 */
function getJobRoleRecommendations(assessmentResults, categoryId) {
  // Job roles dengan required skills
  const jobRoles = {
    "web-development": [
      {
        title: "Junior Frontend Developer",
        requiredSkills: [
          { id: 1, minRating: 7 }, // HTML
          { id: 2, minRating: 7 }, // CSS
          { id: 3, minRating: 6 }, // JavaScript
          { id: 4, minRating: 5 }  // React
        ]
      },
      {
        title: "Junior Full Stack Developer",
        requiredSkills: [
          { id: 3, minRating: 6 }, // JavaScript
          { id: 7, minRating: 6 }, // PHP
          { id: 8, minRating: 6 }, // Laravel
          { id: 9, minRating: 6 }  // MySQL
        ]
      },
      {
        title: "UI Developer",
        requiredSkills: [
          { id: 1, minRating: 8 }, // HTML
          { id: 2, minRating: 8 }, // CSS
          { id: 5, minRating: 6 }  // Tailwind
        ]
      }
    ],
    "ui-ux-design": [
      {
        title: "Junior UI Designer",
        requiredSkills: [
          { id: 11, minRating: 7 }, // Figma
          { id: 12, minRating: 7 }  // UI Principles
        ]
      },
      {
        title: "Junior UX Designer",
        requiredSkills: [
          { id: 13, minRating: 6 }, // UX Research
          { id: 14, minRating: 6 }, // Prototyping
          { id: 15, minRating: 6 }  // Wireframing
        ]
      },
      {
        title: "Product Designer",
        requiredSkills: [
          { id: 11, minRating: 7 }, // Figma
          { id: 12, minRating: 7 }, // UI Principles
          { id: 13, minRating: 6 }  // UX Research
        ]
      }
    ],
    "mobile-development": [
      {
        title: "Junior React Native Developer",
        requiredSkills: [
          { id: 18, minRating: 6 }, // React Native
          { id: 21, minRating: 5 }  // Mobile APIs
        ]
      },
      {
        title: "Junior Flutter Developer",
        requiredSkills: [
          { id: 19, minRating: 6 }, // Flutter
          { id: 21, minRating: 5 }  // Mobile APIs
        ]
      }
    ],
    "data-analytics": [
      {
        title: "Junior Data Analyst",
        requiredSkills: [
          { id: 23, minRating: 7 }, // Excel
          { id: 24, minRating: 7 }, // SQL
          { id: 26, minRating: 6 }  // Data Viz
        ]
      },
      {
        title: "Business Intelligence Analyst",
        requiredSkills: [
          { id: 24, minRating: 7 }, // SQL
          { id: 26, minRating: 7 }, // Data Viz
          { id: 28, minRating: 6 }  // Tableau/Power BI
        ]
      }
    ],
    "general": [
      {
        title: "Technical Support Specialist",
        requiredSkills: [
          { id: 29, minRating: 7 }, // Problem Solving
          { id: 30, minRating: 7 }  // Communication
        ]
      }
    ]
  };

  const roles = jobRoles[categoryId] || [];
  
  return roles.map(role => {
    let totalMatch = 0;
    let matchedSkills = 0;

    role.requiredSkills.forEach(required => {
      const userSkill = assessmentResults.find(r => r.skillId === required.id);
      if (userSkill) {
        if (userSkill.rating >= required.minRating) {
          totalMatch += 100;
          matchedSkills++;
        } else {
          // Partial credit if close
          const percentage = (userSkill.rating / required.minRating) * 100;
          totalMatch += percentage;
        }
      }
    });

    const fitPercentage = Math.round(totalMatch / role.requiredSkills.length);

    return {
      title: role.title,
      fitPercentage,
      matchedSkills,
      totalSkills: role.requiredSkills.length,
      suitable: fitPercentage >= 70
    };
  }).sort((a, b) => b.fitPercentage - a.fitPercentage);
}

// Export untuk digunakan di file lain
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    skillCategories,
    getSkillsByCategory,
    getCategoryInfo,
    calculateSkillGap,
    getRecommendations,
    getJobRoleRecommendations
  };
}