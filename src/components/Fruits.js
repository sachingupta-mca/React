import React,{useState} from 'react'

function Fruits() {

    const [fruits,setFruits] = useState('Apple');
    const [inputText,setInputText] = useState('');
    function updateInputText (event) {
        const curInputValue =event.target.value;
        setInputText(curInputValue);
    }
     const updateFruits = (fruits) =>{
        setFruits(inputText);
    }

    // const updateFruits = (fruits) =>{
    //     setFruits(fruits);
    // }
  return (
    <>
    <p>The Value of Fruit is {fruits}</p>
    {/* <button onClick={()=>{setFruits('Papaya')}}>Papaya</button>
    <button onClick={()=>{setFruits('Mango')}}>Mango</button>
    <button onClick={()=>(updateFruits('Banana'))}>Banana</button> */}
    {/* On user Input */}
    <input type="text" onChange={updateInputText} />
   
    <button onClick={()=>(updateFruits())}>Submit</button>
    
    </>
  );
}

export default Fruits