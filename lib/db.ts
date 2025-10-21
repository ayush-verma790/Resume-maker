// Dummy database with mock data for the resume builder ecosystem

export interface User {
  id: string
  name: string
  email: string
  title: string
  bio: string
  profileImage: string
  location: string
  phone: string
  website: string
}

export interface Achievement {
  id: string
  userId: string
  type: "internship" | "course" | "project" | "hackathon"
  title: string
  organization: string
  description: string
  startDate: string
  endDate: string
  skills: string[]
  verified: boolean
  image?: string
}

export interface Resume {
  id: string
  userId: string
  title: string
  summary: string
  template: "modern" | "classic" | "minimal"
  color: string
  achievements: Achievement[]
  skills: string[]
  createdAt: string
  updatedAt: string
}

// Mock user data
export const mockUser: User = {
  id: "1",
  name: "Alex Johnson",
  email: "alex.johnson@email.com",
  title: "Full Stack Developer",
  bio: "Passionate about building scalable web applications and learning new technologies.",
  profileImage: "/professional-profile.jpg",
  location: "San Francisco, CA",
  phone: "+1 (555) 123-4567",
  website: "alexjohnson.dev",
}

// Mock achievements data
export const mockAchievements: Achievement[] = [
  {
    id: "1",
    userId: "1",
    type: "internship",
    title: "Frontend Engineer Intern",
    organization: "Tech Startup Inc.",
    description: "Developed responsive UI components using React and Tailwind CSS. Improved page load time by 40%.",
    startDate: "2024-06",
    endDate: "2024-08",
    skills: ["React", "TypeScript", "Tailwind CSS", "REST APIs"],
    verified: true,
    image: "/tech-company.jpg",
  },
  {
    id: "2",
    userId: "1",
    type: "course",
    title: "Advanced React & Next.js",
    organization: "Udemy",
    description: "Completed comprehensive course on modern React patterns, server components, and Next.js 14 features.",
    startDate: "2024-01",
    endDate: "2024-03",
    skills: ["React", "Next.js", "Server Components", "Performance Optimization"],
    verified: true,
  },
  {
    id: "3",
    userId: "1",
    type: "project",
    title: "E-Commerce Platform",
    organization: "Personal Project",
    description: "Built a full-stack e-commerce platform with product catalog, shopping cart, and payment integration.",
    startDate: "2024-02",
    endDate: "2024-05",
    skills: ["Next.js", "PostgreSQL", "Stripe API", "Authentication"],
    verified: true,
    image: "/ecommerce-platform.jpg",
  },
  {
    id: "4",
    userId: "1",
    type: "hackathon",
    title: "AI Hackathon Winner",
    organization: "TechCrunch Disrupt",
    description: "Won 1st place in AI category for building an intelligent task management app using GPT-4 API.",
    startDate: "2024-04",
    endDate: "2024-04",
    skills: ["AI/ML", "OpenAI API", "React", "Node.js"],
    verified: true,
    image: "/hackathon-event.jpg",
  },
  {
    id: "5",
    userId: "1",
    type: "course",
    title: "System Design Masterclass",
    organization: "Coursera",
    description: "Learned scalable system architecture, database design, and microservices patterns.",
    startDate: "2024-03",
    endDate: "2024-04",
    skills: ["System Design", "Databases", "Microservices", "Cloud Architecture"],
    verified: true,
  },
]

// Mock resume data
export const mockResume: Resume = {
  id: "1",
  userId: "1",
  title: "Full Stack Developer Resume",
  summary:
    "Experienced Full Stack Developer with expertise in React, Next.js, and Node.js. Passionate about building scalable web applications and delivering exceptional user experiences. Proven track record of delivering high-quality projects on time.",
  template: "modern",
  color: "#3B82F6",
  achievements: mockAchievements,
  skills: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Tailwind CSS",
    "REST APIs",
    "GraphQL",
    "Docker",
    "AWS",
  ],
  createdAt: "2024-01-15",
  updatedAt: "2024-10-17",
}

// Simulated API functions
export const db = {
  getUser: async (userId: string): Promise<User> => {
    return mockUser
  },

  getAchievements: async (userId: string): Promise<Achievement[]> => {
    return mockAchievements
  },

  getResume: async (userId: string): Promise<Resume> => {
    return mockResume
  },

  updateResume: async (userId: string, resume: Partial<Resume>): Promise<Resume> => {
    return { ...mockResume, ...resume, updatedAt: new Date().toISOString() }
  },

  addAchievement: async (userId: string, achievement: Omit<Achievement, "id" | "userId">): Promise<Achievement> => {
    const newAchievement: Achievement = {
      ...achievement,
      id: Math.random().toString(36).substr(2, 9),
      userId,
    }
    mockAchievements.push(newAchievement)
    return newAchievement
  },

  updateAchievement: async (
    userId: string,
    achievementId: string,
    updates: Partial<Achievement>,
  ): Promise<Achievement> => {
    const achievement = mockAchievements.find((a) => a.id === achievementId)
    if (!achievement) throw new Error("Achievement not found")
    Object.assign(achievement, updates)
    return achievement
  },

  deleteAchievement: async (userId: string, achievementId: string): Promise<void> => {
    const index = mockAchievements.findIndex((a) => a.id === achievementId)
    if (index > -1) mockAchievements.splice(index, 1)
  },
}
