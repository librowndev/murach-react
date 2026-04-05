import styles from './AcceptButton.module.css';

const AcceptButton = ({ onClick }) => {
    return (
        <button className={styles.button} onClick={onClick}>
            Accept
        </button>
    );
};

export default AcceptButton;