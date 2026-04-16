import React,{useState} from 'react'

function Counter() {
    const [count,setCount] = useState(0);

    const myStyle ={
        color : "blue",
        fontSize : "20px",
        backgroundColor : "yellow",
        height : "100px",
        width : "300px",
        borderRadius : "10px",
        border : "2px solid black",
        cursor : "pointer",
        alignItems : "center",
        display : "flex",
        justifyContent : "center",
    }

    const myButtonStyle = {
        margin : "10px",

    }


  return (
    <>
    <p style={myStyle}>The Value of Count is {count}</p>
    <button  style={myButtonStyle} onClick={()=> {setCount(count+1)}}>Increse</button>
    <button style={myButtonStyle} onClick={()=>{setCount(count-1)}}>Decrese</button>
    
    </>
  )
}

export default Counter