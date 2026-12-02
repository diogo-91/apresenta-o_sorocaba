# Versão web personalizada (azul) — grava na planilha do Google

Página própria da pesquisa (azul, com o logo da SRCB, funciona no celular) que grava cada resposta numa planilha do Google Sheets. Os campos e perguntas são os da planilha `Modelo_Pesquisa_de_Satisfação.xls`.

## Publicar (5 minutos)

1. Em <https://script.google.com> (ou Drive → **Novo → Mais → Google Apps Script**), crie um **Novo projeto**.
2. Cole o conteúdo de `Code.gs` no arquivo `Código.gs`.
3. Clique em **+** ao lado de *Arquivos* → **HTML**, dê o nome `Index` e cole o conteúdo de `Index.html`.
4. Selecione a função `configurar` e clique em **Executar**. Autorize o acesso. Isso cria a planilha *Respostas - Pesquisa de Satisfação do Cliente* no seu Drive; o link aparece no registro.
5. **Implantar → Nova implantação → Tipo: App da Web**. Em *Executar como*, escolha **Eu**. Em *Quem pode acessar*, escolha **Qualquer pessoa**. Clique em **Implantar** e copie o link `.../exec` para enviar aos clientes.

Depois de alterar o código, use **Implantar → Gerenciar implantações → editar → Nova versão** para o link publicar a mudança.

## Ajustes

- Cor: no `Index.html`, mude `--azul`, `--azul-escuro` e `--azul-medio` (no topo, em `:root`).
- Nome da empresa nas perguntas de comparação: `var EMPRESA` no `Index.html`. A planilha original dizia "Cardiovas", que parece resto de outro modelo; usei "SRCB", conforme o logo.
- Cada resposta vira uma linha com data/hora do envio; o servidor valida os campos antes de gravar.
