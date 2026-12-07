Status: conceito pronto

# Happyflora Floristería Málaga — site-conceito (lote ES4, item es4-10)

- Negócio: floricultura — Málaga
- Endereço: C. Eugenio Gross, 14, Málaga
- Telefone/WhatsApp: +34 654 82 24 84
- Horário: não disponível (não inventado) — bloco usa "Consúltanos el horario o haz tu encargo por teléfono o WhatsApp"
- Google: 4,8 · 221 avaliações (NÃO citado no site, a pedido do Bruno; removido também do JSON-LD)
- Idioma do site: espanhol da Espanha (tú)

## Redesign 07/12/2026
O Bruno achou a 1ª versão (flor sorridente cartoon, laranja pop neo-brutalista) "muito infantil pra floricultura". Refeito como floricultura premium/editorial com fotos REAIS de flores.

## Ajuste 07/12/2026 (2ª rodada)
Feedback do Bruno: hero sempre com PNG recortado ANIMADO (foto estática "fica sem graça") e nenhuma imagem pode se repetir. Hero agora usa o buquê recortado animado sobre fundo blush em CSS; cada seção tem imagem própria (ver lista abaixo). hero-bouquet*.webp removidos.

## Imagens (cada uma aparece UMA vez)
- bouquet-cutout.webp → hero (PNG animado: reveal/escala, flutuação, parallax mouse + scroll, sombra no chão)
- flor-rosa / flor-girasol / flor-ranunculo / flor-peonia.webp → 4 círculos de "Nuestras flores"
- tienda.webp → foto em arco de "Qué hacemos" (também og:image e JSON-LD)
- sombrerera-cutout.webp → seção Encargos (PNG flutuando)

## Mapa do site
- index.html
  - Header: wordmark tipográfico "Happyflora" (Cormorant) + "Floristería • Málaga"; nav em pílula creme translúcida; botão de ligar; menu mobile acessível (Esc fecha).
  - Hero: fundo blush em CSS (gradiente radial, brilhos que respiram, feixes de luz, pétalas discretas caindo) + buquê recortado PNG à direita (mobile: título em cima, buquê embaixo na 1ª dobra); entrada com reveal de baixo + escala, flutuação contínua, parallax com mouse e rolagem; título com linhas que sobem e haste SVG fina se desenhando.
  - Faixa verde-eucalipto com nomes das flores rolando (serif) e folhas amarelas.
  - Manifesto em serif grande, palavras acendendo conforme o scroll + 4 medalhões circulares com macros reais distintas (Rosas, Girasoles, Ranúnculos, Peonías) que "florescem" (clip circular + zoom/rotação).
  - Qué hacemos: foto real do interior de uma floricultura em arco (sticky no desktop, revela de baixo) + lista editorial de 6 serviços com linhas que se desenham.
  - Encargos (fundo verde-eucalipto): caixa de chapéu rosa com rosas e peônias em PNG (sombrerera-cutout.webp) flutuando, com parallax, entrada subindo e anel dourado que se desenha; 3 passos + botões WhatsApp/Llamar.
  - Horario y ubicación: endereço, nota sem horário, Llamar + Cómo llegar; mapa SVG estilizado com rota que se desenha e pino pulsando.
  - CTA blush "¿Para quién son las flores hoy?" + rodapé verde com wordmark gigante.
  - WhatsApp flutuante (wa.me/34654822484). Tudo respeita prefers-reduced-motion.
- privacy.html: Política de privacidad (mesmo visual novo).

## Identidade
- Paleta (derivada da foto): blush #f2c1bb / #f8e0dc, verde-eucalipto #1f3a33 / #2c4d44, creme #fbf5ef, amarelo girassol #e8a823 (detalhes), vinho do laço #8e2236 (destaques de texto), tinta #1b2420.
- Fontes: Cormorant Garamond (títulos, serifa elegante) + Manrope (texto). Locais em assets/fonts.
- Favicon: "H" em Cormorant blush sobre quadrado verde-eucalipto com ponto amarelo.
- CTA principal: Llamar (tel:+34654822484) + WhatsApp.

## Suposições
- Serviços (ramos, centros, bodas/eventos, coronas, plantas, encargos personalizados) típicos do segmento — confirmar.
- Imagens geradas com IA (não são fotos da loja); trocar por fotos reais do cliente se fechar.
- Não se afirma entrega a domicílio nem horário; sem depoimentos, prêmios, nota do Google ou redes sociais.
