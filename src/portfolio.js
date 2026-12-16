/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Katherin Pandey",
  title: "Hi all, I'm Katherin",
  subTitle: emoji(
    "A Computer Science Engineering student specializing in AI & ML, passionate about software development, problem-solving, and building intelligent applications. 🚀"
  ),
  resumeLink:
    "https://drive.google.com/file/d/1HbYzHYEYlegmrjPEW9lmdBD88kkXYAGl/view?usp=sharing", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/katherin915",
  linkedin: "https://www.linkedin.com/in/katherinpandey/",
  gmail: "katherinpandey@gmail.com",
  gitlab: "",
  facebook: "",
  medium: "",
  stackoverflow: "",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "AI & ML ENTHUSIAST | SOFTWARE DEVELOPER | PROBLEM SOLVER",
  skills: [
    emoji(
      "⚡ Strong foundation in Data Structures and Algorithms, OOP, DBMS, Operating Systems and Computer Networks"
    ),
    emoji(
      "⚡ Experience building web applications and REST APIs using React, Node.js, Express.js and FastAPI"
    ),
    emoji(
      "⚡ Exploring AI/ML and Generative AI concepts, including LLMs and Prompt Engineering"
    ),
    emoji(
      "⚡ Familiar with MySQL, MongoDB, Git, GitHub and modern development tools"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "Java",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "HTML5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "CSS3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "React.js",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "Node.js",
      fontAwesomeClassname: "fab fa-node-js"
    },
    {
      skillName: "Express.js",
      fontAwesomeClassname: "fas fa-server"
    },
    {
      skillName: "FastAPI",
      fontAwesomeClassname: "fas fa-bolt"
    },
    {
      skillName: "MySQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "MongoDB",
      fontAwesomeClassname: "fas fa-leaf"
    },
    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "GitHub",
      fontAwesomeClassname: "fab fa-github"
    },
    {
      skillName: "VS Code",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "Jupyter",
      fontAwesomeClassname: "fas fa-book"
    },
    {
      skillName: "Google Colab",
      fontAwesomeClassname: "fas fa-cloud"
    },
    {
      skillName: "Kaggle",
      fontAwesomeClassname: "fas fa-chart-line"
    },
    {
      skillName: "Matplotlib",
      fontAwesomeClassname: "fas fa-chart-bar"
    },
    {
      skillName: "Pydantic",
      fontAwesomeClassname: "fas fa-check-circle"
    },
    {
      skillName: "LLMs",
      fontAwesomeClassname: "fas fa-brain"
    },

    {
      skillName: "database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "docker",
      fontAwesomeClassname: "fab fa-docker"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true,

  schools: [
    {
      schoolName: "Galgotias College of Engineering and Technology (GCET)",

      logo: require("./assets/images/gcetLogo.png"),

      subHeader: "Bachelor of Technology - Computer Science and Engineering (Artificial Intelligence & Machine Learning)",

      duration: "2023 - 2027",

      desc: "Pursuing B.Tech in Computer Science and Engineering with specialization in Artificial Intelligence and Machine Learning.",

      descBullets: [
        "Current CGPA: 8.69/10",
        "Relevant coursework: Data Structures and Algorithms, Object-Oriented Programming, DBMS, Operating Systems, Machine Learning, Deep Learning and Computer Networks"
      ]
    },

    {
      schoolName: "Senior Secondary Education (Class XII)",

      logo: "",

      subHeader: "Central Board of Secondary Education (CBSE)",

      duration: "2022 - 2023",

      desc: "Completed Class XII under the CBSE curriculum.",

      descBullets: [
        "Percentage: 94.67%"
      ]
    },

    {
      schoolName: "Secondary Education (Class X)",

      logo: "",

      subHeader: "Central Board of Secondary Education (CBSE)",

      duration: "2020 - 2021",

      desc: "Completed Class X under the CBSE curriculum.",

      descBullets: [
        "Percentage: 95%"
      ]
    }
  ]
};



// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true,

  experience: [
    {
      Stack: "Programming (Java, Python, JavaScript)",
      progressPercentage: "70%"
    },
    {
      Stack: "Web Development (React, Node.js, FastAPI)",
      progressPercentage: "65%"
    },
    {
      Stack: "AI/ML & GenAI",
      progressPercentage: "55%"
    }
  ],

  displayCodersrank: false
};



// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Forward Deployed Engineering Intern",
      company: "KavachAI Vision Systems Private Limited",
      companylogo:require("./assets/images/KavachAi.png"),
      date: "May 2026 – June 2026",
      desc: "Conducted preliminary research and conceptual UI planning for a hotel monitoring dashboard as part of an AI-powered smart surveillance solution.",
      descBullets: [
        "Explored the concept of AI-powered cameras for detecting unusual activities and notifying property owners.",
        "Researched dashboard requirements for hotel owners to monitor multiple camera feeds.",
        "Worked on conceptual UI design and planning; no actual software implementation was involved."
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on


const bigProjects = {
  title: "Featured Projects",
  subtitle: "SOME OF THE APPLICATIONS AND SOLUTIONS I HAVE BUILT",

  projects: [
    {
      image: require("./assets/images/katherinai.png"),
      projectName: "KatherinAI – AI Portfolio Assistant",
      projectDesc:
        "An AI-powered portfolio assistant that answers questions about my skills, education and projects using an LLM-based conversational interface. Built with React, FastAPI, Python and Groq API.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/katherin915/Katherin-AI"
        },
        {
          name: "Live Demo",
          url: "https://katherin-ai.vercel.app"
        }
      ]
    },

    {
      image: require("./assets/images/designforge.png"),
      projectName: "DesignForge – LLD Design Platform",
      projectDesc:
        "A full-stack platform for practicing Low-Level Design problems and receiving feedback through rule-based and LLM-assisted evaluation. Built using FastAPI, SQLModel, SQLite and Groq API.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/katherin915/DesignForge"
        }
      ]
    },

    {
      image: require("./assets/images/awaaj.png"),
      projectName: "Awaaj – Civic Issue Reporting Platform",
      projectDesc:
        "A team-based civic issue reporting platform. Contributed to the AI microservice involving zero-shot issue classification, duplicate detection and priority scoring using Python and machine learning models.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/katherin915/Awaaj"
        }
      ]
    },

    {
      image: require("./assets/images/leaddeskmini.png"),
      projectName: "LeadDesk Mini – Lead Management App",
      projectDesc:
        "A full-stack lead management application with admin authentication, protected routes and lead management functionality. Built using React, Express.js, MongoDB and JWT.",
      footerLink: [
        {
          name: "GitHub",
          url: "https://github.com/katherin915/LeadDesk-Mini"
        },
        {
          name: "Live Demo",
          url: "https://lead-desk-mini-neon.vercel.app"
        }
      ]
    }
  ],

  display: true
};


// Achievement Section
// Include certificates, talks etc


const achievementSection = {
  title: emoji("Hackathons & Achievements 🏆"),
  subtitle:
    "My learning journey, coding achievements, hackathon experience and technical milestones.",

  achievementsCards: [
    {
      title: "Wipro TalentNext – Java Full Stack",
      subtitle:
        "Completed Java Full Stack training through Wipro TalentNext from July to October 2026.",
      image: require("./assets/images/javacertificate.jpg"),
      imageAlt: "Java Full Stack training",
      footerLink: []
    },
    {
      title: "Naukri Campus Young Turks 2026",
      subtitle:
        "Achieved a score of 98.80 percentile in the Naukri Campus Young Turks assessment.",
      image: require("./assets/images/Naukricert.png"),
      imageAlt: "Coding achievement",
      footerLink: []
    },
    {
      title: "Tech Synergy Coding Contest 2026",
      subtitle:
        "Recognized as a Top Performer in the Tech Synergy Coding Contest.",
      image: require("./assets/images/TechSynergy.png"),
      imageAlt: "Coding contest achievement",
      footerLink: []
    },
    {
      title: "Smart India Hackathon 2025",
      subtitle:
        "Qualified at the college level for Smart India Hackathon 2025.",
      
      imageAlt: "Hackathon achievement",
      footerLink: []
    },
    {
      title: "500+ DSA Problems Solved",
      subtitle:
        "Solved over 500 Data Structures and Algorithms problems across coding platforms.",
      image: require("./assets/images/leetcode.png"),
      imageAlt: "Data structures and algorithms",
      footerLink: []
    }
  ],

  display: true
};


// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle: "Technical articles and learnings.",
  displayMediumBlogs: "false",
  blogs: [],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "Talks",
  subtitle: "Technical discussions and speaking engagements.",
  talks: [],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "Conversations about technology and learning.",
  podcast: [],
  display: false
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle: "Feel free to reach out for opportunities, collaborations or just to connect.",
  number: "",
  email_address: "katherinpandey@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
