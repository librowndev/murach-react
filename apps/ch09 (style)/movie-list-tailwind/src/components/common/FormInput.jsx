const FormInput = ( {ref, label, name, value, onChange, ...props} ) => (
    <>
        <label className="block text-lg mt-2" htmlFor={name}>{label}</label>
        <input
            ref={ref}  // assign ref here
            className="block w-full bg-white border border-gray-400 rounded-md p-2"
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