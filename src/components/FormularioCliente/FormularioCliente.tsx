import "./FormularioCliente.scss";

const FormularioCliente = () => {
    return (
        <section className="formulario-cliente">
            <h2
                className="formulario-cliente__titulo">
                Dados Pessoais
            </h2>
            <p
                className="formulario-cliente__descricao">
                Digite os seus dados para continuar com o pagamento.
            </p>
            <div className="formulario-cliente__form">
                <div className="campo">
                    <label htmlFor="nome">Nome Completo</label>
                    <input
                        type="text"
                        name="nome"
                        id="nome"
                        placeholder="Digite o seu nome completo"
                        autoComplete="nome"
                        required
                    />
                </div>
                <div className="campo">
                    <label htmlFor="email">E-mail</label>
                    <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="Digite o seu e-mail"
                        autoComplete="email"
                        required
                    />
                </div>
            </div>
        </section>
    );
};

export default FormularioCliente;
