import { contact } from './contact';
const external = { target: '_blank', rel: 'noopener noreferrer' };
export default function ContactSection() {
  const channels = [
    { label: 'WhatsApp', value: contact.whatsapp.display, href: `https://wa.me/${contact.whatsapp.number}`, action: 'Message me', external: true },
    { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, action: 'Send me an email' },
    { label: 'LinkedIn', value: contact.linkedin.display, href: contact.linkedin.href, action: 'View my professional profile', external: true },
    { label: 'GitHub', value: contact.github.display, href: contact.github.href, action: 'Explore my repositories', external: true },
    { label: 'Zalo', value: contact.zalo.display, href: contact.zalo.href, action: 'Connect on Zalo', external: true },
  ];
  return <section id="contact" className="contact-section" aria-labelledby="contact-title"><div className="wrap contact-layout"><div className="contact-heading"><p className="eyebrow">Get in touch</p><h2 id="contact-title">Let’s<br/><em>connect.</em></h2><p>Talk about a project, share an idea, or say hello.</p></div><div className="contact-grid">{channels.map(channel=><a key={channel.label} className="contact-card" href={channel.href} {...(channel.external ? external : {})}><span className="contact-channel">{channel.label}</span><strong>{channel.value}</strong><span className="contact-action">{channel.action}</span></a>)}</div></div></section>;
}
