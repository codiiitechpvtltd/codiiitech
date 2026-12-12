'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';
import { buildContactFormData, contactFormEndpoint, ContactValues } from '../lib/contact-form';
import { hasActiveSubscription } from '../lib/subscription';

const serviceList = [
  { icon: '⌘', title: 'Software development', description: 'Our software development services cover web, cloud, and mobile applications.', slug: 'software-development' },
  { icon: '↗', title: 'Web development', description: 'Web application development services with highly skilled IT professionals to build scalable and modern solutions.', slug: 'web-development' },
  { icon: '◉', title: 'Application development', description: 'Mobile app solutions customized for your business. We create future-ready mobile experiences.', slug: 'application-development' },
  { icon: '☁', title: 'Cloud computing', description: 'On-demand availability of computing resources, storage, and processing power without direct management.', slug: 'cloud-computing' },
  { icon: '⌁', title: 'Training & consulting', description: 'We empower businesses with strategic training programs and expert consulting services designed to enhance skills, optimize performance, and drive sustainable growth. Our tailored solutions help organizations adapt to market changes, improve operational efficiency, and achieve long-term success.', slug: 'training-consulting' },
  { icon: '◎', title: 'BPO', description: 'Our Business Process Outsourcing (BPO) services streamline your operations by efficiently managing IT resources and business processes aligned with your organizational goals. We ensure cost-effective solutions, improved productivity, and seamless support so you can focus on your core business growth.', slug: 'bpo' },
  { icon: '▣', title: 'Mobile apps', description: 'Native and cross-platform apps.', slug: 'mobile-apps' },
  { icon: '✳', title: 'UI / UX design', description: 'Modern design experience.', slug: 'ui-ux-design' },
];

const policySections = [
  {
    title: '1. Introduction',
    content: 'At CodiiTech, we are committed to protecting your privacy and safeguarding your personal information. This Privacy Policy explains how we collect, use, disclose and protect your data when you interact with our website and services.',
  },
  {
    title: '2. Information we collect',
    content: 'Personal identification information such as your name, email and phone number; business information submitted through contact forms; and technical data such as IP address, browser type and usage analytics.',
  },
  {
    title: '3. How we use your information',
    content: 'We use your information to respond to enquiries, provide our services, improve website performance and user experience, and comply with legal and regulatory requirements.',
  },
  {
    title: '4. Data security',
    content: 'We implement industry-standard security measures to protect your information from unauthorized access, alteration, disclosure or destruction.',
  },
  {
    title: '5. Third-party services',
    content: 'We may use trusted third-party services for analytics and hosting. These providers are expected to maintain confidentiality and protect the information they process.',
  },
  {
    title: '6. Your rights',
    content: 'You may request access to, correction of or deletion of your personal information. Contact us using the details on this website for privacy-related concerns.',
  },
];

export function AboutPage() {
  return (
    <div className="inner-page">
      <section className="page-hero section-wrap">
        <p className="eyebrow">About CodiiiTech</p>
        <h1>We build what<br />comes <em>next.</em></h1>
        <p className="page-lead">A modern software studio pairing clear thinking with considered design and dependable engineering.</p>
      </section>
      <section className="section-wrap about-page-grid">
        <div className="about-page-image"><img src="/assets/images/ourTeam.jpeg" alt="The CodiiiTech team" /></div>
        <div className="about-page-copy">
          <p className="eyebrow">A useful kind of technology partner</p>
          <h2>Big-picture thinking.<br /><em>Hands-on making.</em></h2>
          <p><strong>CodiiiTech</strong> is a modern software studio focused on building scalable, high-performance digital platforms.</p>
          <p>Our team designs and develops enterprise-grade web applications, SaaS platforms and digital experiences. We bring product strategy, user-first design and secure engineering together so businesses can move forward with confidence.</p>
          <div className="about-points">
            <span>High-performance engineering</span>
            <span>Modern UI &amp; UX design</span>
            <span>Cloud-ready architecture</span>
            <span>Secure, scalable platforms</span>
          </div>
          <Link className="button button-dark" href="/services">Explore our services <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
      <section className="about-values section-wrap">
        <p className="eyebrow">How we work</p>
        <div className="values-grid">
          <article><span>01</span><h3>Listen first</h3><p>We get close to the problem before jumping to a solution.</p></article>
          <article><span>02</span><h3>Make it clear</h3><p>We turn complexity into practical, understandable next steps.</p></article>
          <article><span>03</span><h3>Build together</h3><p>We keep you close to the work and make progress visible.</p></article>
        </div>
      </section>
    </div>
  );
}

