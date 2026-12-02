
// import { useState, type ChangeEvent } from 'react';
// import {
//   ArrowUpRight,
//   BriefcaseBusiness,
//   CheckCircle2,
//   GraduationCap,
//   Mail,
//   MessageSquare,
//   Network,
//   Send,
// } from 'lucide-react';

// const enquiryTypes = [
//   'Corporate Training',
//   'Technology Consulting',
//   'Resource Augmentation',
//   'International / Remote Engagement',
// ];

// function Contact() {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     company: '',
//     interest: '',
//     message: '',
//   });

//   const handleChange = (
//     event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = event.target;

//     setFormData((previous) => ({
//       ...previous,
//       [name]: value,
//     }));
//   };

// //  const handleSubmit = (event: SubmitEvent) => {
// //   event.preventDefault();

// //     const subject = `Website Enquiry - ${formData.interest}`;

// //     const body = [
// //       'Hello IT Guru Expert,',
// //       '',
// //       'I would like to discuss the following requirement.',
// //       '',
// //       `Name: ${formData.name}`,
// //       `Business Email: ${formData.email}`,
// //       `Company / Organisation: ${formData.company || 'Not provided'}`,
// //       `Area of Interest: ${formData.interest}`,
// //       '',
// //       'Requirement Details:',
// //       formData.message,
// //       '',
// //       'Regards,',
// //       formData.name,
// //     ].join('\n');

// //     const mailtoLink =
// //       `mailto:info@itguruexpert.com?subject=${encodeURIComponent(subject)}` +
// //       `&body=${encodeURIComponent(body)}`;

// //     window.location.href = mailtoLink;
// //   };


// const handleSubmit = (event: Parameters<
//   NonNullable<React.ComponentProps<'form'>['onSubmit']>
// >[0]) => {
//   event.preventDefault();

//   const subject = `Website Enquiry - ${formData.interest}`;

//   const body = [
//     'Hello IT Guru Expert,',
//     '',
//     'I would like to discuss the following requirement.',
//     '',
//     `Name: ${formData.name}`,
//     `Business Email: ${formData.email}`,
//     `Company / Organisation: ${formData.company || 'Not provided'}`,
//     `Area of Interest: ${formData.interest}`,
//     '',
//     'Requirement Details:',
//     formData.message,
//     '',
//     'Regards,',
//     formData.name,
//   ].join('\n');

//   const mailtoLink =
//     `mailto:info@itguruexpert.com?subject=${encodeURIComponent(subject)}` +
//     `&body=${encodeURIComponent(body)}`;

//   window.location.href = mailtoLink;
// };

//   return (
//     <section className="contact-section" id="contact">
//       <div className="section-container">
//         <div className="contact-heading">
//           <span className="section-kicker">LET'S START A CONVERSATION</span>

//           <h2>
//             Let's turn your technology goals
//             <br />
//             into <span className="gradient-text">reality.</span>
//           </h2>

//           <p>
//             Whether you are looking to upskill your team, strengthen your
//             technology capabilities or find the right technical resources,
//             let's explore how we can work together.
//           </p>
//         </div>

//         <div className="contact-layout">
//           <div className="contact-information">
//             <span className="contact-side-label">HOW CAN WE HELP?</span>

//             <h3>
//               The right conversation
//               <br />
//               starts here.
//             </h3>

//             <p>
//               Tell us a little about your requirement. We'll take it forward
//               with a focused and practical approach.
//             </p>

//             <div className="contact-options">
//               <div className="contact-option">
//                 <div className="contact-option-icon">
//                   <GraduationCap size={21} />
//                 </div>
//                 <div>
//                   <strong>Corporate Training</strong>
//                   <span>Upskill teams with practical learning</span>
//                 </div>
//               </div>

//               <div className="contact-option">
//                 <div className="contact-option-icon">
//                   <BriefcaseBusiness size={21} />
//                 </div>
//                 <div>
//                   <strong>Technology Consulting</strong>
//                   <span>Get guidance for technology initiatives</span>
//                 </div>
//               </div>

//               <div className="contact-option">
//                 <div className="contact-option-icon">
//                   <Network size={21} />
//                 </div>
//                 <div>
//                   <strong>Resource Augmentation</strong>
//                   <span>Explore flexible technical resources</span>
//                 </div>
//               </div>
//             </div>

//             <div className="contact-email-card">
//               <div className="contact-email-icon">
//                 <Mail size={20} />
//               </div>
//               <div>
//                 <span>EMAIL US DIRECTLY</span>
//                 <a href="mailto:info@itguruexpert.com">
//                   info@itguruexpert.com
//                   <ArrowUpRight size={15} />
//                 </a>
//               </div>
//             </div>
//           </div>

//           <div className="contact-form-card">
//             <div className="contact-form-heading">
//               <div>
//                 <span className="section-kicker">YOUR REQUIREMENT</span>
//                 <h3>Tell us what you have in mind.</h3>
//               </div>
//               <div className="contact-form-icon">
//                 <MessageSquare size={23} />
//               </div>
//             </div>

