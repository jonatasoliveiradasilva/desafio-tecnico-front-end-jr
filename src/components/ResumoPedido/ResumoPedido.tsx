import "./ResumoPedido.scss";

import tecladoMecanico from "../../assets/images/teclado-mecanico.png";

const ResumoPedido = () => {
    return (
        <aside className="resumo-pedido">
            <h2 className="resumo-pedido__titulo">Resumo do Pedido</h2>
            <div className="resumo-pedido__produto">
                <img
                    className="resumo-pedido__imagem"
                    src={tecladoMecanico}
                    alt="Teclado mecânico branco KeyFlow 75"
                />
                <div>
                    <h3>KeyFlow 75</h3>
                    <p>Quantidade: 1</p>
                </div>
                <strong>R$ 329,90</strong>
            </div>
            <div className="resumo-pedido__total">
                <span>Total</span>
                <strong>R$ 329,90</strong>
            </div>
        </aside>
    );
};

export default ResumoPedido;
