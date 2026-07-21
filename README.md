# 🧾 Automador de Recibos com Google Apps Script (Sheet2PDF)

Um sistema de automação desenvolvido em JavaScript (Google Apps Script) para otimizar o fluxo financeiro de um estúdio. O script escuta edições em uma planilha do Google Sheets, gera um recibo em PDF estilizado com HTML/CSS e o organiza automaticamente em pastas estruturadas no Google Drive.

## 🚀 Funcionalidades
- **Geração Dinâmica de PDF:** Converte dados de células (Nome, Valor, Data, Pagamento) em um documento PDF profissional.
- **Roteamento Inteligente de Pastas:** O algoritmo verifica o professor responsável e o mês atual, criando ou localizando pastas no Google Drive automaticamente (Ex: `Recibos > Lari e Lu > Junho`).
- **Nomenclatura Cronológica:** Os arquivos são salvos no padrão `AAAAMMDD_NomeDoAluno.pdf` para garantir ordenação perfeita no Drive.
- **Tratamento de Erros:** Sistema de validação para impedir falhas ao clicar em colunas vazias e uso de `toast` para feedback visual em tempo real na planilha.

## 🛠️ Tecnologias Utilizadas
- **JavaScript (ES6)**
- **Google Apps Script (GAS)**
- **Google Sheets API & Google Drive API**
- **HTML5 & CSS3** (Templates)

## 🔮 Próximos Passos (Roadmap)
- [ ] Integração com API do WhatsApp para envio automático do PDF gerado diretamente para o número do cliente.

## 👨‍💻 Como usar
1. Clone este repositório.
2. Copie o conteúdo de `Code.js` para o editor de script de uma planilha do Google.
3. Crie um arquivo `Recibo.html` no mesmo projeto com o template desejado.
4. Substitua o `ID_PASTA_RECIBOS` pelo ID da sua pasta raiz no Drive.
5. Configure um acionador (Trigger) `Ao Editar` (onEdit) para a função principal.