//             <form onSubmit={handleSubmit} className="contact-form">
//               <div className="contact-field-row">
//                 <label className="contact-field">
//                   <span>Full Name *</span>
//                   <input
//                     type="text"
//                     name="name"
//                     placeholder="Your name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     required
//                   />
//                 </label>

//                 <label className="contact-field">
//                   <span>Business Email *</span>
//                   <input
//                     type="email"
//                     name="email"
//                     placeholder="you@company.com"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                   />
//                 </label>
//               </div>

//               <label className="contact-field">
//                 <span>Company / Organisation</span>
//                 <input
//                   type="text"
//                   name="company"
//                   placeholder="Your organisation"
//                   value={formData.company}
//                   onChange={handleChange}
//                 />
//               </label>

//               <label className="contact-field">
//                 <span>Area of Interest *</span>
//                 <select
//                   name="interest"
//                   value={formData.interest}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">Select an area</option>
//                   {enquiryTypes.map((type) => (
//                     <option value={type} key={type}>
//                       {type}
//                     </option>
//                   ))}
//                 </select>
//               </label>

//               <label className="contact-field">
//                 <span>Briefly describe your requirement *</span>
//                 <textarea
//                   name="message"
//                   placeholder="Tell us about your goals, requirements or challenges..."
//                   rows={5}
//                   value={formData.message}
//                   onChange={handleChange}
//                   required
//                 />
//               </label>

//               <button type="submit" className="contact-submit">
//                 Prepare Enquiry Email
//                 <Send size={17} />
//               </button>

//               <div className="contact-form-note">
//                 <CheckCircle2 size={15} />
//                 Your email application will open with your enquiry details.
//               </div>
//             </form>
//           </div>
//         </div>

//         <div className="contact-bottom-line">
//           <span>IT GURU EXPERT</span>
//           <span>Empowering People. Enabling Technology.</span>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Contact;




// import { useState, type ChangeEvent, type ComponentProps } from 'react';
// import {
//   ArrowUpRight,
//   BriefcaseBusiness,
//   CheckCircle2,
//   GraduationCap,
//   Mail,
//   MessageSquare,
//   Network,
//   Send,
// } from 'lucide-react';

// const enquiryTypes = [
//   'Corporate Training',
//   'Technology Consulting',
//   'Resource Augmentation',
//   'International / Remote Engagement',
// ];

// type FormSubmitEvent = Parameters<
//   NonNullable<ComponentProps<'form'>['onSubmit']>
// >[0];

// function Contact() {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     company: '',
//     interest: '',
//     message: '',
//   });

//   const [submissionStatus, setSubmissionStatus] = useState<
//     'idle' | 'sending' | 'success' | 'error'
//   >('idle');

//   const handleChange = (
//     event: ChangeEvent<
//       HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
//     >
//   ) => {
//     const { name, value } = event.target;

//     setFormData((previous) => ({
//       ...previous,
//       [name]: value,
//     }));

//     setSubmissionStatus('idle');
//   };

//   const handleSubmit = async (event: FormSubmitEvent) => {
//     event.preventDefault();
//     setSubmissionStatus('sending');

//     const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

//     if (!accessKey) {
//       setSubmissionStatus('error');
//       return;
//     }

//     try {
//       const response = await fetch('https://api.web3forms.com/submit', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//         },
//         body: JSON.stringify({
//           access_key: accessKey,
//           subject: `New Website Enquiry - ${formData.interest}`,
//           from_name: 'IT Guru Expert Website',
//           name: formData.name,
//           email: formData.email,
//           replyto: formData.email,
//           company: formData.company || 'Not provided',
//           interest: formData.interest,
//           message: formData.message,
//         }),
//       });

//       const result = await response.json();

//       if (response.ok && result.success) {
//         setSubmissionStatus('success');

//         setFormData({
//           name: '',
//           email: '',
//           company: '',
//           interest: '',
//           message: '',
//         });
//       } else {
//         setSubmissionStatus('error');
//       }
//     } catch {
//       setSubmissionStatus('error');
//     }
//   };

//   return (
//     <section className="contact-section" id="contact">
//       <div className="section-container">
//         <div className="contact-heading">
//           <span className="section-kicker">LET'S START A CONVERSATION</span>
//           <h2>
//             Let's turn your technology goals
//             <br />
//             into <span className="gradient-text">reality.</span>
//           </h2>
//           <p>
//             Whether you are looking to upskill your team, strengthen your
//             technology capabilities or find the right technical resources,
//             let's explore how we can work together.
//           </p>
//         </div>

//         <div className="contact-layout">
//           <div className="contact-information">
//             <span className="contact-side-label">HOW CAN WE HELP?</span>
//             <h3>
//               The right conversation
//               <br />
//               starts here.
//             </h3>
//             <p>
//               Tell us a little about your requirement. We'll take it forward
//               with a focused and practical approach.
//             </p>

//             <div className="contact-options">
//               <div className="contact-option">
//                 <div className="contact-option-icon">
//                   <GraduationCap size={21} />
//                 </div>
//                 <div>
//                   <strong>Corporate Training</strong>
//                   <span>Upskill teams with practical learning</span>
//                 </div>
//               </div>

