import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { Quote } from './components/common/Quote';
import { Home } from './pages/home';
import { Work } from './pages/Work';
import { ProjectsPage } from './pages/ProjectsPage';
import { BlogPage } from './pages/blog/BlogPage';
import { BlogPost } from './pages/blog/BlogPost';
import { ResumePage } from './pages/resume/ResumePage';
import './App.css';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <div className="App">
      <Router>
        <ScrollToTop />
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <main className="App-body">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/resume" element={<ResumePage />} />
          </Routes>
          <div className="content-col">
            <Quote />
          </div>
        </main>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
