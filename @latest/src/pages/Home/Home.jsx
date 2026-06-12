import Card from '../../components/Card/Card';

function Home() {
    const destaques = [
        {
            id: 1,
            titulo: 'Inovação',
            desc: 'Criamos soluções modernas com tecnologias de ponta do mercado.',
        },
        {
            id: 2,
            titulo: 'Resultados',
            desc: 'Foco total na experiência do usuário e na conversão do seu negócio.',
        },
        {
            id: 3,
            titulo: 'Suporte 24/7',
            desc: 'Nossa equipe estará disponível sempre que você precisar de auxílio.',
        },
    ];

    return (
        <div id="center" style={{ padding: '40px 20px' }}>
            <div className="ticks"></div>
            <h1>Transforme suas ideias em realidade digital</h1>

            <p
                style={{
                    maxWidth: '600px',
                    margin: '0 auto 40px',
                    textAlign: 'center',
                    lineHeight: '150%',
                }}>
                Desenvolvemos ecossistemas web robustos, performáticos e escaláveis para impulsionar
                a presença digital da sua marca.
            </p>

            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '20px',
                    width: '100%',
                    boxSizing: 'border-box',
                    padding: '0 20px',
                }}>
                {destaques.map((item) => (
                    <Card key={item.id} title={item.titulo} description={item.desc} />
                ))}
            </div>
        </div>
    );
}

export default Home;
