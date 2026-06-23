import React from "react";
import heroImg from '../assets/hero.png'

function Course(props) {
    return (
        <div className="course">
            <h2>{props.title}</h2>
            <p>{props.description}</p>
            <img src={props.image}/>
        </div>
    );
}

export default Course;