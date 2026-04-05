const Input = ({ name, label, ...props}) => (
    <div className="px-4 text-start">
        <label htmlFor={name} className="block mt-1">
            {label}
        </label>
        <input 
            className="border rounded-lg p-1 my-1 w-full"
            type="text" 
            id={name} 
            name={name} 
            {...props}
        />
    </div>
);

export default Input;