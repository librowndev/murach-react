import { useState, useEffect, useCallback } from 'react';
import './KeyLogger.css';

const KeyLogger = () => {
    console.warn('KeyLogger rendered');

    const [keys, setKeys] = useState([]);

    // handler for keydown event - plain
    const handleKeyDown = (e) => {
        console.log(`add '${e.key}' to state and re-render`);
        setKeys((keys) => [...keys, e.key]);
    };
    // handler for keydown event - memoized
    /*const handleKeyDown = useCallback((e) => {
        console.log(`add '${e.key}' to state and re-render`);
        setKeys((keys) => [...keys, e.key]);
    }, []);*/

    // handler for reset link
    const handleReset = (e) => {
        e.preventDefault(); // prevent navigation
        console.log('reset keys state and re-render');
        setKeys([]);
    };

    // side effect to add/remove event listener
    useEffect(() => {
        console.log('run effect - attach keydown handler');
        document.addEventListener('keydown', handleKeyDown);

        // cleanup function
        return () => {
            console.log('run cleanup - remove keydown handler');
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [handleKeyDown]); // handleKeyDown changes every render unless memoized

    return (
        <div>
            <h1>Key Logger</h1>
            <h2>Press any key</h2>
            <div className='keyDisplay'>{keys.join('')}</div>
            <a href="/" onClick={handleReset}>Reset</a>
        </div>
    );
};

export default KeyLogger;