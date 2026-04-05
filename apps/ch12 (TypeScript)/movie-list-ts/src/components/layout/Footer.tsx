import './Footer.css';

interface FooterProps {
    text: string;
    children?: React.ReactNode;
}

const Footer = ({ text, children }: FooterProps) => (
    <footer className="footer">
        {children}
        <p>© {text}. All rights reserved.</p>
    </footer>
);

export default Footer;