import React from "react";

function greeting(){
    return(
        <section style={{textAlign:'center',backgroundColor:'gray'}}>
            <h2 style={{color:'blue'}}>Benjamin Adakole</h2>
            <h1 style={{backgroundColor:'yellow'}}>Fun Facts</h1>
            <p style={{fontSize:'25px'}}>Elephants can't jump, they are the only mammals that physically cannot jump.</p>
            <h1 style={{color:'orange'}}>Greetings</h1>
            <p style={{fontSize:'20px'}}>Hello i wish this message meets you well.wishing you a peaceful and productive day ahead</p>
            <h1 style={{color: 'pink'}}>My Hobbies</h1>
            <ul style={{fontSize:'17px'}}>
                <li>1. Coding</li>
                <li>2. Reading</li>
                <li>3. Cooking</li>
            </ul>
            <h1 style={{backgroundColor:'brown'}}>My goal for Learning React</h1>
            <p style={{fontSize:'25px'}}>My goal is to develope a strong foundation in React by Learning how to create reusable components, handle data flow,enabling me to build functional and user-friendly web application</p>
        </section>
    )
}
export default greeting;