import { useEffect } from "react";
import "./style.css";
import Logo from "../../assets/icons/DvsLogo.png";
import Social from "../social";
import Button from "../button";
import Carousel from "../carousel";
import ContactForm from "../contactform/contactform";
import { initRevealAnimations } from "../../reveal";

function Main() {
  useEffect(() => {
    initRevealAnimations();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animationFrame = 0;
    const updateParallax = () => {
      if (animationFrame) return;

      animationFrame = window.requestAnimationFrame(() => {
        const offset = Math.max(-80, -window.scrollY * 0.035);
        document.documentElement.style.setProperty("--tech-parallax-y", `${offset}px`);
        animationFrame = 0;
      });
    };

    window.addEventListener("scroll", updateParallax, { passive: true });
    updateParallax();

    return () => {
      window.removeEventListener("scroll", updateParallax);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      document.documentElement.style.removeProperty("--tech-parallax-y");
    };
  }, []);

  // Carrega automaticamente os ícones da pasta src/assets/icons
  const loadIcon = (iconName) => {
    try {
      return require(`../../assets/icons/${iconName}.png`);
    } catch (e) {
      // Fallback para emoji se a imagem não existir
      const emojiMap = {
        HTML: "🌐",
        CSS: "🎨",
        JavaScript: "⚡",
        React: "⚛️",
        CSharp: "🔷",
        Git: "📝",
        GitHub: "🐙",
      };
      return emojiMap[iconName] || "❓";
    }
  };

  const stacks = [
    { name: "HTML", icon: loadIcon("HTML") },
    { name: "CSS", icon: loadIcon("CSS") },
    { name: "JavaScript", icon: loadIcon("JavaScript") },
    { name: "React", icon: loadIcon("React") },
    { name: "NodeJS", icon: loadIcon("NodeJS") },
    { name: "Git", icon: loadIcon("Git") },
    { name: "GitHub", icon: loadIcon("GitHub") },
    { name: "C#", icon: loadIcon("CSharp") },
    { name: "Discord API", icon: loadIcon("Discord") },
  ];

  const services = [
    {
      icon: "</>",
      title: "Desenvolvimento Web",
      description: "Sites modernos e responsivos, criados para apresentar sua marca e atender às necessidades do seu negócio.",
      benefit: "Uma presença digital clara e responsiva para apresentar sua marca.",
    },
    {
      icon: "↻",
      title: "Manutenção de Sites",
      description: "Correções, atualizações e melhorias para manter seu site seguro, atualizado e funcionando bem.",
      benefit: "Mais segurança, atualização e estabilidade no dia a dia.",
    },
    {
      icon: "⚙",
      title: "Manutenção de Sistemas",
      description: "Correção de erros, atualização e aprimoramento de funcionalidades em sistemas web para manter processos confiáveis e eficientes.",
      benefit: "Sistemas mais confiáveis e eficientes para sustentar seus processos.",
    },
    {
      icon: "▦",
      title: "Desenvolvimento de Sistemas de Gestão",
      description: "Painéis administrativos personalizados para reunir clientes, financeiro, usuários e operações em um só lugar, com estrutura inspirada em ERPs.",
      benefit: "Mais organização, com dados e operação reunidos em um painel.",
    },
    {
      icon: "✦",
      title: "Consultoria Web",
      description: "Orientação para definir estratégias, tecnologias e próximos passos no desenvolvimento de sites e sistemas alinhados aos objetivos do seu negócio.",
      benefit: "Clareza para escolher tecnologias e definir os próximos passos.",
    },
    {
      icon: "⌘",
      title: "Bots Personalizados para Discord",
      description: "Bots sob medida para automatizar tarefas, organizar sua comunidade e criar experiências exclusivas no Discord.",
      benefit: "Automatizar tarefas e organizar a comunidade com soluções sob medida.",
    },
  ];

  return (
    <main className="site-shell" id="inicio">
      <header className="site-header">
        <a className="site-brand" href="https://dvsweb.com.br/#/painel/" aria-label="DvS Web — acessar painel">
          <img src={Logo} alt="" />
          <span>DvS<span className="brand-accent">.</span>Web</span>
        </a>
        <nav className="site-nav" aria-label="Navegação principal">
          <a href="#servicos">Serviços</a>
          <a href="#ascend">Ascend</a>
          <a href="#projetos">Projetos</a>
        </nav>
        <a className="header-contact" href="#contato">Vamos conversar <span aria-hidden="true">↗</span></a>
      </header>

      <section className="intro-section" aria-labelledby="hero-title">
        <div className="intro-content reveal fade-in-up">
          <p className="eyebrow"><span aria-hidden="true"></span> DvS Web · Transformando ideias em experiências digitais</p>
          <h1 id="hero-title">
            <span className="hero-title-line">Ideias grandes.</span>
            <span className="hero-title-line">Soluções digitais</span>
            <span className="hero-title-line hero-title-accent">à altura.</span>
          </h1>
          <p className="hero-description">
            Sites, sistemas e automações sob medida — criados com estratégia,
            design e tecnologia para o seu negócio.
          </p>
          <div className="intro-actions">
            <Button />
            <a className="text-link" href="#projetos">Explorar projetos <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <div className="hero-art reveal fade-in" aria-hidden="true">
          <div className="hero-art-glow"></div>
          <div className="hero-art-grid"></div>
          <div className="hero-ring hero-ring-outer">
            <div className="hero-orbit-spinner">
              <span className="hero-orbit-point"></span>
            </div>
          </div>
          <div className="hero-ring hero-ring-inner"></div>
          <div className="hero-core">
            <img src={Logo} alt="" />
            <span>DVS</span>
          </div>
          <div className="hero-tech-label hero-tech-label-top">
            <span>01</span><strong>SITES · SISTEMAS</strong>
          </div>
          <div className="hero-tech-label hero-tech-label-bottom">
            <span>02</span><strong>AUTOMAÇÃO · EXPERIÊNCIA</strong>
          </div>
          <span className="hero-art-caption">SOLUÇÕES DIGITAIS SOB MEDIDA</span>
        </div>

        <section className="stacks-section reveal fade-in-up">
          <div className="stacks-heading">
            <span className="section-index">01 / TECNOLOGIA</span>
            <h3>Minhas Stacks</h3>
          </div>
          <div className="stacks-grid">
            {stacks.map((stack, index) => (
              <div key={index} className="stack-item">
                <div className="stack-icon">
                  {typeof stack.icon === "string" &&
                  stack.icon.startsWith("/") ? (
                    <img src={stack.icon} alt={`${stack.name} icon`} />
                  ) : (
                    <span>{stack.icon}</span>
                  )}
                </div>
                <span className="stack-name">{stack.name}</span>
              </div>
            ))}
          </div>
        </section>
      </section>

      <section id="servicos" className="services-section reveal fade-in-up" aria-labelledby="services-title">
        <div className="section-heading">
          <div>
            <span className="section-index">02 / O QUE FAZEMOS</span>
            <h3 id="services-title">Serviços</h3>
          </div>
          <p>Soluções digitais pensadas para as necessidades do seu negócio.</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <article
              className={`service-card${index === 0 ? " service-card-featured" : ""}`}
              key={service.title}
            >
              <div className="service-card-header">
                <span className="service-number">0{index + 1} / 06</span>
                <span className="service-icon" aria-hidden="true">{service.icon}</span>
              </div>
              <h4>{service.title}</h4>
              <p className="service-description">{service.description}</p>
              <div className="service-benefit">
                <span>BENEFÍCIO</span>
                <p>{service.benefit}</p>
              </div>
              <a
                className="service-contact"
                href={`https://wa.me/5522992326527?text=${encodeURIComponent(
                  `Olá! Tenho interesse no serviço de ${service.title} da DvS Web. Gostaria de receber mais informações.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Tenho interesse em ${service.title} pelo WhatsApp`}
              >
                Falar sobre o serviço <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="ascend" className="management-showcase reveal fade-in-up" aria-labelledby="management-title">
        <div className="management-showcase-inner">
          <div className="management-copy">
            <p className="management-kicker">ASCEND · GESTÃO INTELIGENTE</p>
            <h2 id="management-title">Conheça o <span>Ascend</span></h2>
            <p className="management-description">
              O sistema de gestão da DvS Web para conectar as áreas da operação.
              Clientes, financeiro, serviços e equipe em um painel claro, feito para acompanhar o crescimento do seu negócio.
            </p>
            <ul className="management-features">
              <li><span aria-hidden="true">✓</span> Clientes e contratos</li>
              <li><span aria-hidden="true">✓</span> Financeiro da operação</li>
              <li><span aria-hidden="true">✓</span> Gestão de bots e sites</li>
              <li><span aria-hidden="true">✓</span> Equipe e níveis de acesso</li>
            </ul>
            <a
              className="management-cta"
              href={`https://wa.me/5522992326527?text=${encodeURIComponent(
                "Olá! Tenho interesse em conhecer o Ascend, sistema de gestão da DvS Web. Gostaria de conversar sobre as necessidades do meu negócio.",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Quero conhecer o Ascend <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="management-preview" aria-label="Prévia conceitual dos módulos do Ascend">
            <div className="management-preview-topbar">
              <div className="management-brand">
                <img className="management-brand-mark" src="/ascend-mark.svg" alt="" />
                <span><strong>Ascend</strong><small>GESTÃO</small></span>
              </div>
              <span className="management-preview-label">PAINEL DE GESTÃO</span>
            </div>
            <div className="management-preview-heading">
              <span>VISÃO GERAL</span>
              <h3>Operação conectada</h3>
              <p>Módulos organizados para a rotina do negócio.</p>
            </div>
            <div className="management-modules">
              <div className="management-module">
                <span className="management-module-icon" aria-hidden="true">◎</span>
                <span><strong>Clientes</strong><small>Cadastros e contratos</small></span>
                <span className="management-module-arrow" aria-hidden="true">↗</span>
              </div>
              <div className="management-module">
                <span className="management-module-icon" aria-hidden="true">R$</span>
                <span><strong>Financeiro</strong><small>Receitas e despesas</small></span>
                <span className="management-module-arrow" aria-hidden="true">↗</span>
              </div>
              <div className="management-module">
                <span className="management-module-icon" aria-hidden="true">⌘</span>
                <span><strong>Bots e sites</strong><small>Serviços acompanhados</small></span>
                <span className="management-module-arrow" aria-hidden="true">↗</span>
              </div>
              <div className="management-module">
                <span className="management-module-icon" aria-hidden="true">⋯</span>
                <span><strong>Equipe</strong><small>Usuários e permissões</small></span>
                <span className="management-module-arrow" aria-hidden="true">↗</span>
              </div>
            </div>
            <div className="management-preview-footer">
              <span>DV<span className="management-footer-accent">S</span> WEB</span>
              <span>SOB MEDIDA PARA SUA OPERAÇÃO</span>
            </div>
          </div>
        </div>
      </section>

      <section id="projetos" className="projects reveal fade-in-up" aria-labelledby="projects-title">
        <div className="section-heading">
          <div>
            <span className="section-index">03 / TRABALHOS</span>
            <h3 id="projects-title">Projetos selecionados</h3>
          </div>
          <p>Alguns projetos e soluções desenvolvidos pela DvS Web.</p>
        </div>
        <Carousel />
      </section>

      <section id="contato" className="contact-section reveal fade-in-up" aria-labelledby="contact-title">
        <div className="contact-copy">
          <span className="section-index">04 / CONTATO</span>
          <h2 id="contact-title">Vamos desenvolver <span>seu projeto?</span></h2>
          <p>
            Se você tem uma ideia rodando aí na cabeça, chegou a hora de fazer
            acontecer. Me chama, conta o que você quer construir e vamos juntos
            transformar isso em algo real, funcional e que dá resultado.
          </p>
          <Social />
        </div>
        <ContactForm />
      </section>

      <section className="legal-section" aria-labelledby="legal-title">
        <h2 id="legal-title">Informações legais</h2>
        <p className="legal-intro">
          Saiba como as informações enviadas pelo site são tratadas e conheça
          as condições de uso do conteúdo da DVS WEB.
        </p>

        <div className="legal-disclosures">
          <details id="privacy-policy">
            <summary>Política de Privacidade</summary>
            <div className="legal-copy">
              <p>
                Os dados informados no formulário de contato — como nome,
                e-mail, assunto e mensagem — são usados para receber e responder
                à sua solicitação. Discord e WhatsApp são opcionais e só serão
                utilizados se você os preencher.
              </p>
              <p>
                O envio é realizado pelo StaticForms, que atua como provedor do
                formulário e recebe os dados para encaminhar a mensagem. A DVS
                WEB não vende seus dados nem os utiliza para enviar publicidade.
                As informações são mantidas apenas pelo período necessário para
                atender ao contato e cumprir obrigações aplicáveis.
              </p>
              <p>
                Você pode solicitar acesso, correção ou exclusão dos dados, ou
                retirar seu consentimento, entrando em contato pelo{" "}
                <a
                  href="https://wa.me/5522992326527"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp da DVS WEB
                </a>
                . A exclusão pode estar sujeita a obrigações legais de
                conservação.
              </p>
            </div>
          </details>

          <details id="copyright-notice">
            <summary>Direitos Autorais</summary>
            <div className="legal-copy">
              <p>
                Salvo indicação em contrário, os textos, identidade visual,
                layout e materiais próprios publicados neste site pertencem à
                DVS WEB e são protegidos pela legislação de direitos autorais.
              </p>
              <p>
                A reprodução, distribuição ou adaptação desses materiais
                depende de autorização prévia. Marcas, nomes e conteúdos de
                terceiros mencionados no site pertencem aos seus respectivos
                titulares.
              </p>
            </div>
          </details>

          <details id="consent-terms">
            <summary>Termos de Consentimento</summary>
            <div className="legal-copy">
              <p>
                Ao marcar a opção de consentimento no formulário e enviá-lo,
                você confirma que leu esta política e autoriza o uso dos dados
                informados exclusivamente para receber e responder à sua
                mensagem, inclusive por meio do provedor StaticForms.
              </p>
              <p>
                O consentimento é opcional, mas necessário para enviar o
                formulário. Você pode retirá-lo ou solicitar informações sobre
                seus dados pelo canal de contato indicado nesta página.
              </p>
            </div>
          </details>
        </div>
      </section>

      <footer>
        <a className="footer-brand" href="#inicio">DvS<span>.</span>Web</a>
        <p>&copy; 2023-2026 DVS WEB. Todos os direitos reservados.</p>
        <a href="#inicio">Voltar ao início ↑</a>
      </footer>
    </main>
  );
}

export default Main;
