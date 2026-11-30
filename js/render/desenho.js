// ===== Desenho na tela =====
// desenhar() chama uma função por parte da tela, na ordem em que as coisas aparecem (de trás para a frente).

// Nome do viewer em cima da bola (só na tela de espera)
function etiqueta(texto, x, y) {
  ctx.font = '12px sans-serif';
  const w = ctx.measureText(texto).width + 10;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
  ctx.fillRect(x - w / 2, y - 26, w, 16);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.fillText(texto, x, y - 14);
  ctx.textAlign = 'left';
}

// Nome do viewer embaixo da bola (no modo intervalo, o que aparece no OBS)
function etiquetaAbaixo(texto, x, y) {
  ctx.font = '14px sans-serif';
  const w = ctx.measureText(texto).width + 8;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
  ctx.fillRect(x - w / 2, y + 2, w, 18);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.fillText(texto, x, y + 16);
  ctx.textAlign = 'left';
}

// Linha em zigue-zague (raio elétrico) de (x1, y1) até (x2, y2); muda a cada quadro
function linhaEletrica(x1, y1, x2, y2, tremor) {
  const passos = 6;
  const nx = -(y2 - y1);
  const ny = x2 - x1;
  const len = Math.hypot(nx, ny) || 1;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  for (let i = 1; i < passos; i++) {
    const t = i / passos;
    const d = (Math.random() * 2 - 1) * tremor;
    ctx.lineTo(x1 + (x2 - x1) * t + nx / len * d, y1 + (y2 - y1) * t + ny / len * d);
  }
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

// Círculo tremido (contorno elétrico) em volta de (x, y)
function circuloEletrico(x, y, raio, tremor) {
  const pontos = 18;
  ctx.beginPath();
  for (let i = 0; i <= pontos; i++) {
    const a = (i / pontos) * Math.PI * 2;
    const r = raio + (Math.random() * 2 - 1) * tremor;
    if (i === 0) ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    else ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  ctx.stroke();
}

// Barrinha de volume embaixo do botão Som
function desenharBarraVolume() {
  const b = BARRA_VOL;
  const t = trilhoVolume();
  const meio = b.y + b.h / 2;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
  ctx.fillRect(b.x, b.y, b.w, b.h);

  // trilho cinza e parte preenchida
  ctx.lineCap = 'round';
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#555';
  ctx.beginPath();
  ctx.moveTo(t.x0, meio);
  ctx.lineTo(t.x1, meio);
  ctx.stroke();
  const xBolinha = t.x0 + (t.x1 - t.x0) * volumeMusica;
  ctx.strokeStyle = '#facc15';
  ctx.beginPath();
  ctx.moveTo(t.x0, meio);
  ctx.lineTo(xBolinha, meio);
  ctx.stroke();

  // bolinha
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(xBolinha, meio, 6, 0, Math.PI * 2);
  ctx.fill();

  // porcentagem
  ctx.fillStyle = '#ffffff';
  ctx.font = '12px sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(Math.round(volumeMusica * 100) + '%', b.x + b.w - 4, meio + 4);
  ctx.textAlign = 'left';
}

// Tijolo chefão: dourado e brilhando, com a vida que falta escrita no meio
function desenharChefao(t, agora) {
  const max = t.vidaMax || CHEFAO_VIDA;
  const sprite = t.vida > max * 2 / 3 ? 'tijolo' : t.vida > max / 3 ? 'tijolo3' : 'tijolo4';
  ctx.shadowColor = '#facc15';
  ctx.shadowBlur = 14 + Math.sin(agora / 150) * 6;
  const img = tijoloColorido(sprite, t.cor);
  if (img) ctx.drawImage(img, t.x, t.y, t.w, t.h);
  ctx.shadowBlur = 0;
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.lineWidth = 4;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#000';
  ctx.strokeText(t.vida, t.x + t.w / 2, t.y + t.h / 2 + 7);
  ctx.fillStyle = '#fff';
  ctx.fillText(t.vida, t.x + t.w / 2, t.y + t.h / 2 + 7);
  ctx.textAlign = 'left';
}

// Fase 6: meteoro redondo e irregular, girando devagar (só visual). As trincas aparecem conforme perde vida.
function desenharMeteoro(t, agora) {
  ctx.save();
  ctx.translate(t.cx, t.cy);
  ctx.rotate(t.giro + agora / 9000);
  const img = imagemDoMeteoro(t); // PNG de assets/imagens/espaco/ (ver espaco.js)
  if (img.complete && img.naturalWidth > 0) {
    const lado = t.r / METEORO_IMAGEM_RAIO; // o meteoro da imagem fica do tamanho do meteoro do jogo
    ctx.drawImage(img, -lado / 2, -lado / 2, lado, lado);
  } else {
    desenharMeteoroPorCodigo(t);
  }
  desenharTrincas(t);
  ctx.restore();
}

// Meteoro desenhado pelo código (enquanto a imagem não carrega ou se ela faltar)
function desenharMeteoroPorCodigo(t) {
  ctx.beginPath();
  t.forma.forEach((f, i) => {
    const a = (i / t.forma.length) * Math.PI * 2;
    const x = Math.cos(a) * t.r * f;
    const y = Math.sin(a) * t.r * f;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = t.cor;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.5)';
  ctx.stroke();
  ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
  for (const c of t.crateras) {
    ctx.beginPath();
    ctx.arc(Math.cos(c.a) * t.r * c.d, Math.sin(c.a) * t.r * c.d, t.r * c.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Trincas: aparecem conforme o meteoro grande perde vida (desenhadas por cima da imagem)
function desenharTrincas(t) {
  const trincas = Math.min(t.trincas.length, t.vidaMax - t.vida);
  ctx.strokeStyle = 'rgba(20, 10, 0, 0.8)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < trincas; i++) {
    const a = t.trincas[i];
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * t.r * 0.25, Math.sin(a) * t.r * 0.25);
    ctx.lineTo(Math.cos(a + 0.4) * t.r * 0.7, Math.sin(a + 0.4) * t.r * 0.7);
    ctx.stroke();
  }
}

// Fase 6: a entrada (escura, com espiral) e a saída (clara). Aparecem e somem aos poucos.
function desenharBuraco(agora) {
  if (!buraco || !buraco.entrada) return;
  const f = buraco.fase;
  const alfa = f === 'aparecendo' ? buraco.t / BURACO_SURGE : f === 'sumindo' ? 1 - buraco.t / BURACO_SOME : 1;
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alfa));
  const e = buraco.entrada;
  const grad = ctx.createRadialGradient(e.x, e.y, 2, e.x, e.y, BURACO_R * 1.8);
  grad.addColorStop(0, '#000');
  grad.addColorStop(0.6, 'rgba(40, 10, 70, 0.9)');
  grad.addColorStop(1, 'rgba(90, 40, 160, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(e.x, e.y, BURACO_R * 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(196, 181, 253, 0.8)';
  ctx.lineWidth = 2;
  for (let k = 0; k < 3; k++) {
    const a0 = agora / 300 + k * Math.PI * 2 / 3;
    ctx.beginPath();
    ctx.arc(e.x, e.y, BURACO_R * 0.9, a0, a0 + 1.2);
    ctx.stroke();
  }
  const s = buraco.saida;
  const brilho = ctx.createRadialGradient(s.x, s.y, 2, s.x, s.y, BURACO_R * 1.8);
  brilho.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  brilho.addColorStop(0.5, 'rgba(34, 211, 238, 0.6)');
  brilho.addColorStop(1, 'rgba(34, 211, 238, 0)');
  ctx.fillStyle = brilho;
  ctx.beginPath();
  ctx.arc(s.x, s.y, BURACO_R * (1.8 + 0.08 * Math.sin(agora / 200)), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// ----- Partes da tela (desenhar chama todas, na ordem) -----

// Fundo da fase, escurecido para as coisas se destacarem
function desenharFundo(agora) {
  ctx.clearRect(0, 0, W, H);
  const fundo = imgs['fundo' + faseIndex];
  if (fundo) ctx.drawImage(fundo, 0, 0, W, H);
  ctx.fillStyle = `rgba(0, 0, 0, ${FASES[faseIndex].escurecer ?? 0.35})`;
  ctx.fillRect(0, 0, W, H);
  if (faseNatal()) desenharNeve(agora); // Natal: neve caindo atrás dos tijolos
  if (espacoAtiva()) desenharBuraco(agora); // Fase 6: o buraco fica embaixo dos meteoros
}

// Tijolos, sacos do Natal, chefão e meteoros
function desenharTijolos(agora) {
  // meteoros que estão chegando passam por trás dos que já estão parados (desenhados primeiro)
  for (const t of tijolos) if (t.circ && t.entrando && t.vivo) desenharMeteoro(t, agora);
  for (const t of tijolos) {
    if (!t.vivo) continue;
    if (t.dragao) { desenharSegmentoDragao(t, agora); continue; } // Ano Novo
    if (t.tipo) { desenharTijoloAnoNovo(t, agora); continue; }   // Ano Novo: lanterna, envelope, fogos
    if (t.circ) { if (!t.entrando) desenharMeteoro(t, agora); continue; }
    if (t.saco) { desenharSaco(t, agora); continue; }
    if (t.chefao) { desenharChefao(t, agora); continue; }
    const img = tijoloColorido(SPRITE_TIJOLO[t.vida] || 'tijolo', t.cor);
    if (!img) continue;
    // esteira: tijolo novo entrando pela borda aparece aos poucos
    if (t.surgiu && agora - t.surgiu < ESTEIRA_SURGE) ctx.globalAlpha = Math.max(0, (agora - t.surgiu) / ESTEIRA_SURGE);
    ctx.drawImage(img, t.x, t.y, t.w, t.h);
    // esteira: o pedaço que passou da borda direita aparece na esquerda
    if (t.x + t.w > W) ctx.drawImage(img, t.x - W, t.y, t.w, t.h);
    if (faseNatal()) desenharFitaPresente(t, t.x); // Natal: o tijolo vira presente
    ctx.globalAlpha = 1;
  }
}

// Paredes da fase (retas ou inclinadas)
function desenharParedes() {
  for (const p of paredesAtuais) {
    if (p.x1 !== undefined) {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = p.espessura;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.x1, p.y1);
      ctx.lineTo(p.x2, p.y2);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(p.x, p.y, p.w, p.h);
    }
  }
}

// Modo intervalo: chão-parede no lugar da raquete (embaixo dele fica escuro)
function desenharChao() {
  if (!modoIntervalo || estado === 'menu') return;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.fillRect(0, PISO_Y, W, H - PISO_Y);
  // com skin, a barra onde as bolas quicam vira a skin; sem skin, a cor escolhida no menu
  const skin = skinRaquete && imgs['skin_' + skinRaquete];
  if (skin) {
    desenharBarraSkin(skin, PISO_Y);
    return;
  }
  // cor escura ganha uma linha clara em cima
  ctx.fillStyle = corRaquete;
  ctx.fillRect(0, PISO_Y, W, 6);
  if (corEscura(corRaquete)) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.fillRect(0, PISO_Y, W, 1.5);
  }
}

// Barra do modo intervalo com a skin, no mesmo tamanho da raquete (sem esticar nada).
// As pontas (com os enfeites de cada lado) e o desenho do centro (coroa, flor, sol) ficam fixos;
// o espaço entre eles é preenchido repetindo um pedaço liso da skin, um normal e um espelhado
// (assim as emendas se encaixam). A barra é montada uma vez por imagem e guardada.
const barrasSkin = new WeakMap();
function desenharBarraSkin(img, y) {
  let barra = barrasSkin.get(img);
  if (!barra) { barra = montarBarraSkin(img); barrasSkin.set(img, barra); }
  ctx.drawImage(barra, 0, y, W, PADDLE_H);
}

function montarBarraSkin(img) {
  const iw = img.width, ih = img.height;
  const escala = ih / PADDLE_H;                        // monta na resolução da imagem (fica nítido)
  const bw = Math.round(W * escala);
  const cv = document.createElement('canvas');
  cv.width = bw;
  cv.height = ih;
  const c = cv.getContext('2d');
  const ponta = Math.round(iw * 0.33);                 // ponta de cada lado, com o enfeite
  const cIni = Math.round(iw * 0.4), cFim = iw - cIni; // desenho do centro
  const tIni = ponta, tFim = cIni;                     // pedaço que se repete (entre a ponta e o centro)
  const centroX = Math.round((bw - (cFim - cIni)) / 2);
  c.drawImage(img, 0, 0, ponta, ih, 0, 0, ponta, ih);
  c.drawImage(img, iw - ponta, 0, ponta, ih, bw - ponta, 0, ponta, ih);
  c.drawImage(img, cIni, 0, cFim - cIni, ih, centroX, 0, cFim - cIni, ih);
  // preenche da ponta esquerda até o centro e do centro até a ponta direita
  repetirPedaco(c, img, tIni, tFim, ponta, centroX, false);
  repetirPedaco(c, img, tIni, tFim, centroX + (cFim - cIni), bw - ponta, true);
  return cv;
}

// Repete o pedaço [sIni, sFim) da imagem entre x0 e x1, alternando normal e espelhado.
// Do lado direito começa encostado na ponta direita, vai para a esquerda e fica espelhado:
// as skins não são iguais dos dois lados (brilho, desenho), e assim os dois lados da barra ficam iguais.
function repetirPedaco(c, img, sIni, sFim, x0, x1, daDireita) {
  const tw = sFim - sIni, ih = img.height;
  c.save();
  c.beginPath();
  c.rect(x0, 0, x1 - x0, ih);
  c.clip();
  for (let k = 0; k * tw < x1 - x0; k++) {
    const x = daDireita ? x1 - (k + 1) * tw : x0 + k * tw;
    const espelhado = (k % 2 === 1) !== daDireita;
    if (!espelhado) c.drawImage(img, sIni, 0, tw, ih, x, 0, tw, ih);
    else {
      c.save();
      c.translate(x + tw, 0);
      c.scale(-1, 1);
      c.drawImage(img, sIni, 0, tw, ih, 0, 0, tw, ih);
      c.restore();
    }
  }
  c.restore();
}

// Raquete do streamer (brilha quando ele ganha ponto; no modo intervalo não tem)
function desenharRaquete(agora) {
  if (!imgs.paddle || modoIntervalo) return;
  if (agora < paddleBrilhoAte) {
    ctx.shadowColor = '#facc15';
    ctx.shadowBlur = 30;
  }
  if (faseNatal()) desenharBengala(paddleX - PADDLE_W / 2, PADDLE_Y); // Natal: a raquete vira bengala doce
  else if (espacoAtiva()) desenharDisco(paddleX - PADDLE_W / 2, agora); // Fase 6: disco voador (espaco.js)
  else if (desenhoDaSkin() === 'bengala') desenharBengala(paddleX - PADDLE_W / 2, PADDLE_Y); // skin Bengala Doce: a bengala com a curva
  else if (desenhoDaSkin() === 'disco') desenharDisco(paddleX - PADDLE_W / 2, agora); // skin Disco Voador em qualquer fase
  else ctx.drawImage(skinRaquete && imgs['skin_' + skinRaquete] || raqueteColorida(corRaquete),
    paddleX - PADDLE_W / 2, PADDLE_Y, PADDLE_W, PADDLE_H);
  ctx.shadowBlur = 0;
}

// Campos do !gravity: círculo azul que pulsa e encolhe até a explosão
function desenharCamposGravidade(agora) {
  for (const c of camposGrav) {
    const f = Math.min(1, (agora - c.inicio) / GRAV_TEMPO); // 0 → 1
    const r = GRAV_RAIO * (1 - 0.35 * f) + Math.sin(agora / 80) * 2;
    const brilho = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, r);
    brilho.addColorStop(0, 'rgba(59, 130, 246, 0.45)');
    brilho.addColorStop(1, 'rgba(59, 130, 246, 0.05)');
    ctx.fillStyle = brilho;
    ctx.beginPath();
    ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#60a5fa';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.lineDashOffset = -agora / 30; // tracejado girando
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

// Cópias do multibola: mais transparentes, piscando nos 2 últimos segundos
function desenharCopias(agora) {
  for (const c of copias) {
    const falta = c.ate - agora;
    ctx.globalAlpha = falta < 2000 && Math.floor(agora / 150) % 2 ? 0.3 : 0.65;
    ctx.drawImage(bolaColorida(c.cor), c.x - TAM_BOLA / 2, c.y - TAM_BOLA / 2, TAM_BOLA, TAM_BOLA);
    ctx.globalAlpha = 1;
  }
}

// Bolas dos viewers e o que cada uma mostra (poderes prontos, efeitos)
function desenharBolas(agora) {
  for (const b of viewers) {
    if (b.estado === 'caiu') continue;
    // bola que acabou de usar !bomb brilha em vermelho
    if (agora < b.brilhoBombaAte) {
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 18;
    }
    if (b.fantasma) ctx.globalAlpha = 0.4; // atordoada na frente do dragão: passa por dentro dele
    ctx.drawImage(bolaColorida(b.cor), b.x - TAM_BOLA / 2, b.y - TAM_BOLA / 2, TAM_BOLA, TAM_BOLA);
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    // !shock: bola eletrizada (aura amarela tremendo no raio do choque)
    if (agora < b.choqueAte) {
      ctx.shadowColor = '#facc15';
      ctx.shadowBlur = 14;
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.9)';
      ctx.lineWidth = 2;
      circuloEletrico(b.x, b.y, TAM_BOLA / 2 + 4, 3);
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.35)';
      ctx.lineWidth = 1;
      circuloEletrico(b.x, b.y, CHOQUE_RAIO, 2);
      ctx.shadowBlur = 0;
    }
    // atordoada: faíscas amarelas piscando em volta
    if (agora < b.atordoadaAte && Math.random() < 0.7) {
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.5;
      circuloEletrico(b.x, b.y, TAM_BOLA / 2 + 2, 3);
    }
    // o que o viewer pode usar (só durante a partida): ⚡ = !speed pronto, 💣N = bombas, 🌀 = !gravity, 🔋 = !shock
    if (estado === 'jogando') {
      const speedPronto = b.carga >= batidasPara(CARGA_SPEED) && agora >= b.velExtraAte;
      const marcas = (speedPronto ? '⚡' : '') + (b.bombas > 0 ? '💣' + b.bombas : '') +
                     (b.gravidade ? '🌀' : '') + (b.choque ? '🔋' : '');
      if (marcas) {
        // grande e com fundo escuro: em live 720p a tela encolhe e o símbolo pequeno some no fundo da fase
        ctx.font = 'bold 17px sans-serif';
        ctx.textAlign = 'center';
        const w = ctx.measureText(marcas).width + 8;
        const y = b.y - TAM_BOLA / 2 - 4; // base do texto, logo acima da bola
        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.fillRect(b.x - w / 2, y - 17, w, 21);
        ctx.fillStyle = '#facc15';
        ctx.fillText(marcas, b.x, y);
        ctx.textAlign = 'left';
      }
    }
    // modo intervalo (link do OBS): nome de cada viewer embaixo da bola, o streamer incluído
    // ciclo: aparece por 15 s (some aos poucos nos últimos 2), fica escondido 15 s e volta
    if (modoIntervalo && estado === 'jogando') {
      if (!b.nomeDesde) b.nomeDesde = agora; // começa no primeiro quadro da partida em que o nome aparece
      const fase = (agora - b.nomeDesde) % (NOME_MOSTRA + NOME_ESCONDIDO);
      if (fase < NOME_MOSTRA) {
        const sumindo = fase > NOME_MOSTRA - NOME_SUMIR;
        ctx.globalAlpha = sumindo ? (NOME_MOSTRA - fase) / NOME_SUMIR : 1;
        etiquetaAbaixo(b.nome, b.x, b.y + TAM_BOLA / 2);
        ctx.globalAlpha = 1;
      }
    }
  }
}

// Raios do !shock ligando a bola eletrizada às que ela atordoou
function desenharRaiosChoque() {
  for (const r of raiosChoque) {
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2;
    ctx.shadowColor = '#facc15';
    ctx.shadowBlur = 10;
    linhaEletrica(r.de.x, r.de.y, r.para.x, r.para.y, 5);
    ctx.shadowBlur = 0;
  }
}

// "Fulano usou !bomb": fica 2 s em cima da bola e some (por cima das outras bolas)
function desenharAvisos(agora) {
  for (const b of viewers) {
    if (agora >= b.avisoAte || b.estado === 'caiu') continue;
    const y = b.y - 36; // acima dos símbolos de poder
    ctx.globalAlpha = Math.min(1, (b.avisoAte - agora) / AVISO_SOME);
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#000';
    const textoAviso = tGuardado(b.aviso);
    ctx.strokeText(textoAviso, b.x, y);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(textoAviso, b.x, y);
    ctx.textAlign = 'left';
    ctx.globalAlpha = 1;
  }
}

// Itens caindo (a raquete pega): amarelo com "+" = pontos do streamer; bomba preta brilhando = tira ponto;
// azul com "×2" = multibola; laranja com raio = velocidade
function desenharItens() {
  for (const it of itensCaindo) {
    if (it.tipo === 'menos') { desenharBombaItem(it.x, it.y); continue; }
    if (it.tipo === 'velocidade') { desenharVelocidadeItem(it.x, it.y); continue; }
    const multi = it.tipo === 'multibola';
    ctx.fillStyle = multi ? '#22d3ee' : '#facc15';
    ctx.beginPath();
    ctx.arc(it.x, it.y, ITEM_DESENHO / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.55)'; // contorno: separa o item do fundo da fase
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#000';
    ctx.font = multi ? 'bold 15px sans-serif' : 'bold 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(multi ? '×2' : '+', it.x, it.y + (multi ? 5 : 8));
    ctx.textAlign = 'left';
  }
}

// Item velocidade: bolinha laranja com um raio escuro
function desenharVelocidadeItem(x, y) {
  const r = ITEM_DESENHO / 2;
  const s = ITEM_DESENHO / 16; // o raio foi desenhado para uma bolinha de 16 px
  ctx.fillStyle = '#f97316';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#1c1917';
  ctx.beginPath();
  ctx.moveTo(x + 1.5 * s, y - 6 * s);
  ctx.lineTo(x - 3.5 * s, y + 1 * s);
  ctx.lineTo(x - 0.2 * s, y + 1 * s);
  ctx.lineTo(x - 1.5 * s, y + 6 * s);
  ctx.lineTo(x + 3.5 * s, y - 1 * s);
  ctx.lineTo(x + 0.2 * s, y - 1 * s);
  ctx.closePath();
  ctx.fill();
}

// Item que tira ponto: bomba preta com pavio e faísca laranja, com brilho pulsando
function desenharBombaItem(x, y) {
  const r = ITEM_DESENHO / 2;
  const pulso = 0.5 + 0.5 * Math.sin(performance.now() / 120);
  ctx.save();
  ctx.shadowColor = '#f97316';
  ctx.shadowBlur = 8 + 10 * pulso;
  ctx.fillStyle = '#1f2937';
  ctx.beginPath();
  ctx.arc(x, y + 1, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  // brilho na bomba
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath();
  ctx.arc(x - r * 0.35, y - r * 0.2, r * 0.22, 0, Math.PI * 2);
  ctx.fill();
  // pavio
  ctx.strokeStyle = '#d6d3d1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + r * 0.4, y - r * 0.7);
  ctx.quadraticCurveTo(x + r * 0.9, y - r * 1.4, x + r * 1.1, y - r * 1.1);
  ctx.stroke();
  // faísca na ponta do pavio
  ctx.shadowColor = '#facc15';
  ctx.shadowBlur = 6 + 8 * pulso;
  ctx.fillStyle = pulso > 0.5 ? '#facc15' : '#f97316';
  ctx.beginPath();
  ctx.arc(x + r * 1.1, y - r * 1.1, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Explosões (anel que some): laranja do !bomb, azul do !gravity
function desenharExplosoes(agora) {
  for (const e of explosoes) {
    const f = Math.min(1, (agora - e.inicio) / (e.tempo || BOMBA_TEMPO));
    ctx.globalAlpha = 1 - f;
    ctx.strokeStyle = e.cor || '#f97316';
    ctx.lineWidth = 3;
    ctx.beginPath();
    // !bomb: o anel para exatamente no alcance da explosão, para o chat ver até onde pegou
    ctx.arc(e.x, e.y, e.raio ? e.raio * (0.5 + f) : BOMBA_RAIO * (0.5 + 0.5 * f), 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

// Partes só do Natal: rena voando, presentinhos do saco e os "+1"
function desenharExtrasNatal(agora) {
  if (!faseNatal()) return;
  desenharRena(agora);
  desenharPresentinhos(agora);
}

// Nomes nas bolas (só antes do Pronto) e o botão Pronto (no modo intervalo a partida começa sozinha)
function desenharLobby(agora) {
  if (estado === 'lobby') {
    for (const b of viewers) etiqueta(b.nome, b.x, b.y);
  }
  if (estado === 'lobby' && !modoIntervalo) {
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(BOTAO_PRONTO.x, BOTAO_PRONTO.y, BOTAO_PRONTO.w, BOTAO_PRONTO.h);
    ctx.fillStyle = '#000';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(t('jogo.pronto'), BOTAO_PRONTO.x + BOTAO_PRONTO.w / 2, BOTAO_PRONTO.y + 23);
    ctx.textAlign = 'left';
  }
}

// Textos de estado: contagem do lobby, tijolos/meteoros e vagas durante a partida, avisos
function desenharTextos(agora) {
  ctx.fillStyle = '#ffffff';
  ctx.font = '16px sans-serif';
  if (estado === 'lobby' && modoIntervalo) {
    const jogadores = viewers.filter(b => !b.streamer).length;
    const falta = Math.max(0, Math.ceil((comecaEm - agora) / 1000));
    ctx.fillText(t('jogo.lobbyIntervalo', { n: jogadores, max: maxViewers }), 20, 30);
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 5;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#000';
    const txt = t('jogo.comecaEm', { fase: nomeFase(FASES[faseIndex]), s: falta });
    ctx.strokeText(txt, W / 2, PISO_Y - 170);
    ctx.fillText(txt, W / 2, PISO_Y - 170);
    ctx.textAlign = 'left';
    ctx.font = '16px sans-serif';
  } else if (estado === 'lobby') {
    ctx.fillText(t('jogo.aguardando', { n: viewers.length, max: maxViewers }), 20, 30);
    if (agora < avisoAte) {
      ctx.fillStyle = '#facc15';
      ctx.fillText(tGuardado(aviso), 20, 56);
    }
  }
  if (estado === 'jogando') {
    const noAr = viewers.filter(b => b.estado === 'jogando').length;
    const extra = streamerPontua ? '   ' + t('jogo.pontoStreamer', { n: streamerPts }) : '';
    // na chuva e na esteira, conta os que ainda vão aparecer (e o chefão, até ele cair)
    const chefaoFalta = faseTemChefao() && !chefaoCaiu ? 1 : 0;
    const fase = modoIntervalo ? `${nomeFase(FASES[faseIndex])}   ` : '';
    const contador = t(espacoAtiva() ? 'jogo.contaMeteoros' : 'jogo.contaTijolos', { n: tijolosVivos + chuvaRestante + chefaoFalta }); // fase 6: conta meteoros
    ctx.fillText(`${fase}${contador}${extra}`, 20, 30);
    ctx.textAlign = 'right';
    // no intervalo as bolas nunca caem: mostra as vagas, porque dá para entrar no meio da fase
    const vagas = t('jogo.jogadores', { n: viewers.filter(b => !b.streamer).length, max: maxViewers });
    ctx.fillText(modoIntervalo ? vagas : t('jogo.bolasNoAr', { n: noAr, max: viewers.length }), W - 20, 30);
    ctx.textAlign = 'left';
    // "Tijolo chefão!", "Multibola!": grande no meio da tela, some aos poucos
    if (agora < anuncioAte) {
      ctx.globalAlpha = Math.min(1, (anuncioAte - agora) / 500);
      ctx.font = 'bold 34px sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 5;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#000';
      const textoAnuncio = anuncio ? t(anuncio.chave, anuncio.valores) : '';
      ctx.strokeText(textoAnuncio, W / 2, H / 2 + 40);
      ctx.fillStyle = '#facc15';
      ctx.fillText(textoAnuncio, W / 2, H / 2 + 40);
      ctx.textAlign = 'left';
      ctx.globalAlpha = 1;
    }
  }
  // chat caiu: avisa na tela (o status do menu fica escondido durante a partida)
  if (chatReconectando && estado !== 'menu') {
    ctx.fillStyle = '#f97316';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(t('jogo.chatCaiu'), W / 2, 62);
    ctx.textAlign = 'left';
  }
}

// Botão de som (topo direito, ao lado das bolas) e a barra de volume quando o mouse passa por cima
function desenharBotaoSom() {
  if (estado === 'menu') return;
  const m = BOTAO_SOM;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
  ctx.fillRect(m.x, m.y, m.w, m.h);
  ctx.fillStyle = '#ffffff';
  ctx.font = '14px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(somLigado ? t('jogo.somLigado') : t('jogo.somMudo'), m.x + m.w / 2, m.y + 19);
  ctx.textAlign = 'left';
  // barra de volume (aparece com o mouse em cima ou arrastando)
  if (mostrarVolume || arrastandoVolume) desenharBarraVolume();
}

// Contagem regressiva antes da partida
function desenharContagem() {
  if (estado !== 'contagem') return;
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 64px sans-serif';
  ctx.textAlign = 'center';
  const textoContagem = contagemTexto === 'titulo' ? (modoIntervalo ? nomeFase(FASES[faseIndex]) : t('jogo.iniciando'))
    : contagemTexto === 'valendo' ? t('jogo.valendo') : contagemTexto;
  ctx.fillText(textoContagem, W / 2, H / 2);
  ctx.textAlign = 'left';
}

// Desenho de um quadro completo: uma função por parte da tela, de trás para a frente
function desenhar(agora) {
  desenharFundo(agora);
  desenharTijolos(agora);
  desenharParedes();
  desenharChao();
  desenharRaquete(agora);
  desenharCamposGravidade(agora);
  desenharCopias(agora);
  desenharBolas(agora);
  desenharExtrasNatal(agora);
  desenharExtrasAnoNovo(agora);
  desenharRaiosChoque();
  desenharAvisos(agora);
  desenharItens();
  desenharExplosoes(agora);
  desenharLobby(agora);
  desenharTextos(agora);
  desenharBotaoSom();
  desenharContagem();
  if (estado === 'pausa') desenharRankingPausa(agora);
}

// Selo de fundador no canto de cima, à direita, de uma caixa desenhada na tela
// (o mesmo das telas do menu, que usam o CSS de body.fundador)
function desenharSeloFundador(direita, topo) {
  const selo = seloFundadorAtual();
  if (!document.body.classList.contains('fundador') || !selo) return;
  ctx.save();
  ctx.translate(direita + 18, topo + 18); // centro do selo: 88 px, 26 px para fora da caixa
  ctx.rotate(12 * Math.PI / 180);
  ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 4;
  ctx.drawImage(selo, -44, -44, 88, 88);
  ctx.restore();
}

// Modo intervalo: ranking entre as fases (top 10, pontos de todas as fases) com a contagem em cima.
// Cabe dentro da tela do jogo.
function desenharRankingPausa(agora) {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
  ctx.fillRect(0, 0, W, H);

  const lista = montarLinhas().slice(0, 10); // mesma ordem do ranking
  const cx = W / 2;
  const caixaW = 560;
  const linhaH = 38;
  // um texto por ausente (até 4 linhas; o resto vira "e mais N")
  const linhasAusentes = ausentesFase.length ? Math.min(ausentesFase.length, 4) + (ausentesFase.length > 4 ? 1 : 0) : 0;
  const alturaAusentes = linhasAusentes ? 30 + linhasAusentes * 22 : 0;
  const caixaH = 150 + Math.max(1, lista.length) * linhaH + alturaAusentes;
  const x = cx - caixaW / 2;
  const y = Math.max(10, (H - caixaH) / 2);

  ctx.fillStyle = 'rgba(28, 28, 34, 0.95)';
  ctx.fillRect(x, y, caixaW, caixaH);
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, caixaW, caixaH);
  desenharSeloFundador(x + caixaW, y);

  // contagem para a próxima fase (em cima do ranking)
  const falta = Math.max(0, Math.ceil((pausaAte - agora) / 1000));
  const proxima = nomeFase(FASES[proximaFaseLiberada(faseIndex)]); // a mesma conta da troca de fase (pula as escondidas)
  ctx.textAlign = 'center';
  ctx.fillStyle = '#22d3ee';
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText(t('jogo.proximaEm', { fase: proxima, s: falta }), cx, y + 34);
  // barrinha do tempo
  const f = Math.max(0, Math.min(1, (pausaAte - agora) / PAUSA_RANKING));
  ctx.fillStyle = '#3a3a44';
  ctx.fillRect(x + 40, y + 46, caixaW - 80, 6);
  ctx.fillStyle = '#22d3ee';
  ctx.fillRect(x + 40, y + 46, (caixaW - 80) * f, 6);

  ctx.fillStyle = '#ffffff';
  const tituloFase = t('jogo.faseConcluida', { fase: nomeFase(FASES[faseIndex]) });
  let tituloPx = 24;
  ctx.font = `bold ${tituloPx}px sans-serif`;
  while (tituloPx > 16 && ctx.measureText(tituloFase).width > caixaW - 40) {
    tituloPx -= 1;
    ctx.font = `bold ${tituloPx}px sans-serif`;
  }
  ctx.fillText(tituloFase, cx, y + 88);

  // top 10: 1º ouro, 2º prata, 3º bronze
  const CORES_PODIO = ['#facc15', '#e2e8f0', '#f59e0b'];
  ctx.font = '20px sans-serif';
  if (lista.length === 0) {
    ctx.fillStyle = '#aaa';
    ctx.fillText(t('jogo.ninguemEntrou'), cx, y + 130);
  }
  lista.forEach((b, i) => {
    const ly = y + 128 + i * linhaH;
    if (i < 3) {
      ctx.fillStyle = 'rgba(250, 204, 21, 0.08)';
      ctx.fillRect(x + 20, ly - 26, caixaW - 40, linhaH - 4);
    }
    ctx.fillStyle = i < 3 ? CORES_PODIO[i] : '#ffffff';
    ctx.font = i < 3 ? 'bold 20px sans-serif' : '20px sans-serif';
    ctx.textAlign = 'left';
    const marca = i < 3 && b.pontos > 0 ? MEDALHAS[i] : ordinal(i + 1);
    let nome = b.nome;
    while (ctx.measureText(`${marca}  ${nome}`).width > caixaW - 160 && nome.length > 3) nome = nome.slice(0, -2);
    if (nome !== b.nome) nome += '…';
    ctx.fillText(`${marca}  ${nome}`, x + 36, ly);
    ctx.textAlign = 'right';
    ctx.fillText(t('jogo.pts', { n: b.pontos }), x + caixaW - 36, ly);
  });

  // quem ficou ausente nesta fase (tinha poder pronto e não usou nenhum): perdeu os pontos da fase
  if (ausentesFase.length) {
    const ultimaLinha = y + caixaH - 14;
    const primeiraLinha = ultimaLinha - (linhasAusentes - 1) * 22;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f97316';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(t('jogo.ausentes'), cx, primeiraLinha - 24);
    ctx.font = '16px sans-serif';
    ausentesFase.slice(0, 4).forEach((a, i) => {
      const txt = a.perdeu ? t('jogo.perdeu', { nome: a.nome, n: a.perdeu }) : t('jogo.semPontos', { nome: a.nome });
      ctx.fillText(txt, cx, primeiraLinha + i * 22);
    });
    if (ausentesFase.length > 4) ctx.fillText(t('jogo.emMais', { n: ausentesFase.length - 4 }), cx, primeiraLinha + 4 * 22);
  }
  ctx.textAlign = 'left';
}
