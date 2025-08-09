let s = document.getElementById('square')
let b = document.getElementById('boxColor')
let c = document.getElementById('shadowColor')
let h = document.getElementById('hOffset')
let v = document.getElementById('vOffset')

function u() {
  s.style.background = b.value
  s.style.boxShadow = `${h.value}px ${v.value}px 10px 5px ${c.value}`
}

b.oninput = u
c.oninput = u
h.oninput = u
v.oninput = u

u()
