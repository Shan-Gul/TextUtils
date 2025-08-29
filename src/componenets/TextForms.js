
import React, {useState} from 'react'



export default function TextForms(props) {
    
    const HandleUpclick =  ()=>{
      
        let newText = text.toUpperCase();
        setText(newText)
    }
     const HandleLowclick =  ()=>{
      
        let newText = text.toLowerCase();
        setText(newText)
    }
    const handleonclick =  (event)=>{
     
        setText(event.target.value);
    }

    const [text, setText] =useState('');
    return (
        <>
        <div className="container">
            <h1>{props.heading}</h1>
            <div className="mb-3">
                <textarea className="form-control" value={text} onChange={handleonclick} id="myBox" rows="8"></textarea>
            </div>
            <button className="btn btn-primary mx-1" onClick={HandleUpclick}>Convert to Upper Case</button>
            <button className="btn btn-primary mx-1" onClick={HandleLowclick}>Convert to Lower Case</button>
        </div>
        <div className="container my-3">
            <h2>Your text summary</h2>
            <p>{text.split(" ").length} words and {text.length} characters </p>
            <p>{0.008 * text.split(" ").length} minutes read</p>
            <h2>Preview</h2>
            <p>{text}</p>
        </div>
        </>
    )
}
