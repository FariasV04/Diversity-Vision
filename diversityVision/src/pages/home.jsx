import Header from '../modules/header.jsx';
import Footer from '../modules/footer.jsx';
import Styles from '../modules/css/home.module.css';
import Diversidade from '../assets/image/diversidade.jpg';
import Canais from '../modules/contact.jsx';
import Racismo from '../assets/image/racismo.svg';
import Misogenia from '../assets/image/misogenia.svg';
import Transfobia from '../assets/image/transfobia.svg';
import Homofobia from '../assets/image/homofobia.svg';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className={Styles.homePage}>
      <Header />

      <div className={Styles.hero}>
        <div className={Styles.heroTexto}>
          <h1 className={Styles.titulo}>
            Informação e <span className={Styles.destaque}>Proteção</span>.
          </h1>
          <p className={Styles.subtitulo}>
            Dados independentes e acolhimento direto a serviço dos direitos civis.
          </p>
          <div className={Styles.botoes}>
            <a className={Styles.botaoRoxo} href="#eixos">Ver Indicadores</a>
            <a className={Styles.botaoClaro} href="#canais">Canais de Apoio</a>
          </div>
        </div>

        <div className={Styles.heroDireita}>
          <img className={Styles.heroImagem} src={Diversidade} alt="Assembleia comunitária por justiça racial" />
        </div>
      </div>

      <div className={Styles.faixa} id="eixos">
        <div className={Styles.conteudo}>
          <div className={Styles.cabecalho}>
            <div>
              <p className={Styles.rotulo}>Vigilância temática e acolhimento</p>
              <h2 className={Styles.tituloSecao}>Eixos Prioritários</h2>
            </div>
          </div>

          <div className={Styles.cards}>
            <Link to="/racismo">
              <div className={Styles.card}>
                <div className={Styles.cardTopo}>
                  <h3 className={Styles.cardTitulo}>Racismo</h3>
                  <img className={Styles.icone} src={Racismo} alt="" />
                </div>
                <p className={Styles.numero}>78,3%</p>
                <p className={Styles.texto}>Vítimas letais negras registradas</p>
                <a className={Styles.link} href="/racismo">Ver dados </a>
              </div>
            </Link>

            <Link to="/misogenia">
              <div className={Styles.card}>
                <div className={Styles.cardTopo}>
                  <h3 className={Styles.cardTitulo}>Misoginia</h3>
                  <img className={Styles.icone} src={Misogenia} alt="" />
                </div>
                <p className={Styles.numero}>1 a cada 6h</p>
                <p className={Styles.texto}>Casos de violência letal feminina</p>
                <a className={Styles.link} href="/misoginia">Ver dados </a>
              </div>
            </Link>

            <Link to="/transfobia">
            <div className={Styles.card}>
              <div className={Styles.cardTopo}>
                <h3 className={Styles.cardTitulo}>Transfobia</h3>
                <img className={Styles.icone} src={Transfobia} alt="" />
              </div>
              <p className={Styles.numero}>35 anos</p>
              <p className={Styles.texto}>Expectativa média de vida</p>
              <a className={Styles.link} href="/transfobia">Ver dados </a>
            </div>
            </Link>

            
            <Link to="/homofobia">
            <div className={Styles.card}>
              <div className={Styles.cardTopo}>
                <h3 className={Styles.cardTitulo}>Homofobia</h3>
                <img className={Styles.icone} src={Homofobia} alt="" />
              </div>
              <p className={Styles.numero}>73%</p>
              <p className={Styles.texto}>Índice estimado de subnotificação</p>
              <a className={Styles.link} href="/homofobia">Ver dados</a>
            </div>
          </Link>
          </div>
        </div>
      </div>

    <Canais />
      <Footer/>
    </div>
  );
}

export default Home;