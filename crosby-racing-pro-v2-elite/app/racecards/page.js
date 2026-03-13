
import Navbar from "../../components/Navbar"
import { getTodayRaces } from "../../lib/ourhub"

export default async function Racecards(){

const races = await getTodayRaces()

return(
<div>
<Navbar/>
<div style={{padding:40}}>
<h1>Today's Racecards</h1>

{races?.map((race)=>(
<div key={race.id} style={{marginBottom:20,borderBottom:'1px solid #444'}}>
<h2>{race.course}</h2>
<p>{race.time}</p>
</div>
))}

</div>
</div>
)
}
