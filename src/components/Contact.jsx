
const Contact = () => {
    return (
        <section id="contact" className="section" style={{ background: 'var(--color-bg-secondary)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h2>CONTACTO</h2>
                    <div style={{ width: '100px', height: '4px', background: 'var(--color-accent-primary)', margin: '1rem auto' }}></div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>

                    <div style={{ flex: '1 1 300px', background: 'var(--color-bg-primary)', padding: '2rem', border: '1px solid #333' }}>
                        <h3 style={{ color: 'var(--color-accent-primary)', marginBottom: '1rem' }}>UBICACIÓN</h3>
                        <p style={{ marginBottom: '2rem', fontSize: '1.2rem' }}>
                            Carrer de l'Ametler, 9<br />
                            Llevant, 07008 Palma<br />
                            Illes Balears
                        </p>

                        <h3 style={{ color: 'var(--color-accent-primary)', marginBottom: '1rem' }}>HORARIO</h3>
                        <p>Lun - Sáb: 9:00 - 20:00</p>
                        <p>Domingo: Cerrado</p>

                        <h3 style={{ color: 'var(--color-accent-primary)', marginBottom: '1rem', marginTop: '2rem' }}>EMAIL</h3>
                        <p>themobbarbershop@gmail.com</p>
                    </div>

                    <div style={{ flex: '1 1 300px', minHeight: '300px', background: '#333', position: 'relative' }}>
                        <iframe
                            src="https://maps.google.com/maps?q=Carrer+de+l'Ametler,+9,+Llevant,+07008+Palma,+Illes+Balears&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade">
                        </iframe>
                    </div>

                </div>

                <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>SÍGUENOS</h3>
                    <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center' }}>
                        <a href="https://www.instagram.com/themobbarbershop/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-primary)', transition: 'transform 0.2s' }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                            </svg>
                        </a>
                        <a href="https://www.facebook.com/themobbarbershop" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-primary)', transition: 'transform 0.2s' }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                            </svg>
                        </a>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Contact;
