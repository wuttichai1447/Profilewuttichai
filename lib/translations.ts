export interface Translations {
  nav: {
    home: string;
    about: string;
    skills: string;
    projects: string;
    experience: string;
    contact: string;
    downloadCV: string;
  };
    hero: {
      title: string;
      subtitle: string;
      description: string;
      viewProjects: string;
      getInTouch: string;
      downloadCV: string;
    };
  about: {
    title: string;
    description: string;
    highlights: string[];
  };
  skills: {
    title: string;
    categories: {
      [key: string]: string;
    };
    coreSkills: string;
  };
  projects: {
    title: string;
    subtitle: string;
    viewDetails: string;
    filterAll: string;
    filterWeb: string;
    filterMobile: string;
    filterDesktop: string;
    technologies: string;
    category: string;
    teamSize: string;
    duration: string;
    keyFeatures: string;
    challenges: string;
    solutions: string;
    backToProjects: string;
    projects: {
      title: string;
      description: string;
      technologies: string[];
      category: string;
      features: string[];
      challenges: string[];
      solutions: string[];
      teamSize: string;
      duration: string;
    }[];
  };
  experience: {
    title: string;
    subtitle: string;
    present: string;
    months: {
      [key: string]: string;
    };
    experiences: {
      title: string;
      company: string;
      period: string;
      description: string;
      technologies: string[];
    }[];
  };
  contact: {
    title: string;
    email: string;
    phone: string;
    location: string;
    getInTouch: string;
  };
}

