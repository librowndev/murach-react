import './FormInput.css';

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    ref?: React.Ref<HTMLInputElement>;
}

const FormInput = 
    ({ label, name, value, onChange, ref, ...props } : FormInputProps) => (
    <>
        <label className="form-label" htmlFor={name}>{label}</label>
        <input
            className="form-input"
            type="text" 
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            {...props}
        />
    </>
);

export default FormInput;