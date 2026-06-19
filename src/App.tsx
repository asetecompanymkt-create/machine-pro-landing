import { useEffect } from 'react';
import { landingHtml } from './landingHtml';
import { initLanding } from './landing';

/**
 * Landing Machine-Pro.
 * O markup validado (idêntico ao site estático) é injetado e o comportamento
 * (reveal, vídeos clique-pra-tocar, flutuação dos cards, tracking de WhatsApp)
 * é inicializado após a montagem. initLanding devolve uma função de limpeza.
 */
export default function App() {
  useEffect(() => {
    const cleanup = initLanding();
    return cleanup;
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: landingHtml }} />;
}
