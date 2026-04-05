import './Header.css';

type HeaderProps = {
    appName: string;
    children: React.ReactNode;
}

const Header = ({ appName, children }: HeaderProps) => (
    <header className="header">
        <h1>{appName}</h1>
        {children}
    </header>
);

export default Header;