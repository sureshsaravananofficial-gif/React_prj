import react from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <>
        <div className='NotFound'>
            <h2>404 Not Found</h2>
            <p>The page you are looking for does not exist.</p>
            <a className="btn btn-primary" href="/">Go back to Home</a>
            <br/>
            <Link className="btn btn-secondary" to="/">Go back to Home</Link>
        </div>
        </>
    )
}


export default NotFound;