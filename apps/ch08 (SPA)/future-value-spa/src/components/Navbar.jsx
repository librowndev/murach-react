import { useState } from 'react';
import { NavLink } from 'react-router-dom'; 
import './Navbar.css'; 

const Navbar = ({ navData = [] }) => {
    // State variable to manage the menu state
    const [isExpanded, setIsExpanded] = useState(false);

    // event handler for menu button click
    const handleMenuClick = () => {
        // use the previous state to determine the new state
        setIsExpanded(prev => !prev);  
    };

    // get the icon based on the menu state
    const icon = (isExpanded) ? "✖" : "☰";

    // get the CSS classes based on the menu state
    const menuClass = (isExpanded) ? 'nav-menu show' : 'nav-menu';

    // function to close the menu when a link is clicked
    const closeMenu = () => setIsExpanded(false)

    return (
        <nav className="navbar">
            <button className="menu-button" aria-label="Toggle menu"
                onClick={handleMenuClick}>{icon}</button>
            <div className={menuClass}>
                {navData.map(item => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/'}
                        onClick={closeMenu}
                    >
                        {item.navText}
                    </NavLink>
                ))}
            </div>
        </nav>
    );
};

export default Navbar;