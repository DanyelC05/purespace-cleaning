import { useState } from 'react';
import { services, faqs } from './content';
import { Header } from './components/Header';
import { EnquiryForm } from './components/EnquiryForm';
import { Reveal } from './components/Reveal';
import { Icon } from './components/Icon';

function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <Header />
      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <span className="eyebrow hero-kicker"><span className="status-dot" /> Thoughtful home cleaning in Dublin</span>
            <h1>Less to do.<br /><em>More room</em><br />to live.</h1>
            <p className="hero-intro">A little care goes a long way. We’re here to make home feel lighter, calmer, and more like yours.</p>
            <div className="hero-actions"><a className="button button-dark" href="#enquire">Find your fresh start <Icon name="arrow" size={17} /></a><span className="hero-aside">Made for real life.<br />And the lovely mess in it.</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-image" role="img" aria-label="Calm, sunlit living space with soft neutral furnishings" />
            <div className="image-caption"><span className="caption-mark"><Icon name="spark" size={20} /></span><span>Space to breathe.<br /><em>Room to come home.</em></span></div>
            <span className="hero-image-index">01 / A SLOWER KIND OF CLEAN</span>
            <div className="hero-stamp" aria-hidden="true"><span>HOME,</span><span>TAKEN</span><span>CARE OF</span><b>✳</b></div>
          </div>
          <a className="hero-scroll" href="#approach"><span className="scroll-line" />Scroll a little</a>
          <span className="hero-coordinate" aria-hidden="true">53°20′N&nbsp;&nbsp; 6°16′W</span>
        </section>

        <section className="intro-section" id="approach">
          <Reveal className="intro-aside"><span className="eyebrow">A home should feel like a deep breath</span><span className="small-rule" /><span className="intro-aside-note">GOOD CARE, WITHOUT THE FUSS</span></Reveal>
          <Reveal className="intro-statement" delay={100}><h2>Life gets full.<br />Your home can feel <em>lighter.</em></h2><p>Coming home should feel like putting the day down. We bring a thoughtful touch to the everyday, so you can make a little more room for the things that matter.</p><a className="text-link" href="#services">A little about how we help <Icon name="arrow" size={16} /></a></Reveal>
        </section>

        <section className="services-section" id="services">
          <div className="section-heading"><Reveal><span className="eyebrow">A good place to begin</span><h2>Care for the way<br /><em>you live.</em></h2></Reveal><Reveal delay={100}><p>Every home is its own little world. Here are a few ways to make yours feel more like a sanctuary.</p></Reveal></div>
          <div className="service-grid">{services.map((service, index) => <Reveal key={service.number} delay={index * 100}><article className="service-card"><div className="service-image-wrap"><img src={`https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=920&q=85`} alt={service.alt} loading="lazy" /><span className="service-number">{service.number}</span><span className="service-image-arrow"><Icon name="arrow" size={18} /></span></div><div className="service-copy"><h3>{service.title}</h3><p>{service.text}</p><a href="#enquire" aria-label={`Enquire about ${service.title}`} className="service-link">Tell us what you need <Icon name="arrow" size={15} /></a></div></article></Reveal>)}</div>
          <div className="services-footnote"><span>NEATLY THOUGHT THROUGH, NEVER ONE SIZE FITS ALL</span><a className="text-link" href="#enquire">Let’s find your fit <Icon name="arrow" size={16} /></a></div>
        </section>

        <section className="quote-section">
          <div className="quote-image" role="img" aria-label="Quiet, warm home interior with natural textures" />
          <Reveal className="quote-content"><span className="eyebrow">A small change can shift the whole day</span><div className="quote-mark">“</div><blockquote>Make a little space<br />for <em>yourself.</em></blockquote><p>For the slow morning, the spontaneous dinner, the five minutes with nowhere to be.</p><a className="button button-light" href="#enquire">Make room for that <Icon name="arrow" size={17} /></a></Reveal>
          <span className="quote-index">A NOTE TO COME HOME TO</span>
        </section>

        <section className="approach-section">
          <Reveal className="approach-heading"><span className="eyebrow">The PureSpace feeling</span><h2>Considered care.<br /><em>From the first hello.</em></h2><p>Good service is in the details: listening first, taking care with your space, and keeping things refreshingly simple.</p></Reveal>
          <div className="approach-points">{[{ n: '01', title: 'Start with a conversation', text: 'Tell us what home means to you and what would make the biggest difference.' }, { n: '02', title: 'A little plan, made for you', text: 'We’ll shape a clean around your space, your priorities and your routine.' }, { n: '03', title: 'Come back to calm', text: 'Your home gets the attention it deserves, and you get a little room back.' }].map((point, index) => <Reveal key={point.n} delay={index * 100}><article className="approach-point"><span className="point-number">{point.n}</span><div><h3>{point.title}</h3><p>{point.text}</p></div><span className="point-spark"><Icon name="spark" size={19} /></span></article></Reveal>)}</div>
        </section>

        <section className="faq-section" id="faq">
          <Reveal className="faq-heading"><span className="eyebrow">Before we get started</span><h2>A few things<br />you might <em>wonder.</em></h2><p>We like things clear, thoughtful, and easy to ask about.</p><a className="text-link" href="#enquire">Ask us something else <Icon name="arrow" size={16} /></a></Reveal>
          <div className="faq-list">{faqs.map((faq, index) => <Reveal key={faq.question} delay={index * 65}><article className={`faq-item ${openFaq === index ? 'is-open' : ''}`}><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{faq.question}</span><span className="faq-toggle"><Icon name="plus" size={18} /></span></button><div className="faq-answer"><p>{faq.answer}</p></div></article></Reveal>)}</div>
        </section>

        <section className="enquire-section" id="enquire">
          <div className="enquire-copy"><Reveal><span className="eyebrow"><span className="status-dot" /> Your next chapter starts here</span><h2>Tell us a little<br />about <em>your place.</em></h2><p>No big forms. No pressure. Just a small hello and a chance to see if we’re the right fit.</p><div className="enquire-note"><span className="note-symbol"><Icon name="spark" size={19} /></span><span>We’re shaping something thoughtful<br />for Dublin homes.</span></div></Reveal></div>
          <Reveal className="form-panel" delay={100}><div className="form-intro"><div><span className="eyebrow">A note to PureSpace</span><h3>Let’s start here.</h3></div><span className="form-step">01 <i>/</i> 01</span></div><EnquiryForm /></Reveal>
        </section>
      </main>
      <footer className="site-footer"><a className="wordmark footer-wordmark" href="#home"><span className="wordmark-icon"><Icon name="spark" size={21} /></span><span className="wordmark-type">pure<span>space</span><small>HOME CLEANING · DUBLIN</small></span></a><p className="footer-note">Making a little more room<br />for the life you love.</p><div className="footer-meta"><span>DUBLIN, IRELAND</span><a href="#home">BACK TO TOP ↑</a><span>PURESPACE CLEANING · 2026</span></div></footer>
    </>
  );
}

export default App;
