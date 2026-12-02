import { useSeo } from '../hooks/useSeo.js';
import { company } from '../content/site.js';
import PageHero from '../components/PageHero.jsx';

const titles = { privacy: 'Privacy policy', terms: 'Terms of use' };

// Placeholder until the client's lawyer supplies the final text.
export default function Legal({ kind }) {
  const title = titles[kind];
  useSeo({ title: `${title}, Veylan Systems` });
  return (
    <>
      <PageHero eyebrow="Legal" title={title} compact />
      <section className="section">
        <div className="container narrow prose">
          <p>This page is being updated. For questions, email <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
        </div>
      </section>
    </>
  );
}
