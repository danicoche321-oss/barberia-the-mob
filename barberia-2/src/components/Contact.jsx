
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
                            Calle Libertad, 45<br />
                            Centro, Ciudad
                        </p>

                        <h3 style={{ color: 'var(--color-accent-primary)', marginBottom: '1rem' }}>HORARIO</h3>
                        <p>Lun - Vie: 10:00 - 21:00</p>
                        <p>Sáb: 10:00 - 15:00</p>
                    </div>

                    <div style={{ flex: '1 1 300px', minHeight: '300px', background: '#333', position: 'relative' }}>
                        {/* Fake Map */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d196839.27850550422!2d2.583920367204432!3d39.58987440939599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12979259c61ac753%3A0xc4c7595b15b57d54!2sPalma%2C%20Balearic%20Islands!5e0!3m2!1sen!2ses!4v1700000000000!5m2!1sen!2ses"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade">
                        </iframe>
                    </div>

                </div>

                <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                    <h3 style={{ marginBottom: '1rem' }}>SÍGUENOS EN INSTAGRAM</h3>
                    <a href="#" style={{ fontSize: '2rem', color: 'var(--color-accent-primary)', fontWeight: 'bold' }}>@THEMOB_BARBER</a>
                </div>

            </div>
        </section>
    );
};

export default Contact;
