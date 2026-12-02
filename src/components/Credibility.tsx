
import {
  Award,
  BadgeCheck,
  Building2,
  GraduationCap,
  Globe2,
  Users,
} from 'lucide-react';

const credentials = [
  {
    icon: GraduationCap,
    title: 'Microsoft Certified Trainer',
    detail: 'MCT experience since 2012',
  },
  {
    icon: Award,
    title: 'Technology Certifications',
    detail: 'Microsoft and AWS credentials',
  },
  {
    icon: Building2,
    title: 'Enterprise Experience',
    detail: 'Technology and corporate learning environments',
  },
  {
    icon: Globe2,
    title: 'International Exposure',
    detail: 'Professional experience across India and overseas',
  },
];

const experienceAreas = [
  '.NET & Application Engineering',
  'Enterprise Technical Training',
  'Cloud Technologies',
  'Software Architecture',
  'Database Technologies',
  'Technical Mentoring',
];

export default function Credibility() {
  return (
    <section className="credibility-section" id="credibility">
      <div className="section-container">
        <div className="credibility-heading">
          <div>
            <span className="section-kicker">THE EXPERIENCE BEHIND THE EXPERTISE</span>
            <h2>
              Built on experience.
              <br />
              <span className="gradient-text">Driven by knowledge.</span>
            </h2>
          </div>

          <p>
            IT Guru Expert brings together practical technology experience,
            professional training expertise and a network-oriented approach
            to supporting business requirements.
          </p>
        </div>

        <div className="credibility-layout">
          <div className="credential-panel">
            <div className="credential-panel-top">
              <div className="credential-emblem">
                <BadgeCheck size={29} />
              </div>
              <span>PROFESSIONAL CREDENTIAL</span>
            </div>

            <div className="credential-main">
              <span className="credential-label">MICROSOFT</span>
              <h3>Certified Trainer</h3>
              <p>
                Professional trainer experience since 2012, focused on
                helping technology professionals develop practical skills.
              </p>
            </div>

            <div className="credential-divider" />

            <div className="credential-footer">
              <GraduationCap size={20} />
              <span>LEARNING • TECHNOLOGY • PROFESSIONAL GROWTH</span>
            </div>
          </div>

          <div className="credential-details">
            <div className="credential-intro">
              <span className="section-kicker">PROFESSIONAL FOUNDATION</span>
              <h3>Experience that goes beyond theory.</h3>
              <p>
                A combination of enterprise technology exposure, software
                engineering knowledge and corporate training experience
                helps us understand both technical and business perspectives.
              </p>
            </div>

            <div className="credential-grid">
              {credentials.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="credential-item" key={item.title}>
                    <div className="credential-item-icon">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="experience-areas">
          <div className="experience-areas-heading">
            <div>
              <span className="section-kicker">AREAS OF EXPERIENCE</span>
              <h3>Knowledge across the technology lifecycle.</h3>
            </div>
            <Users size={27} />
          </div>

          <div className="experience-tags">
            {experienceAreas.map((area) => (
              <span key={area}>{area}</span>
            ))}
          </div>
        </div>

        <div className="enterprise-exposure">
          <div>
            <span className="section-kicker">ENTERPRISE PROFESSIONAL EXPOSURE</span>
            <h3>Understanding enterprise expectations.</h3>
            <p>
              Professional experience and training exposure involving
              organisations and enterprise environments such as:
            </p>
          </div>

          <div className="enterprise-names">
            <span>Microsoft</span>
            <span>IBM</span>
            <span>Deloitte</span>
            <span>McKinsey</span>
            <span>HCL</span>
            <span>Wipro</span>
            <span>L&T Infotech</span>
            <span>GlobalLogic</span>
            <span>NEC</span>
          </div>

          <p className="enterprise-disclaimer">
            These names represent professional experience and exposure;
            they are not presented as a list of IT Guru Expert's direct
            corporate clients.
          </p>
        </div>
      </div>
    </section>
  );
}
