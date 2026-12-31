# 💳 Easy Payment

- Uma interface de checkout desenvolvida como parte de um desafio técnico para a vaga de **Desenvolvedor Front End Júnior.**

- O projeto tem como objetivo apresentar uma experiência de checkout simples, intuitiva e responsiva, permitindo o preenchimento de dados pessoais, a seleção de uma forma de pagamento e a validação das informações antes da confirmação simulada do pedido.

## 📖 Sobre o Projeto

- O Easy Payment é uma aplicação Front End que simula o fluxo de um checkout de compras.

- A interface foi desenvolvida com foco em organização dos componentes, experiência do usuário, responsividade e boas práticas de desenvolvimento com React e TypeScript.

## 📸 Capturas de Tela

<img
  src="/src/assets/images/easy-payment.png"
  alt="Captura de Tela do Easy Payment"
/>
<img
  src="/src/assets/images/simulacao-pagamento.png"
  alt="Captura de Tela do Easy Payment com a simulação do pagamento confirmado"
/>

## ✨ Funcionalidades Implementadas

- Interface de checkout responsiva.
- Formulário para preenchimento de nome e e-mail.
- Validação de campos obrigatórios.
- Validação nativa do formato de e-mail.

- Seleção de formas de pagamento:
  
  - Cartão de Crédito;
  - Cartão de Débito;
  - Pix;
  - Boleto Bancário.

- Resumo do pedido com identificação do produto, quantidade e valor.
- Validação dos dados preenchidos.
- Exibição dinâmica de uma mensagem de confirmação.
- Identificação da forma de pagamento selecionada.
- Opção de iniciar uma nova tentativa, limpando os campos do formulário.

## 🛠️ Tecnologias Utilizadas

<p align="left">
  <img
    height="65"
    src="https://raw.githubusercontent.com/marwin1991/profile-technology-icons/refs/heads/main/icons/react.png"
    title="React"
  />
  <img
    height="65"
    src="https://raw.githubusercontent.com/marwin1991/profile-technology-icons/refs/heads/main/icons/sass.png"
    title="SASS/SCSS"
  />
  <img
    height="65"
    src="https://raw.githubusercontent.com/marwin1991/profile-technology-icons/refs/heads/main/icons/typescript.png"
    title="TypeScript"
  />
  <img
    height="65"
    src="https://raw.githubusercontent.com/marwin1991/profile-technology-icons/refs/heads/main/icons/vite.png"
    title="Vite"
  />
</p>

- **React** - Construção da interface e componentização.
- **Sass (SCSS)** - Estilização dos componentes.
- **TypeScript** - Tipagem e organização dos dados.
- **Vite** - Ambiente de desenvolvimento e build.

## 📂 Estrutura do Projeto

```text
desafio-tecnico-front-end-jr/
│
├── public/
│   └── favicon-easy-payment.png
│
├── src/
│   ├── assets/
│   │   └── images/
│   │       └── teclado-mecanico.png
│   │
│   ├── components/
│   │   ├── FormularioCliente/
│   │   │   ├── FormularioCliente.scss
│   │   │   └── FormularioCliente.tsx
│   │   │
│   │   ├── FormularioPagamento/
│   │   │   ├── FormularioPagamento.scss
│   │   │   └── FormularioPagamento.tsx
│   │   │
│   │   ├── Header/
│   │   │   ├── Header.scss
│   │   │   └── Header.tsx
│   │   │
│   │   └── ResumoPedido/
│   │       ├── ResumoPedido.scss
│   │       └── ResumoPedido.tsx
│   │
│   ├── App.scss
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── .gitignore
├── index.html
├── package-lock.json
├── package.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## 🚀 Como Executar

**1. Clone o repositório:**

```bash
git clone https://github.com/jonatasoliveiradasilva/desafio-tecnico-front-end-jr.git
```

**2. Acesse a pasta do projeto:**

```bash
cd desafio-tecnico-front-end-jr
```

**3. Instale as dependências:**

```bash
npm install
```

**4. Execute o ambiente de desenvolvimento:**

```bash
npm run dev
```

## ⚠️ Observação sobre a Integração de Pagamento

- O projeto contempla a interface e a validação Front End do fluxo de checkout.

- A integração com um gateway de pagamento e o processamento de transações reais não foram implementados nesta versão.

- As mensagens de confirmação representam apenas uma simulação do fluxo. Nenhum pagamento é realizado.

## 🎯 Objetivo de Aprendizado

- Este projeto também representa uma oportunidade de colocar em prática conhecimentos de desenvolvimento Front End, especialmente React, TypeScript, componentização, gerenciamento de estado, manipulação de eventos, validação de formulários e estilização responsiva.
