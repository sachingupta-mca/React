import React from 'react'

function Child2(props) {

    const showPrivateData = true;  


  return (
    <div> 
        <div>{showPrivateData ? <p>Private Data:fwjnjnfjnr</p> : null}</div>
        
        Count Inside Child2: {props.countFromParent}
    <button onClick={props.uploadData}>Upload Data</button>
    
    </div>
  )
}

export default Child2