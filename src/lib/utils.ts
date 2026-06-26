import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const stats = [
  { value: "2.4M+", label: "Students Connected" },
  { value: "180K+", label: "Projects Shared" },
  { value: "850K+", label: "Skills Earned" },
  { value: "12K+", label: "Clubs Created" },
];

export const features = [
  {
    icon: "🎯",
    title: "Build Portfolio",
    desc: "Create a stunning portfolio that showcases your best work from day one",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: "⚡",
    title: "Learn Skills",
    desc: "Access thousands of skill pathways tailored to your age and goals",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: "🌐",
    title: "Connect Globally",
    desc: "Network with students from 180+ countries who share your passions",
    color: "from-cyan-500 to-teal-500",
  },
  {
    icon: "🚀",
    title: "Showcase Projects",
    desc: "Share your projects with the world and get discovered by mentors",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: "🏆",
    title: "Join Clubs",
    desc: "Lead or join clubs across coding, finance, robotics, debate and more",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: "🔭",
    title: "Discover Careers",
    desc: "Explore career paths with AI-guided roadmaps starting at any age",
    color: "from-pink-500 to-purple-500",
  },
];

export const journeyStages = [
  { age: "Age 5–9", title: "Explorer", desc: "First portfolio, creativity badges, fun projects", color: "#4f8ef7", icon: "🌟" },
  { age: "Age 10–12", title: "Builder", desc: "Team projects, first clubs, basic skill tree", color: "#8b5cf6", icon: "🔧" },
  { age: "Age 13–15", title: "Innovator", desc: "Advanced projects, competitions, global connect", color: "#06b6d4", icon: "💡" },
  { age: "Age 16–18", title: "Leader", desc: "Club leadership, mentoring, career exploration", color: "#f97316", icon: "🎯" },
  { age: "College", title: "Pioneer", desc: "Internships, research, startup projects, hiring", color: "#ec4899", icon: "🚀" },
  { age: "Professional", title: "Legend", desc: "Mentorship, recruiting, alumni network", color: "#10b981", icon: "👑" },
];

export const featuredStudents = [
  { name: "Aria Chen", age: 17, school: "MIT Lab High", skills: ["AI/ML", "Python", "Research"], projects: 12, connections: 340, avatar: "AC", color: "#4f8ef7" },
  { name: "Marcus Rivera", age: 16, school: "Innovation Academy", skills: ["Robotics", "CAD", "Arduino"], projects: 8, connections: 215, avatar: "MR", color: "#8b5cf6" },
  { name: "Priya Patel", age: 19, school: "Stanford University", skills: ["FinTech", "Data Science", "React"], projects: 24, connections: 892, avatar: "PP", color: "#06b6d4" },
  { name: "Kai Tanaka", age: 15, school: "Future Stem School", skills: ["Game Dev", "Unity", "C#"], projects: 6, connections: 178, avatar: "KT", color: "#f97316" },
  { name: "Zoe Williams", age: 18, school: "Creative Tech College", skills: ["UX Design", "Figma", "Branding"], projects: 15, connections: 467, avatar: "ZW", color: "#ec4899" },
  { name: "Ethan Park", age: 14, school: "Global STEM Institute", skills: ["Web Dev", "JS", "React"], projects: 9, connections: 203, avatar: "EP", color: "#10b981" },
];

export const clubs = [
  { name: "Coding Club", members: "24K", icon: "💻", color: "#4f8ef7", orbitRadius: 0 },
  { name: "FinTech Club", members: "18K", icon: "📈", color: "#10b981", orbitRadius: 1 },
  { name: "Robotics Club", members: "12K", icon: "🤖", color: "#8b5cf6", orbitRadius: 2 },
  { name: "Debate Club", members: "9K", icon: "🎤", color: "#f97316", orbitRadius: 3 },
  { name: "Science Club", members: "21K", icon: "🔬", color: "#06b6d4", orbitRadius: 4 },
  { name: "Design Club", members: "15K", icon: "🎨", color: "#ec4899", orbitRadius: 5 },
];

export const careers = [
  { title: "AI Engineer", icon: "🧠", color: "#4f8ef7", x: 50, y: 20 },
  { title: "Software Dev", icon: "💻", color: "#8b5cf6", x: 20, y: 50 },
  { title: "Entrepreneur", icon: "🚀", color: "#f97316", x: 80, y: 50 },
  { title: "Data Scientist", icon: "📊", color: "#06b6d4", x: 35, y: 75 },
  { title: "UX Designer", icon: "🎨", color: "#ec4899", x: 65, y: 75 },
  { title: "Fin Analyst", icon: "📈", color: "#10b981", x: 50, y: 90 },
];

export const testimonials = [
  {
    name: "Sarah K.",
    role: "Software Engineer at Google",
    age: "Started at 14",
    quote: "ScholarNet helped me build my portfolio before most people even knew what GitHub was. I got hired at 21 with 7 years of tracked growth.",
    avatar: "SK",
    color: "#4f8ef7",
  },
  {
    name: "James O.",
    role: "Founder, FutureAI Inc.",
    age: "Started at 12",
    quote: "The connections I made on ScholarNet at 12 became my co-founders at 22. This platform literally built my startup team.",
    avatar: "JO",
    color: "#8b5cf6",
  },
  {
    name: "Mia L.",
    role: "Research Scientist, MIT",
    age: "Started at 16",
    quote: "I published my first research project on ScholarNet at 16. Three years later, I got early admission to MIT because of it.",
    avatar: "ML",
    color: "#06b6d4",
  },
  {
    name: "Dev S.",
    role: "FinTech Entrepreneur",
    age: "Started at 15",
    quote: "The FinTech Club on ScholarNet connected me with a mentor who helped me launch my first product at 18. Revenue hit $500K by 20.",
    avatar: "DS",
    color: "#f97316",
  },
];
