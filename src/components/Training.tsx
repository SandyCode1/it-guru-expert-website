
// import {
//   ArrowUpRight,
//   BrainCircuit,
//   Cloud,
//   Code2,
//   Database,
//   GraduationCap,
//   MonitorCheck,
//   ShieldCheck,
//   Users,
// } from 'lucide-react';


// const programmes = [
//   {
//     icon: Code2,
//     category: 'SOFTWARE ENGINEERING',
//     title: 'Programming & Full Stack Development',
//     description:
//       'Build practical software development skills across programming languages, backend frameworks and modern full-stack technologies.',
//     technologies: ['C#', '.NET', 'Java', 'Python', 'Node.js'],
//   },
//   {
//     icon: Cloud,
//     category: 'CLOUD TECHNOLOGIES',
//     title: 'Cloud Computing & Architecture',
//     description:
//       'Develop cloud skills through structured learning, practical exercises and architecture-focused sessions.',
//     technologies: ['Microsoft Azure', 'AWS', 'Cloud Fundamentals'],
//   },
//   {
//     icon: MonitorCheck,
//     category: 'MODERN WEB DEVELOPMENT',
//     title: 'Frontend & Modern Web Technologies',
//     description:
//       'Learn modern frontend development concepts and build responsive, component-driven web applications.',
//     technologies: ['React', 'Angular', 'TypeScript', 'JavaScript'],
//   },
//   {
//     icon: Database,
//     category: 'DATA & DATABASES',
//     title: 'Database Development & Data Technologies',
//     description:
//       'Strengthen database design, querying, data management and performance optimisation skills.',
//     technologies: ['SQL Server', 'PostgreSQL', 'MySQL', 'Database Design'],
//   },
//   {
//     icon: ShieldCheck,
//     category: 'QUALITY ENGINEERING',
//     title: 'Software Testing & Quality Assurance',
//     description:
//       'Develop software testing knowledge, testing techniques and practical quality assurance skills.',
//     technologies: ['ISTQB', 'Manual Testing', 'Test Automation'],
//   },
//   {
//     icon: BrainCircuit,
//     category: 'CUSTOM LEARNING',
//     title: 'AI & Custom Corporate Programmes',
//     description:
//       'Explore emerging technology topics and customised learning programmes aligned with your organisation’s technology stack and business goals.',
//     technologies: ['AI & Emerging Tech', 'Technical Workshops', 'Team Upskilling'],
//   },
// ];


// const learningBenefits = [
//   'Instructor-led corporate programmes',
//   'Customised learning paths',
//   'Practical, hands-on exercises',
//   'Flexible online and classroom delivery',
// ];

// export default function Training() {
//   return (
//     <section className="training-section" id="training">
//       <div className="section-container">
//         <div className="training-hero">
//           <div className="training-hero-content">
//             <span className="section-kicker">
//               CORPORATE LEARNING & DEVELOPMENT
//             </span>

//             <h2>
//               Build skills.
//               <br />
//               <span className="gradient-text">Transform capabilities.</span>
//             </h2>

//             <p>
//               Empower your teams with practical, instructor-led technology
//               learning designed around real-world engineering practices
//               and organisational objectives.
//             </p>

//             <a
//               className="primary-button"
//               href="mailto:info@itguruexpert.com?subject=Corporate%20Training%20Proposal%20Request"
//             >
//               Request a Corporate Training Proposal
//               <ArrowUpRight size={18} />
//             </a>
//           </div>

//           <div className="training-hero-visual">
//             <div className="training-visual-glow" />

//             <div className="training-visual-card">
//               <div className="training-visual-icon">
//                 <GraduationCap size={55} strokeWidth={1.2} />
//               </div>

//               <span>LEARN • APPLY • GROW</span>
//               <strong>TECHNOLOGY</strong>
//               <strong className="gradient-text">CAPABILITIES</strong>

//               <div className="training-visual-footer">
//                 <Users size={17} />
//                 <span>LEARNING THAT DRIVES BUSINESS IMPACT</span>
//               </div>
//             </div>

//             <div className="training-floating-label training-label-one">
//               <Code2 size={17} />
//               <span>Software Engineering</span>
//             </div>

//             <div className="training-floating-label training-label-two">
//               <Cloud size={17} />
//               <span>Cloud & AI Technologies</span>
//             </div>
//           </div>
//         </div>

//         <div className="training-benefits">
//           {learningBenefits.map((benefit) => (
//             <div key={benefit}>
//               <span>✓</span>
//               {benefit}
//             </div>
//           ))}
//         </div>

//         <div className="training-heading">
//           <div>
//             <span className="section-kicker">OUR LEARNING AREAS</span>
//             <h3>
//               Technology programmes
//               <br />
//               <span className="gradient-text">that move teams forward.</span>
//             </h3>
//           </div>

