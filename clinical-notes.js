// Structure-specific study expansion (anatomy, not diagnosis or treatment).
const parse=(s)=>Object.fromEntries(s.trim().split('\n').map(line=>{const [id,structure,clinical]=line.split('|');return [id,{structure,clinical}]}));
export const clinicalNotes=parse(`
adrenal-gland|Kapsülün altında zona glomerulosa, fasciculata ve reticularis; medullada kromafin hücreler bulunur.|Addison hastalığı korteks yetersizliğiyle; feokromositoma kromafin hücreleriyle ilişkilidir.
bronchi|Sağ ana bronş genellikle daha kısa, geniş ve dik; bronşlar segmental dallara ayrılır.|Yabancı cisim aspirasyonunda sağ ana bronşun seyri önemlidir.
duodenum|Dört bölümden oluşur; ikinci bölümde büyük duodenal papilla bulunur.|Duodenal ülser ve pankreas başıyla komşuluk klinik önem taşır.
epiglottis|Elastik kıkırdak ve mukoza; dil köküyle vallecula komşuluğu vardır.|Epiglottis şişmesi üst hava yolunu daraltabilir.
oesophagus|Servikal, torasik ve abdominal bölümleri; üst bölüm ağırlıklı çizgili, alt bölüm düz kas içerir.|Fizyolojik daralmalar, reflü ve özofagus varislerinin anlaşılmasında önemlidir.
parathyroid-glands|Ana hücreler PTH üretir; oksifil hücreler de görülür.|Tiroid cerrahisinde bezlerin korunması kalsiyum dengesi açısından önemlidir.
trachea|C biçimli hiyalin kıkırdak halkalar, arka trakealis kası ve siliyalı solunum epiteli içerir.|Karina ve boyundaki trakeanın komşu yapılara göre konumu klinik anatomi açısından önemlidir.
pharynx|Nazofarinks, orofarinks, laringofarinks; konstriktör kasları besini aşağı iter.|Yutma bozukluğunda farinks kasları ve kraniyal sinir ilişkisi önemlidir.
pineal-gland|Pinealositler melatonin salgılar; kalsifiye yapılar görülebilir.|Epitalamus bölgesindeki kitlesel lezyonlar komşu orta beyin yapılarını etkileyebilir.
pituitary-gland|Adenohipofiz bez dokusundan, nörohipofiz hipotalamik akson uçlarından oluşur; infundibulumla bağlantılıdır.|Hipofiz büyümesi optik kiazmaya bası yapabilir ve görme alanını etkileyebilir.
salivary-glands|Parotis seröz; submandibular ve sublingual bezlerin salgı özellikleri farklıdır. Kanallar ağız boşluğuna açılır.|Parotis içinde fasiyal sinirin dalları bulunur; cerrahi komşuluk önemlidir.
soft-palate|Tensor ve levator veli palatini dâhil kaslar ve mukoza içerir.|Damak kapanma kusuru nazal konuşmaya ve yutma güçlüğüne yol açabilir.
tongue|İntrinsik kaslar biçim, ekstrinsik kaslar konum değiştirir; papilla ve tat tomurcukları bulunur.|Hipoglossal sinir hasarı dil hareketlerini, diğer kraniyal sinirler tat ve duyuyu etkileyebilir.
ureter|Ürotelyum, düz kas ve adventisya; üreteropelvik ve üreterovezikal geçişler ile iliak damar ilişkisi önemlidir.|Üreter taşları fizyolojik daralma bölgelerine takılabilir.
urethra|Kadın üretrası kısa; erkek üretrası prostatik, membranöz ve spongioz bölümler içerir.|Pelvik travma ve prostat büyümesi üretra ile anatomik ilişki gösterir.
prostate|Periferik, santral ve transizyonel zonlar ile fibromüsküler stroma.|Benign prostat hiperplazisi çoğunlukla transizyonel zonla ilişkilidir.
testis|Tunica albuginea, seminifer tübüller, Sertoli ve Leydig hücreleri içerir.|Testis torsiyonu kan akışını bozabilir; spermatik kord anatomisi önemlidir.
vermiform-appendix|Çekuma bağlı kör tüp; submukozada lenfoid folliküller bulunabilir.|Değişken konumu apandisit bulgularının dağılımını etkileyebilir.
heart-valves|Mitral ve triküspit kapaklar korda tendinea ve papiller kaslarla bağlantılıdır. Aort ve pulmoner kapaklar semilunardır.|Darlık ileri akımı, yetersizlik kapanmayı etkiler.
frontal-lobe|Precentral girus primer motor korteksi; prefrontal alanlar yürütücü işlev devrelerini içerir.|Frontal lezyonlar motor işlev, davranış ve yürütücü işlevleri etkileyebilir.
parietal-lobe|Postcentral girus primer somatosensoriyel korteksi; posterior assosiasyon alanları duyusal bütünleşmeye katılır.|Parietal lezyonlar duyusal işlemleme veya mekânsal ihmal bulgularıyla ilişkili olabilir.
occipital-lobe|Kalkarin sulkus çevresinde primer görsel korteks bulunur.|Optik yollar veya görsel korteks hasarı görme alanında kayba neden olabilir.
temporal-lobe|Superior temporal girus işitsel korteksle; medial temporal bölüm hipokampusla ilişkilidir.|Temporal lob epilepsisi ve bellek bozuklukları bu bölgenin klinik önemini gösterir.
hippocampus|Dentat girus, CA alanları ve subiculum ile ilişkili hipokampal formasyon.|Medial temporal hasar yeni epizodik bellek oluşumunu etkileyebilir.
amygdala|Temporal lobda bazolateral, santral ve diğer çekirdeklerden oluşan kompleks.|Duygusal öğrenme ve otonom yanıtlarla ilişkili ağları incelemek önemlidir.
basal-ganglia|Kaudat, putamen ve globus pallidus temel yapılardır; subtalamik çekirdek ve substantia nigra devrelere katılır.|Parkinson hastalığı ve Huntington hastalığı farklı bazal gangliyon devreleri ile ilişkilidir.
thalamus|Diensefalonda çekirdek grupları, duyusal ve motor kortikal bağlantılar.|Talamik lezyonlarda duyusal ve bilinç düzeyi değişiklikleri görülebilir.
hypothalamus|Çeşitli çekirdekler hipofiz, otonom sinir sistemi ve limbik yapılarla bağlantılıdır.|Su dengesi, sıcaklık ve endokrin düzenleme bozukluklarıyla ilişkili olabilir.
pons|Ventral baziler bölüm ve dorsal tegmentum; orta serebellar pedinküllerle bağlantılıdır.|Beyin sapı lezyonlarında kraniyal sinir ve uzun trakt bulguları birlikte görülebilir.
medulla-oblongata|Piramidler, olivalar ve çeşitli kraniyal sinir çekirdekleri içerir.|Medulla yaşamsal refleksler ve otonom kontrol nedeniyle klinik açıdan önemlidir.
midbrain|Tektumda superior ve inferior kollikulus; tegmentum ve serebral pedinküller bulunur.|Lezyonlar göz hareketleri ve motor yolları etkileyebilir.
axillary-nerve|C5–C6 lifleri; quadrangular aralıktan posterior humeral sirkumfleks arterle geçer.|Cerrahi boyun kırığı veya omuz çıkığı siniri etkileyebilir.
median-nerve|Brakiyal pleksusun medial ve lateral kordlarından oluşur; ön kolda fleksör kaslarla, bilekte karpal tünelle ilişkilidir.|Karpal tünel sendromunda median sinir kompresyonu görülür.
ulnar-nerve|Medial kord kökenli; kubital tünel ve Guyon kanalı boyunca ilerler.|Kubital tünel ve Guyon kanalı kompresyonları el fonksiyonunu etkileyebilir.
radial-nerve|Posterior kord kökenli; humerus radial oluğundan geçtiği sırada derin brakiyal arterle komşudur.|Humerus diafiz kırıklarında radial sinir etkilenebilir.
femoral-nerve|Psoas major ve iliakus arasından geçer; inguinal bağ altında femoral arterin lateralindedir.|Motor etkilenme diz ekstansiyonu ve patellar refleksi değiştirebilir.
common-fibular-nerve|Fibula boynu yakınında yüzeyel seyreder; derin ve yüzeyel fibular dallara ayrılır.|Fibula boynu çevresinde sinir kompresyonu düşük ayakla ilişkilidir.
tibial-nerve|Popliteal fossadan arka kompartımana, medial malleol arkasındaki tarsal tünele ulaşır.|Tarsal tünel sendromunda ayak tabanı duyusu etkilenebilir.
obturator-nerve|Obturator kanalı geçer; anterior ve posterior dalları adduktor kaslar arasındadır.|Pelvik hasar kalça adduksiyonunda güçsüzlükle ilişkili olabilir.
vagus-nerve|Juguler foramenden çıkar, karotis kılıfında ilerler; rekürren larengeal ve visseral dallar verir.|Rekürren larengeal sinir hasarı ses değişikliğine neden olabilir.
facial-nerve|İç işitme yolu ve fasiyal kanal üzerinden stilomastoid foramenden çıkar; parotis içinde dallanır.|Periferik fasiyal paralizi mimik kaslarını etkiler.
trigeminal-nerve|Oftalmik, maksiller ve mandibular dallar; yalnız mandibular dal motor lifler de taşır.|Trigeminal nevralji yüz duyusunun bu sinirle ilişkisini gösterir.
oculomotor-nerve|Orta beyinden çıkar; kavernöz sinüs ve superior orbital fissür üzerinden göze ulaşır.|Sinir hasarı ptoz ve göz hareket bozukluğu ile ilişkili olabilir.
abducens-nerve|Pons-medulla birleşiminden çıkar, kavernöz sinüsten orbita lateral rektus kasına ulaşır.|Lezyon gözün dışa hareketini sınırlandırarak çift görmeye yol açabilir.
trochlear-nerve|Orta beynin dorsal yüzünden çıkan kraniyal sinirdir; superior oblik kasını innerve eder.|Superior oblik fonksiyon kaybı vertikal çift görmeyle ilişkili olabilir.
optic-nerve|Retinal gangliyon hücrelerinin aksonları optik diskte birleşir; optik kanaldan geçer.|Optik sinir ve kiazma lezyonları farklı görme alanı kayıplarına yol açabilir.
sciatic-nerve|L4–S3 kökenli tibial ve common fibular bileşen; genellikle piriformisin altından çıkar.|Gluteal ve posterior uyluk anatomisinde sinir seyri önemlidir.
carotid-arteries|Common karotis bifurkasyonu internal ve external karotise ayrılır; karotis sinüsü ve cismi yakınındadır.|Karotis aterosklerozu beyin kanlanmasıyla ilişkilidir.
coronary-arteries|Sol koroner arter çoğunlukla anterior interventriküler ve sirkumfleks dallara ayrılır; sağ koroner arter sağ atriyoventriküler olukta seyreder.|Koroner tıkanıklık iskemik miyokard hasarına yol açabilir.
femoral-artery|External iliak arterin inguinal ligament sonrası devamı; adductor kanalından sonra popliteal arter adını alır.|Femoral ve popliteal damar seyri alt ekstremite kanlanması açısından önemlidir.
popliteal-artery|Adductor hiatustan sonra popliteal fossada derin yerleşir, tibial dallara ayrılır.|Diz çevresi travmalarında bu damar komşuluğu önemlidir.
radial-artery|Brakiyal arterin terminal dallarından; distal ön kolda radius tarafında yüzeyel seyreder.|Radial nabız ve el damar arkları anatomik bağlantıyı gösterir.
hepatic-portal-vein|Genellikle superior mezenterik ve splenik venlerin birleşmesiyle oluşur; portal triad içinde seyreder.|Portal hipertansiyonda portal-sistemik bağlantı bölgeleri önem kazanır.
inferior-vena-cava|Common iliak venlerin birleşiminden oluşur; diyaframdaki kaval açıklıktan geçer.|Venöz obstrüksiyon alt vücuttaki dönüşü etkileyebilir.
superior-vena-cava|Sağ ve sol brakiyosefalik ven birleşiminden oluşur; azigos venini alır.|Mediastinal kitlelerde superior vena cava basıya uğrayabilir.
great-saphenous-vein|Medial malleol önünden, bacak ve uyluk medialinden femoral vene ulaşır.|Varis ve venöz kapak yetersizliği ile anatomik ilişki gösterir.
small-saphenous-vein|Lateral malleol arkasından baldır posterioruna, çoğunlukla popliteal vene ulaşır.|Yüzeyel venlerin seyri ve derin sisteme bağlantıları değişken olabilir.
scaphoid-bone|Proksimal ve distal karpal sıralar arasında köprü; kanlanmanın önemli bölümü distalden girer.|Kırıklarda proksimal parçanın kanlanması ve kaynaması önemlidir.
lunate-bone|Proksimal karpal sıranın merkezi; lunatın konkav distal yüzü kapitatla eklemleşir.|Kienböck hastalığı lunatın kanlanma bozukluğu ile ilişkilidir.
clavicle|Medial sternoklavikular ve lateral akromioklavikular eklemler; şaft yüzeyel yerleşimlidir.|Klavikula kırıkları sık olarak orta üçte bir bölgede görülür.
scapula|Glenoid kavite humerus başı ile; akromion klavikula ile eklemleşir.|Skapula hareketleri ve rotator manşet kasları omuz fonksiyonunda birlikte değerlendirilir.
radius|Proksimal baş, radial tüberozite, diafiz, distal radius ve stiloid çıkıntı.|Distal radius kırıkları el bileği fonksiyonunu etkileyebilir.
ulna|Olekranon, koronoid çıkıntı, troklear çentik ve distal stiloid çıkıntı.|Olekranon kırığı trisepsin ekstansör mekanizmasını etkileyebilir.
patella|Kuadriseps tendonunda üçgen sesamoid kemik; posterior eklem yüzü femur trokleasıyla temas eder.|Patella kırığı ve instabilitesi ekstansör mekanizmayla ilişkilidir.
fibula|Proksimal baş ve boyun, şaft ve lateral malleol; tibiofibular eklemlerle bağlantılı.|Fibula boynu civarında ortak fibular sinir yüzeyeldir.
calcaneus|Tüber, sustentaculum tali ve subtalar eklem yüzleri; Aşil tendonu arka tüberoziteye tutunur.|Yüksek enerjili topuk travmaları subtalar eklem yüzünü etkileyebilir.
talus|Baş, boyun, gövde ve troklea; tendon tutunması olmayan önemli yük aktarım kemiğidir.|Talus boyun kırığında kanlanma bozukluğu gelişebilir.
atlas|Anterior ve posterior ark, lateral kitleler; superior eklem yüzleri oksipital kondillerle eklemleşir.|Üst servikal travmada atlas-axis stabilitesi önemlidir.
axis|Dens ve güçlü vertebra gövdesi; transvers bağ densin arkasında atlasla ilişkilidir.|Odontoid kırığı atlantoaksiyal stabiliteyi etkileyebilir.
sternum|Manubrium, gövde ve ksifoid; sternal açı ikinci kaburga seviyesini belirlemeye yardımcı olur.|Sternal açı toraks yüzey anatomisinde önemli işarettir.
mandible|Gövde, ramus, kondiler ve koronoid çıkıntı; mandibular kanal inferior alveolar siniri taşır.|Diş ve mandibula girişimlerinde kanalın seyri önemlidir.
sphenoid-bone|Sella turcica, büyük ve küçük kanatlar, pterigoid çıkıntılar ve kafatası tabanı foraminaları içerir.|Hipofiz ve kavernöz sinüsün kemik komşuluğu önemlidir.
temporal-bone|Skuamöz, petröz, mastoid ve timpanik bölümler; iç işitme kanalı ve fasiyal kanal.|Temporal kemik travması işitme ve fasiyal siniri etkileyebilir.
deltoid|Klavikula, akromion ve skapular spinadan deltoid tüberoziteye; aksiller sinir innervasyonu.|Aksiller sinir etkilenirse omuz abduksiyonu zayıflayabilir.
supraspinatus|Supraspinöz fossadan humerus büyük tüberkülüne; supraskapular sinir.|Rotator manşet tendonlarının sık etkilenen bileşenlerindendir.
infraspinatus|İnfraspinöz fossadan büyük tüberküle; supraskapular sinir.|Dış rotasyon kuvvet kaybı rotator manşetle ilişkili olabilir.
subscapularis|Subskapular fossadan küçük tüberküle; subskapular sinirler.|İç rotasyon işlevi ve ön omuz stabilitesiyle ilişkilidir.
teres-minor|Skapula lateral kenarından büyük tüberküle; aksiller sinir.|Rotator manşet ve quadrangular aralık komşuluğu önemlidir.
triceps-brachii|Uzun baş infraglenoid tüberkülden, diğer başlar humerustan; olekranona tutunur, radial sinirle innerve edilir.|Dirsek ekstansör mekanizması ve radial sinir ilişkisi önemlidir.
brachialis|Distal humerus önünden ulna tuberositasına; ağırlıklı muskulokutanöz sinir.|Dirsek fleksiyonunun temel kaslarından biridir.
brachioradialis|Humerus lateral suprakondiler sırtından distal radiusa; radial sinir.|Dirsek fleksiyonu ve brakiyoradial refleks klinikte değerlendirilebilir.
pectoralis-major|Klavikula, sternum ve kaburga kıkırdaklarından humerusa; medial ve lateral pektoral sinirler.|Kas/tendon yaralanmaları adduksiyon ve iç rotasyonu etkileyebilir.
serratus-anterior|Üst kaburgalardan skapula medial kenarına; uzun torasik sinir.|Uzun torasik sinir hasarında kanat skapula görülebilir.
trapezius|Oksiput ve servikotorasik spinöz çıkıntılardan klavikula ve skapulaya; aksesuar sinir.|Aksesuar sinir hasarı omuz elevasyonu ve skapula kontrolünü etkileyebilir.
gluteus-maximus|Posterior ilium, sakrum ve koksiksten gluteal tüberozite/iliotibial traktusa; inferior gluteal sinir.|Kalça ekstansiyon gücü merdiven çıkma ve oturup kalkmada önemlidir.
gluteus-medius|İlium dış yüzünden büyük trokantere; superior gluteal sinir.|Zayıflığında tek bacak üzerinde pelvis stabilizasyonu bozulabilir.
gluteus-minimus|İlium dış yüzünden büyük trokanterin ön yüzüne; superior gluteal sinir.|Pelvik stabilizasyon ve kalça abduksiyonunda gluteus mediusla çalışır.
gastrocnemius|Femoral kondillerden iki baş ile çıkar, soleusla Aşil tendonu üzerinden kalkaneusa; tibial sinir.|Baldır kasları ve Aşil tendonu plantar fleksiyonda birlikte çalışır.
soleus|Tibia ve fibula arkasından kalkaneal tendona; tibial sinir.|Ayakta durma ve venöz pompa işlevinde önemlidir.
tibialis-anterior|Tibia lateral yüzünden medial kuneiform ve birinci metatarsa; derin fibular sinir.|Dorsifleksiyon kaybı yürüyüşü etkileyebilir.
tibialis-posterior|Tibia, fibula ve interosseöz membrandan ağırlıklı navikülere; tibial sinir.|Tendon işlev kaybı medial ayak arkının çökmesiyle ilişkili olabilir.
biceps-femoris|Uzun baş ischial tüberoziteden, kısa baş femurdan; fibula başına tutunur. Siyatik sinir dalları.|Hamstring yaralanmaları posterior uyluk hareketleri ile ilişkilidir.
rectus-femoris|Anterior inferior iliak spinadan patella ve tibial tüberoziteye uzanan kuadriseps mekanizması; femoral sinir.|Hem kalça hem dizi geçen iki eklemli kuadriseps bileşenidir.
sartorius|Anterior superior iliak spinadan pes anserinusa; femoral sinir.|Pes anserinus medial diz yapılarıyla komşudur.
adductor-longus|Pubisten femur linea asperasına; obturator sinir.|Kasık bölgesi yaralanmaları ve kalça adduksiyon kuvveti ile ilişkili olabilir.
diaphragm|Sternal, kostal ve lomber lifler merkezi tendona ulaşır; frenik sinir C3–C5.|Frenik sinir fonksiyonu diyafram hareketi için önemlidir.
`);
