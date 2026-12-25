/* ════════════════════════════════════════════════════════════
   Everything you see on the site lives here. Edit freely.
   Colours & fonts: top of src/styles/global.css
   Photos: public/img (faces = round avatars, photos = polaroids & photo stack,
   stickers = cut-out frames with a white sticker border)
   ════════════════════════════════════════════════════════════ */

export const profile = {
  name: "Joya",
  full: "Joya",
  role: "UI/UX & Motion",
  location: "Thapar Institute of Engineering and Technology",
  email: "jlohera004@gmail.com",
  intro:
    "B.E. Computer Engineering graduate from Thapar Institute of Engineering and Technology. Designing intuitive flows, clean interfaces, and tactile prototypes—backed by React and GSAP.",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  resume: "", // optional: 'resume.pdf' in /public, WITHOUT your phone number
  avatar: "img/faces/smile.jpg",
  heroImage: "img/photos/portrait-smile.jpg",
};

// quick stats under your intro
export const heroCounts = [
  { value: "Figma", label: "UI/UX Design" },
  { value: "Prototyping", label: "User Flows" },
  { value: "React+GSAP", label: "Frontend & Motion" },
];

export const about = {
  // a fanned stack of photos: click it to shuffle through your roles
  photos: [
    "img/photos/portrait-tilt.jpg",
    "img/photos/portrait-profile.jpg",
    "img/photos/portrait-smile.jpg",
    "img/photos/portrait-laptop.jpg",
  ],
  // one role per photo, shown under it (click the stack to cycle)
  roles: [
    "UI/UX Designer",
    "Creative Frontend Developer",
    "GSAP Animator",
    "React Engineer",
  ],
  paragraphs: [
    "I'm a B.E. Computer Engineering graduate from Thapar Institute of Engineering and Technology who genuinely loves the craft of making things look right and feel effortless to use. With hands-on internship experience and UI/UX training, I enjoy obsessing over the little details—clean layouts, smooth flows, and interactive prototypes—turning rough ideas into screens that just click.",
    "Whether I'm sketching out a shopping flow, refining a checkout step, or tuning micro-interactions in Figma, GSAP, and React, I'm drawn to the quiet details—type hierarchy, rhythm, and that subtle 'yes, that feels right' moment when you tap.",
  ],
  stats: [
    { value: "Figma", label: "Flows, UI & prototypes" },
    { value: "Motion", label: "GSAP & micro-interactions" },
    { value: "React", label: "Frontend build fluency" },
    { value: "B.E.", label: "Computer Engineering · Thapar" },
  ],
};

/* visual: 'gauge' | 'heatmap' | 'outfit' (illustrated art), or add image: 'img/...' */

/* visual: 'gauge' | 'heatmap' | 'outfit' | 'image' */
export const projects = [
  {
    title: "CampusSync",
    tag: "Frontend & UI",
    visual: "image",
    image: "/img/stickers/campussync-sticker.png",
    text: "Centralised student timetables, shared notes, and campus events into one clean, easy-to-scan interface built with HTML, CSS, and JavaScript.",
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    color: "#FFE5D9",
  },
  ,
  {
    title: "Lustre Studio",
    tag: "UI & Motion",
    visual: "image",
    image: "/img/stickers/lustre-sticker.png",
    text: "Editorial fashion storefront concept focused on visual rhythm, product discovery, and tactile scroll and hover feedback—built in React and GSAP.",
    tech: ["React.js", "GSAP", "Framer Motion", "Styled Components"],
    color: "#F3EAE3",
  },
  ,
  ,
  {
    title: "DIY Makeup App",
    tag: "UI/UX Prototype",
    visual: "image",
    image: "/img/stickers/makeup-sticker.png",
    text: "Mobile app prototype built around shade discovery, step-by-step tutorials, and effortless browsing—applying colour theory and clean hierarchy to beauty flows.",
    tech: ["Figma", "Prototyping", "User Flows", "Mobile UI"],
    color: "#F9E2DC",
  },
  ,
];

export const journey = [
  {
    year: "2020-2023",
    title: "Diploma in Computer Science & Engineering",
    org: "Govt Polytechnic College for Girls",
    text: "Built core technical foundations in computer science, programming fundamentals, and problem-solving logic.",
    photo: "img/photos/portrait-profile.jpg",
    note: "building foundations!",
  },
  {
    year: "2023 - 2026",
    title: "B.E. Computer Engineering",
    org: "Thapar Institute of Engineering and Technology",
    text: "Completed B.E. in Computer Engineering with a Full Stack Development elective, specializing in modern web architectures.",
    photo: "img/photos/portrait-smile.jpg",
    note: "B.E. graduate (2026)",
  },
  {
    year: "Jan - Jun 2026",
    title: "Web Developer Intern",
    org: "INCLINATION IT INNOVATION PVT. LTD.",
    text: "Designed and deployed responsive web applications using React, bridging code with visual aesthetics.",
    photo: "img/photos/portrait-laptop.jpg",
    note: "hands-on dev work!",
  },
];
export const skills = [
  // UI/UX & Design
  "Figma",
  "Prototyping",
  "User Flows",
  "Visual Hierarchy",
  "Colour Theory",
  "Canva",
  "Inkscape",
  // Animation & Interaction
  "GSAP",
  "ScrollTrigger",
  "Framer Motion",
  "Micro-interactions",
  // Frontend
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Bootstrap",
  "Responsive UI",
  // Tools & Workflow
  "Git",
  "GitHub",
  "VS Code",
];

// Milestones scoreboard. brand = icon key from src/lib/brands.js
// value counts up, bar fills to value / goal
export const scoreboard = [
  {
    brand: "leetcode",
    label: "LeetCode",
    note: "problems solved",
    value: 200,
    suffix: "+",
    goal: 300,
  },
  {
    brand: "github",
    label: "GitHub",
    note: "repositories",
    value: 15,
    suffix: "+",
    goal: 25,
  },
  {
    brand: "mongodb",
    label: "MongoDB",
    note: "projects built",
    value: 5,
    suffix: "+",
    goal: 10,
  },
  {
    brand: "hackerrank",
    label: "HackerRank",
    note: "stars earned",
    value: 10,
    suffix: "★",
    goal: 20,
  },
];

// [title, issuer, brand icon key from src/lib/brands.js]
export const certifications = [
  ["React Developer Certification", "Meta", "github"],
  ["JavaScript Algorithms", "freeCodeCamp", "github"],
  ["GSAP Animation", "GreenSock", "github"],
  ["MongoDB Basics", "MongoDB University", "mongodb"],
  ["Figma UI Design", "Figma", "github"],
  ["Node.js & Express", "Udemy", "github"],
  ["Responsive Web Design", "freeCodeCamp", "github"],
  ["Git & GitHub", "GitHub", "github"],
];

// cut-out frames used by the hero (she turns to look at your cursor)
export const lookFrames = { from: 0, to: 28 };
export const contactSticker = "img/stickers/lg/f239.webp";
