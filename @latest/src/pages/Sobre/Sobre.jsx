

function Sobre() {
    return (
        <div
            id="center"
            style={{
                padding: '40px 20px',
                textAlign: 'left',
                maxWidth: '800px',
                margin: '0 auto',
            }}>
            <h1>Sobre Nós</h1>
            <p style={{ marginBottom: '32px', fontSize: '19px' }}>
                A TechVanguard nasceu em 2026 com o propósito de simplificar a tecnologia para
                empresas em crescimento. Unimos design centrado no usuário e engenharia de software
                eficiente para entregar produtos que resolvem problemas reais.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div>
                    <h2>🎯 Missão</h2>
                    <p>
                        Empoderar marcas através de experiências digitais de alto impacto e
                        desempenho.
                    </p>
                </div>
                <div>
                    <h2>👁️ Visão</h2>
                    <p>
                        Ser a consultoria de tecnologia líder em inovação, reconhecida pela
                        excelência técnica e agilidade.
                    </p>
                </div>
                <div>
                    <h2>💎 Valores</h2>
                    <p>
                        Transparência, foco nos resultados, melhoria contínua, paixão pelo código
                        bem escrito e diversidade.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Sobre;
