import SongForm from './SongForm';
import { render, screen, fireEvent } from '@testing-library/react';

describe('SongForm component', () => {

    test('renders labelled input components', () => {
        render(<SongForm />);

        // check for labelled input fields
        expect(screen.getByLabelText(/Title/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Artist/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Year/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Favorite/i)).toBeInTheDocument();
    });

    test('renders the Add and Cancel buttons', () => {
        render(<SongForm />);

        // check for Add button
        const addButton = screen.getByRole('button', { name: /Add/i });
        expect(addButton).toBeInTheDocument();

        // check for Cancel button
        const cancelButton = screen.getByRole('button', { name: /Cancel/i });
        expect(cancelButton).toBeInTheDocument();
    });

    test('handles the change event correctly for input elements', () => {
        render(<SongForm />);

        const titleInput = screen.getByLabelText(/Title/i);
        const artistInput = screen.getByLabelText(/Artist/i);
        const yearInput = screen.getByLabelText(/Year/i);
        
        fireEvent.change(titleInput, { target: { value: 'Yesterday' } });
        fireEvent.change(artistInput, { target: { value: 'The Beatles' } });
        fireEvent.change(yearInput, { target: { value: '1965' } });

        expect(titleInput).toHaveValue('Yesterday');
        expect(artistInput).toHaveValue('The Beatles');
        expect(yearInput).toHaveValue(1965);
    });

    test('handles the click event correctly for the fourth input element', () => {
        render(<SongForm />);

        const faveInput = screen.getByLabelText(/Favorite/i);        
        fireEvent.click(faveInput);
        expect(faveInput).toBeChecked();
    });

    test('calls onAdd with updated values when form is submitted', () => {
        const handleSubmit = jest.fn();
        render(<SongForm onAdd={handleSubmit} />);

        const titleInput = screen.getByLabelText(/Title/i);
        const artistInput = screen.getByLabelText(/Artist/i);
        const yearInput = screen.getByLabelText(/Year/i);
        const faveInput = screen.getByLabelText(/Favorite/i);
        const addButton = screen.getByRole('button', { name: /Add/i });
        
        fireEvent.change(titleInput, { target: { value: 'Yesterday' } });
        fireEvent.change(artistInput, { target: { value: 'The Beatles' } });
        fireEvent.change(yearInput, { target: { value: '1965' } });
        fireEvent.click(faveInput);

        fireEvent.click(addButton);
        expect(handleSubmit).toHaveBeenCalledWith({
            title: 'Yesterday',
            artist: 'The Beatles',
            year: '1965',
            fave: true,
        });
    });

});
