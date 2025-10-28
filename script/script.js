const body = document.body
const lua = document.querySelector('.fa-moon')
const sol = document.querySelector('.fa-sun')

lua.addEventListener('click', () => {
  body.classList.add('dark')
})

sol.addEventListener('click', () => {
  body.classList.remove('dark')
})
