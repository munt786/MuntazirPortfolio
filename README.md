# Premium Developer Portfolio Website

A highly responsive, production-ready, and award-winning personal portfolio website built with React.js, Vite, Tailwind CSS, Framer Motion, and EmailJS. Designed for **Mohammad Muntazir Ahmad**, Full Stack Developer.

This application is fully responsive, supports seamless light/dark mode toggling, displays an interactive Canvas-based particle background, and provides animated empty-state screens for sections that require real data updates.

---

## 🚀 Getting Started

To run this project on your local system, follow these steps:

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (version 18+ is recommended).

### 2. Installation
Navigate to the project root directory and install dependencies:
```bash
npm install
```

### 3. Development Server
Launch the local development server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 4. Production Build
To build and optimize the application for production hosting (GitHub Pages, Netlify, Vercel, etc.):
```bash
npm run build
```
The compiled static assets will be located in the `dist/` directory.

---

## 📁 Folder Structure

```
projects/
├── public/                 # Static assets (favicons, PDFs, images)
│   ├── favicon.svg         # Tab browser icon
│   └── resume.pdf          # Place your PDF resume here to enable downloads
├── src/
│   ├── assets/             # Images and local vector files
│   ├── components/         # Reusable structural and UI components
│   │   ├── About.jsx       # Biography and specialization pillars
│   │   ├── Achievements.jsx# empty-state achievements
│   │   ├── AnimatedBackground.jsx # Canvas particles & gradient blobs
│   │   ├── Certifications.jsx # empty-state credentials
│   │   ├── Contact.jsx     # Contact form with EmailJS integration
│   │   ├── CustomCursor.jsx# Mouse glow and interactive pointer trail
│   │   ├── Education.jsx   # Glassmorphic academic details
│   │   ├── Experience.jsx  # Alternating vertical career timeline
│   │   ├── Footer.jsx      # Social anchors & copyright notices
│   │   ├── Hero.jsx        # Typing terminal code editor and bio
│   │   ├── Loader.jsx      # Developer terminal boot loader screen
│   │   ├── Navbar.jsx      # Active scroll-spy menu & dark/light toggler
│   │   ├── Projects.jsx    # Project grid with automated empty state
│   │   └── ScrollToTop.jsx # Progress scroll-bar and scroll-to-top button
│   ├── data/
│   │   ├── portfolioData.js# Master credentials data (skills, jobs, education)
│   │   └── projects.js     # Add projects here to populate the UI automatically
│   ├── hooks/
│   │   └── ThemeContext.jsx# Dark and light mode context hook state
│   ├── App.jsx             # Root layout and transition router
│   ├── index.css           # Global stylesheet containing animations and fonts
│   └── main.jsx            # Entry point mounting App
├── index.html              # HTML shell containing optimized SEO meta tags
├── package.json            # Client dependency manifest
├── postcss.config.js       # PostCSS config matching Tailwind CSS build
└── tailwind.config.js      # Custom theme, colors, and animation frames config
```

---

## 🛠️ Configuration & Content Updates

### 1. Adding Projects
The projects grid is configured with a data-driven structure. When initialized, the project list is empty and displays a professional empty state: *"Projects will be added soon. I'm currently working on exciting projects that will be showcased here."*

To display projects, edit `src/data/projects.js`. For example:
```javascript
export const projects = [
  {
    name: "My Scalable Web App",
    description: "A complete description of your application, features, and system architecture.",
    technologies: ["React", "Ruby on Rails", "PostgreSQL", "Tailwind CSS"],
    github: "https://github.com/your-username/repo-name",
    demo: "https://demo.yourwebsite.com",
    image: "/src/assets/project-thumbnail.jpg" // Optional
  }
];
```
The portfolio will immediately render these projects in a responsive animated grid without modifying any UI components.

### 2. Updating Profile, Skills, and Experience
All technical details, employment responsibilities, and schooling histories are stored in `src/data/portfolioData.js`. 
- To edit, add, or remove skills, update the `skills` array.
- To update your job details, edit the `experience` array.
- To edit your schools, update the `education` array.

### 3. Setting up EmailJS (Contact Form)
The contact form is configured to automatically fall back to a simulation demo mode if keys are not present, which helps keep the app run immediately during local tests. 

To enable production email delivery, sign up for a free account at [EmailJS](https://www.emailjs.com/) and follow these steps:
1. Create an Email Service and an Email Template with placeholders matching these variable names:
   - `{{user_name}}`
   - `{{user_email}}`
   - `{{subject}}`
   - `{{message}}`
2. Create a `.env` file in the root directory:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
   ```
Vite will automatically inject these variables at build time, enabling direct production email delivery.

### 4. Adding Your Resume PDF
Place your resume document inside the `public/` directory and rename it to `resume.pdf`. This enables the "Download Resume" and "View Resume" buttons in the Hero section and Footer to open and download it.

---

## ✨ Features Included
- **Framer Motion Animations:** Smooth load transitions, slide reveals, hovering icons, and button presses.
- **Glassmorphism Design:** Curated dark/light background states with subtle borders and heavy blurs.
- **IntersectionObserver ScrollSpy:** Dynamic active menu selection highlighting as the user scrolls.
- **Performance Optimized:** Canvas particle connections, hardware-accelerated transitions, and lazy loading.
- **SEO & Accessibility Compliant:** Proper headings, descriptive attributes, semantic markup, and metadata.
- **Dark Mode Support:** Smooth cross-fading toggle that defaults to dark.
