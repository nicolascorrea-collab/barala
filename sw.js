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
const VERSION = "mxh9tbge";
const PAGES = `barala-pages-${VERSION}`;
const FILES = "barala-images-v1";
/** Arquivos do código desta versão (bundle/, nomes com hash), gerados no build. */
const CODE = ["bundle/AppShell-B7JTe7RL.js","bundle/AppShell-C3yw-uAv.css","bundle/AssetSlot-Dwl6hxmM.js","bundle/AssetSlot-Wlir_QTn.css","bundle/BackLink-BooJrPSJ.js","bundle/BotLevelPick-_6epQBXm.js","bundle/Checkout-0z0-uruY.js","bundle/Checkout-CwcXs4gx.css","bundle/Chip-BFgfAPwY.js","bundle/Chip-BM9Kklgp.css","bundle/CompetitiveLobby-6GK5ydfb.js","bundle/CompetitiveMangaScreen-BuI_Aram.css","bundle/CompetitiveMangaScreen-C4sxTKJ_.js","bundle/CompetitiveStats-CldU2uPA.js","bundle/CompetitiveStats-D9ytc7UN.css","bundle/CompetitiveSummary-DI5kAjzX.js","bundle/ConfirmDialog-BTGN3M3s.css","bundle/ConfirmDialog-pcVKiqZG.js","bundle/CosmeticPreview-D0qW4muC.css","bundle/CosmeticPreview-vHAF-beI.js","bundle/CravaTable-DIJLXYuY.js","bundle/CravaTable-DNGYup7Q.css","bundle/Dealer-BKwfsorT.js","bundle/Dealer-Cxv4sKGV.css","bundle/EmptyState-Cfdu-tKZ.css","bundle/EmptyState-Iih-KRZu.js","bundle/EventView-C3LDkufb.js","bundle/EventView-tTytQ5pv.css","bundle/EventsListView-BD75V5ZO.js","bundle/EventsListView-sy1i7Pt_.css","bundle/ExitSummary-B8RQcKf6.js","bundle/ExitSummary-k-khseHU.css","bundle/ExitSummarySheet-B1zKz0U2.js","bundle/ExitSummarySheet-zzwiZYUp.js","bundle/Fit-BokeKMrR.js","bundle/FriendsView-B3JmTEHs.js","bundle/FriendsView-DcegsKD1.css","bundle/GameDetail-DhSJYQlf.css","bundle/GameDetail-fhR0k4Ns.js","bundle/GameGrid-9Dh1hFs3.js","bundle/GameGrid-DoTegV5K.css","bundle/GameLobby-0JsnAfX1.js","bundle/GameLobby-BVgUPpN8.css","bundle/GameResult-BO15A9n3.js","bundle/GameResult-Cj_LqmAq.css","bundle/GameTitle-D3agWfgX.css","bundle/GameTitle-DY3AeJHc.js","bundle/GameView-CRRMa5cp.js","bundle/GameView-DWu7EPpZ.css","bundle/GamesCatalog-2ISUzMVn.css","bundle/GamesCatalog-DwBCghUm.js","bundle/GuidedTour-GZZawGNk.js","bundle/GuidedTour-xrfsGUYO.css","bundle/InviteFriendsButton-BDVBdnuv.js","bundle/LeaveTable-BMSdCREb.css","bundle/LeaveTable-BvZXLCMz.js","bundle/LevelBar-BdWkg85I.js","bundle/LevelBar-EGOn2x-J.css","bundle/Logo-CEcD_PLp.js","bundle/Logo-D5P8z4Jf.css","bundle/MatchGate-EwDoTmB8.js","bundle/MysteryCover-Cyo4VgB3.js","bundle/MysteryCover-DpwjHM_h.css","bundle/NameColor-CSA5HwDb.css","bundle/NameColor-ddvGMKWM.js","bundle/NotificationsList-BNW7lL5A.css","bundle/NotificationsList-DyDFAEDv.js","bundle/PageHeader-Ca5Esk3X.css","bundle/PageHeader-Dc_4aOc5.js","bundle/PageIntro-DA-shuRE.js","bundle/PageIntro-DemOhpV8.css","bundle/Panel-CNJJxpkF.css","bundle/Panel-DBn4YnvB.js","bundle/PersonRow-BvVFth6x.css","bundle/PersonRow-DECUfWet.js","bundle/PlayButton-QsA8XoqF.js","bundle/PlayerAvatar-DTNxsx2i.js","bundle/PlayerAvatar-raLl7wD7.css","bundle/PlayerCard-DYZVg_p5.css","bundle/PlayerCard-j9WuuUnx.js","bundle/PlayingCard-Cb0RBb01.css","bundle/PlayingCard-ko7YMP2Z.js","bundle/RealMoneyNotice-BnqpHFw-.js","bundle/RealMoneyNotice-Cc0a9LBy.css","bundle/Shape-0SdjXyln.css","bundle/Shape-ClGMfJDd.js","bundle/ShareSheet-Cd5iOQGi.js","bundle/Sheet-C_S5xVPW.js","bundle/Sheet-DZXMXH6l.css","bundle/SiteHeader-BDOIBKRV.css","bundle/SiteHeader-CYAyeEOR.js","bundle/Social-CLDNaVdS.css","bundle/Social.module-DOchL94i.js","bundle/SocialPanel-BpK9468h.js","bundle/SocialPanel-e55KCzmu.css","bundle/StatCard-BMPmzfla.js","bundle/StatCard-D1q2IpDV.css","bundle/StatusPage-4iDExmWz.js","bundle/StatusPage-DsU5rnyo.css","bundle/StuckTable-9tPfeAF8.js","bundle/StuckTable-D-Vcutxu.css","bundle/Suit-CFWlq5rH.js","bundle/TextField-ClpimDgK.css","bundle/TextField-DugqFSwZ.js","bundle/TitleBadge-URSNT0tl.css","bundle/TitleBadge-cC0K2Sz0.js","bundle/Toast-B61D6qGu.css","bundle/Toast-SFfQ8P3e.js","bundle/Trapaceira-BVjFy4nm.css","bundle/Trapaceira-BZWXoNGl.js","bundle/WaitingRoom-CmcGlkMy.css","bundle/WaitingRoom-DE-7cACI.js","bundle/WalletView-BBwScHSQ.css","bundle/WalletView-VtQTCnVP.js","bundle/achievements-B6-NJugc.js","bundle/achievements-HHgZ4b3g.js","bundle/anybody-latin-standard-italic-VJp6fCPH.woff2","bundle/anybody-latin-standard-normal-CHqbGEEr.woff2","bundle/api-DAgyZ_-3.js","bundle/api-DnvNuJd5.js","bundle/api-guXvTbJ4.js","bundle/armchair-B3PO9NW9.js","bundle/arrow-left-CbWeu18F.js","bundle/arrow-right-D6Or1wB8.js","bundle/assets-ClD6gR5b.js","bundle/assets-CudJgfaH.js","bundle/bell-oImC-2eo.js","bundle/bot-CEurW-BN.js","bundle/botLevel-R2CZAPz7.js","bundle/bots-Df5FPwnh.js","bundle/check-WsJKlp1M.js","bundle/chevron-down-Ciky_051.js","bundle/chevron-left-D99j45CO.js","bundle/chevron-right-B97lTK0A.js","bundle/chips-BpVARB2j.js","bundle/circle-check-fuxNdAmb.js","bundle/coins-8OwYZu9D.js","bundle/config-BBBhHu9g.js","bundle/copy-Bt9BFm94.js","bundle/createLucideIcon-BtEboODM.js","bundle/crown-JFEnTx1F.js","bundle/ellipsis-Bclv1xAZ.js","bundle/eventArt-d4psDAYU.js","bundle/events-CpU0fESw.js","bundle/exitSummary-90ovj-pk.js","bundle/exitSummary-DLtBzHxF.js","bundle/eye-CA05GNXG.js","bundle/eye-off-DVQ4_YJq.js","bundle/faces-Bwh_dAoA.js","bundle/features-U8P8AgWC.js","bundle/format-62JVuRNG.js","bundle/format-CVZCEW3n.js","bundle/gabarito-latin-wght-normal-ZpvQqcqY.woff2","bundle/game-assets-C03aIqZF.js","bundle/graduation-cap-CT7RheK-.js","bundle/hooks-DMQdHG5U.js","bundle/images-CMSnbiAW.js","bundle/index-BBJcm6A3.css","bundle/index-BmJTohxZ.js","bundle/info-DJapnIGF.js","bundle/key-round-CPw3_foI.js","bundle/layers-C3WCSD6s.js","bundle/layout-5OZl6VRz.js","bundle/layout-CpwrDmXu.js","bundle/layout-Dr7Pk90q.css","bundle/ledger-xDu_Pz3x.js","bundle/listNames-CSOT8PrK.js","bundle/localHistory-BgzyjqwO.js","bundle/localHistory-CrNzIG9U.js","bundle/lock-Bx0tKYMS.js","bundle/log-in-BMz7xQZZ.js","bundle/log-out--BmHTe3_.js","bundle/narration-kkXKDczA.js","bundle/navigation-CblpIi1m.js","bundle/navigation-hxeSGHLc.css","bundle/next-image-oM7kA510.js","bundle/next-navigation-CvMaxGXn.js","bundle/not-found-DXc2KPAr.js","bundle/observers-BLACiyiW.js","bundle/page-277-Zdrz.css","bundle/page-6hDUcnrn.js","bundle/page-7nKxQ5eh.css","bundle/page-B-UoCSse.js","bundle/page-B2NR6tvr.js","bundle/page-BIqQTnp4.css","bundle/page-BJwBRzgl.css","bundle/page-BRaDpWZ9.js","bundle/page-BVdmMC7e.js","bundle/page-Bj3gRcyo.js","bundle/page-BjjW2E55.css","bundle/page-BkU1bOjV.js","bundle/page-BmEk02G1.js","bundle/page-BmyWTfwh.css","bundle/page-BtowG8FO.js","bundle/page-Bw5OO8T2.js","bundle/page-Bx27HGQ1.js","bundle/page-BxoLgcLC.js","bundle/page-ByCrMl3C.js","bundle/page-CEUxTDoC.js","bundle/page-CNIXsb15.js","bundle/page-CQd4hVZS.js","bundle/page-CTEjEc59.js","bundle/page-CWY2ZOjY.css","bundle/page-C_x8_ZO8.js","bundle/page-CdV7XpCW.css","bundle/page-ChoqM9ZG.css","bundle/page-Civ6vzjy.css","bundle/page-Cv_0vhB1.js","bundle/page-DALZoZ0k.css","bundle/page-DE2Zw521.js","bundle/page-DGfraQ52.js","bundle/page-DIsICpqo.js","bundle/page-DKQpU65L.js","bundle/page-DLtv0kaF.js","bundle/page-DMlDUu6b.js","bundle/page-DNQCPSJM.js","bundle/page-DNr0Ljc0.js","bundle/page-DQ-uK5Tm.js","bundle/page-DbSD7QmA.js","bundle/page-DbtnMtG-.js","bundle/page-Dd8oCr7-.css","bundle/page-Ddw-wMpT.css","bundle/page-Dgo5jr2M.js","bundle/page-Dhp6vlC0.js","bundle/page-DrOonXze.js","bundle/page-DtKY6XFx.css","bundle/page-FFulJ1YS.js","bundle/page-IugAOT1t.js","bundle/page-MSWTFNbq.css","bundle/page-QNDdG2QE.css","bundle/page-YAqRQqlO.js","bundle/page-ZLbdxAl7.css","bundle/page-ZjmCdJJC.css","bundle/page-b-lx7NaL.css","bundle/page-kzuEd9NH.css","bundle/page-p9-ndLjV.js","bundle/page-pnTQEKkm.js","bundle/page-sWDZ6w9X.css","bundle/page-tgzQtOye.js","bundle/page-w-vU1uEy.css","bundle/page-xIjYx6tx.js","bundle/play-D_CMy_xf.js","bundle/plus-C6FE89S_.js","bundle/protocol-BkYDlLAV.js","bundle/radioKeys-IAvD4uK5.js","bundle/random-B_g1VFgO.js","bundle/ranking-CVnkIFW8.js","bundle/ranking-D54klyLR.js","bundle/renderShareCard-CusrqZX6.js","bundle/renderShareCard-D-liEp9z.css","bundle/rolldown-runtime-BLXQ4ufn.js","bundle/rotate-ccw-BPz5qpB9.js","bundle/routes-CWlD5Hvc.js","bundle/routes-f8daSSl9.js","bundle/routes-h5WW0GdS.js","bundle/rules-Dz_J2LaV.js","bundle/search-BQrNfTyc.js","bundle/shareImage-D5m1dOjr.js","bundle/shield-check-D-KqA6Fk.js","bundle/social-DxvD6rW3.js","bundle/sparkles-CwIzsiJr.js","bundle/store-BPLU7haL.js","bundle/theme-CHOGFFZS.js","bundle/tourState-BKoPlDHe.js","bundle/trash-B6tMsTG2.js","bundle/trophy-wPgp2rDv.js","bundle/ui-DGjD93xO.js","bundle/useSeatedTable-CbBTSdDC.js","bundle/volume-x-CCV3HYj1.js","bundle/walletReport-DFwIxcIe.js","bundle/x-DwQ6wxw6.js","bundle/zap-BkPuzDNk.js"];
/** Endereços (caminho + ?v=) das imagens e do código desta versão, gerados no build. */
const KEEP = new Set([...["assets/brand/logo-cabecalho-sm.webp?v=6d91825cd1","assets/brand/logo-placa.webp?v=44237dc415","assets/brand/logo-principal-naipes.webp?v=f0cdc0c277","assets/brand/logo-principal-slogan.webp?v=ca445173c3","assets/brand/logotipo-contorno.webp?v=9b4e383c0c","assets/brand/logotipo-creme-sm.webp?v=c21259a52f","assets/brand/logotipo-tinta.webp?v=0ee0a33094","assets/brand/og-image.jpg?v=640fdbfedc","assets/brand/simbolo-cor.webp?v=d71169e8f3","assets/brand/simbolo-creme.webp?v=8b2105a9cb","assets/cards/verso.webp?v=6b728a460f","assets/colecoes/classics/moldura-acid-lime.webp?v=9000370292","assets/colecoes/classics/moldura-black-ink.webp?v=878b8433e2","assets/colecoes/classics/moldura-bubblegum.webp?v=5052b32b70","assets/colecoes/classics/moldura-hot-tomato.webp?v=ea71f18d69","assets/colecoes/classics/moldura-original.webp?v=0d20d2d42b","assets/colecoes/dono-do-baralho/owner-exclusive-avatar-frame.webp?v=e733ef8d37","assets/colecoes/dono-do-baralho/owner-exclusive-avatar.webp?v=b8f5b496c2","assets/colecoes/dono-do-baralho/owner-exclusive-card-back.webp?v=8bcd190e5a","assets/colecoes/dono-do-baralho/owner-exclusive-chip.webp?v=bf49339ec8","assets/eventos/natal-2026/caixa-aberta.webp?v=07516d7cdf","assets/eventos/natal-2026/caixa-fechada.webp?v=b25ca3d843","assets/eventos/natal-2026/christmas-2026-avatar-frame.webp?v=918878a164","assets/eventos/natal-2026/christmas-2026-avatar.webp?v=747c62e73e","assets/eventos/natal-2026/christmas-2026-card-back.webp?v=454f775582","assets/eventos/natal-2026/christmas-2026-chip.webp?v=917b6063b9","assets/games/21-sujo/01-identidade/21-sujo-icon-sm.webp?v=7b1c975d97","assets/games/21-sujo/01-identidade/21-sujo-logo.webp?v=fbe0085e13","assets/games/21-sujo/02-baralho/21-sujo-card-back.webp?v=082c0b5a28","assets/games/21-sujo/02-baralho/ace-spades-art.webp?v=28002b5838","assets/games/21-sujo/02-baralho/copas/jack-hearts.webp?v=d6cea8c625","assets/games/21-sujo/02-baralho/copas/king-hearts.webp?v=09f8f959cf","assets/games/21-sujo/02-baralho/copas/queen-hearts.webp?v=c6dd08d0e0","assets/games/21-sujo/02-baralho/espadas/jack-spades.webp?v=a0abf1142f","assets/games/21-sujo/02-baralho/espadas/king-spades.webp?v=1b8633238b","assets/games/21-sujo/02-baralho/espadas/queen-spades.webp?v=5be9d5ab9c","assets/games/21-sujo/02-baralho/ouros/jack-diamonds.webp?v=907d62a3c8","assets/games/21-sujo/02-baralho/ouros/king-diamonds.webp?v=ce241774fa","assets/games/21-sujo/02-baralho/ouros/queen-diamonds.webp?v=8c1177510a","assets/games/21-sujo/02-baralho/paus/jack-clubs.webp?v=76763444bc","assets/games/21-sujo/02-baralho/paus/king-clubs.webp?v=ad17b3489f","assets/games/21-sujo/02-baralho/paus/queen-clubs.webp?v=632fb2a1f9","assets/games/21-sujo/03-acoes/action-hit.webp?v=12aab35fa4","assets/games/21-sujo/03-acoes/action-shield.webp?v=649f4a7645","assets/games/21-sujo/03-acoes/action-stand.webp?v=32b5f0d5b1","assets/games/21-sujo/03-acoes/action-swap.webp?v=7012ca0cb4","assets/games/21-sujo/04-dealer/dealer-bluff.webp?v=6a296939fd","assets/games/21-sujo/04-dealer/dealer-bust.webp?v=efc0e77e80","assets/games/21-sujo/04-dealer/dealer-idle.webp?v=372ec7da44","assets/games/21-sujo/04-dealer/dealer-lose.webp?v=175352ae65","assets/games/21-sujo/04-dealer/dealer-smug.webp?v=7f1233e83b","assets/games/21-sujo/04-dealer/dealer-surprised.webp?v=a29b45e403","assets/games/21-sujo/04-dealer/dealer-win.webp?v=59244f9e3a","assets/games/21-sujo/05-selos/badge-21.webp?v=31d3cdf9c0","assets/games/21-sujo/05-selos/badge-bust.webp?v=7a1d6da205","assets/games/21-sujo/05-selos/badge-shield.webp?v=f16e0b5309","assets/games/21-sujo/05-selos/badge-swap.webp?v=4074a2e75d","assets/games/21-sujo/05-selos/badge-win.webp?v=06b7771cdf","assets/games/21-sujo/06-capas/21-sujo-sm.webp?v=7e231316f9","assets/games/21-sujo/06-capas/21-sujo-vertical-sm.webp?v=23abfb0ac9","assets/games/21-sujo/07-interface/21-sujo-empty-room.webp?v=e299bf5477","assets/games/21-sujo/07-interface/21-sujo-ficha-sm.webp?v=7b547a1b3f","assets/games/21-sujo/07-interface/21-sujo-hero.webp?v=b21bf48a38","assets/games/21-sujo/07-interface/21-sujo-loading.webp?v=9564473da5","assets/games/21-sujo/07-interface/21-sujo-tutorial-sm.webp?v=6ce9c39457","assets/games/alibi.webp?v=3f306f5030","assets/games/crava/01-identidade/crava-game-icon-sm.webp?v=75cfff34b8","assets/games/crava/01-identidade/crava-logo-mono-dark.webp?v=2f9140e778","assets/games/crava/01-identidade/crava-logo-mono-light.webp?v=c1cfb2b086","assets/games/crava/01-identidade/crava-logo-primary.webp?v=ae2d6c207a","assets/games/crava/02-baralho/crava-card-back.webp?v=8f5c0066b4","assets/games/crava/06-capas/crava-vertical-sm.webp?v=ebc810b856","assets/games/crava/07-interface/crava-ficha.webp?v=27c39a5bbe","assets/games/crava/07-interface/crava-hero.webp?v=aeeed519c1","assets/games/crava/07-interface/maestro/crava-maestro-defeat.webp?v=8b31fe67e6","assets/games/crava/07-interface/maestro/crava-maestro-empty-room.webp?v=f5a7bb428d","assets/games/crava/07-interface/maestro/crava-maestro-game-over.webp?v=d0ae94cc42","assets/games/crava/07-interface/maestro/crava-maestro-loading.webp?v=aa68e505c4","assets/games/crava/07-interface/maestro/crava-maestro-primary.webp?v=780c37ba4a","assets/games/crava/07-interface/maestro/crava-maestro-reveal.webp?v=4c46bbdc37","assets/games/crava/07-interface/maestro/crava-maestro-tutorial.webp?v=3c7857eed7","assets/games/crava/07-interface/maestro/crava-maestro-victory.webp?v=0d9df9b520","assets/games/crava/08-icones/crava-icon-color.webp?v=5465dd90dd","assets/games/crava/08-icones/crava-icon-eliminated.webp?v=97fc905f2b","assets/games/crava/08-icones/crava-icon-exact-card.webp?v=11b08e23d1","assets/games/crava/08-icones/crava-icon-figures.webp?v=3b6df60acc","assets/games/crava/08-icones/crava-icon-hit.webp?v=e0bf808afa","assets/games/crava/08-icones/crava-icon-parity.webp?v=e00e5d8726","assets/games/crava/08-icones/crava-icon-perfect-hit.webp?v=bf2d494090","assets/games/crava/08-icones/crava-icon-podium.webp?v=02f2ec8157","assets/games/crava/08-icones/crava-icon-range.webp?v=9428c5954f","assets/games/crava/08-icones/crava-icon-rank.webp?v=c8e9aeb4b0","assets/games/crava/08-icones/crava-icon-spin.webp?v=99f8343931","assets/games/crava/08-icones/crava-icon-suit.webp?v=d6c44642c6","assets/games/golpe-de-estado.webp?v=9a99ded017","assets/games/na-manga/01-identidade/na-manga-icon-sm.webp?v=b5194036c1","assets/games/na-manga/01-identidade/na-manga-logo.webp?v=3ae837e94a","assets/games/na-manga/02-baralho/cartas/ace-spades-art-sm.webp?v=2cfbe64e1b","assets/games/na-manga/02-baralho/cartas/jack-clubs-sm.webp?v=08b08d461b","assets/games/na-manga/02-baralho/cartas/jack-diamonds-sm.webp?v=fc6d8eade4","assets/games/na-manga/02-baralho/cartas/jack-hearts-sm.webp?v=120ae9102f","assets/games/na-manga/02-baralho/cartas/jack-spades-sm.webp?v=5e6fbf3ee7","assets/games/na-manga/02-baralho/cartas/king-clubs-sm.webp?v=d7169efffb","assets/games/na-manga/02-baralho/cartas/king-diamonds-sm.webp?v=52b3f78a31","assets/games/na-manga/02-baralho/cartas/king-hearts-sm.webp?v=e8329c53a5","assets/games/na-manga/02-baralho/cartas/king-spades-sm.webp?v=1d7e36831b","assets/games/na-manga/02-baralho/cartas/queen-clubs-sm.webp?v=c9dce970cd","assets/games/na-manga/02-baralho/cartas/queen-diamonds-sm.webp?v=9347439ba8","assets/games/na-manga/02-baralho/cartas/queen-hearts-sm.webp?v=e8b8c2fe4d","assets/games/na-manga/02-baralho/cartas/queen-spades-sm.webp?v=51ad8bbcc1","assets/games/na-manga/02-baralho/na-manga-card-back.webp?v=d90a2153f7","assets/games/na-manga/06-capas/na-manga-sm.webp?v=72a95946c4","assets/games/na-manga/06-capas/na-manga-vertical-sm.webp?v=cbf9341455","assets/games/na-manga/07-interface/na-manga-ficha.webp?v=5f8f86d0a0","assets/games/na-manga/07-interface/na-manga-fundo.webp?v=c4cd503206","assets/games/na-manga/07-interface/na-manga-hero.webp?v=b9d0f5fe35","assets/games/na-manga/07-interface/trapaceira/na-manga-defeat.webp?v=10aacfb6e7","assets/games/na-manga/07-interface/trapaceira/na-manga-empty-room.webp?v=bc84196ee0","assets/games/na-manga/07-interface/trapaceira/na-manga-game-over.webp?v=4de2aa6bf4","assets/games/na-manga/07-interface/trapaceira/na-manga-loading.webp?v=18b0a450a4","assets/games/na-manga/07-interface/trapaceira/na-manga-tutorial.webp?v=49fea9e54d","assets/games/na-manga/07-interface/trapaceira/na-manga-victory.webp?v=305d53d9fe","assets/games/na-manga/08-icones/action-all-in.webp?v=6a6b8fefc0","assets/games/na-manga/08-icones/action-bet.webp?v=786cea2711","assets/games/na-manga/08-icones/action-bluff.webp?v=768853f347","assets/games/na-manga/08-icones/action-call.webp?v=6445222c31","assets/games/na-manga/08-icones/action-check.webp?v=ffb5fd7380","assets/games/na-manga/08-icones/action-fold.webp?v=2e07e105c8","assets/games/na-manga/08-icones/action-inspect.webp?v=d12294ba1b","assets/games/na-manga/08-icones/action-keep.webp?v=c385e38041","assets/games/na-manga/08-icones/action-raise.webp?v=64210c5e43","assets/games/na-manga/08-icones/action-skip-inspect.webp?v=d4b9f4212d","assets/games/na-manga/08-icones/action-swap.webp?v=1366d6c5c9","assets/games/na-manga/08-icones/badge-bluff.webp?v=49ff0490f5","assets/games/na-manga/08-icones/badge-inspect.webp?v=386bdb105e","assets/games/na-manga/08-icones/badge-real.webp?v=374ae8aefa","assets/games/na-manga/08-icones/badge-showdown.webp?v=95e90b42c5","assets/games/na-manga/08-icones/badge-winner.webp?v=26a173761a","assets/games/pavio-curto.webp?v=df6368505a","assets/games/trambique.webp?v=0fdc82bb99","assets/illustrations/brilho.webp?v=a866e0b6ee","assets/illustrations/estouro.webp?v=67af875a63","assets/illustrations/faiscas.webp?v=393ec12494","assets/illustrations/ficha-sm.webp?v=a00674be95","assets/illustrations/naipe-copas.webp?v=8f7a8afb36","assets/illustrations/naipe-espadas.webp?v=7d4b928a86","assets/illustrations/naipe-ouros.webp?v=943e69987b","assets/illustrations/naipe-paus.webp?v=58d32a01f7","assets/illustrations/reticula.webp?v=4969e7b92a","assets/illustrations/risco.webp?v=cd8a5fd9f9","assets/mascots/apresentando-sm.webp?v=15e3441766","assets/mascots/bracos-cruzados.webp?v=6563e0c16f","assets/mascots/cartas-na-mao.webp?v=7d06bc1efb","assets/mascots/gargalhada-sm.webp?v=1222cab88f","assets/mascots/joinha-sm.webp?v=9cd696cf6a","assets/mascots/oculos-escuros-sm.webp?v=e0938562a2","assets/mascots/pensativo-sm.webp?v=4ba11aed2d"], ...CODE]);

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
