import "./Main.css";

const Main = ({ children }: { children: React.ReactNode }) => (
    <main className="main-content">
        {children}
    </main>
);

export default Main;