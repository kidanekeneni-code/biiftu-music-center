import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LandingPage } from './components/LandingPage';
import {
  AboutPage,
  AnnouncementsPage,
  ContactPage,
  CoursesPage,
  WorksPage,
} from './components/VisitorPages';
import { RegisterPage, SignInPage } from './components/AuthPages';
import { StudentDashboard } from './components/StudentDashboard';
import { TeacherDashboard } from './components/TeacherDashboard';
import { AdminDashboard } from './components/AdminDashboard';

const AppRouter: React.FC = () => {
  const { page, currentUser } = useStore();

  const renderMain = () => {
    switch (page) {
      case 'home':
        return <LandingPage />;
      case 'about':
        return <AboutPage />;
      case 'courses':
        return <CoursesPage />;
      case 'announcements':
        return <AnnouncementsPage />;
      case 'works':
        return <WorksPage />;
      case 'contact':
        return <ContactPage />;
      case 'register':
        return <RegisterPage />;
      case 'signin':
        return <SignInPage />;
      case 'dashboard':
        if (!currentUser) return <SignInPage />;
        if (currentUser.role === 'admin') return <AdminDashboard />;
        if (currentUser.role === 'teacher') return <TeacherDashboard />;
        return <StudentDashboard />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-[#F5F2EB]">
      <Header />
      <main className="flex-1">{renderMain()}</main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <AppRouter />
    </StoreProvider>
  );
}
