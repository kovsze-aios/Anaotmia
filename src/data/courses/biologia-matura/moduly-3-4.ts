import type { SportNotesLesson, SportNotesModule } from "@/types/courses";

function makeBioLesson(
  input: Omit<SportNotesLesson, "contentHtml" | "duration"> & {
    estimatedMinutes: number;
    coreExplanation: string[];
  },
): SportNotesLesson {
  return {
    ...input,
    duration: `${input.estimatedMinutes} min`,
    contentHtml: input.coreExplanation.map((p) => `<p>${p}</p>`).join(""),
    audioUrl: `/audio/courses/course-matura-biologia-pr/${input.id}.mp3`,
  };
}

export const BIO_MODULY_3_4: SportNotesModule[] = [
  {
    id: "bio-mod-3",
    title: "Moduł 3: Metabolizm: Enzymy, Oddychanie i Fotosynteza",
    isFreePreview: false,
    lessons: [
      makeBioLesson({
        id: "bio-m3-l1",
        title:
          "Enzymy: energia aktywacji, stała Km, czynniki fizykochemiczne oraz inhibicja kompetycyjna i niekompetycyjna",
        estimatedMinutes: 14,
        examWeightLabel: "Pewniak CKE • 3–5 pkt z enzymologii",
        isFreePreview: false,
        figureId: "fig-chem-profil-energetyczny",
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-54-regulacja-aktywnosci-enzymow-krzywa-michaelisa-menten",
        relatedChapter: {
          label: "Regulacja aktywności enzymów (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-54-regulacja-aktywnosci-enzymow-krzywa-michaelisa-menten",
        },
        summary:
          "Mechanizm obniżania energii aktywacji przez kompleks ES, interpretacja Vmax i stałej Michaelisa Km oraz odróżnianie inhibitora kompetycyjnego od niekompetycyjnego.",
        coreExplanation: [
          "<strong>Enzymy</strong> są biokatalizatorami przyspieszającymi osiąganie stanu równowagi reakcji przez obniżenie jej <strong>energii aktywacji (E<sub>a</sub>)</strong> (stabilizacja stanu przejściowego w kompleksie enzym-substrat ES), bez zmiany entalpii swobodnej ΔG ani zużywania się enzymu. Wysoka swoistość substratowa wynika z przestrzennego i elektrostatycznego dopasowania centrum aktywnego (model indukowanego dopasowania Koshlanda).",
          "Szybkość reakcji enzymatycznej rośnie wraz ze stężeniem substratu do momentu pełnego wysycenia wszystkich cząsteczek enzymu (<strong>V<sub>max</sub></strong>). Miarą powinowactwa enzymu do substratu jest stała <strong>K<sub>m</sub></strong> (stężenie substratu przy 1/2 V<sub>max</sub>): im mniejsze K<sub>m</sub>, tym większe powinowactwo enzymu do substratu. Wpływ pH i temperatury ma przebieg dzwonowy — poza optimum spadek aktywności wynika ze zmiany jonizacji grup centrum aktywnego (pH) lub denaturacji termicznej powyżej ok. 45–50 °C (z wyjątkiem enzymów bakterii termofilnych, np. polimerazy Taq).",
          "<strong>Inhibitor kompetycyjny</strong> przypomina przestrzennie substrat i konkuruje z nim odwracalnie o centrum aktywne: podnosi pozorną wartość K<sub>m</sub> (spada powinowactwo), ale nie zmienia V<sub>max</sub>, ponieważ duży nadmiar substratu wypiera inhibitor. <strong>Inhibitor niekompetycyjny</strong> wiąże się poza centrum aktywnym (allosterycznie), deformując jego kształt — obniża V<sub>max</sub> i nie można go wyprzeć nadmiarem substratu.",
        ],
        keyTakeaways: [
          "Enzym obniża energię aktywacji (E<sub>a</sub>), lecz nigdy nie zmienia kierunkowości ani bilansu energetycznego (ΔG) reakcji.",
          "Nadmiar substratu znosi efekt inhibitora kompetycyjnego (V<sub>max</sub> stałe), ale nie znosi inhibicji niekompetycyjnej (V<sub>max</sub> maleje).",
          "W regulacji szlaków metabolicznych produkt końcowy często hamuje allosterycznie pierwszy enzym szlaku (sprzężenie zwrotne ujemne).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Enzymy przyspieszają reakcję, dostarczając cząsteczkom substratów dodatkowej energii cieplnej, co podnosi energię aktywacji.",
            correctAnswer:
              "Enzym tworzy kompleks przejściowy ES przebiegający alternatywną ścieżką o niższej energii aktywacji (E<sub>a</sub>), dzięki czemu większa frakcja cząsteczek substratu pokonuje barierę energetyczną w temperaturze fizjologicznej.",
            examinerReason:
              "Odwrócenie wpływu katalizatora na barierę aktywacji lub błędne przypisanie mu dostarczania energii cieplnej.",
          },
          {
            wrongAnswer:
              "Przy spadku temperatury z 37 °C do 2 °C wszystkie enzymy ssaków ulegają denaturacji i po ogrzaniu nie odzyskają aktywności.",
            correctAnswer:
              "Niska temperatura (2 °C) jedynie spowalnia ruchy cieplne cząsteczek i częstość zderzeń E + S (odwracalne obniżenie aktywności), natomiast nie niszczy struktury III-rzędowej enzymu; po ogrzaniu do 37 °C enzym wraca do pracy.",
            examinerReason:
              "Mylenie odwracalnego zahamowania kinetycznego w niskiej temperaturze z nieodwracalną denaturacją w wysokiej temperaturze.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m3-l1-tf",
            type: "tf",
            statement:
              "Enzym o stałej Michaelisa Km równej 0,2 mmol/dm³ wykazuje większe powinowactwo do substratu niż izoenzym o wartości Km równej 4,5 mmol/dm³.",
            isTrue: true,
            explanation:
              "Prawda — niższa wartość Km oznacza, że enzym osiąga połowę szybkości maksymalnej już przy znacznie niższym stężeniu substratu, czyli wiąże substrat silniej.",
          },
          {
            id: "bio-m3-l1-mcq",
            type: "mcq",
            question:
              "W zatruciu metanolem dehydrogenaza alkoholowa przekształca metanol w toksyczny formaldehyd i kwas mrówkowy. Podanie pacjentowi etanolu jako leku hamuje ten proces. Jaki typ inhibicji zachodzi w tej terapii?",
            options: [
              "Inhibicja niekompetycyjna, ponieważ etanol denaturuje dehydrogenazę alkoholową.",
              "Inhibicja kompetycyjna, ponieważ etanol konkuruje z metanolem o centrum aktywne tego samego enzymu.",
              "Sprzężenie zwrotne dodatnie z udziałem kwasu mrówkowego.",
              "Nieodwracalne zablokowanie syntazy ATP w mitochondrium.",
            ],
            correctIndex: 1,
            explanation:
              "Etanol i metanol mają zbliżoną budowę, więc wysokie stężenie etanolu wypiera metanol z centrum aktywnego dehydrogenazy alkoholowej (zadanie CKE 2016).",
          },
          {
            id: "bio-m3-l1-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Pepsyna (proteaza soku żołądkowego o optimum pH około 2,0) po przejściu z treścią pokarmową do dwunastnicy (pH około 8,0) traci zdolność hydrolizowania białek. Wyjaśnij przyczynę molekularną tego zjawiska.",
            modelAnswer:
              "Zmiana pH z 2,0 na 8,0 zmienia stopień dysocjacji grup funkcyjnych łańcuchów bocznych aminokwasów, co zrywa wiązania jonowe i wodorowe stabilizujące konformację pepsyny (denaturacja) oraz zmienia ładunek centrum aktywnego, uniemożliwiając wiązanie substratu białkowego.",
            rubricChecklist: [
              "powiązano zmianę pH ze zmianą ładunku/jonizacji grup bocznych aminokwasów lub rozerwaniem wiązań stabilizujących strukturę III-rzędową",
              "wskazano zmianę kształtu centrum aktywnego (lub denaturację enzymu)",
              "wykazano utratę zdolności wiązania substratu / tworzenia kompleksu enzym-substrat",
            ],
          },
        ],
        audioSummaryScript:
          "Enzym nigdy nie zmienia bilansu energetycznego reakcji ani końcowej ilości produktu, lecz obniża energię aktywacji, przyspieszając dojście do równowagi. Niska temperatura tylko spowalnia enzym odwracalnie, natomiast wysoka temperatura i skrajne pH prowadzą do denaturacji oraz zmiany kształtu centrum aktywnego. Rozróżniaj oba główne typy inhibitorów na wykresach: inhibitor kompetycyjny ma kształt zbliżony do substratu, blokuje centrum aktywne i można go wyprzeć dużym stężeniem substratu, więc prędkość maksymalna nie spada; inhibitor niekompetycyjny wiąże się allosterycznie i trwale obniża maksymalną szybkość reakcji.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2016 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2016-maj-f2015",
            taskHint:
              "Zad. 3: konkurencja etanolu z metanolem o centrum aktywne enzymu",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2024 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2024-maj-f2023",
            taskHint:
              "Zad. 3: aktywność enzymatyczna lucyferazy i znaczenie ATP",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m3-l2",
        title:
          "Oddychanie tlenowe: glikoliza, reakcja pomostowa, cykl Krebsa i łańcuch oddechowy (lokalizacje i bilans ATP)",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 3–6 pkt w każdym arkuszu bioenergetyki",
        isFreePreview: false,
        figureId: "fig-bio-lancuch-oddechowy",
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-65-oddychanie-komorkowe-oddychanie-tlenowe",
        relatedChapter: {
          label: "Oddychanie komórkowe — oddychanie tlenowe (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-65-oddychanie-komorkowe-oddychanie-tlenowe",
        },
        summary:
          "Dokładna topografia 4 etapów oddychania tlenowego u eukariontów, rola przenośników NADH i FADH₂ oraz chemiosmotyczny mechanizm syntezy ATP na grzebieniach mitochondrialnych.",
        coreExplanation: [
          "W zadaniach CKE kluczowa jest precyzyjna lokalizacja komórkowa etapów z 1 cząsteczki glukozy: <strong>1. Glikoliza</strong> (<em>cytozol</em>) rozkłada glukozę (6C) na 2 cząsteczki <strong>pirogronianu</strong> (3C), dając zysk netto <strong>2 ATP</strong> (fosforylacja substratowa) oraz <strong>2 NADH + H⁺</strong>. Etap ten zachodzi bez udziału tlenu.",
          "<strong>2. Reakcja pomostowa</strong> i <strong>3. Cykl Krebsa</strong> przebiegają w <em>macierzy mitochondrium</em> (u prokariontów w cytozolu). Pirogronian ulega oksydacyjnej dekarboksylacji do <strong>acetylo-CoA</strong> (+ CO₂ + NADH), a w cyklu Krebsa każda reszta acetylowa daje 2 CO₂, 3 NADH, 1 FADH₂ oraz 1 GTP/ATP (fosforylacja substratowa). Cykl Krebsa nie zużywa bezpośrednio O₂, lecz bez tlenu zatrzymuje się z powodu braku utlenionych przenośników NAD⁺ i FAD.",
          "<strong>4. Łańcuch oddechowy i fosforylacja oksydacyjna</strong> zachodzą w <em>wewnętrznej błonie mitochondrium (grzebieniach)</em>. Elektrony z NADH (wchodzące przez kompleks I) i FADH₂ (kompleks II) wędrują przez przenośniki do ostatecznego akceptora — <strong>O₂</strong> (redukowanego do H₂O). Kompleksy I, III i IV pompują protony H⁺ z macierzy do <strong>przestrzeni międzybłonowej</strong>, tworząc gradient elektrochemiczny napędzający <strong>syntazę ATP</strong> (~28–32 ATP netto łącznie z glukozy).",
        ],
        keyTakeaways: [
          "Tlen pełni w łańcuchu oddechowym rolę ostatecznego akceptora elektronów — bez niego stają łańcuch, cykl Krebsa i reakcja pomostowa.",
          "Z 1 cząsteczki NADH powstaje więcej ATP (~2,5) niż z 1 FADH₂ (~1,5), ponieważ FADH₂ omija kompleks I będący pompą protonową.",
          "Zatrucie rozprzęgaczami (np. dinitrofenol lub białko termogenina UCP1 w brunatnej tkance tłuszczowej) przepuszcza H⁺ przez błonę z pominięciem syntazy ATP — energia rozprasza się jako ciepło.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Łańcuch oddechowy zachodzi w macierzy mitochondrium, a syntaza ATP znajduje się w błonie zewnętrznej mitochondrium.",
            correctAnswer:
              "Kompleksy łańcucha oddechowego oraz syntaza ATP są wbudowane w wewnętrzną błonę mitochondrium (grzebienie mitochondrialne), co umożliwia budowanie gradientu H⁺ w przestrzeni międzybłonowej.",
            examinerReason:
              "Zewnętrzna błona mitochondrium zawiera kanały porynowe i jest swobodnie przepuszczalna dla małych jonów — gradient protonowy może powstać wyłącznie na szczelnej błonie wewnętrznej.",
          },
          {
            wrongAnswer:
              "W cyklu Krebsa tlen cząsteczkowy O₂ przyłącza się do atomów węgla, tworząc uwalniany dwutlenek węgla CO₂.",
            correctAnswer:
              "Cząsteczkowy O₂ nie bierze bezpośredniego udziału w reakcjach cyklu Krebsa — jest zużywany wyłącznie w końcowym etapie łańcucha oddechowego (przy kompleksie IV), tworząc wodę metaboliczną H₂O.",
            examinerReason:
              "Mylenie pochodzenia atomów tlenu w wydychanym CO₂ (pochodzących ze szkieletów organicznych i wody cyklu Krebsa) z redukcją O₂ do H₂O.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m3-l2-tf",
            type: "tf",
            statement:
              "Białka rozprzęgające (np. termogenina w brunatnej tkance tłuszczowej noworodków i zwierząt hibernujących) zwiększają zużycie tlenu i tempo spalania substratów przy jednoczesnym spadku wydajności syntezy ATP na mol zużytego tlenu.",
            isTrue: true,
            explanation:
              "Prawda — utworzenie kanału powrotnego dla protonów H⁺ zmniejsza gradient napędzający syntazę ATP, więc energia elektronów zamienia się w ciepło, a komórka przyspiesza łańcuch oddechowy, aby nadrobić deficyt ATP.",
          },
          {
            id: "bio-m3-l2-mcq",
            type: "mcq",
            question:
              "W którym przedziale komórki eukariotycznej podczas intensywnego oddychania tlenowego panuje najniższe pH (najwyższe stężenie jonów H⁺)?",
            options: [
              "W macierzy (matriks) mitochondrium.",
              "W przestrzeni międzybłonowej mitochondrium (między błoną zewnętrzną a wewnętrzną).",
              "W świetle gładkiej siateczki śródplazmatycznej.",
              "W cytozolu otaczającym zewnętrzną błonę mitochondrium.",
            ],
            correctIndex: 1,
            explanation:
              "Kompleksy I, III i IV pompują protony z macierzy do przestrzeni międzybłonowej, zakwaszając ją względem zasadowej macierzy.",
          },
          {
            id: "bio-m3-l2-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Mimo że tlen cząsteczkowy nie jest bezpośrednim substratem cyklu Krebsa, w warunkach beztlenowych cykl ten ulega szybkiemu zatrzymaniu. Wyjaśnij przyczynę tego zjawiska.",
            modelAnswer:
              "Brak tlenu zatrzymuje transport elektronów w łańcuchu oddechowym, przez co zredukowane przenośniki NADH i FADH₂ nie mogą zostać utlenione z powrotem do NAD⁺ i FAD. Wyczerpanie puli utlenionych koenzymów NAD⁺ i FAD w macierzy mitochondrium blokuje reakcje utleniania zachodzące w cyklu Krebsa.",
            rubricChecklist: [
              "wskazano zatrzymanie łańcucha oddechowego z powodu braku tlenu jako akceptora elektronów",
              "powiązano to z zahamowaniem reoksydacji NADH i FADH₂ do NAD⁺ i FAD",
              "wskazano, że brak utlenionych koenzymów NAD⁺/FAD uniemożliwia przebieg reakcji cyklu Krebsa",
            ],
          },
        ],
        audioSummaryScript:
          "Oddychanie tlenowe rozpisuj zawsze według dokładnych przedziałów komórkowych. Glikoliza zachodzi w cytozolu bez udziału tlenu i z jednej glukozy daje dwa pirogroniany, dwa ATP oraz dwa NADH. Reakcja pomostowa i cykl Krebsa odbywają się w macierzy mitochondrium, wytwarzając dwutlenek węgla oraz zredukowane przenośniki NADH i FADH dwa. Łańcuch oddechowy leży w wewnętrznej błonie mitochondrium: przenosi elektrony na tlen, tworząc wodę i pompując protony do przestrzeni międzybłonowej. Powrotny strumień protonów przez syntazę ATP do macierzy generuje główną pulę około trzydziestu cząsteczek ATP.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2023 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2023-maj-f2023",
            taskHint:
              "Zad. 1: lokalizacja etapów oddychania tlenowego i transport pirogronianu",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2016 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2016-maj-f2015",
            taskHint:
              "Zad. 2: budowa i funkcja gradientu protonowego przy syntazie ATP",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m3-l3",
        title:
          "Fermentacje (mlekowa i alkoholowa) oraz oddychanie beztlenowe — porównanie z oddychaniem tlenowym",
        estimatedMinutes: 12,
        examWeightLabel: "Pewniak CKE • 2–4 pkt z przemian energetycznych",
        isFreePreview: false,
        figureId: "fig-bio-cykl-krebsa",
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-70-procesy-beztlenowego-uzyskiwania-energii-fermentacja",
        relatedChapter: {
          label: "Procesy beztlenowego uzyskiwania energii (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-70-procesy-beztlenowego-uzyskiwania-energii-fermentacja",
        },
        summary:
          "Metaboliczny sens redukcji pirogronianu w fermentacji (odtworzenie puli NAD⁺ dla glikolizy), porównanie fermentacji mlekowej i alkoholowej oraz oddychanie beztlenowe bakterii.",
        coreExplanation: [
          "Gdy w komórce brakuje tlenu (lub brakuje mitochondriów, np. w dojrzałych erytrocytach ssaków), łańcuch oddechowy staje i nie odtwarza utlenionego koenzymu <strong>NAD⁺</strong> z NADH. Aby podtrzymać choćby niskowydajną produkcję ATP w glikolizie (<strong>2 ATP z 1 glukozy</strong> poprzez fosforylację substratową), w <strong>cytozolu</strong> zachodzi <strong>fermentacja</strong>.",
          "Kluczowa zasada CKE: sam etap przekształcenia pirogronianu po glikolizie <strong>nie wytwarza żadnej cząsteczki ATP</strong> — jego wyłączną funkcją jest <strong>utlenienie NADH + H⁺ do NAD⁺</strong> przez przeniesienie elektronów na organiczny akceptor (pirogronian w fermentacji mlekowej mięśni i bakterii mlekowych, albo aldehyd octowy po dekarboksylacji pirogronianu w fermentacji alkoholowej drożdży).",
          "W kluczu CKE należy odróżniać <strong>fermentację</strong> (brak łańcucha oddechowego, organiczny akceptor końcowy elektronów, zysk wyłącznie 2 ATP z glikolizy) od <strong>oddychania beztlenowego</strong> właściwego wybranym bakteriom (np. denitryfikacyjnym), które posiadają błonowy łańcuch transportu elektronów z nieorganicznym akceptorem innym niż O₂ (np. NO₃⁻, SO₄²⁻).",
        ],
        keyTakeaways: [
          "Całe ATP w fermentacji (2 cząsteczki netto na 1 glukozę) powstaje wyłącznie na etapie glikolizy, a nie podczas redukcji pirogronianu do mleczanu czy etanolu.",
          "Fermentacja mlekowa zachodzi bez wydzielania CO₂ (mleczan ma 3 atomy węgla), natomiast alkoholowa uwalnia 2 CO₂ na 1 cząsteczkę glukozy (etanol ma 2 atomy węgla).",
          "W organizmie człowieka mleczan powstały w pracujących mięśniach trafia krwią do wątroby, gdzie w cyklu Corich ulega glukoneogenezie z powrotem do glukozy.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Przekształcenie pirogronianu w kwas mlekowy dostarcza mięśniom dodatkowych 2 cząsteczek ATP w warunkach deficytu tlenu.",
            correctAnswer:
              "Redukcja pirogronianu do mleczanu nie produkuje ATP — jedynie regeneruje utleniony NAD⁺ potrzebny dehydrogenazie aldehydu 3-fosfoglicerynowego do dalszego biegu glikolizy, w której powstają 2 ATP.",
            examinerReason:
              "Błędne przypisanie syntezy ATP drugiemu etapowi fermentacji (redukcji pirogronianu) zamiast samej glikolizie.",
          },
          {
            wrongAnswer:
              "Oddychanie beztlenowe i fermentacja są terminami całkowicie tożsamymi i nie angażują żadnych łańcuchów transportu elektronów.",
            correctAnswer:
              "W fermentacji brak łańcucha oddechowego i akceptorem elektronów jest związek organiczny z metabolizmu, natomiast oddychanie beztlenowe u bakterii wykorzystuje łańcuch oddechowy i akceptory nieorganiczne (np. azotany lub siarczany).",
            examinerReason:
              "W wymaganiach maturalnych CKE terminy te są ściśle rozdzielone.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m3-l3-tf",
            type: "tf",
            statement:
              "U dojrzałych erytrocytów człowieka jedynym szlakiem wytwarzania ATP z glukozy jest glikoliza sprzężona z fermentacją mlekową, niezależnie od wysokiego wysycenia krwi tlenem.",
            isTrue: true,
            explanation:
              "Prawda — dojrzałe erytrocyty ssaków tracą w trakcie dojrzewania jądro komórkowe oraz mitochondria, dlatego mimo transportowania O₂ nie mogą prowadzić oddychania tlenowego.",
          },
          {
            id: "bio-m3-l3-mcq",
            type: "mcq",
            question:
              "Które równanie lub bilans prawidłowo charakteryzuje fermentację alkoholową przeprowadzaną przez drożdże Saccharomyces cerevisiae z 1 mola glukozy?",
            options: [
              "Powstają 2 mole kwasu mlekowego i 2 mole ATP netto, bez wydzielania gazu.",
              "Powstają 2 mole etanolu, 2 mole CO₂ oraz 2 mole ATP netto na drodze fosforylacji substratowej w glikolizie.",
              "Powstają 2 mole etanolu oraz 32 mole ATP dzięki fosforylacji oksydacyjnej z akceptorem NO₃⁻.",
              "Etanol jest transportowany do mitochondrium i utleniany w cyklu Krebsa w warunkach całkowitego braku tlenu.",
            ],
            correctIndex: 1,
            explanation:
              "Pirogronian (3C) najpierw traci CO₂ (powstaje etanal 2C), a następnie zostaje zredukowany przez NADH do etanolu; jedyny zysk ATP (2 mole) pochodzi z glikolizy.",
          },
          {
            id: "bio-m3-l3-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Podczas sprintu w mięśniach szkieletowych szybko spada poziom tlenu, ale glikoliza nie ulega zatrzymaniu dzięki redukcji pirogronianu do mleczanu. Wyjaśnij znaczenie biochemiczne tej reakcji dla dalszej syntezy ATP w pracującej komórce mięśniowej.",
            modelAnswer:
              "Redukcja pirogronianu do mleczanu utlenia zredukowany NADH z powrotem do NAD⁺, co zapewnia stały dopływ utlenionego przenośnika NAD⁺ niezbędnego do przebiegu glikolizy i uzyskiwania 2 cząsteczek ATP z każdej cząsteczki glukozy mimo braku tlenu.",
            rubricChecklist: [
              "wskazano odtworzenie / regenerację utlenionego NAD⁺ z NADH",
              "powiązano dostępność NAD⁺ z podtrzymaniem procesu glikolizy",
              "wskazano utrzymanie syntezy ATP (fosforylacja substratowa w glikolizie) podczas deficytu O₂",
            ],
          },
        ],
        audioSummaryScript:
          "Gdy na maturze pojawia się fermentacja, pamiętaj jedno złote zdanie: sam końcowy krok fermentacji nie tworzy ATP, lecz odtwarza utleniony koenzym NAD plus z NADH, aby mogła dalej trwać glikoliza dająca dwa ATP z jednej glukozy. Cały proces zachodzi w cytozolu bez udziału tlenu i bez mitochondriów. W fermentacji mlekowej mięśni oraz bakterii mlekowych z pirogronianu powstaje mleczan bez uwalniania gazu, natomiast w fermentacji alkoholowej drożdży najpierw odpada dwutlenek węgla i powstaje etanol. Oddychanie beztlenowe to odrębny proces bakteryjny z łańcuchem oddechowym wykorzystującym na końcu siarczany albo azotany.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2022 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2022-maj-f2015",
            taskHint:
              "Zad. 1: zależności między glikolizą, fermentacją mlekową i utlenianiem tlenowym w komórce",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2020 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2020-maj-f2015",
            taskHint:
              "Zad. 5: porównanie wydajności substratów oddechowych w komórkach zwierząt",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m3-l4",
        title:
          "Fotosynteza: faza jasna (cykliczna i niecykliczna), cykl Calvina, rośliny C3 / C4 / CAM i czynniki limitujące",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 3–5 pkt z metabolizmu roślin",
        isFreePreview: false,
        figureId: "fig-bio-fotosynteza-tylakoid",
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-61-fotosynteza-budowa-i-funkcja-fotosystemow-oraz-faza-zalezna-od-swiatla",
        relatedChapter: {
          label: "Fotosynteza: fotosystemy i faza zależna od światła (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-61-fotosynteza-budowa-i-funkcja-fotosystemow-oraz-faza-zalezna-od-swiatla",
        },
        summary:
          "Fosforylacja niecykliczna vs cykliczna w błonach tylakoidów, rola fotolizy wody i gradientu H⁺, trzy etapy cyklu Calvina (RuBisCO) oraz adaptacje C4 i CAM ograniczające fotooddychanie.",
        coreExplanation: [
          "W <strong>fazie jasnej</strong> (<em>błony tylakoidów</em>) w transporcie <strong>niecyklicznym</strong> uczestniczą oba fotosystemy (PSII i PSI). Elektrony wzbudzone w PSII wędrują łańcuchem przenośników do PSI i dalej na <strong>NADP⁺</strong> (tworząc NADPH + H⁺). Uzupełnienie dziury elektronowej w PSII zapewnia <strong>fotoliza wody</strong> (2 H₂O → O₂ + 4 H⁺ + 4 e⁻). Przepompowane ze stromy oraz uwolnione z wody protony gromadzą się we <strong>wnętrzu tylakoidu</strong>, napędzając syntazę ATP po stronie stromy. Transport <strong>cykliczny</strong> (tylko PSI) wytwarza wyłącznie ATP — bez rozkładu wody, bez wydzielania O₂ i bez NADPH.",
          "W <strong>cyklu Calvina</strong> (<em>stroma chloroplastu</em>) wyróżniamy trzy etapy: (1) <strong>karboksylacja</strong> — enzym <strong>RuBisCO</strong> przyłącza CO₂ do RuBP (5C), tworząc niestabilny związek dzielący się na dwie cząsteczki PGA (3C); (2) <strong>redukcja</strong> PGA do PGAL z wykorzystaniem ATP oraz NADPH z fazy jasnej; (3) <strong>regeneracja</strong> akceptora RuBP kosztem ATP, przy jednoczesnym wyprowadzaniu części PGAL do syntezy glukozy, sacharozy i skrobi.",
          "W gorącym i suchym klimacie przy niskim CO₂ i wysokim O₂ RuBisCO przyłącza O₂ (<strong>fotooddychanie</strong>), obniżając wydajność plonowania. Rośliny <strong>C4</strong> (kukurydza, trzcina cukrowa) rozdzielają proces przestrzennie: karboksylaza PEP w miękiszu asymilacyjnym wiąże CO₂ w związek C4 (szczawiooctan → jabłczan) nawet przy przymkniętych szparkach i pompuje CO₂ do komórek pochwy okołowiązkowej, gdzie pracuje RuBisCO. Rośliny <strong>CAM</strong> (sukulenty, np. kaktusy, grubosz) rozdzielają oba etapy czasowo: otwierają szparki nocą (wiązanie CO₂ do jabłczanu w wakuoli), a w dzień zamykają je i prowadzą cykl Calvina przy świetle słonecznym.",
        ],
        keyTakeaways: [
          "Cały wydzielany O₂ w fotosyntezie pochodzi z rozkładu H₂O w PSII, nigdy z CO₂.",
          "Kierunek przepływu H⁺ przez syntazę ATP w chloroplastach jest ze światła (wnętrza) tylakoidu do stromy (pH w świetle tylakoidu jest najniższe).",
          "Rośliny C4 mają rozdział przestrzenny (dwie tkanki liścia), natomiast CAM — rozdział czasowy (noc vs dzień) przy niemal zerowej transpiracji w upał.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Rośliny typu CAM przeprowadzają cykl Calvina w nocy, kiedy aparaty szparkowe są otwarte i pobierają CO₂.",
            correctAnswer:
              "W nocy rośliny CAM jedynie wiążą pobrany CO₂ w kwas jabłkowy za pomocą karboksylazy PEP, natomiast sam cykl Calvina przebiega za dnia, ponieważ wymaga bieżącej dostawy ATP i NADPH z fazy zależnej od światła.",
            examinerReason:
              "Cykl Calvina nie może zachodzić bez ATP i NADPH wytwarzanych w fazie jasnej przy oświetleniu.",
          },
          {
            wrongAnswer:
              "Gdy roślina otrzymuje światło białe w nadmiarze, zwiększenie natężenia światła przy niskim stężeniu CO₂ (0,04 %) przyspiesza fotosyntezę w nieskończoność.",
            correctAnswer:
              "Po przekroczeniu punktu wysycenia świetlnego natężenie światła przestaje być czynnikiem ograniczającym — tempo fotosyntezy ogranicza wtedy stężenie CO₂ (substratu dla RuBisCO) lub aktywność enzymów w danej temperaturze.",
            examinerReason:
              "Niedocenianie prawa minimum (czynnika ograniczającego Blackmana) na krzywych plateau w zadaniach CKE.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m3-l4-tf",
            type: "tf",
            statement:
              "Zastosowanie atrazyny — herbicydu blokującego przepływ elektronów między fotosystemem II a plastochinonem — hamuje zarówno fotolizę wody i wydzielanie O₂, jak i redukcję PGA w cyklu Calvina.",
            isTrue: true,
            explanation:
              "Prawda — zablokowanie fosforylacji niecyklicznej zatrzymuje rozkład wody w PSII oraz odcina produkcję NADPH i ATP niezbędnych do redukcji PGA w stromie.",
          },
          {
            id: "bio-m3-l4-mcq",
            type: "mcq",
            question:
              "Która cecha odróżnia fotosyntezę roślin typu C4 (np. kukurydzy) od roślin C3 (np. pszenicy) w warunkach wysokiej temperatury i silnego nasłonecznienia?",
            options: [
              "Rośliny C4 nie posiadają enzymu RuBisCO ani chloroplastów w swoich komórkach.",
              "Rośliny C4 wytwarzają początkowo stabilny 4-węglowy związek w mezofilu za pomocą karboksylazy PEP o dużym powinowactwie do CO₂, co minimalizuje fotooddychanie w pochwie okołowiązkowej.",
              "Rośliny C4 otwierają aparaty szparkowe wyłącznie w nocy, gromadząc jabłczan w wakuolach.",
              "Rośliny C4 prowadzą wyłącznie fosforylację cykliczną z pominięciem fotosystemu II.",
            ],
            correctIndex: 1,
            explanation:
              "Karboksylaza PEP nie wykazuje powinowactwa do O₂, więc efektywnie zagęszcza CO₂ wokół RuBisCO w komórkach pochwy okołowiązkowej (anatomia wieńcowa Kranza).",
          },
          {
            id: "bio-m3-l4-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "W wyniku suszy i zamknięcia aparatów szparkowych u rośliny C3 w słoneczne południe spada wiązanie CO₂, lecz rośnie niekorzystne fotooddychanie katalizowane przez RuBisCO. Wyjaśnij przyczynę molekularną tego przełączenia aktywności enzymu RuBisCO.",
            modelAnswer:
              "Zamknięcie aparatów szparkowych odcina dopływ CO₂ z atmosfery przy równoczesnym wydzielaniu O₂ z fazy jasnej fotosyntezy, co drastycznie obniża stosunek stężeń CO₂ do O₂ w przestrzeniach międzykomórkowych liścia. Ponieważ RuBisCO ma właściwości zarówno karboksylazy, jak i oksygenazy, przy wysokim stężeniu O₂ wiąże do rybulozo-1,5-bisfosforanu tlen zamiast dwutlenku węgla.",
            rubricChecklist: [
              "wskazano spadek stężenia CO₂ i/lub wzrost stężenia O₂ w liściu po zamknięciu aparatów szparkowych",
              "odniesiono się do podwójnej funkcji RuBisCO (konkurencja O₂ z CO₂ o miejsce aktywne / aktywność oksygenazowa)",
              "powiązano to z przyłączaniem O₂ do RuBP kosztem karboksylacji",
            ],
          },
        ],
        audioSummaryScript:
          "Rozróżniaj bezbłędnie lokalizacje obu faz fotosyntezy. Faza jasna zachodzi na błonach tylakoidów: niecykliczna z udziałem obu fotosystemów rozkłada wodę, uwalnia tlen oraz buduje ATP i NADPH, natomiast cykliczna przy samym fotosystemie pierwszym produkuje wyłącznie ATP bez tlenu i bez NADPH. Cykl Calvina biegnie w stromie przez karboksylację za pomocą RuBisCO, redukcję do aldehydu kosztem ATP i NADPH oraz regenerację akceptora. Aby zminimalizować fotooddychanie w upale, rośliny C4 rozdzielają wiązanie węgla między dwie tkanki liścia, a sukulenty CAM pobierają dwutlenek węgla w nocy i wykorzystują go za dnia przy zamkniętych szparkach.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2023 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2023-maj-f2023",
            taskHint:
              "Zad. 5: karboksylazowa i oksygenazowa funkcja enzymu RuBisCO",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2022 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2022-maj-f2015",
            taskHint:
              "Zad. 4: wpływ inhibitora fotosystemu II (atrazyny) na fazę jasną i ciemną",
          },
        ],
      }),
    ],
  },
  {
    id: "bio-mod-4",
    title: "Moduł 4: Wirusy, Bakterie, Protisty, Grzyby i Rośliny",
    isFreePreview: false,
    lessons: [
      makeBioLesson({
        id: "bio-m4-l1",
        title:
          "Wirusy (cykl lityczny vs lizogeniczny, retrowirusy) oraz bakterie (metabolizm, koniugacja, wiązanie N₂)",
        estimatedMinutes: 14,
        examWeightLabel: "Pewniak CKE • 3–5 pkt z mikrobiologii i wirusologii",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-901-wirusy-bakterie-plazmidy-i-antybiotykoopornosc",
        relatedChapter: {
          label: "Wirusy, bakterie, plazmidy i antybiotykooporność (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-901-wirusy-bakterie-plazmidy-i-antybiotykoopornosc",
        },
        summary:
          "Bezkomórkowa specyfika wirusów, porównanie cyklu litycznego i lizogenicznego, enzym odwrotna transkryptaza HIV, budowa komórki bakterii (G+ vs G−) oraz horyzontalny transfer genów i wiązanie N₂.",
        coreExplanation: [
          "<strong>Wirusy</strong> są bezkomórkowymi pasożytami wewnątrzkomórkowymi zbudowanymi z kwasu nukleinowego (DNA albo RNA — nigdy obu naraz w wirionie) i białkowego kapsydu (niektóre mają dodatkowo osłonkę lipidową ze szczątków błony gospodarza z glikoproteinami rozpoznawczymi). W <strong>cyklu litycznym</strong> DNA/RNA wirusa przejmuje maszynerię rybosomalną gospodarza, namnaża wiriony i powoduje lizę komórki; w <strong>cyklu lizogenicznym</strong> DNA faga integruje się jako <em>profag</em> z chromosomem bakteryjnym i powiela pasywnie przy podziałach bakterii bez natychmiastowej śmierci gospodarza.",
          "<strong>Retrowirusy</strong> (np. HIV) zawierają w kapsydzie jednoniciowy RNA oraz dwa kluczowe enzymy: <strong>odwrotną transkryptazę</strong> (przepisującą ssRNA na dsDNA — prowirusa) oraz integrazę (włączającą DNA wirusa do genomu gospodarza, co utrudnia całkowitą eliminację infekcji i tłumaczy skuteczność inhibitorów nukleozydowych odwrotnej transkryptazy).",
          "<strong>Bakterie</strong> nie mają otoczki jądrowej (DNA tworzy kolisty chromosom w nukleoidzie + opcjonalne plazmidy niosące geny oporności na antybiotyki). Ściana z mureiny (peptydoglikanu) decyduje o barwieniu metodą Grama: <strong>Gram-dodatnie</strong> mają grubą zewnętrzną warstwę mureiny (silnie wrażliwe na penicyliny blokujące sieciowanie peptydoglikanu), a <strong>Gram-ujemne</strong> mają cienką mureinę ukrytą pod zewnętrzną błoną lipidowo-polisacharydową. Bakterie zwiększają zmienność bez rozmnażania płciowego poprzez <strong>koniugację</strong> (przekazanie plazmidu pilusem płciowym), <strong>transformację</strong> (pobranie wolnego DNA) i <strong>transdukcję</strong> (za pośrednictwem bakteriofaga), a rodzaje <em>Rhizobium</em> i <em>Azotobacter</em> za pomocą nitrogenazy redukują N₂ do NH₃/NH₄⁺ w warunkach beztlenowych lub w heterocystach sinic.",
        ],
        keyTakeaways: [
          "Antybiotyki (np. penicyliny, tetracykliny) nie działają na wirusy, ponieważ wirusy nie posiadają własnej ściany peptydoglikanowej ani rybosomów 70S.",
          "Koniugacja bakterii jest procesem płciowym (wymiana materiału genetycznego bez zwiększenia liczby komórek), a nie rozmnażaniem płciowym.",
          "Wiązanie azotu atmosferycznego N₂ przez nitrogenazę wymaga ochrony enzymu przed tlenem (leghemoglobina w brodawkach motylkowych lub grubościenne heterocysty u sinic).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Leczenie przeziębienia lub grypy wywołanej przez wirusy antybiotykiem β-laktamowym niszczy kapsydy wirusowe.",
            correctAnswer:
              "Antybiotyki β-laktamowe hamują enzymy syntetyzujące bakteryjną ścianę z peptydoglikanu (mureiny), którego wirusy w ogóle nie posiadają, dlatego są całkowicie nieskuteczne wobec infekcji wirusowych.",
            examinerReason:
              "Brak wskazania molekularnego celu działania antybiotyków (mureina / rybosomy 70S) i nieobecności tych struktur u wirusów.",
          },
          {
            wrongAnswer:
              "Przetrwalniki (endospory) bakterii służą im do szybkiego rozmnażania bezpłciowego w korzystnych warunkach.",
            correctAnswer:
              "Endospora jest pojedynczą formą przetrwalnikową powstającą kosztem odwodnienia i otorbienia jednej komórki bakteryjnej w stresie środowiskowym — nie zwiększa liczebności populacji.",
            examinerReason:
              "Rozmnażanie bakterii zachodzi przez podział bezpośredni (amitozę/rozszczepienie poprzeczne), natomiast endospora jest wyłącznie strategią przeżycia.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m4-l1-tf",
            type: "tf",
            statement:
              "Inhibitory odwrotnej transkryptazy stosowane w terapii zakażeń retrowirusowych uniemożliwiają przepisanie genomowego RNA wirusa na dwuniciowy DNA integrowany z genomem limfocytu gospodarza.",
            isTrue: true,
            explanation:
              "Prawda — bez syntezy komplementarnego cDNA przez odwrotną transkryptazę prowirus nie powstaje i nie może wbudować się do DNA jądrowego gospodarza.",
          },
          {
            id: "bio-m4-l1-mcq",
            type: "mcq",
            question:
              "Jaką rolę pełni białko leghemoglobina w brodawkach korzeniowych roślin bobowatych (motylkowych) zasiedlonych przez bakterie Rhizobium?",
            options: [
              "Wiąże cząsteczki N₂ i transportuje je bezpośrednio do ksylemu liści.",
              "Wiąże nadmiar tlenu wokół bakteroidów, chroniąc wrażliwy na O₂ enzym nitrogenazę przy równoczesnym zapewnieniu tlenu do oddychania komórkowego bakterii.",
              "Rozpuszcza chitynową ścianę bakterii w celu uwolnienia aminokwasów.",
              "Prowadzi fazę jasną fotosyntezy wewnątrz korzeni rośliny motylkowej.",
            ],
            correctIndex: 1,
            explanation:
              "Nitrogenaza ulega nieodwracalnej inaktywacji przez wolny O₂, a jednocześnie Rhizobium wymaga dużo ATP z oddychania tlenowego — leghemoglobina utrzymuje niskie stężenie wolnego O₂ przy stałym jego dopływie.",
          },
          {
            id: "bio-m4-l1-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Dlaczego stosowanie pełnej przepisanej dawki antybiotyku przez cały okres kuracji ogranicza narastanie szczepów bakterii opornych, podczas gdy przedwczesne przerwanie leczenia sprzyja nawrotowi lekoopornej infekcji?",
            modelAnswer:
              "Przedwczesne przerwanie antybiotykoterapii po ustąpieniu objawów eliminuje jedynie najbardziej wrażliwe bakterie, pozostawiając w organizmie subpopulację o wyższej oporności (np. niosącą plazmid R). Po spadku stężenia leku te oporne szczepy namnażają się bez konkurencji i mogą przekazywać plazmidy oporności innym bakteriom w drodze koniugacji.",
            rubricChecklist: [
              "wskazano eliminację wyłącznie szczepów wrażliwych i przeżycie bakterii z mutacją lub genem oporności przy zbyt krótkiej terapii",
              "opisano selekcję / namnożenie szczepów opornych po odstawieniu presji antybiotyku",
              "uzasadniono utrwalenie cechy w populacji (podziały i/lub horyzontalny transfer przez koniugację)",
            ],
          },
        ],
        audioSummaryScript:
          "W mikrobiologii zapamiętaj precyzyjnie trzy mechanizmy. Po pierwsze, retrowirusy dzięki odwrotnej transkryptazie przepisują swój RNA na DNA i wbudowują prowirusa do genomu gospodarza, podczas gdy antybiotyki nie działają na żaden wirus, bo nie ma on mureiny ani rybosomów. Po drugie, bakterie nie rozmnażają się przez koniugację ani przez tworzenie endospor — koniugacja przenosi tylko plazmidy dając zmienność, a endospora służy przetrwaniu. Po trzecie, bakteryjna nitrogenaza wiążąca azot z powietrza jest niezwykle wrażliwa na wolny tlen, dlatego w brodawkach chroni ją leghemoglobina, a u nitkowatych sinic grubościenne heterocysty bez fotosystemu drugiego.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2024 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2024-maj-f2023",
            taskHint:
              "Zad. 2 i Zad. 5: cykl replikacyjny retrowirusów i adaptacje bakterii ekstremofilnych",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2019 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2019-maj-f2015",
            taskHint:
              "Zad. 6: bakteriofagi i selektywna terapia fagowa wobec bakterii",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m4-l2",
        title:
          "Protisty i grzyby: przemiana faz jądrowych, mikoryza, porosty jako bioindykatory i cykle pasożytnicze",
        estimatedMinutes: 12,
        examWeightLabel: "Pewniak CKE • 2–4 pkt z różnorodności organizmów",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-24-roznorodnosc-metaboliczna-i-rozmnazanie-bakterii-protistow-grzybow-oraz-porostow",
        relatedChapter: {
          label: "Bakterie, protisty, grzyby i porosty (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-24-roznorodnosc-metaboliczna-i-rozmnazanie-bakterii-protistow-grzybow-oraz-porostow",
        },
        summary:
          "Osmoregulacja wodniczką tętniącą u protistów słodkowodnych, charakterystyka zarodźca malarii i wiciowców pasożytniczych, dikariofaza u grzybów, typy mikoryzy oraz skala porostowa.",
        coreExplanation: [
          "<strong>Protisty</strong> to polifiletyczna grupa eukariontów o wielkich różnicach budowy: formy słodkowodne pozbawione ściany komórkowej (np. pantofelek, ameba) żyją w środowisku hipotonicznym i usuwają nadmiar wody napływającej osmotycznie za pomocą <strong>wodniczek tętniących</strong> (proces wymagający ATP — formy morskie izotoniczne nie mają tych organelli lub używają ich minimalnie). W cyklach rozwojowych spotykamy trzy typy mejozy: <em>postgamiczną</em> (dominuje faza n, zygota dzieli się mejotycznie, np. skrętnica), <em>pregamiczną</em> (dominuje 2n, np. morszczyn) oraz <em>pośrednią</em> z przemianą pokoleń (np. listownica).",
          "U <strong>zarodźca malarii</strong> (<em>Plasmodium</em>) rozmnażanie bezpłciowe (schizogonia) zachodzi w hepatocytach i erytrocytach człowieka (<strong>żywiciel pośredni</strong>), a rozmnażanie płciowe (połączenie gamet w zygotę — ookinetę) w jelicie samicy komara widliszka (<strong>żywiciel ostateczny</strong>). Z kolei świdrowiec gambijski zmienia okresowo powierzchniowe glikoproteiny osłonki, unikając eliminacji przez przeciwciała gospodarza.",
          "<strong>Grzyby</strong> są cudzożywnymi eukariontami osmotroficznymi (trawienie zewnętrzne enzymami hydrolitycznymi, ściana chitynowa, glikogen jako materiał zapasowy). W cyklach workowców i podstawczaków występuje specyficzna <strong>dikariofaza (n + n)</strong> po plazmogamii przed opóźnioną kariogamią. W <strong>mikoryzie</strong> (ektomikoryzie drzew leśnych i endomikoryzie arbuskularnej roślin zielnych) strzępki grzyba zwiększają powierzchnię chłonną korzeni dla wody i soli mineralnych (zwłaszcza fosforanów), otrzymując w zamian cukry z fotosyntezy. <strong>Porosty</strong> (grzyb + zielenica/sinica) nie posiadają kutykuli ochronnej i pobierają wodę całą powierzchnią plechy wraz z zanieczyszczeniami (np. SO₂), co czyni je wzorcowymi <strong>bioindykatorami</strong> czystości powietrza.",
        ],
        keyTakeaways: [
          "Wodniczka tętniąca protista słodkowodnego usuwa wodę wnikającą przez osmozę dzięki aktywnym pompom protonowym (wymaga ATP).",
          "Dla zarodźca malarii żywicielem ostatecznym jest komar widliszek (tam zachodzi rozród płciowy), a pośrednim człowiek.",
          "Porosty to wskaźniki skażenia powietrza SO₂ (skala porostowa): porosty skorupiaste są najodporniejsze, a krzaczkowate najbardziej wrażliwe.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Dla zarodźca malarii (Plasmodium) żywicielem ostatecznym jest człowiek, ponieważ to u człowieka pojawiają się groźne objawy gorączki malarycznej.",
            correctAnswer:
              "Żywicielem ostatecznym zarodźca malarii jest samica komara widliszka, gdyż w jej przewodzie pokarmowym zachodzi rozmnażanie płciowe pasożyta (fuzja gamet); człowiek jest wyłącznie żywicielem pośrednim.",
            examinerReason:
              "Klucz CKE definiuje żywiciela ostatecznego ściśle według miejsca rozmnażania płciowego pasożyta, nie według ciężkości objawów klinicznych.",
          },
          {
            wrongAnswer:
              "Przeniesienie pantofelka z wody słodkiej do wody morskiej (hipertonicznej) przyspieszy częstotliwość skurczów jego wodniczki tętniącej.",
            correctAnswer:
              "W wodzie morskiej o wyższym stężeniu soli zmniejsza się (lub odwraca) napływ osmotyczny wody do wnętrza komórki, przez co częstotliwość skurczów wodniczki tętniącej gwałtownie spada.",
            examinerReason:
              "Im bardziej hipotoniczne środowisko zewnętrzne, tym szybsza praca wodniczki tętniącej — zależność dokładnie odwrotna od założenia błędnej odpowiedzi.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m4-l2-tf",
            type: "tf",
            statement:
              "Mikoryza jest przykładem mutualizmu obligatoryjnego lub fakultatywnego, w którym grzyb dostarcza roślinie trudno dostępnych jonów fosforanowych i wody, pobierając w zamian związki organiczne.",
            isTrue: true,
            explanation:
              "Prawda — rozległa sieć strzępek wielokrotnie zwiększa powierzchnię eksploracji gleby względem samego systemu korzeniowego z włośnikami.",
          },
          {
            id: "bio-m4-l2-mcq",
            type: "mcq",
            question:
              "W lesie sosnowym w pobliżu ruchliwej huty miedzi i elektrociepłowni emitującej SO₂ zaobserwowano obecność jedynie porostów skorupiastych oraz całkowity zanik porostów listkowatych i krzaczkowatych. Jak należy zinterpretować ten wynik bioindykacji?",
            options: [
              "Powietrze w lesie jest idealnie czyste, a strefa należy do porostowej klasy zero-zanieczyszczeń.",
              "Występuje silne zanieczyszczenie powietrza związkami siarki, ponieważ wrażliwe porosty krzaczkowate i listkowate wyginęły z powodu braku kutykuli izolującej plechę od SO₂.",
              "Zanieczyszczenie dotyczy wyłącznie wód gruntowych i nie ma związku z atmosferą.",
              "Grzyby strzępkowe porostów zastąpiły sinice i przekształciły się w mszaki.",
            ],
            correctIndex: 1,
            explanation:
              "Porosty krzaczkowate o dużym stosunku powierzchni do objętości giną najpierw pod wpływem SO₂; przetrwanie form skorupiastych oznacza wysokie skażenie powietrza.",
          },
          {
            id: "bio-m4-l2-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Dlaczego u orzęsków słodkowodnych (np. u pantofelka) dodanie substancji hamującej syntezę ATP w mitochondriach prowadzi do napęcznienia komórki i jej pęknięcia?",
            modelAnswer:
              "Brak ATP uniemożliwia działanie wodniczki tętniącej usuwającej nadmiar wody z cytozolu. W środowisku hipotonicznym woda stale napływa osmotycznie do wnętrza komórki pozbawionej sztywnej ściany, co powoduje wzrost objętości i rozerwanie błony.",
            rubricChecklist: [
              "powiązano brak ATP z zahamowaniem aktywnej pracy wodniczki tętniącej",
              "wskazano stały napływ osmotyczny wody z hipotonicznego otoczenia",
              "powiązano brak usuwania wody i brak ściany komórkowej z napęcznieniem i pęknięciem komórki",
            ],
          },
        ],
        audioSummaryScript:
          "W tej grupie trzy tematy pojawiają się na maturze najczęściej. Pierwszy to wodniczka tętniąca protistów słodkowodnych: im mniej zasolone jest otoczenie, tym więcej wody napływa osmotycznie i tym szybciej kurczy się wodniczka, zużywając ATP. Drugi to zarodziec malarii, gdzie człowiek jako kręgowiec jest tylko żywicielem pośrednim, a rozród płciowy zachodzi w komarze widliszku będącym żywicielem ostatecznym. Trzeci to ekologia grzybów: mikoryza polega na wymianie związków mineralnych od grzyba za asymilaty rośliny, a brak kutykuli u porostów pozwala oceniać stężenie dwutlenku siarki w powietrzu za pomocą skali porostowej.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2019 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2019-maj-f2015",
            taskHint:
              "Zad. 8 i Zad. 9: grzyby endofityczne w ochronie roślin oraz unikanie odporności przez świdrowca",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2018 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2018-maj-f2015",
            taskHint:
              "Zad. 5: wpływ mikoryzacji grzybami na wzrost i pobieranie fosforu u siewek drzew",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m4-l3",
        title:
          "Tkanki roślinne, budowa organów oraz transport wody (kohezja, siła ssąca, aparaty szparkowe) i asymilatów",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 3–5 pkt z anatomii i fizjologii roślin",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-32-tkanki-roslinne-sklerenchyma-i-tkanki-przewodzace",
        relatedChapter: {
          label: "Tkanki roślinne i przewodzenie (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-32-tkanki-roslinne-sklerenchyma-i-tkanki-przewodzace",
        },
        summary:
          "Rozróżnianie tkanek merystematycznych i stałych (kolenchyma vs sklerenchyma, ksylem vs floem), mechanizm kohezyjno-transpiracyjny i parcie korzeniowe, regulacja otwarcia szparek oraz model Müncha.",
        coreExplanation: [
          "W budowie organów roślinnych CKE regularnie zestawia tkanki stałe na przekrojach poprzecznych: <strong>kolenchyma (zwarcica)</strong> składa się z żywych komórek o nierównomiernie zgrubiałych celulozowo-pektynowych ścianach, wspierając rosnące pędy bez hamowania wzrostu; <strong>sklerenchyma (twardzica)</strong> tworzą martwe komórki o równomiernie zdrewniałych ścianach zapewniające sztywność w pełni wykształconym organom. <strong>Drewno (ksylem)</strong> tworzą martwe cewki i naczynia bez poprzecznych przegród przewodzące wodę z solami mineralnymi, a <strong>łyko (floem)</strong> — żywe rurki sitowe bez jąder wspomagane przez żywe, bogate w mitochondria <strong>komórki towarzyszące</strong>.",
          "Pionowy transport wody w drewnie opiera się na <strong>teorii kohezyjno-napięciowej</strong>: wyparowanie wody przez szparki liści (<strong>transpiracja</strong>) generuje ujemne ciśnienie hydrostatyczne (siłę ssącą), które podciąga nieprzerwany słup wody dzięki <strong>kohezji</strong> (wiązania wodorowe między cząsteczkami H₂O) i <strong>adhezji</strong> do ścian naczyń. W korzeniu <strong>pasemko Caspary'ego</strong> z suberyny/ligniny w komórkach endodermy blokuje swobodny przepływ apoplastyczny, zmuszając wodę i jony do przekroczenia błon komórek endodermy (kontrola selektywna i budowa <strong>parcia korzeniowego</strong> odpowiedzialnego za gutację).",
          "<strong>Aparaty szparkowe</strong> otwierają się na świetle na skutek aktywnego napływu jonów <strong>K⁺</strong> do komórek szparkowych, co obniża ich potencjał wody i wciąga wodę osmotycznie — wzrost turgoru odchyla nierównomiernie zgrubiałe ściany. W suszy fitohormon <strong>ABA</strong> otwiera kanały wypływu K⁺, obniża turgor i zamyka szparki. Transport sacharozy we floemie napędza <strong>przepływ masowy (hipoteza Müncha)</strong>: aktywne ładowanie sacharozy przez komórki towarzyszące (zużycie ATP) obniża potencjał wody w rurce sitowej, wciąga wodę z ksylemu i wytwarza nadciśnienie pchające asymilaty do organów-biorców.",
        ],
        keyTakeaways: [
          "Przewodzenie wody w martwych naczyniach ksylemu jest procesem biernym względem samej tkanki, natomiast ładowanie asymilatów do floemu wymaga ATP.",
          "Na przekroju pierwotnym korzenia pasemko Caspary'ego leży w śródskórni (endodermie) i wymusza selektywny transport symplastyczny.",
          "Wiązki otwarte roślin dwuliściennych i nagonasiennych posiadają kambium między łykiem a drewnem (umożliwiając przyrost wtórny na grubość); u jednoliściennych wiązki są zamknięte i rozproszone.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Woda w naczyniach drewna jest pompowana w górę pędu dzięki aktywnym skurczom żywych komórek naczyń zużywających ATP.",
            correctAnswer:
              "Człony naczyń i cewki ksylemu w stanie dojrzałym są komórkami martwymi pozbawionymi protoplastów — wodę napędza bierna siła ssąca transpiracji oraz siły kohezji i adhezji.",
            examinerReason:
              "Mylenie funkcji martwego drewna (transport bierny wody) z żywymi rurkami sitowymi i komórkami towarzyszącymi łyka (aktywny załadunek sacharozy z ATP).",
          },
          {
            wrongAnswer:
              "Kiedy w komórkach szparkowych spada stężenie jonów potasu K⁺, woda napływa do nich osmotycznie i szparka szeroko się otwiera.",
            correctAnswer:
              "Napływ jonów K⁺ do komórek szparkowych zwiększa ich ciśnienie osmotyczne, powoduje napływ wody i wzrost turgoru (otwarcie szparki); wypływ K⁺ obniża turgor i powoduje jej zamknięcie.",
            examinerReason:
              "Odwrócenie kierunku przepływu jonów K⁺ oraz skutków osmotycznych otwierających i zamykających aparat szparkowy.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m4-l3-tf",
            type: "tf",
            statement:
              "Wycięcie pierścienia kory (zawierającego łyko i felodermę) wokół pnia drzewa hamuje dopływ asymilatów do korzeni, nie przerywając jednak bezpośredniego dopływu wody do korony przez głębiej położone drewno.",
            isTrue: true,
            explanation:
              "Prawda — zaobrączkowanie pnia przerywa położone obwodowo łyko (floem), lecz nienaruszone drewno (ksylem) początkowo nadal przewodzi wodę w górę korony aż do zagłodzenia korzeni.",
          },
          {
            id: "bio-m4-l3-mcq",
            type: "mcq",
            question:
              "Który zestaw cech jednoznacznie pozwala rozpoznać na mikrofotografii przekrój poprzeczny przez pierwotną łodygę rośliny jednoliściennej?",
            options: [
              "Wiązki przewodzące ułożone koncentrycznie w jeden pierścień, obecność pierścienia kambium i wyraźna granica między korą pierwotną a rdzeniem.",
              "Liczne zamknięte wiązki przewodzące bez kambium rozproszone w miękiszu zasadniczym na całym przekroju łodygi.",
              "Gwiazdkowato ułożony ksylem w samym środku walca osiowego otoczony pojedynczą warstwą endodermy z pasemkami Caspary'ego.",
              "Korek wytworzony przez fellogen oraz przyrost wtórny słojów drewna wiosennego i letniego.",
            ],
            correctIndex: 1,
            explanation:
              "Rozproszone wiązki zamknięte (pozbawione kambium między ksylemem a floemem) są diagnostyczną cechą łodygi roślin jednoliściennych (np. kukurydzy).",
          },
          {
            id: "bio-m4-l3-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij rolę nieprzepuszczalnego pasemka Caspary'ego w endodermie (śródskórni) korzenia dla bezpieczeństwa mineralnego rośliny lądowej.",
            modelAnswer:
              "Zbudowane z suberyny i ligniny pasemko Caspary'ego blokuje swobodną wędrówkę roztworu glebowego ścianami komórkowymi (szlak apoplastyczny). Woda i rozpuszczone jony muszą przejść przez wybiórczo przepuszczalną błonę komórkową żywych komórek endodermy (szlak symplastyczny), co pozwala kontrolować pobór soli mineralnych i ograniczać wnikanie toksyn czy patogenów do walca osiowego.",
            rubricChecklist: [
              "wskazano zablokowanie transportu apoplastycznego (w ścianach komórkowych) przez pasemko Caspary'ego",
              "wskazano wymuszenie przejścia roztworu przez błonę komórkową żywej komórki endodermy (szlak symplastyczny)",
              "powiązano przekroczenie błony z selektywną kontrolą pobieranych jonów lub ochroną przed toksynami",
            ],
          },
        ],
        audioSummaryScript:
          "W anatomii i fizjologii roślin kontrastuj ze sobą pary struktur na przekrojach. Żywa kolenchyma podpiera rosnące pędy, a martwa, zdrewniała sklerenchyma usztywnia organy dorosłe. Drewno z martwych naczyń biernie przewodzi wodę dzięki kohezji i transpiracji z liści, podczas gdy żywe rurki sitowe łyka i komórki towarzyszące aktywnie ładują sacharozę z użyciem ATP w modelu przepływu masowego. Pamiętaj o korzeniu: pasemko Caspary'ego w endodermie zatrzymuje szlak apoplastyczny i wymusza kontrolę błonową w symplaście, a w liściu o otwarciu szparki decyduje aktywny napływ jonów potasu zwiększający turgor.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2024 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2024-maj-f2023",
            taskHint:
              "Zad. 9: rozpoznawanie tkanek na przekroju poprzecznym organu rośliny",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2020 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2020-maj-f2015",
            taskHint:
              "Zad. 7: budowa i mechanizm osmotyczny otwierania aparatu szparkowego",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m4-l4",
        title:
          "Przemiana pokoleń mszaków, paprotników, nagonasiennych i okrytonasiennych oraz fitohormony i ruchy roślin",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 3–5 pkt z cyklów roślinnych i hormonów",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-902-botanika-porownawcza-przemiana-pokolen-i-fitohormony",
        relatedChapter: {
          label: "Botanika porównawcza: przemiana pokoleń i fitohormony (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-902-botanika-porownawcza-przemiana-pokolen-i-fitohormony",
        },
        summary:
          "Ewolucyjna redukcja gametofitu od mszaków po okrytonasienne, podwójne zapłodnienie i powstawanie nasienia vs owocu oraz mechanizmy działania auksyn, giberelin, cytokinin, etylenu i ABA oraz tropizmów.",
        coreExplanation: [
          "W <strong>przemianie pokoleń</strong> roślin wszystkich grup zachodzą dwa żelazne etapy: <strong>mejoza</strong> na diploidalnym <strong>sporoficie (2n)</strong> tworzy zawsze haploidalne <strong>zarodniki (1n)</strong>, natomiast na haploidalnym <strong>gametoficie (1n)</strong> przez <strong>mitozę</strong> powstają gamety (plemnik i komórka jajowa). Od mszaków do roślin nasiennych zachodzi ewolucyjna redukcja gametofitu i przejęcie dominacji przez sporofit: u <strong>mszaków</strong> dominuje zielony gametofit (na którym pasożytuje bezlistny sporofit — setę z zarodnią), u <strong>paprotników</strong> oba pokolenia żyją samodzielnie (dominuje sporofit 2n; gametofit to drobne przedrośle zależne od wody podczas zapłodnienia), a u <strong>nasiennych</strong> mikrogametofit (ziarno pyłku) i makrogametofit (woreczek zalążkowy/bielmo pierwotne) są zredukowane i chronione przez sporofit, uniezależniając zapłodnienie od wody dzięki łagiewce pyłkowej.",
          "U <strong>nagonasiennych</strong> (np. sosny) zapylenie następuje wiatrem, a odżywcze bielmo pierwotne jest tkanką <em>haploidalną (1n)</em> żeńskiego gametofitu powstającą przed zapłodnieniem. U <strong>okrytonasiennych</strong> zachodzi unikalne <strong>podwójne zapłodnienie</strong>: pierwszy plemnik (1n) łączy się z komórką jajową (1n) w <strong>zygotę (2n → zarodek)</strong>, a drugi plemnik (1n) zlewa się z diploidalnym jądrem wtórnym woreczka zalążkowego (2n), tworząc <strong>triploidalne bielmo wtórne (3n)</strong>. Z zalążka rozwija się nasienie, a ze ściany zalążni słupka — owocnia (owoc).",
          "<strong>Fitohormony</strong> regulują rozwój i reakcje na środowisko: <strong>auksyny (IAA)</strong> pobudzają wydłużanie komórek (zakwaszając ścianę — wzrost kwaśny), hamują pąki boczne (dominacja wierzchołkowa) i kierują fototropizmem dodatnim pędu (gromadzą się po stronie <em>zacienionej</em>) oraz geotropizmem korzenia (duże stężenie hamuje komórki po dolnej stronie korzenia); <strong>gibereliny</strong> wydłużają międzywęźla i przerywają spoczynek nasion (indukują α-amylazę); <strong>cytokininy</strong> pobudzają podziały komórkowe i znoszą dominację wierzchołkową; <strong>etylen</strong> przyspiesza dojrzewanie owoców i opadanie liści; <strong>ABA</strong> zamyka szparki i utrzymuje stan spoczynku nasion. Tropizmy to kierunkowe reakcje wzrostowe zależne od kierunku bodźca, a nastie (np. ruch pułapki muchołówki) zależą od progu bodźca, nie jego kierunku.",
        ],
        keyTakeaways: [
          "U roślin gamety powstają zawsze na drodze MITOZY na gametoficie (1n), a mejoza służy wyłącznie wytworzeniu zarodników (1n) na sporoficie (2n).",
          "Bielmo pierwotne nagonasiennych jest haploidalne (1n); bielmo wtórne okrytonasiennych z podwójnego zapłodnienia jest triploidalne (3n).",
          "Auksyny wyginają pęd ku światłu, gromadząc się po zacienionej stronie pędu i stymulując tam wydłużanie komórek.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W woreczku zalążkowym roślin okrytonasiennych komórka jajowa powstaje na drodze mejozy, a łupina nasienna jest diploidalna z połączenia obu gamet.",
            correctAnswer:
              "Mejoza tworzy makrosporę (1n), z której po trzech mitozach powstaje haploidalny woreczek zalążkowy z komórką jajową (1n); diploidalna łupina nasienna (2n) powstaje zaś wyłącznie z osłonek zalążka rośliny macierzystej.",
            examinerReason:
              "Rozróżnianie tkanek rośliny macierzystej 2n (łupina nasienna, ośrodek, owocnia), gametofitu 1n (antypody, synergidy, komórka jajowa) i produktów zapłodnienia (zarodek 2n, bielmo wtórne 3n).",
          },
          {
            wrongAnswer:
              "Auksyny podczas fototropizmu dodatniego przemieszczają się w wierzchołku pędu na stronę oświetloną, gdzie pobudzają częstsze podziały mitotyczne.",
            correctAnswer:
              "Auksyny przemieszczają się na stronę zacienioną wierzchołka pędu i stymulują tam wzrost wydłużeniowy (rozluźnienie ścian komórkowych), przez co strona zacieniona wydłuża się szybciej i pęd zgina się w stronę źródła światła.",
            examinerReason:
              "Podwójny błąd: błędna strona (oświetlona zamiast zacienionej) oraz błędny mechanizm komórkowy (podziały zamiast wzrostu elongacyjnego).",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m4-l4-tf",
            type: "tf",
            statement:
              "U mszaków zielona ulistniona łodyżka z chwytnikami jest haploidalnym gametofitem (1n), natomiast wyrastająca z jej szczytu bezlistna seta z puszką zarodniową stanowi diploidalny sporofit (2n).",
            isTrue: true,
            explanation:
              "Prawda — mszaki są jedyną grupą współczesnych roślin lądowych z dominacją autotroficznego gametofitu; sporofit pozostaje na nim pasożytem wodno-odżywczym.",
          },
          {
            id: "bio-m4-l4-mcq",
            type: "mcq",
            question:
              "Podczas dojrzewania nasion w owocni pszenicy komórka jajowa ma 21 chromosomów (1n = 21). Ile chromosomów znajduje się w jądrze komórki bielma wtórnego tej rośliny?",
            options: ["21 chromosomów", "42 chromosomy", "63 chromosomy", "84 chromosomy"],
            correctIndex: 2,
            explanation:
              "U roślin okrytonasiennych bielmo wtórne po podwójnym zapłodnieniu jest triploidalne (3n): 3 × 21 = 63 chromosomy.",
          },
          {
            id: "bio-m4-l4-open",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wykaż, dlaczego rośliny okrytonasienne i nagonasienne mogą odbywać cały cykl rozwojowy z dala od cieków wodnych, w przeciwieństwie do mszaków i paprotników.",
            modelAnswer:
              "U roślin nasiennych męskie gamety są przenoszone bezpośrednio w lekkim ziarnie pyłku na zalążek lub znamię słupka (przez wiatr lub zwierzęta), a komórki plemnikowe przemieszczają się do komórki jajowej przez wytwarzaną przez ziarno pyłku łagiewkę pyłkową, bez potrzeby obecności kropli wody umożliwiającej pływanie wiciowatym plemnikom jak u mszaków i paprotników.",
            rubricChecklist: [
              "wskazano rolę ziarna pyłku w transporcie męskiego gametofitu niezależnie od wody",
              "wskazano łagiewkę pyłkową dostarczającą komórki plemnikowe do komórki jajowej",
              "zestawiono to z zależnością mszaków/paprotników od wody jako środowiska ruchu uwicionych plemników",
            ],
          },
        ],
        audioSummaryScript:
          "W przemianie pokoleń zapamiętaj jedną regułę: sporofit dwa-en wytwarza zarodniki przez mejozę, a gametofit jeden-en tworzy gamety przez mitozę. Ewolucyjnie od mszaków przez paprotniki aż do okrytonasiennych gametofit maleje, a sporofit rośnie i zyskuje nasienie oraz łagiewkę pyłkową niezależną od wody. U okrytonasiennych podwójne zapłodnienie tworzy zarodek dwa-en oraz triploidalne bielmo wtórne trzy-en, podczas gdy bielmo nagonasiennych jest haploidalne. Wśród hormonów roślinnych auksyny gromadzą się po zacienionej stronie pędu wydłużając tam komórki, gibereliny przerywają spoczynek nasion, etylen dojrzewa owoce, a kwas abscysynowy zamyka aparaty szparkowe w stresie suszy.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2024 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2024-maj-f2023",
            taskHint:
              "Zad. 6 i Zad. 7: sporofit/gametofit mchu oraz tkanki nasiona rośliny okrytonasiennej",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2019 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2019-maj-f2015",
            taskHint:
              "Zad. 5: działanie kwasu abscysynowego (ABA) na gospodarkę wodną rośliny",
          },
        ],
      }),
    ],
  },
];
