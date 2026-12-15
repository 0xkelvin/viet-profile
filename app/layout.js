import './globals.css';
export const metadata = {
 title: 'Viet Mai — Solving my own problems',
 description: 'I’m an embedded systems engineer building AI tools to solve my own problems—with the ambition to tackle much bigger ones.',
 robots: { index: false, follow: false },
};
export default function RootLayout({ children }) { return <html lang="en"><body>{children}</body></html>; }
