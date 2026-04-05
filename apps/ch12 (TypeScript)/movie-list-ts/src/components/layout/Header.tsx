import './Header.css';

const Header = ({ text }: { text: string }) => (
    <header className="header">
        <h1>{text}</h1>
    </header>
);

export default Header;