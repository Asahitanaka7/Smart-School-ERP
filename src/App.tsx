import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Toaster } from 'sonner';
import LandingPage from '@/pages/LandingPage';
import AdminDashboard from '@/pages/AdminDashboard';
import StudentPanel from '@/pages/StudentPanel';
import TeacherPanel from '@/pages/TeacherPanel';
import ParentPanel from '@/pages/ParentPanel';
import FeeManagement from '@/pages/FeeManagement';
import AttendancePage from '@/pages/AttendancePage';
import ExamsPage from '@/pages/ExamsPage';
import TimetablePage from '@/pages/TimetablePage';
import NoticesPage from '@/pages/NoticesPage';
import SettingsPage from '@/pages/SettingsPage';

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/dashboard" component={AdminDashboard} />
      <Route path="/students" component={StudentPanel} />
      <Route path="/teachers" component={TeacherPanel} />
      <Route path="/parents" component={ParentPanel} />
      <Route path="/fees" component={FeeManagement} />
      <Route path="/attendance" component={AttendancePage} />
      <Route path="/exams" component={ExamsPage} />
      <Route path="/timetable" component={TimetablePage} />
      <Route path="/notices" component={NoticesPage} />
      <Route path="/settings" component={SettingsPage} />
      <Route>
        <div className="flex h-screen items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">404</h1>
            <p className="text-gray-500">Page Not Found</p>
          </div>
        </div>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL?.replace(/\/$/, '') || ''}>
        <Router />
        <Toaster richColors position="top-right" />
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;
