import './ChangeFavorite.css';

const ChangeFavorite = ({ onChangeFave }) => {
    console.log("ChangeFavorite rendered");

    return (
        <button className="fave" onClick={onChangeFave}>
            Change Favorite
        </button>
    );
};

export default ChangeFavorite;