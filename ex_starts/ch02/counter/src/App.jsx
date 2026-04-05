import Counter from './components/Counter';
import './App.css';

const App = () => {
    return (
        <div className="container">
            <Counter text="First Counter: " />
            <Counter text="Second Counter: "/>
        </div>
    )
};

export default App;