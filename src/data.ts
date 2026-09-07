import jazeeraImg from './images/Jazeera.jpg';
import hpAppenImg from './images/Hp-appen.png';
import devConnectorImg from './images/Dev-Connector.png';
import proShopImg from './images/ProShop.png';
import skyAuctionImg from './images/Sky-Auction.png';
import cvPdf from './utils/Daniyal Malik - CV.pdf';

export interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  image: string;
  target?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
  location: string;
}

export interface Skill {
  name: string;
  category: 'Technical' | 'Soft' | 'Tool';
}

export const DATA = {
  name: "DANIYAL MALIK",
  role: "Full Stack Developer (MERN)",
  email: "danyalmalik789@gmail.com",
  phone: "+92 300 5572189",
  linkedin: "linkedin.com/in/daniyalmalik789",
  github: "github.com/danimalik789",
  location: "Rawalpindi, Pakistan",
  summary: "Full Stack Developer specializing in the MERN stack with 1 year + hands-on experience building scalable web applications. Proficient in front-end and back-end development, focusing on responsive design, efficient APIs, and maintainable code.",
  resume: cvPdf,

  experiences: [
    {
      company: "Techinn 360°",
      role: "Full Stack Developer (MERN)",
      period: "May 2025 - September 2026",
      location: "Islamabad",
      description: [
        "Develop and maintain a full-stack Car Auction Portal, enabling user registration, vehicle browsing, real-time bidding, and auction management.",
        "Build responsive front-end interfaces using React.js and integrate backend APIs with Node.js and Express.",
        "Implement authentication, role-based access control (Admin, Seller, Buyer), and secure database management.",
        "Design and develop an Online Employee Management System, streamlining HR operations.",
        "Develop and maintain a Vehicle Shipping & Logistics Management System with React (Vite) and Tailwind CSS."
      ]
    },
    {
      company: "Kiwi Logics",
      role: "Full Stack Web Intern (MERN)",
      period: "Feb 2025 - Apr 2025",
      location: "Rawalpindi",
      description: [
        "Developed a full-stack DevConnector social platform for developers using MERN stack, Redux, JWT, and Bootstrap.",
        "Implemented authentication and role-based access control using JWT.",
        "Built features for user profiles, posts, and interactions.",
        "Developed a full-featured e-commerce platform using React.js, Node.js, Express, Redux, and MongoDB."
      ]
    }
  ] as Experience[],

  projects: [
    {
      title: "Khat Al-Jazeera Auction",
      description: "A real-time vehicle bidding platform featuring live socket-based updates and comprehensive auction management workflows.",
      tags: ["React", "Node.js", "MongoDB", "Express.js", "Socket.io", "Bootstrap", "JWT", "RESTful APIs", "Tailwind CSS"],
      target: "_blank",
      link: "https://khataljazeeraauction.com/",
      image: jazeeraImg
    },
    {
      title: "Hp-appen",
      description: "Empowering over 20,000 students through an interactive study portal with simulated exams and personalized progress tracking for the Swedish SAT.",
      tags: ["Next.js", "TypeScript", "Material UI", "Google Auth", "Node.js", "MongoDB", "Express.js", "JWT", "RESTful APIs"],
      target: "_blank",
      link: "https://app.hpappen.se/",
      image: hpAppenImg
    },
    {
      title: "Sky Auction",
      description: "Seamlessly manage vehicle auctions with this high-performance bidding system, optimized for real-time interaction and secure transactions.",
      tags: ["React", "Node.js", "Express.js", "MongoDB", "Socket.io", "Tailwind CSS", "JWT", "Redux"],
      target: "_blank",
      link: "https://skyautoauction.com/",
      image: skyAuctionImg
    },
    {
      title: "DevConnector",
      description: "Connect with fellow developers in this full-stack social app designed for networking, profile building, and technical discussions.",
      tags: ["ReactJs", "Node.js", "Express.js", "MongoDB", "JWT", "Redux", "Bootstrap"],
      target: "_blank",
      link: "https://devconnector-dani.onrender.com/",
      image: devConnectorImg
    },
    {
      title: "Pro-Shop",
      description: "A robust, scalable e-commerce solution featuring secure checkout, admin dashboards, and product reviews built using MERN stack.",
      tags: ["ReactJs", "Node.js", "Express.js", "MongoDB", "JWT", "Redux", "Bootstrap"],
      target: "_blank",
      link: "https://proshop-dani.onrender.com/",
      image: proShopImg
    }
  ] as Project[],

  skills: [
    { name: "MongoDB", category: "Technical" },
    { name: "Express.js", category: "Technical" },
    { name: "React.js", category: "Technical" },
    { name: "Node.js", category: "Technical" },
    { name: "Redux", category: "Technical" },
    { name: "RESTful APIs", category: "Technical" },
    { name: "JavaScript", category: "Technical" },
    { name: "Git & GitHub", category: "Technical" },
    { name: "Postman", category: "Technical" },
    { name: "JWT", category: "Technical" },
    { name: 'Claude.Ai, Copilot & Antigravity', category: "Tool" },
    { name: "MySQL", category: "Technical" },
    { name: "Tailwind CSS", category: "Technical" },
    { name: "Problem-solving", category: "Soft" },
    { name: "Team Collaboration", category: "Soft" },
    { name: "Adaptability", category: "Soft" }
  ] as Skill[]
};
