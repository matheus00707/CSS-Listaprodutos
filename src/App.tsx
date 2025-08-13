import "./App.css";

export default function App() {
  return (
    <>
      <nav className="navbar">
        <h1>Lista de Produtos</h1>
        <ul>
          <li><a href="#inicio">Início</a></li>
          <li><a href="#servicos">Serviços</a></li>
          <li><a href="#blog">Blog</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>
      </nav>

      <main style={{ maxWidth: "900px", margin: "40px auto", padding: "0 16px" }}>
        <section id="inicio" className="inicio-section" style={{ marginBottom: "40px" }}>
          <h2 className="inicio-title">História do Skate</h2>
          <p className="inicio-text">
            O skate surgiu na Califórnia, nos Estados Unidos, durante a década de 1950. Surfistas buscavam uma alternativa para praticar manobras nos dias em que o mar estava calmo, criando pranchas com rodinhas para deslizar pelas ruas.
          </p>
          <p className="inicio-text">
            Com o passar dos anos, o skate evoluiu e ganhou popularidade mundial. Na década de 1970, surgiram os primeiros campeonatos e pistas específicas para a prática, consolidando o esporte como uma cultura urbana.
          </p>
          <p className="inicio-text">
            Atualmente, o skate é reconhecido como esporte olímpico e continua influenciando gerações, promovendo liberdade, criatividade e inclusão. Sua história é marcada por inovação, superação e paixão pelas ruas.
          </p>
        </section>

        <section id="servicos" style={{ marginBottom: "40px" }}>
          <h2 className="servicos-title">Serviços</h2>
          <p className="servicos-text">
            Oferecemos conteúdos e dicas para promover o bem-estar físico e mental. 
            Descubra práticas saudáveis, sugestões de alimentação equilibrada, 
            exercícios físicos e técnicas de relaxamento para melhorar sua qualidade de vida.
          </p>
          <p className="servicos-text">
            Nosso objetivo é ajudar você a encontrar equilíbrio, disposição e felicidade no dia a dia, 
            com informações confiáveis e atualizadas sobre saúde e bem-estar.
          </p>
        </section>

        <section id="blog" style={{ marginBottom: "40px" }}>
          <h2 className="blog-title">Blog</h2>
          <p className="blog-text">
            Acompanhe nossos artigos e novidades sobre produtos, tendências e dicas para o seu cotidiano.
          </p>
        </section>

        <section id="contato">
          <h2 className="contato-title">Contato</h2>
          <p className="contato-text">
            Fale conosco para dúvidas, sugestões ou parcerias.<br />
            Telefone: (11) 91234-5678
          </p>
        </section>
      </main>

       <footer className="footer">
      <p>© 2025 Minha Empresa</p>
      <ul>
        <li><a href="#">Facebook</a></li>
        <li><a href="#">Instagram</a></li>
        <li><a href="#">LinkedIn</a></li>
      </ul>
    </footer>
    </>
  );
}