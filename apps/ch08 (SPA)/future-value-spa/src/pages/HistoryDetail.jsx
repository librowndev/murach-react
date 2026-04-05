import { useParams } from 'react-router-dom';
import { formatCurrency, formatDate } from '../utils/formatters';
import { calculateInterest } from '../utils/calculations';
import './HistoryDetail.css';

const HistoryDetail = ({ data }) => {

    // get the ID from the URL parameters
    const { id } = useParams();

    // get the selected calculation from the data prop
    const calculation = data.find(calc => calc.id === parseInt(id));

    if (!calculation) {
        return (
            <div className="content">
                <h2>Calculation Not Found</h2>
            </div>
        );
    }

    const interestEarned = calculateInterest(
        calculation.amount, calculation.years, calculation.futureValue);

    return (
        <div className="content history-detail">
            <h2>History Detail</h2>
            <h3>Calculation ID: {calculation.id}</h3>
            <div>Date/time: {formatDate(calculation.date)}</div>
            <div>Montly amount: {formatCurrency(calculation.amount)}</div>
            <div>Years: {calculation.years}</div>
            <div>Interest rate: {calculation.rate}%</div>
            <div>Future Value: {formatCurrency(calculation.futureValue)}</div>
            <div>Interest Earned: {formatCurrency(interestEarned)}</div>
        </div>
    );
};

export default HistoryDetail;