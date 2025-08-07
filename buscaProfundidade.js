class Node {
    constructor(valor) {
      this.valor = valor;
      this.filhos = [];
    }
  
    adicionarFilho(filho) {
      this.filhos.push(filho);
    }
  }
  
  // Busca em profundidade iterativa com pilha e retorno para raiz
  function buscaEmProfundidadeComRetorno(raiz, alvo) {
    if (!raiz) return false;
  
    // nível 0 = raiz, nível 1 = filhos diretos da raiz, etc
    const pilha = [{ no: raiz, nivel: 0 }];
  
    while (pilha.length > 0) {
      const { no, nivel } = pilha.pop();
      console.log("Visitando:", no.valor);
  
      if (no.valor === alvo) {
        console.log("Encontrado:", alvo);
        return true;
      }
  
      // Adiciona os filhos na pilha em ordem inversa para visitar da esquerda p/ direita
      for (let i = no.filhos.length - 1; i >= 0; i--) {
        pilha.push({ no: no.filhos[i], nivel: nivel + 1 });
      }
  
      // Se o nó é filho direto da raiz e acabou de ser visitado, "volta para a raiz"
      if (nivel === 1) {
        console.log(`Voltando para a raiz (1) após explorar o filho ${no.valor}`);
      }
    }
  
    console.log("Valor não encontrado");
    return false;
  }
  
  // Criando a árvore
  const raiz = new Node(1);
  const filho1 = new Node(2);
  const filho2 = new Node(3);
  const filho3 = new Node(4);
  const neto1 = new Node(6);
  const neto2 = new Node(7);
  const neto3 = new Node(5);
  
  raiz.adicionarFilho(filho1);
  raiz.adicionarFilho(filho2);
  raiz.adicionarFilho(filho3);
  filho1.adicionarFilho(neto1);
  filho2.adicionarFilho(neto2);
  filho3.adicionarFilho(neto3);
  
  console.log("Iniciando DFS iterativo com retorno para a raiz:");
  buscaEmProfundidadeComRetorno(raiz, 5);

   //      1
    //   / | \
    //  2  3  4
    //  |  |  |
    //  6  7  5