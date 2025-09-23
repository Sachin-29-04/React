   import React, { useState,useEffect } from "react";
   import CounterText from './CounterText';
import One from "./components/One";
import Two from "./components/Two";
import Three from "./components/Three";
   
   const App =()=>{
      const [counter,setCounter]=useState(0)

      useEffect(()=> {
         
      },[])
      const minusClick=()=>{
            // setCounter(counter-1);
            // setCounter(counter-1);
            setCounter((prev)=>prev-1)
            setCounter((prev) => prev - 1)

      }
      const plusClick=()=>{
           setCounter((prev)=>prev+1)
      }


      const [currentShow,setCurrentShow]=useState(0);
      const showOne = () => {
        setCurrentShow(1);
      };
      const showTwo = () => {
        setCurrentShow(2);
      };
      const showThree=()=>{
                 setCurrentShow(3);
      }
    return (
      <>
        <h1>This is my number {counter}</h1>
        <button onClick={minusClick}>MINUS</button>
        <button onClick={plusClick}>PLUS</button>
        <CounterText counter={counter} />
        <CounterText counter={counter} />
        <CounterText counter={counter} />
        <button onClick={plusClick}> + </button>
        <button onClick={minusClick}> - </button>

        <One />
        <Two />
        <Three />
        <button onClick={showOne}> showOne </button>
        <button onClick={showTwo}> showTwo </button>
        <button onClick={showThree}> showThree </button>
        {currentShow == 1 ? <One /> : null}
        {currentShow == 2 ? <Two /> : null}
        {currentShow == 3 ? <Three /> : null}
      </>
    );
   }

   export default App