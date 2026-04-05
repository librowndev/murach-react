import './FormButtons.css';

interface FormButtonsProps {
    isEditing: boolean;
    isDeleting: boolean;
    onCancel: () => void;
}

const FormButtons = ({ isEditing, isDeleting, onCancel }: FormButtonsProps) => (
    <>
        <button type="submit" className="btn">
            {isDeleting? 'Delete' : isEditing ? 'Update' : 'Add'}
        </button>
        {(isEditing || isDeleting) && (
            <button type="button" className="btn" onClick={onCancel}>
                Cancel
            </button>
        )}
    </>
);

export default FormButtons;