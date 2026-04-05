import { useState } from 'react';
import { calculateFutureValue } from '../utils/calculations';
import './Calculator.css'; 

const Calculator = ({ onAddToHistory }) => {
    // State variables
    const [amount, setAmount] = useState('');
    const [years, setYears] = useState('');
    const [rate, setRate] = useState('');
    const [futureValue, setFutureValue] = useState('');

    // event handler for form submission
    const handleSubmit = (e) => {
        // prevent default form submission
        e.preventDefault();

        // validate user input
        if (
            isNaN(amount) || isNaN(years) || isNaN(rate) ||
            amount < 0 || years < 0 || rate < 0
        ) {
            setFutureValue("Please enter valid non-negative numbers.");
            return;
        }

        // calculate and display the future value
        const fv = calculateFutureValue(amount, years, rate);
        setFutureValue(fv.toFixed(2));

        // call the function passed via props to add to history
        onAddToHistory(amount, years, rate, fv);
    };

    return (
        <div className="content">
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="amount">Monthly amount</label>
                    <input 
                        type="number" 
                        id="amount" 
                        name="amount" 
                        value={amount} 
                        onChange={(e) => setAmount(+e.target.value)} 
                        required 
                        autoFocus 
                    />
                </div>         

                <div>
                    <label htmlFor="years">Number of years</label>
                    <input 
                        type="number" 
                        id="years" 
                        name="years" 
                        value={years} 
                        onChange={(e) => setYears(+e.target.value)} 
                        required 
                    />
                </div>        

                <div>
                    <label htmlFor="rate">Interest rate</label>
                    <input 
                        type="number" 
                        id="rate" 
                        name="rate" 
                        value={rate} 
                        onChange={(e) => setRate(+e.target.value)} 
                        required 
                    />
                </div>

                <div>
                    <label htmlFor="future-value">Future value</label>
                    <input 
                        type="text" 
                        id="future-value" 
                        name="future-value" 
                        value={futureValue} 
                        disabled 
                    />
                </div>

                <div>
                    <button type="submit">Calculate</button>
                </div>
            </form>
        </div>
    );
};

export default Calculator;