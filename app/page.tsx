import type { CSSProperties } from 'react';
import { Fichas, Filtros, Pista } from '@/components/archivo';
import Motor from '@/components/motor';

const datosEstructurados = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Marzas Labs',
  alternateName: 'Marzas Labs — Digital Solutions',
  url: 'https://marzaslab.com/',
  logo: 'https://marzaslab.com/favicon.svg',
  image: 'https://marzaslab.com/assets/og.jpg',
  description: 'Ingeniería de software a medida: CRMs, páginas web, aplicaciones y productos SaaS.',
  email: 'hola@marzaslab.com',
  telephone: '+57 312 686 5163',
};

export default function Inicio() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados) }} />
      <a className="saltar" href="#contact">Saltar el recorrido e ir a cotizar</a>
      <header className="cabecera"><a className="marca" href="#top" aria-label="Marzas Labs — inicio"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="2.4" /><circle cx="16" cy="16" r="6" fill="currentColor" /></svg>{" "}<span><b>Marzas Labs</b><small>Digital Solutions</small></span></a>{" "}<span className="donde" id="donde" aria-hidden="true">00 · Inicio</span>{" "}<a className="btn btn-accion" href="https://wa.me/573126865163?text=Hola%20Marzas%20Labs%2C%20quiero%20cotizar%20un%20proyecto." target="_blank" rel="noopener">Cotizar<span className="largo">&nbsp;por WhatsApp</span></a></header>
      <nav className="indicador" aria-label="Niveles de la página">
        <ol>
          <li><a href="#top"><span className="num">00</span><span className="nom">Inicio</span></a></li>
          <li><a href="#lab"><span className="num">01</span><span className="nom">El archivo</span></a></li>
          <li><a href="#salto"><span className="num">02</span><span className="nom">El salto</span></a></li>
          <li><a href="#desarrollos"><span className="num">03</span><span className="nom">En producción</span></a></li>
          <li><a href="#services"><span className="num">04</span><span className="nom">Qué construimos</span></a></li>
          <li><a href="#about"><span className="num">05</span><span className="nom">Equipo</span></a></li>
          <li><a href="#contact"><span className="num">06</span><span className="nom">Cotizar</span></a></li>
        </ol>
        <span className="guia" aria-hidden="true"><svg viewBox="0 0 14 14"><circle cx="7" cy="7" r="5.6" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="7" cy="7" r="2.4" fill="currentColor" /></svg></span>
      </nav>
      <main>
        <section id="top" className="nivel" style={{ "--f": "var(--papel)", "--t": "var(--negro)" } as CSSProperties} aria-label="Inicio">
          <div className="pantalla">
            <div className="flota" aria-hidden="true">
              <figure className="cerca" data-vel="38" style={{ "--w": "15vw", "--l": "3.5%", "--y": "15%", "--wm": "36vw", "--lm": "5%", "--ym": "96px" } as CSSProperties}><img src="/assets/work/interactivos17.webp" alt="" width="1200" height="675" fetchPriority="low" /></figure>
              <figure className="cerca" data-vel="52" style={{ "--w": "12vw", "--l": "2.5%", "--y": "72%", "--wm": "30vw", "--lm": "6%", "--bm": "24px" } as CSSProperties}><img src="/assets/work/microcosmos-2.webp" alt="" width="900" height="600" fetchPriority="low" /></figure>
              <figure className="cerca" data-vel="30" style={{ "--w": "13vw", "--r": "3%", "--y": "12%", "--wm": "30vw", "--rm": "6%", "--ym": "130px" } as CSSProperties}><img src="/assets/work/symbiosis.webp" alt="" width="900" height="618" fetchPriority="low" /></figure>
              <figure className="lejos solo-ancho" data-vel="14" style={{ "--w": "8.5vw", "--r": "7%", "--y": "45%" } as CSSProperties}><img src="/assets/work/durex-feelsync.webp" alt="" width="900" height="675" fetchPriority="low" /></figure>
              <figure className="cerca" data-vel="46" style={{ "--w": "14vw", "--r": "3.5%", "--y": "68%", "--wm": "36vw", "--rm": "5%", "--bm": "12px" } as CSSProperties}><img src="/assets/work/halloween-face.webp" alt="" width="1200" height="667" fetchPriority="low" /></figure>
            </div>
            <div className="portada">
              <span className="etiqueta">Marzas Labs · Digital Solutions</span>
              <h1>Construimos el software que impulsa tu negocio</h1>
              <p className="intro suave">Marzas Labs es un equipo de ingeniería que diseña y desarrolla CRMs, plataformas web y software a medida — de la idea al despliegue en producción.</p>
              <div className="acciones"><a className="btn btn-accion" href="https://wa.me/573126865163?text=Hola%20Marzas%20Labs%2C%20quiero%20cotizar%20un%20proyecto." target="_blank" rel="noopener">Cotizar por WhatsApp{" "}<svg className="flecha" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>{" "}<a className="btn btn-linea" href="#desarrollos">Ver lo que hemos construido</a></div>
            </div>
            <a className="bajar" href="#lab">Baja · el archivo empieza en 2013</a>
          </div>
        </section>
        <section id="lab" className="nivel" style={{ "--f": "var(--papel)", "--t": "var(--negro)" } as CSSProperties} aria-labelledby="lab-t">
          <div className="wrap">
            <span className="etiqueta entra">Laboratorio · Investigación &amp; Desarrollo</span>
            <h2 id="lab-t" className="titulo-2 entra">Antes del producto, la investigación</h2>
            <p className="intro suave entra">Marzas Labs nace de más de una década de investigación en robótica, gráficos por computador, machine learning y arte digital. Este es el archivo de los proyectos, papers y librerías que construyeron nuestra forma de resolver problemas.</p>
            <ul className="datos">
              <li><b>17</b><span className="suave">Proyectos de I+D</span></li>
              <li><b>2013–2018</b><span className="suave">Años de archivo</span></li>
              <li><b>3</b><span className="suave">Países · CO · BR · ES</span></li>
              <li><b>2</b><span className="suave">Papers publicados</span></li>
              <li><b>2</b><span className="suave">Librerías open source</span></li>
            </ul>
          </div>
          <div className="viaje" id="viaje">
            <div className="viaje-pantalla">
              <p className="desliza suave">Desliza · toca + para ver un hallazgo</p>
              <p className="ayuda-pista suave">2013 → 2017 · toca + en las fotos para ver un hallazgo</p>
              <div className="pista" id="pista" role="region" aria-label="Proyectos del laboratorio, 2013 a 2017" tabIndex={0}>
                <Pista />
                <a className="fin-pista" href="#indice"><span className="etiqueta">Archivo completo</span><b>Ver los 17 proyectos, papers y librerías</b><span aria-hidden="true">↓</span></a>
              </div>
            </div>
          </div>
          <div className="wrap indice" id="indice">
            <h3>El archivo completo</h3>
            <p className="suave" style={{ marginTop: "10px" } as CSSProperties}>Toca un proyecto para ver de qué se trató, sus videos y enlaces.</p>
            <div className="filtros" role="group" aria-label="Filtrar el archivo por tema">
              <Filtros />
            </div>
            <ul className="fichas" id="fichas">
              <Fichas />
            </ul>
          </div>
        </section>
        <section id="salto" className="nivel" aria-label="Del laboratorio a producción">
          <div className="pantalla">
            <div className="capa"></div>
            <div className="contenido">
              <h2><span className="linea"><span>Lo que empezó</span></span>{" "}<span className="linea"><span>como experimento</span></span>{" "}<span className="linea"><span>hoy trabaja</span></span>{" "}<span className="linea"><span><em>en producción.</em></span></span></h2>
              <p className="pie">Laboratorio 2013–2018 &nbsp;→&nbsp; Software a medida hoy</p>
            </div>
          </div>
        </section>
        <section id="desarrollos" className="nivel" style={{ "--f": "var(--negro)", "--t": "var(--papel)" } as CSSProperties} aria-labelledby="des-t">
          <div className="wrap">
            <span className="etiqueta entra">Desarrollos</span>
            <h2 id="des-t" className="titulo-2 entra">Lo que hemos construido</h2>
            <p className="intro suave entra">Proyectos reales, para clientes y propios: sitios que venden, asistentes que responden solos, automatizaciones que trabajan mientras el cliente duerme y desarrollos en blockchain.</p>
            <article className="obra">
              <a className="marco" href="https://viafaraboris.com" target="_blank" rel="noopener" aria-label="Ver el sitio del Dr. Boris Viafara"><img src="/assets/boris.jpg" alt="Sitio web del Dr. Boris Viafara" width="1400" height="691" loading="lazy" /></a>
              <div>
                <span className="num">01</span>
                <span className="vivo">En producción · Buga</span>
                <h3>Dr. Boris Viafara — Cirugía cosmética</h3>
                <p className="suave">Sitio de la clínica con{" "}<b>Bori</b>, un asistente de IA entrenado con los procedimientos reales del consultorio, reservas en línea con pago por PayPal y un panel donde la administración ve cada paciente interesado, haya pagado o no.</p>
                <ul className="chips">
                  <li>Next.js</li>
                  <li>Asistente IA</li>
                  <li>PayPal</li>
                  <li>Panel admin</li>
                </ul>
                <a className="btn btn-linea" href="https://viafaraboris.com" target="_blank" rel="noopener">Ver sitio en vivo{" "}<svg className="flecha" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></a>
              </div>
            </article>
            <article className="obra">
              <div className="marco" aria-hidden="true">
                <div className="chat"><span className="k">Creadores de contenido · Automatización</span><b>Responde a tu comunidad 24/7</b><span className="auto">Automático</span></div>
              </div>
              <div>
                <span className="num">02</span>
                <span className="vivo">En producción · Automatización</span>
                <h3>Chatter con IA para creadores de contenido</h3>
                <p className="suave">Agente que responde los mensajes de los suscriptores con el tono del creador, recuerda cada conversación con memoria vectorial y programa envíos de contenido de pago a los suscriptores activos. Trabaja 24/7 sin que nadie escriba una palabra.</p>
                <ul className="chips">
                  <li>n8n</li>
                  <li>OpenAI</li>
                  <li>Supabase</li>
                  <li>Memoria vectorial</li>
                </ul>
                <span className="privado">Proyecto privado</span>
              </div>
            </article>
            <article className="obra">
              <a className="marco" href="https://www.loyaltycali.com" target="_blank" rel="noopener" aria-label="Ver el sitio de Loyalty Tattoo Cali"><img src="/assets/loyalty.jpg" alt="Sitio web de Loyalty Tattoo Cali" width="1400" height="688" loading="lazy" /></a>
              <div>
                <span className="num">03</span>
                <span className="vivo">En producción · Cali</span>
                <h3>Loyalty Tattoo Cali — Tatuajes &amp; remoción láser</h3>
                <p className="suave">Sitio del estudio de{" "}<b>tatuajes y remoción de tatuajes con láser</b>: diseños personalizados, valoración 1:1, planes por sesiones y galería de antes y después, con reservas y cotización directo por WhatsApp.</p>
                <ul className="chips">
                  <li>Estudio de tatuajes</li>
                  <li>Remoción láser</li>
                  <li>Galería</li>
                  <li>Reservas WhatsApp</li>
                </ul>
                <a className="btn btn-linea" href="https://www.loyaltycali.com" target="_blank" rel="noopener">Ver sitio en vivo{" "}<svg className="flecha" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></a>
              </div>
            </article>
            <article className="obra">
              <a className="marco" href="https://martinbodypiercing.com" target="_blank" rel="noopener" aria-label="Ver el sitio de Martin Body Piercing"><img src="/assets/martin.jpg" alt="Sitio web de Martin Body Piercing" width="1400" height="692" loading="lazy" /></a>
              <div>
                <span className="num">04</span>
                <span className="vivo">En producción</span>
                <h3>Martin Body Piercing — Estudio de piercings</h3>
                <p className="suave">Sitio del estudio de{" "}<b>piercings</b>{" "}con procedimientos esterilizados y estética japonesa: catálogo por tipo de perforación, joyería en titanio, oro, diamante y platino, galería de resultados y agendamiento por WhatsApp.</p>
                <ul className="chips">
                  <li>Catálogo de piercings</li>
                  <li>Joyería premium</li>
                  <li>Bioseguridad</li>
                  <li>Reservas WhatsApp</li>
                </ul>
                <a className="btn btn-linea" href="https://martinbodypiercing.com" target="_blank" rel="noopener">Ver sitio en vivo{" "}<svg className="flecha" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></a>
              </div>
            </article>
            <article className="obra">
              <a className="marco" href="https://www.nuvapatchco.com" target="_blank" rel="noopener" aria-label="Ver el sitio de Nuva Patch"><img src="/assets/nuva.jpg" alt="Tienda en línea de Nuva Patch" width="1400" height="692" loading="lazy" /></a>
              <div>
                <span className="num">05</span>
                <span className="vivo">En producción · Valle del Cauca</span>
                <h3>Nuva Patch — Parches transdérmicos de bienestar</h3>
                <p className="suave">Tienda en línea para una marca de{" "}<b>parches transdérmicos</b>{" "}de bienestar, belleza y longevidad: catálogo por línea de producto, carrito de compras, seguimiento de pedidos, preguntas frecuentes y pedidos por WhatsApp con envíos a toda Colombia.</p>
                <ul className="chips">
                  <li>E-commerce</li>
                  <li>Catálogo</li>
                  <li>Seguimiento de pedidos</li>
                  <li>Pedidos WhatsApp</li>
                </ul>
                <a className="btn btn-linea" href="https://www.nuvapatchco.com" target="_blank" rel="noopener">Ver sitio en vivo{" "}<svg className="flecha" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></a>
              </div>
            </article>
            <article className="obra">
              <a className="marco" href="https://www.westcol.website" target="_blank" rel="noopener" aria-label="Ver Territorio W"><img src="/assets/westcol.jpg" alt="Sitio web Territorio W" width="1400" height="692" loading="lazy" /></a>
              <div>
                <span className="num">06</span>
                <span className="vivo">Proyecto propio · Fanpage</span>
                <h3>Territorio W — Fanpage de Westcol</h3>
                <p className="suave">Lo hicimos por gusto, sin cliente de por medio: un sitio{" "}<b>inmersivo</b>{" "}para la comunidad del streamer con intro en video, salón de récords, línea del tiempo por eras, eventos, empresas y la serie W Sound con reproductor de música integrado y dos versiones de color, azul y negra.</p>
                <ul className="chips">
                  <li>Experiencia inmersiva</li>
                  <li>Video intro</li>
                  <li>Reproductor de música</li>
                  <li>Storytelling</li>
                </ul>
                <a className="btn btn-linea" href="https://www.westcol.website" target="_blank" rel="noopener">Ver sitio en vivo{" "}<svg className="flecha" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></a>
              </div>
            </article>
            <article className="obra">
              <a className="marco" href="https://www.leidydianapsicologa.com" target="_blank" rel="noopener" aria-label="Ver el sitio de la psicóloga Leidy Diana Giraldo"><img src="/assets/leidydiana.jpg" alt="Sitio web de la psicóloga Leidy Diana Giraldo" width="1400" height="692" loading="lazy" /></a>
              <div>
                <span className="num">07</span>
                <span className="vivo">En producción · Pereira</span>
                <h3>Leidy Diana Giraldo — Psicóloga</h3>
                <p className="suave">Un sitio que se recorre como un camino hacia la calma, construido con{" "}<b>scroll parallax</b>, una de las tendencias más fuertes del diseño web: al bajar, las colinas se mueven por capas y dan profundidad, y el proceso de terapia avanza en horizontal, paso a paso. Todo lleva a una agenda donde el paciente elige servicio, fecha y hora, y envía su solicitud por WhatsApp.</p>
                <ul className="chips">
                  <li>Scroll parallax</li>
                  <li>Storytelling</li>
                  <li>Agenda de citas</li>
                  <li>WhatsApp</li>
                </ul>
                <a className="btn btn-linea" href="https://www.leidydianapsicologa.com" target="_blank" rel="noopener">Ver sitio en vivo{" "}<svg className="flecha" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></a>
              </div>
            </article>
            <article className="obra">
              <div className="marco" aria-hidden="true">
                <div className="chat sol"><span className="k">Solana · Token SPL</span><b>Preventa conectada a Phantom y Solflare</b><span className="auto">Web3</span></div>
              </div>
              <div>
                <span className="num">08</span>
                <span className="vivo">Entregado · Blockchain</span>
                <h3>Wazaaa Token — Token en Solana</h3>
                <p className="suave">Desarrollo completo para un cliente: creamos el{" "}<b>token SPL en Solana</b>, su sitio web y el sistema de preventa, donde los compradores conectan su billetera Phantom o Solflare y compran directamente desde la página.</p>
                <ul className="chips">
                  <li>Solana</li>
                  <li>Token SPL</li>
                  <li>Web3</li>
                  <li>Preventa</li>
                </ul>
                <span className="privado">Proyecto para cliente</span>
              </div>
            </article>
            <article className="obra">
              <a className="marco" href="https://drfelipeborda.com" target="_blank" rel="noopener" aria-label="Ver el sitio del Dr. Luis Felipe Borda"><img src="/assets/borda.jpg" alt="Sitio web del Dr. Luis Felipe Borda" width="1400" height="692" loading="lazy" /></a>
              <div>
                <span className="num">09</span>
                <span className="vivo">En producción · Cali · Automatización</span>
                <h3>Dr. Luis Felipe Borda — Ginecología laparoscópica</h3>
                <p className="suave"><b>Página web para especialistas de la salud</b>: el portafolio profesional del Dr. Borda —ginecólogo laparoscopista—, reserva de citas con pago por Wompi y PayPal, y un panel de administración donde lleva el calendario de citas y la contabilidad de los pagos. La agenda va{" "}<b>automatizada</b>: muestra los turnos libres, confirma por correo y recuerda la cita el día antes.</p>
                <ul className="chips">
                  <li>Next.js</li>
                  <li>Wompi &amp; PayPal</li>
                  <li>Automatización</li>
                  <li>Correos &amp; recordatorios</li>
                  <li>Supabase</li>
                  <li>Panel admin</li>
                </ul>
                <a className="btn btn-linea" href="https://drfelipeborda.com" target="_blank" rel="noopener">Ver sitio en vivo{" "}<svg className="flecha" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></a>
              </div>
            </article>
          </div>
        </section>
        <section id="services" className="nivel" style={{ "--f": "var(--gris)", "--t": "var(--negro)" } as CSSProperties} aria-labelledby="serv-t">
          <div className="wrap">
            <span className="etiqueta entra">Engineering Service Platforms</span>
            <h2 id="serv-t" className="titulo-2 entra">Plataformas de servicio de ingeniería</h2>
            <p className="intro suave entra">Un solo equipo para todo tu ciclo de producto. Elegimos la herramienta correcta para cada reto y la llevamos a producción con calidad de ingeniería.</p>
            <div className="servicios">
              <div className="contador" aria-hidden="true"><span className="grande" id="serv-num">01</span><span className="de">de 06 servicios</span></div>
              <ol className="lista-serv">
                <li className="servicio" data-n="01">
                  <h3>CRMs a medida</h3>
                  <p className="suave">Sistemas de gestión de clientes diseñados a tu proceso comercial: pipelines, automatizaciones, reportes y permisos por rol.</p>
                  <ul className="chips">
                    <li>Ventas</li>
                    <li>Automatización</li>
                    <li>Dashboards</li>
                  </ul>
                </li>
                <li className="servicio" data-n="02">
                  <h3>Páginas y experiencias web</h3>
                  <p className="suave">Sitios corporativos, landing pages y portales que cargan rápido, posicionan en buscadores y convierten visitantes en clientes.</p>
                  <ul className="chips">
                    <li>SEO</li>
                    <li>Performance</li>
                    <li>UX/UI</li>
                  </ul>
                </li>
                <li className="servicio" data-n="03">
                  <h3>Software a medida</h3>
                  <p className="suave">Cualquier tipo de desarrollo de software: aplicaciones internas, integraciones, APIs y automatización de procesos de negocio.</p>
                  <ul className="chips">
                    <li>APIs</li>
                    <li>Integraciones</li>
                    <li>ERP</li>
                    <li>Blockchain</li>
                  </ul>
                </li>
                <li className="servicio" data-n="04">
                  <h3>Aplicaciones móviles</h3>
                  <p className="suave">Apps nativas y multiplataforma para iOS y Android, con la misma base de código y una experiencia fluida en cada dispositivo.</p>
                  <ul className="chips">
                    <li>iOS</li>
                    <li>Android</li>
                    <li>React Native</li>
                  </ul>
                </li>
                <li className="servicio" data-n="05">
                  <h3>Productos SaaS</h3>
                  <p className="suave">Del MVP a la escala: arquitectura multi-tenant, facturación por suscripción, paneles de analítica y despliegue continuo.</p>
                  <ul className="chips">
                    <li>Multi-tenant</li>
                    <li>Billing</li>
                    <li>Cloud</li>
                  </ul>
                </li>
                <li className="servicio" data-n="06">
                  <h3>Automatización con IA</h3>
                  <p className="suave">Integramos modelos de lenguaje y agentes en tus flujos: soporte, generación de contenido, análisis de datos y más.</p>
                  <ul className="chips">
                    <li>LLMs</li>
                    <li>Agentes</li>
                    <li>RAG</li>
                  </ul>
                </li>
              </ol>
            </div>
            <div id="stack">
              <span className="etiqueta">Marzas Stack · Technology Stack</span>
              <h2 className="titulo-2" style={{ fontSize: "clamp(2rem,4vw,3.4rem)" } as CSSProperties}>Un stack moderno, probado en producción</h2>
              <p className="intro suave">Trabajamos con tecnología estándar de la industria para que tu producto sea rápido, seguro y fácil de mantener en el tiempo.</p>
              <div className="stack">
                <div>
                  <h3>Frontend</h3>
                  <ul className="chips">
                    <li>React</li>
                    <li>Next.js</li>
                    <li>TypeScript</li>
                    <li>Tailwind</li>
                    <li>React Native</li>
                  </ul>
                </div>
                <div>
                  <h3>Backend</h3>
                  <ul className="chips">
                    <li>Node.js</li>
                    <li>Python</li>
                    <li>Django</li>
                    <li>GraphQL</li>
                    <li>Solana</li>
                    <li>Solidity</li>
                  </ul>
                </div>
                <div>
                  <h3>Datos e infraestructura</h3>
                  <ul className="chips">
                    <li>PostgreSQL</li>
                    <li>Redis</li>
                    <li>AWS</li>
                    <li>Docker</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="about" className="nivel" style={{ "--f": "var(--papel)", "--t": "var(--negro)" } as CSSProperties} aria-labelledby="nos-t">
          <div className="wrap">
            <span className="etiqueta entra">Nosotros</span>
            <h2 id="nos-t" className="titulo-2 entra">Quiénes somos</h2>
            <p className="intro suave entra">Somos un equipo de ingeniería apasionado por convertir ideas en productos digitales que generan valor real. Estos son los principios que nos guían y las personas detrás de Marzas Labs.</p>
            <div className="mv">
              <div>
                <span className="etiqueta">Misión</span>
                <h3>Nuestra misión</h3>
                <p className="suave">Transformar las ideas de nuestros clientes en soluciones digitales reales, desarrollando software innovador, funcional y de alta calidad que impulse el crecimiento de personas, emprendimientos y empresas mediante tecnología a la medida.</p>
              </div>
              <div>
                <span className="etiqueta">Visión</span>
                <h3>Nuestra visión</h3>
                <p className="suave">Consolidarnos como una empresa de desarrollo de software reconocida a nivel internacional, destacándonos por la innovación, la calidad y la confianza, llevando soluciones tecnológicas que generen impacto y crecimiento en organizaciones de todo el mundo.</p>
              </div>
            </div>
            <h2 className="titulo-2" style={{ fontSize: "clamp(2rem,4vw,3.4rem)", marginTop: "clamp(80px,12svh,130px)" } as CSSProperties}>Las personas detrás del código</h2>
            <ul className="equipo">
              <li className="persona">
                <div className="mono"><img src="/assets/equipo/cristhian-3.webp" alt="" width={480} height={480} loading="lazy" /></div>
                <h3>Cristhian Camilo Arzayus León</h3>
                <span className="rol">Cofundador &amp; CEO</span>
                <p className="suave">Fundador y líder de Marzas Labs. Dirige al equipo como Scrum Master y manager, y es el primer punto de contacto con cada cliente, asegurando que su visión se traduzca en resultados.</p>
                <ul className="chips">
                  <li>Liderazgo</li>
                  <li>Scrum Master</li>
                  <li>Atención al cliente</li>
                  <li>Team Manager</li>
                </ul>
              </li>
              <li className="persona">
                <div className="mono"><img src="/assets/equipo/mario.webp" alt="" width={480} height={480} loading="lazy" /></div>
                <h3>Mario Alejandro Alzate López</h3>
                <span className="rol">Cofundador &amp; CTO</span>
                <p className="suave">Co-fundador con más de 10 años de experiencia en desarrollo de software. Especialista en hardware y robótica —programa Raspberry Pi y todo tipo de robots— y en la creación de automatizaciones y bots.</p>
                <ul className="chips">
                  <li>Software</li>
                  <li>Hardware</li>
                  <li>Robótica</li>
                  <li>Raspberry Pi</li>
                  <li>Automatización</li>
                  <li>Bots</li>
                </ul>
              </li>
              <li className="persona">
                <div className="mono"><img src="/assets/equipo/juan-martin-2.webp" alt="" width={480} height={480} loading="lazy" /></div>
                <h3>Juan Martín Jiménez Sardi</h3>
                <span className="rol">Desarrollador Full Stack</span>
                <p className="suave">Desarrollador full stack con más de 12 años de experiencia construyendo productos de punta a punta. Su especialidad son las aplicaciones nativas de alto rendimiento y el desarrollo de apps, del primer prototipo a la tienda.</p>
                <ul className="chips">
                  <li>Full Stack</li>
                  <li>Apps Nativas</li>
                  <li>Desarrollo móvil</li>
                  <li>Multimedia</li>
                  <li>UX/UI</li>
                </ul>
              </li>
              <li className="persona">
                <div className="mono"><img src="/assets/equipo/mateo-3.webp" alt="" width={480} height={480} loading="lazy" /></div>
                <h3>Mateo Salas</h3>
                <span className="rol">Marketing &amp; Crecimiento</span>
                <p className="suave">Se asegura de que lo que construimos llegue a las personas correctas. Diseña la estrategia de marca, contenido y pauta digital de Marzas Labs y de sus clientes, y mide cada campaña para que cada peso invertido se convierta en conversaciones y ventas reales.</p>
                <ul className="chips">
                  <li>Estrategia de marca</li>
                  <li>Identidad visual</li>
                  <li>Branding</li>
                  <li>UX/UI</li>
                  <li>Contenido visual</li>
                </ul>
              </li>
              <li className="persona">
                <div className="mono"><img src="/assets/equipo/tamayo-2.webp" alt="" width={480} height={480} loading="lazy" /></div>
                <h3>Christian Tamayo</h3>
                <span className="rol">Director Creativo</span>
                <p className="suave">Define cómo se ve y cómo se siente cada proyecto de Marzas Labs. Dirige la identidad visual, la dirección de arte y la experiencia de cada sitio y producto, para que lo que construimos no solo funcione: que se recuerde.</p>
                <ul className="chips">
                  <li>Dirección de arte</li>
                  <li>Pauta digital</li>
                  <li>Contenido</li>
                  <li>Redes sociales</li>
                  <li>Analítica</li>
                </ul>
              </li>
            </ul>
            <div id="process">
              <span className="etiqueta">Cómo trabajamos</span>
              <h2 className="titulo-2" style={{ fontSize: "clamp(2rem,4vw,3.4rem)" } as CSSProperties}>De la idea al lanzamiento en 5 fases</h2>
              <p className="intro suave">Un proceso transparente donde ves avances reales cada semana, sin sorpresas ni cajas negras.</p>
              <div className="fases-caja" id="fases">
                <span className="barra" aria-hidden="true"></span>
                <ol className="fases">
                  <li className="fase">
                    <span className="n">01</span>
                    <h3>Descubrimiento</h3>
                    <p className="suave">Entendemos tu negocio, objetivos y usuarios para definir el alcance correcto.</p>
                  </li>
                  <li className="fase">
                    <span className="n">02</span>
                    <h3>Diseño</h3>
                    <p className="suave">Prototipos y arquitectura técnica antes de escribir una sola línea de código.</p>
                  </li>
                  <li className="fase">
                    <span className="n">03</span>
                    <h3>Desarrollo</h3>
                    <p className="suave">Sprints cortos con entregas continuas que puedes probar en cada iteración.</p>
                  </li>
                  <li className="fase">
                    <span className="n">04</span>
                    <h3>Lanzamiento</h3>
                    <p className="suave">Despliegue en producción, pruebas y monitoreo para un arranque sin fricción.</p>
                  </li>
                  <li className="fase">
                    <span className="n">05</span>
                    <h3>Escala</h3>
                    <p className="suave">Soporte, mejoras y optimización continua a medida que tu producto crece.</p>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>
        <section id="contact" className="nivel" style={{ "--f": "var(--negro)", "--t": "var(--papel)" } as CSSProperties} aria-labelledby="con-t">
          <div className="pantalla">
            <div className="flota" aria-hidden="true">
              <figure className="lejos solo-ancho" data-vel="18" style={{ "--w": "9vw", "--l": "12%", "--y": "14%" } as CSSProperties}><img src="/assets/work/labicbr.webp" alt="" width="1200" height="675" loading="lazy" /></figure>
              <figure className="cerca" data-vel="42" style={{ "--w": "11vw", "--l": "11.5%", "--y": "62%", "--wm": "34vw", "--lm": "6%", "--ym": "84px" } as CSSProperties}><img src="/assets/work/deopies-vr.webp" alt="" width="1200" height="675" loading="lazy" /></figure>
              <figure className="cerca" data-vel="34" style={{ "--w": "13vw", "--r": "3%", "--y": "14%", "--wm": "30vw", "--rm": "5%", "--bm": "40px" } as CSSProperties}><img src="/assets/work/chatbot-torch.webp" alt="" width="1200" height="675" loading="lazy" /></figure>
              <figure className="lejos solo-ancho" data-vel="20" style={{ "--w": "9vw", "--r": "6.5%", "--y": "62%" } as CSSProperties}><img src="/assets/work/virtual-ciudad.webp" alt="" width="1200" height="480" loading="lazy" /></figure>
            </div>
            <div className="meta-final">
              <span className="etiqueta">Cotiza tu proyecto</span>
              <h2 id="con-t">¿Listo para cotizar tu proyecto?</h2>
              <p className="intro suave">Escríbenos por WhatsApp y te enviamos una cotización clara en menos de 24 horas. Cuéntanos qué quieres construir.</p>
              <a className="btn btn-accion" href="https://wa.me/573126865163?text=Hola%20Marzas%20Labs%2C%20quiero%20cotizar%20un%20proyecto." target="_blank" rel="noopener">Cotizar por WhatsApp{" "}<svg className="flecha" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
              <p className="alt suave">o al{" "}<a href="https://wa.me/573126865163" target="_blank" rel="noopener">312&nbsp;686&nbsp;5163</a>{" "}·{" "}<a href="mailto:hola@marzaslab.com">hola@marzaslab.com</a></p>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <div className="pie-grid">
            <div>
              <a className="marca" href="#top" style={{ mixBlendMode: "normal", color: "var(--papel)" } as CSSProperties}><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="2.4" /><circle cx="16" cy="16" r="6" fill="currentColor" /></svg><span><b>Marzas Labs</b><small>Digital Solutions</small></span></a>
              <p style={{ marginTop: "18px", maxWidth: "34ch", color: "color-mix(in srgb,var(--papel) 75%,transparent)" } as CSSProperties}>Ingeniería de software a medida. Diseñamos, construimos y escalamos productos digitales.</p>
            </div>
            <div>
              <h4>Servicios</h4>
              <ul>
                <li><a href="#services">CRMs</a></li>
                <li><a href="#services">Páginas web</a></li>
                <li><a href="#services">Software a medida</a></li>
                <li><a href="#services">Apps móviles</a></li>
              </ul>
            </div>
            <div>
              <h4>Empresa</h4>
              <ul>
                <li><a href="#about">Nosotros</a></li>
                <li><a href="#desarrollos">Desarrollos</a></li>
                <li><a href="#lab">Laboratorio</a></li>
                <li><a href="#stack">Stack</a></li>
                <li><a href="#process">Proceso</a></li>
                <li><a href="#contact">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h4>Contacto</h4>
              <ul>
                <li><a href="https://wa.me/573126865163" target="_blank" rel="noopener">WhatsApp: 312 686 5163</a></li>
                <li><a href="mailto:hola@marzaslab.com">hola@marzaslab.com</a></li>
                <li><a href="https://wa.me/573126865163?text=Hola%20Marzas%20Labs%2C%20quiero%20cotizar%20un%20proyecto." target="_blank" rel="noopener">Cotizar proyecto</a></li>
              </ul>
            </div>
          </div>
          <div className="pie-fin"><span>© 2026 Marzas Labs · Digital Solutions</span><span>Diseñado y construido con precisión de ingeniería</span></div>
        </div>
      </footer>
      <dialog className="visor" id="visor" aria-labelledby="visor-t">
        <div className="visor-marco" id="visor-marco"></div>
        <div className="visor-miniaturas" id="visor-mini"></div>
        <div className="visor-pie">
          <p id="visor-t"></p>
          <button className="visor-cerrar" id="visor-cerrar" type="button" autoFocus>Cerrar</button>
        </div>
      </dialog>
      <Motor />
    </>
  );
}
