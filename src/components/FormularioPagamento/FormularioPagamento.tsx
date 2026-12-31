import "./FormularioPagamento.scss";

const FormularioPagamento = () => {
    return (
        <section className="formulario-pagamento">
            <h2
                className="formulario-pagamento__titulo">
                Formas de Pagamento
            </h2>
            <p
                className="formulario-pagamento__descricao">
                Escolha como deseja realizar o pagamento.
            </p>
            <fieldset className="formulario-pagamento__opcoes">
                <legend
                    className="formulario-pagamento__legenda">
                    Selecione uma opção:
                </legend>
                <label
                    className="formulario-pagamento__opcao"
                    htmlFor="credito"
                >
                    <input
                        id="credito"
                        type="radio"
                        name="formaPagamento"
                        value="credito"
                        required
                    />
                    <span>Cartão de Crédito</span>
                </label>
                <label
                    className="formulario-pagamento__opcao"
                    htmlFor="debito"
                >
                    <input
                        id="debito"
                        type="radio"
                        name="formaPagamento"
                        value="debito"
                    />
                    <span>Cartão de Débito</span>
                </label>
                <label
                    className="formulario-pagamento__opcao"
                    htmlFor="pix"
                >
                    <input
                        id="pix"
                        type="radio"
                        name="formaPagamento"
                        value="pix"
                    />
                    <span>Pix</span>
                </label>
                <label
                    className="formulario-pagamento__opcao"
                    htmlFor="boleto"
                >
                    <input
                        id="boleto"
                        type="radio"
                        name="formaPagamento"
                        value="boleto"
                    />
                    <span>Boleto Bancário</span>
                </label>
            </fieldset>
            <button
                className="formulario-pagamento__botao"
                type="submit"
            >
                Finalizar pagamento
            </button>
        </section>
    );
};

export default FormularioPagamento;
