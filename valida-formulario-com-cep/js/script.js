const cep = document.getElementById('cep')
const logradouro = document.getElementById('logradouro')
const bairro = document.getElementById('bairro')
const cidade = document.getElementById('cidade')
const estado = document.getElementById('estado')
const resultado = document.getElementById('resultado')
const respostaCep = document.getElementById('resposta-cep')

// Máscara para celular com DDD
celular.addEventListener('input', function() {
    let valor = celular.value.replace(/\D/g, '') // remove não números

    if (valor.length === 0) {
        celular.value = "" 
        return
    }

    if (valor.length > 11) {
        valor = valor.slice(0, 11) // limita a 11 dígitos
    }

    if (valor.length <= 2) {
        celular.value = `(${valor}`
    } else if (valor.length <= 7) {
        celular.value = `(${valor.slice(0,2)}) ${valor.slice(2)}`
    } else {
        celular.value = `(${valor.slice(0,2)}) ${valor.slice(2,7)}-${valor.slice(7)}`
    }
})


// Busca CEP na API ViaCEP
cep.addEventListener('blur', async () => {
  let valor = cep.value.replace(/\D/g, '') // remove caracteres não numéricos

  if (valor.length === 8) {
    try {
      const response = await fetch(`https://viacep.com.br/ws/${valor}/json/`)
      const data = await response.json()
      respostaCep.style.display = "block"    

      if (data.erro) {
        resultado.innerHTML = "CEP não encontrado!"
        resultado.classList.add('erro')
        resultado.classList.remove('sucesso')
      } else {
        logradouro.value = data.logradouro
        bairro.value = data.bairro
        cidade.value = data.localidade
        estado.value = data.uf
      }
    } catch (error) {
      resultado.innerHTML = "Erro ao buscar CEP!"
      resultado.classList.add('erro')
      resultado.classList.remove('sucesso')
    }
  }
})

function enviar() {
    // limpa bordas vermelhas antes de validar
    nome.classList.remove('erro-campo')
    email.classList.remove('erro-campo')
    celular.classList.remove('erro-campo')

    let camposVazios = []

    if (nome.value.trim() === "") {
        camposVazios.push("Nome")
        nome.classList.add('erro-campo')
    }
    if (email.value.trim() === "") {
        camposVazios.push("E-mail")
        email.classList.add('erro-campo')
    }
    if (celular.value.trim() === "") {
        camposVazios.push("Celular")
        celular.classList.add('erro-campo')
    }
    if (numero.value.trim() === "") {
        camposVazios.push("Número")
        numero.classList.add('erro-campo')
    }


    if (camposVazios.length > 0) {
        resultado.innerHTML = `Preencha todos os campos!`
        resultado.classList.add('erro')
        resultado.classList.remove('sucesso')
    } else {
        resultado.innerHTML = "Dados enviados com sucesso!"
        resultado.classList.add('sucesso')
        resultado.classList.remove('erro')

    setTimeout(() => {
      resultado.innerHTML = ""
      resultado.classList.remove('sucesso')
    }, 5000)
  }
}
