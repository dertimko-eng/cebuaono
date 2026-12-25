// Dieser Worker verarbeitet ausschließlich die namentlich bekannten App-Dateien
// in seinem eigenen Bereich. Keine Anmeldung, Antworten, Kurscodes oder API-Aufrufe.
const folder=self.registration.scope;
const bundle={"id":"d247dcbb46dc1f52","head":"0b3724f9ca","files":["index.html","lehrkraft.html","nacht.js","nacht.css","nachtdienst.webmanifest","LIZENZEN.txt","medien/symbol-180.png","medien/symbol-192.png","medien/symbol-512.png","medien/abfahrt.webp","medien/ader.webp","medien/anruf.webp","medien/anton.woff2","medien/archiv.webp","medien/auslinie.webp","medien/azubi.webp","medien/backe.webp","medien/badlicht.webp","medien/balu.webp","medien/balufreude.webp","medien/bank.webp","medien/barlow.woff2","medien/beratung.webp","medien/blatt.webp","medien/bluete.webp","medien/bote.webp","medien/box.webp","medien/buch.webp","medien/bus.webp","medien/chefin.webp","medien/clip.webp","medien/eistee.webp","medien/ende.webp","medien/fenster.webp","medien/fenstersims.webp","medien/fingerhut.webp","medien/form.webp","medien/fundort.webp","medien/funkhaus.webp","medien/glaeser.webp","medien/glasflasche.webp","medien/haltestelle.webp","medien/heimtor.webp","medien/hilfe.webp","medien/hund.webp","medien/hundetelefon.webp","medien/husten.webp","medien/kakao.webp","medien/kalender.webp","medien/kapsel.webp","medien/kart.webp","medien/karte-ader.webp","medien/karte-bank.webp","medien/karte-bote.webp","medien/karte-buch.webp","medien/karte-eistee.webp","medien/karte-fingerhut.webp","medien/karte-form.webp","medien/karte-funkhaus.webp","medien/karte-husten.webp","medien/karte-kapsel.webp","medien/karte-kart.webp","medien/karte-menge.webp","medien/karte-milch.webp","medien/karte-nacht.webp","medien/karte-nerv.webp","medien/karte-notiz.webp","medien/karte-notruf.webp","medien/karte-orbit.webp","medien/karte-paket.webp","medien/karte-pfote.webp","medien/karte-regen.webp","medien/karte-reise.webp","medien/karte-reisetasche.webp","medien/karte-rennen.webp","medien/karte-schach.webp","medien/karte-schluessel.webp","medien/karte-schrank.webp","medien/karte-skater.webp","medien/karte-sondenstation.webp","medien/karte-tee.webp","medien/karte-turnier.webp","medien/karte-wegrutschen.webp","medien/karte-wespe.webp","medien/karte-zahn.webp","medien/karte-zielfoto.webp","medien/katze.webp","medien/kuehlung.webp","medien/kunde.webp","medien/labor.webp","medien/lichter.webp","medien/manrope.woff2","medien/menge.webp","medien/milch.webp","medien/modellzahn.webp","medien/mond.webp","medien/morgen.webp","medien/morgengold.webp","medien/nachbarhund.webp","medien/nacht.webp","medien/nerv.webp","medien/notiz.webp","medien/notruf.webp","medien/oma.webp","medien/opa.webp","medien/orbit.webp","medien/paar.webp","medien/paket.webp","medien/pfote.webp","medien/plex.woff2","medien/regen.webp","medien/reise.webp","medien/reisetasche.webp","medien/rennen.webp","medien/rettung.webp","medien/rettungsteam.webp","medien/rueckgabe.webp","medien/saeure.webp","medien/schach.webp","medien/schau.webp","medien/schluessel.webp","medien/schrank.webp","medien/selfie.webp","medien/sieg.webp","medien/skater.webp","medien/sommer.webp","medien/sondenstation.webp","medien/spur.webp","medien/stadt.webp","medien/stall.webp","medien/stich.webp","medien/tablett.webp","medien/tal.webp","medien/tee.webp","medien/telefon.webp","medien/theke.webp","medien/trainer.webp","medien/truhe.webp","medien/turnier.webp","medien/vater.webp","medien/wach.webp","medien/wegrutschen.webp","medien/werbung.webp","medien/wespe.webp","medien/zahn.webp","medien/zentrale.webp","medien/zielfoto.webp"],"hashes":{"index.html":"c03790736de7cfce72828e38d5917098c3e9a99c91639af18e529aa5be2e8e8a","lehrkraft.html":"f47994c0280c10a74edd856d53b78dd8e1d5c9e3d3eb79b301284b1d133f8447","nacht.js":"53c0602c2c4b3a5ab28821e4eed38a54faa5c6103792ea12a0dd61f605a6ce2c","nacht.css":"b72ebe530bfa050948d3c1e932f553956356830a8b3ff07999557aa10fd805b8","nachtdienst.webmanifest":"3f85e54533f0897e54ad35b435a027c48c9c89665aebae93fa0148168774c223","LIZENZEN.txt":"e3900d4bfd8f7767da45fed9630983e46ba0c715efcefc555dd373a2871cb312","medien/symbol-180.png":"73f8431ac74e6f0c09ed10685b28d0e072fe675f8b361f68808b3cd6acf541f5","medien/symbol-192.png":"00ae1706b2d0de791109ddfb61fbf172173a95bb9b972fd1c9f2f8989e664839","medien/symbol-512.png":"6cd2b447ddad0dcec01ee6543f17657cc8cdf9920f4e096891919597fcb5c42f","medien/abfahrt.webp":"7cf9437686094043f7b928eefcebfdf817e5470915a079e611f2c26d8f5bc76a","medien/ader.webp":"cccb0fe5e55e649fccf1ad15ad482c74bdd8d9b31aaf25d7c8682f9ade08bc27","medien/anruf.webp":"0b84535d535f00bd7590ec4c14abca30da47902c6cd44b1d9121f1c649656623","medien/anton.woff2":"d0fa07ff63dd60cbc0e2f58e29c802dca2a5ae0276c999f59c6111ab7bbaec3b","medien/archiv.webp":"d59564527ba4735221531d167f01849e4c2ddd9f37dcb24a5cbfedd5c2e81afd","medien/auslinie.webp":"af344925842ead44211f03ab73fc068791cb91de55e3b01c73739ce846e7e5ff","medien/azubi.webp":"c492883aeeffcc41d7af816044e925b2249a9ed72d5768510df64b8d972ec722","medien/backe.webp":"6c245dff1b51146294a839c88de302296d9ac1494c5d0d29e18a14c3cbecb000","medien/badlicht.webp":"be03ba525e4e78b7baf07827c153d04793507aedc4b26e701a6e0b3211ab9f8f","medien/balu.webp":"b6a5dff2c9ff3e2c2d15c665350754e42e3e44c5ffa47aa1ac31dfa48ec10365","medien/balufreude.webp":"9322eccb8ee3dbe99802a6cb330844ed9bf857c902260ceab7efa2d7c3743680","medien/bank.webp":"6779a899fe41513b1b7a3314cb8b22598edc22f611da2b64f6eba37ae613c74b","medien/barlow.woff2":"3787a5a419171630e6890cfa47c4da067474d005cd0ff8dc11ec090fdc3ee2b8","medien/beratung.webp":"b8761c37665b2c7efb84e8dd6177c5494426f8e4ec2005ca2804ba8af6077238","medien/blatt.webp":"74e17b05afd1ba599d56181265540e844ff88a16f9eb5c2e1941b38be2a76d89","medien/bluete.webp":"e3757556ecf419906f0f85f12b0f31cecb8514cddbb6c427b38d13a9fb050daf","medien/bote.webp":"b50a70f9cddef2efda227aa80bbac4990985d861775f8f2d94f1dfa40822ec62","medien/box.webp":"36b15a4d5de26a5642e1d82df8349c66883f7227d8270f3922851245d4fe595a","medien/buch.webp":"83ce02edf040ccac5699dda75f42e1b41f2ec55a1fb3e63ba54cdb75da3af571","medien/bus.webp":"a423adb45946f63b71c87de16a3aeaa9fcc89b9ac27a72b902528ea6f943d392","medien/chefin.webp":"98e7162cc6e930311b9498ee31ee6059e2163b6d51354efa51ab8c81aee812a9","medien/clip.webp":"6d284a698f797232a5ffc731df53fb13c786308d2fda5bccf0f506979ce31354","medien/eistee.webp":"41db703cf5403c75250b295b0278cb97769d18035fe33b1cd2f3c51e6d0da144","medien/ende.webp":"78c2d1bfefb4f852529ebef3237fa21cb3e06912857943cb6fabb08a004f4e40","medien/fenster.webp":"f01eddb55ee5206842455a90c78b36f92c63748cd31b1ef9fc2dd8dbb80ca713","medien/fenstersims.webp":"8840b3df6bc73b7b1cce4fa8fafad1247f617f77c3afd62309921efa623d1c6b","medien/fingerhut.webp":"542b5d5b05d194e013d153b13b7fb126cf3390a8290f795da2ae2bf8e60e6778","medien/form.webp":"2cd4d98951734f6be50769e65dc1073597c5e9d20d985e16b80d05ef4b14b827","medien/fundort.webp":"81a9d7b423998085646370dfe4041ac6fcff129cf19a0357935ff8ecadf7f80c","medien/funkhaus.webp":"97648df107c5a0e34d1aad148fb564c4645f8876121eb2248624bdd1617c68d8","medien/glaeser.webp":"f89ba256e440ffe9ccb9a8baa286aaaa3c848ce6825ac05fbc7c42e9712fbdae","medien/glasflasche.webp":"c7e6de1de7776477f2b65204d6d945f530a3eb3bc1f19094cd81d63542642e57","medien/haltestelle.webp":"d9a55bd2cf4e0fb13800b065936d4b391f8a3ad42fddc2a1fa93fcb339681345","medien/heimtor.webp":"b2295d2e61eac722a9a788897b6299ed31806cef41c8c56e223c4f2092737fc6","medien/hilfe.webp":"6de8f4438833332e950d1993a6f10234159602c5a3d021a4dbb0ab749da83c50","medien/hund.webp":"9cd0ada64111be8a42e0c3427d82291a3fdac4f468e0d434b6d1420c69a31526","medien/hundetelefon.webp":"e62d60f57c0da0c53ee60756830d832497184e5616334841cb094b101ed08cbf","medien/husten.webp":"b7aa2c1bd5a6cf63e158b4562601bd4d3bb2d2e976fc93846a927161e22611f6","medien/kakao.webp":"163696dba21139a248fcc295b19f5d223891068bbd9f787d9570b8e6007bd53d","medien/kalender.webp":"6591c6c231bbe9dcb5d366683db026d852b7c6ed063970c7877bf04a90092705","medien/kapsel.webp":"287f5b8c1b7f1871eb1a4f31c2b16d1801a38fcb39f65f3ec8218e7e5fa0399a","medien/kart.webp":"a419824bc49486de0e301af2f50abe8a2cdcb96c7d3c802523e0740fe8acc3ff","medien/karte-ader.webp":"7fecc18a795ef8a3a9661efbb8d4e725f198b302e3e5edd197e2e30209ce5fa9","medien/karte-bank.webp":"ba3ecf8c7e51fe033420e4545544675e296220cfbe2d43a11a4584d792cf439e","medien/karte-bote.webp":"83aaa8f86f2f70f78e3386d399ebf324239d1159d1cf8c0f0936886d701f6b3c","medien/karte-buch.webp":"4fa1fb28866e6a4f1c6de8faefc9d22a9c7e075a3e82ff76d86f74189f51be6d","medien/karte-eistee.webp":"9f242239c005633d69a825bfba78d95d20a43b6b84028ff99aeb102babbfa715","medien/karte-fingerhut.webp":"122d620233eb89524f6de14cedf0baf7608e54a9e60930d83d88ba30a93c6bbc","medien/karte-form.webp":"36e26e922ab7dfbac9a07c0d29e56a49bdf0b3eee1319266df7462161fecddb3","medien/karte-funkhaus.webp":"14a1a38c91a30c0c1030b539781e797ba69d47f6dadd3c60f376fa54d618ad1d","medien/karte-husten.webp":"017a0c993a922702f02f01147c31c3a4c76e7c9a30eee2f68f4d965fc796679b","medien/karte-kapsel.webp":"b34ed58a6e2c7421fe497b11ed859086d78f74f40e27df088dcb1a92cee00aff","medien/karte-kart.webp":"99213a07da61d2412ddef98f4c430ac5bc0afe2830d4d313335f713d2bf932bc","medien/karte-menge.webp":"1ccb5c9b6ca17ec01bbaef9f322c7434ac277fddf6816afd48515c31a5d93b9d","medien/karte-milch.webp":"216b980408441bb2efc8f979555a715559d649ec1a9c579ffd2d445cabd6c540","medien/karte-nacht.webp":"71e840a3ff073fee86bb188422f4ecf35438c4b451b8badecca40ecabe7a12f3","medien/karte-nerv.webp":"9600e73f08bb1ae849aeb4481ddc496377769f8cbe1cd3a4f74a73d9d09876e1","medien/karte-notiz.webp":"ac632063c9526ec5d7f43216103d92489a83d91c3f403289f6f23c3f5ebbf42a","medien/karte-notruf.webp":"74cef84fa67f8625871d941232e53008b8eb342a7f72e0ca7e0992f0a64fd4c0","medien/karte-orbit.webp":"ea086424cad45c0ea141d138c116167a5c1265e587184ae814b652b8479edae0","medien/karte-paket.webp":"339f27681b4ae7f6240e6e467652d9fae6d5e3a9c9fd34b7644255296a3eb628","medien/karte-pfote.webp":"22f7df82d03aa008c2b3a7d5815047c449a0fb0ad3f53cf4dd922eb1013b7cca","medien/karte-regen.webp":"3555a374d4c9a696cc5c01ba7a4151c4dbb5599c5c54a35f0ce27d246f6870f5","medien/karte-reise.webp":"2d108a80839cce4acb1c02794926ce0a4c112b1aa791e7c5584beb6eba949d5e","medien/karte-reisetasche.webp":"67992b2544612798d12f7e3822b400f466075be8dacf8bd21c6c803beb67c13d","medien/karte-rennen.webp":"2498c39182ae2d92bd59053ce1f594fa70ad7f982057cc82180e2cfcb8eda2de","medien/karte-schach.webp":"4a7017fe1ac0ceacf5d9f483d1b16d2d24a8092fb23a988a4b7b3d96dfc94e1c","medien/karte-schluessel.webp":"4267fce14eb2b5c42bf22ee9131c43e293b982572d07debd70ce44d22f9ec4d6","medien/karte-schrank.webp":"446ce1040fd12feffcea1ec4e499005b32d42fb5d67f6f505f37c354acb87158","medien/karte-skater.webp":"3faed8190006063ccaa416e4638ff064b2c3d69a2584455772640ba576af2882","medien/karte-sondenstation.webp":"9ecc41aadf8542c58d88283d84f359c8e5da1a8ee50d074e5020374e122f2a7e","medien/karte-tee.webp":"09d3bbe501ecc18be8c02c1028756c15f00e69484fa45993169c1181a06766a9","medien/karte-turnier.webp":"80f20fa761c42afc35158db0f113d67afab2d189155e3b13c497f504d2cb3111","medien/karte-wegrutschen.webp":"245e3250d6db5d6b5793832b5aa5abb66f3ad982de155d29c2cc1fc9a4a2eb51","medien/karte-wespe.webp":"62601fa9acb424e1ce5300c09f63674e68f17194c576fe67ac3e8da7bedc4c46","medien/karte-zahn.webp":"6b38fcc21e78775ae459a1f79433b12fb7c2c6ca9c523473e51a36fcb7efd9a7","medien/karte-zielfoto.webp":"96a3e9707ef523a4060fc0c3b6ff2e81b778931bd322235cec61be777e2a0de9","medien/katze.webp":"b383c07a8fcb3a3f3539620f4243f248567003166aa43fa8f2f24ffe251937a8","medien/kuehlung.webp":"4da514c70e1ba3ffae562bc9391a678a1332639851c1ffa906e858c4b19d0140","medien/kunde.webp":"6fe1bd7d04bd43103af808d03dd24207a67893d79ba1bb933ebd8bf29204c6ed","medien/labor.webp":"355cb54cc3a91fa79b649c487c1a87afec34d9e9884a6c2cf3bf9379da4893ef","medien/lichter.webp":"a54b31a4c1f4f593bfaf633d38f1c6617b677d8796a05434790de34e4e46d790","medien/manrope.woff2":"8c2def024c1bf31aacf3624ae3c4d701269b4ec3dc765c04830839f0d36b2d9e","medien/menge.webp":"fbbf9d29372cdc688035b87defcc5ccf9e10656ceb699f76dc0a7b3be1f214bb","medien/milch.webp":"4569aed6b71cf652ce44e64b1ba55207b422d9abaef974a8bc73157c544bdf15","medien/modellzahn.webp":"68a6c88689440c9e55cff56692d1146c37304b249d63a93607b89f2a14da2c6b","medien/mond.webp":"7096d32bd13cb4d1d0829844c63ac4d6919b327ff3d06bc02a6b4fb00fa98daa","medien/morgen.webp":"ab0da4f590782befe0fdb57befc3c3f12a5cd811b00f92ed83f251bab0fb2752","medien/morgengold.webp":"0c2e7a30830f4ad56e80df373d1de3d2de217a6a45fecaecd95f4b999bc1e744","medien/nachbarhund.webp":"dd46b8b2df63094147c7294085860119777456791c91972a36fe3f95b861fe5d","medien/nacht.webp":"a7e3d8118aba9a3ecbd529d98e07fc646081bf0c50b31fb7099fdc615f940ecd","medien/nerv.webp":"50a4edb9ef7b89f9ebc2b1c064af63600691b0fb75fc227eb22637278931ea38","medien/notiz.webp":"70e67aeb9b2d4a81dffd891783dc3846e07dcbd7a510b36c409cec7812e95be3","medien/notruf.webp":"a355f7c16ca746e0ebd584cf322db498b56b91675862bb6ab850cfde5d2daffd","medien/oma.webp":"6942fbb6c1864876f5c48ae9b5cf32325ebdcc4eda42b44ff2c5a361574e4b80","medien/opa.webp":"cae0eb6a6d8a1c9e2117883c8e6649ae22eaf94d287460c27cd5e737d0a6484b","medien/orbit.webp":"8dfca2a810289cd7ce00a3e744ee4ff84d27cb6b9982cf13b4adbd86a6cc2716","medien/paar.webp":"752782aa6433afb34f0fc5a1bbbd5b969517a8bcf1552356f2f80104d57ce2dc","medien/paket.webp":"4c40aa225e1da48eaa8ba209da78ea488acb190616b5b2d4eba208faeba65833","medien/pfote.webp":"642d5bb86c0264e22e7a6e0558c61f4e323dd51354f4eb237169631ed98628b6","medien/plex.woff2":"6e618344335cc436ffd25deba4f4cb5a60ca6c3a4832e67f236ca43922f74eea","medien/regen.webp":"508a2e51738f00d031b28a152ae9bb9b9563104962e81cc369e468573fae5b32","medien/reise.webp":"31235db93e4e58c55c99caad4cd6860585d7a4b560abd5d42071770a832468b8","medien/reisetasche.webp":"f686a762e5d80d0ca81445fc2df9526e04a8fe649a5b13863dbc5ec9bf08ff62","medien/rennen.webp":"11e795d03191c72562ce4a5f3f0e982698b36fc3e7081b391fc19e0fa447cd6a","medien/rettung.webp":"ee502afebd4bfd519fc86009027408da4f3f1f8eb2bb6cbab10afc090fbca40d","medien/rettungsteam.webp":"c71101d0a7b751440ab7ce569ea400982d0bfcfbb384f4d6711e9e691461c9bc","medien/rueckgabe.webp":"2fdbb121cb959694c22cfbf8cc866c10a6dc48a02a7facb750daf68c5641a018","medien/saeure.webp":"c1891cf1047a108e2d99d352aa6518a9ae0d5e5b58e48c471e4e5639cd67942b","medien/schach.webp":"55f3a4c4efa68117556b9e19be3a454b7082a2a1ec748f1f89dc70a38b833aab","medien/schau.webp":"6ace7fb494449a64fe0d247444862f3c58d0efee904d6d66d7e48c5153e28e52","medien/schluessel.webp":"ab552a99d6819a431214ae85e53f19cdf79ced702274bcb2a6ef6e00290f0b7e","medien/schrank.webp":"bf419f0f00e8cd95359bf312a9c70c9894290569eae8b481c245005656f71f58","medien/selfie.webp":"a3621be7c7f0ff259aa2587065147e044695a5e62a7d7a115b33e73219f45126","medien/sieg.webp":"deb4df7b661d96ffcc47bf4d90d1a77f0427d162f9987fcb46ec657f2b234116","medien/skater.webp":"980d57c86c95b6207a2a9e43f187d7beef7540d4810218185185260017487add","medien/sommer.webp":"415ce8fdd5b0e7e56bbec79ce0eb0f9f3f45fd8f59e403899e77b7763de44921","medien/sondenstation.webp":"615e299581a4f4d7299982065debbc2d799c7cba26f06109f38da1a5840950a9","medien/spur.webp":"28d84b1e5ecfbef532f0350db9e24fe6174aa3a83e68033eddc7ce50c9152018","medien/stadt.webp":"7d427a5cce2bd8c8a7529d35bc4ca0c27441d1011fe51e8dcb2ad3d9b32d421b","medien/stall.webp":"1df57f466f740923d86f75f2c50fdfdd1ae995815a5a314f7d9e614f9bf1741a","medien/stich.webp":"c5f10de910ad7bc909ef43c45b10b0bb5fee905ada639d0a26ec143e992e3e82","medien/tablett.webp":"8d0752b9c16ff32ae105993a0f1fe2238a4f6ae577b0ca061860d1f2fd2bd279","medien/tal.webp":"265b8f305596905719f044db8f6701845068224b4f4813517257088ba6d9bce9","medien/tee.webp":"d07cb3ac225377b8091bcbe673a1f144e1d60e4ebe079e7a41686665119e4356","medien/telefon.webp":"a9b6029bcd3b5dece9e2221c65fbb397d6d8ae7a65661fd973f0031b53bc5e8d","medien/theke.webp":"7956c8f42f0af3d00d952371d3984856e0e997ecd62d482f1c270b0d947487a8","medien/trainer.webp":"c50897d5803d067492a7be9384a7d7eb62f07a5e2970e1dc16f4fb135d809758","medien/truhe.webp":"0cd6fc12030ec65a8a807411880199f401300d414d86a08b02c738a076b8242f","medien/turnier.webp":"b0af5fec5c36c111e542eb96ba50831de96c90e3b87502590ebe8f3aa1f592d9","medien/vater.webp":"6c67ab00f2b596edcb4d54a35f490b6c1006e36b8a05da1d05559f92edb0a7dd","medien/wach.webp":"e3417e805ac2fa38771b5274fa130414c592688c5ccce2e1de28bd369cb93e0e","medien/wegrutschen.webp":"0bcf6a093eef5f6877d19adf8dabc91fd3c79eeebb26fd5182fb28b2c5c2d02d","medien/werbung.webp":"2c95e944b14ca3e6ea6e79700fdb36b9c02dfe20fc786f334bb14084a2594dde","medien/wespe.webp":"ca1b1340ae8b21104ba34df05ab63b5a6d001369c22e2268bb96a6daeb580fbe","medien/zahn.webp":"7ed2896b21a7393af2d6a4cc7190af01393aebab838d95abe6436565a22a326e","medien/zentrale.webp":"256080ff428295d591992a8f0b4f4d9e21550e45040be8fc567f612f93fddddf","medien/zielfoto.webp":"4696ef14ebe962a44cbe455c4dd1e6033d4fb34bfd2df9e654fec71d6cdc9d9b"}};
const prefix='nd-pwa.'+new URL(folder).pathname+'@';
const version=prefix+bundle.id;
const resources=new Map(bundle.files.map(path=>[new URL(path,folder).pathname,path]));
const resolve=path=>new URL(path,folder).href;
const entry=path=>path==='nacht.js'||path==='nacht.css'?path+'?v='+bundle.head:path;
const flag=resolve('.nd-alle-bilder');
const previous=name=>name!==version&&name.startsWith(prefix)&&/^[a-f0-9]{16}$/.test(name.slice(prefix.length));
async function matches(path,response){
 if(!response?.ok||response.redirected||response.type!=='basic')return false;
 const bytes=await response.clone().arrayBuffer();
 const data=await crypto.subtle.digest('SHA-256',bytes);
 const sum=Array.from(new Uint8Array(data),b=>b.toString(16).padStart(2,'0')).join('');
 return bundle.hashes[path]===sum;
}
// Kurze Netzfehler beim gemeinsamen Laden im Kurs abfangen. Ein geplanter
// Ausfall mit längerer Wartezeit wird nicht durch weitere Anfragen verlängert.
const transient=new Set([408,429,500,502,503,504]);
async function load(url,required){
 for(let attempt=0;;attempt++){
  let pause=320*3**attempt+Math.random()*190;
  try{
   const response=await fetch(url,{cache:'no-cache',credentials:'omit'});
   if(!transient.has(response.status)||attempt>=2)return response;
   const after=response.headers.get('Retry-After');
   if(after){
    const ms=/^\d+$/.test(after)?Number(after)*1000:Date.parse(after)-Date.now();
    if(ms>4000)return response;
    if(ms>pause)pause=ms+Math.random()*90;
   }
  }catch(e){
   if(!required||attempt>=2||self.navigator.onLine===false)throw e;
  }
  await new Promise(resolve=>setTimeout(resolve,pause));
 }
}
async function retrieve(path,required=true){
 const url=resolve(entry(path));
 const store=await caches.open(version);
 const saved=await store.match(url);
 if(saved)return saved;
 const result=await load(url,required);
 if(await matches(path,result)){
  try{await store.put(url,result.clone())}catch(e){if(required)throw e}
 }else if(required)throw Error('Eine Spieldatei fehlt oder passt noch nicht zur Version.');
 return result;
}
async function group(files,notify,visit=retrieve){
 const pool=files.slice();let complete=0;
 const pull=async()=>{
  while(pool.length){
   const path=pool.shift();
   if(path){await visit(path);complete++;notify?.(complete,files.length)}
  }
 };
 await Promise.all(Array.from({length:3},pull));
}
const basic=bundle.files.filter(s=>!s.endsWith('.webp')||s==='medien/regen.webp');
async function prepare(){
 const keys=(await caches.keys()).filter(previous);
 const older=await Promise.all(keys.reverse().map(k=>caches.open(k)));
 const next=await caches.open(version);
 const keepAll=(await Promise.all(older.map(c=>c.match(flag)))).some(Boolean);
 // Übernahme vorhandener Dateien nur bei passender Prüfsumme. Bei einer
 // unterbrochenen Installation bleibt der bisherige Stand erreichbar.
 const take=async path=>{
  const url=resolve(entry(path));
  if(await next.match(url))return;
  for(const old of older){
   const res=await old.match(url);
   if(res&&await matches(path,res)){
    await next.put(url,res);return;
   }
  }
  if(keepAll||basic.includes(path))await retrieve(path);
 };
 await group(older.length?bundle.files:basic,null,take);
 if(keepAll)await next.put(flag,new Response('1'));
}
self.addEventListener('install',e=>e.waitUntil(prepare()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const names=await caches.keys();
 await Promise.all(names.filter(previous).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const request=e.request;
 if(request.method!=='GET'||request.headers.has('range'))return;
 const u=new URL(request.url);
 if(!u.href.startsWith(folder)||u.origin!==self.location.origin)return;
 const path=resources.get(u.pathname)||(u.pathname===new URL(folder).pathname?'index.html':null);
 if(!path)return;
 if((path==='nacht.js'||path==='nacht.css')&&u.searchParams.get('v')!==bundle.head)return;
 e.respondWith(retrieve(path,false));
});
let job=null;
self.addEventListener('message',e=>{
 const port=e.ports?.[0],source=e.source;
 if(!port||!source?.url?.startsWith(folder)||!['status','download'].includes(e.data))return;
 const feedback=data=>{try{port.postMessage(data)}catch{}};
 e.waitUntil((async()=>{
  try{
   if(e.data==='download'){
    if(!job)job=group(bundle.files,(ok,total)=>{if(ok%5===0)feedback({ok,total,pending:true})}).then(async()=>(await caches.open(version)).put(flag,new Response('1'))).finally(()=>{job=null});
    await job;
   }
   const roots=await (await caches.open(version)).keys();
   const saved=new Set(roots.map(r=>r.url));
   const ok=bundle.files.filter(path=>saved.has(resolve(entry(path)))).length;
   feedback({ok,total:bundle.files.length,rev:bundle.id,pending:false});
  }catch{feedback({error:true})}
 })());
});
