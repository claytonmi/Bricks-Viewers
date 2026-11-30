# Comandos no chat

[Voltar ao README](../README.md)

| Comando | Quando | O que faz |
|---|---|---|
| `!entrar` | antes do Pronto (no modo intervalo, a qualquer momento) | entra no jogo com uma bola |
| `!azul`, `!vermelho`, `!amarelo`, `!verde`, `!branco`, `!roxo`, `!laranja`, `!rosa`, `!ciano`, `!preto` | a qualquer momento da partida | troca a cor da bola (intervalo de 5 s). Bola escura ganha contorno branco |
| `!#ff8800`, `!#f80`, `!cor #ff8800`, `!cor 255 136 0` | a qualquer momento da partida | troca a cor da bola por um código RGB (hex ou 3 números de 0 a 255) |
| `!speed` | durante a partida | bola fica 100% mais rápida por 5 s (precisa de 5 batidas em tijolos) |
| `!bomb` | durante a partida | explosão que empurra as bolas perto da sua e deixa elas mais rápidas por 1,5 s (precisa de 1 bomba) |
| `!gravity` | durante a partida | campo gravitacional azul na sua bola: puxa as bolas num raio de 60 px por 2 s e depois lança todas para fora (precisa de 12 batidas em tijolos) |
| `!shock` | durante a partida | sua bola fica elétrica por 1,5 s e atordoa as bolas que passarem a até 30 px dela (precisa de 13 batidas em tijolos) |

Quando um poder está pronto, o símbolo dele aparece em cima da bola: ⚡ = `!speed`, 💣 = `!bomb` (com o número de bombas), 🌀 = `!gravity`, 🔋 = `!shock`. O painel "Como jogar", à esquerda do jogo, mostra o mesmo símbolo ao lado de cada comando.

## Avisar o chat pelo seu bot

O jogo não escreve no chat, só lê. Para o chat saber os comandos, use o bot que você já tem (Nightbot, StreamElements, Fossabot...):

1. No menu do jogo, clique em **Copiar comandos para o bot**. O mesmo texto aparece na aba **Usar no OBS** da tela de Informações, com o botão **Copiar texto**.
2. No painel do bot, crie um comando (por exemplo `!bricks`) e cole o texto como resposta. Atalho direto no seu chat: `!commands add !bricks` e o texto (Nightbot) ou `!command add !bricks` e o texto (StreamElements).
3. Para aparecer sozinho, crie também um timer no bot com o mesmo texto, a cada 10 ou 15 minutos.
