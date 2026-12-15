import { sitePath } from './publishing';
const finished = [
  { id: 'english', name: 'Veea English', kind: 'English practice app', description: 'An app I built to make English practice a consistent habit.', visual: 'english', caption: 'Concept illustration' },
  { id: 'rewind', name: 'Veea Rewind', kind: 'Screen history + AI', description: 'Give your preferred AI assistant context from your day, using selected evidence from Rewind.', visual: 'rewind', caption: 'Conceptual workflow' },
  { id: 'camera', name: 'Veea AI LLM Camera', kind: 'Camera prototype', description: 'A camera prototype designed to turn moments I care about into useful written updates.', visual: 'camera', caption: 'Concept illustration' },
  { id: 'uart-online', name: 'UART Online', kind: 'Browser serial terminal', description: 'Read device logs and send serial commands from a browser.', visual: 'uart', caption: 'Project UI · from the public repository' },
];
const ongoing = [
  { id: 'neo', name: 'Neo Control', kind: 'Mac + Windows workflow', description: 'I’m building a way to use Windows-only tools from my Mac over an IT-approved LAN.', visual: 'neo', caption: 'Conceptual workflow' },
  { id: 'embedded-ai', name: 'AI-Native Embedded & Hardware Engineering', kind: 'Research & development', description: 'I’m exploring an AI agent that connects board changes, firmware, tests and hardware debugging.', visual: 'embedded', caption: 'Proposed workflow' },
];
function Visual({ type }) {
  if (type === 'english') return <div className="overview-practice"><span>Make time.</span><strong>Keep<br/><em>practising.</em></strong><i /></div>;
  if (type === 'rewind') return <div className="overview-evidence"><div><span>Rewind</span><i/><i/><i/><b>Selected evidence</b></div><div><span>Your AI assistant</span><strong>✳</strong><b>Duet · Dot · Gemini</b></div></div>;
  if (type === 'camera') return <div className="overview-camera-art"><div className="overview-lens"/><span>Vision into words.</span></div>;
  if (type === 'uart') return <img className="overview-screenshot" src={sitePath('/images/uart-online.png')} width="2740" height="1902" alt="" loading="lazy" />;
  if (type === 'neo') return <div className="overview-network"><span>My Mac</span><i/><span className="overview-lan">Approved LAN</span><i/><span>Windows tools</span></div>;
  return <div className="overview-board"><span>Board change</span><div><b>Firmware</b><b>Test</b><b>Debug</b></div><i/><i/><i/></div>;
}
function ProjectCard({ project, status }) {
  return <a className={'overview-card overview-' + project.visual} href={'#' + project.id} aria-label={project.name + ' — ' + status + '. ' + project.description + ' Read the story.'}>
    <div className="overview-visual" aria-hidden="true"><Visual type={project.visual}/><span className="overview-caption">{project.caption}</span></div>
    <div className="overview-card-body"><span className={'overview-status ' + (status === 'Finished' ? 'is-finished' : 'is-ongoing')}>{status}</span><span className="overview-kind">{project.kind}</span><h4>{project.name}</h4><p>{project.description}</p><span className="overview-read">Read the story</span></div>
  </a>;
}
export default function ProjectOverview() {
  return <section id="projects" className="project-overview wrap" aria-labelledby="overview-title">
    <div className="overview-heading"><div><p className="eyebrow">My projects</p><h2 id="overview-title">What I’ve built.<br/><em>What I’m building.</em></h2></div><p>A quick look at the tools I’ve made and the ideas I’m working on now.</p></div>
    <div className="overview-group" aria-labelledby="finished-projects"><div className="overview-group-heading"><h3 id="finished-projects">Finished projects <span>4</span></h3><p>Built projects, including a camera prototype.</p></div><div className="overview-grid finished-grid">{finished.map(project => <ProjectCard key={project.id} project={project} status="Finished"/>)}</div></div>
    <div className="overview-group ongoing-group" aria-labelledby="ongoing-projects"><div className="overview-group-heading"><h3 id="ongoing-projects">Ongoing projects <span>2</span></h3><p>In active development or research.</p></div><div className="overview-grid ongoing-grid">{ongoing.map(project => <ProjectCard key={project.id} project={project} status="Ongoing"/>)}</div></div>
  </section>;
}
