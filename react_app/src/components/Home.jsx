import react from 'react'

function Home(props) {
    return (
        <div className='course'>
            <h2>{props.title}</h2>
            <p>{props.description}</p>
        </div>
    )
}

export default Home