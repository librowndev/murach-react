import CalculatorForm from './CalculatorForm';
import { render, screen, fireEvent } from '@testing-library/react';

describe('CalculatorForm component', () => {
	test('renders form with labeled inputs and button', () => {
		render(<CalculatorForm />);

		const form = screen.getByRole('form', { name: /Calculator/ });
		expect(form).toBeInTheDocument();

        // input elements
		const amount = screen.getByLabelText(/Monthly amount/i);
		const years = screen.getByLabelText(/Number of years/i);
		const rate = screen.getByLabelText(/Interest rate/i);
		expect(amount).toBeInTheDocument();
		expect(years).toBeInTheDocument();
		expect(rate).toBeInTheDocument();

		const button = screen.getByRole('button', { name: /Calculate/i });
		expect(button).toBeInTheDocument();
	});

	test('updates input values as user types', () => {
		render(<CalculatorForm />);

		const amountInput = screen.getByLabelText(/Monthly amount/i);
		const yearsInput = screen.getByLabelText(/Number of years/i);
		const rateInput = screen.getByLabelText(/Interest rate/i);

		fireEvent.change(amountInput, { target: { value: '100' } });
		fireEvent.change(yearsInput, { target: { value: '10' } });
		fireEvent.change(rateInput, { target: { value: '5' } });

		expect(amountInput).toHaveValue(100);
		expect(yearsInput).toHaveValue(10);
		expect(rateInput).toHaveValue(5);
	});

	test('calls handleSubmit with numeric values when form is submitted', () => {
		const handleSubmit = jest.fn();
		render(<CalculatorForm onSubmit={handleSubmit} />);

		const amount = screen.getByLabelText(/Monthly amount/i);
		const years = screen.getByLabelText(/Number of years/i);
		const rate = screen.getByLabelText(/Interest rate/i);
		const button = screen.getByRole('button', { name: /Calculate/i });

		fireEvent.change(amount, { target: { value: '100' } });
		fireEvent.change(years, { target: { value: '1' } });
		fireEvent.change(rate, { target: { value: '0' } });
		fireEvent.click(button);

		expect(handleSubmit).toHaveBeenCalledTimes(1);
		expect(handleSubmit).toHaveBeenCalledWith(100, 1, 0);
	});
});