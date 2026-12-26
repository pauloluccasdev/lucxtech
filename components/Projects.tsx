import Image from "next/image";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";

export default function Projects() {
  return <section className="projects-v2 section-v2" id="projetos"><Container>
    <Reveal className="section-heading section-heading--projects"><div><span className="eyebrow">Projetos selecionados</span><h2>Produtos em construção.<br /><span>Trabalho real.</span></h2></div><p>Mostramos o estágio verdadeiro de cada produto, sem transformar projetos em andamento em cases concluídos.</p></Reveal>
    <div className="projects-grid">
      <Reveal role="article" className="project-card project-card--diazen"><div className="project-card__media project-card__media--diazen"><span className="project-card__status">Em testes</span><div className="diazen-demo" aria-label="Representação temporária do aplicativo Diazen"><div className="diazen-phone"><header><b>diazen</b><i /></header><p>Seu dia</p><div className="diazen-ring">72%</div><div className="diazen-bars"><i /><i /><i /></div></div><span>Representação visual<br />Capturas em preparação</span></div></div><div className="project-card__meta"><div><span>01 · Aplicativo</span><h3>Diazen</h3></div><p>Acompanhamento de alimentação, treinos, hidratação e evolução física.</p></div></Reveal>
      <Reveal role="article" className="project-card project-card--liora" delay={90}><div className="project-card__media project-card__media--liora"><span className="project-card__status">Em refinamento para testes</span><Image src="/projects/liora-closet-showcase.png" alt="Plataforma Liora Closet em notebook e celulares" fill sizes="(max-width: 720px) 100vw, 58vw" /></div><div className="project-card__meta"><div><span>02 · Sistema de gestão</span><h3>Liora Closet</h3></div><p>Plataforma para organizar produtos, pedidos, clientes e processos de uma loja.</p></div></Reveal>
      <Reveal role="article" className="project-card project-card--balducore" delay={130}>
        <a href="/projetos/balducore" className="project-card__link" aria-label="Conhecer o projeto BalduCore">
          <div className="project-card__media project-card__media--balducore">
            <span className="project-card__status">Piloto técnico · Em desenvolvimento</span>
            <Image
              src="/projects/balducore/dashboard-coach-dark.png"
              alt="Dashboard demonstrativo do BalduCore para treinadores"
              fill
              sizes="(max-width: 720px) 100vw, 1200px"
            />
          </div>
          <div className="project-card__meta project-card__meta--balducore">
            <div><span>03 · Plataforma esportiva</span><h3>BalduCore</h3></div>
            <div><p>Gestão e inteligência esportiva para treinadores acompanharem atletas, atividades e decisões técnicas.</p><strong>Conhecer o projeto</strong></div>
          </div>
        </a>
      </Reveal>
    </div>
  </Container></section>;
}
