// Channel list (built from iptv-org public playlists, checked 2026-12-02).
// Grouped by category so each group has consecutive numbers.
// URLs are refreshed from iptv-org at startup when possible.
var CHANNELS = [
 {
  "num": 1,
  "name": "TV9 Gujarati",
  "cat": "સમાચાર",
  "lang": "ગુજરાતી",
  "id": "TV9Gujarati.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_TV9_GUJARATI/images/LOGO_HD/image.png",
  "url": "https://amg01106-amg01106c6-amgplt0747.playout.now3.amagi.tv/amg01106c6/hls.m3u8"
 },
 {
  "num": 2,
  "name": "Sandesh News",
  "cat": "સમાચાર",
  "lang": "ગુજરાતી",
  "id": "SandeshNews.in",
  "logo": "https://dtil.tmsimg.com/assets/s143755_ld_h15_aa.png?lock=720x540",
  "url": "https://stream.ottlive.co.in/sandeshnews/index.m3u8"
 },
 {
  "num": 3,
  "name": "ABP Asmita",
  "cat": "સમાચાર",
  "lang": "ગુજરાતી",
  "id": "ABPAsmita.in",
  "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/ABP_Asmita_logo.svg/500px-ABP_Asmita_logo.svg.png",
  "url": "https://d2l4ar6y3mrs4k.cloudfront.net/live-streaming/asmita-livetv/master.m3u8"
 },
 {
  "num": 4,
  "name": "GS TV",
  "cat": "સમાચાર",
  "lang": "ગુજરાતી",
  "id": "GSTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/GS_TV.png",
  "url": "https://cdnplay.peanutsquare.com/560828843292539228453915.m3u8"
 },
 {
  "num": 5,
  "name": "VTV News",
  "cat": "સમાચાર",
  "lang": "ગુજરાતી",
  "id": "VTVNews.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_VTV_GUJARATI/images/LOGO_HD/image.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/bbbd0954bad143e783c4bd3ab6ed05bc/index.m3u8"
 },
 {
  "num": 6,
  "name": "News18 Gujarati",
  "cat": "સમાચાર",
  "lang": "ગુજરાતી",
  "id": "News18Gujarati.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NEWS18_GUJARATI/images/LOGO_HD/image.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/News18_Gujarati_NW18_MOB/output01/master.m3u8"
 },
 {
  "num": 7,
  "name": "Zee 24 Kalak",
  "cat": "સમાચાર",
  "lang": "ગુજરાતી",
  "id": "Zee24Kalak.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG00230P1R.png?lock=720x540",
  "url": "https://vg-zeefta.akamaized.net/ptnr-yupptv/title-zee24kalak/v1/manifest/611d79b11b77e2f571934fd80ca1413453772ac7/497f7199-758d-495d-9d2f-a5489231c428/14b7c8ec-16da-47f2-8d7e-5bbaec67b3e2/3.m3u8"
 },
 {
  "num": 8,
  "name": "Gujarat First",
  "cat": "સમાચાર",
  "lang": "ગુજરાતી",
  "id": "GujaratFirst.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Gujarat_First_24x7.png",
  "url": "https://live1.ottlive.co.in/gujaratfirst/index.m3u8"
 },
 {
  "num": 9,
  "name": "Mantavya News",
  "cat": "સમાચાર",
  "lang": "ગુજરાતી",
  "id": "MantavyaNews.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Mantavya_News.png",
  "url": "https://d1msejlow1t3l4.cloudfront.net/fta/mantavya/playlist.m3u8"
 },
 {
  "num": 10,
  "name": "India News Gujarati",
  "cat": "સમાચાર",
  "lang": "ગુજરાતી",
  "id": "IndiaNewsGujarati.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/India_News_Gujarat.png",
  "url": "https://cdn.pishow.tv/ott/live/339/master.m3u8"
 },
 {
  "num": 11,
  "name": "News Capital Gujarat",
  "cat": "સમાચાર",
  "lang": "ગુજરાતી",
  "id": "NewsCapitalGujarat.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/NewsCapital_Gujarat.png",
  "url": "https://newscapital.com/hls/main4/stream.m3u8"
 },
 {
  "num": 12,
  "name": "TV13 Gujarati",
  "cat": "સમાચાર",
  "lang": "ગુજરાતી",
  "id": "TV13Gujarati.in",
  "logo": "https://www.tv13gujarati.com/assets/front/img/footer-logo.jpg",
  "url": "https://live.wrencdn.in/wrencdn/hls/tv13_web/index.m3u8"
 },
 {
  "num": 13,
  "name": "Aaj Tak",
  "cat": "સમાચાર",
  "lang": "हिन्दी",
  "id": "AajTak.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_AAJ_TAK/images/LOGO_HD/image.png",
  "url": "https://d1rc86nwwc9fag.cloudfront.net/vglive-sk-791258/master.m3u8"
 },
 {
  "num": 14,
  "name": "ABP News",
  "cat": "સમાચાર",
  "lang": "हिन्दी",
  "id": "ABPNews.in",
  "logo": "https://dtil.tmsimg.com/assets/s158138_ld_h15_aa.png?lock=720x540",
  "url": "https://abpmitv.akamaized.net/hls/live/2042842/abpnews/master.m3u8"
 },
 {
  "num": 15,
  "name": "India TV",
  "cat": "સમાચાર",
  "lang": "हिन्दी",
  "id": "IndiaTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_INDIA_TV/images/LOGO_HD/image.png",
  "url": "https://vg-indiatv-waves.vgcdn.net/vglive-sk-394591/playlist.m3u8"
 },
 {
  "num": 16,
  "name": "Zee News",
  "cat": "સમાચાર",
  "lang": "हिन्दी",
  "id": "ZeeNews.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG0023VWYC.png?lock=720x540",
  "url": "https://dknttpxmr0dwf.cloudfront.net/index_57.m3u8"
 },
 {
  "num": 17,
  "name": "News18 India",
  "cat": "સમાચાર",
  "lang": "हिन्दी",
  "id": "News18India.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NEWS18_INDIA/images/LOGO_HD/image.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/News18_India_NW18_MOB/output01/master.m3u8"
 },
 {
  "num": 18,
  "name": "NDTV India",
  "cat": "સમાચાર",
  "lang": "हिन्दी",
  "id": "NDTVIndia.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NDTV_INDIA/images/LOGO_HD/image.png",
  "url": "https://backupndtvindiaelemarchana.akamaized.net/hls/live/2004134/ndtvindia/master_1.m3u8"
 },
 {
  "num": 19,
  "name": "Republic Bharat",
  "cat": "સમાચાર",
  "lang": "हिन्दी",
  "id": "RepublicBharat.in",
  "logo": "https://dtil.tmsimg.com/assets/s143724_ld_h15_aa.png?lock=720x540",
  "url": "https://cdn.pishow.tv/ott/live/1053/master.m3u8"
 },
 {
  "num": 20,
  "name": "TV9 Bharatvarsh",
  "cat": "સમાચાર",
  "lang": "हिन्दी",
  "id": "TV9Bharatvarsh.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_TV9_BHARATVARSH/images/LOGO_HD/image.png",
  "url": "https://amg01106-amg01106c2-amgplt0747.playout.now3.amagi.tv/amg01106c2/hls.m3u8"
 },
 {
  "num": 21,
  "name": "Times Now Navbharat",
  "cat": "સમાચાર",
  "lang": "हिन्दी",
  "id": "TimesNowNavbharat.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_TIMES_NOW_NAVBHARAT_HD/images/LOGO_HD/image.png",
  "url": "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/a5ee7c4e7a2a4b15a22a3bcf523b9776/index.m3u8"
 },
 {
  "num": 22,
  "name": "News Nation",
  "cat": "સમાચાર",
  "lang": "हिन्दी",
  "id": "NewsNation.in",
  "logo": "https://dtil.tmsimg.com/assets/s143596_ld_h15_aa.png?lock=720x540",
  "url": "https://cc-52950m0v2qv0p.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-52950m0v2qv0p/nntv/national/index.m3u8"
 },
 {
  "num": 23,
  "name": "DD News",
  "cat": "સમાચાર",
  "lang": "हिन्दी",
  "id": "DDNews.in",
  "logo": "https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/DD%20News%20HD.png",
  "url": "https://mumbai-edge.smartplaytv.in/DDNews/index.m3u8"
 },
 {
  "num": 24,
  "name": "Sansad TV 1 HD",
  "cat": "સમાચાર",
  "lang": "हिन्दी",
  "id": "SansadTV1.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SANSAD_TV_SYMHYP_1_HD/images/LOGO_HD/LOGO_HD_image.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/fff8f20221d5456e8922e689d71dedc3/index.m3u8"
 },
 {
  "num": 25,
  "name": "DD Girnar",
  "cat": "સિરિયલ",
  "lang": "ગુજરાતી",
  "id": "DDGirnar.in",
  "logo": "https://dtil.tmsimg.com/assets/s142782_ld_h15_aa.png?lock=720x540",
  "url": "https://fta.ektv.in/live/368/master.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36"
 },
 {
  "num": 26,
  "name": "Dangal TV",
  "cat": "સિરિયલ",
  "lang": "हिन्दी",
  "id": "DangalTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_DANGAL/images/LOGO_HD/image.png",
  "url": "https://live-dangal.akamaized.net/liveabr/playlist.m3u8"
 },
 {
  "num": 27,
  "name": "Dangal 2",
  "cat": "સિરિયલ",
  "lang": "हिन्दी",
  "id": "Dangal2.in",
  "logo": "https://i.imgur.com/BEr1r7L.png",
  "url": "https://live-dangal2.akamaized.net/liveabr/playlist.m3u8"
 },
 {
  "num": 28,
  "name": "Shemaroo TV",
  "cat": "સિરિયલ",
  "lang": "हिन्दी",
  "id": "ShemarooTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SHEMAROO_TV/images/LOGO_HD/image.png",
  "url": "https://airtelapp.shemaroo.com/shemarootv/smil:shemarootvadp.smil/playlist.m3u8"
 },
 {
  "num": 29,
  "name": "Shemaroo Umang",
  "cat": "સિરિયલ",
  "lang": "हिन्दी",
  "id": "ShemarooUmang.in",
  "logo": "https://dtil.tmsimg.com/assets/s143779_ld_h15_aa.png?lock=720x540",
  "url": "https://airtelapp.shemaroo.com/shemarooumang/smil:shemarooumangadp.smil/playlist.m3u8"
 },
 {
  "num": 30,
  "name": "Zee Dil Se",
  "cat": "સિરિયલ",
  "lang": "हिन्दी",
  "id": "ZeeDilSe.in",
  "logo": "https://d2mxb63djushzm.cloudfront.net/images/Zee_Dil_Se.png",
  "url": "https://amg00862-amg00862c6-amgplt0173.playout.now3.amagi.tv/playlist/amg00862-amg00862c6-amgplt0173/playlist.m3u8"
 },
 {
  "num": 31,
  "name": "Sony KAL Hindi",
  "cat": "સિરિયલ",
  "lang": "हिन्दी",
  "id": "SonyKALHindi.us",
  "logo": "https://i.imgur.com/9Qq8DKh.png",
  "url": "https://wurlsonypicturestv.global.transmit.live/hls/68deeb1c0238cda82df543dd/v1/spt_sonykal_1/lg_us/latest/main/hls/playlist.m3u8"
 },
 {
  "num": 32,
  "name": "DD National",
  "cat": "સિરિયલ",
  "lang": "हिन्दी",
  "id": "DDNational.in",
  "logo": "https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/DD%20National.png",
  "url": "https://cdn.pishow.tv/ott/live/11/master.m3u8"
 },
 {
  "num": 33,
  "name": "Big Magic",
  "cat": "સિરિયલ",
  "lang": "हिन्दी",
  "id": "BigMagic.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG002YJ850.png?lock=720x540",
  "url": "http://103.175.73.12:8080/live/13/13_0.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36"
 },
 {
  "num": 34,
  "name": "Manoranjan TV",
  "cat": "સિરિયલ",
  "lang": "हिन्दी",
  "id": "ManoranjanTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_MANORANJAN_TV/images/LOGO_HD/image.png",
  "url": "https://cdn.pishow.tv/ott/live/1013/master.m3u8"
 },
 {
  "num": 35,
  "name": "Manoranjan Prime",
  "cat": "સિરિયલ",
  "lang": "हिन्दी",
  "id": "ManoranjanPrime.in",
  "logo": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjrGNUi4TMw8UslbIJF1ja-NrA1Ps656h9cxrj6aTfl3Cm-_C2gxtBBAKz-fLdPk7rJ0YrXfNvcQaBSDFTUdPgSYt8sBA0xn4aSMPnl-J2hiKa7P3Ybjd3BlE3XjoAJ0d7HNvhy8mZFDbf1JfAdMVBpdnPBuim3y3x0zMw1D3ryOw3NCoOsPA5fMMplPbU/s500/manoranjan-prime-tv-schedule-on-dd-freedish.jpg",
  "url": "https://cdn.pishow.tv/ott/live/1474/master.m3u8"
 },
 {
  "num": 36,
  "name": "&TV International",
  "cat": "સિરિયલ",
  "lang": "हिन्दी",
  "id": "AndTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SYMANDTV/images/LOGO_HD/LOGO_HD_image.png",
  "url": "https://3f56f997.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/U2Ftc3VuZy1nYl9BbmRUVl9ITFM/playlist.m3u8"
 },
 {
  "num": 37,
  "name": "Swastik Stories",
  "cat": "સિરિયલ",
  "lang": "हिन्दी",
  "id": "SwastikStories.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Swastik_Stories.png",
  "url": "https://amg14122-amg14122c1-amgplt0835.playout.now3.amagi.tv/playout/amg14122/amg14122c1/amgplt0835/amgplt0835.m3u8"
 },
 {
  "num": 38,
  "name": "Zee Horror Nights",
  "cat": "સિરિયલ",
  "lang": "हिन्दी",
  "id": "ZeeHorrorNights.in",
  "logo": "https://d3bd0tgyk368z1.cloudfront.net/zeelg/LG%20logo%20artwork/400x200/zhornights.png",
  "url": "https://amg00862-amg00862c7-amgplt0173.playout.now3.amagi.tv/playlist/amg00862-amg00862c7-amgplt0173/playlist.m3u8"
 },
 {
  "num": 39,
  "name": "SRK TV",
  "cat": "સિરિયલ",
  "lang": "हिन्दी",
  "id": "SRKTV.in",
  "logo": "https://asset.bioscopelive.com/uploads/images/2025/08/11/thumbnail_backgrounds_01b5b56aa2e80823f23cc9d708141d1a_goplay_srk_tv_landscape.jpg",
  "url": "https://srknowapp.ncare.live/srktvhlswodrm/srktv.stream/playlist.m3u8"
 },
 {
  "num": 40,
  "name": "Zingabad",
  "cat": "સિરિયલ",
  "lang": "हिन्दी",
  "id": "Zingabad.in",
  "logo": "https://d229kpbsb5jevy.cloudfront.net/yupptvnew/content/common/logos/channel/logos/zingabad.png",
  "url": "https://stream.ottlive.co.in/zingabad/index.m3u8"
 },
 {
  "num": 41,
  "name": "Green Gold TV",
  "cat": "કાર્ટૂન",
  "lang": "हिन्दी",
  "id": "GreenGoldTV.in",
  "logo": "https://i.ibb.co/TDPsPVkT/Greengoldtv.png",
  "url": "https://cc-szrmqvu8zkg16.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-szrmqvu8zkg16/greengold/stream/grngld/playlist.m3u8"
 },
 {
  "num": 42,
  "name": "WOW Kidz",
  "cat": "કાર્ટૂન",
  "lang": "हिन्दी",
  "id": "WOWKidz.in",
  "logo": "https://d229kpbsb5jevy.cloudfront.net/yupptvnew/content/common/channel/logos/mjvezt.png",
  "url": "https://yuppparoriglin.akamaized.net/181224/smil:wowkidzhindi.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b"
 },
 {
  "num": 43,
  "name": "The Jungle Book",
  "cat": "કાર્ટૂન",
  "lang": "हिन्दी",
  "id": "TheJungleBook.in",
  "logo": "https://pash.ink/storage/uploads/JungleBook_Logo.png",
  "url": "https://cc-4bhi5osabejc9.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-4bhi5osabejc9/junglebook.m3u8"
 },
 {
  "num": 44,
  "name": "Epic Kids",
  "cat": "કાર્ટૂન",
  "lang": "हिन्दी",
  "id": "EpicKids.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_GUBBARE/images/LOGO_HD/image.png",
  "url": "https://cc-t8lqe1o99pszu.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-t8lqe1o99pszu/playlist.m3u8"
 },
 {
  "num": 45,
  "name": "Laxmi TV Gujarati",
  "cat": "ફિલ્મો",
  "lang": "ગુજરાતી",
  "id": "LaxmiTVGujarati.in",
  "logo": "https://i.imgur.com/8wLfkl9.jpg",
  "url": "http://27.124.71.27/Sun_Bangla/index.m3u8"
 },
 {
  "num": 46,
  "name": "Goldmines",
  "cat": "ફિલ્મો",
  "lang": "हिन्दी",
  "id": "Goldmines.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_GOLDMINES/images/LOGO_HD/image.png",
  "url": "https://mumt04.tangotv.in/m18aqlK4GOLDMINES/index.m3u8"
 },
 {
  "num": 47,
  "name": "Goldmines Movies",
  "cat": "ફિલ્મો",
  "lang": "हिन्दी",
  "id": "GoldminesMovies.in",
  "logo": "https://dtil.tmsimg.com/assets/s142881_ld_h15_aa.png?lock=720x540",
  "url": "https://mumt04.tangotv.in/m18aqlK4GOLDMINEMOVIES/index.m3u8"
 },
 {
  "num": 48,
  "name": "Anmol Cinema",
  "cat": "ફિલ્મો",
  "lang": "हिन्दी",
  "id": "AnmolCinema.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG00260YG8.png?lock=720x540",
  "url": "http://103.175.73.12:8080/live/271/271_0.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36"
 },
 {
  "num": 49,
  "name": "9XM",
  "cat": "સંગીત",
  "lang": "हिन्दी",
  "id": "9XM.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_9XM/images/LOGO_HD/image.png",
  "url": "https://wiselp.wiseplayout.com/9XM/master.m3u8"
 },
 {
  "num": 50,
  "name": "Shemaroo Filmi Gaane",
  "cat": "સંગીત",
  "lang": "हिन्दी",
  "id": "ShemarooFilmiGaane.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/channel/0d5b07555b2d4415aa9f145273095ed7.png",
  "url": "https://prod-runn.cdn.runn.tv/shemaroo/stream/smrfgn/playlist.m3u8"
 },
 {
  "num": 51,
  "name": "Valam TV Dayro",
  "cat": "સંગીત",
  "lang": "ગુજરાતી",
  "id": "ValamTVDayro.in",
  "logo": "https://papaji.freetvindia.com/media/channels/Valam_Dayro.png",
  "url": "https://mumt03.tangotv.in/Dsly5z3HVALAMDAIRO/index.m3u8"
 },
 {
  "num": 52,
  "name": "Aastha Gujarati",
  "cat": "ભક્તિ",
  "lang": "ગુજરાતી",
  "id": "AasthaGujarati.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Aastha_Tamil.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/f5846689505a485a8d4d4c424009c1b3/index.m3u8"
 },
 {
  "num": 53,
  "name": "Sadvidya TV",
  "cat": "ભક્તિ",
  "lang": "ગુજરાતી",
  "id": "SadvidyaTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Sadvidya_TV.png",
  "url": "https://server.thelegitpro.in/sadvidya/sadvidya/index.m3u8"
 },
 {
  "num": 54,
  "name": "Shree Sanatan TV",
  "cat": "ભક્તિ",
  "lang": "ગુજરાતી",
  "id": "ShreeSanatanTV.in",
  "logo": "https://papaji.freetvindia.com/media/channels/shri_Sanatan_TV.png",
  "url": "http://sanatan.valamtv.in/hls/shree/bhattji.m3u8"
 },
 {
  "num": 55,
  "name": "Shri Shyam TV",
  "cat": "ભક્તિ",
  "lang": "ગુજરાતી",
  "id": "ShriShyamTV.in",
  "logo": "https://papaji.freetvindia.com/media/channels/Shri_Shyam.png",
  "url": "https://7xshreeshyam.akamaized.net/shreeshyamtv/index.m3u8"
 },
 {
  "num": 56,
  "name": "Lakshya TV",
  "cat": "ભક્તિ",
  "lang": "ગુજરાતી",
  "id": "LakshyaTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Lakshya_TV.png",
  "url": "https://yuppnimrestreammum.akamaized.net/181224/smil:lakshyatv.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b"
 },
 {
  "num": 57,
  "name": "Valam TV",
  "cat": "ભક્તિ",
  "lang": "ગુજરાતી",
  "id": "ValamTV.in",
  "logo": "https://papaji.freetvindia.com/media/channels/Valam_TV.png",
  "url": "http://cabletv.valamtv.in/hls/stream0.m3u8"
 },
 {
  "num": 58,
  "name": "Aastha",
  "cat": "ભક્તિ",
  "lang": "हिन्दी",
  "id": "Aastha.in",
  "logo": "https://i.imgur.com/IqgrV92.png",
  "url": "https://cdn.pishow.tv/ott/live/1454/master.m3u8"
 },
 {
  "num": 59,
  "name": "Sanskar TV",
  "cat": "ભક્તિ",
  "lang": "हिन्दी",
  "id": "SanskarTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SANSKAR/images/LOGO_HD/image.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/bc57af15b4df4200af5fa4c1d6ab0a72/index.m3u8"
 },
 {
  "num": 60,
  "name": "CNBC Bajar",
  "cat": "બિઝનેસ",
  "lang": "ગુજરાતી",
  "id": "CNBCBajar.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/CNBCBajar.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/CNBC_Bazaar_NW18_MOB/output01/master.m3u8"
 },
 {
  "num": 61,
  "name": "News Capital Market",
  "cat": "બિઝનેસ",
  "lang": "ગુજરાતી",
  "id": "NewsCapitalMarket.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/NewsCapitalMarket.png",
  "url": "https://newscapital.com/hls/stream.m3u8?token=Nc360PermanentSecureKey987"
 },
 {
  "num": 62,
  "name": "Zee Business",
  "cat": "બિઝનેસ",
  "lang": "हिन्दी",
  "id": "ZeeBusiness.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG00230YYJ.png?lock=720x540",
  "url": "https://vg-zeefta.akamaized.net/ptnr-yupptv/title-zee_business/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/af1b3fa3-f56d-4741-9c63-78409a798988/main.m3u8"
 },
 {
  "num": 63,
  "name": "DD Sports",
  "cat": "રમતગમત",
  "lang": "हिन्दी",
  "id": "DDSports.in",
  "logo": "https://dtil.tmsimg.com/assets/s158255_ld_h15_aa.png?lock=720x540",
  "url": "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/b17adfe543354fdd8d189b110617cddd/index.m3u8"
 },
 {
  "num": 64,
  "name": "DD Kisan",
  "cat": "અન્ય",
  "lang": "हिन्दी",
  "id": "DDKisan.in",
  "logo": "https://i.imgur.com/x56WJEa.png",
  "url": "https://mumbai-edge.smartplaytv.in/DDKisan/index.m3u8"
 }
];
