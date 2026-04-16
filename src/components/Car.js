import React,{useState} from 'react'

function Car() {

    const [car,setCar] = useState({
        name:'BMW',
        model:'X5',
        year:2020,
        color:'Black',
    })

    // if we want to update the colour we can not use this
    // setCar({color:'Red'}); this will remove all the other properties and only update the color property
    // to update the color we can do this
    // setCar({...car,color:'Red'}); // this will update the color and keep the other properties as it is  
    function updateCar(){
        setCar({...car,color:'Red'});
    }

  return (
    <>
     <p>{car.name}</p>
     <p>{car.model}</p>
     <p>{car.year}</p>
     <p>{car.color}</p>
     <button onClick={updateCar}>Change Colour</button>
    </>
  )
}

export default Car