export const SITE_CONFIG = {
  name: "Stackenzo",
  legalName: "Stackenzo Private Limited",
  baseUrl: (import.meta.env.VITE_SITE_URL || "https://www.stackenzo.com").replace(/\/$/, ""),
  defaultImage: "/images/Stackenzo-small-logo-removebg-preview.png",
  email: "hello@stackenzo.com",
  phone: "+91 7032264238",
  alternatePhone: "+91 9247577906",
  address: {
    locality: "Nellore",
    region: "Andhra Pradesh",
    country: "IN",
  },
  socialProfiles: [
    "https://facebook.com/stackenzo",
    "https://x.com/Stackenzo",
    "https://linkedin.com/company/stackenzo",
    "https://instagram.com/stackenzo",
  ],
};

/**
 * Route-keyed SEO metadata map.
 * Keys are matched case-insensitively by pathname (excluding trailing slashes).
 */
export const ROUTE_SEO = {
  "/": {
    title: "Stackenzo | Robotics, STEM Education & Robotics Lab Setup for Schools",
    description:
      "Stackenzo delivers Robotics and STEM Education solutions for schools, including robotics lab setup, AI, coding, electronics, 3D printing and hands-on student training.",
    keywords:
      "Robotics Lab Setup for Schools, Robotics Lab for Schools in India, STEM Education for Schools, STEM Lab Setup, Robotics Education in India, AI and Robotics Lab for Schools, Robotics Training for Schools, School Robotics Programs",
    canonicalPath: "/",
    ogType: "website",
    breadcrumbs: [{ name: "Home", path: "/" }],
  },
  "/roboticlab": {
    title: "Robotics Lab Setup for Schools in India | Stackenzo",
    description:
      "Establish a future-ready robotics lab with Stackenzo. Explore school robotics lab setup, STEM learning, robotics kits, AI, coding and practical training solutions.",
    keywords:
      "Robotics Lab Setup for Schools, Robotics Lab for Schools in India, AI and Robotics Lab for Schools, STEM Lab Setup, Robotics Kits for Schools, School Innovation Lab, 3D Printing for Students, Robotics Curriculum for Schools",
    canonicalPath: "/roboticlab",
    ogType: "website",
    serviceType: "Robotics and STEM Lab Setup for Schools",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Robotics Lab Setup", path: "/roboticlab" },
    ],
  },
  "/robotics": {
    title: "Robotics Education & School Programs | Stackenzo",
    description:
      "Hands-on robotics education, robotics classes for students, coding, electronics, and practical STEM learning programs for schools across India.",
    keywords:
      "Robotics Education in India, School Robotics Programs, Robotics Classes for Students, Practical STEM Education, Coding and Robotics Education, Electronics Education",
    canonicalPath: "/Robotics",
    ogType: "website",
    serviceType: "Robotics Education for Schools",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Robotics Education", path: "/Robotics" },
    ],
  },
  "/workshops": {
    title: "STEM, AI & Robotics Workshops for Schools & Colleges | Stackenzo",
    description:
      "Interactive robotics workshops, AI education for students, IoT bootcamps, and practical STEM learning activities conducted by Stackenzo.",
    keywords:
      "Robotics Training for Schools, AI Education for Students, STEM Learning Activities, Coding and Robotics Education, Robotics Education in Andhra Pradesh",
    canonicalPath: "/WorkShops",
    ogType: "website",
    serviceType: "AI and Robotics Workshops",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Workshops", path: "/WorkShops" },
    ],
  },
  "/sundayrobotics": {
    title: "Sunday Robotics Classes for Students | Stackenzo",
    description:
      "Weekend hands-on robotics classes for students covering electronics, sensors, coding, and practical STEM projects with Stackenzo mentors.",
    keywords:
      "Robotics Classes for Students, Practical STEM Education, Robotics Kits for Schools, Electronics Education, Coding and Robotics Education",
    canonicalPath: "/sundayRobotics",
    ogType: "website",
    serviceType: "Weekend Robotics Classes for Students",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Sunday Robotics", path: "/sundayRobotics" },
    ],
  },
  "/schoolcamp": {
    title: "School Robotics & STEM Summer Camp Gallery | Stackenzo",
    description:
      "Explore Stackenzo school robotics summer camps, student STEM projects, electronics experiments, and hands-on innovation activities.",
    keywords:
      "School Robotics Programs, STEM Learning Activities, Robotics Classes for Students, Practical STEM Education, School Innovation Lab",
    canonicalPath: "/schoolCamp",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "School Summer Camp", path: "/schoolCamp" },
    ],
  },
  "/stackenzobootcamp": {
    title: "Stackenzo AI, Coding & Robotics Bootcamp | Stackenzo",
    description:
      "Intensive coding, AI, IoT, and robotics training bootcamps preparing students with practical engineering and problem-solving skills.",
    keywords:
      "AI Education for Students, Coding and Robotics Education, Robotics Training for Schools, STEM Education for Schools",
    canonicalPath: "/StackenzoBootcamp",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Bootcamp", path: "/StackenzoBootcamp" },
    ],
  },
  "/bootcamp2026": {
    title: "Bootcamp 2026 Assessment & Results | Stackenzo",
    description:
      "Check Stackenzo Bootcamp 2026 student evaluation updates, STEM skill benchmarks, and program highlights.",
    keywords: "AI Education for Students, STEM Learning Activities, Stackenzo Bootcamp",
    canonicalPath: "/Bootcamp2026",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Bootcamp 2026", path: "/Bootcamp2026" },
    ],
  },
  "/programs": {
    title: "EdTech, STEM & Robotics Programs | Stackenzo",
    description:
      "Browse Stackenzo EdTech programs, school innovation labs, internships, and technical training tracks across robotics, AI, and software.",
    keywords:
      "School Robotics Programs, STEM Education for Schools, Robotics Training for Schools, Coding and Robotics Education",
    canonicalPath: "/Programs",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Programs", path: "/Programs" },
    ],
  },
  "/stackenzoprograms": {
    title: "Stackenzo Learning & Innovation Programs | Stackenzo",
    description:
      "Structured STEM, robotics, electronics, and software programs designed for schools, colleges, and aspiring engineers.",
    keywords:
      "STEM Education for Schools, School Robotics Programs, Practical STEM Education, Robotics Curriculum for Schools",
    canonicalPath: "/StackenzoPrograms",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Stackenzo Programs", path: "/StackenzoPrograms" },
    ],
  },
  "/internships": {
    title: "Engineering, AI & Robotics Internships | Stackenzo",
    description:
      "Apply for mentored internships at Stackenzo in Robotics, Embedded IoT, Applied AI, and Full-Stack Software Engineering.",
    keywords:
      "Robotics Training for Schools, AI Education for Students, Coding and Robotics Education, Robotics Education in Andhra Pradesh",
    canonicalPath: "/internships",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Internships", path: "/internships" },
    ],
  },
  "/about": {
    title: "About Stackenzo | Robotics, STEM Education & Innovation",
    description:
      "Learn about Stackenzo Private Limited—uniting Robotics & STEM Education, Applied Research & Development, and IT Services in India.",
    keywords:
      "Stackenzo, Robotics Education in India, STEM Education in Andhra Pradesh, Robotics Lab Setup in Nellore, School Innovation Lab",
    canonicalPath: "/About",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/About" },
    ],
  },
  "/r_and_d": {
    title: "Research & Development — AI, Robotics & IoT | Stackenzo",
    description:
      "Stackenzo R&D lab builds applied AI, computer vision, embedded electronics, and educational robotics prototypes for real-world impact.",
    keywords:
      "AI and Robotics Lab for Schools, Electronics Education, Robotics Kits for Schools, Applied AI Research",
    canonicalPath: "/R_AND_D",
    ogType: "website",
    serviceType: "Applied AI, Robotics and IoT Research & Development",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "R&D", path: "/R_AND_D" },
    ],
  },
  "/research-projects": {
    title: "Applied R&D & Robotics Research Projects | Stackenzo",
    description:
      "Explore Stackenzo research projects spanning computer vision, embedded systems, robotics automation, and educational technology.",
    keywords:
      "AI and Robotics Lab for Schools, Robotics Kits for Schools, Electronics Education, STEM Learning Activities",
    canonicalPath: "/research-projects",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Research Projects", path: "/research-projects" },
    ],
  },
  "/webservices": {
    title: "Software Company in Nellore | IT Services & Custom Software | Stackenzo",
    description:
      "Stackenzo is a Nellore-based software and IT services company building custom web applications, mobile apps, cloud SaaS, HMS, HRM, and enterprise platforms.",
    keywords:
      "Software Companies in Nellore, Software Company in Nellore, IT Services in Nellore, Web Development Company Nellore, Custom Software Andhra Pradesh",
    canonicalPath: "/WebServices",
    ogType: "website",
    serviceType: "Custom Software, Web and Cloud Engineering in Nellore",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "IT Services", path: "/WebServices" },
    ],
  },
  "/services": {
    title: "IT Services & Software Development in Nellore | Stackenzo",
    description:
      "Discover Stackenzo services in Nellore and across India: custom software development, web & mobile apps, School Robotics Lab Setup, and applied R&D.",
    keywords:
      "Software Company in Nellore, IT Services Nellore, Robotics Lab Setup for Schools, STEM Lab Setup, Applied R&D",
    canonicalPath: "/Services/",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/Services/" },
    ],
  },
  "/digitalmarketing": {
    title: "Digital Marketing & Growth Solutions | Stackenzo",
    description:
      "Data-driven digital marketing, SEO, brand strategy, and institutional outreach solutions by Stackenzo.",
    keywords: "Digital Marketing, SEO Strategy, Institutional Growth, Stackenzo",
    canonicalPath: "/DigitalMarketing",
    ogType: "website",
    serviceType: "Digital Marketing and Growth Strategy",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Digital Marketing", path: "/DigitalMarketing" },
    ],
  },
  "/portfolio": {
    title: "Projects & Innovation Portfolio | Stackenzo",
    description:
      "Explore Stackenzo case studies, school robotics lab deployments, R&D prototypes, and enterprise software platforms.",
    keywords:
      "Robotics Lab for Schools in India, School Innovation Lab, Stackenzo Portfolio, EdTech Case Studies",
    canonicalPath: "/Portfolio",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Portfolio", path: "/Portfolio" },
    ],
  },
  "/gallerypage": {
    title: "Workshops, Robotics Labs & Event Gallery | Stackenzo",
    description:
      "Photos and highlights from Stackenzo school robotics labs, student workshops, STEM bootcamps, and innovation events.",
    keywords:
      "Robotics Classes for Students, STEM Learning Activities, School Robotics Programs",
    canonicalPath: "/Gallerypage",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Gallery", path: "/Gallerypage" },
    ],
  },
  "/partners": {
    title: "School & Institutional Partners | Stackenzo",
    description:
      "Meet the schools, colleges, and educational institutions partnering with Stackenzo for robotics labs and STEM education.",
    keywords:
      "Robotics Lab Setup for Schools, STEM Education in Andhra Pradesh, School Robotics Programs",
    canonicalPath: "/Partners",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Partners", path: "/Partners" },
    ],
  },
  "/community": {
    title: "GSIN Innovation Community | Stackenzo",
    description:
      "Join the Global Student Innovation Network (GSIN) by Stackenzo for robotics builders, STEM learners, and mentors.",
    keywords: "STEM Learning Activities, Robotics Classes for Students, Student Innovation Network",
    canonicalPath: "/Community",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Community", path: "/Community" },
    ],
  },
  "/newcommunity": {
    title: "Student & Builder Community Hub | Stackenzo",
    description:
      "Connect with robotics learners, STEM educators, and young innovators in the Stackenzo community.",
    keywords: "Coding and Robotics Education, STEM Learning Activities, Robotics Community",
    canonicalPath: "/NewCommunity",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Community Hub", path: "/NewCommunity" },
    ],
  },
  "/joincommunity": {
    title: "Join the Stackenzo Innovation Community | Stackenzo",
    description:
      "Register to join Stackenzo's student robotics, AI, and STEM innovation community.",
    keywords: "Robotics Classes for Students, AI Education for Students, Join Stackenzo",
    canonicalPath: "/joinCommunity",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Join Community", path: "/joinCommunity" },
    ],
  },
  "/career": {
    title: "Careers in Robotics, EdTech & Engineering | Stackenzo",
    description:
      "Explore career opportunities at Stackenzo in Robotics Training, STEM Curriculum, Applied AI, and Software Engineering.",
    keywords: "Robotics Trainer Jobs, EdTech Careers, Stackenzo Careers, Nellore Tech Jobs",
    canonicalPath: "/Career",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Careers", path: "/Career" },
    ],
  },
  "/contact": {
    title: "Contact Stackenzo | Robotics Lab & STEM Demo Enquiries",
    description:
      "Contact Stackenzo for School Robotics Lab Setup demonstrations, STEM workshops, R&D collaborations, and IT services.",
    keywords:
      "Robotics Lab Setup for Schools, Robotics Lab Setup in Nellore, Contact Stackenzo, Robotics Lab Demonstration",
    canonicalPath: "/Contact",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact Us", path: "/Contact" },
    ],
  },
  "/labcontact": {
    title: "Book a School Robotics Lab Demonstration | Stackenzo",
    description:
      "Schedule a Robotics Lab Setup demonstration for your school with Stackenzo—Silver, Gold, and Platinum lab options.",
    keywords:
      "Robotics Lab Setup for Schools, STEM Lab Setup, Robotics Lab Setup in South India",
    canonicalPath: "/LabContact",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Robotics Lab Setup", path: "/roboticlab" },
      { name: "Book Lab Demo", path: "/LabContact" },
    ],
  },
  "/blog": {
    title: "Robotics & STEM Education Blog for Schools | Stackenzo",
    description:
      "Guides and insights on setting up a school robotics lab, STEM curriculum, AI education, electronics, and 3D printing for students.",
    keywords:
      "Why Every School Needs a Robotics Lab, How to Establish a Robotics Lab in Schools, STEM Education for Schools, Robotics Projects for School Students",
    canonicalPath: "/blog",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
    ],
  },
  "/terms": {
    title: "Terms & Conditions | Stackenzo",
    description: "Read the Terms and Conditions for using Stackenzo websites, programs, and services.",
    canonicalPath: "/Terms",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Terms & Conditions", path: "/Terms" },
    ],
  },
  "/privacy": {
    title: "Privacy Policy | Stackenzo",
    description: "Read Stackenzo Private Limited's Privacy Policy regarding data protection and user privacy.",
    canonicalPath: "/Privacy",
    ogType: "website",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Privacy Policy", path: "/Privacy" },
    ],
  },
  // Internal / Status / Admin routes marked noindex
  "/admin/resumes": {
    title: "Resume Administration | Stackenzo",
    description: "Internal resume management portal for Stackenzo.",
    canonicalPath: "/admin/resumes",
    robots: "noindex, nofollow",
  },
  "/workshop/register": {
    title: "Workshop Registration | Stackenzo",
    description: "Register for upcoming Stackenzo robotics, AI, and STEM workshops.",
    canonicalPath: "/workshop/register",
    robots: "index, follow",
  },
  "/workshop/success": {
    title: "Workshop Registration Confirmed | Stackenzo",
    description: "Your Stackenzo workshop registration is confirmed.",
    canonicalPath: "/workshop/success",
    robots: "noindex, nofollow",
  },
  "/workshop/already-registered": {
    title: "Already Registered | Stackenzo",
    description: "You are already registered for this Stackenzo workshop.",
    canonicalPath: "/workshop/already-registered",
    robots: "noindex, nofollow",
  },
};

export function normalizeSeoPath(pathname) {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "").toLowerCase();
}

export function getRouteSeo(pathname) {
  const normalized = normalizeSeoPath(pathname);
  return (
    ROUTE_SEO[normalized] || {
      title: "Stackenzo | Robotics, STEM Education & Innovation",
      description:
        "Stackenzo delivers Robotics and STEM Education solutions for schools, applied R&D, and IT services across India.",
      keywords:
        "Robotics Lab Setup for Schools, STEM Education for Schools, Robotics Education in India",
      canonicalPath: pathname || "/",
      ogType: "website",
    }
  );
}
