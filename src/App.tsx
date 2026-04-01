import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExecutiveSummary from './components/ExecutiveSummary';
import Concept from './components/Concept';
import Ecosystem from './components/Ecosystem';
import Infrastructure from './components/Infrastructure';
import Impact from './components/Impact';
import Investment from './components/Investment';
import Validation from './components/Validation';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <ExecutiveSummary />
      <Concept />
      <Ecosystem />
      <Infrastructure />
      <Impact />
      <Investment />
      <Validation />
      <Contact />
    </div>
  );
}

export default App;
