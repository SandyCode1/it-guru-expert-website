// import {
//   ArrowDown,
//   ArrowRight,
//   ArrowUpRight,
//   BrainCircuit,
//   Cloud,
//   Code2,
//   Database,
//   GraduationCap,
//   Layers3,
//   Server,
//   ShieldCheck,
//   Users,
// } from 'lucide-react';

// import Navbar from './components/Navbar';
// import './App.css';
// import Engagement from './components/Engagement';
// // import Credibility from './components/Credibility';
// import Training from './components/Training';
// import Trust from './components/Trust';
// import Contact from './components/Contact';

// const services = [
//   {
//     icon: GraduationCap,
//     number: '01',
//     title: 'Corporate Technology Training',
//     description:
//       'Practical, instructor-led learning programmes that help teams build real-world technology capabilities.',
//     tags: ['Enterprise Training', 'Technical Upskilling'],
//   },
//   {
//     icon: Code2,
//     number: '02',
//     title: 'Technology Consulting',
//     description:
//       'Technical guidance and engineering expertise to help organisations build and modernise digital solutions.',
//     tags: ['Architecture', '.NET & Web'],
//   },
//   {
//     icon: Users,
//     number: '03',
//     title: 'Resource Augmentation',
//     description:
//       'Connect with skilled technology professionals and flexible delivery resources for your business needs.',
//     tags: ['Technical Resources', 'Delivery Support'],
//   },
// ];

// const technologies = [
//   {
//     icon: Code2,
//     name: '.NET & Backend',
//     description: 'C#, ASP.NET Core, Web API, MVC',
//   },
//   {
//     icon: Cloud,
//     name: 'Cloud Platforms',
//     description: 'Microsoft Azure, AWS',
//   },
//   {
//     icon: Layers3,
//     name: 'Frontend Development',
//     description: 'React, TypeScript, JavaScript',
//   },
//   {
//     icon: Database,
//     name: 'Data & Databases',
//     description: 'SQL Server, PostgreSQL',
//   },
//   {
//     icon: ShieldCheck,
//     name: 'Software Testing',
//     description: 'ISTQB, QA practices, test automation',
//   },
//   {
//     icon: Server,
//     name: 'DevOps & Architecture',
//     description: 'Docker, Kubernetes, application design',
//   },
// ];


// const technologies = [
//   {
//     icon: Code2,
//     name: 'Programming & Backend',
//     description: 'C#, .NET, Java, Python, Node.js',
//   },
//   {
//     icon: Cloud,
//     name: 'Cloud Platforms',
//     description: 'Microsoft Azure, AWS',
//   },
//   {
//     icon: Layers3,
//     name: 'Frontend & Full Stack',
//     description: 'React, Angular, TypeScript, JavaScript',
//   },
//   {
//     icon: Database,
//     name: 'Data & Databases',
//     description: 'SQL Server, PostgreSQL, MySQL',
//   },
//   {
//     icon: ShieldCheck,
//     name: 'Software Testing',
//     description: 'ISTQB, QA practices, test automation',
//   },
//   {
//     icon: Server,
//     name: 'DevOps & Architecture',
//     description: 'Docker, Kubernetes, CI/CD, application design',
//   },
// ];


// function App() {
//   return (
//     <>
//       <Navbar />

//       <main>
//         {/* HERO */}
//         <section className="hero section-container" id="home">
//           <div className="hero-content">
//             <div className="eyebrow">
//               <span className="status-dot" />
//               YOUR PARTNER IN TECHNOLOGY EXCELLENCE
//             </div>

//             <h1>
//               Empowering
//               <br />
//               <span>People.</span> Enabling
//               <br />
//               <span className="gradient-text">Technology.</span>
//             </h1>

//             <p className="hero-description">
//               We help organisations build technology capabilities through
//               enterprise training, technology consulting and skilled
//               resource solutions.
//             </p>

//             <div className="hero-actions">
//               <a href="#services" className="primary-button">
//                 Explore Our Services <ArrowUpRight size={18} />
//               </a>
//               <a href="#about" className="secondary-button">
//                 Discover IT Guru Expert <ArrowRight size={18} />
//               </a>
//             </div>

