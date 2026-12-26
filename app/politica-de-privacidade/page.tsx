import type { Metadata } from "next";
import Footer from "../../components/Footer";
import SiteHeader from "../../components/SiteHeader";
import Container from "../../components/ui/Container";

export const metadata: Metadata = {
  title: "Política de Privacidade — Lucx Tech",
  description:
    "Saiba como a Lucx Tech trata dados pessoais, inclusive em integrações autorizadas com a Garmin.",
  alternates: {
    canonical: "/politica-de-privacidade",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const updatedAt = "26 de dezembro de 2026";

export default function PrivacyPolicyPage() {
  return (
    <div className="privacy-page">
      <SiteHeader />

      <Container className="privacy-page__hero">
        <span className="eyebrow">Privacidade e dados</span>
        <h1>
          Política de <span>Privacidade.</span>
        </h1>
        <div className="privacy-page__summary">
          <p>
            Esta política explica quais dados pessoais a Lucx Tech pode tratar,
            por que eles são necessários e como você pode exercer seus direitos.
          </p>
          <small>Última atualização: {updatedAt}</small>
        </div>
      </Container>

      <Container className="privacy-page__layout">
        <aside className="privacy-page__index" aria-label="Nesta política">
          <span>Nesta política</span>
          <ol>
            <li><a href="#escopo">Escopo</a></li>
            <li><a href="#dados">Dados tratados</a></li>
            <li><a href="#garmin">Integrações Garmin</a></li>
            <li><a href="#direitos">Seus direitos</a></li>
            <li><a href="#contato">Contato</a></li>
          </ol>
        </aside>

        <article className="privacy-page__content">
          <section id="escopo">
            <span className="privacy-page__number">01</span>
            <h2>Quem é responsável e a quem esta política se aplica</h2>
            <p>
              A Lucx Tech é responsável pelas decisões sobre o tratamento de
              dados realizado em seu site e em produtos ou integrações que
              indiquem esta política. Em alguns projetos desenvolvidos para
              clientes, a Lucx pode atuar apenas como operadora, seguindo as
              instruções do cliente responsável pelo serviço.
            </p>
            <p>
              Esta política se aplica ao site <strong>lucxtech.com</strong>, ao
              formulário de contato e às integrações da Lucx que apresentem um
              link para este documento.
            </p>
          </section>

          <section id="dados">
            <span className="privacy-page__number">02</span>
            <h2>Quais dados podemos tratar</h2>
            <p>Tratamos apenas os dados adequados à finalidade informada. Isso pode incluir:</p>
            <ul>
              <li>
                <strong>Dados enviados por você:</strong> nome, e-mail, telefone
                ou WhatsApp, empresa e informações incluídas em uma mensagem.
              </li>
              <li>
                <strong>Dados técnicos essenciais:</strong> endereço IP, tipo de
                navegador e registros de segurança necessários ao funcionamento,
                prevenção de abuso e diagnóstico de falhas.
              </li>
              <li>
                <strong>Dados de serviços integrados:</strong> informações que
                você autorizar expressamente que uma plataforma conectada
                compartilhe com uma solução da Lucx.
              </li>
            </ul>

            <h3>Para que usamos esses dados</h3>
            <p>
              Podemos usá-los para responder contatos, avaliar uma solicitação,
              prestar e manter funcionalidades contratadas, autenticar usuários,
              proteger os serviços, cumprir obrigações legais e melhorar a
              estabilidade dos produtos. O tratamento poderá se apoiar no seu
              consentimento, em procedimentos relacionados a contrato, no
              cumprimento de obrigação legal ou em legítimo interesse, sempre
              com avaliação dos direitos do titular.
            </p>
          </section>

          <section id="garmin" className="privacy-page__feature">
            <div className="privacy-page__feature-head">
              <span className="privacy-page__number">03</span>
              <span className="privacy-page__tag">Integração autorizada</span>
            </div>
            <h2>Dados provenientes da Garmin</h2>
            <p>
              Quando uma solução da Lucx oferecer integração com a Garmin, o
              acesso ocorrerá somente depois da sua autorização e ficará limitado
              às permissões apresentadas no momento da conexão.
            </p>
            <p>
              Dependendo da funcionalidade autorizada, os dados podem incluir
              identificadores de conta, perfil, atividades físicas, treinos e
              métricas de saúde ou bem-estar, como passos, frequência cardíaca,
              sono e estresse. Uma integração específica pode utilizar apenas
              parte dessas categorias.
            </p>
            <p>
              Esses dados são usados exclusivamente para entregar as funções que
              você solicitou, como sincronizar, organizar e exibir informações no
              produto conectado. A Lucx não vende dados Garmin e não os utiliza
              para publicidade comportamental.
            </p>
            <p>
              Você pode interromper o acesso nas configurações da sua conta
              Garmin ou solicitar a exclusão pelo canal indicado nesta política.
              A revogação impede novas coletas, sem afetar tratamentos anteriores
              realizados de forma legítima. Dados já armazenados serão eliminados
              ou anonimizados quando não houver outra obrigação legal de retenção.
            </p>
          </section>

          <section>
            <span className="privacy-page__number">04</span>
            <h2>Compartilhamento e transferências</h2>
            <p>
              Podemos utilizar fornecedores de hospedagem, infraestrutura em
              nuvem, envio de e-mail, segurança e suporte técnico. Eles recebem
              somente os dados necessários para executar seus serviços e devem
              protegê-los de acordo com contratos e a legislação aplicável.
            </p>
            <p>
              Também poderemos compartilhar informações para cumprir uma
              obrigação legal, ordem de autoridade competente ou proteger
              direitos e a segurança dos usuários. Alguns fornecedores podem
              processar dados fora do Brasil; nesses casos, adotamos medidas
              compatíveis com a LGPD para a transferência internacional.
            </p>
          </section>

          <section>
            <span className="privacy-page__number">05</span>
            <h2>Retenção e segurança</h2>
            <p>
              Mantemos os dados somente pelo período necessário para atender às
              finalidades descritas, cumprir obrigações legais, resolver disputas
              ou proteger direitos. Depois disso, eles são eliminados ou
              anonimizados de forma segura, quando aplicável.
            </p>
            <p>
              Adotamos medidas técnicas e organizacionais para reduzir riscos de
              acesso não autorizado, perda, alteração ou divulgação indevida.
              Nenhum sistema é totalmente imune a incidentes, mas revisamos os
              controles de acordo com o risco e a natureza dos dados tratados.
            </p>
          </section>

          <section id="direitos">
            <span className="privacy-page__number">06</span>
            <h2>Seus direitos</h2>
            <p>
              Nos termos da LGPD, você pode solicitar, quando aplicável:
            </p>
            <ul>
              <li>confirmação da existência de tratamento e acesso aos dados;</li>
              <li>correção de informações incompletas, inexatas ou desatualizadas;</li>
              <li>anonimização, bloqueio ou eliminação de dados desnecessários ou irregulares;</li>
              <li>portabilidade, observadas as regras da autoridade competente;</li>
              <li>informações sobre compartilhamentos e consequências da recusa do consentimento;</li>
              <li>revogação do consentimento e eliminação dos dados tratados com essa base, ressalvadas as hipóteses legais de conservação;</li>
              <li>revisão de decisões tomadas exclusivamente por tratamento automatizado, quando houver.</li>
            </ul>
            <p>
              Para proteger sua privacidade, poderemos pedir informações
              adicionais para confirmar sua identidade antes de atender a uma
              solicitação.
            </p>
          </section>

          <section>
            <span className="privacy-page__number">07</span>
            <h2>Cookies, menores e alterações</h2>
            <p>
              O site pode utilizar tecnologias estritamente necessárias ao seu
              funcionamento e à segurança. Não utilizamos intencionalmente dados
              do site institucional para publicidade comportamental.
            </p>
            <p>
              Os serviços da Lucx não são direcionados intencionalmente a crianças.
              Quando um produto exigir tratamento de dados de crianças ou
              adolescentes, serão adotadas regras e autorizações específicas de
              acordo com a legislação aplicável.
            </p>
            <p>
              Esta política poderá ser atualizada para refletir mudanças nos
              serviços ou na legislação. A versão vigente e a data de atualização
              permanecerão publicadas nesta página.
            </p>
          </section>

          <section id="contato" className="privacy-page__contact">
            <span className="privacy-page__number">08</span>
            <h2>Fale com a Lucx sobre seus dados</h2>
            <p>
              Para exercer direitos, esclarecer dúvidas ou comunicar uma questão
              de privacidade, envie um e-mail para:
            </p>
            <a href="mailto:contato@lucxtech.com">contato@lucxtech.com</a>
          </section>
        </article>
      </Container>

      <Footer />
    </div>
  );
}