//               <div className="contact-option">
//                 <div className="contact-option-icon">
//                   <BriefcaseBusiness size={21} />
//                 </div>
//                 <div>
//                   <strong>Technology Consulting</strong>
//                   <span>Get guidance for technology initiatives</span>
//                 </div>
//               </div>

//               <div className="contact-option">
//                 <div className="contact-option-icon">
//                   <Network size={21} />
//                 </div>
//                 <div>
//                   <strong>Resource Augmentation</strong>
//                   <span>Explore flexible technical resources</span>
//                 </div>
//               </div>
//             </div>

//             <div className="contact-email-card">
//               <div className="contact-email-icon">
//                 <Mail size={20} />
//               </div>
//               <div>
//                 <span>EMAIL US DIRECTLY</span>
//                 <a href="mailto:info@itguruexpert.com">
//                   info@itguruexpert.com
//                   <ArrowUpRight size={15} />
//                 </a>
//               </div>
//             </div>
//           </div>

//           <div className="contact-form-card">
//             <div className="contact-form-heading">
//               <div>
//                 <span className="section-kicker">YOUR REQUIREMENT</span>
//                 <h3>Tell us what you have in mind.</h3>
//               </div>
//               <div className="contact-form-icon">
//                 <MessageSquare size={23} />
//               </div>
//             </div>

//             <form onSubmit={handleSubmit} className="contact-form">
//               {/* Spam protection honeypot */}
//               <input
//                 type="checkbox"
//                 name="botcheck"
//                 style={{ display: 'none' }}
//                 tabIndex={-1}
//               />

//               <div className="contact-field-row">
//                 <label className="contact-field">
//                   <span>Full Name *</span>
//                   <input
//                     type="text"
//                     name="name"
//                     placeholder="Your name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     required
//                   />
//                 </label>

//                 <label className="contact-field">
//                   <span>Business Email *</span>
//                   <input
//                     type="email"
//                     name="email"
//                     placeholder="you@company.com"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                   />
//                 </label>
//               </div>

//               <label className="contact-field">
//                 <span>Company / Organisation</span>
//                 <input
//                   type="text"
//                   name="company"
//                   placeholder="Your organisation"
//                   value={formData.company}
//                   onChange={handleChange}
//                 />
//               </label>

//               <label className="contact-field">
//                 <span>Area of Interest *</span>
//                 <select
//                   name="interest"
//                   value={formData.interest}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">Select an area</option>
//                   {enquiryTypes.map((type) => (
//                     <option value={type} key={type}>
//                       {type}
//                     </option>
//                   ))}
//                 </select>
//               </label>

//               <label className="contact-field">
//                 <span>Briefly describe your requirement *</span>
//                 <textarea
//                   name="message"
//                   placeholder="Tell us about your goals, requirements or challenges..."
//                   rows={5}
//                   value={formData.message}
//                   onChange={handleChange}
//                   required
//                 />
//               </label>

//               <button
//                 type="submit"
//                 className="contact-submit"
//                 disabled={submissionStatus === 'sending'}
//               >
//                 {submissionStatus === 'sending'
//                   ? 'Sending Enquiry...'
//                   : 'Submit Enquiry'}
//                 <Send size={17} />
//               </button>

//               {submissionStatus === 'success' && (
//                 <p className="contact-success" role="status">
//                   Thank you! Your enquiry has been submitted successfully.
//                   We'll be in touch soon.
//                 </p>
//               )}

//               {submissionStatus === 'error' && (
//                 <p className="contact-error" role="alert">
//                   We couldn't submit your enquiry. Please try again or email
//                   info@itguruexpert.com directly.
//                 </p>
//               )}

//               <div className="contact-form-note">
//                 <CheckCircle2 size={15} />
//                 Your details will be sent to our business inbox.
//               </div>
//             </form>
//           </div>
//         </div>

//         <div className="contact-bottom-line">
//           <span>IT GURU EXPERT</span>
//           <span>Empowering People. Enabling Technology.</span>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Contact;






// import {
//   useEffect,
//   useState,
//   type ChangeEvent,
//   type ComponentProps,
// } from 'react';
// import {
//   ArrowUpRight,
//   BriefcaseBusiness,
//   CheckCircle2,
//   GraduationCap,
//   Mail,
//   MessageSquare,
//   Network,
//   Send,
// } from 'lucide-react';

// const enquiryTypes = [
//   'Corporate Training',
//   'Technology Consulting',
//   'Resource Augmentation',
//   'International / Remote Engagement',
// ];

// type FormSubmitEvent = Parameters<
//   NonNullable<ComponentProps<'form'>['onSubmit']>
// >[0];

// const initialFormData = {
//   name: '',
//   email: '',
//   company: '',
//   interest: '',
//   message: '',
// };

// function Contact() {
//   const [formData, setFormData] = useState(initialFormData);

//   const [selectedProgramme, setSelectedProgramme] = useState('');

//   const [submissionStatus, setSubmissionStatus] = useState<
//     'idle' | 'sending' | 'success' | 'error'
//   >('idle');

//   // Listen for programme selections made in Training.tsx.
//   useEffect(() => {
//     const handleProgrammeSelection = (event: Event) => {
//       const customEvent = event as CustomEvent<string>;
//       const programmeTitle = customEvent.detail;

