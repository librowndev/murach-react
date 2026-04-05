import CalculatorForm from './CalculatorForm';
import { render, screen, fireEvent } from '@testing-library/react';

describe('CalculatorForm component', () => {
    test('updates input value as user types', () => {
        render(<CalculatorForm onSubmit={() => {}} />);

        const amount = screen.getByLabelText(/Monthly amount/i);
        fireEvent.change(amount, { target: { value: '100' } });
        expect(amount).toHaveValue(100);
    });
});