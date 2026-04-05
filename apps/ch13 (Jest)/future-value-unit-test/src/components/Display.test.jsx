import Display from './Display';
import { render, screen } from '@testing-library/react';

describe('Display component', () => {
    test('renders empty display when no props provided', () => {
        render(<Display />);

        const displayDiv = document.querySelector('.display');
        expect(displayDiv).toBeInTheDocument();
        expect(displayDiv).toBeEmptyDOMElement();
    });

    test('renders future value when value prop is provided', () => {
        render(<Display value={1234.56} />);

        const valueDiv = screen.getByText(/Future Value:/i);
        expect(valueDiv).toBeInTheDocument();
        expect(valueDiv).toHaveTextContent(/\$1,234.56/);
    });

    test('renders error message when errorMsg prop is provided', () => {
        const errorMsg = 'Invalid input';
        render(<Display errorMsg={errorMsg} />);

        const errorDiv = screen.getByText(errorMsg);
        expect(errorDiv).toBeInTheDocument();
        expect(errorDiv).toHaveClass('error');
    });

    test('does not render future value when error message is present', () => {
        render(<Display value={1000} errorMsg="Error" />);

        expect(screen.queryByText(/Future Value:/)).not.toBeInTheDocument();
        expect(screen.getByText('Error')).toBeInTheDocument();
    });

    test('handles zero values correctly', () => {
        render(<Display value={0} />);
        expect(screen.getByText(/\$0.00/)).toBeInTheDocument();
    });
});