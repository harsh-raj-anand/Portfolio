import { MotionConfig } from 'motion/react';
import { lazy, Suspense, useCallback, useState } from 'react';
import { AmbientBackground } from './components/common/AmbientBackground';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AboutSection } from './components/sections/AboutSection';
import { CertificationsSection } from './components/sections/CertificationsSection';
import { ContactSection } from './components/sections/ContactSection';
import { EducationSection } from './components/sections/EducationSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { TrainingSection } from './components/sections/TrainingSection';
import { ThemeProvider } from './context/ThemeContext';
import { certificationsData } from './data/certifications';
import { useTileSpotlight } from './hooks/useTileSpotlight';
import type { CertificateItem, ProjectItem } from './types/portfolio';

const ProjectDetailModal = lazy(() => import('./components/ui/ProjectDetailModal'));
const CertificateModal = lazy(() => import('./components/ui/CertificateModal'));

export default function App() {
  useTileSpotlight();
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [hasLoadedProjectModal, setHasLoadedProjectModal] = useState(false);
  const [activeCertState, setActiveCertState] = useState<{
    certificate: CertificateItem | null;
    list: CertificateItem[];
  }>({ certificate: null, list: certificationsData });
  const [hasLoadedCertModal, setHasLoadedCertModal] = useState(false);

  const handleSelectProject = useCallback((project: ProjectItem) => {
    setHasLoadedProjectModal(true);
    setActiveProject(project);
  }, []);

  const handleSelectCertificate = useCallback(
    (certificate: CertificateItem, orderedList: CertificateItem[]) => {
      setHasLoadedCertModal(true);
      setActiveCertState({ certificate, list: orderedList });
    },
    [],
  );

  const handleOpenCertificateById = useCallback((certificateId: string) => {
    const found = certificationsData.find((item) => item.id === certificateId);
    if (found) {
      setHasLoadedCertModal(true);
      setActiveCertState({ certificate: found, list: certificationsData });
    }
  }, []);

  const currentCertIndex = activeCertState.certificate
    ? activeCertState.list.findIndex((item) => item.id === activeCertState.certificate?.id)
    : -1;

  const handlePrevCert = useCallback(() => {
    setActiveCertState((prev) => {
      if (!prev.certificate || prev.list.length <= 1) return prev;
      const idx = prev.list.findIndex((item) => item.id === prev.certificate?.id);
      const nextIdx = (idx - 1 + prev.list.length) % prev.list.length;
      return { ...prev, certificate: prev.list[nextIdx] };
    });
  }, []);

  const handleNextCert = useCallback(() => {
    setActiveCertState((prev) => {
      if (!prev.certificate || prev.list.length <= 1) return prev;
      const idx = prev.list.findIndex((item) => item.id === prev.certificate?.id);
      const nextIdx = (idx + 1) % prev.list.length;
      return { ...prev, certificate: prev.list[nextIdx] };
    });
  }, []);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <div className="relative isolate flex min-h-svh flex-col bg-bg-primary text-text-primary">
          <AmbientBackground />
          <Navbar />

          <main id="main-content" className="flex-1">
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection onSelectProject={handleSelectProject} />
            <TrainingSection onOpenCertificateById={handleOpenCertificateById} />
            <EducationSection />
            <CertificationsSection onSelectCertificate={handleSelectCertificate} />
            <ContactSection />
          </main>

          <Footer />
        </div>

        <Suspense fallback={null}>
          {hasLoadedProjectModal && (
            <ProjectDetailModal
              project={activeProject}
              onClose={() => setActiveProject(null)}
            />
          )}
          {hasLoadedCertModal && (
            <CertificateModal
              certificate={activeCertState.certificate}
              onClose={() => setActiveCertState((prev) => ({ ...prev, certificate: null }))}
              onPrev={activeCertState.list.length > 1 ? handlePrevCert : undefined}
              onNext={activeCertState.list.length > 1 ? handleNextCert : undefined}
              positionLabel={
                currentCertIndex >= 0
                  ? `${currentCertIndex + 1} / ${activeCertState.list.length}`
                  : undefined
              }
            />
          )}
        </Suspense>
      </MotionConfig>
    </ThemeProvider>
  );
}
