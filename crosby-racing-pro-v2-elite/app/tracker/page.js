
'use client'
import { useState } from 'react'
import Navbar from "../../components/Navbar"

export default function Tracker(){

const [horses,setHorses]=useState([])
const [name,setName]=useState("")

function addHorse(){
if(!name) return
setHorses([...horses,{name}])
setName("")
}

return(
<div>
<Navbar/>
<div style={{padding:40}}>

<h1>Horse Tracker</h1>

<input value={name} onChange={e=>setName(e.target.value)} placeholder="Horse name"/>
<button onClick={addHorse}>Track</button>

<ul>
{horses.map((h,i)=>(
<li key={i}>{h.name}</li>
))}
</ul>

</div>
</div>
)
}