//             <div className="hero-trust">
//               <span className="trust-line" />
//               <span>Technology expertise backed by real-world experience</span>
//             </div>
//           </div>

//            <div className="hero-visual">
//             <div className="visual-glow" />
//             <div className="orbit orbit-one" />
//             <div className="orbit orbit-two" />

//             <div className="visual-core">
//               <div className="core-icon">
//                 <BrainCircuit size={65} strokeWidth={1.1} />
//               </div>
//               <span>TECHNOLOGY</span>
//               <strong>IN MOTION</strong>
//             </div>

//             <div className="floating-card floating-top">
//               <Cloud size={21} />
//               <div>
//                 <strong>Cloud & Digital</strong>
//                 <small>Modern technologies</small>
//               </div>
//             </div>

//             <div className="floating-card floating-bottom">
//               <Layers3 size={21} />
//               <div>
//                 <strong>Enterprise Learning</strong>
//                 <small>Skills that create impact</small>
//               </div>
//             </div>

//             <div className="visual-caption">IDEAS INTO IMPACT</div>
//           </div> 


//           {/* 🟨 CHANGED: HERO IMAGE
//           <div className="hero-visual">
//             <div className="hero-image-glow"></div>

//             <img
//               src="/images/it-guru-hero.png"
//               alt="IT Guru Expert - Global technology, cloud and digital solutions"
//               className="hero-main-image"
//             />
//           </div> */}

//           <a href="#about" className="scroll-indicator">
//             <ArrowDown size={16} /> SCROLL TO EXPLORE
//           </a>
//         </section>

//         {/* EXPERIENCE */}
//         <section className="stats-strip">
//           <div className="stats-inner">
//             <div className="stats-intro">
//               <span className="section-kicker">EXPERIENCE THAT MATTERS</span>
//               <h2>Knowledge. Experience. Impact.</h2>
//             </div>

//             <div className="stat">
//               <strong>15<span>+</span></strong>
//               <small>Years of Experience</small>
//             </div>

//             <div className="stat">
//               <strong>100<span>+</span></strong>
//               <small>Training Programmes</small>
//             </div>

//             <div className="stat">
//               <strong>1,500<span>+</span></strong>
//               <small>Professionals Trained</small>
//             </div>
//           </div>
//         </section>

//         {/* ABOUT */}
//         <section className="about-section section-container" id="about">
//           <div className="about-visual">
//             <div className="about-glow" />

//             <div className="about-experience-card">
//               <span className="section-kicker">OUR APPROACH</span>
//               <div className="about-big-number">15<span>+</span></div>
//               <h3>Years of technology experience</h3>
//               <p>
//                 Combining practical engineering experience with a passion
//                 for technology learning and enablement.
//               </p>
//               <div className="about-card-line" />
//               <div className="about-card-footer">
//                 <BrainCircuit size={21} />
//                 <span>KNOWLEDGE THAT CREATES IMPACT</span>
//               </div>
//             </div>
//           </div>

//           <div className="about-content">
//             <span className="section-kicker">ABOUT IT GURU EXPERT</span>

//             <h2>
//               Experience meets
//               <br />
//               <span className="gradient-text">innovation.</span>
//             </h2>

//             <p>
//               IT Guru Expert is an independent technology training and
//               consulting business focused on helping organisations strengthen
//               their technology capabilities.
//             </p>

//             <p>
//               With extensive experience across enterprise technology,
//               software engineering and professional training, we bring
//               practical knowledge and a delivery-focused approach to
//               every engagement.
//             </p>

//             <div className="about-points">
//               <div>
//                 <ShieldCheck size={20} />
//                 <span>Practical, industry-oriented expertise</span>
//               </div>
//               <div>
//                 <Users size={20} />
//                 <span>Flexible engagement and resource support</span>
//               </div>
//               <div>
//                 <GraduationCap size={20} />
//                 <span>Learning focused on real-world outcomes</span>
//               </div>
//             </div>

//             <a href="#contact" className="text-link">
//               Let's discuss your requirements <ArrowUpRight size={17} />
//             </a>
//           </div>
//         </section>

//         {/* TRUST */}
//         <Trust />

//         {/* <Credibility /> */}

