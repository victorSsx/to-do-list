// carregar tarefas do localStorage
carregarTarefas();

// Adicionar tarefa
document.getElementById("adicionar").addEventListener("click", () => {
  const INPUT = document.getElementById("tarefa");
  const TEXTO = INPUT.value.trim();

  if (TEXTO !== "") {
    const LISTA = document.getElementById("lista-tarefas");

    const ITEM = document.createElement("li");
    const ACOES = document.createElement("div");
    ACOES.classList.add("acoes");
    const DELETE_BUTTON = document.createElement("button");
    const FEITO_BUTTON = document.createElement("button");

    const TEXTO_SPAN = document.createElement("span");
    TEXTO_SPAN.textContent = TEXTO;
    ITEM.appendChild(TEXTO_SPAN);

    ACOES.appendChild(FEITO_BUTTON);
    ACOES.appendChild(DELETE_BUTTON);
    DELETE_BUTTON.textContent = "Excluir";
    FEITO_BUTTON.textContent = "Feito";
    ITEM.appendChild(ACOES);
    LISTA.appendChild(ITEM);

    DELETE_BUTTON.addEventListener("click", () => {
      ITEM.remove();
    });
    FEITO_BUTTON.addEventListener("click", () => {
      ITEM.classList.toggle("feita");
      FEITO_BUTTON.textContent = ITEM.classList.contains("feita")
        ? "Desfazer"
        : "Feito";
      salvarTarefas();
    });
    INPUT.value = "";
    INPUT.focus();
  }
});

// Filtros de tarefas todos, pendentes e feitas
document.getElementById("filtro-todas").addEventListener("click", () => {
  document.querySelectorAll("#lista-tarefas li").forEach((li) => {
    li.style.display = "flex"; // ou 'block' dependendo do seu layout
  });
});

document.getElementById("filtro-pendentes").addEventListener("click", () => {
  document.querySelectorAll("#lista-tarefas li").forEach((li) => {
    if (li.classList.contains("feita")) {
      li.style.display = "none";
    } else {
      li.style.display = "flex";
    }
  });
});

document.getElementById("filtro-feitas").addEventListener("click", () => {
  document.querySelectorAll("#lista-tarefas li").forEach((li) => {
    if (li.classList.contains("feita")) {
      li.style.display = "flex";
    } else {
      li.style.display = "none";
    }
  });
});


// Salvar tarefas no localStorage
function salvarTarefas() {
  const tarefas = [];
  document.querySelectorAll("#lista-tarefas li").forEach((li) => {
    tarefas.push({
      texto: li.querySelector("span").textContent,
      feita: li.classList.contains("feita"),
    });
  });
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Carregar tarefas do localStorage
function carregarTarefas() {
  const dados = localStorage.getItem("tarefas");
  if (dados) {
    const tarefas = JSON.parse(dados);
    tarefas.forEach((tarefa) => {
      const li = document.createElement("li");
      if (tarefa.feita) li.classList.add("feita");
      const span = document.createElement("span");
      span.textContent = tarefa.texto;

      // botão para remover a tarefa feita
      const DELETE_BUTTON = document.createElement("button");
      DELETE_BUTTON.textContent = "Remover";
      DELETE_BUTTON.addEventListener("click", () => {
        li.remove();
        salvarTarefas();
      });

      li.appendChild(span);
      li.appendChild(DELETE_BUTTON);
      document.querySelector("#lista-tarefas").appendChild(li);
    });
  }
}

// Adicionar evento de tecla Enter para adicionar tarefa
document.getElementById("tarefa").addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    document.getElementById("adicionar").click();
  }
});

