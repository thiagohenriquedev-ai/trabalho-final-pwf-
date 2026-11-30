/* =========================================================
   3.3. JavaScript e DOM - TechPulse Store
   ========================================================= */

function getById(id) {
  return document.getElementById(id);
}

const produtos = [
  {
    id: 1,
    nome: "Notebook ProBook X15",
    categoria: "Notebooks",
    especificacao: "Intel Core i7, 16GB RAM, SSD 512GB NVMe",
    garantia: "24 meses",
    preco: 4899.90,
    imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80",
    alt: "Notebook ProBook X15 aberto sobre uma mesa"
  },
  {
    id: 2,
    nome: "Smartphone Galaxy Ultra S",
    categoria: "Smartphones",
    especificacao: "Tela AMOLED 6.8\", 256GB, Câmera 108MP 5G",
    garantia: "12 meses",
    preco: 3599.00,
    imagem: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
    alt: "Smartphone moderno com tela de alta resolução"
  },
  {
    id: 3,
    nome: "Headset Studio ANC Pro",
    categoria: "Áudio",
    especificacao: "Cancelamento ativo de ruído, Bluetooth 5.3, 40h bateria",
    garantia: "12 meses",
    preco: 649.90,
    imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    alt: "Headset over-ear preto acolchoado"
  },
  {
    id: 4,
    nome: "Monitor Gamer 27\" 165Hz",
    categoria: "Periféricos",
    especificacao: "Painel IPS QHD, 1ms, FreeSync e HDR10",
    garantia: "36 meses",
    preco: 1790.00,
    imagem: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80",
    alt: "Monitor widescreen de 27 polegadas em setup de mesa"
  },
  {
    id: 5,
    nome: "Teclado Mecânico RGB TKL",
    categoria: "Periféricos",
    especificacao: "Switches Tactile, ABNT2, Cabo USB-C removível",
    garantia: "12 meses",
    preco: 389.90,
    imagem: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80",
    alt: "Teclado mecânico compacto com iluminação"
  },
  {
    id: 6,
    nome: "Ultrabook AirSlim 14",
    categoria: "Notebooks",
    especificacao: "Ryzen 7, 16GB RAM, SSD 1TB, Peso 1.2kg",
    garantia: "24 meses",
    preco: 4290.00,
    imagem: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
    alt: "Ultrabook fino em acabamento metálico"
  }
];

let carrinho = [];

// Remove acentos e converte para minúsculas para tornar a busca mais flexível
function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Exibe mensagens de sucesso ou erro na própria página (sem alert/console.log)
function exibirMensagem(idElemento, texto, tipo) {
  const elemento = getById(idElemento);
  elemento.innerText = texto;
  elemento.className = "feedback-msg";

  if (tipo === "erro") {
    elemento.classList.add("feedback-erro");
  } else if (tipo === "sucesso") {
    elemento.classList.add("feedback-sucesso");
  }
}

