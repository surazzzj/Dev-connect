const users = [
  {
    id: 1,
    username: "surazzzj",
    name: "Suraj Rawat",
    verified: true,
    avatar: "https://i.pravatar.cc/300?img=12",
    cover:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",

    bio: "Frontend Developer • MERN Stack • Building modern web experiences.",

    about:
      "Passionate MERN Stack Developer focused on building scalable web applications using React, Spring Boot and modern UI.",

    role: "Frontend Developer",
    email: "suraj@example.com",
    website: "https://github.com/surazzzj",
    github: "https://github.com/surazzzj",
    linkedin: "https://linkedin.com/in/surajrawat",
    location: "Bangalore, India",

    followers: 1240,
    following: 368,
    posts: 42,
    online: true,

    skills: ["React", "Spring Boot", "MongoDB", "Docker", "TypeScript"],
  },

  {
    id: 2,
    username: "johndev",
    name: "John Carter",
    verified: false,
    avatar: "https://i.pravatar.cc/300?img=33",
    cover:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1600&q=80",

    bio: "React Engineer • Building fast, accessible web apps.",

    about:
      "Frontend Engineer with a focus on component architecture, performance, and clean design systems.",

    role: "Frontend Engineer",
    email: "john@example.com",
    website: "https://johncarter.dev",
    github: "https://github.com/johndev",
    linkedin: "https://linkedin.com/in/johncarter",
    location: "New York, USA",

    followers: 620,
    following: 180,
    posts: 16,
    online: false,

    skills: ["React", "Next.js", "TypeScript"],
  },

  {
    id: 3,
    username: "aniket",
    name: "Aniket Sharma",
    verified: false,
    avatar: "https://i.pravatar.cc/300?img=15",
    cover:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",

    bio: "Backend Developer • APIs, databases and scalable systems.",

    about:
      "Backend Developer specializing in distributed systems, REST APIs and database design at scale.",

    role: "Backend Developer",
    email: "aniket.sharma@example.com",
    website: "https://aniketsharma.dev",
    github: "https://github.com/aniketsharma",
    linkedin: "https://linkedin.com/in/aniketsharma",
    location: "Pune, India",

    followers: 845,
    following: 212,
    posts: 28,
    online: true,

    skills: ["Node.js", "Express", "PostgreSQL", "Redis", "Docker"],
  },

  {
    id: 4,
    username: "emmaw",
    name: "Emma Watson",
    verified: true,
    avatar: "https://i.pravatar.cc/300?img=45",
    cover:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1600&q=80",

    bio: "UI/UX Designer • Crafting delightful digital experiences.",

    about:
      "Product designer with 6+ years of experience turning complex problems into simple, elegant interfaces.",

    role: "UI/UX Designer",
    email: "emma.watson@example.com",
    website: "https://emmawatson.design",
    github: "https://github.com/emmaw",
    linkedin: "https://linkedin.com/in/emmawatson",
    location: "London, UK",

    followers: 2130,
    following: 401,
    posts: 67,
    online: true,

    skills: ["Figma", "Design Systems", "Prototyping", "CSS", "Framer Motion"],
  },

  {
    id: 5,
    username: "alexchen",
    name: "Alex Chen",
    verified: false,
    avatar: "https://i.pravatar.cc/300?img=51",
    cover:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1600&q=80",

    bio: "Full Stack Developer • Cloud-native applications.",

    about:
      "Full stack developer building cloud-native apps with Kubernetes, React and Go. Open source contributor.",

    role: "Full Stack Developer",
    email: "alex.chen@example.com",
    website: "https://alexchen.io",
    github: "https://github.com/alexchen",
    linkedin: "https://linkedin.com/in/alexchen",
    location: "Singapore",

    followers: 1580,
    following: 290,
    posts: 53,
    online: false,

    skills: ["Go", "React", "Kubernetes", "AWS", "GraphQL"],
  },

  {
    id: 6,
    username: "riyasharma",
    name: "Riya Sharma",
    verified: true,
    avatar: "https://i.pravatar.cc/300?img=28",
    cover:
      "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?auto=format&fit=crop&w=1600&q=80",

    bio: "Machine Learning Engineer • AI-powered products.",

    about:
      "ML Engineer building recommendation systems and NLP pipelines. Previously worked on production ML at scale.",

    role: "Machine Learning Engineer",
    email: "riya.sharma@example.com",
    website: "https://riyasharma.ai",
    github: "https://github.com/riyasharma",
    linkedin: "https://linkedin.com/in/riyasharma",
    location: "Hyderabad, India",

    followers: 3420,
    following: 512,
    posts: 91,
    online: true,

    skills: ["Python", "TensorFlow", "PyTorch", "FastAPI", "Docker"],
  },

  {
    id: 7,
    username: "marcusr",
    name: "Marcus Reid",
    verified: false,
    avatar: "https://i.pravatar.cc/300?img=59",
    cover:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80",

    bio: "DevOps Engineer • Automating everything.",

    about:
      "DevOps engineer focused on CI/CD pipelines, infrastructure as code, and reliability at scale.",

    role: "DevOps Engineer",
    email: "marcus.reid@example.com",
    website: "https://marcusreid.dev",
    github: "https://github.com/marcusreid",
    linkedin: "https://linkedin.com/in/marcusreid",
    location: "Toronto, Canada",

    followers: 780,
    following: 145,
    posts: 24,
    online: false,

    skills: ["Docker", "Kubernetes", "Terraform", "Jenkins", "AWS"],
  },

  {
    id: 8,
    username: "sofiagarcia",
    name: "Sofia Garcia",
    verified: true,
    avatar: "https://i.pravatar.cc/300?img=47",
    cover:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80",

    bio: "Mobile Developer • Flutter & React Native.",

    about:
      "Mobile developer crafting smooth, native-feeling cross-platform apps for startups and enterprises alike.",

    role: "Mobile Developer",
    email: "sofia.garcia@example.com",
    website: "https://sofiagarcia.dev",
    github: "https://github.com/sofiagarcia",
    linkedin: "https://linkedin.com/in/sofiagarcia",
    location: "Madrid, Spain",

    followers: 1960,
    following: 334,
    posts: 58,
    online: true,

    skills: ["Flutter", "React Native", "Dart", "Firebase", "Swift"],
  },
];

export default users;