export const translations: { [key: string]: Translations } = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
      downloadCV: "Download CV"
    },
    hero: {
      title: "Wuttichai Jitphunpon",
      subtitle: "Full Stack Developer",
      description: "Experienced in modern web technologies including React, Next.js, ASP.NET, and database systems",
      viewProjects: "View Projects",
      getInTouch: "Get In Touch",
      downloadCV: "Download CV"
    },
    about: {
      title: "About Me",
      description: "Hello! I'm Wuttichai Jitphunpon, a passionate Full Stack Developer with extensive experience in modern web technologies. I specialize in creating responsive, scalable web applications using cutting-edge frameworks and tools.",
      highlights: [
        "Full-stack development with React, Next.js, and ASP.NET Core",
        "Database design and optimization with MySQL, SQL Server, and MariaDB",
        "Version control and collaboration with Git",
        "Agile development methodologies and team collaboration"
      ]
    },
    skills: {
      title: "Technical Skills",
      categories: {
        "Frontend": "Frontend",
        "Backend": "Backend",
        "Database": "Database",
        "Tools & Platforms": "Tools & Platforms"
      },
      coreSkills: "Skills"
    },
    projects: {
      title: "Featured Projects",
      subtitle: "A showcase of my recent work and technical achievements",
      viewDetails: "View Details",
      filterAll: "All",
      filterWeb: "Web App",
      filterMobile: "Mobile App",
      filterDesktop: "Desktop App",
      technologies: "Technologies",
      category: "Category",
      teamSize: "Team Size",
      duration: "Duration",
      keyFeatures: "Key Features",
      challenges: "Challenges",
      solutions: "Solutions",
      backToProjects: "Back to Projects",
      projects: [
        {
          title: "Web App Scanner",
          description: "This project is a comprehensive stock management system built with a modern and robust technology stack, designed for efficient inventory control. The system is developed using Next.js, which provides a powerful framework for building a fast, server-rendered application. The entire codebase is written in TypeScript to ensure type safety and maintain high code quality. For the user interface, Material-UI (MUI) is leveraged to create a professional, responsive, and visually appealing design.",
          technologies: ["ASP .NET Core", "SQL Server", "Next.TS", "Material-UI"],
          category: "Web Applications",
          features: [
            "Real-time inventory tracking",
            "User authentication and authorization",
            "Responsive design with Material-UI",
            "TypeScript for type safety",
            "Server-side rendering with Next.js"
          ],
          challenges: [
            "Managing large datasets efficiently",
            "Implementing real-time updates",
            "Ensuring data consistency across multiple users"
          ],
          solutions: [
            "Implemented pagination and lazy loading",
            "Used WebSocket for real-time updates",
            "Applied database transactions and optimistic locking"
          ],
          teamSize: "1 developer",
          duration: "3 months"
        },
        {
          title: "Handheld",
          description: "Web-based inventory management system designed for warehouse operations. Features include barcode scanning, real-time inventory tracking, goods receipt management, and API integration for seamless data synchronization across web browsers.",
          technologies: ["ASP.NET Core", "React", "SQL Server", "RESTful API", "JavaScript", "Bootstrap"],
          category: "Web Applications",
          features: [
            "Barcode scanning for inventory tracking",
            "Real-time inventory updates",
            "Goods receipt management system",
            "User authentication and authorization",
            "API integration for data synchronization",
            "Responsive web design for mobile devices",
            "Cross-browser compatibility"
          ],
          challenges: [
            "Implementing barcode scanning in web browsers",
            "Ensuring data consistency across multiple users",
            "Optimizing performance for web applications",
            "Creating responsive design for various screen sizes"
          ],
          solutions: [
            "Integrated web-based barcode scanning libraries",
            "Implemented robust API synchronization",
            "Used efficient database queries and caching",
            "Applied responsive web design principles"
          ],
          teamSize: "1 developer",
          duration: "3 months"
        },
        {
          title: "E-TAX",
          description: "Electronic tax filing and management system designed to streamline tax processes for businesses and individuals. Features include automated tax calculations, document management, and secure filing capabilities.",
          technologies: ["ASP.NET Core", "React", "SQL Server", "Entity Framework", "Bootstrap"],
          category: "Web Applications",
          features: [
            "Automated tax calculations",
            "Document management system",
            "Secure electronic filing",
            "User authentication and authorization",
            "Tax form generation",
            "Payment processing integration",
            "Report generation and analytics"
          ],
          challenges: [
            "Implementing complex tax calculation logic",
            "Ensuring data security and compliance",
            "Handling large volumes of tax documents",
            "Integrating with government tax systems"
          ],
          solutions: [
            "Developed modular tax calculation engine",
            "Implemented end-to-end encryption",
            "Used document compression and indexing",
            "Applied API integration with tax authorities"
          ],
          teamSize: "1 developer",
          duration: "2 months"
        },
        {
          title: "LUX Booking System",
          description: "A comprehensive booking management system for LUX spa and massage services. Customers can browse available services, select preferred time slots, and make reservations online. The system includes admin dashboard for managing bookings, service schedules, and customer information. Features include real-time availability checking, email notifications, and Google Sign-in integration.",
          technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
          category: "Web Applications",
          features: [
            "Online service booking and reservation system",
            "Real-time availability checking",
            "Customer account management",
            "Admin dashboard for booking management",
            "Email notification system",
            "Google Sign-in integration",
            "Service schedule management",
            "Customer profile and booking history"
          ],
          challenges: [
            "Managing real-time availability updates",
            "Implementing secure payment processing",
            "Ensuring cross-device compatibility",
            "Handling concurrent booking requests"
          ],
          solutions: [
            "Implemented database locking mechanisms",
            "Used secure payment gateway integration",
            "Applied responsive design principles",
            "Created queue system for booking requests"
          ],
          teamSize: "1 developer",
          duration: "2 months"
        },
        {
          title: "Repair Reporting System with Laravel",
          description: "This system provides multi-level user management for maintenance requests. Admins manage core data (members, buildings, etc.). Supervisors/Managers oversee requests and assign tasks. Technicians view and complete assigned work. Employees submit and track their repair requests. All users can manage their profiles and passwords.",
          technologies: ["Laravel", "PHP", "MySQL"],
          category: "Web Applications",
          features: [
            "Laravel framework implementation",
            "RESTful API development",
            "Database migration system",
            "Authentication and authorization",
            "File upload functionality"
          ],
          challenges: [
            "Learning Laravel framework",
            "Implementing complex relationships",
            "Optimizing database queries"
          ],
          solutions: [
            "Used Laravel Eloquent ORM",
            "Implemented proper database indexing",
            "Applied query optimization techniques"
          ],
          teamSize: "1 developer",
          duration: "2 months"
        },
        {
          title: "Web API Stock products",
          description: "Develop an inventory system API using ASP.NET and SQL Server. The following functions are available: Add, delete, and edit products; Add, delete, and edit product categories; Add, delete, and edit product inventory; Manage authentication with JWT tokens; Deployment",
          technologies: ["ASP .NET Core", "SQL Server", "JWT"],
          category: "Web Applications",
          features: [
            "RESTful API development",
            "JWT authentication",
            "CRUD operations for products",
            "Category management",
            "Inventory tracking"
          ],
          challenges: [
            "Implementing JWT authentication",
            "Designing efficient API endpoints",
            "Handling large product catalogs"
          ],
          solutions: [
            "Used ASP.NET Core Identity",
            "Applied RESTful design principles",
            "Implemented pagination and filtering"
          ],
          teamSize: "1 developer",
          duration: "1 month"
        },
        {
          title: "ONE ERP Website",
          description: "Responsive corporate website with custom WordPress theme development. Includes content management system and SEO optimization.",
          technologies: ["WordPress", "PHP", "MySQL", "JavaScript", "CSS3"],
          category: "Websites",
          features: [
            "Custom WordPress theme",
            "Content management system",
            "SEO optimization",
            "Mobile responsive design",
            "Contact form integration"
          ],
          challenges: [
            "Creating custom WordPress functionality",
            "Optimizing for search engines",
            "Ensuring cross-browser compatibility"
          ],
          solutions: [
            "Developed custom plugins and hooks",
            "Implemented structured data markup",
            "Used CSS Grid and Flexbox for layout"
          ],
          teamSize: "1 developer",
          duration: "1 month"
        },
        {
          title: "LUX Booking Management System",
          description: "Interactive dashboard for data visualization and analytics. Features real-time charts and reporting capabilities.",
          technologies: ["HTML", "JavaScript", "CSS", "MS Server", "PHP"],
          category: "Web Applications",
          features: [
            "Interactive dashboard",
            "Real-time data visualization",
            "Report generation",
            "User management",
            "Booking system"
          ],
          challenges: [
            "Creating interactive charts and graphs",
            "Handling large amounts of data",
            "Ensuring real-time updates"
          ],
          solutions: [
            "Used Chart.js for data visualization",
            "Implemented data pagination",
            "Applied AJAX for real-time updates"
          ],
          teamSize: "1 developer",
          duration: "2 months"
        },
        {
          title: "Lux Thai Massage",
          description: "Interactive dashboard for data visualization and analytics. Features real-time charts and reporting capabilities.",
          technologies: ["WordPress", "HTML", "CSS", "JavaScript"],
          category: "Websites",
          features: [
            "WordPress website",
            "Booking system integration",
            "Service showcase",
            "Contact information",
            "Mobile responsive design"
          ],
          challenges: [
            "Integrating booking system",
            "Creating attractive design",
            "Optimizing for mobile devices"
          ],
          solutions: [
            "Used custom WordPress plugins",
            "Applied modern CSS techniques",
            "Implemented responsive design principles"
          ],
          teamSize: "1 developer",
          duration: "1 month"
        },
        {
          title: "Sortgaming",
          description: "Interactive dashboard for data visualization and analytics. Features real-time charts and reporting capabilities.",
          technologies: ["WordPress", "HTML", "CSS", "JavaScript"],
          category: "Websites",
          features: [
            "Gaming community website",
            "News and updates section",
            "User registration system",
            "Forum functionality",
            "Event calendar"
          ],
          challenges: [
            "Building community features",
            "Managing user-generated content",
            "Creating engaging user interface"
          ],
          solutions: [
            "Used bbPress for forum functionality",
            "Implemented content moderation",
            "Applied gamification elements"
          ],
          teamSize: "1 developer",
          duration: "2 months"
        },
        {
          title: "ESPORT Sortgaming",
          description: "Interactive dashboard for data visualization and analytics. Features real-time charts and reporting capabilities.",
          technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],
          category: "Websites",
          features: [
            "Esports tournament platform",
            "Live streaming integration",
            "Team management system",
            "Match scheduling",
            "Leaderboard system"
          ],
          challenges: [
            "Integrating live streaming",
            "Managing tournament brackets",
            "Handling real-time updates"
          ],
          solutions: [
            "Used Twitch API for streaming",
            "Implemented tournament bracket logic",
            "Applied WebSocket for real-time updates"
          ],
          teamSize: "3 developers",
          duration: "3 months"
        },
        {
          title: "Lalanta Camping and Cafe",
          description: "Interactive dashboard for data visualization and analytics. Features real-time charts and reporting capabilities.",
          technologies: ["WordPress", "HTML", "CSS", "JavaScript"],
          category: "Websites",
          features: [
            "Business website",
            "Menu showcase",
            "Reservation system",
            "Location information",
            "Photo gallery"
          ],
          challenges: [
            "Creating attractive food presentation",
            "Implementing reservation system",
            "Optimizing for local SEO"
          ],
          solutions: [
            "Used high-quality food photography",
            "Integrated booking plugins",
            "Applied local SEO best practices"
          ],
          teamSize: "1 developer",
          duration: "1 month"
        },
        {
          title: "Sortgaming News",
          description: "Interactive dashboard for data visualization and analytics. Features real-time charts and reporting capabilities.",
          technologies: ["WordPress", "HTML", "CSS", "JavaScript"],
          category: "Websites",
          features: [
            "News portal",
            "Article management system",
            "Comment system",
            "Social media integration",
            "Search functionality"
          ],
          challenges: [
            "Managing content workflow",
            "Implementing search functionality",
            "Handling user comments"
          ],
          solutions: [
            "Used custom post types",
            "Implemented Elasticsearch",
            "Applied comment moderation system"
          ],
          teamSize: "1 developer",
          duration: "1 month"
        }
      ]
    },
    experience: {
      title: "Work Experience",
      subtitle: "My professional journey and key achievements in software development",
      present: "Present",
      months: {
        "Jan": "Jan", "Feb": "Feb", "Mar": "Mar", "Apr": "Apr",
        "May": "May", "Jun": "Jun", "Jul": "Jul", "Aug": "Aug",
        "Sep": "Sep", "Oct": "Oct", "Nov": "Nov", "Dec": "Dec"
      },
      experiences: [
        {
          title: "Full Stack Developer",
          company: "NEO ADVANCE TECHNOLOGY CO., LTD.",
          period: "Feb 2025 - Present",
          description: "Developed comprehensive web applications using modern PHP stack with MySQL. Implemented Google OAuth authentication, Stripe payment integration, and responsive frontend using HTML5, CSS3, and vanilla JavaScript ES6+. Built user management systems with session handling and email services using PHPMailer and Gmail SMTP.",
          technologies: ["PHP", "Laravel", "MySQL", "HTML5", "CSS3", "JavaScript ES6+", "Stripe API", "Google OAuth", "PHPMailer"]
        },
        {
          title: "Senior Full Stack Developer",
          company: "Systems Soft Consultants",
          period: "July 2023 – 31 January 2025",
          description: "Lead development of enterprise web applications using ASP.NET Core and React. Managed database architecture and optimization for high-traffic applications.",
          technologies: ["ASP.NET Core", "React", "SQL Server", "Azure", "TypeScript"]
        },
        {
          title: "Frontend Developer (Outsource)",
          company: "LINK FLOW COMPANY LIMITED",
          period: "Feb 2023 - Jun 2023",
          description: "Outsource at the National Telecommunication Company (Chaenwatana, Laksi). Developed front-end applications using Next.js and React.js frameworks for publicly visible website components.",
          technologies: ["Next.js", "React.js", "JavaScript", "HTML5", "CSS3"]
        },
        {
          title: "Web Developer",
          company: "sortgaming",
          period: "Jan 2022–Dec 2022",
          description: "Developed custom web solutions and WordPress themes. Collaborated with design teams to create responsive, user-friendly interfaces.",
          technologies: ["WordPress", "PHP", "JavaScript", "MySQL", "CSS3"]
        },
        {
          title: "Computer Business Instructor",
          company: "Phanna College of Business Administration and Technology",
          period: "Jan 2020 - Dec 2021",
          description: "Taught computer business subjects and managed network systems. Responsible for computer equipment maintenance and troubleshooting. Provided technical support and training for students and staff.",
          technologies: ["Computer Systems", "Network Administration", "Hardware Maintenance", "Technical Support", "Educational Technology"]
        },
        {
          title: "Web Developer (Internship)",
          company: "SeedSoft",
          period: "October 2018 - February 2019",
          description: "Developed websites that required solid skills to help develop both front-end and back-end. Completed cooperative education program focusing on full-stack web development using CodeIgniter framework.",
          technologies: ["CodeIgniter", "HTML", "CSS", "JavaScript", "PHP", "MySQL"]
        }
      ]
    },
    contact: {
      title: "Get In Touch",
      email: "Email",
      phone: "Phone",
      location: "Location",
      getInTouch: "Let's work together on your next project!"
    }
  },
  th: {
    nav: {
      home: "หน้าแรก",
      about: "เกี่ยวกับฉัน",
      skills: "ทักษะ",
      projects: "โปรเจค",
      experience: "ประสบการณ์",
      contact: "ติดต่อ",
      downloadCV: "ดาวน์โหลด CV"
    },
    hero: {
      title: "วุฒิชัย จิตรพูลผล",
      subtitle: "นักพัฒนา Full Stack",
      description: "มีประสบการณ์ในเทคโนโลยีเว็บสมัยใหม่ รวมถึง React, Next.js, ASP.NET และระบบฐานข้อมูล",
      viewProjects: "ดูโปรเจค",
      getInTouch: "ติดต่อฉัน",
      downloadCV: "ดาวน์โหลด CV"
    },
    about: {
      title: "เกี่ยวกับฉัน",
      description: "สวัสดี! ผมชื่อ วุฒิชัย จิตรพูลผล เป็นนักพัฒนา Full Stack ที่มีความหลงใหลในการพัฒนาเว็บแอปพลิเคชัน ผมมีความเชี่ยวชาญในการสร้างเว็บแอปพลิเคชันที่ตอบสนองและขยายได้ โดยใช้เฟรมเวิร์กและเครื่องมือที่ทันสมัย",
      highlights: [
        "การพัฒนา Full-stack ด้วย React, Next.js และ ASP.NET Core",
        "การออกแบบและปรับปรุงฐานข้อมูลด้วย MySQL, SQL Server และ MariaDB",
        "การควบคุมเวอร์ชันและการทำงานร่วมกันด้วย Git",
        "วิธีการพัฒนาแบบ Agile และการทำงานร่วมกันเป็นทีม"
      ]
    },
    skills: {
      title: "ทักษะทางเทคนิค",
      categories: {
        "Frontend": "ส่วนหน้า",
        "Backend": "ส่วนหลัง",
        "Database": "ฐานข้อมูล",
        "Tools & Platforms": "เครื่องมือและแพลตฟอร์ม"
      },
      coreSkills: "ทักษะ"
    },
    projects: {
      title: "โปรเจคเด่น",
      subtitle: "ผลงานและการประสบความสำเร็จทางเทคนิคล่าสุดของฉัน",
      viewDetails: "ดูรายละเอียด",
      filterAll: "ทั้งหมด",
      filterWeb: "เว็บแอป",
      filterMobile: "แอปมือถือ",
      filterDesktop: "แอปเดสก์ท็อป",
      technologies: "เทคโนโลยี",
      category: "หมวดหมู่",
      teamSize: "ขนาดทีม",
      duration: "ระยะเวลา",
      keyFeatures: "ฟีเจอร์หลัก",
      challenges: "ความท้าทาย",
      solutions: "วิธีแก้ไข",
      backToProjects: "กลับไปยังโปรเจค",
      projects: [
        {
          title: "Web App Scanner",
          description: "โปรเจคนี้เป็นระบบจัดการสต็อกที่ครอบคลุม สร้างด้วยเทคโนโลยีสแต็คที่ทันสมัยและแข็งแกร่ง ออกแบบมาเพื่อการควบคุมสินค้าคงคลังที่มีประสิทธิภาพ ระบบนี้พัฒนาด้วย Next.js ซึ่งให้เฟรมเวิร์กที่ทรงพลังสำหรับการสร้างแอปพลิเคชันที่เร็วและเรนเดอร์จากเซิร์ฟเวอร์ โค้ดทั้งหมดเขียนด้วย TypeScript เพื่อความปลอดภัยของประเภทและรักษาคุณภาพโค้ดให้สูง สำหรับส่วนติดต่อผู้ใช้ ใช้ Material-UI (MUI) เพื่อสร้างการออกแบบที่เป็นมืออาชีพ ตอบสนอง และสวยงาม",
          technologies: ["ASP .NET Core", "SQL Server", "Next.TS", "Material-UI"],
          category: "แอปพลิเคชันเว็บ",
          features: [
            "การติดตามสต็อกแบบเรียลไทม์",
            "การยืนยันตัวตนและการอนุญาตผู้ใช้",
            "การออกแบบที่ตอบสนองด้วย Material-UI",
            "TypeScript เพื่อความปลอดภัยของประเภท",
            "การเรนเดอร์จากเซิร์ฟเวอร์ด้วย Next.js"
          ],
          challenges: [
            "การจัดการชุดข้อมูลขนาดใหญ่อย่างมีประสิทธิภาพ",
            "การใช้งานการอัปเดตแบบเรียลไทม์",
            "การรักษาความสอดคล้องของข้อมูลระหว่างผู้ใช้หลายคน"
          ],
          solutions: [
            "ใช้งานการแบ่งหน้าและการโหลดแบบขี้เกียจ",
            "ใช้ WebSocket สำหรับการอัปเดตแบบเรียลไทม์",
            "ใช้การทำธุรกรรมฐานข้อมูลและการล็อกแบบมองโลกในแง่ดี"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "3 เดือน"
        },
        {
          title: "Handheld",
          description: "ระบบจัดการสินค้าคงคลังแบบเว็บที่ออกแบบมาสำหรับการดำเนินงานในคลังสินค้า มีฟีเจอร์รวมถึงการสแกนบาร์โค้ด การติดตามสินค้าคงคลังแบบเรียลไทม์ การจัดการใบเสร็จรับสินค้า และการรวม API สำหรับการซิงค์ข้อมูลที่ราบรื่นข้ามเบราว์เซอร์เว็บ",
          technologies: ["ASP.NET Core", "React", "SQL Server", "RESTful API", "JavaScript", "Bootstrap"],
          category: "แอปพลิเคชันเว็บ",
          features: [
            "การสแกนบาร์โค้ดสำหรับการติดตามสินค้าคงคลัง",
            "การอัปเดตสินค้าคงคลังแบบเรียลไทม์",
            "ระบบจัดการใบเสร็จรับสินค้า",
            "การยืนยันตัวตนและการอนุญาตผู้ใช้",
            "การรวม API สำหรับการซิงค์ข้อมูล",
            "การออกแบบเว็บที่ตอบสนองสำหรับอุปกรณ์มือถือ",
            "ความเข้ากันได้ข้ามเบราว์เซอร์"
          ],
          challenges: [
            "การใช้งานการสแกนบาร์โค้ดในเบราว์เซอร์เว็บ",
            "การรักษาความสอดคล้องของข้อมูลระหว่างผู้ใช้หลายคน",
            "การปรับปรุงประสิทธิภาพสำหรับแอปพลิเคชันเว็บ",
            "การสร้างการออกแบบที่ตอบสนองสำหรับขนาดหน้าจอต่างๆ"
          ],
          solutions: [
            "รวมไลบรารีการสแกนบาร์โค้ดแบบเว็บ",
            "ใช้งานการซิงค์ API ที่แข็งแกร่ง",
            "ใช้การสืบค้นฐานข้อมูลและการแคชที่มีประสิทธิภาพ",
            "ใช้หลักการออกแบบเว็บที่ตอบสนอง"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "3 เดือน"
        },
        {
          title: "E-TAX",
          description: "ระบบการยื่นและจัดการภาษีอิเล็กทรอนิกส์ที่ออกแบบมาเพื่อปรับปรุงกระบวนการภาษีสำหรับธุรกิจและบุคคล มีฟีเจอร์รวมถึงการคำนวณภาษีอัตโนมัติ การจัดการเอกสาร และความสามารถในการยื่นที่ปลอดภัย",
          technologies: ["ASP.NET Core", "React", "SQL Server", "Entity Framework", "Bootstrap"],
          category: "แอปพลิเคชันเว็บ",
          features: [
            "การคำนวณภาษีอัตโนมัติ",
            "ระบบจัดการเอกสาร",
            "การยื่นอิเล็กทรอนิกส์ที่ปลอดภัย",
            "การยืนยันตัวตนและการอนุญาตผู้ใช้",
            "การสร้างแบบฟอร์มภาษี",
            "การรวมการประมวลผลการชำระเงิน",
            "การสร้างรายงานและการวิเคราะห์"
          ],
          challenges: [
            "การใช้งานตรรกะการคำนวณภาษีที่ซับซ้อน",
            "การรักษาความปลอดภัยของข้อมูลและการปฏิบัติตามกฎระเบียบ",
            "การจัดการเอกสารภาษีจำนวนมาก",
            "การรวมกับระบบภาษีของรัฐบาล"
          ],
          solutions: [
            "พัฒนาเครื่องมือคำนวณภาษีแบบโมดูลาร์",
            "ใช้งานการเข้ารหัสแบบ end-to-end",
            "ใช้การบีบอัดเอกสารและการจัดทำดัชนี",
            "ใช้การรวม API กับหน่วยงานภาษี"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "2 เดือน"
        },
        {
          title: "LUX Booking System",
          description: "ระบบจัดการการจองบริการสปาและนวด LUX อย่างครบวงจร ลูกค้าสามารถเรียกดูบริการที่มี ให้เลือกช่วงเวลาที่ต้องการ และทำการจองออนไลน์ ระบบมีแดชบอร์ดสำหรับผู้ดูแลระบบเพื่อจัดการการจอง ตารางบริการ และข้อมูลลูกค้า มีฟีเจอร์ตรวจสอบความพร้อมใช้งานแบบเรียลไทม์ การแจ้งเตือนทางอีเมล และการเข้าสู่ระบบด้วย Google",
          technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
          category: "แอปพลิเคชันเว็บ",
          features: [
            "ระบบจองและสำรองบริการออนไลน์",
            "ตรวจสอบความพร้อมใช้งานแบบเรียลไทม์",
            "จัดการบัญชีลูกค้า",
            "แดชบอร์ดผู้ดูแลระบบสำหรับจัดการการจอง",
            "ระบบแจ้งเตือนทางอีเมล",
            "การเข้าสู่ระบบด้วย Google",
            "จัดการตารางบริการ",
            "โปรไฟล์ลูกค้าและประวัติการจอง"
          ],
          challenges: [
            "การจัดการการอัปเดตความพร้อมใช้งานแบบเรียลไทม์",
            "การใช้งานการประมวลผลการชำระเงินที่ปลอดภัย",
            "การรับรองความเข้ากันได้ข้ามอุปกรณ์",
            "การจัดการคำขอจองพร้อมกัน"
          ],
          solutions: [
            "ใช้งานกลไกการล็อกฐานข้อมูล",
            "ใช้การรวมเข้ากับเกตเวย์การชำระเงินที่ปลอดภัย",
            "ใช้หลักการออกแบบที่ตอบสนอง",
            "สร้างระบบคิวสำหรับคำขอจอง"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "2 เดือน"
        },
        {
          title: "Repair Reporting System with Laravel",
          description: "ระบบนี้ให้การจัดการผู้ใช้หลายระดับสำหรับคำขอการบำรุงรักษา ผู้ดูแลระบบจัดการข้อมูลหลัก (สมาชิก อาคาร ฯลฯ) ผู้ควบคุม/ผู้จัดการดูแลคำขอและมอบหมายงาน ช่างเทคนิคดูและทำงานที่ได้รับมอบหมาย พนักงานส่งและติดตามคำขอซ่อมแซม ผู้ใช้ทุกคนสามารถจัดการโปรไฟล์และรหัสผ่านของตนได้",
          technologies: ["Laravel", "PHP", "MySQL"],
          category: "แอปพลิเคชันเว็บ",
          features: [
            "การใช้งานเฟรมเวิร์ก Laravel",
            "การพัฒนา RESTful API",
            "ระบบการย้ายฐานข้อมูล",
            "การยืนยันตัวตนและการอนุญาต",
            "ฟังก์ชันการอัปโหลดไฟล์"
          ],
          challenges: [
            "การเรียนรู้เฟรมเวิร์ก Laravel",
            "การใช้งานความสัมพันธ์ที่ซับซ้อน",
            "การปรับปรุงการสืบค้นฐานข้อมูล"
          ],
          solutions: [
            "ใช้ Laravel Eloquent ORM",
            "ใช้งานการจัดทำดัชนีฐานข้อมูลที่เหมาะสม",
            "ใช้เทคนิคการปรับปรุงการสืบค้น"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "2 เดือน"
        },
        {
          title: "Web API Stock products",
          description: "พัฒนาระบบ API สินค้าคงคลังโดยใช้ ASP.NET และ SQL Server ฟังก์ชันที่มีให้: เพิ่ม ลบ และแก้ไขผลิตภัณฑ์ เพิ่ม ลบ และแก้ไขหมวดหมู่ผลิตภัณฑ์ เพิ่ม ลบ และแก้ไขสินค้าคงคลัง จัดการการยืนยันตัวตนด้วย JWT tokens การติดตั้ง",
          technologies: ["ASP .NET Core", "SQL Server", "JWT"],
          category: "แอปพลิเคชันเว็บ",
          features: [
            "การพัฒนา RESTful API",
            "การยืนยันตัวตน JWT",
            "การดำเนินการ CRUD สำหรับผลิตภัณฑ์",
            "การจัดการหมวดหมู่",
            "การติดตามสินค้าคงคลัง"
          ],
          challenges: [
            "การใช้งานการยืนยันตัวตน JWT",
            "การออกแบบ API endpoints ที่มีประสิทธิภาพ",
            "การจัดการแคตาล็อกผลิตภัณฑ์ขนาดใหญ่"
          ],
          solutions: [
            "ใช้ ASP.NET Core Identity",
            "ใช้หลักการออกแบบ RESTful",
            "ใช้งานการแบ่งหน้าและการกรอง"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "1 เดือน"
        },
        {
          title: "ONE ERP Website",
          description: "เว็บไซต์บริษัทที่ตอบสนองด้วยการพัฒนาธีม WordPress แบบกำหนดเอง รวมถึงระบบจัดการเนื้อหาและการปรับปรุง SEO",
          technologies: ["WordPress", "PHP", "MySQL", "JavaScript", "CSS3"],
          category: "เว็บไซต์",
          features: [
            "ธีม WordPress แบบกำหนดเอง",
            "ระบบจัดการเนื้อหา",
            "การปรับปรุง SEO",
            "การออกแบบที่ตอบสนองบนมือถือ",
            "การรวมแบบฟอร์มติดต่อ"
          ],
          challenges: [
            "การสร้างฟังก์ชัน WordPress แบบกำหนดเอง",
            "การปรับปรุงสำหรับเครื่องมือค้นหา",
            "การรับประกันความเข้ากันได้ข้ามเบราว์เซอร์"
          ],
          solutions: [
            "พัฒนา plugins และ hooks แบบกำหนดเอง",
            "ใช้ structured data markup",
            "ใช้ CSS Grid และ Flexbox สำหรับ layout"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "1 เดือน"
        },
        {
          title: "LUX Booking Management System",
          description: "แดชบอร์ดแบบโต้ตอบสำหรับการแสดงข้อมูลและการวิเคราะห์ มีฟีเจอร์แผนภูมิแบบเรียลไทม์และความสามารถในการสร้างรายงาน",
          technologies: ["HTML", "JavaScript", "CSS", "MS Server", "PHP"],
          category: "แอปพลิเคชันเว็บ",
          features: [
            "แดชบอร์ดแบบโต้ตอบ",
            "การแสดงข้อมูลแบบเรียลไทม์",
            "การสร้างรายงาน",
            "การจัดการผู้ใช้",
            "ระบบจอง"
          ],
          challenges: [
            "การสร้างแผนภูมิและกราฟแบบโต้ตอบ",
            "การจัดการข้อมูลจำนวนมาก",
            "การรับประกันการอัปเดตแบบเรียลไทม์"
          ],
          solutions: [
            "ใช้ Chart.js สำหรับการแสดงข้อมูล",
            "ใช้การแบ่งหน้า",
            "ใช้ AJAX สำหรับการอัปเดตแบบเรียลไทม์"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "2 เดือน"
        },
        {
          title: "Lux Thai Massage",
          description: "แดชบอร์ดแบบโต้ตอบสำหรับการแสดงข้อมูลและการวิเคราะห์ มีฟีเจอร์แผนภูมิแบบเรียลไทม์และความสามารถในการสร้างรายงาน",
          technologies: ["WordPress", "HTML", "CSS", "JavaScript"],
          category: "เว็บไซต์",
          features: [
            "เว็บไซต์ WordPress",
            "การรวมระบบจอง",
            "การแสดงบริการ",
            "ข้อมูลติดต่อ",
            "การออกแบบที่ตอบสนองบนมือถือ"
          ],
          challenges: [
            "การรวมระบบจอง",
            "การสร้างการออกแบบที่น่าสนใจ",
            "การปรับปรุงสำหรับอุปกรณ์มือถือ"
          ],
          solutions: [
            "ใช้ plugins WordPress แบบกำหนดเอง",
            "ใช้เทคนิค CSS สมัยใหม่",
            "ใช้หลักการออกแบบที่ตอบสนอง"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "1 เดือน"
        },
        {
          title: "Sortgaming",
          description: "แดชบอร์ดแบบโต้ตอบสำหรับการแสดงข้อมูลและการวิเคราะห์ มีฟีเจอร์แผนภูมิแบบเรียลไทม์และความสามารถในการสร้างรายงาน",
          technologies: ["WordPress", "HTML", "CSS", "JavaScript"],
          category: "เว็บไซต์",
          features: [
            "เว็บไซต์ชุมชนเกม",
            "ส่วนข่าวและอัปเดต",
            "ระบบลงทะเบียนผู้ใช้",
            "ฟังก์ชันฟอรัม",
            "ปฏิทินกิจกรรม"
          ],
          challenges: [
            "การสร้างฟีเจอร์ชุมชน",
            "การจัดการเนื้อหาจากผู้ใช้",
            "การสร้างอินเทอร์เฟซผู้ใช้ที่น่าสนใจ"
          ],
          solutions: [
            "ใช้ bbPress สำหรับฟังก์ชันฟอรัม",
            "ใช้ระบบกลั่นกรองเนื้อหา",
            "ใช้องค์ประกอบ gamification"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "2 เดือน"
        },
        {
          title: "ESPORT Sortgaming",
          description: "แดชบอร์ดแบบโต้ตอบสำหรับการแสดงข้อมูลและการวิเคราะห์ มีฟีเจอร์แผนภูมิแบบเรียลไทม์และความสามารถในการสร้างรายงาน",
          technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],
          category: "เว็บไซต์",
          features: [
            "แพลตฟอร์มทัวร์นาเมนต์ Esports",
            "การรวมสตรีมมิ่งสด",
            "ระบบจัดการทีม",
            "การจัดตารางแมตช์",
            "ระบบลีดเดอร์บอร์ด"
          ],
          challenges: [
            "การรวมสตรีมมิ่งสด",
            "การจัดการวงเล็บทัวร์นาเมนต์",
            "การจัดการการอัปเดตแบบเรียลไทม์"
          ],
          solutions: [
            "ใช้ Twitch API สำหรับสตรีมมิ่ง",
            "ใช้ตรรกะวงเล็บทัวร์นาเมนต์",
            "ใช้ WebSocket สำหรับการอัปเดตแบบเรียลไทม์"
          ],
          teamSize: "3 นักพัฒนา",
          duration: "3 เดือน"
        },
        {
          title: "Lalanta Camping and Cafe",
          description: "แดชบอร์ดแบบโต้ตอบสำหรับการแสดงข้อมูลและการวิเคราะห์ มีฟีเจอร์แผนภูมิแบบเรียลไทม์และความสามารถในการสร้างรายงาน",
          technologies: ["WordPress", "HTML", "CSS", "JavaScript"],
          category: "เว็บไซต์",
          features: [
            "เว็บไซต์ธุรกิจ",
            "การแสดงเมนู",
            "ระบบจอง",
            "ข้อมูลสถานที่",
            "แกลเลอรี่รูปภาพ"
          ],
          challenges: [
            "การสร้างการนำเสนออาหารที่น่าสนใจ",
            "การใช้ระบบจอง",
            "การปรับปรุงสำหรับ SEO ท้องถิ่น"
          ],
          solutions: [
            "ใช้การถ่ายภาพอาหารคุณภาพสูง",
            "รวม plugins การจอง",
            "ใช้แนวทางปฏิบัติ SEO ท้องถิ่น"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "1 เดือน"
        },
        {
          title: "Sortgaming News",
          description: "แดชบอร์ดแบบโต้ตอบสำหรับการแสดงข้อมูลและการวิเคราะห์ มีฟีเจอร์แผนภูมิแบบเรียลไทม์และความสามารถในการสร้างรายงาน",
          technologies: ["WordPress", "HTML", "CSS", "JavaScript"],
          category: "เว็บไซต์",
          features: [
            "พอร์ทัลข่าว",
            "ระบบจัดการบทความ",
            "ระบบความคิดเห็น",
            "การรวมโซเชียลมีเดีย",
            "ฟังก์ชันการค้นหา"
          ],
          challenges: [
            "การจัดการ workflow เนื้อหา",
            "การใช้ฟังก์ชันการค้นหา",
            "การจัดการความคิดเห็นผู้ใช้"
          ],
          solutions: [
            "ใช้ custom post types",
            "ใช้ Elasticsearch",
            "ใช้ระบบกลั่นกรองความคิดเห็น"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "1 เดือน"
        },
        {
          title: "E-Commerce Platform",
          description: "แพลตฟอร์มอีคอมเมิร์ซที่ครอบคลุมการแสดงสินค้า ค้นหา ตะกร้า และขั้นตอนการชำระเงิน ออกแบบให้ใช้งานง่ายและรองรับการเติบโตของธุรกิจออนไลน์",
          technologies: ["Nuxt 4", "Vue 3", "TypeScript", "Tailwind CSS", "Nuxt UI 4"],
          category: "แอปพลิเคชันเว็บ",
          features: [
            "หน้าหลักและการเรียกดูสินค้าตามหมวดหมู่",
            "ระบบค้นหาและกรองสินค้า",
            "ตะกร้าสินค้าและคำนวณยอดอัตโนมัติ",
            "ขั้นตอน Checkout แบบหลายช่วง",
            "สรุปรายการสั่งซื้อและราคาชัดเจน",
            "รองรับการใช้งานบนหลายอุปกรณ์"
          ],
          challenges: [
            "ออกแบบประสบการณ์การซื้อให้ลื่นไหลตั้งแต่เลือกสินค้าถึงชำระเงิน",
            "ดูแลประสิทธิภาพหน้าแสดงสินค้าที่มีข้อมูลจำนวนมาก",
            "จัดสมดุลระหว่างความสวยงามและความอ่านง่ายของหน้าเว็บ"
          ],
          solutions: [
            "แยกส่วน UI แบบ reusable สำหรับ catalog, cart และ checkout",
            "จัดลำดับข้อมูลสำคัญให้เห็นราคาและยอดรวมชัดเจน",
            "วางโครงสร้างคอมโพเนนต์ให้ดูแลง่ายและขยายต่อได้"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "2 เดือน"
        },
        {
          title: "n8n Workflow Automation",
          description: "ระบบอัตโนมัติด้วย n8n สำหรับเชื่อมต่อข้อมูลจากหลายแหล่ง ประมวลผลด้วย AI และส่งผลลัพธ์ออกทางอีเมลแบบอัตโนมัติ",
          technologies: ["n8n", "Webhook", "REST API", "Google Sheets", "Line Notify"],
          category: "แอปพลิเคชันเว็บ",
          features: [
            "ตั้งเวลารัน Workflow อัตโนมัติ",
            "ดึงข้อมูลจาก RSS/API และจัดรูปแบบข้อมูล",
            "เชื่อมต่อ AI node เพื่อสรุปเนื้อหา",
            "ประมวลผลข้อมูลเพิ่มเติมด้วย JavaScript node",
            "ส่งอีเมลแจ้งเตือนผลลัพธ์อัตโนมัติ",
            "โครงสร้าง Workflow แบบขยายต่อได้"
          ],
          challenges: [
            "เชื่อมต่อหลายบริการภายนอกให้ทำงานร่วมกันอย่างเสถียร",
            "ควบคุมคุณภาพผลลัพธ์จาก AI ให้สม่ำเสมอ",
            "จัดรูปแบบข้อความก่อนส่งออกให้พร้อมใช้งาน"
          ],
          solutions: [
            "ออกแบบ workflow แยกชั้น ingest, transform, delivery ชัดเจน",
            "เพิ่มขั้นตอนตรวจสอบและจัดรูปแบบก่อนส่ง",
            "ใช้แพทเทิร์น node ที่นำกลับมาใช้ซ้ำได้"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "1 เดือน"
        },
        {
          title: "AIChatbot ผู้ช่วยช่าง",
          description: "แพลตฟอร์มผู้ช่วยช่างแบบ Full Stack สำหรับจัดการงานประจำวัน แชท AI ติดตามโปรเจกต์ ไทม์ไลน์ และรายงาน/ประมาณราคาในระบบเดียว",
          technologies: ["Next.js 14", "React 18", "TypeScript", "Tailwind CSS", "Node.js", "Express", "Prisma", "PostgreSQL", "Google Gemini AI", "JWT"],
          category: "แอปพลิเคชันเว็บ",
          features: [
            "แดชบอร์ดภาพรวมงานและสถานะโปรเจกต์",
            "แชท AI สำหรับช่วยวิเคราะห์ปัญหาหน้างาน",
            "สร้าง/แก้ไขงานพร้อมแนบรูปประกอบ",
            "ติดตามความคืบหน้าและไทม์ไลน์งาน",
            "บันทึกวัสดุและรายการใช้งานต่อภารกิจ",
            "สร้างรายงานและประมาณราคาจากข้อมูลจริง"
          ],
          challenges: [
            "ออกแบบ workflow งานช่างหลายโมดูลให้ใช้งานง่าย",
            "ทำให้คำตอบ AI ตรงกับบริบทงานภาคสนาม",
            "แสดงข้อมูลจำนวนมากโดยไม่ทำให้ผู้ใช้สับสน"
          ],
          solutions: [
            "จัดโครงสร้างข้อมูลตามงาน โปรเจกต์ และรายงาน",
            "ออกแบบ prompt เฉพาะโดเมนงานช่าง",
            "ใช้เลย์เอาต์ที่เน้นการใช้งานจริงและตัดสินใจเร็ว"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "3 เดือน"
        },
        {
          title: "SmartFarm",
          description: "แอป SmartFarm สำหรับบันทึกและติดตามงานฟาร์ม รองรับการจัดการข้อมูลหน้างานแบบใช้งานจริง พร้อมหน้าสรุปผลและการตั้งค่า",
          technologies: ["Vue 3", "Nuxt", "TypeScript", "Dashboard", "Responsive Design"],
          category: "แอปพลิเคชันเว็บ",
          features: [
            "ติดตามกิจกรรมและสถานะการทำงานในฟาร์ม",
            "หน้าจอเพิ่ม/แก้ไข/ดูรายละเอียดข้อมูล",
            "แดชบอร์ดสรุปภาพรวมการดำเนินงาน",
            "โมดูลตั้งค่าระบบตามรูปแบบฟาร์ม",
            "รองรับการใช้งานบนมือถือและแท็บเล็ต"
          ],
          challenges: [
            "ออกแบบฟอร์มให้กรอกข้อมูลภาคสนามได้สะดวก",
            "จัดสมดุลระหว่างรายละเอียดข้อมูลกับความง่ายในการใช้งาน",
            "ทำให้ผู้ใช้ที่ไม่เชิงเทคนิคใช้งานได้จริง"
          ],
          solutions: [
            "แยกข้อมูลตาม workflow งานหลักของฟาร์ม",
            "ใช้หน้าจอเฉพาะงานเพื่อลดความซับซ้อน",
            "ออกแบบ UI แบบเรียบง่ายพร้อมป้ายกำกับชัดเจน"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "2 เดือน"
        },
        {
          title: "Jsanner",
          description: "ระบบเว็บสำหรับงานคลังสินค้าแบบสแกนเนอร์ ครอบคลุมกระบวนการรับเข้า จัดเก็บ หยิบสินค้า ส่งของ นับสต็อก และตรวจสอบย้อนหลัง",
          technologies: ["Web Application", "Inventory Management", "Barcode Workflow", "Dashboard", "Reporting"],
          category: "แอปพลิเคชันเว็บ",
          features: [
            "หน้าจอรองรับงานคลังแบบสแกนเนอร์",
            "โมดูลรับเข้า จัดเก็บ หยิบสินค้า และจัดส่ง",
            "กระบวนการนับสต็อกและเติมสินค้า",
            "ค้นหาสินค้าได้หลายรูปแบบ",
            "บันทึกประวัติการใช้งาน (Audit Log)",
            "แดชบอร์ดสรุปการเคลื่อนไหวสินค้า"
          ],
          challenges: [
            "ออกแบบหน้าจอให้ทำงานได้เร็วในสภาพแวดล้อมคลังสินค้า",
            "รักษาความถูกต้องของข้อมูลข้ามหลายโมดูล",
            "รองรับการตรวจสอบย้อนหลังทุกกิจกรรม"
          ],
          solutions: [
            "แยก workflow ตามประเภทงานให้ชัดเจน",
            "ใช้รูปแบบการทำงานร่วมกันแบบมาตรฐาน",
            "เพิ่มหน้ารายงานและ audit เพื่อติดตามการใช้งาน"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "3 เดือน"
        },
        {
          title: "Repairsystem (ระบบแจ้งซ่อม)",
          description: "ระบบแจ้งซ่อมสำหรับองค์กร รองรับการจัดการคำขอซ่อม สิทธิ์ผู้ใช้งานหลายระดับ และการส่งออกรายงานเพื่อการบริหารงาน",
          technologies: ["Web Application", "Role-based Access", "Dashboard", "Reporting", "Admin System"],
          category: "แอปพลิเคชันเว็บ",
          features: [
            "สร้างและติดตามใบแจ้งซ่อมตามสถานะ",
            "กำหนดสิทธิ์ตามบทบาทผู้ใช้งาน",
            "จัดการข้อมูลอาคาร แผนก และอุปกรณ์",
            "แดชบอร์ดสรุปคำขอซ่อมและภาพรวมงาน",
            "ส่งออกรายงานสำหรับผู้บริหาร"
          ],
          challenges: [
            "จัดการสิทธิ์หลายระดับให้ปลอดภัย",
            "ทำให้ทุกฝ่ายเห็นสถานะงานตรงกัน",
            "สรุปข้อมูลเชิงบริหารให้ใช้งานได้จริง"
          ],
          solutions: [
            "แยกหน้าจอตามบทบาทและสิทธิ์อย่างชัดเจน",
            "กำหนดสถานะงานมาตรฐานทั้งระบบ",
            "เพิ่มหน้ารายงานพร้อมฟังก์ชัน export"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "2 เดือน"
        },
        {
          title: "Booking",
          description: "ระบบจองแบบหลายขั้นตอน ตั้งแต่เลือกสาขา บริการ เวลา กรอกข้อมูลลูกค้า จนถึงชำระเงินและยืนยันการจอง",
          technologies: ["Web Application", "Booking System", "Multi-step Form", "Responsive UI"],
          category: "แอปพลิเคชันเว็บ",
          features: [
            "ขั้นตอนจองแบบเป็นลำดับเข้าใจง่าย",
            "เลือกบริการและผู้ให้บริการ",
            "เลือกวันเวลาและรอบที่ต้องการ",
            "แบบฟอร์มข้อมูลลูกค้าและสรุปรายการ",
            "รองรับรูปแบบการชำระเงินหลายช่องทาง"
          ],
          challenges: [
            "ลดความซับซ้อนของฟอร์มจองหลายขั้นตอน",
            "ลดโอกาสผู้ใช้หลุดระหว่างทาง",
            "แสดงข้อมูลราคาและสรุปการจองให้ชัดเจน"
          ],
          solutions: [
            "ใช้ step indicator บอกความคืบหน้าชัดเจน",
            "แบ่งข้อมูลเป็นช่วงสั้น ๆ ต่อขั้นตอน",
            "ทำหน้าสรุปการจองให้ตรวจสอบได้ง่าย"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "2 เดือน"
        },
        {
          title: "Reserve a Sports Stadium",
          description: "แพลตฟอร์มจองสนามกีฬาออนไลน์ รองรับการเลือกสนาม เลือกรอบเวลา และหน้าควบคุมสำหรับผู้ดูแล",
          technologies: ["Web Application", "Reservation System", "Admin Dashboard", "Scheduling"],
          category: "แอปพลิเคชันเว็บ",
          features: [
            "เลือกสนามและดูช่วงเวลาว่าง",
            "จัดการรอบการจองแบบ session",
            "หน้าจอแอดมินสำหรับควบคุมการจอง",
            "ภาพรวมรายได้และการใช้งานสนาม"
          ],
          challenges: [
            "แสดงสถานะคิวจองให้เข้าใจง่ายแบบเรียลไทม์",
            "ลดความซ้ำซ้อนของการจองเวลาเดียวกัน",
            "ทำให้แอดมินจัดการรอบได้รวดเร็ว"
          ],
          solutions: [
            "ออกแบบสถานะ slot เป็นสีและรูปแบบที่ต่างกันชัดเจน",
            "แยกข้อมูลตามวัน/สนาม/ช่วงเวลา",
            "เพิ่มเครื่องมือควบคุมในหน้าเดียวกับตารางจอง"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "2 เดือน"
        },
        {
          title: "Reserve a Tent Site",
          description: "ระบบจองพื้นที่กางเต็นท์ รองรับการเลือกโซน การติดตามสถานะการจองของฉัน และการจัดการโปรโมชัน",
          technologies: ["Web Application", "Reservation Platform", "Booking Management", "Responsive UI"],
          category: "แอปพลิเคชันเว็บ",
          features: [
            "เลือกพื้นที่กางเต็นท์และยืนยันการจอง",
            "หน้า My Booking สำหรับติดตามสถานะ",
            "รองรับโปรโมชันและหน้าชำระเงิน",
            "ออกแบบให้ใช้งานง่ายบนหลายอุปกรณ์"
          ],
          challenges: [
            "ทำให้ผู้ใช้เข้าใจสถานะการจองได้ทันที",
            "ลดขั้นตอนการจองให้เสร็จได้เร็ว",
            "จัดสมดุลระหว่างเนื้อหาโปรโมชันกับการจอง"
          ],
          solutions: [
            "ใช้แท็บสถานะและการ์ดข้อมูลที่อ่านง่าย",
            "ลดจำนวนขั้นตอนที่ไม่จำเป็น",
            "แยกหน้าจอโปรโมชันออกจาก flow หลักการจอง"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "2 เดือน"
        },
        {
          title: "E-Commerce App",
          description: "โปรเจกต์ UI/UX สำหรับอีคอมเมิร์ซบนอุปกรณ์พกพา เน้นประสบการณ์ใช้งานบนหลายขนาดหน้าจอและหลายรุ่นมือถือ",
          technologies: ["Mobile Web App", "E-Commerce", "Responsive Design", "UI/UX"],
          category: "แอปพลิเคชันเว็บ",
          features: [
            "ออกแบบหน้าจอแบบ Mobile-first",
            "รองรับการแสดงผลหลายรุ่นอุปกรณ์",
            "ครอบคลุม flow หลักของการซื้อสินค้า",
            "ปรับองค์ประกอบให้เหมาะกับจอขนาดเล็ก"
          ],
          challenges: [
            "ทำ UX ให้สม่ำเสมอในหลายขนาดจอ",
            "รักษาความชัดเจนของข้อมูลบนมือถือ",
            "จัดเลย์เอาต์ข้อมูลจำนวนมากให้ใช้ง่าย"
          ],
          solutions: [
            "กำหนด responsive breakpoint ตามอุปกรณ์จริง",
            "ใช้รูปแบบ UI ที่กระชับและอ่านง่าย",
            "ทดสอบหลายเวอร์ชันก่อนเลือกหน้าจอสุดท้าย"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "2 เดือน"
        },
        {
          title: "Veloledger",
          description: "แอปเชิงปฏิบัติการสำหรับติดตามงานและบันทึกรายการ รองรับหลายหน้าจอและการใช้งานบนมือถือเป็นหลัก",
          technologies: ["Mobile Web App", "Workflow UI", "Reporting", "Responsive Design"],
          category: "แอปพลิเคชันเว็บ",
          features: [
            "หน้าจอ workflow หลายขั้นตอน",
            "ระบบติดตามรายการและข้อมูลปฏิบัติงาน",
            "หน้ารายงาน/สลิปสำหรับใช้งานจริง",
            "ออกแบบรองรับมือถือหลายขนาดจอ"
          ],
          challenges: [
            "จัดการความสอดคล้องของ UX ในหลายหน้าจอ",
            "ทำ navigation ให้ใช้งานง่ายบนมือถือ",
            "แสดงข้อมูลเชิงปฏิบัติการให้ชัดเจน"
          ],
          solutions: [
            "กำหนด pattern หน้าจอมาตรฐานที่ใช้ซ้ำได้",
            "ออกแบบตามลำดับการใช้งานจริงของผู้ใช้",
            "จัดกลุ่มข้อมูลเพื่อลดความซับซ้อน"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "2 เดือน"
        },
        {
          title: "Smart Stock Mobile",
          description: "แอปจัดการสต็อกสินค้าบนมือถือแบบข้ามแพลตฟอร์ม พัฒนาด้วย React Native (Expo) ออกแบบสำหรับการจัดการสต็อกในคลังและตลาด รองรับการสแกนบาร์โค้ด/QR ฐานข้อมูลในเครื่องแบบ offline และแดชบอร์ดสรุปสถิติเข้า/ออกแบบเรียลไทม์",
          technologies: ["React Native", "Expo", "TypeScript", "SQLite (expo-sqlite)", "React Navigation", "Context API", "expo-camera"],
          category: "แอปพลิเคชันมือถือ",
          features: [
            "ระบบเข้าสู่ระบบพร้อมตรวจสอบข้อมูล (เดโม: admin / admin123)",
            "แดชบอร์ดสรุปจำนวนสินค้าและสถิติเข้า/ออกของสต็อก",
            "จัดการสินค้า: เพิ่ม แก้ไข ลบ ค้นหา และดูรายละเอียด",
            "สแกน QR/บาร์โค้ดเพื่อปรับสต็อกเข้า/ออก",
            "ประวัติการทำรายการพร้อมตัวกรองตามวันที่และสินค้า",
            "ฐานข้อมูล SQLite ในเครื่องแบบ offline พร้อมข้อมูลตัวอย่าง"
          ],
          challenges: [
            "สร้าง UX มือถือ native ที่ลื่นไหลทั้ง iOS และ Android ด้วย Expo",
            "จัดการการเก็บข้อมูลแบบ offline และความสอดคล้องของข้อมูลด้วย SQLite",
            "เชื่อมต่อกล้องของอุปกรณ์เพื่อสแกนบาร์โค้ด/QR ให้แม่นยำ"
          ],
          solutions: [
            "ใช้ React Navigation จัดการ flow หลายหน้าจออย่างเป็นระบบ",
            "รวมศูนย์ state ด้วย Context API และชั้นข้อมูล expo-sqlite",
            "ใช้ expo-camera สแกนเชื่อมกับการทำรายการสต็อก"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "1 เดือน"
        },
        {
          title: "Camping",
          description: "แอปพลิเคชันจองแคมป์ปิ้ง รองรับการเลือกโซน การจอง และหน้าชำระเงิน ออกแบบให้ใช้งานง่ายบนมือถือเมื่อเลือกพื้นที่กางเต็นท์และยืนยันการจอง",
          technologies: ["Web Application", "Reservation System", "Responsive UI", "Payment Flow"],
          category: "แอปพลิเคชันเว็บ",
          features: [
            "หน้าเลือกโซนและพื้นที่กางเต็นท์",
            "ขั้นตอนการจองแบบหลายขั้น",
            "หน้าชำระเงินและยืนยันการจอง",
            "ออกแบบรองรับมือถือ",
            "แสดงข้อมูลแคมป์ปิ้งด้วยภาพที่ชัดเจน"
          ],
          challenges: [
            "ออกแบบ flow การจองแคมป์ปิ้งให้เข้าใจง่ายบนจอเล็ก",
            "แสดงข้อมูลโซนและพื้นที่ให้ชัดเจน",
            "นำผู้ใช้จากเลือกโซนไปจนถึงชำระเงินอย่างลื่นไหล"
          ],
          solutions: [
            "แยกหน้าจอตามขั้นตอนการจอง (เลือกโซน → จอง → ชำระเงิน)",
            "ใช้ลำดับข้อมูลและภาพที่อ่านง่าย",
            "แยกหน้าชำระเงินให้โฟกัสการยืนยันการจอง"
          ],
          teamSize: "1 นักพัฒนา",
          duration: "2 เดือน"
        }
      ]
    },
    experience: {
      title: "ประสบการณ์การทำงาน",
      subtitle: "เส้นทางอาชีพและผลงานสำคัญในการพัฒนาโปรแกรมคอมพิวเตอร์",
      present: "ปัจจุบัน",
      months: {
        "Jan": "ม.ค.", "Feb": "ก.พ.", "Mar": "มี.ค.", "Apr": "เม.ย.",
        "May": "พ.ค.", "Jun": "มิ.ย.", "Jul": "ก.ค.", "Aug": "ส.ค.",
        "Sep": "ก.ย.", "Oct": "ต.ค.", "Nov": "พ.ย.", "Dec": "ธ.ค."
      },
      experiences: [
        {
          title: "นักพัฒนา Full Stack",
          company: "บริษัท นีโอ แอดวานซ์ เทคโนโลยี จำกัด",
          period: "Feb 2025 - Present",
          description: "พัฒนาเว็บแอปพลิเคชันที่ครอบคลุมโดยใช้ PHP stack ที่ทันสมัยร่วมกับ MySQL ใช้งาน Google OAuth authentication, Stripe payment integration และ frontend ที่ตอบสนองด้วย HTML5, CSS3 และ vanilla JavaScript ES6+ สร้างระบบจัดการผู้ใช้พร้อม session handling และบริการอีเมลด้วย PHPMailer และ Gmail SMTP",
          technologies: ["PHP", "Laravel", "MySQL", "HTML5", "CSS3", "JavaScript ES6+", "Stripe API", "Google OAuth", "PHPMailer"]
        },
        {
          title: "นักพัฒนา Full Stack อาวุโส",
          company: "Systems Soft Consultants",
          period: "July 2023 – 31 January 2025",
          description: "นำการพัฒนาเว็บแอปพลิเคชันระดับองค์กรด้วย ASP.NET Core และ React จัดการสถาปัตยกรรมฐานข้อมูลและการปรับปรุงประสิทธิภาพสำหรับแอปพลิเคชันที่มีผู้ใช้งานจำนวนมาก",
          technologies: ["ASP.NET Core", "React", "SQL Server", "Azure", "TypeScript"]
        },
        {
          title: "นักพัฒนา Frontend (Outsource)",
          company: "บริษัท ลิงค์ โฟลว์ จำกัด",
          period: "Feb 2023 - Jun 2023",
          description: "ทำงาน Outsource ที่บริษัท โทรคมนาคมแห่งชาติ (แจ้งวัฒนะ, หลักสี่) พัฒนาแอปพลิเคชันส่วนหน้าโดยใช้เฟรมเวิร์ก Next.js และ React.js สำหรับส่วนประกอบเว็บไซต์ที่มองเห็นได้จากสาธารณะ",
          technologies: ["Next.js", "React.js", "JavaScript", "HTML5", "CSS3"]
        },
        {
          title: "นักพัฒนาเว็บ",
          company: "sortgaming",
          period: "Jan 2022–Dec 2022",
          description: "พัฒนาโซลูชันเว็บแบบกำหนดเองและธีม WordPress ทำงานร่วมกับทีมออกแบบเพื่อสร้างอินเทอร์เฟซที่ตอบสนองและใช้งานง่าย",
          technologies: ["WordPress", "PHP", "JavaScript", "MySQL", "CSS3"]
        },
        {
          title: "อาจารย์สอนวิชาคอมพิวเตอร์ธุรกิจ",
          company: "วิทยาลัยเทคโนโลยีและบริหารธุรกิจพรรณา",
          period: "Jan 2020 - Dec 2021",
          description: "สอนวิชาคอมพิวเตอร์ธุรกิจและจัดการระบบเครือข่าย รับผิดชอบการบำรุงรักษาและแก้ไขปัญหาอุปกรณ์คอมพิวเตอร์ ให้การสนับสนุนทางเทคนิคและการฝึกอบรมสำหรับนักศึกษาและบุคลากร",
          technologies: ["ระบบคอมพิวเตอร์", "การจัดการเครือข่าย", "การบำรุงรักษาฮาร์ดแวร์", "การสนับสนุนทางเทคนิค", "เทคโนโลยีการศึกษา"]
        },
        {
          title: "นักพัฒนาเว็บ (ฝึกงาน)",
          company: "SeedSoft",
          period: "ตุลาคม 2561 - กุมภาพันธ์ 2562",
          description: "พัฒนาเว็บไซต์ที่ต้องใช้ทักษะที่แข็งแกร่งเพื่อช่วยพัฒนาทั้งส่วนหน้าและส่วนหลัง เสร็จสิ้นโปรแกรมสหกิจศึกษาโดยเน้นการพัฒนาเว็บแบบ Full-stack ด้วยเฟรมเวิร์ก CodeIgniter",
          technologies: ["CodeIgniter", "HTML", "CSS", "JavaScript", "PHP", "MySQL"]
        }
      ]
    },
    contact: {
      title: "ติดต่อฉัน",
      email: "อีเมล",
      phone: "โทรศัพท์",
      location: "ที่อยู่",
      getInTouch: "มาทำงานร่วมกันในโปรเจคถัดไปของคุณกันเถอะ!"
    }
  }
};

export function formatDateThai(dateStr: string): string {
  const monthMap: { [key: string]: string } = {
    "Jan": "ม.ค.", "Feb": "ก.พ.", "Mar": "มี.ค.", "Apr": "เม.ย.",
    "May": "พ.ค.", "Jun": "มิ.ย.", "Jul": "ก.ค.", "Aug": "ส.ค.",
    "Sep": "ก.ย.", "Oct": "ต.ค.", "Nov": "พ.ย.", "Dec": "ธ.ค."
  };

  // Convert AD year to BE year (AD + 543)
  return dateStr.replace(/\b(\w{3})\s+(\d{4})\b/g, (match, month, year) => {
    const thaiMonth = monthMap[month] || month;
    const beYear = parseInt(year) + 543;
    return `${thaiMonth} ${beYear}`;
  }).replace(/\b(\d{4})\b/g, (year) => {
    return (parseInt(year) + 543).toString();
  });
}

export function formatDateEnglish(dateStr: string): string {
  return dateStr; // Return as is for English
}
