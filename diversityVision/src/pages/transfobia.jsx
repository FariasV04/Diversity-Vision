import Styles from '../modules/css/transfobia.module.css';
import Header from '../modules/header.jsx';
import Footer from '../modules/footer.jsx';
import Trans from '../assets/image/trans.jpeg';
import Canais from '../modules/contact.jsx';

export default function Transfobia() {
  return (
    <div className={Styles.page}>
      <Header />

      <div className={Styles.hero}>
        <div className={Styles.heroTexto}>
          <h1 className={Styles.titulo}>Transfobia</h1>
          <p className={Styles.subtitulo}>
            Informação, luta e canais de apoio.
          </p>
          <div className={Styles.botoes}>
            <a className={Styles.botaoRoxo} href="#indicadores">Ver Indicadores</a>
            <a className={Styles.botaoClaro} href="#canais">Canais de Apoio</a>
          </div>
        </div>

        <div className={Styles.heroDireita}>
          <img className={Styles.heroImagem} src={Trans} alt="Retrato de uma mulher de perfil, de blazer escuro" />
          
        </div>
      </div>

      <div className={Styles.faixa} id="indicadores">
        <div className={Styles.conteudo}>
          <div className={Styles.cabecalho}>
            <div>
              <h2 className={Styles.tituloSecao}>Panorama Estatístico</h2>
            </div>
          </div>

          <div className={Styles.cards}>
            <div className={Styles.card}>
              <div className={Styles.cardTopo}>
                <p className={Styles.texto}>Expectativa de vida</p>
                <span className={`${Styles.tag} ${Styles.tagVermelha}`}>ANTRA</span>
              </div>
              <p className={Styles.numero}>35 anos</p>
              <p className={Styles.texto}>
                Média de vida de pessoas trans no Brasil, evidenciando vulnerabilidade social crítica.
              </p>
            </div>

            <div className={Styles.card}>
              <div className={Styles.cardTopo}>
                <p className={Styles.texto}>Precedente vinculante</p>
                <span className={`${Styles.tag} ${Styles.tagAzul}`}>STF</span>
              </div>
              <p className={`${Styles.numero} ${Styles.numeroVioleta}`}>ADI 4275</p>
              <p className={Styles.texto}>
                Garantia de alteração de prenome e gênero diretamente em cartório, sem exigência de cirurgia ou decisão judicial.
              </p>
            </div>
          </div>
        </div>
      </div>


        <div className={Styles.faixa} id="glossario">
        <div className={Styles.conteudo}>
          <div className={Styles.cabecalho}>
            <div>
              <h2 className={Styles.tituloSecao}>Glossário: Palavras que Importam</h2>
            </div>
          </div>

          <div className={Styles.cards}>
            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Identidade de gênero</h3>
              <p className={Styles.texto}>Como a pessoa se reconhece e se apresenta: mulher, homem, ambos ou nenhum. É diferente do sexo atribuído no nascimento.</p>
            </div>

            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Pessoa transgênero</h3>
              <p className={Styles.texto}>Quem se identifica com um gênero diferente do que lhe foi atribuído ao nascer. Inclui mulheres trans, homens trans e pessoas não binárias.</p>
            </div>

            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Pessoa cisgênero</h3>
              <p className={Styles.texto}>Quem se identifica com o gênero que lhe foi atribuído ao nascer.</p>
            </div>

            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Orientação sexual</h3>
              <p className={Styles.texto}>Por quem a pessoa sente atração. É independente da identidade de gênero: pessoas trans podem ser hétero, gays, lésbicas ou bissexuais.</p>
            </div>

            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Nome social</h3>
              <p className={Styles.texto}>O nome pelo qual a pessoa trans se identifica e quer ser chamada. No serviço público federal, o Decreto 8.727/2016 assegura seu uso.</p>
            </div>

            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Transfobia</h3>
              <p className={Styles.texto}>Preconceito e discriminação contra pessoas trans, desde o desrespeito ao nome e aos pronomes até a violência física.</p>
            </div>
          </div>
        </div>
      </div>

      <div className={Styles.bloco} id="conquistas">
        <div className={Styles.conteudo}>
          <div className={Styles.cabecalho}>
            <div>
              <p className={Styles.rotulo}>Direitos conquistados</p>
              <h2 className={Styles.tituloSecao}>Linha do Tempo</h2>
            </div>
          </div>

          <div className={Styles.linhaTempo}>
            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>2004</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>Dia da Visibilidade Trans</h3>
                <p className={Styles.marcoTexto}>A campanha “Translação”, em Brasília, deu origem ao 29 de janeiro como data nacional de visibilidade trans.</p>
              </div>
            </div>

            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>2016</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>Decreto do nome social</h3>
                <p className={Styles.marcoTexto}>O Decreto 8.727 garante o uso do nome social e o reconhecimento da identidade de gênero na administração pública federal.</p>
              </div>
            </div>

            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>2018</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>ADI 4275 e Provimento 73</h3>
                <p className={Styles.marcoTexto}>O STF permite alterar nome e gênero no registro civil sem cirurgia ou decisão judicial, e o CNJ regulamenta o procedimento em cartório.</p>
              </div>
            </div>

            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>2019</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>STF criminaliza a transfobia</h3>
                <p className={Styles.marcoTexto}>Ao julgar a ADO 26, o STF enquadrou a homofobia e a transfobia nos crimes da Lei 7.716/89, a Lei do Racismo.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={Styles.faixa} id="mitos">
        <div className={Styles.conteudo}>
          <div className={Styles.cabecalho}>
            <div>
              <p className={Styles.rotulo}>Desmistificando</p>
              <h2 className={Styles.tituloSecao}>Mitos &amp; Verdades</h2>
            </div>
          </div>

          <div className={Styles.cards}>
            <div className={Styles.card}>
              <span className={`${Styles.selo} ${Styles.seloMito}`}>Mito</span>
              <p className={Styles.texto}>Para mudar o nome é preciso fazer cirurgia ou ter autorização da Justiça.</p>
              <span className={`${Styles.selo} ${Styles.seloVerdade}`}>Verdade</span>
              <p className={Styles.texto}>Desde 2018, a pessoa trans maior de 18 anos pode retificar nome e gênero diretamente em cartório, sem cirurgia nem laudo.</p>
            </div>

            <div className={Styles.card}>
              <span className={`${Styles.selo} ${Styles.seloMito}`}>Mito</span>
              <p className={Styles.texto}>Ser trans é uma doença mental.</p>
              <span className={`${Styles.selo} ${Styles.seloVerdade}`}>Verdade</span>
              <p className={Styles.texto}>A Organização Mundial da Saúde deixou de classificar a transexualidade como transtorno mental na CID-11.</p>
            </div>

            <div className={Styles.card}>
              <span className={`${Styles.selo} ${Styles.seloMito}`}>Mito</span>
              <p className={Styles.texto}>Identidade de gênero e orientação sexual são a mesma coisa.</p>
              <span className={`${Styles.selo} ${Styles.seloVerdade}`}>Verdade</span>
              <p className={Styles.texto}>São dimensões diferentes: uma é quem a pessoa é; a outra, por quem ela sente atração.</p>
            </div>

            <div className={Styles.card}>
              <span className={`${Styles.selo} ${Styles.seloMito}`}>Mito</span>
              <p className={Styles.texto}>Chamar alguém pelo nome social é um favor.</p>
              <span className={`${Styles.selo} ${Styles.seloVerdade}`}>Verdade</span>
              <p className={Styles.texto}>É um direito ligado à dignidade. Desrespeitar o nome e o gênero de alguém de forma deliberada pode configurar discriminação.</p>
            </div>

            <div className={Styles.card}>
              <span className={`${Styles.selo} ${Styles.seloMito}`}>Mito</span>
              <p className={Styles.texto}>A transfobia não é crime no Brasil.</p>
              <span className={`${Styles.selo} ${Styles.seloVerdade}`}>Verdade</span>
              <p className={Styles.texto}>É crime. Desde 2019 o STF a enquadra na Lei do Racismo, com pena de reclusão.</p>
            </div>
          </div>

          <div className={Styles.citacao}>
            <p className={Styles.citacaoTexto}>“Todos são iguais perante a lei, sem distinção de qualquer natureza.”</p>
            <p className={Styles.citacaoAutor}>Constituição Federal de 1988, art. 5º</p>
          </div>
        </div>
      </div>

      
    <Canais />
      
   
     
      <Footer />
    </div>
  );
}