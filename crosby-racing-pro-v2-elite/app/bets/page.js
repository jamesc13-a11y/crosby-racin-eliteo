
'use client'
import { useState } from 'react'
import Navbar from "../../components/Navbar"

export default function Bets(){

const [stake,setStake]=useState(0)
const [odds,setOdds]=useState(0)

const profit = (stake*odds)-stake

return(
<div>
<Navbar/>
<div style={{padding:40}}>

<h1>Bet Profit Calculator</h1>

<input type="number" placeholder="Stake" onChange={e=>setStake(Number(e.target.value))}/>
<input type="number" placeholder="Odds" onChange={e=>setOdds(Number(e.target.value))}/>

<h2>Profit: €{profit}</h2>

</div>
</div>
)
}
