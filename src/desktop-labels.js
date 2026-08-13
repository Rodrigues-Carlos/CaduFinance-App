const labels = new Map([
  ["Investimentos", "Jornada de investimentos"],
  ["Linha do tempo", "Próximas faturas"],
  ["Seu comprometimento financeiro nos próximos meses.", "Faturas e compromissos previstos para os próximos meses."],
  ["MÊS ATUAL", "FATURA ATUAL"],
  ["já comprometidos", "previsto para esta fatura"],
  ["Aportes mensais", "Gráfico de aportes"],
  ["Valores marcados no álbum", "Atualiza automaticamente a cada aporte marcado"],
]);

function relabel(root) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    const value = node.nodeValue;
    const trimmed = value.trim();
    const replacement = labels.get(trimmed);
    if (replacement) node.nodeValue = value.replace(trimmed, replacement);
  });
}

function start() {
  relabel(document.body);
  new MutationObserver((records) => {
    records.forEach((record) => {
      record.addedNodes.forEach((node) => {
        relabel(node.nodeType === Node.TEXT_NODE ? node.parentElement : node);
      });
    });
  }).observe(document.body, { childList: true, subtree: true });
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
else start();
