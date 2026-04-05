import Hello from './components/Hello';
import CurrentDate from './components/CurrentDate';
import './App.css';

const App = () => (
    <div className="container">
        <h1>My React App</h1>
        <Hello />
        <CurrentDate />
    </div>
);

export default App;