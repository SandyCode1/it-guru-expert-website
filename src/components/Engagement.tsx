
// import {
//   ArrowRight,
//   ArrowUpRight,
//   BriefcaseBusiness,
//   GraduationCap,
//   Handshake,
//   Layers3,
//   MessageSquareText,
//   Search,
//   Users,
//   Workflow,
// } from 'lucide-react';

// const engagementModels = [
//   {
//     number: '01',
//     icon: GraduationCap,
//     title: 'Corporate Training',
//     description:
//       'Structured instructor-led programmes designed around your teams, technology stack and learning objectives.',
//     examples: ['Dedicated training batches', 'Custom learning programmes', 'Technical workshops'],
//   },
//   {
//     number: '02',
//     icon: BriefcaseBusiness,
//     title: 'Technology Consulting',
//     description:
//       'Focused technical expertise for architecture discussions, technology decisions and application engineering challenges.',
//     examples: ['Technical consultation', 'Architecture guidance', 'Engineering support'],
//   },
//   {
//     number: '03',
//     icon: Users,
//     title: 'Resource Augmentation',
//     description:
//       'Flexible access to technology professionals for specific skills, project needs and delivery support.',
//     examples: ['Individual specialists', 'Project-based resources', 'Team extension'],
//   },
//   {
//     number: '04',
//     icon: Layers3,
//     title: 'Project-Based Engagement',
//     description:
//       'Clearly scoped technology assignments with agreed deliverables, timelines and engagement expectations.',
//     examples: ['Defined assignments', 'Technical implementation', 'Ongoing support'],
//   },
// ];

// const engagementSteps = [
//   {
//     icon: MessageSquareText,
//     title: 'Understand',
//     description: 'We discuss your business goals, challenges and expectations.',
//   },
//   {
//     icon: Search,
//     title: 'Plan',
//     description: 'We identify the right approach, skills, scope and delivery model.',
//   },
//   {
//     icon: Handshake,
//     title: 'Engage',
//     description: 'We agree on responsibilities, timelines and commercial terms.',
//   },
//   {
//     icon: Workflow,
//     title: 'Deliver',
//     description: 'We work towards the agreed outcomes and maintain communication.',
//   },
// ];

// export default function Engagement() {
//   return (
//     <section className="engagement-section" id="engagement">
//       <div className="section-container">
//         <div className="section-heading">
//           <div>
//             <span className="section-kicker">WAYS TO WORK WITH US</span>
//             <h2>
//               Flexible engagement.
//               <br />
//               <span className="gradient-text">Meaningful outcomes.</span>
//             </h2>
//           </div>

//           <p>
//             Different organisations have different needs. We offer
//             flexible engagement approaches that can be discussed and
//             tailored to the scope of each requirement.
//           </p>
//         </div>

//         <div className="engagement-grid">
//           {engagementModels.map((model) => {
//             const Icon = model.icon;

//             return (
//               <article className="engagement-card" key={model.number}>
//                 <div className="engagement-card-header">
//                   <div className="engagement-icon">
//                     <Icon size={24} />
//                   </div>
//                   <span>{model.number}</span>
//                 </div>

//                 <h3>{model.title}</h3>
//                 <p>{model.description}</p>

//                 <ul>
//                   {model.examples.map((example) => (
//                     <li key={example}>
//                       <span className="engagement-check">✓</span>
//                       {example}
//                     </li>
//                   ))}
//                 </ul>

//                 <a href="#contact" className="engagement-link">
//                   Discuss this model <ArrowUpRight size={16} />
//                 </a>
//               </article>
//             );
//           })}
//         </div>

//         <div className="engagement-process">
//           <div className="process-heading">
//             <span className="section-kicker">A SIMPLE WAY FORWARD</span>
//             <h3>From conversation to collaboration.</h3>
//             <p>
//               A straightforward process designed to understand your
//               requirement before proposing the right engagement.
//             </p>
//           </div>

//           <div className="process-grid">
//             {engagementSteps.map((step, index) => {
//               const Icon = step.icon;

//               return (
//                 <div className="process-step" key={step.title}>
//                   <div className="process-step-top">
//                     <div className="process-icon">
//                       <Icon size={21} />
//                     </div>
//                     <span>STEP 0{index + 1}</span>
//                   </div>

//                   <h4>{step.title}</h4>
//                   <p>{step.description}</p>

//                   {index !== engagementSteps.length - 1 && (
//                     <ArrowRight className="process-arrow" size={18} />
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }




import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  Handshake,
  Layers3,
  MessageSquareText,
  Search,
  Users,
  Workflow,
} from 'lucide-react';

