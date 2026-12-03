import Styles from '../modules/css/homofobia.module.css';
import Header from '../modules/header.jsx';
import Footer from '../modules/footer.jsx';
import Homo from '../assets/image/homo.jpg';
import Canais from '../modules/contact.jsx';

function Homofobia() {
  return (
    <div className={Styles.page}>
      <Header />

      <div className={Styles.hero}>
        <div className={Styles.heroTexto}>
          <h1 className={Styles.titulo}>Homofobia</h1>
          <p className={Styles.subtitulo}>
            Monitoramento, suporte jurídico e canais de proteção emergencial.
          </p>
          <div className={Styles.botoes}>
            <a className={Styles.botaoRoxo} href="#indicadores">Ver Indicadores</a>
            <a className={Styles.botaoClaro} href="#canais">Canais de Apoio</a>
          </div>
        </div>

        <div className={Styles.heroDireita}>
          <img className={Styles.heroImagem} src={Homo} alt="Mãos segurando um quadro com a Carta de Igualdade" />
        </div>
      </div>

      <div className={Styles.faixa} id="indicadores">
        <div className={Styles.conteudo}>
          <div className={Styles.cabecalho}>
            <div>
              <p className={Styles.rotulo}>Indicadores</p>
              <h2 className={Styles.tituloSecao}>Panorama Estatístico</h2>
            </div>
          </div>

          <div className={Styles.cards}>
            <div className={Styles.card}>
              <span className={`${Styles.barra} ${Styles.barraRoxa}`} />
              <p className={Styles.numero}>73%</p>
              <p className={Styles.texto}>Subnotificação estimada em casos de discriminação</p>
              <div className={Styles.fonte}>
                <span>Fonte</span>
                <span className={Styles.fonteValor}>FBSP</span>
              </div>
            </div>

            <div className={Styles.card}>
              <span className={`${Styles.barra} ${Styles.barraVioleta}`} />
              <p className={Styles.numero}>257</p>
              <p className={Styles.texto}>Mortes violentas registradas no último ano</p>
              <div className={Styles.fonte}>
                <span>Fonte</span>
                <span className={Styles.fonteValor}>Observatório LGBTI+</span>
              </div>
            </div>

            <div className={Styles.card}>
              <span className={`${Styles.barra} ${Styles.barraVerde}`} />
              <p className={Styles.numero}>ADO 26</p>
              <p className={Styles.texto}>Equiparação à Lei 7.716/89 pelo STF</p>
              <div className={Styles.fonte}>
                <span>Status</span>
                <span className={Styles.fonteValor}>Jurisprudência ativa</span>
              </div>
            </div>
          </div>
        </div>
      </div>

        <div className={Styles.bloco} id="historia">
        <div className={Styles.conteudo}>
          <div className={Styles.cabecalho}>
            <div>
              <p className={Styles.rotulo}>Memória e direitos</p>
              <h2 className={Styles.tituloSecao}>Conquistas que Mudaram a História</h2>
            </div>
          </div>
          <p className={Styles.textoIntro}>
            Cada avanço abaixo nasceu da coragem de pessoas que decidiram existir em público e lutar por direitos iguais.
          </p>

          <div className={Styles.linhaTempo}>
            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>1969</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>Revolta de Stonewall</h3>
                <p className={Styles.marcoTexto}>Em 28 de junho, em Nova York, frequentadores de um bar resistem a uma batida policial. A data inspirou as Paradas do Orgulho pelo mundo.</p>
              </div>
            </div>

            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>1990</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>OMS retira a homossexualidade da lista de doenças</h3>
                <p className={Styles.marcoTexto}>Em 17 de maio, a Organização Mundial da Saúde deixa de classificá-la como doença. A data é hoje o Dia Internacional contra a LGBTfobia.</p>
              </div>
            </div>

            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>1999</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>Resolução 1/99 do CFP</h3>
                <p className={Styles.marcoTexto}>O Conselho Federal de Psicologia proíbe psicólogos de oferecer “tratamentos” de cura da homossexualidade, que não é doença.</p>
              </div>
            </div>

            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>2011</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>União estável homoafetiva</h3>
                <p className={Styles.marcoTexto}>O STF reconhece a união estável entre pessoas do mesmo sexo como entidade familiar.</p>
              </div>
            </div>

            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>2013</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>Casamento civil</h3>
                <p className={Styles.marcoTexto}>A Resolução 175 do CNJ obriga os cartórios a celebrar casamento civil entre pessoas do mesmo sexo.</p>
              </div>
            </div>

            <div className={Styles.marco}>
              <p className={Styles.marcoAno}>2019</p>
              <div className={Styles.marcoCorpo}>
                <h3 className={Styles.marcoTitulo}>ADO 26</h3>
                <p className={Styles.marcoTexto}>O STF equipara a homofobia e a transfobia ao crime de racismo, até que o Congresso aprove lei específica.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={Styles.faixa} id="conceitos">
        <div className={Styles.conteudo}>
          <div className={Styles.cabecalho}>
            <div>
              <p className={Styles.rotulo}>Informar para proteger</p>
              <h2 className={Styles.tituloSecao}>Entenda e Saiba o que Fazer</h2>
            </div>
          </div>

          <div className={Styles.cards}>
            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>O que é homofobia</h3>
              <p className={Styles.texto}>Aversão, preconceito ou discriminação contra pessoas gays, lésbicas e bissexuais. Quando abrange toda a comunidade, usa-se o termo LGBTfobia.</p>
            </div>

            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Orientação sexual</h3>
              <p className={Styles.texto}>Por quem a pessoa sente atração afetiva e sexual. Não é escolha nem doença, e não pode ser alvo de “cura”.</p>
            </div>

            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Expor é violência</h3>
              <p className={Styles.texto}>Revelar a orientação sexual de alguém sem consentimento pode causar danos graves e rompimento de vínculos. A decisão de contar é só da pessoa.</p>
            </div>

            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Se você presenciar</h3>
              <p className={Styles.texto}>Acolha a vítima, ofereça-se como testemunha, registre o que puder com segurança e incentive a denúncia. Em flagrante, ligue 190.</p>
            </div>

            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Se você for vítima</h3>
              <p className={Styles.texto}>Ligue 100, registre boletim de ocorrência e guarde provas: mensagens, prints, áudios e contatos de testemunhas. A Defensoria Pública orienta gratuitamente.</p>
            </div>

            <div className={Styles.card}>
              <h3 className={Styles.cardTitulo}>Cuide da saúde emocional</h3>
              <p className={Styles.texto}>Discriminação pesa. Converse com pessoas de confiança e, se precisar, ligue para o CVV (188), 24 horas, gratuito e sigiloso.</p>
            </div>
          </div>

          <div className={Styles.citacao}>
            <p className={Styles.citacaoTexto}>“Promover o bem de todos, sem preconceitos de origem, raça, sexo, cor, idade e quaisquer outras formas de discriminação.”</p>
            <p className={Styles.citacaoAutor}>Constituição Federal de 1988, art. 3º, IV: objetivo fundamental da República</p>
          </div>
        </div>
      </div>

      <Canais />

      <Footer />
    </div>
  );
}

export default Homofobia;