//         {/* SERVICES */}
//         <section className="services-section section-container" id="services">
//           <div className="section-heading">
//             <div>
//               <span className="section-kicker">WHAT WE DO</span>
//               <h2>
//                 Technology solutions.
//                 <br />
//                 <span className="gradient-text">Business outcomes.</span>
//               </h2>
//             </div>
//             <p>
//               Bringing together technology knowledge, practical experience
//               and the right talent to help businesses move forward.
//             </p>
//           </div>

//           <div className="service-grid">
//             {services.map((service) => {
//               const Icon = service.icon;

//               return (
//                 <article className="service-card" key={service.number}>
//                   <div className="service-card-top">
//                     <div className="service-icon">
//                       <Icon size={25} />
//                     </div>
//                     <span>{service.number}</span>
//                   </div>

//                   <h3>{service.title}</h3>
//                   <p>{service.description}</p>

//                   <div className="service-tags">
//                     {service.tags.map((tag) => (
//                       <span key={tag}>{tag}</span>
//                     ))}
//                   </div>

//                   <a href="#contact" className="service-link">
//                     Discuss your requirement <ArrowUpRight size={17} />
//                   </a>
//                 </article>
//               );
//             })}
//           </div>
//         </section>

//         {/* TECHNOLOGY EXPERTISE */}
//         <section className="technology-section" id="technology">
//           <div className="section-container">
//             <div className="section-heading">
//               <div>
//                 <span className="section-kicker">OUR TECHNOLOGY LANDSCAPE</span>
//                 <h2>
//                   Expertise across
//                   <br />
//                   <span className="gradient-text">modern technologies.</span>
//                 </h2>
//               </div>

//               <p>
//                 Supporting technology learning, engineering discussions
//                 and project requirements across a range of established
//                 platforms and tools.
//               </p>
//             </div>

//             <div className="technology-grid">
//               {technologies.map((technology) => {
//                 const Icon = technology.icon;

//                 return (
//                   <article className="technology-card" key={technology.name}>
//                     <div className="technology-icon">
//                       <Icon size={23} />
//                     </div>

//                     <div>
//                       <h3>{technology.name}</h3>
//                       <p>{technology.description}</p>
//                     </div>

//                     <ArrowUpRight className="technology-arrow" size={17} />
//                   </article>
//                 );
//               })}
//             </div>

//             <div className="technology-note">
//               <span className="status-dot" />
//               Technology coverage can be tailored to your organisation's
//               requirements and learning objectives.
//             </div>
//           </div>
//         </section>

//          {/* CORPORATE TRAINING */}
//         <Training />

//         {/* ENGAGEMENT */} 
//         <Engagement />

       

//         {/* CONTACT */}
//         {/* <section className="contact-banner" id="contact">
//           <div>
//             <span className="section-kicker">LET'S BUILD SOMETHING MEANINGFUL</span>
//             <h2>
//               Have a technology
//               <br />
//               challenge in mind?
//             </h2>
//             <p>Let's discuss how IT Guru Expert can support your goals.</p>
//           </div>

//           <a href="mailto:info@itguruexpert.com" className="primary-button">
//             Start a Conversation <ArrowUpRight size={18} />
//           </a>
//         </section> */}


//         {/* CONTACT & LEAD GENERATION */}
//           <Contact />
//       </main>

//       <footer className="footer">
//         <a href="#home" className="brand">
//           <span className="brand-icon">IT</span>
//           <span className="brand-name">
//             IT GURU <strong>EXPERT</strong>
//             <small>TECHNOLOGY • TRAINING • CONSULTING</small>
//           </span>
//         </a>

//         <span>© {new Date().getFullYear()} IT Guru Expert. All rights reserved.</span>
//         <a href="mailto:info@itguruexpert.com">info@itguruexpert.com</a>
//       </footer>
//     </>
//   );
// }

// export default App;





// import {
//   ArrowDown,
//   ArrowRight,
//   ArrowUpRight,
//   BrainCircuit,
//   Cloud,
//   Code2,
//   Database,
//   GraduationCap,
//   Layers3,
//   Server,
//   ShieldCheck,
//   Users,
// } from 'lucide-react';

