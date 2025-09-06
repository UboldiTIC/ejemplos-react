// import "./styles.css";
// import styles from "./Card.module.css";
// import styles from "./Card.module.scss";
import styles from "./Card.module.sass";


const Card = () => {
    return (
        // <div className="card">
        <div className={styles.card}>
            Soy una Card!
        </div>
    )
}

export default Card;