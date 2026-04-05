import { useTheme } from "../contexts/ThemeProvider";
import './ToggleTheme.css';

const ToggleTheme = () => {
    console.log("ToggleTheme rendered");

    const {theme, toggleTheme} = useTheme();

    const handleClick = () => {
        console.warn("ToggleTheme button clicked");
        toggleTheme();
    };

    return (
        <div className="toggle-theme">
            <p>Current theme: {theme}</p>
            <button onClick={handleClick}>Toggle Theme</button>
        </div>
    );
};

export default ToggleTheme;