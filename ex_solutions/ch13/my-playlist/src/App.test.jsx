import App from './App';
import { render, screen, fireEvent } from '@testing-library/react';

describe('App component', () => {

    test('renders correctly initially', () => {
        render(<App />);
        expect(screen.getByRole('banner')).toBeInTheDocument();
        expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Add Song/i })).toBeInTheDocument();

        // initially, the form and its Cancel button should not be visible
        expect(screen.queryByText(/Cancel:/i)).not.toBeInTheDocument();
    });

    test('displays form if Add Song button is clicked', () => {
        render(<App />);
        const addButton = screen.getByRole('button', { name: /Add Song/i });
        fireEvent.click(addButton);
        expect(screen.getByRole('button', { name: /Add/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Cancel/i })).toBeInTheDocument();
    });

    test('adds song to playlist if data is entered and Add button is clicked', () => {    
        render(<App />);
        const addButton = screen.getByRole('button', { name: /Add Song/i });
        fireEvent.click(addButton);

        const titleInput = screen.getByLabelText(/Title/i);
        const artistInput = screen.getByLabelText(/Artist/i);
        const yearInput = screen.getByLabelText(/Year/i);

        fireEvent.change(titleInput, { target: { value: "Don't Let Me Down" } });
        fireEvent.change(artistInput, { target: { value: 'The Beatles' } });
        fireEvent.change(yearInput, { target: { value: '1969' } });

        const submitButton = screen.getByRole('button', { name: /Add/i });
        fireEvent.click(submitButton);

        // check that the new song appears in the playlist
        expect(screen.getByText(/Don't Let Me Down/i)).toBeInTheDocument();
        expect(screen.getByText(/The Beatles/i)).toBeInTheDocument();
        expect(screen.getByText(/1969/i)).toBeInTheDocument();
    });        
});