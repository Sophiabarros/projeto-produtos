const lista = document.getElementById('lista')

fetch('http://localhost:3000/produtos')
  .then(res => res.json())
  .then(data => {
    lista.innerHTML = ''
    data.forEach(produto => {
      lista.innerHTML += `
        <div class="produto">
          <strong>${produto.nome}</strong><br>
          R$ ${produto.preco}
        </div>
      `
    })
  })