import { useSeo } from '../hooks/useSeo.js';
import { company } from '../content/site.js';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';

// TEMPLATE TEXT: a starting point only. The client's legal counsel must review and approve before launch.
const UPDATED = 'December 2, 2026';

const content = {
  privacy: {
    title: 'Privacy policy',
    intro: `This policy explains how ${company.name} ("we", "us") collects and uses personal information when you visit our website or contact us.`,
    sections: [
      ['Information we collect', [
        'Details you give us through our contact form: your name, work email, phone number (optional), company, team size, the services you are interested in and your message.',
        'Basic technical information sent by your browser, such as IP address and browser type, which our hosting providers use to deliver and secure the site.',
      ]],
      ['How we use it', [
        'To reply to your enquiry and arrange a consultation.',
        'To provide and improve our services to existing clients.',
        'To keep the website secure, for example by limiting repeated form submissions.',
        'We do not sell your personal information, and we do not use it for advertising.',
      ]],
      ['Who we share it with', [
        'Service providers that host and operate this website and its database, and that deliver our email. They process data on our behalf and only for these purposes.',
        'Authorities, if the law requires it.',
      ]],
      ['How long we keep it', ['Enquiry details are kept for as long as needed to respond and to maintain our business records, and are then deleted.']],
      ['Your choices and rights', [
        `You can ask us to access, correct or delete the personal information we hold about you by emailing ${company.email}.`,
        'Depending on where you live, including under state privacy laws such as California’s, you may have additional rights. We will respond to verified requests within the time the law requires.',
      ]],
      ['Cookies', ['This website does not use advertising cookies. If we add analytics in future, we will update this policy and, where required, ask for your consent.']],
      ['Contact', [`${company.name}, ${company.address}. Email ${company.email}.`]],
    ],
  },
  terms: {
    title: 'Terms of use',
    intro: `These terms apply to your use of the ${company.name} website. By using the site, you agree to them.`,
    sections: [
      ['Use of the website', ['You may use this website for lawful purposes only. Do not attempt to disrupt the site, gain unauthorized access to it, or submit false or harmful information through its forms.']],
      ['Information on the site', ['Content on this website, including articles and service descriptions, is general information, not professional advice for your specific situation. Service details, prices and availability may change and are confirmed in a written proposal or agreement.']],
      ['Services', ['Our services are provided under separate written agreements. If those agreements conflict with these terms, the agreement takes priority.']],
      ['Intellectual property', [`The website design, text and logos belong to ${company.name} or are used with permission. Partner and vendor names and logos belong to their respective owners.`]],
      ['Links to other websites', ['We are not responsible for the content or practices of websites we link to.']],
      ['Limitation of liability', ['To the extent permitted by law, we are not liable for losses arising from use of this website or reliance on its content.']],
      ['Changes', ['We may update these terms. The date at the top of this page shows when they last changed.']],
      ['Contact', [`Questions about these terms: ${company.email}.`]],
    ],
  },
};

const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function Legal({ kind }) {
  const c = content[kind];
  useSeo({ title: `${c.title}, Veylan Systems` });
  const other = kind === 'privacy' ? ['/terms', 'Terms of use'] : ['/privacy', 'Privacy policy'];
  const go = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <section className="lx-page">
      <div className="container">
        <header className="lx-head">
          <p className="lx-kicker">Legal</p>
          <h1 className="lx-title">{c.title}</h1>
          <p className="lx-meta">Last updated {UPDATED} · Veylan Systems</p>
        </header>
        <div className="lx-grid">
          <aside className="lx-toc">
            <p>On this page</p>
            <ol>
              {c.sections.map(([h]) => (
                <li key={h}><a href={`#${slugify(h)}`} onClick={(e) => go(e, slugify(h))}>{h}</a></li>
              ))}
            </ol>
            <Link to={other[0]} className="lx-other">{other[1]} <Icon name="arrow" size={14} /></Link>
          </aside>
          <div className="lx-doc prose legal">
            <p className="legal-note">Template text for review. This page must be reviewed and approved by legal counsel before launch.</p>
            <p className="legal-intro">{c.intro}</p>
            {c.sections.map(([h, paras], i) => (
              <div key={h} id={slugify(h)} className="legal-section lx-section">
                <h2><span>{String(i + 1).padStart(2, '0')}</span>{h}</h2>
                {paras.length > 1 ? <ul>{paras.map((p) => <li key={p}>{p}</li>)}</ul> : <p>{paras[0]}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
