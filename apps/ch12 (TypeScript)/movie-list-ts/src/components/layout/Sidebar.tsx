import "./Sidebar.css";

const Sidebar = ({ children }: { children: React.ReactNode }) => (
    <aside className="side-content">
        {children}
    </aside>
);

export default Sidebar;