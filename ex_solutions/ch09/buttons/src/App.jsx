import CancelButton from './components/CancelButton';
import AcceptButton from './components/AcceptButton';
import './App.css';

const App = () => {
    const handleCancel = () => {
        alert('Cancelled!');
    };

    const handleAccept = () => {
        alert('Accepted!');
    };

    return (
        <div className="container">
            <h1>CSS Namespace Problem</h1>
            <div className="button-group">
                <CancelButton onClick={handleCancel} />
                <AcceptButton onClick={handleAccept} />
            </div>
        </div>
    );
};

export default App;