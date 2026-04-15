import React, {useState} from 'react'

function Counter() {
    let [count,setCount] = useState(0);
    // let count = countState[0]; destructing the array
    // let setCount = countState[1];
    
    function updateCount(){
        setCount(count + 1);
        console.log('count is ', count);
        
    }
  return (
    <>Counter
        <p>THE VALUE OF COUNT IS: {count}</p>
        <button onClick={updateCount}>Increse</button>
    </>  
  )
}

export default Counter
// state--component rerenders when state changes
// props--component rerenders when props changes