// import Navbar from './components/Navbar';
// import './App.css';
// import Engagement from './components/Engagement';
// import Training from './components/Training';
// import Trust from './components/Trust';
// import Contact from './components/Contact';

// const services = [
//   {
//     icon: GraduationCap,
//     number: '01',
//     title: 'Corporate Technology Training',
//     description:
//       'Practical, instructor-led learning programmes that help teams build real-world technology capabilities.',
//     tags: ['Enterprise Training', 'Technical Upskilling'],
//   },
//   {
//     icon: Code2,
//     number: '02',
//     title: 'Technology Consulting',
//     description:
//       'Technical guidance and engineering expertise to help organisations build and modernise digital solutions.',
//     tags: ['Architecture', '.NET & Web'],
//   },
//   {
//     icon: Users,
//     number: '03',
//     title: 'Resource Augmentation',
//     description:
//       'Connect with skilled technology professionals and flexible delivery resources for your business needs.',
//     tags: ['Technical Resources', 'Delivery Support'],
//   },
// ];

// const technologies = [
//   {
//     icon: Code2,
//     name: 'Programming & Backend',
//     description: 'C#, .NET, Java, Python, Node.js',
//   },
//   {
//     icon: Cloud,
//     name: 'Cloud Platforms',
//     description: 'Microsoft Azure, AWS',
//   },
//   {
//     icon: Layers3,
//     name: 'Frontend & Full Stack',
//     description: 'React, Angular, TypeScript, JavaScript',
//   },
//   {
//     icon: Database,
//     name: 'Data & Databases',
//     description: 'SQL Server, PostgreSQL, MySQL',
//   },
//   {
//     icon: ShieldCheck,
//     name: 'Software Testing',
//     description: 'ISTQB, QA practices, test automation',
//   },
//   {
//     icon: Server,
//     name: 'DevOps & Architecture',
//     description: 'Docker, Kubernetes, CI/CD, application design',
//   },
// ];

// function App() {
//   const handleTechnologyEnquiry = (technologyName: string) => {
//     window.dispatchEvent(
//       new CustomEvent('itguruexpert:programme-enquiry', {
//         detail: {
//           interest: 'Technology Consulting',
//           technology: technologyName,
//           message: `I would like to discuss a requirement related to ${technologyName}. Please share further details about your consulting, technical expertise and engagement options.`,
//         },
//       }),
//     );
//   };

//   return (
//     <>
//       <Navbar />

//       <main>
//         {/* HERO */}
//         <section className="hero section-container" id="home">
//           <div className="hero-content">
//             <div className="eyebrow">
//               <span className="status-dot" />
//               YOUR PARTNER IN TECHNOLOGY EXCELLENCE
//             </div>

//             <h1>
//               Empowering
//               <br />
//               <span>People.</span> Enabling
//               <br />
//               <span className="gradient-text">Technology.</span>
//             </h1>

//             <p className="hero-description">
//               We help organisations build technology capabilities through
//               enterprise training, technology consulting and skilled
//               resource solutions.
//             </p>

//             <div className="hero-actions">
//               <a href="#services" className="primary-button">
//                 Explore Our Services <ArrowUpRight size={18} />
//               </a>
//               <a href="#about" className="secondary-button">
//                 Discover IT Guru Expert <ArrowRight size={18} />
//               </a>
//             </div>

//             <div className="hero-trust">
//               <span className="trust-line" />
//               <span>
//                 Technology expertise backed by real-world experience
//               </span>
//             </div>
//           </div>

//           <div className="hero-visual">
//             <div className="visual-glow" />
//             <div className="orbit orbit-one" />
//             <div className="orbit orbit-two" />

//             <div className="visual-core">
//               <div className="core-icon">
//                 <BrainCircuit size={65} strokeWidth={1.1} />
//               </div>
//               <span>TECHNOLOGY</span>
//               <strong>IN MOTION</strong>
//             </div>

//             <div className="floating-card floating-top">
//               <Cloud size={21} />
//               <div>
//                 <strong>Cloud & Digital</strong>
//                 <small>Modern technologies</small>
//               </div>
//             </div>

