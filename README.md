# YS Nutrição

Landing page fictícia de nutrição criada exclusivamente para estudo e portfólio. O projeto utiliza HTML, CSS e JavaScript puro para demonstrar a construção de uma interface institucional responsiva, acessível e tecnicamente preparada para SEO.

O site não representa uma clínica, um consultório ou um serviço profissional real.

## Aviso importante

> Este é um projeto fictício e meramente demonstrativo. Nome profissional, CRN, formação, especializações, estatísticas, depoimentos, condições de saúde mencionadas, telefone, endereço, e-mail, integração com WhatsApp e demais informações profissionais e comerciais não correspondem a uma oferta real de serviços.
>
> O conteúdo não constitui orientação médica ou nutricional. Não insira dados pessoais ou informações de saúde reais no formulário demonstrativo.

## Objetivos do projeto

- Criar uma interface institucional para um projeto de nutrição.
- Apresentar serviços, planos e abordagem.
- Demonstrar resultados e depoimentos fictícios.
- Implementar contato demonstrativo pelo WhatsApp.
- Praticar HTML semântico.
- Aplicar SEO técnico.
- Implementar responsividade.
- Melhorar a acessibilidade.
- Praticar JavaScript sem frameworks.

## Tecnologias

- HTML5
- CSS3
- JavaScript
- Google Fonts

## Funcionalidades

- Cabeçalho e menu responsivo.
- Navegação interna entre seções.
- Apresentação de serviços e planos.
- Galeria semântica.
- Modal de vídeo.
- Formulário demonstrativo integrado ao WhatsApp.
- Tratamento de pop-up bloqueado.
- Atualização automática do ano no rodapé.
- Conteúdo progressivo e legível sem JavaScript.
- Navegação por teclado.
- Controle e restauração de foco no menu e no modal.
- Suporte a `prefers-reduced-motion`.
- Layout responsivo.
- Avisos claros de projeto fictício.

## Estrutura do projeto

```text
ysnutricao/
├── css/
│   └── styles.css
├── images/
│   ├── 202511142026_a6799PuF.mp4
│   ├── alimento01.jpg
│   ├── alimento02.jpg
│   ├── alimento03.jpg
│   ├── favicon.svg
│   └── logo.svg
├── js/
│   └── java.js
├── .gitignore
├── index.html
└── README.md
```

## Como executar localmente

1. Clone o repositório:

   ```bash
   git clone <URL_DO_REPOSITORIO>
   ```

2. Entre na pasta:

   ```bash
   cd ysnutricao
   ```

3. Abra o projeto preferencialmente com a extensão Live Server no VS Code.

Como alternativa, se o Python estiver instalado, execute:

```bash
python -m http.server 8000
```

Depois, acesse:

```text
http://localhost:8000/
```

O projeto não possui processo de build, instalação de dependências ou arquivo `package.json`.

## Uso demonstrativo do WhatsApp

O número configurado é apenas um placeholder inválido. A integração demonstra tecnicamente a montagem e codificação de uma mensagem para o WhatsApp.

- Não envie mensagens ao número demonstrativo.
- Substitua o placeholder antes de qualquer uso real.
- Nenhuma mensagem é enviada automaticamente.
- A abertura do WhatsApp depende de uma ação voluntária no botão do formulário.

## Formulário e privacidade

O formulário é exclusivamente demonstrativo. Dados pessoais ou informações de saúde reais não devem ser inseridos.

Sem JavaScript, os campos permanecem desabilitados para evitar envio inseguro. O projeto não possui backend, banco de dados, cookies ou armazenamento local dos dados preenchidos.

Em uma aplicação real, seria necessário implementar uma política de privacidade, definir uma base legal aplicável e adotar tratamento técnico e organizacional adequado para dados sensíveis. Esta demonstração não faz alegações definitivas de conformidade com a LGPD.

## HTML semântico e SEO técnico

O HTML implementa:

- idioma `pt-BR`;
- exatamente um elemento `main`;
- exatamente um elemento `h1`;
- hierarquia lógica de títulos;
- `title` e meta description;
- metadados sociais sem URLs fictícias;
- imagens com textos alternativos e dimensões declaradas;
- conteúdo principal disponível sem JavaScript;
- preconnect para o Google Fonts e `font-display` pela opção `display=swap`;
- meta `theme-color`.

Não foram adicionados canonical, `og:url`, imagem social absoluta, dados estruturados profissionais, `robots.txt` ou `sitemap.xml`. Esses recursos dependem de um domínio definitivo e de dados profissionais reais e verificáveis.

## Acessibilidade

- Link para pular diretamente ao conteúdo principal.
- Indicadores de foco visíveis.
- Menu acessível por teclado.
- Modal com gerenciamento, contenção e restauração de foco.
- Mensagens de estado com `aria-live`.
- Conteúdo funcional ou legível sem JavaScript.
- Respeito à preferência por redução de movimento.
- Galeria estruturada com `figure`, imagens e legendas.

## Responsividade

O layout foi preparado para computadores, tablets e celulares, incluindo telas estreitas. Grades, navegação, cards, formulário, galeria e modal se adaptam aos breakpoints definidos no CSS.

## Mídias

O projeto utiliza imagens JPG, arquivos SVG e vídeo MP4.

A autoria, a licença e a autorização de uso desses arquivos devem ser verificadas antes de qualquer publicação ou reutilização. A otimização e conversão para formatos modernos ainda não foram realizadas.

## Melhorias futuras

- Substituir todos os dados demonstrativos por informações reais e autorizadas.
- Confirmar autoria e licenças das mídias.
- Converter imagens para WebP ou AVIF.
- Criar imagens responsivas.
- Adicionar legendas ao vídeo.
- Implementar um backend seguro.
- Criar uma política de privacidade adequada.
- Configurar canonical e metadados com um domínio real.
- Criar `robots.txt` e `sitemap.xml` quando o site for publicado.
- Adicionar dados estruturados somente com credenciais reais verificadas.
- Adicionar testes automatizados.
- Realizar testes formais com leitores de tela.

## Autoria

Willian da Silva Figueiredo
