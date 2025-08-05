import React from 'react';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import { Github, Instagram, Linkedin, Youtube, Twitter, BookText } from 'lucide-react';


const SocialLink: React.FC<{ href: string, icon: React.ElementType, 'aria-label': string }> = ({ href, icon: Icon, 'aria-label': ariaLabel }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={ariaLabel}
    className="text-gray-400 hover:text-primary transition-colors"
  >
    <Icon size={20} />
  </a>
);

function App() {
  return (
    <div className="bg-base-100 text-gray-200 min-h-screen font-sans">
      <Header />
      <main className="p-4 sm:p-6 lg:p-8">
        <Dashboard />
      </main>
      <footer className="bg-base-200 text-center p-6 text-gray-400 border-t border-base-300">
        <div className="flex justify-center items-center gap-6 mb-4">
            <SocialLink href="https://hereandnowai.com/blog" icon={BookText} aria-label="Blog" />
            <SocialLink href="https://www.linkedin.com/company/hereandnowai/" icon={Linkedin} aria-label="LinkedIn" />
            <SocialLink href="https://instagram.com/hereandnow_ai" icon={Instagram} aria-label="Instagram" />
            <SocialLink href="https://github.com/hereandnowai" icon={Github} aria-label="GitHub" />
            <SocialLink href="https://x.com/hereandnow_ai" icon={Twitter} aria-label="X (formerly Twitter)" />
            <SocialLink href="https://youtube.com/@hereandnow_ai" icon={Youtube} aria-label="YouTube" />
        </div>
        <p className="text-sm italic">“designed with passion for innovation”</p>
        <div className="mt-4 text-xs space-y-1">
          <p>
            &copy; 2024 HERE AND NOW AI. All rights reserved.
          </p>
           <p>Developed by Sivakumar Pandian [AI Products Engineering Team]</p>
          <p className="opacity-70">Sensor data is simulated for demonstration purposes.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;