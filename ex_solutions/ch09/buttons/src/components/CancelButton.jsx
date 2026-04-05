import styles from './CancelButton.module.css';

const CancelButton = ({ onClick }) => {
    return (
        <button className={styles.button} onClick={onClick}>
            Cancel
        </button>
    );
};

export default CancelButton;