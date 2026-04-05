const FormButtons = ({ isEditing, isDeleting, onCancel }) => (
    <div className="flex flex-col sm:flex-row gap-2 w-full mt-5">
        <button type="submit" 
            className="border p-1 rounded-md bg-green-600 text-white hover:bg-green-800 w-full w-1/2">
            {isDeleting? 'Delete' : isEditing ? 'Update' : 'Add'}
        </button>
        {(isEditing || isDeleting) && (
            <button
                type="button"
                className="border p-1 bg-red-600 rounded-md text-white hover:bg-red-800 w-full w-1/2"
                onClick={onCancel}>
                Cancel
            </button>
        )}
    </div>
);

export default FormButtons;