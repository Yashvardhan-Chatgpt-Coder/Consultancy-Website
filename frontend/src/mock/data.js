// Mock data for the recruitment agency website

export const mockData = {
  // Company information
  company: {
    name: "TalentBridge",
    tagline: "Connecting exceptional talent with outstanding opportunities",
    description: "We specialize in matching skilled professionals with companies that value their potential.",
    founded: "2018",
    employees: "50-100",
    locations: ["New York", "San Francisco", "Chicago", "Austin"],
    contact: {
      phone: "+1 (555) 123-4567",
      email: "info@talentbridge.com",
      address: "123 Business Ave, Suite 100, New York, NY 10001"
    }
  },

  // Services data
  services: [
    {
      id: 1,
      title: "Executive Search",
      description: "Find top-tier leadership talent for C-suite and senior management positions.",
      features: [
        "C-Suite recruitment",
        "Board of Directors placement", 
        "Senior management roles",
        "Succession planning"
      ],
      industries: ["Technology", "Finance", "Healthcare", "Manufacturing"]
    },
    {
      id: 2,
      title: "Technical Recruitment",
      description: "Specialized placement for IT, engineering, and technical professionals.",
      features: [
        "Software developers",
        "Data scientists",
        "DevOps engineers",
        "Technical architects"
      ],
      industries: ["Technology", "Fintech", "Startups", "Enterprise"]
    },
    {
      id: 3,
      title: "Contract Staffing",
      description: "Flexible staffing solutions for project-based and temporary positions.",
      features: [
        "Project-based hiring",
        "Temporary placements",
        "Contract-to-hire",
        "Staff augmentation"
      ],
      industries: ["All Industries"]
    },
    {
      id: 4,
      title: "Permanent Placement",
      description: "Full-time career opportunities across various industries and experience levels.",
      features: [
        "Entry to senior level",
        "Cross-industry placement",
        "Career counseling",
        "Salary negotiation"
      ],
      industries: ["Technology", "Finance", "Marketing", "Operations"]
    }
  ],

  // Job categories for Apply Now page
  jobCategories: [
    {
      id: 1,
      name: "Technology",
      openings: 45,
      icon: "💻",
      roles: [
        "Software Engineer",
        "Data Scientist", 
        "Product Manager",
        "DevOps Engineer",
        "UI/UX Designer"
      ]
    },
    {
      id: 2,
      name: "Finance",
      openings: 28,
      icon: "💰",
      roles: [
        "Financial Analyst",
        "Investment Banker",
        "Risk Manager",
        "Accountant",
        "Treasury Analyst"
      ]
    },
    {
      id: 3,
      name: "Healthcare",
      openings: 32,
      icon: "🏥",
      roles: [
        "Registered Nurse",
        "Healthcare Administrator",
        "Medical Device Sales",
        "Clinical Research",
        "Healthcare IT"
      ]
    },
    {
      id: 4,
      name: "Marketing",
      openings: 19,
      icon: "📈",
      roles: [
        "Digital Marketing Manager",
        "Content Strategist",
        "Brand Manager",
        "SEO Specialist",
        "Marketing Analyst"
      ]
    },
    {
      id: 5,
      name: "Sales",
      openings: 37,
      icon: "🎯",
      roles: [
        "Sales Representative",
        "Account Manager",
        "Business Development",
        "Sales Engineer",
        "Customer Success"
      ]
    },
    {
      id: 6,
      name: "Operations",
      openings: 22,
      icon: "⚙️",
      roles: [
        "Operations Manager",
        "Supply Chain Analyst",
        "Project Manager",
        "Quality Assurance",
        "Logistics Coordinator"
      ]
    }
  ],

  // Team members for About page
  team: [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "CEO & Founder",
      bio: "15+ years in executive recruitment with deep expertise in scaling high-growth companies.",
      experience: "Former VP of Talent at Fortune 500 company",
      education: "MBA from Wharton School"
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "Head of Technology Recruitment",
      bio: "Specialist in technical hiring with strong network in Silicon Valley and beyond.",
      experience: "10+ years at top tech recruitment firms",
      education: "Computer Science degree from Stanford"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      position: "Director of Client Relations",
      bio: "Expert in building long-term partnerships with enterprise clients.",
      experience: "12+ years in B2B relationship management",
      education: "Business Administration from Harvard"
    },
    {
      id: 4,
      name: "David Kim",
      position: "Senior Recruitment Consultant",
      bio: "Focuses on finance and healthcare recruitment with proven track record.",
      experience: "8+ years in specialized recruitment",
      education: "Finance degree from NYU Stern"
    }
  ],

  // Client testimonials
  testimonials: [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "HR Director, TechCorp",
      company: "TechCorp",
      content: "TalentBridge helped us find exceptional talent quickly. Their understanding of our culture and needs was impressive.",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "CEO, StartupX", 
      company: "StartupX",
      content: "The quality of candidates they presented was outstanding. We found our perfect CTO through their executive search service.",
      rating: 5
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      position: "Talent Manager, GlobalTech",
      company: "GlobalTech", 
      content: "Professional, efficient, and results-driven. TalentBridge is our go-to recruitment partner.",
      rating: 5
    },
    {
      id: 4,
      name: "Alex Thompson",
      position: "Operations Director, FinanceX",
      company: "FinanceX",
      content: "They understood our specific requirements and delivered candidates that perfectly matched our needs.",
      rating: 5
    }
  ],

  // Statistics
  stats: {
    placements: "2,500+",
    clientSatisfaction: "95%",
    averageDays: "30",
    partnerCompanies: "500+",
    candidateQuality: "9.2/10",
    retentionRate: "94%"
  },

  // Recent placements for homepage
  recentPlacements: [
    {
      role: "Senior Developer",
      company: "TechCorp", 
      salary: "$120K",
      location: "San Francisco",
      type: "Full-time"
    },
    {
      role: "Product Manager",
      company: "StartupX",
      salary: "$95K", 
      location: "New York",
      type: "Full-time"
    },
    {
      role: "Data Scientist",
      company: "DataLab",
      salary: "$110K",
      location: "Austin", 
      type: "Full-time"
    }
  ],

  // Process steps
  processSteps: [
    {
      number: "01",
      title: "Consultation", 
      description: "We understand your needs, culture, and requirements"
    },
    {
      number: "02",
      title: "Sourcing",
      description: "Our team identifies and engages top talent from our network"
    },
    {
      number: "03", 
      title: "Screening",
      description: "Comprehensive evaluation and interview process"
    },
    {
      number: "04",
      title: "Placement", 
      description: "Seamless onboarding and continued support"
    }
  ]
};