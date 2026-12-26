
const technologies = {
  React: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    color: "#61DAFB",
  },

  "Next.js": {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    color: "#FFFFFF",
  },

  Vue: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
    color: "#42B883",
  },

  Angular: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
    color: "#DD0031",
  },

  Java: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    color: "#F89820",
  },

  "Spring Boot": {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
    color: "#6DB33F",
  },

  "Node.js": {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    color: "#339933",
  },

  Express: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    color: "#FFFFFF",
  },

  MongoDB: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    color: "#47A248",
  },

  MySQL: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    color: "#4479A1",
  },

  PostgreSQL: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    color: "#336791",
  },

  Redis: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
    color: "#DC382D",
  },

  Docker: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    color: "#2496ED",
  },

  Kubernetes: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
    color: "#326CE5",
  },

  "Tailwind CSS": {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
    color: "#06B6D4",
  },

  JavaScript: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    color: "#F7DF1E",
  },

  TypeScript: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    color: "#3178C6",
  },

  Python: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    color: "#3776AB",
  },
};

export default technologies;









// const DEVICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

// const icon = (slug, variant = "original") =>
//   `${DEVICON_BASE}/${slug}/${slug}-${variant}.svg`;

// const techList = [

//   // ---------- Frontend ----------
//   { name: "React", slug: "react", color: "#61DAFB", category: "Frontend" },
//   { name: "Next.js", slug: "nextjs", color: "#FFFFFF", category: "Frontend" },
//   { name: "Vue", slug: "vuejs", color: "#42B883", category: "Frontend" },
//   { name: "Nuxt.js", slug: "nuxtjs", color: "#00DC82", category: "Frontend" },
//   { name: "Angular", slug: "angularjs", color: "#DD0031", category: "Frontend" },
//   { name: "Svelte", slug: "svelte", color: "#FF3E00", category: "Frontend" },
//   { name: "SolidJS", slug: "solidjs", variant: "plain", color: "#2C4F7C", category: "Frontend" },
//   { name: "Gatsby", slug: "gatsby", color: "#663399", category: "Frontend" },
//   { name: "Remix", slug: "remix", variant: "plain", color: "#FFFFFF", category: "Frontend" },
//   { name: "Astro", slug: "astro", variant: "plain", color: "#FF5D01", category: "Frontend" },
//   { name: "jQuery", slug: "jquery", color: "#0769AD", category: "Frontend" },
//   { name: "Redux", slug: "redux", color: "#764ABC", category: "Frontend" },

//   // ---------- Styling ----------
//   { name: "Tailwind CSS", slug: "tailwindcss", variant: "plain", color: "#06B6D4", category: "Styling" },
//   { name: "Sass", slug: "sass", color: "#CC6699", category: "Styling" },
//   { name: "Bootstrap", slug: "bootstrap", color: "#7952B3", category: "Styling" },
//   { name: "CSS3", slug: "css3", color: "#1572B6", category: "Styling" },
//   { name: "HTML5", slug: "html5", color: "#E34F26", category: "Styling" },
//   { name: "Figma", slug: "figma", color: "#F24E1E", category: "Styling" },

//   // ---------- Languages ----------
//   { name: "JavaScript", slug: "javascript", color: "#F7DF1E", category: "Language" },
//   { name: "TypeScript", slug: "typescript", color: "#3178C6", category: "Language" },
//   { name: "Python", slug: "python", color: "#3776AB", category: "Language" },
//   { name: "Java", slug: "java", color: "#F89820", category: "Language" },
//   { name: "Go", slug: "go", variant: "original-wordmark", color: "#00ADD8", category: "Language" },
//   { name: "Rust", slug: "rust", variant: "plain", color: "#DEA584", category: "Language" },
//   { name: "C++", slug: "cplusplus", color: "#00599C", category: "Language" },
//   { name: "C", slug: "c", color: "#A8B9CC", category: "Language" },
//   { name: "C#", slug: "csharp", color: "#239120", category: "Language" },
//   { name: "PHP", slug: "php", color: "#777BB4", category: "Language" },
//   { name: "Ruby", slug: "ruby", color: "#CC342D", category: "Language" },
//   { name: "Kotlin", slug: "kotlin", color: "#7F52FF", category: "Language" },
//   { name: "Swift", slug: "swift", color: "#F05138", category: "Language" },
//   { name: "Dart", slug: "dart", color: "#0175C2", category: "Language" },

