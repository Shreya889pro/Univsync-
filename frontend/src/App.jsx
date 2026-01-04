import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/landing/page';
import Login from './pages/auth/login/page';
import Register from './pages/auth/signup/page';
import Dashboard from './pages/dashboard/page';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
};

export default App;