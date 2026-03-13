
import Link from 'next/link'

export default function Navbar(){
return(
<nav style={{padding:20,background:'#111',color:'white'}}>
<Link href="/">Home</Link> | 
<Link href="/racecards">Racecards</Link> | 
<Link href="/tracker">Tracker</Link> | 
<Link href="/bets">Bet Tracker</Link> | 
<Link href="/dashboard">Dashboard</Link>
</nav>
)
}