//       if (!programmeTitle) return;

//       setSelectedProgramme(programmeTitle);

//       setFormData((previous) => ({
//         ...previous,
//         interest: 'Corporate Training',
//         message: `I am interested in the "${programmeTitle}" programme. Please share further details, including the proposed training approach, duration and commercials.`,
//       }));

//       setSubmissionStatus('idle');
//     };

//     window.addEventListener(
//       'itguruexpert:programme-enquiry',
//       handleProgrammeSelection,
//     );

//     return () => {
//       window.removeEventListener(
//         'itguruexpert:programme-enquiry',
//         handleProgrammeSelection,
//       );
//     };
//   }, []);

//   const handleChange = (
//     event: ChangeEvent<
//       HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
//     >,
//   ) => {
//     const { name, value } = event.target;

//     setFormData((previous) => ({
//       ...previous,
//       [name]: value,
//     }));

//     setSubmissionStatus('idle');
//   };

//   const handleSubmit = async (event: FormSubmitEvent) => {
//     event.preventDefault();
//     setSubmissionStatus('sending');

//     const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

//     if (!accessKey) {
//       setSubmissionStatus('error');
//       return;
//     }

//     try {
//       const response = await fetch('https://api.web3forms.com/submit', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//         },
//         body: JSON.stringify({
//           access_key: accessKey,
//           subject: selectedProgramme
//             ? `Training Enquiry - ${selectedProgramme}`
//             : `New Website Enquiry - ${formData.interest}`,
//           from_name: 'IT Guru Expert Website',
//           name: formData.name,
//           email: formData.email,
//           replyto: formData.email,
//           company: formData.company || 'Not provided',
//           interest: formData.interest,
//           programme: selectedProgramme || 'Not specified',
//           message: formData.message,
//         }),
//       });

//       const result = await response.json();

//       if (response.ok && result.success) {
//         setSubmissionStatus('success');
//         setFormData(initialFormData);
//         setSelectedProgramme('');
//       } else {
//         setSubmissionStatus('error');
//       }
//     } catch {
//       setSubmissionStatus('error');
//     }
//   };

//   return (
//     <section className="contact-section" id="contact">
//       <div className="section-container">
//         <div className="contact-heading">
//           <span className="section-kicker">LET'S START A CONVERSATION</span>

//           <h2>
//             Let's turn your technology goals
//             <br />
//             into <span className="gradient-text">reality.</span>
//           </h2>

//           <p>
//             Whether you are looking to upskill your team, strengthen your
//             technology capabilities or find the right technical resources,
//             let's explore how we can work together.
//           </p>
//         </div>

//         <div className="contact-layout">
//           <div className="contact-information">
//             <span className="contact-side-label">HOW CAN WE HELP?</span>

//             <h3>
//               The right conversation
//               <br />
//               starts here.
//             </h3>

//             <p>
//               Tell us a little about your requirement. We'll take it forward
//               with a focused and practical approach.
//             </p>

//             <div className="contact-options">
//               <div className="contact-option">
//                 <div className="contact-option-icon">
//                   <GraduationCap size={21} />
//                 </div>
//                 <div>
//                   <strong>Corporate Training</strong>
//                   <span>Upskill teams with practical learning</span>
//                 </div>
//               </div>

//               <div className="contact-option">
//                 <div className="contact-option-icon">
//                   <BriefcaseBusiness size={21} />
//                 </div>
//                 <div>
//                   <strong>Technology Consulting</strong>
//                   <span>Get guidance for technology initiatives</span>
//                 </div>
//               </div>

//               <div className="contact-option">
//                 <div className="contact-option-icon">
//                   <Network size={21} />
//                 </div>
//                 <div>
//                   <strong>Resource Augmentation</strong>
//                   <span>Explore flexible technical resources</span>
//                 </div>
//               </div>
//             </div>

//             <div className="contact-email-card">
//               <div className="contact-email-icon">
//                 <Mail size={20} />
//               </div>
//               <div>
//                 <span>EMAIL US DIRECTLY</span>
//                 <a href="mailto:info@itguruexpert.com">
//                   info@itguruexpert.com
//                   <ArrowUpRight size={15} />
//                 </a>
//               </div>
//             </div>
//           </div>

//           <div className="contact-form-card">
//             <div className="contact-form-heading">
//               <div>
//                 <span className="section-kicker">YOUR REQUIREMENT</span>
//                 <h3>Tell us what you have in mind.</h3>
//               </div>
//               <div className="contact-form-icon">
//                 <MessageSquare size={23} />
//               </div>
//             </div>

//             <form onSubmit={handleSubmit} className="contact-form">
//               {/* Spam protection honeypot */}
//               <input
//                 type="checkbox"
//                 name="botcheck"
//                 style={{ display: 'none' }}
//                 tabIndex={-1}
//               />

//               <div className="contact-field-row">
//                 <label className="contact-field">
//                   <span>Full Name *</span>
//                   <input
//                     type="text"
//                     name="name"
//                     placeholder="Your name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     required
//                   />
//                 </label>

