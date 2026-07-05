import Home from './components/Home';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Navbar from './components/Navbar';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <Portfolio />
        <About />
      </main>
    </>
  );
}

export default App;
