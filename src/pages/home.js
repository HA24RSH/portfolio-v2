import { Hero } from '../components/landing/Hero';
import { Experience } from '../components/landing/Experience';
import { Projects } from '../components/projects/Projects';
import { Blog } from '../components/landing/Blog';
import './Home.css';

export const Home = () => {
  return (
    <div className="home content-col">
      <Hero />
      <Experience />
      <Projects preview />
      <Blog />
    </div>
  );
};