//           <p>
//             Choose focused technical training or discuss a customised
//             learning programme for your organisation.
//           </p>
//         </div>

//         <div className="training-grid">
//           {programmes.map((programme, index) => {
//             const Icon = programme.icon;

//             return (
//               <article className="training-card" key={programme.title}>
//                 <div className="training-card-top">
//                   <div className="training-card-icon">
//                     <Icon size={23} />
//                   </div>
//                   <span>0{index + 1}</span>
//                 </div>

//                 <span className="training-category">
//                   {programme.category}
//                 </span>

//                 <h4>{programme.title}</h4>
//                 <p>{programme.description}</p>

//                 <div className="training-tags">
//                   {programme.technologies.map((technology) => (
//                     <span key={technology}>{technology}</span>
//                   ))}
//                 </div>

//                 <a
//                   href={`mailto:info@itguruexpert.com?subject=${encodeURIComponent(
//                     `Training Enquiry - ${programme.title}`,
//                   )}`}
//                   className="training-card-link"
//                 >
//                   Enquire about programme
//                   <ArrowUpRight size={16} />
//                 </a>
//               </article>
//             );
//           })}
//         </div>

//         <div className="training-bottom-cta">
//           <div className="training-bottom-icon">
//             <GraduationCap size={28} />
//           </div>

//           <div>
//             <span className="section-kicker">HAVE A SPECIFIC REQUIREMENT?</span>
//             <h3>Let's design a learning programme for your team.</h3>
//             <p>
//               Share your technology stack, audience and learning objectives.
//               We'll discuss a suitable training approach.
//             </p>
//           </div>

//           <a
//             href="mailto:info@itguruexpert.com?subject=Corporate%20Training%20Proposal%20Request"
//             className="primary-button"
//           >
//             Request a Proposal <ArrowUpRight size={18} />
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }





// import {
//   ArrowUpRight,
//   BrainCircuit,
//   Cloud,
//   Code2,
//   Database,
//   GraduationCap,
//   MonitorCheck,
//   ShieldCheck,
//   Users,
// } from 'lucide-react';

// const programmes = [
//   {
//     icon: Code2,
//     category: 'SOFTWARE ENGINEERING',
//     title: 'Programming & Full Stack Development',
//     description:
//       'Build practical software development skills across programming languages, backend frameworks and modern full-stack technologies.',
//     technologies: ['C#', '.NET', 'Java', 'Python', 'Node.js'],
//   },
//   {
//     icon: Cloud,
//     category: 'CLOUD TECHNOLOGIES',
//     title: 'Cloud Computing & Architecture',
//     description:
//       'Develop cloud skills through structured learning, practical exercises and architecture-focused sessions.',
//     technologies: ['Microsoft Azure', 'AWS', 'Cloud Fundamentals'],
//   },
//   {
//     icon: MonitorCheck,
//     category: 'MODERN WEB DEVELOPMENT',
//     title: 'Frontend & Modern Web Technologies',
//     description:
//       'Learn modern frontend development concepts and build responsive, component-driven web applications.',
//     technologies: ['React', 'Angular', 'TypeScript', 'JavaScript'],
//   },
//   {
//     icon: Database,
//     category: 'DATA & DATABASES',
//     title: 'Database Development & Data Technologies',
//     description:
//       'Strengthen database design, querying, data management and performance optimisation skills.',
//     technologies: ['SQL Server', 'PostgreSQL', 'MySQL', 'Database Design'],
//   },
//   {
//     icon: ShieldCheck,
//     category: 'QUALITY ENGINEERING',
//     title: 'Software Testing & Quality Assurance',
//     description:
//       'Develop software testing knowledge, testing techniques and practical quality assurance skills.',
//     technologies: ['ISTQB', 'Manual Testing', 'Test Automation'],
//   },
//   {
//     icon: BrainCircuit,
//     category: 'CUSTOM LEARNING',
//     title: 'AI & Custom Corporate Programmes',
//     description:
//       'Explore emerging technology topics and customised learning programmes aligned with your organisation’s technology stack and business goals.',
//     technologies: ['AI & Emerging Tech', 'Technical Workshops', 'Team Upskilling'],
//   },
// ];

// const learningBenefits = [
//   'Instructor-led corporate programmes',
//   'Customised learning paths',
//   'Practical, hands-on exercises',
//   'Flexible online and classroom delivery',
// ];

// export default function Training() {
//   const handleProgrammeEnquiry = (programmeTitle: string) => {
//     window.dispatchEvent(
//       new CustomEvent('itguruexpert:programme-enquiry', {
//         detail: programmeTitle,
//       }),
//     );
//   };

//   return (
//     <section className="training-section" id="training">
//       <div className="section-container">
//         <div className="training-hero">
//           <div className="training-hero-content">
//             <span className="section-kicker">
//               CORPORATE LEARNING & DEVELOPMENT
//             </span>