//                 <label className="contact-field">
//                   <span>Business Email *</span>
//                   <input
//                     type="email"
//                     name="email"
//                     placeholder="you@company.com"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                   />
//                 </label>
//               </div>

//               <label className="contact-field">
//                 <span>Company / Organisation</span>
//                 <input
//                   type="text"
//                   name="company"
//                   placeholder="Your organisation"
//                   value={formData.company}
//                   onChange={handleChange}
//                 />
//               </label>

//               <label className="contact-field">
//                 <span>Area of Interest *</span>
//                 <select
//                   name="interest"
//                   value={formData.interest}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">Select an area</option>
//                   {enquiryTypes.map((type) => (
//                     <option value={type} key={type}>
//                       {type}
//                     </option>
//                   ))}
//                 </select>
//               </label>

//               <label className="contact-field">
//                 <span>Briefly describe your requirement *</span>
//                 <textarea
//                   name="message"
//                   placeholder="Tell us about your goals, requirements or challenges..."
//                   rows={5}
//                   value={formData.message}
//                   onChange={handleChange}
//                   required
//                 />
//               </label>

//               <button
//                 type="submit"
//                 className="contact-submit"
//                 disabled={submissionStatus === 'sending'}
//               >
//                 {submissionStatus === 'sending'
//                   ? 'Sending Enquiry...'
//                   : 'Submit Enquiry'}
//                 <Send size={17} />
//               </button>

//               {submissionStatus === 'success' && (
//                 <p className="contact-success" role="status">
//                   Thank you! Your enquiry has been submitted successfully.
//                   We'll be in touch soon.
//                 </p>
//               )}

//               {submissionStatus === 'error' && (
//                 <p className="contact-error" role="alert">
//                   We couldn't submit your enquiry. Please try again or email
//                   info@itguruexpert.com directly.
//                 </p>
//               )}

//               <div className="contact-form-note">
//                 <CheckCircle2 size={15} />
//                 Your details will be sent to our business inbox.
//               </div>
//             </form>
//           </div>
//         </div>

//         <div className="contact-bottom-line">
//           <span>IT GURU EXPERT</span>
//           <span>Empowering People. Enabling Technology.</span>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Contact;




// import {
//   useEffect,
//   useState,
//   type ChangeEvent,
//   type ComponentProps,
// } from 'react';
// import {
//   ArrowUpRight,
//   BriefcaseBusiness,
//   CheckCircle2,
//   GraduationCap,
//   Mail,
//   MessageSquare,
//   Network,
//   Send,
// } from 'lucide-react';

// const enquiryTypes = [
//   'Corporate Training',
//   'Technology Consulting',
//   'Resource Augmentation',
//   'International / Remote Engagement',
// ];

// type FormSubmitEvent = Parameters<
//   NonNullable<ComponentProps<'form'>['onSubmit']>
// >[0];

// type TechnologyEnquiryDetail = {
//   interest: string;
//   technology: string;
//   message: string;
// };

// const initialFormData = {
//   name: '',
//   email: '',
//   company: '',
//   interest: '',
//   message: '',
// };

// function Contact() {
//   const [formData, setFormData] = useState(initialFormData);

//   const [selectedProgramme, setSelectedProgramme] = useState('');
//   const [selectedTechnology, setSelectedTechnology] = useState('');

//   const [submissionStatus, setSubmissionStatus] = useState<
//     'idle' | 'sending' | 'success' | 'error'
//   >('idle');

//   // Handles both Training and Technology enquiries.
//   useEffect(() => {
//     const handleEnquirySelection = (event: Event) => {
//       const customEvent = event as CustomEvent<
//         string | TechnologyEnquiryDetail
//       >;

//       const detail = customEvent.detail;

//       // Existing Training programme enquiry.
//       if (typeof detail === 'string') {
//         if (!detail) return;

//         setSelectedProgramme(detail);
//         setSelectedTechnology('');

//         setFormData((previous) => ({
//           ...previous,
//           interest: 'Corporate Training',
//           message: `I am interested in the "${detail}" programme. Please share further details, including the proposed training approach, duration and commercials.`,
//         }));

//         setSubmissionStatus('idle');
//         return;
//       }

//       // New Technology card enquiry.
//       if (detail && typeof detail === 'object') {
//         setSelectedProgramme('');
//         setSelectedTechnology(detail.technology);

//         setFormData((previous) => ({
//           ...previous,
//           interest: detail.interest,
//           message: detail.message,
//         }));

//         setSubmissionStatus('idle');
//       }
//     };

//     window.addEventListener(
//       'itguruexpert:programme-enquiry',
//       handleEnquirySelection,
//     );

//     return () => {
//       window.removeEventListener(
//         'itguruexpert:programme-enquiry',
//         handleEnquirySelection,
//       );
//     };
//   }, []);

//   const handleChange = (
//     event: ChangeEvent<
//       HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
//     >,
//   ) => {
//     const { name, value } = event.target;

//     setFormData((previous) => ({
//       ...previous,
//       [name]: value,
//     }));

//     setSubmissionStatus('idle');
//   };

