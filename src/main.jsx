import React from 'react';
import { createRoot } from 'react-dom/client';
import { steps, topics, useful, formats } from './content.js';
import './style.css';

const pages = {
  '/': 'Твой маршрут к семье',
  '/opportunities': 'Узнайте о возможностях',
  '/training': 'Пройдите обучение',
};
const route = location.pathname.replace(/\/$/, '') || '/';
const nav = [
  ['О проекте', '/#about'], ['Как стать приемным родителем', '/opportunities'],
  ['Этапы оформления', '/#steps'], ['Вопросы и ответы', '/opportunities#topics'],
  ['Контакты', '/opportunities#contacts'],
];

function Art({ name, className = '', width, height }) {
  return <img className={className} width={width} height={height} src={'/images/' + name + '.png'} alt="" />;
}

function Button({ href, children, outline = false, arrow = false, onClick }) {
  const className = 'button ' + (outline ? 'button-outline' : 'button-primary');
  const content = <>{children}{arrow && <span aria-hidden="true">→</span>}</>;
  return href ? <a className={className} href={href}>{content}</a> :
    <button className={className} type="button" onClick={onClick}>{content}</button>;
}

function Logo({ footer = false }) {
  return <a className="brand flex items-center" href="/"><Art name={footer ? 'logo-footer' : 'logo'} width={footer ? 59 : 77} height={footer ? 55 : 65} /><span>Твой маршрут<br />к семье</span></a>;
}

function Navigation() {
  return nav.map(([label, href]) => <a key={href} href={href}>{label}</a>);
}

function Header({ show }) {
  return <header className="site-header flex items-center justify-between">
    <Logo />
    <nav className="header-nav flex flex-wrap items-center" aria-label="Основное меню"><Navigation /></nav>
    <Button onClick={() => show('Личный кабинет', 'Личный кабинет появится после подключения сервиса авторизации.')}><span aria-hidden="true">♙</span> Личный кабинет</Button>
  </header>;
}

function Footer() {
  return <footer className="site-footer flex items-center justify-between">
    <Logo footer />
    <nav className="footer-nav flex flex-wrap items-center" aria-label="Меню в подвале"><Navigation /></nav>
    <div className="social flex items-center" role="group" aria-label="Социальные сети">
      {/* TODO: Добавить ссылки на официальные страницы после согласования адресов. */}
      <button type="button" aria-label="ВКонтакте"><Art name="social-vk" width={26} height={26} /></button>
      <button type="button" aria-label="Telegram"><Art name="social-telegram" width={26} height={26} /></button>
      <button type="button" aria-label="Видео"><Art name="social-video" width={26} height={26} /></button>
    </div>
    <small>© 2025. Твой маршрут к семье</small>
  </footer>;
}

function Hero({ variant, children, title, description, href, action }) {
  return <section className={'hero hero-' + variant} id="about">
    <Art name={'hero-' + variant} className="hero-photo" />
    <div className="hero-copy relative">
      {children}
      <h1>{title}</h1>
      <p>{description}</p>
      <Button href={href} arrow>{action}</Button>
    </div>
  </section>;
}

function SectionTitle({ children }) {
  return <h2 className="section-title flex items-center justify-center">{children}</h2>;
}

function CardGrid({ items, numbered = false, show }) {
  return <div className={'card-grid grid ' + (numbered ? 'steps-grid' : 'topics-grid')}>
    {items.map(({ image, title, description, href, detail }, index) =>
      <article className="info-card relative flex flex-col items-center text-center" key={image} id={image}>
        {numbered && <span className="step-number">{index + 1}</span>}
        <Art name={image} />
        <h3>{title}</h3>
        <p>{description}</p>
        <Button href={href} outline onClick={() => show(title.replaceAll('\n', ' '), detail)}>Подробнее</Button>
      </article>
    )}
  </div>;
}

function Points({ items, arrows = false }) {
  return <ul className={'points grid ' + (arrows ? 'points-arrows' : '')}>
    {items.map((item) => <li className="flex items-start" key={typeof item === 'string' ? item : item.title}>
      <span aria-hidden="true">{arrows ? '→' : '✓'}</span>
      {typeof item === 'string' ? <div>{item}</div> : <a href={item.href}>{item.title}</a>}
    </li>)}
  </ul>;
}

function Ribbon({ training = false }) {
  return <aside className="ribbon flex items-center">
    <Art name="heart" width={75} height={77} />
    <div>
      <h2>{training ? 'Знания — ваш первый шаг к счастливой семье!' : 'Быть приемным родителем — это важно!'}</h2>
      <p>{training ? 'Учитесь, развивайтесь и дарите детям заботу.' : 'Вместе мы можем сделать детство каждого ребенка счастливым.'}</p>
    </div>
    {!training && <Button href="/opportunities" arrow>Стать приемным родителем</Button>}
    <Art name="sun" width={90} height={86} className="ribbon-sun" />
  </aside>;
}

