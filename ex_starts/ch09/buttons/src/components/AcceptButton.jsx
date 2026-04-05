import './AcceptButton.css';

const AcceptButton = ({ onClick }) => {
    return (
        <button className="button" onClick={onClick}>
            Accept
        </button>
    );
};

export default AcceptButton;