//   const handleSubmit = async (event: FormSubmitEvent) => {
//     event.preventDefault();
//     setSubmissionStatus('sending');

//     const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

//     if (!accessKey) {
//       setSubmissionStatus('error');
//       return;
//     }

//     try {
//       const subject = selectedProgramme
//         ? `Training Enquiry - ${selectedProgramme}`
//         : selectedTechnology
//           ? `Technology Enquiry - ${selectedTechnology}`
//           : `New Website Enquiry - ${formData.interest}`;

//       const response = await fetch('https://api.web3forms.com/submit', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           Accept: 'application/json',
//         },
//         body: JSON.stringify({
//           access_key: accessKey,
//           subject,
//           from_name: 'IT Guru Expert Website',
//           name: formData.name,
//           email: formData.email,
//           replyto: formData.email,
//           company: formData.company || 'Not provided',
//           interest: formData.interest,
//           programme: selectedProgramme || 'Not specified',
//           technology: selectedTechnology || 'Not specified',
//           message: formData.message,
//         }),
//       });

//       const result = await response.json();

//       if (response.ok && result.success) {
//         setSubmissionStatus('success');
//         setFormData(initialFormData);
//         setSelectedProgramme('');
//         setSelectedTechnology('');
//       } else {
//         setSubmissionStatus('error');
//       }
//     } catch {
//       setSubmissionStatus('error');
//     }
//   };

//   return (
//     <section className="contact-section" id="contact">
//       <div className="section-container">
//         <div className="contact-heading">
//           <span className="section-kicker">LET'S START A CONVERSATION</span>

//           <h2>
//             Let's turn your technology goals
//             <br />
//             into <span className="gradient-text">reality.</span>
//           </h2>

//           <p>
//             Whether you are looking to upskill your team, strengthen your
//             technology capabilities or find the right technical resources,
//             let's explore how we can work together.
//           </p>
//         </div>

//         <div className="contact-layout">
//           <div className="contact-information">
//             <span className="contact-side-label">HOW CAN WE HELP?</span>

//             <h3>
//               The right conversation
//               <br />
//               starts here.
//             </h3>

//             <p>
//               Tell us a little about your requirement. We'll take it forward
//               with a focused and practical approach.
//             </p>

//             <div className="contact-options">
//               <div className="contact-option">
//                 <div className="contact-option-icon">
//                   <GraduationCap size={21} />
//                 </div>
//                 <div>
//                   <strong>Corporate Training</strong>
//                   <span>Upskill teams with practical learning</span>
//                 </div>
//               </div>

//               <div className="contact-option">
//                 <div className="contact-option-icon">
//                   <BriefcaseBusiness size={21} />
//                 </div>
//                 <div>
//                   <strong>Technology Consulting</strong>
//                   <span>Get guidance for technology initiatives</span>
//                 </div>
//               </div>

//               <div className="contact-option">
//                 <div className="contact-option-icon">
//                   <Network size={21} />
//                 </div>
//                 <div>
//                   <strong>Resource Augmentation</strong>
//                   <span>Explore flexible technical resources</span>
//                 </div>
//               </div>
//             </div>

//             <div className="contact-email-card">
//               <div className="contact-email-icon">
//                 <Mail size={20} />
//               </div>
//               <div>
//                 <span>EMAIL US DIRECTLY</span>
//                 <a href="mailto:info@itguruexpert.com">
//                   info@itguruexpert.com
//                   <ArrowUpRight size={15} />
//                 </a>
//               </div>
//             </div>
//           </div>

//           <div className="contact-form-card">
//             <div className="contact-form-heading">
//               <div>
//                 <span className="section-kicker">YOUR REQUIREMENT</span>
//                 <h3>Tell us what you have in mind.</h3>
//               </div>
//               <div className="contact-form-icon">
//                 <MessageSquare size={23} />
//               </div>
//             </div>

//             <form onSubmit={handleSubmit} className="contact-form">
//               {/* Spam protection honeypot */}
//               <input
//                 type="checkbox"
//                 name="botcheck"
//                 style={{ display: 'none' }}
//                 tabIndex={-1}
//               />

//               <div className="contact-field-row">
//                 <label className="contact-field">
//                   <span>Full Name *</span>
//                   <input
//                     type="text"
//                     name="name"
//                     placeholder="Your name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     required
//                   />
//                 </label>

//                 <label className="contact-field">
//                   <span>Business Email *</span>
//                   <input
//                     type="email"
//                     name="email"
//                     placeholder="you@company.com"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                   />
//                 </label>
//               </div>

//               <label className="contact-field">
//                 <span>Company / Organisation</span>
//                 <input
//                   type="text"
//                   name="company"
//                   placeholder="Your organisation"
//                   value={formData.company}
//                   onChange={handleChange}
//                 />
//               </label>

//               <label className="contact-field">
//                 <span>Area of Interest *</span>
//                 <select
//                   name="interest"
//                   value={formData.interest}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">Select an area</option>
//                   {enquiryTypes.map((type) => (
//                     <option value={type} key={type}>
//                       {type}
//                     </option>
//                   ))}
//                 </select>
//               </label>

