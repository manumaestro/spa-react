
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
    return (
        <nav className="navbar">
            <div className="nav-logo">
                <Link to="/">🚀 TechVanguard</Link>
            </div>
            <div className="nav-links">
                {/* NavLink adiciona a classe 'active' automaticamente ao link da página atual */}
                <NavLink to="/" end>
                    Home
                </NavLink>
                <NavLink to="/sobre">Sobre</NavLink>
                <NavLink to="/servicos">Serviços</NavLink>
                <NavLink to="/extra">Equipe</NavLink>
                <NavLink to="/contato">Contato</NavLink>
            </div>
        </nav>
    );
}

export default Navbar;
