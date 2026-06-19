// Landing markup (idêntico ao site estático validado). Editável depois se quiser componentizar.
export const landingHtml = `
<a class="skip-link" href="#conteudo">Pular para o conteúdo</a>

  <!-- Barra de escassez ----------------------------------------------------- -->
  <div class="announce">
    <span class="tag">Pronta entrega</span> &nbsp;·&nbsp; equipamento direto de fábrica pro Brasil inteiro. Fale no WhatsApp e peça seu orçamento.
  </div>

  <!-- Header ---------------------------------------------------------------- -->
  <header>
    <div class="wrap nav">
      <a class="logo" href="#" aria-label="Machine-Pro Equipamentos, início">
        <img src="/assets/logo.png" alt="Machine-Pro Equipamentos Automotivos" width="200" height="34">
      </a>
      <div class="nav-cta">
        <span class="phone">(47) 3180-0081</span>
        <a class="btn btn-green btn-sm" data-cta="header" href="https://wa.me/5547988839176?text=Ol%C3%A1!%20Quero%20falar%20com%20um%20especialista%20da%20Machine-Pro." target="_blank" rel="noopener" aria-label="Falar no WhatsApp">
          <svg class="wa-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.597 20.13c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.489-.917zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
          Falar agora
        </a>
      </div>
    </div>
  </header>

  <main id="conteudo">

    <!-- Hero ---------------------------------------------------------------- -->
    <section class="hero">
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <span class="badge"><span class="dot" aria-hidden="true"></span>Tecnologia Alemã · Fabricada no Brasil</span>
          <h1>Elevadores e alinhadores 3D pra sua oficina <span class="hl">trabalhar mais e parar menos.</span></h1>
          <p class="sub">Tecnologia alemã fabricada no Brasil, direto de fábrica. Pronta entrega, preço justo e pós-venda técnico que resolve de verdade. Sua oficina não fica parada.</p>
          <div class="hero-actions">
            <span class="cta-attn">
              <a class="btn btn-green" data-cta="hero" href="https://wa.me/5547988839176?text=Ol%C3%A1!%20Vi%20o%20site%20e%20quero%20um%20or%C3%A7amento%20de%20elevador%2Falinhador%203D." target="_blank" rel="noopener">
                <svg class="wa-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.597 20.13c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.489-.917zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                Pedir orçamento no WhatsApp
              </a>
            </span>
            <a class="btn btn-ghost" href="#produtos">Ver equipamentos</a>
          </div>
          <p class="online hero-online"><span class="live" aria-hidden="true"></span>Time comercial online agora · resposta na hora</p>
          <div class="hero-trust">
            <div class="it"><b>10+</b><span>anos de mercado</span></div>
            <div class="it"><b>180+</b><span class="stars" aria-label="180 avaliações 5 estrelas no Google">★★★★★ Google</span></div>
            <div class="it"><b>77+</b><span>técnicos no Brasil</span></div>
            <div class="it"><b>4+</b><span>prêmios do setor</span></div>
          </div>
        </div>

        <div class="hero-visual rv">
          <div class="hero-card">
            <img src="/assets/elev-2500.webp" width="520" height="572" alt="Elevador automotivo Machine-Pro de coluna" loading="eager" fetchpriority="high" decoding="async">
            <div class="hero-tag">
              <div><b>Linha Elevadores</b><small>Hidráulicos e pórticos · pronta entrega</small></div>
              <span class="pill">Mais procurado</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Faixa de garantias -------------------------------------------------- -->
    <div class="strip">
      <div class="wrap strip-in">
        <div class="s"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>Pronta entrega</div>
        <div class="s"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z"/></svg>Garantia de fábrica</div>
        <div class="s"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 7l-8-4-8 4 8 4 8-4zM4 7v10l8 4 8-4V7"/></svg>Tecnologia alemã</div>
        <div class="s"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 12h4l3 8 4-16 3 8h4"/></svg>Assistência no Brasil todo</div>
      </div>
    </div>

    <!-- Dor ----------------------------------------------------------------- -->
    <section class="sec pain">
      <div class="wrap">
        <p class="eyebrow rv">O que trava a oficina</p>
        <h2 class="sec-title rv">Equipamento ruim atrapalha o seu dia inteiro.</h2>
        <p class="sec-desc rv">Máquina parada, serviço refeito e fornecedor que some custam caro todo mês. A Machine-Pro resolve os três: equipamento que aguenta o tranco e assistência que aparece quando você chama.</p>
        <div class="pain-grid">
          <div class="pain-card rv"><div class="x" aria-hidden="true">✕</div><h3>Serviço refeito</h3><p>Alinhamento que sai errado volta pra bancada, atrasa o box e faz o cliente não voltar mais.</p></div>
          <div class="pain-card rv"><div class="x" aria-hidden="true">✕</div><h3>Carro parado na fila</h3><p>Elevador lento ou fraco segura o serviço e limita quantos carros você consegue atender no dia.</p></div>
          <div class="pain-card rv"><div class="x" aria-hidden="true">✕</div><h3>Fornecedor que some</h3><p>Comprou e ficou na mão: sem peça, sem técnico, máquina parada esperando. O prejuízo fica todo com você.</p></div>
        </div>
      </div>
    </section>

    <!-- Elevadores, linha completa (todos os modelos do catálogo oficial) -- -->
    <section class="sec" id="produtos">
      <div class="wrap">
        <p class="eyebrow rv">Linha completa de elevadores</p>
        <h2 class="sec-title rv">Todos os elevadores Machine-Pro.</h2>
        <p class="sec-desc rv">Do 2.500 kg pro carro leve à linha pesada. Veja os modelos e peça o que serve pra sua oficina.</p>
        <div class="catalog">
        <article class="cat-card rv">
          <div class="cat-img"><img src="/assets/elev-2500.webp" alt="Elevador Automotivo 2,5 t, Machine-Pro" loading="lazy" decoding="async"></div>
          <div class="cat-body">
            <h3 class="cat-name">Elevador Automotivo 2,5 t</h3>
            <p class="cat-spec">Capacidade 2.500 kg</p>
            <a class="btn btn-green btn-sm" data-cta="elevador_2500" href="https://wa.me/5547988839176?text=Ol%C3%A1%21%20Quero%20or%C3%A7amento%20do%20Elevador%20Automotivo%202%2C5%20toneladas%20%282500%20kg%29.%20Pode%20me%20passar%20mais%20informa%C3%A7%C3%B5es%20sobre%20este%20elevador%3F" target="_blank" rel="noopener">
              <svg class="wa-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.597 20.13c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.489-.917zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>Pedir orçamento
            </a>
          </div>
        </article>
        <article class="cat-card rv">
          <div class="cat-img"><img src="/assets/elev-4000.webp" alt="Elevador Automotivo 4,0 t, Machine-Pro" loading="lazy" decoding="async"></div>
          <div class="cat-body">
            <h3 class="cat-name">Elevador Automotivo 4,0 t</h3>
            <p class="cat-spec">Capacidade 4.000 kg</p>
            <a class="btn btn-green btn-sm" data-cta="elevador_4000" href="https://wa.me/5547988839176?text=Ol%C3%A1%21%20Quero%20or%C3%A7amento%20do%20Elevador%20Automotivo%204%2C0%20toneladas%20%284000%20kg%29.%20Pode%20me%20passar%20mais%20informa%C3%A7%C3%B5es%20sobre%20este%20elevador%3F" target="_blank" rel="noopener">
              <svg class="wa-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.597 20.13c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.489-.917zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>Pedir orçamento
            </a>
          </div>
        </article>
        <article class="cat-card rv">
          <div class="cat-img"><img src="/assets/elev-5000-4colunas.webp" alt="Elevador 4 Colunas 5,0 t, Machine-Pro" loading="lazy" decoding="async"></div>
          <div class="cat-body">
            <h3 class="cat-name">Elevador 4 Colunas 5,0 t</h3>
            <p class="cat-spec">4 colunas · 5.000 kg</p>
            <a class="btn btn-green btn-sm" data-cta="elevador_5000_4col" href="https://wa.me/5547988839176?text=Ol%C3%A1%21%20Quero%20or%C3%A7amento%20do%20Elevador%204%20Colunas%205%2C0%20toneladas%20%285000%20kg%29.%20Pode%20me%20passar%20mais%20informa%C3%A7%C3%B5es%20sobre%20este%20elevador%3F" target="_blank" rel="noopener">
              <svg class="wa-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.597 20.13c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.489-.917zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>Pedir orçamento
            </a>
          </div>
        </article>
        <article class="cat-card rv">
          <div class="cat-img"><img src="/assets/elev-hidraulico-mh4000.webp" alt="Elevador Hidráulico MH-4000, Machine-Pro" loading="lazy" decoding="async"></div>
          <div class="cat-body">
            <h3 class="cat-name">Elevador Hidráulico MH-4000</h3>
            <p class="cat-spec">Hidráulico · 4.000 kg</p>
            <a class="btn btn-green btn-sm" data-cta="elevador_mh4000" href="https://wa.me/5547988839176?text=Ol%C3%A1%21%20Quero%20or%C3%A7amento%20do%20Elevador%20Hidr%C3%A1ulico%204%2C0%20toneladas%20%284000%20kg%29%20MH-4000.%20Pode%20me%20passar%20mais%20informa%C3%A7%C3%B5es%20sobre%20este%20elevador%3F" target="_blank" rel="noopener">
              <svg class="wa-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.597 20.13c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.489-.917zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>Pedir orçamento
            </a>
          </div>
        </article>
        <article class="cat-card rv">
          <div class="cat-img"><img src="/assets/elev-portico-mph4000.webp" alt="Elevador Pórtico Hidráulico MPH-4000, Machine-Pro" loading="lazy" decoding="async"></div>
          <div class="cat-body">
            <h3 class="cat-name">Elevador Pórtico Hidráulico MPH-4000</h3>
            <p class="cat-spec">Pórtico hidráulico · 4.000 kg</p>
            <a class="btn btn-green btn-sm" data-cta="elevador_mph4000" href="https://wa.me/5547988839176?text=Ol%C3%A1%21%20Quero%20or%C3%A7amento%20do%20Elevador%20P%C3%B3rtico%20Hidr%C3%A1ulico%204%2C0%20toneladas%20%284000%20kg%29%20MPH-4000.%20Pode%20me%20passar%20mais%20informa%C3%A7%C3%B5es%20sobre%20este%20elevador%3F" target="_blank" rel="noopener">
              <svg class="wa-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.597 20.13c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.489-.917zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>Pedir orçamento
            </a>
          </div>
        </article>
        <article class="cat-card rv">
          <div class="cat-img"><img src="/assets/elev-pantografico-embutir-emp3000.webp" alt="Elevador Pantográfico EMP-3000, Machine-Pro" loading="lazy" decoding="async"></div>
          <div class="cat-body">
            <h3 class="cat-name">Elevador Pantográfico EMP-3000</h3>
            <p class="cat-spec">Pantográfico de embutir · 3.000 kg</p>
            <a class="btn btn-green btn-sm" data-cta="elevador_emp3000" href="https://wa.me/5547988839176?text=Ol%C3%A1%21%20Quero%20or%C3%A7amento%20do%20Elevador%20Pantogr%C3%A1fico%203%2C0%20toneladas%20%283000%20kg%29%20Embutir%20EMP-3000.%20Pode%20me%20passar%20mais%20informa%C3%A7%C3%B5es%20sobre%20este%20elevador%3F" target="_blank" rel="noopener">
              <svg class="wa-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.597 20.13c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.489-.917zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>Pedir orçamento
            </a>
          </div>
        </article>
        <article class="cat-card rv">
          <div class="cat-img"><img src="/assets/elev-pantografico-sobrepor-emp3500.webp" alt="Elevador Pantográfico EMP-3500, Machine-Pro" loading="lazy" decoding="async"></div>
          <div class="cat-body">
            <h3 class="cat-name">Elevador Pantográfico EMP-3500</h3>
            <p class="cat-spec">Pantográfico de sobrepor · 3.500 kg</p>
            <a class="btn btn-green btn-sm" data-cta="elevador_emp3500" href="https://wa.me/5547988839176?text=Ol%C3%A1%21%20Quero%20or%C3%A7amento%20do%20Elevador%20Pantogr%C3%A1fico%203%2C5%20toneladas%20%283500%20kg%29%20Sobrepor%20EMP-3500.%20Pode%20me%20passar%20mais%20informa%C3%A7%C3%B5es%20sobre%20este%20elevador%3F" target="_blank" rel="noopener">
              <svg class="wa-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.597 20.13c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.489-.917zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>Pedir orçamento
            </a>
          </div>
        </article>
        </div>
      </div>
    </section>

    <!-- Alinhadores, linha completa --------------------------------------- -->
    <section class="sec sec--alt" id="alinhadores">
      <div class="wrap">
        <p class="eyebrow rv">Linha completa de alinhadores</p>
        <h2 class="sec-title rv">Todos os alinhadores Machine-Pro.</h2>
        <p class="sec-desc rv">3D, computadorizado ou digital. Mais precisão pra padronizar o alinhamento e parar de refazer serviço.</p>
        <div class="catalog">
        <article class="cat-card rv">
          <div class="cat-img"><img src="/assets/alin-pro-ia-revolution.webp" alt="Alinhador 3D Pro-IA Revolution, Machine-Pro" loading="lazy" decoding="async"></div>
          <div class="cat-body">
            <h3 class="cat-name">Alinhador 3D Pro-IA Revolution</h3>
            <p class="cat-spec">Tridimensional 3D</p>
            <a class="btn btn-green btn-sm" data-cta="alinhador_pro_ia" href="https://wa.me/5547988839176?text=Ol%C3%A1%21%20Quero%20or%C3%A7amento%20do%20Alinhador%20de%20Dire%C3%A7%C3%A3o%203D%20Pro-IA%20Revolution.%20Pode%20me%20passar%20mais%20informa%C3%A7%C3%B5es%20sobre%20este%20alinhador%3F" target="_blank" rel="noopener">
              <svg class="wa-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.597 20.13c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.489-.917zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>Pedir orçamento
            </a>
          </div>
        </article>
        <article class="cat-card rv">
          <div class="cat-img"><img src="/assets/alin-bull-performance.webp" alt="Alinhador 3D Bull-Performance, Machine-Pro" loading="lazy" decoding="async"></div>
          <div class="cat-body">
            <h3 class="cat-name">Alinhador 3D Bull-Performance</h3>
            <p class="cat-spec">Tridimensional 3D</p>
            <a class="btn btn-green btn-sm" data-cta="alinhador_bull" href="https://wa.me/5547988839176?text=Ol%C3%A1%21%20Quero%20or%C3%A7amento%20do%20Alinhador%20de%20Dire%C3%A7%C3%A3o%203D%20Bull-Performance.%20Pode%20me%20passar%20mais%20informa%C3%A7%C3%B5es%20sobre%20este%20alinhador%3F" target="_blank" rel="noopener">
              <svg class="wa-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.597 20.13c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.489-.917zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>Pedir orçamento
            </a>
          </div>
        </article>
        <article class="cat-card rv">
          <div class="cat-img"><img src="/assets/alin-high-precision.webp" alt="Alinhador 3D High-Precision, Machine-Pro" loading="lazy" decoding="async"></div>
          <div class="cat-body">
            <h3 class="cat-name">Alinhador 3D High-Precision</h3>
            <p class="cat-spec">Tridimensional 3D</p>
            <a class="btn btn-green btn-sm" data-cta="alinhador_high" href="https://wa.me/5547988839176?text=Ol%C3%A1%21%20Quero%20or%C3%A7amento%20do%20Alinhador%20de%20Dire%C3%A7%C3%A3o%203D%20High-Precision.%20Pode%20me%20passar%20mais%20informa%C3%A7%C3%B5es%20sobre%20este%20alinhador%3F" target="_blank" rel="noopener">
              <svg class="wa-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.597 20.13c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.489-.917zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>Pedir orçamento
            </a>
          </div>
        </article>
        <article class="cat-card rv">
          <div class="cat-img"><img src="/assets/alin-speedster-pro.webp" alt="Alinhador 3D Speedster-Pro, Machine-Pro" loading="lazy" decoding="async"></div>
          <div class="cat-body">
            <h3 class="cat-name">Alinhador 3D Speedster-Pro</h3>
            <p class="cat-spec">Tridimensional 3D</p>
            <a class="btn btn-green btn-sm" data-cta="alinhador_speedster" href="https://wa.me/5547988839176?text=Ol%C3%A1%21%20Quero%20or%C3%A7amento%20do%20Alinhador%20de%20Dire%C3%A7%C3%A3o%203D%20Speedster-Pro.%20Pode%20me%20passar%20mais%20informa%C3%A7%C3%B5es%20sobre%20este%20alinhador%3F" target="_blank" rel="noopener">
              <svg class="wa-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.597 20.13c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.489-.917zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>Pedir orçamento
            </a>
          </div>
        </article>
        <article class="cat-card rv">
          <div class="cat-img"><img src="/assets/alin-vision-performance.webp" alt="Alinhador 3D Vision-Performance, Machine-Pro" loading="lazy" decoding="async"></div>
          <div class="cat-body">
            <h3 class="cat-name">Alinhador 3D Vision-Performance</h3>
            <p class="cat-spec">Tridimensional 3D</p>
            <a class="btn btn-green btn-sm" data-cta="alinhador_vision" href="https://wa.me/5547988839176?text=Ol%C3%A1%21%20Quero%20or%C3%A7amento%20do%20Alinhador%20de%20Dire%C3%A7%C3%A3o%203D%20Vision-Performance.%20Pode%20me%20passar%20mais%20informa%C3%A7%C3%B5es%20sobre%20este%20alinhador%3F" target="_blank" rel="noopener">
              <svg class="wa-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.597 20.13c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.489-.917zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>Pedir orçamento
            </a>
          </div>
        </article>
        <article class="cat-card rv">
          <div class="cat-img"><img src="/assets/alin-spyder-9000x.webp" alt="Alinhador Computadorizado Spyder 9000 X, Machine-Pro" loading="lazy" decoding="async"></div>
          <div class="cat-body">
            <h3 class="cat-name">Alinhador Computadorizado Spyder 9000 X</h3>
            <p class="cat-spec">Computadorizado · 2 ou 4 cabeças</p>
            <a class="btn btn-green btn-sm" data-cta="alinhador_spyder" href="https://wa.me/5547988839176?text=Ol%C3%A1%21%20Quero%20or%C3%A7amento%20do%20Alinhador%20Computadorizado%202%20ou%204%20cabe%C3%A7as%20Spyder%209000%20X.%20Pode%20me%20passar%20mais%20informa%C3%A7%C3%B5es%20sobre%20este%20alinhador%3F" target="_blank" rel="noopener">
              <svg class="wa-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.597 20.13c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.489-.917zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>Pedir orçamento
            </a>
          </div>
        </article>
        <article class="cat-card rv">
          <div class="cat-img"><img src="/assets/alin-digital-pro-performance.webp" alt="Alinhador Digital Pro-Performance, Machine-Pro" loading="lazy" decoding="async"></div>
          <div class="cat-body">
            <h3 class="cat-name">Alinhador Digital Pro-Performance</h3>
            <p class="cat-spec">Digital · 2 ou 4 cabeças</p>
            <a class="btn btn-green btn-sm" data-cta="alinhador_digital" href="https://wa.me/5547988839176?text=Ol%C3%A1%21%20Quero%20or%C3%A7amento%20do%20Alinhador%20Digital%202%20ou%204%20cabe%C3%A7as%20Pro-Performance.%20Pode%20me%20passar%20mais%20informa%C3%A7%C3%B5es%20sobre%20este%20alinhador%3F" target="_blank" rel="noopener">
              <svg class="wa-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.597 20.13c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.489-.917zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>Pedir orçamento
            </a>
          </div>
        </article>
        </div>
      </div>
    </section>

    <!-- Vídeos, equipamentos em ação (clique pra tocar, um por vez) -------- -->
    <section class="sec sec--alt" id="videos">
      <div class="wrap">
        <p class="eyebrow rv">Veja em ação</p>
        <h2 class="sec-title rv">Os equipamentos rodando de verdade.</h2>
        <div class="vgrid">
          <button class="vcard rv" type="button" aria-label="Reproduzir vídeo: elevadores Machine-Pro em operação">
            <video class="vcard-video" loop playsinline preload="none" poster="/assets/vid-elevador-1-poster.jpg"><source src="/assets/vid-elevador-1.mp4" type="video/mp4"></video>
            <span class="vcard-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
            <span class="vcard-cap">Elevadores em operação</span>
          </button>
          <button class="vcard rv" type="button" aria-label="Reproduzir vídeo: linha de elevadores Machine-Pro">
            <video class="vcard-video" loop playsinline preload="none" poster="/assets/vid-elevador-2-poster.jpg"><source src="/assets/vid-elevador-2.mp4" type="video/mp4"></video>
            <span class="vcard-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
            <span class="vcard-cap">Linha de elevadores</span>
          </button>
          <button class="vcard rv" type="button" aria-label="Reproduzir vídeo: alinhador 3D High-Precision">
            <video class="vcard-video" loop playsinline preload="none" poster="/assets/vid-alinhador-high-precision-poster.jpg"><source src="/assets/vid-alinhador-high-precision.mp4" type="video/mp4"></video>
            <span class="vcard-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
            <span class="vcard-cap">Alinhador 3D High-Precision</span>
          </button>
          <button class="vcard rv" type="button" aria-label="Reproduzir vídeo: alinhadores 3D em ação">
            <video class="vcard-video" loop playsinline preload="none" poster="/assets/vid-alinhador-3d-poster.jpg"><source src="/assets/vid-alinhador-3d.mp4" type="video/mp4"></video>
            <span class="vcard-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
            <span class="vcard-cap">Alinhadores 3D</span>
          </button>
        </div>
        <div class="vcta">
          <span class="cta-attn">
            <a class="btn btn-green btn-lg" data-cta="videos" href="https://wa.me/5547988839176?text=Ol%C3%A1!%20Vi%20os%20v%C3%ADdeos%20e%20quero%20falar%20com%20o%20time%20comercial%20da%20Machine-Pro." target="_blank" rel="noopener">
              <svg class="wa-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.597 20.13c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.489-.917zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
              Falar com time comercial
            </a>
          </span>
        </div>
      </div>
    </section>

    <!-- Diferenciais, slogan oficial "Não tem negócio perdido" ------------- -->
    <section class="sec">
      <div class="wrap">
        <p class="eyebrow rv">Por que a Machine-Pro</p>
        <h2 class="sec-title rv">Não tem negócio perdido.</h2>
        <p class="sec-desc rv">A solução pros seus problemas tá aqui: máquina robusta que não para, preço direto de fábrica e a maior rede de assistência do setor. Você compra, a gente coloca pra rodar e fica do seu lado depois da venda.</p>
        <div class="feat-grid">
          <div class="feat rv"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z"/><path d="M9 12l2 2 4-4"/></svg></div><h3>Tecnologia alemã</h3><p>Engenharia de ponta fabricada no Brasil, com preço de fábrica.</p></div>
          <div class="feat rv"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 13l9-9 9 9M5 11v8h14v-8"/></svg></div><h3>Prazo que ninguém bate</h3><p>Estoque próprio e pronta entrega. Sua máquina chega rápido e bem embalada.</p></div>
          <div class="feat rv"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 7a4 4 0 100 8 4 4 0 000-8zM23 21v-2a4 4 0 00-3-3.87"/></svg></div><h3>77+ técnicos</h3><p>Maior rede de assistência do setor, espalhada pelo Brasil.</p></div>
          <div class="feat rv"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg></div><h3>Pós-venda técnico</h3><p>Suporte que explica e resolve. Técnico de verdade, sempre atrás de resolver o seu problema.</p></div>
          <div class="feat rv"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 12V8H6a2 2 0 010-4h12v4M4 6v12a2 2 0 002 2h14v-4M18 12a2 2 0 000 4h4v-4z"/></svg></div><h3>Melhor negociação</h3><p>Condição e preço direto de fábrica. Sem atravessador.</p></div>
          <div class="feat rv"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9z"/></svg></div><h3>Mais produtividade</h3><p>Reduz tempo por serviço e aumenta quantos carros você atende.</p></div>
          <div class="feat rv"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M9 22l3-2 3 2-1-6H10z"/></svg></div><h3>4+ prêmios</h3><p>Reconhecida pela indústria automotiva pela qualidade.</p></div>
          <div class="feat rv"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2l2.4 7.4H22l-6 4.5 2.3 7.1L12 16.8 5.7 21l2.3-7.1-6-4.5h7.6z"/></svg></div><h3>180+ avaliações 5★</h3><p>Nota máxima no Google de oficinas em todo o país.</p></div>
        </div>
      </div>
    </section>

    <!-- Números ------------------------------------------------------------- -->
    <section class="sec nums">
      <div class="wrap nums-grid">
        <div class="rv"><div class="n">10+</div><div class="l">anos de mercado</div></div>
        <div class="rv"><div class="n">77+</div><div class="l">técnicos no Brasil</div></div>
        <div class="rv"><div class="n">180+</div><div class="l">avaliações 5 estrelas</div></div>
        <div class="rv"><div class="n">Brasil</div><div class="l">inteiro atendido</div></div>
      </div>
    </section>

    <!-- Depoimentos, avaliações reais do Google (texto preservado) -------- -->
    <section class="sec">
      <div class="wrap">
        <p class="eyebrow rv">Avaliações reais no Google</p>
        <h2 class="sec-title rv">O que os clientes falam da gente.</h2>
        <div class="test-grid">
          <figure class="test rv">
            <div class="stars" aria-label="5 estrelas">★★★★★</div>
            <blockquote><p>"Somos da Primus Auto Center de Caxias do Sul e venho manifestar a nossa satisfação com a nossa rampa e alinhador de geometria 3D, adquiridos com o sr. Jonatan. A nossa gratidão pelo excelente atendimento! Recomendamos os amigos da Machine-Pro."</p></blockquote>
            <figcaption class="who"><div class="av" aria-hidden="true">I</div><div><b>Iza Lorenzi</b><span>Primus Auto Center · Caxias do Sul/RS</span></div></figcaption>
          </figure>
          <figure class="test rv">
            <div class="stars" aria-label="5 estrelas">★★★★★</div>
            <blockquote><p>"Quero manifestar a satisfação com o atendimento da vendedora Débora Deluca, super atenciosa, tirando todas as nossas dúvidas. O elevador chegou bem rápido, muito antes do esperado. Recomendo!"</p></blockquote>
            <figcaption class="who"><div class="av" aria-hidden="true">S</div><div><b>Sidineia Marques</b><span>Mano Suspensões · Maravilha/SC</span></div></figcaption>
          </figure>
          <figure class="test rv">
            <div class="stars" aria-label="5 estrelas">★★★★★</div>
            <blockquote><p>"Empresa de confiança e máquinas de qualidade. Comprei uma desmontadora de pneu e fui muito bem atendido pelo Jonatan Oliveira. A máquina chegou em 2 dias e muito bem embalada."</p></blockquote>
            <figcaption class="who"><div class="av" aria-hidden="true">G</div><div><b>Gelson Won Müller</b><span>Cliente Machine-Pro</span></div></figcaption>
          </figure>
          <figure class="test rv">
            <div class="stars" aria-label="5 estrelas">★★★★★</div>
            <blockquote><p>"Equipamentos de altíssima qualidade. Atendimento 100% da vendedora Karine, dúvidas esclarecidas e as cargas chegam bem rápido por aqui. Parabéns, Machine-Pro!"</p></blockquote>
            <figcaption class="who"><div class="av" aria-hidden="true">V</div><div><b>Vinícius Leite</b><span>Cliente Machine-Pro</span></div></figcaption>
          </figure>
          <figure class="test rv">
            <div class="stars" aria-label="5 estrelas">★★★★★</div>
            <blockquote><p>"Nota 10 para o atendimento da vendedora Débora, super atenciosa, faz um excelente trabalho de pós-venda, sem contar a qualidade do produto. Indico a empresa e com certeza iremos comprar novamente."</p></blockquote>
            <figcaption class="who"><div class="av" aria-hidden="true">K</div><div><b>Kassiano Rhangel</b><span>Cliente Machine-Pro</span></div></figcaption>
          </figure>
          <figure class="test rv">
            <div class="stars" aria-label="5 estrelas">★★★★★</div>
            <blockquote><p>"Empresa muito boa, agilidade e confiança. Quem me atendeu foi a vendedora Débora, sempre muito atenciosa. Equipamentos de qualidade, nota 10."</p></blockquote>
            <figcaption class="who"><div class="av" aria-hidden="true">L</div><div><b>Leandro Ribeiro</b><span>Cliente Machine-Pro</span></div></figcaption>
          </figure>
          <figure class="test rv">
            <div class="stars" aria-label="5 estrelas">★★★★★</div>
            <blockquote><p>"Equipamentos top de linha, e a seriedade da empresa foram os fatores fundamentais para a nossa aquisição. Recomendo demais."</p></blockquote>
            <figcaption class="who"><div class="av" aria-hidden="true">G</div><div><b>Gabriel Silva</b><span>SP Auto Center · Belém/PA</span></div></figcaption>
          </figure>
          <figure class="test rv">
            <div class="stars" aria-label="5 estrelas">★★★★★</div>
            <blockquote><p>"Equipamentos de qualidade e atendimento de primeira. Um agradecimento especial ao vendedor Julio, que cuidou de tudo do começo ao fim."</p></blockquote>
            <figcaption class="who"><div class="av" aria-hidden="true">C</div><div><b>Cybelle Silva</b><span>Cliente Machine-Pro</span></div></figcaption>
          </figure>
          <figure class="test rv">
            <div class="stars" aria-label="5 estrelas">★★★★★</div>
            <blockquote><p>"Eu super indico. Agradecimento à vendedora Karine pelo ótimo atendimento, do primeiro contato até a entrega."</p></blockquote>
            <figcaption class="who"><div class="av" aria-hidden="true">A</div><div><b>Alex Hermínio</b><span>Cliente Machine-Pro</span></div></figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- CTA final ----------------------------------------------------------- -->
    <section class="sec">
      <div class="wrap">
        <div class="cta-box rv">
          <h2>Vai equipar a oficina? <span class="hl">Fala com a gente no WhatsApp.</span></h2>
          <p>Manda o modelo que você precisa e recebe valor, prazo e condição de pagamento na hora, direto de fábrica. Sem intermediário, sem enrolação, com pós-venda técnico de verdade depois da compra.</p>
          <span class="cta-attn">
            <a class="btn btn-green btn-lg" data-cta="cta_final" href="https://wa.me/5547988839176?text=Ol%C3%A1!%20Quero%20falar%20com%20um%20especialista%20e%20garantir%20minha%20condi%C3%A7%C3%A3o%20de%20f%C3%A1brica." target="_blank" rel="noopener">
              <svg class="wa-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.597 20.13c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.489-.917zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
              Chamar no WhatsApp agora
            </a>
          </span>
          <p class="online online--center"><span class="live" aria-hidden="true"></span>Atendimento humano online · Seg a Sex, 9h às 17h</p>
        </div>
      </div>
    </section>

    <!-- FAQ, quebra de objeções -------------------------------------------- -->
    <section class="sec sec--alt-top">
      <div class="wrap">
        <p class="eyebrow rv">Tira-dúvidas</p>
        <h2 class="sec-title rv">Perguntas frequentes</h2>
        <div class="faq">
          <details class="qa rv"><summary>Vocês entregam em todo o Brasil?<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary><div class="ans">Sim. Atendemos oficinas e auto centers em todo o território nacional, com frete e embalagem reforçada. Vários clientes recebem a máquina em poucos dias.</div></details>
          <details class="qa rv"><summary>Qual a capacidade dos elevadores?<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary><div class="ans">Temos linha que vai de 2.500 kg para veículos leves até elevadores da linha Truck Service para trabalho pesado. Fale com o especialista que indicamos o modelo certo pra sua operação.</div></details>
          <details class="qa rv"><summary>O alinhador 3D é difícil de operar?<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary><div class="ans">Não. As câmeras 3D capturam as quatro rodas em tempo real e o software é intuitivo. Fornecemos treinamento e suporte técnico, seu time aprende rápido e o serviço fica padronizado, com laudo impresso pro cliente.</div></details>
          <details class="qa rv"><summary>Tem garantia e assistência técnica?<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary><div class="ans">Sim. Garantia de fábrica e uma rede com mais de 77 assistentes técnicos pelo Brasil. Pós-venda de verdade: a gente não some depois da compra.</div></details>
          <details class="qa rv"><summary>Como funciona o orçamento?<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary><div class="ans">Simples: você chama no WhatsApp, diz qual equipamento precisa e recebe modelos, valores, prazo de entrega e condição de pagamento direto com um especialista.</div></details>
        </div>
      </div>
    </section>

  </main>

  <!-- Footer, NAP + CNPJ --------------------------------------------------- -->
  <footer>
    <div class="wrap">
      <div class="foot-grid">
        <div>
          <div class="logo foot-logo"><img src="/assets/logo.png" alt="Machine-Pro Equipamentos Automotivos" width="220" height="38"></div>
          <p>Equipamentos automotivos com tecnologia alemã, fabricados no Brasil. Elevadores, alinhadores 3D e linha completa para oficinas e auto centers.</p>
          <p class="foot-cnpj">CNPJ 36.291.675/0001-84</p>
        </div>
        <div>
          <h4>Contato</h4>
          <a href="https://wa.me/5547988839176" data-cta="footer" target="_blank" rel="noopener">WhatsApp: (47) 98883-9176</a>
          <a href="tel:+554731800081">Telefone: (47) 3180-0081</a>
          <p>Seg a Sex · 9h às 17h</p>
        </div>
        <div>
          <h4>Endereço</h4>
          <p>Rod. SC-350, 7815 · Barra Seca</p>
          <p>Laurentino/SC · CEP 89.170-000</p>
          <a href="#produtos">Ver equipamentos</a>
        </div>
      </div>
      <div class="foot-bottom">
        <span>© 2026 Machine-Pro Equipamentos Automotivos. Todos os direitos reservados.</span>
        <span class="slogan">Não tem negócio perdido.</span>
      </div>
    </div>
  </footer>

  <!-- WhatsApp flutuante (desktop), com balão e contador de mensagem ------- -->
  <a class="wa-float" data-cta="float" href="https://wa.me/5547988839176?text=Ol%C3%A1!%20Quero%20um%20or%C3%A7amento%20de%20equipamento%20automotivo." target="_blank" rel="noopener" aria-label="Falar no WhatsApp">
    <span class="wa-label">Fale agora, respondemos na hora</span>
    <span class="wa-badge" aria-hidden="true">1</span>
    <svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zM6.597 20.13c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.489-.917zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
  </a>
`;
