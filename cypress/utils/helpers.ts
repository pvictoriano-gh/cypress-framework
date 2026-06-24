export function generateUniqueString(prefix?: string): string {
  const d = new Date()
  const pad = (n: number, w = 2) => String(n).padStart(w, "0")
  const date = `${String(d.getFullYear()).slice(-2)}${pad(d.getMonth() + 1)}${pad(d.getDate())}`
  const time = `${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`
  const randomLetter = String.fromCharCode(65 + Math.floor(Math.random() * 26))
  const randomNumber = pad(Math.floor(Math.random() * 1000), 3)
  return `${prefix ?? ""}${date}${time}${randomLetter}${randomNumber}` // Example output: "240927153045A123"
}
