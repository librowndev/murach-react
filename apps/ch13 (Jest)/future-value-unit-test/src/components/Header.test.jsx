import Header from './Header';
import { render, screen } from '@testing-library/react';

describe('Header component', () => {
    test('renders header', () => {
        render(<Header />);

        const header = screen.getByRole('banner');
        expect(header).toBeInTheDocument();
    });

    test('contains an h1 heading with the correct text', () => {
        render(<Header />);

        const h1 = screen.getByRole('heading', { 
            name: /Future Value/i,
            level: 1,
        });
        expect(h1).toBeInTheDocument();
    });
});