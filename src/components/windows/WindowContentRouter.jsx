import AboutWindow from './AboutWindow';
import ProjectsWindow from './ProjectsWindow';
import ResumeWindow from './ResumeWindow';
import ContactWindow from './ContactWindow';
import PhaseModuleWindow from './PhaseModuleWindow';

export default function WindowContentRouter({ appId, onOpenApp, reducedMotion }) {
  switch (appId) {
    case 'about':
      return <AboutWindow />;
    case 'projects':
      return <ProjectsWindow reducedMotion={reducedMotion} />;
    case 'resume':
      return <ResumeWindow />;
    case 'contact':
      return <ContactWindow />;
    case 'github':
    case 'graph':
    case 'assistant':
      return <PhaseModuleWindow appId={appId} reducedMotion={reducedMotion} />;
    default:
      return null;
  }
}
