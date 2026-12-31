import "./Header.scss";

const Header = () => {
    return (
        <header className="cabecalho">
            <a href="/" className="cabecalho__logo">
                Easy <span>Payment</span>
            </a>
            <p className="cabecalho__descricao">Pagamento simples e seguro.</p>
        </header>
    );
}

export default Header;