export function ServicesPage() {
  const [expandedService, setExpandedService] = useState<string | null>(null);

  return (
    <div className="inner-page">
      <section className="page-hero section-wrap">
        <p className="eyebrow">Services</p>
        <h1>Thoughtful tech.<br /><em>Useful outcomes.</em></h1>
        <p className="page-lead">Innovative technology solutions designed to scale your business and accelerate digital transformation.</p>
      </section>
      <section className="section-wrap service-list">
        {serviceList.map((service, index) => {
          const expanded = expandedService === service.slug;
          return (
            <article className={expanded ? 'service-row is-expanded' : 'service-row'} key={service.slug}>
              <span className="service-row-number">0{index + 1}</span>
              <span className="service-row-icon" aria-hidden="true">{service.icon}</span>
              <div className="service-row-copy">
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                {expanded && (
                  <>
                    <p className="service-row-extra">We work with your team to shape the right approach, build with care and support your product as it grows.</p>
                    <Link className="service-explore" href="/no-access">Explore service <span aria-hidden="true">→</span></Link>
                  </>
                )}
              </div>
              <button
                aria-expanded={expanded}
                aria-label={`${expanded ? 'Close' : 'Explore'} ${service.title}`}
                className="round-arrow"
                onClick={() => setExpandedService(expanded ? null : service.slug)}
                type="button"
              >
                {expanded ? '−' : '↗'}
              </button>
            </article>
          );
        })}
      </section>
      <section className="inner-cta section-wrap">
        <p className="eyebrow">Have something in mind?</p>
        <h2>Let&apos;s find the<br /><em>right way forward.</em></h2>
        <Link className="button button-dark" href="/contact">Talk to our team <span aria-hidden="true">↗</span></Link>
      </section>
    </div>
  );
}

export function ServiceDetailPage({ slug }: Readonly<{ slug: string }>) {
  const label = slug.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  return <ComingSoonPage title={label} />;
}

