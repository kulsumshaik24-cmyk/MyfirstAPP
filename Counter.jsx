import {useState} from 'react';
function Counter(){
    var Increment2=()=>{  //anonymous function
        setCount(count+1)
    }
    var decrement2=()=>{
        setCount(count-1)
    }
    const [count,setCount]=useState(0) //tradional function
    
    function Increment1(){  // Arrow function
        setCount(count+1)
    }
    function decrement1(){
        setCount(count-1)
    }
    return (
        <div>
            <h1 style= {{color:"Red"}}>Counter</h1>
            <h1 style={{color:"ButtonHighlight"}}>{count}</h1><br/>
            <button onClick={()=>{setCount(count+1)}} style={{color:"Royalblue",backgroundColor:"white",border:"solid black"}}>Increment</button>
            <button onClick={()=>{setCount(count-1)}} style={{color:"Royalblue",backgroundColor:"white",border:"solid black"}}>Decrement</button><br/>
            <button onClick={Increment1} style={{color:"Royalblue",backgroundColor:"white",border:"solid black"}}>Increment1</button>
            <button onClick={decrement1} style={{color:"Royalblue",backgroundColor:"white",border:"solid black"}}>decrement1</button><br/>
            <button onClick={Increment2} style={{color:"Royalblue",backgroundColor:"white",border:"solid black"}}>Increment2</button>
            <button onClick={decrement2} style={{color:"Royalblue",backgroundColor:"white",border:"solid black"}}>decrement2</button>
        </div>
    )
}

export default Counter;