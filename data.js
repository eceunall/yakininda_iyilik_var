// Yakınında İyilik Var - Gönüllülük Kuruluşları Veri Tabanı
const locationsData = [
  {
    id: 1,
    name: "Bandırma Belediyesi Geçici Hayvan Barınağı",
    category: "animal",
    categoryLabel: "Hayvan Barınağı 🐾",
    lat: 40.3551,
    lng: 27.9352,
    address: "Edincik Yolu Üzeri, 3. Km, Bandırma / Balıkesir",
    phone: "0 (266) 711 11 11",
    email: "barinak@bandirma.bel.tr",
    description: "Sokak hayvanlarının rehabilitasyon, tedavi, aşılama ve sahiplendirme işlemlerinin yapıldığı resmi belediye barınağıdır. Haftalık ziyaretçilere açıktır.",
    transport: "Bandırma Merkez Meydanı'ndan kalkan Edincik Minibüsleri ile doğrudan ulaşım sağlayabilirsiniz. Şoföre barınak durağında ineceğinizi belirtin.",
    needs: [
      {
        item: "Kuru Köpek Maması (15 Kg)",
        urgency: "high",
        procurement: "Barınağın 200m batısında yer alan <b>Lider Pet Shop</b>'tan veya Liman caddesindeki pet shoplardan satın alabilirsiniz."
      },
      {
        item: "Konserve Yaş Kedi Maması",
        urgency: "medium",
        procurement: "Bandırma Çarşı merkezindeki <b>Pet Shop Dostum</b>'dan indirimli olarak temin edilebilir."
      },
      {
        item: "Gazete Kağıdı (Barınak Altlığı)",
        urgency: "medium",
        procurement: "Bandırma Cumhuriyet Meydanı'ndaki <b>Gazete Bayi Ahmet</b>'ten satılmayan veya eski tarihli gazeteleri ücretsiz rica edebilirsiniz."
      },
      {
        item: "Pamuk ve Sargı Bezi (Medikal)",
        urgency: "high",
        procurement: "Bandırma Devlet Hastanesi karşısındaki <b>Şifa Eczanesi</b>'nden uygun fiyata satın alabilirsiniz."
      }
    ],
    volunteering: [
      "Hafta sonu köpek gezdirme etkinlikleri",
      "Kulübelerin boyanması ve temizliği",
      "Sahiplendirme ilanlarının sosyal medyada paylaşılması"
    ],
    emoji: "🐶"
  },
  {
    id: 2,
    name: "Bandırma Engelsiz Yaşam Bakım Rehabilitasyon ve Aile Danışma Merkezi",
    category: "elderly",
    categoryLabel: "Huzurevi & Rehabilitasyon 👵👴",
    lat: 40.3458,
    lng: 27.9715,
    address: "Paşakonak Mahallesi, 1047. Sokak No: 4, Bandırma / Balıkesir",
    phone: "0 (266) 718 20 30",
    email: "bandirma.engelsizyasim@aile.gov.tr",
    description: "Bakıma muhtaç yaşlılarımız ve engelli bireylerimiz için konaklama, fizyoterapi ve sosyal etkinlik imkanları sunarak hayat kalitelerini yükseltmeyi amaçlayan kamu kuruluşudur.",
    transport: "Cumhuriyet Meydanı'ndan hareket eden 2 numaralı Paşakonak belediye otobüsü binanın tam önünden geçmektedir.",
    needs: [
      {
        item: "Yetişkin Hasta Bezi (L/XL Beden)",
        urgency: "high",
        procurement: "Merkezin 150 metre güneyinde yer alan <b>Liman Eczanesi</b>'nden temin edebilirsiniz."
      },
      {
        item: "Akrilik Boya ve Resim Defteri",
        urgency: "medium",
        procurement: "Sanat terapisi saatleri için Bandırma Çarşı içindeki <b>Kırtasiye Dünyası</b>'ndan satın alabilirsiniz."
      },
      {
        item: "Tekerlekli Sandalye Yedek Tekerleği",
        urgency: "low",
        procurement: "Liman Caddesi üzerinde bulunan <b>Ege Medikal</b> mağazasından temin edilebilir."
      }
    ],
    volunteering: [
      "Yaşlılarımızla sohbet, kitap okuma ve satranç turnuvaları",
      "Haftalık müzik ve el sanatları atölyelerine destek",
      "Bahçe düzenleme ve çiçek dikim faaliyetleri"
    ],
    emoji: "❤️"
  },
  {
    id: 3,
    name: "Bandırma Sevgi Evleri Çocuk Yuvası",
    category: "child",
    categoryLabel: "Sevgi Evleri & Çocuk Yuvası 👶👧",
    lat: 40.3345,
    lng: 27.9680,
    address: "Hürriyet Mahallesi, Şehit Şener Köksal Caddesi No: 12, Bandırma / Balıkesir",
    phone: "0 (266) 721 40 50",
    email: "bandirma.sevgievleri@aile.gov.tr",
    description: "Aile ve Sosyal Hizmetler Bakanlığı'na bağlı, devlet koruması altındaki çocukların aile sıcaklığında yetişmesi için tasarlanmış apartman daireleri ve müstakil evlerden oluşan sitedir.",
    transport: "10-A numaralı toplu taşıma aracıyla Hürriyet Mahallesi güzergahından ulaşılabilir. Sevgi Evleri durağında inilmelidir.",
    needs: [
      {
        item: "Çocuk Spor Ayakkabısı (32-36 Numara)",
        urgency: "high",
        procurement: "Kurumun 350m ilerisindeki <b>Liman AVM FLO Mağazası</b>'ndan alıp doğrudan teslim edebilirsiniz."
      },
      {
        item: "Eğitici Zeka Oyunları (Tabu, Mangala, Satranç)",
        urgency: "medium",
        procurement: "Liman AVM'deki <b>Toyzz Shop</b> veya <b>D&R</b> mağazasından temin edilebilir."
      },
      {
        item: "Hikaye ve Boyama Kitapları (7-12 Yaş)",
        urgency: "medium",
        procurement: "Bandırma Çarşı caddesinde yer alan <b>NT Kitabevi</b>'nden çocuk seviyelerine uygun temin edilebilir."
      }
    ],
    volunteering: [
      "Çocukların okul ödevlerine yardımcı etüt gönüllülüğü",
      "Hafta sonları drama, resim veya kodlama eğitimi desteği",
      "Spor aktiviteleri ve dış mekan gezilerinde refakatçilik"
    ],
    emoji: "🧸"
  },
  {
    id: 4,
    name: "Bandırma Hayvanları Koruma Derneği (BANHAYDER)",
    category: "animal",
    categoryLabel: "Hayvan Barınağı 🐾",
    lat: 40.3540,
    lng: 27.9785,
    address: "Dere Mahallesi, Ordu Caddesi No: 44, Bandırma / Balıkesir",
    phone: "0 (532) 123 45 67",
    email: "iletisim@banhayder.org.tr",
    description: "Gönüllü hayvanseverler tarafından kurulan dernek, sokaktaki sahipsiz canlıların beslenmesi, yaralı olanların özel klinik tedavileri ve kulübe yapımları için bağış toplar ve saha faaliyeti yürütür.",
    transport: "Bandırma Çarşısı'ndan Dere Mahallesi'ne giden dolmuşlar veya yürüyerek 10 dakikalık bir yürüyüşle kolayca ulaşılabilir.",
    needs: [
      {
        item: "Yaralı Hayvanlar İçin Antiseptik Sprey",
        urgency: "high",
        procurement: "Ordu Caddesi girişinde bulunan <b>Merkez Eczanesi</b>'nden satın alabilirsiniz."
      },
      {
        item: "Ahşap Kulübe Yapımı İçin OSB Plaka ve Çivi",
        urgency: "high",
        procurement: "Bandırma Sanayi Sitesi girişindeki <b>Yıldız Kerestecilik</b>'ten temin edilerek dernek deposuna yollanabilir."
      },
      {
        item: "Kedi Kumu (Bentonit ince taneli)",
        urgency: "medium",
        procurement: "Dernek binasının 100m ilerisindeki <b>Pati Dostu Petshop</b>'tan indirimli olarak satın alıp elden teslim edebilirsiniz."
      }
    ],
    volunteering: [
      "Besleme odaklarına mama dağıtım turlarına katılım",
      "Kış ayları öncesi kulübe yapım atölyelerine katılım",
      "Klinik tedavisi biten hayvanların geçici yuvalara taşınması"
    ],
    emoji: "🐈"
  },
  {
    id: 5,
    name: "Türk Kızılay Bandırma Şubesi ve Aşevi",
    category: "general",
    categoryLabel: "Sosyal Yardım & Aşevi 🤝",
    lat: 40.3512,
    lng: 27.9695,
    address: "Haydar Çavuş Mahallesi, Terziler Caddesi No: 18, Bandırma / Balıkesir",
    phone: "0 (266) 715 00 20",
    email: "bandirma@kizilay.org.tr",
    description: "Bandırma genelinde her gün yüzlerce yaşlı, yalnız ve dar gelirli aileye sıcak yemek ulaştıran, afet hazırlığı ve sosyal yardımlar organize eden köklü bir kurumdur.",
    transport: "Eski Belediye binasının arkasında, çarşı içerisinde düz ayak yürüyüş mesafesindedir.",
    needs: [
      {
        item: "Pilavlık Pirinç (5 Kg Paket)",
        urgency: "high",
        procurement: "Aşevi binasının hemen yanındaki <b>Tarım Kredi Kooperatif Marketi</b>'nden satın alıp doğrudan bağışlayabilirsiniz."
      },
      {
        item: "Ayçiçek Yağı (5 Litre)",
        urgency: "high",
        procurement: "Aşevine çıkan sokaktaki zincir marketlerden (<b>BİM Market</b>) temin edebilirsiniz."
      },
      {
        item: "Tek Kullanımlık Plastik Tabot/Kase",
        urgency: "medium",
        procurement: "Bandırma Kapalı Çarşı esnaflarından olan <b>Ömür Ambalaj</b>'dan uygun fiyatla toptan temin edilebilir."
      }
    ],
    volunteering: [
      "Sabah erken saatlerde aşevinde yemek hazırlığına yardım",
      "Sefer taslarının mahallelerdeki yaşlılara dağıtımı (Araçlı gönüllü)",
      "Kan bağışı çadırlarında bilgilendirme broşürü dağıtımı"
    ],
    emoji: "🍲"
  },
  {
    id: 6,
    name: "Bandırma Onyedi Eylül Üniversitesi Kızılay Topluluğu",
    category: "general",
    categoryLabel: "Sosyal Yardım & Aşevi 🤝",
    lat: 40.3242,
    lng: 27.9734,
    address: "BANÜ Sağlık Kültür ve Spor Daire Başkanlığı Topluluk Odaları, Merkez Kampüs, Bandırma",
    phone: "0 (266) 717 01 17 (Dahili: 2900)",
    email: "kizilaytoplulugu@bandirma.edu.tr",
    description: "Üniversite bünyesindeki öğrencilerin sosyal sorumluluk bilincini artırmak amacıyla kurulan topluluk, kampüs içi kan bağışı, köy okulu ziyaretleri ve çevre temizlik projeleri yürütmektedir.",
    transport: "Kampüs içi ring seferleri ya da kent merkezinden kalkan Liman AVM-Kampüs hattı belediye otobüsleri ile doğrudan ulaşım.",
    needs: [
      {
        item: "Kampanya Afişleri ve Kan Bağışı Broşürü",
        urgency: "medium",
        procurement: "Kampüs içerisindeki <b>Öğrenci Kopyalama ve Dijital Baskı Merkezi</b>'nden topluluk adına bastırabilirsiniz."
      },
      {
        item: "Koli Bandı ve Paketleme Malzemesi",
        urgency: "high",
        procurement: "Köy okullarına gönderilecek kitap kolilerini kapatmak için kampüs karşısındaki <b>Üniversite Kırtasiye</b>'den satın alabilirsiniz."
      },
      {
        item: "Boş Karton Koli Kutuları",
        urgency: "medium",
        procurement: "Kampüs içi <b>Merkez Kantin ve Kafeterya</b> işletmelerine danışarak depolarındaki atık kolileri ücretsiz temin edebilirsiniz."
      }
    ],
    volunteering: [
      "Kampüste düzenlenen kan ve kök hücre bağış günlerinde görev alma",
      "Köy okullarına yardım kolisi paketleme ve tasnif çalışmaları",
      "Kampüs ve çevresi 'Sıfır Atık' temizlik yürüyüşlerine katılım"
    ],
    emoji: "🎓"
  },
  {
    id: 7,
    name: "Bandırma Belediyesi Hayır Çarşısı",
    category: "general",
    categoryLabel: "Sosyal Yardım & Aşevi 🤝",
    lat: 40.3535,
    lng: 27.9710,
    address: "Günaydın Mahallesi, Eski Hal Binası Altı No: 5, Bandırma / Balıkesir",
    phone: "0 (266) 711 11 11 (Dahili: 1420)",
    email: "sosyalhizmetler@bandirma.bel.tr",
    description: "Hayırseverlerin getirdiği ikinci el veya sıfır kıyafetlerin, ayakkabıların ve ev eşyalarının temizlenip düzenlenerek yoksul ailelere ücretsiz sunulduğu belediye dayanışma merkezidir.",
    transport: "Bandırma Çarşı merkezindeki Garanti Bankası arkasında yer almaktadır, tüm dolmuş duraklarına yürüyerek 3 dakika uzaklıktadır.",
    needs: [
      {
        item: "Kışlık Mont, Kaban ve Bot (Sıfır veya Temiz Ütülü)",
        urgency: "high",
        procurement: "Hayır çarşısına 150m uzaktaki <b>LC Waikiki Bandırma Çarşı Şubesi</b>'nden satın alıp götürebilirsiniz."
      },
      {
        item: "Öğrenci Okul Sırt Çantası",
        urgency: "medium",
        procurement: "Çarşı içerisindeki <b>Metin Kırtasiye</b>'den satın alınarak doğrudan teslim edilebilir."
      },
      {
        item: "Kuru Bakliyat (Nohut, Kuru Fasulye, Mercimek)",
        urgency: "medium",
        procurement: "Çarşı girişindeki <b>Şok Market</b> veya <b>A101</b>'den satın alıp bağış sepetine bırakabilirsiniz."
      }
    ],
    volunteering: [
      "Gelen kıyafetlerin yaş grupları ve bedenlerine göre ayrıştırılması",
      "Kıyafetlerin ütülenmesi, askılara asılması ve reyon düzeni",
      "İhtiyaç sahibi ailelere eşya taşınmasında destek olunması"
    ],
    emoji: "🧥"
  },
  {
    id: 8,
    name: "Bandırma Kanserle Mücadele ve Sağlıklı Yaşam Derneği",
    category: "general",
    categoryLabel: "Sosyal Yardım & Aşevi 🤝",
    lat: 40.3501,
    lng: 27.9745,
    address: "Hacıyusuf Mahallesi, İnönü Caddesi No: 78, Bandırma / Balıkesir",
    phone: "0 (266) 713 33 44",
    email: "iletisim@bandirmakanserledernegi.org",
    description: "Kemoterapi gören hastalara peruk, bere, tıbbi maske desteği sağlayan; hasta yakınlarına ise konaklama, ulaşım ve psikolojik danışmanlık konularında yardımcı olan sivil inisiyatiftir.",
    transport: "Bandırma İDO Feribot İskelesi'ne giden cadde üzerinde yer alır. Ulaşımı oldukça kolaydır.",
    needs: [
      {
        item: "Steril Tıbbi Maske ve El Dezenfektanı",
        urgency: "high",
        procurement: "Dernek binasının 80m ilerisinde yer alan <b>Sağlık Eczanesi</b>'nden toptan veya perakende satın alabilirsiniz."
      },
      {
        item: "Hastalar İçin Renkli Bere ve Pamuklu Eşarp",
        urgency: "medium",
        procurement: "Kemoterapi gören hastaların kullanımı için çarşı caddesindeki <b>Defacto</b> veya <b>Koton</b> mağazalarından dikişsiz ve pamuklu modeller seçilebilir."
      },
      {
        item: "Hasta Yakınları Moral Hediye Paketleri (Kupa, Bitki Çayı)",
        urgency: "low",
        procurement: "Liman AVM içindeki <b>English Home</b> veya <b>Gratis</b> mağazasından hazır hediye setleri şeklinde oluşturulabilir."
      }
    ],
    volunteering: [
      "Dernek merkezinde gerçekleştirilen seminer ve farkındalık günlerinde stant görevlisi olma",
      "Kemoterapi gören hastalara moral ziyaretleri organizasyonuna katılım",
      "Sağlıklı yaşam broşürlerinin kent genelinde dağıtılması"
    ],
    emoji: "🎗️"
  },
  {
    id: 9,
    name: "Bandırma Otizm Derneği",
    category: "child",
    categoryLabel: "Sevgi Evleri & Çocuk Yuvası 👶👧",
    lat: 40.3421,
    lng: 27.9625,
    address: "Sunullah Mahallesi, Dere Yolu Sokak No: 15, Bandırma / Balıkesir",
    phone: "0 (544) 987 65 43",
    email: "info@bandirmaotizm.org.tr",
    description: "Otizmli çocukların özel eğitim imkanlarına erişimini kolaylaştırmak, ailelerine psikososyal destek sunmak ve toplumsal farkındalık oluşturmak amacıyla faaliyet gösteren dernektir.",
    transport: "1 numaralı Sunullah dolmuş hattı derneğin bulunduğu sokağın başından geçmektedir.",
    needs: [
      {
        item: "Duyusal Terapi Topu (Pilates Topu)",
        urgency: "high",
        procurement: "Derneğe 300m kuzeydeki <b>Decathlon Liman AVM</b> şubesinden satın alarak çocukların motor beceri salonuna bağışlayabilirsiniz."
      },
      {
        item: "Ahşap Bloklar ve Lego Setleri",
        urgency: "high",
        procurement: "Liman AVM içerisindeki <b>Toyzz Shop</b> oyuncakçısından eğitici ve büyük parçalı modeller satın alınabilir."
      },
      {
        item: "Renkli Karton, Keçe ve Oyun Hamuru Setleri",
        urgency: "medium",
        procurement: "Eski belediye binasının arkasında yer alan <b>Sanat Kırtasiye</b>'den zengin atölye malzemeleri temin edilebilir."
      }
    ],
    volunteering: [
      "Otizmli çocuklarla el işi, boyama ve oyun saatleri gönüllülüğü",
      "Dünya Otizm Farkındalık Günü (2 Nisan) yürüyüşü hazırlık komitesi",
      "Ailelere yönelik düzenlenen psikolojik seminerlerde çocuk bakımı desteği"
    ],
    emoji: "🧩"
  },
  {
    id: 10,
    name: "Bandırma Arama Kurtarma Derneği (BANDAK)",
    category: "general",
    categoryLabel: "Sosyal Yardım & Aşevi 🤝",
    lat: 40.3570,
    lng: 27.9640,
    address: "Yeni Mahalle, Erdek Yolu Caddesi No: 120 (Afet Koordinasyon Binası), Bandırma / Balıkesir",
    phone: "0 (266) 714 55 66",
    email: "iletisim@bandak.org.tr",
    description: "Doğal afetlerde arama-kurtarma, ilk yardım ve çadır kurulum hizmetleri sunan, Bandırma ve çevresindeki doğa olaylarında kaybolan kişileri arama faaliyetlerine katılan tamamen gönüllü ekiptir.",
    transport: "Erdek yolu üzerinde yer alan koordinasyon merkezine Bandırma-Erdek otobüsleri ile kolayca erişilebilir.",
    needs: [
      {
        item: "Profesyonel İlkyardım Çantası İçeriği",
        urgency: "high",
        procurement: "Merkez binanın 120m güneyinde yer alan <b>Kızılay Medikal</b>'den eksiksiz set olarak temin edilebilir."
      },
      {
        item: "Yüksek Lümenli LED Kafa Feneri (Şarj Edilebilir)",
        urgency: "medium",
        procurement: "Sanayi sitesi girişinde bulunan <b>Tekzen Yapı Market</b>'ten veya hırdavatçılardan satın alınabilir."
      },
      {
        item: "Korumalı Deri Çalışma Eldiveni",
        urgency: "medium",
        procurement: "Merkez istasyona 100m gerideki <b>Özdemir Hırdavat</b> mağazasından şantiye tipi dayanıklı modeller seçilebilir."
      }
    ],
    volunteering: [
      "Temel arama kurtarma, ilkyardım ve çadır kurma eğitimlerine katılarak aktif ekibe dahil olma",
      "Okullarda afet bilincini artırma stantlarına destek verme",
      "Doğa yürüyüşlerinde telsiz haberleşmesi ve yön bulma egzersizlerine katılım"
    ],
    emoji: "🧗"
  }
];
