const form = document.getElementById('form')

form.addEventListener('submit', e => {
  e.preventDefault()

  const nome = document.getElementById('nome').value
  const preco = document.getElementById('preco').value

  fetch('http://localhost:3000/produtos', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ nome, preco })
  })
  .then(res => res.json())
  .then(() => {
    window.location.href = 'index.html'
  })
})