//               <label className="contact-field">
//                 <span>Briefly describe your requirement *</span>
//                 <textarea
//                   name="message"
//                   placeholder="Tell us about your goals, requirements or challenges..."
//                   rows={5}
//                   value={formData.message}
//                   onChange={handleChange}
//                   required
//                 />
//               </label>

//               <button
//                 type="submit"
//                 className="contact-submit"
//                 disabled={submissionStatus === 'sending'}
//               >
//                 {submissionStatus === 'sending'
//                   ? 'Sending Enquiry...'
//                   : 'Submit Enquiry'}
//                 <Send size={17} />
//               </button>

//               {submissionStatus === 'success' && (
//                 <p className="contact-success" role="status">
//                   Thank you! Your enquiry has been submitted successfully.
//                   We'll be in touch soon.
//                 </p>
//               )}

//               {submissionStatus === 'error' && (
//                 <p className="contact-error" role="alert">
//                   We couldn't submit your enquiry. Please try again or email
//                   info@itguruexpert.com directly.
//                 </p>
//               )}

//               <div className="contact-form-note">
//                 <CheckCircle2 size={15} />
//                 Your details will be sent to our business inbox.
//               </div>
//             </form>
//           </div>
//         </div>

//         <div className="contact-bottom-line">
//           <span>IT GURU EXPERT</span>
//           <span>Empowering People. Enabling Technology.</span>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Contact;



import {
  useEffect,
  useState,
  type ChangeEvent,
  type ComponentProps,
} from 'react';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  GraduationCap,
  Mail,
  MessageSquare,
  Network,
  Send,
} from 'lucide-react';

const enquiryTypes = [
  'Corporate Training',
  'Technology Consulting',
  'Resource Augmentation',
  'Project-Based Engagement',
  'International / Remote Engagement',
];

type FormSubmitEvent = Parameters<
  NonNullable<ComponentProps<'form'>['onSubmit']>
>[0];

type TechnologyEnquiryDetail = {
  interest: string;
  technology: string;
  message: string;
};

type ServiceEnquiryDetail = {
  type: 'service';
  service: string;
  interest: string;
  message: string;
};

type EngagementEnquiryDetail = {
  type: 'engagement';
  engagement: string;
  interest: string;
  message: string;
};

const initialFormData = {
  name: '',
  email: '',
  company: '',
  interest: '',
  message: '',
};

