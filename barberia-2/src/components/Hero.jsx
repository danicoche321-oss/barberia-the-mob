import heroBg from '../assets/hero-bg.png';

const Hero = () => {
    return (
        <section
            style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.7)), url(${heroBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '100vh',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            <div className="container" style={{ position: 'relative', zIndex: 10, textAlign: 'left' }}>
                <h2 style={{
                    color: 'var(--color-accent-primary)',
                    fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                    marginBottom: '0.5rem',
                    textShadow: '2px 2px 0px rgba(0,0,0,0.8)'
                }}>
                    EST. 2025
                </h2>
                <h1 style={{
                    color: '#fff',
                    marginBottom: '2rem',
                    textShadow: '4px 4px 0px #000',
                    maxWidth: '900px',
                    lineHeight: '0.9'
                }}>
                    THE MOB <br />
                    <span style={{ color: 'transparent', WebkitTextStroke: '2px #fff' }}>BARBERSHOP</span>
                </h1>

                <p style={{
                    color: '#e0e0e0',
                    maxWidth: '600px',
                    fontSize: '1.2rem',
                    marginBottom: '3rem',
                    background: 'rgba(0,0,0,0.6)',
                    padding: '1rem',
                    borderLeft: '4px solid var(--color-accent-primary)'
                }}>
                    DONDE EL ESTILO SE ENCUENTRA CON LA TRADICIÓN.
                    CORTESCLÁSICOS, ESTILO URBANO.
                </p>

                <button className="btn-glitch" onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}>
                    RESERVÁ YA
                </button>
            </div>

            {/* Decorative elements */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: '30%',
                height: '10px',
                backgroundColor: 'var(--color-accent-primary)'
            }}></div>
        </section>
    );
};

export default Hero;
