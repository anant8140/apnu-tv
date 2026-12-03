// Channel list (built from iptv-org public playlists; every stream checked to play on 2026-12-02).
// cat: group key, lang: gu / hi / en. "yt" = official YouTube live channel id (played in the YouTube player). Grouped by type; channels added later get new numbers (134+) so old numbers never change.
// URLs are refreshed from iptv-org at startup when possible.
var CHANNELS = [
 {
  "num": 1,
  "name": "TV9 Gujarati",
  "cat": "news",
  "lang": "gu",
  "id": "TV9Gujarati.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_TV9_GUJARATI/images/LOGO_HD/image.png",
  "url": "https://amg01106-amg01106c6-amgplt0747.playout.now3.amagi.tv/amg01106c6/hls.m3u8"
 },
 {
  "num": 2,
  "name": "Sandesh News",
  "cat": "news",
  "lang": "gu",
  "id": "SandeshNews.in",
  "logo": "https://dtil.tmsimg.com/assets/s143755_ld_h15_aa.png?lock=720x540",
  "url": "https://stream.ottlive.co.in/sandeshnews/index.m3u8"
 },
 {
  "num": 3,
  "name": "ABP Asmita",
  "cat": "news",
  "lang": "gu",
  "id": "ABPAsmita.in",
  "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/ABP_Asmita_logo.svg/500px-ABP_Asmita_logo.svg.png",
  "url": "https://d2l4ar6y3mrs4k.cloudfront.net/live-streaming/asmita-livetv/master.m3u8"
 },
 {
  "num": 4,
  "name": "GS TV",
  "cat": "news",
  "lang": "gu",
  "id": "GSTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/GS_TV.png",
  "url": "https://cdnplay.peanutsquare.com/560828843292539228453915.m3u8"
 },
 {
  "num": 5,
  "name": "VTV News",
  "cat": "news",
  "lang": "gu",
  "id": "VTVNews.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_VTV_GUJARATI/images/LOGO_HD/image.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/bbbd0954bad143e783c4bd3ab6ed05bc/index.m3u8"
 },
 {
  "num": 6,
  "name": "News18 Gujarati",
  "cat": "news",
  "lang": "gu",
  "id": "News18Gujarati.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NEWS18_GUJARATI/images/LOGO_HD/image.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/News18_Gujarati_NW18_MOB/output01/master.m3u8"
 },
 {
  "num": 7,
  "name": "Zee 24 Kalak",
  "cat": "news",
  "lang": "gu",
  "id": "Zee24Kalak.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG00230P1R.png?lock=720x540",
  "url": "https://vg-zeefta.akamaized.net/ptnr-yupptv/title-zee24kalak/v1/manifest/611d79b11b77e2f571934fd80ca1413453772ac7/497f7199-758d-495d-9d2f-a5489231c428/14b7c8ec-16da-47f2-8d7e-5bbaec67b3e2/3.m3u8"
 },
 {
  "num": 8,
  "name": "Gujarat First",
  "cat": "news",
  "lang": "gu",
  "id": "GujaratFirst.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Gujarat_First_24x7.png",
  "url": "https://live1.ottlive.co.in/gujaratfirst/index.m3u8"
 },
 {
  "num": 9,
  "name": "Mantavya News",
  "cat": "news",
  "lang": "gu",
  "id": "MantavyaNews.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Mantavya_News.png",
  "url": "https://d1msejlow1t3l4.cloudfront.net/fta/mantavya/playlist.m3u8"
 },
 {
  "num": 10,
  "name": "India News Gujarati",
  "cat": "news",
  "lang": "gu",
  "id": "IndiaNewsGujarati.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/India_News_Gujarat.png",
  "url": "https://cdn.pishow.tv/ott/live/339/master.m3u8"
 },
 {
  "num": 11,
  "name": "News Capital Gujarat",
  "cat": "news",
  "lang": "gu",
  "id": "NewsCapitalGujarat.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/NewsCapital_Gujarat.png",
  "url": "https://www.newscapital.com/hls/main4/stream.m3u8"
 },
 {
  "num": 12,
  "name": "TV13 Gujarati",
  "cat": "news",
  "lang": "gu",
  "id": "TV13Gujarati.in",
  "logo": "https://www.tv13gujarati.com/assets/front/img/footer-logo.jpg",
  "url": "https://live.wrencdn.in/wrencdn/hls/tv13_web/index.m3u8"
 },
 {
  "num": 13,
  "name": "Aaj Tak",
  "cat": "news",
  "lang": "hi",
  "id": "AajTak.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_AAJ_TAK/images/LOGO_HD/image.png",
  "url": "https://d1rc86nwwc9fag.cloudfront.net/vglive-sk-791258/master.m3u8"
 },
 {
  "num": 14,
  "name": "ABP News",
  "cat": "news",
  "lang": "hi",
  "id": "ABPNews.in",
  "logo": "https://dtil.tmsimg.com/assets/s158138_ld_h15_aa.png?lock=720x540",
  "url": "https://abpmitv.akamaized.net/hls/live/2042842/abpnews/master.m3u8"
 },
 {
  "num": 15,
  "name": "India TV",
  "cat": "news",
  "lang": "hi",
  "id": "IndiaTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_INDIA_TV/images/LOGO_HD/image.png",
  "url": "https://vg-indiatv-waves.vgcdn.net/vglive-sk-394591/playlist.m3u8"
 },
 {
  "num": 16,
  "name": "Zee News",
  "cat": "news",
  "lang": "hi",
  "id": "ZeeNews.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG0023VWYC.png?lock=720x540",
  "url": "https://dknttpxmr0dwf.cloudfront.net/index_57.m3u8"
 },
 {
  "num": 17,
  "name": "News18 India",
  "cat": "news",
  "lang": "hi",
  "id": "News18India.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NEWS18_INDIA/images/LOGO_HD/image.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/News18_India_NW18_MOB/output01/master.m3u8"
 },
 {
  "num": 18,
  "name": "NDTV India",
  "cat": "news",
  "lang": "hi",
  "id": "NDTVIndia.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NDTV_INDIA/images/LOGO_HD/image.png",
  "url": "https://backupndtvindiaelemarchana.akamaized.net/hls/live/2004134/ndtvindia/master_1.m3u8"
 },
 {
  "num": 19,
  "name": "Republic Bharat",
  "cat": "news",
  "lang": "hi",
  "id": "RepublicBharat.in",
  "logo": "https://dtil.tmsimg.com/assets/s143724_ld_h15_aa.png?lock=720x540",
  "url": "https://cdn.pishow.tv/ott/live/1053/master.m3u8"
 },
 {
  "num": 20,
  "name": "TV9 Bharatvarsh",
  "cat": "news",
  "lang": "hi",
  "id": "TV9Bharatvarsh.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_TV9_BHARATVARSH/images/LOGO_HD/image.png",
  "url": "https://amg01106-amg01106c2-amgplt0747.playout.now3.amagi.tv/amg01106c2/hls.m3u8"
 },
 {
  "num": 21,
  "name": "Times Now Navbharat",
  "cat": "news",
  "lang": "hi",
  "id": "TimesNowNavbharat.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_TIMES_NOW_NAVBHARAT_HD/images/LOGO_HD/image.png",
  "url": "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/a5ee7c4e7a2a4b15a22a3bcf523b9776/index.m3u8"
 },
 {
  "num": 22,
  "name": "News Nation",
  "cat": "news",
  "lang": "hi",
  "id": "NewsNation.in",
  "logo": "https://dtil.tmsimg.com/assets/s143596_ld_h15_aa.png?lock=720x540",
  "url": "https://cc-52950m0v2qv0p.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-52950m0v2qv0p/nntv/national/index.m3u8"
 },
 {
  "num": 23,
  "name": "DD News",
  "cat": "news",
  "lang": "hi",
  "id": "DDNews.in",
  "logo": "https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/DD%20News%20HD.png",
  "url": "https://mumbai-edge.smartplaytv.in/DDNews/index.m3u8"
 },
 {
  "num": 24,
  "name": "Sansad TV 1 HD",
  "cat": "news",
  "lang": "hi",
  "id": "SansadTV1.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SANSAD_TV_SYMHYP_1_HD/images/LOGO_HD/LOGO_HD_image.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/fff8f20221d5456e8922e689d71dedc3/index.m3u8"
 },
 {
  "num": 25,
  "name": "Zee Bharat",
  "cat": "news",
  "lang": "hi",
  "id": "ZeeBharat.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG00230QBL.png?lock=720x540",
  "url": "https://vg-zeefta.akamaized.net/ptnr-yupptv/title-zeehindustan/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/96bbab12-582e-4540-af70-510ab6824581/main.m3u8"
 },
 {
  "num": 26,
  "name": "ABP Ganga",
  "cat": "news",
  "lang": "hi",
  "id": "ABPGanga.in",
  "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/ABP_Ganga.svg/500px-ABP_Ganga.svg.png",
  "url": "https://d2l4ar6y3mrs4k.cloudfront.net/live-streaming/ganga-livetv/master.m3u8"
 },
 {
  "num": 27,
  "name": "Good News Today",
  "cat": "news",
  "lang": "hi",
  "id": "GoodNewsToday.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_GOOD_NEWS_TODAY/images/LOGO_HD/image.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/75f3183e143240a29fbddd502a6a3f8d/index.m3u8"
 },
 {
  "num": 28,
  "name": "India TV Speed News",
  "cat": "news",
  "lang": "hi",
  "id": "IndiaTVSpeedNews.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_INDIA_TV_SPEED_NEWS/images/LOGO_HD/image.png",
  "url": "https://cc-lyf4c0hwzg5dd.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-lyf4c0hwzg5dd/v1/vglive-sk-479089/main.m3u8"
 },
 {
  "num": 29,
  "name": "Kadak",
  "cat": "news",
  "lang": "hi",
  "id": "Kadak.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Kadak.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/Kadak_NW18_MOB/output01/master.m3u8"
 },
 {
  "num": 30,
  "name": "Lokmat Bharat",
  "cat": "news",
  "lang": "hi",
  "id": "LokmatBharat.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/lokmatbharat.png",
  "url": "https://stream.ottlive.co.in/lokmatbharat/index.m3u8"
 },
 {
  "num": 31,
  "name": "TV7 Bharat",
  "cat": "news",
  "lang": "hi",
  "id": "TV7Bharat.in",
  "logo": "https://tv7bharat.tv/wp-content/uploads/2023/07/Logo-Bharat.jpg",
  "url": "https://vglivessai.akamaized.net/sg/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/797fcff8-10d6-4c9c-a409-8d0c4fa5c8dd/index.m3u8"
 },
 {
  "num": 32,
  "name": "Bharat24",
  "cat": "news",
  "lang": "hi",
  "id": "Bharat24.in",
  "logo": "https://dtil.tmsimg.com/assets/s142710_ld_h15_aa.png?lock=720x540",
  "url": "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/2774c390ad884e06a7b0257c8489e23d/index.m3u8"
 },
 {
  "num": 33,
  "name": "Sudarshan News",
  "cat": "news",
  "lang": "hi",
  "id": "SudarshanNews.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SUDARSHAN_NEWS/images/LOGO_HD/image.png",
  "url": "https://ott.livelegitpro.in/sudarshannews/sudarshannews/tracks-v1/index.fmp4.m3u8"
 },
 {
  "num": 34,
  "name": "News 24 (India)",
  "cat": "news",
  "lang": "hi",
  "id": "News24.in",
  "logo": "https://dtil.tmsimg.com/assets/s90009_ld_h15_aa.png?lock=720x540",
  "url": "https://stream.ottlive.co.in/news24/index.m3u8"
 },
 {
  "num": 35,
  "name": "India News",
  "cat": "news",
  "lang": "hi",
  "id": "IndiaNews.in",
  "logo": "https://dtil.tmsimg.com/assets/s143190_ld_h15_aa.png?lock=720x540",
  "url": "https://fta.ektv.in/live/297/master.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36"
 },
 {
  "num": 36,
  "name": "IBC 24",
  "cat": "news",
  "lang": "hi",
  "id": "IBC24.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_IBC24/images/LOGO_HD/image.png",
  "url": "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/0bfbd0b9de7f4407949202296560c0fe/index.m3u8"
 },
 {
  "num": 37,
  "name": "Vande Bharat News",
  "cat": "news",
  "lang": "hi",
  "id": "VandeBharatNews.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Vande_Bharat.png",
  "url": "https://stream.ottlive.co.in/vandebharatnews/index.m3u8"
 },
 {
  "num": 153,
  "name": "APN News",
  "cat": "news",
  "lang": "hi",
  "id": "APN.in",
  "logo": "https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/APN.png",
  "url": "https://d1msejlow1t3l4.cloudfront.net/fta/apnnews/playlist.m3u8"
 },
 {
  "num": 154,
  "name": "Jantantra TV",
  "cat": "news",
  "lang": "hi",
  "id": "JantantraTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Jantantra.png",
  "url": "https://d1msejlow1t3l4.cloudfront.net/fta/jantantratv/playlist.m3u8"
 },
 {
  "num": 155,
  "name": "Sansad TV 2 HD",
  "cat": "news",
  "lang": "hi",
  "id": "SansadTV2.in",
  "logo": "https://dtil.tmsimg.com/assets/s143761_ld_h15_aa.png?lock=720x540",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/e4182054dce340da9e0ff38b6b3658a4/index.m3u8"
 },
 {
  "num": 163,
  "name": "Bharat Samachar",
  "cat": "news",
  "lang": "hi",
  "id": "BharatSamachar.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_BHARAT_SAMACHAR/images/LOGO_HD/image.png",
  "url": "https://mumt03.tangotv.in/Dsly5z3HBHARATSAMACHAR/index.m3u8"
 },
 {
  "num": 164,
  "name": "India Daily Live",
  "cat": "news",
  "lang": "hi",
  "id": "IndiaDailyLive.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/India_Daily_24x7.png",
  "url": "https://indiadaily.ottlive.co.in/indiadailylive/index.m3u8"
 },
 {
  "num": 165,
  "name": "India News Rajasthan",
  "cat": "news",
  "lang": "hi",
  "id": "IndiaNewsRajasthan.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/India_News_Rajasthan.png",
  "url": "https://fta.ektv.in/live/601/master.m3u8"
 },
 {
  "num": 166,
  "name": "India News Uttar Pradesh",
  "cat": "news",
  "lang": "hi",
  "id": "IndiaNewsUttarPradesh.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/India_News_UP.png",
  "url": "https://fta.ektv.in/live/304/master.m3u8"
 },
 {
  "num": 167,
  "name": "NDTV Madhya Pradesh Chhattisgarh",
  "cat": "news",
  "lang": "hi",
  "id": "NDTVMadhyaPradeshChhattisgarh.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NDTV_MPCG/images/LOGO_HD/image.png",
  "url": "https://ndtvregional.akamaized.net/hls/live/2102726-b/ndtvmpcg/master_1.m3u8"
 },
 {
  "num": 168,
  "name": "NDTV Rajasthan",
  "cat": "news",
  "lang": "hi",
  "id": "NDTVRajasthan.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NDTV_RAJASTHAN/images/LOGO_HD/image.png",
  "url": "https://ndtvregional.akamaized.net/hls/live/2102726-b/ndtvraj/master_1.m3u8"
 },
 {
  "num": 169,
  "name": "News18 Bihar Jharkhand",
  "cat": "news",
  "lang": "hi",
  "id": "News18BiharJharkhand.in",
  "logo": "https://i.imgur.com/FQ3zDZE.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/News18_Bihar_Jharkhand_NW18_MOB/output01/master.m3u8"
 },
 {
  "num": 170,
  "name": "News18 Delhi NCR JK",
  "cat": "news",
  "lang": "hi",
  "id": "News18DelhiNCRJK.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/News18JKLH.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/News18_JKLH_NW18_MOB/output01/master.m3u8"
 },
 {
  "num": 171,
  "name": "News18 Madhya Pradesh / Chhattisgarh",
  "cat": "news",
  "lang": "hi",
  "id": "News18MadhyaPradeshChhattisgarh.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NEWS18_MADHYA_PRADESH_CHHATTISGARH/images/LOGO_HD/image.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/News18_MP_Chhattisgarh_NW18_MOB/output01/master.m3u8"
 },
 {
  "num": 172,
  "name": "News18 Punjab / Haryana / Himachal",
  "cat": "news",
  "lang": "hi",
  "id": "News18PunjabHaryanaHimachal.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NEWS18_PUNJAB_HARYANA/images/LOGO_HD/image.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/News18_Punjab_Haryana_HP_NW18_MOB/output01/master.m3u8"
 },
 {
  "num": 173,
  "name": "News18 Rajasthan",
  "cat": "news",
  "lang": "hi",
  "id": "News18Rajasthan.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NEWS18_RAJASTHAN/images/LOGO_HD/image.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/News18_Rajasthan_NW18_MOB/output01/master.m3u8"
 },
 {
  "num": 174,
  "name": "News18 Uttar Pradesh Uttarakhand",
  "cat": "news",
  "lang": "hi",
  "id": "News18UttarPradeshUttarakhand.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NEWS18_UTTAR_PRADESH_UTTARAKHAND/images/LOGO_HD/image.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/News18_UP_Uttarakhand_NW18_MOB/output01/master.m3u8"
 },
 {
  "num": 175,
  "name": "Sach Bedhadak",
  "cat": "news",
  "lang": "hi",
  "id": "SachBedhadak.in",
  "logo": "https://dtil.tmsimg.com/assets/s158864_ld_h15_aa.png?lock=720x540",
  "url": "https://sbnews.nexcdn.online/sbnews/live/index.m3u8"
 },
 {
  "num": 176,
  "name": "Vistaar News",
  "cat": "news",
  "lang": "hi",
  "id": "VistaarNews.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_VISTAAR_NEWS/images/LOGO_HD/image.png",
  "url": "https://stream.ottlive.co.in/vistaartv/index.m3u8"
 },
 {
  "num": 177,
  "name": "Zee Delhi NCR Haryana",
  "cat": "news",
  "lang": "hi",
  "id": "ZeeDelhiNCRHaryana.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG0023166M.png?lock=720x540",
  "url": "https://vg-zeefta.akamaized.net/ptnr-yupptv/title-zeedelhincr/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/cc483a15-1b39-4642-872d-5d08d362ed01/main.m3u8"
 },
 {
  "num": 178,
  "name": "Zee Madhya Pradesh Chhattisgarh",
  "cat": "news",
  "lang": "hi",
  "id": "ZeeMadhyaPradeshChhattisgarh.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG002316X5.png?lock=720x540",
  "url": "https://vg-zeefta.akamaized.net/ptnr-yupptv/title-zeemadhyachhattisgarh/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/2ab17056-6187-4f0e-a34d-f436ac479d6c/main.m3u8"
 },
 {
  "num": 179,
  "name": "Zee Rajasthan",
  "cat": "news",
  "lang": "hi",
  "id": "ZeeRajasthan.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG00231732.png?lock=720x540",
  "url": "https://vg-zeefta.akamaized.net/ptnr-yupptv/title-zeerajashthannews/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/8e864b9a-1681-41a0-99a6-387490bc5b24/main.m3u8"
 },
 {
  "num": 38,
  "name": "India Today",
  "cat": "news",
  "lang": "en",
  "id": "IndiaToday.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_INDIA_TODAY/images/LOGO_HD/image.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/d4435039c7d1433d9b9d0b6cdc9dd4ff/index.m3u8"
 },
 {
  "num": 39,
  "name": "CNN News 18",
  "cat": "news",
  "lang": "en",
  "id": "CNNNews18.in",
  "logo": "https://dtil.tmsimg.com/assets/s142747_ld_h15_aa.png?lock=720x540",
  "url": "https://n18syndication.akamaized.net/bpk-tv/CNN_News18_NW18_MOB/output01/master.m3u8"
 },
 {
  "num": 40,
  "name": "NDTV",
  "cat": "news",
  "lang": "en",
  "id": "NDTV.in",
  "logo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Ndtv-logo-new.svg/1280px-Ndtv-logo-new.svg.png",
  "url": "https://web-ndtv24x7-uk.akamaized.net/hls/live/2109290/ndtv24x7uk/master.m3u8"
 },
 {
  "num": 41,
  "name": "Republic TV",
  "cat": "news",
  "lang": "en",
  "id": "RepublicTV.in",
  "logo": "https://dtil.tmsimg.com/assets/s143723_ld_h15_aa.png?lock=720x540",
  "url": "https://samsung-republictv.amagi.tv/ts-ap-s1-n1/playlist/samsungin-republictv-samsungindia/playlist.m3u8"
 },
 {
  "num": 42,
  "name": "News9Live",
  "cat": "news",
  "lang": "en",
  "id": "News9Live.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/News9.png",
  "url": "https://amg01106-amg01106c3-amgplt0747.playout.now3.amagi.tv/amg01106c3/hls.m3u8"
 },
 {
  "num": 43,
  "name": "Mirror Now",
  "cat": "news",
  "lang": "en",
  "id": "MirrorNow.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_MIRROR_NOW/images/LOGO_HD/image.png",
  "url": "https://dai.google.com/linear/hls/event/ClPOullTQky5vGPf7fMZ8g/master.m3u8"
 },
 {
  "num": 44,
  "name": "NewsX",
  "cat": "news",
  "lang": "en",
  "id": "NewsX.in",
  "logo": "https://dtil.tmsimg.com/assets/s143624_ld_h15_aa.png?lock=720x540",
  "url": "https://cdn.pishow.tv/ott/live/1765/master.m3u8"
 },
 {
  "num": 45,
  "name": "DD India",
  "cat": "news",
  "lang": "en",
  "id": "DDIndia.in",
  "logo": "https://dtil.tmsimg.com/assets/s158251_ld_h15_aa.png?lock=720x540",
  "url": "https://fta.ektv.in/live/119/119_0.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36"
 },
 {
  "num": 46,
  "name": "DD Girnar",
  "cat": "serials",
  "lang": "gu",
  "id": "DDGirnar.in",
  "logo": "https://dtil.tmsimg.com/assets/s142782_ld_h15_aa.png?lock=720x540",
  "url": "https://fta.ektv.in/live/368/master.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36"
 },
 {
  "num": 47,
  "name": "Dangal TV",
  "cat": "serials",
  "lang": "hi",
  "id": "DangalTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_DANGAL/images/LOGO_HD/image.png",
  "url": "https://live-dangal.akamaized.net/liveabr/playlist.m3u8"
 },
 {
  "num": 48,
  "name": "Dangal 2",
  "cat": "serials",
  "lang": "hi",
  "id": "Dangal2.in",
  "logo": "https://i.imgur.com/BEr1r7L.png",
  "url": "https://live-dangal2.akamaized.net/liveabr/playlist.m3u8"
 },
 {
  "num": 49,
  "name": "Shemaroo TV",
  "cat": "serials",
  "lang": "hi",
  "id": "ShemarooTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SHEMAROO_TV/images/LOGO_HD/image.png",
  "url": "https://airtelapp.shemaroo.com/shemarootv/smil:shemarootvadp.smil/playlist.m3u8"
 },
 {
  "num": 50,
  "name": "Shemaroo Umang",
  "cat": "serials",
  "lang": "hi",
  "id": "ShemarooUmang.in",
  "logo": "https://dtil.tmsimg.com/assets/s143779_ld_h15_aa.png?lock=720x540",
  "url": "https://airtelapp.shemaroo.com/shemarooumang/smil:shemarooumangadp.smil/playlist.m3u8"
 },
 {
  "num": 51,
  "name": "Zee Dil Se",
  "cat": "serials",
  "lang": "hi",
  "id": "ZeeDilSe.in",
  "logo": "https://d2mxb63djushzm.cloudfront.net/images/Zee_Dil_Se.png",
  "url": "https://amg00862-amg00862c6-amgplt0173.playout.now3.amagi.tv/playlist/amg00862-amg00862c6-amgplt0173/playlist.m3u8"
 },
 {
  "num": 52,
  "name": "Sony KAL Hindi",
  "cat": "serials",
  "lang": "hi",
  "id": "SonyKALHindi.us",
  "logo": "https://i.imgur.com/9Qq8DKh.png",
  "url": "https://wurlsonypicturestv.global.transmit.live/hls/68deeb1c0238cda82df543dd/v1/spt_sonykal_1/lg_us/latest/main/hls/playlist.m3u8"
 },
 {
  "num": 53,
  "name": "DD National",
  "cat": "serials",
  "lang": "hi",
  "id": "DDNational.in",
  "logo": "https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/DD%20National.png",
  "url": "https://cdn.pishow.tv/ott/live/11/master.m3u8"
 },
 {
  "num": 54,
  "name": "Big Magic",
  "cat": "serials",
  "lang": "hi",
  "id": "BigMagic.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG002YJ850.png?lock=720x540",
  "url": "http://103.175.73.12:8080/live/13/13_0.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36"
 },
 {
  "num": 55,
  "name": "Manoranjan TV",
  "cat": "serials",
  "lang": "hi",
  "id": "ManoranjanTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_MANORANJAN_TV/images/LOGO_HD/image.png",
  "url": "https://cdn.pishow.tv/ott/live/1013/master.m3u8"
 },
 {
  "num": 56,
  "name": "Manoranjan Prime",
  "cat": "serials",
  "lang": "hi",
  "id": "ManoranjanPrime.in",
  "logo": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjrGNUi4TMw8UslbIJF1ja-NrA1Ps656h9cxrj6aTfl3Cm-_C2gxtBBAKz-fLdPk7rJ0YrXfNvcQaBSDFTUdPgSYt8sBA0xn4aSMPnl-J2hiKa7P3Ybjd3BlE3XjoAJ0d7HNvhy8mZFDbf1JfAdMVBpdnPBuim3y3x0zMw1D3ryOw3NCoOsPA5fMMplPbU/s500/manoranjan-prime-tv-schedule-on-dd-freedish.jpg",
  "url": "https://cdn.pishow.tv/ott/live/1474/master.m3u8"
 },
 {
  "num": 57,
  "name": "&TV International",
  "cat": "serials",
  "lang": "hi",
  "id": "AndTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SYMANDTV/images/LOGO_HD/LOGO_HD_image.png",
  "url": "https://3f56f997.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/U2Ftc3VuZy1nYl9BbmRUVl9ITFM/playlist.m3u8"
 },
 {
  "num": 58,
  "name": "Swastik Stories",
  "cat": "serials",
  "lang": "hi",
  "id": "SwastikStories.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Swastik_Stories.png",
  "url": "https://amg14122-amg14122c1-amgplt0835.playout.now3.amagi.tv/playout/amg14122/amg14122c1/amgplt0835/amgplt0835.m3u8"
 },
 {
  "num": 59,
  "name": "Zee Horror Nights",
  "cat": "serials",
  "lang": "hi",
  "id": "ZeeHorrorNights.in",
  "logo": "https://d3bd0tgyk368z1.cloudfront.net/zeelg/LG%20logo%20artwork/400x200/zhornights.png",
  "url": "https://amg00862-amg00862c7-amgplt0173.playout.now3.amagi.tv/playlist/amg00862-amg00862c7-amgplt0173/playlist.m3u8"
 },
 {
  "num": 60,
  "name": "SRK TV",
  "cat": "serials",
  "lang": "hi",
  "id": "SRKTV.in",
  "logo": "https://asset.bioscopelive.com/uploads/images/2025/08/11/thumbnail_backgrounds_01b5b56aa2e80823f23cc9d708141d1a_goplay_srk_tv_landscape.jpg",
  "url": "https://srknowapp.ncare.live/srktvhlswodrm/srktv.stream/playlist.m3u8"
 },
 {
  "num": 61,
  "name": "Zingabad",
  "cat": "serials",
  "lang": "hi",
  "id": "Zingabad.in",
  "logo": "https://d229kpbsb5jevy.cloudfront.net/yupptvnew/content/common/logos/channel/logos/zingabad.png",
  "url": "https://stream.ottlive.co.in/zingabad/index.m3u8"
 },
 {
  "num": 62,
  "name": "Zee Comedy Nation",
  "cat": "serials",
  "lang": "hi",
  "id": "ZeeComedyNation.in",
  "logo": "https://tvpnlogopus.samsungcloud.tv/platform/image/sourcelogo/vc/00/02/34/IN2100002GD_20260325T012327SQUARE.png",
  "url": "https://amg00862-amg00862c5-amgplt0173.playout.now3.amagi.tv/playlist/amg00862-amg00862c5-amgplt0173/playlist.m3u8"
 },
 {
  "num": 63,
  "name": "Alright! TV",
  "cat": "serials",
  "lang": "hi",
  "id": "AlrightTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/alrght.png",
  "url": "https://d3c7vdfq3tyeyw.cloudfront.net/v1/master/071c0467fcd02420cdf0d8a1ca3524b96c27a151/rusk_media/v1/channel/ruskmedia/germane.m3u8"
 },
 {
  "num": 64,
  "name": "Epic TV Digital",
  "cat": "serials",
  "lang": "hi",
  "id": "EpicTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_EPIC/images/LOGO_HD/image.png",
  "url": "https://d1fodel5fjpe8b.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/pb-68r9vf9490xt2/master.m3u8?ads.ads_cdn=cf&ads.cdn=cf"
 },
 {
  "num": 156,
  "name": "DD National HD",
  "cat": "serials",
  "lang": "hi",
  "id": "DDNationalHD.in",
  "logo": "https://ltsk-cdn.s3.eu-west-1.amazonaws.com/jumpstart/Temp_Live/cdn/HLS/Channel/transparentImages/DD%20National.png",
  "url": "https://fta.ektv.in/live/15/master.m3u8"
 },
 {
  "num": 157,
  "name": "DD Madhya Pradesh",
  "cat": "serials",
  "lang": "hi",
  "id": "DDMadhyaPradesh.in",
  "logo": "https://dtil.tmsimg.com/assets/s142790_ld_h15_aa.png?lock=720x540",
  "url": "https://mumbai-edge.smartplaytv.in/ddmadhyapradesh/index.m3u8"
 },
 {
  "num": 65,
  "name": "Green Gold TV",
  "cat": "cartoons",
  "lang": "hi",
  "id": "GreenGoldTV.in",
  "logo": "https://i.ibb.co/TDPsPVkT/Greengoldtv.png",
  "url": "https://cc-szrmqvu8zkg16.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-szrmqvu8zkg16/greengold/stream/grngld/playlist.m3u8"
 },
 {
  "num": 66,
  "name": "WOW Kidz",
  "cat": "cartoons",
  "lang": "hi",
  "id": "WOWKidz.in",
  "logo": "https://d229kpbsb5jevy.cloudfront.net/yupptvnew/content/common/channel/logos/mjvezt.png",
  "url": "https://yuppparoriglin.akamaized.net/181224/smil:wowkidzhindi.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b"
 },
 {
  "num": 67,
  "name": "The Jungle Book",
  "cat": "cartoons",
  "lang": "hi",
  "id": "TheJungleBook.in",
  "logo": "https://pash.ink/storage/uploads/JungleBook_Logo.png",
  "url": "https://cc-4bhi5osabejc9.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-4bhi5osabejc9/junglebook.m3u8"
 },
 {
  "num": 68,
  "name": "Epic Kids",
  "cat": "cartoons",
  "lang": "hi",
  "id": "EpicKids.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_GUBBARE/images/LOGO_HD/image.png",
  "url": "https://cc-t8lqe1o99pszu.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-t8lqe1o99pszu/playlist.m3u8"
 },
 {
  "num": 139,
  "name": "Mr Bean Animated",
  "cat": "cartoons",
  "lang": "en",
  "id": "MrBeanAnimated.uk",
  "logo": "https://static.wikia.nocookie.net/logopedia/images/2/25/Mr._Bean_Animated_Series_stacked_logo.png",
  "url": "https://amg00627-amg00627c23-samsung-au-4110.playouts.now.amagi.tv/playlist.m3u8"
 },
 {
  "num": 140,
  "name": "Baby Shark TV",
  "cat": "cartoons",
  "lang": "en",
  "id": "BabySharkTV.us",
  "logo": "https://i.imgur.com/SbBKr8L.png",
  "url": "https://newidco-babysharktv-1-us.roku.wurl.tv/playlist.m3u8"
 },
 {
  "num": 69,
  "name": "Laxmi TV Gujarati",
  "cat": "movies",
  "lang": "gu",
  "id": "LaxmiTVGujarati.in",
  "logo": "https://i.imgur.com/8wLfkl9.jpg",
  "url": "http://27.124.71.27/Sun_Bangla/index.m3u8"
 },
 {
  "num": 70,
  "name": "Goldmines",
  "cat": "movies",
  "lang": "hi",
  "id": "Goldmines.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_GOLDMINES/images/LOGO_HD/image.png",
  "url": "https://mumt04.tangotv.in/m18aqlK4GOLDMINES/index.m3u8"
 },
 {
  "num": 71,
  "name": "Goldmines Movies",
  "cat": "movies",
  "lang": "hi",
  "id": "GoldminesMovies.in",
  "logo": "https://dtil.tmsimg.com/assets/s142881_ld_h15_aa.png?lock=720x540",
  "url": "https://mumt04.tangotv.in/m18aqlK4GOLDMINEMOVIES/index.m3u8"
 },
 {
  "num": 72,
  "name": "Anmol Cinema",
  "cat": "movies",
  "lang": "hi",
  "id": "AnmolCinema.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG00260YG8.png?lock=720x540",
  "url": "http://103.175.73.12:8080/live/271/271_0.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36"
 },
 {
  "num": 73,
  "name": "Zee Cine Classic",
  "cat": "movies",
  "lang": "hi",
  "id": "ZeeCineClassic.in",
  "logo": "https://i.imgur.com/QCRhS1n.png",
  "url": "https://amg00862-amg00862c8-amgplt0173.playout.now3.amagi.tv/playlist/amg00862-amg00862c8-amgplt0173/playlist.m3u8"
 },
 {
  "num": 74,
  "name": "Zee South Flix",
  "cat": "movies",
  "lang": "hi",
  "id": "ZeeSouthFlix.in",
  "logo": "https://d3bd0tgyk368z1.cloudfront.net/zeelg/LG%20logo%20artwork/400x200/zsouthflix.png",
  "url": "https://amg00862-amg00862c9-amgplt0173.playout.now3.amagi.tv/playlist/amg00862-amg00862c9-amgplt0173/playlist.m3u8"
 },
 {
  "num": 75,
  "name": "Shemaroo Josh",
  "cat": "movies",
  "lang": "hi",
  "id": "ShemarooJosh.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG00297P3E.png?lock=720x540",
  "url": "https://cdn.pishow.tv/ott/live/337/master.m3u8"
 },
 {
  "num": 76,
  "name": "Goldmines Bollywood",
  "cat": "movies",
  "lang": "hi",
  "id": "GoldminesBollywood.in",
  "logo": "https://i.imgur.com/6mNQ9mM.png",
  "url": "https://mumt03.tangotv.in/Dsly5z3HGOLDMINESBOLLYWOOD/index.m3u8"
 },
 {
  "num": 77,
  "name": "Goldmines Action",
  "cat": "movies",
  "lang": "hi",
  "id": "GoldminesAction.in",
  "logo": "https://yt3.googleusercontent.com/_X6U6bMLF-pTu5wBMFwsSI6aubGrXk2B0kUKdGiLIMqFLyDIne4Ot4ro76BS1S8fX3pWcCwS=s900-c-k-c0x00ffffff-no-rj",
  "url": "https://fta.ektv.in/live/584/master.m3u8",
  "ua": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36"
 },
 {
  "num": 78,
  "name": "Goldmines 2",
  "cat": "movies",
  "lang": "hi",
  "id": "Goldmines2.in",
  "logo": "",
  "url": "https://mumt03.tangotv.in/Dsly5z3HGOLDMINES2/index.m3u8"
 },
 {
  "num": 79,
  "name": "Manoranjan Grand",
  "cat": "movies",
  "lang": "hi",
  "id": "ManoranjanGrand.in",
  "logo": "https://dtil.tmsimg.com/assets/s143302_ld_h15_aa.png?lock=720x540",
  "url": "https://cdn.pishow.tv/ott/live/1011/master.m3u8"
 },
 {
  "num": 80,
  "name": "Pocket Films",
  "cat": "movies",
  "lang": "hi",
  "id": "PocketFilms.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/p_pktflm.png",
  "url": "https://vglivessai.akamaized.net/sg/v1/manifest/611d79b11b77e2f571934fd80ca1413453772ac7/b8ada260-bb81-472b-b7c1-3a79213a84b8/e02a0ce5-6c42-4cca-bb53-e5cfecff74a9/0.m3u8"
 },
 {
  "num": 134,
  "name": "The Movie Club",
  "cat": "movies",
  "lang": "hi",
  "id": "TheMovieClub.in",
  "logo": "https://tvpnlogopus.samsungcloud.tv/platform/image/sourcelogo/vc/00/02/34/IN38000072R_20260325T012318SQUARE.png",
  "url": "https://mumbai-edge.smartplaytv.in/TheMovieClub/index.m3u8"
 },
 {
  "num": 135,
  "name": "The Movie Club 2",
  "cat": "movies",
  "lang": "hi",
  "id": "TheMovieClubPlus2.in",
  "logo": "https://tvpnlogopus.samsungcloud.tv/platform/image/sourcelogo/vc/00/02/34/IN40000100Y_20260204T004058SQUARE.png",
  "url": "https://d3gnyty2vddhsg.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/pb-ytipwjqub3kf8/TMC2_IN.m3u8?ads.ads_cdn=cf&ads.cdn=cf"
 },
 {
  "num": 136,
  "name": "Shubh Cinema",
  "cat": "movies",
  "lang": "hi",
  "id": "ShubhCinemaTV.in",
  "logo": "https://i.imgur.com/RQhorAG.png",
  "url": "https://d393sxaxig6bax.cloudfront.net/out/v1/589cf2cf44bf42bb941e817a2240d62e/index.m3u8"
 },
 {
  "num": 137,
  "name": "South Station",
  "cat": "movies",
  "lang": "hi",
  "id": "SouthStation.in",
  "logo": "https://tvpnlogopus.samsungcloud.tv/platform/image/sourcelogo/vc/00/02/34/IN3800008CX_20260325T012316SQUARE.png",
  "url": "https://cc-yw7ztecy8do3q.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-yw7ztecy8do3q/SS_IN.m3u8"
 },
 {
  "num": 138,
  "name": "Manoranjan Movies",
  "cat": "movies",
  "lang": "hi",
  "id": "ManoranjanMovies.in",
  "logo": "https://dtil.tmsimg.com/assets/s143303_ld_h15_aa.png?lock=720x540",
  "url": "https://fta.ektv.in/live/47/47_0.m3u8"
 },
 {
  "num": 141,
  "name": "Bollygold",
  "cat": "movies",
  "lang": "hi",
  "id": "Bollygold.in.samsung",
  "logo": "https://tvpnlogopus.samsungcloud.tv/platform/image/sourcelogo/vc/00/02/34/IN4000600Q_20260805T003941SQUARE.png",
  "url": "https://d3hhl0gm4nhbkv.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/pb-ovyg974fme8fw/playlist.m3u8?ads.ads_cdn=cf&ads.afsdk_params=%7BAFSDK_VALUE%7D&ads.app_domain=%7BAPP_DOMAIN%7D&ads.app_name=%7BAPP_NAME%7D&ads.cdn=cf&ads.device_did=%7BPSID%7D&ads.device_dnt=%7BTARGETOPT%7D&ads.privacy_values=%7BPRIVACY_VALUES%7D&ads.service_id=IN4000600Q&ads.ssai_vendor=SSSLIVE&pb_type=pb-ovyg974fme8fw_cloudfront"
 },
 {
  "num": 142,
  "name": "NH BollyFlix",
  "cat": "movies",
  "lang": "hi",
  "id": "NHBollyFlix.in.samsung",
  "logo": "https://i.ibb.co/yF9MPTDK/blyflx.png",
  "url": "https://d1bnb20pevkrom.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/pb-8xs28buuqfw19/BollyFlix_IN.m3u8?ads.ads_cdn=cf&ads.afsdk_params=%7BAFSDK_VALUE%7D&ads.app_domain=%7BAPP_DOMAIN%7D&ads.app_name=%7BAPP_NAME%7D&ads.cdn=cf&ads.device_did=%7BPSID%7D&ads.device_dnt=%7BTARGETOPT%7D&ads.privacy_values=%7BPRIVACY_VALUES%7D&ads.service_id=IN46000140Q&ads.ssai_vendor=SSSLIVE&pb_type=pb-8xs28buuqfw19_cloudfront"
 },
 {
  "num": 81,
  "name": "9XM",
  "cat": "music",
  "lang": "hi",
  "id": "9XM.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_9XM/images/LOGO_HD/image.png",
  "url": "https://wiselp.wiseplayout.com/9XM/master.m3u8"
 },
 {
  "num": 82,
  "name": "Shemaroo Filmi Gaane",
  "cat": "music",
  "lang": "hi",
  "id": "ShemarooFilmiGaane.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/channel/0d5b07555b2d4415aa9f145273095ed7.png",
  "url": "https://prod-runn.cdn.runn.tv/shemaroo/stream/smrfgn/playlist.m3u8"
 },
 {
  "num": 83,
  "name": "Valam TV Dayro",
  "cat": "music",
  "lang": "gu",
  "id": "ValamTVDayro.in",
  "logo": "https://papaji.freetvindia.com/media/channels/Valam_Dayro.png",
  "url": "https://mumt03.tangotv.in/Dsly5z3HVALAMDAIRO/index.m3u8"
 },
 {
  "num": 84,
  "name": "YRF Music",
  "cat": "music",
  "lang": "hi",
  "id": "YRFMusic.in",
  "logo": "https://i.imgur.com/pKj3F4M.png",
  "url": "https://cdn-uw2-prod.tsv2.amagi.tv/linear/amg01412-xiaomiasia-yrfmusic-xiaomi/playlist.m3u8"
 },
 {
  "num": 85,
  "name": "9X Jalwa",
  "cat": "music",
  "lang": "hi",
  "id": "9XJalwa.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_9X_JALWA/images/LOGO_HD/image.png",
  "url": "https://wiselp.wiseplayout.com/9X_Jalwa/master.m3u8"
 },
 {
  "num": 86,
  "name": "Epic Music",
  "cat": "music",
  "lang": "hi",
  "id": "EpicMusic.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SHOWBOX/images/LOGO_HD/image.png",
  "url": "https://cc-3cyxq80qusspd.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-3cyxq80qusspd/playlist.m3u8"
 },
 {
  "num": 87,
  "name": "Zoom (India)",
  "cat": "music",
  "lang": "hi",
  "id": "Zoom.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_ZOOM/images/LOGO_HD/image.png",
  "url": "https://dai.google.com/linear/hls/event/JCAm25qkRXiKcK1AJMlvKQ/master.m3u8"
 },
 {
  "num": 143,
  "name": "NH BollyRaga",
  "cat": "music",
  "lang": "hi",
  "id": "NHBollyRaga.in.samsung",
  "logo": "https://i.ibb.co/BKB9mv1K/NH-Bolly-Raga.png",
  "url": "https://d3q7boydbwbbm0.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/pb-herfuyvo6swzh/BollyRaga_IN.m3u8?ads.ads_cdn=cf&ads.afsdk_params=%7BAFSDK_VALUE%7D&ads.app_domain=%7BAPP_DOMAIN%7D&ads.app_name=%7BAPP_NAME%7D&ads.cdn=cf&ads.device_did=%7BPSID%7D&ads.device_dnt=%7BTARGETOPT%7D&ads.privacy_values=%7BPRIVACY_VALUES%7D&ads.service_id=IN460001373&ads.ssai_vendor=SSSLIVE&pb_type=pb-herfuyvo6swzh_cloudfront"
 },
 {
  "num": 144,
  "name": "Boogle Bollywood",
  "cat": "music",
  "lang": "hi",
  "id": "BoogleBollywood.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Boogle_Bollywood.png",
  "url": "https://yuppnimrestreammum.akamaized.net/181224/smil:bogglebollywood.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b"
 },
 {
  "num": 145,
  "name": "Insync",
  "cat": "music",
  "lang": "hi",
  "id": "Insync.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Insync.png",
  "url": "https://d1msejlow1t3l4.cloudfront.net/fta/insync/playlist.m3u8"
 },
 {
  "num": 146,
  "name": "Songdew TV",
  "cat": "music",
  "lang": "hi",
  "id": "SongdewTV.in",
  "logo": "https://dtil.tmsimg.com/assets/s142920_ld_h9_aa.png?lock=720x540",
  "url": "https://yuppnimrestreammum.akamaized.net/181224/smil:songdewtv.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b"
 },
 {
  "num": 147,
  "name": "Stingray Classic Rock",
  "cat": "music",
  "lang": "en",
  "id": "StingrayClassicRock.ca",
  "logo": "https://i.imgur.com/FBgu8yB.png",
  "url": "https://lotus.stingray.com/manifest/ose-101ads-montreal/samsungtvplus/master.m3u8"
 },
 {
  "num": 88,
  "name": "DocuBay TV",
  "cat": "infotainment",
  "lang": "en",
  "id": "DocuBayTV.in",
  "logo": "https://i.imgur.com/OGyeLLR.png",
  "url": "https://cc-mgr91yrk4pehy.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-mgr91yrk4pehy/playlist.m3u8"
 },
 {
  "num": 89,
  "name": "Epic Crimes",
  "cat": "infotainment",
  "lang": "hi",
  "id": "EpicCrimes.in",
  "logo": "https://i.imgur.com/a5kaqDc.png",
  "url": "https://cc-wsuyg2uxeak04.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-wsuyg2uxeak04/master.m3u8"
 },
 {
  "num": 90,
  "name": "Food Food",
  "cat": "infotainment",
  "lang": "hi",
  "id": "FoodFood.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Food_Food.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/ffc601b3dc8d41c5b09115702538d75a/index.m3u8"
 },
 {
  "num": 91,
  "name": "NDTV Good Times",
  "cat": "infotainment",
  "lang": "hi",
  "id": "NDTVGoodTimes.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_GOOD_TIMES/images/LOGO_HD/image.png",
  "url": "https://amg01448-samsungin-ndtvgoodtimes-samsungin-ad-gp.amagi.tv/playlist/amg01448-samsungin-ndtvgoodtimes-samsungin/playlist.m3u8"
 },
 {
  "num": 148,
  "name": "History TV18",
  "cat": "infotainment",
  "lang": "hi",
  "id": "HistoryTV18.in",
  "logo": "https://dtil.tmsimg.com/assets/s143133_ld_h15_aa.png?lock=720x540",
  "url": "https://amg01448-amg01448c16-samsung-in-3495.playouts.now.amagi.tv/playlist/amg01448-samsungindia-historychannelenglish-samsungin/playlist.m3u8"
 },
 {
  "num": 149,
  "name": "Travelxp",
  "cat": "infotainment",
  "lang": "en",
  "id": "Travelxp.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_TRAVELXP/images/LOGO_HD/image.png",
  "url": "https://amg00416-amg00416c9-samsung-in-4882.playouts.now.amagi.tv/playlist/amg00416-travelxp-travelxphd-samsungin/playlist.m3u8"
 },
 {
  "num": 150,
  "name": "Love Nature",
  "cat": "infotainment",
  "lang": "en",
  "id": "LoveNature.ca",
  "logo": "https://tv.lovenature.com/wp-content/uploads/2024/10/LoveNature2024_Logo_full_colour-copy.png",
  "url": "https://mumbai-edge.smartplaytv.in/LoveNature/index.m3u8"
 },
 {
  "num": 151,
  "name": "WildEarth",
  "cat": "infotainment",
  "lang": "en",
  "id": "WildEarth.za",
  "logo": "https://i.imgur.com/Vhv5gjN.png",
  "url": "https://dqga3jatxofgx.cloudfront.net/WildEarth.m3u8"
 },
 {
  "num": 152,
  "name": "Gyan Darshan",
  "cat": "infotainment",
  "lang": "hi",
  "id": "Gyandarshan.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_GYANDARSHAN/images/LOGO_HD/image.png",
  "url": "https://mumt05.tangotv.in/87NeALx2GYANDARSHAN/index.m3u8"
 },
 {
  "num": 92,
  "name": "Aastha Gujarati",
  "cat": "devotional",
  "lang": "gu",
  "id": "AasthaGujarati.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Aastha_Tamil.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/f5846689505a485a8d4d4c424009c1b3/index.m3u8"
 },
 {
  "num": 93,
  "name": "Sadvidya TV",
  "cat": "devotional",
  "lang": "gu",
  "id": "SadvidyaTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Sadvidya_TV.png",
  "url": "https://server.thelegitpro.in/sadvidya/sadvidya/index.m3u8"
 },
 {
  "num": 94,
  "name": "Shree Sanatan TV",
  "cat": "devotional",
  "lang": "gu",
  "id": "ShreeSanatanTV.in",
  "logo": "https://papaji.freetvindia.com/media/channels/shri_Sanatan_TV.png",
  "url": "http://sanatan.valamtv.in/hls/shree/bhattji.m3u8"
 },
 {
  "num": 95,
  "name": "Shri Shyam TV",
  "cat": "devotional",
  "lang": "gu",
  "id": "ShriShyamTV.in",
  "logo": "https://papaji.freetvindia.com/media/channels/Shri_Shyam.png",
  "url": "https://7xshreeshyam.akamaized.net/shreeshyamtv/index.m3u8"
 },
 {
  "num": 96,
  "name": "Lakshya TV",
  "cat": "devotional",
  "lang": "gu",
  "id": "LakshyaTV.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Lakshya_TV.png",
  "url": "https://yuppnimrestreammum.akamaized.net/181224/smil:lakshyatv.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b"
 },
 {
  "num": 97,
  "name": "Valam TV",
  "cat": "devotional",
  "lang": "gu",
  "id": "ValamTV.in",
  "logo": "https://papaji.freetvindia.com/media/channels/Valam_TV.png",
  "url": "http://cabletv.valamtv.in/hls/stream0.m3u8"
 },
 {
  "num": 98,
  "name": "Aastha",
  "cat": "devotional",
  "lang": "hi",
  "id": "Aastha.in",
  "logo": "https://i.imgur.com/IqgrV92.png",
  "url": "https://cdn.pishow.tv/ott/live/1454/master.m3u8"
 },
 {
  "num": 99,
  "name": "Sanskar TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "SanskarTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SANSKAR/images/LOGO_HD/image.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/bc57af15b4df4200af5fa4c1d6ab0a72/index.m3u8"
 },
 {
  "num": 100,
  "name": "Aastha Bhajan",
  "cat": "devotional",
  "lang": "hi",
  "id": "AasthaBhajan.in",
  "logo": "https://dtil.tmsimg.com/assets/s142514_ld_h15_aa.png?lock=720x540",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/218f9e64bdce42369500e93cff50572f/index.m3u8"
 },
 {
  "num": 101,
  "name": "Satsang TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "SatsangTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SATSANG/images/LOGO_HD/image.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/e903e03c2b414ee0b74db68d7779ccad/index.m3u8"
 },
 {
  "num": 102,
  "name": "Hare Krsna TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "HareKrsnaTV.in",
  "logo": "https://dtil.tmsimg.com/assets/s143102_ld_h15_aa.png?lock=720x540",
  "url": "https://de3osy3rc63bo.cloudfront.net/v1/master/071c0467fcd02420cdf0d8a1ca3524b96c27a151/hktv/HKTV/HKWebApp/playlist.m3u8"
 },
 {
  "num": 158,
  "name": "Dharm Sandesh",
  "cat": "devotional",
  "lang": "hi",
  "id": "DharmSandesh.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Arihant_TV.png",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/aed713462c734923aac946a547265288/index.m3u8"
 },
 {
  "num": 159,
  "name": "Total Bhakti",
  "cat": "devotional",
  "lang": "hi",
  "id": "TotalBhakti.in",
  "logo": "https://i.imgur.com/LPwRdmF.png",
  "url": "https://d34z4embz0hjf6.cloudfront.net/out/v1/d55b3323a9f142638f897378f0b526fe/index.m3u8"
 },
 {
  "num": 160,
  "name": "Ishwar Bhakti TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "IshwarBhaktiTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_ISHWAR_TV/images/LOGO_HD/image.png",
  "url": "https://mumt05.tangotv.in/87NeALx2ISHWARBHAKTI/index.m3u8"
 },
 {
  "num": 161,
  "name": "Bhakti Sagar",
  "cat": "devotional",
  "lang": "hi",
  "id": "BhaktiSagar.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Bhaktisagar.png",
  "url": "https://mumt05.tangotv.in/87NeALx2BHAKTISAGAR/index.m3u8"
 },
 {
  "num": 162,
  "name": "Shubh TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "ShubhTV.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_SHUBH_TV/images/LOGO_HD/image.png",
  "url": "https://d2g1vdc6ozl2o8.cloudfront.net/out/v1/0a0dc7d7911b4fddbb4dfc963fdd4b9e/index.m3u8"
 },
 {
  "num": 180,
  "name": "Aastha Prime 1",
  "cat": "devotional",
  "lang": "hi",
  "id": "AasthaPrime1.in",
  "logo": "https://i.imgur.com/LyWSMJS.png",
  "url": "https://aasthaott.akamaized.net/110923/smil:aasthaprime1.smil/master.m3u8"
 },
 {
  "num": 181,
  "name": "Channel Divya",
  "cat": "devotional",
  "lang": "hi",
  "id": "ChannelDivya.in",
  "logo": "https://dtil.tmsimg.com/assets/s143010_ld_h15_aa.png?lock=720x540",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/40f46fa036df45ee9d28b6eda42eb27c/index.m3u8"
 },
 {
  "num": 182,
  "name": "Om Shanti",
  "cat": "devotional",
  "lang": "hi",
  "id": "OmShanti.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Om_Shanti.png",
  "url": "https://webcastcdnbkwsu.b-cdn.net/live/godlywood_1/index.m3u8"
 },
 {
  "num": 183,
  "name": "Sadhna TV",
  "cat": "devotional",
  "lang": "hi",
  "id": "SadhnaTV.in",
  "logo": "https://dtil.tmsimg.com/assets/s143736_ld_h15_aa.png?lock=720x540",
  "url": "https://mumt05.tangotv.in/87NeALx2SADHNATV/index.m3u8"
 },
 {
  "num": 184,
  "name": "Santvani Channel",
  "cat": "devotional",
  "lang": "hi",
  "id": "SantvaniChannel.in",
  "logo": "https://dtil.tmsimg.com/assets/s143763_ld_h15_aa.png?lock=720x540",
  "url": "https://d1hyhsds9hb4o2.cloudfront.net/master.m3u8"
 },
 {
  "num": 185,
  "name": "Vedic",
  "cat": "devotional",
  "lang": "hi",
  "id": "Vedic.in",
  "logo": "https://dtil.tmsimg.com/assets/s144069_ld_h15_aa.png?lock=720x540",
  "url": "https://d2lk5u59tns74c.cloudfront.net/out/v1/5812b1a12b62482f83c38f9c8d34cb5a/index.m3u8"
 },
 {
  "num": 103,
  "name": "CNBC Bajar",
  "cat": "business",
  "lang": "gu",
  "id": "CNBCBajar.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/CNBCBajar.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/CNBC_Bazaar_NW18_MOB/output01/master.m3u8"
 },
 {
  "num": 104,
  "name": "News Capital Market",
  "cat": "business",
  "lang": "gu",
  "id": "NewsCapitalMarket.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/NewsCapitalMarket.png",
  "url": "https://newscapital.com/hls/stream.m3u8?token=Nc360PermanentSecureKey987"
 },
 {
  "num": 105,
  "name": "Zee Business",
  "cat": "business",
  "lang": "hi",
  "id": "ZeeBusiness.in",
  "logo": "https://dtil.tmsimg.com/assets/GNLZZGG00230YYJ.png?lock=720x540",
  "url": "https://vg-zeefta.akamaized.net/ptnr-yupptv/title-zee_business/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/af1b3fa3-f56d-4741-9c63-78409a798988/main.m3u8"
 },
 {
  "num": 106,
  "name": "CNBC Awaaz",
  "cat": "business",
  "lang": "hi",
  "id": "CNBCAwaaz.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/CNBCAwaaz.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/CNBC_Awaaz_NW18_MOB/output01/master.m3u8"
 },
 {
  "num": 107,
  "name": "CNBC TV18",
  "cat": "business",
  "lang": "en",
  "id": "CNBCTV18.in",
  "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/CNBCTV18.png",
  "url": "https://n18syndication.akamaized.net/bpk-tv/CNBC_TV18_NW18_MOB/output01/index.m3u8"
 },
 {
  "num": 108,
  "name": "NDTV Profit",
  "cat": "business",
  "lang": "en",
  "id": "NDTVProfit.in",
  "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_NDTV_PROFIT_PRIME/images/LOGO_HD/image.png",
  "url": "https://ndtvprofit.akamaized.net/hls/live/2107404/ndtvprofit/chunklist_5.m3u8"
 },
 {
  "num": 109,
  "name": "BT TV",
  "cat": "business",
  "lang": "en",
  "id": "BTTV.in",
  "logo": "https://akm-img-a-in.tosshub.com/businesstoday/resource/img/best-bank-new.png",
  "url": "https://feeds.intoday.in/bttv/itgd.m3u8"
 },
 {
  "num": 110,
  "name": "DD Sports",
  "cat": "sports",
  "lang": "hi",
  "id": "DDSports.in",
  "logo": "https://dtil.tmsimg.com/assets/s158255_ld_h15_aa.png?lock=720x540",
  "url": "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/b17adfe543354fdd8d189b110617cddd/index.m3u8"
 },
 {
  "num": 186,
  "name": "Kabaddi 24x7",
  "cat": "sports",
  "lang": "hi",
  "id": "Kabaddi24x7.in",
  "logo": "https://papaji.freetvindia.com/media/kabaddi_24x7.png",
  "url": "https://samitaorigin.tangotv.in/KABADDI24X7/SAMITAORIGIN/index.m3u8"
 },
 {
  "num": 111,
  "name": "DD Kisan",
  "cat": "others",
  "lang": "hi",
  "id": "DDKisan.in",
  "logo": "https://i.imgur.com/x56WJEa.png",
  "url": "https://mumbai-edge.smartplaytv.in/DDKisan/index.m3u8"
 },
 {
  "num": 112,
  "name": "TV9 Gujarati (YouTube)",
  "cat": "youtube",
  "lang": "gu",
  "yt": "UCeJWZgSMlzqYEDytDnvzHnw",
  "logo": "https://yt3.googleusercontent.com/xASQIwUh2dmN1SKEIc81oEUrce2GA_tckdiQcaioGp6wSoEbkTp0PUOZbF6xZ4olgTeavqvtwT8=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 113,
  "name": "Sandesh News (YouTube)",
  "cat": "youtube",
  "lang": "gu",
  "yt": "UCiAH2s_M6nPfGZk-PpfyPkg",
  "logo": "https://yt3.googleusercontent.com/MpBrbAC5_IGvCjqDQaAGbaWMqJfyAqiiqZAI3OJVNnqQJJIoYbEb4xuWT5aj5wxtYwJFtK1X=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 114,
  "name": "ABP Asmita (YouTube)",
  "cat": "youtube",
  "lang": "gu",
  "yt": "UC3C6_1ETXfE807LltDbKYxg",
  "logo": "https://yt3.googleusercontent.com/ytc/AIdro_meCTUeTxHbDx3XpS-8_ln6hhvooqglYFraPYYjSWyDv8U=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 115,
  "name": "VTV Gujarati (YouTube)",
  "cat": "youtube",
  "lang": "gu",
  "yt": "UCGChjL2z2BqP_aJYk2VfBaQ",
  "logo": "https://yt3.googleusercontent.com/Q3lsJ7tQ9WONFoGV9iTc0TRWdF1rJeMjjW6CxOAYBVPV02ii5F_CAD7MjgA4LmIappY3294K=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 116,
  "name": "GSTV (YouTube)",
  "cat": "youtube",
  "lang": "gu",
  "yt": "UCR6arqcGnmild76MuXQjezA",
  "logo": "https://yt3.googleusercontent.com/ytc/AIdro_nsAFxU0NVmz2S9PQQfI-AxiFp56-2tl81jp7Hb4HUfUQ=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 117,
  "name": "News18 Gujarati (YouTube)",
  "cat": "youtube",
  "lang": "gu",
  "yt": "UCqfX_f4rBbPhq_KESE4saCA",
  "logo": "https://yt3.googleusercontent.com/ytc/AIdro_me4EhSSDfgHLSUC0XjD-KkUxDjiYNBbEFw9yBbDsFoug=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 118,
  "name": "Gujarat First (YouTube)",
  "cat": "youtube",
  "lang": "gu",
  "yt": "UCBrfwlpkq7Bn5lEeWrmF8qw",
  "logo": "https://yt3.googleusercontent.com/jXoLZxfVA9WK8yDjHsUoH8NIXOdDbXwzkzbFVipDH67QTl435t7pNRnJooyWjNv35f34vvylzGg=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 119,
  "name": "Zee 24 Kalak (YouTube)",
  "cat": "youtube",
  "lang": "gu",
  "yt": "UCu3YfoNMn5NXk7MJFAHzygQ",
  "logo": "https://yt3.googleusercontent.com/ytc/AIdro_nlNqGASLa8PStiI8lCqNibeYFSSBnBHaHMlTMK5roSQv8=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 120,
  "name": "Aaj Tak (YouTube)",
  "cat": "youtube",
  "lang": "hi",
  "yt": "UCt4t-jeY85JegMlZ-E5UWtA",
  "logo": "https://yt3.googleusercontent.com/e8YzAY8Y5P2a068WGiccAx5gJVZjHtVDnJdKoEkp6vMNSy_LzV8kN7Bn8gRIdOf57y8puxwqOpM=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 121,
  "name": "ABP News (YouTube)",
  "cat": "youtube",
  "lang": "hi",
  "yt": "UCRWFSbif-RFENbBrSiez1DA",
  "logo": "https://yt3.googleusercontent.com/cs6p1LSNJDQLhs9abvm8Sc_NT_SG5_6mHQo9ML2CtyIwOcHSDB48W4Apqjrg-LWMXRCXkv4Ai0U=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 122,
  "name": "India TV (YouTube)",
  "cat": "youtube",
  "lang": "hi",
  "yt": "UCttspZesZIDEwwpVIgoZtWQ",
  "logo": "https://yt3.googleusercontent.com/8VL4gMfdN2DAnnsyEHUkwxjzIIAs5DcoTeYRQLvS3ExNPu1Op0YsdhY9664A-FXNGScHRKoe=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 123,
  "name": "Zee News (YouTube)",
  "cat": "youtube",
  "lang": "hi",
  "yt": "UCIvaYmXn910QMdemBG3v1pQ",
  "logo": "https://yt3.googleusercontent.com/TS6ObzI_MXbssyfyx0flQVm28pImVL4sJd1juAqQEiTpU9TOOV9smTFkqEUHzSy5EyEIUCwXmYI=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 124,
  "name": "Republic Bharat (YouTube)",
  "cat": "youtube",
  "lang": "hi",
  "yt": "UC7wXt18f2iA3EDXeqAVuKng",
  "logo": "https://yt3.googleusercontent.com/AOhO1dXA-M9oWrImpl0WIB5FeH2ufehId3l7oT4Hs-_t-dMtG-jxtQyIKdYmbipR36xXkZSb=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 125,
  "name": "NDTV India (YouTube)",
  "cat": "youtube",
  "lang": "hi",
  "yt": "UC9CYT9gSNLevX5ey2_6CK0Q",
  "logo": "https://yt3.googleusercontent.com/95hhgeU4bzgeSppmif-8A8jveJThMdHMwpx04an-TGYounr7CaViWIOqL4zbT4F0a_Si2bqH=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 126,
  "name": "News18 India (YouTube)",
  "cat": "youtube",
  "lang": "hi",
  "yt": "UCPP3etACgdUWvizcES1dJ8Q",
  "logo": "https://yt3.googleusercontent.com/-9rj5xq11503L40XuWcrzpG5yogC9Jc8novQEqGgY1bzmnN9sGrvFQbnpz6JmwS6N7FqqdV-=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 127,
  "name": "TV9 Bharatvarsh (YouTube)",
  "cat": "youtube",
  "lang": "hi",
  "yt": "UCOutOIcn_oho8pyVN3Ng-Pg",
  "logo": "https://yt3.googleusercontent.com/F57JVOMEllFYGTb4-JrupgCdIXyET4r5JbWOcDdyDd8K4HUxadP_fgwqRshQj32Ifjso_8gnqVA=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 128,
  "name": "DD News (YouTube)",
  "cat": "youtube",
  "lang": "hi",
  "yt": "UCKwucPzHZ7zCUIf7If-Wo1g",
  "logo": "https://yt3.googleusercontent.com/boJiw31wL-Q7F24kbNug_a7Jr433SUKG32Qg6Saq9b48bCDj5Zlj2wo9cRx3oZ0vCr3L7A_rgw=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 129,
  "name": "India Today (YouTube)",
  "cat": "youtube",
  "lang": "en",
  "yt": "UCYPvAwZP8pZhSMW8qs7cVCw",
  "logo": "https://yt3.googleusercontent.com/zmdnM_PEm9R4tR4FL4n2GdTZ3vxFFMTUuxl4Tkw18Okng69ik68jGaoFJnYqdVYlDgJHVr7G9w=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 130,
  "name": "Republic World (YouTube)",
  "cat": "youtube",
  "lang": "en",
  "yt": "UCwqusr8YDwM-3mEYTDeJHzw",
  "logo": "https://yt3.googleusercontent.com/FrAieGazV-tntIEPk5M9HbnKOSaWr1UKGBucScJyiHlLNBNQq4H41yWFGCKUDMptraHC0NP7UvA=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 131,
  "name": "Times Now (YouTube)",
  "cat": "youtube",
  "lang": "en",
  "yt": "UC6RJ7-PaXg6TIH2BzZfTV7w",
  "logo": "https://yt3.googleusercontent.com/tbt86hlboNiJbdDEbSzJAPxcs8f_NGc9PjowG_nv932vS1TM_o1hKpQBQKlhpVDe-wg9NJFWsg=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 132,
  "name": "NDTV 24x7 (YouTube)",
  "cat": "youtube",
  "lang": "en",
  "yt": "UCZFMm1mMw0F81Z37aaEzTUA",
  "logo": "https://yt3.googleusercontent.com/mOb3OXPZO0-7LmZ0Y4o_wz2imPJ7aFa_isYXg0awkLyL1ehglmsiQD4rWxwrUrfXLK9jlh35=s900-c-k-c0x00ffffff-no-rj"
 },
 {
  "num": 133,
  "name": "WION (YouTube)",
  "cat": "youtube",
  "lang": "en",
  "yt": "UCWEIPvoxRwn6llPOIn555rQ",
  "logo": "https://yt3.googleusercontent.com/ytc/AIdro_nqtwgytQjUOy83v12cuRZrOZaXG-InT0qcSHrBVPeGZw=s900-c-k-c0x00ffffff-no-rj"
 }
];
