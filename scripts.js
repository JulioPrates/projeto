let chave = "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"

let endereco = "https://api.groq.com/openai/v1/chat/completions"

async function gerarcodigo() {
  let textarea = document.querySelector(".texto-pagina").value

  let resposta = await fetch(endereco, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + chave
    },
    body: JSON.stringify({
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content: "Você é um assistente de produção musical de forma clara e objetiva."
        },
        {
          role: "user",
          content: textarea
        }
      ]
    })
  })

  let dados = await resposta.json()

  if (!resposta.ok) {
    console.error("Erro da API:", dados.error?.message)
    return
  }

  let texto = dados.choices[0].message.content
  console.log(texto)
}