// Channel list (built from public playlists; additions are checked before inclusion).
// num: displayed number, legacyNum: original number used by saved links and shared data.
// cat: group key, lang: gu / hi / en. Each group starts with its featured channels.
// Playlist refresh preserves the sources of entries marked refresh:false.
var CHANNELS = [
 {
  "num": 1,
  "name": "Dangal TV",
  "cat": "serials",
  "lang": "hi",
  "id": "DangalTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_DANGAL/images/LOGO_HD/image.png",
  "url": "https://live-dangal.akamaized.net/liveabr/playlist.m3u8",
  "legacyNum": 47
 },
 {
  "num": 2,
  "name": "Shemaroo TV",
  "cat": "serials",
  "lang": "hi",
  "id": "ShemarooTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SHEMAROO_TV/images/LOGO_HD/image.png",
  "url": "https://airtelapp.shemaroo.com/shemarootv/smil:shemarootvadp.smil/playlist.m3u8",
  "legacyNum": 49
 },
 {
  "num": 3,
  "name": "Sony KAL Hindi",
  "cat": "serials",
  "lang": "hi",
  "id": "SonyKALHindi.us",
  "logo": "https://i.imgur.com/9Qq8DKh.png",
  "url": "https://wurlsonypicturestv.global.transmit.live/hls/68deeb1c0238cda82df543dd/v1/spt_sonykal_1/lg_us/latest/main/hls/playlist.m3u8",
  "legacyNum": 52
 },
 {
  "num": 4,
  "name": "Shemaroo Umang",
  "cat": "serials",
  "lang": "hi",
  "id": "ShemarooUmang.in",
  "logo": "https://dtil.tmsimg.com/assets/s143779_ld_h15_aa.png?lock=720x540",
  "url": "https://airtelapp.shemaroo.com/shemarooumang/smil:shemarooumangadp.smil/playlist.m3u8",
  "legacyNum": 50
 },
 {
  "num": 5,
  "name": "Colors Rishtey Americas",
  "cat": "serials",
  "lang": "hi",
  "id": "ColorsRishteyAmericas.in",
  "logo": "https://i.imgur.com/xkOunuW.png",
  "url": "https://manatv.akamaized.net/090823/smil:ristheyamerica.smil/playlist.m3u8",
  "refresh": false,
  "legacyNum": 731
 },
 {
  "num": 6,
  "name": "Star Plus UK (Utsav Plus)",
  "cat": "serials",
  "lang": "hi",
  "id": "UtsavPlus.uk",
  "logo": "https://i.imgur.com/TERVtWT.png",
  "url": "https://raw.githubusercontent.com/amazeyourself/adaptive-streams/refs/heads/main/streams/gb/YuppTV/UtsavPlus.m3u8",
  "refresh": false,
  "legacyNum": 736
 },
 {
  "num": 7,
  "name": "Dangal 2",
  "cat": "serials",
  "lang": "hi",
  "id": "Dangal2.in",
  "logo": "https://i.imgur.com/BEr1r7L.png",
  "url": "https://live-dangal2.akamaized.net/liveabr/playlist.m3u8",
  "legacyNum": 48
 },
 {
  "num": 8,
  "name": "DD National",
  "cat": "serials",
  "lang": "hi",
  "id": "DDNational.in",
  "logo": "https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/DD%20National.png",
  "url": "https://fta.ektv.in/live/15/master.m3u8",
  "legacyNum": 53
 },
 {
  "num": 9,
  "name": "&TV International",
  "cat": "serials",
  "lang": "hi",
  "id": "AndTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SYMANDTV/images/LOGO_HD/LOGO_HD_image.png",
  "url": "https://3f56f997.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/U2Ftc3VuZy1nYl9BbmRUVl9ITFM/playlist.m3u8",
  "legacyNum": 57
 },
 {
  "num": 10,
  "name": "Star Bharat UK (Utsav Bharat)",
  "cat": "serials",
  "lang": "hi",
  "id": "UtsavBharat.uk",
  "logo": "https://i.imgur.com/IQ2n0WY.png",
  "url": "https://d1taaads3ztvmu.cloudfront.net/120723/smil:lifeokuk.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b",
  "refresh": false,
  "legacyNum": 735
 },
 {
  "num": 11,
  "name": "DD Girnar",
  "cat": "serials",
  "lang": "gu",
  "id": "DDGirnar.in",
  "logo": "https://dtil.tmsimg.com/assets/s142782_ld_h15_aa.png?lock=720x540",
  "url": "https://fta.ektv.in/live/368/master.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  "legacyNum": 46
 },
 {
  "num": 12,
  "name": "Epic TV Digital",
  "cat": "serials",
  "lang": "hi",
  "id": "EpicTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_EPIC/images/LOGO_HD/image.png",
  "url": "https://d1fodel5fjpe8b.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/pb-68r9vf9490xt2/master.m3u8?ads.ads_cdn=cf&ads.cdn=cf",
  "legacyNum": 64
 },
 {
  "num": 13,
  "name": "Zee Dil Se",
  "cat": "serials",
  "lang": "hi",
  "id": "ZeeDilSe.in",
  "logo": "https://d2mxb63djushzm.cloudfront.net/images/Zee_Dil_Se.png",
  "url": "https://amg00862-amg00862c6-amgplt0173.playout.now3.amagi.tv/playlist/amg00862-amg00862c6-amgplt0173/playlist.m3u8",
  "legacyNum": 51
 },
 {
  "num": 14,
  "name": "Big Magic",
  "cat": "serials",
  "lang": "hi",
  "id": "BigMagic.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG002YJ850.png?lock=720x540",
  "url": "http://103.175.73.12:8080/live/13/13_0.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36",
  "legacyNum": 54
 },
 {
  "num": 15,
  "name": "Manoranjan TV",
  "cat": "serials",
  "lang": "hi",
  "id": "ManoranjanTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_MANORANJAN_TV/images/LOGO_HD/image.png",
  "url": "https://cdn.pishow.tv/ott/live/1013/master.m3u8",
  "legacyNum": 55
 },
 {
  "num": 16,
  "name": "Manoranjan Prime",
  "cat": "serials",
  "lang": "hi",
  "id": "ManoranjanPrime.in",
  "logo": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjrGNUi4TMw8UslbIJF1ja-NrA1Ps656h9cxrj6aTfl3Cm-_C2gxtBBAKz-fLdPk7rJ0YrXfNvcQaBSDFTUdPgSYt8sBA0xn4aSMPnl-J2hiKa7P3Ybjd3BlE3XjoAJ0d7HNvhy8mZFDbf1JfAdMVBpdnPBuim3y3x0zMw1D3ryOw3NCoOsPA5fMMplPbU/s500/manoranjan-prime-tv-schedule-on-dd-freedish.jpg",
  "url": "https://cdn.pishow.tv/ott/live/1474/master.m3u8",
  "legacyNum": 56
 },
 {
  "num": 17,
  "name": "Swastik Stories",
  "cat": "serials",
  "lang": "hi",
  "id": "SwastikStories.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Swastik_Stories.png",
  "url": "https://amg14122-amg14122c1-amgplt0835.playout.now3.amagi.tv/playout/amg14122/amg14122c1/amgplt0835/amgplt0835.m3u8",
  "legacyNum": 58
 },
 {
  "num": 18,
  "name": "Zee Horror Nights",
  "cat": "serials",
  "lang": "hi",
  "id": "ZeeHorrorNights.in",
  "logo": "https://d3bd0tgyk368z1.cloudfront.net/zeelg/LG%20logo%20artwork/400x200/zhornights.png",
  "url": "https://amg00862-amg00862c7-amgplt0173.playout.now3.amagi.tv/playlist/amg00862-amg00862c7-amgplt0173/playlist.m3u8",
  "legacyNum": 59
 },
 {
  "num": 19,
  "name": "SRK TV",
  "cat": "serials",
  "lang": "hi",
  "id": "SRKTV.in",
  "logo": "https://asset.bioscopelive.com/uploads/images/2025/08/11/thumbnail_backgrounds_01b5b56aa2e80823f23cc9d708141d1a_goplay_srk_tv_landscape.jpg",
  "url": "https://srknowapp.ncare.live/srktvhlswodrm/srktv.stream/playlist.m3u8",
  "legacyNum": 60
 },
 {
  "num": 20,
  "name": "Zingabad",
  "cat": "serials",
  "lang": "hi",
  "id": "Zingabad.in",
  "logo": "https://d229kpbsb5jevy.cloudfront.net/yupptvnew/content/common/logos/channel/logos/zingabad.png",
  "url": "https://stream.ottlive.co.in/zingabad/index.m3u8",
  "legacyNum": 61
 },
 {
  "num": 21,
  "name": "Zee Comedy Nation",
  "cat": "serials",
  "lang": "hi",
  "id": "ZeeComedyNation.in",
  "logo": "https://tvpnlogopus.samsungcloud.tv/platform/image/sourcelogo/vc/00/02/34/IN2100002GD_20260325T012327SQUARE.png",
  "url": "https://amg00862-amg00862c5-amgplt0173.playout.now3.amagi.tv/playlist/amg00862-amg00862c5-amgplt0173/playlist.m3u8",
  "legacyNum": 62
 },
 {
  "num": 22,
  "name": "Alright! TV",
  "cat": "serials",
  "lang": "hi",
  "id": "AlrightTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/alrght.png",
  "url": "https://d3c7vdfq3tyeyw.cloudfront.net/v1/master/071c0467fcd02420cdf0d8a1ca3524b96c27a151/rusk_media/v1/channel/ruskmedia/germane.m3u8",
  "legacyNum": 63
 },
 {
  "num": 23,
  "name": "DD Madhya Pradesh",
  "cat": "serials",
  "lang": "hi",
  "id": "DDMadhyaPradesh.in",
  "logo": "https://dtil.tmsimg.com/assets/s142790_ld_h15_aa.png?lock=720x540",
  "url": "https://mumbai-edge.smartplaytv.in/ddmadhyapradesh/index.m3u8",
  "legacyNum": 157
 },
 {
  "num": 24,
  "name": "Colors APAC",
  "cat": "serials",
  "lang": "hi",
  "id": "Colors.in",
  "logo": "https://i.imgur.com/M8uCJ0D.png",
  "url": "https://raw.githubusercontent.com/amazeyourself/adaptive-streams/refs/heads/main/streams/sg/YuppTV/ColorsAPAC.m3u8",
  "refresh": false,
  "legacyNum": 728
 },
 {
  "num": 25,
  "name": "Colors MENA HD",
  "cat": "serials",
  "lang": "hi",
  "id": "ColorsMENA.in",
  "logo": "https://i.imgur.com/LjNFTdC.png",
  "url": "https://da86m1sqpm3o0.cloudfront.net/28072023/smil:colorsme.smil/playlist.m3u8",
  "refresh": false,
  "legacyNum": 730
 },
 {
  "num": 26,
  "name": "Epic Bharat Digital",
  "cat": "serials",
  "lang": "hi",
  "id": "EpicBharat.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG0032BW6T.png?lock=720x540",
  "url": "https://dt4psgz92awc5.cloudfront.net/v1/master/071c0467fcd02420cdf0d8a1ca3524b96c27a151/naazara_tv/master.m3u8",
  "refresh": false,
  "legacyNum": 733
 },
 {
  "num": 27,
  "name": "Anjan TV",
  "cat": "serials",
  "lang": "hi",
  "id": "AnjanTV.in",
  "logo": "https://i.imgur.com/sh0yFSf.png",
  "url": "https://anjan.vstream.online/anjanorg/ngrp:anjan_hdall/playlist.m3u8",
  "refresh": false,
  "legacyNum": 742
 },
 {
  "num": 28,
  "name": "Gangaur TV",
  "cat": "serials",
  "lang": "hi",
  "id": "GangaurTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Gangaur.png",
  "url": "https://cdn.pishow.tv/ott/live/1221/master.m3u8",
  "refresh": false,
  "legacyNum": 752
 },
 {
  "num": 29,
  "name": "India TV Aap Ki Adalat",
  "cat": "serials",
  "lang": "hi",
  "id": "IndiaTVAapKiAdalat.in",
  "logo": "",
  "url": "https://amg01550-amg01550c6-samsung-in-4679.playouts.now.amagi.tv/playlist/amg01550-indiatvfast-indiatvakasamsung-samsungin/playlist.m3u8",
  "refresh": false,
  "legacyNum": 770
 },
 {
  "num": 30,
  "name": "MH One Dil Se",
  "cat": "serials",
  "lang": "hi",
  "id": "MHOneDilSe.in",
  "logo": "https://dilse.mhone.in/wp-content/uploads/2022/02/MH-ONE-dil-se-LOGO-white-copy.png",
  "url": "https://fta.ektv.in/live/351/master.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  "refresh": false,
  "legacyNum": 785
 },
 {
  "num": 31,
  "name": "Goldmines",
  "cat": "movies",
  "lang": "hi",
  "id": "Goldmines.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_GOLDMINES/images/LOGO_HD/image.png",
  "url": "https://mumt04.tangotv.in/m18aqlK4GOLDMINES/index.m3u8",
  "legacyNum": 70
 },
 {
  "num": 32,
  "name": "B4U Movies",
  "cat": "movies",
  "lang": "hi",
  "id": "B4UMovies.in",
  "logo": "https://i.imgur.com/M9kMFJl.png",
  "url": "https://cdn.pishow.tv/ott/live/419/master.m3u8",
  "refresh": false,
  "fallbacks": [
   {
    "url": "https://mumt06.tangotv.in/qYyB8fXVB4UMOVIES/index.m3u8"
   }
  ],
  "legacyNum": 725
 },
 {
  "num": 33,
  "name": "B4U Kadak",
  "cat": "movies",
  "lang": "hi",
  "id": "B4UKadak.in",
  "logo": "https://dtil.tmsimg.com/assets/s142695_ld_h15_aa.png?lock=720x540",
  "url": "https://cdn.pishow.tv/ott/live/227/master.m3u8",
  "refresh": false,
  "legacyNum": 724
 },
 {
  "num": 34,
  "name": "Goldmines Movies",
  "cat": "movies",
  "lang": "hi",
  "id": "GoldminesMovies.in",
  "logo": "https://dtil.tmsimg.com/assets/s142881_ld_h15_aa.png?lock=720x540",
  "url": "https://mumt04.tangotv.in/m18aqlK4GOLDMINEMOVIES/index.m3u8",
  "legacyNum": 71
 },
 {
  "num": 35,
  "name": "Goldmines Bollywood",
  "cat": "movies",
  "lang": "hi",
  "id": "GoldminesBollywood.in",
  "logo": "https://i.imgur.com/6mNQ9mM.png",
  "url": "https://mumt03.tangotv.in/Dsly5z3HGOLDMINESBOLLYWOOD/index.m3u8",
  "legacyNum": 76
 },
 {
  "num": 36,
  "name": "Goldmines Action",
  "cat": "movies",
  "lang": "hi",
  "id": "GoldminesAction.in",
  "logo": "https://yt3.googleusercontent.com/_X6U6bMLF-pTu5wBMFwsSI6aubGrXk2B0kUKdGiLIMqFLyDIne4Ot4ro76BS1S8fX3pWcCwS=s900-c-k-c0x00ffffff-no-rj",
  "url": "https://fta.ektv.in/live/584/master.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  "legacyNum": 77
 },
 {
  "num": 37,
  "name": "Shemaroo Josh",
  "cat": "movies",
  "lang": "hi",
  "id": "ShemarooJosh.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG00297P3E.png?lock=720x540",
  "url": "https://cdn.pishow.tv/ott/live/337/master.m3u8",
  "legacyNum": 75
 },
 {
  "num": 38,
  "name": "Hollywood Desi",
  "cat": "movies",
  "lang": "hi",
  "id": "HollywoodDesi.in",
  "logo": "https://tvpnlogopus.samsungcloud.tv/platform/image/sourcelogo/vc/00/02/34/IN3800010SH_20260623T015040SQUARE.png",
  "url": "https://d21eryt9uyhipq.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/pb-1ogxxbupxxrp7/playlist.m3u8?ads.ads_cdn=cf&ads.cdn=cf",
  "refresh": false,
  "legacyNum": 791
 },
 {
  "num": 39,
  "name": "Superfine Films Hindi",
  "cat": "movies",
  "lang": "hi",
  "id": "SuperfineFilms.in",
  "logo": "",
  "url": "https://supflm.cdn.runn.tv/runntv/stream/p_supjio/playlist.m3u8",
  "refresh": false,
  "legacyNum": 792
 },
 {
  "num": 40,
  "name": "Colors Cineplex UK",
  "cat": "movies",
  "lang": "hi",
  "id": "ColorsCineplex.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_COLORS_CINEPLEX/images/LOGO_HD/image.png",
  "url": "https://raw.githubusercontent.com/amazeyourself/adaptive-streams/refs/heads/main/streams/gb/YuppTV/ColorsCineplexUK.m3u8",
  "refresh": false,
  "legacyNum": 729
 },
 {
  "num": 41,
  "name": "Goldmines 2",
  "cat": "movies",
  "lang": "hi",
  "id": "Goldmines2.in",
  "logo": "",
  "url": "https://mumt03.tangotv.in/Dsly5z3HGOLDMINES2/index.m3u8",
  "legacyNum": 78
 },
 {
  "num": 42,
  "name": "Anmol Cinema",
  "cat": "movies",
  "lang": "hi",
  "id": "AnmolCinema.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG00260YG8.png?lock=720x540",
  "url": "http://103.175.73.12:8080/live/271/271_0.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36",
  "legacyNum": 72
 },
 {
  "num": 43,
  "name": "Zee Cine Classic",
  "cat": "movies",
  "lang": "hi",
  "id": "ZeeCineClassic.in",
  "logo": "https://i.imgur.com/QCRhS1n.png",
  "url": "https://amg00862-amg00862c8-amgplt0173.playout.now3.amagi.tv/playlist/amg00862-amg00862c8-amgplt0173/playlist.m3u8",
  "legacyNum": 73
 },
 {
  "num": 44,
  "name": "Zee South Flix",
  "cat": "movies",
  "lang": "hi",
  "id": "ZeeSouthFlix.in",
  "logo": "https://d3bd0tgyk368z1.cloudfront.net/zeelg/LG%20logo%20artwork/400x200/zsouthflix.png",
  "url": "https://amg00862-amg00862c9-amgplt0173.playout.now3.amagi.tv/playlist/amg00862-amg00862c9-amgplt0173/playlist.m3u8",
  "legacyNum": 74
 },
 {
  "num": 45,
  "name": "Manoranjan Grand",
  "cat": "movies",
  "lang": "hi",
  "id": "ManoranjanGrand.in",
  "logo": "https://dtil.tmsimg.com/assets/s143302_ld_h15_aa.png?lock=720x540",
  "url": "https://cdn.pishow.tv/ott/live/1011/master.m3u8",
  "legacyNum": 79
 },
 {
  "num": 46,
  "name": "Pocket Films",
  "cat": "movies",
  "lang": "hi",
  "id": "PocketFilms.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/p_pktflm.png",
  "url": "https://vglivessai.akamaized.net/sg/v1/manifest/611d79b11b77e2f571934fd80ca1413453772ac7/b8ada260-bb81-472b-b7c1-3a79213a84b8/e02a0ce5-6c42-4cca-bb53-e5cfecff74a9/0.m3u8",
  "legacyNum": 80
 },
 {
  "num": 47,
  "name": "The Movie Club",
  "cat": "movies",
  "lang": "hi",
  "id": "TheMovieClub.in",
  "logo": "https://tvpnlogopus.samsungcloud.tv/platform/image/sourcelogo/vc/00/02/34/IN38000072R_20260325T012318SQUARE.png",
  "url": "https://mumbai-edge.smartplaytv.in/TheMovieClub/index.m3u8",
  "legacyNum": 134
 },
 {
  "num": 48,
  "name": "The Movie Club 2",
  "cat": "movies",
  "lang": "hi",
  "id": "TheMovieClubPlus2.in",
  "logo": "https://tvpnlogopus.samsungcloud.tv/platform/image/sourcelogo/vc/00/02/34/IN40000100Y_20260204T004058SQUARE.png",
  "url": "https://d3gnyty2vddhsg.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/pb-ytipwjqub3kf8/TMC2_IN.m3u8?ads.ads_cdn=cf&ads.cdn=cf",
  "legacyNum": 135
 },
 {
  "num": 49,
  "name": "Shubh Cinema",
  "cat": "movies",
  "lang": "hi",
  "id": "ShubhCinemaTV.in",
  "logo": "https://i.imgur.com/RQhorAG.png",
  "url": "https://d393sxaxig6bax.cloudfront.net/out/v1/589cf2cf44bf42bb941e817a2240d62e/index.m3u8",
  "legacyNum": 136
 },
 {
  "num": 50,
  "name": "South Station",
  "cat": "movies",
  "lang": "hi",
  "id": "SouthStation.in",
  "logo": "https://tvpnlogopus.samsungcloud.tv/platform/image/sourcelogo/vc/00/02/34/IN3800008CX_20260325T012316SQUARE.png",
  "url": "https://cc-yw7ztecy8do3q.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-yw7ztecy8do3q/SS_IN.m3u8",
  "legacyNum": 137
 },
 {
  "num": 51,
  "name": "Manoranjan Movies",
  "cat": "movies",
  "lang": "hi",
  "id": "ManoranjanMovies.in",
  "logo": "https://dtil.tmsimg.com/assets/s143303_ld_h15_aa.png?lock=720x540",
  "url": "https://fta.ektv.in/live/47/47_0.m3u8",
  "legacyNum": 138
 },
 {
  "num": 52,
  "name": "Bollygold",
  "cat": "movies",
  "lang": "hi",
  "id": "Bollygold.in.samsung",
  "logo": "https://tvpnlogopus.samsungcloud.tv/platform/image/sourcelogo/vc/00/02/34/IN4000600Q_20260805T003941SQUARE.png",
  "url": "https://d3hhl0gm4nhbkv.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/pb-ovyg974fme8fw/playlist.m3u8?ads.ads_cdn=cf&ads.afsdk_params=%7BAFSDK_VALUE%7D&ads.app_domain=%7BAPP_DOMAIN%7D&ads.app_name=%7BAPP_NAME%7D&ads.cdn=cf&ads.device_did=%7BPSID%7D&ads.device_dnt=%7BTARGETOPT%7D&ads.privacy_values=%7BPRIVACY_VALUES%7D&ads.service_id=IN4000600Q&ads.ssai_vendor=SSSLIVE&pb_type=pb-ovyg974fme8fw_cloudfront",
  "legacyNum": 141
 },
 {
  "num": 53,
  "name": "NH BollyFlix",
  "cat": "movies",
  "lang": "hi",
  "id": "NHBollyFlix.in.samsung",
  "logo": "https://i.ibb.co/yF9MPTDK/blyflx.png",
  "url": "https://d1bnb20pevkrom.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/pb-8xs28buuqfw19/BollyFlix_IN.m3u8?ads.ads_cdn=cf&ads.afsdk_params=%7BAFSDK_VALUE%7D&ads.app_domain=%7BAPP_DOMAIN%7D&ads.app_name=%7BAPP_NAME%7D&ads.cdn=cf&ads.device_did=%7BPSID%7D&ads.device_dnt=%7BTARGETOPT%7D&ads.privacy_values=%7BPRIVACY_VALUES%7D&ads.service_id=IN46000140Q&ads.ssai_vendor=SSSLIVE&pb_type=pb-8xs28buuqfw19_cloudfront",
  "legacyNum": 142
 },
 {
  "num": 54,
  "name": "Bollywood Masala",
  "cat": "movies",
  "lang": "hi",
  "id": "BollywoodMasala.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/bollywoodmasala.png",
  "url": "https://lamhas.net/bollywoodmasala/index.m3u8",
  "refresh": false,
  "legacyNum": 727
 },
 {
  "num": 55,
  "name": "All Time Movies",
  "cat": "movies",
  "lang": "hi",
  "id": "AllTimeMovies.in",
  "logo": "https://yt3.googleusercontent.com/U4INXhwmEUOABHoemQBpI6C9t4jb9iBmDvZ3ZT3lAb9Au_jVl32NL8XDpy-9cBjRJ2LP69Ovzg=s900-c-k-c0x00ffffff-no-rj",
  "url": "https://fta.ektv.in/live/54/54_0.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  "refresh": false,
  "legacyNum": 778
 },
 {
  "num": 56,
  "name": "MH One Movies",
  "cat": "movies",
  "lang": "hi",
  "id": "MHOneMovies.in",
  "logo": "",
  "url": "https://fta.ektv.in/live/639/master.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  "refresh": false,
  "legacyNum": 786
 },
 {
  "num": 57,
  "name": "Star Gold HD",
  "cat": "movies",
  "lang": "hi",
  "id": "StarGold.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Star_Gold_HD.png",
  "url": "http://maxotts.maxdigitaltv.com/x-media/C103/master.m3u8",
  "refresh": false,
  "legacyNum": 789
 },
 {
  "num": 58,
  "name": "9XM",
  "cat": "music",
  "lang": "hi",
  "id": "9XM.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_9XM/images/LOGO_HD/image.png",
  "url": "https://wiselp.wiseplayout.com/9XM/master.m3u8",
  "legacyNum": 81
 },
 {
  "num": 59,
  "name": "9X Jalwa",
  "cat": "music",
  "lang": "hi",
  "id": "9XJalwa.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_9X_JALWA/images/LOGO_HD/image.png",
  "url": "https://wiselp.wiseplayout.com/9X_Jalwa/master.m3u8",
  "legacyNum": 85
 },
 {
  "num": 60,
  "name": "B4U Music",
  "cat": "music",
  "lang": "hi",
  "id": "B4UMusic.in",
  "logo": "https://dtil.tmsimg.com/assets/s158141_ld_h15_aa.png?lock=720x540",
  "url": "https://streams.tangotv.in/B4UMUSIC/ORIGIN/index.m3u8",
  "refresh": false,
  "legacyNum": 726
 },
 {
  "num": 61,
  "name": "YRF Music",
  "cat": "music",
  "lang": "hi",
  "id": "YRFMusic.in",
  "logo": "https://i.imgur.com/pKj3F4M.png",
  "url": "https://cdn-uw2-prod.tsv2.amagi.tv/linear/amg01412-xiaomiasia-yrfmusic-xiaomi/playlist.m3u8",
  "legacyNum": 84
 },
 {
  "num": 62,
  "name": "Shemaroo Filmi Gaane",
  "cat": "music",
  "lang": "hi",
  "id": "ShemarooFilmiGaane.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/channel/0d5b07555b2d4415aa9f145273095ed7.png",
  "url": "https://prod-runn.cdn.runn.tv/shemaroo/stream/smrfgn/playlist.m3u8",
  "legacyNum": 82
 },
 {
  "num": 63,
  "name": "Zoom (India)",
  "cat": "music",
  "lang": "hi",
  "id": "Zoom.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_ZOOM/images/LOGO_HD/image.png",
  "url": "https://dai.google.com/linear/hls/event/JCAm25qkRXiKcK1AJMlvKQ/master.m3u8",
  "legacyNum": 87
 },
 {
  "num": 64,
  "name": "Music India",
  "cat": "music",
  "lang": "hi",
  "id": "MusicIndia.in",
  "logo": "https://dtil.tmsimg.com/assets/s143563_ld_h15_aa.png?lock=720x540",
  "url": "https://mumt05.tangotv.in/87NeALx2MUSICINDIA/index.m3u8",
  "refresh": false,
  "fallbacks": [
   {
    "url": "https://streams.tangotv.in/MUSICINDIA/ORIGIN/index.m3u8"
   }
  ],
  "legacyNum": 771
 },
 {
  "num": 65,
  "name": "Epic Music",
  "cat": "music",
  "lang": "hi",
  "id": "EpicMusic.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SHOWBOX/images/LOGO_HD/image.png",
  "url": "https://cc-3cyxq80qusspd.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-3cyxq80qusspd/playlist.m3u8",
  "legacyNum": 86
 },
 {
  "num": 66,
  "name": "Valam TV Dayro",
  "cat": "music",
  "lang": "gu",
  "id": "ValamTVDayro.in",
  "logo": "https://papaji.freetvindia.com/media/channels/Valam_Dayro.png",
  "url": "https://mumt03.tangotv.in/Dsly5z3HVALAMDAIRO/index.m3u8",
  "legacyNum": 83
 },
 {
  "num": 67,
  "name": "NH BollyRaga",
  "cat": "music",
  "lang": "hi",
  "id": "NHBollyRaga.in.samsung",
  "logo": "https://i.ibb.co/BKB9mv1K/NH-Bolly-Raga.png",
  "url": "https://d3q7boydbwbbm0.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/pb-herfuyvo6swzh/BollyRaga_IN.m3u8?ads.ads_cdn=cf&ads.afsdk_params=%7BAFSDK_VALUE%7D&ads.app_domain=%7BAPP_DOMAIN%7D&ads.app_name=%7BAPP_NAME%7D&ads.cdn=cf&ads.device_did=%7BPSID%7D&ads.device_dnt=%7BTARGETOPT%7D&ads.privacy_values=%7BPRIVACY_VALUES%7D&ads.service_id=IN460001373&ads.ssai_vendor=SSSLIVE&pb_type=pb-herfuyvo6swzh_cloudfront",
  "legacyNum": 143
 },
 {
  "num": 68,
  "name": "Boogle Bollywood",
  "cat": "music",
  "lang": "hi",
  "id": "BoogleBollywood.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Boogle_Bollywood.png",
  "url": "https://yuppnimrestreammum.akamaized.net/181224/smil:bogglebollywood.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b",
  "legacyNum": 144
 },
 {
  "num": 69,
  "name": "Insync",
  "cat": "music",
  "lang": "en",
  "id": "Insync.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Insync.png",
  "url": "https://d1msejlow1t3l4.cloudfront.net/fta/insync/playlist.m3u8",
  "legacyNum": 145
 },
 {
  "num": 70,
  "name": "Songdew TV",
  "cat": "music",
  "lang": "hi",
  "id": "SongdewTV.in",
  "logo": "https://dtil.tmsimg.com/assets/s142920_ld_h9_aa.png?lock=720x540",
  "url": "https://yuppnimrestreammum.akamaized.net/181224/smil:songdewtv.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b",
  "legacyNum": 146
 },
 {
  "num": 71,
  "name": "Stingray Classic Rock",
  "cat": "music",
  "lang": "en",
  "id": "StingrayClassicRock.ca",
  "logo": "https://i.imgur.com/FBgu8yB.png",
  "url": "https://lotus.stingray.com/manifest/ose-101ads-montreal/samsungtvplus/master.m3u8",
  "legacyNum": 147
 },
 {
  "num": 72,
  "name": "E24",
  "cat": "music",
  "lang": "hi",
  "id": "E24.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_E24/images/LOGO_HD/image.png",
  "url": "https://mumt04.tangotv.in/m18aqlK4E24/index.m3u8",
  "refresh": false,
  "legacyNum": 732
 },
 {
  "num": 73,
  "name": "Green Gold TV",
  "cat": "cartoons",
  "lang": "hi",
  "id": "GreenGoldTV.in",
  "logo": "https://i.ibb.co/TDPsPVkT/Greengoldtv.png",
  "url": "https://cc-szrmqvu8zkg16.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-szrmqvu8zkg16/greengold/stream/grngld/playlist.m3u8",
  "legacyNum": 65
 },
 {
  "num": 74,
  "name": "WOW Kidz",
  "cat": "cartoons",
  "lang": "hi",
  "id": "WOWKidz.in",
  "logo": "https://d229kpbsb5jevy.cloudfront.net/yupptvnew/content/common/channel/logos/mjvezt.png",
  "url": "https://yuppparoriglin.akamaized.net/181224/smil:wowkidzhindi.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b",
  "legacyNum": 66
 },
 {
  "num": 75,
  "name": "PowerKids TV",
  "cat": "cartoons",
  "lang": "hi",
  "id": "PowerkidsTV.in",
  "logo": "https://tvpnlogopus.samsungcloud.tv/platform/image/sourcelogo/vc/00/02/34/IN2500003JW_20261006T042333SQUARE.png",
  "url": "https://d1s1t403pzp2rz.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/pb-caowluvnwycy4/powerkids.m3u8?ads.ads_cdn=cf&ads.cdn=cf",
  "refresh": false,
  "legacyNum": 790
 },
 {
  "num": 76,
  "name": "KidDo MATIX",
  "cat": "cartoons",
  "lang": "hi",
  "id": "KidDoMATIX.in",
  "logo": "https://tvpnlogopus.samsungcloud.tv/platform/image/sourcelogo/vc/00/02/34/IN4600008T4_20260623T015209SQUARE.png",
  "url": "https://cc-le0kohm4qt3mk.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-le0kohm4qt3mk/OTM/OTM_KiddoMatix-SCTE_SAMSUNG/playlist.m3u8",
  "refresh": false,
  "legacyNum": 794
 },
 {
  "num": 77,
  "name": "Hooray Kids",
  "cat": "cartoons",
  "lang": "hi",
  "id": "HoorayKids.in",
  "logo": "https://tvpnlogopus.samsungcloud.tv/platform/image/sourcelogo/vc/00/02/34/IN4600009F9_20260623T015044SQUARE.png",
  "url": "https://cc-hcf2o1ghsvvdu.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-hcf2o1ghsvvdu/OTM/OTM_HoorayKids-SCTE_SAMSUNG/playlist.m3u8",
  "refresh": false,
  "legacyNum": 795
 },
 {
  "num": 78,
  "name": "Epic Kids",
  "cat": "cartoons",
  "lang": "hi",
  "id": "EpicKids.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_GUBBARE/images/LOGO_HD/image.png",
  "url": "https://cc-t8lqe1o99pszu.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-t8lqe1o99pszu/playlist.m3u8",
  "legacyNum": 68
 },
 {
  "num": 79,
  "name": "The Jungle Book",
  "cat": "cartoons",
  "lang": "hi",
  "id": "TheJungleBook.in",
  "logo": "https://pash.ink/storage/uploads/JungleBook_Logo.png",
  "url": "https://cc-4bhi5osabejc9.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-4bhi5osabejc9/junglebook.m3u8",
  "legacyNum": 67
 },
 {
  "num": 80,
  "name": "Unique TV",
  "cat": "cartoons",
  "lang": "hi",
  "id": "UniqueTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Unique_Tv.png",
  "url": "https://fta.ektv.in/live/688/master.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  "refresh": false,
  "fallbacks": [
   {
    "url": "https://mumt05.tangotv.in/87NeALx2UNIQUETV/index.m3u8"
   }
  ],
  "legacyNum": 788
 },
 {
  "num": 81,
  "name": "Mr Bean Animated",
  "cat": "cartoons",
  "lang": "en",
  "id": "MrBeanAnimated.uk",
  "logo": "https://static.wikia.nocookie.net/logopedia/images/2/25/Mr._Bean_Animated_Series_stacked_logo.png",
  "url": "https://amg00627-amg00627c23-samsung-au-4110.playouts.now.amagi.tv/playlist.m3u8",
  "legacyNum": 139
 },
 {
  "num": 82,
  "name": "Baby Shark TV",
  "cat": "cartoons",
  "lang": "en",
  "id": "BabySharkTV.us",
  "logo": "https://i.imgur.com/SbBKr8L.png",
  "url": "https://newidco-babysharktv-1-us.roku.wurl.tv/playlist.m3u8",
  "legacyNum": 140
 },
 {
  "num": 83,
  "name": "TV9 Gujarati",
  "cat": "news",
  "lang": "gu",
  "id": "TV9Gujarati.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_TV9_GUJARATI/images/LOGO_HD/image.png",
  "url": "https://amg01106-amg01106c6-amgplt0747.playout.now3.amagi.tv/amg01106c6/hls.m3u8",
  "legacyNum": 1
 },
 {
  "num": 84,
  "name": "Aaj Tak",
  "cat": "news",
  "lang": "hi",
  "id": "AajTak.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_AAJ_TAK/images/LOGO_HD/image.png",
  "url": "https://d1rc86nwwc9fag.cloudfront.net/vglive-sk-791258/master.m3u8",
  "legacyNum": 13
 },
 {
  "num": 85,
  "name": "ABP Asmita",
  "cat": "news",
  "lang": "gu",
  "id": "ABPAsmita.in",
  "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/ABP_Asmita_logo.svg/500px-ABP_Asmita_logo.svg.png",
  "url": "https://d2l4ar6y3mrs4k.cloudfront.net/live-streaming/asmita-livetv/master.m3u8",
  "legacyNum": 3
 },
 {
  "num": 86,
  "name": "ABP News",
  "cat": "news",
  "lang": "hi",
  "id": "ABPNews.in",
  "logo": "https://dtil.tmsimg.com/assets/s158138_ld_h15_aa.png?lock=720x540",
  "url": "https://abpmitv.akamaized.net/hls/live/2042842/abpnews/master.m3u8",
  "legacyNum": 14
 },
 {
  "num": 87,
  "name": "Sandesh News",
  "cat": "news",
  "lang": "gu",
  "id": "SandeshNews.in",
  "logo": "https://dtil.tmsimg.com/assets/s143755_ld_h15_aa.png?lock=720x540",
  "url": "https://stream.ottlive.co.in/sandeshnews/index.m3u8",
  "legacyNum": 2
 },
 {
  "num": 88,
  "name": "India TV",
  "cat": "news",
  "lang": "hi",
  "id": "IndiaTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_INDIA_TV/images/LOGO_HD/image.png",
  "url": "https://vg-indiatv-waves.vgcdn.net/vglive-sk-394591/playlist.m3u8",
  "legacyNum": 15
 },
 {
  "num": 89,
  "name": "News18 Gujarati",
  "cat": "news",
  "lang": "gu",
  "id": "News18Gujarati.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NEWS18_GUJARATI/images/LOGO_HD/image.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/News18_Gujarati_NW18_MOB/output01/master.m3u8",
  "legacyNum": 6
 },
 {
  "num": 90,
  "name": "News18 India",
  "cat": "news",
  "lang": "hi",
  "id": "News18India.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NEWS18_INDIA/images/LOGO_HD/image.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/News18_India_NW18_MOB/output01/master.m3u8",
  "legacyNum": 17
 },
 {
  "num": 91,
  "name": "Zee 24 Kalak",
  "cat": "news",
  "lang": "gu",
  "id": "Zee24Kalak.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG00230P1R.png?lock=720x540",
  "url": "https://vg-zeefta.akamaized.net/ptnr-yupptv/title-zee24kalak/v1/manifest/611d79b11b77e2f571934fd80ca1413453772ac7/497f7199-758d-495d-9d2f-a5489231c428/14b7c8ec-16da-47f2-8d7e-5bbaec67b3e2/3.m3u8",
  "legacyNum": 7
 },
 {
  "num": 92,
  "name": "Zee News",
  "cat": "news",
  "lang": "hi",
  "id": "ZeeNews.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG0023VWYC.png?lock=720x540",
  "url": "https://dknttpxmr0dwf.cloudfront.net/index_57.m3u8",
  "legacyNum": 16
 },
 {
  "num": 93,
  "name": "NDTV India",
  "cat": "news",
  "lang": "hi",
  "id": "NDTVIndia.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NDTV_INDIA/images/LOGO_HD/image.png",
  "url": "https://backupndtvindiaelemarchana.akamaized.net/hls/live/2004134/ndtvindia/master_1.m3u8",
  "legacyNum": 18
 },
 {
  "num": 94,
  "name": "Republic Bharat",
  "cat": "news",
  "lang": "hi",
  "id": "RepublicBharat.in",
  "logo": "https://dtil.tmsimg.com/assets/s143724_ld_h15_aa.png?lock=720x540",
  "url": "https://cdn.pishow.tv/ott/live/1053/master.m3u8",
  "legacyNum": 19
 },
 {
  "num": 95,
  "name": "TV9 Bharatvarsh",
  "cat": "news",
  "lang": "hi",
  "id": "TV9Bharatvarsh.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_TV9_BHARATVARSH/images/LOGO_HD/image.png",
  "url": "https://amg01106-amg01106c2-amgplt0747.playout.now3.amagi.tv/amg01106c2/hls.m3u8",
  "legacyNum": 20
 },
 {
  "num": 96,
  "name": "VTV News",
  "cat": "news",
  "lang": "gu",
  "id": "VTVNews.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_VTV_GUJARATI/images/LOGO_HD/image.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/bbbd0954bad143e783c4bd3ab6ed05bc/index.m3u8",
  "legacyNum": 5
 },
 {
  "num": 97,
  "name": "Gujarat First",
  "cat": "news",
  "lang": "gu",
  "id": "GujaratFirst.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Gujarat_First_24x7.png",
  "url": "https://live1.ottlive.co.in/gujaratfirst/index.m3u8",
  "legacyNum": 8
 },
 {
  "num": 98,
  "name": "Times Now Navbharat",
  "cat": "news",
  "lang": "hi",
  "id": "TimesNowNavbharat.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_TIMES_NOW_NAVBHARAT_HD/images/LOGO_HD/image.png",
  "url": "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/a5ee7c4e7a2a4b15a22a3bcf523b9776/index.m3u8",
  "legacyNum": 21
 },
 {
  "num": 99,
  "name": "DD News",
  "cat": "news",
  "lang": "hi",
  "id": "DDNews.in",
  "logo": "https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/DD%20News%20HD.png",
  "url": "https://mumbai-edge.smartplaytv.in/DDNews/index.m3u8",
  "legacyNum": 23
 },
 {
  "num": 100,
  "name": "Sansad TV 1 HD",
  "cat": "news",
  "lang": "hi",
  "id": "SansadTV1.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SANSAD_TV_SYMHYP_1_HD/images/LOGO_HD/LOGO_HD_image.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/fff8f20221d5456e8922e689d71dedc3/index.m3u8",
  "legacyNum": 24
 },
 {
  "num": 101,
  "name": "GS TV",
  "cat": "news",
  "lang": "gu",
  "id": "GSTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/GS_TV.png",
  "url": "https://cdnplay.peanutsquare.com/560828843292539228453915.m3u8",
  "legacyNum": 4
 },
 {
  "num": 102,
  "name": "Mantavya News",
  "cat": "news",
  "lang": "gu",
  "id": "MantavyaNews.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Mantavya_News.png",
  "url": "https://d1msejlow1t3l4.cloudfront.net/fta/mantavya/playlist.m3u8",
  "legacyNum": 9
 },
 {
  "num": 103,
  "name": "India News Gujarati",
  "cat": "news",
  "lang": "gu",
  "id": "IndiaNewsGujarati.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/India_News_Gujarat.png",
  "url": "https://cdn.pishow.tv/ott/live/339/master.m3u8",
  "legacyNum": 10
 },
 {
  "num": 104,
  "name": "News Capital Gujarat",
  "cat": "news",
  "lang": "gu",
  "id": "NewsCapitalGujarat.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/NewsCapital_Gujarat.png",
  "url": "https://www.newscapital.com/hls/main4/stream.m3u8",
  "legacyNum": 11
 },
 {
  "num": 105,
  "name": "TV13 Gujarati",
  "cat": "news",
  "lang": "gu",
  "id": "TV13Gujarati.in",
  "logo": "https://www.tv13gujarati.com/assets/front/img/footer-logo.jpg",
  "url": "https://live.wrencdn.in/wrencdn/hls/tv13_web/index.m3u8",
  "legacyNum": 12
 },
 {
  "num": 106,
  "name": "News Nation",
  "cat": "news",
  "lang": "hi",
  "id": "NewsNation.in",
  "logo": "https://dtil.tmsimg.com/assets/s143596_ld_h15_aa.png?lock=720x540",
  "url": "https://cc-52950m0v2qv0p.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-52950m0v2qv0p/nntv/national/index.m3u8",
  "legacyNum": 22
 },
 {
  "num": 107,
  "name": "Zee Bharat",
  "cat": "news",
  "lang": "hi",
  "id": "ZeeBharat.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG00230QBL.png?lock=720x540",
  "url": "https://vg-zeefta.akamaized.net/ptnr-yupptv/title-zeehindustan/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/96bbab12-582e-4540-af70-510ab6824581/main.m3u8",
  "legacyNum": 25
 },
 {
  "num": 108,
  "name": "ABP Ganga",
  "cat": "news",
  "lang": "hi",
  "id": "ABPGanga.in",
  "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/ABP_Ganga.svg/500px-ABP_Ganga.svg.png",
  "url": "https://d2l4ar6y3mrs4k.cloudfront.net/live-streaming/ganga-livetv/master.m3u8",
  "legacyNum": 26
 },
 {
  "num": 109,
  "name": "Good News Today",
  "cat": "news",
  "lang": "hi",
  "id": "GoodNewsToday.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_GOOD_NEWS_TODAY/images/LOGO_HD/image.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/75f3183e143240a29fbddd502a6a3f8d/index.m3u8",
  "legacyNum": 27
 },
 {
  "num": 110,
  "name": "India TV Speed News",
  "cat": "news",
  "lang": "hi",
  "id": "IndiaTVSpeedNews.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_INDIA_TV_SPEED_NEWS/images/LOGO_HD/image.png",
  "url": "https://cc-lyf4c0hwzg5dd.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-lyf4c0hwzg5dd/v1/vglive-sk-479089/main.m3u8",
  "legacyNum": 28
 },
 {
  "num": 111,
  "name": "Kadak",
  "cat": "news",
  "lang": "hi",
  "id": "Kadak.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Kadak.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/Kadak_NW18_MOB/output01/master.m3u8",
  "legacyNum": 29
 },
 {
  "num": 112,
  "name": "Lokmat Bharat",
  "cat": "news",
  "lang": "hi",
  "id": "LokmatBharat.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/lokmatbharat.png",
  "url": "https://stream.ottlive.co.in/lokmatbharat/index.m3u8",
  "legacyNum": 30
 },
 {
  "num": 113,
  "name": "TV7 Bharat",
  "cat": "news",
  "lang": "hi",
  "id": "TV7Bharat.in",
  "logo": "https://tv7bharat.tv/wp-content/uploads/2023/07/Logo-Bharat.jpg",
  "url": "https://vglivessai.akamaized.net/sg/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/797fcff8-10d6-4c9c-a409-8d0c4fa5c8dd/index.m3u8",
  "legacyNum": 31
 },
 {
  "num": 114,
  "name": "Bharat24",
  "cat": "news",
  "lang": "hi",
  "id": "Bharat24.in",
  "logo": "https://dtil.tmsimg.com/assets/s142710_ld_h15_aa.png?lock=720x540",
  "url": "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/2774c390ad884e06a7b0257c8489e23d/index.m3u8",
  "legacyNum": 32
 },
 {
  "num": 115,
  "name": "Sudarshan News",
  "cat": "news",
  "lang": "hi",
  "id": "SudarshanNews.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SUDARSHAN_NEWS/images/LOGO_HD/image.png",
  "url": "https://ott.livelegitpro.in/sudarshannews/sudarshannews/tracks-v1/index.fmp4.m3u8",
  "legacyNum": 33
 },
 {
  "num": 116,
  "name": "News 24 (India)",
  "cat": "news",
  "lang": "hi",
  "id": "News24.in",
  "logo": "https://dtil.tmsimg.com/assets/s90009_ld_h15_aa.png?lock=720x540",
  "url": "https://stream.ottlive.co.in/news24/index.m3u8",
  "legacyNum": 34
 },
 {
  "num": 117,
  "name": "India News",
  "cat": "news",
  "lang": "hi",
  "id": "IndiaNews.in",
  "logo": "https://dtil.tmsimg.com/assets/s143190_ld_h15_aa.png?lock=720x540",
  "url": "https://fta.ektv.in/live/297/master.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  "legacyNum": 35
 },
 {
  "num": 118,
  "name": "IBC 24",
  "cat": "news",
  "lang": "hi",
  "id": "IBC24.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_IBC24/images/LOGO_HD/image.png",
  "url": "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/0bfbd0b9de7f4407949202296560c0fe/index.m3u8",
  "legacyNum": 36
 },
 {
  "num": 119,
  "name": "Vande Bharat News",
  "cat": "news",
  "lang": "hi",
  "id": "VandeBharatNews.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Vande_Bharat.png",
  "url": "https://stream.ottlive.co.in/vandebharatnews/index.m3u8",
  "legacyNum": 37
 },
 {
  "num": 120,
  "name": "APN News",
  "cat": "news",
  "lang": "hi",
  "id": "APN.in",
  "logo": "https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/APN.png",
  "url": "https://d1msejlow1t3l4.cloudfront.net/fta/apnnews/playlist.m3u8",
  "legacyNum": 153
 },
 {
  "num": 121,
  "name": "Jantantra TV",
  "cat": "news",
  "lang": "hi",
  "id": "JantantraTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Jantantra.png",
  "url": "https://d1msejlow1t3l4.cloudfront.net/fta/jantantratv/playlist.m3u8",
  "legacyNum": 154
 },
 {
  "num": 122,
  "name": "Sansad TV 2 HD",
  "cat": "news",
  "lang": "hi",
  "id": "SansadTV2.in",
  "logo": "https://dtil.tmsimg.com/assets/s143761_ld_h15_aa.png?lock=720x540",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/e4182054dce340da9e0ff38b6b3658a4/index.m3u8",
  "legacyNum": 155
 },
 {
  "num": 123,
  "name": "Bharat Samachar",
  "cat": "news",
  "lang": "hi",
  "id": "BharatSamachar.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_BHARAT_SAMACHAR/images/LOGO_HD/image.png",
  "url": "https://mumt03.tangotv.in/Dsly5z3HBHARATSAMACHAR/index.m3u8",
  "legacyNum": 163
 },
 {
  "num": 124,
  "name": "India Daily Live",
  "cat": "news",
  "lang": "hi",
  "id": "IndiaDailyLive.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/India_Daily_24x7.png",
  "url": "https://indiadaily.ottlive.co.in/indiadailylive/index.m3u8",
  "legacyNum": 164
 },
 {
  "num": 125,
  "name": "India News Rajasthan",
  "cat": "news",
  "lang": "hi",
  "id": "IndiaNewsRajasthan.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/India_News_Rajasthan.png",
  "url": "https://fta.ektv.in/live/601/master.m3u8",
  "legacyNum": 165
 },
 {
  "num": 126,
  "name": "India News Uttar Pradesh",
  "cat": "news",
  "lang": "hi",
  "id": "IndiaNewsUttarPradesh.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/India_News_UP.png",
  "url": "https://fta.ektv.in/live/304/master.m3u8",
  "legacyNum": 166
 },
 {
  "num": 127,
  "name": "NDTV Madhya Pradesh Chhattisgarh",
  "cat": "news",
  "lang": "hi",
  "id": "NDTVMadhyaPradeshChhattisgarh.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NDTV_MPCG/images/LOGO_HD/image.png",
  "url": "https://ndtvregional.akamaized.net/hls/live/2102726-b/ndtvmpcg/master_1.m3u8",
  "legacyNum": 167
 },
 {
  "num": 128,
  "name": "NDTV Rajasthan",
  "cat": "news",
  "lang": "hi",
  "id": "NDTVRajasthan.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NDTV_RAJASTHAN/images/LOGO_HD/image.png",
  "url": "https://ndtvregional.akamaized.net/hls/live/2102726-b/ndtvraj/master_1.m3u8",
  "legacyNum": 168
 },
 {
  "num": 129,
  "name": "News18 Bihar Jharkhand",
  "cat": "news",
  "lang": "hi",
  "id": "News18BiharJharkhand.in",
  "logo": "https://i.imgur.com/FQ3zDZE.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/News18_Bihar_Jharkhand_NW18_MOB/output01/master.m3u8",
  "legacyNum": 169
 },
 {
  "num": 130,
  "name": "News18 Delhi NCR JK",
  "cat": "news",
  "lang": "hi",
  "id": "News18DelhiNCRJK.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/News18JKLH.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/News18_JKLH_NW18_MOB/output01/master.m3u8",
  "legacyNum": 170
 },
 {
  "num": 131,
  "name": "News18 Madhya Pradesh / Chhattisgarh",
  "cat": "news",
  "lang": "hi",
  "id": "News18MadhyaPradeshChhattisgarh.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NEWS18_MADHYA_PRADESH_CHHATTISGARH/images/LOGO_HD/image.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/News18_MP_Chhattisgarh_NW18_MOB/output01/master.m3u8",
  "legacyNum": 171
 },
 {
  "num": 132,
  "name": "News18 Punjab / Haryana / Himachal",
  "cat": "news",
  "lang": "hi",
  "id": "News18PunjabHaryanaHimachal.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NEWS18_PUNJAB_HARYANA/images/LOGO_HD/image.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/News18_Punjab_Haryana_HP_NW18_MOB/output01/master.m3u8",
  "legacyNum": 172
 },
 {
  "num": 133,
  "name": "News18 Rajasthan",
  "cat": "news",
  "lang": "hi",
  "id": "News18Rajasthan.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NEWS18_RAJASTHAN/images/LOGO_HD/image.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/News18_Rajasthan_NW18_MOB/output01/master.m3u8",
  "legacyNum": 173
 },
 {
  "num": 134,
  "name": "News18 Uttar Pradesh Uttarakhand",
  "cat": "news",
  "lang": "hi",
  "id": "News18UttarPradeshUttarakhand.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NEWS18_UTTAR_PRADESH_UTTARAKHAND/images/LOGO_HD/image.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/News18_UP_Uttarakhand_NW18_MOB/output01/master.m3u8",
  "legacyNum": 174
 },
 {
  "num": 135,
  "name": "Sach Bedhadak",
  "cat": "news",
  "lang": "hi",
  "id": "SachBedhadak.in",
  "logo": "https://dtil.tmsimg.com/assets/s158864_ld_h15_aa.png?lock=720x540",
  "url": "https://sbnews.nexcdn.online/sbnews/live/index.m3u8",
  "legacyNum": 175
 },
 {
  "num": 136,
  "name": "Vistaar News",
  "cat": "news",
  "lang": "hi",
  "id": "VistaarNews.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_VISTAAR_NEWS/images/LOGO_HD/image.png",
  "url": "https://stream.ottlive.co.in/vistaartv/index.m3u8",
  "legacyNum": 176
 },
 {
  "num": 137,
  "name": "Zee Delhi NCR Haryana",
  "cat": "news",
  "lang": "hi",
  "id": "ZeeDelhiNCRHaryana.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG0023166M.png?lock=720x540",
  "url": "https://vg-zeefta.akamaized.net/ptnr-yupptv/title-zeedelhincr/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/cc483a15-1b39-4642-872d-5d08d362ed01/main.m3u8",
  "legacyNum": 177
 },
 {
  "num": 138,
  "name": "Zee Madhya Pradesh Chhattisgarh",
  "cat": "news",
  "lang": "hi",
  "id": "ZeeMadhyaPradeshChhattisgarh.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG002316X5.png?lock=720x540",
  "url": "https://vg-zeefta.akamaized.net/ptnr-yupptv/title-zeemadhyachhattisgarh/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/2ab17056-6187-4f0e-a34d-f436ac479d6c/main.m3u8",
  "legacyNum": 178
 },
 {
  "num": 139,
  "name": "Zee Rajasthan",
  "cat": "news",
  "lang": "hi",
  "id": "ZeeRajasthan.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG00231732.png?lock=720x540",
  "url": "https://vg-zeefta.akamaized.net/ptnr-yupptv/title-zeerajashthannews/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/8e864b9a-1681-41a0-99a6-387490bc5b24/main.m3u8",
  "legacyNum": 179
 },
 {
  "num": 140,
  "name": "India Today",
  "cat": "news",
  "lang": "en",
  "id": "IndiaToday.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_INDIA_TODAY/images/LOGO_HD/image.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/d4435039c7d1433d9b9d0b6cdc9dd4ff/index.m3u8",
  "legacyNum": 38
 },
 {
  "num": 141,
  "name": "CNN News 18",
  "cat": "news",
  "lang": "en",
  "id": "CNNNews18.in",
  "logo": "https://dtil.tmsimg.com/assets/s142747_ld_h15_aa.png?lock=720x540",
  "url": "https://n18syndication.akamaized.net/bpk-tv/CNN_News18_NW18_MOB/output01/master.m3u8",
  "legacyNum": 39
 },
 {
  "num": 142,
  "name": "NDTV",
  "cat": "news",
  "lang": "en",
  "id": "NDTV.in",
  "logo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Ndtv-logo-new.svg/1280px-Ndtv-logo-new.svg.png",
  "url": "https://web-ndtv24x7-uk.akamaized.net/hls/live/2109290/ndtv24x7uk/master.m3u8",
  "legacyNum": 40
 },
 {
  "num": 143,
  "name": "Republic TV",
  "cat": "news",
  "lang": "en",
  "id": "RepublicTV.in",
  "logo": "https://dtil.tmsimg.com/assets/s143723_ld_h15_aa.png?lock=720x540",
  "url": "https://samsung-republictv.amagi.tv/ts-ap-s1-n1/playlist/samsungin-republictv-samsungindia/playlist.m3u8",
  "legacyNum": 41
 },
 {
  "num": 144,
  "name": "News9Live",
  "cat": "news",
  "lang": "en",
  "id": "News9Live.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/News9.png",
  "url": "https://amg01106-amg01106c3-amgplt0747.playout.now3.amagi.tv/amg01106c3/hls.m3u8",
  "legacyNum": 42
 },
 {
  "num": 145,
  "name": "Mirror Now",
  "cat": "news",
  "lang": "en",
  "id": "MirrorNow.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_MIRROR_NOW/images/LOGO_HD/image.png",
  "url": "https://dai.google.com/linear/hls/event/ClPOullTQky5vGPf7fMZ8g/master.m3u8",
  "legacyNum": 43
 },
 {
  "num": 146,
  "name": "NewsX",
  "cat": "news",
  "lang": "en",
  "id": "NewsX.in",
  "logo": "https://dtil.tmsimg.com/assets/s143624_ld_h15_aa.png?lock=720x540",
  "url": "https://cdn.pishow.tv/ott/live/1765/master.m3u8",
  "legacyNum": 44
 },
 {
  "num": 147,
  "name": "DD India",
  "cat": "news",
  "lang": "en",
  "id": "DDIndia.in",
  "logo": "https://dtil.tmsimg.com/assets/s158251_ld_h15_aa.png?lock=720x540",
  "url": "https://fta.ektv.in/live/119/119_0.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  "legacyNum": 45
 },
 {
  "num": 148,
  "name": "Aaj Ki Khabar",
  "cat": "news",
  "lang": "hi",
  "id": "AajKiKhabar.in",
  "logo": "https://m.media-amazon.com/images/I/71q8sOMPwHL.png",
  "url": "https://stream.ottlive.co.in/aajkikhabar/index.m3u8",
  "refresh": false,
  "legacyNum": 701
 },
 {
  "num": 149,
  "name": "Asian News",
  "cat": "news",
  "lang": "hi",
  "id": "AsianNews.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Asian_News.png",
  "url": "https://stream.ottlive.co.in/asiannews/index.m3u8",
  "refresh": false,
  "legacyNum": 702
 },
 {
  "num": 150,
  "name": "Awaaz India TV",
  "cat": "news",
  "lang": "hi",
  "id": "AwaazIndiaTV.in",
  "logo": "https://i.imgur.com/eKQs51V.png",
  "url": "https://awaazindia.livebox.co.in/AwaazIndaTVhls/Live.m3u8",
  "refresh": false,
  "legacyNum": 703
 },
 {
  "num": 151,
  "name": "Bansal News",
  "cat": "news",
  "lang": "hi",
  "id": "BansalNews.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_BANSAL_NEWS/images/LOGO_HD/image.png",
  "url": "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/4f8d92312b9a4783bbd706cf7ed86085/index.m3u8",
  "refresh": false,
  "legacyNum": 704
 },
 {
  "num": 152,
  "name": "Bharat AtoZ",
  "cat": "news",
  "lang": "hi",
  "id": "BharatAtoZ.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Bharat_AtoZ.png",
  "url": "https://live.ekamraott.com/4tv/bharata2z/index.m3u8",
  "refresh": false,
  "legacyNum": 705
 },
 {
  "num": 153,
  "name": "BSTV",
  "cat": "news",
  "lang": "hi",
  "id": "BSTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/BSTV.png",
  "url": "https://samitaorigin.tangotv.in/BSTV/SAMITAORIGIN/index.m3u8",
  "refresh": false,
  "legacyNum": 706
 },
 {
  "num": 154,
  "name": "Hindi Khabar",
  "cat": "news",
  "lang": "hi",
  "id": "HindiKhabar.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_HINDI_KHABAR/images/LOGO_HD/image.png",
  "url": "https://livingindiaottlive.akamaized.net/hindikhabar/index.m3u8",
  "refresh": false,
  "legacyNum": 707
 },
 {
  "num": 155,
  "name": "HNN 24x7",
  "cat": "news",
  "lang": "hi",
  "id": "HNN24x7.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/HNN24x7.png",
  "url": "https://mumt07.tangotv.in/zHjX9OFlHNN24X7/index.m3u8",
  "refresh": false,
  "legacyNum": 708
 },
 {
  "num": 156,
  "name": "HSTV",
  "cat": "news",
  "lang": "hi",
  "id": "HSTV.in",
  "logo": "https://ibb.co/Ng5nkX6F",
  "url": "https://live.castmaxcloud.com/live/hstv.m3u8",
  "refresh": false,
  "legacyNum": 709
 },
 {
  "num": 157,
  "name": "IN 24 News",
  "cat": "news",
  "lang": "hi",
  "id": "IN24News.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/in24news.png",
  "url": "https://stream.ottlive.co.in/in24news/index.m3u8",
  "refresh": false,
  "legacyNum": 710
 },
 {
  "num": 158,
  "name": "Ind 24",
  "cat": "news",
  "lang": "hi",
  "id": "Ind24.in",
  "logo": "https://i.imgur.com/exRpVmL.png",
  "url": "https://livestream.jswk.online/ind24/live/index.m3u8",
  "refresh": false,
  "legacyNum": 711
 },
 {
  "num": 159,
  "name": "India Voice",
  "cat": "news",
  "lang": "hi",
  "id": "IndiaVoice.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/India_Voice.png",
  "url": "https://d1msejlow1t3l4.cloudfront.net/fta/indiavoice/playlist.m3u8",
  "refresh": false,
  "legacyNum": 712
 },
 {
  "num": 160,
  "name": "JK 24x7 News",
  "cat": "news",
  "lang": "hi",
  "id": "JK24x7News.in",
  "logo": "https://dtil.tmsimg.com/assets/s143237_ld_h9_aa.png?lock=720x540",
  "url": "https://samitaorigin.tangotv.in/JKL24X7NEWS/SAMITAORIGIN/index.m3u8",
  "refresh": false,
  "legacyNum": 713
 },
 {
  "num": 161,
  "name": "KBC News",
  "cat": "news",
  "lang": "hi",
  "id": "KBCNews.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/kbcnews.png",
  "url": "https://stream.ottlive.co.in/kbcnews/index.m3u8",
  "refresh": false,
  "legacyNum": 714
 },
 {
  "num": 162,
  "name": "KBP Times",
  "cat": "news",
  "lang": "hi",
  "id": "KBPTimes.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/KBPTimes.png",
  "url": "https://kbpnews.cloud/Kbptimes/Kbptimeslive/video.m3u8",
  "refresh": false,
  "legacyNum": 715
 },
 {
  "num": 163,
  "name": "Media9",
  "cat": "news",
  "lang": "hi",
  "id": "Media9.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Media9.png",
  "url": "https://media9news.akamaized.net/media9/hls/media9tv.m3u8",
  "refresh": false,
  "legacyNum": 716
 },
 {
  "num": 164,
  "name": "Prime News",
  "cat": "news",
  "lang": "hi",
  "id": "PrimeNews.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Prime_News.png",
  "url": "https://stream.ottlive.co.in/primenews/index.m3u8",
  "refresh": false,
  "legacyNum": 717
 },
 {
  "num": 165,
  "name": "Swadesh News",
  "cat": "news",
  "lang": "hi",
  "id": "SwadeshNews.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Swadesh_News.png",
  "url": "https://cdn.pishow.tv/ott/live/465/master.m3u8",
  "refresh": false,
  "legacyNum": 718
 },
 {
  "num": 166,
  "name": "TV7 National",
  "cat": "news",
  "lang": "hi",
  "id": "TV7National.in",
  "logo": "https://d3jnkp3lrs2hd5.cloudfront.net/images/100x100/52ac91e7-2c9d-415b-a63f-fb41413105ff.jpg",
  "url": "https://stream.ottlive.co.in/tv7national/index.m3u8",
  "refresh": false,
  "legacyNum": 719
 },
 {
  "num": 167,
  "name": "News Nation 81",
  "cat": "news",
  "lang": "hi",
  "id": "NewsNation81.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/News_Nation_81.png",
  "url": "https://newsnation18.akamaized.net/newsnation18/master.m3u8",
  "refresh": false,
  "legacyNum": 734
 },
 {
  "num": 168,
  "name": "ABC News",
  "cat": "news",
  "lang": "hi",
  "id": "ABCNews.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/ABC_News.png",
  "url": "https://stream.ottlive.co.in/abcnews/index.m3u8",
  "refresh": false,
  "legacyNum": 737
 },
 {
  "num": 169,
  "name": "ANB News",
  "cat": "news",
  "lang": "hi",
  "id": "ANBNews.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_ANB_NEWS/images/LOGO_HD/image.png",
  "url": "https://stream.ottlive.co.in/anb/index.m3u8",
  "refresh": false,
  "legacyNum": 738
 },
 {
  "num": 170,
  "name": "C-10",
  "cat": "news",
  "lang": "hi",
  "id": "C10.in",
  "logo": "https://papaji.freetvindia.com/media/channels/C-10.png",
  "url": "https://samitaorigin.tangotv.in/C10/SAMITAORIGIN/index.m3u8",
  "refresh": false,
  "legacyNum": 744
 },
 {
  "num": 171,
  "name": "DNN",
  "cat": "news",
  "lang": "hi",
  "id": "DNN.in",
  "logo": "https://i.imgur.com/H5Kd0k6.png",
  "url": "https://samitaorigin.tangotv.in/DNN/SAMITAORIGIN/index.m3u8",
  "refresh": false,
  "legacyNum": 750
 },
 {
  "num": 172,
  "name": "K News India",
  "cat": "news",
  "lang": "hi",
  "id": "KNewsIndia.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/K_News_India.png",
  "url": "https://mumt07.tangotv.in/zHjX9OFlKNEWSINDIA/index.m3u8",
  "refresh": false,
  "legacyNum": 757
 },
 {
  "num": 173,
  "name": "News State MP & CHG",
  "cat": "news",
  "lang": "hi",
  "id": "NewsStateMPCHG.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NEWS_STATE_MADHYA_PRADESH_CHHATTISGARH/images/LOGO_HD/image.png",
  "url": "https://prasarbharti-nn.vidgyor.com/nntv/nnmp/index.m3u8",
  "refresh": false,
  "fallbacks": [
   {
    "url": "https://mumt01.tangotv.in/O5aw8Zn3NEWSSTATEMPCG/index.m3u8"
   }
  ],
  "legacyNum": 759
 },
 {
  "num": 174,
  "name": "Raftaar Media",
  "cat": "news",
  "lang": "hi",
  "id": "RaftaarMedia.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_RAFTAAR_MEDIA/images/LOGO_HD/image.png",
  "url": "https://6n3yorwpy9ok-hls-live.5centscdn.com/raftaarmedia/243bd1ce0387f18005abfc43b001646a.sdp/playlist.m3u8",
  "refresh": false,
  "legacyNum": 760
 },
 {
  "num": 175,
  "name": "Samachar Plus 24x7",
  "cat": "news",
  "lang": "hi",
  "id": "SamacharPlus24x7.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Samachar_Plus.png",
  "url": "https://mumt05.tangotv.in/87NeALx2VERTENTSAMACHARPLUS/index.m3u8",
  "refresh": false,
  "legacyNum": 761
 },
 {
  "num": 176,
  "name": "TNP News",
  "cat": "news",
  "lang": "hi",
  "id": "TNPNews.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/TNP_News.png",
  "url": "https://server.thelegitpro.in/tnpnews/tnpnews/index.m3u8",
  "refresh": false,
  "legacyNum": 764
 },
 {
  "num": 177,
  "name": "TV45",
  "cat": "news",
  "lang": "hi",
  "id": "TV45.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/TV45.png",
  "url": "https://server.livelegitpro.in/bnews24/bnews24/video.m3u8",
  "refresh": false,
  "legacyNum": 765
 },
 {
  "num": 178,
  "name": "TVN News",
  "cat": "news",
  "lang": "hi",
  "id": "TVNNews.in",
  "logo": "https://www.vivalivetv.com/public/files/shows/0/1/4037-800x450-FFFFFF.jpg",
  "url": "https://cdn.pishow.tv/ott/live/10010/master.m3u8",
  "refresh": false,
  "legacyNum": 766
 },
 {
  "num": 179,
  "name": "Taaza TV",
  "cat": "news",
  "lang": "hi",
  "id": "TaazaTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Taaza_TV.png",
  "url": "https://tvsen3.aynaott.com/yRMLky2j/index.m3u8",
  "refresh": false,
  "legacyNum": 767
 },
 {
  "num": 180,
  "name": "Total TV Haryana",
  "cat": "news",
  "lang": "hi",
  "id": "TotalTVHaryana.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_TOTAL_TV/images/LOGO_HD/image.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/4836fb71b5764f70ab1f3815e0295dfd/index.m3u8",
  "refresh": false,
  "legacyNum": 768
 },
 {
  "num": 181,
  "name": "Zee Uttar Pradesh/Uttarakhand",
  "cat": "news",
  "lang": "hi",
  "id": "ZeeUttarPradeshUttarakhand.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG002317GQ.png?lock=720x540",
  "url": "https://duw35ict5q7th.cloudfront.net/index_3.m3u8",
  "refresh": false,
  "legacyNum": 769
 },
 {
  "num": 182,
  "name": "First India News",
  "cat": "news",
  "lang": "hi",
  "id": "FirstIndiaNews.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_FIRST_INDIA_NEWS_RAJASTHAN/images/LOGO_HD/image.png",
  "url": "https://mumt03.tangotv.in/Dsly5z3H1STINDIANEWS/index.m3u8",
  "refresh": false,
  "fallbacks": [
   {
    "url": "https://xlbor37ydvaj-hls-live.wmncdn.net/firstindianewstv1/live.stream/index.m3u8"
   }
  ],
  "legacyNum": 772
 },
 {
  "num": 183,
  "name": "Live Times",
  "cat": "news",
  "lang": "hi",
  "id": "LiveTimes.in",
  "logo": "https://www.livetimes.news/wp-content/uploads/2021/11/LT-logoConverted-01.png",
  "url": "https://stream.ottlive.co.in/livetimetv/index.m3u8",
  "refresh": false,
  "fallbacks": [
   {
    "url": "https://mumt01.tangotv.in/O5aw8Zn3LIVETIMES/index.m3u8"
   }
  ],
  "legacyNum": 773
 },
 {
  "num": 184,
  "name": "Sadhna News Madhya Pradesh / Chhattisgarh",
  "cat": "news",
  "lang": "hi",
  "id": "SadhnaNewsMadhyaPradeshChhattisgarh.in",
  "logo": "https://i.imgur.com/799WMit.png",
  "url": "https://mumt04.tangotv.in/m18aqlK4SADHNEWSPMRAJ/index.m3u8",
  "refresh": false,
  "legacyNum": 774
 },
 {
  "num": 185,
  "name": "TV27 News",
  "cat": "news",
  "lang": "hi",
  "id": "TV27News.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/TV27_News.png",
  "url": "https://mumt04.tangotv.in/m18aqlK4TV27/index.m3u8",
  "refresh": false,
  "legacyNum": 775
 },
 {
  "num": 186,
  "name": "India News Haryana",
  "cat": "news",
  "lang": "hi",
  "id": "IndiaNewsHaryana.in",
  "logo": "https://dtil.tmsimg.com/assets/s143192_ld_h15_aa.png?lock=720x540",
  "url": "https://fta.ektv.in/live/590/master.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  "refresh": false,
  "legacyNum": 781
 },
 {
  "num": 187,
  "name": "India News Madhya Pradesh / Chhattisgarh",
  "cat": "news",
  "lang": "hi",
  "id": "IndiaNewsMadhyaPradeshChhattisgarh.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/India_News_MP.png",
  "url": "https://fta.ektv.in/live/600/master.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  "refresh": false,
  "legacyNum": 782
 },
 {
  "num": 188,
  "name": "Janta TV",
  "cat": "news",
  "lang": "hi",
  "id": "JantaTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_JANTA_TV/images/LOGO_HD/image.png",
  "url": "https://fta.ektv.in/live/106/106_0.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  "refresh": false,
  "legacyNum": 783
 },
 {
  "num": 189,
  "name": "Khabrain Abhi Tak",
  "cat": "news",
  "lang": "hi",
  "id": "KhabrainAbhiTak.in",
  "logo": "https://dtil.tmsimg.com/assets/s143262_ld_h15_aa.png?lock=720x540",
  "url": "https://fta.ektv.in/live/308/master.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  "refresh": false,
  "legacyNum": 784
 },
 {
  "num": 190,
  "name": "DocuBay TV",
  "cat": "infotainment",
  "lang": "en",
  "id": "DocuBayTV.in",
  "logo": "https://i.imgur.com/OGyeLLR.png",
  "url": "https://cc-mgr91yrk4pehy.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-mgr91yrk4pehy/playlist.m3u8",
  "legacyNum": 88
 },
 {
  "num": 191,
  "name": "Epic Crimes",
  "cat": "infotainment",
  "lang": "hi",
  "id": "EpicCrimes.in",
  "logo": "https://i.imgur.com/a5kaqDc.png",
  "url": "https://cc-wsuyg2uxeak04.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-wsuyg2uxeak04/master.m3u8",
  "legacyNum": 89
 },
 {
  "num": 192,
  "name": "Food Food",
  "cat": "infotainment",
  "lang": "hi",
  "id": "FoodFood.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Food_Food.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/ffc601b3dc8d41c5b09115702538d75a/index.m3u8",
  "legacyNum": 90
 },
 {
  "num": 193,
  "name": "NDTV Good Times",
  "cat": "infotainment",
  "lang": "hi",
  "id": "NDTVGoodTimes.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_GOOD_TIMES/images/LOGO_HD/image.png",
  "url": "https://amg01448-samsungin-ndtvgoodtimes-samsungin-ad-gp.amagi.tv/playlist/amg01448-samsungin-ndtvgoodtimes-samsungin/playlist.m3u8",
  "legacyNum": 91
 },
 {
  "num": 194,
  "name": "History TV18",
  "cat": "infotainment",
  "lang": "en",
  "id": "HistoryTV18.in",
  "logo": "https://dtil.tmsimg.com/assets/s143133_ld_h15_aa.png?lock=720x540",
  "url": "https://amg01448-amg01448c16-samsung-in-3495.playouts.now.amagi.tv/playlist/amg01448-samsungindia-historychannelenglish-samsungin/playlist.m3u8",
  "legacyNum": 148
 },
 {
  "num": 195,
  "name": "Travelxp",
  "cat": "infotainment",
  "lang": "en",
  "id": "Travelxp.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_TRAVELXP/images/LOGO_HD/image.png",
  "url": "https://amg00416-amg00416c9-samsung-in-4882.playouts.now.amagi.tv/playlist/amg00416-travelxp-travelxphd-samsungin/playlist.m3u8",
  "legacyNum": 149
 },
 {
  "num": 196,
  "name": "Love Nature",
  "cat": "infotainment",
  "lang": "en",
  "id": "LoveNature.ca",
  "logo": "https://tv.lovenature.com/wp-content/uploads/2024/10/LoveNature2024_Logo_full_colour-copy.png",
  "url": "https://mumbai-edge.smartplaytv.in/LoveNature/index.m3u8",
  "legacyNum": 150
 },
 {
  "num": 197,
  "name": "WildEarth",
  "cat": "infotainment",
  "lang": "en",
  "id": "WildEarth.za",
  "logo": "https://i.imgur.com/Vhv5gjN.png",
  "url": "https://dqga3jatxofgx.cloudfront.net/WildEarth.m3u8",
  "legacyNum": 151
 },
 {
  "num": 198,
  "name": "Gyan Darshan",
  "cat": "infotainment",
  "lang": "en",
  "id": "Gyandarshan.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_GYANDARSHAN/images/LOGO_HD/image.png",
  "url": "https://mumt05.tangotv.in/87NeALx2GYANDARSHAN/index.m3u8",
  "legacyNum": 152
 },
 {
  "num": 199,
  "name": "DD Bihar",
  "cat": "infotainment",
  "lang": "hi",
  "id": "DDBihar.in",
  "logo": "https://i.imgur.com/C7KQiZI.png",
  "url": "https://cdn.pishow.tv/ott/live/35/master.m3u8",
  "refresh": false,
  "legacyNum": 745
 },
 {
  "num": 200,
  "name": "DD Chhattisgarh",
  "cat": "infotainment",
  "lang": "hi",
  "id": "DDChhattisgarh.in",
  "logo": "https://i.imgur.com/zBg6Iuv.png",
  "url": "https://cdn.pishow.tv/ott/live/15/master.m3u8",
  "refresh": false,
  "legacyNum": 746
 },
 {
  "num": 201,
  "name": "DD Jharkhand",
  "cat": "infotainment",
  "lang": "hi",
  "id": "DDJharkhand.in",
  "logo": "https://dtil.tmsimg.com/assets/s142787_ld_h15_aa.png?lock=720x540",
  "url": "https://cdn.pishow.tv/ott/live/1617/master.m3u8",
  "refresh": false,
  "legacyNum": 747
 },
 {
  "num": 202,
  "name": "DD Rajasthan",
  "cat": "infotainment",
  "lang": "hi",
  "id": "DDRajasthan.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_DD_RAJASTHAN/images/LOGO_HD/image.png",
  "url": "https://cdn.pishow.tv/ott/live/34/master.m3u8",
  "refresh": false,
  "legacyNum": 748
 },
 {
  "num": 203,
  "name": "DD Uttarakhand",
  "cat": "infotainment",
  "lang": "hi",
  "id": "DDUttarakhand.in",
  "logo": "https://dtil.tmsimg.com/assets/s142809_ld_h15_aa.png?lock=720x540",
  "url": "https://cdn.pishow.tv/ott/live/17/master.m3u8",
  "refresh": false,
  "legacyNum": 749
 },
 {
  "num": 204,
  "name": "DD Bharati",
  "cat": "infotainment",
  "lang": "hi",
  "id": "DDBharati.in",
  "logo": "https://i.imgur.com/4tfUIEo.png",
  "url": "https://fta.ektv.in/live/335/master.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  "refresh": false,
  "legacyNum": 776
 },
 {
  "num": 205,
  "name": "DD Uttar Pradesh",
  "cat": "infotainment",
  "lang": "hi",
  "id": "DDUttarPradesh.in",
  "logo": "https://dtil.tmsimg.com/assets/s142807_ld_h9_ab.png?lock=720x540",
  "url": "https://fta.ektv.in/live/263/master.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  "refresh": false,
  "legacyNum": 777
 },
 {
  "num": 206,
  "name": "DD Haryana",
  "cat": "infotainment",
  "lang": "hi",
  "id": "DDHaryana.in",
  "logo": "https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/DD-Haryana-Logo_2000_X_1125_Transpharent.png",
  "url": "https://fta.ektv.in/live/580/master.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  "refresh": false,
  "legacyNum": 779
 },
 {
  "num": 207,
  "name": "DD Himachal Pradesh",
  "cat": "infotainment",
  "lang": "hi",
  "id": "DDHimachalPradesh.in",
  "logo": "https://dtil.tmsimg.com/assets/s142785_ld_h9_aa.png?lock=720x540",
  "url": "https://fta.ektv.in/live/575/master.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  "refresh": false,
  "legacyNum": 780
 },
 {
  "num": 208,
  "name": "Aastha Gujarati",
  "cat": "devotional",
  "lang": "gu",
  "id": "AasthaGujarati.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Aastha_Tamil.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/f5846689505a485a8d4d4c424009c1b3/index.m3u8",
  "legacyNum": 92
 },
 {
  "num": 209,
  "name": "Sadvidya TV",
  "cat": "devotional",
  "lang": "gu",
  "id": "SadvidyaTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Sadvidya_TV.png",
  "url": "https://server.thelegitpro.in/sadvidya/sadvidya/index.m3u8",
  "legacyNum": 93
 },
 {
  "num": 210,
  "name": "Shree Sanatan TV",
  "cat": "devotional",
  "lang": "gu",
  "id": "ShreeSanatanTV.in",
  "logo": "https://papaji.freetvindia.com/media/channels/shri_Sanatan_TV.png",
  "url": "http://sanatan.valamtv.in/hls/shree/bhattji.m3u8",
  "legacyNum": 94
 },
 {
  "num": 211,
  "name": "Shri Shyam TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "ShriShyamTV.in",
  "logo": "https://papaji.freetvindia.com/media/channels/Shri_Shyam.png",
  "url": "https://7xshreeshyam.akamaized.net/shreeshyamtv/index.m3u8",
  "legacyNum": 95
 },
 {
  "num": 212,
  "name": "Lakshya TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "LakshyaTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Lakshya_TV.png",
  "url": "https://yuppnimrestreammum.akamaized.net/181224/smil:lakshyatv.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b",
  "legacyNum": 96
 },
 {
  "num": 213,
  "name": "Valam TV",
  "cat": "devotional",
  "lang": "gu",
  "id": "ValamTV.in",
  "logo": "https://papaji.freetvindia.com/media/channels/Valam_TV.png",
  "url": "http://cabletv.valamtv.in/hls/stream0.m3u8",
  "legacyNum": 97
 },
 {
  "num": 214,
  "name": "Aastha",
  "cat": "devotional",
  "lang": "hi",
  "id": "Aastha.in",
  "logo": "https://i.imgur.com/IqgrV92.png",
  "url": "https://cdn.pishow.tv/ott/live/1454/master.m3u8",
  "legacyNum": 98
 },
 {
  "num": 215,
  "name": "Sanskar TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "SanskarTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SANSKAR/images/LOGO_HD/image.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/bc57af15b4df4200af5fa4c1d6ab0a72/index.m3u8",
  "legacyNum": 99
 },
 {
  "num": 216,
  "name": "Aastha Bhajan",
  "cat": "devotional",
  "lang": "hi",
  "id": "AasthaBhajan.in",
  "logo": "https://dtil.tmsimg.com/assets/s142514_ld_h15_aa.png?lock=720x540",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/218f9e64bdce42369500e93cff50572f/index.m3u8",
  "legacyNum": 100
 },
 {
  "num": 217,
  "name": "Satsang TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "SatsangTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SATSANG/images/LOGO_HD/image.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/e903e03c2b414ee0b74db68d7779ccad/index.m3u8",
  "legacyNum": 101
 },
 {
  "num": 218,
  "name": "Hare Krsna TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "HareKrsnaTV.in",
  "logo": "https://dtil.tmsimg.com/assets/s143102_ld_h15_aa.png?lock=720x540",
  "url": "https://de3osy3rc63bo.cloudfront.net/v1/master/071c0467fcd02420cdf0d8a1ca3524b96c27a151/hktv/HKTV/HKWebApp/playlist.m3u8",
  "legacyNum": 102
 },
 {
  "num": 219,
  "name": "Dharm Sandesh",
  "cat": "devotional",
  "lang": "hi",
  "id": "DharmSandesh.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Arihant_TV.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/aed713462c734923aac946a547265288/index.m3u8",
  "legacyNum": 158
 },
 {
  "num": 220,
  "name": "Total Bhakti",
  "cat": "devotional",
  "lang": "hi",
  "id": "TotalBhakti.in",
  "logo": "https://i.imgur.com/LPwRdmF.png",
  "url": "https://d34z4embz0hjf6.cloudfront.net/out/v1/d55b3323a9f142638f897378f0b526fe/index.m3u8",
  "legacyNum": 159
 },
 {
  "num": 221,
  "name": "Ishwar Bhakti TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "IshwarBhaktiTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_ISHWAR_TV/images/LOGO_HD/image.png",
  "url": "https://mumt05.tangotv.in/87NeALx2ISHWARBHAKTI/index.m3u8",
  "legacyNum": 160
 },
 {
  "num": 222,
  "name": "Bhakti Sagar",
  "cat": "devotional",
  "lang": "hi",
  "id": "BhaktiSagar.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Bhaktisagar.png",
  "url": "https://mumt05.tangotv.in/87NeALx2BHAKTISAGAR/index.m3u8",
  "legacyNum": 161
 },
 {
  "num": 223,
  "name": "Shubh TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "ShubhTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SHUBH_TV/images/LOGO_HD/image.png",
  "url": "https://d2g1vdc6ozl2o8.cloudfront.net/out/v1/0a0dc7d7911b4fddbb4dfc963fdd4b9e/index.m3u8",
  "legacyNum": 162
 },
 {
  "num": 224,
  "name": "Aastha Prime 1",
  "cat": "devotional",
  "lang": "hi",
  "id": "AasthaPrime1.in",
  "logo": "https://i.imgur.com/LyWSMJS.png",
  "url": "https://aasthaott.akamaized.net/110923/smil:aasthaprime1.smil/master.m3u8",
  "legacyNum": 180
 },
 {
  "num": 225,
  "name": "Channel Divya",
  "cat": "devotional",
  "lang": "hi",
  "id": "ChannelDivya.in",
  "logo": "https://dtil.tmsimg.com/assets/s143010_ld_h15_aa.png?lock=720x540",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/40f46fa036df45ee9d28b6eda42eb27c/index.m3u8",
  "legacyNum": 181
 },
 {
  "num": 226,
  "name": "Om Shanti",
  "cat": "devotional",
  "lang": "hi",
  "id": "OmShanti.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Om_Shanti.png",
  "url": "https://webcastcdnbkwsu.b-cdn.net/live/godlywood_1/index.m3u8",
  "legacyNum": 182
 },
 {
  "num": 227,
  "name": "Sadhna TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "SadhnaTV.in",
  "logo": "https://dtil.tmsimg.com/assets/s143736_ld_h15_aa.png?lock=720x540",
  "url": "https://mumt05.tangotv.in/87NeALx2SADHNATV/index.m3u8",
  "legacyNum": 183
 },
 {
  "num": 228,
  "name": "Santvani Channel",
  "cat": "devotional",
  "lang": "hi",
  "id": "SantvaniChannel.in",
  "logo": "https://dtil.tmsimg.com/assets/s143763_ld_h15_aa.png?lock=720x540",
  "url": "https://d1hyhsds9hb4o2.cloudfront.net/master.m3u8",
  "legacyNum": 184
 },
 {
  "num": 229,
  "name": "Vedic",
  "cat": "devotional",
  "lang": "hi",
  "id": "Vedic.in",
  "logo": "https://dtil.tmsimg.com/assets/s144069_ld_h15_aa.png?lock=720x540",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/5812b1a12b62482f83c38f9c8d34cb5a/index.m3u8",
  "legacyNum": 185
 },
 {
  "num": 230,
  "name": "Disha TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "DishaTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Disha_tv.png",
  "url": "https://d1msejlow1t3l4.cloudfront.net/fta/dishatv/playlist.m3u8",
  "refresh": false,
  "legacyNum": 720
 },
 {
  "num": 231,
  "name": "Mangalmay TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "MangalmayTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Mangalmaylive.png",
  "url": "https://yupplivegcpusa.yuppcdn.net/100823/mangalmay_1800/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b",
  "refresh": false,
  "legacyNum": 721
 },
 {
  "num": 232,
  "name": "SVBC 4",
  "cat": "devotional",
  "lang": "hi",
  "id": "SVBC4.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/SVBC4.png",
  "url": "https://player.mslivestream.net/mslive/13a2927187b9700ae7ea82d7841d5b68.sdp/playlist.m3u8",
  "refresh": false,
  "legacyNum": 722
 },
 {
  "num": 233,
  "name": "Peace of Mind TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "PeaceofMindTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_PEACE_OF_MIND/images/LOGO_HD/image.png",
  "url": "https://yuppnimrestreammum.akamaized.net/181224/smil:peaceofmind.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b",
  "refresh": false,
  "legacyNum": 723
 },
 {
  "num": 234,
  "name": "Aadinath TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "AadinathTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_AADINATH_TV/images/LOGO_HD/image.png",
  "url": "https://cdn.pishow.tv/ott/live/252/master.m3u8",
  "refresh": false,
  "legacyNum": 739
 },
 {
  "num": 235,
  "name": "Adhyatm TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "AdhyatmTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Adhyatam_TV.png",
  "url": "https://mumbai-edge.smartplaytv.in/AdhyatmTV/index.m3u8",
  "refresh": false,
  "legacyNum": 740
 },
 {
  "num": 236,
  "name": "Anand TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "AnandTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Anand_TV.png",
  "url": "https://live.legitpro.co.in/anandtv/index.m3u8",
  "refresh": false,
  "legacyNum": 741
 },
 {
  "num": 237,
  "name": "Bhakti Dhara",
  "cat": "devotional",
  "lang": "hi",
  "id": "BhaktiDhara.in",
  "logo": "https://papaji.freetvindia.com/media/channels/Bhakti_dhara1.png",
  "url": "https://newsliveindia.com:4433/bhaktidhara/index.m3u8",
  "refresh": false,
  "legacyNum": 743
 },
 {
  "num": 238,
  "name": "Darshan 24",
  "cat": "devotional",
  "lang": "hi",
  "id": "Darshan24.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Darshan_24.png",
  "url": "https://mumt05.tangotv.in/87NeALx2DARSHAN24/index.m3u8",
  "refresh": false,
  "legacyNum": 751
 },
 {
  "num": 239,
  "name": "Hare Krsna Music",
  "cat": "devotional",
  "lang": "hi",
  "id": "HareKrsnaMusic.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Hare_Krsna_music.png",
  "url": "https://d1y1fq5zo7b6pt.cloudfront.net/v1/master/071c0467fcd02420cdf0d8a1ca3524b96c27a151/hkmusic/HKTV/HKMusic/playlist.m3u8",
  "refresh": false,
  "legacyNum": 753
 },
 {
  "num": 240,
  "name": "Hare Krsna Pravachan",
  "cat": "devotional",
  "lang": "hi",
  "id": "HareKrsnaPravachan.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Hare_Krsna_Pravachan.png",
  "url": "https://dcn72a38509t.cloudfront.net/v1/master/071c0467fcd02420cdf0d8a1ca3524b96c27a151/hkpravachan/HKTV/HKPravachan/playlist.m3u8",
  "refresh": false,
  "legacyNum": 754
 },
 {
  "num": 241,
  "name": "Hosanna TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "HosannaTV.in",
  "logo": "https://i.imgur.com/VYorU1L.png",
  "url": "https://ktismaservers.in:3466/live/hosannattvhindhilive.m3u8",
  "refresh": false,
  "legacyNum": 755
 },
 {
  "num": 242,
  "name": "Jinvani Channel",
  "cat": "devotional",
  "lang": "hi",
  "id": "JinvaniChannel.in",
  "logo": "https://dtil.tmsimg.com/assets/s143230_ld_h15_aa.png?lock=720x540",
  "url": "https://cdn.pishow.tv/ott/live/989/master.m3u8",
  "refresh": false,
  "legacyNum": 756
 },
 {
  "num": 243,
  "name": "Mercy TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "MercyTV.in",
  "logo": "https://i.imgur.com/klNH4tV.png",
  "url": "https://5dd3981940faa.streamlock.net/mercytv/mercytv/playlist.m3u8",
  "refresh": false,
  "legacyNum": 758
 },
 {
  "num": 244,
  "name": "Sharnam TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "SharnamTV.in",
  "logo": "https://papaji.freetvindia.com/media/channels/SarnamTV.png",
  "url": "https://mumt06.tangotv.in/qYyB8fXVSHARNAMTV/index.m3u8",
  "refresh": false,
  "legacyNum": 762
 },
 {
  "num": 245,
  "name": "Shubhsandesh TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "ShubhsandeshTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SHUBHSANDESH_TV/images/LOGO_HD/image.png",
  "url": "https://mumt03.tangotv.in/Dsly5z3HSHUBHSANDESH/index.m3u8",
  "refresh": false,
  "fallbacks": [
   {
    "url": "https://6284rn2xr7xv-hls-live.wmncdn.net/shubhsandeshtv1/live123.stream/index.m3u8"
   }
  ],
  "legacyNum": 763
 },
 {
  "num": 246,
  "name": "MH One Shraddha",
  "cat": "devotional",
  "lang": "hi",
  "id": "MHOneShraddha.in",
  "logo": "https://i.imgur.com/Lrm8qTO.png",
  "url": "https://fta.ektv.in/live/344/master.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  "refresh": false,
  "legacyNum": 787
 },
 {
  "num": 247,
  "name": "CNBC Bajar",
  "cat": "business",
  "lang": "gu",
  "id": "CNBCBajar.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/CNBCBajar.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/CNBC_Bazaar_NW18_MOB/output01/master.m3u8",
  "legacyNum": 103
 },
 {
  "num": 248,
  "name": "News Capital Market",
  "cat": "business",
  "lang": "gu",
  "id": "NewsCapitalMarket.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/NewsCapitalMarket.png",
  "url": "https://newscapital.com/hls/stream.m3u8?token=Nc360PermanentSecureKey987",
  "legacyNum": 104
 },
 {
  "num": 249,
  "name": "Zee Business",
  "cat": "business",
  "lang": "hi",
  "id": "ZeeBusiness.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG00230YYJ.png?lock=720x540",
  "url": "https://vg-zeefta.akamaized.net/ptnr-yupptv/title-zee_business/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/af1b3fa3-f56d-4741-9c63-78409a798988/main.m3u8",
  "legacyNum": 105
 },
 {
  "num": 250,
  "name": "CNBC Awaaz",
  "cat": "business",
  "lang": "hi",
  "id": "CNBCAwaaz.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/CNBCAwaaz.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/CNBC_Awaaz_NW18_MOB/output01/master.m3u8",
  "legacyNum": 106
 },
 {
  "num": 251,
  "name": "CNBC TV18",
  "cat": "business",
  "lang": "en",
  "id": "CNBCTV18.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/CNBCTV18.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/CNBC_TV18_NW18_MOB/output01/index.m3u8",
  "legacyNum": 107
 },
 {
  "num": 252,
  "name": "NDTV Profit",
  "cat": "business",
  "lang": "en",
  "id": "NDTVProfit.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NDTV_PROFIT_PRIME/images/LOGO_HD/image.png",
  "url": "https://ndtvprofit.akamaized.net/hls/live/2107404/ndtvprofit/chunklist_5.m3u8",
  "legacyNum": 108
 },
 {
  "num": 253,
  "name": "BT TV",
  "cat": "business",
  "lang": "en",
  "id": "BTTV.in",
  "logo": "https://akm-img-a-in.tosshub.com/businesstoday/resource/img/best-bank-new.png",
  "url": "https://feeds.intoday.in/bttv/itgd.m3u8",
  "legacyNum": 109
 },
 {
  "num": 254,
  "name": "DD Sports",
  "cat": "sports",
  "lang": "hi",
  "id": "DDSports.in",
  "logo": "https://dtil.tmsimg.com/assets/s158255_ld_h15_aa.png?lock=720x540",
  "url": "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/b17adfe543354fdd8d189b110617cddd/index.m3u8",
  "legacyNum": 110
 },
 {
  "num": 255,
  "name": "DD Kisan",
  "cat": "others",
  "lang": "hi",
  "id": "DDKisan.in",
  "logo": "https://i.imgur.com/x56WJEa.png",
  "url": "https://mumbai-edge.smartplaytv.in/DDKisan/index.m3u8",
  "legacyNum": 111
 }
];
