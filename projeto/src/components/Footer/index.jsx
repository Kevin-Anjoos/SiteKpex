// projeto\src\assets\components\Footer

import './style.css';

function Footer() {
    return (
        <footer className="footer-container">
            <br /> Kpex Soluções 
            <br /> CNPJ: 123.1231.3112.32/0001-90 
            <br/>&copy; {new Date().getFullYear()} | Todos Os Direitos Reservados
            
        </footer>
    );
}

export default Footer;