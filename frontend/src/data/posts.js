import postImage1 from "../assets/images/posts/mohammad-rahmani-_Fx34KeqIEw-unsplash.webp";
import postImage2 from "../assets/images/posts/x-kwzWjTnDPLk-unsplash.webp";
import postImage3 from "../assets/images/posts/nubelson-fernandes-gTs2w7bu3Qo-unsplash.webp";

const posts = [
  {
    id: 1,
    author: "Suraj Rawat",
    username: "surazzzj",
    isOwner: true,
    avatar: "",
    createdAt:
      Date.now() - 2 * 60 * 60 * 1000,
    visibility: "Public",
    content:
      "Just finished building the landing page for DevConnect 🚀 Now moving towards building the Feed UI.",

    stack: [
      "React",
      "Spring Boot",
      "MongoDB",
    ],

    image: postImage1,
    likes: 248,
    comments: 36,
    shares: 19,
    bookmarked: false,
    liked: false,
    edited: false,
  },

  {
    id: 2,
    author: "Emma Watson",
    username: "emmaw",
    isOwner: false,
    avatar: "",
    createdAt:
      Date.now() - 5 * 60 * 60 * 1000,
    visibility: "Public",
    content:
      "Finally migrated our application to React 19. Performance improvements are noticeable already.",

    stack: [
      "React 19",
      "Vite",
      "TypeScript",
    ],

    image: postImage2,
    likes: 521,
    comments: 84,
    shares: 31,
    bookmarked: false,
    liked: false,
    edited: false,
  },

  {
    id: 3,
    author: "Alex Johnson",
    username: "alexchen",
    isOwner: false,
    avatar: "",
    createdAt:
      Date.now() - 24 * 60 * 60 * 1000,
    visibility: "Public",
    content:
      "Spent the weekend deploying Spring Boot microservices with Docker and Kubernetes. Great learning experience!",

    stack: [
      "Spring Boot",
      "Docker",
      "Kubernetes",
    ],

    image: postImage3,
    likes: 694,
    comments: 108,
    shares: 57,
    bookmarked: false,
    liked: false,
    edited: false,
  },
];

export default posts;