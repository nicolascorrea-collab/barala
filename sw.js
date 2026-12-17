/*
 * Service worker do app BARALÁ! (prévia publicada).
 * - Página (navegação): sempre da rede quando há rede, sem prazo (com rede, nunca uma versão
 *   velha na tela). A cópia guardada só abre o app sem internet, em vez da tela de erro do
 *   navegador. A cópia é trocada a cada página que chega da rede.
 * - Código (bundle/) e imagens (assets/, splash/): usa a cópia guardada na hora e atualiza por
 *   trás. Os nomes do código e os endereços ?v= levam hash: nunca mudam de conteúdo.
 * - Versão nova: instala e assume na hora (skipWaiting + clients.claim); apaga as páginas antigas
 *   e as imagens que esta versão não usa mais, para o cache não crescer sem limite.
 * - API, version.json, sw.js e tudo de outro endereço: sempre direto na rede.
 */
const VERSION = "mxr87duo";
const PAGES = `barala-pages-${VERSION}`;
const FILES = "barala-images-v1";
/** Arquivos do código desta versão (bundle/, nomes com hash), gerados no build. */
const CODE = ["bundle/AppShell-CNQFtiDP.css","bundle/AppShell-Dn2R1fwl.js","bundle/AssetSlot-2M9EnzBS.js","bundle/AssetSlot-Wlir_QTn.css","bundle/BotLevelPick-BjAq_PWW.js","bundle/CasualStats-CvPb203g.js","bundle/Checkout-BgK8qUvi.js","bundle/Checkout-DHeU-RKi.css","bundle/Chip-B7EeC7_G.js","bundle/Chip-BM9Kklgp.css","bundle/CompetitiveLobby-YcYKMwbG.js","bundle/CompetitiveMangaScreen-CVsy39HF.js","bundle/CompetitiveMangaScreen-h-sgrO2c.css","bundle/CompetitiveSummary-CBi1iwjt.js","bundle/ConfirmDialog-BJ8porKi.js","bundle/ConfirmDialog-BTGN3M3s.css","bundle/CosmeticPreview-D0qW4muC.css","bundle/CosmeticPreview-bq-X4cMo.js","bundle/CravaTable-D9p8POY8.css","bundle/CravaTable-DfX4bW6p.js","bundle/CravaTableScreen-7XCCbP_s.js","bundle/CravaTableScreen-BIqQTnp4.css","bundle/EmptyState-Cfdu-tKZ.css","bundle/EmptyState-DwDb0kOZ.js","bundle/EventView-DUMEXClL.js","bundle/EventView-tTytQ5pv.css","bundle/EventsListView-iJDCLw_d.js","bundle/EventsListView-sy1i7Pt_.css","bundle/ExitSummary-BugkZMtk.js","bundle/ExitSummary-k-khseHU.css","bundle/ExitSummarySheet-Yqy2jP9f.js","bundle/Fit-13E6NLGb.js","bundle/FriendsView-DQa53c7O.js","bundle/FriendsView-DcegsKD1.css","bundle/GameBox-B2FKgQbE.js","bundle/GameBox-ytebGCJk.css","bundle/GameDetail-D5PIi7u0.js","bundle/GameDetail-DhSJYQlf.css","bundle/GameGrid-BWg4TrYR.css","bundle/GameGrid-Bcvyg8EI.js","bundle/GameLobby-C6Ii9_k5.js","bundle/GameLobby-CZNIGZ-u.css","bundle/GamePage-CNFwD_RA.js","bundle/GamePage-CQuJJz5K.css","bundle/GameResult-Bp7jg1lW.js","bundle/GameResult-CPnDahke.css","bundle/GameTitle-BkxONDtU.css","bundle/GameTitle-C09fEW8Q.js","bundle/JoinPreview-BUBvgYSZ.js","bundle/LeaveTable-B6jRmQRS.js","bundle/LeaveTable-D1P3qNNV.css","bundle/LevelBar-BSRCOJoP.js","bundle/LevelBar-EGOn2x-J.css","bundle/Logo-BavzY3in.js","bundle/Logo-D5P8z4Jf.css","bundle/MatchGate-ys2mRGjc.js","bundle/NameColor-BMKRSPRo.js","bundle/NameColor-CSA5HwDb.css","bundle/NotificationsList-BNTMQF0T.js","bundle/NotificationsList-BNW7lL5A.css","bundle/OnlineLobby-Bjl-8pfS.js","bundle/OnlineLobby-DsM7hwFb.css","bundle/PageHeader-Ca5Esk3X.css","bundle/PageHeader-D5Hcd4Hj.js","bundle/PageIntro-DemOhpV8.css","bundle/PageIntro-ehYgERHg.js","bundle/Panel-CNJJxpkF.css","bundle/Panel-Cta24pJc.js","bundle/PersonRow-BRt5OoFZ.js","bundle/PersonRow-BvVFth6x.css","bundle/PlayButton-D_jfIZfX.js","bundle/PlayerAvatar-DRfDld7O.js","bundle/PlayerAvatar-raLl7wD7.css","bundle/PlayerCard-C3hWvhPx.js","bundle/PlayerCard-DYZVg_p5.css","bundle/RealMoneyNotice-BIb6vEvq.js","bundle/RealMoneyNotice-Cc0a9LBy.css","bundle/Shape-0SdjXyln.css","bundle/Shape-CDMthbyk.js","bundle/ShareSheet-BRrlXbl3.js","bundle/ShareSheet-D-liEp9z.css","bundle/Sheet-CSS60P3S.js","bundle/Sheet-DZXMXH6l.css","bundle/SiteHeader-7eLtJlmK.css","bundle/SiteHeader-DyYJvY1y.js","bundle/Social-CLDNaVdS.css","bundle/Social.module-DOchL94i.js","bundle/StatCard-D1q2IpDV.css","bundle/StatCard-D7Mjh-ZC.js","bundle/StatusPage-B-az7wqG.js","bundle/StatusPage-DsU5rnyo.css","bundle/Suit-C17sJzq_.js","bundle/TableKeys-C3JhruHa.js","bundle/TableKeys-C7OmEGs_.css","bundle/TextField-Bj1S3KIl.js","bundle/TextField-ClpimDgK.css","bundle/TitleBadge-URSNT0tl.css","bundle/TitleBadge-krDU3_-0.js","bundle/Toast-B61D6qGu.css","bundle/Toast-uV6y4YNH.js","bundle/Trapaceira-Cbcfif8o.css","bundle/Trapaceira-gaaJuIUb.js","bundle/WaitingRoom-DNVXXsNV.js","bundle/WaitingRoom-DvhF2vFM.css","bundle/WalletView-BBwScHSQ.css","bundle/WalletView-BRapinUy.js","bundle/accountHistory-CrXUYXWp.js","bundle/achievements-C1PqbSPz.js","bundle/achievements-CQJ5SY0e.js","bundle/anybody-latin-standard-italic-VJp6fCPH.woff2","bundle/anybody-latin-standard-normal-CHqbGEEr.woff2","bundle/api-BFp6ZFcZ.js","bundle/api-BaoqcbJh.js","bundle/api-DXTq-D7Y.js","bundle/arrow-left-BbVErb2N.js","bundle/arrow-right-BNKgHRln.js","bundle/assets-ClD6gR5b.js","bundle/assets-CnjuJ4Y7.js","bundle/botLevel-DcPbq8GP.js","bundle/botLevel-DtiQiNUt.css","bundle/check-Cf5FhB-f.js","bundle/chevron-left-g4EcHjeI.js","bundle/chevron-right-Ct3a9JxS.js","bundle/chips-juSSqi3i.js","bundle/circle-check-DrZkxJfK.js","bundle/copy-CIVoI8_y.js","bundle/createLucideIcon-Dniw465z.js","bundle/ellipsis-pjaqrou2.js","bundle/eventArt-d4psDAYU.js","bundle/events-Qb6hLqRo.js","bundle/exitSummary-DGIKGA3u.js","bundle/eye-Dwz5KzSu.js","bundle/eye-off-FQ1qXsDW.js","bundle/features-B8ooJZY8.js","bundle/format-62JVuRNG.js","bundle/format-CVZCEW3n.js","bundle/gabarito-latin-wght-normal-ZpvQqcqY.woff2","bundle/game-assets-C03aIqZF.js","bundle/games-CGF3bynF.js","bundle/graduation-cap-6APvD13o.js","bundle/hooks-Cpdn9LGA.js","bundle/images-CMSnbiAW.js","bundle/index-CNmxgaRf.js","bundle/index-DD_3JJLb.css","bundle/info-Dyr2a4BO.js","bundle/lastGame-DCZN2soO.js","bundle/layers-C9I-wchQ.js","bundle/layout-BzyhMvPv.js","bundle/layout-CMgJyMba.js","bundle/layout-Dr7Pk90q.css","bundle/ledger-akJKqAg4.js","bundle/listNames-CSOT8PrK.js","bundle/localHistory-BJ70hcDq.js","bundle/localHistory-C0Xah7Kk.js","bundle/lock-BxZGeLxY.js","bundle/log-in-JZeNA-oU.js","bundle/log-out-DlNUVHNw.js","bundle/model-CSrL4MGW.js","bundle/narration-CTXzi71x.js","bundle/navigation-CdHZdynl.js","bundle/navigation-hxeSGHLc.css","bundle/next-image-gB47lxpo.js","bundle/next-navigation-D2Ycp_UZ.js","bundle/not-found-BvVuilDs.js","bundle/observers-3wcV_XcX.js","bundle/page-277-Zdrz.css","bundle/page-3xc2CR_-.js","bundle/page-3xeSUn8-.css","bundle/page-6F5Cr7B1.js","bundle/page-7nKxQ5eh.css","bundle/page-B6_bUvhy.js","bundle/page-B9ZzDM9c.js","bundle/page-BJwBRzgl.css","bundle/page-BQrOyh6E.js","bundle/page-BYgPb67o.js","bundle/page-BckZEfXK.js","bundle/page-Bg8n0PwK.js","bundle/page-Bi0aO-tG.js","bundle/page-BjjW2E55.css","bundle/page-BlxdEozj.js","bundle/page-BoE_qqAD.js","bundle/page-C-zBqzBK.js","bundle/page-C6k08K_G.js","bundle/page-C8EBS9UM.js","bundle/page-CIqw5maQ.js","bundle/page-CJGddkId.js","bundle/page-CMUg7Eqj.css","bundle/page-CWY2ZOjY.css","bundle/page-CYoQGUaw.js","bundle/page-C_mQ9PZ4.js","bundle/page-Cd-oAtTl.js","bundle/page-CdH74Wxi.js","bundle/page-CdV7XpCW.css","bundle/page-Cf35zoDf.css","bundle/page-CgDayWCP.js","bundle/page-ChoqM9ZG.css","bundle/page-Cni_hMop.js","bundle/page-CsP7k4LZ.js","bundle/page-D0q_zMjC.js","bundle/page-D1MeUIpe.js","bundle/page-D54ELKcF.css","bundle/page-DALZoZ0k.css","bundle/page-DAYFuTVb.js","bundle/page-DWu7EPpZ.css","bundle/page-Ddw-wMpT.css","bundle/page-DjwNaT_c.js","bundle/page-Dnt3hIFn.js","bundle/page-DpPO52wB.css","bundle/page-DtKY6XFx.css","bundle/page-DyH31Doz.js","bundle/page-EBxsFej4.js","bundle/page-FHd4QVC9.js","bundle/page-HJjtrq3X.js","bundle/page-J4YM8eOD.js","bundle/page-MSWTFNbq.css","bundle/page-NdYuolMx.js","bundle/page-OCRc4b9r.js","bundle/page-P2NuhSLP.js","bundle/page-WyC7R-X6.js","bundle/page-Y_oB02xZ.js","bundle/page-ZjmCdJJC.css","bundle/page-b8Z9aXfW.js","bundle/page-kzuEd9NH.css","bundle/page-tKDX0306.js","bundle/page-w-vU1uEy.css","bundle/play-CHcO4IEa.js","bundle/plus-BnziVJnD.js","bundle/progress-D2VVusjC.js","bundle/radioKeys-IAvD4uK5.js","bundle/random-B_g1VFgO.js","bundle/ranking-D54klyLR.js","bundle/ranking-uW_XwzYZ.js","bundle/refresh-cw-BeN14hw_.js","bundle/rolldown-runtime-BLXQ4ufn.js","bundle/rotate-ccw-CwDU307Y.js","bundle/routes-BOfRwTa4.js","bundle/routes-f8daSSl9.js","bundle/routes-h5WW0GdS.js","bundle/rules-Dz_J2LaV.js","bundle/search-CeDMqoHk.js","bundle/settlement-CB81Y8st.css","bundle/settlement-DJWcPUqZ.js","bundle/shield-check-qptAjClS.js","bundle/social-B-uNkDM5.js","bundle/sparkles-BS5rNXs5.js","bundle/stakes-BWHUg1-p.js","bundle/steps-BQjUgQI2.js","bundle/steps-CuffVOGg.css","bundle/steps-oCbH3Ofz.js","bundle/store-Bt2bLlP7.js","bundle/theme-CHOGFFZS.js","bundle/tourState-3hWT5thh.js","bundle/trash-BY0u0bwA.js","bundle/trophy-uZKKE_L-.js","bundle/ui-RGo5j1G1.js","bundle/useSeatedTable-CYrtP07q.js","bundle/volume-x-CRPucxBX.js","bundle/walletReport-Bh5Mh5-s.js","bundle/walletReport-DcJYM7eu.js","bundle/welcomeBonus-D5lxhiP-.js","bundle/x-C6uDYTvO.js","bundle/zap-DVXtIGhl.js"];
/** Endereços (caminho + ?v=) das imagens e do código desta versão, gerados no build. */
const KEEP = new Set([...["assets/brand/logo-cabecalho-sm.webp?v=6d91825cd1","assets/brand/logo-placa.webp?v=44237dc415","assets/brand/logo-principal-naipes.webp?v=f0cdc0c277","assets/brand/logo-principal-slogan.webp?v=ca445173c3","assets/brand/logotipo-contorno.webp?v=9b4e383c0c","assets/brand/logotipo-creme-sm.webp?v=c21259a52f","assets/brand/logotipo-tinta.webp?v=0ee0a33094","assets/brand/og-image.jpg?v=640fdbfedc","assets/brand/simbolo-cor.webp?v=d71169e8f3","assets/brand/simbolo-creme.webp?v=8b2105a9cb","assets/cards/verso.webp?v=6b728a460f","assets/colecoes/classics/moldura-acid-lime.webp?v=9000370292","assets/colecoes/classics/moldura-black-ink.webp?v=878b8433e2","assets/colecoes/classics/moldura-bubblegum.webp?v=5052b32b70","assets/colecoes/classics/moldura-hot-tomato.webp?v=ea71f18d69","assets/colecoes/classics/moldura-original.webp?v=0d20d2d42b","assets/colecoes/dono-do-baralho/owner-exclusive-avatar-frame.webp?v=e733ef8d37","assets/colecoes/dono-do-baralho/owner-exclusive-avatar.webp?v=b8f5b496c2","assets/colecoes/dono-do-baralho/owner-exclusive-card-back.webp?v=8bcd190e5a","assets/colecoes/dono-do-baralho/owner-exclusive-chip.webp?v=bf49339ec8","assets/eventos/natal-2026/caixa-aberta.webp?v=07516d7cdf","assets/eventos/natal-2026/caixa-fechada.webp?v=b25ca3d843","assets/eventos/natal-2026/christmas-2026-avatar-frame.webp?v=918878a164","assets/eventos/natal-2026/christmas-2026-avatar.webp?v=747c62e73e","assets/eventos/natal-2026/christmas-2026-card-back.webp?v=454f775582","assets/eventos/natal-2026/christmas-2026-chip.webp?v=917b6063b9","assets/games/21-sujo/01-identidade/21-sujo-icon-sm.webp?v=7b1c975d97","assets/games/21-sujo/01-identidade/21-sujo-logo.webp?v=fbe0085e13","assets/games/21-sujo/02-baralho/21-sujo-card-back.webp?v=082c0b5a28","assets/games/21-sujo/02-baralho/ace-spades-art.webp?v=28002b5838","assets/games/21-sujo/02-baralho/copas/jack-hearts.webp?v=d6cea8c625","assets/games/21-sujo/02-baralho/copas/king-hearts.webp?v=09f8f959cf","assets/games/21-sujo/02-baralho/copas/queen-hearts.webp?v=c6dd08d0e0","assets/games/21-sujo/02-baralho/espadas/jack-spades.webp?v=a0abf1142f","assets/games/21-sujo/02-baralho/espadas/king-spades.webp?v=1b8633238b","assets/games/21-sujo/02-baralho/espadas/queen-spades.webp?v=5be9d5ab9c","assets/games/21-sujo/02-baralho/ouros/jack-diamonds.webp?v=907d62a3c8","assets/games/21-sujo/02-baralho/ouros/king-diamonds.webp?v=ce241774fa","assets/games/21-sujo/02-baralho/ouros/queen-diamonds.webp?v=8c1177510a","assets/games/21-sujo/02-baralho/paus/jack-clubs.webp?v=76763444bc","assets/games/21-sujo/02-baralho/paus/king-clubs.webp?v=ad17b3489f","assets/games/21-sujo/02-baralho/paus/queen-clubs.webp?v=632fb2a1f9","assets/games/21-sujo/03-acoes/action-hit.webp?v=12aab35fa4","assets/games/21-sujo/03-acoes/action-shield.webp?v=649f4a7645","assets/games/21-sujo/03-acoes/action-stand.webp?v=32b5f0d5b1","assets/games/21-sujo/03-acoes/action-swap.webp?v=7012ca0cb4","assets/games/21-sujo/04-dealer/dealer-bluff.webp?v=6a296939fd","assets/games/21-sujo/04-dealer/dealer-bust.webp?v=efc0e77e80","assets/games/21-sujo/04-dealer/dealer-idle.webp?v=372ec7da44","assets/games/21-sujo/04-dealer/dealer-lose.webp?v=175352ae65","assets/games/21-sujo/04-dealer/dealer-smug.webp?v=7f1233e83b","assets/games/21-sujo/04-dealer/dealer-surprised.webp?v=a29b45e403","assets/games/21-sujo/04-dealer/dealer-win.webp?v=59244f9e3a","assets/games/21-sujo/05-selos/badge-21.webp?v=31d3cdf9c0","assets/games/21-sujo/05-selos/badge-bust.webp?v=7a1d6da205","assets/games/21-sujo/05-selos/badge-shield.webp?v=f16e0b5309","assets/games/21-sujo/05-selos/badge-swap.webp?v=4074a2e75d","assets/games/21-sujo/05-selos/badge-win.webp?v=06b7771cdf","assets/games/21-sujo/06-capas/21-sujo-sm.webp?v=7e231316f9","assets/games/21-sujo/06-capas/21-sujo-vertical-sm.webp?v=23abfb0ac9","assets/games/21-sujo/07-interface/21-sujo-empty-room.webp?v=e299bf5477","assets/games/21-sujo/07-interface/21-sujo-ficha-sm.webp?v=7b547a1b3f","assets/games/21-sujo/07-interface/21-sujo-hero.webp?v=b21bf48a38","assets/games/21-sujo/07-interface/21-sujo-loading.webp?v=9564473da5","assets/games/21-sujo/07-interface/21-sujo-tutorial-sm.webp?v=6ce9c39457","assets/games/crava/01-identidade/crava-game-icon-sm.webp?v=75cfff34b8","assets/games/crava/01-identidade/crava-logo-mono-dark.webp?v=2f9140e778","assets/games/crava/01-identidade/crava-logo-mono-light.webp?v=c1cfb2b086","assets/games/crava/01-identidade/crava-logo-primary.webp?v=ae2d6c207a","assets/games/crava/02-baralho/crava-card-back.webp?v=8f5c0066b4","assets/games/crava/06-capas/crava-vertical-sm.webp?v=ebc810b856","assets/games/crava/07-interface/crava-ficha.webp?v=27c39a5bbe","assets/games/crava/07-interface/crava-hero.webp?v=aeeed519c1","assets/games/crava/07-interface/maestro/crava-maestro-defeat.webp?v=8b31fe67e6","assets/games/crava/07-interface/maestro/crava-maestro-empty-room.webp?v=f5a7bb428d","assets/games/crava/07-interface/maestro/crava-maestro-game-over.webp?v=d0ae94cc42","assets/games/crava/07-interface/maestro/crava-maestro-loading.webp?v=aa68e505c4","assets/games/crava/07-interface/maestro/crava-maestro-primary.webp?v=780c37ba4a","assets/games/crava/07-interface/maestro/crava-maestro-reveal.webp?v=4c46bbdc37","assets/games/crava/07-interface/maestro/crava-maestro-tutorial.webp?v=3c7857eed7","assets/games/crava/07-interface/maestro/crava-maestro-victory.webp?v=0d9df9b520","assets/games/crava/08-icones/crava-icon-color.webp?v=5465dd90dd","assets/games/crava/08-icones/crava-icon-eliminated.webp?v=97fc905f2b","assets/games/crava/08-icones/crava-icon-exact-card.webp?v=11b08e23d1","assets/games/crava/08-icones/crava-icon-figures.webp?v=3b6df60acc","assets/games/crava/08-icones/crava-icon-hit.webp?v=e0bf808afa","assets/games/crava/08-icones/crava-icon-parity.webp?v=e00e5d8726","assets/games/crava/08-icones/crava-icon-perfect-hit.webp?v=bf2d494090","assets/games/crava/08-icones/crava-icon-podium.webp?v=02f2ec8157","assets/games/crava/08-icones/crava-icon-range.webp?v=9428c5954f","assets/games/crava/08-icones/crava-icon-rank.webp?v=c8e9aeb4b0","assets/games/crava/08-icones/crava-icon-spin.webp?v=99f8343931","assets/games/crava/08-icones/crava-icon-suit.webp?v=d6c44642c6","assets/games/na-manga/01-identidade/na-manga-icon-sm.webp?v=b5194036c1","assets/games/na-manga/01-identidade/na-manga-logo.webp?v=3ae837e94a","assets/games/na-manga/02-baralho/cartas/ace-spades-art-sm.webp?v=2cfbe64e1b","assets/games/na-manga/02-baralho/cartas/jack-clubs-sm.webp?v=08b08d461b","assets/games/na-manga/02-baralho/cartas/jack-diamonds-sm.webp?v=fc6d8eade4","assets/games/na-manga/02-baralho/cartas/jack-hearts-sm.webp?v=120ae9102f","assets/games/na-manga/02-baralho/cartas/jack-spades-sm.webp?v=5e6fbf3ee7","assets/games/na-manga/02-baralho/cartas/king-clubs-sm.webp?v=d7169efffb","assets/games/na-manga/02-baralho/cartas/king-diamonds-sm.webp?v=52b3f78a31","assets/games/na-manga/02-baralho/cartas/king-hearts-sm.webp?v=e8329c53a5","assets/games/na-manga/02-baralho/cartas/king-spades-sm.webp?v=1d7e36831b","assets/games/na-manga/02-baralho/cartas/queen-clubs-sm.webp?v=c9dce970cd","assets/games/na-manga/02-baralho/cartas/queen-diamonds-sm.webp?v=9347439ba8","assets/games/na-manga/02-baralho/cartas/queen-hearts-sm.webp?v=e8b8c2fe4d","assets/games/na-manga/02-baralho/cartas/queen-spades-sm.webp?v=51ad8bbcc1","assets/games/na-manga/02-baralho/na-manga-card-back.webp?v=d90a2153f7","assets/games/na-manga/06-capas/na-manga-sm.webp?v=72a95946c4","assets/games/na-manga/06-capas/na-manga-vertical-sm.webp?v=cbf9341455","assets/games/na-manga/07-interface/na-manga-ficha.webp?v=5f8f86d0a0","assets/games/na-manga/07-interface/na-manga-fundo.webp?v=c4cd503206","assets/games/na-manga/07-interface/na-manga-hero.webp?v=b9d0f5fe35","assets/games/na-manga/07-interface/trapaceira/na-manga-defeat.webp?v=10aacfb6e7","assets/games/na-manga/07-interface/trapaceira/na-manga-empty-room.webp?v=bc84196ee0","assets/games/na-manga/07-interface/trapaceira/na-manga-game-over.webp?v=4de2aa6bf4","assets/games/na-manga/07-interface/trapaceira/na-manga-loading.webp?v=18b0a450a4","assets/games/na-manga/07-interface/trapaceira/na-manga-tutorial.webp?v=49fea9e54d","assets/games/na-manga/07-interface/trapaceira/na-manga-victory.webp?v=305d53d9fe","assets/games/na-manga/08-icones/action-all-in.webp?v=6a6b8fefc0","assets/games/na-manga/08-icones/action-bet.webp?v=786cea2711","assets/games/na-manga/08-icones/action-bluff.webp?v=768853f347","assets/games/na-manga/08-icones/action-call.webp?v=6445222c31","assets/games/na-manga/08-icones/action-check.webp?v=ffb5fd7380","assets/games/na-manga/08-icones/action-fold.webp?v=2e07e105c8","assets/games/na-manga/08-icones/action-inspect.webp?v=d12294ba1b","assets/games/na-manga/08-icones/action-keep.webp?v=c385e38041","assets/games/na-manga/08-icones/action-raise.webp?v=64210c5e43","assets/games/na-manga/08-icones/action-skip-inspect.webp?v=d4b9f4212d","assets/games/na-manga/08-icones/action-swap.webp?v=1366d6c5c9","assets/games/na-manga/08-icones/badge-bluff.webp?v=49ff0490f5","assets/games/na-manga/08-icones/badge-inspect.webp?v=386bdb105e","assets/games/na-manga/08-icones/badge-real.webp?v=374ae8aefa","assets/games/na-manga/08-icones/badge-showdown.webp?v=95e90b42c5","assets/games/na-manga/08-icones/badge-winner.webp?v=26a173761a","assets/games/trambique.webp?v=0fdc82bb99","assets/illustrations/brilho.webp?v=a866e0b6ee","assets/illustrations/estouro.webp?v=67af875a63","assets/illustrations/faiscas.webp?v=393ec12494","assets/illustrations/ficha-sm.webp?v=a00674be95","assets/illustrations/naipe-copas.webp?v=8f7a8afb36","assets/illustrations/naipe-espadas.webp?v=7d4b928a86","assets/illustrations/naipe-ouros.webp?v=943e69987b","assets/illustrations/naipe-paus.webp?v=58d32a01f7","assets/illustrations/reticula.webp?v=4969e7b92a","assets/illustrations/risco.webp?v=cd8a5fd9f9","assets/mascots/apresentando-sm.webp?v=15e3441766","assets/mascots/bracos-cruzados.webp?v=6563e0c16f","assets/mascots/cartas-na-mao.webp?v=7d06bc1efb","assets/mascots/gargalhada-sm.webp?v=1222cab88f","assets/mascots/joinha-sm.webp?v=9cd696cf6a","assets/mascots/oculos-escuros-sm.webp?v=e0938562a2","assets/mascots/pensativo-sm.webp?v=4ba11aed2d"], ...CODE]);