const engagementModels = [
  {
    number: '01',
    icon: GraduationCap,
    title: 'Corporate Training',
    interest: 'Corporate Training',
    description:
      'Structured instructor-led programmes designed around your teams, technology stack and learning objectives.',
    examples: [
      'Dedicated training batches',
      'Custom learning programmes',
      'Technical workshops',
    ],
    message:
      'I am interested in Corporate Training. Please share further details about suitable training programmes, delivery options, duration and commercials.',
  },
  {
    number: '02',
    icon: BriefcaseBusiness,
    title: 'Technology Consulting',
    interest: 'Technology Consulting',
    description:
      'Focused technical expertise for architecture discussions, technology decisions and application engineering challenges.',
    examples: [
      'Technical consultation',
      'Architecture guidance',
      'Engineering support',
    ],
    message:
      'I would like to discuss a Technology Consulting engagement. Please share further details about your consulting expertise and engagement options.',
  },
  {
    number: '03',
    icon: Users,
    title: 'Resource Augmentation',
    interest: 'Resource Augmentation',
    description:
      'Flexible access to technology professionals for specific skills, project needs and delivery support.',
    examples: [
      'Individual specialists',
      'Project-based resources',
      'Team extension',
    ],
    message:
      'I am interested in Resource Augmentation. Please share further details about available technical resources, skill sets and engagement models.',
  },
  {
    number: '04',
    icon: Layers3,
    title: 'Project-Based Engagement',
    interest: 'Project-Based Engagement',
    description:
      'Clearly scoped technology assignments with agreed deliverables, timelines and engagement expectations.',
    examples: [
      'Defined assignments',
      'Technical implementation',
      'Ongoing support',
    ],
    message:
      'I am interested in a Project-Based Engagement. Please share further details about how we can discuss the project scope, requirements, expected deliverables, timelines and engagement commercials.',
  },
];

const engagementSteps = [
  {
    icon: MessageSquareText,
    title: 'Understand',
    description: 'We discuss your business goals, challenges and expectations.',
  },
  {
    icon: Search,
    title: 'Plan',
    description: 'We identify the right approach, skills, scope and delivery model.',
  },
  {
    icon: Handshake,
    title: 'Engage',
    description: 'We agree on responsibilities, timelines and commercial terms.',
  },
  {
    icon: Workflow,
    title: 'Deliver',
    description: 'We work towards the agreed outcomes and maintain communication.',
  },
];

export default function Engagement() {
  const handleEngagementEnquiry = (
    engagementTitle: string,
    interest: string,
    message: string,
  ) => {
    window.dispatchEvent(
      new CustomEvent('itguruexpert:programme-enquiry', {
        detail: {
          type: 'engagement',
          engagement: engagementTitle,
          interest,
          message,
        },
      }),
    );
  };

  return (
    <section className="engagement-section" id="engagement">
      <div className="section-container">
        <div className="section-heading">
          <div>
            <span className="section-kicker">WAYS TO WORK WITH US</span>
            <h2>
              Flexible engagement.
              <br />
              <span className="gradient-text">Meaningful outcomes.</span>
            </h2>
          </div>

          <p>
            Different organisations have different needs. We offer
            flexible engagement approaches that can be discussed and
            tailored to the scope of each requirement.
          </p>
        </div>

        <div className="engagement-grid">
          {engagementModels.map((model) => {
            const Icon = model.icon;

            return (
              <article className="engagement-card" key={model.number}>
                <div className="engagement-card-header">
                  <div className="engagement-icon">
                    <Icon size={24} />
                  </div>
                  <span>{model.number}</span>
                </div>

                <h3>{model.title}</h3>
                <p>{model.description}</p>

                <ul>
                  {model.examples.map((example) => (
                    <li key={example}>
                      <span className="engagement-check">✓</span>
                      {example}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="engagement-link"
                  onClick={() =>
                    handleEngagementEnquiry(
                      model.title,
                      model.interest,
                      model.message,
                    )
                  }
                >
                  Discuss this model <ArrowUpRight size={16} />
                </a>
              </article>
            );
          })}
        </div>

        <div className="engagement-process">
          <div className="process-heading">
            <span className="section-kicker">A SIMPLE WAY FORWARD</span>
            <h3>From conversation to collaboration.</h3>
            <p>
              A straightforward process designed to understand your
              requirement before proposing the right engagement.
            </p>
          </div>

          <div className="process-grid">
            {engagementSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div className="process-step" key={step.title}>
                  <div className="process-step-top">
                    <div className="process-icon">
                      <Icon size={21} />
                    </div>
                    <span>STEP 0{index + 1}</span>
                  </div>

                  <h4>{step.title}</h4>
                  <p>{step.description}</p>

                  {index !== engagementSteps.length - 1 && (
                    <ArrowRight className="process-arrow" size={18} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
