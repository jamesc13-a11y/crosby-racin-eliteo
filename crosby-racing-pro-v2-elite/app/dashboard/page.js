
import Navbar from "../../components/Navbar"

export default function Dashboard(){

return(
<div>
<Navbar/>
<div style={{padding:40}}>

<h1>Performance Dashboard</h1>

<ul>
<li>Total Bets: 0</li>
<li>Total Profit: €0</li>
<li>ROI: 0%</li>
</ul>

</div>
</div>
)
}
