export interface Project {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  additionalImages?: string[]; // รูปภาพเพิ่มเติม
  liveUrl: string;
  githubUrl: string;
  category: string;
  features: string[];
  challenges: string[];
  solutions: string[];
  duration: string;
  teamSize: string;
  role: string;
  technicalSummary?: {
    architecture: string;
    keyComponents: string[];
    dataFlow: string;
    securityMeasures: string[];
    performanceOptimizations: string[];
    deploymentStrategy: string;
    testingApproach: string;
    maintenancePlan: string;
  };
}

export const projects: Project[] = [
  {
    title: "Web App Scanner",
    description:
      "This project is a comprehensive stock management system built with a modern and robust technology stack, designed for efficient inventory control.The system is developed using Next.js, which provides a powerful framework for building a fast, server-rendered application. The entire codebase is written in TypeScript to ensure type safety and maintain high code quality. For the user interface, Material-UI (MUI) is leveraged to create a professional, responsive, and visually appealing design.",
    technologies: ["ASP .NET Core", "SQL Server","Next.TS","Material-UI"],
    image: "/webapp.png",
    additionalImages: [
      "/projects/web-app-scanner/prowebsscannertwo.png",
      "/projects/web-app-scanner/prowebsscanner.png",
      "/projects/web-app-scanner/prowebappthree.png",
      "/projects/web-app-scanner/po.png",
      "/projects/web-app-scanner/223390.jpg"
    ],
    liveUrl: "#",
    githubUrl: "#",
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
    duration: "3 months",
    teamSize: "1 developer",
    role: "Full Stack Developer",
    technicalSummary: {
      architecture: "Microservices architecture with Next.js frontend and ASP.NET Core Web API backend, using SQL Server for data persistence",
      keyComponents: [
        "Next.js 13+ with App Router for frontend",
        "ASP.NET Core 6.0 Web API for backend services",
        "SQL Server with Entity Framework Core ORM",
        "Material-UI v5 for component library",
        "SignalR for real-time communication",
        "JWT authentication middleware"
      ],
      dataFlow: "Client → Next.js API Routes → ASP.NET Core Web API → Entity Framework → SQL Server → Real-time updates via SignalR",
      securityMeasures: [
        "JWT token-based authentication",
        "Role-based authorization (RBAC)",
        "HTTPS enforcement",
        "SQL injection prevention with parameterized queries",
        "CORS policy configuration",
        "Input validation and sanitization"
      ],
      performanceOptimizations: [
        "Server-side rendering (SSR) with Next.js",
        "Database indexing on frequently queried columns",
        "Pagination for large datasets (50 items per page)",
        "Lazy loading for images and components",
        "Redis caching for frequently accessed data",
        "CDN for static assets"
      ],
      deploymentStrategy: "Docker containerization with Kubernetes orchestration, deployed on Azure with CI/CD pipeline using GitHub Actions",
      testingApproach: "Unit tests with Jest and React Testing Library for frontend, xUnit for backend API testing, integration tests with TestContainers",
      maintenancePlan: "Automated monitoring with Application Insights, log aggregation with Serilog, database backup strategy, and regular security updates"
    }
  },
  {
    title: "Handheld",
    description:
      "Web-based inventory management system designed for warehouse operations. Features include barcode scanning, real-time inventory tracking, goods receipt management, and API integration for seamless data synchronization across web browsers.",
    technologies: ["ASP.NET Core", "React", "SQL Server", "RESTful API", "JavaScript", "Bootstrap"],
    image: "/projects/Handheld/GoodsReceiptdetail.png",
    additionalImages: [
      "/projects/Handheld/Handheldlogin.png",
      "/projects/Handheld/Handheldone.png",
      "/projects/Handheld/Handheld1.png",
      "/projects/Handheld/Handheld2.png",
      "/projects/Handheld/Handheld3.png",
      "/projects/Handheld/Goodsreceiptindex.png",
      "/projects/Handheld/HandheldApi.png"
    ],
    liveUrl: "#",
    githubUrl: "#",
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
    duration: "3 months",
    teamSize: "1 developer",
    role: "Full Stack Developer",
    technicalSummary: {
      architecture: "SPA (Single Page Application) with React frontend and ASP.NET Core Web API backend, using SQL Server for data storage and WebRTC for barcode scanning",
      keyComponents: [
        "React 18 with Hooks and Context API",
        "ASP.NET Core 6.0 Web API with Swagger documentation",
        "SQL Server with Entity Framework Core",
        "QuaggaJS library for barcode scanning",
        "Bootstrap 5 for responsive UI",
        "Axios for HTTP client communication",
        "SignalR for real-time updates"
      ],
      dataFlow: "Mobile Device → React App → ASP.NET Core API → Entity Framework → SQL Server → Real-time sync via SignalR → Multiple devices",
      securityMeasures: [
        "JWT authentication with refresh tokens",
        "Role-based access control (Admin, Manager, Operator)",
        "API rate limiting (100 requests/minute per user)",
        "Input validation and XSS protection",
        "HTTPS with SSL certificates",
        "Database connection string encryption"
      ],
      performanceOptimizations: [
        "React.memo() for component optimization",
        "Virtual scrolling for large inventory lists",
        "Database query optimization with proper indexing",
        "Image compression and lazy loading",
        "Service worker for offline functionality",
        "CDN for static assets and libraries"
      ],
      deploymentStrategy: "Docker containers deployed on Azure App Service with Azure SQL Database, using Azure DevOps for CI/CD pipeline",
      testingApproach: "Jest and React Testing Library for frontend unit tests, xUnit for API testing, Selenium for E2E testing, Postman for API integration tests",
      maintenancePlan: "Azure Application Insights for monitoring, automated database backups, regular dependency updates, and performance monitoring dashboards"
    }
  },
  {
    title: "E-TAX",
    description:
      "Electronic tax filing and management system designed to streamline tax processes for businesses and individuals. Features include automated tax calculations, document management, and secure filing capabilities.",
    technologies: ["ASP.NET Core", "React", "SQL Server", "Entity Framework", "Bootstrap"],
    image: "/projects/etax/etax.jpg",
    additionalImages: [
      "/projects/etax/etaxone.jpg",
      "/projects/etax/etaxtwo.jpg"
    ],
    liveUrl: "#",
    githubUrl: "#",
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
    duration: "2 months",
    teamSize: "1 developer",
    role: "Full Stack Developer",
    technicalSummary: {
      architecture: "Three-tier architecture with React SPA frontend, ASP.NET Core Web API middleware, and SQL Server database with document storage in Azure Blob Storage",
      keyComponents: [
        "React 18 with Redux Toolkit for state management",
        "ASP.NET Core 6.0 Web API with custom middleware",
        "SQL Server with Entity Framework Core 6.0",
        "Azure Blob Storage for document management",
        "iTextSharp for PDF generation",
        "Bootstrap 5 with custom tax form components",
        "Stripe API for payment processing"
      ],
      dataFlow: "User Input → React Form → API Validation → Tax Calculation Engine → Database Storage → PDF Generation → Government API Submission",
      securityMeasures: [
        "Multi-factor authentication (MFA) with SMS/Email",
        "AES-256 encryption for sensitive tax data",
        "Role-based access control with fine-grained permissions",
        "Audit logging for all tax operations",
        "HTTPS with HSTS headers",
        "Data masking for PII in logs"
      ],
      performanceOptimizations: [
        "Lazy loading for tax forms and documents",
        "Caching for tax calculation results",
        "Database indexing on tax year and user ID",
        "PDF generation optimization with templates",
        "Image compression for document uploads",
        "CDN for static tax form templates"
      ],
      deploymentStrategy: "Azure App Service with Azure SQL Database, Azure Blob Storage for documents, and Azure Key Vault for secrets management",
      testingApproach: "Unit tests for tax calculation logic, integration tests for API endpoints, security testing with OWASP ZAP, and compliance testing for tax regulations",
      maintenancePlan: "Automated backups with 7-year retention, compliance monitoring, regular security audits, and tax law update procedures"
    }
  },
  {
    title: "ONE ERP Website",
    description:
      "Responsive corporate website with custom WordPress theme development. Includes content management system and SEO optimization.",
    technologies: ["WordPress", "PHP", "MySQL", "JavaScript", "CSS3"],
    image: "/weboneerp.jpg",
    liveUrl: "#",
    githubUrl: "#",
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
    duration: "1 month",
    teamSize: "1 developer",
    role: "Frontend Developer"
  },
  {
    title: "LUX Booking Management System",
    description:
      "Interactive dashboard for data visualization and analytics. Features real-time charts and reporting capabilities.",
    technologies: ["HTML", "JavaScript", "css", "MS Server", "PHP"],
    image: "/admin.jpg",
    additionalImages: [
      "/adminbooking.png",
      "/adminbookingsys.png",   
      "/bookingluxthaimassage.png",
      "/adminsystembook.png",
      "/adminbookingtwo.png",
      "/Bookingdetails.png",
      "/therapistlist.png",
      "/leavehoriday.png",
      "/leavehoriday2.png"
    ],
    liveUrl: "#",
    githubUrl: "#",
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
    duration: "2 months",
    teamSize: "1 developer",
    role: "Full Stack Developer"
  },
  {
    title: "Lux Thai Massage",
    description:
      "Interactive dashboard for data visualization and analytics. Features real-time charts and reporting capabilities.",
    technologies: ["Wordpress","html","css","JavaScript"],
    image: "/luxthai.jpg",
    additionalImages: [
      "/luxthaiwebone.png",
      "/luxthaiui.png"
    ],
    liveUrl: "#",
    githubUrl: "#",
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
    duration: "1 month",
    teamSize: "1 developer",
    role: "Frontend Developer"
  },
  {
    title: "Sortgaming",
    description:
      "Interactive dashboard for data visualization and analytics. Features real-time charts and reporting capabilities.",
    technologies: ["Wordpress","html","css","JavaScript"],
    image: "/profileowebSGM.png",
    additionalImages: [
      "/sgmcontent1.png",
      "/sgmcontent2.png"
    ],
    liveUrl: "#",
    githubUrl: "#",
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
    duration: "2 months",
    teamSize: "1 developer",
    role: "Full Stack Developer"
  },
  {
    title: "ESPORT Sortgaming",
    description:
      "Interactive dashboard for data visualization and analytics. Features real-time charts and reporting capabilities.",
    technologies: ["html","css","Bootstrap","JavaScript"],
    image: "/profileowebSGM2.png",
    liveUrl: "#",
    githubUrl: "#",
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
    duration: "3 months",
    teamSize: "3 developers",
    role: "Frontend Developer"
  },
  {
    title: "Lalanta Camping and Cafe",
    description:
      "Interactive dashboard for data visualization and analytics. Features real-time charts and reporting capabilities.",
    technologies: ["Wordpress","html","css","JavaScript"],
    image: "/lalanta.jpg",
    liveUrl: "#",
    githubUrl: "#",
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
    duration: "1 month",
    teamSize: "1 developer",
    role: "Frontend Developer"
  },
  {
    title: "Sortgaming News",
    description:
      "Interactive dashboard for data visualization and analytics. Features real-time charts and reporting capabilities.",
    technologies: ["Wordpress","html","css","JavaScript"],
    image: "/profilewebsgm3.png",
    liveUrl: "#",
    githubUrl: "#",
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
    duration: "1 month",
    teamSize: "1 developer",
    role: "Full Stack Developer"
  },
  {
    title: "LUX Booking System",
    description:
      "A comprehensive booking management system for LUX spa and massage services. Customers can browse available services, select preferred time slots, and make reservations online. The system includes admin dashboard for managing bookings, service schedules, and customer information. Features include real-time availability checking, email notifications, and Google Sign-in integration.",
    technologies: ["html","css","JavaScript", "php", "My Sql"],
    image: "/projects/lux-booking-system/main.png",
    additionalImages: [
      "/projects/lux-booking-system/booking-dashboard.png",
      "/projects/lux-booking-system/booking-form.png",
      "/projects/lux-booking-system/adminbook.png",
      "/projects/lux-booking-system/bookingsusess.png",
      "/projects/lux-booking-system/conbook.png",
      "/projects/lux-booking-system/confrimbook.png",
      "/projects/lux-booking-system/seobooking.png",
      "/projects/lux-booking-system/Mybooking.png",
      "/projects/lux-booking-system/Mybookingtwo.png",
      "/projects/lux-booking-system/Profile.png",
      "/projects/lux-booking-system/sigingoogle.png",
      "/projects/lux-booking-system/singin.png",
      "/projects/lux-booking-system/notiemail.png"
    ],
    liveUrl: "#",
    githubUrl: "#",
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
    duration: "2 months",
    teamSize: "1 developer",
    role: "Full Stack Developer",
    technicalSummary: {
      architecture: "LAMP stack (Linux, Apache, MySQL, PHP) with MVC pattern, using AJAX for real-time updates and Google OAuth 2.0 for authentication",
      keyComponents: [
        "PHP 8.1 with custom MVC framework",
        "MySQL 8.0 with InnoDB storage engine",
        "Vanilla JavaScript with ES6+ features",
        "Bootstrap 5 for responsive UI",
        "Google OAuth 2.0 PHP client library",
        "PHPMailer for email notifications",
        "Stripe API for payment processing",
        "FullCalendar.js for booking calendar"
      ],
      dataFlow: "User → Booking Form → PHP Controller → MySQL Database → Real-time AJAX Updates → Email Notifications → Admin Dashboard",
      securityMeasures: [
        "Google OAuth 2.0 authentication",
        "CSRF token protection for forms",
        "SQL injection prevention with prepared statements",
        "XSS protection with input sanitization",
        "HTTPS enforcement with SSL certificates",
        "Session management with secure cookies"
      ],
      performanceOptimizations: [
        "Database indexing on booking dates and user IDs",
        "AJAX for real-time availability checking",
        "Image optimization and lazy loading",
        "CSS/JS minification and compression",
        "Browser caching for static assets",
        "Database query optimization with proper joins"
      ],
      deploymentStrategy: "Shared hosting with cPanel, automated backups, and staging environment for testing",
      testingApproach: "Manual testing for booking flows, cross-browser compatibility testing, mobile responsiveness testing, and payment gateway integration testing",
      maintenancePlan: "Daily automated backups, monthly security updates, performance monitoring, and regular database optimization"
    }
  },
  {
    title: "Repair Reporting System with Laravel",
    description:
      "This system provides multi-level user management for maintenance requests. Admins manage core data (members, buildings, etc.). Supervisors/Managers oversee requests and assign tasks. Technicians view and complete assigned work. Employees submit and track their repair requests. All users can manage their profiles and passwords.",
    technologies: ["Laravel", "php", "My Sql"],
    image: "/Reportrepair1.png",
    additionalImages: [
      "/projects/repair-reporting-system-with-laravel/helpdesk.png",
      "/projects/repair-reporting-system-with-laravel/laravel.png",
      "/projects/repair-reporting-system-with-laravel/login.png"
    ],
    liveUrl: "#",
    githubUrl: "#",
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
    duration: "2 months",
    teamSize: "1 developer",
    role: "Backend Developer",
    technicalSummary: {
      architecture: "Laravel MVC architecture with multi-tenant design, using Blade templating engine and Laravel Sanctum for API authentication",
      keyComponents: [
        "Laravel 9.x with PHP 8.1",
        "MySQL 8.0 with InnoDB storage engine",
        "Laravel Eloquent ORM for database operations",
        "Laravel Sanctum for API authentication",
        "Laravel Mail for email notifications",
        "Laravel Storage for file management",
        "Laravel Queue for background jobs",
        "Bootstrap 5 for admin interface"
      ],
      dataFlow: "User Request → Laravel Routes → Controller → Service Layer → Eloquent Models → MySQL Database → Response with JSON/View",
      securityMeasures: [
        "Laravel Sanctum token-based authentication",
        "Role-based permissions using Spatie Laravel Permission",
        "CSRF protection on all forms",
        "SQL injection prevention with Eloquent ORM",
        "File upload validation and virus scanning",
        "Rate limiting on API endpoints"
      ],
      performanceOptimizations: [
        "Eager loading to prevent N+1 queries",
        "Database indexing on foreign keys and search fields",
        "Laravel caching for frequently accessed data",
        "Queue jobs for heavy operations",
        "Image optimization and resizing",
        "Database query optimization with proper joins"
      ],
      deploymentStrategy: "Laravel Forge for server management, automated deployments with Git hooks, and staging environment for testing",
      testingApproach: "PHPUnit for unit tests, Laravel Dusk for browser testing, API testing with Postman, and database testing with factories",
      maintenancePlan: "Automated backups with Laravel Backup package, log rotation, performance monitoring, and regular security updates"
    }
  },
  {
    title: "Web API Stock products",
    description:
      "Develop an inventory system API using ASP.NET and SQL Server. The following functions are availableAdd, delete, and edit products Add, delete, and edit product categories Add, delete, and edit product inventory Manage authentication with JWT tokens Deployment",
    technologies: ["ASP .NET Core", "SQL Server","JWT"],
    image: "/apiproject.jpg",
    liveUrl: "#",
    githubUrl: "#",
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
    duration: "1 month",
    teamSize: "1 developer",
    role: "Backend Developer",
    technicalSummary: {
      architecture: "Clean Architecture with ASP.NET Core Web API, using Repository pattern and CQRS for data access, with JWT authentication middleware",
      keyComponents: [
        "ASP.NET Core 6.0 Web API",
        "SQL Server with Entity Framework Core 6.0",
        "JWT Bearer authentication",
        "AutoMapper for object mapping",
        "FluentValidation for input validation",
        "Swagger/OpenAPI for documentation",
        "Serilog for structured logging",
        "MediatR for CQRS pattern"
      ],
      dataFlow: "Client Request → JWT Authentication → API Controller → MediatR Handler → Repository → Entity Framework → SQL Server → Response",
      securityMeasures: [
        "JWT token-based authentication with refresh tokens",
        "Role-based authorization with policies",
        "API rate limiting (1000 requests/hour per user)",
        "Input validation with FluentValidation",
        "HTTPS enforcement with HSTS",
        "CORS policy configuration"
      ],
      performanceOptimizations: [
        "Async/await pattern for all database operations",
        "Pagination for large datasets (20 items per page)",
        "Database indexing on product SKU and category",
        "Response caching for frequently accessed data",
        "Compression middleware for API responses",
        "Connection pooling for database connections"
      ],
      deploymentStrategy: "Docker containerization with Azure Container Instances, Azure SQL Database, and Azure Application Gateway for load balancing",
      testingApproach: "xUnit for unit tests, integration tests with TestServer, API testing with Postman/Newman, and load testing with JMeter",
      maintenancePlan: "Application Insights for monitoring, automated database backups, API versioning strategy, and regular security updates"
    }
  },
  {
    title: "E-Commerce Platform",
    description:
      "A complete e-commerce web application focused on modern shopping UX, including product discovery, cart flow, and checkout. The project emphasizes clean storefront design, responsive layouts, and smooth purchase experience from browse to payment.",
    technologies: ["Nuxt 4", "Vue 3", "TypeScript", "Tailwind CSS", "Nuxt UI 4"],
    image: "/projects/Ecommerceappwebapp/ecommerwebapphome.png",
    additionalImages: [
      "/projects/Ecommerceappwebapp/ecommerwebapp.png",
      "/projects/Ecommerceappwebapp/ecommersecrch.png",
      "/projects/Ecommerceappwebapp/ecommershoppingcart.png",
      "/projects/Ecommerceappwebapp/ecommercerCheckout.png"
    ],
    liveUrl: "#",
    githubUrl: "#",
    category: "Web Applications",
    features: [
      "Homepage and category-based product browsing",
      "Advanced product search and filtering",
      "Shopping cart with quantity and summary calculation",
      "Multi-step checkout process with payment section",
      "Order summary and pricing breakdown",
      "Responsive storefront across desktop and mobile"
    ],
    challenges: [
      "Designing a seamless purchase flow from catalog to checkout",
      "Keeping product listing performance smooth with many items",
      "Balancing visual richness and readability on commerce pages"
    ],
    solutions: [
      "Designed reusable UI sections for catalog, cart, and checkout",
      "Applied clear information hierarchy for pricing and totals",
      "Structured views into focused components for maintainability"
    ],
    duration: "2 months",
    teamSize: "1 developer",
    role: "Full Stack Developer"
  },
  {
    title: "n8n Workflow Automation",
    description:
      "Workflow automation using n8n to connect external data sources and AI services. This project demonstrates event-driven processing, content summarization, and automated delivery via email.",
    technologies: ["n8n", "Webhook", "REST API", "Google Sheets", "Line Notify"],
    image: "/projects/n8n/n8n11.png",
    additionalImages: [
      "/projects/n8n/n8n1.png",
      "/projects/n8n/n8n2.png",
      "/projects/n8n/n8n3.png",
      "/projects/n8n/n8n4.png",
      "/projects/n8n/n8n5.png",
      "/projects/n8n/n8n6.png",
      "/projects/n8n/n8n7.png",
      "/projects/n8n/n8n8.png",
      "/projects/n8n/n8n10.png",
      "/projects/n8n/n8n12.png"
    ],
    liveUrl: "#",
    githubUrl: "#",
    category: "Web Applications",
    features: [
      "Scheduled workflow trigger for automated execution",
      "RSS data ingestion and transformation pipeline",
      "AI node integration for summarization and enrichment",
      "Custom JavaScript step for post-processing",
      "Automated Gmail delivery with formatted output",
      "Scalable node-based design for extending future workflows"
    ],
    challenges: [
      "Connecting multiple third-party services in one stable flow",
      "Controlling output quality from AI-generated summaries",
      "Handling data formatting before outbound notifications"
    ],
    solutions: [
      "Separated the workflow into clear ingest, transform, and delivery nodes",
      "Added intermediate processing step for predictable message structure",
      "Used visual flow design and reusable node patterns for maintenance"
    ],
    duration: "1 month",
    teamSize: "1 developer",
    role: "Automation Developer"
  },
  {
    title: "AIChatbot ผู้ช่วยช่าง",
    description:
      "Full-stack assistant platform for technicians that combines task management, project tracking, and AI-based troubleshooting in a single workspace. The system supports daily job logs, timeline views, material tracking, and reporting/quotation workflows.",
    technologies: ["Next.js 14", "React 18", "TypeScript", "Tailwind CSS", "Node.js", "Express", "Prisma", "PostgreSQL", "Google Gemini AI", "JWT"],
    image: "/projects/AIChatbot/home.png",
    additionalImages: [
      "/projects/AIChatbot/addchat.png",
      "/projects/AIChatbot/addeditchat.png",
      "/projects/AIChatbot/aichatbotedit.png",
      "/projects/AIChatbot/chatbotnew.png",
      "/projects/AIChatbot/chatbottwo.png",
      "/projects/AIChatbot/loginchatbot.png",
      "/projects/AIChatbot/creatjob.png",
      "/projects/AIChatbot/createjob.png",
      "/projects/AIChatbot/createjobth.png",
      "/projects/AIChatbot/EditJob.png",
      "/projects/AIChatbot/project.png",
      "/projects/AIChatbot/Report.png",
      "/projects/AIChatbot/timeline.png",
      "/projects/AIChatbot/tax.png",
      "/projects/AIChatbot/chart.png",
      "/projects/AIChatbot/chat3.png",
      "/projects/AIChatbot/login.png",
      "/projects/AIChatbot/chatbot.png",
      "/projects/AIChatbot/chatm.png",
      "/projects/AIChatbot/chatsussses.png",
      "/projects/AIChatbot/listjob.png",
      "/projects/AIChatbot/orderjob.png",
      "/projects/AIChatbot/jobdetail.png",
      "/projects/AIChatbot/jobtech.png",
      "/projects/AIChatbot/detailjob.png",
      "/projects/AIChatbot/detailjobs.png",
      "/projects/AIChatbot/Datetimejob.png",
      "/projects/AIChatbot/checkdate.png",
      "/projects/AIChatbot/sleeporder.png",
      "/projects/AIChatbot/projecthome.png",
      "/projects/AIChatbot/project5.png",
      "/projects/AIChatbot/shop.png",
      "/projects/AIChatbot/editproduct.png",
      "/projects/AIChatbot/productthree.png",
      "/projects/AIChatbot/producttwo.png",
      "/projects/AIChatbot/equipment.png",
      "/projects/AIChatbot/tablequipment.png",
      "/projects/AIChatbot/chartone.png",
      "/projects/AIChatbot/testchartm.png",
      "/projects/AIChatbot/timeobject.png",
      "/projects/AIChatbot/bile.png",
      "/projects/AIChatbot/detailbils.png",
      "/projects/AIChatbot/slip.png",
      "/projects/AIChatbot/detailslip.png",
      "/projects/AIChatbot/datatableslip.png",
      "/projects/AIChatbot/admindashboard.png",
      "/projects/AIChatbot/user.png",
      "/projects/AIChatbot/add.png"
    ],
    liveUrl: "#",
    githubUrl: "#",
    category: "Web Applications",
    features: [
      "Dashboard overview for daily jobs and project status",
      "AI chat assistant for technical troubleshooting",
      "Job creation/editing with image attachment support",
      "Project progress tracking and timeline module",
      "Material and usage records tied to each task",
      "Report and quotation generation workflows"
    ],
    challenges: [
      "Modeling technician operations across multiple modules",
      "Keeping AI responses relevant to real field scenarios",
      "Maintaining clarity with many screens and data points"
    ],
    solutions: [
      "Organized data flows by work item, project, and report contexts",
      "Designed domain-focused prompt patterns for maintenance tasks",
      "Used clear dashboard layouts with practical action-oriented screens"
    ],
    duration: "3 months",
    teamSize: "1 developer",
    role: "Full Stack Developer"
  },
  {
    title: "SmartFarm",
    description:
      "Smart farming application for monitoring operations, recording activities, and managing farm data in one place. The system is designed for practical daily usage with mobile-friendly screens and clear data entry/reporting flows.",
    technologies: ["Vue 3", "Nuxt", "TypeScript", "Dashboard", "Responsive Design"],
    image: "/projects/SmartFarm/home.webp",
    additionalImages: [
      "/projects/SmartFarm/index.webp",
      "/projects/SmartFarm/add.webp",
      "/projects/SmartFarm/edit.webp",
      "/projects/SmartFarm/detail.webp",
      "/projects/SmartFarm/setting.webp"
    ],
    liveUrl: "#",
    githubUrl: "#",
    category: "Web Applications",
    features: [
      "Farm activity tracking and structured record management",
      "Create/edit/detail flows for operational data",
      "Summary dashboard for day-to-day monitoring",
      "Settings module for configurable farm preferences",
      "Mobile-friendly responsive interface"
    ],
    challenges: [
      "Designing simple forms for repeated daily field input",
      "Balancing depth of data with fast usability",
      "Keeping screens clear for non-technical operators"
    ],
    solutions: [
      "Grouped information by core farm workflows",
      "Designed clean, focused pages for add/edit/detail operations",
      "Applied straightforward UI patterns for faster team adoption"
    ],
    duration: "2 months",
    teamSize: "1 developer",
    role: "Full Stack Developer"
  },
  {
    title: "Jsanner",
    description:
      "Warehouse operation web app for scanner-based workflows, covering receiving, putaway, picking, delivery, stock counting, and audit operations in one dashboard.",
    technologies: ["Web Application", "Inventory Management", "Barcode Workflow", "Dashboard", "Reporting"],
    image: "/projects/jsanner/home.png",
    additionalImages: [
      "/projects/jsanner/Dashbord.png",
      "/projects/jsanner/OrderPicking.png",
      "/projects/jsanner/Delivery.png",
      "/projects/jsanner/itemSearch.png",
      "/projects/jsanner/itemSearchnew.png",
      "/projects/jsanner/ItemSeaeh3.png",
      "/projects/jsanner/Itemsearchfour.png",
      "/projects/jsanner/scan.png",
      "/projects/jsanner/search.png",
      "/projects/jsanner/Stockcount.png",
      "/projects/jsanner/Stockcountadd.png",
      "/projects/jsanner/Putaway.png",
      "/projects/jsanner/Goodreceipt.png",
      "/projects/jsanner/Replenishment.png",
      "/projects/jsanner/ReturnMgdetail.png",
      "/projects/jsanner/ReturnMgdetailtwo.png",
      "/projects/jsanner/ReturnMgnagementthree.png",
      "/projects/jsanner/AuditLog.png"
    ],
    liveUrl: "#",
    githubUrl: "#",
    category: "Web Applications",
    features: [
      "Scanner-friendly warehouse task screens",
      "Order picking, delivery, and goods receipt modules",
      "Stock count and putaway workflows",
      "Fast item search with multiple search views",
      "Replenishment process and operation audit log",
      "Dashboard with movement and stock insights"
    ],
    challenges: [
      "Designing screens for fast warehouse execution",
      "Keeping inventory actions consistent across modules",
      "Providing traceability for every operation"
    ],
    solutions: [
      "Separated workflows by operation type with clear task states",
      "Unified core inventory actions with reusable patterns",
      "Added audit-oriented pages for tracking user activity"
    ],
    duration: "3 months",
    teamSize: "1 developer",
    role: "Full Stack Developer"
  },
  {
    title: "Repairsystem (ระบบแจ้งซ่อม)",
    description:
      "Maintenance request management platform for organizations with role-based access, repair lifecycle tracking, and exportable reports.",
    technologies: ["Web Application", "Role-based Access", "Dashboard", "Reporting", "Admin System"],
    image: "/projects/Repairsystem/dashboard.png",
    additionalImages: [
      "/projects/Repairsystem/login.png",
      "/projects/Repairsystem/Repairmenu.png",
      "/projects/Repairsystem/building.png",
      "/projects/Repairsystem/department.png",
      "/projects/Repairsystem/Managedevices.png",
      "/projects/Repairsystem/Technician.png",
      "/projects/Repairsystem/role.png",
      "/projects/Repairsystem/ExportReport.png"
    ],
    liveUrl: "#",
    githubUrl: "#",
    category: "Web Applications",
    features: [
      "Repair ticket creation and status tracking",
      "Role-based access for admin, manager, and technician",
      "Building, department, and device master data management",
      "Operational dashboard for ticket overview",
      "Export reports for management review"
    ],
    challenges: [
      "Managing multi-role permissions safely",
      "Keeping ticket lifecycle visible across teams",
      "Generating actionable reports from operational data"
    ],
    solutions: [
      "Applied clear role separation and dedicated pages per function",
      "Standardized repair states for predictable workflow tracking",
      "Implemented export-ready report screens for admin users"
    ],
    duration: "2 months",
    teamSize: "1 developer",
    role: "Full Stack Developer"
  },
  {
    title: "Booking",
    description:
      "Online booking flow with step-by-step reservation journey, service selection, schedule selection, and booking summary.",
    technologies: ["Web Application", "Booking System", "Multi-step Form", "Responsive UI"],
    image: "/projects/booking/home.png",
    additionalImages: [
      "/projects/booking/login.png",
      "/projects/booking/Signup.png",
      "/projects/booking/selectservice.png",
      "/projects/booking/service.png",
      "/projects/booking/selecttherapit.png",
      "/projects/booking/theerapist.png",
      "/projects/booking/therapist3.png",
      "/projects/booking/therapist4.png",
      "/projects/booking/time.png",
      "/projects/booking/datebooking.png",
      "/projects/booking/Datafrom.png",
      "/projects/booking/promotion.png",
      "/projects/booking/Bookbank.png",
      "/projects/booking/Paybank.png",
      "/projects/booking/payload.png",
      "/projects/booking/pays.png",
      "/projects/booking/Clinic.png",
      "/projects/booking/addClinic.png",
      "/projects/booking/editclinic.png",
      "/projects/booking/deleteclinic.png",
      "/projects/booking/Addservice.png",
      "/projects/booking/editservice.png",
      "/projects/booking/Holiday.png",
      "/projects/booking/Holiday2.png",
      "/projects/booking/Holidaytoday.png",
      "/projects/booking/therapistholiday.png",
      "/projects/booking/alert.png",
      "/projects/booking/tablealert.png",
      "/projects/booking/Dbpage.png"
    ],
    liveUrl: "#",
    githubUrl: "#",
    category: "Web Applications",
    features: [
      "Guided booking steps from clinic selection to payment",
      "Service and therapist selection flow",
      "Date/time slot reservation screens",
      "Booking data form and confirmation pages",
      "Bank transfer confirmation option"
    ],
    challenges: [
      "Designing an intuitive multi-step booking flow",
      "Preventing user drop-off during long form completion",
      "Keeping pricing and booking summary clear"
    ],
    solutions: [
      "Used progressive step indicators for user orientation",
      "Split inputs into focused screens with clear actions",
      "Presented booking summary consistently across steps"
    ],
    duration: "2 months",
    teamSize: "1 developer",
    role: "Full Stack Developer"
  },
  {
    title: "Reserve a Sports Stadium",
    description:
      "Sports field reservation platform with slot management, booking sessions, and admin visibility for occupancy and revenue.",
    technologies: ["Web Application", "Reservation System", "Admin Dashboard", "Scheduling"],
    image: "/projects/Reserveasportsstadium/home.png",
    additionalImages: [
      "/projects/Reserveasportsstadium/newbooking.png",
      "/projects/Reserveasportsstadium/bookingsessions.png",
      "/projects/Reserveasportsstadium/admin.png"
    ],
    liveUrl: "#",
    githubUrl: "#",
    category: "Web Applications",
    features: [
      "Field selection with available slot overview",
      "Session-based booking management",
      "Occupancy and revenue visibility in dashboard screens",
      "Admin controls for booking operations"
    ],
    challenges: [
      "Representing real-time slot availability clearly",
      "Avoiding booking conflicts in shared schedules",
      "Providing a fast admin workflow for manual control"
    ],
    solutions: [
      "Built visual slot status states for quick decision making",
      "Structured booking sessions by date and field",
      "Added admin action controls near scheduling modules"
    ],
    duration: "2 months",
    teamSize: "1 developer",
    role: "Full Stack Developer"
  },
  {
    title: "Reserve a Tent Site",
    description:
      "Camping reservation platform for selecting zones, reviewing booking status, and managing upcoming stays in a user-friendly interface.",
    technologies: ["Web Application", "Reservation Platform", "Booking Management", "Responsive UI"],
    image: "/projects/Reserveatentsite/home.png",
    additionalImages: [
      "/projects/Reserveatentsite/Mybook.png",
      "/projects/Reserveatentsite/playbook.png",
      "/projects/Reserveatentsite/promotion.png"
    ],
    liveUrl: "#",
    githubUrl: "#",
    category: "Web Applications",
    features: [
      "Tent zone selection and reservation flow",
      "My Booking page with booking statuses",
      "Promotion and booking support views",
      "Simple user-centered reservation experience"
    ],
    challenges: [
      "Keeping booking states understandable for end users",
      "Designing reservation flow for quick completion",
      "Balancing promotional content with booking actions"
    ],
    solutions: [
      "Used status tabs and compact booking cards",
      "Minimized action steps for reservation confirmation",
      "Separated promotion content from primary booking tasks"
    ],
    duration: "2 months",
    teamSize: "1 developer",
    role: "Full Stack Developer"
  },
  {
    title: "E-Commerce App",
    description:
      "Mobile-focused e-commerce application UI showcasing product browsing, shopping journey, and checkout-related screens across multiple device form factors.",
    technologies: ["Mobile Web App", "E-Commerce", "Responsive Design", "UI/UX"],
    image: "/projects/ecommerceapp/iPhone13PROone.webp",
    additionalImages: [
      "/projects/ecommerceapp/iPhone13PROtwo.webp",
      "/projects/ecommerceapp/iPhone13PROonethree.webp",
      "/projects/ecommerceapp/GalaxyS21.webp",
      "/projects/ecommerceapp/GalaxyS21Ultra.webp",
      "/projects/ecommerceapp/GalaxyS21Ultranew.webp"
    ],
    liveUrl: "#",
    githubUrl: "#",
    category: "Web Applications",
    features: [
      "Mobile-first commerce screens",
      "Cross-device layout support",
      "Product and checkout journey UI",
      "Optimized presentation for modern smartphones"
    ],
    challenges: [
      "Maintaining consistent UX across different phone sizes",
      "Keeping visual hierarchy readable on small screens",
      "Designing high-density commerce views for mobile"
    ],
    solutions: [
      "Used responsive breakpoints tailored to handset layouts",
      "Applied compact UI patterns for product-focused screens",
      "Iterated screen variants for different device families"
    ],
    duration: "2 months",
    teamSize: "1 developer",
    role: "Frontend Developer"
  },
  {
    title: "Veloledger",
    description:
      "Mobile-oriented operational application with multiple workflow screens, reports, and record views designed for on-the-go task tracking.",
    technologies: ["Mobile Web App", "Workflow UI", "Reporting", "Responsive Design"],
    image: "/projects/Veloledger/iPhone13PROnew.webp",
    additionalImages: [
      "/projects/Veloledger/Veloledgerone.webp",
      "/projects/Veloledger/Veloledgertwo.webp",
      "/projects/Veloledger/Veloledgerthree.webp",
      "/projects/Veloledger/Veloledgerfour.webp",
      "/projects/Veloledger/Veloledgerfive.webp",
      "/projects/Veloledger/Veloledgersix.webp",
      "/projects/Veloledger/Veloledgerthen.webp",
      "/projects/Veloledger/Veloledgeronenew.webp",
      "/projects/Veloledger/Veloledgeronening.webp",
      "/projects/Veloledger/Veloledgeronejoop.webp",
      "/projects/Veloledger/Veloledgeroneeleven.webp",
      "/projects/Veloledger/slip.png"
    ],
    liveUrl: "#",
    githubUrl: "#",
    category: "Web Applications",
    features: [
      "Multi-screen workflow navigation",
      "Operational tracking and record views",
      "Report/slip presentation screens",
      "Device-oriented responsive design"
    ],
    challenges: [
      "Managing many workflow screens with consistent UX",
      "Keeping navigation intuitive in mobile contexts",
      "Presenting operational data clearly on compact layouts"
    ],
    solutions: [
      "Standardized reusable screen patterns and components",
      "Organized views by user workflow priorities",
      "Balanced data density with readable visual grouping"
    ],
    duration: "2 months",
    teamSize: "1 developer",
    role: "Frontend Developer"
  },
  {
    title: "Smart Stock Mobile",
    description:
      "Cross-platform inventory management mobile app built with React Native (Expo), designed for warehouse and market stock control. Features barcode/QR scanning, an offline-first local SQLite database, and a real-time dashboard with stock in/out statistics.",
    technologies: ["React Native", "Expo", "TypeScript", "SQLite (expo-sqlite)", "React Navigation", "Context API", "expo-camera"],
    image: "/projects/smartstockapp/smart-stock-1.webp",
    additionalImages: [
      "/projects/smartstockapp/smart-stock-2.webp",
      "/projects/smartstockapp/smart-stock-3.webp",
      "/projects/smartstockapp/smart-stock-4.webp",
      "/projects/smartstockapp/smart-stock-5.webp",
      "/projects/smartstockapp/smart-stock-6.webp",
      "/projects/smartstockapp/smart-stock-7.webp",
      "/projects/smartstockapp/smart-stock-8.webp",
      "/projects/smartstockapp/smart-stock-9.webp",
      "/projects/smartstockapp/smart-stock-10.webp",
      "/projects/smartstockapp/smart-stock-11.webp",
      "/projects/smartstockapp/smart-stock-12.webp",
      "/projects/smartstockapp/smart-stock-13.webp"
    ],
    liveUrl: "https://smart-stock-mobile.vercel.app/",
    githubUrl: "https://github.com/wuttichai1447/SmartStockMobile",
    category: "Mobile Applications",
    features: [
      "Authentication with login validation (demo: admin / admin123)",
      "Dashboard with total products and stock in/out statistics",
      "Product management: add, edit, delete, search, and detail view",
      "QR/Barcode scanner to update stock in/out",
      "Transaction history with date and product filters",
      "Offline-first local SQLite database with seed data"
    ],
    challenges: [
      "Building a smooth native mobile UX across iOS and Android with Expo",
      "Managing offline data persistence and consistency with SQLite",
      "Integrating the device camera for reliable barcode/QR scanning"
    ],
    solutions: [
      "Used React Navigation for structured multi-screen flows",
      "Centralized state with Context API and an expo-sqlite data layer",
      "Implemented expo-camera scanning tied to stock transactions"
    ],
    duration: "1 month",
    teamSize: "1 developer",
    role: "Mobile Developer",
    technicalSummary: {
      architecture: "React Native (Expo) app with a layered structure: screens, navigation, SQLite data layer, and Context API for global state",
      keyComponents: [
        "React Native Expo for cross-platform mobile (iOS/Android/Web)",
        "TypeScript for type safety",
        "expo-sqlite for local data persistence",
        "React Navigation for screen routing",
        "Context API (ProductContext) for global state management",
        "expo-camera for barcode/QR scanning"
      ],
      dataFlow: "User action → Screen → Context API → SQLite (expo-sqlite) → UI update; barcode scan → expo-camera → stock transaction → SQLite",
      securityMeasures: [
        "Login authentication with input validation",
        "Local on-device data storage"
      ],
      performanceOptimizations: [
        "Offline-first local database for instant reads",
        "Reusable UI components",
        "Filtered queries for product lookup and history"
      ],
      deploymentStrategy: "Expo build; web demo deployed on Vercel, mobile distribution via Expo (iOS/Android)",
      testingApproach: "Manual testing on device/emulator across core flows",
      maintenancePlan: "Modular folder structure (screens/database/context) for easy feature extension"
    }
  },
  {
    title: "Camping",
    description:
      "Camping reservation web application with zone browsing, booking flow, and payment screens. Designed for a smooth mobile-first experience when selecting campsites and completing reservations.",
    technologies: ["Web Application", "Reservation System", "Responsive UI", "Payment Flow"],
    image: "/projects/camping/UIcamping.png",
    additionalImages: [
      "/projects/camping/UIcamping2.png",
      "/projects/camping/Uicampingthree.png",
      "/projects/camping/UIcampingfour.png",
      "/projects/camping/Uicam.png",
      "/projects/camping/Uicam3.png",
      "/projects/camping/Uipay.png"
    ],
    liveUrl: "#",
    githubUrl: "#",
    category: "Web Applications",
    features: [
      "Camping zone browsing and selection UI",
      "Multi-step reservation flow",
      "Payment and checkout screens",
      "Mobile-friendly responsive layouts",
      "Visual campsite presentation"
    ],
    challenges: [
      "Designing an intuitive camping booking flow on small screens",
      "Presenting zone and site information clearly",
      "Guiding users through reservation to payment smoothly"
    ],
    solutions: [
      "Structured screens by booking stages (browse → select → pay)",
      "Used clear visual hierarchy for campsite details",
      "Separated payment step with a focused checkout layout"
    ],
    duration: "2 months",
    teamSize: "1 developer",
    role: "Full Stack Developer"
  }
];
