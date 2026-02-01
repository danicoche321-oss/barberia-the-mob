import Hero from './components/Hero';
import Services from './components/Services';
import Team from './components/Team';
import Contact from './components/Contact';

function App() {
    return (
        <main>
            <Hero />
            <Services />
            <Team />
            <Contact />

            <footer style={{ textAlign: 'center', padding: '1rem', background: '#000', color: '#666' }}>
                &copy; 2025 THE MOB BARBERSHOP
            </footer>
        </main>
    );
}

export default App;
