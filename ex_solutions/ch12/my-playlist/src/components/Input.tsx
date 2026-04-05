type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
    name: string;
    label: string;
}

const Input = ({ name, label, ...props}: InputProps) => (
    <div className="div">
        <label htmlFor={name}>{label}</label>
        <input 
            type="text" 
            id={name} 
            name={name} 
            {...props}
        />
    </div>
);

export default Input;