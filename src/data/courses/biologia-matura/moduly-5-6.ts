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

export const BIO_MODULY_5_6: SportNotesModule[] = [
  {
    id: "bio-mod-5",
    title: "Moduł 5: Zoologia: Bezkręgowce i Kręgowce w kluczu CKE",
    isFreePreview: false,
    lessons: [
      makeBioLesson({
        id: "bio-m5-l1",
        title:
          "Bezkręgowce: przystosowania pasożytów (płazińce, nicienie — żywiciel pośredni vs ostateczny), pierścienice i stawonogi",
        estimatedMinutes: 13,
        examWeightLabel: "Pewniak CKE • 2–4 pkt z zoologii bezkręgowców",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-106-przystosowania-tasiemcow-do-pasozytnictwa-oraz-znaczenie-plazincow",
        relatedChapter: {
          label: "Przystosowania tasiemców i płazińców (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-106-przystosowania-tasiemcow-do-pasozytnictwa-oraz-znaczenie-plazincow",
        },
        summary:
          "Anatomiczno-fizjologiczne adaptacje pasożytów wewnętrznych (nabłonek z mikrokosmkami, oskórek, obojnactwo, fermentacja), żywiciel pośredni vs ostateczny oraz porównanie głównych gromad stawonogów.",
        coreExplanation: [
          "Pasożyty wewnętrzne przewodu pokarmowego (tasiemce z płazińców oraz glista ludzka z nicieni) wykazują konwergencyjne przystosowania sprawdzane w zadaniach CKE: <strong>beztlenowy metabolizm</strong> (fermentacja mimo bliskości ściany jelita), silnie rozwinięty <strong>układ rozrodczy</strong> (obojnactwo z możliwością samozapłodnienia u tasiemców, gigantyczna produkcja jaj), <strong>narządy czepne</strong> (przyssawki, haczyki na główce tasiemca), odporny <strong>oskórek/nabłonek z glikokaliksem i antyenzymami</strong> chroniący przed proteazami gospodarza oraz redukcję narządów zmysłów i przewodu pokarmowego u tasiemców (wchłanianie całą powierzchnią ciała pokrytą mikrokosmkami).",
          "W zadaniach o cyklach rozwojowych zawsze kontroluj kryterium CKE: <strong>żywiciel ostateczny</strong> gości postać dorosłą rozmnażającą się płciowo (np. człowiek dla tasiemca nieuzbrojonego/uzbrojonego i bruzdogłowca, ale lis/pies dla tasiemca bąblowca, u którego człowiek jest przypadkowym żywicielem pośrednim). Nicienie (glista ludzka, owsik) mają często jednego żywiciela (rozwój prosty bez żywiciela pośredniego, z wyjątkiem włośnia krętego, u którego jeden ssak pełni kolejno rolę żywiciela ostatecznego w jelicie i pośredniego w mięśniach).",
          "<strong>Stawonogi</strong> są najliczniejszym typem zwierząt dzięki chitynowemu oskórkowi (zabezpiecza przed wysychaniem i jest miejscem przyczepu mięśni, wymuszając okresowe linienie pod kontrolą ekdyzonu), członowanym odnóżom oraz otwartemu układowi krwionośnemu (hemolimfa w jamie ciała — miksocelu). U owadów układem oddechowym są rozgałęzione <strong>tchawki</strong> doprowadzające gazowy O₂ wprost do komórek (niezależnie od hemolimfy), a narządem wydalniczym — <strong>cewki Malpighiego</strong> wydalające kryształy kwasu moczowego.",
        ],
        keyTakeaways: [
          "Tasiemiec bąblowcowy: pies/lis = żywiciel ostateczny; człowiek i roślinożercy = żywiciel pośredni (torbiele w wątrobie/płucach).",
          "Układ krwionośny pierścienic jest zamknięty, a u stawonogów i większości mięczaków (poza głowonogami) — otwarty.",
          "U owadów transport tlenu zachodzi siecią tchawek z pominięciem układu krwionośnego (hemolimfa przenosi głównie składniki odżywcze i hormony).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Tasiemce wchłaniają strawiony pokarm ze światła jelita człowieka za pomocą zredukowanego jelita zakończonego ślepo.",
            correctAnswer:
              "Tasiemce są całkowicie pozbawione przewodu pokarmowego (nie mają ani otworu gębowego, ani jelita) — gotowe monomery pokarmowe pobierają całą powierzchnią ciała przez syncycjalny tegument z mikrokosmkami.",
            examinerReason:
              "Ślepo zakończony układ pokarmowy posiadają wirki i przywry (w tym motylica wątrobowa), natomiast tasiemce zatraciły układ pokarmowy w całości.",
          },
          {
            wrongAnswer:
              "Zarażenie glistą ludzką wymaga zjedzenia niedogotowanego mięsa świni zawierającego wągry larwalne.",
            correctAnswer:
              "Człowiek zaraża się glistą ludzką (Ascaris lumbricoides), połykając inwazyjne jaja (z rozwiniętą larwą) zanieczyszczające niemyte warzywa, owoce lub wodę; jedzenie surowego mięsa z wągrami prowadzi do tasiemczycy lub włośnicy.",
            examinerReason:
              "Pomylenie drogi zakażenia nicieniem o cyklu prostym (jaja inwazyjne) z tasiemcami i włośniem.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m5-l1-tf",
            type: "tf",
            statement:
              "Obecność tchawek dostarczających tlen bezpośrednio z powietrza atmosferycznego do tkanek owadów uniezależnia szybkość transportu O₂ od niskociśnieniowego, otwartego układu krwionośnego.",
            isTrue: true,
            explanation:
              "Prawda — rurki tchawek docierają do samych komórek (nawet mięśni skrzydeł), zapewniając wysokie tempo metabolizmu w locie mimo otwartego układu krążenia.",
          },
          {
            id: "bio-m5-l1-mcq",
            type: "mcq",
            question:
              "Które cechy budowy zewnętrznej pozwalają jednoznacznie zaklasyfikować roztocza (Acari) do pajęczaków, a nie do owadów?",
            options: [
              "Obecność jednej pary czułków, trzech par odnóży krocznych i dwóch par skrzydeł.",
              "Brak czułków i skrzydeł oraz posiadanie czterech par odnóży krocznych u postaci dorosłych.",
              "Pięć par odnóży krocznych oraz skrzelotchawki na głowotułowiu.",
              "Zredukowana jama ciała typu pseudocel i oddychanie przez protonefrydia.",
            ],
            correctIndex: 1,
            explanation:
              "Dorosłe pajęczaki (w tym kleszcze i roztocza) mają 4 pary odnóży krocznych (larwy mogą mieć 3 pary), brak czułków, brak skrzydeł oraz szczękoczułki i nogogłaszczki.",
          },
          {
            id: "bio-m5-l1-open",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wykaż związek między środowiskiem życia dorosłego tasiemca nieuzbrojonego w jelicie cienkim człowieka a sposobem jego oddychania oraz cechą nabłonka pokrywającego ciało.",
            modelAnswer:
              "W świetle jelita cienkiego panują warunki ubogie w tlen, dlatego tasiemiec pozyskuje energię na drodze oddychania beztlenowego (fermentacji). Jednocześnie obecność mikrokosmków na powierzchni tegumentu zwiększa powierzchnię wchłaniania gotowych substancji odżywczych, a gruby glikokaliks i wydzielane antyenzymy chronią go przed strawieniem przez enzymy gospodarza.",
            rubricChecklist: [
              "powiązano deficyt tlenu w jelicie z oddychaniem beztlenowym / fermentacją tasiemca",
              "powiązano obecność w jelicie strawionych składników z chłonięciem całą powierzchnią ciała (tegument z mikrokosmkami)",
              "wskazano ochronę przed enzymami trawiennymi gospodarza (oskórek / glikokaliks / inhibitory proteaz)",
            ],
          },
        ],
        audioSummaryScript:
          "W zadaniach maturalnych o pasożytach pamiętaj zawsze o podziale żywicieli: ostateczny to ten, w którym pasożyt rozmnaża się płciowo, dlatego dla malarii jest to komar, a dla bąblowca pies lub lis, podczas gdy człowiek staje się tam żywicielem pośrednim. U tasiemców zwróć uwagę na całkowity brak przewodu pokarmowego i beztlenowe oddychanie. W grupie stawonogów łatwo odróżnisz gromady po liczbie odnóży i czułków: owady mają trzy pary odnóży i jedną parę czułków oraz tchawki transportujące gazowy tlen wprost do tkanek, pajęczaki zaś mają cztery pary odnóży i żadnych czułków ani skrzydeł.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2024 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2024-maj-f2023",
            taskHint:
              "Zad. 14: adaptacje morfologiczne i ekologiczne roztoczy wśród pajęczaków",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2019 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2019-maj-f2015",
            taskHint:
              "Zad. 10: porównanie skorupiaków, pajęczaków i owadów na podstawie schematu",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m5-l2",
        title:
          "Strunowce i ewolucja układów krążenia (ryby → płazy → gady → ptaki → ssaki)",
        estimatedMinutes: 13,
        examWeightLabel: "Pewniak CKE • 2–4 pkt z anatomii porównawczej kręgowców",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-162-porownanie-ukladow-narzadow-kregowcow",
        relatedChapter: {
          label: "Porównanie układów narządów kręgowców (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-162-porownanie-ukladow-narzadow-kregowcow",
        },
        summary:
          "Trzy cechy osiowe strunowców, przejście z jednego obiegu krwi u ryb do dwóch obiegów z niecałkowitym lub całkowitym rozdziałem krwi utlenowanej i odtlenowanej u czworonogów.",
        coreExplanation: [
          "Każdy <strong>strunowiec</strong> na przynajmniej wczesnym etapie rozwoju zarodkowego posiada cztery wspólne cechy: <strong>strunę grzbietową</strong> (później wypieraną u większości kręgowców przez kręgosłup), <strong>cewkę nerwową</strong> położoną grzbietowo, <strong>szczeliny skrzelowe w gardzieli</strong> oraz <strong>ogon zaodbytowy</strong> (i brzuszne położenie serca).",
          "Ewolucja układu krążenia kręgowców wiąże się ze zmianą środowiska z wodnego na lądowe: <strong>ryby</strong> mają <strong>jeden obieg krwi</strong> i serce dwudziałowe (1 przedsionek + 1 komora, przez serce płynie wyłącznie krew odtlenowana kierowana do skrzeli — spadek ciśnienia w naczyniach włosowatych skrzeli powoduje wolny obieg na ciele). <strong>Płazy</strong> wykształcają <strong>dwa obiegi</strong> oraz serce trójdziałowe (2 przedsionki + 1 komora z zastawką spiralną zmniejszającą mieszanie krwi).",
          "U większości <strong>gadów</strong> (z wyjątkiem krokodyli o pełnej przegrodzie międzykomorowej) w komorze pojawia się <strong>niepełna przegroda</strong> ograniczająca mieszanie krwi, co jeszcze podnosi ciśnienie tlenu dostarczanego do tkanek. U stałocieplnych <strong>ptaków</strong> i <strong>ssaków</strong> serce jest <strong>czterodziałowe</strong> (2 przedsionki + 2 komory — całkowity rozdział krwi natlenowanej i odtlenowanej); obie gromady wyewoluowały ten układ niezależnie (u ptaków zachował się <em>prawy łuk aorty</em>, u ssaków — <em>lewy łuk aorty</em>, a erytrocyty ssaków są bezjądrzaste dla zmaksymalizowania transportu tlenu).",
        ],
        keyTakeaways: [
          "W sercu ryb płynie wyłącznie krew odtlenowana (żylna), kierowana od razu na naczynia włosowate skrzeli.",
          "Całkowity rozdział obu krążeniów i pełna przegroda w komorze (krokodyle, ptaki, ssaki) umożliwiają wysokie ciśnienie krwi i intensywny metabolizm stałocieplny.",
          "Bezząbkowate (beznukleowe) erytrocyty dojrzałe występują u ssaków; u ryb, płazów, gadów i ptaków erytrocyty mają jądro komórkowe.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Serce dorosłych ssaków i ptaków wywodzi się z tego samego wspólnego przodka wyposażonego już w lewy łuk aorty i bezjądrzaste erytrocyty.",
            correctAnswer:
              "Czterodziałowe serce ptaków i ssaków powstało niezależnie w dwóch liniach owodniowców (konwergencja funkcjonalna): ptaki mają prawy łuk aorty i jądrzaste erytrocyty, a ssaki — lewy łuk aorty i bezjądrzaste erytrocyty.",
            examinerReason:
              "Przodkami ssaków były synapsydy, a przodkami ptaków — zauropsydy (dinozaury teropody); klucz CKE sprawdza pochodzenie konwergencyjne i asymetrię łuku aorty.",
          },
          {
            wrongAnswer:
              "Zatoka żylna i serce ryb pompują utlenowaną krew prosto ze skrzeli do mięśni tułowia i ogona.",
            correctAnswer:
              "Przez serce ryb przepływa wyłącznie krew odtlenowana z ciała, którą komora tłoczy najpierw do naczyń skrzelowych w celu natlenienia, a dopiero stamtąd krew utlenowana płynie grzbietową aortą do narządów.",
            examinerReason:
              "Odwrócenie kierunku pojedynczego obiegu krwi u ryb.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m5-l2-tf",
            type: "tf",
            statement:
              "W kladystyce kręgowce tworzą takson monofiletyczny obejmujący wszystkie zwierzęta ze szczękami oraz bezżuchwowce, natomiast tradycyjna grupa „gadów” bez ptaków jest grupą parafiletyczną.",
            isTrue: true,
            explanation:
              "Prawda — krokodyle i dinozaury mają młodszego wspólnego przodka z ptakami niż z jaszczurkami czy żółwiami, więc klad zauropsydów obejmuje też ptaki.",
          },
          {
            id: "bio-m5-l2-mcq",
            type: "mcq",
            question:
              "U której grupy kręgowców w sercu znajduje się jeden przedsionek i jedna komora, a przez wszystkie jamy serca przepływa wyłącznie krew odtlenowana?",
            options: [
              "Ryby dwudyszne.",
              "Ryby promieniopłetwe (np. tuńczyk, okoń).",
              "Płazy bezogonowe.",
              "Gady łuskonośne.",
            ],
            correctIndex: 1,
            explanation:
              "Ryby promieniopłetwe mają pojedynczy obieg z dwudziałowym sercem (zatoka żylna, przedsionek, komora, stożek/opuszka), pompującym odtlenowaną krew na skrzela (u dwudysznych zaczyna się podział przez dodatkowy obieg płucny).",
          },
          {
            id: "bio-m5-l2-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij, dlaczego całkowite rozdzielenie krążenia małego (płucnego) i dużego (obwodowego) w czterodziałowym sercu ssaków i ptaków było warunkiem utrzymania stałocieplności.",
            modelAnswer:
              "Pełna przegroda między komorami zapobiega mieszaniu się krwi utlenowanej z krwią odtlenowaną oraz pozwala wytworzyć wysokie ciśnienie krwi w obiegu dużym przy niskim ciśnieniu chroniącym delikatne naczynia włosowate płuc. Zapewnia to maksymalne nasycenie tkanek tlenem, niezbędne do bardzo intensywnego oddychania komórkowego produkującego ciepło metaboliczne.",
            rubricChecklist: [
              "wskazano brak mieszania się krwi utlenowanej z odtlenowaną",
              "wskazano utrzymanie wyższego ciśnienia / sprawniejsze zaopatrzenie tkanek w tlen",
              "powiązano wysoki dopływ O₂ z intensywnym metabolizmem tlenowym dostarczającym energii cieplnej",
            ],
          },
        ],
        audioSummaryScript:
          "Wszystkie strunowce łączą struna grzbietowa, cewka nerwowa po stronie grzbietowej, szczeliny skrzelowe w gardzieli oraz ogon zaodbytowy. Obserwując ewolucję serca, zapamiętaj cztery etapy. Ryby mają jeden obieg i serce z jednym przedsionkiem oraz jedną komorą pompującą wyłącznie krew odtlenowaną na skrzela. Płazy dodają drugi obieg i serce z dwoma przedsionkami i jedną wspólną komorą. U większości gadów w komorze wyrasta niepełna przegroda, a u krokodyli, ptaków i ssaków przegroda jest już pełna. Pamiętaj też różnicę ewolucyjną: ptaki zachowały prawy łuk aorty i jądrzaste krwinki czerwone, a ssaki — lewy łuk aorty i bezjądrzaste erytrocyty.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2015 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2015-maj-f2015",
            taskHint:
              "Zad. 1: odczyt kladogramu ewolucyjnego strunowców i apomorfii kręgowców",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2024 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2024-maj-f2023",
            taskHint:
              "Zad. 10: cechy ewolucyjne i drzewo filogenetyczne kręgowców",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m5-l3",
        title:
          "Wymiana gazowa, osmoregulacja i wydalanie (amoniak, mocznik, kwas moczowy) oraz termoregulacja u kręgowców",
        estimatedMinutes: 14,
        examWeightLabel: "Pewniak CKE • 3–5 pkt z fizjologii porównawczej",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-163-uklad-wydalniczy-i-rozmnazanie-kregowcow",
        relatedChapter: {
          label: "Układ wydalniczy i rozmnażanie kręgowców (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-163-uklad-wydalniczy-i-rozmnazanie-kregowcow",
        },
        summary:
          "Mechanizm przeciwprądowy w skrzelach ryb, wentylacja przez dno jamy gębowej płazów, podwójne oddychanie ptaków z workami powietrznymi, osmoregulacja ryb słodko- i słonowodnych oraz strategia produktów azotowych.",
        coreExplanation: [
          "Ewolucja <strong>narządów oddechowych</strong> zwiększa powierzchnię wymiany gazowej w miarę wzrostu zapotrzebowania na tlen: w skrzelach ryb kostnoszkieletowych krew płynie w blaszkach skrzelowych w kierunku przeciwnym do wody (<strong>przeciwprądowa wymiana gazowa</strong>, utrzymująca gradient ciśnień parcjalnych na całej długości styku). U <strong>płazów</strong> płuca są prostymi cienkościennymi workami bez dróg wyprowadzających o małej powierzchni, wentylowanymi połykaniem powietrza przez dno jamy gębowej (pompa gardzielowa), dlatego kluczową rolę odgrywa wilgotna, naga i gęsto unaczyniona <strong>skóra</strong>. <strong>Ptaki</strong> zyskały sztywne płuca rurkowate z nieunaczynionymi <strong>workami powietrznymi</strong> umożliwiającymi jednokierunkowy przepływ bogatego w O₂ powietrza zarówno przy wdechu, jak i przy wydechu (<strong>podwójne oddychanie</strong>).",
          "Wybór głównego <strong>produktu azotowego</strong> wynika z dostępności wody i trybu rozwoju zarodka: <strong>amoniak (NH₃)</strong> (ryby słodkowodne, kijanki) wymaga bardzo mało energii ATP na usunięcie, lecz jest silnie toksyczny i potrzebuje ogromnych ilości wody do rozcieńczenia; <strong>mocznik</strong> (ssaki, dorosłe płazy, ryby chrzęstnoszkieletowe jako osmoprotektant) jest umiarkowanie toksyczny i rozpuszczalny w wodzie; <strong>kwas moczowy</strong> (gady lądowe, ptaki, owady) powstaje kosztem największego nakładu ATP, ale wytrąca się w postaci nierozpuszczalnych kryształów o znikomej toksyczności, oszczędzając wodę i pozwalając jajorodnym zarodkom rozwijać się bezpiecznie w zamkniętej skorupce jaja.",
          "W <strong>osmoregulacji ryb</strong> kluczowe jest porównanie gradientów: ryba <strong>słodkowodna</strong> jest hipertoniczna wobec wody, więc woda napływa osmotycznie skrzelami (ryba nie pije wody, wydala bardzo duże ilości rozcieńczonego moczu i aktywnie wychwytuje jony przez komórki solne skrzeli). Ryba <strong>morska kostnoszkieletowa</strong> jest hipotoniczna wobec słonego oceanu, więc traci wodę osmotycznie — pije wodę morską, wydala niewielkie ilości moczu oraz aktywnie usuwa nadmiar jonów Na⁺/Cl⁻ przez skrzela.",
        ],
        keyTakeaways: [
          "Wymiana przeciwprądowa w skrzelach pozwala wyciągnąć ponad 80 % O₂ z wody, bo stężenie O₂ w wodzie zawsze przewyższa stężenie O₂ w sąsiedniej kapilarze.",
          "U ptaków wymiana gazowa zachodzi w kapilarach powietrznych płuc rurkowatych, a nie w workach powietrznych (worki działają jak miechy i zmniejszają gęstość ciała).",
          "Przemiana amoniak → mocznik w cyklu mocznikowym (ornitynowym) zachodzi u ssaków w wątrobie, a gotowy mocznik filtrują nerki.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Worki powietrzne ptaków mają silnie unaczynione ściany i pełnią rolę głównych pęcherzyków płucnych wymiany gazowej podczas lotu.",
            correctAnswer:
              "Worki powietrzne ptaków nie prowadzą wymiany gazowej (są słabo unaczynione) — magazynują i tłoczą powietrze jednokierunkowo przez parabronchia sztywnych płuc zarówno na wdechu, jak i na wydechu.",
            examinerReason:
              "Myślenie o workach powietrznych jak o „dodatkowych płucach”; klucz CKE testuje wyraźnie funkcję wentylacyjną worków vs oddechową płuc rurkowatych.",
          },
          {
            wrongAnswer:
              "Ryba morska kostnoszkieletowa (np. dorsz) ma płyny ustrojowe bardziej stężone niż woda oceanu, więc stale wydala bardzo obfity, rozcieńczony mocz.",
            correctAnswer:
              "Ryba morska kostnoszkieletowa jest hipotoniczna względem wody morskiej, dlatego traci wodę przez osmozę, pije wodę słoną i oddaje bardzo małe ilości stężonego moczu, wydalając nadmiar soli przez skrzela.",
            examinerReason:
              "Odwrócenie strategii osmoregulacyjnej ryb słodkowodnych i morskich (kostnoszkieletowych).",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m5-l3-tf",
            type: "tf",
            statement:
              "Przejście od wydalania amoniaku u kijanki żaby do wydalania mocznika u dorosłego płaza żerującego na lądzie wiąże się z koniecznością ograniczenia utraty wody przy jednoczesnym zachowaniu nietoksyczności metabolitów.",
            isTrue: true,
            explanation:
              "Prawda — wodna kijanka ma nieograniczony dostęp do wody i może bezpiecznie usuwać toksyczny amoniak, natomiast lądowy osobnik dorosły przestawia wątrobę na produkcję mniej toksycznego mocznika.",
          },
          {
            id: "bio-m5-l3-mcq",
            type: "mcq",
            question:
              "Które zwierzęta wydalają główny produkt przemiany azotowej w formie słabo rozpuszczalnego w wodzie kwasu moczowego jako adaptację do rozwoju w zamkniętym jaju na lądzie oraz ekstremalnej oszczędności wody?",
            options: [
              "Ryby słodkowodne i kijanki żab.",
              "Gady lądowe, ptaki oraz większość owadów.",
              "Wszystkie ssaki łożyskowe oraz chrzęstnoszkieletowe rekiny.",
              "Dorosłe płazy ogoniaste żyjące w zimnych potokach górskich.",
            ],
            correctIndex: 1,
            explanation:
              "U jajorodnych owodniowców bez łożyska (gadów i ptaków) toksyczny amoniak lub rozpuszczalny mocznik zatrułyby zarodek zamknięty w jaju; kryształy kwasu moczowego bezpiecznie magazynuje omocznia.",
          },
          {
            id: "bio-m5-l3-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "U młodych płazów i gadów na zimowisku spada temperatura otoczenia. Wyjaśnij, w jaki sposób regulacja temperatury ciała wpływa na tempo ich aktywności pokarmowej zimą w porównaniu z zimującymi w Polsce ssakami owadożernymi (np. ryjówkami).",
            modelAnswer:
              "Płazy i gady są zmiennocieplne (ektotermiczne), więc wraz ze spadkiem temperatury otoczenia spada temperatura ich ciała i szybkość reakcji enzymatycznych metabolizmu — mogą trwać w odrętwieniu zimowym z minimalnym zużyciem zapasów. Ryjówka jest stałocieplna (endotermiczna), dlatego aby utrzymać wysoką temperaturę ciała zimą przy niekorzystnym stosunku powierzchni do objętości, musi nieprzerwanie bardzo intensywnie pobierać pokarm.",
            rubricChecklist: [
              "wskazano zmiennocieplność (ektotermię) płazów/gadów oraz spowolnienie metabolizmu w niskiej temperaturze",
              "wskazano stałocieplność (endotermię) ssaka i konieczność stałego wytwarzania ciepła metabolicznego",
              "powiązano wyższe straty ciepła (lub wysokie tempo oddychania) ryjówki z koniecznością ciągłego żerowania",
            ],
          },
        ],
        audioSummaryScript:
          "Zestawiaj na maturze układy narządów w ścisłym powiązaniu z fizyką środowiska. Ryby korzystają z wymiany przeciwprądowej w skrzelach, gdzie krew i woda płyną w przeciwne strony, utrzymując stały gradient dyfuzji tlenu. Płazy wentylują proste workowate płuca dnem jamy gębowej, dlatego wspiera je wilgotna skóra. Ptaki oddychają podwójnie w sztywnych płucach dzięki wspomaganiu nieunaczynionych worków powietrznych. Zapamiętaj też wydalanie azotu i osmoregulację: ryba słodkowodna nie pije wody i sika bardzo dużo, morska pije wodę i usuwa sól skrzelami; amoniak oszczędza energię w wodzie, mocznik chroni ssaki i płazy, a kryształy kwasu moczowego minimalizują utratę wody u gadów, ptaków i owadów.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2023 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2023-maj-f2023",
            taskHint:
              "Zad. 7: wymiana gazowa przez skórę i płuca płazów w wodzie i na lądzie",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2016 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2016-maj-f2015",
            taskHint:
              "Zad. 11: przemiana azotowa — amoniak, mocznik i kwas moczowy u kręgowców",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m5-l4",
        title:
          "Błony płodowe owodniowców (owodnia, omocznia, kosmówka) oraz przystosowania do życia w wodzie, na lądzie i w locie",
        estimatedMinutes: 13,
        examWeightLabel: "Pewniak CKE • 2–4 pkt z ewolucji kręgowców",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-147-gady-pierwsze-owodniowce",
        relatedChapter: {
          label: "Gady — pierwsze owodniowce (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-147-gady-pierwsze-owodniowce",
        },
        summary:
          "Przełom ewolucyjny jaja owodniowców uniezależniający rozród od wody, szczegółowa rola owodni, omoczni, kosmówki i pęcherzyka żółtkowego oraz adaptacje anatomiczne do lotu i pływania.",
        coreExplanation: [
          "Bezowodniowce (ryby, płazy) składają nieosłonięty skrzek w wodzie, gdzie woda odbiera odpady, dostarcza tlen i amortyzuje zarodek. Pierwsze w pełni lądowe kręgowce — <strong>owodniowce</strong> (gady, ptaki, ssaki) — rozwinęły trzy specyficzne błony płodowe obok pęcherzyka żółtkowego: <strong>owodnię</strong> (wypełnioną płynem chroniącym zarodek przed wyschnięciem i wstrząsami mechanicznymi), <strong>omocznię</strong> (magazynującą nietoksyczne metabolity — u gadów i ptaków kwas moczowy — oraz wspólnie z kosmówką pośredniczącą w wymianie gazowej przez porowatą skorupkę) i <strong>kosmówkę</strong> (otaczającą całość i u ssaków łożyskowych budującą płodową część łożyska wraz ze ścianą macicy matki).",
          "Skóra lądowych kręgowców uległa rogowaceniu (zrogowaciałe łuski u gadów, pióra u ptaków, włosy u ssaków z minimalną liczbą lub brakiem gruczołów śluzowych skóry), co praktycznie wyeliminowało ucieczkę wody przez naskórek, przenosząc całą wentylację na gąbczaste lub pęcherzykowate płuca oraz wydajną klatkę piersiową z mięśniami międzyżebrowymi.",
          "<strong>Adaptacje ptaków do lotu</strong> obejmują: opływowy kształt i pióra lotne z haczykami, kości pneumatyczne wypełnione powietrzem, zrównoważoną redukcję narządów (brak zębów, brak pęcherza moczowego, tylko jeden funkcjonujący jajnik u samic), mostek z wysokim <strong>grzebieniem</strong> dla silnych mięśni piersiowych, <strong>wyrostki haczykowate żeber</strong> usztywniające klatkę piersiową przy skurczu mięśni skrzydeł oraz stałocieplność. Z kolei <strong>wtórnie wodne ssaki</strong> (walenie) magazynują ogromne ilości tlenu w mioglobinie mięśni i krwi (nie w samych płucach — płuca zapadają się przy głębokim nurkowaniu, chroniąc przed chorobą dekompresyjną) oraz mają grubą warstwę tłuszczu podskórnego.",
        ],
        keyTakeaways: [
          "Owodnia tworzy wodne mikrośrodowisko dla zarodka na lądzie; omocznia zbiera metabolity i u ptaków/gadów uczestniczy w wymianie gazowej pod skorupką.",
          "U ssaków łożyskowych kosmówka (kosmki kosmówki) łączy się ze śluzówką macicy, tworząc łożysko przejmujące funkcje odżywcze, oddechowe i wydalnicze.",
          "Ptaki zredukowały masę przed lotem m.in. przez brak zębów, obecność kości pneumatycznych, kwas moczowy (brak pęcherza moczowego) i jeden czynny jajnik.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Kosmków kosmówki nie ma u ptaków i gadów; błona ta występuje wyłącznie u ssaków łożyskowych tworzących łożysko.",
            correctAnswer:
              "Wszystkie trzy właściwe błony płodowe (owodnia, omocznia i kosmówka) pojawiły się już u pierwszych owodniowców jajorodnych (gadów) — u ssaków kosmówka jedynie uległa modyfikacji w część płodową łożyska.",
            examinerReason:
              "Przekonanie, że kosmówka powstała dopiero u ssaków. Każda grupa owodniowców wykształca wszystkie błony płodowe.",
          },
          {
            wrongAnswer:
              "Walenie przed głębokim nurkowaniem nabierają gigantyczny wdech, aby podczas całego zanurzenia tlen pozostawał w rozdętych pęcherzykach płucnych.",
            correctAnswer:
              "Walenie magazynują główny zapas O₂ w mioglobinie mięśni i hemoglobinie licznych erytrocytów (oraz stosują odruch nurkowy z bradykardią); podczas głębokiego nurkowania płuca ulegają kontrolowanemu zapadnięciu, aby azot pod ciśnieniem nie przenikał do krwi.",
            examinerReason:
              "Mechanizm unikania choroby kesonowej u ssaków morskich — sprawdzony niedawno w Formule 2023 (CKE 2023).",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m5-l4-tf",
            type: "tf",
            statement:
              "Zrogowaciałe wytwory naskórka gadów (tarcze i łuski rogowe) oraz obecność skorupki wapniowej wokół jaja z błonami płodowymi ograniczają parowanie wody z ciała osobnika dorosłego i zarodka.",
            isTrue: true,
            explanation:
              "Prawda — rogowaciejąca warstwa naskórka uboga w gruczoły oraz błony płodowe stanowią dwa filary pełnego uniezależnienia od wody u gadów.",
          },
          {
            id: "bio-m5-l4-mcq",
            type: "mcq",
            question:
              "Które zestawienie prawidłowo łączy dwie błony płodowe owodniowca z ich podstawowymi funkcjami w jaju gadów i ptaków?",
            options: [
              "Owodnia magazynuje żółtko, a kosmówka usuwa kwas moczowy na zewnątrz skorupy.",
              "Owodnia wypełniona płynem amortyzuje i nawilża zarodek, a omocznia gromadzi produkty przemiany materii i pośredniczy w wymianie gazowej.",
              "Omocznia otacza zarodek warstwą tłuszczu, a pęcherzyk żółtkowy tworzy grzebień mostka.",
              "Kosmówka wytwarza mleczko ptasie w wolu, a owodnia rozpuszcza węglan wapnia ze skorupki.",
            ],
            correctIndex: 1,
            explanation:
              "Owodnia chroni zarodek w środowisku wodnym przed wysychaniem i wstrząsami, natomiast omocznia przechowuje kryształy kwasu moczowego i w styku z kosmówką przewodzi gazy przez pory skorupki.",
          },
          {
            id: "bio-m5-l4-open",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–2 pkt",
            prompt:
              "Podaj dwie cechy budowy układu kostnego lub oddechowo-wydalniczego ptaków zmniejszające całkowitą masę ciała i wykaż ich znaczenie przystosowawcze do aktywnego lotu.",
            modelAnswer:
              "1) Kości pneumatyczne zawierające puste przestrzenie wypełnione powietrzem zamiast szpiku zmniejszają ciężar szkieletu przy zachowaniu wytrzymałości mechanicznej. 2) Brak pęcherza moczowego oraz szybkie usuwanie półstałego kwasu moczowego (lub brak zębów zastąpionych lekkim rogowym dziobem i jeden czynny jajnik) eliminuje zbędny balast wody w organizmie podczas lotu.",
            rubricChecklist: [
              "podano dwie prawidłowe cechy redukujące masę (np. kości pneumatyczne, brak zębów, brak pęcherza moczowego, pojedynczy czynny jajnik)",
              "odniesiono każdą cechę bezpośrednio do obniżenia ciężaru ciała / mniejszego wydatku energetycznego na pokonanie siły grawitacji w locie",
              "zachowano poprawność terminologiczną (np. kości pneumatyczne bez utraty sztywności)",
            ],
          },
        ],
        audioSummaryScript:
          "Ukończenie podboju lądu przez gady, ptaki i ssaki było możliwe dzięki błonom płodowym. Zapamiętaj role trzech głównych błon: owodnia tworzy prywatne akwarium z wodą chroniące zarodek przed urazami i wyschnięciem; omocznia w jaju zbiera nieszkodliwe kryształy kwasu moczowego i doprowadza naczynia pod skorupkę do oddychania; a kosmówka okrywa całość i u ssaków buduje płodową część łożyska. Przy ptakach zwracaj uwagę na dwie grupy adaptacji do lotu: silny napęd (grzebień mostka, podwójne oddychanie, wyrostki haczykowate żeber) oraz redukcję balastu (kości pneumatyczne, brak zębów, brak pęcherza moczowego i tylko jeden czynny jajnik).",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2018 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2018-maj-f2015",
            taskHint:
              "Zad. 11: budowa klatki piersiowej i wyrostków haczykowatych żeber ptaków",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2023 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2023-maj-f2023",
            taskHint:
              "Zad. 17: fizjologiczne adaptacje morświnów i waleni do nurkowania",
          },
        ],
      }),
    ],
  },
  {
    id: "bio-mod-6",
    title: "Moduł 6: Anatomia i Fizjologia Człowieka — cz. 1",
    isFreePreview: false,
    lessons: [
      makeBioLesson({
        id: "bio-m6-l1",
        title:
          "Układ ruchu: histologia kości, rodzaje stawów, mechanizm skurczu sarkomeru (Ca²⁺, aktyna, miozyna, ATP) i włókna I vs II",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 3–5 pkt + Atlas 3D",
        isFreePreview: false,
        figureId: "fig-fizjo-sarkomer-skurcz",
        atlasDeepLink: {
          label: "Otwórz Atlas 3D — szkielet osiowy, stawy i mięśnie szkieletowe",
          href: "/atlas",
        },
        relatedTheoryPath:
          "/theory/biologia/bio3-czesc-24-miesnie-szkieletowe-czlowieka-przeglad-budowa-i-mechanizm-skurczu",
        relatedChapter: {
          label: "Mięśnie szkieletowe człowieka i mechanizm skurczu (Biologia na czasie 3)",
          href: "/theory/biologia/bio3-czesc-24-miesnie-szkieletowe-czlowieka-przeglad-budowa-i-mechanizm-skurczu",
        },
        summary:
          "Równowaga kolagen–hydroksyapatyt w tkance kostnej i budowa osteonu, złącza ścisłe vs stawy, teoria ślizgowa skurczu sarkomeru oraz metabolizm włókien typu I i II.",
        coreExplanation: [
          "Wytrzymałość <strong>kości</strong> zapewnia kompozyt dwóch frakcji istoty międzykomórkowej: białko włókniste <strong>kolagen (osseina)</strong> nadaje sprężystość i odporność na zginanie (brak lub zwapnienie z wiekiem czyni kości kruchymi), a sole mineralne (głównie fosforan wapnia — hydroksyapatyt) zapewniają twardość i odporność na ściskanie (niedobór witaminy D lub wapnia powoduje mięknięcie — krzywica/osteomalacja). W trzonie kości długich istota zbita tworzy koncentryczne blaszki wokół kanału Haversa (<strong>osteony</strong>), a nasady buduje istota gąbczasta z beleczkami kostnymi ułożonymi wzdłuż linii sił nacisku i szpikiem kostnym czerwonym.",
          "W <strong>skurczu mięśnia szkieletowego</strong> sygnał z motoneuronu (acetylocholina na płytce nerwowo-mięśniowej) depolaryzuje błonę sarkolemy i uwalnia jony <strong>Ca²⁺</strong> z siateczki śródplazmatycznej (SR). Jony Ca²⁺ wiążą się z <strong>troponiną</strong>, przesuwając kompleks <strong>tropomiozyny</strong> i odsłaniając miejsca wiązania na filamentach aktynowych (cienkich). Główki <strong>miozyny</strong> (filamenty grube) wiążą się z aktyną i pociągają ją ku środkowi sarkomeru (linia M), skracając długość sarkomeru oraz prążka I i strefy H (przy niezmienionej długości prążka A i samych filamentów!). Rozłączenie mostka poprzecznego miozyna–aktyna i powrót Ca²⁺ do SR wymagają świeżej cząsteczki <strong>ATP</strong> (brak ATP po śmierci powoduje <em>stężenie pośmiertne</em>).",
          "<strong>Włókna wolnokurczliwe (czerwone, typ I)</strong> mają gęstą sieć naczyń włosowatych, liczne mitochondria oraz wysokie stężenie <strong>mioglobiny</strong> (magazynującej O₂), pracując długo i odpornie na zmęczenie (np. mięśnie posturalne grzbietu, maraton). <strong>Włókna szybkokurczliwe (białe, typ IIx)</strong> mają mniej mitochondriów i mioglobiny, lecz bogate zapasy glikogenu oraz szybki metabolizm beztlenowy (glikoliza + fosfokreatyna), generując dużą siłę maksymalną w krótkich sprintach.",
        ],
        keyTakeaways: [
          "Podczas skurczu filamenty aktynowe i miozynowe NIE skracają się — wsuwają się względem siebie (skraca się sarkomer, prążek jasny I oraz strefa H; prążek ciemny A zachowuje stałą szerokość).",
          "ATP jest niezbędny nie tylko do napięcia główki miozyny, ale przede wszystkim do odczepienia miozyny od aktyny po ruchu roboczym.",
          "Porównując kość odwapnioną w kwasie (giętka) z wyprażoną (krucha), wykazujesz oddzielne role osseiny i soli mineralnych.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W trakcie skurczu sarkomeru skraca się długość nitek aktyny oraz ciemnego prążka A, ponieważ białka kurczliwe zwijają się w kłębek.",
            correctAnswer:
              "Filamenty aktynowe i miozynowe nie zmieniają swojej długości — wsuwają się między siebie (ruch ślizgowy), przez co prążek A (odpowiadający długości filamentów miozynowych) pozostaje stały, a zwężają się wyłącznie prążki I oraz strefa H.",
            examinerReason:
              "Klasyczny błąd w pytaniach o schemat z mikroskopii elektronowej sarkomeru rozkurczonego vs skurczonego.",
          },
          {
            wrongAnswer:
              "Stężenie pośmiertne (rigor mortis) jest spowodowane całkowitym wypłukaniem jonów wapnia z komórek mięśniowych po śmierci.",
            correctAnswer:
              "Przyczyną stężenia pośmiertnego jest ustanie syntezy ATP — bez przyłączenia świeżej cząsteczki ATP główki miozyny nie mogą odłączyć się od aktyny i mostki poprzeczne pozostają trwale zablokowane.",
            examinerReason:
              "Brak świadomości roli ATP w fazie rozłączania kompleksu aktyna–miozyna (i pracy pompy Ca²⁺).",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m6-l1-tf",
            type: "tf",
            statement:
              "Włókna mięśniowe typu I (czerwone) dominujące w mięśniach posturalnych mają znacznie więcej mitochondriów i mioglobiny niż włókna typu IIb/IIx, ponieważ czerpią główną pulę ATP z długotrwałego oddychania tlenowego.",
            isTrue: true,
            explanation:
              "Prawda — mioglobina magazynuje tlen i przyspiesza jego dyfuzję do licznych mitochondriów, co chroni włókna typu I przed zakwaszeniem mleczanowym.",
          },
          {
            id: "bio-m6-l1-mcq",
            type: "mcq",
            question:
              "Które z wymienionych połączeń w szkielecie człowieka ma wyłącznie charakter ścisły (nieruchomy), pozbawiony jamy stawowej wypełnionej mazią?",
            options: [
              "Staw biodrowy (kulisty panewkowy).",
              "Szwy łączące kości mózgoczaszki (więzozrosty).",
              "Staw łokciowy (zawiasowo-obrotowy).",
              "Staw skroniowo-żuchwowy.",
            ],
            correctIndex: 1,
            explanation:
              "Szwy czaszki to ścisłe połączenia tkanką łączną włóknistą (więzozrosty) zapewniające sztywną ochronę mózgowia bez torebki i jamy stawowej.",
          },
          {
            id: "bio-m6-l1-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Każde zakończenie aksonu motoneuronu docierające do włókna mięśniowego wyzwala nagły wzrost stężenia jonów Ca²⁺ w sarkoplazmie. Wyjaśnij molekularną rolę jonów Ca²⁺ w inicjowaniu skurczu sarkomeru.",
            modelAnswer:
              "Jony Ca²⁺ uwolnione z siateczki śródplazmatycznej wiążą się z troponiną na filamentach cienkich, co powoduje zmianę konformacji kompleksu troponina–tropomiozyna i odsłonięcie miejsc aktywnych aktyny dla główek miozyny, umożliwiając utworzenie mostków poprzecznych i wsuwanie filamentów.",
            rubricChecklist: [
              "wskazano wiązanie jonów Ca²⁺ z troponiną (na filamentach cienkich)",
              "opisano przesunięcie tropomiozyny i odsłonięcie miejsc wiązania miozyny na aktynie",
              "powiązano odsłonięcie aktyny z połączeniem główek miozyny / rozpoczęciem skurczu",
            ],
          },
        ],
        audioSummaryScript:
          "Zapamiętaj kompozyt kości oraz fizjologię sarkomeru. W kości kolagen odpowiada za elastyczność i odporność na zginanie, a sole fosforanu wapnia za twardość i wytrzymałość na nacisk. W skurczu mięśnia prążek ciemny A nigdy nie zmienia szerokości, bo jego długość wyznaczają filamenty miozynowe — skracają się jedynie prążki jasne I oraz środkowa strefa H przez ślizgowe wsuwanie aktyny między miozynę. Rozpoczęcie tego ruchu uruchamiają jony wapnia łączące się z troponiną i przesuwające tropomiozynę, natomiast odczepienie miozyny wymaga świeżego ATP. Włókna czerwone są bogate w mioglobinę i mitochondria do długiego wysiłku tlenowego.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2021 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2021-maj-f2015",
            taskHint:
              "Zad. 15: funkcje szkieletu, budowa histologiczna kości i porównanie tkanek",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2020 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2020-maj-f2015",
            taskHint:
              "Zad. 11: cechy morfologiczne i fizjologiczne trzech typów tkanki mięśniowej",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m6-l2",
        title:
          "Układ krążenia i odporność: cykl pracy serca, automatyzm, krzepnięcie, grupy krwi AB0/Rh oraz odporność swoista (MHC I/II, IgG)",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 4–6 pkt + Atlas 3D",
        isFreePreview: false,
        figureId: "fig-bio-przeciwcialo-igg",
        atlasDeepLink: {
          label: "Otwórz Atlas 3D — serce, zastawki, naczynia wieńcowe i układ chłonny",
          href: "/atlas",
        },
        relatedTheoryPath:
          "/theory/biologia/bio3-czesc-74-fizjologia-serca-i-krazenia-krwi",
        relatedChapter: {
          label: "Fizjologia serca, krążenia krwi i układ immunologiczny (Biologia na czasie 3)",
          href: "/theory/biologia/bio3-czesc-74-fizjologia-serca-i-krazenia-krwi",
        },
        summary:
          "Kolejność pracy węzłów układu bodźcoprzewodzącego i zastawek serca, kaskada krzepnięcia, konflikt serologiczny Rh oraz różnice między odpowiedzią humoralną (limfocyty B, IgG) a komórkową (Tc, MHC I/II).",
        coreExplanation: [
          "<strong>Automatyzm serca</strong> generuje <strong>węzeł zatokowo-przedsionkowy (SA)</strong> w prawym przedsionku, skąd pobudzenie trafia do węzła przedsionkowo-komorowego (AV — niewielkie opóźnienie pozwala dokończyć napełnianie komór), pęczka Hisa i włókien Purkinjego. Podczas <strong>skurczu komór</strong> ciśnienie wewnątrzkomorowe gwałtownie rośnie, zamyka zastawki przedsionkowo-komorowe (dwudzielną/mitralną lewą i trójdzielną prawą — pierwszy ton serca), otwiera <strong>zastawki półksiężycowate</strong> aorty i pnia płucnego i tłoczy krew do tętnic. Zapamiętaj bezwzględnie kryterium nazwy naczynia: <em>tętnica</em> zawsze wyprowadza krew z serca (w tym pień płucny prowadzący krew odtlenowaną do płuc), a <em>żyła</em> zawsze doprowadza krew do serca (żyły płucne prowadzą krew utlenowaną do lewego przedsionka).",
          "<strong>Krzepnięcie krwi</strong> po uszkodzeniu ściany naczynia uruchamia tromboplastyna tkankowa i płytki krwi (trombocyty) w obecności jonów <strong>Ca²⁺</strong> i witaminy K (niezbędnej do syntezy czynników w wątrobie): nieaktywna protrombina przekształca się w aktywną <strong>trombinę</strong>, która odcina końce rozpuszczalnego białka osocza <strong>fibrynogenu</strong>, zmieniając je w nierozpuszczalną sieć <strong>fibryny (włóknika)</strong> wiążącą krwinki w skrzep. Konflikt serologiczny (grupa <strong>Rh⁻ matki</strong> i <strong>Rh⁺ płodu</strong>): przy drugim dziecku Rh⁺ przeciwciała IgG matki (wytworzone przy pierwszym porodzie z krwią dziecka) przenikają przez łożysko i wywołują hemolizę erytrocytów płodu — zapobiega temu podanie immunoglobuliny anty-D matce zaraz po pierwszym porodzie.",
          "<strong>Odporność swoista</strong> dzieli się na <strong>humoralną</strong> (limfocyty B po aktywacji przez limfocyty Th CD4⁺ różnicują się w komórki plazmatyczne wydzielające przeciwciała IgG neutralizujące patogeny i aktywujące dopełniacz oraz w komórki pamięci) i <strong>komórkową</strong> (limfocyty Tc CD8⁺ rozpoznające obce epitopy na cząsteczkach <strong>MHC klasy I</strong> wszystkich komórek jądrzastych i zabijające zakażone wirusem bądź nowotworowe komórki przez perforyny i granzymy). Limfocyty Th CD4⁺ rozpoznają antygeny prezentowane wyłącznie na <strong>MHC klasy II</strong> komórek prezentujących antygen (makrofagi, komórki dendrytyczne, limfocyty B). <strong>Szczepionka</strong> zawiera antygen (buduje długotrwałą odporność czynną z pamięcią immunologiczną), a <strong>surowica</strong> — gotowe przeciwciała (krótkotrwała odporność bierna).",
        ],
        keyTakeaways: [
          "Tętnice płucne prowadzą krew odtlenowaną z prawej komory do płuc; żyły płucne prowadzą krew utlenowaną z płuc do lewego przedsionka.",
          "MHC I mają wszystkie komórki jądrzaste (rozpoznaje je limfocyt Tc CD8⁺); MHC II występują na komórkach APC (rozpoznaje je limfocyt Th CD4⁺).",
          "Przeciwciała produkują wyłącznie komórki plazmatyczne powstałe z limfocytów B (nigdy limfocyty Tc), a zastrzyk z surowicy nie tworzy komórek pamięci.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W każdej tętnicy płynie krew utlenowana o jasnoczerwonej barwie, ponieważ nazwa tętnica oznacza naczynie zaopatrzone w tlen.",
            correctAnswer:
              "Klasę naczynia określa wyłącznie kierunek przepływu krwi względem serca: tętnice wyprowadzają krew Z serca (pień i tętnice płucne niosą krew odtlenowaną), a żyły doprowadzają DO serca (żyły płucne niosą krew utlenowaną).",
            examinerReason:
              "Jedna z najczęstszych pułapek CKE w zadaniach Prawda/Fałsz o układzie krążenia.",
          },
          {
            wrongAnswer:
              "W konflikcie serologicznym matka z grupą krwi A Rh⁺ zagraża płodowi z grupą 0 Rh⁻ poprzez aglutynację erytrocytów przez białka anty-B.",
            correctAnswer:
              "Konflikt Rh zagraża płodowi wyłącznie wtedy, gdy matka ma czynnik Rh⁻, a płód odziedziczył po ojcu czynnik Rh⁺ — przeciwciała klasy IgG matki przenikają przez łożysko i niszczą erytrocyty płodu z antygenem D.",
            examinerReason:
              "Odwrócenie ról Rh⁻ u matki i Rh⁺ u płodu lub mylenie IgG (przechodzących przez łożysko w układzie Rh) z dużymi pentamerami IgM w układzie AB0.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m6-l2-tf",
            type: "tf",
            statement:
              "Szczepionki zawierające oczyszczone białko kolca wirusa (antygen) pobudzają powstawanie własnych komórek pamięci immunologicznej (odporność czynna), natomiast podanie gotowych przeciwciał w surowicy zapewnia ochronę krótkotrwałą bez wytworzenia komórek pamięci.",
            isTrue: true,
            explanation:
              "Prawda — szczepionka uruchamia pierwotną odpowiedź swoistą i zostawia klon komórek pamięci B i T; surowica neutralizuje toksynę lub wirusa doraźnie, ale obce immunoglobuliny ulegają rozkładowi w ciągu kilku tygodni.",
          },
          {
            id: "bio-m6-l2-mcq",
            type: "mcq",
            question:
              "Pacjent ma we krwi przeciwciała anty-A w osoczu, natomiast jego erytrocyty ulegają aglutynacji wyłącznie pod wpływem surowicy anty-B (nie reagują z anty-A i anty-D). Jaka jest grupa krwi tego pacjenta w układzie AB0 i Rh?",
            options: ["A Rh⁺", "B Rh⁻", "AB Rh⁺", "0 Rh⁻"],
            correctIndex: 1,
            explanation:
              "Obecność antygenu B na erytrocytach (aglutynacja z anty-B) oraz przeciwciał anty-A w osoczu odpowiada grupie B, a brak reakcji z anty-D wyznacza Rh⁻.",
          },
          {
            id: "bio-m6-l2-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Lewa komora serca ma znacznie grubszą warstwę mięśniówki (miokardium) niż prawa komora, choć obie tłoczą w jednym skurczu taką samą objętość wyrzutową krwi (~70 ml). Wyjaśnij związek tej różnicy w budowie z funkcją obu komór.",
            modelAnswer:
              "Prawa komora tłoczy krew pod niskim ciśnieniem jedynie na krótką odległość do płuc (obieg mały, niski opór naczyniowy), natomiast lewa komora musi wygenerować wysokie ciśnienie skurczowe, aby pokonać znacznie większy opór naczyń obwodowych i rozprowadzić krew po całym organizmie (obieg duży).",
            rubricChecklist: [
              "wskazano pompowanie krwi przez lewą komorę do całego ciała / obiegu dużego (pod wyższym ciśnieniem / większym oporem)",
              "wskazano pompowanie krwi przez prawą komorę wyłącznie do płuc / obiegu małego (krótka droga, niższy opór)",
              "powiązano grubość mięśniówki z wielkością siły / ciśnienia potrzebnego do wypchnięcia krwi",
            ],
          },
        ],
        audioSummaryScript:
          "W układzie krążenia rozdzielaj sztywno dwa pojęcia: tętnica wyprowadza krew z serca, więc tętnica płucna niesie krew odtlenowaną, a żyła płucna wraca z krwią utlenowaną. Grubość ściany lewej komory tłumacz większym oporem i dystansem całego krążenia dużego w porównaniu z obiegiem płucnym. W odporności zapamiętaj duet MHC i limfocytów: każda komórka jądrzasta wystawia MHC klasy pierwszej dla cytotoksycznych limfocytów T niszczących komórki zakażone, natomiast komórki prezentujące antygen pokazują fragmenty białek na MHC klasy drugiej dla limfocytów pomocniczych T, które uruchamiają produkcję przeciwciał przez komórki plazmatyczne z limfocytów B.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2024 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2024-maj-f2023",
            taskHint:
              "Zad. 12 i Zad. 17: odpowiedź immunologiczna oraz niedobór odporności SCID",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2019 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2019-maj-f2015",
            taskHint:
              "Zad. 14 i Zad. 18: budowa immunoglobuliny IgG i dziedziczenie układu AB0",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m6-l3",
        title:
          "Układ oddechowy i pokarmowy: mechanika wentylacji, krzywa dysocjacji oksyhemoglobiny (efekt Bohra), enzymy trawienne i wchłanianie",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 4–6 pkt + Atlas 3D",
        isFreePreview: false,
        figureId: "fig-fizjo-wymiana-gazowa-bohr",
        atlasDeepLink: {
          label: "Otwórz Atlas 3D — drzewo oskrzelowe, płuca, przepona i narządy trawienne",
          href: "/atlas",
        },
        relatedTheoryPath:
          "/theory/biologia/bio3-czesc-59-wentylacja-pluc-i-wymiana-gazowa",
        relatedChapter: {
          label: "Wentylacja płuc i wymiana gazowa (Biologia na czasie 3)",
          href: "/theory/biologia/bio3-czesc-59-wentylacja-pluc-i-wymiana-gazowa",
        },
        summary:
          "Mechanika wdechu i wydechu przez ujemne ciśnienie w jamie opłucnej, surfaktant, efekt Bohra i mioglobina vs hemoglobina płodowa oraz lokalizacja i pH działania wszystkich enzymów trawiennych.",
        coreExplanation: [
          "<strong>Wentylacja płuc</strong> zależy od zmiany objętości klatki piersiowej przenoszonej na płuca przez podciśnienie między blaszkami <strong>opłucnej</strong>. Podczas spokojnego <strong>wdechu</strong> (proces czynny!) skurcz przepony (spłaszcza się w dół) oraz mięśni międzyżebrowych zewnętrznych (unoszą żebra) zwiększa objętość klatki piersiowej — spadek ciśnienia w pęcherzykach płucnych poniżej ciśnienia atmosferycznego zasysa powietrze. Podczas spokojnego <strong>wydechu</strong> mięśnie rozkurczają się biernie, a sprężystość płuc wypycha powietrze. Wewnątrz pęcherzyków pneumocyty typu II wydzielają fosfolipidowo-białkowy <strong>surfaktant</strong>, który zmniejsza napięcie powierzchniowe warstewki wody i zapobiega sklejaniu oraz zapadaniu się pęcherzyków płucnych.",
          "<strong>Krzywa dysocjacji oksyhemoglobiny</strong> ma kształt sigmoidalny dzięki zjawisku kooperatywności czterech podjednostek Hb. W pracujących tkankach (wzrost pCO₂, spadek pH przez H⁺ z kwasu węglowego i mleczanu, wzrost temperatury) krzywa przesuwa się w prawo (<strong>efekt Bohra</strong>) — przy tym samym ciśnieniu parcjalnym tlenu hemoglobina ma mniejsze powinowactwo i łatwiej oddaje O₂ mięśniom. Odwrotnie, <strong>mioglobina</strong> mięśni i <strong>hemoglobina płodowa (HbF)</strong> mają krzywą przesuniętą w lewo (wyższe powinowactwo do O₂ niż HbA matki przy niskim pO₂ w łożysku). CO₂ krąży we krwi głównie (ok. 70 %) w osoczu jako jony <strong>wodorowęglanowe (HCO₃⁻)</strong> powstające w erytrocytach pod wpływem anhydrazy węglanowej.",
          "W <strong>układzie pokarmowym</strong> pamiętaj dokładne optima pH i proenzymy: <strong>jama ustna</strong> (pH obojętne ~7, α-amylaza ślinowa trawi skrobię/glikogen do dekstryn i maltozy); <strong>żołądek</strong> (pH kwaśne ~2 z HCl: HCl aktywuje <em>pepsynogen → pepsyna</em> tnąca białka na polipeptydy oraz denaturuje białka i niszczy drobnoustroje; komórki okładzinowe wydzielają czynnik wewnętrzny Castle'a do wchłaniania witaminy B₁₂); <strong>dwunastnica i jelito cienkie</strong> (pH zasadowe ~8 dzięki HCO₃⁻ z soku trzustkowego): żółć z wątroby (nie zawiera enzymów!) <em>emulguje</em> tłuszcze (zwiększa powierzchnię dla lipazy trzustkowej); trypsynogen aktywuje enterokinaza błony śluzowej jelita do trypsyny; aminopeptydazy, nukleotydazy i disacharydazy (maltaza, laktaza, sacharaza) na rąbku szczoteczkowym kończą trawienie przed wchłonięciem cukrów i aminokwasów do naczyń krwionośnych (żyłą wrotną do wątroby), a produktów lipidowych jako chylomikronów do <strong>naczyń limfatycznych (mlecznych)</strong> kosmków.",
        ],
        keyTakeaways: [
          "Efekt Bohra (spadek pH / wzrost CO₂ / wzrost temperatury) przesuwa krzywą wiązania hemoglobiny w PRAWO = słabsze wiązanie O₂ = intensywniejsze oddawanie O₂ tkankom.",
          "Żółć produkowana przez wątrobę i zagęszczana w pęcherzyku żółciowym nie zawiera enzymów trawiennych — sole kwasów żółciowych emulgują krople tłuszczu mechanicznie.",
          "Monosacharydy i aminokwasy wchłaniane są do krwi (układ wrotny wątroby), a resyntetyzowane w enterocytach triacyloglicerole w chylomikronach trafiają najpierw do limfy (chłonki) kosmków.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Hemoglobina płodowa (HbF) ma krzywą dysocjacji przesuniętą w prawo względem hemoglobiny matki (HbA), co ułatwia matce oddawanie tlenu przez łożysko.",
            correctAnswer:
              "Krzywa dysocjacji HbF leży na LEWO od krzywej HbA matki — oznacza to większe powinowactwo HbF do tlenu, dzięki czemu płód skutecznie odbiera O₂ od krwi matki na granicy łożyska przy niskim pO₂.",
            examinerReason:
              "Odwrócenie kierunku krzywej powinowactwa do tlenu — jedno z klasycznych zadań z analizy wykresów w CKE.",
          },
          {
            wrongAnswer:
              "Żółć wydzielana przez pęcherzyk żółciowy zawiera lipazę żółciową rozkładającą tłuszcze na glicerol i kwasy tłuszczowe.",
            correctAnswer:
              "Żółć powstaje w wątrobie (w pęcherzyku jest tylko magazynowana i zagęszczana) i nie zawiera żadnego enzymu — obecne w niej sole kwasów żółciowych wyłącznie emulgują tłuszcze na drobne kropelki, zwiększając powierzchnię dostępu dla lipazy trzustkowej.",
            examinerReason:
              "Błędne przypisanie pęcherzykowi żółciowemu produkcji żółci oraz przypisanie żółci hydrolizy wiązań estrowych.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m6-l3-tf",
            type: "tf",
            statement:
              "Wniknięcie powietrza atmosferycznego do jamy opłucnej (odma opłucnowa) wyrównuje ciśnienie wokół płuca z ciśnieniem atmosferycznym i powoduje zapadnięcie się płuca po stronie urazu.",
            isTrue: true,
            explanation:
              "Prawda — utrata podciśnienia w jamie opłucnej pozwala sprężystej tkance płucnej zapaść się niezależnie od pracy mięśni oddechowych.",
          },
          {
            id: "bio-m6-l3-mcq",
            type: "mcq",
            question:
              "Która droga transportuje wchłonięte w enterocytach jelita cienkiego produkty trawienia tłuszczów (odbudowane w chylomikrony) do krwiobiegu z ominięciem bezpośredniego przejścia przez żyłę wrotną?",
            options: [
              "Naczynie włosowate krwionośne kosmka → tętnica wątrobowa → serce.",
              "Naczynie chłonne (limfatyczne) kosmka jelitowego → przewód piersiowy → lewy kąt żylny.",
              "Tętniczka doprowadzająca → kłębuszek nerkowy → moczowód.",
              "Przewód żółciowy wspólny → dwunastnica → pęcherzyk żółciowy.",
            ],
            correctIndex: 1,
            explanation:
              "Duże cząsteczki chylomikronów opuszczają enterocyty drogą egzocytozy do centralnego naczynia chłonnego kosmka i przez układ limfatyczny trafiają do układu żylnego u podstawy szyi.",
          },
          {
            id: "bio-m6-l3-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij, dlaczego długotrwała aktywność mięśni szkieletowych podczas biegu (wzrost stężenia jonów H⁺ i CO₂ we krwi kapilarnej mięśni) zwiększa uwalnianie tlenu z oksyhemoglobiny.",
            modelAnswer:
              "Wzrost ciśnienia parcjalnego CO₂ i spadek pH krwi (wzrost stężenia H⁺) w pracującym mięśniu zmieniają konformację przestrzenną białka hemoglobiny (efekt Bohra), zmniejszając jej powinowactwo do tlenu (przesunięcie krzywej dysocjacji w prawo) i przyspieszając dysocjację O₂ do miocytów.",
            rubricChecklist: [
              "powiązano wzrost CO₂ i/lub spadek pH ze zmianą konformacji / spadkiem powinowactwa hemoglobiny do O₂",
              "odniesiono się do efektu Bohra lub przesunięcia krzywej dysocjacji w prawo",
              "wskazano skutek: szybsze uwalnianie / oddawanie O₂ w kapilarach pracujących mięśni",
            ],
          },
        ],
        audioSummaryScript:
          "W wentylacji płuc wdech jest aktem czynnym: przepona spłaszcza się i żebra unoszą się w górę, obniżając ciśnienie w pęcherzykach dzięki podciśnieniu w jamie opłucnej oraz surfaktantowi przeciw zapadaniu pęcherzyków. Krzywa dysocjacji hemoglobiny w pracującym mięśniu wędruje w prawo pod wpływem kwasu i dwutlenku węgla, ułatwiając oddanie tlenu, podczas gdy hemoglobina płodowa i mioglobina są przesunięte w lewo. W układzie pokarmowym pamiętaj o pH i emulgacji: pepsyna trawi białka w żołądku przy kwasie solnym, żółć z wątroby tylko emulguje tłuszcze bez enzymów, cukry i aminokwasy idą żyłą wrotną do wątroby, a chylomikrony wchłaniane są do limfy kosmków.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2023 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2023-maj-f2023",
            taskHint:
              "Zad. 9, 10 i 11: wątroba i układ wrotny, tchawica oraz krzywa dysocjacji hemoglobiny",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2020 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2020-maj-f2015",
            taskHint:
              "Zad. 14 i Zad. 16: surfaktant pęcherzykowy i trawienie dwucukrów (laktaza)",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m6-l4",
        title:
          "Układ wydalniczy: budowa nefronu (sieć dziwna), filtracja kłębuszkowa, resorpcja kanalikowa oraz regulacja ADH i aldosteronem",
        estimatedMinutes: 13,
        examWeightLabel: "Pewniak CKE • 2–4 pkt + Atlas 3D",
        isFreePreview: false,
        figureId: "fig-anat-nefron-nerka",
        atlasDeepLink: {
          label: "Otwórz Atlas 3D — nerki, moczowody i unaczynienie układu moczowego",
          href: "/atlas",
        },
        relatedTheoryPath:
          "/theory/biologia/bio3-czesc-98-budowa-i-funkcjonowanie-ukladu-moczowego",
        relatedChapter: {
          label: "Budowa i funkcjonowanie układu moczowego (Biologia na czasie 3)",
          href: "/theory/biologia/bio3-czesc-98-budowa-i-funkcjonowanie-ukladu-moczowego",
        },
        summary:
          "Różnica średnic tętniczek kłębuszka (sieć dziwna tętniczo-tętnicza), skład moczu pierwotnego vs ostatecznego, wzmacniacz przeciwprądowy pętli Henlego oraz hormony regulujące objętość i skład moczu.",
        coreExplanation: [
          "Podstawową jednostką czynnościową nerki jest <strong>nefron</strong>. Krew wpływa do niego przez <strong>tętniczkę doprowadzającą</strong> o większej średnicy, przechodzi przez kłębuszek naczyń włosowatych (<strong>sieć dziwną tętniczo-tętniczą</strong> — <em>rete mirabile</em>) i odpływa znacznie węższą <strong>tętniczką odprowadzającą</strong>. Różnica średnic wytwarza w kłębuszku wysokie ciśnienie hydrostatyczne krwi napędzające nieselektywną <strong>ultrafiltrację</strong> osocza do światła torebki Bowmana (powstaje ~180 l/dobę <strong>moczu pierwotnego</strong> o składzie identycznym z osoczem pozbawionym dużych białek i elementów morfotycznych).",
          "W <strong>kanaliku krętym I rzędu (proksymalnym)</strong> o ścianie z mikrokosmkami zachodzi intensywna, obowiązkowa <strong>resorpcja zwrotna</strong> (w tym aktywny wychwyt 100 % glukozy i aminokwasów oraz większości NaCl i ~65–70 % wody), a także <strong>sekrecja kanalikowa</strong> (usuwanie H⁺, NH₄⁺, reszt leków i barwników z krwi do światła kanalika). Następnie <strong>pętla Henlego</strong> w rdzeniu nerki wytwarza wysoki gradient osmotyczny w tkance śródmiąższowej: ramię zstępujące jest przepuszczalne wyłącznie dla wody (pasywne zagęszczenie płynu), a ramię wstępujące aktywnie pompuje jony Na⁺ i Cl⁻ na zewnątrz, będąc nieprzepuszczalnym dla wody (<strong>wzmacniacz przeciwprądowy</strong>).",
          "Ostateczne dostosowanie objętości i zagęszczenia <strong>moczu ostatecznego</strong> (~1,5 l/dobę; bez glukozy i białek, z mocznikiem, kreatyniną i jonami) zachodzi w kanaliku krętym II rzędu (dystalnym) i kanaliku zbiorczym pod kontrolą hormonów: <strong>wazopresyna (ADH)</strong> z tylnego płata przysadki zwiększa wbudowanie kanałów wodnych (akwaporyn-2) w błonę kanalików zbiorczych, nasilając resorpcję wody i zagęszczając mocz w odwodnieniu; <strong>aldosteron</strong> z kory nadnerczy nasila zwrotne wchłanianie jonów Na⁺ (i tym samym wody) oraz wydalanie K⁺.",
        ],
        keyTakeaways: [
          "Mocz pierwotny zdrowego człowieka zawiera glukozę i aminokwasy w stężeniu osoczowym (brak dużych białek); mocz ostateczny nie zawiera ani glukozy, ani białek.",
          "Pętla Henlego ssaków i ptaków pozwala wytwarzać mocz hipertoniczny względem osocza; im dłuższa pętla (np. u gryzoni pustynnych), tym silniejsze zagęszczanie moczu.",
          "Alkohol hamuje wydzielanie ADH z przysadki, zmniejszając liczbę akwaporyn w kanaliku zbiorczym i powodując wydalanie dużych ilości rozcieńczonego moczu.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W moczu pierwotnym zdrowego człowieka znajduje się już dużo mocznika oraz brak jakichkolwiek cząsteczek glukozy i aminokwasów.",
            correctAnswer:
              "Filtracja w kłębuszku zależy od wielkości cząsteczek i ciśnienia — dlatego glukoza i aminokwasy swobodnie przechodzą do moczu pierwotnego, a zostają niemal w 100 % odzyskane dopiero w drodze aktywnego transportu zwrotnego w kanaliku I rzędu.",
            examinerReason:
              "Pomylenie składu moczu pierwotnego (który zawiera glukozę i aminokwasy) z moczem ostatecznym (z którego są już wchłonięte zwrotnie).",
          },
          {
            wrongAnswer:
              "Wazopresyna (ADH) zwiększa filtrację kłębuszkową i ilość wydalanego moczu, aby oczyścić organizm z nadmiaru wody.",
            correctAnswer:
              "Wazopresyna (hormon antydiuretyczny) zatrzymuje wodę w organizmie — zwiększa przepuszczalność ścian kanalików zbiorczych dla wody, co ZMNIEJSZA objętość moczu ostatecznego i zwiększa jego zagęszczenie.",
            examinerReason:
              "Odwrócenie działania ADH (diureza vs antydiureza).",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m6-l4-tf",
            type: "tf",
            statement:
              "Obecność glukozy w moczu ostatecznym (glukozuria) w źle kontrolowanej cukrzycy pojawia się wtedy, gdy stężenie glukozy w przesączu przekracza maksymalną zdolność transportową białek nośnikowych w kanaliku krętym I rzędu.",
            isTrue: true,
            explanation:
              "Prawda — transportery SGLT w kanaliku proksymalnym ulegają wysyceniu powyżej tzw. progu nerkowego (~180 mg/dl), dlatego nadmiar przefiltrowanej glukozy nie wraca do krwi i przechodzi do moczu ostatecznego.",
          },
          {
            id: "bio-m6-l4-mcq",
            type: "mcq",
            question:
              "Które naczynie w nerce dostarcza krew bezpośrednio DO kłębuszka nerkowego oraz dlaczego jego średnica ma kluczowe znaczenie dla filtracji?",
            options: [
              "Żyła nerkowa o cieńszej ścianie niż tętnica nerkowa.",
              "Tętniczka doprowadzająca szersza od tętniczki odprowadzającej, co wytwarza wysokie ciśnienie hydrostatyczne w kapilarach kłębuszka.",
              "Tętniczka odprowadzająca szersza od doprowadzającej, co zmniejsza ciśnienie osmotyczne.",
              "Naczynie limfatyczne zbierające chłonkę z miedniczki nerkowej.",
            ],
            correctIndex: 1,
            explanation:
              "Szersza tętniczka doprowadzająca i węższa odprowadzająca podnoszą ciśnienie hydrostatyczne w sieci dziwnej tętniczo-tętniczej kłębuszka, umożliwiając filtrację.",
          },
          {
            id: "bio-m6-l4-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "U gatunku skoczka pustynnego pętle Henlego sięgają znacznie głębiej w rdzeń nerki niż u bobra zamieszkującego rzeki. Wyjaśnij znaczenie przystosowawcze tej różnicy anatomicznej.",
            modelAnswer:
              "Bardzo długa pętla Henlego w rdzeniu nerki wytwarza wyższy gradient hiperosmotyczny w tkance rdzenia, co umożliwia znacznie większe zwrotne odzyskiwanie wody z kanalików zbiorczych i wydalanie ekstremalnie małej objętości silnie zagęszczonego moczu, pozwalając przetrwać na pustyni bez wody do picia.",
            rubricChecklist: [
              "powiązano długość pętli Henlego z większym gradientem osmotycznym w rdzeniu nerki",
              "wskazano intensywniejsze wchłanianie zwrotne (resorpcję) wody",
              "wskazano efekt przystosowawczy: wydalanie bardziej zagęszczonego moczu i oszczędzanie wody w środowisku suchym",
            ],
          },
        ],
        audioSummaryScript:
          "Mechanizm pracy nefronu opiera się na trzech filarach. Pierwszy to filtracja napędzana wysokim ciśnieniem dzięki szerszej tętniczce doprowadzającej i węższej odprowadzającej, które tworzą sieć dziwną tętniczo-tętniczą. Do moczu pierwotnego przechodzi woda, mocznik i cała glukoza oraz aminokwasy, a zostają w krwi białka i krwinki. Drugi filar to obowiązkowy odzysk glukozy, aminokwasów i jonów w kanaliku pierwszym przy wsparciu ATP. Trzeci filar to wzmacniacz przeciwprądowy pętli Henlego oraz kontrola hormonalna w kanalikach zbiorczych: wazopresyna otwiera kanały wodne w odwodnieniu, zagęszczając mocz, a aldosteron podkręca resorpcję jonów sodu.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2021 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2021-maj-f2015",
            taskHint:
              "Zad. 12: długość pętli Henlego, zagęszczanie moczu i oszczędzanie wody",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2015 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2015-maj-f2015",
            taskHint:
              "Zad. 3: regulacja objętości moczu i wydalanie w trakcie wysiłku fizycznego",
          },
        ],
      }),
    ],
  },
];
