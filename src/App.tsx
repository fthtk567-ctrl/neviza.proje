import Sidebar from './components/Sidebar';
import Products from './components/Products';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main-content">
        <Products />
        <Testimonials />
        <Footer />
      </main>
    </div>
  );
}

export default App;
