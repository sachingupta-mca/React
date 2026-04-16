import React,{useState} from 'react'
import SingleNote from './SingleNote';

function Notes() {
    const [notes, setNotes] = useState([]);
    const [curNote,setCurNote] = useState('');

    function updateCurNote(event){
       setCurNote(event.target.value);
    }
    function addNote(){
        const newNotesArray = [...notes,curNote];
        setNotes(newNotesArray);
    }

    const ulStyle = {
        listStyle:'none',
        display:'grid',
        gridTemplateColumns:'repeat(3,1fr)',
        gap:'10px',

    }

  return (
    <>
    <input onChange={updateCurNote} type="text" />
    <button onClick={addNote}>Submit</button>
    <ul style={ulStyle}>
        {notes.map((note,index)=>{
            // return <li >{note}</li>
            return <li><SingleNote note={note} /></li>
        })}
    </ul>
    </>
  )
}

export default Notes