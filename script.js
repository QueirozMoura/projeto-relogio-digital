const hourEl = document.getElementById('hour')
const minuteEl = document.getElementById('minutes')
const secondEl = document.getElementById('seconds')

function updateClock() {
    const now = new Date()

    let h = now.getHours()
    let m = now.getMinutes()
    let s = now.getSeconds()
    let ampm = 'AM'

  
    h = h < 10 ? '0' + h : h
    m = m < 10 ? '0' + m : m
    s = s < 10 ? '0' + s : s

    hourEl.innerText = h
    minuteEl.innerText = m
    secondEl.innerText = s
}
setInterval(updateClock, 1000)
updateClock()