//             <div className="floating-card floating-bottom">
//               <Layers3 size={21} />
//               <div>
//                 <strong>Enterprise Learning</strong>
//                 <small>Skills that create impact</small>
//               </div>
//             </div>

//             <div className="visual-caption">IDEAS INTO IMPACT</div>
//           </div>

//           <a href="#about" className="scroll-indicator">
//             <ArrowDown size={16} /> SCROLL TO EXPLORE
//           </a>
//         </section>

//         {/* EXPERIENCE */}
//         <section className="stats-strip">
//           <div className="stats-inner">
//             <div className="stats-intro">
//               <span className="section-kicker">EXPERIENCE THAT MATTERS</span>
//               <h2>Knowledge. Experience. Impact.</h2>
//             </div>

//             <div className="stat">
//               <strong>15<span>+</span></strong>
//               <small>Years of Experience</small>
//             </div>

//             <div className="stat">
//               <strong>100<span>+</span></strong>
//               <small>Training Programmes</small>
//             </div>

//             <div className="stat">
//               <strong>1,500<span>+</span></strong>
//               <small>Professionals Trained</small>
//             </div>
//           </div>
//         </section>

//         {/* ABOUT */}
//         <section className="about-section section-container" id="about">
//           <div className="about-visual">
//             <div className="about-glow" />

//             <div className="about-experience-card">
//               <span className="section-kicker">OUR APPROACH</span>
//               <div className="about-big-number">
//                 15<span>+</span>
//               </div>
//               <h3>Years of technology experience</h3>
//               <p>
//                 Combining practical engineering experience with a passion
//                 for technology learning and enablement.
//               </p>
//               <div className="about-card-line" />
//               <div className="about-card-footer">
//                 <BrainCircuit size={21} />
//                 <span>KNOWLEDGE THAT CREATES IMPACT</span>
//               </div>
//             </div>
//           </div>

//           <div className="about-content">
//             <span className="section-kicker">ABOUT IT GURU EXPERT</span>

//             <h2>
//               Experience meets
//               <br />
//               <span className="gradient-text">innovation.</span>
//             </h2>

//             <p>
//               IT Guru Expert is an independent technology training and
//               consulting business focused on helping organisations strengthen
//               their technology capabilities.
//             </p>

//             <p>
//               With extensive experience across enterprise technology,
//               software engineering and professional training, we bring
//               practical knowledge and a delivery-focused approach to
//               every engagement.
//             </p>

//             <div className="about-points">
//               <div>
//                 <ShieldCheck size={20} />
//                 <span>Practical, industry-oriented expertise</span>
//               </div>
//               <div>
//                 <Users size={20} />
//                 <span>Flexible engagement and resource support</span>
//               </div>
//               <div>
//                 <GraduationCap size={20} />
//                 <span>Learning focused on real-world outcomes</span>
//               </div>
//             </div>

//             <a href="#contact" className="text-link">
//               Let's discuss your requirements <ArrowUpRight size={17} />
//             </a>
//           </div>
//         </section>

//         {/* TRUST */}
//         <Trust />

//         {/* SERVICES */}
//         <section className="services-section section-container" id="services">
//           <div className="section-heading">
//             <div>
//               <span className="section-kicker">WHAT WE DO</span>
//               <h2>
//                 Technology solutions.
//                 <br />
//                 <span className="gradient-text">Business outcomes.</span>
//               </h2>
//             </div>
//             <p>
//               Bringing together technology knowledge, practical experience
//               and the right talent to help businesses move forward.
//             </p>
//           </div>

//           <div className="service-grid">
//             {services.map((service) => {
//               const Icon = service.icon;

//               return (
//                 <article className="service-card" key={service.number}>
//                   <div className="service-card-top">
//                     <div className="service-icon">
//                       <Icon size={25} />
//                     </div>
//                     <span>{service.number}</span>
//                   </div>

//                   <h3>{service.title}</h3>
//                   <p>{service.description}</p>

//                   <div className="service-tags">
//                     {service.tags.map((tag) => (
//                       <span key={tag}>{tag}</span>
//                     ))}
//                   </div>

//                   <a href="#contact" className="service-link">
//                     Discuss your requirement <ArrowUpRight size={17} />
//                   </a>
//                 </article>
//               );
//             })}
//           </div>
//         </section>

