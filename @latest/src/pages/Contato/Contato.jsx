

function Contato() {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Mensagem enviada com sucesso! (Simulação)');
    };

    return (
        <div
            id="center"
            style={{
                padding: '40px 20px',
                maxWidth: '500px',
                margin: '0 auto',
                width: '100%',
                boxSizing: 'border-box',
            }}>
            <h1>Fale Conosco</h1>

            {/* Informações de contato */}
            <div style={{ marginBottom: '32px', textAlign: 'center', fontSize: '15px' }}>
                <p>📧 contato@techvanguard.com</p>
                <p>📞 (11) 99999-9999</p>
                <p>📍 São Paulo, SP</p>
            </div>

            {/* Formulário fictício */}
            <form
                onSubmit={handleSubmit}
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                    width: '100%',
                    textAlign: 'left',
                }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '14px', color: 'var(--text-h)' }}>Nome:</label>
                    <input
                        type="text"
                        required
                        style={inputStyle}
                        placeholder="Seu nome completo"
                    />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '14px', color: 'var(--text-h)' }}>E-mail:</label>
                    <input
                        type="email"
                        required
                        style={inputStyle}
                        placeholder="seuemail@exemplo.com"
                    />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '14px', color: 'var(--text-h)' }}>Mensagem:</label>
                    <textarea
                        rows="4"
                        required
                        style={{ ...inputStyle, resize: 'none' }}
                        placeholder="Como podemos ajudar seu negócio?"></textarea>
                </div>

                <button
                    type="submit"
                    className="counter"
                    style={{ width: '100%', cursor: 'pointer', marginTop: '10px' }}>
                    Enviar Mensagem
                </button>
            </form>
        </div>
    );
}

// Objeto de estilo inline simples para os campos do form
const inputStyle = {
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid var(--border)',
    background: 'var(--code-bg)',
    color: 'var(--text-h)',
    fontSize: '15px',
    fontFamily: 'var(--sans)',
};

export default Contato;
