import logo from '../assets/logo.png';

const Team = () => {
    // const teamBg = "https://images.unsplash.com/photo-1593526613712-7b4b9a707230?q=80&w=2070&auto=format&fit=crop";

    return (
        <section id="team" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
            <div className="texture-overlay"></div>

            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>

                    <div style={{ position: 'relative' }}>
                        <div style={{
                            position: 'absolute',
                            top: '-20px',
                            left: '-20px',
                            width: '100%',
                            height: '100%',
                            border: '4px solid var(--color-accent-primary)',
                            zIndex: 0
                        }}></div>
                        <img
                            src={logo}
                            alt="The Mob Team"
                            style={{
                                width: '100%',
                                filter: 'invert(1)',
                                position: 'relative',
                                zIndex: 1,
                                padding: '2rem'
                            }}
                        />

                    </div>

                    <div>
                        <h2 style={{ marginBottom: '1.5rem', color: '#fff' }}>THE SQUAD</h2>
                        <p style={{ marginBottom: '2rem', fontSize: '1.2rem', color: '#ccc' }}>
                            No somos solo barberos. Somos arquitectos de estilo.
                            Cada corte es una declaración, cada visita es una experiencia.
                            En <span style={{ color: 'var(--color-accent-primary)', fontWeight: 'bold' }}>THE MOB</span>,
                            no vienes solo a cortarte el pelo, vienes a ser parte de la familia.
                        </p>

                        <ul style={{ marginBottom: '2rem' }}>
                            <li style={{ marginBottom: '1rem', borderBottom: '1px solid #333', paddingBottom: '0.5rem' }}>
                                <strong style={{ color: '#fff', fontSize: '1.2rem' }}>NOMBRE EJEMPLO 1</strong> <br />
                                <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>(PUESTO EJEMPLO)</span>
                            </li>
                            <li style={{ marginBottom: '1rem', borderBottom: '1px solid #333', paddingBottom: '0.5rem' }}>
                                <strong style={{ color: '#fff', fontSize: '1.2rem' }}>NOMBRE EJEMPLO 2</strong> <br />
                                <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>(PUESTO EJEMPLO)</span>
                            </li>
                        </ul>

                        <button className="btn-glitch" style={{ fontSize: '1rem', padding: '0.8rem 2rem' }}>
                            CONOCÉ AL EQUIPO
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Team;
