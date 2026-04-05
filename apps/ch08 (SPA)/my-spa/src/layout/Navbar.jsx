import { NavLink } from 'react-router-dom'; 
import './Navbar.css'; 

// NavLink automatically adds active class to match the current URL

const Navbar = () => (
    <nav className="navbar">
        <div className="nav-menu">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/about">About</NavLink>
        </div>
    </nav>
);

export default Navbar;