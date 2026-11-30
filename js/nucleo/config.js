// ===== Configuração geral do jogo =====
// Medidas do canvas, velocidades, tempos e botões.

const W = 1200;
const H = 680;
const RAIO = 8;                  // raio da bola (colisão)
const TAM_BOLA = 16;             // tamanho desenhado da bola
const VEL_BASE = 240;            // pixels por segundo
const VEL_PADDLE = 520;          // velocidade da raquete com teclado
const PADDLE_W = 150;
const PADDLE_H = 16;
const PADDLE_Y = H - 40;
const ESPACO_BOLA = 24;          // distância entre bolas na mesma linha
const BOLAS_POR_LINHA = 20;
const MAX_VIEWERS = 100;         // 5 linhas de 20 bolas
const ESPERA_QUEDA = 1000;       // 1 s até a bola voltar ao centro
const DURACAO_SPEED = 5000;      // !speed dura 5 s
const CARGA_SPEED = 5;           // batidas necessárias para usar !speed de novo
const COOLDOWN_COR = 5000;       // 5 s entre uma troca de cor e a próxima do mesmo viewer
const MULT_SPEED = 2;            // !speed: 100% mais rápido (dobro)
const BOMBA_CADA = 10;           // a cada 10 encostos em tijolos, o viewer ganha 1 bomba
const BOMBA_MAX = 2;             // máximo de bombas guardadas por viewer
const BOMBA_RAIO = 80;           // raio da explosão (px) a partir da bola que deu !bomb
const BOMBA_IMPULSO = 1.5;       // as bolas atingidas ficam 1,5x mais rápidas...
const BOMBA_IMPULSO_TEMPO = 1500; // ...por 1,5 s
const GRAV_CADA = 12;            // encostos em tijolos para ganhar o !gravity (só 1 guardado)
const GRAV_RAIO = 60;            // raio do campo gravitacional (px)
const GRAV_TEMPO = 2000;         // tempo puxando as bolas até a explosão (ms)
const GRAV_PUXAO = 90;           // velocidade com que as bolas presas vão para o centro (px por segundo)
const GRAV_PERTO = 18;           // distância do centro onde as bolas presas ficam girando (px)
const GRAV_GIRO = 3;             // giro das bolas presas em volta do centro (radianos por segundo)
const GRAV_ANEL = 450;           // tempo do anel azul da explosão gravitacional (ms)
const CHOQUE_CADA = 13;          // encostos em tijolos para ganhar o !shock (só 1 guardado)
const CHOQUE_RAIO = 30;          // distância (px) em que a bola eletrizada atordoa as outras
const CHOQUE_TEMPO = 1500;       // tempo que a bola fica eletrizada (ms)
const ATORDOADA_TEMPO = 2000;    // tempo que a bola atingida fica atordoada (ms)
const ATORDOADA_VEL = 0.01;      // velocidade da bola atordoada (1% da normal)
const IMUNE_CHOQUE = 3000;       // depois do atordoamento, imune a outro !shock por 3 s
const PODER_APOS_EFEITO = 1500;  // saiu do efeito do poder de outra bola: só usa poder 1,5 s depois (o pedido espera na fila)
const ITENS_PORCENTO = 0.2;       // 20% dos tijolos da fase (sorteados) soltam item
const DURACAO_AVISO = 2000;      // tempo do texto "Fulano usou !bomb" parado em cima da bola (ms)
const AVISO_TEMPO = 7000;       // tempo do aviso "Faltam X batidas..." em cima da bola (ms)
const AVISO_SOME = 300;          // depois disso, o texto some aos poucos (ms)
const NOME_MOSTRA = 15000;       // modo intervalo: nome do viewer embaixo da bola fica visível por 15 s...
const NOME_SUMIR = 2000;         // ...e nos últimos 2 s vai sumindo aos poucos
const NOME_ESCONDIDO = 15000;    // depois fica escondido por 15 s e volta, em ciclo (ms)
const BOMBA_TEMPO = 350;         // tempo da animação da explosão (ms)
const ITEM_VEL = 160;            // velocidade de queda do item (px por segundo)
const ITEM_TAM = 16;             // tamanho do item para pegar com a raquete
const ITEM_DESENHO = 26;         // tamanho desenhado do item (maior, para ler o símbolo na live; não muda a área de pegar)
const ITEM_PONTOS = 1;
const ITENS_PONTOS_PARTIDA = 5; // quantos itens de pontos caem em cada partida, sempre (não importa o número de viewers)           // pontos do streamer ao pegar um item com a raquete
// "Streamer pontua": rebatidas na raquete para +1 ponto, conforme os jogadores da partida.
// Pares [jogadores, rebatidas]: até 10 são 7; com 25, 14; com 75 ou mais, 25. Entre eles, sobe aos poucos.
const REBATIDAS_PONTO_TABELA = [[10, 7], [25, 14], [75, 25]];
const MULTIBOLA_CHANCE = 0.25;   // dos itens que caem, 1 em 4 é multibola
const ITEM_VELOCIDADE_CHANCE = 0.25; // 1 em 4 é velocidade (os outros 2 em 4 dão pontos ao streamer)
const ITEM_VELOCIDADE_TEMPO = 5000;  // velocidade: todas as bolas ficam 2x mais rápidas por 5 s (ver MULT_SPEED)
const ITEM_MENOS_CHANCE = 0.33;  // dos itens de pontos, 1 em 3 é a bomba preta: tira 1 ponto do streamer (nunca fica abaixo de 0)
const MULTIBOLA_TEMPO = 8000;    // multibola: cada bola ganha uma cópia por 8 s (os pontos da cópia vão para o dono)

