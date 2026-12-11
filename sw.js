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
const VERSION = "mxibduj4";
const PAGES = `barala-pages-${VERSION}`;
const FILES = "barala-images-v1";
/** Arquivos do código desta versão (bundle/, nomes com hash), gerados no build. */
const CODE = ["bundle/AppShell-BTIE4wL2.js","bundle/AppShell-CNQFtiDP.css","bundle/AssetSlot-DoVcXRoE.js","bundle/AssetSlot-Wlir_QTn.css","bundle/BotLevelPick-DBVsV0Oc.js","bundle/CasualStats-UD1gD9Es.js","bundle/Checkout-CwcXs4gx.css","bundle/Checkout-DCR2xw5M.js","bundle/Chip-BM9Kklgp.css","bundle/Chip-C-CJTjf4.js","bundle/CompetitiveLobby-BxO7wkis.js","bundle/CompetitiveMangaScreen-CZsdGqUY.js","bundle/CompetitiveMangaScreen-ShmLvh2H.css","bundle/CompetitiveSummary-DBL7jWIL.js","bundle/ConfirmDialog-BOc1QmDe.js","bundle/ConfirmDialog-BTGN3M3s.css","bundle/CosmeticPreview-D0qW4muC.css","bundle/CosmeticPreview-DURmYoCy.js","bundle/CravaTable-BmtjtO1O.js","bundle/CravaTable-CulVhTMw.css","bundle/CravaTutorial-DKQli_4y.js","bundle/EmptyState-Cfdu-tKZ.css","bundle/EmptyState-Dgl7_X7a.js","bundle/EventView-CbrDMRAH.js","bundle/EventView-tTytQ5pv.css","bundle/EventsListView-CcVsR2Lm.js","bundle/EventsListView-sy1i7Pt_.css","bundle/ExitSummary-BsTNyl_1.js","bundle/ExitSummary-k-khseHU.css","bundle/Fit-BwHivyzK.js","bundle/FriendsView-CcbgQsbq.js","bundle/FriendsView-DcegsKD1.css","bundle/GameDetail-BTmege3u.js","bundle/GameDetail-DhSJYQlf.css","bundle/GameGrid-BKXIqxkE.js","bundle/GameGrid-DoTegV5K.css","bundle/GameLobby-B946v3jH.js","bundle/GameLobby-BzuoJhbJ.css","bundle/GamePage-DG-k8xY2.js","bundle/GamePage-SjzhBqQh.css","bundle/GameResult-74wZFuJ9.js","bundle/GameResult-qo3VAQdP.css","bundle/GameTitle-D3agWfgX.css","bundle/GameTitle-cgJ_RGSE.js","bundle/GameView-Cp0c-W_i.js","bundle/GameView-DWu7EPpZ.css","bundle/GamesCatalog-2ISUzMVn.css","bundle/GamesCatalog-FgReNNqr.js","bundle/LeaveTable-BLV3h9Wn.js","bundle/LeaveTable-BSqxSNos.css","bundle/LevelBar-CAkHK3uH.js","bundle/LevelBar-EGOn2x-J.css","bundle/Logo-C7pOlAJj.js","bundle/Logo-D5P8z4Jf.css","bundle/MatchGate-DDVsVhpT.js","bundle/MysteryCover-BIW94j5F.js","bundle/MysteryCover-DpwjHM_h.css","bundle/NameColor-BCdPSaEk.js","bundle/NameColor-CSA5HwDb.css","bundle/NotificationsList-BNW7lL5A.css","bundle/NotificationsList-DWz2lo8U.js","bundle/OnlinePreparation-BHseXXf6.js","bundle/OnlinePreparation-DQ8q2HWU.css","bundle/PageHeader-Ca5Esk3X.css","bundle/PageHeader-yk55x6RC.js","bundle/PageIntro-DemOhpV8.css","bundle/PageIntro-yRd_073j.js","bundle/Panel-CNJJxpkF.css","bundle/Panel-D1dysNLN.js","bundle/PersonRow-BvVFth6x.css","bundle/PersonRow-D7DB1omc.js","bundle/PlayButton-8c6MJKpI.js","bundle/PlayerAvatar-iO07VaeB.js","bundle/PlayerAvatar-raLl7wD7.css","bundle/PlayerCard-DYZVg_p5.css","bundle/PlayerCard-Dw2kxVTw.js","bundle/RealMoneyNotice-Cc0a9LBy.css","bundle/RealMoneyNotice-DOAnXthU.js","bundle/Shape-0SdjXyln.css","bundle/Shape-Bf6vmWss.js","bundle/ShareSheet-BfyDnMLX.js","bundle/ShareSheet-D-liEp9z.css","bundle/Sheet-D6dXufqh.js","bundle/Sheet-DZXMXH6l.css","bundle/SiteHeader-BDOIBKRV.css","bundle/SiteHeader-CanaQJRT.js","bundle/Social-CLDNaVdS.css","bundle/Social.module-DOchL94i.js","bundle/StatCard-CMXTkZt-.js","bundle/StatCard-D1q2IpDV.css","bundle/StatusPage-CSJSNfkm.js","bundle/StatusPage-DsU5rnyo.css","bundle/Suit-9hh0egVp.js","bundle/TextField-ClpimDgK.css","bundle/TextField-UFbP7ZY0.js","bundle/TitleBadge-DRpGuf1I.js","bundle/TitleBadge-URSNT0tl.css","bundle/Toast-B61D6qGu.css","bundle/Toast-d8Yo4xz5.js","bundle/Trapaceira-CFA8q1nF.js","bundle/Trapaceira-Cbcfif8o.css","bundle/WaitingRoom-CmcGlkMy.css","bundle/WaitingRoom-DuOPfU6T.js","bundle/WalletView-BBwScHSQ.css","bundle/WalletView-CXpQiUPb.js","bundle/accountHistory-BIQQVp2G.js","bundle/achievements-HHgZ4b3g.js","bundle/achievements-jdpJN76R.js","bundle/anybody-latin-standard-italic-VJp6fCPH.woff2","bundle/anybody-latin-standard-normal-CHqbGEEr.woff2","bundle/api-BKYWEodu.js","bundle/api-C-6YwQnn.js","bundle/api-XFNzZySd.js","bundle/armchair-CQf17RLh.js","bundle/arrow-left-BAJPquKg.js","bundle/arrow-right-Bd6xCAqw.js","bundle/assets-ClD6gR5b.js","bundle/assets-CudJgfaH.js","bundle/botColors-D-Vcutxu.css","bundle/botColors-IWMaeFVW.js","bundle/botLevel-D_StwnNq.css","bundle/botLevel-Dx0Mpyzv.js","bundle/check-D6o3MAP0.js","bundle/chevron-left-GbImQlXd.js","bundle/chevron-right-BMgN0v9V.js","bundle/chips-BZsksNUV.js","bundle/circle-check-CWf9vmYf.js","bundle/coins-BmOHDbTZ.js","bundle/copy-CxKvdqMU.js","bundle/createLucideIcon-CK6S3Jop.js","bundle/crown-BYFKZ7M3.js","bundle/ellipsis-CKspz7Se.js","bundle/eventArt-d4psDAYU.js","bundle/events-DycDwEqt.js","bundle/exitSummary-90ovj-pk.js","bundle/exitSummary-CwfZF3eR.js","bundle/eye-CPZfSGQZ.js","bundle/eye-off-CR4D87LU.js","bundle/features-BUha-z7C.js","bundle/format-62JVuRNG.js","bundle/format-CVZCEW3n.js","bundle/gabarito-latin-wght-normal-ZpvQqcqY.woff2","bundle/game-assets-C03aIqZF.js","bundle/graduation-cap-MVPN5vva.js","bundle/hooks-fYN_Sz2Y.js","bundle/images-CMSnbiAW.js","bundle/index-BBJcm6A3.css","bundle/index-BSDUDdk1.js","bundle/info-D8zPSYOs.js","bundle/key-round-Kh5umSiL.js","bundle/layers-Dczst-zU.js","bundle/layout-C33WPnEZ.js","bundle/layout-C_1xpcVL.js","bundle/layout-Dr7Pk90q.css","bundle/ledger-C8LaYAct.js","bundle/listNames-CSOT8PrK.js","bundle/localHistory-C340eg7r.js","bundle/localHistory-gOcyw0Dt.js","bundle/lock-CyDljOEQ.js","bundle/log-in-DCYWDSYI.js","bundle/log-out-DSqF1Bzm.js","bundle/model-CSrL4MGW.js","bundle/narration-CTXzi71x.js","bundle/navigation-C9uOhHkv.js","bundle/navigation-hxeSGHLc.css","bundle/next-image-C-7rrMZ3.js","bundle/next-navigation-Dfvo4P9n.js","bundle/not-found-D8x3qAg9.js","bundle/observers-MKPfqeqw.js","bundle/page-1Q5Oc-ce.js","bundle/page-277-Zdrz.css","bundle/page-5_MNbn6f.js","bundle/page-7nKxQ5eh.css","bundle/page-AmHwYN5t.js","bundle/page-B3OLXTsS.js","bundle/page-B5dLrj9E.js","bundle/page-B9iEPKht.js","bundle/page-BDvFFadS.js","bundle/page-BIqQTnp4.css","bundle/page-BJwBRzgl.css","bundle/page-BOtU-eRd.js","bundle/page-BQjhRM0C.js","bundle/page-Bbp1ay4e.js","bundle/page-BjjW2E55.css","bundle/page-BxUl56Kk.js","bundle/page-CF9Z0YcZ.js","bundle/page-CJY-FHiF.js","bundle/page-CNT9RZL5.js","bundle/page-CO-Shjgh.js","bundle/page-CSwXkdvh.js","bundle/page-CWY2ZOjY.css","bundle/page-CYdMmEj7.js","bundle/page-CdV7XpCW.css","bundle/page-Cf35zoDf.css","bundle/page-CfvkKKYZ.js","bundle/page-ChoqM9ZG.css","bundle/page-Civ6vzjy.css","bundle/page-Cj_mog0O.js","bundle/page-CkjUiCR5.js","bundle/page-CtWVK8f8.js","bundle/page-D30nRFqa.js","bundle/page-D3rii5Ml.js","bundle/page-D54ELKcF.css","bundle/page-DALZoZ0k.css","bundle/page-DBXrJxyu.js","bundle/page-DDPfIIeA.js","bundle/page-DEjAQWzG.js","bundle/page-DGTmu9oW.js","bundle/page-DHinuulw.js","bundle/page-DcSR12E1.js","bundle/page-Ddw-wMpT.css","bundle/page-DlqhZbWI.js","bundle/page-DlvX4v99.js","bundle/page-Dnlbid5a.js","bundle/page-DpPO52wB.css","bundle/page-DrvypHeP.js","bundle/page-DtKY6XFx.css","bundle/page-EQeSTCHK.js","bundle/page-LHxIQd2z.js","bundle/page-MSWTFNbq.css","bundle/page-ZjmCdJJC.css","bundle/page-aYeJ4WY_.js","bundle/page-kzuEd9NH.css","bundle/page-lh5IAcRn.js","bundle/page-qaVIwotV.js","bundle/page-tqQ1Tgw3.js","bundle/page-vbPC8HB5.js","bundle/page-w-vU1uEy.css","bundle/play-B01_Dc8f.js","bundle/plus-CGDuCrgd.js","bundle/prefs-CmfAuGXC.js","bundle/progress-D6tlAmof.js","bundle/protocol-DXjYJG_e.js","bundle/radioKeys-IAvD4uK5.js","bundle/random-B_g1VFgO.js","bundle/ranking-D54klyLR.js","bundle/ranking-POkFXayu.js","bundle/rolldown-runtime-BLXQ4ufn.js","bundle/rotate-ccw-Dht7_7nK.js","bundle/routes-BOfRwTa4.js","bundle/routes-f8daSSl9.js","bundle/routes-h5WW0GdS.js","bundle/rules-Dz_J2LaV.js","bundle/search-DmijFnUn.js","bundle/settlement-CB81Y8st.css","bundle/settlement-g40hbVkm.js","bundle/shield-check-Im35UzqX.js","bundle/social-DO4ajRN7.js","bundle/sparkles-ByOGTE4h.js","bundle/steps-CuffVOGg.css","bundle/steps-DpjVS85g.js","bundle/steps-f4j1sbUE.js","bundle/store-C6JRuJQo.js","bundle/theme-CHOGFFZS.js","bundle/tourState-Bn71kXrE.js","bundle/trash-DtNhyuI0.js","bundle/trophy-CbQGrsvv.js","bundle/ui-C-wS3265.js","bundle/useSeatedTable-BdbHDnMc.js","bundle/volume-x-RsUwgv2X.js","bundle/walletReport-DYDYmDcF.js","bundle/walletReport-bFfgVaFB.js","bundle/x-BL_8jv-G.js","bundle/zap-Bs9BZ6jt.js"];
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
