#  Cursor Glow Effect

<div align="center">

![Preview do Projeto](assets/preview.png)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)

Um efeito interativo moderno de brilho que acompanha o cursor do mouse, criando uma experiência visual imersiva e premium.

[ Ver Demo](#-como-usar)  [ Documentação](#-sobre-o-projeto)  [ Contato](#-desenvolvedor)

</div>

---

##  Sobre o Projeto

Este projeto apresenta um **efeito de brilho (glow effect)** que segue o movimento do cursor através da tela. O design minimalista com fundo preto e efeitos de luz vibrantes cria uma atmosfera moderna e envolvente.

###  Características Principais

-  **Efeito de brilho colorido** seguindo o cursor em tempo real
-  **Gradiente radial** com cores vibrantes (roxo, violeta e rosa)
-  **Animações suaves** com transições fluidas
-  **Ícone do Discord animado** no centro da página
-  **Performance otimizada** com CSS puro e JavaScript vanilla
-  **Totalmente responsivo** e adaptável

---

##  Tecnologias Utilizadas

Este projeto foi desenvolvido com tecnologias web fundamentais:

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização avançada com gradientes, animações e efeitos visuais
- **JavaScript (ES6+)** - Interatividade e rastreamento do cursor

### Recursos CSS Avançados

- \
adial-gradient\ para o efeito de brilho
- \ilter: blur()\ para suavização
- \mix-blend-mode: screen\ para combinação de cores
- \@keyframes\ para animações personalizadas
- \	ransform\ e \	ransition\ para movimentos suaves

---

##  Como Usar

### Instalação Local

1. **Clone ou baixe este repositório**

\\\ash
git clone [URL-DO-SEU-REPOSITORIO]
\\\

2. **Navegue até a pasta do projeto**

\\\ash
cd brilho-acompanha-o-mouse
\\\

3. **Abra o arquivo \index.html\ no navegador**

   - Dê um duplo clique no arquivo \index.html\, ou
   - Arraste o arquivo para o navegador, ou
   - Use um servidor local (Live Server, etc.)

###  Como Adicionar Este Efeito ao Seu Site

Quer adicionar esse efeito de cursor brilhante ao seu próprio projeto? É simples!

#### Passo 1: Adicione o HTML

No seu arquivo HTML, adicione este elemento dentro do \<body>\:

\\\html
<div class="cursor-glow"></div>
\\\

#### Passo 2: Adicione o CSS

Copie este código para o seu arquivo CSS:

\\\css
.cursor-glow {
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(
        circle,
        rgba(138, 43, 226, 0.6) 0%,
        rgba(75, 0, 130, 0.4) 30%,
        rgba(255, 20, 147, 0.3) 50%,
        transparent 70%
    );
    pointer-events: none;
    transform: translate(-50%, -50%);
    z-index: 9999;
    filter: blur(40px);
    opacity: 0;
    transition: opacity 0.3s ease;
    mix-blend-mode: screen;
}

body:hover .cursor-glow {
    opacity: 1;
}
\\\

#### Passo 3: Adicione o JavaScript

Adicione este código ao final do seu arquivo JavaScript (ou antes do \</body>\):

\\\javascript
const cursorGlow = document.querySelector('.cursor-glow');

document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});
\\\

**Pronto!**  O efeito de brilho agora está funcionando no seu site.

>  **Dica:** Você pode personalizar as cores no \
adial-gradient\ e ajustar o tamanho (\width\ e \height\) para se adequar ao design do seu projeto.

---

##  Estrutura do Projeto

\\\
brilho-acompanha-o-mouse/

 assets/
    discord.svg          # Ícone do Discord
    preview.png          # Captura de tela do projeto

 index.html               # Estrutura HTML principal
 style.css                # Estilos e animações
 script.js                # Lógica de interatividade
 README.md                # Documentação do projeto
\\\

---

##  Capturas de Tela

<div align="center">

### Vista Geral do Projeto
![Preview](assets/preview.png)

*Efeito de brilho seguindo o cursor com ícone do Discord centralizado*

</div>

---

##  Funcionalidades

-  **Efeito de brilho** que segue o cursor suavemente
-  **Gradiente colorido** com cores personalizáveis
-  **Animação de flutuação** no ícone do Discord
-  **Efeito hover** interativo no ícone
-  **Design responsivo** para todos os dispositivos
-  **Performance otimizada** sem dependências externas

---

##  Desenvolvedor

<div align="center">

### **Guilherme Queiroz (Guielihan)**

Desenvolvedor Front-End apaixonado por criar experiências web interativas e visuais.

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.com/users/1297971679737413632)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/devguielihan/)
[![Gmail](https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:devguielihan@gmail.com)

---

**Feito com  por Guilherme Queiroz**

</div>

---

##  Licença

Este projeto está sob licença livre. Sinta-se à vontade para usar, modificar e distribuir.

---

##  Contribuições

Contribuições, issues e sugestões são sempre bem-vindas! Sinta-se livre para abrir uma issue ou enviar um pull request.

---

<div align="center">

**Se este projeto foi útil, considere dar uma !**

</div>