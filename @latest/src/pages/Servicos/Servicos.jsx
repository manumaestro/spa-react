
import Card from '../../components/Card/Card';

function Servicos() {
    // Array de objetos simulando os serviços prestados pela agência
    const listaServicos = [
        {
            id: 1,
            nome: 'Desenvolvimento Web',
            desc: 'Aplicações SPA rápidas criadas com React e otimizadas para motores de busca.',
            tag: 'Popular',
        },
        {
            id: 2,
            nome: 'UI/UX Design',
            desc: 'Prototipagem de interfaces modernas e intuitivas focadas na conversão de usuários.',
        },
        {
            id: 3,
            nome: 'E-commerce Eficiente',
            desc: 'Lojas virtuais seguras integradas com os principais meios de pagamento atuais.',
        },
        {
            id: 4,
            nome: 'Consultoria DevOps',
            desc: 'Configuração de ambientes na nuvem escaláveis e pipelines de deploy automatizados.',
        },
    ];

    return (
        <div id="center" style={{ padding: '40px 20px' }}>
            <h1>Nossos Serviços</h1>
            <p style={{ marginBottom: '40px' }}>
                Soluções sob medida para o crescimento do seu ecossistema digital.
            </p>

            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '20px',
                    width: '100%',
                    padding: '0 20px',
                    boxSizing: 'border-box',
                }}>
                {listaServicos.map((servico) => (
                    <Card
                        key={servico.id}
                        title={servico.nome}
                        description={servico.desc}
                        badge={servico.tag}
                    />
                ))}
            </div>
        </div>
    );
}

export default Servicos;
