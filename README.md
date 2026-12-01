# AgroSolo2 — Página de vendas | Interpretação de Análise do Solo

Pacote para publicação no GitHub Pages. Inclui a página de vendas (`index.html`), o QR Code PIX extraído do PDF encaminhado (`assets/pix-qr.png`) e o backend Google Apps Script (`Code.gs`) responsável por salvar os comprovantes no Google Drive.

## O que está incluído

- Página responsiva para computador e celular.
- Identidade visual verde/solo, fotografias externas, animações de entrada e barra de progresso.
- Data, horário, modalidade, investimento e conteúdo programático informados.
- Apresentação do instrutor e da experiência profissional informada.
- Checkout Nubank, chave PIX copiável e QR Code PIX de R$ 300,00.
- Formulário de matrícula com nome completo, formação, WhatsApp, e-mail e comprovante.
- Backend para armazenar comprovantes na pasta do Drive informada.
- Direcionamento ao grupo da turma no WhatsApp após a solicitação de envio.

## 1. Ativar o recebimento automático no Google Drive

O GitHub Pages não tem permissão própria para gravar arquivos no Google Drive. Por isso, é necessário implantar o arquivo `Code.gs` como um Aplicativo da Web do Google Apps Script.

1. Acesse <https://script.google.com/> usando a conta Google que tem acesso à pasta de recebimento.
2. Crie um projeto novo.
3. Apague o código inicial e cole todo o conteúdo do arquivo `Code.gs` deste pacote.
4. Salve o projeto.
5. No editor, selecione a função `authorizeDriveAccess` e clique em **Executar**. Autorize o acesso ao Google Drive e confirme que o nome da pasta aparece no registro de execução.
6. Clique em **Implantar > Nova implantação**.
7. Em **Selecionar tipo**, escolha **Aplicativo da Web**.
8. Em **Executar como**, selecione **Eu** (a conta proprietária do script).
9. Em **Quem pode acessar**, selecione **Qualquer pessoa**. Essa opção é necessária para que visitantes do GitHub Pages possam enviar o comprovante sem login Google.
10. Clique em **Implantar**.
11. Copie a URL do aplicativo implantado. Ela termina em `/exec`.

A documentação oficial descreve a implantação de Apps Script como aplicativo da Web e as opções de execução/permissão: <https://developers.google.com/apps-script/guides/web?hl=pt-br>.

## 2. Conectar o formulário do site ao Apps Script

1. Abra `index.html` em um editor de texto.
2. Procure a linha:

   ```js
   const APPS_SCRIPT_URL = 'COLE_AQUI_A_URL_DO_APPS_SCRIPT_TERMINADA_EM_EXEC';
   ```

3. Substitua o texto de exemplo pela URL `/exec` obtida na etapa anterior, mantendo as aspas simples. Exemplo de formato (URL ilustrativa):

   ```js
   const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/SEU_ID_DE_IMPLANTACAO/exec';
   ```

4. Salve o arquivo. Não publique o site antes de inserir a URL real.

## 3. Publicar no GitHub Pages

1. Crie um repositório no GitHub (por exemplo, `curso-interpretacao-solo`).
2. Envie para a raiz do repositório os arquivos `index.html` e `Code.gs`, o arquivo `README.md` e a pasta `assets` com `pix-qr.png`.
3. No repositório, abra **Settings > Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/ (root)`; salve.
6. Aguarde a publicação e abra o endereço `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

O `Code.gs` é mantido no repositório para facilitar a manutenção, mas sua execução acontece no Google Apps Script, não no GitHub Pages.

## 4. Teste obrigatório antes de divulgar

Faça um teste completo com um comprovante de teste (sem dados bancários sensíveis):

1. Abra a página publicada.
2. Confira se as imagens e o QR Code aparecem.
3. Teste o botão do checkout Nubank e o botão de WhatsApp.
4. Realize um envio de teste usando um arquivo pequeno.
5. Abra a pasta do Google Drive e confirme se o arquivo foi criado e se a descrição contém os dados informados.
6. Confirme se o link do grupo da turma abre corretamente.

**Importante sobre o retorno do formulário:** por se tratar de uma página hospedada em outro domínio, o navegador envia a solicitação ao Apps Script em modo `no-cors`. Isso impede que a página leia a resposta detalhada do Google. A tela informa que a solicitação foi encaminhada, mas não consegue comprovar sozinha que o arquivo foi efetivamente gravado. Após a resposta da requisição, a página redireciona para o grupo da turma no WhatsApp. Por esse motivo, faça o teste de ponta a ponta antes da divulgação e confira a pasta de destino.

## 5. Pasta de destino e dados

O `Code.gs` está configurado para a pasta indicada pelo proprietário:

`https://drive.google.com/drive/folders/1DPBCuAnGBRHblGhBfKn69O3-ITNVKUWS`

Os comprovantes são gravados na pasta com nome contendo matrícula, nome do participante e data/hora. Os dados de nome, formação, WhatsApp e e-mail são inseridos na descrição do arquivo para facilitar a conferência.

O script aceita PDF, PNG, JPG/JPEG e WEBP, com limite de 6 MB por arquivo. O campo invisível de honeypot e as validações básicas reduzem envios automatizados simples, mas não substituem CAPTCHA ou proteção antiabuso em caso de grande volume.

**Privacidade e acesso:** o aplicativo é público para receber envios, mas a pasta do Drive não precisa ser pública. Mantenha a pasta privada e limite o acesso de leitura aos responsáveis pela matrícula. Como o Apps Script executa como o proprietário, qualquer pessoa com acesso ao formulário publicado pode tentar enviar arquivos para essa pasta; monitore os envios e, se a página receber tráfego elevado, considere adicionar CAPTCHA ou uma camada de autenticação.

## 6. Informações configuradas

- Curso: Interpretação de Análise do Solo.
- Modalidade: ao vivo e on-line.
- Datas: 13, 14 e 15 de janeiro de 2027.
- Horário: 18h às 21h.
- Investimento: R$ 300,00.
- Pagamento por checkout Nubank: PIX ou cartão em até 12 vezes, conforme condições apresentadas no checkout.
- PIX direto: chave CPF `008.854.111-88`.
- Favorecido exibido no QR Code: Edson Dias de Oliveira Neto.
- Link do grupo: configurado no `index.html`.
- WhatsApp particular: `https://wa.me/5598984458153`.

O QR Code foi extraído do PDF fornecido e seu conteúdo foi decodificado para conferência: chave PIX CPF `00885411188`, nome `EDSON DIAS DE OLIVEIRA NETO` e valor fixo `R$ 300,00`.

## 7. Imagens externas

A página utiliza imagens remotas para a ambientação visual. Caso algum endereço deixe de funcionar ou o site de origem bloqueie incorporação, substitua a URL no atributo `src` ou no CSS por uma imagem que você tenha direito de utilizar.

Fontes atualmente referenciadas:
- <https://assets.revistacultivar.com.br/25c13256-8479-4a08-8f62-24b453ead545.jpg>
- <https://kalrofarmnaivasha.org/assets/soil-testing-C4yW4Ziu.jpg>
- <https://www.elevify.com/_next/image?q=70&url=https%3A%2F%2Fproduction.elevify-cdn.com%2Fimages%2F2026-05%2F4002ce87-8447-4fb9-bc3c-b296a56344ea.jpg&w=3840>
- <https://inbusiness.kz/uploads/2026-4/YYdvvHgJ.png>

As fotografias são carregadas diretamente dos respectivos endereços externos. Para máxima estabilidade, substitua-as por arquivos próprios ou por imagens licenciadas que sejam incluídas na pasta `assets`.
