import Styles from '../modules/css/racismo.module.css';
import Header from '../modules/header.jsx';
import Footer from '../modules/footer.jsx';
import Negra from '../assets/image/blackwoman.avif';
import Canais from '../modules/contact.jsx';

function Racismo() {
  return (
    <div className={Styles.page}>
      <Header />

      <div className={Styles.hero}>
        <div className={Styles.heroTexto}>
          <h1 className={Styles.titulo}>Racismo</h1>
          <p className={Styles.subtitulo}>
            Indicadores oficiais de disparidade racial e canais imediatos de proteção legal.
          </p>
          <div className={Styles.botoes}>
            <a className={Styles.botaoRoxo} href="#indicadores">Ver Indicadores</a>
            <a className={Styles.botaoClaro} href="#canais">Canais de Apoio</a>
          </div>
        </div>

        <div className={Styles.heroDireita}>
          <img className={Styles.heroImagem} src={Negra} alt="Mulher negra com tranças e colar em formato de mapa da África" />
        </div>
      </div>

      <div className={Styles.faixa} id="indicadores">
        <div className={Styles.conteudo}>
          <div className={Styles.cabecalho}>
            <div>
              <p className={Styles.rotulo}>Panorama estatístico</p>
              <h2 className={Styles.tituloSecao}>Indicadores</h2>
            </div>
          </div>

          <div className={Styles.cards}>
            <div className={Styles.card}>
              <p className={Styles.numero}>78,3%</p>
              <p className={Styles.texto}>Vítimas letais negras no Brasil</p>
            </div>
            <div className={Styles.card}>
              <p className={Styles.numero}>40,2%</p>
              <p className={Styles.texto}>Disparidade salarial média estimada</p>
            </div>
            <div className={Styles.card}>
              <p className={Styles.numero}>Lei 14.532</p>
              <p className={Styles.texto}>Racismo e injúria racial imprescritíveis</p>
            </div>
          </div>
        </div>
      </div>


       <div className={Styles.bloco} id="historia">
        <div className={Styles.conteudo}>
          <div className={Styles.cabecalho}>
            <div>
              <p className={Styles.rotulo}>Memória e direitos</p>
              <h2 className={Styles.tituloSecao}>Marcos da Luta Antirracista</h2>
            </div>
          </div>
          <p className={Styles.textoIntro}>
            As conquistas abaixo não foram concedidas: são fruto de séculos de resistência do povo negro e dos movimentos sociais.
          </p>

          <div className={Styles.linhaTempo}>
            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>1888</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>Abolição da escravidão</h3>
                <p className={Styles.marcoTexto}>A Lei Áurea, de 13 de maio, encerrou legalmente a escravidão, mas sem terra, trabalho ou educação para a população negra. O Brasil foi o último país das Américas a abolir.</p>
              </div>
            </div>

            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>1951</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>Lei Afonso Arinos</h3>
                <p className={Styles.marcoTexto}>Primeira lei brasileira contra a discriminação racial, tratando-a como contravenção penal.</p>
              </div>
            </div>

            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>1988</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>Constituição Federal</h3>
                <p className={Styles.marcoTexto}>O racismo passa a ser crime inafiançável e imprescritível (art. 5º, XLII).</p>
              </div>
            </div>

            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>1989</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>Lei Caó (Lei 7.716)</h3>
                <p className={Styles.marcoTexto}>Define os crimes resultantes de preconceito de raça ou de cor.</p>
              </div>
            </div>

            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>2003</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>Lei 10.639</h3>
                <p className={Styles.marcoTexto}>Torna obrigatório o ensino de história e cultura afro-brasileira nas escolas.</p>
              </div>
            </div>

            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>2012</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>Lei de Cotas</h3>
                <p className={Styles.marcoTexto}>A Lei 12.711 reserva vagas em universidades e institutos federais, e o STF reconhece a constitucionalidade das cotas raciais.</p>
              </div>
            </div>

            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>2023</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>Lei 14.532</h3>
                <p className={Styles.marcoTexto}>A injúria racial passa a ser tratada como racismo: crime imprescritível e inafiançável.</p>
              </div>
            </div>
          </div>

          <div className={Styles.citacao}>
            <p className={Styles.citacaoTexto}>“Quantas mais vão precisar morrer para que essa guerra acabe?”</p>
            <p className={Styles.citacaoAutor}>Marielle Franco, vereadora, em publicação de 14 de março de 2018</p>
          </div>
        </div>
      </div>

      <div className={Styles.faixa} id="conceitos">
        <div className={Styles.conteudo}>
          <div className={Styles.cabecalho}>
            <div>
              <p className={Styles.rotulo}>Para entender e agir</p>
              <h2 className={Styles.tituloSecao}>Conceitos Essenciais</h2>
            </div>
          </div>

          <div className={Styles.cards}>
            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Racismo individual</h3>
              <p className={Styles.texto}>Atitudes de preconceito e discriminação praticadas por uma pessoa contra outra por causa da cor ou da origem.</p>
            </div>

            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Racismo estrutural</h3>
              <p className={Styles.texto}>Desigualdades raciais reproduzidas pelo funcionamento normal da sociedade, no trabalho, na escola, na moradia e na saúde, mesmo sem intenção declarada.</p>
            </div>

            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Racismo institucional</h3>
              <p className={Styles.texto}>Quando regras e práticas de órgãos públicos ou empresas resultam em tratamento desigual para pessoas negras.</p>
            </div>

            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Injúria racial e racismo</h3>
              <p className={Styles.texto}>Desde 2023, ofender alguém usando elementos de raça ou cor é crime de racismo, sem prazo para prescrever.</p>
            </div>

            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Antirracismo</h3>
              <p className={Styles.texto}>Não basta não ser racista: é preciso agir. Intervir ao presenciar discriminação, apoiar políticas de inclusão e denunciar.</p>
            </div>

            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Como denunciar</h3>
              <p className={Styles.texto}>Ligue 100, registre boletim de ocorrência e procure a Defensoria Pública. Guarde provas: prints, áudios, nomes de testemunhas.</p>
            </div>
          </div>
        </div>
      </div>
      <Canais />
  
      <Footer />
    </div>
  );
}

export default Racismo;