import Style from "../modules/css/header.module.css";
import logo from "../assets/image/diversity-vision-logo.svg";
import login from "../assets/image/login.svg";
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className={Style.header}>
      <Link to="/home">
        <div className={Style.logoContainer}>
          <img src={logo} alt="Logo" className={Style.logo} />
        </div>
      </Link>
      
      <ul>
        <li className={Style.navItem}><a href="/home">inicio</a></li>
        <li className={Style.navItem}><a href="/home#eixos">Pilares Temáticos</a></li>
        <li className={Style.navItem}><a href="/educativo">Guia Educativo</a></li>
        <li className={Style.navItem}><a href="#canais">Canais de Ajuda</a></li>
        <li className={Style.navItem}><a href="/biblioteca">Biblioteca</a></li>
      </ul>


      <button className={Style.buttonHelp}>Precisa de Ajuda/ Denuncie</button>

      <button className={Style.buttonLogin}><img src={login} alt="Login" /></button>
    </header>

  );
}

export default Header;