function Home({ show }) {
  return <>
    <Hero variant="home" title={<><span className="hero-title-first">Станьте</span><br /><span className="hero-title-second">приемным родителем</span></>} description={<>Подарите ребенку семью,<br /> а себе — счастье быть рядом</>} href="/opportunities" action="Узнать, как это сделать">
      <Art name="heart-home" className="hero-heart" />
    </Hero>
    <div className="home-body page-body">
      <section id="steps">
        <SectionTitle>Этапы процесса</SectionTitle>
        <CardGrid items={steps} numbered show={show} />
      </section>
      <div className="home-panels grid">
        <section className="panel panel-blue">
          <h2>Кто может стать<br />приемным родителем?</h2>
          <Points items={['Совершеннолетние граждане РФ', 'Без судимости', 'С постоянным доходом\nи жильем']} />
          <Art className="panel-art house" name="house" />
          <Button href="/opportunities#topics" outline>Узнать подробнее</Button>
        </section>
        <section className="panel panel-cream">
          <h2>Полезная информация</h2>
          <Points items={useful} arrows />
          <Button href="/opportunities#topics" outline>Перейти к разделу</Button>
        </section>
        <section className="panel panel-green">
          <h2>Нужна помощь?</h2>
          <p>Наши специалисты<br />ответят на ваши вопросы<br />и помогут на каждом этапе</p>
          <div className="home-phone"><a href="tel:+78005553535"><span aria-hidden="true">☎</span> 8 (800) 555-35-35</a><small>Звонок бесплатный</small></div>
          <Art className="panel-art support" name="support" />
          <Button href="/opportunities#contacts" outline>Задать вопрос</Button>
        </section>
      </div>
      <Ribbon />
    </div>
  </>;
}

function Opportunities({ show }) {
  return <>
    <Hero variant="opportunities" title={<><span className="hero-title-first">Узнайте</span><br />о возможностях</>} description={<>Откройте для себя все возможности<br /> приемной семьи: формы устройства, меры<br /> поддержки и помощь специалистов.</>} href="#topics" action="Узнать больше">
      <nav className="breadcrumbs flex items-center" aria-label="Хлебные крошки"><a href="/">⌂ &nbsp;Главная</a><span>›</span><span aria-current="page">Узнайте о возможностях</span></nav>
      <Art name="heart-opportunities" className="hero-heart" />
    </Hero>
    <div className="opportunities-body page-body">
      <section id="topics">
        <SectionTitle>Что вы узнаете</SectionTitle>
        <CardGrid items={topics} show={show} />
      </section>
      <section className="contact-banner grid items-center" id="contacts">
        <Art name="help-banner" width={332} height={180} />
        <div><h2>Остались вопросы?</h2><p>Наши специалисты всегда готовы помочь<br /> и ответить на ваши вопросы.</p></div>
        <div className="contact-actions flex flex-col items-center">
          <Button href="tel:+78005553535"><span aria-hidden="true">☎</span> 8 (800) 555-35-35</Button>
          <button type="button" onClick={() => show('Задать вопрос онлайн', 'Онлайн-форма появится после подключения службы поддержки.')}>Или задать вопрос онлайн <span aria-hidden="true">→</span></button>
        </div>
      </section>
    </div>
  </>;
}

function Training({ show }) {
  return <>
    <Hero variant="training" title={<><span className="hero-title-first">Пройдите</span><br />обучение</>} description={<>Получите необходимые знания<br /> и навыки для успешного<br /> приемного родительства</>} href="#formats" action="Начать обучение">
      <span className="training-badge"><Art name="training-badge" width={41} height={33} />Этап 2 из 5</span>
      <Art name="heart-training" className="hero-heart" />
    </Hero>
    <div className="training-body page-body">
      <div className="training-panels grid">
        <section className="panel panel-blue">
          <h2>Что включает обучение?</h2>
          <Points items={['Онлайн-курсы и вебинары\nот экспертов', 'Полезные материалы\nи практические рекомендации', 'Поддержка специалистов\nна всех этапах']} />
          <Art className="panel-art training-image" name="training-image" />
        </section>
        <section className="panel panel-cream">
          <h2>Почему это важно?</h2>
          <Points arrows items={['Вы лучше поймёте потребности ребёнка', 'Научитесь справляться\nс возможными трудностями', 'Повысите уверенность в себе\nкак родителе']} />
          <Art className="panel-art family-image" name="family-image" />
        </section>
      </div>
      <div className="training-formats grid" id="formats">
        <section className="panel formats-panel">
          <h2>Форматы обучения</h2>
          <div className="formats-grid grid">{formats.map(({ image, title, description }) =>
            <div className="format flex flex-col items-center text-center" key={image}><Art name={image} /><h3>{title}</h3><p>{description}</p></div>
          )}</div>
        </section>
        <section className="panel free-panel">
          <div className="free-heading flex items-start"><span aria-hidden="true">✓</span><div><h2>Обучение бесплатное</h2><p>и доступно для всех<br />будущих приемных родителей</p></div></div>
          <Button arrow onClick={() => show('Перейти к обучению', 'Ссылка на учебную платформу появится после подключения курса.')}>Перейти к обучению</Button>
        </section>
      </div>
      <Ribbon training />
    </div>
  </>;
}

function App() {
  const dialog = React.useRef(null);
  const [detail, setDetail] = React.useState(null);
  function show(title, description) {
    setDetail({ title, description });
    dialog.current.showModal();
  }
  const Page = route === '/training' ? Training : route === '/opportunities' ? Opportunities : Home;
  React.useEffect(() => {
    document.title = pages[route] || pages['/'];

  }, []);
  React.useLayoutEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, []);
  return <div className="site-shell" data-page={route === '/training' ? 'training' : route === '/opportunities' ? 'opportunities' : 'home'}>
    <Header show={show} />
    <main><Page show={show} /></main>
    <Footer />
    <dialog ref={dialog} aria-labelledby="dialog-title">
      <h2 id="dialog-title">{detail?.title}</h2>
      <p>{detail?.description}</p>
      <form method="dialog"><button className="button button-outline" autoFocus>Закрыть</button></form>
    </dialog>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
