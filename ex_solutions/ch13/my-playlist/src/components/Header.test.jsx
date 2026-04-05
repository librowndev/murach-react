import Header from './Header';
import { render, screen } from '@testing-library/react';

describe('Header component', () => {

    test('renders header', () => {
        render(<Header appName="Test App">Welcome!</Header>);

        const header = screen.getByRole('banner');
        expect(header).toBeInTheDocument();
    });

    test('renders heading with correct text', () => {
        render(<Header appName="Test App">Welcome!</Header>);


        const heading = screen.getByRole('heading', { name: "Test App" });
        expect(heading).toBeInTheDocument();
    });
});
