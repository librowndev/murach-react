import './CancelButton.css';

const CancelButton = ({ onClick }) => {
    return (
        <button className="button" onClick={onClick}>
            Cancel
        </button>
    );
};

export default CancelButton;