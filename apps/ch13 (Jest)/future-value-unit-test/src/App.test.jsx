import App from './App';
import { render, screen, fireEvent } from '@testing-library/react';
import { calcFutureValue } from './App';

describe('calcFutureValue', () => {
    test('calculates correct value for $100/month, 1 year, 12% rate', () => {
        const result = calcFutureValue(100, 1, 12);
        expect(result).toBeCloseTo(1280.93, 2);
    });

    test('calculates correct value for $100/month, 3 years, 3% rate', () => {
        const result = calcFutureValue(100, 3, 3);
        expect(result).toBeCloseTo(3771.46, 2);
    });

    test('calculates correct value when interest rate is 0', () => {
        const result = calcFutureValue(100, 2, 0);
        expect(result).toBe(2400); // 100 * 24 months
    });

    test('returns 0 when monthly amount is 0', () => {
        const result = calcFutureValue(0, 5, 6);
        expect(result).toBe(0);
    });

    test('returns 0 when years is 0', () => {
        const result = calcFutureValue(100, 0, 6);
        expect(result).toBe(0);
    });

    test('handles floating point input values', () => {        
        const result = calcFutureValue(50.5, 1.5, 5.5);
        expect(result).toBeGreaterThan(50.5 * 1.5);
    });

    test('returns Infinity for extremely large input', () => {
        const result = calcFutureValue(10000, 10000, 12);
        expect(result).toBe(Infinity);
    });
});

describe('App component', () => {
    describe('initial render', () => {
        test('renders main UI elements', () => {
            render(<App />);
            expect(screen.getByRole('banner')).toBeInTheDocument();
            expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
            expect(screen.getByRole('main')).toHaveClass('container');

            const form = screen.getByRole('form', { name: /Calculator/i });
            expect(form).toBeInTheDocument();
            expect(form.querySelectorAll('input')).toHaveLength(3);
            expect(screen.getByRole('button')).toBeInTheDocument();
        });

        test('initial render shows no future value or error', () => {
            render(<App />);
            expect(screen.queryByText(/Future Value:/i)).not.toBeInTheDocument();
            expect(screen.queryByText(/valid/i)).not.toBeInTheDocument();
        });
    });

    describe('workflows', () => {
        test('calculates and displays future value for valid input', () => {
            render(<App />);
            const monthlyInput = screen.getByLabelText(/Monthly amount/i);
            const yearsInput = screen.getByLabelText(/Number of years/i);
            const rateInput = screen.getByLabelText(/Interest rate/i);
            const button = screen.getByRole('button', { name: /Calculate/i });
            
            fireEvent.change(monthlyInput, { target: { value: '100' } });
            fireEvent.change(yearsInput, { target: { value: '3' } });
            fireEvent.change(rateInput, { target: { value: '3' } });
            fireEvent.click(button);
            
            expect(screen.queryByText(/\$3,771.46/)).toBeInTheDocument();
        });

        test('shows error and hides future value for invalid input', () => {
            render(<App />);
            const monthlyInput = screen.getByLabelText(/Monthly amount/i);
            const yearsInput = screen.getByLabelText(/Number of years/i);
            const rateInput = screen.getByLabelText(/Interest rate/i);
            const button = screen.getByRole('button', { name: /Calculate/i });
            
            fireEvent.change(monthlyInput, { target: { value: '-100' } });
            fireEvent.change(yearsInput, { target: { value: '10' } });
            fireEvent.change(rateInput, { target: { value: '5' } });
            fireEvent.click(button);
            
            expect(screen.queryByText(/enter valid/i)).toBeInTheDocument();
            expect(screen.queryByText(/Future Value:/i)).not.toBeInTheDocument();
        });

        test('does not submit or show future value if fields are empty', () => {
            render(<App />);
            const button = screen.getByRole('button', { name: /Calculate/i });
            fireEvent.click(button);
            expect(screen.queryByText(/Future Value:/)).not.toBeInTheDocument();
        });
    });
});