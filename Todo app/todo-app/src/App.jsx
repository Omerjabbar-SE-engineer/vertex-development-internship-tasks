import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './Navbar.css';
import './Todoface.css';



function App() {
  const [count, setCount] = useState(0)
const [firstname, setfirstname] = useState("")

const [add, setadd] = useState([])
const [editIndex, setEditIndex] = useState(-1); 



const inputchange=(e) => {
  setfirstname(e.target.value)
}

const saved=() => {
  if(editIndex===-1){
  setadd([...add,firstname]);
  setfirstname("");
  }
  else{
const newtd=[...add];
newtd[editIndex]=firstname;
setadd(newtd);
}
setfirstname("");
}

const update=(index) => {
   setfirstname(add[index]);
   setEditIndex(index);
}

const del=(e) => {
  setadd(add.filter((_,i)=>  i!==e));
}

  return (
    <>
   <div className="nav">
  <div className="t">Todo app</div>
    <ul>
      <li>home</li>
      <li>your Tasks</li>
    </ul>
   </div>


   <div className="todocontainer">
    <div className="heading">
    <h3>i-Task Manage your all todos at one place</h3> </div>
    <h4>add todos</h4>

    
<div className="inp">
<input type="text" value={firstname} onChange={inputchange} />
</div>

<div className="savebtn">

  <button onClick={saved}>save</button>
</div>


<div className="todolist">
  {add.map((item, index) => (
    <div key={index} className="todo-item">
     
      {item} 
      <span className="addremove ">
      <button onClick={() => update(index)}>update</button>
      <button onClick={() => del(index)} >delete</button>
</span >      


    </div>
  ))}
</div>

</div>

 </>
  )
}

export default App
