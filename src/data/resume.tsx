import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Java } from "@/components/ui/svgs/java";

export const DATA = {
  name: "Nitin Malviya",
  initials: "NM",
  url: "https://ni3dev.vercel.app",
  location: "Indore, Madhya Pradesh, India",
  locationLink: "https://www.google.com/maps/place/Indore",

  description:
    "Full Stack Software Developer | React, Node.js & Scalable Cloud Systems",

  summary:
    "I am a full stack software developer building scalable web applications and enterprise-grade systems across both frontend and backend. I specialize in React, Next.js, Node.js, NestJS, Express.js, MongoDB, and PostgreSQL, with a strong focus on clean architecture and microservices. Experienced in designing RESTful APIs, building modern UI interfaces, and deploying production-ready applications on AWS using Nginx, PM2, Docker, and CI/CD pipelines. Currently contributing to enterprise platforms at Brain Inventory while building my tech brand ni3dev with a long-term vision to launch ni3labs.",

  avatarUrl: "/me.png",

  skills: [
    { name: "React.js", icon: Nodejs },
    { name: "Next.js", icon: Nodejs },
    { name: "TypeScript", icon: Typescript },
    { name: "Node.js", icon: Nodejs },
    { name: "Express.js", icon: Nodejs },
    { name: "NestJS", icon: Nodejs },
    { name: "MongoDB", icon: Postgresql },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "MySQL", icon: Postgresql },
    { name: "Redis", icon: Java },
    { name: "Web3.js / Ethers.js", icon: Java },
    { name: "Docker", icon: Docker },
    { name: "Kubernetes", icon: Kubernetes },
    { name: "AWS EC2", icon: Docker },
  ],

  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],

  contact: {
    email: "nitinmalviya172@gmail.com",
    tel: "+916261014296",
    whatsapp:
      "https://wa.me/916261014296?text=Hi%20Nitin%2C%20I'd%20like%20to%20discuss%20a%20backend%20project.",
    // Swap this for a Cal.com / Calendly URL when you have one.
    bookingUrl:
      "https://wa.me/916261014296?text=Hi%20Nitin%2C%20I'd%20like%20to%20book%20a%2015-min%20call.",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Nitinmalviy",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/nitin-malviya",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://twitter.com/nitin_G_",
        icon: Icons.x,
        navbar: true,
      },
      Youtube: {
        name: "Youtube",
        url: "https://youtube.com/@ni3coder",
        icon: Icons.youtube,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:nitinmalviya172@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Brain Inventory Pvt. Ltd.",
      href: "https://braininventory.com",
      location: "Indore",
      title: "Software Developer",
      logoUrl: "/braininventory.jpg",
      start: "Oct 2025",
      end: "Present",
      description:
        "Developing scalable full stack systems using React, Next.js, Node.js, NestJS, Express.js, MongoDB, and PostgreSQL. Contributing to enterprise accounting software (Numetric) and business platforms. Implementing authentication, RBAC authorization, Redis caching, microservices architecture, and managing AWS EC2 deployments with Docker.",
    },
    {
      company: "Infograins Software Solutions Pvt. Ltd.",
      href: "https://infograins.com",
      location: "Indore",
      title: "Software Developer",
      logoUrl: "/infograins.jpg",
      start: "June 2024",
      end: "Oct 2025",
      description:
        "Built scalable full stack applications including blockchain-integrated platforms and real-time systems using WebSockets. Developed REST APIs, frontend interfaces, and handled production deployments on AWS EC2 using Nginx and PM2.",
    },
    {
      company: "MPIF Foundation",
      href: "#",
      location: "Indore",
      title: "Trainee Software Developer",
      logoUrl: "/mpif.jpg",
      start: "April 2023",
      end: "June 2024",
      description:
        "Completed intensive MERN stack training. Built authentication systems, REST APIs, frontend interfaces, database schemas, and deployed live applications.",
    },
  ],

  education: [
    {
      school: "RGPV, Bhopal",
      href: "#",
      degree: "Master of Computer Applications (MCA)",
      logoUrl: "/rgpv.jpg",
      start: "2024",
      end: "2026 (Pursuing)",
    },
    {
      school: "DAVV, Indore",
      href: "#",
      degree: "Bachelor of Computer Applications (BCA)",
      logoUrl: "/davv.png",
      start: "2020",
      end: "2023",
    },
  ],

  services: [
    {
      title: "Backend API Development",
      description:
        "Production REST APIs with authentication, RBAC, and caching built in from day one. Clean architecture that your next developer can actually read.",
      timeline: "2–4 weeks",
      technologies: ["Node.js", "NestJS", "PostgreSQL", "MongoDB"],
    },
    {
      title: "Accounting & Invoicing Systems",
      description:
        "Multi-currency ledgers, tax handling, and invoice generation that reconcile correctly. Exports to PDF and Excel your finance team will trust.",
      timeline: "4–8 weeks",
      technologies: ["Multi-currency", "Reporting", "PDF/Excel", "Audit trails"],
    },
    {
      title: "AWS Deployment & CI/CD",
      description:
        "Get off your laptop and onto real infrastructure with zero-downtime deploys. Dockerised, reverse-proxied, and shipping on every push to main.",
      timeline: "1–2 weeks",
      technologies: ["EC2", "Docker", "Nginx", "GitHub Actions"],
    },
  ],

  process: [
    {
      step: "01",
      title: "Discovery call",
      description:
        "A 15-minute call to understand the problem, your constraints, and whether I'm the right fit. No pitch deck.",
    },
    {
      step: "02",
      title: "Fixed scope + quote",
      description:
        "You get a written scope, a fixed price, and a delivery date before any code is written. No hourly surprises.",
    },
    {
      step: "03",
      title: "Weekly delivery",
      description:
        "Working software in a staging environment every week. You review real progress, not status reports.",
    },
  ],

  clientWork: [
    {
      title: "Vardhman Lifestyle",
      href: "https://www.vardhmanlifestyle.in/",
      dates: "2025",
      active: true,
      description:
        "Built a full e-commerce platform for a home textiles brand that took them from zero online presence to accepting live orders, with Razorpay checkout, Cloudinary-backed product media, and a self-serve catalogue the owner manages without a developer.",
      technologies: [
        "Next.js 15",
        "Tailwind v4",
        "MongoDB",
        "NextAuth v5",
        "Cloudinary",
        "Razorpay",
      ],
      image: "/vardhman.png",
      video: "",
    },
    {
      title: "4BrainsTech",
      href: "https://www.4brainstech.com/",
      dates: "2025",
      active: true,
      description:
        "Built and shipped the company's public-facing web presence end to end — design through AWS deployment — giving them a fast, self-manageable site that replaced a stalled internal project.",
      technologies: ["Next.js", "Node.js", "PostgreSQL", "AWS EC2"],
      image: "/4brainstech.png",
      video: "",
    },
  ],

  personalWork: [
    {
      title: "VidhyaCare",
      href: "https://www.vidhyacare.in/",
      dates: "2025",
      active: true,
      description:
        "Built a subscription telemedicine platform end to end — patients join a live video OPD queue, keep prescriptions and lab reports in an encrypted family locker, and get e-prescriptions generated as PDFs. Ships six modules across separate patient, doctor, and admin portals on ₹149–₹349/month Razorpay plans.",
      technologies: [
        "Next.js",
        "Express",
        "TypeScript",
        "MongoDB",
        "LiveKit",
        "Razorpay",
        "AWS S3",
        "PDFKit",
      ],
      image: "/vidhyacare.png",
      video: "",
    },
  ],

  professionalExperience: [
    {
      title: "Numetric",
      href: "https://numetric.co/",
      dates: "2025 - Present",
      active: true,
      description:
        "Built a multi-currency exchange engine and a 21-report Excel generation system for a multi-region accounting platform serving businesses across MENA.",
      technologies: ["React", "Node.js", "NestJS", "PostgreSQL", "Redis", "AWS EC2"],
      image: "/numetric.png",
      video: "",
    },
    {
      title: "Hanat",
      href: "https://hanat.co/",
      dates: "2025",
      active: true,
      description:
        "Built the secure API layer and server-side business logic that let the platform handle authenticated user workflows reliably in production.",
      technologies: ["React", "Node.js", "Express.js", "MongoDB"],
      image: "/hanat.png",
      video: "",
    },
    {
      title: "Gotravelx",
      href: "https://www.gotravelx.com/",
      dates: "2024",
      active: true,
      description:
        "Built the real-time WebSocket layer that pushed live flight status to users within seconds of an airline update, backed by blockchain-verified records.",
      technologies: ["React", "Node.js", "WebSockets", "MongoDB"],
      image: "/gotravelx.png",
      video: "",
    },
    {
      title: "PBMC Coin",
      href: "https://pbm-coin.com",
      dates: "2024",
      active: true,
      description:
        "Built the Web3 integration layer connecting the trading interface to on-chain smart contracts, so users could transact directly from their own wallets.",
      technologies: ["React", "Node.js", "MongoDB", "Web3.js"],
      image: "/pbmc.png",
      video: "",
    },
  ],
} as const;
