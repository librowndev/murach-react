import { Link } from 'react-router-dom';
import { formatCurrency, formatDate } from '../utils/formatters';
import './History.css';

const History = ({ data, onClearHistory }) => {
    const clearHistory = () => {
        if (window.confirm('Are you sure?')) {
            onClearHistory();
        }
    };

    return (
        <div className="content">
            <div className="history-header">
                <h2>History</h2>
                <button onClick={clearHistory} className="clear-button">
                    Clear History
                </button>
            </div>
            
            <div className="table-container">
                <table className="calculations-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Monthly Investment</th>
                            <th>Years</th>
                            <th>Interest Rate</th>
                            <th>Future Value</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((calc) => (
                            <tr key={calc.id}>
                                <td>{formatDate(calc.date)}</td>
                                <td>{formatCurrency(calc.amount)}</td>
                                <td>{calc.years}</td>
                                <td>{calc.rate}%</td>
                                <td>{formatCurrency(calc.futureValue)}</td>
                                <td>
                                    <Link to={`/history/${calc.id}`} 
                                          className="view-link">
                                        View Details
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default History;