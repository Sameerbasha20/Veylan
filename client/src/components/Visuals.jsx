// Small illustrative widgets used on service cards and service pages.
import { motion } from 'motion/react';

const ease = [0.22, 1, 0.36, 1];
const inView = { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } };

export function ChatVisual() {
  const msgs = [
    ['them', 'Hi, Outlook keeps asking for my password since this morning.', 'Sara, 9:02'],
    ['us', "On it. I've reset the sign-in on your laptop, try Outlook now.", 'Veylan help desk, 9:09'],
    ['them', 'Working again, thank you!', 'Sara, 9:11'],
  ];
  return (
    <motion.div className="viz chat" {...inView} variants={{ show: { transition: { staggerChildren: 0.55 } } }} aria-hidden="true">
      {msgs.map(([who, text, t]) => (
        <motion.div key={t} className={`msg ${who}`} variants={{ hidden: { opacity: 0, y: 12, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease } } }}>
          {text}
          <span className="t">{t}</span>
        </motion.div>
      ))}
    </motion.div>
  );
}

export function ChecksVisual() {
  const rows = [['Two-step sign-in', 'On'], ['Endpoint protection', 'On'], ['Daily backups', 'On'], ['Staff phishing training', 'Due']];
  return (
    <motion.div className="viz checks" {...inView} variants={{ show: { transition: { staggerChildren: 0.14 } } }} aria-hidden="true">
      {rows.map(([t, s]) => (
        <motion.div key={t} variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0, transition: { ease } } }}>
          <span>{t}</span>
          <span className={`pill ${s === 'On' ? 'pill-green' : 'pill-amber'}`}>{s}</span>
        </motion.div>
      ))}
    </motion.div>
  );
}

export function FlowVisual({ items = ['Web form', 'CRM', 'Invoice'] }) {
  return (
    <motion.div className="viz flow" {...inView} variants={{ show: { transition: { staggerChildren: 0.25 } } }} aria-hidden="true">
      {items.map((x, i) => (
        <motion.span key={x} className="flow-node-wrap" variants={{ hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1, transition: { ease } } }}>
          <span className="flow-node">{x}</span>
          {i < items.length - 1 && <i className="flow-line" />}
        </motion.span>
      ))}
    </motion.div>
  );
}

export function MigrationVisual() {
  return <FlowVisual items={['Old server', 'Microsoft 365']} />;
}

export function RoadmapVisual() {
  const rows = [['Q1', 'Retire the old server'], ['Q2', 'Security training'], ['Q3', 'Move phones to Teams']];
  return (
    <motion.div className="viz roadmap" {...inView} variants={{ show: { transition: { staggerChildren: 0.15 } } }} aria-hidden="true">
      {rows.map(([q, t]) => (
        <motion.div key={q} variants={{ hidden: { opacity: 0, x: 16 }, show: { opacity: 1, x: 0, transition: { ease } } }}>
          <b>{q}</b>
          <span>{t}</span>
        </motion.div>
      ))}
    </motion.div>
  );
}

export function BarsVisual() {
  const h = [38, 52, 45, 63, 58, 74, 88];
  return (
    <div className="viz bars" aria-hidden="true">
      {h.map((v, i) => (
        <motion.i
          key={i}
          className={i === h.length - 1 ? 'hl' : ''}
          initial={{ height: 0 }}
          whileInView={{ height: `${v}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: i * 0.07, ease }}
        />
      ))}
    </div>
  );
}

export const serviceVisual = {
  'network-monitoring': BarsVisual,
  'help-desk': ChatVisual,
  cybersecurity: ChecksVisual,
  'cloud-migration': MigrationVisual,
  'it-strategy': RoadmapVisual,
  'software-development': FlowVisual,
};
