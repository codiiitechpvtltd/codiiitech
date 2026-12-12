'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const reasons = [
  {
    number: '01',
    title: 'Fast development',
    summary: 'Delivery-focused teams using modern stacks.',
    details: 'Agile sprint execution, CI/CD automation, modern Angular/Node/cloud stacks and performance optimization.',
  },
  {
    number: '02',
    title: 'Reliable engineering',
    summary: 'Tested, maintainable, scalable systems.',
    details: 'Clean architecture, automated testing, code reviews, monitoring and logging.',
  },
  {
    number: '03',
    title: 'Beautiful design',
    summary: 'UX-led interfaces that delight users.',
    details: 'UX research, wireframing, UI prototyping and user testing.',
  },
];

const offerings = [
  {
    title: 'Web engineering',
    category: 'Digital platforms',
    description: 'High-performing websites and enterprise applications, built to turn complex ideas into simple experiences.',
    image: '/assets/images/webdevelopment.jpg',
    icon: '/assets/icon-web.svg',
    tags: ['Web apps', 'E-commerce', 'Cloud'],
  },
  {
    title: 'Mobile innovation',
    category: 'Apps & experiences',
    description: 'Native-feeling iOS and Android products designed for the way people actually live and work.',
    image: '/assets/images/mobileapps2.jpg',
    icon: '/assets/icon-mobile.svg',
    tags: ['iOS & Android', 'Cross-platform', 'APIs'],
  },
  {
    title: 'Product design',
    category: 'Strategy & design',
    description: 'Research-led product strategy and coherent design systems that make every interaction feel effortless.',
    image: '/assets/images/productdesign1.webp',
    icon: '/assets/icon-design.svg',
    tags: ['UX research', 'Prototyping', 'Design systems'],
  },
];

const clientStories = [
  {
    quote: 'CodiiiTech transformed our vision into reality. Their team is professional, dedicated, and delivered beyond our expectations.',
    name: 'Rahul Sharma',
    role: 'Founder & CEO, TechStartup India',
    initials: 'RS',
    color: '#b8ec68',
    rating: 5,
  },
  {
    quote: 'Outstanding technical expertise and exceptional communication. They made the entire development process smooth and transparent.',
    name: 'Priya Patel',
    role: 'Product Manager, FinTech Solutions',
    initials: 'PP',
    color: '#d9c4ff',
    rating: 5,
  },
  {
    quote: 'Best decision we made for our cloud migration. The team showed great understanding of our requirements.',
    name: 'Amit Kumar',
    role: 'CTO, E-Commerce Giants',
    initials: 'AK',
    color: '#ffd0aa',
    rating: 4,
  },
];

const team = [
  { initials: 'AP', name: 'Arjun Patel', role: 'Founder & CEO', focus: 'Strategy, Product, Engineering', color: '#d7e8c1' },
  { initials: 'SS', name: 'Sophia Singh', role: 'CTO', focus: 'Cloud Architecture, DevOps', color: '#e5d7f0' },
  { initials: 'VD', name: 'Vikram Desai', role: 'Lead Developer', focus: 'Full Stack, Node.js, React', color: '#f4dfc8' },
  { initials: 'NG', name: 'Neha Gupta', role: 'Designer', focus: 'UI/UX, Branding, Figma', color: '#d5e5ea' },
];

