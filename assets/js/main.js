const translations = {
  pt: {
    skip:"Saltar para o conteúdo",navAbout:"Sobre",navSkills:"Competências",navExperience:"Experiência",navProjects:"Projectos",navEducation:"Formação",navContact:"Contacto",
    heroEyebrow:"PORTFÓLIO PROFISSIONAL",heroRole:"IT Professional · Tecnologia & Soluções Digitais",heroIntro:"Exploro a tecnologia para compreender desafios, construir soluções digitais e transformar ideias em projectos funcionais.",viewProjects:"Ver projectos",contactMe:"Entrar em contacto",scroll:"DESLIZE PARA EXPLORAR",
    aboutTitle:"Tecnologia com <span>propósito.</span>",aboutText:"Sou um profissional da área de IT interessado em sistemas, redes e desenvolvimento de soluções digitais. Este espaço reúne o meu percurso, as áreas que exploro e projectos que demonstram a minha abordagem prática à tecnologia.",aboutNote:"O conteúdo profissional detalhado será actualizado com informação confirmada.",
    skillsTitle:"Áreas de <span>interesse.</span>",skillSystems:"Sistemas & IT",skillSystemsText:"Sistemas operativos, suporte técnico e administração de ambientes informáticos.",skillNetworks:"Redes",skillNetworksText:"Infra-estruturas de rede, conectividade, monitorização e diagnóstico.",skillDevelopment:"Desenvolvimento",skillDevelopmentText:"Criação de aplicações e interfaces digitais orientadas a necessidades reais.",skillResearch:"Investigação & IA",skillResearchText:"Exploração de inteligência artificial, aprendizagem por reforço e simulação.",
    experienceTitle:"Percurso <span>profissional.</span>",experiencePending:"Informação em actualização",experienceNote:"As funções, organizações, responsabilidades e datas serão incluídas após validação dos dados.",
    projectsTitle:"Trabalho em <span>construção.</span>",projectTypeSystem:"SISTEMA DE INFORMAÇÃO",projectTypeWeb:"SOLUÇÃO DIGITAL",projectTypeResearch:"INVESTIGAÇÃO & DESENVOLVIMENTO",projectSigerc:"Projecto relacionado com gestão e organização de informação. A descrição funcional será detalhada após confirmação.",projectHotel:"Projecto digital para o sector hoteleiro. Funcionalidades e tecnologias serão especificadas após validação.",projectRouting:"Simulador de encaminhamento dinâmico com aprendizagem por reforço, desenvolvido para explorar decisões de encaminhamento em rede.",
    educationTitle:"Aprendizagem <span>contínua.</span>",educationPending:"Formação por adicionar",educationNote:"Instituições, qualificações, cursos e datas serão publicados quando os dados forem confirmados.",
    languagesTitle:"Comunicação <span>global.</span>",languageNative:"Idioma do website",languageAvailable:"Versão disponível",contactTitle:"Vamos conversar sobre <span>tecnologia.</span>",contactText:"Para oportunidades profissionais, colaboração ou projectos, utiliza os canais de contacto que serão adicionados nesta secção.",contactPending:"Contactos oficiais em actualização.",rights:"Todos os direitos reservados.",backTop:"Voltar ao topo ↑"
  },
  en: {
    skip:"Skip to content",navAbout:"About",navSkills:"Skills",navExperience:"Experience",navProjects:"Projects",navEducation:"Education",navContact:"Contact",
    heroEyebrow:"PROFESSIONAL PORTFOLIO",heroRole:"IT Professional · Technology & Digital Solutions",heroIntro:"I explore technology to understand challenges, build digital solutions and turn ideas into functional projects.",viewProjects:"View projects",contactMe:"Get in touch",scroll:"SCROLL TO EXPLORE",
    aboutTitle:"Technology with <span>purpose.</span>",aboutText:"I am an IT professional interested in systems, networks and digital solution development. This space brings together my journey, the areas I explore and projects that demonstrate my practical approach to technology.",aboutNote:"Detailed professional information will be updated with confirmed details.",
    skillsTitle:"Areas of <span>interest.</span>",skillSystems:"Systems & IT",skillSystemsText:"Operating systems, technical support and IT environment administration.",skillNetworks:"Networking",skillNetworksText:"Network infrastructure, connectivity, monitoring and troubleshooting.",skillDevelopment:"Development",skillDevelopmentText:"Building applications and digital interfaces focused on real needs.",skillResearch:"Research & AI",skillResearchText:"Exploring artificial intelligence, reinforcement learning and simulation.",
    experienceTitle:"Professional <span>journey.</span>",experiencePending:"Information being updated",experienceNote:"Roles, organisations, responsibilities and dates will be added after the details are verified.",
    projectsTitle:"Work in <span>progress.</span>",projectTypeSystem:"INFORMATION SYSTEM",projectTypeWeb:"DIGITAL SOLUTION",projectTypeResearch:"RESEARCH & DEVELOPMENT",projectSigerc:"A project related to information management and organisation. Its functional description will be detailed after confirmation.",projectHotel:"A digital project for the hospitality sector. Features and technologies will be specified after validation.",projectRouting:"A dynamic routing simulator using reinforcement learning, developed to explore network routing decisions.",
    educationTitle:"Continuous <span>learning.</span>",educationPending:"Education to be added",educationNote:"Institutions, qualifications, courses and dates will be published once confirmed.",
    languagesTitle:"Global <span>communication.</span>",languageNative:"Website language",languageAvailable:"Version available",contactTitle:"Let's talk about <span>technology.</span>",contactText:"For professional opportunities, collaboration or projects, use the contact channels that will be added to this section.",contactPending:"Official contact details are being updated.",rights:"All rights reserved.",backTop:"Back to top ↑"
  }
};
const langButton = document.querySelector(".lang-toggle");
let currentLang = "pt";
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });
  langButton.textContent = lang === "pt" ? "EN" : "PT";
  langButton.setAttribute("aria-label", lang === "pt" ? "Switch language to English" : "Mudar idioma para português");
}
langButton.addEventListener("click", () => setLanguage(currentLang === "pt" ? "en" : "pt"));

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
