import { 
  FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs, FaGitAlt, FaGithub, FaBootstrap
} from 'react-icons/fa';
import { 
  SiRubyonrails, SiTailwindcss, SiExpress, SiMongodb, SiPostgresql, SiMysql, SiPostman
} from 'react-icons/si';

export const personalInfo = {
  name: "Mohammad Muntazir Ahmad",
  title: "Full Stack Developer",
  location: "Nagpur, Maharashtra, India",
  phone: "+91 7304220385",
  email: "muntazir0059@gmail.com",
  socials: {
    github: "https://github.com", // Placeholder as requested
    linkedin: "https://linkedin.com", // Placeholder as requested
    resume: "#", // Local path or download trigger
  },
  bio: "I am a Full Stack Developer with experience in both the MERN Stack and Ruby on Rails. I enjoy building scalable web applications, RESTful APIs, backend systems, and responsive user interfaces. My focus is on writing clean, maintainable, and efficient code while continuously learning modern technologies and improving my software development skills.",
};

export const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React.js", icon: FaReact, percentage: 90, color: "text-[#61DAFB]" },
      { name: "Tailwind CSS", icon: SiTailwindcss, percentage: 95, color: "text-[#38BDF8]" },
      { name: "JavaScript", icon: FaJs, percentage: 85, color: "text-[#F7DF1E]" },
      { name: "HTML5", icon: FaHtml5, percentage: 95, color: "text-[#E34F26]" },
      { name: "CSS3", icon: FaCss3Alt, percentage: 90, color: "text-[#1572B6]" },
      { name: "Bootstrap", icon: FaBootstrap, percentage: 80, color: "text-[#7952B3]" },
    ]
  },
  {
    category: "Backend",
    items: [
      { name: "Ruby on Rails", icon: SiRubyonrails, percentage: 85, color: "text-[#CC0000]" },
      { name: "Node.js", icon: FaNodeJs, percentage: 80, color: "text-[#339933]" },
      { name: "Express.js", icon: SiExpress, percentage: 85, color: "text-[#000000] dark:text-[#FFFFFF]" },
    ]
  },
  {
    category: "Databases",
    items: [
      { name: "PostgreSQL", icon: SiPostgresql, percentage: 85, color: "text-[#4169E1]" },
      { name: "MongoDB", icon: SiMongodb, percentage: 80, color: "text-[#47A248]" },
      { name: "MySQL", icon: SiMysql, percentage: 80, color: "text-[#4479A1]" },
    ]
  },
  {
    category: "Tools & Others",
    items: [
      { name: "Git", icon: FaGitAlt, percentage: 90, color: "text-[#F05032]" },
      { name: "GitHub", icon: FaGithub, percentage: 90, color: "text-[#181717] dark:text-[#FFFFFF]" },
      { name: "Postman", icon: SiPostman, percentage: 85, color: "text-[#FF6C37]" },
    ]
  }
];

export const experience = [
  {
    role: "Ruby on Rails Jr. Developer",
    company: "Shadbox Infosystem Pvt. Ltd.",
    location: "Nagpur, India",
    duration: "February 2026 – Present",
    responsibilities: [
      "Develop web applications using Ruby on Rails.",
      "Follow MVC architecture design patterns.",
      "Build, test, and maintain robust RESTful APIs.",
      "Work extensively with ActiveRecord and PostgreSQL database optimization.",
      "Optimize application performance and reduce load times.",
      "Debug complex code issues and resolve customer-facing bugs.",
      "Collaborate effectively with cross-functional development teams."
    ]
  },
  {
    role: "Ruby on Rails Intern",
    company: "Shadbox Infosystem Pvt. Ltd.",
    location: "Nagpur, India",
    duration: "August 2025 – January 2026",
    responsibilities: [
      "Learned Ruby on Rails framework and Ruby language fundamentals.",
      "Contributed to production codebases and live client projects.",
      "Built and integrated REST APIs for backend communication.",
      "Used ActiveRecord query optimization and migrations.",
      "Debugged applications to maintain clean system operations.",
      "Refactored code to improve overall software quality and maintainability."
    ]
  },
  {
    role: "MERN Stack Developer Intern",
    company: "NASS Technologies",
    location: "Nagpur, India",
    duration: "August 2024 – April 2025",
    responsibilities: [
      "Developed robust, modular React.js frontend applications.",
      "Built custom Node.js and Express.js backend RESTful APIs.",
      "Worked with MongoDB schemas, models, and queries.",
      "Created highly responsive, mobile-first user interfaces.",
      "Improved frontend website load speed and overall performance."
    ]
  }
];

export const education = [
  {
    degree: "Bachelor of Information Technology",
    institution: "Rashtrasant Tukadoji Maharaj Nagpur University",
    description: "Specialized in software engineering, database management, and web application development."
  },
  {
    degree: "Higher Secondary Certificate",
    institution: "Maharashtra State Board",
    description: "Focused on Science, Mathematics, and Computer Science."
  },
  {
    degree: "Secondary School Certificate",
    institution: "Maharashtra State Board",
    description: "General high school curriculum with focus on science and mathematics."
  }
];