// A página guardada e o código dela entram juntos: a cópia de index.html nunca aponta para um
// arquivo de código que não está guardado (abrir sem internet não fica em tela vazia).
self.addEventListener("install", (event) => {
  event.waitUntil(
    Promise.all([
      // Pede "./" (onde o app é publicado, index.html pode redirecionar para lá) e guarda como
      // resposta nova, sem marca de redirecionamento (que o navegador recusa numa navegação).
      fetch("./", { cache: "no-cache" }).then((response) => {
        if (!response.ok) throw new Error(`index.html: ${response.status}`);
        const page = new Response(response.body, {
          status: response.status,
          headers: { "Content-Type": response.headers.get("Content-Type") ?? "text/html" },
        });
        return caches.open(PAGES).then((cache) => cache.put("./index.html", page));
      }),
      caches.open(FILES).then((cache) => cache.addAll(CODE.map((file) => `./${file}`))),
    ]).then(() => self.skipWaiting()),
  );
});

/** Caminho relativo ao app (assets/x.webp?v=...), igual ao que o build lista. */
function relative(url) {
  const base = new URL("./", self.location.href).pathname;
  const { pathname, search } = new URL(url);
  return decodeURI(pathname.startsWith(base) ? pathname.slice(base.length) : pathname) + search;
}

