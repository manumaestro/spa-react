
import './Card.css';

function Card({ title, description, badge }) {
    return (
        <div className="custom-card">
            {badge && <span className="card-badge">{badge}</span>}
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
}

export default Card;
