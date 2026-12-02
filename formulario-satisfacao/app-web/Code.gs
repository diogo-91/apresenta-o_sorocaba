/**
 * Pesquisa de Satisfação do Cliente (página própria, azul) com gravação em
 * planilha do Google Sheets. Publicar como "App da Web" (ver README.md).
 */

var NOME_PLANILHA = 'Respostas - Pesquisa de Satisfação do Cliente';
var FUSO = 'America/Sao_Paulo';

var NOTA = ['1', '2', '3', '4'];
var MERCADO = ['Melhor', 'Igual', 'Pior'];

// Ordem = ordem das colunas na planilha. tipo: txt | email | nota | mercado | simnao
var CAMPOS = [
  { k: 'empresa', h: 'Empresa', obrig: true, tipo: 'txt' },
  { k: 'responsavel', h: 'Responsável', obrig: true, tipo: 'txt' },
  { k: 'cargo', h: 'Cargo / Setor', tipo: 'txt' },
  { k: 'data', h: 'Data', obrig: true, tipo: 'txt' },
  { k: 'fone', h: 'Fone', tipo: 'txt' },
  { k: 'email', h: 'E-mail', tipo: 'email' },
  { k: 'v1', h: 'Vendas - 1. Facilidade na comunicação', obrig: true, tipo: 'nota' },
  { k: 'v2', h: 'Vendas - 2. Atendimento prestado', obrig: true, tipo: 'nota' },
  { k: 'v3', h: 'Vendas - 3. Prazo de Entrega', obrig: true, tipo: 'nota' },
  { k: 'p4', h: 'Produto - 4. Qualidade', obrig: true, tipo: 'nota' },
  { k: 'p5', h: 'Produto - 5. Condições de embalagem', obrig: true, tipo: 'nota' },
  { k: 'o6', h: 'Outros - 6. Nota', tipo: 'nota' },
  { k: 'o6txt', h: 'Outros - 6. Descrição', tipo: 'txt' },
  { k: 'm1', h: 'Mercado - 1. Atendimento de Vendas', obrig: true, tipo: 'mercado' },
  { k: 'm2', h: 'Mercado - 2. Preços', obrig: true, tipo: 'mercado' },
  { k: 'm3', h: 'Mercado - 3. Qualidade do Produto', obrig: true, tipo: 'mercado' },
  { k: 'indicaria', h: 'Indicaria para outra empresa?', obrig: true, tipo: 'simnao' },
  { k: 'obs', h: 'Observações', tipo: 'txt' }
];

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Pesquisa de Satisfação do Cliente')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** Rode uma vez no editor: autoriza o script e cria a planilha de respostas. */
function configurar() {
  Logger.log('Planilha de respostas: ' + obterPlanilha_().getUrl());
}

/** Chamada pela página (google.script.run). Lança erro se algo for inválido. */
function salvarResposta(dados) {
  var linha = validar_(dados || {});
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var aba = obterPlanilha_().getSheets()[0];
    aba.appendRow([Utilities.formatDate(new Date(), FUSO, 'dd/MM/yyyy HH:mm:ss')].concat(linha));
  } finally {
    lock.releaseLock();
  }
  return true;
}

function validar_(dados) {
  return CAMPOS.map(function (c) {
    var v = dados[c.k] == null ? '' : String(dados[c.k]).trim();
    if (!v) {
      if (c.obrig) throw new Error('Campo obrigatório: ' + c.h);
      return '';
    }
    if (v.length > 2000) throw new Error('Texto muito longo: ' + c.h);
    if (c.tipo === 'nota' && NOTA.indexOf(v) < 0) throw new Error('Valor inválido: ' + c.h);
    if (c.tipo === 'mercado' && MERCADO.indexOf(v) < 0) throw new Error('Valor inválido: ' + c.h);
    if (c.tipo === 'simnao' && ['Sim', 'Não'].indexOf(v) < 0) throw new Error('Valor inválido: ' + c.h);
    if (c.tipo === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) throw new Error('E-mail inválido');
    if (c.k === 'data') {
      var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
      if (!m) throw new Error('Data inválida');
      v = m[3] + '/' + m[2] + '/' + m[1];
    }
    // evita que o Sheets interprete o texto como fórmula
    if (/^[=+\-@]/.test(v)) v = "'" + v;
    return v;
  });
}

function obterPlanilha_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('PLANILHA_ID');
  if (id) {
    try { return SpreadsheetApp.openById(id); } catch (e) { /* apagada: recria */ }
  }
  var ss = SpreadsheetApp.create(NOME_PLANILHA);
  var cab = ['Enviado em'].concat(CAMPOS.map(function (c) { return c.h; }));
  var aba = ss.getSheets()[0];
  aba.setName('Respostas');
  aba.getRange(1, 1, 1, cab.length).setValues([cab])
    .setFontWeight('bold').setFontColor('#ffffff').setBackground('#0b4da3');
  aba.setFrozenRows(1);
  props.setProperty('PLANILHA_ID', ss.getId());
  return ss;
}
