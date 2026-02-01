
const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--color-bg-primary)', padding: '2rem 0', borderTop: '1px solid #333', textAlign: 'center' }}>
            <div className="container">
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
                    &copy; {new Date().getFullYear()} Peluquería Equipo's. Todos los derechos reservados.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                    <a href="#" style={{ color: '#fff' }}>Instagram</a>
                    <a href="#" style={{ color: '#fff' }}>Facebook</a>
                    <a href="#" style={{ color: '#fff' }}>WhatsApp</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
