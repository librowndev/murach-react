import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import TitleUpdater from './components/TitleUpdater';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Calculator from './pages/Calculator';
import History from './pages/History'
import HistoryDetail from './pages/HistoryDetail'
import NotFound from './pages/NotFound'

const appName = 'Future Value Calculator';

const App = () => {
    const [calculations, setCalculations] = useState([]);

    const handleAddToHistory = (amount, years, rate, futureValue) => {
        const calc = {
            id: Date.now(), // simple ID using timestamp
            amount: parseFloat(amount),
            years: parseInt(years),
            rate: parseFloat(rate), 
            futureValue: futureValue,
            date: new Date().toISOString()
        };
        setCalculations([...calculations, calc]);
    };

    const handleClearHistory = () => {
        setCalculations([]);
    };

    // configure the routes (must be within App because event handler
    // props are defined within App and depend on its state)
    const routeData = [
        { path: '/', 
            navText: 'Home',
            element: <Calculator onAddToHistory={handleAddToHistory} />, 
            title: 'Home | ' + appName },
        { path: '/history', 
            navText: 'History',
            element: <History data={calculations} 
                              onClearHistory={handleClearHistory} />, 
            title: 'History | ' + appName },
        { path: '/history/:id', 
            element: <HistoryDetail data={calculations} />,    
            title: 'History Detail | ' + appName },
        { path: '/*',
            element: <NotFound />, 
            title: '404 Not Found | ' + appName }
    ];

    // extract the nav link data from the route data
    const navData = routeData
        .filter(route => route.navText) // keep only those with navText
        .map(({ path, navText }) => ({ path, navText }));

    return (
        <>
            <Header />
            <Navbar navData={navData} />
            <Routes>
                {routeData.map(({ path, element, title }) => (
                    <Route 
                        key={path} 
                        path={path} 
                        element={
                            <TitleUpdater title={title}>
                                {element}
                            </TitleUpdater>
                        } 
                    />
                ))}
            </Routes>
            <Footer />
        </>
    );
};

export default App;