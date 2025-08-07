class Node {
    constructor(valor) {
      this.valor = valor;
      this.filhos = [];
    }
  
    adicionarFilho(filho) {
      this.filhos.push(filho);
    }
  }
  
  // Busca em largura (BFS) na árvore n-ária
  function buscaEmLargura(raiz, alvo) {
    if (!raiz) return false;
  
    const fila = [raiz];
  
    while (fila.length > 0) {
      const atual = fila.shift();
      console.log("Visitando:", atual.valor);
  
      if (atual.valor === alvo) {
        console.log("Encontrado:", alvo);
        return true;
      }
  
      // Enfileira todos os filhos do nó atual
      for (const filho of atual.filhos) {
        fila.push(filho);
      }
    }
  
    console.log("Valor não encontrado");
    return false;
  }
  
  // Criando os nós
  const raiz = new Node(1);
  const filho1 = new Node(2);
  const filho2 = new Node(3);
  const filho3 = new Node(4);
  const neto1 = new Node(6);
  const neto2 = new Node(7);
  const neto3 = new Node(5);
  
  // Montando a árvore
  raiz.adicionarFilho(filho1);
  raiz.adicionarFilho(filho2);
  raiz.adicionarFilho(filho3);
  filho1.adicionarFilho(neto1);
  filho2.adicionarFilho(neto2);
  filho3.adicionarFilho(neto3);
  
  // Executando a busca em largura
  buscaEmLargura(raiz, 5);

   //      1
    //   / | \
    //  2  3  4
    //  |  |  |
    //  6  7  5
  