function Contact() {
  const [formData, setFormData] = useState(initialFormData);

  const [selectedProgramme, setSelectedProgramme] = useState('');
  const [selectedTechnology, setSelectedTechnology] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [selectedEngagement, setSelectedEngagement] = useState('');

  const [submissionStatus, setSubmissionStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle');

  // Handles Training, Technology, Service and Engagement enquiries.
  useEffect(() => {
    const handleEnquirySelection = (event: Event) => {
      const customEvent = event as CustomEvent<
        | string
        | TechnologyEnquiryDetail
        | ServiceEnquiryDetail
        | EngagementEnquiryDetail
      >;

      const detail = customEvent.detail;

      // Training programme enquiry.
      if (typeof detail === 'string') {
        if (!detail) return;

        setSelectedProgramme(detail);
        setSelectedTechnology('');
        setSelectedService('');
        setSelectedEngagement('');

        setFormData((previous) => ({
          ...previous,
          interest: 'Corporate Training',
          message: `I am interested in the "${detail}" programme. Please share further details, including the proposed training approach, duration and commercials.`,
        }));

        setSubmissionStatus('idle');
        return;
      }

      if (!detail || typeof detail !== 'object') return;

      // Service card enquiry.
      if ('type' in detail && detail.type === 'service') {
        setSelectedProgramme('');
        setSelectedTechnology('');
        setSelectedService(detail.service);
        setSelectedEngagement('');

        setFormData((previous) => ({
          ...previous,
          interest: detail.interest,
          message: detail.message,
        }));

        setSubmissionStatus('idle');
        return;
      }

      // Engagement model enquiry.
      if ('type' in detail && detail.type === 'engagement') {
        setSelectedProgramme('');
        setSelectedTechnology('');
        setSelectedService('');
        setSelectedEngagement(detail.engagement);

        setFormData((previous) => ({
          ...previous,
          interest: detail.interest,
          message: detail.message,
        }));

        setSubmissionStatus('idle');
        return;
      }

      // Technology card enquiry.
      if ('technology' in detail) {
        setSelectedProgramme('');
        setSelectedTechnology(detail.technology);
        setSelectedService('');
        setSelectedEngagement('');

        setFormData((previous) => ({
          ...previous,
          interest: detail.interest,
          message: detail.message,
        }));

        setSubmissionStatus('idle');
      }
    };

    window.addEventListener(
      'itguruexpert:programme-enquiry',
      handleEnquirySelection,
    );

    return () => {
      window.removeEventListener(
        'itguruexpert:programme-enquiry',
        handleEnquirySelection,
      );
    };
  }, []);

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    // If the visitor manually changes the interest, clear card tracking.
    if (name === 'interest') {
      setSelectedProgramme('');
      setSelectedTechnology('');
      setSelectedService('');
      setSelectedEngagement('');
    }

    setSubmissionStatus('idle');
  };

  const handleSubmit = async (event: FormSubmitEvent) => {
    event.preventDefault();
    setSubmissionStatus('sending');

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setSubmissionStatus('error');
      return;
    }

    try {
      const subject = selectedProgramme
        ? `Training Enquiry - ${selectedProgramme}`
        : selectedTechnology
          ? `Technology Enquiry - ${selectedTechnology}`
          : selectedService
            ? `Service Enquiry - ${selectedService}`
            : selectedEngagement
              ? `Engagement Enquiry - ${selectedEngagement}`
              : `New Website Enquiry - ${formData.interest}`;

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject,
          from_name: 'IT Guru Expert Website',
          name: formData.name,
          email: formData.email,
          replyto: formData.email,
          company: formData.company || 'Not provided',
          interest: formData.interest,
          programme: selectedProgramme || 'Not specified',
          technology: selectedTechnology || 'Not specified',
          service: selectedService || 'Not specified',
          engagement: selectedEngagement || 'Not specified',
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmissionStatus('success');
        setFormData(initialFormData);
        setSelectedProgramme('');
        setSelectedTechnology('');
        setSelectedService('');
        setSelectedEngagement('');
      } else {
        setSubmissionStatus('error');
      }
    } catch {
      setSubmissionStatus('error');
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="section-container">
        <div className="contact-heading">
          <span className="section-kicker">LET'S START A CONVERSATION</span>

          <h2>
            Let's turn your technology goals
            <br />
            into <span className="gradient-text">reality.</span>
          </h2>

          <p>
            Whether you are looking to upskill your team, strengthen your
            technology capabilities or find the right technical resources,
            let's explore how we can work together.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-information">
            <span className="contact-side-label">HOW CAN WE HELP?</span>

            <h3>
              The right conversation
              <br />
              starts here.
            </h3>

            <p>
              Tell us a little about your requirement. We'll take it forward
              with a focused and practical approach.
            </p>

            <div className="contact-options">
              <div className="contact-option">
                <div className="contact-option-icon">
                  <GraduationCap size={21} />
                </div>
                <div>
                  <strong>Corporate Training</strong>
                  <span>Upskill teams with practical learning</span>
                </div>
              </div>

              <div className="contact-option">
                <div className="contact-option-icon">
                  <BriefcaseBusiness size={21} />
                </div>
                <div>
                  <strong>Technology Consulting</strong>
                  <span>Get guidance for technology initiatives</span>
                </div>
              </div>

              <div className="contact-option">
                <div className="contact-option-icon">
                  <Network size={21} />
                </div>
                <div>
                  <strong>Resource Augmentation</strong>
                  <span>Explore flexible technical resources</span>
                </div>
              </div>
            </div>

            <div className="contact-email-card">
              <div className="contact-email-icon">
                <Mail size={20} />
              </div>
              <div>
                <span>EMAIL US DIRECTLY</span>
                <a href="mailto:info@itguruexpert.com">
                  info@itguruexpert.com
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <div className="contact-form-heading">
              <div>
                <span className="section-kicker">YOUR REQUIREMENT</span>
                <h3>Tell us what you have in mind.</h3>
              </div>
              <div className="contact-form-icon">
                <MessageSquare size={23} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="contact-form">
              {/* Spam protection honeypot */}
              <input
                type="checkbox"
                name="botcheck"
                style={{ display: 'none' }}
                tabIndex={-1}
              />

              <div className="contact-field-row">
                <label className="contact-field">
                  <span>Full Name *</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label className="contact-field">
                  <span>Business Email *</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>

              <label className="contact-field">
                <span>Company / Organisation</span>
                <input
                  type="text"
                  name="company"
                  placeholder="Your organisation"
                  value={formData.company}
                  onChange={handleChange}
                />
              </label>

              <label className="contact-field">
                <span>Area of Interest *</span>
                <select
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select an area</option>
                  {enquiryTypes.map((type) => (
                    <option value={type} key={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="contact-field">
                <span>Briefly describe your requirement *</span>
                <textarea
                  name="message"
                  placeholder="Tell us about your goals, requirements or challenges..."
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </label>

              <button
                type="submit"
                className="contact-submit"
                disabled={submissionStatus === 'sending'}
              >
                {submissionStatus === 'sending'
                  ? 'Sending Enquiry...'
                  : 'Submit Enquiry'}
                <Send size={17} />
              </button>

              {submissionStatus === 'success' && (
                <p className="contact-success" role="status">
                  Thank you! Your enquiry has been submitted successfully.
                  We'll be in touch soon.
                </p>
              )}

              {submissionStatus === 'error' && (
                <p className="contact-error" role="alert">
                  We couldn't submit your enquiry. Please try again or email
                  info@itguruexpert.com directly.
                </p>
              )}

              <div className="contact-form-note">
                <CheckCircle2 size={15} />
                Your details will be sent to our business inbox.
              </div>
            </form>
          </div>
        </div>

        <div className="contact-bottom-line">
          <span>IT GURU EXPERT</span>
          <span>Empowering People. Enabling Technology.</span>
        </div>
      </div>
    </section>
  );
}

export default Contact;


