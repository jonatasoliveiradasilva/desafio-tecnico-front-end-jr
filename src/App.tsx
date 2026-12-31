import { useState } from "react";

import "./App.scss";

import Header from "./components/Header/Header";
import FormularioCliente from "./components/FormularioCliente/FormularioCliente";
import FormularioPagamento from "./components/FormularioPagamento/FormularioPagamento";
import ResumoPedido from "./components/ResumoPedido/ResumoPedido";

type DadosPedido = {
  nome: string;
  email: string;
  pagamento: string;
};

const App = () => {

  const [dadosPedido, setDadosPedido] = useState<DadosPedido | null>(null);

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {

    event.preventDefault();

    const formulario = new FormData(event.currentTarget);

    const nome = formulario.get("nome");
    const email = formulario.get("email");
    const pagamento = formulario.get("formaPagamento");

    const formasPagamento: Record<string, string> = {
      credito: "Cartão de Crédito",
      debito: "Cartão de Débito",
      pix: "Pix",
      boleto: "Boleto Bancário",
    };

    if (
      typeof nome !== "string" ||
      typeof email !== "string" ||
      typeof pagamento !== "string"
    ) {
      return;
    }

    const formaPagamento = formasPagamento[pagamento];

    if (!formaPagamento) {
      return;
    }

    setDadosPedido({
      nome,
      email,
      pagamento: formaPagamento,
    });
  };

  return (
    <div className="container">
      <Header />
      <main className="checkout">
        <div className="checkout__formulario">
          <form onSubmit={handleSubmit}>
            <FormularioCliente />
            <FormularioPagamento />
          </form>
          {
            dadosPedido && (
              <div className="checkout__mensagem" role="status">
                <h2>Pedido confirmado!</h2>
                <p>Obrigado, {dadosPedido.nome}.</p>
                <p>E-mail: {dadosPedido.email}.</p>
                <p>Forma de Pagamento: {dadosPedido.pagamento}.</p>
                <small>
                  Esta é uma simulação.
                  Nenhum pagamento foi realizado.
                </small>
                <button
                  type="button"
                  onClick={() => {
                    setDadosPedido(null);
                    const formulario = document.querySelector("form");
                    formulario?.reset();
                  }}
                >
                  Nova tentativa
                </button>
              </div>
            )
          }
        </div>
        <div className="checkout__resumo">
          <ResumoPedido />
        </div>
      </main>
    </div>
  );
};

export default App;
