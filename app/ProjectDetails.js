import { contact } from './contact';
import { sitePath } from './publishing';
import { projectPitches } from './projectPitches';
const external = { target: '_blank', rel: 'noopener noreferrer' };
const email = contact.email;
const whatsapp = contact.whatsapp.number;
const sections = [['what', 'What you do'], ['team', 'Team'], ['traction', 'Traction'], ['insight', 'Unique Insights'], ['market', 'Market Size'], ['ask', 'The Ask']];
function PitchVisual({ project }) {
  if (project.theme === 'english') return <div className="pitch-practice-art" role="img" aria-label="Concept illustration of returning to English practice"><span>A note to myself</span><strong>Keep<br/><em>practising.</em></strong><i aria-hidden="true"/><small>Concept illustration</small></div>;
  if (project.theme === 'rewind') return <div className="pitch-evidence-art" role="img" aria-label="Conceptual workflow: Rewind provides selected evidence to a connected AI assistant for recaps and follow-ups; assistant options include Dot, with Duet and Gemini being added"><div><span>Veea Rewind</span><strong>Find<br/>evidence.</strong><p>Screen history · on-device OCR</p></div><div className="pitch-evidence-connector">Selected evidence</div><div><span>Your AI assistant</span><strong>Make<br/>sense of it.</strong><p>Duet · Dot · Gemini</p><p>Grounded recaps & follow-ups</p></div><small>Conceptual workflow</small></div>;
  if (project.theme === 'camera') return <div className="pitch-camera-art" role="img" aria-label="Concept illustration connecting a camera lens to written context"><div className="overview-lens" aria-hidden="true"/><strong>Vision<br/><em>into words.</em></strong><small>Concept illustration</small></div>;
  if (project.theme === 'uart') return <figure className="pitch-ui"><img src={sitePath('/images/uart-online.png')} width="2740" height="1902" alt="UART Online interface with serial connection controls and a received-data log" loading="lazy"/><figcaption>Project UI · from the public repository</figcaption></figure>;
  if (project.theme === 'neo') return <div className="pitch-network-art" role="img" aria-label="Conceptual workflow from Mac over an IT-approved LAN to Windows workstations, QA and test benches"><strong>My Mac</strong><i aria-hidden="true"/><span>IT-approved LAN<small>Portable Neo Client</small></span><i aria-hidden="true"/><div><b>Workstations</b><b>QA</b><b>Test benches</b></div><p>Windows PCs kept off the internet</p><small>Conceptual workflow</small></div>;
  return <div className="pitch-engineering-art" role="img" aria-label="Proposed workflow connecting a board revision to firmware, tests and hardware debugging"><span>One board revision.</span><strong>Trace. Build.<br/><em>Test. Debug.</em></strong><div><b>Design inputs</b><b>Firmware</b><b>Bench evidence</b></div><small>Proposed workflow</small></div>;
}
function ProjectPitch({ project }) {
  const message = `Hi Viet Mai, I’m interested in discussing funding for ${project.name}. Can we talk about the funding amount, scope and next milestones?`;
  const emailHref = `mailto:${email}?subject=${encodeURIComponent('Funding discussion: ' + project.name)}&body=${encodeURIComponent(message)}`;
  const whatsappHref = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
  return <article id={project.id} className={'pitch-project pitch-' + project.theme} aria-labelledby={project.id + '-title'}>
    <div className="wrap">
      <header className="pitch-header"><div><span className="pitch-name">{project.name}</span><span className="pitch-kind">{project.kind}</span></div><span className={'pitch-status ' + (project.status === 'Finished' ? 'pitch-finished' : 'pitch-ongoing')}>{project.status}</span></header>
      <div className="pitch-title-row"><h2 id={project.id + '-title'}>{project.title}<br/><em>{project.emphasis}</em></h2><a className="pitch-back" href="#projects">All projects</a></div>
      <nav className="pitch-nav" aria-label={project.name + ' sections'}>{sections.map(([id,label])=><a key={id} href={'#' + project.id + '-' + id}>{label}</a>)}</nav>
      <div className="pitch-overview-row">
        <section id={project.id + '-what'} className="pitch-what" aria-labelledby={project.id + '-what-title'}><h3 id={project.id + '-what-title'}>What you do</h3><p className="pitch-description">{project.what.join(' ')}</p><div className="pitch-example"><span>Example</span><p>{project.example}</p></div>{project.link&&<a className="pitch-source" href={project.link.internal ? sitePath(project.link.href) : project.link.href} {...(project.link.internal?{}:external)}>{project.link.label}</a>}</section>
        <div className="pitch-visual"><PitchVisual project={project}/></div>
      </div>
      <div className="pitch-proof-row">
        <section id={project.id + '-team'} className="pitch-panel" aria-labelledby={project.id + '-team-title'}><h3 id={project.id + '-team-title'}>Team</h3><p>{project.team}</p><a className="pitch-source" href="https://www.linkedin.com/in/vietmaiquoc/" {...external}>My engineering background</a></section>
        <section id={project.id + '-traction'} className="pitch-panel" aria-labelledby={project.id + '-traction-title'}><div className="pitch-panel-heading"><h3 id={project.id + '-traction-title'}>Traction</h3><span>As of 12 Dec 2026</span></div><ul>{project.progress.map(item=><li key={item}>{item}</li>)}</ul><p className="pitch-evidence-note">Current progress; build dates and adoption figures have not been provided.</p></section>
      </div>
      <section id={project.id + '-insight'} className="pitch-insight" aria-labelledby={project.id + '-insight-title'}><div><h3 id={project.id + '-insight-title'}>Unique Insights</h3><span>{project.insightLabel}</span></div><p>{project.insight}</p></section>
      <div className="pitch-next-row">
        <section id={project.id + '-market'} className="pitch-market" aria-labelledby={project.id + '-market-title'}><h3 id={project.id + '-market-title'}>Market Size</h3><div className="pitch-market-space" aria-hidden="true"/></section>
        <section id={project.id + '-ask'} className="pitch-ask" aria-labelledby={project.id + '-ask-title'}><span className="pitch-ask-kicker">Let’s discuss the next step</span><h3 id={project.id + '-ask-title'}>The Ask</h3><p>Interested in funding this project’s next step? Contact me to discuss the amount, scope and milestones.</p><div className="pitch-milestone"><span>Proposed next milestone</span><p>{project.milestone}</p></div><div className="pitch-contact"><a className="pitch-email" href={emailHref}>Discuss by email</a><a className="pitch-whatsapp" href={whatsappHref} {...external}>Discuss on WhatsApp</a></div></section>
      </div>
      <p className="pitch-boundary">{project.boundary}</p>
    </div>
  </article>;
}
export default function ProjectDetails() { return <>{projectPitches.map(project=><ProjectPitch key={project.id} project={project}/>)}</>; }
