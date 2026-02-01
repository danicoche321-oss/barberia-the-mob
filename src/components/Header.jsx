import { useState, useEffect } from 'react';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <header style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1000,
            padding: '1rem 0',
            transition: 'background-color 0.3s ease, padding 0.3s ease',
            backgroundColor: scrolled ? 'rgba(0,0,0,0.9)' : 'transparent',
            backdropFilter: scrolled ? 'blur(10px)' : 'none',
            borderBottom: scrolled ? '1px solid #333' : 'none'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', fontFamily: 'var(--font-family-serif)', color: 'var(--color-accent-primary)' }}>
                    EQUIPO'S
                </div>
                <nav>
                    <ul style={{ display: 'flex', gap: '2rem' }}>
                        <li><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ background: 'none', color: '#fff', fontSize: '1rem' }}>Inicio</button></li>
                        <li><button onClick={() => scrollTo('about')} style={{ background: 'none', color: '#fff', fontSize: '1rem' }}>Nosotros</button></li>
                        <li><button onClick={() => scrollTo('services')} style={{ background: 'none', color: '#fff', fontSize: '1rem' }}>Servicios</button></li>
                        <li><button onClick={() => scrollTo('contact')} style={{ background: 'none', color: '#fff', fontSize: '1rem' }}>Contacto</button></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
