import { Route, Routes, Navigate } from 'react-router-dom';

// import layout components
import Header from './layout/Header';
import Navbar from './layout/Navbar';
import Footer from './layout/Footer';

// import page components and title updater
import Home from './pages/Home';
import Products from './pages/Products';
import Product from './pages/Product';
import About from './pages/About';
import NotFound from './pages/NotFound';
import TitleUpdater from './components/TitleUpdater';

// configure routes
const routeData = [
    { path: '/', element: <Home />, title: 'Home | My SPA' },
    { path: '/home', element: <Navigate to="/" replace /> },  // no title needed 
    { path: '/products', element: <Products />, title: 'Products | My SPA' },
    { path: '/products/:id',
        element: <Product titleTemplate='Products | :placeholder | My SPA' /> 
    }, // Product uses titleTemplate prop for dynamic title 
    { path: '/about', element: <About />, title: 'About | My SPA' },
    { path: '/*', element: <NotFound />, title: '404 Not Found | My SPA' }
];

const App = () => {
    return (
        <>
            <Header />
            <Navbar />
            <main className="content">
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
            </main>
            <Footer />
        </>
    );
}

export default App;