export function HomePage() {
  const [expandedReason, setExpandedReason] = useState<string | null>(null);
  const [expandedOffering, setExpandedOffering] = useState<string | null>(null);
  const [activeStory, setActiveStory] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveStory((current) => (current + 1) % clientStories.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="home-page">
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-mark" /> Digital product studio · Mumbai, India</p>
          <h1>Make your next<br />big idea <em>real.</em></h1>
          <p className="hero-description">
            We bring strategy, design and technology together to build digital products that move your business forward.
          </p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/contact">Start a conversation <span aria-hidden="true">↗</span></Link>
            <a className="text-link" href="#work">Explore our work <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-proof">
            <div><strong>43+</strong><span>Projects</span></div>
            <div><strong>2+</strong><span>Years</span></div>
            <div><strong>35%</strong><span>Growth avg.</span></div>
          </div>
        </div>

        <div className="hero-art" aria-label="Illustration of digital product design and engineering" role="img">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-glow" />
          <img className="hero-illustration" src="/assets/hero-illustration.svg" alt="" />
          <div className="art-card art-card-top">
            <span className="art-card-icon">✳</span>
            <span><strong>Good ideas,</strong><br />made tangible.</span>
          </div>
          <div className="art-card art-card-bottom">
            <span className="status-dot" />
            <span><strong>Product-minded</strong><br />from day one</span>
          </div>
          <span className="art-caption">01 / STRATEGY · DESIGN · BUILD</span>
        </div>

        <a className="hero-scroll" href="#why-us"><span /> Scroll to explore</a>
      </section>

      <section className="intro-band section-wrap">
        <p>Good technology should feel <span>simple.</span></p>
        <span>We make the complicated clear, so teams can focus on what matters.</span>
      </section>

      <section className="section-wrap section-block" id="why-us">
        <div className="section-heading">
          <p className="eyebrow">Why CodiiiTech</p>
          <h2>More than a team<br />that writes <em>code.</em></h2>
        </div>
        <div className="reason-list">
          {reasons.map((reason) => {
            const isExpanded = expandedReason === reason.number;
            return (
              <article className={isExpanded ? 'reason-card is-expanded' : 'reason-card'} key={reason.number}>
                <button
                  aria-expanded={isExpanded}
                  className="reason-button"
                  onClick={() => setExpandedReason(isExpanded ? null : reason.number)}
                  type="button"
                >
                  <span className="reason-number">{reason.number}</span>
                  <span className="reason-main"><strong>{reason.title}</strong><small>{reason.summary}</small></span>
                  <span aria-hidden="true" className="reason-plus">{isExpanded ? '−' : '+'}</span>
                </button>
                {isExpanded && <p className="reason-detail">{reason.details}</p>}
              </article>
            );
          })}
        </div>
      </section>

      <section className="services-section section-wrap section-block" id="services">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">What we do</p>
            <h2>From first sketch<br />to <em>future-ready.</em></h2>
          </div>
          <Link className="text-link" href="/services">All services <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="offer-grid">
          {offerings.map((service, index) => {
            const isExpanded = expandedOffering === service.title;
            return (
              <article className={isExpanded ? 'offer-card is-expanded' : 'offer-card'} key={service.title}>
                <div className="offer-image">
                  <img alt="" src={service.image} />
                  <span className="offer-index">0{index + 1}</span>
                  <span className="offer-icon"><img alt="" src={service.icon} /></span>
                </div>
                <div className="offer-content">
                  <p className="eyebrow">{service.category}</p>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="offer-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  {isExpanded && <p className="offer-expanded">We partner with your team from discovery and architecture through launch, support and the next iteration.</p>}
                  <button
                    aria-expanded={isExpanded}
                    className="offer-link"
                    onClick={() => setExpandedOffering(isExpanded ? null : service.title)}
                    type="button"
                  >
                    {isExpanded ? 'Show less' : 'Explore capability'} <span aria-hidden="true">{isExpanded ? '−' : '↗'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="work-section section-wrap section-block" id="work">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">A little of what we do</p>
            <h2>Work with a<br /><em>point of view.</em></h2>
          </div>
          <Link className="text-link" href="/portfolio">Visit portfolio <span aria-hidden="true">↗</span></Link>
        </div>
        <Link className="work-feature" href="/portfolio">
          <div className="work-feature-image">
            <img src="/assets/images/webdevelopment2.avif" alt="Digital commerce project preview" />
            <span className="work-stamp">Selected<br />work</span>
          </div>
          <div className="work-feature-copy">
            <p className="eyebrow">E-commerce · Product engineering</p>
            <h3>Shopify Plus<br />App</h3>
            <span className="work-arrow" aria-hidden="true">↗</span>
            <p>Digital experiences built to make every customer interaction count.</p>
          </div>
        </Link>
      </section>

      <section className="about-section section-wrap section-block" id="about">
        <div className="about-photo">
          <img src="/assets/images/ourTeam.jpeg" alt="The CodiiiTech team working together" />
          <span className="photo-caption">Independent thinking. Shared ambition.</span>
        </div>
        <div className="about-copy">
          <p className="eyebrow">A little about us</p>
          <h2>Good work comes from <em>good people.</em></h2>
          <p>
            CodiiiTech is a software studio focused on building scalable, high-performance digital platforms. We work
            closely with ambitious teams to take products from early idea to their next stage of growth.
          </p>
          <p>
            Our approach brings product thinking, considered design and dependable engineering into one collaborative
            process.
          </p>
          <Link className="button button-outline" href="/about">Get to know us <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="careers-strip section-wrap" id="career">
        <div>
          <p className="eyebrow">People make the product</p>
          <h2>Curious minds<br />make better <em>things.</em></h2>
        </div>
        <div className="careers-strip-copy">
          <p>We don&apos;t have open roles right now, but we&apos;re always happy to meet people who care about their craft.</p>
          <Link className="text-link" href="/career">Explore careers <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="testimonial-section section-wrap section-block" id="testimonials">
        <div className="section-heading">
          <p className="eyebrow">Kind words</p>
          <h2>Better work,<br />together.</h2>
        </div>
        <div aria-live="polite" className="testimonial-card">
          <span className="quote-mark">“</span>
          <div className="testimonial-stars" aria-label={`${clientStories[activeStory].rating} out of 5 stars`}>
            {'★'.repeat(clientStories[activeStory].rating)}<span>{'★'.repeat(5 - clientStories[activeStory].rating)}</span>
          </div>
          <blockquote>{clientStories[activeStory].quote}</blockquote>
          <div className="testimonial-footer">
            <span className="testimonial-avatar" style={{ backgroundColor: clientStories[activeStory].color }}>
              {clientStories[activeStory].initials}
            </span>
            <span><strong>{clientStories[activeStory].name}</strong><small>{clientStories[activeStory].role}</small></span>
            <div className="testimonial-controls">
              <button aria-label="Previous testimonial" onClick={() => setActiveStory((activeStory + clientStories.length - 1) % clientStories.length)} type="button">←</button>
              <span>0{activeStory + 1} <i>/</i> 0{clientStories.length}</span>
              <button aria-label="Next testimonial" onClick={() => setActiveStory((activeStory + 1) % clientStories.length)} type="button">→</button>
            </div>
          </div>
          <div aria-label="Choose a testimonial" className="testimonial-dots">
            {clientStories.map((story, index) => (
              <button
                aria-current={index === activeStory ? 'true' : undefined}
                aria-label={`Show testimonial from ${story.name}`}
                className={index === activeStory ? 'is-active' : ''}
                key={story.name}
                onClick={() => setActiveStory(index)}
                type="button"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="team-section section-wrap section-block" id="team">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">Meet the people</p>
            <h2>Small team.<br /><em>Big care.</em></h2>
          </div>
          <p className="team-intro">A close-knit group of makers bringing different strengths to the same table.</p>
        </div>
        <div className="team-grid">
          {team.map((person) => (
            <article className="team-card" key={person.name}>
              <div className="team-avatar" style={{ backgroundColor: person.color }}>{person.initials}</div>
              <h3>{person.name}</h3>
              <p>{person.role}</p>
              <span>{person.focus}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="numbers-section section-wrap" id="stats">
        <p className="eyebrow">A little perspective</p>
        <h2>Built on trust.<br /><em>Measured in progress.</em></h2>
        <div className="numbers-grid">
          <div><strong>45<span>+</span></strong><small>Projects completed</small></div>
          <div><strong>32<span>+</span></strong><small>Happy clients</small></div>
          <div><strong>3<span>+</span></strong><small>Years in business</small></div>
          <div><strong>12<span>+</span></strong><small>Team members</small></div>
        </div>
      </section>

      <section className="final-cta section-wrap" id="contact">
        <p className="eyebrow">Have a good one in mind?</p>
        <h2>Let&apos;s make<br /><em>something matter.</em></h2>
        <Link className="button button-light" href="/contact">Tell us about it <span aria-hidden="true">↗</span></Link>
        <span className="cta-decoration" aria-hidden="true">✳</span>
      </section>
    </div>
  );
}
