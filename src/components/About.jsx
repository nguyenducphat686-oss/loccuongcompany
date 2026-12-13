import { useState } from 'react';
import { ABOUT_TABS } from '../data/about';

export default function About() {
  const [activeId, setActiveId] = useState(ABOUT_TABS[0].id);
  const tab = ABOUT_TABS.find((t) => t.id === activeId) || ABOUT_TABS[0];

  const onKey = (e) => {
    const i = ABOUT_TABS.findIndex((t) => t.id === activeId);
    let n = i;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % ABOUT_TABS.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + ABOUT_TABS.length) % ABOUT_TABS.length;
    else return;
    e.preventDefault();
    setActiveId(ABOUT_TABS[n].id);
    document.getElementById(`tab-${ABOUT_TABS[n].id}`)?.focus();
  };

  return (
    <section id="gioi-thieu" className="section section--alt">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">Giới thiệu</p>
          <h2>Về Lộc Cường</h2>
          <p className="section__sub">Chọn từng mục để xem thông tin chi tiết về công ty.</p>
        </header>

        <div className="about reveal">
          <div className="about__tabs" role="tablist" aria-label="Giới thiệu công ty" onKeyDown={onKey}>
            {ABOUT_TABS.map((t) => (
              <button
                key={t.id}
                id={`tab-${t.id}`}
                role="tab"
                aria-selected={t.id === activeId}
                aria-controls="about-panel"
                tabIndex={t.id === activeId ? 0 : -1}
                className={`about__tab${t.id === activeId ? ' is-active' : ''}`}
                onClick={() => setActiveId(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="about__panel" id="about-panel" role="tabpanel" aria-labelledby={`tab-${tab.id}`} key={tab.id}>
            <div className="about__text">
              <h3>{tab.title}</h3>
              {tab.paragraphs?.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {tab.facts && (
                <dl className="facts">
                  {tab.facts.filter(([, v]) => v).map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {tab.list && (
                <ul className="about__list">
                  {tab.list.map(([title, text]) => (
                    <li key={title}>
                      <strong>{title}</strong>
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              )}
              {tab.timeline && (
                <ol className="timeline">
                  {tab.timeline.map((m, i) => (
                    <li key={i}>
                      <b>{m.year || 'Đang cập nhật'}</b>
                      <span>{m.text}</span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
            <figure className="about__image">
              <img src={tab.image} alt={tab.title} loading="lazy" decoding="async" />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
