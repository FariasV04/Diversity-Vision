import Style from "../modules/css/footer.module.css";
import Insta from "../assets/image/insta.webp";
import Twiter from "../assets/image/twitter.webp";
import Tiktok from "../assets/image/tiktok.webp";
import logo from "../assets/image/diversity-vision-logo-diversity-branco.svg";

function Footer() {
    return (
        <footer>
            <section className={Style.mainFooterCotent}>
                <div className={Style.logo}>
                    <img src={logo} alt="Logo Diversity Vision" />
                </div>
                <div className={Style.socialMedia}>
                    <img src={Insta} alt="Instagram" />
                    <img src={Twiter} alt="Twitter" />
                    <img src={Tiktok} alt="TikTok" />
                </div>
            </section>
            <section className={Style.footerInfo}>
                <p>© 2026 Diversity Vision</p>
                <p>Politica de Privacidade</p>
            </section>
        </footer>
    );
}

export default Footer;