import aboutImg from '../assets/about-img.png';

const About = () => {
    return (
        <section className="section" id="about">
            <div className="container">
                <div className="grid grid-2" style={{ alignItems: 'center' }}>
                    <div>
                        <h2 style={{ color: 'var(--color-accent-primary)' }}>Nuestra Historia</h2>
                        <h3 style={{ marginBottom: '1.5rem', color: '#fff' }}>19 Años de Experiencia y Pasión</h3>
                        <p style={{ marginBottom: '1rem' }}>
                            En Peluquería Equipo's, lo que más nos preocupa es la salud de tu cabello.
                            Con casi dos décadas de trayectoria en Palma de Mallorca, hemos perfeccionado el arte
                            de entender y realzar tu belleza natural.
                        </p>
                        <p style={{ marginBottom: '2rem' }}>
                            Nos especializamos en extensiones, cambios radicales de color, y tratamientos
                            de recuperación capilar. Nuestro equipo se mantiene a la vanguardia de las últimas
                            tendencias y técnicas para ofrecerte siempre lo mejor.
                        </p>
                        <button className="btn-primary">Conócenos Mejor</button>
                    </div>
                    <div style={{ position: 'relative' }}>
                        <div style={{
                            position: 'absolute',
                            top: '-20px',
                            left: '-20px',
                            width: '100%',
                            height: '100%',
                            border: '2px solid var(--color-accent-primary)',
                            zIndex: 0
                        }}></div>
                        <img
                            src={aboutImg}
                            alt="Herramientas de barbería"
                            style={{
                                width: '100%',
                                borderRadius: '4px',
                                position: 'relative',
                                zIndex: 1,
                                boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
                            }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