//             <h2>
//               Build skills.
//               <br />
//               <span className="gradient-text">Transform capabilities.</span>
//             </h2>

//             <p>
//               Empower your teams with practical, instructor-led technology
//               learning designed around real-world engineering practices
//               and organisational objectives.
//             </p>

//             <a
//               className="primary-button"
//               href="mailto:info@itguruexpert.com?subject=Corporate%20Training%20Proposal%20Request"
//             >
//               Request a Corporate Training Proposal
//               <ArrowUpRight size={18} />
//             </a>
//           </div>

//           <div className="training-hero-visual">
//             <div className="training-visual-glow" />

//             <div className="training-visual-card">
//               <div className="training-visual-icon">
//                 <GraduationCap size={55} strokeWidth={1.2} />
//               </div>

//               <span>LEARN • APPLY • GROW</span>
//               <strong>TECHNOLOGY</strong>
//               <strong className="gradient-text">CAPABILITIES</strong>

//               <div className="training-visual-footer">
//                 <Users size={17} />
//                 <span>LEARNING THAT DRIVES BUSINESS IMPACT</span>
//               </div>
//             </div>

//             <div className="training-floating-label training-label-one">
//               <Code2 size={17} />
//               <span>Software Engineering</span>
//             </div>

//             <div className="training-floating-label training-label-two">
//               <Cloud size={17} />
//               <span>Cloud & AI Technologies</span>
//             </div>
//           </div>
//         </div>

//         <div className="training-benefits">
//           {learningBenefits.map((benefit) => (
//             <div key={benefit}>
//               <span>✓</span>
//               {benefit}
//             </div>
//           ))}
//         </div>

//         <div className="training-heading">
//           <div>
//             <span className="section-kicker">OUR LEARNING AREAS</span>
//             <h3>
//               Technology programmes
//               <br />
//               <span className="gradient-text">that move teams forward.</span>
//             </h3>
//           </div>

//           <p>
//             Choose focused technical training or discuss a customised
//             learning programme for your organisation.
//           </p>
//         </div>

//         <div className="training-grid">
//           {programmes.map((programme, index) => {
//             const Icon = programme.icon;

//             return (
//               <article className="training-card" key={programme.title}>
//                 <div className="training-card-top">
//                   <div className="training-card-icon">
//                     <Icon size={23} />
//                   </div>
//                   <span>0{index + 1}</span>
//                 </div>

//                 <span className="training-category">
//                   {programme.category}
//                 </span>

//                 <h4>{programme.title}</h4>
//                 <p>{programme.description}</p>

//                 <div className="training-tags">
//                   {programme.technologies.map((technology) => (
//                     <span key={technology}>{technology}</span>
//                   ))}
//                 </div>

//                 <a
//                   href="#contact"
//                   onClick={() => handleProgrammeEnquiry(programme.title)}
//                   className="training-card-link"
//                 >
//                   Enquire about programme
//                   <ArrowUpRight size={16} />
//                 </a>
//               </article>
//             );
//           })}
//         </div>

//         <div className="training-bottom-cta">
//           <div className="training-bottom-icon">
//             <GraduationCap size={28} />
//           </div>

//           <div>
//             <span className="section-kicker">HAVE A SPECIFIC REQUIREMENT?</span>
//             <h3>Let's design a learning programme for your team.</h3>
//             <p>
//               Share your technology stack, audience and learning objectives.
//               We'll discuss a suitable training approach.
//             </p>
//           </div>

//           <a
//             href="mailto:info@itguruexpert.com?subject=Corporate%20Training%20Proposal%20Request"
//             className="primary-button"
//           >
//             Request a Proposal <ArrowUpRight size={18} />
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }




import {
  ArrowUpRight,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  GraduationCap,
  MonitorCheck,
  ShieldCheck,
  Users,
} from 'lucide-react';