// Muitos jogadores: cada bola acerta menos tijolos, então os poderes saem com menos batidas
// (com 50 ou mais: 5→3, 10→6, 12→7, 13→8). Entre os dois limites, vai diminuindo aos poucos.
const BATIDAS_CHEIAS_ATE = 15;   // até 15 jogadores: número normal de batidas
const BATIDAS_MENOS_COM = 50;    // com 50 ou mais: o menor número de batidas
const BATIDAS_FATOR = 7 / 12;    // 12 batidas viram 7; os outros poderes na mesma proporção

// Chuva de tijolos (fase 1)
const CHUVA_LINHAS = 6;          // altura máxima da pilha em cada coluna
const CHUVA_VEL = 150;           // velocidade de queda dos tijolos (px por segundo)
const CHUVA_RAPIDA = 80;         // intervalo entre tijolos com a tela vazia (ms)
const CHUVA_LENTA = 1200;        // intervalo com a tela quase cheia (ms): quanto mais tijolos, mais devagar
const CHUVA_MIN = 135;           // total da chuva com até 15 jogadores (com 100, é o total da fase)
const ESTEIRA_MIN = 100;         // esteira (fase 5): total de tijolos com até 15 jogadores (com 100, é o total da fase)
const ESTEIRA_SURGE = 400;       // tempo do efeito de um tijolo novo aparecendo na esteira (ms)
const CHUVA_MIN_JOGADORES = 15;  // até aqui a chuva fica no mínimo; daí até 100 jogadores sobe aos poucos

// Tijolo chefão (fases com chuva ou esteira): cai quando sobram poucos tijolos
const CHEFAO_QUANDO = 4;         // cai quando restam 4 tijolos ou menos na tela
const CHEFAO_VIDA = 40;
const CHEFAO_PONTOS = 5;         // pontos para quem der a última batida
const CHEFAO_H = 54;             // altura de 2 linhas de tijolos (largura de 2 colunas)
const CHEFAO_ESTEIRA_Y = 40;     // esteira: altura onde o chefão para de descer e começa a ir e voltar
const CHEFAO_ESTEIRA_VEL = 60;   // esteira: velocidade do chefão com a vida cheia (até 3x quando quase quebrando)

// Fim de fase travado (todas as fases): nenhuma bola encostando nos tijolos, uma bola sai mirando o tijolo mais perto
// na próxima batida dela (vale com qualquer quantidade de tijolos: ver atualizarFimTravado em chefao.js)
const FIM_TRAVADO_TEMPO = 10000; // ms sem encostar em tijolo antes de escolher uma bola para mirar

// Fase de Natal (ver natal.js)
const SACO_W = 110;              // chefão saco do Papai Noel
const SACO_H = 84;
const SACO_Y = 330;              // altura onde o saco fica balançando (abaixo das linhas de tijolos)
const SACO_BALANCO = 300;        // quanto o saco vai para cada lado (px)
const PRESENTINHOS = 8;          // presentes que saem do saco quando ele estoura
const PRESENTINHO_PONTOS = 1;    // ponto de cada presentinho pego por uma bola
const PRESENTINHO_TAM = 14;
const RENA_PONTOS = 10;          // bola que acerta a rena voando
const RENA_VEL = 150;            // px por segundo
const RENA_CADA_MIN = 20000;     // a rena passa a cada 20 a 35 s
const RENA_CADA_MAX = 35000;
const NEVE_FLOCOS = 90;          // flocos de neve caindo na tela

// Modo intervalo (o streamer sai e só o chat joga)
const PISO_Y = PADDLE_Y;         // chão-parede no lugar da raquete: as bolas quicam e nunca caem
const COR_RAQUETE_PADRAO = '#ffffff'; // cor original da raquete e da barra do modo intervalo
// Skins da raquete (imagens em assets/imagens/skins/<id>.png, 300 x 32: o dobro da raquete).
// A primeira é "sem skin": vale a cor escolhida. Estas são grátis e ficam no jogo; a Fundador e as
// temporárias ou pagas vêm do servidor depois de conectar (js/interface/aparencia.js).
const SKINS_RAQUETE = [
  { id: '', nome: 'Sem skin (cor)' },
  { id: 'real', nome: 'Real' },
  { id: 'lava', nome: 'Lava' },
  { id: 'pixel', nome: 'Pixel' },
  { id: 'neon', nome: 'Neon' },
  { id: 'gelo', nome: 'Gelo' },
  { id: 'madeira', nome: 'Madeira' },
  { id: 'aco', nome: 'Aço' },
  { id: 'toxica', nome: 'Tóxica' },
  { id: 'oceano', nome: 'Oceano' },
  { id: 'ametista', nome: 'Ametista' },
  { id: 'sakura', nome: 'Sakura' },
  { id: 'ouro', nome: 'Ouro' },
  { id: 'camuflada', nome: 'Camuflada' },
];
const VAGAS_INTERVALO = 75;      // limite de jogadores ao marcar o modo intervalo (o streamer ainda pode mudar)
const INTERVALO_ESPERA = 20000;  // lobby: a partida começa sozinha 20 s depois do Iniciar
const RANKING_ESPERA = 30000;    // link do OBS: ao voltar para a cena, o ranking fica 30 s antes do jogo novo
const PAUSA_RANKING = 15000;     // entre as fases: ranking (top 10) por 15 s
const AUSENTE_TOLERANCIA = 90000; // poder pronto há menos de 1 min 30 s no fim da fase não conta como ausente
const CHEFAO_PAREDE_VIDA = 40;   // Fase 3 no intervalo: chefão que cai na parede do meio

