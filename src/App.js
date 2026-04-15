import Counter from "./components/Counter";
import Fruits from "./components/Fruits";
import Notes from "./components/Notes";
import SingleNote from "./components/SingleNote";
import Car from "./components/Car";
import Child1 from "./components/Child1";
import Child2 from "./components/Child2";
import React,{useState} from "react";



function App() {
   
  const [countInParent, setCountInParent] = useState(0);
  function updateCountInParent(count) {
    setCountInParent(count);
  }

  function uploadData(){
    console.log("i Will stat uploading the data now");
    
  }

  return (
    <div>Hello World
      {/* <Counter /> */}
      {/* <Fruits /> */}
      {/* <Notes/> */}
      {/* <SingleNote/> */}
      {/* <Car/>  */}
      <p>Inside the Parent:{countInParent}</p>
      <Child1 onCountUpdate={updateCountInParent} />
      <Child2 countFromParent={countInParent} uploadData={uploadData} />

    </div>
  );
}

export default App;
