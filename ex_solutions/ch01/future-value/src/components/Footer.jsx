import "./Footer.css";

const today = new Date();
const year = today.getFullYear();

const Footer = ({ appName }) => {
    return (
        <footer className="footer">
            <small>&copy; {year} {appName}</small>
        </footer>
    );
};

export default Footer;