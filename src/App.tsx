import { useEffect, useState } from 'react';
import { AdminView } from './components/AdminView';
import { AtlasView } from './components/AtlasView';
import { AuthView } from './components/AuthView';
import { CatalogView } from './components/CatalogView';
import { ConjugationView } from './components/ConjugationView';
import { CourseView } from './components/CourseView';
import { DashboardView } from './components/DashboardView';
import { DictionaryView } from './components/DictionaryView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { NewsView } from './components/NewsView';
import { PathwaysView } from './components/PathwaysView';
import { PricingView } from './components/PricingView';
import { COURSE_MAP } from './data/drcData';
import {
  AppView,
  DictionaryLanguage,
  SectionId,
  StudentEntitlement,
  StudentProfile,
  StudentProgress,
} from './types/education';
import { getStudentEntitlement } from './utils/billingStorage';
import {
  getActiveStudent,
  getLowBandwidthMode,
  getProgress,
  logoutStudent,
  recordLessonQuizCompletion,
  setLowBandwidthMode,
  toggleOfflineCourse,
  updateStudentProfile,
} from './utils/storage';

export default function App() {
  const [student, setStudent] = useState<StudentProfile | null>(() =>
    getActiveStudent()
  );
  const [progress, setProgress] = useState<StudentProgress>(() =>
    getProgress(getActiveStudent()?.id ?? null)
  );
  const [entitlement, setEntitlement] = useState<StudentEntitlement>(() =>
    getStudentEntitlement(getActiveStudent()?.id ?? null)
  );
  const [lowBandwidthMode, setLowBandwidth] = useState<boolean>(() =>
    getLowBandwidthMode()
  );
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [adsVersion, setAdsVersion] = useState(0);
  const [dictVersion, setDictVersion] = useState(0);

  const [view, setView] = useState<AppView>('home');
  const [selectedSection, setSelectedSection] = useState<SectionId | 'all'>('all');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [pricingCourseId, setPricingCourseId] = useState<string | null>(null);
  const [initialDictLanguage, setInitialDictLanguage] = useState<
    DictionaryLanguage | 'all'
  >('all');

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [view, selectedCourseId, selectedLessonId]);

  const bumpAdsVersion = () => setAdsVersion((v) => v + 1);
  const bumpDictVersion = () => setDictVersion((v) => v + 1);

  const handleNavigate = (nextView: AppView) => {
    if (nextView === 'catalog') {
      setSelectedCourseId(null);
      setSelectedLessonId(null);
    }
    if (nextView === 'dictionary') {
      setInitialDictLanguage('all');
    }
    setView(nextView);
  };

  const handleOpenDictionary = (language?: DictionaryLanguage) => {
    setInitialDictLanguage(language ?? 'all');
    setView('dictionary');
  };

  const handleOpenSection = (sectionId: SectionId) => {
    setSelectedSection(sectionId);
    setSelectedCourseId(null);
    setSelectedLessonId(null);
    setView('catalog');
  };

  const handleOpenCourse = (courseId: string, lessonId?: string) => {
    setSelectedCourseId(courseId);
    setSelectedLessonId(lessonId ?? null);
    setView('course');
  };

  const handleOpenPricing = (courseId?: string) => {
    setPricingCourseId(courseId ?? null);
    setView('pricing');
  };

  const handleToggleLowBandwidth = () => {
    setLowBandwidth((prev) => {
      const next = !prev;
      setLowBandwidthMode(next);
      return next;
    });
  };

  const handleToggleOffline = (courseId: string) => {
    const nextProgress = toggleOfflineCourse(student?.id ?? null, courseId);
    setProgress(nextProgress);
  };

  const handleCompleteQuiz = (params: {
    lessonId: string;
    courseId: string;
    sectionId: SectionId;
    score: number;
    total: number;
  }) => {
    const nextProgress = recordLessonQuizCompletion(student?.id ?? null, params);
    setProgress(nextProgress);
  };

  const handleAuthSuccess = (loggedStudent: StudentProfile) => {
    setStudent(loggedStudent);
    setProgress(getProgress(loggedStudent.id));
    setEntitlement(getStudentEntitlement(loggedStudent.id));
    setView('dashboard');
  };

  const handleUpdateProfile = (updated: StudentProfile) => {
    updateStudentProfile(updated);
    setStudent(updated);
  };

  const handleLogout = () => {
    logoutStudent();
    setStudent(null);
    setProgress(getProgress(null));
    setEntitlement(getStudentEntitlement(null));
    setView('home');
  };

  const activeCourse = selectedCourseId ? COURSE_MAP[selectedCourseId] : null;
  const pricingTargetCourse = pricingCourseId ? COURSE_MAP[pricingCourseId] ?? null : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF7] text-[#1A1916]">
      <Header
        currentView={view}
        student={student}
        onNavigate={handleNavigate}
      />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 pb-8">
        {view === 'home' && (
          <HomeView
            student={student}
            progress={progress}
            lowBandwidthMode={lowBandwidthMode}
            isOnline={isOnline}
            adsVersion={adsVersion}
            onStatsChange={bumpAdsVersion}
            onToggleLowBandwidth={handleToggleLowBandwidth}
            onOpenSection={handleOpenSection}
            onOpenCourse={(id) => handleOpenCourse(id)}
            onOpenDictionary={() => handleOpenDictionary()}
            onOpenAtlas={() => handleNavigate('atlas')}
            onOpenPathways={() => handleNavigate('pathways')}
            onOpenNews={() => handleNavigate('news')}
            onOpenAuth={() => handleNavigate('auth')}
            onOpenDashboard={() => handleNavigate('dashboard')}
          />
        )}

        {view === 'catalog' && (
          <CatalogView
            selectedSection={selectedSection}
            onSelectSection={setSelectedSection}
            progress={progress}
            entitlement={entitlement}
            lowBandwidthMode={lowBandwidthMode}
            isOnline={isOnline}
            adsVersion={adsVersion}
            onStatsChange={bumpAdsVersion}
            onOpenCourse={(id) => handleOpenCourse(id)}
            onOpenPricing={handleOpenPricing}
            onOpenDictionary={() => handleOpenDictionary()}
            onOpenConjugation={() => handleNavigate('conjugation')}
            onOpenAtlas={() => handleNavigate('atlas')}
            onToggleOffline={handleToggleOffline}
          />
        )}

        {view === 'atlas' && (
          <AtlasView
            onBackToCourses={() => handleNavigate('catalog')}
            onOpenDictionary={(language) => handleOpenDictionary(language)}
            onOpenConjugation={() => handleNavigate('conjugation')}
          />
        )}

        {view === 'conjugation' && (
          <ConjugationView
            onBackToCourses={() => handleNavigate('catalog')}
            onOpenConjugationCourse={() =>
              handleOpenCourse('langue-conjugaison-complete')
            }
            onOpenLocalConjugationCourse={() =>
              handleOpenCourse('langue-conjugaison-langues-locales')
            }
          />
        )}

        {view === 'dictionary' && (
          <DictionaryView
            student={student}
            dictVersion={dictVersion}
            initialLanguage={initialDictLanguage}
            onOpenAtlas={() => handleNavigate('atlas')}
            onDictionaryChanged={bumpDictVersion}
          />
        )}

        {view === 'pathways' && (
          <PathwaysView
            progress={progress}
            entitlement={entitlement}
            lowBandwidthMode={lowBandwidthMode}
            isOnline={isOnline}
            adsVersion={adsVersion}
            onStatsChange={bumpAdsVersion}
            onOpenCourse={(id) => handleOpenCourse(id)}
          />
        )}

        {view === 'news' && (
          <NewsView
            lowBandwidthMode={lowBandwidthMode}
            isOnline={isOnline}
            adsVersion={adsVersion}
            onStatsChange={bumpAdsVersion}
          />
        )}

        {view === 'pricing' && (
          <PricingView
            student={student}
            entitlement={entitlement}
            targetCourse={pricingTargetCourse}
            onBack={() =>
              setView(pricingTargetCourse ? 'course' : 'catalog')
            }
            onEntitlementUpdated={setEntitlement}
            onOpenTargetCourse={(courseId) => handleOpenCourse(courseId)}
          />
        )}

        {view === 'course' && activeCourse && (
          <CourseView
            course={activeCourse}
            initialLessonId={selectedLessonId}
            progress={progress}
            entitlement={entitlement}
            onBack={() => {
              setSelectedLessonId(null);
              setView('catalog');
            }}
            onToggleOffline={handleToggleOffline}
            onCompleteQuiz={handleCompleteQuiz}
            onSelectLesson={(lessonId) => setSelectedLessonId(lessonId)}
            onOpenPricing={handleOpenPricing}
            onOpenConjugation={() => handleNavigate('conjugation')}
          />
        )}

        {view === 'dashboard' && (
          <DashboardView
            student={student}
            progress={progress}
            entitlement={entitlement}
            lowBandwidthMode={lowBandwidthMode}
            onToggleLowBandwidth={handleToggleLowBandwidth}
            onOpenCourse={handleOpenCourse}
            onOpenPricing={() => handleOpenPricing()}
            onOpenAuth={() => handleNavigate('auth')}
            onUpdateProfile={handleUpdateProfile}
            onLogout={handleLogout}
          />
        )}

        {view === 'auth' && <AuthView onSuccess={handleAuthSuccess} />}

        {view === 'admin' && (
          <AdminView
            onAdsChanged={bumpAdsVersion}
            onDictionaryChanged={bumpDictVersion}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenSection={handleOpenSection}
      />
    </div>
  );
}