//   // ---------- Backend / Frameworks ----------
//   { name: "Node.js", slug: "nodejs", color: "#339933", category: "Backend" },
//   { name: "Express", slug: "express", color: "#FFFFFF", category: "Backend" },
//   { name: "NestJS", slug: "nestjs", color: "#E0234E", category: "Backend" },
//   { name: "Spring Boot", slug: "spring", color: "#6DB33F", category: "Backend" },
//   { name: "Django", slug: "django", variant: "plain", color: "#092E20", category: "Backend" },
//   { name: "Flask", slug: "flask", variant: "original", color: "#FFFFFF", category: "Backend" },
//   { name: "FastAPI", slug: "fastapi", variant: "plain", color: "#009688", category: "Backend" },
//   { name: "Laravel", slug: "laravel", variant: "plain", color: "#FF2D20", category: "Backend" },
//   { name: "Ruby on Rails", slug: "rails", variant: "plain", color: "#CC0000", category: "Backend" },
//   { name: ".NET", slug: "dotnetcore", color: "#512BD4", category: "Backend" },
//   { name: "GraphQL", slug: "graphql", color: "#E10098", category: "Backend" },

//   // ---------- Databases ----------
//   { name: "MongoDB", slug: "mongodb", color: "#47A248", category: "Database" },
//   { name: "MySQL", slug: "mysql", color: "#4479A1", category: "Database" },
//   { name: "PostgreSQL", slug: "postgresql", color: "#336791", category: "Database" },
//   { name: "Redis", slug: "redis", color: "#DC382D", category: "Database" },
//   { name: "SQLite", slug: "sqlite", color: "#003B57", category: "Database" },
//   { name: "Firebase", slug: "firebase", color: "#FFCA28", category: "Database" },
//   { name: "Supabase", slug: "supabase", variant: "original", color: "#3ECF8E", category: "Database" },
//   { name: "Elasticsearch", slug: "elasticsearch", variant: "plain", color: "#005571", category: "Database" },

//   // ---------- DevOps / Cloud ----------
//   { name: "Docker", slug: "docker", color: "#2496ED", category: "DevOps" },
//   { name: "Kubernetes", slug: "kubernetes", variant: "plain", color: "#326CE5", category: "DevOps" },
//   { name: "AWS", slug: "amazonwebservices", variant: "original-wordmark", color: "#FF9900", category: "DevOps" },
//   { name: "Azure", slug: "azure", variant: "original", color: "#0089D6", category: "DevOps" },
//   { name: "Google Cloud", slug: "googlecloud", color: "#4285F4", category: "DevOps" },
//   { name: "Nginx", slug: "nginx", color: "#009639", category: "DevOps" },
//   { name: "Jenkins", slug: "jenkins", color: "#D24939", category: "DevOps" },
//   { name: "Terraform", slug: "terraform", color: "#7B42BC", category: "DevOps" },
//   { name: "Ansible", slug: "ansible", color: "#EE0000", category: "DevOps" },
//   { name: "RabbitMQ", slug: "rabbitmq", color: "#FF6600", category: "DevOps" },
//   { name: "Kafka", slug: "apachekafka", variant: "original", color: "#FFFFFF", category: "DevOps" },

//   // ---------- Tools ----------
//   { name: "Git", slug: "git", color: "#F05032", category: "Tools" },
//   { name: "GitHub", slug: "github", variant: "original", color: "#FFFFFF", category: "Tools" },
//   { name: "GitLab", slug: "gitlab", color: "#FC6D26", category: "Tools" },
//   { name: "Vite", slug: "vitejs", variant: "plain", color: "#646CFF", category: "Tools" },
//   { name: "Webpack", slug: "webpack", color: "#8DD6F9", category: "Tools" },
//   { name: "Jest", slug: "jest", variant: "plain", color: "#C21325", category: "Tools" },
//   { name: "Postman", slug: "postman", color: "#FF6C37", category: "Tools" },
//   { name: "Linux", slug: "linux", variant: "original", color: "#FCC624", category: "Tools" },
//   { name: "Bash", slug: "bash", variant: "original", color: "#4EAA25", category: "Tools" },

//   // ---------- Mobile ----------
//   { name: "Flutter", slug: "flutter", color: "#02569B", category: "Mobile" },
//   { name: "React Native", slug: "react", variant: "original", color: "#61DAFB", category: "Mobile" },
//   { name: "Android", slug: "android", color: "#3DDC84", category: "Mobile" },
//   { name: "Apple / iOS", slug: "apple", variant: "original", color: "#FFFFFF", category: "Mobile" },

// ];

// const techLogos = techList.reduce((acc, { name, slug, variant, color, category }) => {
//   acc[name] = {
//     logo: icon(slug, variant),
//     color,
//     category,
//   };
//   return acc;
// }, {});

// export const techList_ = techList;
// export default techLogos;