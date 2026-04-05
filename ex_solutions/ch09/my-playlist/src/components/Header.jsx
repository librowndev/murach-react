const Header = ({ appName, children }) => (
    <header className="text-center bg-indigo-800 text-white rounded-t-lg">
        <h1 className="text-5xl py-3">{appName}</h1>
        {children}
    </header>
);

export default Header;