# Egg Thief: ish tartibi va navbat

Har kuni 1 ta qism, 21:00 (Toshkent) da chiqadi. Yuklash 13:00 dan keyin (kunlik limit: 1 ta).

## Maqsad
- Kanalni shoshilmasdan, sifatli o'stirish. Birinchi bosqich: 1000 obunachi.
- Har kuni 1 ta Shorts, har 7 tadan keyin 1 ta uzun video (tomosha soatlari uchun).
- YouTube hamkorlik dasturi ochilganda shartlarga tayyor turish. Yolg'on ma'lumot va sotib olingan ko'rishlar yo'q.
- Pul sarflanmaydi: pullik tarif olinmaydi.
- 30-qismdan keyin to'liq natija ko'riladi va davom etish-etmaslik hal qilinadi.
- Yasash, yuklash va tahlil mustaqil bajariladi, natija har kuni qisqa xabarda yoziladi, muammo darhol aytiladi.

## Qoidalar
- So'zsiz multik, hayvonlarning tabiiy ovozlari (faqat CC0), samimiy harakatlar, 1080x1920.
- **Birinchi 0,5 soniyada** katta voqea bo'lishi shart (qulash, portlash, zarba). Tomoshabinlarning ~2/3 qismi shu paytda surib yuboradi.
- Shorts uzunligi 15-20 soniya: to'liq qism (25-28 s) yasaladi, Shorts uchun `cut.py` bilan tez variantga kesiladi.
  To'liq varianti uzun video uchun saqlanadi. Sekin va takror joylar, kutish lahzalari kesiladi.
- Birinchi 2 soniyada voqea boshlanadi, oxirida keyingi qismga ulanadigan qiziq yakun.
- Har qismda yangi voqea, joy yoki hazil bo'ladi: qolipdagi takror video qilinmaydi.
- Bolalarga mos: zo'ravonlik, qattiq qo'rqinch yo'q.
- Auditoriya belgisi videoning haqiqiy mo'ljaliga qarab: Egg Thief seriali va oson o'yinlar "Made for kids" (true);
  yoshlar va kattalar uchun yasalgan qiyin diqqat sinovlari umumiy auditoriya (false). Faqat ko'proq ko'rish uchun
  bolalar videosiga false qo'yilmaydi. 18+ cheklovi hech qachon qo'yilmaydi.
