// --- CONFIGURAÇÃO ---
// Cole aqui o ID da sua pasta principal "Recibos" do Drive
const ID_PASTA_RECIBOS = "1fW4Ycy-6zsSxu1ZHMAOgvO8Ek0ev0qJS"; 

// --- MOTOR DE AUTOMAÇÃO ---
function processarPagamento(e) {
  if (!e) return;
  const aba = e.source.getActiveSheet();
  const range = e.range;
  const col = range.getColumn();
  const linha = range.getRow();

  // Verifica se é uma coluna válida e se foi editada a "FORMA DE PAGAMENTO"
  if (linha <= 2 || col < 5) return; 
  const cabecalho = String(aba.getRange(2, col).getValue()).toUpperCase().trim();
  if (cabecalho !== "FORMA DE PAGAMENTO" || !e.value) return;

  // Coleta os dados da linha
  const valorPago = aba.getRange(linha, col - 3).getValue();
  const nomeAluno = aba.getRange(linha, col - 4).getValue();
  const dataPagamento = aba.getRange(linha, col - 1).getValue();
  const nomeProfessora = (linha >= 60) ? "Lari e Lu" : procurarNomeProfessor(aba, col);

  try {
    // Chama o gerador de PDF
    gerarPDF(nomeAluno || "Aluno", valorPago, e.value, dataPagamento, aba.getName().trim(), nomeProfessora);
    e.source.toast("Recibo gerado com sucesso!", "Status", 3);
  } catch (erro) {
    e.source.toast("Erro no script: " + erro.message, "ERRO", 5);
  }
}

function gerarPDF(nomeAluno, valorPago, formaPagamento, dataPagamento, mes, professora) {
  const templateHtml = HtmlService.createTemplateFromFile('Recibo');
  templateHtml.nome = nomeAluno;
  templateHtml.valor = (typeof valorPago === 'number') ? valorPago.toFixed(2).replace('.', ',') : valorPago;
  templateHtml.pagamento = formaPagamento;
  templateHtml.data = (dataPagamento instanceof Date) ? Utilities.formatDate(dataPagamento, Session.getScriptTimeZone(), "dd/MM/yyyy") : dataPagamento;
  
  // Nomeia o arquivo como: 20260702_NomeDoAluno.pdf
  let dataISO = (dataPagamento instanceof Date) ? Utilities.formatDate(dataPagamento, Session.getScriptTimeZone(), "yyyyMMdd") : Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyyMMdd");
  let nomeLimpo = String(nomeAluno).replace(/[^a-z0-9]/gi, '_');
  
  const blob = Utilities.newBlob(templateHtml.evaluate().getContent(), MimeType.HTML).getAs(MimeType.PDF);
  blob.setName(`${dataISO}_${nomeLimpo}.pdf`);
  
  // Estrutura: Pasta Recibos -> Pasta Professor -> Pasta Mês
  const pastaRecibos = DriveApp.getFolderById(ID_PASTA_RECIBOS);
  const pastaProf = getOrCreateFolder(pastaRecibos, professora);
  const pastaMes = getOrCreateFolder(pastaProf, mes);
  
  return pastaMes.createFile(blob).getUrl();
}

// Funções auxiliares
function procurarNomeProfessor(aba, col) {
  for (let c = col; c > 0; c--) {
    let valor = String(aba.getRange(1, c).getValue()).trim();
    if (valor !== "" && valor !== "-" && valor !== "NOME" && valor !== "VALOR") return valor;
  }
  return "Geral";
}

function getOrCreateFolder(parent, name) {
  if (!name) name = "Sem_Nome";
  const folders = parent.getFoldersByName(name);
  return folders.hasNext() ? folders.next() : parent.createFolder(name);
}