//         {/* TECHNOLOGY EXPERTISE */}
//         <section className="technology-section" id="technology">
//           <div className="section-container">
//             <div className="section-heading">
//               <div>
//                 <span className="section-kicker">
//                   OUR TECHNOLOGY LANDSCAPE
//                 </span>
//                 <h2>
//                   Expertise across
//                   <br />
//                   <span className="gradient-text">modern technologies.</span>
//                 </h2>
//               </div>

//               <p>
//                 Supporting technology learning, engineering discussions
//                 and project requirements across a range of established
//                 platforms and tools.
//               </p>
//             </div>

//             <div className="technology-grid">
//               {technologies.map((technology) => {
//                 const Icon = technology.icon;

//                 return (
//                   <a
//                     className="technology-card"
//                     key={technology.name}
//                     href="#contact"
//                     aria-label={`Enquire about ${technology.name}`}
//                     onClick={() =>
//                       handleTechnologyEnquiry(technology.name)
//                     }
//                     style={{
//                       color: 'inherit',
//                       textDecoration: 'none',
//                     }}
//                   >
//                     <div className="technology-icon">
//                       <Icon size={23} />
//                     </div>

//                     <div>
//                       <h3>{technology.name}</h3>
//                       <p>{technology.description}</p>
//                     </div>

//                     <ArrowUpRight
//                       className="technology-arrow"
//                       size={17}
//                     />
//                   </a>
//                 );
//               })}
//             </div>

//             <div className="technology-note">
//               <span className="status-dot" />
//               Technology coverage can be tailored to your organisation's
//               requirements and learning objectives.
//             </div>
//           </div>
//         </section>

//         {/* CORPORATE TRAINING */}
//         <Training />

//         {/* ENGAGEMENT */}
//         <Engagement />

//         {/* CONTACT */}
//         <Contact />
//       </main>

//       <footer className="footer">
//         <a href="#home" className="brand">
//           <span className="brand-icon">IT</span>
//           <span className="brand-name">
//             IT GURU <strong>EXPERT</strong>
//             <small>TECHNOLOGY • TRAINING • CONSULTING</small>
//           </span>
//         </a>

//         <span>
//           © {new Date().getFullYear()} IT Guru Expert. All rights reserved.
//         </span>
//         <a href="mailto:info@itguruexpert.com">
//           info@itguruexpert.com
//         </a>
//       </footer>
//     </>
//   );
// }

// export default App;



import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  GraduationCap,
  Layers3,
  Server,
  ShieldCheck,
  Users,
} from 'lucide-react';

import Navbar from './components/Navbar';
import './App.css';
import Engagement from './components/Engagement';
import Training from './components/Training';
import Trust from './components/Trust';
import Contact from './components/Contact';

const services = [
  {
    icon: GraduationCap,
    number: '01',
    title: 'Corporate Technology Training',
    description:
      'Practical, instructor-led learning programmes that help teams build real-world technology capabilities.',
    tags: ['Enterprise Training', 'Technical Upskilling'],
    interest: 'Corporate Training',
    message:
      'I am interested in Corporate Technology Training for my organisation. Please share further details about available programmes, delivery options, duration and commercials.',
  },
  {
    icon: Code2,
    number: '02',
    title: 'Technology Consulting',
    description:
      'Technical guidance and engineering expertise to help organisations build and modernise digital solutions.',
    tags: ['Architecture', '.NET & Web'],
    interest: 'Technology Consulting',
    message:
      'I would like to discuss a Technology Consulting requirement. Please share further details about your technical expertise, consulting services and engagement options.',
  },
  {
    icon: Users,
    number: '03',
    title: 'Resource Augmentation',
    description:
      'Connect with skilled technology professionals and flexible delivery resources for your business needs.',
    tags: ['Technical Resources', 'Delivery Support'],
    interest: 'Resource Augmentation',
    message:
      'I am interested in Resource Augmentation. Please share further details about available technical resources, skill sets and engagement models.',
  },
];

