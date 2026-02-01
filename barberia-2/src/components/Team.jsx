import teamBg from '../assets/team-bg.png';

const Team = () => {
    return (
        <section id="team" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
            <div className="texture-overlay"></div>

            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>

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
                            src={teamBg}
                            alt="The Mob Team"
                            style={{
                                width: '100%',
                                filter: 'grayscale(100%) contrast(1.2)',
                                position: 'relative',
                                zIndex: 1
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
                                <strong style={{ color: '#fff', fontSize: '1.2rem' }}>DANI "EL JEFE"</strong> <br />
                                <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>MASTER BARBER / COLORIST</span>
                            </li>
                            <li style={{ marginBottom: '1rem', borderBottom: '1px solid #333', paddingBottom: '0.5rem' }}>
                                <strong style={{ color: '#fff', fontSize: '1.2rem' }}>ALEX "RAZOR"</strong> <br />
                                <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>FADE SPECIALIST</span>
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
