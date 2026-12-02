# Formulário: Pesquisa de Satisfação do Cliente

Há duas versões:

- **`app-web/`: página própria em azul**, com o logo e layout personalizado, gravando na planilha do Google (veja `app-web/README.md`). É a opção para ter a cor azul de fato.
- **`CriarFormulario.gs`: Google Forms nativo**, descrito abaixo. O Apps Script não permite definir a cor do tema do Forms, então aqui só o banner do logo é azul; a cor do tema se muda pelo ícone de paleta no painel do Forms.

Cria no Google Forms o mesmo formulário da planilha `Modelo_Pesquisa_de_Satisfação.xls`, com o logo da SRCB no topo e as respostas indo para uma planilha do Google Sheets.

## Como usar (2 minutos)

1. Abra <https://script.google.com> e clique em **Novo projeto**.
2. Apague o conteúdo do `Código.gs` e cole todo o conteúdo de `CriarFormulario.gs`.
3. Selecione a função `criarFormularioSatisfacao` e clique em **Executar**. Autorize o acesso ao Forms, Drive e Planilhas.
4. Em **Execuções / Registro**, copie o link de edição, o link para os clientes e o link da planilha de respostas.

## Estrutura criada

| Seção | Campos |
|---|---|
| Dados do cliente | Empresa*, Responsável*, Cargo / Setor, Data*, Fone, E-mail |
| Avaliação (1 Péssimo, 2 Regular, 3 Bom, 4 Ótimo) | Vendas: comunicação, atendimento, prazo de entrega. Características do Produto: qualidade, embalagem. Outros (opcional, com campo para descrever o item) |
| Comparação com o mercado | Atendimento de Vendas, Preços, Qualidade do Produto (Melhor / Igual / Pior); "Você indicaria para outra empresa?" (Sim / Não); Observações |

\* obrigatório

## Ajustes

- `EMPRESA` (topo do script): nome usado nas perguntas de comparação. A planilha original dizia "Cardiovas", que parece resto de outro modelo; o script usa "SRCB", conforme o logo.
- `CRIAR_PLANILHA_DE_RESPOSTAS = false` desliga a criação da planilha de respostas.
- `logo-banner.png` é o logo sobre fundo azul (o logo original é branco e sumiria no fundo branco do Forms). Ele está embutido em base64 no fim de `CriarFormulario.gs`. O Apps Script não define a imagem de cabeçalho do tema nem a cor do tema do Forms; isso só pelo painel do Forms (paleta de cores).