export function ContactPage() {
  const [form, setForm] = useState<ContactValues>({ name: '', email: '', mobile: '', address: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  function updateField(field: keyof ContactValues, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      await fetch(contactFormEndpoint, {
        method: 'POST',
        mode: 'no-cors',
        body: buildContactFormData(form),
      });
      setStatus({ type: 'success', message: 'Thank you for contacting CodiiiTech!' });
      setForm({ name: '', email: '', mobile: '', address: '', message: '' });
    } catch {
      setStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="inner-page contact-page">
      <section className="page-hero section-wrap">
        <p className="eyebrow">Contact us</p>
        <h1>Tell us what<br />you&apos;re <em>thinking.</em></h1>
        <p className="page-lead">Have a project in mind? Let&apos;s build something meaningful together. Our team will respond within 24 hours.</p>
      </section>
      <section className="section-wrap contact-grid">
        <div className="contact-aside">
          <p className="eyebrow">Start a conversation</p>
          <h2>Good things start with a hello.</h2>
          <p>Share a little about your idea, your team or the challenge you&apos;re working through.</p>
          <a href="mailto:codiiitechpvtltd@gmail.com">codiiitechpvtltd@gmail.com <span aria-hidden="true">↗</span></a>
          <a href="tel:+917020215508">+91 70202 15508 <span aria-hidden="true">↗</span></a>
          <span>Mumbai, Maharashtra, India</span>
          <div className="contact-decoration" aria-hidden="true">✳</div>
        </div>
        <form className="contact-form" onSubmit={submitForm}>
          <div className="form-row">
            <label>Name <input autoComplete="name" name="name" onChange={(event) => updateField('name', event.target.value)} placeholder="Your name" required value={form.name} /></label>
            <label>Email <input autoComplete="email" name="email" onChange={(event) => updateField('email', event.target.value)} placeholder="you@company.com" required type="email" value={form.email} /></label>
          </div>
          <div className="form-row">
            <label>Phone <input autoComplete="tel" name="mobile" onChange={(event) => updateField('mobile', event.target.value)} placeholder="Your phone number" required type="tel" value={form.mobile} /></label>
            <label>Website <span className="optional-label">Optional</span><input autoComplete="url" name="address" onChange={(event) => updateField('address', event.target.value)} placeholder="yourwebsite.com" value={form.address} /></label>
          </div>
          <label>How can we help? <textarea name="message" onChange={(event) => updateField('message', event.target.value)} placeholder="A little about your project, goals or questions..." required rows={5} value={form.message} /></label>
          {status && <p className={`form-status ${status.type}`} role="status">{status.message}</p>}
          <button className="button button-dark form-submit" disabled={loading} type="submit">
            {loading ? 'Sending...' : 'Send message'} <span aria-hidden="true">↗</span>
          </button>
        </form>
      </section>
    </div>
  );
}

export function CareerPage() {
  const [department, setDepartment] = useState('all');
  const [location, setLocation] = useState('all');

  function openForm() {
    window.open(
      'https://docs.google.com/forms/d/e/1FAIpQLSf8LcOE7wuwC0FRQ6RyTF6lYTGbZf8C4iJYyTGrimqx13PPPA/viewform?usp=publish-editor',
      '_blank',
      'noopener,noreferrer',
    );
  }

  return (
    <div className="inner-page">
      <section className="page-hero section-wrap">
        <p className="eyebrow">Careers at CodiiiTech</p>
        <h1>Bring your<br /><em>curiosity.</em></h1>
        <p className="page-lead">Help us build modern digital solutions and shape the future of technology.</p>
      </section>
      <section className="section-wrap careers-content">
        <div className="career-filters">
          <label>Department
            <select onChange={(event) => setDepartment(event.target.value)} value={department}>
              <option value="all">All departments</option><option value="frontend">Frontend</option><option value="backend">Backend</option><option value="design">Design</option><option value="devops">DevOps</option><option value="qa">QA</option><option value="pm">Project management</option>
            </select>
          </label>
          <label>Location
            <select onChange={(event) => setLocation(event.target.value)} value={location}>
              <option value="all">All locations</option><option value="mumbai">Mumbai</option><option value="navi-mumbai">Navi Mumbai</option><option value="remote">Remote</option>
            </select>
          </label>
        </div>
        <div className="no-vacancies">
          <span className="vacancy-icon" aria-hidden="true">✳</span>
          <p className="eyebrow">No open roles right now</p>
          <h2>Good people are<br />always welcome.</h2>
          <p>Thank you for your interest in joining CodiiiTech. There are no current openings, but exciting opportunities will be announced soon.</p>
          <button className="button button-dark" onClick={openForm} type="button">Stay connected <span aria-hidden="true">↗</span></button>
        </div>
      </section>
    </div>
  );
}

export function PrivacyPage() {
  return (
    <div className="inner-page privacy-page">
      <section className="page-hero section-wrap">
        <p className="eyebrow">The important details</p>
        <h1>Your privacy<br />is <em>important.</em></h1>
        <p className="page-lead">How we collect, use and protect the information you share with CodiiiTech.</p>
      </section>
      <section className="section-wrap policy-content">
        <p className="policy-updated">Last updated: December 2026</p>
        {policySections.map((section) => (
          <article key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.content}</p>
          </article>
        ))}
        <p>For privacy-related questions, contact <a href="mailto:codiiitechpvtltd@gmail.com">codiiitechpvtltd@gmail.com</a>.</p>
      </section>
    </div>
  );
}

export function PortfolioPage() {
  return (
    <div className="inner-page">
      <section className="page-hero section-wrap">
        <p className="eyebrow">Selected work</p>
        <h1>Good ideas,<br /><em>made real.</em></h1>
        <p className="page-lead">A look at the digital products and experiences we&apos;ve helped bring to life.</p>
      </section>
      <section className="section-wrap portfolio-content">
        <Link className="portfolio-card" href="/contact">
          <div><img src="/assets/images/webdevelopment2.avif" alt="Digital commerce project preview" /></div>
          <p className="eyebrow">E-commerce · Product engineering</p>
          <h2>Shopify Plus App <span aria-hidden="true">↗</span></h2>
        </Link>
        <div className="portfolio-note"><span>More stories are on the way.</span><p>We&apos;re preparing a closer look at the products, teams and ideas behind our work.</p></div>
      </section>
    </div>
  );
}

export function SubscriptionPage() {
  const router = useRouter();

  function subscribe() {
    window.alert('Payment Gateway Integration Required');
    window.localStorage.setItem('subscription', 'active');
    router.push('/projects');
  }

  return (
    <div className="inner-page subscription-page">
      <section className="subscription-card">
        <p className="eyebrow">Premium access</p>
        <h1>Get closer to<br /><em>the work.</em></h1>
        <p>Subscribe to gain full access to our project showcase, case studies and premium work gallery.</p>
        <div className="subscription-price"><strong>₹499</strong><span>One-time access subscription</span></div>
        <button className="button button-dark" onClick={subscribe} type="button">Unlock the portfolio <span aria-hidden="true">↗</span></button>
      </section>
    </div>
  );
}

export function ProjectsPage() {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const active = hasActiveSubscription(window.localStorage.getItem('subscription'));
    setAllowed(active);
    setChecked(true);
    if (!active) router.replace('/no-access');
  }, [router]);

  if (!checked || !allowed) {
    return <div aria-live="polite" className="route-loading">Checking portfolio access…</div>;
  }

  return <PortfolioPage />;
}

export function NoAccessPage() {
  return (
    <div className="inner-page access-page">
      <section className="access-card">
        <span className="access-code">403</span>
        <p className="eyebrow">Protected area</p>
        <h1>This part is<br /><em>restricted.</em></h1>
        <p>This area requires special permissions. Please contact the team or return to the homepage.</p>
        <div className="hero-actions">
          <Link className="button button-dark" href="/">Return home <span aria-hidden="true">↗</span></Link>
          <Link className="text-link" href="/contact">Contact us <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </div>
  );
}

export function ComingSoonPage({ title = 'Something big is coming' }: Readonly<{ title?: string }>) {
  return (
    <div className="inner-page coming-page">
      <section className="coming-card">
        <span aria-hidden="true" className="coming-symbol">✳</span>
        <p className="eyebrow">CodiiiTech · Coming soon</p>
        <h1>{title === 'Something big is coming' ? <>Something big<br /><em>is coming.</em></> : <>{title}<br /><em>coming soon.</em></>}</h1>
        <p>We&apos;re crafting an extraordinary digital experience. Stay tuned for what&apos;s next.</p>
        <Link className="button button-dark" href="/">Back to home <span aria-hidden="true">↗</span></Link>
      </section>
    </div>
  );
}
