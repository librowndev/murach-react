import './Footer.css';

const Footer = ({ appName } : {appName: string}) => (   
    <footer className="footer">
        <p>© {appName}. All rights reserved.</p>
    </footer>
);  

export default Footer;