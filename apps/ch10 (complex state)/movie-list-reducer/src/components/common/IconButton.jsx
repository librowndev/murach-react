import './IconButton.css';

const IconButton = ({ label, iconClass, onClick }) => {
    return (
        <button 
            className="icon-btn" 
            type="button"
            aria-label={label}
            title={label}
            onClick={onClick}>
            <i className={iconClass} aria-hidden="true"></i>
        </button>
    );
};

export default IconButton;