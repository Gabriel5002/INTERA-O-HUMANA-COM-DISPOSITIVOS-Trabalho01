/**
 * Projeto: EduTrack
 * Autor: Gabriel Mattana
 * Instituição: IFC
 * Descrição: Sistema de monitoramento de uso de redes sociais
 */

// Função de navegação entre seções
function mostrar(secao) {
  document.querySelectorAll("section").forEach(s => s.classList.remove("ativo"));
  document.getElementById(secao).classList.add("ativo");
}

// Salvar dados
function salvar() {
  let tempo = document.getElementById("tempo").value;
  let uso = document.getElementById("uso").value;
  let erro = document.getElementById("erro");

  if (!tempo || !uso) {
    erro.innerText = "Preencha todos os campos.";
    return;
  }

  erro.innerText = "";

  let dados = JSON.parse(localStorage.getItem("dados")) || [];

  dados.push({
    tempo: Number(tempo),
    uso: uso
  });

  localStorage.setItem("dados", JSON.stringify(dados));

  atualizar();
}

// Atualizar interface
function atualizar() {
  let dados = JSON.parse(localStorage.getItem("dados")) || [];

  let total = dados.length;
  let soma = dados.reduce((acc, d) => acc + d.tempo, 0);
  let media = total ? (soma / total).toFixed(2) : 0;

  document.getElementById("total").innerText = "Total: " + total;
  document.getElementById("media").innerText = "Média: " + media;

  gerarTabela(dados);
  gerarGrafico(dados);
}

// Gerar tabela
function gerarTabela(dados) {
  let tabela = document.getElementById("tabela");
  tabela.innerHTML = "";

  dados.forEach((d, i) => {
    tabela.innerHTML += `
      <tr>
        <td>${d.tempo}</td>
        <td>${d.uso}</td>
        <td>
          <button onclick="excluir(${i})">Excluir</button>
        </td>
      </tr>
    `;
  });
}

// Excluir registro
function excluir(i) {
  let dados = JSON.parse(localStorage.getItem("dados"));
  dados.splice(i, 1);
  localStorage.setItem("dados", JSON.stringify(dados));
  atualizar();
}

// Gerar gráfico
function gerarGrafico(dados) {
  let cont = {Estudo:0, Lazer:0, Trabalho:0};

  dados.forEach(d => cont[d.uso]++);

  let ctx = document.getElementById("grafico").getContext("2d");

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Estudo", "Lazer", "Trabalho"],
      datasets: [{
        label: "Quantidade",
        data: [cont.Estudo, cont.Lazer, cont.Trabalho]
      }]
    }
  });
}

// Exportar dados
function exportar() {
  let dados = localStorage.getItem("dados");
  let blob = new Blob([dados], {type:"application/json"});
  let a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "dados.json";
  a.click();
}

// Limpar dados
function limpar() {
  if (confirm("Deseja apagar todos os dados?")) {
    localStorage.removeItem("dados");
    atualizar();
  }
}

// Inicialização
atualizar();