// A tela é montada neste tamanho e depois aumenta ou diminui junto (ver ajustarEscala)
const TELA_BASE_W = 1920;
const TELA_BASE_H = 1080;
const TELA_MIN_ESCALA = 900;     // até esta largura vale o layout de celular, sem escala

// Fase 6: Espaço (ver js/jogo/espaco.js). Timers do buraco em milissegundos.
const ESPACO_MIN = 100;             // meteoros com até 15 jogadores (com 100, é o total da fase)
const ESPACO_INICIAL = 14;          // meteoros já na tela no começo
const ESPACO_MAX_TELA = 18;         // no máximo isso de meteoros na tela (pedaços contam): os outros esperam vaga
const ESPACO_EMPURRAO = 60;         // meteoro que encosta em outro: empurrãozinho (px por segundo no começo)
const ESPACO_ATRITO = 30;           // e vai parando (px/s por segundo): com 60 e 30, anda uns 60 px em 2 s
const ESPACO_PEQ = [18, 28];        // raio do meteoro pequeno (px)
const ESPACO_GRD = [38, 48];        // raio do meteoro grande (px)
const ESPACO_CHANCE_GRANDE = 0.4;   // dos meteoros que chegam, quantos são grandes
const ESPACO_VEL = 40;              // velocidade de um meteoro novo indo para o lugar (px por segundo)
const ESPACO_REPOR = 700;           // intervalo entre meteoros novos entrando (ms)
const ESPACO_MAX_VIAJANDO = 6;      // quantos meteoros podem estar viajando para o lugar ao mesmo tempo
const ESPACO_AREA = { x0: 40, x1: 1160, y0: 70, y1: 400 }; // onde os meteoros e os buracos ficam
const ESPACO_CORES = ['#7a5230', '#4f7fb0', '#d9a521'];   // marrom, azulado e dourado (por ordem de chegada)
const BURACO_R = 24;                // raio da entrada e da saída (px)
const BURACO_FOLGA = 60;            // espaço livre em volta do buraco para a bola passar (px)
const BURACO_DIST_MIN = 300;        // entrada e saída sempre longe uma da outra (px)
const BURACO_INICIO = 5000;         // o primeiro buraco aparece 5 s depois da partida começar
const BURACO_ESPERA = 4000;         // depois de sumir, o próximo aparece em 4 s
const BURACO_SURGE = 1000;          // entrada e saída aparecem aos poucos
const BURACO_ABERTO = 8000;         // ficam abertas por 8 s
const BURACO_SOME = 1500;           // somem devagar
const BURACO_CAPTURA = 45;          // bola que chega a essa distância do centro da entrada é puxada (px)
const BURACO_ESPIRAL = 800;         // tempo da espiral até o centro da entrada

const CELULA_W = W / 16;        // 16 colunas de tijolos
const TIJOLO_W = 70;
const TIJOLO_H = 24;
const TIJOLO_TOPO = 110;

// Botão Pronto: centro da tela, logo acima da raquete
const BOTAO_PRONTO = { x: W / 2 - 65, y: PADDLE_Y - 46, w: 130, h: 32 };
// Botão de som no topo direito, ao lado do contador de bolas
const BOTAO_SOM = { x: W - 300, y: 10, w: 110, h: 28 };
// Barra de volume: aparece embaixo do botão Som quando o mouse passa por cima
const BARRA_VOL = { x: W - 300, y: 44, w: 110, h: 24 };

// Cores que o viewer pode escolher com !azul, !vermelho...
const CORES = {
  azul: '#3b82f6', vermelho: '#ef4444', amarelo: '#facc15', verde: '#22c55e',
  branco: '#ffffff', roxo: '#a855f7', laranja: '#f97316', rosa: '#ec4899', ciano: '#22d3ee',
  preto: '#000000' // bola escura ganha contorno branco (ver bolaColorida)
};

// Qual imagem de tijolo mostrar conforme a vida restante
const SPRITE_TIJOLO = { 3: 'tijolo', 2: 'tijolo3', 1: 'tijolo4' };
