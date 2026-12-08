const idade = 28;
if (idade >= 18) {
    console.log("voce é maior de idade");
}
else{
    console.log("Voce é menor de idade");
}

for (let i = 0; i <= 10; i++) {
console.log(i);
}

const tecnologias = ["HTML", "CSS", "JavaScript", "Git"];

tecnologias.forEach(function(item) {
    console.log(item);
});



const titulo = document.querySelector("#titulo");
const botao1 = document.querySelector("#botao1");

botao1.addEventListener("click", function () {
  titulo.textContent = "O texto mudou";})

  const caixa = document.querySelector("#caixa");
const botao2 = document.querySelector("#botao2");


botao2.addEventListener("click", function () {
  caixa.classList.toggle("ativa");
});

const campo = document.querySelector("#campo");
const botao3 = document.querySelector("#botao3");
const resultado = document.querySelector("#resultado");

botao3.addEventListener("click", function () {
  const texto = campo.value;
  resultado.textContent = texto;
});


const input = document.querySelector("#idade");
const botao4 = document.querySelector("#botao4");
const resultado2 = document.querySelector("#resultado2");

botao4.addEventListener("click", function () {
  const idade = Number(input.value);

  if (idade >= 18) {
    resultado2.textContent = "Acesso liberado";
  } else {
    resultado2.textContent = "Acesso negado";
  }
});

const botao5 = document.querySelector("#botao5");
const lista = document.querySelector("#lista");

botao5.addEventListener("click", function () {
  
  const li = document.createElement("li");
  li.textContent = "Novo item";
  lista.appendChild(li);
});

const campo2 = document.querySelector("#campo2");
const botao6 = document.querySelector("#botao6");
const lista2 = document.querySelector("#lista2");

botao6.addEventListener("click", function () {
  const texto = campo2.value;
  const li = document.createElement("li");
  li.textContent = texto;
  lista2.appendChild(li);
  campo2.value = "";
});

const formulario = document.querySelector("#formulario");
const nome = document.querySelector("#nome");
const feedback = document.querySelector("#feedback");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  feedback.textContent = "Obrigado, " + nome.value + "! Cadastro recebido.";
});