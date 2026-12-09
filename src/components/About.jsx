import React from 'react';
import { useViewAnimate } from '../hooks/useViewAnimate';

const expertiseCategories = [
  {
    title: 'Frontend Development',
    description:
      'React.js, JavaScript (ES6+), Tailwind CSS, HTML5, CSS3, responsive interfaces, reusable components.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 20h8" />
        <path d="M12 18v2" />
      </svg>
    ),
  },
  {
    title: 'Backend Development',
    description:
      'Node.js, Express.js, RESTful APIs, server-side logic, MVC architecture.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="6" rx="1.5" />
        <rect x="3" y="14" width="18" height="6" rx="1.5" />
        <path d="M7 7h.01" />
        <path d="M7 17h.01" />
      </svg>
    ),
  },
  {
    title: 'Database Management',
    description:
      'MongoDB, Mongoose, database schemas, CRUD operations, data management.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="8" ry="3" />
        <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
        <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
      </svg>
    ),
  },
  {
    title: 'Authentication & Security',
    description:
      'JWT, access and refresh tokens, bcrypt, protected routes, middleware, role-based access control (RBAC).',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
        <path d="M9.5 12l1.8 1.8 3.7-3.8" />
      </svg>
    ),
  },
  {
    title: 'Full-Stack Development',
    description:
      'End-to-end MERN applications, frontend-backend integration, dashboards, e-commerce platforms, business management systems.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3L3 8l9 5 9-5-9-5z" />
        <path d="M3 12l9 5 9-5" />
        <path d="M3 16l9 5 9-5" />
      </svg>
    ),
  },
  {
    title: 'API Integration',
    description:
      'Third-party APIs, payment gateways, external services, asynchronous operations.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 17H7a5 5 0 0 1 0-10h2" />
        <path d="M15 7h2a5 5 0 0 1 0 10h-2" />
        <path d="M8 12h8" />
      </svg>
    ),
  },
  {
    title: 'Software Architecture',
    description:
      'Modular code structure, separation of concerns, reusable components, maintainable application architecture.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    title: 'Development Tools & Deployment',
    description:
      'Git, GitHub, Postman, Vercel, Netlify, Render.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.6 5.6a1.5 1.5 0 0 0 2.1 2.1l5.6-5.6a4 4 0 0 0 5.4-5.4l-2.2 2.2-2.1-2.1 2.2-2.2z" />
      </svg>
    ),
  },
];

export function About() {
  const infoRef = useViewAnimate();
  const expertiseRef = useViewAnimate();
  const timelinesRef = useViewAnimate();

  return (
    <section id="about" className="s-about target-section">
      {/* About Info */}
      <div className="row about-info wide" data-animate-block ref={infoRef}>
        <div className="column lg-6 md-12 about-info__pic-block">
          <img
            src="/images/Riho_Official.png"
            srcSet="/images/Riho_Official.png 1x, /images/Riho_Official.png 2x"
            alt="Timothy Abejoye"
            className="about-info__pic"
            data-animate-el
          />
        </div>

        <div className="column lg-6 md-12">
          <div className="about-info__text">
            <h2 className="text-pretitle with-line" data-animate-el>
              About
            </h2>
            <p className="attention-getter" data-animate-el>
              I'm a Software Developer passionate about designing and building scalable, reliable, and user-focused applications. I specialize in JavaScript and the MERN stack, working across frontend and backend development to turn complex ideas into practical digital solutions.
            </p>
            <p className="attention-getter" data-animate-el>
              I enjoy solving problems, exploring new technologies, and building software that makes a meaningful impact.
            </p>
            <a
              href="/ABEJOYE_TIMOTHY_OLUWASOMIJI_CV.pdf"
              download="ABEJOYE_TIMOTHY_OLUWASOMIJI_CV.pdf"
              className="btn btn--medium u-fullwidth"
              data-animate-el
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>

      {/* Expertise */}
      <div className="row about-expertise" data-animate-block ref={expertiseRef}>
        <div className="column lg-12">
          <h2 className="text-pretitle" data-animate-el>
            Expertise
          </h2>

          <div className="expertise-grid" data-animate-el>
            {expertiseCategories.map((category) => (
              <article className="expertise-card" key={category.title}>
                <div className="expertise-card__header">
                  <span className="expertise-card__icon">{category.icon}</span>
                  <h3 className="expertise-card__title">{category.title}</h3>
                </div>
                <p className="expertise-card__desc">{category.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Timelines */}
      <div className="row about-timelines" data-animate-block ref={timelinesRef}>
        {/* Experience */}
        <div className="column lg-6 tab-12">
          <h2 className="text-pretitle" data-animate-el>
            Experience
          </h2>

          <div className="timeline" data-animate-el>
            <div className="timeline__block">
              <div className="timeline__bullet"></div>
              <div className="timeline__header">
                <h4 className="timeline__title">Software Development Experience</h4>
              </div>
              <div className="timeline__desc">
                <p>
                  My experience comes from building and developing real-world projects, including full-stack applications, e-commerce platforms, and backend systems. I work across frontend and backend development, implementing APIs, managing databases, integrating services, and building responsive user interfaces. I continuously refine my skills through hands-on development and practical problem-solving.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="column lg-6 tab-12">
          <h2 className="text-pretitle" data-animate-el>
            Education
          </h2>

          <div className="timeline" data-animate-el>
            <div className="timeline__block">
              <div className="timeline__bullet"></div>
              <div className="timeline__header">
                <h4 className="timeline__title">Codar Institute</h4>
                <h5 className="timeline__meta">Web Development Course</h5>
                <p className="timeline__timeframe">March-September 2024</p>
              </div>
              <div className="timeline__desc"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
