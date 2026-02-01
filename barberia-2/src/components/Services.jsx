
const ServiceCard = ({ title, price, description }) => (
    <div style={{
        background: 'var(--color-bg-secondary)',
        border: '1px solid #333',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'transform 0.3s ease',
        position: 'relative'
    }}
        onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-10px)';
            e.currentTarget.style.borderColor = 'var(--color-accent-primary)';
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.borderColor = '#333';
        }}
    >
        <div>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{title}</h3>
            <div style={{ width: '50px', height: '4px', backgroundColor: 'var(--color-accent-primary)', marginBottom: '1rem' }}></div>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>{description}</p>
        </div>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff', textAlign: 'right' }}>
            {price}
        </div>
    </div>
);

const Services = () => {
    return (
        <section id="services" className="section">
            <div className="container">
                <h2 style={{ marginBottom: '3rem', textAlign: 'center' }}>SERVICIOS <span style={{ color: 'var(--color-accent-primary)' }}>//</span></h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    <ServiceCard
                        title="CORTE CLASSIC"
                        price="18€"
                        description="Tijera y máquina. Acabado natural con navaja y peinado con productos premium."
                    />
                    <ServiceCard
                        title="FADE / DEGRADADO"
                        price="20€"
                        description="Degradado perfecto (Skin Fade, Razor Fade). Incluye perfilado de contornos."
                    />
                    <ServiceCard
                        title="ARREGLO DE BARBA"
                        price="12€"
                        description="Ritual de toalla caliente, perfilado a navaja, aceites esenciales y masaje."
                    />
                    <ServiceCard
                        title="PACK COMPLETO"
                        price="28€"
                        description="Corte + Barba. La experiencia definitiva 'The Mob'."
                    />
                    <ServiceCard
                        title="CORTE INFANTIL"
                        price="15€"
                        description="Para los pequeños gangsters (hasta 10 años). Estilo y paciencia."
                    />
                    <ServiceCard
                        title="ALISADO / COLOR"
                        price="Consultar"
                        description="Servicios técnicos personalizados. Consulta con nuestros especialistas."
                    />
                </div>
            </div>
        </section>
    );
};

export default Services;
