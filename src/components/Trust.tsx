
import {
  Award,
  BriefcaseBusiness,
  GraduationCap,
  Network,
  ShieldCheck,
  Users,
} from 'lucide-react';

const credibilityPoints = [
  {
    icon: Award,
    title: 'MCT Experience',
    description:
      'Microsoft Certified Trainer background, with professional training experience spanning 2012 onward.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Enterprise Exposure',
    description:
      'Professional experience across enterprise technology environments and projects involving complex business requirements.',
  },
  {
    icon: GraduationCap,
    title: 'Practical Learning',
    description:
      'A focus on real-world scenarios, hands-on exercises and skills that learners can apply at work.',
  },
  {
    icon: Network,
    title: 'Flexible Resource Network',
    description:
      'Access to a professional network of trainers and technology specialists to support different engagement needs.',
  },
];

const experienceAreas = [
  'Microsoft Technologies',
  'Enterprise .NET Solutions',
  'Cloud & Modernisation',
  'Corporate Learning',
  'Technical Mentoring',
  'Quality & Testing',
];

function Trust() {
  return (
    <section className="trust-section" id="why-us">
      <div className="section-container">

        <div className="trust-heading">
          <span className="section-kicker">
            EXPERIENCE THAT MAKES A DIFFERENCE
          </span>

          <h2>
            Technology knowledge.
            <br />
            <span className="gradient-text">
              Real-world perspective.
            </span>
          </h2>

          <p>
            IT Guru Expert brings together hands-on technology experience,
            structured learning and a flexible professional network to help
            organisations build skills and move forward with confidence.
          </p>
        </div>

        <div className="trust-grid">
          {credibilityPoints.map((point) => {
            const Icon = point.icon;

            return (
              <article className="trust-card" key={point.title}>
                <div className="trust-icon">
                  <Icon size={23} />
                </div>

                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </article>
            );
          })}
        </div>

        <div className="trust-proof">
          <div className="trust-proof-content">
            <span className="section-kicker">
              PROFESSIONAL EXPERIENCE
            </span>

            <h3>Built on experience. Focused on outcomes.</h3>

            <p>
              A technology and training practice shaped by years of working
              with software development, enterprise teams and professional
              learning programmes.
            </p>
          </div>

          <div className="trust-proof-stats">
            <div>
              <strong>15+</strong>
              <span>Years of experience</span>
            </div>

            <div>
              <strong>100+</strong>
              <span>Training programmes</span>
            </div>

            <div>
              <strong>1,500+</strong>
              <span>Professionals trained</span>
            </div>
          </div>
        </div>

        <div className="trust-expertise">
          <div className="trust-expertise-heading">
            <ShieldCheck size={20} />
            <h3>Areas of professional experience</h3>
          </div>

          <div className="trust-tags">
            {experienceAreas.map((area) => (
              <span key={area}>{area}</span>
            ))}
          </div>
        </div>

        <div className="trust-note">
          <Users size={18} />

          <p>
            Engagements are shaped around the requirement, with delivery
            supported by the appropriate expertise and professional resources.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Trust;
