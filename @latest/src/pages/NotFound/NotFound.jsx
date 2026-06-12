
import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <div id="center" style={{ padding: '60px 20px' }}>
            <h1 style={{ fontSize: '80px', color: 'var(--accent)', margin: '0' }}>404</h1>
            <h2>Página Não Encontrada</h2>
            <p style={{ marginBottom: '32px', maxWidth: '400px' }}>
                O link que você tentou acessar não existe ou foi movido para outro endereço.
            </p>
            {/* Botão reutilizando a classe estilizada .counter fornecida pelo colega */}
            <Link to="/" className="counter" style={{ textDecoration: 'none' }}>
                🏠 Voltar para o Início
            </Link>
        </div>
    );
}

export default NotFound;
