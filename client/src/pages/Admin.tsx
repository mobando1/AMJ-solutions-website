import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { EDITOR_FLAG } from '@/lib/content';
import SignInForm from '@/editor/SignInForm';
import { initialLang, rememberLang, STRINGS } from '@/editor/strings';
import butterfly from '@assets/ChatGPT Image Oct 22 2025 from Crear Prompt_1761182134105.webp';
import '@/editor/editor.css';

export default function Admin() {
  const [lang, setLang] = useState(initialLang);
  const t = STRINGS[lang];
  const other = lang === 'es' ? 'en' : 'es';

  return (
    <div className="amj-ui amj-door" lang={lang}>
      <Helmet>
        <title>{t.signInTitle}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="amj-door-form">
        <h1>{t.signInTitle}</h1>
        <p>{t.signInText}</p>
        <SignInForm
          t={t}
          onDone={() => {
            localStorage.setItem(EDITOR_FLAG, '1');
            window.location.assign('/');
          }}
        />
        <div className="amj-door-links">
          <a href="/">{t.backToSite}</a>
          <button type="button" onClick={() => { rememberLang(other); setLang(other); }}>
            {other === 'es' ? 'Español' : 'English'}
          </button>
        </div>
      </div>
      <div className="amj-door-art" aria-hidden="true"><img src={butterfly} alt="" /></div>
    </div>
  );
}
