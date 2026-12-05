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

export const BIO_MODULY_9_10: SportNotesModule[] = [
  {
    id: "bio-mod-9",
    title:
      "Moduł 9: Fizjologia Roślin (Rozszerzenie), Chemosynteza i Cykle Pasożytów",
    isFreePreview: false,
    lessons: [
      makeBioLesson({
        id: "bio-m9-l1",
        title:
          "Chemosynteza (bakterie nitryfikacyjne, siarkowe, wodorowe) i fotorespiracja (RuBisCO, szlak C3 vs C4/CAM)",
        estimatedMinutes: 14,
        examWeightLabel: "Pewniak CKE • 2–4 pkt w arkuszach PR",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-63-autotroficzne-odzywianie-sie-organizmow-fotosynteza-i-chemosynteza",
        relatedChapter: {
          label:
            "Autotroficzne odżywianie się organizmów — fotosynteza i chemosynteza (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-63-autotroficzne-odzywianie-sie-organizmow-fotosynteza-i-chemosynteza",
        },
        summary:
          "Dwuetapowy przebieg chemosyntezy u bakterii nitryfikacyjnych, siarkowych, żelazowych i wodorowych, oksygenazowa aktywność RuBisCO (fotorespiracja) oraz anatomiczne i biochemiczne przystosowania roślin C4 i CAM.",
        coreExplanation: [
          "<strong>Chemosynteza</strong> jest procesem autotroficznym zachodzącym wyłącznie u wybranych prokariontów (bakterii i archeonów) bez udziału światła i chlorofilu. W <strong>I etapie</strong> (utleniania substratu nieorganicznego) chemoautotrof utlenia tlenowo (rzadziej beztlenowo) zredukowany związek nieorganiczny, wykorzystując uwolnioną energię do fosforylacji ADP w <strong>ATP</strong> oraz wytworzenia <strong>NADH</strong> (np. bakterie nitryfikacyjne I fazy <em>Nitrosomonas</em>: 2 NH₃ + 3 O₂ → 2 HNO₂ + 2 H₂O + energia; II fazy <em>Nitrobacter</em>: 2 HNO₂ + O₂ → 2 HNO₃ + energia; bakterie siarkowe utleniają H₂S → S → SO₄²⁻, bakterie wodorowe utleniają H₂ → H₂O, a bakterie żelazowe Fe²⁺ → Fe³⁺). W <strong>II etapie</strong> powstałe ATP i NADH napędzają asymilację i redukcję CO₂ do związków organicznych w <strong>cyklu Calvina</strong> (u części prokariontów działają alternatywne szlaki wiązania CO₂).",
          "U roślin o typie fotosyntezy <strong>C3</strong> (np. pszenica, dąb, fasola) pierwszym produktem karboksylacji katalizowanej przez <strong>RuBisCO</strong> w stromie chloroplastu jest kwas 3-fosfoglicerynowy (PGA, 3 atomy C). Ponieważ RuBisCO wykazuje podwójną aktywność (karboksylazy i oksygenazy), w warunkach <strong>wysokiej temperatury, suszy i zamkniętych aparatów szparkowych</strong> spada stężenie CO₂ przy jednoczesnym wzroście stężenia O₂ w miękiszu asymilacyjnym. Wtedy RuBisCO przyłącza O₂ do rybulozo-1,5-bisfosforanu (RuBP), inicjując <strong>fotorespirację</strong> — powstaje kwas glikolowy przetwarzany kolejno w chloroplastach, peroksysomach i mitochondriach, co prowadzi do utraty wcześniej zasymilowanego węgla w postaci CO₂ oraz zużycia ATP bez jego produkcji i obniża wydajność fotosyntezy nawet o 25–40 %.",
          "Rośliny <strong>C4</strong> (np. kukurydza, trzcina cukrowa, proso) oraz <strong>CAM</strong> (sukulenty pustynne, np. ananas, grubosz, opuncja) minimalizują fotorespirację przez wstępne wiązanie CO₂ przez <strong>karboksylazę PEP</strong>, która ma bardzo duże powinowactwo do HCO₃⁻ i <em>nie wykazuje powinowactwa do O₂</em>. W szlaku <strong>C4</strong> występuje rozdział przestrzenny (anatomia wieńcowa typu Kranz): w komórkach miękiszu asymilacyjnego powstaje 4-węglowy szczawiooctan → jabłczan, transportowany do komórek pochwy okołowiązkowej, gdzie ulega dekarboksylacji, stężając CO₂ wokół RuBisCO w cyklu Calvina. W szlaku <strong>CAM</strong> zachodzi rozdział czasowy w tej samej komórce: <em>w nocy</em> otwarte szparki wpuszczają CO₂ wiązany do jabłczanu magazynowanego w wakuoli, natomiast <em>za dnia</em> szparki zamykają się dla ochrony przed transpiracją, a jabłczan uwalnia CO₂ bezpośrednio do cyklu Calvina zasilanego przez ATP i NADPH z fazy jasnej.",
        ],
        keyTakeaways: [
          "W chemosyntezie substrat nieorganiczny (NH₃, NO₂⁻, H₂S, H₂, Fe²⁺) jest dawcą elektronów i źródłem energii do syntezy ATP/NADH, a nie źródłem atomów węgla — węgiel pochodzi z CO₂.",
          "Fotorespiracja nasila się w upale i przy zamkniętych szparkach (niski stosunek CO₂/O₂), ponieważ RuBisCO wiąże O₂ zamiast CO₂ i nie produkuje cukrów ani ATP.",
          "Karboksylaza PEP u roślin C4 i CAM nie reaguje z tlenem: u C4 fazy są rozdzielone przestrzennie (miękisz vs pochwa okołowiązkowa), a u CAM czasowo (noc vs dzień).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Bakterie nitryfikacyjne przeprowadzają chemosyntezę w warunkach beztlenowych, redukując azotany do azotu atmosferycznego.",
            correctAnswer:
              "Bakterie nitryfikacyjne to chemoautotrofy tlenowe utleniające kolejno NH₃/NH₄⁺ do NO₂⁻ i NO₃⁻; redukcja NO₃⁻ do N₂ w warunkach beztlenowych to denitryfikacja przeprowadzana przez bakterie heterotroficzne.",
            examinerReason:
              "Częste mylenie chemosyntetyzujących nitryfikantów tlenowych z heterotroficznymi denitryfikantami beztlenowymi na schematach obiegu azotu.",
          },
          {
            wrongAnswer:
              "Rośliny typu CAM przeprowadzają cały cykl Calvina nocą, ponieważ wtedy mają otwarte aparaty szparkowe.",
            correctAnswer:
              "Nocą rośliny CAM jedynie wiążą CO₂ w postaci jabłczanu gromadzonego w wakuoli; właściwy cykl Calvina zachodzi za dnia przy zamkniętych szparkach, bo wymaga ATP i NADPH z fazy jasnej zależnej od światła.",
            examinerReason:
              "Pominięcie zależności cyklu Calvina od produktów fazy jasnej (ATP i NADPH), które powstają wyłącznie na świetle.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m9-l1-tf",
            type: "tf",
            statement:
              "Zarówno w fotosyntezie roślin, jak i w chemosyntezie bakterii nitryfikacyjnych końcowym etapem prowadzącym do powstania trioz i glukozy jest redukcja CO₂ przy udziale ATP oraz siły redukcyjnej (NADPH lub NADH).",
            isTrue: true,
            explanation:
              "Prawda — oba procesy różnią się pierwotnym źródłem energii do wytworzenia ATP i zredukowanych dinukleotydów (światło vs utlenianie związków nieorganicznych), lecz sama redukcja węgla z CO₂ opiera się na cyklu Calvina.",
          },
          {
            id: "bio-m9-l1-mcq",
            type: "mcq",
            question:
              "W upalny, suchy dzień w liściu pszenicy (C3) i kukurydzy (C4) aparaty szparkowe ulegają częściowemu przymknięciu. Dlaczego wydajność asymilacji CO₂ u kukurydzy spada wówczas znacznie słabiej niż u pszenicy?",
            options: [
              "Kukurydza pobiera CO₂ wyłącznie przez korzenie w postaci jonów węglanowych.",
              "W komórkach miękiszu kukurydzy działa karboksylaza PEP pozbawiona aktywności oksygenazowej, która dostarcza i zagęszcza CO₂ wokół RuBisCO w pochwach okołowiązkowych.",
              "RuBisCO u kukurydzy zostało zastąpione przez enzymy cyklu Krebsa odporne na tlen.",
              "Kukurydza otwiera aparaty szparkowe wyłącznie nocą, magazynując kwas jabłkowy w wakuolach.",
            ],
            correctIndex: 1,
            explanation:
              "Szlak C4 za pomocą karboksylazy PEP aktywnie pompuje i stęża CO₂ w komórkach pochwy okołowiązkowej, dzięki czemu RuBisCO pracuje tam w środowisku bogatym w CO₂ i fotorespiracja jest znikoma.",
          },
          {
            id: "bio-m9-l1-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyjaśnij, dlaczego długotrwała susza w słoneczny, upalny dzień prowadzi u roślin typu C3 do gwałtownego nasilenia fotorespiracji i spadku przyrostu biomasy.",
            modelAnswer:
              "Susza powoduje zamknięcie aparatów szparkowych w celu ograniczenia transpiracji, co odcina dopływ CO₂ z atmosfery do wnętrza liścia i jednocześnie uniemożliwia ujście O₂ powstającego w fazie jasnej fotosyntezy. Przy niskim stężeniu CO₂ i wysokim O₂ oraz podwyższonej temperaturze enzym RuBisCO zamiast karboksylacji katalizuje przyłączanie O₂ do RuBP (fotorespirację), co zmniejsza produkcję trioz i zużywa energię bez wytworzenia cukrów.",
            rubricChecklist: [
              "wskazano zamknięcie aparatów szparkowych w odpowiedzi na suszę i spadek stężenia CO₂ przy wzroście stężenia O₂ w liściu",
              "wskazano przyłączanie O₂ zamiast CO₂ przez enzym RuBisCO (aktywność oksygenazowa)",
              "powiązano fotorespirację z utratą węgla/energii i zahamowaniem syntezy cukrów (przyrostu biomasy)",
            ],
          },
        ],
        audioSummaryScript:
          "Chemosynteza przebiega w dwóch etapach wyłącznie u niektórych bakterii i archeonów bez udziału światła. Najpierw chemoautotrof utlenia zredukowany związek nieorganiczny, na przykład amoniak u Nitrosomonas, azotyn u Nitrobacter, siarkowodór lub wodór, uzyskując energię w postaci ATP oraz siłę redukcyjną NADH. Następnie wykorzystuje te nośniki w cyklu Calvina do redukcji dwutlenku węgla do cukrów. W fotorespiracji roślin C3 enzym RuBisCO w upale i przy niskim stężeniu dwutlenku węgla wiąże tlen zamiast dwutlenku węgla, tracąc energię. Rośliny C4 i CAM rozwiązują ten problem, wstępnie wiążąc węgiel przez karboksylazę PEP, która nie reaguje z tlenem.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2023 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2023-maj-f2023",
            taskHint:
              "Zad. 7: porównanie szlaku fotosyntezy C3, C4 i CAM oraz aktywność RuBisCO",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2018 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2018-maj-f2015",
            taskHint:
              "Zad. 5: chemosynteza u bakterii nitryfikacyjnych i źródło energii dla redukcji CO₂",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m9-l2",
        title:
          "Budowa pierwotna i wtórna korzenia oraz łodygi roślin (kambium, felogen, słoje roczne, wiązki przewodzące)",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 2–4 pkt (przekroje mikroskopowe)",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-37-ped-budowa-i-funkcje-lodygi",
        relatedChapter: {
          label: "Pęd — budowa i funkcje łodygi oraz korzenia (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-37-ped-budowa-i-funkcje-lodygi",
        },
        summary:
          "Rozpoznawanie przekrojów korzenia i łodygi (jedno- vs dwuliścienne), rola śródskórni z pasemkami Caspary’ego i okolnicy, typy wiązek przewodzących oraz przyrost wtórny na grubość z udziałem kambium i felogenu.",
        coreExplanation: [
          "W <strong>budowie pierwotnej korzenia</strong> od zewnątrz leży jednowarstwowa <strong>ryzoderma</strong> (skórka z włośnikami bez kutykuli, chłonąca wodę i sole), szeroka <strong>kora pierwotna</strong> z miękiszem spichrzowym zakończona od wewnątrz warstwą <strong>śródskórni (endodermy)</strong>. Jej komórki mają w ścianach poprzecznych i promienistych zgrubienia z suberyny i ligniny — <strong>pasemka Caspary’ego</strong>, które blokują bierny transport wody i jonów drogą apoplastową, wymuszając przejście przez selektywnie przepuszczalną błonę komórkową (symplast) i kontrolę składu roztworu trafiającego do walca osiowego. Pod śródskórnią leży warstwa twórcza — <strong>okolnica (perycykl)</strong> dająca początek korzeniom bocznym i części miazgi wtórnej, a w centrum znajduje się pojedyncza, <strong>promienista wiązka przewodząca</strong> (ramiona ksylemu ułożone gwiaździście, między nimi pasma floemu; u jednoliściennych w samym środku bywa rdzeń miękiszowy i liczniejsze pasma drewna).",
          "W <strong>budowie pierwotnej łodygi</strong> powierzchnię okrywa epiderma z kutykulą i aparatami szparkowymi, a układ wiązek przewodzących w walcu osiowym ostro odróżnia klasy okrytonasiennych. U <strong>dwuliściennych</strong> (i nagonasiennych) wiązki są <strong>kolateralne otwarte</strong> (łyko na zewnątrz, drewno do środka, rozdzielone warstwą twórczą — <strong>kambium wiązkowym</strong>) i ułożone regularnie w jeden <strong>pierścień</strong> wokół miękiszowego rdzenia. U <strong>jednoliściennych</strong> (np. kukurydza, pszenica) wiązki są <strong>kolateralne zamknięte</strong> (brak kambium — brak przyrostu wtórnego na grubość!) i są <strong>rozproszone</strong> w miękiszu zasadniczym na całym przekroju łodygi, bez wyraźnego podziału na korę pierwotną i rdzeń.",
          "<strong>Przyrost wtórny na grubość</strong> u nagonasiennych i większości dwuliściennych zachodzi dzięki dwóm merystemom bocznym (wtórnym). Pierwszy to <strong>kambium (miazga twórcza)</strong>, które zamyka się w pełny pierścień i produkuje <strong>drewno wtórne (ksylem)</strong> do wnętrza organu oraz znacznie cieńszą warstwę <strong>łyka wtórnego (floemu)</strong> na zewnątrz. W klimacie umiarkowanym powstają <strong>słoje roczne przyrostu drewna</strong>: wiosną kambium tworzy duże, szerokie naczynia lub cewki o cienkich ścianach (drewno wczesne — jasne, sprawne przewodzenie), a późnym latem komórki drobne i grubościenne (drewno późne — ciemne, funkcja wzmacniająca). Drugi merystem, <strong>felogen (miazga korkotwórcza)</strong>, różnicuje się pod skórką z komórek miękiszu lub okolnicy i wytwarza na zewnątrz martwe, skorkowaciałe komórki <strong>korka (fellemu)</strong> z przetchlinkami do wymiany gazowej, a do wewnątrz żywy miękisz zwany <strong>felodermą</strong> — cały ten wtórny zespół okrywający tworzy <strong>korkowicę (perydermę)</strong> zastępującą pękającą epidermę.",
        ],
        keyTakeaways: [
          "Korzeń pierwotny ma pojedynczą wiązkę promienistą i śródskórnię z pasemkami Caspary’ego; łodyga ma wiązki kolateralne (w pierścieniu u dwuliściennych, rozproszone u jednoliściennych).",
          "Kambium odkłada drewno do ŚRODKA i łyko na ZEWNĄTRZ; felogen odkłada korek na ZEWNĄTRZ i felodermę do ŚRODKA.",
          "Słoje roczne to warstwy drewna (ksylemu) wtórnego: granica między drobnym drewnem późnym z ubiegłego roku a szerokim drewnem wczesnym z nowej wiosny pozwala określić wiek pnia.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W pniu starego drzewa warstwa łyka wtórnego jest grubsza od drewna wtórnego i to na podstawie słojów łyka liczy się wiek drzewa.",
            correctAnswer:
              "Kambium odkłada wielokrotnie więcej drewna wtórnego (do środka) niż łyka wtórnego (na zewnątrz); to drewno buduje trzon pnia i tworzy słoje roczne, a stare warstwy łyka są zgniatane i zrzucane w obrębie martwicy korkowej.",
            examinerReason:
              "Odwrócenie kierunku pracy kambium lub błędne przypisanie słojów rocznych do łyka bądź korka.",
          },
          {
            wrongAnswer:
              "Pasemka Caspary’ego w śródskórni korzenia całkowicie zatrzymują transport wody do walca osiowego podczas suszy.",
            correctAnswer:
              "Pasemka Caspary’ego nie blokują wody całkowicie — zamykają jedynie drogę apoplastową (przez ściany komórkowe), zmuszając wodę i sole mineralne do przejścia przez błonę komórkową endodermy (drogę symplastową/transbłonową), co umożliwia selektywną kontrolę jonów.",
            examinerReason:
              "Uproszczenie prowadzące do utraty punktu: trzeba wskazać blokadę apoplastu i wymuszenie przejścia przez błony/cytoplazmę śródskórni.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m9-l2-tf",
            type: "tf",
            statement:
              "Na przekroju poprzecznym łodygi rośliny jednoliściennej wiązki przewodzące mają budowę kolateralną zamkniętą (bez kambium) i są rozmieszczone nieregularnie na całym przekroju w miękiszu zasadniczym.",
            isTrue: true,
            explanation:
              "Prawda — brak kambium w wiązkach zamkniętych jest bezpośrednią przyczyną braku typowego przyrostu wtórnego na grubość u większości jednoliściennych.",
          },
          {
            id: "bio-m9-l2-mcq",
            type: "mcq",
            question:
              "Usunięcie pierścienia kory wraz z łykiem wtórnym i kambium wokół całego pnia drzewa (obrączkowanie) nie powoduje natychmiastowego zwiędnięcia liści, lecz prowadzi do śmierci drzewa po kilku miesiącach. Które wyjaśnienie jest poprawne?",
            options: [
              "Woda z solami płynie nadal nienaruszonym drewnem do korony, lecz asymilaty z liści nie docierają łykiem do korzeni, które zamierają z głodu.",
              "Zniszczenie korka uniemożliwia fotosyntezę w pniu i przerywa transport tlenu w dół przez naczynia.",
              "Bez łyka korzenie przestają pobierać wodę osmotycznie z powodu zaniku pasemek Caspary’ego.",
              "Kambium bez korka natychmiast przekształca się w drewno późne i zamyka przetchlinki.",
            ],
            correctIndex: 0,
            explanation:
              "Wnętrze pnia (drewno) pozostaje początkowo drożne dla prądu transpiracyjnego, natomiast przerwanie położonego na zewnątrz od kambium łyka odcina dopływ sacharozy do korzeni.",
          },
          {
            id: "bio-m9-l2-open",
            type: "open-rubric",
            operationalVerb: "Porównaj i wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Na podstawie analizy przekroju poprzecznego młodego korzenia rośliny dwuliściennej wyjaśnij rolę pasemek Caspary’ego w śródskórni oraz wskaż tkankę, z której powstają korzenie boczne.",
            modelAnswer:
              "Pasemka Caspary’ego to wysycone suberyną i ligniną nieprzepuszczalne pasma w ścianach komórek śródskórni, które blokują bierny przepływ roztworu drogą apoplastową i zmuszają wodę z jonami do przejścia przez selektywnie przepuszczalne błony komórek endodermy do walca osiowego. Korzenie boczne powstają endogennie z komórek okolnicy (perycyklu) leżącej bezpośrednio pod śródskórnią.",
            rubricChecklist: [
              "wskazano zablokowanie drogi apoplastowej (przez ściany komórkowe) przez nieprzepuszczalne pasemka Caspary’ego",
              "wskazano wymuszenie transportu przez błony komórkowe / symplast, co zapewnia selekcję pobieranych jonów",
              "poprawnie podano okolnicę (perycykl) jako tkankę dającą początek korzeniom bocznym",
            ],
          },
        ],
        audioSummaryScript:
          "W budowie pierwotnej korzeń ma pojedynczą wiązkę promienistą z centralnym walcem ograniczonym śródskórnią z pasemkami Caspary’ego, które wymuszają kontrolę transportu wody przez błony komórkowe. Łodyga dwuliściennych zawiera wiązki otwarte ułożone w pierścień z kambium między drewnem a łykiem, natomiast jednoliścienne mają wiązki zamknięte rozproszone bez przyrostu wtórnego. Podczas przyrostu wtórnego na grubość kambium odkłada drewno wtórne do wewnątrz i łyko wtórne na zewnątrz, tworząc słoje roczne zależne od aktywności wiosennej i letniej. Jednocześnie felogen na obwodzie wytwarza korek na zewnątrz i felodermę do środka, budując wtórną okrywę zwaną korkowicą.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2022 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2022-maj-f2015",
            taskHint:
              "Zad. 9: rozpoznanie przekroju pierwotnego korzenia i roli śródskórni z pasemkami Caspary’ego",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2016 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2016-maj-f2015",
            taskHint:
              "Zad. 10: porównanie wiązek przewodzących oraz przyrostu wtórnego łodygi i korzenia",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m9-l3",
        title:
          "Fotoperiodyzm, fitochrom (Pr/Pfr), wernalizacja i mechanizm pracy aparatów szparkowych (K⁺, ABA)",
        estimatedMinutes: 13,
        examWeightLabel: "Pewniak CKE • 2–3 pkt (doświadczenia roślinne)",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-79-fotoperiodyzm-i-kontrola-kwitnienia-roslin",
        relatedChapter: {
          label:
            "Fotoperiodyzm, fitochrom i kontrola kwitnienia roślin (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-79-fotoperiodyzm-i-kontrola-kwitnienia-roslin",
        },
        summary:
          "Reakcja fotoperiodyczna roślin dnia długiego (LDP), krótkiego (SDP) i neutralnych na długość nieprzerwanej nocy, przełącznik fitochromowy Pr/Pfr, rola chłodu w wernalizacji oraz osmotyczny mechanizm otwierania i zamykania szparek.",
        coreExplanation: [
          "<strong>Fotoperiodyzm</strong> to reakcja roślin na dobowe zmiany długości światła i ciemności, regulująca m.in. zakwitanie. Kluczowym parametrem nie jest sama długość dnia, lecz <strong>długość nieprzerwanej nocy</strong> (okresu ciemności krytycznej). <strong>Rośliny dnia krótkiego (SDP)</strong>, np. chryzantema, soja, zakwitają, gdy nieprzerwana noc jest <em>dłuższa</em> od krytycznej (przerwanie nocy krótkim błyskiem światła uniemożliwia im kwitnienie!). <strong>Rośliny dnia długiego (LDP)</strong>, np. szpinak, pszenica ozima, zakwitają, gdy noc jest <em>krótsza</em> od krytycznej (przerwanie długiej nocy błyskiem światła czerwonego <strong>indukuje</strong> u nich kwitnienie). Rośliny neutralne (np. pomidor, mniszek) zakwitają niezależnie od fotoperiodu po osiągnięciu odpowiedniego stadium rozwoju.",
          "Fotoreceptorem mierzącym długość ciemności jest białkowy barwnik <strong>fitochrom</strong> występujący w dwóch wzajemnie przekształcalnych formach: <strong>Pr</strong> (nieaktywnej, pochłaniającej czerwień ok. 660 nm) oraz <strong>Pfr</strong> (biologicznie aktywnej, pochłaniającej daleką czerwień ok. 730 nm). W świetle dziennym (bogatym w czerwień 660 nm) Pr szybko przechodzi w aktywne <strong>Pfr</strong>; w ciemności lub po naświetleniu daleką czerwienią (730 nm) Pfr stopniowo wraca do Pr. Wysokie stężenie Pfr pod koniec krótkiej nocy stymuluje kwitnienie LDP (i hamuje SDP), natomiast dopiero długi okres ciemności pozwala na spadek Pfr poniżej progu, znosząc hamowanie kwitnienia u SDP (o ostatecznym efekcie decyduje <em>ostatni</em> błysk: czerwień → Pfr, daleka czerwień → Pr). Wiele gatunków dwuletnich i zbóż ozimych wymaga ponadto <strong>wernalizacji</strong> — wielotygodniowego działania niskich temperatur (0–5 °C) przed indukcją kwitnienia, co zapobiega zakwitnięciu tuż przed zimą.",
          "<strong>Aparaty szparkowe</strong> regulują wymianę gazową i transpirację poprzez zmianę <strong>turgoru</strong> dwóch komórek szparkowych o nierównomiernie zgrubiałych ścianach komórkowych (ściana od strony szpary grubsza i mało rozciągliwa) oraz promienistym ułożeniu mikrofibryli celulozy. <strong>Otwarcie szparki</strong> (np. pod wpływem światła niebieskiego i niskiego stężenia CO₂ w liściu): pompa protonowa H⁺-ATPaza w błonie komórek szparkowych aktywnie wypompowuje H⁺ na zewnątrz, generując gradient elektrochemiczny napędzający napływ jonów <strong>K⁺</strong> (oraz Cl⁻ i syntezę jabłczanu). Wzrost stężenia osmotycznego obniża potencjał wody w komórkach szparkowych → woda napływa osmotycznie z sąsiednich komórek epidermy → wzrost turgoru wygina zewnętrzne cieńsze ściany na zewnątrz i rozwiera szparę. <strong>Zamknięcie szparki w stresie suszy</strong> wywołuje hormon <strong>kwas abscysynowy (ABA)</strong> syntetyzowany w odwodnionych korzeniach i liściach: ABA uruchamia otwarcie kanałów anionowych i wypływ <strong>K⁺</strong> z komórek szparkowych → potencjał wody rośnie → woda wypływa na zewnątrz → spadek turgoru zamyka szparę.",
        ],
        keyTakeaways: [
          "O zakwitaniu decyduje długość NIEPRZERWANEJ NOCY oraz forma fitochromu po ostatnim błysku światła (660 nm → aktywne Pfr; 730 nm → nieaktywne Pr).",
          "Przerwanie długiej nocy błyskiem czerwieni (660 nm) blokuje kwitnienie roślin dnia krótkiego (SDP) i pobudza rośliny dnia długiego (LDP); natychmiastowy błysk dalekiej czerwieni (730 nm) odwraca ten efekt.",
          "Otwieranie szparek: aktywne pompowanie H⁺ na zewnątrz → napływ K⁺ → spadek potencjału wody → napływ H₂O → wzrost turgoru; ABA w suszy odwraca proces przez wypływ K⁺.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Roślina dnia krótkiego nie zakwitnie, jeśli po krótkim błysku światła czerwonego w środku długiej nocy otrzyma natychmiast błysk dalekiej czerwieni.",
            correctAnswer:
              "O reakcji decyduje ostatni impuls świetlny: czerwień tworzy aktywne Pfr (hamujące SDP), ale natychmiastowy błysk dalekiej czerwieni (730 nm) przekształca Pfr z powrotem w nieaktywne Pr, dzięki czemu roślina dnia krótkiego zakwitnie tak jak w nieprzerwanej nocy.",
            examinerReason:
              "Najczęstsza pułapka maturalna na klasycznych schematach z sekwencją błysków R / FR / R / FR przerywających ciemność.",
          },
          {
            wrongAnswer:
              "Podczas otwierania aparatu szparkowego komórki szparkowe aktywnie pompują do środka wodę za pomocą akwaporyn z udziałem ATP.",
            correctAnswer:
              "Woda zawsze wnika do komórek szparkowych biernie na drodze osmozy (przez dwuwarstwę i akwaporyny) zgodnie z gradientem potencjału wody; ATP zużywa wyłącznie pompa protonowa H⁺-ATPaza napędzająca akumulację jonów K⁺.",
            examinerReason:
              "Przypisywanie transportu aktywnego wodzie zamiast pompowaniu H⁺ i napływowi jonów K⁺ obniżających potencjał osmotyczny.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m9-l3-tf",
            type: "tf",
            statement:
              "Zastosowanie błysku światła czerwonego (660 nm), a tuż po nim błysku dalekiej czerwieni (730 nm) w środku długiej nocy spowoduje zakwitnięcie rośliny dnia krótkiego (SDP), lecz nie wywoła zakwitnięcia rośliny dnia długiego (LDP).",
            isTrue: true,
            explanation:
              "Prawda — ostatni błysk dalekiej czerwieni przywraca fitochrom do formy Pr (jak w zwykłej długiej nocy), co umożliwia kwitnienie SDP i blokuje kwitnienie LDP.",
          },
          {
            id: "bio-m9-l3-mcq",
            type: "mcq",
            question:
              "W doświadczeniu na liście rośliny lądowej podano kwas abscysynowy (ABA) w warunkach pełnego oświetlenia. Która sekwencja zdarzeń opisuje właściwą reakcję komórek szparkowych?",
            options: [
              "Wypływ jonów K⁺ i anionów z komórek szparkowych → wzrost potencjału wody w ich wnętrzu → osmotyczny odpływ wody → spadek turgoru i zamknięcie szparki.",
              "Napływ jonów K⁺ do komórek szparkowych → spadek potencjału wody → napływ wody i pełne rozwarcie szparki.",
              "Aktywacja H⁺-ATPazy i synteza giberelin → rozciągnięcie ściany przy szparze i jej otwarcie.",
              "Depolimeryzacja mikrofibryli celulozy w ścianie zewnętrznej → trwałe otwarcie aparatu szparkowego.",
            ],
            correctIndex: 0,
            explanation:
              "ABA jest hormonem stresu wodnego: indukuje wypływ K⁺ i Cl⁻ z komórek szparkowych, co podnosi ich potencjał wody, powoduje osmotyczny wypływ wody, spadek turgoru i zamknięcie szpary.",
          },
          {
            id: "bio-m9-l3-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij, jakie znaczenie adaptacyjne dla roślin dwuletnich i zbóż ozimych strefy umiarkowanej ma zjawisko wernalizacji.",
            modelAnswer:
              "Konieczność przejścia długiego okresu niskich temperatur (chłodu zimowego) przed wejściem w fazę generatywną zapobiega zakwitnięciu rośliny w cieplejszych dniach jesieni, kiedy kwiaty i zawiązywane nasiona zostałyby zniszczone przez nadchodzące mrozy, i synchronizuje kwitnienie z wiosną.",
            rubricChecklist: [
              "wskazano konieczność działania niskich temperatur (okresu chłodu/zimy) do zainicjowania kwitnienia",
              "wskazano ochronę przed przedwczesnym zakwitnięciem jesienią i przemarznięciem kwiatów/nasion",
              "powiązano mechanizm z przeżyciem i rozrodem w sprzyjających warunkach wiosennych",
            ],
          },
        ],
        audioSummaryScript:
          "Fotoperiodyzm zależy bezpośrednio od długości nieprzerwanej nocy, a nie dnia, co rejestruje barwnik białkowy fitochrom występujący w dwóch formach. Światło czerwone przekształca nieaktywną formę Pr w aktywną Pfr, natomiast daleka czerwień oraz ciemność przywracają formę Pr. Wysoki poziom Pfr po krótkiej nocy pobudza kwitnienie roślin dnia długiego, ale hamuje rośliny dnia krótkiego, które zakwitają dopiero po długiej nieprzerwanej nocy. Część gatunków wymaga wcześniej wernalizacji, czyli długotrwałego chłodu. Otwarcie szparek napędza aktywny napływ jonów potasowych i wody do komórek szparkowych, natomiast w suszy hormon ABA powoduje wypływ potasu i zamknięcie szpary.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2021 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2021-maj-f2015",
            taskHint:
              "Zad. 10: doświadczenie z fitochromem (światło czerwone i daleka czerwień) u roślin LDP i SDP",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2019 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2019-maj-f2015",
            taskHint:
              "Zad. 9: rola jonów K⁺ i kwasu abscysynowego (ABA) w ruchach aparatów szparkowych",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m9-l4",
        title:
          "Pełne cykle rozwojowe pasożytów (tasiemce, motylica, glista, zarodziec) i przeobrażenia owadów (zupełne vs niezupełne)",
        estimatedMinutes: 16,
        examWeightLabel: "Pewniak CKE • 2–4 pkt (schematy cykli)",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-106-przystosowania-tasiemcow-do-pasozytnictwa-oraz-znaczenie-plazincow",
        relatedChapter: {
          label:
            "Przystosowania tasiemców do pasożytnictwa oraz cykle pasożytów (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-106-przystosowania-tasiemcow-do-pasozytnictwa-oraz-znaczenie-plazincow",
        },
        summary:
          "Rozróżnianie żywiciela ostatecznego i pośredniego, postaci inwazyjnych i dróg zarażenia (tasiemiec uzbrojony/nieuzbrojony/bąblowiec, motylica wątrobowa, glista ludzka, owsik, włosień, zarodziec malarii) oraz przeobrażenie zupełne vs niezupełne u stawonogów.",
        coreExplanation: [
          "W pasożytnictwie definicja żywiciela jest bezwzględna: <strong>żywiciel ostateczny</strong> to organizm, w którym pasożyt osiąga dojrzałość i <strong>rozmnaża się płciowo</strong> (wytwarza gamety/jaja zapłodnione), natomiast <strong>żywiciel pośredni</strong> gości stadia larwalne lub formy rozmnażające się <strong>bezpłciowo</strong>. U <strong>tasiemca nieuzbrojonego</strong> (<em>Taenia saginata</em>) i <strong>uzbrojonego</strong> (<em>Taenia solium</em>) żywicielem ostatecznym jest człowiek (postać dorosła w jelicie cienkim, brak układu pokarmowego — wchłania pokarm całą powierzchnią oskórka z mikrokosmkami, oddycha beztlenowo). Człowiek zaraża się, zjadając surowe mięso z <strong>wągrem</strong> (bydło dla nieuzbrojonego, świnia dla uzbrojonego — żywiciele pośredni zjadający jaja → onkosfera → wągier w mięśniach). Wyjątkowo w przypadku <em>T. solium</em> oraz szczególnie groźnego <strong>tasiemca bąblowca</strong> (<em>Echinococcus granulosus</em>, żywiciel ostateczny: pies, wilk, lis) człowiek może po połknięciu jaj (np. z niemytych jagód lub sierści psa) stać się <strong>przypadkowym żywicielem pośrednim</strong> (wągrzyca mózgu/oka lub torbiel bąblowcowa wątroby i płuc).",
          "U <strong>motylicy wątrobowej</strong> (<em>Fasciola hepatica</em>) żywicielem ostatecznym są przeżuwacze (np. bydło, owce, rzadziej człowiek — dorosła motylica w przewodach żółciowych wątroby), a pośrednim ślimak <strong>błotniarka moczarowa</strong> (w wodzie: z jaja dziwadło/miracidium → w ślimaku sporocysta, redia i cerkaria rozmnażające się bezpłciowo → na trawach <strong>metacerkaria</strong> będąca stadium inwazyjnym po zjedzeniu z rośliną). <strong>Glista ludzka</strong> (<em>Ascaris lumbricoides</em> — nicień rozdzielnopłciowy) ma cykl <strong>prosty, bez żywiciela pośredniego</strong>: jaja z kałem wymagają tlenu w glebie do wykształcenia larwy inwazyjnej (źródło: nieumyte warzywa, woda); po połknięciu larwa przebija ścianę jelita i z krwią wędruje przez wątrobę i <strong>płuca</strong> (dojrzewa tlenowo w pęcherzykach płucnych), skąd jest odkrztuszana i połykana z powrotem do jelita. U <strong>zarodźca malarii</strong> (<em>Plasmodium</em>) żywicielem ostatecznym jest samica <strong>komara widliszka</strong> (<em>Anopheles</em> — rozmnażanie płciowe i powstanie sporozoitów w gruczołach ślinowych), a człowiek jest żywicielem pośrednim (rozmnażanie bezpłciowe — schizogonia najpierw w hepatocytach wątroby, potem w erytrocytach, których cykliczny rozpad wywołuje napady gorączki).",
          "U owadów wyróżnia się dwa główne typy rozwoju pozazarodkowego: <strong>przeobrażenie zupełne (holometabolia)</strong> — jajo → <strong>larwa</strong> (np. gąsienica, pędrak, czerw, o odmiennym aparacie gębowym i diecie niż imago) → nieruchoma, niepobierająca pokarmu <strong>poczwarka</strong> (gruntowna przebudowa tkanek — histoliza i histogeneza) → <strong>imago</strong> (chrząszcze, motyle, muchówki, błonkówki). Rozdział nisz pokarmowych larwy i imago eliminuje konkurencję wewnątrzgatunkową. <strong>Przeobrażenie niezupełne (hemimetabolia)</strong> obejmuje stadia: jajo → kolejne stadia <strong>larwy/nimfy</strong> (przypominające miniaturę dorosłego, zwykle bez skrzydeł i dojrzałych narządów rozrodczych, z kolejnymi linieniami) → <strong>imago</strong>, bez stadium poczwarki (prostsze owady, np. prostoskrzydłe — szarańcza, pluskwiaki, ważki, karaczany).",
        ],
        keyTakeaways: [
          "Żywiciel ostateczny = rozród płciowy pasożyta (komar widliszek dla zarodźca malarii, pies/lis dla bąblowca, człowiek dla tasiemca nieuzbrojonego).",
          "Glista ludzka nie ma żywiciela pośredniego, ale jej jaja muszą dojrzewać tlenowo w glebie, a larwy odbywają wędrówkę przez pęcherzyki płucne.",
          "Przeobrażenie zupełne ma stadium POCZWARKI i całkowicie różne nisze larwy oraz imago; niezupełne przebiega bez poczwarki przez kolejne linienia nimf.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Człowiek jest żywicielem ostatecznym zarodźca malarii (Plasmodium), ponieważ to u człowieka występują groźne objawy choroby.",
            correctAnswer:
              "Żywicielem ostatecznym zarodźca malarii jest samica komara widliszka (tam zachodzi rozmnażanie płciowe — zapłodnienie gametocytów), a człowiek jest żywicielem pośrednim (wyłącznie podziały bezpłciowe w wątrobie i erytrocytach).",
            examinerReason:
              "Klasyczna pułapka CKE: przypisywanie roli żywiciela ostatecznego człowiekowi na podstawie ciężkości objawów klinicznych, zamiast definicji miejsca rozrodu płciowego.",
          },
          {
            wrongAnswer:
              "Człowiek zaraża się tasiemcem bąblowcem poprzez zjedzenie niedogotowanego mięsa wołowego zawierającego wągry.",
            correctAnswer:
              "Wągry w wołowinie to źródło zarażenia tasiemcem nieuzbrojonym (człowiek = żywiciel ostateczny); bąblowicą człowiek zaraża się po połknięciu jaj z kału psa lub lisa (np. na nieumytych owocach leśnych), stając się żywicielem pośrednim.",
            examinerReason:
              "Mylenie dróg inwazji i statusu żywiciela między tasiemcem nieuzbrojonym/uzbrojonym a bąblowcem.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m9-l4-tf",
            type: "tf",
            statement:
              "Obecność stadium poczwarki w cyklu rozwojowym motyli i chrząszczy umożliwia głęboką przebudowę narządów (w tym zmianę aparatu gębowego), co zmniejsza konkurencję o pokarm między larwami a postaciami dorosłymi (imago).",
            isTrue: true,
            explanation:
              "Prawda — np. gąsienica motyla ma aparat gębowy gryzący i zjada liście, a imago ma ssawkę i spija nektar.",
          },
          {
            id: "bio-m9-l4-mcq",
            type: "mcq",
            question:
              "Które zestawienie prawidłowo łączy pasożyta, postać inwazyjną dla człowieka oraz sposób uniknięcia zarażenia?",
            options: [
              "Glista ludzka — jajo z larwą inwazyjną — dokładne mycie warzyw i owoców mających kontakt z glebą oraz mycie rąk.",
              "Tasiemiec nieuzbrojony — onkosfera z sierści psa — odrobaczanie psów i unikanie jedzenia niemytych jagód.",
              "Motylica wątrobowa — sporozoit — stosowanie moskitier i repelentów przeciw komarom.",
              "Tasiemiec bąblowiec — wągier w mięsie wieprzowym — badanie weterynaryjne i wysoka obróbka termiczna wieprzowiny.",
            ],
            correctIndex: 0,
            explanation:
              "Glista ludzka przenosi się przez jaja z larwą inwazyjną dojrzałe w glebie (brudne warzywa/woda). Bąblowiec przenosi się przez jaja z kału drapieżników, tasiemiec nieuzbrojony przez wągry w wołowinie, a motylica przez metacerkarie na roślinach wodnych.",
          },
          {
            id: "bio-m9-l4-open",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–2 pkt",
            prompt:
              "Podaj dwie cechy budowy lub fizjologii tasiemca (np. tasiemca uzbrojonego) oraz wyjaśnij, w jaki sposób każda z nich stanowi przystosowanie do pasożytnictwa w jelicie cienkim kręgowca.",
            modelAnswer:
              "1. Obecność narządów czepnych na główce (przyssawki i wieniec haczyków u T. solium) umożliwia trwałe zakotwiczenie w ścianie jelita i chroni przed usunięciem przez ruchy perystaltyczne oraz treść pokarmową. 2. Gruby oskórek (tegument) z mikrokosmkami i glikokaliksem odporny na enzymy trawienne chroni pasożyta przed strawieniem oraz zwiększa powierzchnię wchłaniania gotowych substancji odżywczych z jelita mimo braku układu pokarmowego.",
            rubricChecklist: [
              "wskazano pierwszą cechę (np. przyssawki/haczyki, lub zanik układu pokarmowego i wchłanianie całą powierzchnią ciała, lub hermafrodytyzm/ogromna płodność, lub oddychanie beztlenowe)",
              "poprawnie wyjaśniono przystosowawczą funkcję pierwszej cechy w środowisku jelita",
              "wskazano drugą odrębną cechę i poprawnie wyjaśniono jej funkcję przystosowawczą (np. oskórek odporny na enzymy, beztlenowy metabolizm przy braku O₂ w jelicie, człony wypełnione jajami zwiększające szansę na zamknięcie cyklu)",
            ],
          },
        ],
        audioSummaryScript:
          "W cyklach pasożytów kluczowe jest odróżnienie żywiciela ostatecznego, w którym pasożyt rozmnaża się płciowo, od pośredniego, gdzie rozwijają się larwy lub zachodzi rozród bezpłciowy. Dla tasiemca uzbrojonego i nieuzbrojonego człowiek jest żywicielem ostatecznym, zarażającym się wągrami z niedogotowanego mięsa, natomiast dla bąblowca człowiek staje się przypadkowym żywicielem pośrednim. Motylica wątrobowa krąży między bydłem a błotniarką moczarową, zaś glista ludzka ma cykl bez żywiciela pośredniego, wymagający jednak tlenowego dojrzewania jaj w glebie i wędrówki larw przez płuca. Zarodziec malarii rozmnaża się płciowo w komarze widliszku. U owadów przeobrażenie zupełne obejmuje poczwarkę, a niezupełne przechodzi przez stadia nimf.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2024 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2024-maj-f2023",
            taskHint:
              "Zad. 9: cykle rozwojowe pasożytów, żywiciel ostateczny vs pośredni i profilaktyka",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2020 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2020-maj-f2015",
            taskHint:
              "Zad. 10: przeobrażenie zupełne i niezupełne u owadów oraz rola poczwarki",
          },
        ],
      }),
    ],
  },
  {
    id: "bio-mod-10",
    title:
      "Moduł 10: Homeostaza, Immunologia Kliniczna, Epigenetyka i Ochrona Przyrody",
    isFreePreview: false,
    lessons: [
      makeBioLesson({
        id: "bio-m10-l1",
        title:
          "Skóra człowieka i termoregulacja (warstwy skóry, gruczoły, wazodylatacja/wazokonstrykcja, gorączka, synteza witaminy D₃)",
        estimatedMinutes: 13,
        examWeightLabel: "Pewniak CKE • 2–3 pkt + Atlas 3D",
        isFreePreview: false,
        atlasDeepLink: {
          label: "Otwórz Atlas 3D — układ powłokowy i naczynia skórne",
          href: "/atlas",
        },
        relatedTheoryPath:
          "/theory/biologia/bio3-czesc-14-skora-budowa-funkcje-i-wplyw-promieniowania-uv",
        relatedChapter: {
          label:
            "Skóra — budowa, funkcje i wpływ promieniowania UV (Biologia na czasie 3)",
          href: "/theory/biologia/bio3-czesc-14-skora-budowa-funkcje-i-wplyw-promieniowania-uv",
        },
        summary:
          "Trzy warstwy powłoki ciała (naskórek z melanocytami, unaczyniona skóra właściwa z receptorami i gruczołami, tkanka podskórna), fotochemiczna synteza witaminy D₃, mechanizm termoregulacji podwzgórzowej i patofizjologia gorączki.",
        coreExplanation: [
          "Powłoka ciała składa się ze skóry i tkanki podskórnej. Zewnętrzny <strong>naskórek</strong> tworzy nabłonek wielowarstwowy płaski rogowaciejący bez naczyń krwionośnych: żywa <strong>warstwa rozrodcza</strong> (podstawa naskórka) dzieli się mitotycznie i zawiera <strong>melanocyty</strong> wytwarzające melaninę (chroniącą DNA komórek rozrodczych przed mutagennym promieniowaniem UV), natomiast powierzchowna <strong>warstwa rogowa</strong> zawiera martwe komórki wypełnione <strong>keratyną</strong> stanowiącą barierę mechaniczną, wodoodporną i przeciwdrobnoustrojową. Pod naskórkiem leży <strong>skóra właściwa</strong> z tkanki łącznej właściwej z włóknami kolagenowymi i elastynowymi, gęstą siecią naczyń krwionośnych, receptorami (bólu, dotyku — ciałka Meissnera, ucisku — ciałka Paciniego, termoreceptorami) oraz wytworami naskórka (włosy, paznokcie, gruczoły). <strong>Tkanka podskórna</strong> z tkanki tłuszczowej białej stanowi izolację termiczną, amortyzację i rezerwuar energii.",
          "Gruczoły skóry pełnią wyspecjalizowane funkcje: <strong>gruczoły potowe</strong> (ekrynowe na całym ciele) wydzielają wodnisty pot parujący z powierzchni skóry (główny mechanizm chłodzenia dzięki dużemu ciepłu parowania wody) oraz usuwają nadmiar NaCl i niewielkie ilości mocznika; <strong>gruczoły łojowe</strong> (uchodzące do mieszków włosowych) wydzielają tłuszczowy łój natłuszczający włos i naskórek oraz utrzymujący lekko kwaśne pH hamujące rozwój drobnoustrojów; zmodyfikowanymi gruczołami potowymi (apokrynowymi) są <strong>gruczoły mlekowe</strong>. Ponadto w żywych warstwach naskórka pod wpływem promieniowania <strong>UVB</strong> z 7-dehydrocholesterolu powstaje prowitamina D₃ (cholekalcyferol), która po kolejnych hydroksylacjach w <strong>wątrobie</strong> i <strong>nerkach</strong> staje się aktywnym hormonem — <strong>kalcytriolem (witaminą D₃)</strong> warunkującym wchłanianie Ca²⁺ i PO₄³⁻ w jelicie oraz prawidłową mineralizację kości.",
          "<strong>Termoregulacja</strong> podlega nadrzędnej kontroli ośrodka w <strong>podwzgórzu</strong> na zasadzie ujemnego sprzężenia zwrotnego. Przy przegrzaniu następuje <strong>wazodylatacja</strong> (rozszerzenie tętniczek i naczyń krwionośnych skóry → zwiększony przepływ ciepłej krwi przy powierzchni → większa utrata ciepła przez promieniowanie i konwekcję) oraz <strong>silne pocenie</strong> (parowanie odbiera ciepło). Przy wychłodzeniu zachodzi <strong>wazokonstrykcja</strong> (zwężenie naczyń skórnych kierujące krew do narządów głębokich i ograniczające straty ciepła), <strong>dreszcze</strong> (mimowolne skurcze mięśni szkieletowych uwalniające energię cieplną z ATP) oraz piloerekcja. W trakcie <strong>gorączki</strong> pirogeny bakteryjne lub cytokiny zapalne (IL-1, TNF-α) pobudzają syntezę prostaglandyn w podwzgórzu, które <strong>podnoszą punkt nastawczy (set point)</strong> termostatu (np. z 36,6 °C do 39 °C) — ciało interpretuje swoją normalną temperaturę jako „zbyt niską”, dlatego początkowo dochodzi do skurczu naczyń skórnych (bladość, uczucie zimna) i dreszczy aż do osiągnięcia nowej nastawy; leki przeciwgorączkowe (NLPZ, paracetamol) hamują syntezę prostaglandyn i przywracają punkt nastawczy do normy, wywołując poty i rozszerzenie naczyń.",
        ],
        keyTakeaways: [
          "Naskórek nie jest unaczyniony — odżywia się przez dyfuzję z naczyń włosowatych skóry właściwej; zawiera jednak melanocyty i komórki syntetyzujące prekursor witaminy D₃ pod wpływem UVB.",
          "Wazodylatacja w upale oddaje ciepło przez skórę, a wazokonstrykcja w chłodzie minimalizuje jego straty kosztem gorszego ukrwienia obwodu.",
          "Podczas narastania gorączki punkt nastawczy w podwzgórzu rośnie, więc chory ma dreszcze i zwężone naczynia skórne, mimo że temperatura ciała już przekracza 37 °C.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W naskórku występują naczynia włosowate, które podczas wysiłku rozszerzają się i bezpośrednio zasilają komórki warstwy rogowej.",
            correctAnswer:
              "Naskórek jest tkanką nabłonkową całkowicie pozbawioną naczyń krwionośnych; naczynia leżą dopiero w skórze właściwej, a komórki warstwy rogowej są martwe i złuszczają się.",
            examinerReason:
              "Błędne lokalizowanie naczyń krwionośnych i receptorów w naskórku zamiast w skórze właściwej.",
          },
          {
            wrongAnswer:
              "W czasie upału organizm obniża temperaturę ciała głównie przez samo otwarcie porów potowych bez udziału układu krążenia, a pot chłodzi ciało wyłącznie przez swoją niską temperaturę w gruczole.",
            correctAnswer:
              "Chłodzenie skóry zależy równolegle od rozszerzenia naczyń skórnych (oddawanie ciepła przez promieniowanie/konwekcję) oraz od parowania wody z potu na powierzchni naskórka, które odbiera dużą ilość ciepła parowania (przy wysokiej wilgotności powietrza parowanie słabnie i chłodzenie zawodzi).",
            examinerReason:
              "Brak wskazania przemiany fazowej (parowania wody odbierającego ciepło ze skóry) przy tłumaczeniu mechanizmu pocenia.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m10-l1-tf",
            type: "tf",
            statement:
              "Zwiększona zawartość melaniny w skórze skutecznie chroni DNA komórek warstwy rozrodczej naskórka przed uszkodzeniami wywołanymi przez promieniowanie UV, jednak przy bardzo małym nasłonecznieniu ogranicza skórną syntezę witaminy D₃.",
            isTrue: true,
            explanation:
              "Prawda — jest to klasyczny ewolucyjny kompromis między ochroną przed fotolizą kwasu foliowego i mutacjami nowotworowymi (wysokie UV przy równiku) a wystarczającą syntezą witaminy D₃ (niskie UV na dużych szerokościach geograficznych).",
          },
          {
            id: "bio-m10-l1-mcq",
            type: "mcq",
            question:
              "Po podaniu ibuprofenu osobie z gorączką 39,2 °C spada stężenie prostaglandyn w podwzgórzu i punkt nastawczy wraca do 36,6 °C. Która reakcja fizjologiczna pozwala teraz szybko obniżyć temperaturę ciała?",
            options: [
              "Wazodylatacja naczyń skórnych oraz intensywne wydzielanie i parowanie potu.",
              "Wazokonstrykcja naczyń skórnych oraz silne drżenie mięśni szkieletowych.",
              "Zahamowanie pracy gruczołów potowych i pobudzenie gruczołów łojowych.",
              "Zwiększenie tempa metabolizmu wątroby i zamknięcie przetok tętniczo-żylnych w skórze.",
            ],
            correctIndex: 0,
            explanation:
              "Gdy punkt nastawczy wraca do 36,6 °C, temperatura 39,2 °C jest odczytywana jako przegrzanie — podwzgórze uruchamia rozkurcz naczyń skórnych i pocenie („wypocenie gorączki”).",
          },
          {
            id: "bio-m10-l1-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyjaśnij, w jaki sposób dwa różne mechanizmy fizjologiczne uruchamiane przez skórę i układ krążenia pomagają utrzymać stałą temperaturę ciała człowieka podczas przebywania na mrozie.",
            modelAnswer:
              "1. Skurcz (zwężenie) naczyń krwionośnych skóry właściwej (wazokonstrykcja) zmniejsza przepływ krwi w pobliżu powierzchni ciała, dzięki czemu ogranicza utratę ciepła do otoczenia przez promieniowanie i przewodzenie. 2. Warstwa tkanki tłuszczowej w tkance podskórnej działa jak izolator termiczny o małym przewodnictwie cieplnym, dodatkowo spowalniając ucieczkę ciepła z narządów wewnętrznych (wspomagane przez brak wydzielania potu).",
            rubricChecklist: [
              "wskazano zwężenie naczyń krwionośnych skóry (wazokonstrykcję) ograniczające dopływ ciepłej krwi na powierzchnię i straty ciepła",
              "wskazano rolę izolacyjną tkanki tłuszczowej podskórnej lub zahamowanie wydzielania potu (brak parowania)",
              "powiązano oba mechanizmy ze zmniejszeniem oddawania ciepła do zimnego otoczenia i zachowaniem stałocieplności",
            ],
          },
        ],
        audioSummaryScript:
          "Skóra człowieka składa się z wielowarstwowego naskórka z warstwą rozrodczą i melanocytami, unaczynionej skóry właściwej z receptorami i gruczołami oraz tkanki podskórnej bogatej w adipocyty. Pod wpływem promieniowania UVB naskórek przekształca siedem-dehydrocholesterol w prekursor witaminy D trzy, aktywowanej następnie w wątrobie i nerkach. Ośrodek termoregulacji w podwzgórzu chroni stałocieplność na zasadzie ujemnego sprzężenia zwrotnego: w gorącu rozszerza naczynia skórne i nasila pocenie, a w chłodzie zwęża naczynia i wywołuje drżenie mięśni. Podczas gorączki pirogeny i prostaglandyny podnoszą biologiczny punkt nastawczy w podwzgórzu, wywołując dreszcze i skurcz naczyń, zanim temperatura ciała osiągnie wyższą wartość.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2021 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2021-maj-f2015",
            taskHint:
              "Zad. 15: warstwy skóry człowieka, funkcja termoregulacyjna naczyń oraz witamina D₃",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2017 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2017-maj-f2015",
            taskHint:
              "Zad. 13: rola melaniny, promieniowanie UV i przystosowania termoregulacyjne skóry",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m10-l2",
        title:
          "Szczegółowa immunologia: prezentacja antygenu MHC I i II, odpowiedź komórkowa i humoralna, rodzaje odporności i szczepienia",
        estimatedMinutes: 17,
        examWeightLabel: "Pewniak CKE • 3–5 pkt + Atlas 3D",
        isFreePreview: false,
        figureId: "fig-bio-przeciwcialo-igg",
        atlasDeepLink: {
          label: "Otwórz Atlas 3D — węzły chłonne, śledziona i grasica",
          href: "/atlas",
        },
        relatedTheoryPath:
          "/theory/biologia/bio3-czesc-901-immunologia-mhc-odpowiedz-komorkowa-i-humoralna",
        relatedChapter: {
          label:
            "Immunologia: prezentacja antygenu MHC, odpowiedź komórkowa i humoralna (Biologia na czasie 3)",
          href: "/theory/biologia/bio3-czesc-901-immunologia-mhc-odpowiedz-komorkowa-i-humoralna",
        },
        summary:
          "Odporność nieswoista (makrofagi, neutrofile, komórki NK, układ dopełniacza, interferony) vs swoista, prezentacja antygenów na białkach MHC klasy I i II, rola limfocytów Th, Tc i B, pamięć immunologiczna oraz klasyfikacja odporności czynnej i biernej.",
        coreExplanation: [
          "<strong>Odporność nieswoista (wrodzona)</strong> działa natychmiastowo bez uprzedniego kontaktu z patogenem i nie tworzy pamięci immunologicznej: obejmuje bariery (skóra, lizozym we łzach i ślinie, niskie pH żołądka, mikrobiom), <strong>fagocyty</strong> (neutrofile i makrofagi pochłaniające patogeny), <strong>komórki NK (Natural Killers)</strong> niszczące komórki własne pozbawione cząsteczek MHC I (zakażone wirusem lub nowotworowe), <strong>interferony</strong> hamujące replikację wirusów w sąsiednich komórkach oraz <strong>układ dopełniacza</strong> (białka osocza tworzące pory w błonie bakterii i ułatwiające opsonizację). Centralnymi narządami limfatycznymi są <strong>szpik kostny</strong> (powstawanie wszystkich krwinek i dojrzewanie limfocytów B) oraz <strong>grasica</strong> (dojrzewanie limfocytów T), a obwodowymi — węzły chłonne i śledziona.",
          "<strong>Odporność swoista (nabyta)</strong> uruchamia się wolniej (pierwsza infekcja: kilka dni), ale jest wysoce specyficzna i zostawia <strong>komórki pamięci</strong>. Kluczowym pomostem jest <strong>prezentacja antygenu przez białka głównego układu zgodności tkankowej (MHC)</strong>: cząsteczki <strong>MHC klasy I</strong> występują na <em>wszystkich komórkach jądrzastych</em> organizmu i prezentują białka wytwarzane wewnątrz komórki (np. wirusowe lub zmutowane nowotworowe) — rozpoznają je <strong>limfocyty T cytotoksyczne (Tc, CD8⁺)</strong>, które w odpowiedzi <strong>komórkowej</strong> wydzielają <strong>perforyny</strong> (tworzą pory w błonie) i <strong>granzymy</strong> (indukują apoptozę zakażonej komórki). Cząsteczki <strong>MHC klasy II</strong> występują wyłącznie na profesjonalnych <strong>komórkach prezentujących antygen (APC: makrofagi, komórki dendrytyczne, limfocyty B)</strong> i pokazują fragmenty pochłoniętych patogenów zewnątrzkomórkowych <strong>limfocytom T pomocniczym (Th, CD4⁺)</strong>.",
          "Aktywowany limfocyt <strong>Th</strong> wydziela cytokiny (interleukiny), które są niezbędne do pełnego pobudzenia zarówno limfocytów Tc, jak i <strong>limfocytów B</strong> w <strong>odpowiedzi humoralnej</strong>. Limfocyt B (który związał pasujący antygen receptorem BCR) po otrzymaniu sygnału od Th ulega klonalnej proliferacji i różnicowaniu w <strong>komórki plazmatyczne</strong> produkujące ogromne ilości swoistych <strong>przeciwciał (immunoglobulin, np. IgG o strukturze Y z dwoma miejscami wiązania antygenu i regionem stałym Fc)</strong> oraz w długożyjące <strong>komórki pamięci B</strong>. Przeciwciała neutralizują toksyny/wirusy, aglutynują antygeny i opłaszczają patogeny dla fagocytów (opsonizacja). Wtórny kontakt z tym samym antygenem daje <strong>odpowiedź wtórną</strong> — wielokrotnie szybszą i o znacznie wyższym mianie przeciwciał IgG. Zapamiętaj podział odporności swoistej: <strong>czynna naturalna</strong> (po przechorowaniu), <strong>czynna sztuczna</strong> (szczepionka zawierająca osłabione/zabite patogeny, antygeny lub mRNA — organizm sam wytwarza przeciwciała i komórki pamięci), <strong>bierna naturalna</strong> (przeciwciała IgG matki przez łożysko i IgA w mleku) oraz <strong>bierna sztuczna</strong> (surowica z gotowymi przeciwciałami, np. przeciwtężcowa — działa natychmiast, ale krótkotrwale i nie tworzy pamięci).",
        ],
        keyTakeaways: [
          "MHC I (wszystkie komórki jądrzaste) → aktywuje limfocyty T cytotoksyczne (odpowiedź komórkowa); MHC II (tylko APC: makrofagi, kom. dendrytyczne, limfocyty B) → aktywuje limfocyty T pomocnicze (Th).",
          "Wirus HIV zakaża i niszczy limfocyty Th (CD4⁺), co paraliżuje zarówno odpowiedź humoralną, jak i komórkową.",
          "Szczepionka = odporność czynna sztuczna (długotrwała, z pamięcią); surowica odpornościowa = odporność bierna sztuczna (natychmiastowa, przejściowa, bez pamięci).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Szczepionka zawiera gotowe przeciwciała przeciwko patogenowi, dzięki czemu zapewnia odporność natychmiast po podaniu.",
            correctAnswer:
              "Szczepionka zawiera antygeny patogenu (lub mRNA kodujący antygen), które stymulują własny układ odpornościowy biorcy do wytworzenia przeciwciał i komórek pamięci (odporność czynna sztuczna rozwijająca się w ciągu kilkunastu dni); gotowe przeciwciała znajdują się w surowicy odpornościowej.",
            examinerReason:
              "Klasyczne mylenie składu i mechanizmu działania szczepionki z surowicą odpornościową.",
          },
          {
            wrongAnswer:
              "Przeciwciała wydzielane przez komórki plazmatyczne bezpośrednio zabijają bakterie poprzez lizę ich ściany komórkowej własnymi enzymami hydrolitycznymi.",
            correctAnswer:
              "Przeciwciała nie mają aktywności enzymatycznej niszczącej patogen — unieczynniają patogeny/toksyny przez wiązanie (neutralizacja, aglutynacja, opsonizacja), co ułatwia ich pochłonięcie przez fagocyty lub zniszczenie przez białka układu dopełniacza.",
            examinerReason:
              "Przypisywanie immunoglobulinom bezpośredniego trawienia patogenów zamiast roli znakującej/neutralizującej.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m10-l2-tf",
            type: "tf",
            statement:
              "Komórka dendrytyczna prezentuje fragmenty sfagocytowanych bakterii na białkach MHC klasy II, aktywując limfocyty T pomocnicze (Th), które następnie za pomocą cytokin wspomagają aktywację limfocytów B.",
            isTrue: true,
            explanation:
              "Prawda — jest to kanoniczna ścieżka uruchamiania odpowiedzi swoistej na patogeny zewnątrzkomórkowe.",
          },
          {
            id: "bio-m10-l2-mcq",
            type: "mcq",
            question:
              "Pacjent został ukąszony przez żmiję zygzakowatą lub uległ głębokiemu zranieniu z ryzykiem zakażenia tężcem i otrzymał surowicę antytoksynową. Dlaczego po kilkunastu tygodniach nie będzie już chroniony tym zabiegiem przed kolejnym zakażeniem?",
            options: [
              "Podano gotowe przeciwciała (odporność bierna sztuczna), które z czasem ulegają rozkładowi w organizmie, a ponieważ układ odpornościowy pacjenta nie zetknął się z antygenem w trybie czynnym, nie wytworzył komórek pamięci.",
              "Surowica pobudziła wyłącznie komórki NK, które żyją krócej niż kilka tygodni.",
              "Białka MHC I zostały trwale zablokowane przez toksynę, uniemożliwiając produkcję IgG.",
              "Przeciwciała zawarte w surowicy przekształciły limfocyty B w neutrofile o krótkim czasie życia.",
            ],
            correctIndex: 0,
            explanation:
              "Surowica daje odporność bierną sztuczną: gotowe przeciwciała działają od razu, ale stopniowo ulegają degradacji i nie stymulują powstawania własnych komórek pamięci.",
          },
          {
            id: "bio-m10-l2-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Na wykresie odpowiedzi immunologicznej po pierwszym podaniu antygenu X szczyt stężenia przeciwciał jest niski i pojawia się po ok. 10 dniach, natomiast po drugim podaniu antygenu X po miesiącu stężenie przeciwciał rośnie gwałtownie już po 2–3 dniach i osiąga wielokrotnie wyższą wartość. Wyjaśnij przyczynę tej różnicy.",
            modelAnswer:
              "Podczas pierwszego kontaktu z antygenem X (odpowiedź pierwotna) oprócz komórek plazmatycznych powstają długożyjące komórki pamięci immunologicznej (limfocyty B i T pamięci) swoiste wobec tego antygenu. Przy ponownym podaniu antygenu X (odpowiedź wtórna) liczne komórki pamięci natychmiast rozpoznają antygen i szybko dzielą się oraz różnicują w komórki plazmatyczne, wydzielając znacznie większą ilość przeciwciał (głównie IgG) w krótszym czasie.",
            rubricChecklist: [
              "wskazano powstanie komórek pamięci immunologicznej (limfocytów B/T pamięci) podczas odpowiedzi pierwotnej",
              "wskazano szybką aktywację i proliferację/różnicowanie komórek pamięci w komórki plazmatyczne przy powtórnym kontakcie",
              "powiązano to z krótszym czasem reakcji i wielokrotnie wyższym poziomem przeciwciał w odpowiedzi wtórnej",
            ],
          },
        ],
        audioSummaryScript:
          "W odpowiedzi swoistej kluczowe znaczenie ma prezentacja antygenu przez cząsteczki zgodności tkankowej. Białka MHC klasy pierwszej występują na wszystkich komórkach jądrzastych i prezentują antygeny wewnątrzkomórkowe limfocytom T cytotoksycznym, które niszczą zakażone wirusem lub nowotworowe komórki przez perforyny i granzymy. Białka MHC klasy drugiej znajdują się na makrofagach, komórkach dendrytycznych i limfocytach B, aktywując limfocyty T pomocnicze. Te z kolei stymulują odpowiedź humoralną, czyli przemianę limfocytów B w komórki plazmatyczne wydzielające swoiste przeciwciała oraz powstanie komórek pamięci. Szczepionki budują odporność czynną sztuczną bez przechorowania, natomiast podanie gotowych przeciwciał w surowicy daje odporność bierną sztuczną o natychmiastowym, lecz krótkim działaniu.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2024 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2024-maj-f2023",
            taskHint:
              "Zad. 14: prezentacja antygenu MHC, odpowiedź pierwotna i wtórna oraz limfocyty B/T",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2020 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2020-maj-f2015",
            taskHint:
              "Zad. 15: rodzaje odporności swoistej (szczepionka vs surowica) i mechanizm działania przeciwciał",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m10-l3",
        title:
          "Regulacja ekspresji genów u eukariontów i epigenetyka (metylacja DNA, acetylacja histonów, splicing alternatywny, miRNA/siRNA)",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 2–4 pkt (genetyka molekularna PR)",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio4-czesc-17-ekspresja-genow-i-jej-regulacja",
        relatedChapter: {
          label:
            "Ekspresja genów i jej regulacja u prokariontów i eukariontów (Biologia na czasie 4)",
          href: "/theory/biologia/bio4-czesc-17-ekspresja-genow-i-jej-regulacja",
        },
        summary:
          "Dziedziczne zmiany aktywności genów bez zmiany sekwencji DNA (epigenetyka), remodelowanie chromatyny (acetylacja histonów i metylacja wysp CpG), czynniki transkrypcyjne i enhancery, splicing alternatywny oraz interferencja RNA (miRNA/siRNA).",
        coreExplanation: [
          "Wszystkie komórki somatyczne organizmu wielokomórkowego (np. neuron i hepatocyt) mają niemal identyczny genom, lecz różnią się zestawem produkowanych białek dzięki wielopoziomowej regulacji ekspresji genów. <strong>Epigenetyka</strong> bada dziedziczone w podziałach komórkowych (a czasem międzypokoleniowo) zmiany aktywności genów zachodzące <strong>bez modyfikacji samej sekwencji nukleotydów DNA</strong>. Na poziomie <strong>chromatyny</strong> kluczowe są dwa mechanizmy: <strong>acetylacja histonów</strong> (enzymy acetylotransferazy przyłączają grupy acetylowe do dodatnio naładowanych reszt lizyny ogonów histonowych, neutralizując ich ładunek → słabsze wiązanie ujemnie naładowanego DNA → rozluźnienie struktury w luźną, dostępną dla polimerazy RNA <strong>euchromatynę</strong> i <em>wzrost</em> transkrypcji) oraz <strong>deacetylacja histonów</strong> dająca efekt odwrotny (kondensację do nieaktywnej <strong>heterochromatyny</strong>, np. ciałko Barra).",
          "Drugim filarem epigenetycznym jest <strong>metylacja DNA</strong> — enzymy metylotransferazy przyłączają grupy metylowe (–CH₃) do cytozyn w tzw. <strong>wyspach CpG</strong> w rejonach promotorowych genów. Silna metylacja promotora bezpośrednio utrudnia wiązanie <strong>czynników transkrypcyjnych</strong> oraz przyciąga białka kondensujące chromatynę, <strong>trwale wyciszając (hamując) transkrypcję</strong> danego genu (mechanizm kluczowy m.in. w piętnie rodzicielskim i wyciszaniu genów supresorowych w nowotworach). Na poziomie inicjacji transkrypcji oprócz promotora z kasetą TATA działają także oddalone sekwencje regulatorowe: <strong>wzmacniacze (enhancery)</strong> wiążące białka aktywatorowe oraz <strong>wyciszacze (silencery)</strong> wiążące represory, kontaktujące się z kompleksem polimerazy RNA II przez wygięcie pętli DNA.",
          "Po przepisaniu genu na pre-mRNA zachodzi regulacja <strong>potranskrypcyjna</strong>. W procesie <strong>splicingu alternatywnego</strong> z jednego pre-mRNA mogą zostać wycięte nie tylko wszystkie introny, lecz także różne zestawy wybranych eksonów — dzięki temu jeden gen eukariotyczny może kodować wiele różnych izoform białek w różnych tkankach (np. przeciwciała błonowe vs wydzielnicze, białka mięśniowe). W cytoplazmie regulację <strong>translacji i stabilności mRNA</strong> prowadzą krótkie niekodujące cząsteczki RNA (~21–23 nt): endogenne <strong>miRNA</strong> oraz <strong>siRNA</strong> (z dwuniciowego RNA, np. wirusowego), które łączą się z kompleksem białkowym <strong>RISC</strong> i parują komplementarnie z docelowym mRNA — przy pełnej komplementarności powodują jego przecięcie i degradację, a przy częściowej blokują rybosomy i <strong>hamują translację</strong> (zjawisko interferencji RNA).",
        ],
        keyTakeaways: [
          "Acetylacja histonów → rozluźnienie chromatyny (euchromatyna) → AKTYWACJA transkrypcji; metylacja cytozyn w promotorze → zagęszczenie chromatyny / blokada czynników → WYCISZENIE transkrypcji.",
          "Splicing alternatywny pozwala na powstanie wielu różnych wariantów mRNA i białek z jednego genu, ale nadal w obrębie jednej nici pre-mRNA bez zmiany kolejności eksonów.",
          "Cząsteczki miRNA i siRNA działają potranskrypcyjnie w cytoplazmie (kompleks RISC), degradując mRNA lub blokując translację.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Modyfikacje epigenetyczne, takie jak metylacja DNA i acetylacja histonów, wprowadzają trwałe mutacje punktowe w promotorze genu.",
            correctAnswer:
              "Zmiany epigenetyczne nie zmieniają kolejności zasad azotowych w DNA (nie są mutacjami!) — modyfikują jedynie chemicznie cytozyny (grupy metylowe) lub białka histonowe, regulując dostępność genu dla maszynerii transkrypcyjnej i będąc potencjalnie odwracalnymi.",
            examinerReason:
              "Mylenie regulacji epigenetycznej z mutacją genetyczną lub rekombinacją.",
          },
          {
            wrongAnswer:
              "Splicing alternatywny polega na tym, że jeden odcinek mRNA koduje białko w przód, a potem w tył, lub łączy eksony z różnych chromosomów.",
            correctAnswer:
              "W splicingu alternatywnym wycinane są introny oraz wybrane eksony z jednego pre-mRNA w stałej kolejności od końca 5' do 3', co generuje różne kombinacje eksonów pochodzących z tego samego genu.",
            examinerReason:
              "Błędny opis mechanizmu składania eksonów w zadaniach wyjaśniających, skąd bierze się większa liczba białek niż genów u człowieka.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m10-l3-tf",
            type: "tf",
            statement:
              "Silna hipermetylacja wysp CpG w promotorze genu supresorowego nowotworów prowadzi do zahamowania jego transkrypcji, co może sprzyjać rozwojowi nowotworu mimo braku mutacji w sekwencji kodującej tego genu.",
            isTrue: true,
            explanation:
              "Prawda — epigenetyczne wyciszenie genów supresorowych (np. kontrolujących cykl komórkowy lub naprawę DNA) jest jednym z głównych mechanizmów kancerogenezy.",
          },
          {
            id: "bio-m10-l3-mcq",
            type: "mcq",
            question:
              "Badacze zaaplikowali do hodowli komórek ssaczych inhibitor deacetylaz histonowych (HDAC), co spowodowało gwałtowny wzrost poziomu acetylacji histonów w badanych komórkach. Jaki jest bezpośredni skutek tego zabiegu dla chromatyny i ekspresji genów?",
            options: [
              "Osłabienie wiązania histonów z DNA, rozluźnienie chromatyny do euchromatyny i ułatwienie transkrypcji.",
              "Zagęszczenie chromatyny w heterochromatynę i całkowite zablokowanie replikacji DNA.",
              "Wycięcie wszystkich eksonów z dojrzałego mRNA w cytoplazmie przez kompleks RISC.",
              "Zastąpienie reszt tyminy uracylem w promotorach genów metabolizmu podstawowego.",
            ],
            correctIndex: 0,
            explanation:
              "Przyłączenie grup acetylowych do lizyn histonowych neutralizuje ich dodatni ładunek, osłabiając elektrostatyczne oddziaływanie z ujemnie naładowanym szkieletem DNA i otwierając chromatynę dla polimerazy RNA II.",
          },
          {
            id: "bio-m10-l3-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Liczba genów kodujących białka w genomie człowieka wynosi około 20 tysięcy, natomiast liczba różnych białek syntetyzowanych w ludzkim organizmie wielokrotnie przekracza 100 tysięcy. Wyjaśnij mechanizm powstawania tej różnorodności na poziomie potranskrypcyjnym.",
            modelAnswer:
              "Głównym mechanizmem potranskrypcyjnym jest splicing alternatywny, podczas którego z jednego pierwotnego transkryptu (pre-mRNA) wycinane są introny oraz różne kombinacje eksonów (w zależności od tkanki lub etapu rozwoju). W efekcie z jednego genu powstaje wiele różnych cząsteczek dojrzałego mRNA, które w translacji dają odmienne izoformy białek.",
            rubricChecklist: [
              "wskazano proces splicingu alternatywnego (składania alternatywnego) na poziomie obróbki pre-mRNA",
              "wskazano łączenie różnych zestawów/kombinacji eksonów z jednego genu (pierwotnego transkryptu)",
              "powiązano powstanie wielu wariantów dojrzałego mRNA z syntezą wielu różnych białek z jednego genu",
            ],
          },
        ],
        audioSummaryScript:
          "U eukariontów regulacja ekspresji genów zachodzi na każdym etapie, od struktury chromatyny aż po modyfikację białek, bez zmiany samej sekwencji nukleotydów DNA. Acetylacja histonów znosi ich dodatni ładunek, rozluźnia chromatynę do euchromatyny i ułatwia dostęp polimerazy RNA do promotora, zwiększając transkrypcję. Odwrotnie działa metylacja cytozyn w wyspach CpG DNA oraz deacetylacja histonów, kondensując chromatynę w nieaktywną heterochromatynę. Na etapie potranskrypcyjnym splicing alternatywny łączy różne kombinacje eksonów z jednego pre-mRNA, pozwalając uzyskać wiele białek z jednego genu, natomiast krótkie niekodujące cząsteczki miRNA i siRNA w kompleksie RISC wyciszają gotowy mRNA, hamując translację.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2023 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2023-maj-f2023",
            taskHint:
              "Zad. 17: regulacja epigenetyczna (metylacja DNA, acetylacja histonów) i splicing alternatywny",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2018 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2018-maj-f2015",
            taskHint:
              "Zad. 18: wyciszanie ekspresji genów przez krótkie niekodujące RNA (miRNA/siRNA)",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m10-l4",
        title:
          "Ochrona przyrody i bioróżnorodności: formy ochrony w Polsce, konwencje (CITES, Ramsar, Natura 2000), gatunki inwazyjne i parasolowe",
        estimatedMinutes: 12,
        examWeightLabel: "Pewniak CKE • 2–3 pkt (ekologia i ochrona przyrody)",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio4-czesc-153-ochrona-gatunkowa-i-formy-ochrony-przyrody-w-polsce",
        relatedChapter: {
          label:
            "Ochrona gatunkowa i formy ochrony przyrody w Polsce (Biologia na czasie 4)",
          href: "/theory/biologia/bio4-czesc-153-ochrona-gatunkowa-i-formy-ochrony-przyrody-w-polsce",
        },
        summary:
          "Trzy poziomy bioróżnorodności, metody ochrony in situ vs ex situ, ochrona bierna (ścisła) vs czynna, gradacja form ochrony przyrody w Polsce, międzynarodowe konwencje (CITES, Ramsar, Natura 2000) oraz rola gatunków inwazyjnych, kluczowych i parasolowych.",
        coreExplanation: [
          "<strong>Różnorodność biologiczna (bioróżnorodność)</strong> obejmuje trzy powiązane poziomy: <strong>genetyczną</strong> (pula genowa i zmienność alleli w populacjach), <strong>gatunkową</strong> (bogactwo i wyrównanie gatunków na danym obszarze) oraz <strong>ekosystemową</strong> (różnorodność siedlisk, biocenoz i procesów ekologicznych). Ochronę przyrody realizuje się metodą <strong>in situ</strong> (w naturalnym siedlisku, np. parki narodowe, rezerwaty — chroni jednocześnie interakcje ekologiczne i ewolucję populacji) lub <strong>ex situ</strong> (poza miejscem występowania: ogrody botaniczne, zoologiczne, banki nasion i genów — ostatnia deska ratunku dla gatunków wymarłych w naturze i baza do późniejszej <strong>reintrodukcji</strong>). W ramach ochrony obszarowej wyróżnia się <strong>ochronę ścisłą (bierną)</strong> — całkowity brak ingerencji człowieka dla zachowania naturalnych procesów i sukcesji — oraz <strong>ochronę czynną</strong> (celowe zabiegi, np. koszenie muraw kserotermicznych i łąk, wypas owiec czy usuwanie samosiejek drzew, by nie dopuścić do zarośnięcia siedlisk rzadkich gatunków przez sukcesję wtórną).",
          "W Polsce ustawa o ochronie przyrody ustanawia 10 form o zróżnicowanym rygorze: najwyższy status mają <strong>parki narodowe</strong> (w Polsce 23, pow. min. 1000 ha, ochrona całości przyrody i walorów krajobrazowych) oraz <strong>rezerwaty przyrody</strong> (mniejsze, o ostrym reżimie dla wybranych ekosystemów lub gatunków, np. torfowiskowe, leśne). Niższy rygor mają <strong>parki krajobrazowe</strong> i <strong>obszary chronionego krajobrazu</strong> (łączące ochronę z gospodarką i turystyką), a ponadto funkcjonuje sieć europejska <strong>Natura 2000</strong> (Specjalne Obszary Ochrony Siedlisk — SOO oraz Obszary Specjalnej Ochrony Ptaków — OSO), ochrona gatunkowa (ścisła i częściowa) oraz formy indywidualne: <strong>pomniki przyrody</strong> (np. stare drzewa, głazy narzutowe), stanowiska dokumentacyjne, użytki ekologiczne i zespoły przyrodniczo-krajobrazowe.",
          "Na poziomie globalnym kluczowe są konwencje: <strong>CITES</strong> (Konwencja Waszyngtońska regulująca lub zakazująca międzynarodowego handlu dzikimi gatunkami zagrożonymi i ich częściami, np. kością słoniową, storczykami), <strong>Konwencja Ramsar</strong> (ochrona obszarów wodno-błotnych o znaczeniu międzynarodowym, np. Biebrzańskiego Parku Narodowego) oraz <strong>Konwencja o różnorodności biologicznej (CBD)</strong>. Największe zagrożenia dla bioróżnorodności to niszczenie i <strong>fragmentacja siedlisk</strong> (przecięcie płatów siedlisk autostradami izoluje populacje i uruchamia dryf genetyczny — stąd budowa <strong>korytarzy ekologicznych</strong> i przejść dla zwierząt), zanieczyszczenia i zmiany klimatu oraz <strong>gatunki obce i inwazyjne</strong> (np. barszcz Sosnowskiego, rdestowiec ostrokończysty, norka amerykańska, rak pręgowany), które bez naturalnych wrogów wypierają gatunki rodzime. W planowaniu ochrony wykorzystuje się <strong>gatunki parasolowe</strong> (wymagające rozległych, dobrze zachowanych siedlisk, np. żubr, ryś, głuszec — ich ochrona automatycznie zabezpiecza dziesiątki innych gatunków) oraz <strong>gatunki kluczowe</strong> (np. bóbr, wydra — mające nieproporcjonalnie duży wpływ na strukturę ekosystemu).",
        ],
        keyTakeaways: [
          "Ochrona czynna (np. koszenie i wycinanie krzewów na łąkach zmiennowilgotnych lub murawach) celowo zatrzymuje sukcesję wtórną, aby uratować światłolubne gatunki nieleśne.",
          "CITES = kontrola międzynarodowego handlu gatunkami zagrożonymi; Ramsar = obszary wodno-błotne; Natura 2000 = sieć UE (ostoje ptasie i siedliskowe).",
          "Fragmentację siedlisk łagodzą korytarze ekologiczne umożliwiające przepływ genów między izolowanymi populacjami (ochrona przed chowem wsobnym i dryfem genetycznym).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W każdym parku narodowym i rezerwacie przyrody obowiązuje wyłącznie ochrona ścisła zakazująca jakiejkolwiek działalności ludzkiej na jego terenie.",
            correctAnswer:
              "W parkach narodowych i rezerwatach wyznacza się strefy ochrony ścisłej, czynnej i krajobrazowej; wiele cennych siedlisk (np. storczykowe łąki, murawy kserotermiczne) wyginęłoby bez ochrony czynnej (koszenia lub wypasu) hamującej sukcesję leśną.",
            examinerReason:
              "Mylenie reżimu parku narodowego jako całości ze strefą ochrony ścisłej.",
          },
          {
            wrongAnswer:
              "Gatunki inwazyjne zwiększają lokalną bioróżnorodność ekosystemu na stałe, ponieważ dodają nowy gatunek do listy występującej flory lub fauny.",
            correctAnswer:
              "Gatunki inwazyjne drastycznie obniżają bioróżnorodność rodzimą, ponieważ pozbawione naturalnych wrogów i pasożytów wygrywają konkurencję (zasada Gausego) lub przekształcają siedlisko, prowadząc do wymierania wielu gatunków rodzimych.",
            examinerReason:
              "Pozornie logiczne założenie „+1 gatunek = wyższa bioróżnorodność” bez uwzględnienia wypierania wielogatunkowych zespołów rodzimych.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m10-l4-tf",
            type: "tf",
            statement:
              "Tworzenie korytarzy ekologicznych oraz zielonych mostów nad autostradami przeciwdziała skutkom fragmentacji siedlisk, ponieważ umożliwia migrację osobników i przepływ genów między rozdzielonymi populacjami.",
            isTrue: true,
            explanation:
              "Prawda — przepływ genów zapobiega izolacji genetycznej, dryfowi genetycznemu i depresji wsobnej w małych populacjach.",
          },
          {
            id: "bio-m10-l4-mcq",
            type: "mcq",
            question:
              "Które działanie należy zakwalifikować jako przykład ochrony ex situ powiązanej z ochroną różnorodności genetycznej roślin uprawnych i dzikich?",
            options: [
              "Gromadzenie i przechowywanie nasion rzadkich gatunków roślin w niskich temperaturach w banku nasion oraz ich rozmnażanie w ogrodzie botanicznym.",
              "Utworzenie rezerwatu torfowiskowego na terenie naturalnego stanowiska rosiczki okrągłolistnej.",
              "Wykaszanie trzciny w strefie ochrony czynnej parku narodowego w celu zachowania lęgowisk wodniczki.",
              "Wyznaczenie obszaru Natura 2000 chroniącego siedlisko łęgowe w dolinie rzeki.",
            ],
            correctIndex: 0,
            explanation:
              "Banki nasion, ogrody botaniczne i ogrody zoologiczne przechowują i rozmnażają organizmy poza ich naturalnym siedliskiem (ex situ); pozostałe opcje to ochrona in situ.",
          },
          {
            id: "bio-m10-l4-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Na łące objętej rezerwatem przyrody zaniechano tradycyjnego koszenia i wypasu bydła, obejmując ją ochroną ścisłą. Po 15 latach populacje rzadkich storczyków i motyli modraszków niemal całkowicie wyginęły. Wyjaśnij ekologiczną przyczynę tego zjawiska oraz zaproponuj właściwą formę ochrony.",
            modelAnswer:
              "Zaprzestanie koszenia i wypasu uruchomiło na łące sukcesję wtórną — siedlisko zaczęły zarastać wysokie trawy, krzewy i samosiejki drzew, co zacieniło podłoże i wyparło światłolubne storczyki oraz rośliny żywicielskie gąsienic modraszków. Aby utrzymać ten ekosystem nieleśny, należy wprowadzić ochronę czynną polegającą na regularnym, okresowym koszeniu łąki (z usuwaniem biomasy) lub ekstensywnym wypasie.",
            rubricChecklist: [
              "wskazano zajście sukcesji wtórnej (zarastanie łąki przez krzewy/drzewa i wysokie trawy po zaprzestaniu użytkowania)",
              "powiązano zacienienie/zmianę warunków siedliskowych z wyparciem światłolubnych storczyków lub roślin żywicielskich motyli",
              "zaproponowano ochronę czynną (np. okresowe koszenie, usuwanie samosiejek lub wypas) jako rozwiązanie",
            ],
          },
        ],
        audioSummaryScript:
          "Ochrona przyrody obejmuje trzy poziomy bioróżnorodności: genetyczną, gatunkową i ekosystemową, realizowane in situ w miejscu występowania lub poza nim jako ex situ, na przykład w bankach genów i ogrodach botanicznych. W Polsce najwyższy rygor mają parki narodowe i rezerwaty, gdzie stosuje się ochronę ścisłą bez ingerencji albo czynną, na przykład koszenie łąk przeciw sukcesji wtórnej. Na poziomie międzynarodowym konwencja CITES ogranicza handel gatunkami zagrożonymi, Ramsar chroni obszary wodno-błotne, a sieć Natura dwa tysiące wyznacza ostoje siedliskowe i ptasie. Szczególne znaczenie mają gatunki parasolowe, których ochrona zabezpiecza cały ekosystem przed skutkami fragmentacji oraz gatunkami inwazyjnymi.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2024 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2024-maj-f2023",
            taskHint:
              "Zad. 22: ochrona czynna vs bierna, sukcesja wtórna i rola gatunków inwazyjnych",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2019 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2019-maj-f2015",
            taskHint:
              "Zad. 20: formy ochrony przyrody w Polsce, korytarze ekologiczne i konwencja CITES/Ramsar",
          },
        ],
      }),
    ],
  },
];
