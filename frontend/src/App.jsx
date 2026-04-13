import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Home from './pages/Home';
import DashboardLayout from './components/DashboardLayout';
import Dashboard from './pages/Dashboard';
import AddClient from './pages/AddClient';
import ClientList from './pages/ClientList';
import MilkEntry from './pages/MilkEntry';
import Billing from './pages/Billing';
import Reports from './pages/Reports';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/add-client" element={<AddClient />} />
          <Route path="/clients" element={<ClientList />} />
          <Route path="/milk-entry" element={<MilkEntry />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/reports" element={<Reports />} />
        </Route>
      </Routes>
      <Toaster position="top-right" />
    </Router>
  );
}

export default App;