function formatarMoeda(valor) {
  return Number(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

// Renderiza cartões e tabela usando laço FOR
function renderizarCatalogo() {
  const campoBusca = document.getElementById("campo-busca");
  const filtroCategoria = getById("filtro-categoria");
  const grade = document.getElementById("grade-produtos");
  const corpoTabela = getById("corpo-tabela");
  const contador = document.getElementById("contador-produtos");

  const termoBusca = normalizarTexto(campoBusca.value.trim());
  const categoriaSelecionada = filtroCategoria.value;

  grade.innerHTML = "";
  corpoTabela.innerHTML = "";

  let totalExibidos = 0;

  for (let i = 0; i < produtos.length; i++) {
    const produto = produtos[i];

    const correspondeCategoria =
      categoriaSelecionada === "Todas" || produto.categoria === categoriaSelecionada;

    const nomeNormalizado = normalizarTexto(produto.nome);
    const specNormalizada = normalizarTexto(produto.especificacao);
    const catNormalizada = normalizarTexto(produto.categoria);

    const correspondeBusca =
      termoBusca === "" ||
      nomeNormalizado.includes(termoBusca) ||
      specNormalizada.includes(termoBusca) ||
      catNormalizada.includes(termoBusca);

    if (correspondeCategoria && correspondeBusca) {
      totalExibidos++;

      // Cartão <article>
      const article = document.createElement("article");
      article.className = "product-card";

      const img = document.createElement("img");
      img.className = "product-img";
      img.src = produto.imagem;
      img.alt = produto.alt;

      const badge = document.createElement("span");
      badge.className = "badge-categoria";
      badge.innerText = produto.categoria;

      const titulo = document.createElement("h3");
      titulo.className = "product-title";
      titulo.innerText = produto.nome;

      const desc = document.createElement("p");
      desc.className = "product-desc";
      desc.innerText = produto.especificacao;

      const footer = document.createElement("div");
      footer.className = "product-footer";

      const preco = document.createElement("span");
      preco.className = "product-price";
      preco.innerText = formatarMoeda(produto.preco);

      const btnAdicionar = document.createElement("button");
      btnAdicionar.type = "button";
      btnAdicionar.className = "btn btn-primario";
      btnAdicionar.innerText = "Adicionar";

      btnAdicionar.addEventListener("click", function () {
        adicionarAoCarrinho(produto.id);
      });

      footer.append(preco, btnAdicionar);
      article.append(img, badge, titulo, desc, footer);
      grade.appendChild(article);

      // Linha da Tabela
      const tr = document.createElement("tr");
      const dadosLinha = [
        produto.nome,
        produto.categoria,
        produto.especificacao,
        produto.garantia,
        formatarMoeda(produto.preco)
      ];

      for (let j = 0; j < dadosLinha.length; j++) {
        const td = document.createElement("td");
        td.innerText = dadosLinha[j];
        tr.appendChild(td);
      }

      corpoTabela.appendChild(tr);
    }
  }

  if (totalExibidos === 0) {
    contador.innerText = "Nenhum produto encontrado";
  } else {
    contador.innerText = totalExibidos + " produto(s) disponível(is)";
  }
}

function adicionarAoCarrinho(idProduto) {
  const idNumerico = parseInt(idProduto, 10);
  if (isNaN(idNumerico)) {
    return;
  }

  let produtoEncontrado = null;
  let indice = 0;

  while (indice < produtos.length) {
    if (produtos[indice].id === idNumerico) {
      produtoEncontrado = produtos[indice];
      break;
    }
    indice++;
  }

  if (!produtoEncontrado) {
    return;
  }

  let itemExistente = null;
  for (let i = 0; i < carrinho.length; i++) {
    if (carrinho[i].id === idNumerico) {
      itemExistente = carrinho[i];
      break;
    }
  }

  if (itemExistente) {
    itemExistente.quantidade += 1;
  } else {
    carrinho.push({
      id: produtoEncontrado.id,
      nome: produtoEncontrado.nome,
      preco: Number(produtoEncontrado.preco),
      quantidade: 1
    });
  }

  exibirMensagem("feedback-compra", `${produtoEncontrado.nome} adicionado ao carrinho.`, "sucesso");
  atualizarCarrinho();
}

function removerDoCarrinho(idProduto) {
  const novaLista = [];
  for (let i = 0; i < carrinho.length; i++) {
    if (carrinho[i].id !== idProduto) {
      novaLista.push(carrinho[i]);
    }
  }
  carrinho = novaLista;
  exibirMensagem("feedback-compra", "", "");
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const lista = document.getElementById("lista-carrinho");
  const qtdSpan = getById("qtd-carrinho");
  const totalSpan = getById("valor-total-carrinho");

  lista.innerHTML = "";

  if (!carrinho.length) {
    const liVazio = document.createElement("li");
    liVazio.innerText = "Seu carrinho está vazio.";
    lista.appendChild(liVazio);
    qtdSpan.innerText = "0";
    totalSpan.innerText = "R$ 0,00";
    return;
  }

  let totalItens = 0;
  let valorTotal = 0;

  for (let i = 0; i < carrinho.length; i++) {
    const item = carrinho[i];
    const subtotal = Number(item.preco) * parseInt(item.quantidade, 10);

    totalItens += item.quantidade;
    valorTotal += subtotal;

    const li = document.createElement("li");
    li.className = "item-carrinho";

    const textoItem = document.createElement("span");
    textoItem.innerText = `${item.quantidade}x ${item.nome} — ${formatarMoeda(subtotal)}`;

    const btnRemover = document.createElement("button");
    btnRemover.type = "button";
    btnRemover.className = "btn btn-remover";
    btnRemover.innerText = "X";
    btnRemover.setAttribute("aria-label", `Remover ${item.nome}`);

    btnRemover.addEventListener("click", function () {
      removerDoCarrinho(item.id);
    });

    li.append(textoItem, btnRemover);
    lista.appendChild(li);
  }

  qtdSpan.innerText = String(totalItens);
  totalSpan.innerText = formatarMoeda(valorTotal);
  getById("valor-simulacao").value = valorTotal.toFixed(2);
}

// Simulador 1: Parcelamento
function simularParcelamento(evento) {
  evento.preventDefault();

  const valorTexto = getById("valor-simulacao").value.replace(",", ".").trim();
  const parcelasTexto = getById("qtd-parcelas").value.trim();

  const valor = Number(valorTexto);
  const parcelas = parseInt(parcelasTexto, 10);

  if (valorTexto === "" || isNaN(valor) || valor <= 0) {
    exibirMensagem("resultado-parcelas", "Erro: Informe um valor numérico maior que zero.", "erro");
    return;
  }

  if (parcelasTexto === "" || isNaN(parcelas) || parcelas < 1 || parcelas > 12) {
    exibirMensagem("resultado-parcelas", "Erro: Informe entre 1 e 12 parcelas.", "erro");
    return;
  }

  let demonstrativo = `Demonstrativo para ${formatarMoeda(valor)}:\n`;
  let contador = 1;

  while (contador <= parcelas) {
    const taxa = contador <= 6 ? 1 : 1.015;
    const totalComJuros = valor * taxa;
    const valorParcela = totalComJuros / contador;
    const condicao = contador <= 6 ? "sem juros" : "com juros";

    demonstrativo += `${contador}x de ${formatarMoeda(valorParcela)} (${condicao})\n`;
    contador++;
  }

  exibirMensagem("resultado-parcelas", demonstrativo, "sucesso");
}

function limparSimuladorParcelas() {
  getById("form-parcelas").reset();
  exibirMensagem("resultado-parcelas", "", "");
}

// Simulador 2: Frete por CEP
function calcularFrete(evento) {
  evento.preventDefault();

  const campoCep = document.getElementById("campo-cep");
  const cepLimpo = campoCep.value.replace("-", "").trim();
  const cepNumero = Number(cepLimpo);

  if (isNaN(cepNumero) || cepLimpo.length !== 8 || cepNumero <= 0) {
    exibirMensagem("resultado-frete", "Erro: CEP inválido. Digite exatamente 8 números.", "erro");
    return;
  }

  const regiaoDigito = parseInt(cepLimpo.charAt(0), 10);
  let mensagemPrazo = "";

  switch (regiaoDigito) {
    case 0:
    case 1:
    case 2:
    case 3:
      mensagemPrazo = "Região Sudeste: Frete Grátis — Entrega em até 2 dias úteis.";
      break;
    case 4:
    case 5:
    case 6:
      mensagemPrazo = "Região Nordeste/Norte: Frete R$ 19,90 — Entrega em até 5 dias úteis.";
      break;
    case 7:
      mensagemPrazo = "Região Centro-Oeste: Frete R$ 14,90 — Entrega em até 4 dias úteis.";
      break;
    case 8:
    case 9:
      mensagemPrazo = "Região Sul: Frete R$ 12,90 — Entrega em até 3 dias úteis.";
      break;
    default:
      mensagemPrazo = "Consulte condições especiais para sua localidade.";
  }

  exibirMensagem("resultado-frete", mensagemPrazo, "sucesso");
}

function limparSimuladorFrete() {
  getById("form-frete").reset();
  exibirMensagem("resultado-frete", "", "");
}

// Registro de eventos ao carregar o DOM
document.addEventListener("DOMContentLoaded", function () {
  getById("campo-busca").addEventListener("input", function () {
    renderizarCatalogo();
  });

  getById("filtro-categoria").addEventListener("change", function () {
    renderizarCatalogo();
  });

  getById("btn-limpar-carrinho").addEventListener("click", function () {
    carrinho = [];
    getById("valor-simulacao").value = "";
    exibirMensagem("feedback-compra", "Carrinho esvaziado.", "sucesso");
    atualizarCarrinho();
  });

  getById("btn-finalizar").addEventListener("click", function () {
    if (carrinho.length === 0) {
      exibirMensagem("feedback-compra", "Erro: Adicione ao menos um item antes de finalizar.", "erro");
    } else {
      exibirMensagem("feedback-compra", "Pedido concluído com sucesso! Obrigado pela compra.", "sucesso");
      carrinho = [];
      atualizarCarrinho();
    }
  });

  getById("form-parcelas").addEventListener("submit", simularParcelamento);
  getById("btn-limpar-parcelas").addEventListener("click", limparSimuladorParcelas);

  getById("form-frete").addEventListener("submit", calcularFrete);
  getById("btn-limpar-frete").addEventListener("click", limparSimuladorFrete);

  getById("form-suporte").addEventListener("submit", function (evento) {
    evento.preventDefault();
    const nome = getById("nome-cliente").value.trim();
    const email = getById("email-cliente").value.trim();
    const mensagem = getById("mensagem-cliente").value.trim();

    if (!nome || !email || !mensagem) {
      exibirMensagem("feedback-suporte", "Erro: Preencha todos os campos obrigatórios.", "erro");
    } else if (!email.includes("@") || !email.includes(".")) {
      exibirMensagem("feedback-suporte", "Erro: Informe um endereço de e-mail válido.", "erro");
    } else {
      exibirMensagem("feedback-suporte", `Obrigado, ${nome}! Sua solicitação foi enviada com sucesso.`, "sucesso");
      evento.target.reset();
    }
  });

  getById("btn-limpar-suporte").addEventListener("click", function () {
    getById("form-suporte").reset();
    exibirMensagem("feedback-suporte", "", "");
  });

  renderizarCatalogo();
  atualizarCarrinho();
});
                     
