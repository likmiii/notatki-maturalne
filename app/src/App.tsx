import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { TopicStudyPage } from './pages/TopicStudyPage';
import { TasksPage } from './pages/TasksPage';
import { FlashcardsPage } from './pages/FlashcardsPage';
import { CurriculumPage } from './pages/CurriculumPage';
import { CkeCheatSheetPage } from './pages/CkeCheatSheetPage';
import { AuthPage } from './pages/AuthPage';

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/temat/:topicId" element={<TopicStudyPage />} />
            <Route path="/zadania" element={<TasksPage />} />
            <Route path="/fiszki" element={<FlashcardsPage />} />
            <Route path="/podstawa" element={<CurriculumPage />} />
            <Route path="/sciaga" element={<CkeCheatSheetPage />} />
            <Route path="/konto" element={<AuthPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