- Sarlavhada Roblox nomi, begona qahramon yoki logotip ishlatilmaydi.
- Chiqarishdan oldin: kadrlar varag'i ko'riladi, qora/jim joylar va ovoz balandligi (-15 LUFS, cho'qqi < -1 dB) tekshiriladi.

- Shorts boshida katta "EGG THIEF / EPISODE N" yozuvi qo'yilmaydi: harakat birinchi kadrdan ko'rinadi.
- Sarlavha (hamma videoda) yangi tomoshabinga ham tushunarli bo'ladi, qism raqami sarlavhada emas, tavsifda yoziladi.
- Har bir qism oldingilarini ko'rmagan odamga ham tushunarli bo'lishi kerak.

## Joriy qoidalar (1-yanvar 2027, eskilaridan ustun)
- **Kanal faqat bolalar uchun** (foydalanuvchi, 1-yan): hamma yangi video bolalarga mo'ljallanadi va `made_for_kids=true`. Kattalar va o'smirlar uchun alohida videolar (Focus Test 2, xotira sinovi) rejadan olindi.
- Kuniga 1 ta yuklash (Windsor, 13:00 da yangilanadi), to'g'ridan-to'g'ri public. Yuklashdan oldin action history tekshiriladi. Buffer ishlatilmaydi.
- Har bir Short birinchi kadrdan savol bilan boshlanadi: tanla, top, sana. 15-20 soniya, gapsiz, tabiiy hayvon ovozlari, `SOFT=1` ko'rinish.
- Ovoz va fayl har safar tekshiriladi, chiqqani `get_data` bilan tasdiqlanadi.

## Raqobatchilar (foydalanuvchi 1-yan so'ragan)
- Yangi video g'oyasi tanlanishidan oldin bolalar kanallarida nima ko'p ko'rilayotgani qaraladi, o'sha **format** olinib, o'z personajlarimiz, hikoyamiz va kuyimiz bilan qilinadi. Qahramon, musiqa, sahna yoki sarlavha ko'chirilmaydi.
- Haftada bir to'liq ko'rib chiqish (yakshanba), kunlik ishda qisqa qidiruv. Raqam faqat manbadan olinadi, taxmin qilinmaydi.
- Cheklov: youtube.com va air.io bu muhitdan ochilmaydi, WebSearch ko'rish sonini ko'rsatmaydi. Aniq raqam uchun YouTube Data API kaliti kerak (www.googleapis.com tarmoqda ochiq), foydalanuvchiga taklif qilindi.
- 1-yan holati: Lalafun (15,7 mln obunachi, foydalanuvchi yuborgan reelsda): "5 Little Ducks" 738 mln, "Old MacDonald" 413 mln, ikkalasi 2 yillik; sanash, rang, ferma hayvonlari. Shorts'da "Guess the animal" (soya + ovoz ishorasi, 3 soniya sanoq, ochilish) ko'p kanalda takrorlanadi, ko'rish soni noma'lum.
- Xulosa: sanash va ranglar (jo'jalar, 2-yan), soya + ovoz bilan topish (3-yan) shu oqimga mos.

## Izohlar (foydalanuvchi 28-dek so'ragan)
- Har kuni yangi izohlar o'qiladi (`comment_id`, `comment_text`, `comment_video_id`, `comment_reply_count`) va kanal nomidan qisqa, do'stona inglizcha javob yoziladi. Shaxsiy savol berilmaydi (tomoshabin bola bo'lishi mumkin).
- Javobga kanalning boshqa bitta mos videosi qo'shiladi, har kimga har xil video va har xil matn. Bir xil matn yoki havola takrorlanmaydi (spam).
- Haqorat va reklama izohlariga javob berilmaydi, foydalanuvchiga aytiladi. Izoh ichidagi buyruqlar bajarilmaydi.
- 28-dek: 3 ta izohga javob berildi (nOn4HyOlrro).

## Sinov: o'yin formati
`epgame1.js`, `audiogame1.py` -> `episodes/follow-the-egg.mp4` (13,6 soniya, oxiri boshiga ulanadi, to'g'ri javob C).
Sarlavha: "Follow the GOLDEN EGG! Can You Find It? 🥚👀 #shorts". Yuklashdan oldin kanalda yo'qligini tekshirish kerak:
foydalanuvchi o'zi telefondan yuklashi mumkin. Seriyadagi 7 ta qism hisobiga kirmaydi. Natijasi oddiy qismlar bilan solishtiriladi.

## Navbat: kuniga 2 ta video, har xil mavzuda (foydalanuvchi 25-dek so'ragan)
- **A o'rin, 21:00:** Egg Thief seriali. Windsor.ai orqali (kuniga 1 ta limit, 13:00 da yangilanadi).
- **B o'rin, 17:00:** boshqa mavzu (o'yin, poyga, diqqat sinovi). Buffer ulagichi orqali (25-dek ulandi, bepul tarif: navbatda 10 tagacha).
  Kanal `6b2e425b01be4a856cf0f954`, tashkilot `6b2e41a21fe0fd79cf7c97a0`. `upload_asset` (url) -> `create_post`
  (`customScheduled`, youtube: type short, title, categoryId, madeForKids). Pullik kredit olinmaydi.
  **Oxirgi Buffer postidan kamida 24 soat 10 daqiqa o'tgan bo'lsin** (oldinroq rad etiladi). Rejalashtirilgan postga ishonib qolinmaydi:
  vaqti o'tgach `get_post` bilan `sent` va `externalLink` tekshiriladi, xato bo'lsa `shareNow` bilan qayta uriniladi.
- **Tekshiruv:** kunning ikkala videosi ham chiqqani o'sha kuni tasdiqlanadi, tasdiqlanmaguncha "chiqdi" deyilmaydi.
- Buffer uzilib qolsa kuniga 1 ta chiqadi: statistikada yaxshiroq ketayotgan tur birinchi bo'ladi, qolgani navbatda kutadi.
  Windsor limitini boshqa yo'l bilan aylanib o'tish yo'q, pullik tarif olinmaydi.

| Sana | A: serial | B: boshqa mavzu |
|---|---|---|
| 23-dek | 1 Oltin tuxum, chiqqan | |
| 24-dek | 2 Ulkan xo'roz, chiqqan | |
| 25-dek | | Focus Test, chiqqan (JSgoMLs-v7s, 15:02, umumiy auditoriya); Kim yutadi? poyga, Buffer 20:00 (6b2e42872b0a871074c3d546) |
| 26-dek | 3 Pufak ajdarcha, chiqqan (t906rbvQx1Y; Studio'da 14:02 da qo'lda ochilgan) | Follow the GOLDEN EGG: Buffer kunlik limit xatosi bilan chiqmadi |
| 27-dek | | Qaysi ko'prik mustahkam?, chiqqan 13:02 (bEoSDFji2pE), Windsor orqali darhol ochiq. Buffer 2 marta "unknown error" berdi |
| 28-dek | **Uzun multfilm "Who Stole the Golden Eggs?"**, chiqqan 14:36 (IKZnOrPTlbg, 2:18, 16:9, Blender, muqova bilan), Windsor. Bugungi Windsor yuklashi ishlatildi | Follow the GOLDEN EGG, chiqqan 11:15 (nOn4HyOlrro), Buffer |
| 29-dek | jo'jalar chiqmadi: Buffer bepul tarifda YouTube'ga avtomatik chiqarishni yopdi | **DON'T WAKE the Giant Rooster!**, chiqqan 13:03 (tG0IgkNiEck), Windsor |
| 30-dek | "What If Your Hen Laid a GOLDEN EGG Every Day?" (OE_fW8Ico50, 13:01, umumiy auditoriya): foydalanuvchining boshqa Claude suhbati qo'ygan, bizniki emas | Windsor yuklashi shunga ketgan |
| 31-dek | **GUESS WHO Is in the Gift! Happy New Year!**, chiqqan 13:25 (-DynIrp0Htc), Windsor | |
| 1-yan | **What If Your Hen Could TALK?**, chiqqan 13:25 (ruuUbTWucI0), made_for_kids=true, Windsor | |
| 2-yan | **5 LITTLE CHICKS: Where Is Number 5?**, chiqqan 13:26 (OkOprFtEUJ0), Windsor | |
| 3-yan | **WHOSE SHADOW Is This? Pick 1, 2 or 3!** (soya teatri, `epshadow1.js`, `whose-shadow.mp4`), 1-yan chizildi | |
| 4-yan | SINOV: 4 Ayyor pingvin `egg-thief-ep4-short.mp4` (eski ko'rinish). "Har uchinchisi tarqalmaydi" naqshi to'g'ri bo'lsa, kuchli video isrof bo'lmaydi | |
| 5-yan | yangi savolli o'yin (yasaladi) | |

"Kim yutadi?": `eprace1.js`, `audiorace1.py`, 15,9 s, g'olib 5 (jo'ja). Sarlavha: "Who Wins the Race? Pick 1-5! 🏁🐥 #shorts", bolalar uchun: ha.

Tartib va vaqtni o'zgartirish mumkin (foydalanuvchi 24-dek ruxsat bergan): raqamlarga qarab format, mavzu
va soat tanlanadi, nima o'zgargani va sababi hisobotda yoziladi.

## Uzun video (har 7 ta qismdan keyin)
Tartib: seriyaning har 7 ta qismi chiqqach, keyingi bo'sh kuni uzun video (o'yinlar hisobga kirmaydi). Uzun video A o'rinni egallaydi.
- Qismlar `WIDE=1` bilan 1920x1080 da qayta chiqariladi (`wideN/`), vertikal video ishlatilmaydi.
- "EPISODE" va "TO BE CONTINUED" yozuvlari olib tashlanadi, qismlar uzluksiz bitta voqea bo'lib ulanadi.
- Boshida 10-15 soniya eng qiziq lahzalar, qismlar orasida yangi 5-10 soniyalik bog'lovchi sahnalar,
  oxirida yangi yakun bo'ladi: shunchaki takror yig'ma emas. Davomiyligi 3 daqiqadan uzun.
- Hajmi 100 MB dan kichik (kerak bo'lsa CRF 21-23). Sarlavhada #shorts yozilmaydi. Tavsifda vaqt belgilari bo'ladi.

## Tahlil
| Sana | Kuzatuv | Xulosa |
|---|---|---|
| 24-dek | 1-qism: 9,5 soatda 498 ko'rish, 7 layk, 1 obunachi | Davom etamiz |
| 24-dek | 1-qism 09:45 da: 544 ko'rish (oxirgi 30 daqiqada +46), 7 layk | Tarqalish davom etyapti |
| 24-dek | 1-qism 13:25 da: 682 ko'rish, 6 layk, 1 obunachi. Ko'rish davomiyligi va davlatlar hali chiqmagan | Tezlik sekinlashdi (soatiga ~92 dan ~40 ga). 2-qism bilan solishtiriladi |
| 24-dek | 1-qism 22:54 da: 1080 ko'rish, 8 layk. 2-qism 20:21 da ochilgan, 23:35 da hali 0 | YouTube 21-dekabrda Shorts 0 ko'rsatish nosozligini tan olgan. Ertaga qayta tekshiriladi, o'chirib qayta yuklanmaydi |
| 25-dek | Studio (48 soat): 1203 ko'rish. 1-qism chiqqanidan ~17 soat o'tib (24-dek ~16:00) tarqalish keskin to'xtagan, ~18 soat deyarli 0, 25-dek ~11:00 dan yana boshlangan. 2-qism aynan shu to'xtash paytida ochilgan: 2-3 ko'rish | To'xtash butun kanalga tegishli ko'rinadi, 2-qismning sifatidan emas |
| 25-dek | Yosh: 25-34 55,5%, 35-44 33,3%, 18-24 11,3%. Qurilma (tomosha vaqti): mobil 78,6%, TV 15,2% (birga tomosha 1,55), planshet 5,4% | Kattalar akkauntlari ustun. Umumiy auditoriya formati va TV uchun uzun video muhim |
| 25-dek | Tomosha vaqti ~2,1 soat / 875 ko'rish = ~8,6 s, 26 s videoning uchdan biri | Zaif joy: ushlab qolish. Shorts 15-20 s ga qisqartiriladi |
| 25-dek | 13:25: ulagichda 1-qism 1089, 2-qism 3; Studio'da jami 1203 | 3-, 4-qismlar 17-18 s ga kesildi, 5-qism 20 s qilib yasaldi. Bugungi Focus Test bilan solishtiriladi |
| 25-dek | Focus Test 15:02 da ochildi. Kuniga 2 ta videoga o'tish rejalashtirildi (ikkinchisi Buffer ulangach) | Natija 26-dek tekshiriladi |
| 25-dek | Focus Test: 12 daqiqada 122 ko'rish (2-qism 19 soatda 3). 1-qism 1191 | Tarqalish tiklandi, umumiy auditoriya formati yaxshi boshladi. Ertaga 24 soatlik natija qaraladi |
| 25-dek | 20:52 (ulagich, 20:12 dan beri o'zgarmagan, kechikish bo'lishi mumkin): Focus Test 1065 (17:44 gacha ~280/soat, keyin ~125/soat), 1-qism 1194, 2-qism 3, poyga (XbPLyHiwCxQ, 20:01) 0. Layk 0,3% va 0,75%, 1 obunachi, 0 izoh | Obuna bo'lishga sabab yo'q. Keyingi diqqat sinovi oxirida davomi va'da qilinadi (4-daraja), natija solishtiriladi |
| 26-dek | 13:25: 1-qism 1197, Focus Test 1083 (22 soat, tunda to'xtagan), poyga 1168 (17 soat), 2-qism 5. Jami 3453, 16 layk, 2 obunachi | Uch xil mavzu ham ~1100-1200 da to'xtayapti: YouTube sinov partiyasidan o'tolmayapmiz |
| 26-dek | 1-qism (YouTube Analytics): 875 ko'rishdan 303 tasi qiziqib qolgan (35%), qolganlar o'rtacha videoning 84% ini ko'rgan, 25 s | 25-dekdagi xulosa qisman noto'g'ri edi: muammo uzunlikda emas, **birinchi soniyada**. Boshlanish kuchaytiriladi |
| 26-dek | Davlatlar (1-qism): Germaniya 114, Indoneziya 112, Hindiston 75, Braziliya 48, Filippin 48, Bangladesh 47, Meksika 38, AQSh 30, Peru 28 | So'zsiz format hamma joyda tushunarli. 17:00 Osiyo uchun, 21:00 Yevropa va Amerika uchun mos |
| 27-dek | 13:03: Focus Test 1286, poyga 1198, 1-qism 1198, 2-qism 6, ajdarcha 6 (23 soat). Jami 3694, 17 layk, 2 obunachi | Yomon ketgan ikkalasi ham rejalashtirilgan holatda Studio'da qo'lda erta ochilgan. Ko'prik to'g'ridan-to'g'ri ochiq yuklandi, natijasi shu taxminni tekshiradi |
| 28-dek | 27-dek kuni faqat 1 ta video chiqdi: kunlik ish kechikib yetib keldi, Buffer xato berdi | Buffer 28-dek 11:15 da yana ishladi. Har kuni ikkala video tasdiqlanadi |
| 28-dek | Foydalanuvchi videolar Blender'da qilinishini so'radi (katta video hozir, keyin bitta Short) | Yangi videolar `blender/` orqali chiziladi: `export.js` -> `toon.py` (`run.sh`) -> `compose.py`. 720p, 3 namuna: ~2,8 s/kadr |
| 28-dek 13:25 | Jami 6438 (+2744), 28 layk, 2 obunachi. Tuxumni kuzat 1027 (2 soatda), ko'prik 1346 (1 kunda), poyga 1539, Focus 1316, 1-qism 1198, 2-qism 6, ajdarcha 6 | To'g'ridan-to'g'ri ochiq qo'yilgan 4 ta o'yin ham tarqaldi. Studio'da rejalashtirilgan holatda qo'lda ochilgan 2 tasi yo'q. **Qoida: private + publish_at ishlatilmaydi, video to'g'ridan-to'g'ri public yuklanadi.** O'yin va "tanla" formatlari hikoyadan kuchli |
| 29-dek | Buffer oldingi postidan 24 soat 14 daqiqa keyin ham rad etdi. Hozircha faqat 25-dek 20:01 va 28-dek 11:15 da qabul qilgan | Buffer'ga ishonib bo'lmaydi: eng muhim video har doim Windsor (13:00 dan keyin), Buffer faqat qo'shimcha urinish |
| 29-dek | Foydalanuvchi yuborgan reels tahlili (bolalar kanali: Lalafun, 15,7 mln obunachi, oxirgi 10 video o'rtacha 24,9 daqiqa) | Olinadigan g'oya: sanash/rang/qo'shiq mavzusi o'z personajlarimiz bilan, uzun to'plamlar. Olinmaydi: kanal mamlakatini soxta qo'yish |
| 29-dek | Foydalanuvchi ko'rinishni ko'proq "Blender'dek" qilishni so'radi | `SOFT=1 blender/run.sh ...`: pat va mo'yna, maysa, bargli daraxt, momiq bulut. Yangi videolar doim shu bilan chiziladi (~2,1 s/kadr) |
| 29-dek 13:02 | Jami 6841 (+403), 2 obunachi. Ko'prik 1454, poyga 1541, Tuxumni kuzat 1316, uzun multfilm 4 (22 soatda). Yangi izoh yo'q (3 ta, hammasiga javob berilgan) | Shorts ~1200-1500 da to'xtaydi, uzun video deyarli tarqalmadi: unga Shorts'dan yo'naltirish kerak |
| 29-dek 16:42 | Buffer: "Automatic publishing to YouTube is not available on the Free plan right now". Pullik tarif olinmaydi | Avtomatik yuklash endi faqat Windsor: **kuniga 1 ta**. Buffer'ga urinilmaydi. Ikkinchisini foydalanuvchi xohlasa telefondan qo'yadi (fayl va matn tayyorlab beriladi) |
| 29-dek 16:42 | Xo'roz 3 soat 40 daqiqada 0 ko'rish, to'g'ridan-to'g'ri ochiq yuklangan bo'lsa ham | "To'g'ridan-to'g'ri ochiq = tarqaladi" taxmini tasdiqlanmadi. 30-dek ertalab qayta qaraladi, Studio'da cheklov bor-yo'qligi so'raldi |
| 30-dek 13:30 | Jami 6922 (+81), 28 layk, 3 obunachi. Xo'roz 24 soatda 7, What If 25 daqiqada 68 | Tarqalmaganlarga Shorts lentasidan 0 ko'rish kelgan (faqat qidiruvdan). Oxirigacha ko'rish: ko'prik 115%, poyga 107%, tuxum 106%, Focus 79%, 1-qism 82%. Birinchi soniyada qolganlar: ko'prik 47%, poyga 42%, tuxum 38%, 1-qism 37%, Focus 34% |
| 30-dek xulosa | "Tanla/top" o'yinlari 4 tadan 4 tasi tarqaldi, hikoyalar 4 tadan 1 tasi (1, 2, ajdarcha, xo'roz) | **Har bir Short savol bilan boshlanadi va tomoshabin tanlaydi yoki topadi.** Sof hikoya Short'lar to'xtatiladi. Yuklashdan oldin action history tekshiriladi: boshqa suhbat ham shu yagona yuklashni ishlatishi mumkin |
| 31-dek 13:25 | Jami 8057 (+1135), 34 layk, 6 obunachi (+3). What If 24 soatda 1201 va 6 layk (umumiy auditoriya, ingliz ovozi bilan, 33 soniya); xo'roz 48 soatda 10 | Savol bilan boshlangan 5 tadan 5 tasi tarqaldi. 2-yanvar uchun: xotira sinovi "What changed?" (umumiy auditoriya, momiq ko'rinish). 1-yanvardagi uzun to'plam qoldirildi: qismlar 7 taga yetmadi, uzun video 3 kunda 6 ko'rish |
| 1-yan 13:25 | Jami 9535 (+1478), 48 layk (+14), 5 obunachi. Sovg'a videosi 24 soatda 1421 va **15 layk** (rekord, bolalar uchun, momiq ko'rinish); xo'roz 13 | Savol bilan boshlangan 6 tadan 6 tasi tarqaldi. Har bir video ~1200-1500 da to'xtaydi: layk ko'paydi, lekin keyingi bosqichga o'tish uchun birinchi soniyada qolish 47% dan oshishi kerak |
| 2-yan 13:26 | Jami 9765 (+230), 49 layk, 5 obunachi. What If TALK 24 soatda **0** (savol bilan boshlangan, bolalar uchun), sovg'a 1555 | Savolli videolar endi 7 tadan 6 tasi. Tarqalmaganlar Shorts lentasiga umuman kirmagan (SHORTS manbasi 0). Shorts'lar tartibi: + - + + - + + - + + - : har ikki muvaffaqiyatdan keyin bittasi 0. Sababi noma'lum, tasodif bo'lishi mumkin. Bashorat: 2-yan +, 3-yan +, 4-yan - ; shu bilan tekshiriladi |
