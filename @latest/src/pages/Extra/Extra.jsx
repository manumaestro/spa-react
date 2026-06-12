function Extra() {
    return (
        <div
            id="center"
            style={{
                padding: '40px 20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                flexGrow: 1,
            }}>
            <h1>Nossa Equipe</h1>
            <p style={{ marginBottom: '40px' }}>
                A mente criativa e técnica por trás de todas as nossas soluções digitais.
            </p>

            <div
                style={{
                    background: 'var(--code-bg)',
                    border: '2px solid var(--border)',
                    borderRadius: '24px',
                    padding: '40px',
                    maxWidth: '450px',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    boxShadow: 'var(--shadow)',
                    boxSizing: 'border-box',
                }}>
                <div style={{ fontSize: '64px', marginBottom: '16px' }}>👑</div>
                <h2 style={{ fontSize: '28px', marginBottom: '12px' }}>Manuela Maestro</h2>

                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        marginTop: '20px',
                        width: '100%',
                        alignItems: 'center',
                    }}>
                    <span
                        style={{
                            background: 'var(--accent)',
                            color: 'white',
                            padding: '6px 16px',
                            borderRadius: '20px',
                            fontSize: '14px',
                            fontWeight: 'bold',
                            width: '80%',
                            display: 'inline-block',
                        }}>
                        💻 Lead Developer
                    </span>
                    <span
                        style={{
                            background: 'var(--accent)',
                            color: 'white',
                            padding: '6px 16px',
                            borderRadius: '20px',
                            fontSize: '14px',
                            fontWeight: 'bold',
                            width: '80%',
                            display: 'inline-block',
                        }}>
                        🎨 UX/UI Designer
                    </span>
                    <span
                        style={{
                            background: 'var(--accent)',
                            color: 'white',
                            padding: '6px 16px',
                            borderRadius: '20px',
                            fontSize: '14px',
                            fontWeight: 'bold',
                            width: '80%',
                            display: 'inline-block',
                        }}>
                        ☁️ DevOps Engineer
                    </span>
                </div>
            </div>
        </div>
    );
}

export default Extra;
