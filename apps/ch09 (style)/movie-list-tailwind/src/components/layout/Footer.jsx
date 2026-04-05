const Footer = ({ text, children }) => (
    <footer className="bg-blue-200 h-fit col-span-3 rounded-b-lg">
        { children }
        <p className="p-3 text-center">© {text}. All rights reserved.</p>
    </footer>
);

export default Footer;