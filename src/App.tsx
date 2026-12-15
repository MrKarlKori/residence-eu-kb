import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { ScrollToTop } from './hooks/useDeepLinkTarget';
import { AboutPage } from './pages/AboutPage';
import { FaqPage } from './pages/FaqPage';
import { GlossaryPage } from './pages/GlossaryPage';
import { HomePage } from './pages/HomePage';
import { LawsPage } from './pages/LawsPage';
import { MosPage } from './pages/MosPage';
import { PreparationsPage } from './pages/PreparationsPage';
import { StatsPage } from './pages/StatsPage';
import { UrzadPage } from './pages/UrzadPage';

export function AppRoutes() {
  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/laws" element={<LawsPage />} />
        <Route path="/preparations" element={<PreparationsPage />} />
        <Route path="/mos" element={<MosPage />} />
        <Route path="/urzad" element={<UrzadPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route path="/glossary" element={<GlossaryPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  );
}
