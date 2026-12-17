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
const VERSION = "mxs1r9z3";
const PAGES = `barala-pages-${VERSION}`;
const FILES = "barala-images-v1";
/** Arquivos do código desta versão (bundle/, nomes com hash), gerados no build. */
const CODE = ["bundle/AppShell-CNQFtiDP.css","bundle/AppShell-Cs9zFrdv.js","bundle/AssetSlot-Wlir_QTn.css","bundle/AssetSlot-qQ5sy0Ap.js","bundle/BotLevelPick-PyPN5rba.js","bundle/CasualStats-2f0jUIW5.js","bundle/Checkout-DHeU-RKi.css","bundle/Checkout-DYUUb_05.js","bundle/Chip-BM9Kklgp.css","bundle/Chip-BtS5KEk-.js","bundle/CompetitiveLobby-D6wRLSTE.js","bundle/CompetitiveMangaScreen--DEh7raF.css","bundle/CompetitiveMangaScreen-hL1b36DL.js","bundle/CompetitiveSummary-C-JVGNgD.js","bundle/ConfirmDialog-BTGN3M3s.css","bundle/ConfirmDialog-npIZUoG_.js","bundle/CosmeticPreview-D0qW4muC.css","bundle/CosmeticPreview-D0z1yiMS.js","bundle/CravaTable-DeOrtDIx.js","bundle/CravaTable-DoQ_y1Yt.css","bundle/CravaTableScreen-BIqQTnp4.css","bundle/CravaTableScreen-fGrcSrTO.js","bundle/EmptyState-BC5RZ0NJ.js","bundle/EmptyState-Cfdu-tKZ.css","bundle/EventView-DPKaX5z1.js","bundle/EventView-tTytQ5pv.css","bundle/EventsListView-sy1i7Pt_.css","bundle/EventsListView-zUC3DiS7.js","bundle/ExitSummary-B8sHzcno.js","bundle/ExitSummary-k-khseHU.css","bundle/ExitSummarySheet-CJgDHy4R.js","bundle/Fit-Dzgbkkt-.js","bundle/FriendsView-DcegsKD1.css","bundle/FriendsView-mCCtSFVf.js","bundle/GameBox-BFe3Dr51.js","bundle/GameBox-ytebGCJk.css","bundle/GameDetail-DPhcUjfN.js","bundle/GameDetail-DhSJYQlf.css","bundle/GameGrid-BWg4TrYR.css","bundle/GameGrid-DS386ngM.js","bundle/GameLobby-CZNIGZ-u.css","bundle/GameLobby-C_Rg9-rJ.js","bundle/GamePage-BP2isWLv.js","bundle/GamePage-CQuJJz5K.css","bundle/GameResult-CPnDahke.css","bundle/GameResult-dPrDvyEV.js","bundle/GameTitle-BkxONDtU.css","bundle/GameTitle-DlCfxj0Y.js","bundle/JoinPreview-CODQbSKE.js","bundle/LeaveTable-C2hsUQUs.js","bundle/LeaveTable-DCnj8Xou.css","bundle/LevelBar-DDDSZbI7.js","bundle/LevelBar-EGOn2x-J.css","bundle/Logo-0Pm7Ik6q.js","bundle/Logo-D5P8z4Jf.css","bundle/MatchGate-Cai2Z7dB.js","bundle/NameColor-C8TYEYOZ.js","bundle/NameColor-CSA5HwDb.css","bundle/NotificationsList--HOk81WW.js","bundle/NotificationsList-BNW7lL5A.css","bundle/OnlineLobby-BrgxHPST.js","bundle/OnlineLobby-DsM7hwFb.css","bundle/PageHeader-Ca5Esk3X.css","bundle/PageHeader-CkP-67gn.js","bundle/PageIntro-BT85ogUQ.js","bundle/PageIntro-DemOhpV8.css","bundle/Panel-CNJJxpkF.css","bundle/Panel-D0mm_Xce.js","bundle/PersonRow-BvVFth6x.css","bundle/PersonRow-CYIDl11U.js","bundle/PlayButton-Dc82kRKe.js","bundle/PlayerAvatar-BdVrNVK5.js","bundle/PlayerAvatar-raLl7wD7.css","bundle/PlayerCard-DYZVg_p5.css","bundle/PlayerCard-sDmUsrfG.js","bundle/RealMoneyNotice-Cc0a9LBy.css","bundle/RealMoneyNotice-DMAkN8yr.js","bundle/Shape-0SdjXyln.css","bundle/Shape-B4Q9qCBI.js","bundle/ShareSheet-BwrDV4bT.js","bundle/ShareSheet-D-liEp9z.css","bundle/Sheet-C026WekH.js","bundle/Sheet-DZXMXH6l.css","bundle/SiteHeader-7eLtJlmK.css","bundle/SiteHeader-C1b_VFuF.js","bundle/Social-CLDNaVdS.css","bundle/Social.module-DOchL94i.js","bundle/StatCard-C9p86mWE.js","bundle/StatCard-D1q2IpDV.css","bundle/StatusPage-BXpkL4Mo.js","bundle/StatusPage-DsU5rnyo.css","bundle/Suit-BCFMFwVc.js","bundle/TableKeys-C0r6bZWa.css","bundle/TableKeys-CEZauNT3.js","bundle/TextField-ClpimDgK.css","bundle/TextField-MFtCRSKS.js","bundle/TitleBadge-BzGv0B3K.js","bundle/TitleBadge-URSNT0tl.css","bundle/Toast-B5Gjnj2W.js","bundle/Toast-B61D6qGu.css","bundle/Trapaceira-CBhjx2b1.js","bundle/Trapaceira-Cbcfif8o.css","bundle/WaitingRoom-CUr1NxoC.js","bundle/WaitingRoom-DvhF2vFM.css","bundle/WalletView-BBwScHSQ.css","bundle/WalletView-CSPp5ar1.js","bundle/accountHistory-CMc9-yA2.js","bundle/achievements-B1dKY6mn.js","bundle/achievements-BJBNT3h9.js","bundle/anybody-latin-standard-italic-VJp6fCPH.woff2","bundle/anybody-latin-standard-normal-CHqbGEEr.woff2","bundle/api-Dge7_LYT.js","bundle/api-nO2Fsw0N.js","bundle/api-uTJuHrnu.js","bundle/arrow-left-yMn8SGdD.js","bundle/arrow-right-CP3Qj7iy.js","bundle/assets-8y0LfyXs.js","bundle/assets-CAhpJQoo.js","bundle/botLevel-DivXz0g9.js","bundle/botLevel-DtiQiNUt.css","bundle/check-DohcvwWT.js","bundle/chevron-left-DRyFomuW.js","bundle/chevron-right-C5mWbHxa.js","bundle/chips-VujkJpKj.js","bundle/circle-check-CeZrFSRO.js","bundle/copy-C3l88N0g.js","bundle/createLucideIcon-DZTG3cKV.js","bundle/ellipsis-OMVM_iSo.js","bundle/eventArt-DLQthoaW.js","bundle/events-DM1uT0iY.js","bundle/exitSummary-DGIKGA3u.js","bundle/eye-CFX8PAUj.js","bundle/eye-off-D66Wkmc9.js","bundle/features-GbmM3eKq.js","bundle/format-62JVuRNG.js","bundle/format-CVZCEW3n.js","bundle/gabarito-latin-wght-normal-ZpvQqcqY.woff2","bundle/game-assets-C_2SDNxQ.js","bundle/games-CGF3bynF.js","bundle/graduation-cap-eVRd3Hk9.js","bundle/hooks-Ci6LJh19.js","bundle/images-CMSnbiAW.js","bundle/index--6yeXjvC.js","bundle/index-DD_3JJLb.css","bundle/info-D_IeDQYS.js","bundle/lastGame-DCZN2soO.js","bundle/layers-Deva1e_3.js","bundle/layout-CMB0FBKL.js","bundle/layout-ChbnEZUS.js","bundle/layout-Dr7Pk90q.css","bundle/ledger-BMd-5sPk.js","bundle/listNames-CSOT8PrK.js","bundle/localHistory-DXI9Kbdk.js","bundle/localHistory-DXg-vCD3.js","bundle/lock-DVxbl3b-.js","bundle/log-in-BB9DMbtR.js","bundle/log-out-DqjRc6uA.js","bundle/model-CSrL4MGW.js","bundle/narration-CTXzi71x.js","bundle/navigation-B1TJ9t0P.js","bundle/navigation-hxeSGHLc.css","bundle/next-image-BHJEEMdF.js","bundle/next-navigation-CU1gO2hr.js","bundle/not-found-C9Beguij.js","bundle/observers-DB1vfGoJ.js","bundle/page-277-Zdrz.css","bundle/page-3xeSUn8-.css","bundle/page-6hwZ9wOj.js","bundle/page-7nKxQ5eh.css","bundle/page-84TOtDAy.js","bundle/page-A2C79AnL.js","bundle/page-BJwBRzgl.css","bundle/page-BKLEbtBk.js","bundle/page-BO0g0hhO.js","bundle/page-BV7cUiVx.js","bundle/page-BVFZlxqb.js","bundle/page-BXXS30vq.js","bundle/page-BfMkf-pY.js","bundle/page-BhQN6lzv.js","bundle/page-BjjW2E55.css","bundle/page-BkJFGMVc.js","bundle/page-BtMXCof7.js","bundle/page-BysD0SEW.js","bundle/page-C2WGn5FN.js","bundle/page-C5ghhdzg.js","bundle/page-CA0T2LcJ.js","bundle/page-CACUTyRM.js","bundle/page-CHwEK3gd.js","bundle/page-CMUg7Eqj.css","bundle/page-CRWf8X09.js","bundle/page-CUGS6ujP.css","bundle/page-CV0b32LW.js","bundle/page-CWY2ZOjY.css","bundle/page-CdV7XpCW.css","bundle/page-Cf35zoDf.css","bundle/page-ChoqM9ZG.css","bundle/page-Cx-2_Nk8.js","bundle/page-D2C0leL5.js","bundle/page-D54ELKcF.css","bundle/page-D63vMLHD.js","bundle/page-D8sejllt.js","bundle/page-DALZoZ0k.css","bundle/page-DCfgtkzz.js","bundle/page-DKewXk6u.js","bundle/page-DWu7EPpZ.css","bundle/page-Ddw-wMpT.css","bundle/page-DjdwHZN_.js","bundle/page-DlhIUF9R.js","bundle/page-DtKY6XFx.css","bundle/page-DzUF9pkb.js","bundle/page-IEQtLpUu.js","bundle/page-MSWTFNbq.css","bundle/page-TvQqhdcO.js","bundle/page-YeGo2N4m.js","bundle/page-ZjmCdJJC.css","bundle/page-at1umJPL.js","bundle/page-dazzhO8Y.js","bundle/page-h4zq8D0d.js","bundle/page-kzuEd9NH.css","bundle/page-m3pFCwyS.js","bundle/page-oKVt8ojZ.js","bundle/page-psUklkUf.js","bundle/page-tiPgTNs3.js","bundle/page-v-q1yzxG.js","bundle/page-w-vU1uEy.css","bundle/play-BEdzFdGf.js","bundle/plus-BJeEYCci.js","bundle/progress-CXZGVQFs.js","bundle/radioKeys-IAvD4uK5.js","bundle/random-B_g1VFgO.js","bundle/ranking-CXcEHvmt.js","bundle/ranking-D54klyLR.js","bundle/refresh-cw-edKtaPpw.js","bundle/rolldown-runtime-BLXQ4ufn.js","bundle/rotate-ccw-CFP6lujV.js","bundle/routes-BOfRwTa4.js","bundle/routes-f8daSSl9.js","bundle/routes-h5WW0GdS.js","bundle/rules-Dz_J2LaV.js","bundle/search-DEyiGpMD.js","bundle/settlement-BFSaVn9-.js","bundle/settlement-CB81Y8st.css","bundle/shield-check-DBelxlcB.js","bundle/social-ls7SfuyG.js","bundle/sparkles-DhOKyhnG.js","bundle/stakes-BWHUg1-p.js","bundle/steps-7FJ_meVA.js","bundle/steps-Cu6XrhYw.js","bundle/steps-CuffVOGg.css","bundle/store-D28J8a0B.js","bundle/theme-CHOGFFZS.js","bundle/tourState-B-DHeXaI.js","bundle/trash-LsyfGB0d.js","bundle/trophy-DCnvk3-Q.js","bundle/ui-DqS98ZFc.js","bundle/useSeatedTable-FCLvGb-Q.js","bundle/volume-x-CAMi3AUV.js","bundle/walletReport-Bh5Mh5-s.js","bundle/walletReport-DLCIUFo2.js","bundle/welcomeBonus-D5lxhiP-.js","bundle/x-BCTwogqK.js","bundle/zap-BMuIWR8S.js"];
/** Endereços (caminho + ?v=) das imagens e do código desta versão, gerados no build. */
const KEEP = new Set([...["assets/brand/logo-cabecalho-sm.webp?v=6d91825cd1","assets/brand/logo-placa.webp?v=44237dc415","assets/brand/logo-principal-naipes.webp?v=f0cdc0c277","assets/brand/logo-principal-slogan.webp?v=ca445173c3","assets/brand/logotipo-contorno.webp?v=9b4e383c0c","assets/brand/logotipo-creme-sm.webp?v=c21259a52f","assets/brand/logotipo-tinta.webp?v=0ee0a33094","assets/brand/og-image.jpg?v=640fdbfedc","assets/brand/simbolo-cor.webp?v=d71169e8f3","assets/brand/simbolo-creme.webp?v=8b2105a9cb","assets/cards/verso-sm.webp?v=0e7dc23d23","assets/colecoes/classics/moldura-acid-lime.webp?v=9000370292","assets/colecoes/classics/moldura-black-ink.webp?v=878b8433e2","assets/colecoes/classics/moldura-bubblegum.webp?v=5052b32b70","assets/colecoes/classics/moldura-hot-tomato.webp?v=ea71f18d69","assets/colecoes/classics/moldura-original.webp?v=0d20d2d42b","assets/colecoes/dono-do-baralho/owner-exclusive-avatar-frame.webp?v=e733ef8d37","assets/colecoes/dono-do-baralho/owner-exclusive-avatar.webp?v=b8f5b496c2","assets/colecoes/dono-do-baralho/owner-exclusive-card-back-sm.webp?v=5a10145489","assets/colecoes/dono-do-baralho/owner-exclusive-chip.webp?v=bf49339ec8","assets/eventos/natal-2026/caixa-aberta.webp?v=07516d7cdf","assets/eventos/natal-2026/caixa-fechada.webp?v=b25ca3d843","assets/eventos/natal-2026/christmas-2026-avatar-frame.webp?v=918878a164","assets/eventos/natal-2026/christmas-2026-avatar.webp?v=747c62e73e","assets/eventos/natal-2026/christmas-2026-card-back-sm.webp?v=17a5faaeaf","assets/eventos/natal-2026/christmas-2026-chip.webp?v=917b6063b9","assets/games/21-sujo/01-identidade/21-sujo-icon-sm.webp?v=7b1c975d97","assets/games/21-sujo/01-identidade/21-sujo-logo.webp?v=fbe0085e13","assets/games/21-sujo/02-baralho/21-sujo-card-back-sm.webp?v=08be693e35","assets/games/21-sujo/02-baralho/ace-spades-art.webp?v=28002b5838","assets/games/21-sujo/02-baralho/copas/jack-hearts-sm.webp?v=2c9454716c","assets/games/21-sujo/02-baralho/copas/king-hearts-sm.webp?v=704f28f33e","assets/games/21-sujo/02-baralho/copas/queen-hearts-sm.webp?v=75e8585fae","assets/games/21-sujo/02-baralho/espadas/jack-spades-sm.webp?v=5a5cccd6e0","assets/games/21-sujo/02-baralho/espadas/king-spades-sm.webp?v=c886aa8b05","assets/games/21-sujo/02-baralho/espadas/queen-spades-sm.webp?v=ce421aa8fe","assets/games/21-sujo/02-baralho/ouros/jack-diamonds-sm.webp?v=2f6bd971bf","assets/games/21-sujo/02-baralho/ouros/king-diamonds-sm.webp?v=b67ad9107a","assets/games/21-sujo/02-baralho/ouros/queen-diamonds-sm.webp?v=52f514d553","assets/games/21-sujo/02-baralho/paus/jack-clubs-sm.webp?v=7fd38cd101","assets/games/21-sujo/02-baralho/paus/king-clubs-sm.webp?v=b5e3c2a2cd","assets/games/21-sujo/02-baralho/paus/queen-clubs-sm.webp?v=6db3adf9ba","assets/games/21-sujo/03-acoes/action-hit.webp?v=12aab35fa4","assets/games/21-sujo/03-acoes/action-shield.webp?v=649f4a7645","assets/games/21-sujo/03-acoes/action-stand.webp?v=32b5f0d5b1","assets/games/21-sujo/03-acoes/action-swap.webp?v=7012ca0cb4","assets/games/21-sujo/04-dealer/dealer-bluff-sm.webp?v=795acbcf78","assets/games/21-sujo/04-dealer/dealer-bust-sm.webp?v=0347ac16c4","assets/games/21-sujo/04-dealer/dealer-idle-sm.webp?v=e758d2a053","assets/games/21-sujo/04-dealer/dealer-lose-sm.webp?v=3a8e301650","assets/games/21-sujo/04-dealer/dealer-smug-sm.webp?v=70940112e7","assets/games/21-sujo/04-dealer/dealer-surprised-sm.webp?v=6f00fb06d1","assets/games/21-sujo/04-dealer/dealer-win-sm.webp?v=aaa8b0afc1","assets/games/21-sujo/05-selos/badge-21.webp?v=31d3cdf9c0","assets/games/21-sujo/05-selos/badge-bust.webp?v=7a1d6da205","assets/games/21-sujo/05-selos/badge-shield.webp?v=f16e0b5309","assets/games/21-sujo/05-selos/badge-swap.webp?v=4074a2e75d","assets/games/21-sujo/05-selos/badge-win.webp?v=06b7771cdf","assets/games/21-sujo/06-capas/21-sujo-sm.webp?v=7e231316f9","assets/games/21-sujo/06-capas/21-sujo-vertical-sm.webp?v=23abfb0ac9","assets/games/21-sujo/07-interface/21-sujo-empty-room.webp?v=e299bf5477","assets/games/21-sujo/07-interface/21-sujo-ficha-sm.webp?v=7b547a1b3f","assets/games/21-sujo/07-interface/21-sujo-hero.webp?v=b21bf48a38","assets/games/21-sujo/07-interface/21-sujo-loading.webp?v=9564473da5","assets/games/21-sujo/07-interface/21-sujo-tutorial-sm.webp?v=6ce9c39457","assets/games/crava/01-identidade/crava-game-icon-sm.webp?v=75cfff34b8","assets/games/crava/01-identidade/crava-logo-mono-dark.webp?v=2f9140e778","assets/games/crava/01-identidade/crava-logo-mono-light.webp?v=c1cfb2b086","assets/games/crava/01-identidade/crava-logo-primary.webp?v=ae2d6c207a","assets/games/crava/02-baralho/crava-card-back-sm.webp?v=6982c379ec","assets/games/crava/06-capas/crava-vertical-sm.webp?v=ebc810b856","assets/games/crava/07-interface/crava-ficha.webp?v=27c39a5bbe","assets/games/crava/07-interface/crava-hero.webp?v=aeeed519c1","assets/games/crava/07-interface/maestro/crava-maestro-defeat-sm.webp?v=cc0766e66f","assets/games/crava/07-interface/maestro/crava-maestro-empty-room-sm.webp?v=c2b0134e89","assets/games/crava/07-interface/maestro/crava-maestro-game-over-sm.webp?v=8c76ad4a6e","assets/games/crava/07-interface/maestro/crava-maestro-loading-sm.webp?v=6f8a7c70d7","assets/games/crava/07-interface/maestro/crava-maestro-primary-sm.webp?v=ceb73b2ebf","assets/games/crava/07-interface/maestro/crava-maestro-reveal-sm.webp?v=4429b03fb8","assets/games/crava/07-interface/maestro/crava-maestro-tutorial.webp?v=3c7857eed7","assets/games/crava/07-interface/maestro/crava-maestro-victory-sm.webp?v=87e533cdc4","assets/games/crava/08-icones/crava-icon-color.webp?v=5465dd90dd","assets/games/crava/08-icones/crava-icon-eliminated.webp?v=97fc905f2b","assets/games/crava/08-icones/crava-icon-exact-card.webp?v=11b08e23d1","assets/games/crava/08-icones/crava-icon-figures.webp?v=3b6df60acc","assets/games/crava/08-icones/crava-icon-hit.webp?v=e0bf808afa","assets/games/crava/08-icones/crava-icon-parity.webp?v=e00e5d8726","assets/games/crava/08-icones/crava-icon-perfect-hit.webp?v=bf2d494090","assets/games/crava/08-icones/crava-icon-podium.webp?v=02f2ec8157","assets/games/crava/08-icones/crava-icon-range.webp?v=9428c5954f","assets/games/crava/08-icones/crava-icon-rank.webp?v=c8e9aeb4b0","assets/games/crava/08-icones/crava-icon-spin.webp?v=99f8343931","assets/games/crava/08-icones/crava-icon-suit.webp?v=d6c44642c6","assets/games/na-manga/01-identidade/na-manga-icon-sm.webp?v=b5194036c1","assets/games/na-manga/01-identidade/na-manga-logo.webp?v=3ae837e94a","assets/games/na-manga/02-baralho/cartas/ace-spades-art-sm.webp?v=2cfbe64e1b","assets/games/na-manga/02-baralho/cartas/jack-clubs-sm.webp?v=08b08d461b","assets/games/na-manga/02-baralho/cartas/jack-diamonds-sm.webp?v=fc6d8eade4","assets/games/na-manga/02-baralho/cartas/jack-hearts-sm.webp?v=120ae9102f","assets/games/na-manga/02-baralho/cartas/jack-spades-sm.webp?v=5e6fbf3ee7","assets/games/na-manga/02-baralho/cartas/king-clubs-sm.webp?v=d7169efffb","assets/games/na-manga/02-baralho/cartas/king-diamonds-sm.webp?v=52b3f78a31","assets/games/na-manga/02-baralho/cartas/king-hearts-sm.webp?v=e8329c53a5","assets/games/na-manga/02-baralho/cartas/king-spades-sm.webp?v=1d7e36831b","assets/games/na-manga/02-baralho/cartas/queen-clubs-sm.webp?v=c9dce970cd","assets/games/na-manga/02-baralho/cartas/queen-diamonds-sm.webp?v=9347439ba8","assets/games/na-manga/02-baralho/cartas/queen-hearts-sm.webp?v=e8b8c2fe4d","assets/games/na-manga/02-baralho/cartas/queen-spades-sm.webp?v=51ad8bbcc1","assets/games/na-manga/02-baralho/na-manga-card-back-sm.webp?v=8a1d5a01c8","assets/games/na-manga/06-capas/na-manga-sm.webp?v=72a95946c4","assets/games/na-manga/06-capas/na-manga-vertical-sm.webp?v=cbf9341455","assets/games/na-manga/07-interface/na-manga-ficha.webp?v=5f8f86d0a0","assets/games/na-manga/07-interface/na-manga-fundo.webp?v=c4cd503206","assets/games/na-manga/07-interface/na-manga-hero.webp?v=b9d0f5fe35","assets/games/na-manga/07-interface/trapaceira/na-manga-defeat-sm.webp?v=c982a6638f","assets/games/na-manga/07-interface/trapaceira/na-manga-empty-room-sm.webp?v=e215d58e74","assets/games/na-manga/07-interface/trapaceira/na-manga-game-over.webp?v=4de2aa6bf4","assets/games/na-manga/07-interface/trapaceira/na-manga-loading-sm.webp?v=01a372c145","assets/games/na-manga/07-interface/trapaceira/na-manga-tutorial-sm.webp?v=d87e7181b6","assets/games/na-manga/07-interface/trapaceira/na-manga-victory-sm.webp?v=e374a34197","assets/games/na-manga/08-icones/action-all-in.webp?v=6a6b8fefc0","assets/games/na-manga/08-icones/action-bet.webp?v=786cea2711","assets/games/na-manga/08-icones/action-bluff.webp?v=768853f347","assets/games/na-manga/08-icones/action-call.webp?v=6445222c31","assets/games/na-manga/08-icones/action-check.webp?v=ffb5fd7380","assets/games/na-manga/08-icones/action-fold.webp?v=2e07e105c8","assets/games/na-manga/08-icones/action-inspect.webp?v=d12294ba1b","assets/games/na-manga/08-icones/action-keep.webp?v=c385e38041","assets/games/na-manga/08-icones/action-raise.webp?v=64210c5e43","assets/games/na-manga/08-icones/action-skip-inspect.webp?v=d4b9f4212d","assets/games/na-manga/08-icones/action-swap.webp?v=1366d6c5c9","assets/games/na-manga/08-icones/badge-bluff.webp?v=49ff0490f5","assets/games/na-manga/08-icones/badge-inspect.webp?v=386bdb105e","assets/games/na-manga/08-icones/badge-real.webp?v=374ae8aefa","assets/games/na-manga/08-icones/badge-showdown.webp?v=95e90b42c5","assets/games/na-manga/08-icones/badge-winner.webp?v=26a173761a","assets/games/trambique.webp?v=0fdc82bb99","assets/illustrations/brilho.webp?v=a866e0b6ee","assets/illustrations/estouro.webp?v=67af875a63","assets/illustrations/faiscas.webp?v=393ec12494","assets/illustrations/ficha-sm.webp?v=a00674be95","assets/illustrations/naipe-copas.webp?v=8f7a8afb36","assets/illustrations/naipe-espadas.webp?v=7d4b928a86","assets/illustrations/naipe-ouros.webp?v=943e69987b","assets/illustrations/naipe-paus.webp?v=58d32a01f7","assets/illustrations/reticula.webp?v=4969e7b92a","assets/illustrations/risco.webp?v=cd8a5fd9f9","assets/mascots/apresentando-sm.webp?v=15e3441766","assets/mascots/bracos-cruzados.webp?v=6563e0c16f","assets/mascots/cartas-na-mao.webp?v=7d06bc1efb","assets/mascots/gargalhada-sm.webp?v=1222cab88f","assets/mascots/joinha-sm.webp?v=9cd696cf6a","assets/mascots/oculos-escuros-sm.webp?v=e0938562a2","assets/mascots/pensativo-sm.webp?v=4ba11aed2d"], ...CODE]);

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
