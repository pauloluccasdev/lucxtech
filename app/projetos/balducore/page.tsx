import type { Metadata } from "next";
import Image from "next/image";
import Footer from "../../../components/Footer";
import SiteHeader from "../../../components/SiteHeader";
import Container from "../../../components/ui/Container";

export const metadata: Metadata = {
  title: "BalduCore — Gestão e inteligência esportiva | Lucx Tech",
  description:
    "Conheça o BalduCore, plataforma em desenvolvimento para treinadores acompanharem atletas, atividades e decisões técnicas.",
  alternates: { canonical: "/projetos/balducore" },
  openGraph: {
    title: "BalduCore — Gestão e inteligência esportiva",
    description:
      "Uma plataforma em desenvolvimento para organizar o acompanhamento esportivo de treinadores.",
    type: "website",
    images: ["/projects/balducore/dashboard-coach-dark.png"],
  },
};

const capabilities = [
  {
    title: "Atletas e vínculos",
    text: "Organização dos atletas acompanhados, convites individuais, autorizações e separação dos dados por treinador.",
  },
  {
    title: "Atividades",
    text: "Histórico com filtros, origem dos dados e métricas disponíveis, sem preencher lacunas com informações inventadas.",
  },
  {
    title: "Análise esportiva",
    text: "Gráficos, voltas, segmentos e eventos determinísticos para apoiar a leitura técnica de cada atividade.",
  },
  {
    title: "Feedback do treinador",
    text: "Registro de observações, decisões e revisões com contexto e histórico, mantendo o treinador no controle.",
  },
];

export default function BalduCoreProjectPage() {
  return (
    <div className="baldu-page">
      <SiteHeader />

      <section className="baldu-hero">
        <Container>
          <div className="baldu-hero__meta">
            <span>Projeto em desenvolvimento</span>
            <span>Piloto técnico · BalduTraining</span>
          </div>
          <h1>
            BalduCore.<br />
            <span>Inteligência esportiva com o treinador no controle.</span>
          </h1>
          <div className="baldu-hero__intro">
            <p>
              Uma plataforma web para treinadores organizarem atletas,
              analisarem atividades autorizadas e registrarem decisões técnicas
              em um único ambiente.
            </p>
            <a href="#produto">Conheça o produto</a>
          </div>
        </Container>
      </section>

      <Container className="baldu-showcase" id="produto">
        <div className="baldu-showcase__frame">
          <div className="baldu-showcase__bar" aria-hidden="true">
            <i /><i /><i />
            <span>BalduCore · dashboard do treinador</span>
          </div>
          <Image
            src="/projects/balducore/dashboard-coach-dark.png"
            alt="Dashboard do BalduCore com visão de atletas, atividades e indicadores esportivos sintéticos"
            width={2880}
            height={2080}
            priority
            sizes="(max-width: 720px) 100vw, 1200px"
          />
        </div>
        <p className="baldu-caption">
          Interface do piloto · As telas exibidas utilizam dados demonstrativos.
        </p>
      </Container>

      <section className="baldu-story">
        <Container className="baldu-story__grid">
          <div>
            <span className="eyebrow">O cenário</span>
            <h2>Mais contexto para acompanhar cada atleta.</h2>
          </div>
          <div className="baldu-story__copy">
            <p>
              A rotina de um treinador envolve atividades, métricas, planejamento,
              observações e decisões que nem sempre ficam no mesmo lugar.
            </p>
            <p>
              O BalduCore está sendo construído para reunir esse contexto sem
              substituir o julgamento profissional. O sistema organiza a
              informação; o treinador interpreta e decide.
            </p>
          </div>
        </Container>
      </section>

      <section className="baldu-capabilities">
        <Container>
          <div className="baldu-capabilities__head">
            <span className="eyebrow">O produto</span>
            <h2>Da atividade à decisão técnica.</h2>
          </div>
          <div className="baldu-capabilities__grid">
            {capabilities.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="baldu-gallery" aria-label="Telas do BalduCore">
        <Container>
          <figure className="baldu-gallery__wide">
            <Image
              src="/projects/balducore/sports-analysis-dark.png"
              alt="Tela de análise esportiva do BalduCore com métricas, gráficos e segmentos demonstrativos"
              width={2880}
              height={3830}
              sizes="(max-width: 720px) 100vw, 1200px"
            />
            <figcaption>Análise esportiva · métricas disponíveis e evidências visíveis</figcaption>
          </figure>
          <div className="baldu-gallery__pair">
            <figure>
              <Image
                src="/projects/balducore/activities-dark.png"
                alt="Lista demonstrativa de atividades de atletas no BalduCore"
                width={2880}
                height={2000}
                sizes="(max-width: 720px) 100vw, 58vw"
              />
              <figcaption>Atividades · origem, filtros e processamento</figcaption>
            </figure>
            <figure>
              <Image
                src="/projects/balducore/coach-feedback-dark.png"
                alt="Tela demonstrativa de feedback técnico registrado pelo treinador no BalduCore"
                width={2880}
                height={3120}
                sizes="(max-width: 720px) 100vw, 42vw"
              />
              <figcaption>Feedback · observações e histórico do treinador</figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <section className="baldu-integrations">
        <Container className="baldu-integrations__grid">
          <div>
            <span className="eyebrow eyebrow--dark">Integrações</span>
            <h2>Conectar somente o que estiver autorizado.</h2>
          </div>
          <div className="baldu-integrations__items">
            <article>
              <span>TrainingPeaks</span>
              <h3>Integração planejada</h3>
              <p>
                A proposta é permitir que treinadores associem atletas
                autorizados, consultem perfis, zonas e treinos, e publiquem
                treinos planejados somente após revisão e confirmação.
              </p>
              <small>Sujeita à aprovação e aos termos da API TrainingPeaks.</small>
            </article>
            <article>
              <span>Garmin</span>
              <h3>Validação pessoal</h3>
              <p>
                Nesta fase, o acesso previsto é restrito aos dados do próprio
                responsável, em ambiente pessoal e não comercial. Conexões de
                alunos dependerão do programa oficial adequado.
              </p>
              <small>Nenhuma integração multiusuário é apresentada como ativa.</small>
            </article>
          </div>
        </Container>
      </section>

      <section className="baldu-status">
        <Container className="baldu-status__card">
          <div>
            <span className="eyebrow">Estágio atual</span>
            <h2>Um produto real, ainda em construção.</h2>
          </div>
          <div>
            <p>
              O BalduCore está em piloto técnico local. Autenticação, gestão de
              atletas, atividades, análises, feedback e monitoramento já fazem
              parte da base em validação.
            </p>
            <p>
              O uso com dados reais, as integrações externas e a abertura para
              outros treinadores dependem de aprovação, infraestrutura produtiva
              e revisão dos controles de privacidade e operação.
            </p>
            <a href="/politica-de-privacidade">Política de Privacidade</a>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
