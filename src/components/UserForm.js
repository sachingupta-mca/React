import React, { useRef } from 'react'
import { useState } from 'react';   

function UserForm() {

    const [name,setName] = useState(""); // when changfes rerendering happens

    const [fruit,setFruit] = useState('');
    const nameInputRef = useRef(null);   // we can access any element by useRef                     // when changes happens but no rerendering happens
    function handelSubmit(event) {
        event.preventDefault();  // form ko submit krr do and page ko load krr doo
        // console.log('Submit Clicked');
        // console.log(nameInputRef.current); // access elememt
        const nameInputValue = nameInputRef.current.value; // access element value
        // alert(nameInputValue);
        console.log(nameInputValue);
    }
    function handleChange(e){
       console.log(e.target.value);
       setFruit(e.target.value);
       
    }
        
    
  return (
    <>
    <form style={{padding:'20px',margin:'20px'}}>
        <label htmlFor='name'>Name</label>
        <br />
        {/* <input type="text" onChange={(event)=>{setName(event.target.value)}} /> */}
        <input type="text"  ref={nameInputRef}/>
        <br />

        <select  onChange={handleChange}>
           <option value="grapefruit">Grapefruit</option>
           <option value="lime">Lime</option>
           <option value="coconut">Coconut</option>
           <option value="mango">Mango</option>

        </select>





        <button onClick={handelSubmit}>Submit</button>
    </form>
    
    
    
    
    </>
  )
}

export default UserForm