async function prune() {
  const keys = await caches.keys();
  await Promise.all(
    keys
      .filter((key) => key.startsWith("barala-pages-") && key !== PAGES)
      .map((key) => caches.delete(key)),
  );
  const files = await caches.open(FILES);
  for (const request of await files.keys()) {
    const path = relative(request.url);
    if (path.startsWith("splash/")) continue;
    if (!KEEP.has(path)) await files.delete(request);
  }
}

self.addEventListener("activate", (event) => {
  event.waitUntil(prune().then(() => self.clients.claim()));
});

/**
 * Página: sempre da rede quando há rede, por mais lenta que esteja (nunca uma versão velha na
 * tela). A cópia guardada só abre o app sem internet (a rede falhou de vez).
 */
function page(event) {
  const request = event.request;
  let saved;
  // Mantém o service worker vivo até a cópia nova ficar guardada, mesmo depois de responder.
  event.waitUntil(new Promise((done) => (saved = done)));
  return fetch(request).then(
    (response) => {
      saved(
        response && response.ok && !response.redirected
          ? caches.open(PAGES).then((cache) => cache.put("./index.html", response.clone()))
          : undefined,
      );
      return response;
    },
    (error) => {
      saved(undefined);
      return caches
        .open(PAGES)
        .then((cache) => cache.match("./index.html"))
        .then((cached) => {
          if (cached) return cached;
          throw error;
        });
    },
  );
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(page(event));
    return;
  }

  if (/\/(assets|splash|bundle)\//.test(url.pathname)) {
    event.respondWith(
      caches.open(FILES).then(async (cache) => {
        const cached = await cache.match(request);
        // Endereço com hash (bundle/ ou ?v=) nunca muda de conteúdo: nada a conferir.
        if (cached && (url.pathname.includes("/bundle/") || url.searchParams.has("v")))
          return cached;
        const network = fetch(request)
          .then((response) => {
            if (response && response.ok) cache.put(request, response.clone());
            return response;
          })
          .catch(() => cached || Response.error());
        if (!cached) return network;
        event.waitUntil(network.then(() => undefined));
        return cached;
      }),
    );
  }
});
