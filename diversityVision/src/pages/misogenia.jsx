import Styles from '../modules/css/misogenia.module.css';
import Header from '../modules/header.jsx';
import Footer from '../modules/footer.jsx';
import Bandeira from '../assets/image/bandeiramulher.jpeg';
import Canais from '../modules/contact.jsx';

function Misogenia() {
  return (
    <div className={Styles.page}>
      <Header />

      <div className={Styles.hero}>
        <div className={Styles.heroTexto}>
          <h1 className={Styles.titulo}>Misoginia</h1>
          <p className={Styles.subtitulo}>Prevenção à violência de gênero e proteção imediata.</p>
          <div className={Styles.botoes}>
            <a className={Styles.botaoRoxo} href="#indicadores">Ver Indicadores</a>
            <a className={Styles.botaoClaro} href="#canais">Canais de Apoio</a>
          </div>
        </div>

        <div className={Styles.heroDireita}>
          <img className={Styles.heroImagem} src={Bandeira} alt="Cinco mulheres de diferentes idades e origens, olhando para a câmera" />
        </div>
      </div>

      <div className={Styles.faixa} id="indicadores">
        <div className={Styles.conteudo}>
          <div className={Styles.cabecalho}>
            <div>
              <p className={Styles.rotulo}>Panorama estatístico</p>
              <h2 className={Styles.tituloSecao}>Indicadores Estruturais em Tempo Real</h2>
            </div>
            <p className={Styles.fonteAside}>
              Fontes: Fórum Brasileiro de Segurança Pública (FBSP) e Conselho Nacional de Justiça (CNJ)
            </p>
          </div>

          <div className={Styles.cards}>
            <div className={Styles.card}>
              <p className={`${Styles.rotuloContato} ${Styles.rotuloPerigo}`}>Frequência crítica</p>
              <p className={Styles.numero}>1 a cada 6h</p>
              <p className={Styles.texto}>Intervalo médio de feminicídio</p>
            </div>

            <div className={Styles.card}>
              <p className={Styles.rotuloContato}>Medidas concedidas</p>
              <p className={Styles.numero}>440.100</p>
              <p className={Styles.texto}>Ordens protetivas de urgência</p>
            </div>

            <div className={Styles.card}>
              <p className={Styles.rotuloContato}>Marco jurídico</p>
              <p className={Styles.numero}>Lei 11.340</p>
              <p className={Styles.texto}>Lei Maria da Penha</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className={Styles.bloco} id="historia">
        <div className={Styles.conteudo}>
          <div className={Styles.cabecalho}>
            <div>
              <p className={Styles.rotulo}>Uma história que mudou a lei</p>
              <h2 className={Styles.tituloSecao}>De Maria da Penha ao Feminicídio como Crime Autônomo</h2>
            </div>
          </div>
          <p className={Styles.textoIntro}>
            Misoginia é o desprezo ou a aversão às mulheres. Ela sustenta a violência de gênero, que muitas vezes começa com controle e humilhação antes de chegar à agressão física. A trajetória de Maria da Penha mostra como a luta de uma mulher transformou a lei para todas.
          </p>

          <div className={Styles.linhaTempo}>
            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>1983</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>A violência</h3>
                <p className={Styles.marcoTexto}>Maria da Penha Maia Fernandes sofreu uma tentativa de homicídio pelo então marido e ficou paraplégica. Semanas depois, sofreu nova agressão dentro de casa.</p>
              </div>
            </div>

            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>2001</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>Brasil é responsabilizado</h3>
                <p className={Styles.marcoTexto}>Depois de anos sem punição ao agressor, a Comissão Interamericana de Direitos Humanos (OEA) responsabilizou o Brasil por omissão diante da violência doméstica.</p>
              </div>
            </div>

            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>2006</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>Lei Maria da Penha</h3>
                <p className={Styles.marcoTexto}>A Lei 11.340, sancionada em 7 de agosto, cria mecanismos para prevenir e punir a violência doméstica e familiar contra a mulher.</p>
              </div>
            </div>

            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>2015</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>Lei do Feminicídio</h3>
                <p className={Styles.marcoTexto}>A Lei 13.104 inclui o feminicídio como qualificadora do homicídio e como crime hediondo.</p>
              </div>
            </div>

            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>2024</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>Pacote antifeminicídio</h3>
                <p className={Styles.marcoTexto}>A Lei 14.994 torna o feminicídio um crime autônomo, com pena de 20 a 40 anos de reclusão.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={Styles.faixa} id="tipos">
        <div className={Styles.conteudo}>
          <div className={Styles.cabecalho}>
            <div>
              <p className={Styles.rotulo}>Lei Maria da Penha, art. 7º</p>
              <h2 className={Styles.tituloSecao}>As Cinco Formas de Violência</h2>
            </div>
          </div>

          <div className={Styles.cards}>
            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Violência física</h3>
              <p className={Styles.texto}>Qualquer conduta que ofenda a integridade ou a saúde do corpo: empurrões, tapas, socos, estrangulamento.</p>
            </div>

            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Violência psicológica</h3>
              <p className={Styles.texto}>Ameaças, humilhações, vigilância constante, isolamento e manipulação que causam dano emocional.</p>
            </div>

            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Violência sexual</h3>
              <p className={Styles.texto}>Forçar relação ou ato sexual, ou impedir o uso de métodos contraceptivos. Vale também dentro do casamento.</p>
            </div>

            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Violência patrimonial</h3>
              <p className={Styles.texto}>Reter ou destruir documentos, bens, objetos de trabalho ou dinheiro da mulher.</p>
            </div>

            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Violência moral</h3>
              <p className={Styles.texto}>Calúnia, difamação e injúria: acusações falsas, ofensas e exposição da reputação.</p>
            </div>
          </div>
        </div>
      </div>

      <div className={Styles.bloco} id="sinais">
        <div className={Styles.conteudo}>
          <div className={Styles.cabecalho}>
            <div>
              <p className={Styles.rotulo}>Reconheça cedo</p>
              <h2 className={Styles.tituloSecao}>Sinais de Alerta em um Relacionamento Abusivo</h2>
            </div>
          </div>

          <div className={Styles.cards}>
            <div className={`${Styles.card} ${Styles.cardClaro}`}>
              <h3 className={Styles.cardTitulo}>Ciúme e controle</h3>
              <p className={Styles.texto}>Cobra explicações o tempo todo e decide com quem ela pode falar ou o que pode vestir.</p>
            </div>

            <div className={`${Styles.card} ${Styles.cardClaro}`}>
              <h3 className={Styles.cardTitulo}>Isolamento</h3>
              <p className={Styles.texto}>Afasta a mulher de amigos, família e colegas de trabalho.</p>
            </div>

            <div className={`${Styles.card} ${Styles.cardClaro}`}>
              <h3 className={Styles.cardTitulo}>Controle de celular e dinheiro</h3>
              <p className={Styles.texto}>Vigia mensagens e redes sociais, e restringe o acesso a dinheiro e contas.</p>
            </div>

            <div className={`${Styles.card} ${Styles.cardClaro}`}>
              <h3 className={Styles.cardTitulo}>Humilhação</h3>
              <p className={Styles.texto}>Xingamentos e piadas ofensivas, inclusive em público, seguidos de pedidos de desculpa.</p>
            </div>

            <div className={`${Styles.card} ${Styles.cardClaro}`}>
              <h3 className={Styles.cardTitulo}>Ameaças</h3>
              <p className={Styles.texto}>Ameaça agredir, tirar os filhos ou se machucar caso ela o deixe; quebra objetos.</p>
            </div>

            <div className={`${Styles.card} ${Styles.cardClaro}`}>
              <h3 className={Styles.cardTitulo}>Culpabilização</h3>
              <p className={Styles.texto}>Diz que a violência foi culpa dela e que ele “vai mudar”, repetindo o ciclo.</p>
            </div>
          </div>

          <div className={Styles.citacao}>
            <p className={Styles.citacaoTexto}>“Não se nasce mulher, torna-se mulher.”</p>
            <p className={Styles.citacaoAutor}>Simone de Beauvoir, O Segundo Sexo (1949)</p>
          </div>
        </div>
      </div>

     <Canais />

      <Footer />
    </div>
  )
};

export default Misogenia