const technologies = [
  {
    icon: Code2,
    name: 'Programming & Backend',
    description: 'C#, .NET, Java, Python, Node.js',
  },
  {
    icon: Cloud,
    name: 'Cloud Platforms',
    description: 'Microsoft Azure, AWS',
  },
  {
    icon: Layers3,
    name: 'Frontend & Full Stack',
    description: 'React, Angular, TypeScript, JavaScript',
  },
  {
    icon: Database,
    name: 'Data & Databases',
    description: 'SQL Server, PostgreSQL, MySQL',
  },
  {
    icon: ShieldCheck,
    name: 'Software Testing',
    description: 'ISTQB, QA practices, test automation',
  },
  {
    icon: Server,
    name: 'DevOps & Architecture',
    description: 'Docker, Kubernetes, CI/CD, application design',
  },
];

function App() {
  const handleTechnologyEnquiry = (technologyName: string) => {
    window.dispatchEvent(
      new CustomEvent('itguruexpert:programme-enquiry', {
        detail: {
          interest: 'Technology Consulting',
          technology: technologyName,
          message: `I would like to discuss a requirement related to ${technologyName}. Please share further details about your consulting, technical expertise and engagement options.`,
        },
      }),
    );
  };

  // Service card enquiry handling.
  const handleServiceEnquiry = (
    serviceTitle: string,
    interest: string,
    message: string,
  ) => {
    window.dispatchEvent(
      new CustomEvent('itguruexpert:programme-enquiry', {
        detail: {
          type: 'service',
          service: serviceTitle,
          interest,
          message,
        },
      }),
    );
  };

  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section className="hero section-container" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot" />
              YOUR PARTNER IN TECHNOLOGY EXCELLENCE
            </div>

            <h1>
              Empowering
              <br />
              <span>People.</span> Enabling
              <br />
              <span className="gradient-text">Technology.</span>
            </h1>

            <p className="hero-description">
              We help organisations build technology capabilities through
              enterprise training, technology consulting and skilled
              resource solutions.
            </p>

            <div className="hero-actions">
              <a href="#services" className="primary-button">
                Explore Our Services <ArrowUpRight size={18} />
              </a>
              <a href="#about" className="secondary-button">
                Discover IT Guru Expert <ArrowRight size={18} />
              </a>
            </div>

            <div className="hero-trust">
              <span className="trust-line" />
              <span>
                Technology expertise backed by real-world experience
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="visual-core">
              <div className="core-icon">
                <BrainCircuit size={65} strokeWidth={1.1} />
              </div>
              <span>TECHNOLOGY</span>
              <strong>IN MOTION</strong>
            </div>

            <div className="floating-card floating-top">
              <Cloud size={21} />
              <div>
                <strong>Cloud & Digital</strong>
                <small>Modern technologies</small>
              </div>
            </div>

            <div className="floating-card floating-bottom">
              <Layers3 size={21} />
              <div>
                <strong>Enterprise Learning</strong>
                <small>Skills that create impact</small>
              </div>
            </div>

            <div className="visual-caption">IDEAS INTO IMPACT</div>
          </div>

          <a href="#about" className="scroll-indicator">
            <ArrowDown size={16} /> SCROLL TO EXPLORE
          </a>
        </section>

        {/* EXPERIENCE */}
        <section className="stats-strip">
          <div className="stats-inner">
            <div className="stats-intro">
              <span className="section-kicker">EXPERIENCE THAT MATTERS</span>
              <h2>Knowledge. Experience. Impact.</h2>
            </div>

            <div className="stat">
              <strong>15<span>+</span></strong>
              <small>Years of Experience</small>
            </div>

            <div className="stat">
              <strong>100<span>+</span></strong>
              <small>Training Programmes</small>
            </div>

            <div className="stat">
              <strong>1,500<span>+</span></strong>
              <small>Professionals Trained</small>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about-section section-container" id="about">
          <div className="about-visual">
            <div className="about-glow" />

            <div className="about-experience-card">
              <span className="section-kicker">OUR APPROACH</span>
              <div className="about-big-number">
                15<span>+</span>
              </div>
              <h3>Years of technology experience</h3>
              <p>
                Combining practical engineering experience with a passion
                for technology learning and enablement.
              </p>
              <div className="about-card-line" />
              <div className="about-card-footer">
                <BrainCircuit size={21} />
                <span>KNOWLEDGE THAT CREATES IMPACT</span>
              </div>
            </div>
          </div>

          <div className="about-content">
            <span className="section-kicker">ABOUT IT GURU EXPERT</span>

            <h2>
              Experience meets
              <br />
              <span className="gradient-text">innovation.</span>
            </h2>

            <p>
              IT Guru Expert is an independent technology training and
              consulting business focused on helping organisations strengthen
              their technology capabilities.
            </p>

            <p>
              With extensive experience across enterprise technology,
              software engineering and professional training, we bring
              practical knowledge and a delivery-focused approach to
              every engagement.
            </p>

            <div className="about-points">
              <div>
                <ShieldCheck size={20} />
                <span>Practical, industry-oriented expertise</span>
              </div>
              <div>
                <Users size={20} />
                <span>Flexible engagement and resource support</span>
              </div>
              <div>
                <GraduationCap size={20} />
                <span>Learning focused on real-world outcomes</span>
              </div>
            </div>

            <a href="#contact" className="text-link">
              Let's discuss your requirements <ArrowUpRight size={17} />
            </a>
          </div>
        </section>

        {/* TRUST */}
        <Trust />

        {/* SERVICES */}
        <section className="services-section section-container" id="services">
          <div className="section-heading">
            <div>
              <span className="section-kicker">WHAT WE DO</span>
              <h2>
                Technology solutions.
                <br />
                <span className="gradient-text">Business outcomes.</span>
              </h2>
            </div>
            <p>
              Bringing together technology knowledge, practical experience
              and the right talent to help businesses move forward.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article className="service-card" key={service.number}>
                  <div className="service-card-top">
                    <div className="service-icon">
                      <Icon size={25} />
                    </div>
                    <span>{service.number}</span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <div className="service-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="service-link"
                    onClick={() =>
                      handleServiceEnquiry(
                        service.title,
                        service.interest,
                        service.message,
                      )
                    }
                  >
                    Discuss your requirement <ArrowUpRight size={17} />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        {/* TECHNOLOGY EXPERTISE */}
        <section className="technology-section" id="technology">
          <div className="section-container">
            <div className="section-heading">
              <div>
                <span className="section-kicker">
                  OUR TECHNOLOGY LANDSCAPE
                </span>
                <h2>
                  Expertise across
                  <br />
                  <span className="gradient-text">modern technologies.</span>
                </h2>
              </div>

              <p>
                Supporting technology learning, engineering discussions
                and project requirements across a range of established
                platforms and tools.
              </p>
            </div>

            <div className="technology-grid">
              {technologies.map((technology) => {
                const Icon = technology.icon;

                return (
                  <a
                    className="technology-card"
                    key={technology.name}
                    href="#contact"
                    aria-label={`Enquire about ${technology.name}`}
                    onClick={() =>
                      handleTechnologyEnquiry(technology.name)
                    }
                    style={{
                      color: 'inherit',
                      textDecoration: 'none',
                    }}
                  >
                    <div className="technology-icon">
                      <Icon size={23} />
                    </div>

                    <div>
                      <h3>{technology.name}</h3>
                      <p>{technology.description}</p>
                    </div>

                    <ArrowUpRight
                      className="technology-arrow"
                      size={17}
                    />
                  </a>
                );
              })}
            </div>

            <div className="technology-note">
              <span className="status-dot" />
              Technology coverage can be tailored to your organisation's
              requirements and learning objectives.
            </div>
          </div>
        </section>

        {/* CORPORATE TRAINING */}
        <Training />

        {/* ENGAGEMENT */}
        <Engagement />

        {/* CONTACT */}
        <Contact />
      </main>

      <footer className="footer">
        <a href="#home" className="brand">
          <span className="brand-icon">IT</span>
          <span className="brand-name">
            IT GURU <strong>EXPERT</strong>
            <small>TECHNOLOGY • TRAINING • CONSULTING</small>
          </span>
        </a>

        <span>
          © {new Date().getFullYear()} IT Guru Expert. All rights reserved.
        </span>
        <a href="mailto:info@itguruexpert.com">
          info@itguruexpert.com
        </a>
      </footer>
    </>
  );
}

export default App;

