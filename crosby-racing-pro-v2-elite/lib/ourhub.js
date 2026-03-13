
export async function getTodayRaces() {
  const res = await fetch("https://api.ourhub.com/v1/races/today", {
    headers: {
      Authorization: `Bearer ${process.env.OURHUB_API_KEY}`
    }
  })
  return res.json()
}