const programmes = [
  {
    icon: Code2,
    category: 'SOFTWARE ENGINEERING',
    title: 'Programming & Full Stack Development',
    description:
      'Build practical software development skills across programming languages, backend frameworks and modern full-stack technologies.',
    technologies: ['C#', '.NET', 'Java', 'Python', 'Node.js'],
  },
  {
    icon: Cloud,
    category: 'CLOUD TECHNOLOGIES',
    title: 'Cloud Computing & Architecture',
    description:
      'Develop cloud skills through structured learning, practical exercises and architecture-focused sessions.',
    technologies: ['Microsoft Azure', 'AWS', 'Cloud Fundamentals'],
  },
  {
    icon: MonitorCheck,
    category: 'MODERN WEB DEVELOPMENT',
    title: 'Frontend & Modern Web Technologies',
    description:
      'Learn modern frontend development concepts and build responsive, component-driven web applications.',
    technologies: ['React', 'Angular', 'TypeScript', 'JavaScript'],
  },
  {
    icon: Database,
    category: 'DATA & DATABASES',
    title: 'Database Development & Data Technologies',
    description:
      'Strengthen database design, querying, data management and performance optimisation skills.',
    technologies: ['SQL Server', 'PostgreSQL', 'MySQL', 'Database Design'],
  },
  {
    icon: ShieldCheck,
    category: 'QUALITY ENGINEERING',
    title: 'Software Testing & Quality Assurance',
    description:
      'Develop software testing knowledge, testing techniques and practical quality assurance skills.',
    technologies: ['ISTQB', 'Manual Testing', 'Test Automation'],
  },
  {
    icon: BrainCircuit,
    category: 'CUSTOM LEARNING',
    title: 'AI & Custom Corporate Programmes',
    description:
      'Explore emerging technology topics and customised learning programmes aligned with your organisation’s technology stack and business goals.',
    technologies: ['AI & Emerging Tech', 'Technical Workshops', 'Team Upskilling'],
  },
];

const learningBenefits = [
  'Instructor-led corporate programmes',
  'Customised learning paths',
  'Practical, hands-on exercises',
  'Flexible online and classroom delivery',
];

export default function Training() {
  const handleProgrammeEnquiry = (programmeTitle: string) => {
    window.dispatchEvent(
      new CustomEvent('itguruexpert:programme-enquiry', {
        detail: programmeTitle,
      }),
    );
  };

  return (
    <section className="training-section" id="training">
      <div className="section-container">
        <div className="training-hero">
          <div className="training-hero-content">
            <span className="section-kicker">
              CORPORATE LEARNING & DEVELOPMENT
            </span>

            <h2>
              Build skills.
              <br />
              <span className="gradient-text">Transform capabilities.</span>
            </h2>

            <p>
              Empower your teams with practical, instructor-led technology
              learning designed around real-world engineering practices
              and organisational objectives.
            </p>

            <a
              className="primary-button"
              href="#contact"
              onClick={() =>
                handleProgrammeEnquiry('Custom Corporate Training Programme')
              }
            >
              Request a Corporate Training Proposal
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="training-hero-visual">
            <div className="training-visual-glow" />

            <div className="training-visual-card">
              <div className="training-visual-icon">
                <GraduationCap size={55} strokeWidth={1.2} />
              </div>

              <span>LEARN • APPLY • GROW</span>
              <strong>TECHNOLOGY</strong>
              <strong className="gradient-text">CAPABILITIES</strong>

              <div className="training-visual-footer">
                <Users size={17} />
                <span>LEARNING THAT DRIVES BUSINESS IMPACT</span>
              </div>
            </div>

            <div className="training-floating-label training-label-one">
              <Code2 size={17} />
              <span>Software Engineering</span>
            </div>

            <div className="training-floating-label training-label-two">
              <Cloud size={17} />
              <span>Cloud & AI Technologies</span>
            </div>
          </div>
        </div>

        <div className="training-benefits">
          {learningBenefits.map((benefit) => (
            <div key={benefit}>
              <span>✓</span>
              {benefit}
            </div>
          ))}
        </div>

        <div className="training-heading">
          <div>
            <span className="section-kicker">OUR LEARNING AREAS</span>
            <h3>
              Technology programmes
              <br />
              <span className="gradient-text">that move teams forward.</span>
            </h3>
          </div>

          <p>
            Choose focused technical training or discuss a customised
            learning programme for your organisation.
          </p>
        </div>

        <div className="training-grid">
          {programmes.map((programme, index) => {
            const Icon = programme.icon;

            return (
              <article className="training-card" key={programme.title}>
                <div className="training-card-top">
                  <div className="training-card-icon">
                    <Icon size={23} />
                  </div>
                  <span>0{index + 1}</span>
                </div>

                <span className="training-category">
                  {programme.category}
                </span>

                <h4>{programme.title}</h4>
                <p>{programme.description}</p>

                <div className="training-tags">
                  {programme.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <a
                  href="#contact"
                  onClick={() => handleProgrammeEnquiry(programme.title)}
                  className="training-card-link"
                >
                  Enquire about programme
                  <ArrowUpRight size={16} />
                </a>
              </article>
            );
          })}
        </div>

        <div className="training-bottom-cta">
          <div className="training-bottom-icon">
            <GraduationCap size={28} />
          </div>

          <div>
            <span className="section-kicker">HAVE A SPECIFIC REQUIREMENT?</span>
            <h3>Let's design a learning programme for your team.</h3>
            <p>
              Share your technology stack, audience and learning objectives.
              We'll discuss a suitable training approach.
            </p>
          </div>

          <a
            href="#contact"
            onClick={() =>
              handleProgrammeEnquiry('Custom Corporate Training Programme')
            }
            className="primary-button"
          >
            Request a Proposal <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
