import React, { useState } from 'react'
import './Calculator.css';

const Calculator = () => {
    const [input,setInput] = useState("");

    const handleBtn=(e)=>{

      let value= e.target.innerText;

      if(value == "AC")
      {
        setInput("");
      }
      else if(value == "C")
      {
        setInput(input.slice(0,-1));
      }
      else if(value == "=")
      {
        setInput(eval(input).toString());
      }
      else{
        setInput(input + value);
      }
    }

  return (
    <div className="text-center calculator">
      <h1>Calculator</h1>
        <div>
            <input placeholder="0" id="input" value={input}   />

        </div>
            <div className='box my-4'>

                 <div className="container my-2">
        <button className="btn"  onClick={handleBtn}>AC</button>
        <button className="btn"  onClick={handleBtn}>C</button>
        <button className="btn"  onClick={handleBtn}>+</button>
        <button className="btn"  onClick={handleBtn}>/</button>
      </div>

      <div className="container my-2">
        <button className="btn"  onClick={handleBtn}>7</button>
        <button className="btn"  onClick={handleBtn}>8</button>
        <button className="btn"  onClick={handleBtn}>9</button>
        <button className="btn"  onClick={handleBtn}>*</button>
      </div>

      <div className="container my-2">
        <button className="btn"  onClick={handleBtn}>4</button>
        <button className="btn"  onClick={handleBtn}>5</button>
        <button className="btn"  onClick={handleBtn}>6</button>
        <button className="btn"  onClick={handleBtn}>-</button>
      </div>

      <div className="container my-2">
        <button className="btn"  onClick={handleBtn}>1</button>
        <button className="btn"  onClick={handleBtn}>2</button>
        <button className="btn"  onClick={handleBtn}>3</button>
        <button className="btn"  onClick={handleBtn}>+</button>
      </div>

      <div className="container my-2">
        <button className="btn"  onClick={handleBtn}>%</button>
        <button className="btn"  onClick={handleBtn}>0</button>
        <button className="btn"  onClick={handleBtn}>.</button>
        <button className="btn"  onClick={handleBtn}>=</button>
      </div>
            </div>
    </div>
  )
}

export default Calculator
