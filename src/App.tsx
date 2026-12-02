import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100">
      <Navbar onOpenResumeModal={() => setResumeModalOpen(true)} />

      <main>
        <HeroSection onOpenResumeModal={() => setResumeModalOpen(true)} />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ResumeSection />
        <ContactSection onShowToast={(msg) => setToastMessage(msg)} />
      </main>

      <Footer />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-lg border border-[#38BDF8]/50 bg-[#111827] px-4 py-3 text-sm font-medium text-white shadow-xl no-print"
        >
          <Check className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
