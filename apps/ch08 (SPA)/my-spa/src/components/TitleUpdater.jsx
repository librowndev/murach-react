import { useEffect } from 'react';

const TitleUpdater = ({ title, children }) => {
    useEffect(() => { 
        document.title = title;
    }, [title]);    // re-run if title changes

    // render children so this can wrap page elements
    return children;
};

export default TitleUpdater;