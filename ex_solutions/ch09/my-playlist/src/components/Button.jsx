const Button = ({ children, ...props}) => (
    <button 
        className="
            bg-indigo-800 text-white border rounded-lg 
            px-4 py-1
            hover:cursor-pointer hover:bg-transparent hover:text-black"
        {...props}>
        {children}
    </button>   
);

export default Button;