import './CountDisplay.css';

const CountDisplay = ({ count }) => {
    return (
        <p className="countDisplay">
            Current count: {count}
        </p>
    );
};

export default CountDisplay;