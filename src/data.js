export const profile = {
  name: 'Abdulsalam Ogundairo',
  brand: 'OGD STACK',
  title: 'Full-Stack Developer & Software Engineer',
  location: 'Abeokuta, Ogunstate / Nigeria',
  hero: 'Building modern software solutions that solve real-world problems.',
  supporting: 'Currently focused on full-stack web development, backend development, and building practical software solutions.',
  about: 'I was introduced to technology in secondary school, and my interest in it was unexpected. At first, I was more interested in becoming a science specialist, but over time I developed a strong affection and passion for technology. I became fascinated by what technology can make possible and, especially, how software can be used to solve real-life problems.',
  journey: 'I started from the fundamentals and gradually progressed into higher-level programming and software development. I learn by doing: taking on tasks, building projects, encountering bugs, investigating them, and working through the process of fixing them.',
  focus: 'I am currently focused on becoming a Full-Stack Developer and Software Engineer, strengthening both my frontend and backend development skills and learning how to build complete software products.',
  goal: 'My goal is to become highly skilled in software engineering and contribute to products that solve real-world problems and make a meaningful impact.',
  email: 'ogdstack@gmail.com',
  whatsapp: 'https://wa.me/2349158497891',
  socials: [
    { label: 'GitHub', href: 'https://github.com/OGDDEV' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abdulsalam-ogundairo-b6558942a' },
    { label: 'X', href: 'https://x.com/OGDSTACK' },
  ],
};

export const skillGroups = [
  { label: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { label: 'Backend', items: ['Python', 'Flask'] },
  { label: 'Database', items: ['SQLite'] },
  { label: 'Tools', items: ['Git', 'GitHub', 'Docker', 'VS Code', 'Kiro'] },
];

export const services = [
  { number: '01', name: 'Full-Stack Web Development', description: 'Building complete web applications with responsive frontends, reliable backends, APIs, and databases.' },
  { number: '02', name: 'Frontend Development', description: 'Creating modern, responsive, and user-friendly web interfaces from ideas or designs.' },
  { number: '03', name: 'SaaS Development', description: 'Building scalable software-as-a-service products for businesses and organizations.' },
];

export const projects = [
  { id: 'dark-weather', number: '01', name: 'Dark Weather App', type: 'API-Powered Web Application', status: 'Completed', image: '/dark.png', about: "A responsive weather application that uses a weather API to retrieve and display current weather information based on the user's search.", demonstrates: 'API integration, dynamic data handling, and responsive UI.', technologies: ['React'], featured: true, reflection: 'This project gave me practical experience connecting an interface to live API data and turning a focused idea into a useful, responsive application.', liveUrl: 'https://dark-app-rose.vercel.app', githubUrl: 'https://github.com/OGDDEV/dark-app' },
  { id: 'medlab', number: '02', name: 'MedLab', type: 'Frontend / Landing Page', status: 'In Progress / To Be Updated', image: '/medlab.jpg', about: 'A modern medical website concept designed to present healthcare services and information through a clean, accessible, and user-friendly interface.', demonstrates: 'A clear information presentation.', technologies: ['React', 'CSS'], featured: false, reflection: 'MedLab helped me think carefully about presenting information with clarity and restraint while shaping a professional experience for a healthcare-related brand.', liveUrl: 'https://medical-app-eight-iota.vercel.app', githubUrl: 'https://github.com/OGDDEV/medical-app' },
  { id: 'madrasah', number: '03', name: 'Madrasah App', type: 'Frontend / Landing Page', status: 'In Progress / To Be Updated', image: '/madrasah.png', about: 'A frontend project and landing-page concept for a Madrasah, with the project details still open for future updates.', demonstrates: 'Frontend implementation and visual presentation.', technologies: ['React'], featured: false, reflection: 'This project is part of my ongoing practice in shaping purposeful landing pages and learning how a clear first impression supports a larger product idea.', liveUrl: 'https://madrasah-app-five.vercel.app', githubUrl: 'https://github.com/OGDDEV/madrasah-app' },
  { id: 'trio', number: '04', name: 'Trio App', type: 'Frontend / Boutique Landing Page', status: 'In Progress / To Be Updated', image: '/trio.png', about: 'A modern boutique website concept designed to showcase products and create a clean, elegant shopping experience.', demonstrates: 'A responsive boutique landing page with a clean interface and product-focused user experience.', technologies: ['React'], featured: false, reflection: 'Trio gave me room to explore how visual hierarchy and product presentation can make a simple frontend feel considered, useful, and inviting.', liveUrl: 'https://trio-sigma.vercel.app', githubUrl: 'https://github.com/OGDDEV/trio' },
  { id: 'waste-saas', number: '05', name: 'Waste Management SaaS', type: 'SaaS / Full-Stack Application', status: 'In Progress', image: '/waste-management.svg', about: 'A SaaS platform being developed to connect waste management companies and customers through a centralized digital marketplace.', demonstrates: 'A full-stack SaaS concept with role-based experiences for platform administrators, waste management companies, workers, and customers.', technologies: [], featured: true, reflection: 'This larger project is helping me grow from individual interfaces into thinking about complete software products, different user roles, and the operational problems technology can support.', liveUrl: null, githubUrl: null },
];