   import React, { useState,useEffect } from "react";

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
           setCounter((next)=>next+1)
      }
    return (
      <>
      <h1>This is my number {counter}</h1>
      <button onClick={minusClick}>MINUS</button>
      <button onClick={plusClick}>PLUS</button>
      </>
    )
   }

   export default App