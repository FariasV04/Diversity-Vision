import Styles from '../modules/css/home.module.css';
import World from '../assets/image/world.svg';
import Saq from '../assets/image/saq.svg';
import Heart from '../assets/image/heart.svg';

function Canais() {
    return(
        <div className={Styles.contatos} id="canais">
        <h2 className={Styles.tituloContato}>Contatos de Emergência</h2>
        <p className={Styles.textoContato}>Linhas diretas gratuitas, anônimas e operantes 24 horas por dia.</p>

        <div className={Styles.contatoCards}>
          <div className={Styles.contatoCard}>
            <img className={Styles.iconeContato} src={World} alt="" />
            <h3 className={Styles.cardTitulo}>Disque 100</h3>
            <p className={Styles.texto}>Direitos Humanos</p>
            <a className={Styles.botaoContato} href="tel:100">Ligar 100</a>
          </div>

          <div className={Styles.contatoCard}>
            <img className={Styles.iconeContato} src={Saq} alt="" />
            <h3 className={Styles.cardTitulo}>Ligue 180</h3>
            <p className={Styles.texto}>Atendimento à Mulher</p>
            <a className={Styles.botaoContato} href="tel:180">Ligar 180</a>
          </div>

          <div className={Styles.contatoCard}>
            <img className={Styles.iconeContato} src={Heart} alt="" />
            <h3 className={Styles.cardTitulo}>CVV 188</h3>
            <p className={Styles.texto}>Apoio Emocional</p>
            <a className={Styles.botaoContato} href="tel:188">Ligar 188</a>
          </div>
        </div>
      </div>
    )
}

export default Canais;

