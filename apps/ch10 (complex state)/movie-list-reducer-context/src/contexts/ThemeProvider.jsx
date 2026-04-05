import { createContext, useContext, useState } from 'react'

// context object with no default values
const ThemeContext = createContext();

// custom hook to consume the context; throw error if used outside provider
const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
};

// provider component
const ThemeProvider = ({ children }) => {
    // state to manage the current theme
    const [theme, setTheme] = useState('light');

    // function to toggle between light and dark themes
    const toggleTheme = () => {
        setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
    };

    // object to assign to the value attribute
    const value = {
        theme,  
        toggleTheme
    };

    // provider component JSX
    return (
        <ThemeContext value={value}>
            {children}
        </ThemeContext>
    );
};

// export provider and custom hook
export { ThemeProvider, useTheme };