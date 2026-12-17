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
const VERSION = "mxryt7qd";
const PAGES = `barala-pages-${VERSION}`;
const FILES = "barala-images-v1";
/** Arquivos do código desta versão (bundle/, nomes com hash), gerados no build. */
const CODE = ["bundle/AppShell-CNQFtiDP.css","bundle/AppShell-C_DPk--a.js","bundle/AssetSlot-CV_Qs9ri.js","bundle/AssetSlot-Wlir_QTn.css","bundle/BotLevelPick-bjEWFvP5.js","bundle/CasualStats-Rf3v_P9O.js","bundle/Checkout-CSBwp82s.js","bundle/Checkout-DHeU-RKi.css","bundle/Chip-B2hBg8MC.js","bundle/Chip-BM9Kklgp.css","bundle/CompetitiveLobby-DTygILxg.js","bundle/CompetitiveMangaScreen--CpkSxxc.js","bundle/CompetitiveMangaScreen-C6Yj9Pn4.css","bundle/CompetitiveSummary-8AAPtI3l.js","bundle/ConfirmDialog-BTGN3M3s.css","bundle/ConfirmDialog-QHSD3gV4.js","bundle/CosmeticPreview-BUOHRHGf.js","bundle/CosmeticPreview-D0qW4muC.css","bundle/CravaTable-C-PttTtz.js","bundle/CravaTable-DoQ_y1Yt.css","bundle/CravaTableScreen-BIqQTnp4.css","bundle/CravaTableScreen-BVt5QhtU.js","bundle/EmptyState-CB3v6HtG.js","bundle/EmptyState-Cfdu-tKZ.css","bundle/EventView-BwPsoAbg.js","bundle/EventView-tTytQ5pv.css","bundle/EventsListView-BQrKfPvV.js","bundle/EventsListView-sy1i7Pt_.css","bundle/ExitSummary-EWBEmNnE.js","bundle/ExitSummary-k-khseHU.css","bundle/ExitSummarySheet-DXkUFRDP.js","bundle/Fit-Udbf0Wwt.js","bundle/FriendsView-BOgFLho6.js","bundle/FriendsView-DcegsKD1.css","bundle/GameBox-CAa0ADca.js","bundle/GameBox-ytebGCJk.css","bundle/GameDetail-2OyGURVs.js","bundle/GameDetail-DhSJYQlf.css","bundle/GameGrid-BWg4TrYR.css","bundle/GameGrid-uWf4e-ci.js","bundle/GameLobby-3eFFyeVl.js","bundle/GameLobby-CZNIGZ-u.css","bundle/GamePage-B8Xd6msn.js","bundle/GamePage-CQuJJz5K.css","bundle/GameResult-5SlQrEGx.js","bundle/GameResult-CPnDahke.css","bundle/GameTitle-BkxONDtU.css","bundle/GameTitle-CQ9gLpZr.js","bundle/JoinPreview-CUpp__C4.js","bundle/LeaveTable-BqYV-8IQ.js","bundle/LeaveTable-DCnj8Xou.css","bundle/LevelBar-ByOeDARx.js","bundle/LevelBar-EGOn2x-J.css","bundle/Logo-D5P8z4Jf.css","bundle/Logo-Dd1WTHPC.js","bundle/MatchGate-C60dOdSk.js","bundle/NameColor-CSA5HwDb.css","bundle/NameColor-yksdU6XK.js","bundle/NotificationsList-BNW7lL5A.css","bundle/NotificationsList-D2u3_q1H.js","bundle/OnlineLobby-DsM7hwFb.css","bundle/OnlineLobby-gbiz5Yfo.js","bundle/PageHeader-BGOTLLSS.js","bundle/PageHeader-Ca5Esk3X.css","bundle/PageIntro-DemOhpV8.css","bundle/PageIntro-Di6mXfkb.js","bundle/Panel-CNJJxpkF.css","bundle/Panel-Cn2bOX7l.js","bundle/PersonRow-BvVFth6x.css","bundle/PersonRow-CZlLjcWM.js","bundle/PlayButton-CyWAG01u.js","bundle/PlayerAvatar-D0MwiXva.js","bundle/PlayerAvatar-raLl7wD7.css","bundle/PlayerCard-DYZVg_p5.css","bundle/PlayerCard-i8yjF_Yy.js","bundle/RealMoneyNotice-Cc0a9LBy.css","bundle/RealMoneyNotice-DAa7CL2q.js","bundle/Shape-0SdjXyln.css","bundle/Shape-C8zDFH90.js","bundle/ShareSheet-CGZtfHJn.js","bundle/ShareSheet-D-liEp9z.css","bundle/Sheet-9n0ZSv4r.js","bundle/Sheet-DZXMXH6l.css","bundle/SiteHeader-7eLtJlmK.css","bundle/SiteHeader-C77HfTN2.js","bundle/Social-CLDNaVdS.css","bundle/Social.module-DOchL94i.js","bundle/StatCard-CyaxwcrJ.js","bundle/StatCard-D1q2IpDV.css","bundle/StatusPage-D5Fe6t1M.js","bundle/StatusPage-DsU5rnyo.css","bundle/Suit-BS4J9tFa.js","bundle/TableKeys-C0r6bZWa.css","bundle/TableKeys-ziUCyd2q.js","bundle/TextField-ClpimDgK.css","bundle/TextField-DWdPRef4.js","bundle/TitleBadge-Cf4haIUa.js","bundle/TitleBadge-URSNT0tl.css","bundle/Toast-B61D6qGu.css","bundle/Toast-B_VplOZg.js","bundle/Trapaceira-Bc1z0O2k.js","bundle/Trapaceira-Cbcfif8o.css","bundle/WaitingRoom-DvhF2vFM.css","bundle/WaitingRoom-oeoxIeuK.js","bundle/WalletView-BBwScHSQ.css","bundle/WalletView-BvXxC8zZ.js","bundle/accountHistory-0IGLvbuQ.js","bundle/achievements-CAZJA-ko.js","bundle/achievements-CQJ5SY0e.js","bundle/anybody-latin-standard-italic-VJp6fCPH.woff2","bundle/anybody-latin-standard-normal-CHqbGEEr.woff2","bundle/api-CCqfd5z9.js","bundle/api-CDDJenO7.js","bundle/api-DMZ9vPKI.js","bundle/arrow-left-FYdl7zVo.js","bundle/arrow-right-DKSNue6i.js","bundle/assets-ClD6gR5b.js","bundle/assets-CnjuJ4Y7.js","bundle/botLevel-CwZdOV7X.js","bundle/botLevel-DtiQiNUt.css","bundle/check-BFR1G-wq.js","bundle/chevron-left-3Go39iSf.js","bundle/chevron-right-D9yEWYGi.js","bundle/chips-rxhePBNh.js","bundle/circle-check-CQiddrtl.js","bundle/copy-C7_EVzuH.js","bundle/createLucideIcon-DtaL-j-D.js","bundle/ellipsis-c2DfY5HI.js","bundle/eventArt-d4psDAYU.js","bundle/events-Dq_qs2UJ.js","bundle/exitSummary-DGIKGA3u.js","bundle/eye-Dgb5LEHw.js","bundle/eye-off-CPp9Xgug.js","bundle/features-DW6GnZKI.js","bundle/format-62JVuRNG.js","bundle/format-CVZCEW3n.js","bundle/gabarito-latin-wght-normal-ZpvQqcqY.woff2","bundle/game-assets-C03aIqZF.js","bundle/games-CGF3bynF.js","bundle/graduation-cap-CEHH6frm.js","bundle/hooks-CXbRxJRo.js","bundle/images-CMSnbiAW.js","bundle/index-DD_3JJLb.css","bundle/index-giYcqQuh.js","bundle/info-B-zugjW0.js","bundle/lastGame-DCZN2soO.js","bundle/layers-CF55qK8r.js","bundle/layout-B8D2h2Ht.js","bundle/layout-Dr7Pk90q.css","bundle/layout-hNn6lAEx.js","bundle/ledger-BPpnromx.js","bundle/listNames-CSOT8PrK.js","bundle/localHistory-B2qJ5EhT.js","bundle/localHistory-CCx7059g.js","bundle/lock-CTo0qAtH.js","bundle/log-in-C1f922kU.js","bundle/log-out-8a1PgBOa.js","bundle/model-CSrL4MGW.js","bundle/narration-CTXzi71x.js","bundle/navigation-eixo49fz.js","bundle/navigation-hxeSGHLc.css","bundle/next-image-DtYPrcGP.js","bundle/next-navigation-Dvt2COkc.js","bundle/not-found-CVNodJ4S.js","bundle/observers-BGMqQBGf.js","bundle/page-277-Zdrz.css","bundle/page-3xeSUn8-.css","bundle/page-68x5QffQ.js","bundle/page-7nKxQ5eh.css","bundle/page-B2UdSBnu.js","bundle/page-B5awEg3_.js","bundle/page-BC9_BuB8.js","bundle/page-BGv14Q6G.js","bundle/page-BIzoRsIl.js","bundle/page-BJwBRzgl.css","bundle/page-BNauVJPK.js","bundle/page-BOkso49w.js","bundle/page-BjjW2E55.css","bundle/page-BjnatRRp.js","bundle/page-BkKp-E3W.js","bundle/page-BkmXsnJk.js","bundle/page-C5InBRbG.js","bundle/page-CEdOqdLn.js","bundle/page-CMUg7Eqj.css","bundle/page-CQMbnpsP.js","bundle/page-CTiaeKqd.js","bundle/page-CUGS6ujP.css","bundle/page-CWY2ZOjY.css","bundle/page-CdLPBOMf.js","bundle/page-CdV7XpCW.css","bundle/page-CesX7sOa.js","bundle/page-Cf35zoDf.css","bundle/page-Cgfl1xJi.js","bundle/page-ChoqM9ZG.css","bundle/page-CvNL9TSZ.js","bundle/page-CvRqmhTy.js","bundle/page-Cw1VDcc9.js","bundle/page-CyQDJDP4.js","bundle/page-D29L7T7Q.js","bundle/page-D54ELKcF.css","bundle/page-D6uTlWJn.js","bundle/page-D9PN9O42.js","bundle/page-DALZoZ0k.css","bundle/page-DWu7EPpZ.css","bundle/page-Ddw-wMpT.css","bundle/page-DiMsO4SL.js","bundle/page-DjhW7e-5.js","bundle/page-DtKY6XFx.css","bundle/page-G8VUYIZ1.js","bundle/page-GUnJ7Q8L.js","bundle/page-IdTnWrTK.js","bundle/page-K1kO0Elp.js","bundle/page-L5hf7bPf.js","bundle/page-MSWTFNbq.css","bundle/page-OME7TBJl.js","bundle/page-SX5EdAOq.js","bundle/page-VfhpRuph.js","bundle/page-ZjmCdJJC.css","bundle/page-cfEbIra0.js","bundle/page-i_aOskpb.js","bundle/page-kzuEd9NH.css","bundle/page-lyTlQ0At.js","bundle/page-tc-dWm6P.js","bundle/page-w-vU1uEy.css","bundle/page-z34KIlnr.js","bundle/play-DKz_tHBL.js","bundle/plus-D9kq9XNx.js","bundle/progress-PZXuTHsB.js","bundle/radioKeys-IAvD4uK5.js","bundle/random-B_g1VFgO.js","bundle/ranking-BboNiaYp.js","bundle/ranking-D54klyLR.js","bundle/refresh-cw-Rg2CJs6Z.js","bundle/rolldown-runtime-BLXQ4ufn.js","bundle/rotate-ccw-CZtJWHz3.js","bundle/routes-BOfRwTa4.js","bundle/routes-f8daSSl9.js","bundle/routes-h5WW0GdS.js","bundle/rules-Dz_J2LaV.js","bundle/search-HadR5WjN.js","bundle/settlement-CB81Y8st.css","bundle/settlement-DN32ASwF.js","bundle/shield-check-B3eXTMVa.js","bundle/social-rlR0GnpT.js","bundle/sparkles-COYU7eyh.js","bundle/stakes-BWHUg1-p.js","bundle/steps-By2f8wR7.js","bundle/steps-CpTFBCWN.js","bundle/steps-CuffVOGg.css","bundle/store-BeN428is.js","bundle/theme-CHOGFFZS.js","bundle/tourState-CCuJU7-5.js","bundle/trash-CeBHWxD_.js","bundle/trophy-DZykTkBO.js","bundle/ui-Bo4kR5hw.js","bundle/useSeatedTable-IDdXfHqO.js","bundle/volume-x-D4lnd1Vh.js","bundle/walletReport-Bh5Mh5-s.js","bundle/walletReport-DzXO9bFK.js","bundle/welcomeBonus-D5lxhiP-.js","bundle/x-5qygBYll.js","bundle/zap-BfXW3G9R.js"];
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
