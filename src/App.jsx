
import { useState } from 'react'
import './App.css'

function App() {
  const[gender,setgender]=useState('male');
  const[city,setcity]=useState('mianwali');

  return (
    <div className='container'>
    <h1>Radio and dropdown </h1>
   
    <input type="radio" name="gender" id="male" value={"male"} checked={gender=='male'} onChange={(event)=>setgender(event.target.value)} />
     <label htmlFor='male'>Male</label>
    <input type="radio" name="gender" id="female" value={"female"} checked={gender=='female'} onChange={(event)=>setgender(event.target.value)}  />
     <label htmlFor='female'>female</label>
     <h2>selected:{gender}</h2>
     <br></br>
     <br></br>
    <h3>Select City</h3>
    <select defaultValue={"mianwali"}  onChange={(event)=>setcity(event.target.value)}>
      <option value="karachi">Karachi</option>
      <option value="lahore">lahore</option>
      <option value="multan">multan</option>
      <option value="mianwali">mianwali</option>
    </select>

      <h2>selected:{city}</h2>
   </div>
  )
}

export default App
