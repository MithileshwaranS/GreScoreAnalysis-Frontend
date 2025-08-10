import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RegistrationForm from './components/RegistrationForm';
import Profile from './pages/Profile';
import SideBar from './components/SideBar';
import Home from './pages/Home';
import WelcomeMessage from './pages/WelcomeMessage';
import UniversityPage from './pages/University';
import GREAnalytics from './pages/GREAnalytics';




function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RegistrationForm />} />
        <Route path="/dashboard" element={<SideBar />}>
        <Route index element={<WelcomeMessage />} />
          <Route path="profile" element={<Profile/>} />
          <Route path="home" element={<Home/>} />
          <Route path="University" element={<UniversityPage/>} />
          <Route path="analytics" element={<GREAnalytics/>} />

          

          {/* Add more nested routes as needed */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;