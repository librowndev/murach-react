import { useTheme } from "../../contexts/ThemeProvider";
import './ToggleTheme.css';

const ToggleTheme = () => {
    // get values from theme context
    const {theme, toggleTheme} = useTheme();

    return (
        <div className="toggle-theme">
            <p>Current theme: {theme}</p>
            <button className="btn" onClick={toggleTheme}>Toggle Theme</button>
        </div>
    );
};

export default ToggleTheme;