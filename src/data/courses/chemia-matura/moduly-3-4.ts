import type { SportNotesLesson, SportNotesModule } from "@/types/courses";

function makeChemLesson(
  input: Omit<SportNotesLesson, "contentHtml" | "duration" | "audioUrl"> & {
    estimatedMinutes: number;
    coreExplanation: string[];
  },
): SportNotesLesson {
  return {
    ...input,
    duration: `${input.estimatedMinutes} min`,
    contentHtml: input.coreExplanation.map((p) => `<p>${p}</p>`).join(""),
    audioUrl: `/audio/courses/course-matura-chemia-pr/${input.id}.mp3`,
  };
}

export const CHEM_MODULY_3_4: SportNotesModule[] = [
  {
    id: "chem-mod-3",
    title: "Moduł 3: Wiązania, Geometria i Oddziaływania",
    isFreePreview: false,
    lessons: [
      makeChemLesson({
        id: "chem-m3-l1",
        title:
          "Wiązania jonowe, kowalencyjne (niespolaryzowane, spolaryzowane, koordynacyjne) i metaliczne — wzory Lewisa",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 2–4 pkt w każdym arkuszu",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem1-czesc-204-wiazania-jonowe-kowalencyjne-koordynacyjne-i-metaliczne",
        relatedChapter: {
          label:
            "Wiązania chemiczne: jonowe, kowalencyjne, koordynacyjne i metaliczne (To jest chemia 1)",
          href: "/theory/chemia/chem1-czesc-204-wiazania-jonowe-kowalencyjne-koordynacyjne-i-metaliczne",
        },
        summary:
          "Klasyfikacja wiązań według różnicy elektroujemności i wyjątków Paulinga, poprawne rysowanie wzorów elektronowych Lewisa z wiązaniami koordynacyjnymi oraz zależność przewodnictwa od typu sieci.",
        coreExplanation: [
          "Powstawanie wiązań chemicznych wynika z dążenia atomów do obniżenia energii potencjalnej układu oraz osiągnięcia trwałej konfiguracji gazu szlachetnego (dubletu dla wodoru lub oktetu dla pierwiastków drugiego okresu). Kryterium różnicy elektroujemności Paulinga $\\Delta \\chi$ stanowi punkt wyjścia, ale na maturze CKE trzeba znać wyjątki: czysty gazowy $\\ce{HF}$ mimo $\\Delta \\chi = 4{,}0 - 2{,}2 = 1{,}8$ tworzy wiązanie kowalencyjne silnie spolaryzowane (niskie temperatury topnienia i wrzenia), a stałe sole amonowe, takie jak $\\ce{NH4Cl}$, łączą w jednej sieci kationy $\\ce{NH4+}$ i aniony $\\ce{Cl-}$ wiązaniem jonowym przy jednoczesnym występowaniu wiązań kowalencyjnych spolaryzowanych i koordynacyjnego wewnątrz kationu amonowego. $$[Kryterium elektroujemności Paulinga i wyjątki CKE | metal + niemetal vs niemetale]\\Delta\\chi \\ge 1{,}7 \\Rightarrow \\text{jonowe (np. }\\ce{NaCl, CaO}\\text{)}, \\qquad 0{,}4 \\le \\Delta\\chi \\lt 1{,}7 \\Rightarrow \\text{kowalencyjne spolaryzowane}, \\qquad \\Delta\\chi \\lt 0{,}4 \\Rightarrow \\text{niespolaryzowane}$$",
          "<strong>Wiązanie koordynacyjne (donorowo-akceptorowe)</strong> powstaje wówczas, gdy oba elektrony tworzące wspólną parę wiążącą pochodzą od jednego atomu — <strong>donora</strong> (posiadającego wolną parę elektronową, np. $\\ce{N}$ w $\\ce{NH3}$ lub $\\ce{O}$ w $\\ce{H2O}$), który przekazuje ją do pustego orbitalu atomu <strong>akceptora</strong> (np. kationu $\\ce{H+}$ lub atomu $\\ce{B}$ w $\\ce{BF3}$). Po utworzeniu wiązania w jonie $\\ce{NH4+}$ wszystkie cztery wiązania $\\ce{N-H}$ stają się całkowicie równocenne pod względem długości i energii. Rysując wzory Lewisa cząsteczek i jonów tlenowych ($\\ce{CO}$, $\\ce{SO2}$, $\\ce{HNO3}$, $\\ce{H2SO4}$), pamiętaj o żelaznej regule: pierwiastki 2. okresu ($\\ce{C, N, O, F}$) mają wyłącznie cztery orbitale walencyjne ($2s, 2p_x, 2p_y, 2p_z$) i nigdy nie przekraczają oktetu (maksymalnie 4 pary elektronowe wokół atomu). $$[Tworzenie wiązań koordynacyjnych oraz bilans par w HNO3 | donor → akceptor]\\ce{:\\!NH3 + H+ -> [NH4]+}, \\qquad \\ce{BF3 + F- -> [BF4]-}, \\qquad \\ce{H-O-N(=O)->O}\\;(\\text{oktet na N: }4\\text{ pary})$$",
          "<strong>Wiązanie metaliczne</strong> tworzy się między atomami o niskiej energii jonizacji, gdzie kationy metalu zajmują węzły sieci krystalicznej otoczone wspólnym, zdelokalizowanym „gazem elektronowym”. Obecność ruchliwych elektronów walencyjnych tłumaczy wysokie przewodnictwo elektryczne i cieplne metali w stanie stałym i ciekłym oraz ich kowalność (przesunięcie warstw kationów nie wywołuje odpychania jednoimiennych ładunków). Z kolei kryształy jonowe ($\\ce{KBr}$, $\\ce{NaCl}$) są w stanie stałym izolatorami i wykazują kruchość, ponieważ unieruchomione jony po uderzeniu trafiają naprzeciw jednoimiennych sąsiadów, rozsadzając sieć; przewodzą prąd dopiero po stopieniu lub rozpuszczeniu w wodzie. $$[Przewodnictwo elektryczne a ruchomość nośników ładunku | stan stały vs stopiony]\\ce{KCl(s)}\\;(\\text{izolator}) \\xrightarrow{T_{\\text{top}} = 770\\,^\\circ\\text{C}} \\ce{K+(l) + Cl-(l)}\\;(\\text{przewodzi prąd}), \\qquad \\ce{Cu(s)}\\;(\\text{przewodzi dzięki }e^-\\text{ zdelok.})$$",
        ],
        keyTakeaways: [
          "Kryterium $\\Delta \\chi \\ge 1{,}7$ nie działa mechanicznie dla związków dwóch niemetali: czysty $\\ce{HF}$ ma wiązanie kowalencyjne spolaryzowane.",
          "Pierwiastki 2. okresu ($\\ce{C, N, O, F}$) nigdy nie tworzą więcej niż 4 wiązań (tzw. zakaz rozszerzania oktetu); w $\\ce{HNO3}$ azot tworzy 4 pary wiążące (w tym jedno wiązanie koordynacyjne).",
          "W jonie $\\ce{NH4+}$ lub $\\ce{H3O+}$ wiązanie koordynacyjne po utworzeniu nie różni się długością ani energią od pozostałych wiązań.",
          "Substancje jonowe nie przewodzą prądu w stanie stałym (brak swobodnych jonów), natomiast metale przewodzą prąd zarówno jako ciała stałe, jak i stopy.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W cząsteczce kwasu azotowego(V) HNO₃ atom azotu tworzy pięć wiązań kowalencyjnych: dwa podwójne z atomami tlenu i jedno pojedyncze z grupą –OH.",
            correctAnswer:
              "Atom azotu w $\\ce{HNO3}$ tworzy cztery pary wiążące: jedno pojedyncze wiązanie z grupą $\\ce{-OH}$, jedno podwójne z jednym atomem tlenu oraz jedno wiązanie koordynacyjne (donorowo-akceptorowe) z drugim atomem tlenu (z delokalizacją $\\pi$ między dwoma końcowymi atomami tlenu).",
            examinerReason:
              "Azot leży w 2. okresie i dysponuje jedynie czterema orbitalami walencyjnymi ($2s, 2p$), więc utworzenie pięciu wiązań (10 elektronów) łamie regułę oktetu i skutkuje 0 pkt.",
          },
          {
            wrongAnswer:
              "Związek NH₄NO₃ zawiera wyłącznie wiązania kowalencyjne spolaryzowane, ponieważ składa się z samych niemetali (N, H, O).",
            correctAnswer:
              "Azotan(V) amonu $\\ce{NH4NO3}$ ma budowę jonową: między kationem $\\ce{NH4+}$ a anionem $\\ce{NO3-}$ występuje wiązanie jonowe, natomiast wewnątrz obu jonów wieloatomowych działają wiązania kowalencyjne spolaryzowane i koordynacyjne.",
            examinerReason:
              "Sole amonowe zbudowane z samych niemetali są klasyczną pułapką CKE — brak atomu metalu nie wyklucza wiązania jonowego między jonami złożonymi.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m3-l1-tf",
            type: "tf",
            statement:
              "W cząsteczce tlenku węgla(II) CO występują dwa wiązania kowalencyjne uwspólnione oraz jedno wiązanie koordynacyjne, w którym donorem pary elektronowej jest atom tlenu.",
            isTrue: true,
            explanation:
              "Prawda — atom węgla (4 elektrony walencyjne) i atom tlenu (6 elektronów walencyjnych) tworzą dwa klasyczne wiązania kowalencyjne oraz trzecie wiązanie koordynacyjne od tlenu (donor) do węgla (akceptor), dzięki czemu oba atomy osiągają oktet.",
          },
          {
            id: "chem-m3-l1-mcq",
            type: "mcq",
            question:
              "W którym zestawie wszystkie trzy drobiny zawierają co najmniej jedno wiązanie koordynacyjne (donorowo-akceptorowe)?",
            options: [
              "CH₄, CO₂, NH₃",
              "H₃O⁺, BF₄⁻, HNO₃",
              "NaCl, HCl, Cl₂",
              "H₂O, OF₂, C₂H₂",
            ],
            correctIndex: 1,
            explanation:
              "Poprawna jest odpowiedź B: jon $\\ce{H3O+}$ powstaje przez przyłączenie $\\ce{H+}$ do wolnej pary tlenu w $\\ce{H2O}$, jon $\\ce{BF4-}$ przez przekazanie pary elektronowej $\\ce{F-}$ do pustego orbitalu atomu boru, a w $\\ce{HNO3}$ azot jest donorem pary dla jednego z atomów tlenu.",
          },
          {
            id: "chem-m3-l1-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij na poziomie mikroskopowym (odnosząc się do budowy sieci krystalicznej), dlaczego chlorek sodu NaCl nie przewodzi prądu elektrycznego w stanie stałym, natomiast przewodzi go po stopieniu oraz po rozpuszczeniu w wodzie.",
            modelAnswer:
              "W stałym krysztale $\\ce{NaCl}$ kationy $\\ce{Na+}$ i aniony $\\ce{Cl-}$ są sztywno związane oddziaływaniami elektrostatycznymi w węzłach sieci krystalicznej i nie mogą się przemieszczać. Dopiero po stopieniu lub dysocjacji w wodzie sieć ulega rozerwaniu, a uwolnione jony stają się ruchomymi nośnikami ładunku elektrycznego.",
            rubricChecklist: [
              "wskazano obecność kationów $\\ce{Na+}$ i anionów $\\ce{Cl-}$ unieruchomionych w węzłach sieci krystalicznej ciała stałego",
              "powiązano brak przewodnictwa w stanie stałym z brakiem swobodnych/ruchomych nośników ładunku",
              "wyjaśniono, że stopienie lub rozpuszczenie w wodzie uwalnia jony zdolne do uporządkowanego ruchu w polu elektrycznym",
            ],
          },
        ],
        audioSummaryScript:
          "Rodzaj wiązania chemicznego przewidujemy z różnicy elektroujemności oraz charakteru pierwiastków, lecz na maturze trzeba pamiętać o dwóch pułapkach. Po pierwsze, gazowy fluorowodór mimo różnicy równej jeden i osiem dziesiątych ma wiązanie kowalencyjne spolaryzowane, a sole amonowe łączą wiązanie jonowe między jonami ze strukturą kowalencyjno-koordynacyjną wewnątrz nich. Po drugie, pierwiastki drugiego okresu, jak azot w kwasie azotowym pięć, nigdy nie przekraczają oktetu. W wiązaniu koordynacyjnym oba elektrony daje donor, na przykład azot w amoniaku łączący się z protonem. Na koniec pamiętaj, że kryształ jonowy przewodzi prąd dopiero po stopieniu lub rozpuszczeniu.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Zadania z części początkowej: klasyfikacja wiązań i wzory elektronowe Lewisa",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2021 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2021-maj-f2015",
            taskHint:
              "Sprawdź ocenianie wiązań koordynacyjnych oraz przewodnictwa substancji jonowych",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m3-l2",
        title:
          "Hybrydyzacja (sp, sp², sp³), wiązania σ i π, delokalizacja elektronów",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 2–3 pkt (hybrydyzacja + σ/π)",
        isFreePreview: false,
        figureId: "fig-chem-hybrydyzacja-vsepr",
        relatedTheoryPath:
          "/theory/chemia/chem1-czesc-205-hybrydyzacja-vsepr-ksztalt-czasteczek-i-polarnosc",
        relatedChapter: {
          label:
            "Hybrydyzacja orbitali atomowych, metoda VSEPR i polarność (To jest chemia 1)",
          href: "/theory/chemia/chem1-czesc-205-hybrydyzacja-vsepr-ksztalt-czasteczek-i-polarnosc",
        },
        summary:
          "Algorytm wyznaczania hybrydyzacji przez liczbę przestrzenną (LP = σ + WPE), rozróżnianie nakładania czołowego (σ) od bocznego (π) oraz zjawisko delokalizacji elektronów w benzenie i anionach tlenowych.",
        coreExplanation: [
          "<strong>Hybrydyzacja</strong> to matematyczne uśrednienie (wymieszanie) orbitali atomowych $s$ i $p$ w obrębie jednej powłoki walencyjnej prowadzące do powstania równocennych energetycznie orbitali zhybrydyzowanych, które minimalizują wzajemne odpychanie par elektronowych. Aby błyskawicznie określić typ hybrydyzacji atomu centralnego w zadaniu maturalnym, oblicz <strong>liczbę przestrzenną ($LP$)</strong> równą sumie utworzonych przez ten atom wiązań typu $\\sigma$ oraz jego wolnych par elektronowych ($WPE$): $LP = 4$ daje hybrydyzację $sp^3$, $LP = 3$ daje $sp^2$, a $LP = 2$ daje $sp$. $$[Algorytm wyznaczania hybrydyzacji atomu centralnego | orbitale p niezhybrydyzowane tworzą π]LP = n_\\sigma + n_{\\text{WPE}}: \\quad LP = 4 \\Rightarrow sp^3\\;(0\\;p), \\qquad LP = 3 \\Rightarrow sp^2\\;(1\\;p), \\qquad LP = 2 \\Rightarrow sp\\;(2\\;p)$$",
          "<strong>Wiązanie $\\sigma$</strong> tworzy się w wyniku <strong>czołowego nakładania</strong> orbitali wzdłuż osi łączącej jądra atomowe (może powstać między orbitalami $s–s$, $s–p$, $p–p$ oraz orbitalami zhybrydyzowanymi). Każde wiązanie pojedyncze jest wiązaniem $\\sigma$, podwójne składa się z $1\\sigma + 1\\pi$, a potrójne z $1\\sigma + 2\\pi$. <strong>Wiązanie $\\pi$</strong> powstaje przez <strong>boczne nakładanie</strong> wyłącznie równoległych, niezhybrydyzowanych orbitali $p$ leżących prostopadle do osi wiązania — dlatego atom w hybrydyzacji $sp^3$ (wszystkie orbitale $p$ zużyte na hybrydyzację) nie może utworzyć żadnego wiązania $\\pi$, natomiast atom w hybrydyzacji $sp$ ma dwa niezhybrydyzowane orbitale $p$ gotowe na dwa wiązania $\\pi$ (np. w $\\ce{C2H2}$ lub $\\ce{CO2}$). $$[Zliczanie wiązań σ i π w cząsteczkach organicznych i nieorganicznych | propen vs etyn]\\ce{CH2=CH-CH3}: \\; 8\\sigma,\\; 1\\pi \\;(C_1,C_2:\\;sp^2;\\;C_3:\\;sp^3) \\qquad \\ce{H-C#C-H}: \\; 3\\sigma,\\; 2\\pi \\;(C:\\;sp)$$",
          "<strong>Delokalizacja elektronów $\\pi$</strong> zachodzi wtedy, gdy niezhybrydyzowane orbitale $p$ trzech lub więcej sąsiednich atomów o hybrydyzacji $sp^2$ (rzadziej $sp$) leżą równolegle obok siebie w jednej płaszczyźnie i nakładają się bokami na całym układzie sprzężonym. Klasycznymi przykładami CKE są cząsteczka benzenu $\\ce{C6H6}$ (sześć atomów węgla $sp^2$, 6 zdelokalizowanych elektronów $\\pi$, wszystkie wiązania C–C mają jednakową długość pośrednią między pojedynczym a podwójnym), grafit, buta-1,3-dien oraz jony $\\ce{CO3^2-}$ i $\\ce{NO3-}$, w których rząd każdego wiązania $\\ce{X-O}$ wynosi $4/3 = 1{,}33$ zamiast jednego podwójnego i dwóch pojedynczych. $$[Wyrównanie długości wiązań przy delokalizacji π | benzen i anion węglanowy]\\text{Rząd wiązania }\\ce{C-O}\\text{ w }\\ce{CO3^2-} = \\frac{4\\text{ pary wiążące}}{3\\text{ kierunki}} = 1{,}33, \\qquad l_{\\ce{C=C}} \\lt l_{\\text{benzen}} \\lt l_{\\ce{C-C}}$$",
        ],
        keyTakeaways: [
          "Wiązania $\\pi$ i wolne pary elektronowe nie uczestniczące w $\\sigma$ decydują o geometrii inaczej: do $LP$ liczymy wyłącznie wiązania $\\sigma$ i wolne pary (nigdy nie dodajemy wiązań $\\pi$!).",
          "Wszystkie atomy węgla w alkenach wokół wiązania podwójnego mają hybrydyzację $sp^2$ (kąty ok. $120^\\circ$, budowa płaska).",
          "Delokalizacja elektronów $\\pi$ w $\\ce{C6H6}$, $\\ce{NO3-}$ i $\\ce{CO3^2-}$ ujednolica długości i energie wiązań oraz dodatkowo stabilizuje cząsteczkę.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W cząsteczce etenu C₂H₄ atomy węgla mają hybrydyzację sp³, ponieważ każdy węgiel tworzy łącznie cztery wiązania.",
            correctAnswer:
              "Każdy atom węgla w etenie $\\ce{CH2=CH2}$ tworzy trzy wiązania $\\sigma$ (dwa z $\\ce{H}$ i jedno z $\\ce{C}$) oraz jedno wiązanie $\\pi$ z niezhybrydyzowanego orbitalu $2p$, zatem $LP = 3$, co odpowiada hybrydyzacji $sp^2$.",
            examinerReason:
              "Błędne wliczanie wiązań $\\pi$ do liczby przestrzennej $LP$; w hybrydyzacji biorą udział jedynie orbitale tworzące szkielet $\\sigma$ oraz wolne pary.",
          },
          {
            wrongAnswer:
              "W jonie azotanowym(V) NO₃⁻ jedno wiązanie N=O jest krótsze, a pozostałe dwa wiązania N–O są dłuższe.",
            correctAnswer:
              "Wszystkie trzy wiązania $\\ce{N-O}$ w jonie $\\ce{NO3-}$ są identycznej długości i energii (rząd wiązania $1{,}33$) na skutek delokalizacji elektronów $\\pi$ na płaskim trójkącie atomu azotu o hybrydyzacji $sp^2$.",
            examinerReason:
              "Traktowanie pojedynczego wzoru granicznego Lewisa dosłownie zamiast uwzględnienia rezonansowej delokalizacji chmury $\\pi$.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m3-l2-tf",
            type: "tf",
            statement:
              "W cząsteczce akrylonitrylu CH₂=CH–C≡N liczba wiązań typu σ wynosi 6, a liczba wiązań typu π wynosi 3.",
            isTrue: true,
            explanation:
              "Prawda — policzmy szkielet pojedynczych wiązań $\\sigma$: 2 (w $\\ce{CH2}$) + 1 ($\\ce{C=C}$) + 1 ($\\ce{C-H}$) + 1 ($\\ce{C-C}$) + 1 ($\\ce{C#N}$) = $6\\,\\sigma$. Wiązania $\\pi$ to 1 z wiązania podwójnego oraz 2 z wiązania potrójnego, czyli łącznie $3\\,\\pi$.",
          },
          {
            id: "chem-m3-l2-mcq",
            type: "mcq",
            question:
              "W którym z poniższych szeregów wymieniono drobiny o hybrydyzacji atomu centralnego kolejno sp³, sp² oraz sp?",
            options: [
              "NH₃, BF₃, CO₂",
              "CH₄, H₂O, BeCl₂",
              "SO₂, NH₄⁺, C₂H₂",
              "H₂O, SO₃, NH₃",
            ],
            correctIndex: 0,
            explanation:
              "W $\\ce{NH3}$ azot ma 3 wiązania $\\sigma$ i 1 wolną parę ($LP = 4 \\rightarrow sp^3$), w $\\ce{BF3}$ bor ma 3 wiązania $\\sigma$ i 0 wolnych par ($LP = 3 \\rightarrow sp^2$), a w $\\ce{CO2}$ węgiel ma 2 wiązania $\\sigma$ i 0 wolnych par ($LP = 2 \\rightarrow sp$).",
          },
          {
            id: "chem-m3-l2-open",
            type: "open-rubric",
            operationalVerb: "Określ i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Określ typ hybrydyzacji atomów węgla w cząsteczce benzenu C₆H₆ oraz wyjaśnij, dlaczego benzen nie ulega łatwo reakcjom addycji charakterystycznym dla alkenów, lecz preferuje substytucję elektrofilową.",
            modelAnswer:
              "Wszystkie sześć atomów węgla w benzenie ma hybrydyzację $sp^2$ ($LP = 3$). Sześć niezhybrydyzowanych orbitali $2p$ prostopadłych do płaszczyzny pierścienia nakłada się bokami w zamknięty układ sprzężony, tworząc zdelokalizowany sekstet elektronów $\\pi$. Układ ten jest wyjątkowo stabilny termodynamicznie, a reakcja addycji zniszczyłaby aromatyczność pierścienia, dlatego benzen preferuje substytucję zachowującą układ zdelokalizowany.",
            rubricChecklist: [
              "poprawnie określono hybrydyzację $sp^2$ wszystkich atomów węgla w benzenie",
              "wskazano boczne nakładanie się sześciu orbitali $2p$ prowadzące do delokalizacji elektronów $\\pi$ (sekstetu aromatycznego)",
              "wyjaśniono, że zachowanie stabilnego energetycznie układu aromatycznego faworyzuje substytucję zamiast addycji",
            ],
          },
        ],
        audioSummaryScript:
          "Typ hybrydyzacji atomu centralnego odczytasz w pięć sekund z liczby przestrzennej, czyli sumy wiązań sigma i wolnych par elektronowych. Pamiętaj, aby nigdy nie doliczać tu wiązań pi. Liczba przestrzenna cztery daje hybrydyzację sp trzy, trzy daje sp dwa, a dwa daje sp. Każde wiązanie pojedyncze to wiązanie sigma powstałe przez czołowe nakładanie orbitali. Wiązania pi powstają wyłącznie przez boczne nakładanie niezhybrydyzowanych orbitali p. Gdy trzy lub więcej takich orbitali leży obok siebie, na przykład w benzenie lub jonie węglanowym, elektrony pi ulegają delokalizacji, a wszystkie długości wiązań wyrównują się.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint:
              "Zadanie z hybrydyzacją, liczbą wiązań σ i π oraz delokalizacją elektronów",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2019 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2019-maj-f2015",
            taskHint:
              "Porównanie hybrydyzacji atomów węgla i azotu w związkach organicznych",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m3-l3",
        title:
          "Teoria VSEPR, geometria i polarność cząsteczek (moment dipolowy)",
        estimatedMinutes: 14,
        examWeightLabel: "Pewniak CKE • 2–3 pkt w arkuszu (kąty i dipol)",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem1-czesc-205-hybrydyzacja-vsepr-ksztalt-czasteczek-i-polarnosc",
        relatedChapter: {
          label:
            "Hybrydyzacja orbitali atomowych, metoda VSEPR i polarność (To jest chemia 1)",
          href: "/theory/chemia/chem1-czesc-205-hybrydyzacja-vsepr-ksztalt-czasteczek-i-polarnosc",
        },
        summary:
          "Przewidywanie kształtu przestrzennego metodą odpychania par elektronowych VSEPR, zacieśnianie kątów przez wolne pary oraz wektorowe sumowanie momentów dipolowych dla rozróżnienia polarności wiązań i całej cząsteczki.",
        coreExplanation: [
          "<strong>Teoria VSEPR</strong> (odpychania par elektronowych powłoki walencyjnej) pozwala przewidzieć rzeczywistą geometrię cząsteczki lub jonu wieloatomowego na podstawie rozmieszczenia domen elektronowych wokół atomu centralnego. Kluczowe rozróżnienie na maturze CKE brzmi: <strong>geometria elektronowa</strong> uwzględnia wszystkie domeny (wiązania $\\sigma$ + wolne pary), natomiast <strong>kształt cząsteczki</strong> opisuje wyłącznie położenie jąder atomowych! Dlatego przy $LP = 4$ ($sp^3$) metan $\\ce{CH4}$ (0 WPE) jest tetraedryczny, amoniak $\\ce{NH3}$ (1 WPE) ma kształt piramidy trygonalnej, a woda $\\ce{H2O}$ (2 WPE) ma kształt kątowy. $$[Zależność kształtu cząsteczki od liczby wolnych par | zapis typu AXmEn]\\text{AX}_4\\;(\\ce{CH4}):\\;\\text{tetraedr}, \\qquad \\text{AX}_3\\text{E}\\;(\\ce{NH3}):\\;\\text{piramida trygonalna}, \\qquad \\text{AX}_2\\text{E}_2\\;(\\ce{H2O}):\\;\\text{kątowa}$$",
          "Wolna para elektronowa podlega przyciąganiu tylko jednego jądra atomowego, przez co jej chmura elektronowa jest bardziej rozmyta i zajmuje większy kąt bryłowy niż zlokalizowana między dwoma jądrami para wiążąca. Natężenie odpychania maleje w szeregu: <strong>WPE–WPE > WPE–wiązanie > wiązanie–wiązanie</strong>. Skutkuje to charakterystycznym zmniejszeniem kąta walencyjnego w serii izoelektronowych drobin o hybrydyzacji $sp^3$: w $\\ce{CH4}$ kąt wynosi dokładnie $109{,}5^\\circ$, w $\\ce{NH3}$ spada do ok. $107{,}3^\\circ$, a w $\\ce{H2O}$ dwie wolne pary ściskają kąt $\\ce{H-O-H}$ do ok. $104{,}5^\\circ$. Podobnie w $\\ce{SO2}$ ($LP = 3$, 1 WPE na siarce) kąt $\\ce{O-S-O}$ jest mniejszy od $120^\\circ$ (ok. $119^\\circ$), a sama cząsteczka ma kształt kątowy. $$[Ściskanie kąta walencyjnego przez wolne pary | sp³ i sp²]\\ce{CH4}\\;(109{,}5^\\circ) \\gt \\ce{NH3}\\;(107{,}3^\\circ) \\gt \\ce{H2O}\\;(104{,}5^\\circ), \\qquad \\ce{SO3}\\;(120^\\circ,\\text{ płaski trójkąt}) \\gt \\ce{SO2}\\;(\\approx 119^\\circ,\\text{ kątowa})$$",
          "<strong>Polarność całej cząsteczki</strong> (wypadkowy moment dipolowy $\\mu$) zależy od <strong>wektorowej sumy momentów dipolowych</strong> wszystkich wiązań i wolnych par, a nie od samej obecności polarnych wiązań! W cząsteczkach o pełnej symetrii i identycznych podstawnikach ($\\ce{CO2}$, $\\ce{BF3}$, $\\ce{SO3}$, $\\ce{CCl4}$, $\\ce{SF6}$) wektory dipoli znoszą się wzajemnie i wypadkowy moment dipolowy wynosi $\\mu = 0$ (cząsteczki niepolarne). Zastąpienie choćby jednego podstawnika lub obecność wolnej pary na atomie centralnym łamie symetrię ($\\ce{CHCl3}$, $\\ce{NH3}$, $\\ce{SO2}$, $\\ce{H2O}$), prowadząc do $\\mu \\gt 0$ (cząsteczki polarne). $$[Wektorowe znoszenie się momentów dipolowych | symetryczne vs niesymetryczne]\\ce{CO2}\\;(\\text{liniowa}):\\;\\mu = 0\\;(\\text{niepolarna}) \\qquad \\text{vs} \\qquad \\ce{SO2}\\;(\\text{kątowa}):\\;\\mu \\gt 0\\;(\\text{polarna})$$",
        ],
        keyTakeaways: [
          "Wolne pary elektronowe nie wchodzą w opis kształtu cząsteczki, ale silniej odpychają pary wiążące i zmniejszają kąty między wiązaniami.",
          "Cząsteczka z wiązaniami polarnymi (np. $\\ce{CCl4}$, $\\ce{BF3}$, $\\ce{CO2}$) jest niepolarna ($\\mu = 0$), jeśli jej symetryczna budowa znosi wektory dipoli.",
          "Do opisu cząsteczek z więcej niż czterema parami wiążącymi ($\\ce{PCl5}$ — bipiramida trygonalna, $\\ce{SF6}$ — oktaedr) stosujemy wariant $LP = 5$ i $LP = 6$ bez konieczności powoływania się na hybrydyzację orbitali $d$.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Cząsteczka CCl₄ jest polarna, ponieważ wiązania C–Cl są silnie spolaryzowane w stronę elektroujemnego chloru.",
            correctAnswer:
              "Cząsteczka $\\ce{CCl4}$ ma kształt symetrycznego tetraedru regularnego ($109{,}5^\\circ$), w którym cztery równe wektory momentów dipolowych wiązań $\\ce{C-Cl}$ znoszą się wzajemnie, dając wypadkowy moment dipolowy $\\mu = 0$ (cząsteczka niepolarna).",
            examinerReason:
              "Mylenie polarności pojedynczego wiązania z polarnością całej cząsteczki — klucz CKE wymaga odwołania się do symetrii i sumy wektorowej dipoli.",
          },
          {
            wrongAnswer:
              "Kształt cząsteczki wody H₂O jest tetraedryczny, ponieważ atom tlenu ma hybrydyzację sp³.",
            correctAnswer:
              "Atom tlenu w $\\ce{H2O}$ ma hybrydyzację $sp^3$ (tetraedryczne rozmieszczenie 4 par elektronowych), ale kształt samej cząsteczki jest <strong>kątowy</strong> (ok. $104{,}5^\\circ$), ponieważ dwie domeny zajmują wolne pary elektronowe niewidoczne w szkielecie jąder.",
            examinerReason:
              "Utożsamianie geometrii elektronowej (tetraedr) z geometrią/kształtem cząsteczki (kątowa).",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m3-l3-tf",
            type: "tf",
            statement:
              "Zarówno jon amonowy NH₄⁺, jak i cząsteczka wody H₂O mają dokładnie taką samą liczbę przestrzenną (LP = 4), lecz różnią się kształtem przestrzennym i wielkością kąta między wiązaniami.",
            isTrue: true,
            explanation:
              "Prawda — w obu drobinach atom centralny ma $LP = 4$ ($sp^3$), ale $\\ce{NH4+}$ nie ma wolnych par (kształt tetraedru, kąt $109{,}5^\\circ$), natomiast $\\ce{H2O}$ ma dwie wolne pary ściskające wiązania $\\ce{O-H}$ (kształt kątowy, kąt $104{,}5^\\circ$).",
          },
          {
            id: "chem-m3-l3-mcq",
            type: "mcq",
            question:
              "Która para cząsteczek zawiera wyłącznie drobiny o niezerowym wypadkowym momencie dipolowym (μ > 0)?",
            options: [
              "CO₂ i SO₃",
              "SO₂ i NH₃",
              "BF₃ i CCl₄",
              "BeCl₂ i CH₄",
            ],
            correctIndex: 1,
            explanation:
              "Poprawna jest odpowiedź B: $\\ce{SO2}$ ma budowę kątową (1 wolna para na $\\ce{S}$), a $\\ce{NH3}$ ma kształt piramidy trygonalnej (1 wolna para na $\\ce{N}$), więc w obu przypadkach wektory dipoli nie znoszą się ($\\mu > 0$). Pozostałe opcje zawierają symetryczne cząsteczki niepolarne.",
          },
          {
            id: "chem-m3-l3-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyjaśnij, dlaczego tlenek węgla(IV) CO₂ jest cząsteczką niepolarną, mimo że wiązania węgiel–tlen są silnie spolaryzowane, natomiast woda H₂O w identycznej liczbie atomów (cząsteczka trójatomowa) jest silnie polarna.",
            modelAnswer:
              "Atom węgla w $\\ce{CO2}$ nie ma wolnych par elektronowych ($LP = 2$), dlatego cząsteczka ma budowę liniową ($180^\\circ$) i dwa przeciwne wektory dipoli wiązań $\\ce{C=O}$ znoszą się wzajemnie ($\\mu = 0$). Atom tlenu w $\\ce{H2O}$ posiada dwie wolne pary elektronowe ($LP = 4$), które wymuszają kątową geometrię cząsteczki ($104{,}5^\\circ$); dzięki temu wektory momentów dipolowych nie kompensują się i cząsteczka wykazuje $\\mu \\gt 0$.",
            rubricChecklist: [
              "powiązano liniową budowę $\\ce{CO2}$ ($180^\\circ$, brak wolnych par na C) z wektorowym zniesieniem momentów dipolowych ($\\mu = 0$)",
              "wskazano obecność dwóch wolnych par elektronowych na atomie tlenu w $\\ce{H2O}$",
              "powiązano kątową geometrię $\\ce{H2O}$ z brakiem kompensacji wektorów dipoli ($\\mu > 0$)",
            ],
          },
        ],
        audioSummaryScript:
          "Metoda VSEPR rozdziela geometrię elektronową od kształtu samej cząsteczki, ponieważ wolne pary elektronowe nie tworzą szkieletu jąder, ale silniej odpychają wiązania. Dlatego przy liczbie przestrzennej cztery metan ma kąt sto dziewięć i pół stopnia, amoniak z jedną wolną parą sto siedem stopni, a woda z dwiema wolnymi parami tylko sto cztery i pół stopnia. O polarności całej cząsteczki decyduje wektorowa suma momentów dipolowych. Symetryczne cząsteczki jak dwutlenek węgla, trifluorek boru czy tetrachlorometan są niepolarne mimo polarnych wiązań, natomiast kątowy tlenek siarki cztery i woda są polarne.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Określanie kształtu cząsteczek i porównywanie polarności metodą VSEPR",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2022 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2022-maj-f2015",
            taskHint:
              "Zadania otwarte wymagające uzasadnienia różnicy kątów i momentów dipolowych",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m3-l4",
        title:
          "Oddziaływania międzycząsteczkowe (wiązania wodorowe, van der Waalsa) i sieci krystaliczne a temperatury topnienia/wrzenia",
        estimatedMinutes: 14,
        examWeightLabel: "Pewniak CKE • 2–3 pkt (porównanie T.wrz. / T.top.)",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem1-czesc-206-oddzialywania-miedzyczasteczkowe-wiazania-wodorowe-i-krysztaly",
        relatedChapter: {
          label:
            "Oddziaływania międzycząsteczkowe, wiązania wodorowe i kryształy (To jest chemia 1)",
          href: "/theory/chemia/chem1-czesc-206-oddzialywania-miedzyczasteczkowe-wiazania-wodorowe-i-krysztaly",
        },
        summary:
          "Hierarchia oddziaływań międzycząsteczkowych, anomalie temperatur wrzenia i gęstości dla H₂O, HF i NH₃, wpływ masy molowej i rozgałęzienia na siły Londona oraz rozpoznawanie czterech typów sieci krystalicznych.",
        coreExplanation: [
          "<strong>Wiązanie wodorowe</strong> to kierunkowe oddziaływanie powstające wyłącznie wtedy, gdy atom wodoru połączony kowalencyjnie z małym, silnie elektroujemnym atomem <strong>F, O lub N</strong> oddziałuje z wolną parą elektronową sąsiedniego atomu <strong>F, O lub N</strong>. Wyjaśnia ono drastycznie wyższe temperatury wrzenia $\\ce{H2O}$ ($100\\,^\\circ\\text{C}$), $\\ce{HF}$ ($19{,}5\\,^\\circ\\text{C}$) i $\\ce{NH3}$ ($-33\\,^\\circ\\text{C}$) względem cięższych wodorków kolejnych okresów ($\\ce{H2S}$ wrze w $-60\\,^\\circ\\text{C}$), a także mniejszą gęstość lodu od wody ciekłej (otwarta sieć tetraedryczna po 4 wiązania wodorowe na cząsteczkę). W izomerach organicznych wiązanie wodorowe <strong>międzycząsteczkowe</strong> (np. kwas 4-hydroksybenzoesowy, alkohole) silnie podnosi temperaturę wrzenia i topnienia, natomiast wiązanie <strong>wewnątrzcząsteczkowe</strong> (np. kwas salicylowy / <em>orto</em>) ogranicza asocjację z innymi cząsteczkami, obniżając temperaturę topnienia i zwiększając lotność z parą wodną. $$[Anomalia temperatur wrzenia wodorków 16. grupy | wiązania wodorowe vs siły van der Waalsa]T_{\\text{wrz}}:\\; \\ce{H2O}\\;(100\\,^\\circ\\text{C}) \\gg \\ce{H2S}\\;(-60\\,^\\circ\\text{C}) \\lt \\ce{H2Se}\\;(-41\\,^\\circ\\text{C}) \\lt \\ce{H2Te}\\;(-2\\,^\\circ\\text{C})$$",
          "Pomiędzy cząsteczkami niezdolnymi do tworzenia wiązań wodorowych działają słabsze <strong>siły van der Waalsa</strong>: oddziaływania <strong>dipol–dipol</strong> (między trwałymi dipolami cząsteczek polarnych, np. $\\ce{HCl}$, $\\ce{CH3Cl}$) oraz uniwersalne <strong>siły dyspersyjne Londona</strong> wynikające z chwilowych fluktuacji chmury elektronowej (obecne także w gazach szlachetnych i cząsteczkach niepolarnych: $\\ce{CH4}$, $\\ce{I2}$). Siły dyspersyjne rosną wraz z <strong>masą molową / liczbą elektronów</strong> (stąd $\\ce{F2, Cl2}$ są gazami, $\\ce{Br2}$ cieczą, a $\\ce{I2}$ ciałem stałym) oraz ze stopniem rozwinięcia powierzchni cząsteczki — liniowy <em>n</em>-pentan wrze w $36\\,^\\circ\\text{C}$, a rozgałęziony, kulisty neopentan o identycznej masie molowej już w $9{,}5\\,^\\circ\\text{C}$. $$[Wzrost sił dyspersyjnych z masą molową i powierzchnią styku | fluorowce i izomery]\\ce{F2}\\;(T_{\\text{wrz}} = -188\\,^\\circ\\text{C}) \\lt \\ce{Cl2}\\;(-34\\,^\\circ\\text{C}) \\lt \\ce{Br2}\\;(59\\,^\\circ\\text{C}) \\lt \\ce{I2}\\;(184\\,^\\circ\\text{C})$$",
          "Właściwości ciał stałych na maturze CKE wiążemy z jednym z <strong>czterech typów sieci krystalicznych</strong>. <strong>Kryształy kowalencyjne (atomowe)</strong> — diament ($sp^3$), kwarc $\\ce{SiO2}$, węglik krzemu $\\ce{SiC}$ — tworzą gigantyczną sieć silnych wiązań kowalencyjnych, skrajnie twardą i niestopioną poniżej $1700–3500\\,^\\circ\\text{C}$ (wyjątek: warstwowy grafit $sp^2$ przewodzący prąd równolegle do warstw). <strong>Kryształy jonowe</strong> ($\\ce{NaCl}$, $\\ce{CaF2}$) są twarde, kruche i wysokotopliwe; <strong>kryształy metaliczne</strong> są kowalne i przewodzą prąd w stanie stałym; natomiast <strong>kryształy cząsteczkowe (molekularne)</strong> — $\\ce{I2}$, $\\ce{S8}$, $\\ce{P4}$, suchy lód $\\ce{CO2}$, glukoza — mają w węzłach całe cząsteczki utrzymywane jedynie słabymi siłami międzycząsteczkowymi, dlatego topią się łatwo lub sublimują. $$[Hierarchia temperatur topnienia różnych typów sieci krystalicznych | wiązania w węzłach]\\ce{SiO2}\\;(\\text{kowalencyjna},\\;1710\\,^\\circ\\text{C}) \\gt \\ce{NaCl}\\;(\\text{jonowa},\\;801\\,^\\circ\\text{C}) \\gt \\ce{I2}\\;(\\text{cząsteczkowa},\\;114\\,^\\circ\\text{C})$$",
        ],
        keyTakeaways: [
          "Wiązania wodorowe tworzą wyłącznie cząsteczki z wiązaniami H–F, H–O lub H–N; ich obecność gwałtownie podnosi $T_{\\text{wrz}}$ i rozpuszczalność w wodzie.",
          "Wśród związków niepolarnych o podobnej budowie o temperaturze wrzenia decydują siły dyspersyjne Londona rosnące z masą molową i mniejszym rozgałęzieniem łańcucha.",
          "Kryształy kowalencyjne ($\\ce{SiO2}$, diament) mają w węzłach atomy połączone wiązaniami kowalencyjnymi, a kryształy cząsteczkowe ($\\ce{CO2}$, $\\ce{I2}$) — całe cząsteczki utrzymywane siłami van der Waalsa.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Podczas wrzenia wody pękają silne wiązania kowalencyjne O–H wewnątrz cząsteczek H₂O, co uwalnia parę wodną.",
            correctAnswer:
              "Podczas wrzenia wody pękają wyłącznie międzycząsteczkowe <strong>wiązania wodorowe</strong> oraz słabe siły van der Waalsa pomiędzy cząsteczkami $\\ce{H2O}$; kowalencyjne wiązania $\\ce{O-H}$ wewnątrz cząsteczek pozostają nienaruszone.",
            examinerReason:
              "Mylenie zmian fizycznych (pokonywanie oddziaływań międzycząsteczkowych podczas przemiany fazowej) z reakcją chemiczną (rozrywanie wiązań kowalencyjnych).",
          },
          {
            wrongAnswer:
              "Siarkowodór H₂S tworzy wiązania wodorowe podobnie jak H₂O, tylko nieco słabsze, dlatego ma niższą temperaturę wrzenia.",
            correctAnswer:
              "Atom siarki ma zbyt dużą objętość i zbyt niską elektroujemność ($2{,}58$, równą niemal węglowi), aby tworzyć klasyczne wiązania wodorowe; między cząsteczkami $\\ce{H2S}$ dominują słabe oddziaływania van der Waalsa.",
            examinerReason:
              "Klucz CKE ściśle ogranicza występowanie wiązań wodorowych w warunkach szkolnych do atomów F, O i N.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m3-l4-tf",
            type: "tf",
            statement:
              "Podczas sublimacji suchego lodu (stałego CO₂) pokonywane są słabe oddziaływania międzycząsteczkowe van der Waalsa, natomiast wiązania podwójne C=O wewnątrz cząsteczek nie ulegają rozerwaniu.",
            isTrue: true,
            explanation:
              "Prawda — suchy lód jest kryształem cząsteczkowym (molekularnym), w którym niepolarne cząsteczki $\\ce{CO2}$ utrzymują w sieci jedynie siły dyspersyjne Londona.",
          },
          {
            id: "chem-m3-l4-mcq",
            type: "mcq",
            question:
              "Które uszeregowanie substancji poprawnie przedstawia wzrost ich temperatur wrzenia pod ciśnieniem normalnym?",
            options: [
              "CH₃OH < CH₃CH₃ < CH₃Cl",
              "CH₃CH₃ < CH₃Cl < CH₃OH",
              "CH₃Cl < CH₃OH < CH₃CH₃",
              "CH₃OH < CH₃Cl < CH₃CH₃",
            ],
            correctIndex: 1,
            explanation:
              "Etan ($\\ce{CH3CH3}$) jest niepolarny (tylko słabe siły Londona, $T_{\\text{wrz}} = -89\\,^\\circ\\text{C}$), chlorometan ($\\ce{CH3Cl}$) jest polarny (siły dipol–dipol + Londona, $-24\\,^\\circ\\text{C}$), a metanol ($\\ce{CH3OH}$) tworzy silne międzycząsteczkowe wiązania wodorowe ($+65\\,^\\circ\\text{C}$).",
          },
          {
            id: "chem-m3-l4-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Temperatura wrzenia n-butanu wynosi −0,5 °C, a jego izomeru 2-metylopropanu (izobutanu) wynosi −11,7 °C, mimo że oba węglowodory mają ten sam wzór sumaryczny C₄H₁₀ i identyczną masę molową. Wyjaśnij przyczynę tej różnicy.",
            modelAnswer:
              "Oba związki są niepolarne i oddziałują wyłącznie siłami dyspersyjnymi Londona. Nierozgałęziona cząsteczka n-butanu ma bardziej wydłużony kształt i większą powierzchnię styku z sąsiednimi cząsteczkami niż bardziej kulista, rozgałęziona cząsteczka 2-metylopropanu. Silniejsze oddziaływania dyspersyjne w ciekłym n-butanie wymagają dostarczenia większej ilości energii do odparowania, stąd wyższa temperatura wrzenia.",
            rubricChecklist: [
              "zidentyfikowano typ oddziaływań jako siły dyspersyjne (Londona / van der Waalsa)",
              "wskazano mniejszą powierzchnię styku rozgałęzionej (bardziej kulistej) cząsteczki 2-metylopropanu względem liniowego n-butanu",
              "powiązano silniejsze oddziaływania międzycząsteczkowe w n-butanie z większą energią potrzebną do przejścia w stan gazowy (wyższą $T_{\\text{wrz}}$)",
            ],
          },
        ],
        audioSummaryScript:
          "Temperatury wrzenia i topnienia związków zależą bezpośrednio od rodzaju wiązań i oddziaływań międzycząsteczkowych. Najwyższe temperatury mają kryształy atomowe jak diament i kwarc oraz kryształy jonowe. Wśród związków cząsteczkowych najsilniejsze są wiązania wodorowe występujące wtedy, gdy wodór łączy się z fluorem, tlenem lub azotem — dlatego woda wrze aż sto stopni wyżej niż siarkowodór. Dla cząsteczek niepolarnych decydują siły dyspersyjne Londona, które rosną wraz z masą molową i maleją przy rozgałęzianiu łańcucha węglowego. Zapamiętaj kluczowo, że podczas topnienia czy wrzenia kryształu molekularnego pękają tylko siły między cząsteczkami, nigdy wiązania kowalencyjne.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint:
              "Porównanie temperatur wrzenia i identyfikacja oddziaływań międzycząsteczkowych",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2020 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2020-maj-f2015",
            taskHint:
              "Przyporządkowanie substancji do typów sieci krystalicznych oraz własności fizycznych",
          },
        ],
      }),
    ],
  },
  {
    id: "chem-mod-4",
    title: "Moduł 4: Termochemia, Kinetyka i Równowaga Chemiczna",
    isFreePreview: false,
    lessons: [
      makeChemLesson({
        id: "chem-m4-l1",
        title:
          "Termochemia: entalpia (ΔH), reakcje egzo-/endotermiczne, wykresy energii i energia aktywacji",
        estimatedMinutes: 14,
        examWeightLabel: "Pewniak CKE • 2–3 pkt (profil energetyczny + ΔH)",
        isFreePreview: false,
        figureId: "fig-chem-profil-energetyczny",
        relatedTheoryPath:
          "/theory/chemia/chem2-czesc-4-termochemia-entalpia-reakcji-i-prawo-hessa",
        relatedChapter: {
          label:
            "Termochemia: entalpia reakcji ΔH i prawo Hessa (To jest chemia 2)",
          href: "/theory/chemia/chem2-czesc-4-termochemia-entalpia-reakcji-i-prawo-hessa",
        },
        summary:
          "Odczytywanie wykresów postępu reakcji, ścisła relacja między ΔH, energią aktywacji reakcji wprost (Ea1) i odwrotnej (Ea2), zapis równań termochemicznych ze stanami skupienia oraz obliczenia kalorymetryczne.",
        coreExplanation: [
          "W procesach biegnących pod stałym ciśnieniem ($p = \\text{const}$) wymienione z otoczeniem ciepło równa się zmianie <strong>entalpii układu ($\\Delta H = H_{\\text{produktów}} - H_{\\text{substratów}}$)</strong>. Reakcja <strong>egzotermiczna ($\\Delta H \\lt 0$)</strong> uwalnia energię do otoczenia (produkty mają niższą entalpię niż substraty, mieszanina ogrzewa się), natomiast reakcja <strong>endotermiczna ($\\Delta H \\gt 0$)</strong> pobiera ciepło z otoczenia (produkty leżą wyżej energetycznie, układ chłodzi się). W zapisie równań termochemicznych na maturze CKE obowiązkowo podajemy stany skupienia reagentów ($\\text{s, l, g, aq}$), ponieważ przemiany fazowe zmieniają bilans energetyczny (np. parowanie wody pochłania ciepło). $$[Zależność między entalpią reakcji a energiami aktywacji | reakcja wprost i odwrotna]\\Delta H = H_{\\text{produktów}} - H_{\\text{substratów}} = E_{a,\\text{wprost}} - E_{a,\\text{odwrotna}}$$",
          "Na wykresach energetycznych (profilach postępu reakcji) <strong>energia aktywacji ($E_a$)</strong> to wysokość bariery od poziomu energetycznego substratów do wierzchołka stanu przejściowego (kompleksu aktywnego), przy czym $E_a$ jest zawsze wielkością dodatnią ($E_a \\gt 0$). Znając $\\Delta H$ oraz energię aktywacji reakcji wprost ($E_{a,1}$), natychmiast wyznaczasz energię aktywacji reakcji odwrotnej ($E_{a,2}$): dla reakcji egzotermicznej ($\\Delta H = -85\\text{ kJ/mol}$, $E_{a,1} = 40\\text{ kJ/mol}$) zachodzi $E_{a,2} = E_{a,1} - \\Delta H = 40 - (-85) = 125\\text{ kJ/mol}$. Katalizator tworzy alternatywną drogę o niższym stanie przejściowym, obniżając w identycznym stopniu $E_{a,1}$ i $E_{a,2}$, ale <strong>nie zmienia wartości $\\Delta H$</strong>! $$[Obliczanie Ea reakcji odwrotnej i wpływ katalizatora | ΔH pozostaje stałe]E_{a,\\text{odwr}} = E_{a,\\text{wprost}} - \\Delta H, \\qquad E_{a,\\text{kat}} \\lt E_a, \\qquad \\Delta H_{\\text{kat}} = \\Delta H$$",
          "W zadaniach laboratoryjnych z <strong>kalorymetru</strong> wyznaczamy entalpię molową rozpuszczania lub zobojętniania, mierząc zmianę temperatury roztworu $\\Delta T = T_{\\text{końc}} - T_{\\text{pocz}}$ ze wzoru $Q = m_{\\text{całk}} \\cdot c_w \\cdot \\Delta T$. Przy mieszaniu $100\\text{ cm}^3$ kwasu i $100\\text{ cm}^3$ zasady o gęstości $d \\approx 1{,}00\\text{ g/cm}^3$ łączna masa roztworu wynosi $m_{\\text{całk}} = 200\\text{ g}$. Wzrost temperatury roztworu ($\\Delta T \\gt 0$) oznacza wydzielenie ciepła przez reakcję do roztworu, więc znak entalpii molowej jest <strong>ujemny</strong> ($\\Delta H_{\\text{mol}} = -Q / n$). $$[Bilans kalorymetryczny w roztworze wodnym | ΔT ＞ 0 oznacza ΔH ＜ 0]Q = m_{\\text{roztworu}} \\cdot c_w \\cdot \\Delta T, \\qquad \\Delta H_{\\text{mol}} = \\frac{-Q}{n_{\\text{przereagowanego}}}$$",
        ],
        keyTakeaways: [
          "$\\Delta H \\lt 0$ (egzotermiczna): produkty leżą niżej na wykresie niż substraty; temperatura mieszaniny w zlewce rośnie.",
          "Katalizator obniża energię aktywacji wprost i odwrotną o tę samą wartość ($\\Delta E_a$), nigdy nie zmieniając $\\Delta H$.",
          "W równaniach termochemicznych stan skupienia ma znaczenie: woda ciekła $\\ce{H2O(l)}$ ma bardziej ujemną entalpię tworzenia niż para wodna $\\ce{H2O(g)}$.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Reakcja rozpuszczania azotanu(V) amonu NH₄NO₃ jest egzotermiczna, ponieważ w jej trakcie temperatura roztworu wyraźnie spada.",
            correctAnswer:
              "Spadek temperatury roztworu ($\\Delta T \\lt 0$) świadczy o tym, że proces rozpuszczania $\\ce{NH4NO3}$ pobrał ciepło z otaczającej wody, więc jest to proces <strong>endotermiczny ($\\Delta H \\gt 0$)</strong>.",
            examinerReason:
              "Odwrócenie kierunku przepływu ciepła między układem (rozpuszczana sieć + hydratacja) a otoczeniem (rozpuszczalnik i termometr).",
          },
          {
            wrongAnswer:
              "Jeśli dla reakcji A → B wartość ΔH = −60 kJ/mol, a energia aktywacji Ea1 = 35 kJ/mol, to energia aktywacji reakcji odwrotnej B → A wynosi 60 − 35 = 25 kJ/mol.",
            correctAnswer:
              "Dla reakcji egzotermicznej produkty leżą o $60\\text{ kJ/mol}$ niżej od substratów, więc reakcja odwrotna musi pokonać zarówno próg $|\\Delta H|$, jak i $E_{a1}$: $E_{a2} = E_{a1} - \\Delta H = 35 - (-60) = 95\\text{ kJ/mol}$.",
            examinerReason:
              "Nieuwzględnienie znaku minus w formule $\\Delta H = E_{a1} - E_{a2}$ i pominięcie szkicu profilu energetycznego.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m4-l1-tf",
            type: "tf",
            statement:
              "Dodanie katalizatora do układu reakcyjnego zmniejsza energię aktywacji reakcji wprost o 25 kJ/mol i jednocześnie obniża wartość entalpii reakcji ΔH o 25 kJ/mol.",
            isTrue: false,
            explanation:
              "Fałsz — katalizator obniża wyłącznie energię aktywacji (o tę samą wartość dla reakcji wprost i odwrotnej), natomiast różnica poziomów energetycznych produktów i substratów, czyli $\\Delta H$, pozostaje całkowicie niezmieniona.",
          },
          {
            id: "chem-m4-l1-mcq",
            type: "mcq",
            question:
              "W kalorymetrze zmieszano 100 g wody i 0,10 mol stałego NaOH, otrzymując roztwór o masie całkowitej 104 g i cieple właściwym 4,19 J/(g·K). Temperatura wzrosła z 20,0 °C do 30,0 °C. Ile wynosi przybliżona molowa entalpia rozpuszczania NaOH?",
            options: [
              "+43,6 kJ/mol",
              "−43,6 kJ/mol",
              "−4,36 kJ/mol",
              "+4,36 kJ/mol",
            ],
            correctIndex: 1,
            explanation:
              "Wydzielone ciepło $Q = 104 \\cdot 4{,}19 \\cdot 10{,}0 = 4357{,}6\\text{ J} \\approx 4{,}36\\text{ kJ}$. Ponieważ temperatura wzrosła ($\\Delta T > 0$), proces jest egzotermiczny ($\\Delta H < 0$), a dla $1\\text{ mol}$ dzielimy przez $n = 0{,}10\\text{ mol}$: $\\Delta H_{\\text{mol}} = -4{,}36 / 0{,}10 = -43{,}6\\text{ kJ/mol}$.",
          },
          {
            id: "chem-m4-l1-open",
            type: "open-rubric",
            operationalVerb: "Oblicz i porównaj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Dla pewnej reakcji odwracalnej A + B ⇌ C energia aktywacji reakcji wprost wynosi Ea1 = 52 kJ/mol, a energia aktywacji reakcji odwrotnej wynosi Ea2 = 138 kJ/mol. Oblicz ΔH reakcji wprost oraz określ, czy reakcja rozkładu C → A + B jest egzo-, czy endotermiczna.",
            modelAnswer:
              "$\\Delta H_{\\text{wprost}} = E_{a1} - E_{a2} = 52 - 138 = -86\\text{ kJ/mol}$. Reakcja wprost jest egzotermiczna ($\\Delta H \\lt 0$), więc reakcja odwrotna (rozkład $\\ce{C -> A + B}$) ma $\\Delta H_{\\text{odwr}} = +86\\text{ kJ/mol}$ i jest procesem <strong>endotermicznym</strong>.",
            rubricChecklist: [
              "poprawnie zastosowano zależność $\\Delta H_{\\text{wprost}} = E_{a1} - E_{a2}$",
              "otrzymano wynik liczbowy z właściwym znakiem i jednostką: $-86\\text{ kJ/mol}$",
              "określono reakcję rozkładu $\\ce{C -> A + B}$ jako endotermiczną ($\\Delta H = +86\\text{ kJ/mol} > 0$)",
            ],
          },
        ],
        audioSummaryScript:
          "Entalpia reakcji pod stałym ciśnieniem to różnica entalpii produktów i substratów. Gdy wynik jest ujemny, reakcja jest egzotermiczna i ogrzewa otoczenie; gdy dodatni, układ pobiera ciepło i ulega ochłodzeniu. Na wykresie energetycznym wysokość bariery od substratów do szczytu stanowi energię aktywacji, zawsze dodatnią. Różnica między energią aktywacji reakcji wprost a energią aktywacji reakcji odwrotnej daje dokładnie entalpię reakcji. Pamiętaj, że katalizator obniża oba progi aktywacji o tyle samo, nigdy nie ruszając poziomu substratów ani produktów, więc entalpia reakcji pozostaje stała. W kalorymetrze wzrost temperatury zawsze oznacza ujemną entalpię procesu.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Interpretacja wykresów energetycznych reakcji z katalizatorem i bez katalizatora",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2018 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2018-maj-f2015",
            taskHint:
              "Zadania obliczeniowe z kalorymetrii i znaków efektów cieplnych",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m4-l2",
        title:
          "Prawo Hessa i obliczanie entalpii z entalpii tworzenia i spalania (obliczenia krok po kroku)",
        estimatedMinutes: 16,
        examWeightLabel: "Pewniak CKE • 2–3 pkt obliczeniowe",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem2-czesc-4-termochemia-entalpia-reakcji-i-prawo-hessa",
        relatedChapter: {
          label:
            "Termochemia: entalpia reakcji ΔH i prawo Hessa (To jest chemia 2)",
          href: "/theory/chemia/chem2-czesc-4-termochemia-entalpia-reakcji-i-prawo-hessa",
        },
        summary:
          "Trzy niezawodne ścieżki obliczeń termochemicznych na maturze CKE: składanie równań cząstkowych, reguła Produkty − Substraty dla entalpii tworzenia oraz pułapka odwróconego znaku dla entalpii spalania i energii wiązań.",
        coreExplanation: [
          "<strong>Prawo Hessa</strong> głosi, że efekt cieplny reakcji (w warunkach $p = \\text{const}$ lub $V = \\text{const}$) nie zależy od drogi ani liczby etapów pośrednich, lecz wyłącznie od stanu początkowego substratów i końcowego produktów. Pozwala to traktować równania termochemiczne jak układ równań algebraicznych: pomnożenie lub podzielenie wszystkich współczynników równania przez liczbę $k$ mnoży jego $\\Delta H$ przez $k$, natomiast odwrócenie kierunku reakcji zmienia znak $\\Delta H$ na przeciwny. Przykład krok po kroku — obliczmy $\\Delta H$ niecałkowitego utleniania grafitu do $\\ce{CO(g)}$: mając (1) $\\ce{C(s) + O2(g) -> CO2(g)}$, $\\Delta H_1 = -393{,}5\\text{ kJ}$ oraz (2) $\\ce{2CO(g) + O2(g) -> 2CO2(g)}$, $\\Delta H_2 = -566{,}0\\text{ kJ}$, dzielimy równanie (2) przez $2$ i odwracamy je ($\\Delta H'_2 = +283{,}0\\text{ kJ}$), a następnie dodajemy do równania (1). $$[Sumowanie równań termochemicznych | prawo Hessa krok po kroku]\\ce{C(s) + 1/2 O2(g) -> CO(g)}, \\qquad \\Delta H = -393{,}5 + 283{,}0 = -110{,}5\\;\\text{kJ/mol}$$",
          "Drugi schemat to korzystanie ze <strong>standardowych entalpii tworzenia ($\\Delta H^\\circ_{\\text{tw}}$)</strong>, czyli efektu cieplnego powstania $1\\text{ mol}$ związku w warunkach standardowych ($298\\text{ K},\\;1000/1013\\text{ hPa}$) z pierwiastków w ich najtrwalszych odmianach alotropowych i stanach skupienia. Obowiązkowo pamiętaj, że <strong>$\\Delta H^\\circ_{\\text{tw}} = 0\\text{ kJ/mol}$</strong> dla pierwiastków w stanie podstawowym: $\\ce{O2(g)}$, $\\ce{N2(g)}$, $\\ce{H2(g)}$, $\\ce{C_{\\text{grafit}}(s)}$, $\\ce{Br2(l)}$, $\\ce{I2(s)}$ (ale nie dla ozonu $\\ce{O3(g)}$ ani diamentu!). Entalpię reakcji obliczamy jako sumę entalpii tworzenia produktów minus suma entalpii tworzenia substratów z zachowaniem współczynników stechiometrycznych. $$[Wniosek z prawa Hessa dla entalpii tworzenia | Produkty − Substraty]\\Delta H^\\circ_{\\text{r}} = \\sum n_p \\Delta H^\\circ_{\\text{tw}}(\\text{produkty}) - \\sum n_s \\Delta H^\\circ_{\\text{tw}}(\\text{substraty})$$",
          "Najczęstszy błąd maturalny w tym dziale pojawia się przy danych w postaci <strong>standardowych entalpii spalania ($\\Delta H^\\circ_{\\text{spal}}$)</strong> lub <strong>średnich energii wiązań ($E_w$)</strong>. Tutaj kolejność odejmowania odwraca się na <strong>Substraty − Produkty</strong>! Wynika to z faktu, że entalpia spalania odnosi się do utleniania $1\\text{ mol}$ substancji do $\\ce{CO2(g)}$ i $\\ce{H2O(l)}$ (stany końcowe spalania są wspólne, czyli odejmujemy spalanie produktów od spalania substratów), a rozerwanie wiązań w substratach pochłania energię ($+E_w$), podczas gdy powstanie wiązań w produktach ją uwalnia ($-E_w$). Dla uwodornienia etenu $\\ce{C2H4 + H2 -> C2H6}$ przy $\\Delta H^\\circ_{\\text{spal}}(\\ce{C2H4}) = -1411$, $\\Delta H^\\circ_{\\text{spal}}(\\ce{H2}) = -286$ i $\\Delta H^\\circ_{\\text{spal}}(\\ce{C2H6}) = -1560\\text{ kJ/mol}$ otrzymujemy $\\Delta H^\\circ_{\\text{r}} = (-1411 - 286) - (-1560) = -137\\text{ kJ/mol}$. $$[Odwrócona reguła znaków dla entalpii spalania i energii wiązań | Substraty − Produkty]\\Delta H^\\circ_{\\text{r}} = \\sum n_s \\Delta H^\\circ_{\\text{spal}}(\\text{substraty}) - \\sum n_p \\Delta H^\\circ_{\\text{spal}}(\\text{produkty}) = \\sum E_{\\text{wiązań zerwanych}} - \\sum E_{\\text{wiązań powstałych}}$$",
        ],
        keyTakeaways: [
          "Dla $\\Delta H^\\circ_{\\text{tw}}$ odejmujesz $\\sum \\text{Produkty} - \\sum \\text{Substraty}$, natomiast dla $\\Delta H^\\circ_{\\text{spal}}$ oraz energii wiązań odejmujesz $\\sum \\text{Substraty} - \\sum \\text{Produkty}$.",
          "Pierwiastki w stanie podstawowym ($\\ce{O2(g)}$, $\\ce{H2(g)}$, $\\ce{C_{\\text{grafit}}(s)}$, $\\ce{Br2(l)}$) mają $\\Delta H^\\circ_{\\text{tw}} = 0\\text{ kJ/mol}$, lecz mają niezerową entalpię spalania (np. $\\ce{H2}$ lub $\\ce{C}$).",
          "Gdy nie masz pewności co do znaku we wzorze skróconym, zapisz pełne równania spalania lub tworzenia i złóż je algebraicznie zgodnie z prawem Hessa.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Obliczając entalpię reakcji z podanych w tabeli entalpii spalania substratów i produktów, stosuję wzór Σ Produkty − Σ Substraty.",
            correctAnswer:
              "Dla entalpii spalania obowiązuje odwrotna kolejność niż dla entalpii tworzenia: $\\Delta H^\\circ_{\\text{r}} = \\sum n_s \\Delta H^\\circ_{\\text{spal}}(\\text{substraty}) - \\sum n_p \\Delta H^\\circ_{\\text{spal}}(\\text{produkty})$ (ponieważ równania spalania produktów trzeba odwrócić).",
            examinerReason:
              "Mechaniczne podstawienie entalpii spalania do wzoru na entalpię tworzenia zmienia znak całego wyniku końcowego na przeciwny (0 pkt za metodę).",
          },
          {
            wrongAnswer:
              "Przy obliczaniu ΔH spalania etanu 2 C₂H₆ + 7 O₂ → 4 CO₂ + 6 H₂O używam w obliczeniu wielkości ΔH°tw dla 1 mola etanu bez mnożenia przez 2.",
            correctAnswer:
              "Wartość $\\Delta H^\\circ_{\\text{r}}$ zależy od współczynników stechiometrycznych zapisanego równania: przy równaniu na $2\\text{ mole}$ etanu mnożymy wszystkie $\\Delta H^\\circ_{\\text{tw}}$ przez odpowiednie współczynniki ($4$, $6$ i $2$), a gdy zadanie pyta o molową entalpię spalania, wynik końcowy dzielimy przez $2$.",
            examinerReason:
              "Niezgodność współczynników stechiometrycznych w równaniu reakcji z jednostką entalpii molowej (kJ vs kJ/mol spalanego związku).",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m4-l2-tf",
            type: "tf",
            statement:
              "Standardowa entalpia tworzenia tlenu cząsteczkowego O₂(g) w temperaturze 298 K wynosi 0 kJ/mol, a standardowa entalpia tworzenia ciekłej wody H₂O(l) i pary wodnej H₂O(g) mają identyczną wartość.",
            isTrue: false,
            explanation:
              "Fałsz — $\\Delta H^\\circ_{\\text{tw}}(\\ce{O2(g)}) = 0$, ale $\\ce{H2O(l)}$ ($-285{,}8\\text{ kJ/mol}$) i $\\ce{H2O(g)}$ ($-241{,}8\\text{ kJ/mol}$) różnią się o ciepło parowania wody ($+44{,}0\\text{ kJ/mol}$).",
          },
          {
            id: "chem-m4-l2-mcq",
            type: "mcq",
            question:
              "Dane są standardowe entalpie tworzenia: ΔH°tw(CO₂(g)) = −393,5 kJ/mol, ΔH°tw(H₂O(l)) = −285,8 kJ/mol oraz ΔH°tw(CH₄(g)) = −74,8 kJ/mol. Ile wynosi standardowa entalpia całkowitego spalania 1 mola metanu według równania CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l)?",
            options: [
              "−604,5 kJ/mol",
              "−890,3 kJ/mol",
              "+890,3 kJ/mol",
              "−1039,9 kJ/mol",
            ],
            correctIndex: 1,
            explanation:
              "$\\Delta H^\\circ_{\\text{spal}} = [1\\cdot(-393{,}5) + 2\\cdot(-285{,}8)] - [1\\cdot(-74{,}8) + 2\\cdot 0] = -965{,}1 + 74{,}8 = -890{,}3\\text{ kJ/mol}$.",
          },
          {
            id: "chem-m4-l2-open",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wykorzystując prawo Hessa oraz podane równania:\n(1) 2 Fe(s) + 3/2 O₂(g) → Fe₂O₃(s), ΔH₁ = −824 kJ\n(2) 2 Al(s) + 3/2 O₂(g) → Al₂O₃(s), ΔH₂ = −1676 kJ\noblicz standardową entalpię reakcji termitowej: Fe₂O₃(s) + 2 Al(s) → Al₂O₃(s) + 2 Fe(s).",
            modelAnswer:
              "Aby uzyskać równanie reakcji termitowej, odwracamy równanie (1): $\\ce{Fe2O3(s) -> 2 Fe(s) + 3/2 O2(g)}$ ($\\Delta H'_1 = +824\\text{ kJ}$) i dodajemy je stronami do równania (2) ($\\Delta H_2 = -1676\\text{ kJ}$). Po skróceniu tlenu $\\Delta H_{\\text{r}} = +824 + (-1676) = -852\\text{ kJ}$ (lub $-852\\text{ kJ/mol}$ $\\ce{Fe2O3}$).",
            rubricChecklist: [
              "poprawnie odwrócono równanie (1) ze zmianą znaku entalpii na $+824\\text{ kJ}$",
              "zsumowano algebraicznie zmodyfikowane równania z równaniem (2) ze skróceniem $\\frac{3}{2}\\,\\ce{O2(g)}$",
              "otrzymano poprawny wynik końcowy $-852\\text{ kJ}$ (z jednostką i znakiem minus)",
            ],
          },
        ],
        audioSummaryScript:
          "Prawo Hessa pozwala wyliczyć entalpię reakcji przez algebraiczne składanie równań cząstkowych: odwrócenie reakcji zmienia znak entalpii, a przemnożenie równania mnoży wartość cieplną przez ten sam czynnik. Gdy korzystasz ze standardowych entalpii tworzenia, odejmujesz sumę entalpii substratów od sumy entalpii produktów, pamiętając, że pierwiastki w stanie podstawowym jak gazowy tlen czy grafit mają entalpię tworzenia równą zero. Uważaj jednak na największą pułapkę CKE: przy danych entalpiach spalania lub średnich energiach wiązań kolejność odejmowania się odwraca i od substratów odejmujesz produkty, zachowując współczynniki stechiometryczne równania.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint:
              "Zadanie obliczeniowe z prawa Hessa i entalpii tworzenia/spalania",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2017 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2017-maj-f2015",
            taskHint:
              "Obliczanie efektu cieplnego reakcji z równań cząstkowych krok po kroku",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m4-l3",
        title:
          "Kinetyka chemiczna: równanie kinetyczne, rząd reakcji, czynniki wpływające na szybkość i katalizator",
        estimatedMinutes: 14,
        examWeightLabel: "Pewniak CKE • 2–4 pkt (równanie kinetyczne + v2/v1)",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem2-czesc-5-kinetyka-chemiczna-rownanie-kinetyczne-kataliza-i-energia-aktywacji",
        relatedChapter: {
          label:
            "Kinetyka chemiczna: równanie kinetyczne, kataliza i Ea (To jest chemia 2)",
          href: "/theory/chemia/chem2-czesc-5-kinetyka-chemiczna-rownanie-kinetyczne-kataliza-i-energia-aktywacji",
        },
        summary:
          "Wyznaczanie rzędu reakcji z danych doświadczalnych, obliczanie krotności zmiany szybkości przy sprężaniu gazów, reguła van 't Hoffa oraz kinetyczna i energetyczna rola katalizatora.",
        coreExplanation: [
          "<strong>Szybkość reakcji chemicznej ($v$)</strong> definiujemy jako ubytek stężenia molowego substratu lub przyrost stężenia produktu w jednostce czasu, podzielony przez odpowiedni współczynnik stechiometryczny, aby wartość $v$ była niezależna od wybranego reagenta. Dla reakcji $\\ce{N2 + 3H2 -> 2NH3}$ zachodzi $v = -\\frac{\\Delta[\\ce{N2}]}{\\Delta t} = -\\frac{1}{3}\\frac{\\Delta[\\ce{H2}]}{\\Delta t} = +\\frac{1}{2}\\frac{\\Delta[\\ce{NH3}]}{\\Delta t}$. Zależność szybkości od aktualnych stężeń wyraża wyznaczane wyłącznie doświadczalnie <strong>równanie kinetyczne</strong> $v = k \\cdot [\\ce{A}]^\\alpha \\cdot [\\ce{B}]^\\beta$, gdzie $k$ to stała szybkości zależna od temperatury i katalizatora (niezależna od stężeń), a suma wykładników $\\alpha + \\beta$ określa <strong>całkowity rząd reakcji</strong>. $$[Wyznaczanie wykładników z tabeli pomiarowej oraz stechiometria szybkości | rzędy cząstkowe]\\frac{v_2}{v_1} = \\left(\\frac{[\\ce{A}]_2}{[\\ce{A}]_1}\\right)^\\alpha \\quad (\\text{przy }[\\ce{B}] = \\text{const}), \\qquad \\text{rząd całkowity} = \\alpha + \\beta$$",
          "Na maturze CKE wyjątkowo często badana jest zmiana szybkości reakcji gazowych po zmianie ciśnienia lub objętości naczynia w stałej temperaturze. Skoro stężenie molowe gazu wynosi $c = n / V$, to <strong>$x$-krotne zmniejszenie objętości</strong> reaktora zwiększa stężenia molowe wszystkich substratów gazowych $x$-krotnie (analogicznie $x$-krotny izotermiczny wzrost ciśnienia przez sprężenie). Dla reakcji o równaniu kinetycznym $v = k[\\ce{NO}]^2[\\ce{O2}]$ trzykrotne zmniejszenie objętości daje $v_2 / v_1 = 3^2 \\cdot 3^1 = 27$-krotny wzrost szybkości. Pamiętaj też, że <strong>ciała stałe i czyste ciecze</strong> nie występują w równaniu kinetycznym — ich wpływ przejawia się przez <strong>stopień rozdrobnienia</strong> (powierzchnię styku faz w układach heterogenicznych). $$[Wpływ zmiany objętości reaktora na szybkość reakcji gazowej | v = k[NO]²[O2]]V_2 = \\frac{1}{3}V_1 \\Rightarrow [\\ce{NO}]_2 = 3[\\ce{NO}]_1,\\; [\\ce{O2}]_2 = 3[\\ce{O2}]_1 \\Rightarrow \\frac{v_2}{v_1} = 3^2 \\cdot 3 = 27$$",
          "Zgodnie z teorią zderzeń aktywnych do reakcji prowadzą wyłącznie zderzenia cząsteczek o odpowiedniej orientacji i energii kinetycznej równej co najmniej energii aktywacji ($E \\ge E_a$). <strong>Wzrost temperatury</strong> zwiększa średnią energię kinetyczną drobin i ułamek zderzeń aktywnych, podnosząc stałą szybkości $k$ (przybliżona reguła van ’t Hoffa: wzrost $T$ o $10\\text{ K}$ przyspiesza reakcję $\\gamma = 2–4$-krotnie: $v_2 / v_1 = \\gamma^{(T_2 - T_1)/10}$), lecz <strong>nie obniża samej energii aktywacji $E_a$</strong>. Z kolei <strong>katalizator</strong> bierze przejściowy udział w reakcji, obniżając barierę $E_a$ i przyspieszając zarówno reakcję wprost, jak i odwrotną — skraca czas dojścia do równowagi bez zmiany jej położenia ($K = \\text{const}$). $$[Reguła van 't Hoffa oraz rola katalizatora | wzrost T nie zmienia Ea]\\frac{v_2}{v_1} = \\gamma^{\\frac{T_2 - T_1}{10}}, \\qquad \\text{Wzrost }T:\\; k\\uparrow,\\;E_a = \\text{const} \\qquad | \\qquad \\text{Katalizator}:\\; E_a\\downarrow,\\; k\\uparrow,\\; K = \\text{const}$$",
        ],
        keyTakeaways: [
          "Wykładników $\\alpha, \\beta$ w równaniu kinetycznym nie odczytujemy ze współczynników stechiometrycznych równania sumarycznego (chyba że zadanie wprost informuje o reakcji elementarnej).",
          "Wzrost temperatury zwiększa stałą szybkości $k$ i ułamek zderzeń aktywnych, ale nie zmienia wartości energii aktywacji $E_a$.",
          "Dodanie katalizatora do układu odwracalnego skraca czas osiągnięcia równowagi, lecz nie zwiększa końcowej wydajności ani stężenia równowagowego produktu.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Dla reakcji 2 N₂O₅(g) → 4 NO₂(g) + O₂(g) równanie kinetyczne ma zawsze postać v = k·[N₂O₅]², ponieważ przed N₂O₅ stoi współczynnik 2.",
            correctAnswer:
              "Wykładnik w równaniu kinetycznym wyznacza się wyłącznie doświadczalnie — rozkład $\\ce{N2O5}$ jest klasyczną reakcją I rzędu o równaniu $v = k \\cdot [\\ce{N2O5}]^1$, a wykładniki są równe współczynnikom jedynie w pojedynczych aktach elementarnych.",
            examinerReason:
              "Bezkrytyczne przepisywanie współczynników stechiometrycznych równania sumarycznego jako wykładników w równaniu kinetycznym.",
          },
          {
            wrongAnswer:
              "Podgrzanie układu reakcyjnego przyspiesza reakcję, ponieważ wzrost temperatury obniża energię aktywacji Ea substratów.",
            correctAnswer:
              "Wzrost temperatury nie zmienia energii aktywacji $E_a$ (która zależy od rodzaju reakcji i obecności katalizatora), lecz zwiększa średnią energię kinetyczną cząsteczek, dzięki czemu większy ich ułamek pokonuje barierę $E_a$ i rośnie stała $k$.",
            examinerReason:
              "Mylenie mechanizmu przyspieszenia reakcji przez temperaturę (energia zderzeń) z mechanizmem działania katalizatora (obniżenie $E_a$).",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m4-l3-tf",
            type: "tf",
            statement:
              "W reakcji CaCO₃(s) + 2 HCl(aq) → CaCl₂(aq) + CO₂(g) + H₂O(l) rozdrobnienie marmuru przy zachowaniu tej samej masy węglanu wapnia i stężenia kwasu przyspiesza wydzielanie CO₂, ale nie zwiększa całkowitej objętości wydzielonego gazu.",
            isTrue: true,
            explanation:
              "Prawda — większe rozdrobnienie ciała stałego zwiększa powierzchnię kontaktu faz i szybkość początkową reakcji, lecz końcowa ilość produktu zależy wyłącznie od stechiometrycznej liczby moli substratu limitującego.",
          },
          {
            id: "chem-m4-l3-mcq",
            type: "mcq",
            question:
              "Dla reakcji A(g) + 2 B(g) → C(g) wyznaczono doświadczalnie: podwojenie [A] przy stałym [B] zwiększa szybkość v 2-krotnie, a podwojenie [B] przy stałym [A] zwiększa v 4-krotnie. Jak zmieni się szybkość tej reakcji, jeśli w stałej temperaturze stężenie A wzrośnie 3-krotnie, a objętość naczynia nie ulegnie zmianie (stężenie B spadnie 2-krotnie)?",
            options: [
              "Wzrośnie 1,5 razy",
              "Zmaleje do 3/4 wartości początkowej (0,75 v)",
              "Wzrośnie 3-krotnie",
              "Pozostanie bez zmian",
            ],
            correctIndex: 1,
            explanation:
              "Z danych pomiarowych: $\\alpha = 1$ ($2^1 = 2$) oraz $\\beta = 2$ ($2^2 = 4$), czyli $v = k[\\ce{A}]^1[\\ce{B}]^2$. Po zmianie stężeń: $v_2 / v_1 = 3^1 \\cdot (0{,}5)^2 = 3 \\cdot 0{,}25 = 0{,}75$.",
          },
          {
            id: "chem-m4-l3-open",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Współczynnik temperaturowy szybkości reakcji van ’t Hoffa wynosi γ = 3. Oblicz, o ile stopni Celsjusza należy podnieść temperaturę, aby szybkość tej reakcji wzrosła 27-krotnie.",
            modelAnswer:
              "Ze wzoru van ’t Hoffa: $\\frac{v_2}{v_1} = \\gamma^{\\frac{\\Delta T}{10}}$, podstawiamy $27 = 3^{\\frac{\\Delta T}{10}}$, czyli $3^3 = 3^{\\frac{\\Delta T}{10}}$. Stąd $\\frac{\\Delta T}{10} = 3 \\Rightarrow \\Delta T = 30\\,^\\circ\\text{C}$ (lub $30\\text{ K}$).",
            rubricChecklist: [
              "zapisano poprawny wzór van ’t Hoffa $\\frac{v_2}{v_1} = \\gamma^{\\Delta T / 10}$",
              "podstawiono $v_2 / v_1 = 27$ oraz $\\gamma = 3$, uzyskując wykładnik równy $3$",
              "obliczono prawidłowo przyrost temperatury $\\Delta T = 30\\,^\\circ\\text{C}$ (lub $30\\text{ K}$)",
            ],
          },
        ],
        audioSummaryScript:
          "W kinetyce chemicznej pamiętaj przede wszystkim, że równania kinetycznego nie przepisujesz w ciemno ze współczynników stechiometrycznych równania reakcji, lecz wyznaczasz wykładniki z tabeli doświadczalnej. Jeśli w zadaniu zmienia się objętość naczynia z gazami, na przykład maleje dwukrotnie, to stężenia wszystkich gazów rosną dwukrotnie i wstawiasz tę krotność do odpowiednich potęg w równaniu kinetycznym. Ciał stałych i czystych cieczy w ogóle nie wpisujesz do tego równania, a ich wpływ polega na stopniu rozdrobnienia. Na koniec nie myl wpływu temperatury i katalizatora: temperatura zwiększa stałą szybkości, nie zmieniając energii aktywacji, natomiast katalizator obniża barierę aktywacji.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint:
              "Zadania z wyznaczaniem rzędu reakcji z tabeli i wpływu temperatury/objętości",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2019 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2019-maj-f2015",
            taskHint:
              "Obliczanie szybkości powstawania produktu i równania kinetycznego",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m4-l4",
        title:
          "Równowaga chemiczna: Kc, Kp, stopień przereagowania, tabele ICE i reguła przekory Le Chateliera-Brauna",
        estimatedMinutes: 18,
        examWeightLabel: "Pewniak CKE • 4–6 pkt w każdym arkuszu",
        isFreePreview: false,
        figureId: "fig-chem-rownowaga-le-chatelier",
        relatedTheoryPath:
          "/theory/chemia/chem2-czesc-6-rownowaga-chemiczna-stala-kc-kp-i-regula-przekory",
        relatedChapter: {
          label:
            "Równowaga chemiczna: stałe Kc i Kp, ICE i reguła przekory (To jest chemia 2)",
          href: "/theory/chemia/chem2-czesc-6-rownowaga-chemiczna-stala-kc-kp-i-regula-przekory",
        },
        summary:
          "Prawo działania mas dla Kc i Kp z pominięciem ciał stałych, niezawodny algorytm tabelkowy ICE ze stopniem przereagowania α oraz analiza bodźców w regule przekory (w tym pułapka z gazem szlachetnym).",
        coreExplanation: [
          "W odwracalnej reakcji w układzie zamkniętym stan <strong>równowagi dynamicznej</strong> ustala się wtedy, gdy szybkość reakcji wprost zrówna się z szybkością reakcji odwrotnej ($v_{\\rightarrow} = v_{\\leftarrow}$), a stężenia wszystkich reagentów przestają ulegać zmianie. Wyrażenie na <strong>stałą równowagi stężeniową ($K_c$)</strong> lub <strong>ciśnieniową ($K_p$, wyrażoną przez ciśnienia cząstkowe $p_i$)</strong> obejmuje wyłącznie gazy oraz substancje rozpuszczone — nigdy nie wpisujemy do niego czystych ciał stałych ($\\ce{CaCO3(s)}$, $\\ce{C(s)}$) ani czystego rozpuszczalnika w nadmiarze ($\\ce{H2O(l)}$ w roztworze wodnym). Odwrócenie równania zamienia $K_c$ na $1/K_c$, a pomnożenie równania przez $n$ podnosi $K_c$ do potęgi $n$. $$[Stała Kc, stała Kp oraz iloraz reakcyjny Q | ciała stałe pomijamy!]\\ce{CaCO3(s) <=> CaO(s) + CO2(g)}:\\; K_c = [\\ce{CO2}],\\; K_p = p_{\\ce{CO2}}; \\qquad K_p = K_c(RT)^{\\Delta n_{\\text{gaz}}}$$",
          "Wszystkie zadania rachunkowe z równowagi rozwiązuj przy użyciu trzywierszowej <strong>tabeli ICE</strong> (Początek – Zmiana – Równowaga) w stężeniach molowych ($\\text{mol/dm}^3$)! Jeśli w treści zadania podano liczby moli oraz objętość reaktora $V \\neq 1\\text{ dm}^3$ (np. $V = 2\\text{ dm}^3$), <strong>obowiązkowo podziel mole przez objętość $V$ przed podstawieniem do $K_c$</strong>. <strong>Stopień przereagowania ($\\alpha$)</strong> substratu $\\ce{A}$ to stosunek przereagowanego stężenia (lub moli) do wartości początkowej: $\\alpha = \\frac{\\Delta [\\ce{A}]}{[\\ce{A}]_0}$ (często w procentach). Przykładowo dla $\\ce{H2(g) + I2(g) <=> 2HI(g)}$ przy $[\\ce{H2}]_0 = [\\ce{I2}]_0 = 1{,}0\\text{ mol/dm}^3$ i $\\alpha = 80\\%$: ubywa po $0{,}8\\text{ mol/dm}^3$ substratów, powstaje $2 \\cdot 0{,}8 = 1{,}6\\text{ mol/dm}^3$ $\\ce{HI}$, a $K_c = \\frac{1{,}6^2}{0{,}2 \\cdot 0{,}2} = 64$. $$[Tabela ICE dla H2 + I2 ⇌ 2HI przy α = 80% | stechiometria zmiany ±x, +2x]\\Delta[\\ce{H2}] = \\Delta[\\ce{I2}] = -0{,}8,\\quad [\\ce{HI}]_{\\text{równow}} = +1{,}6\\text{ mol/dm}^3 \\Rightarrow K_c = \\frac{1{,}6^2}{0{,}2 \\cdot 0{,}2} = 64$$",
          "Zgodnie z <strong>regułą przekory Le Chateliera–Brauna</strong> układ w równowadze odpowiada na bodziec zewnętrzny kierunkiem przemiany osłabiającym ten bodziec. Dodanie substratu lub odbiór produktu przesuwa równowagę w prawo (<strong>stała $K_c$ się NIE zmienia!</strong>). Wzrost ciśnienia przez zmniejszenie objętości $V$ faworyzuje stronę o <strong>mniejszej sumie moli gazów</strong> ($\\sum n_{\\text{gaz}}$); jeśli $\\Delta n_{\\text{gaz}} = 0$, zmiana ciśnienia nie przesuwa równowagi. Uwaga na klasyczną pułapkę CKE: wtłoczenie obojętnego gazu szlachetnego (np. $\\ce{He}$, $\\ce{Ar}$) przy <strong>stałej objętości</strong> podnosi ciśnienie całkowite, lecz nie zmienia stężeń molowych ani ciśnień cząstkowych reagentów, więc równowaga zostaje bez zmian. <strong>Jedynym czynnikiem zmieniającym wartość liczbową $K_c$ jest temperatura</strong>: wzrost $T$ przesuwa równowagę w stronę reakcji endotermicznej ($\\Delta H \\gt 0$). $$[Odpowiedź układu syntezy amoniaku na bodźce zewnętrzne | tylko T zmienia Kc!]\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}\\;(\\Delta H = -92\\text{ kJ}): \\quad p\\uparrow \\Rightarrow \\text{w prawo}\\;(K_c = \\text{const}), \\quad T\\uparrow \\Rightarrow \\text{w lewo}\\;(K_c\\downarrow)$$",
        ],
        keyTakeaways: [
          "Wartość stałej równowagi $K_c$ (i $K_p$) zależy wyłącznie od temperatury — zmiana stężenia, ciśnienia czy dodatek katalizatora nie zmieniają $K_c$.",
          "Do wyrażenia na $K_c$ wpisujemy tylko gazy i składniki rozpuszczone; pomijamy czyste ciała stałe i ciekłą wodę w roztworach rozcieńczonych.",
          "Przed podstawieniem do $K_c$ (gdy $\\Delta n_{\\text{gaz}} \\neq 0$) zawsze przelicz mole z tabeli ICE na stężenia molowe, dzieląc przez objętość reaktora $V$.",
          "Dodatek gazu szlachetnego przy $V = \\text{const}$ nie przesuwa równowagi, a przy $p = \\text{const}$ zwiększa objętość i przesuwa układ w stronę większej liczby moli gazów.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Dla reakcji N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) dodanie wodoru do układu w stałej temperaturze zwiększa stałą równowagi Kc.",
            correctAnswer:
              "Dodanie $\\ce{H2}$ przesuwa stan równowagi w prawo (wzrasta ilość $\\ce{NH3}$, spada ilość $\\ce{N2}$), lecz wartość stałej równowagi $K_c$ pozostaje dokładnie taka sama, ponieważ nie zmieniła się temperatura.",
            examinerReason:
              "Mylenie przesunięcia położenia równowagi (zmiany stężeń poszczególnych reagentów) ze zmianą samej stałej $K_c$ zależnej wyłącznie od $T$.",
          },
          {
            wrongAnswer:
              "W równaniu heterogenicznym C(s) + CO₂(g) ⇌ 2 CO(g) stała równowagi wynosi Kc = [CO]² / ([C]·[CO₂]).",
            correctAnswer:
              "Stałe stężenie czystego węgla stałego $\\ce{C(s)}$ jest włączone w stałą równowagi, więc poprawne wyrażenie ma postać $K_c = \\frac{[\\ce{CO}]^2}{[\\ce{CO2}]}$.",
            examinerReason:
              "Umieszczenie stężenia czystego ciała stałego w wyrażeniu na stałą równowagi automatycznie odbiera punkt za prawo działania mas.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m4-l4-tf",
            type: "tf",
            statement:
              "Dla endotermicznej reakcji CaCO₃(s) ⇌ CaO(s) + CO₂(g) (ΔH > 0) podwyższenie temperatury zwiększa wartość stałej równowagi Kc oraz zwiększa stężenie równowagowe tlenku węgla(IV).",
            isTrue: true,
            explanation:
              "Prawda — według reguły przekory ogrzanie układu wspiera proces endotermiczny ($\\Delta H > 0$, czyli w prawo), co zwiększa $K_c = [\\ce{CO2}]$.",
          },
          {
            id: "chem-m4-l4-mcq",
            type: "mcq",
            question:
              "Reakcja 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g) (ΔH < 0) znajduje się w stanie równowagi. Który zabieg przesunie równowagę w prawo (zwiększając wydajność SO₃) przy jednoczesnym braku zmiany wartości stałej Kc?",
            options: [
              "Obniżenie temperatury reaktora",
              "Zmniejszenie objętości reaktora w stałej temperaturze",
              "Dodanie selektywnego katalizatora wanadowego V₂O₅",
              "Wtłoczenie obojętnego argonu przy zachowaniu stałej objętości",
            ],
            correctIndex: 1,
            explanation:
              "Zmniejszenie objętości (wzrost ciśnienia) przy $T = \\text{const}$ przesuwa układ z $3\\text{ moli}$ gazów na $2\\text{ mole}$ (w prawo) bez zmiany $K_c$. Obniżenie $T$ również przesuwa równowagę w prawo, ale zmienia (zwiększa) $K_c$. Katalizator i $\\ce{Ar}$ przy $V = \\text{const}$ nie przesuwają równowagi.",
          },
          {
            id: "chem-m4-l4-open",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Do reaktora o pojemności 2,0 dm³ wprowadzono 0,80 mol gazu A i 0,80 mol gazu B. Po ustaleniu się równowagi w temperaturze T dla reakcji A(g) + B(g) ⇌ 2 C(g) stwierdzono, że przereagowało 50% substancji A. Oblicz wartość stałej równowagi Kc tej reakcji w temperaturze T.",
            modelAnswer:
              "Stężenia początkowe: $[\\ce{A}]_0 = [\\ce{B}]_0 = \\frac{0{,}80}{2{,}0} = 0{,}40\\text{ mol/dm}^3$. Skoro przereagowało $50\\%$ substancji A, to $\\Delta[\\ce{A}] = \\Delta[\\ce{B}] = 0{,}20\\text{ mol/dm}^3$, a powstaje $\\Delta[\\ce{C}] = 2 \\cdot 0{,}20 = 0{,}40\\text{ mol/dm}^3$. Stężenia równowagowe: $[\\ce{A}] = 0{,}20$, $[\\ce{B}] = 0{,}20$, $[\\ce{C}] = 0{,}40\\text{ mol/dm}^3$. Stąd $K_c = \\frac{[\\ce{C}]^2}{[\\ce{A}][\\ce{B}]} = \\frac{0{,}40^2}{0{,}20 \\cdot 0{,}20} = \\frac{0{,}16}{0{,}04} = 4{,}0$.",
            rubricChecklist: [
              "poprawnie wyznaczono ilości lub stężenia równowagowe reagentów ($n_{\\text{A}} = n_{\\text{B}} = 0{,}40\\text{ mol}$, $n_{\\text{C}} = 0{,}80\\text{ mol}$ lub stężenia $0{,}20;\\;0{,}20;\\;0{,}40\\text{ mol/dm}^3$)",
              "zapisano poprawne wyrażenie na stałą równowagi $K_c = \\frac{[\\ce{C}]^2}{[\\ce{A}]\\cdot[\\ce{B}]}$",
              "otrzymano prawidłową bezwymiarową wartość $K_c = 4$ (lub $4{,}0$)",
            ],
          },
        ],
        audioSummaryScript:
          "W stanie równowagi chemicznej szybkości reakcji wprost i odwrotnej są równe, a w wyrażeniu na stałą równowagi uwzględniasz wyłącznie gazy i składniki rozpuszczone, pomijając czyste ciała stałe oraz wodę w roztworze. Zadania obliczeniowe rozwiązuj zawsze za pomocą tabeli ICE i dziel liczbę moli przez objętość reaktora, zanim podstawisz je do wzoru. Zapamiętaj złotą zasadę reguły przekory: jedynym czynnikiem zmieniającym wartość liczbową stałej równowagi jest temperatura. Zmiana ciśnienia lub stężeń przesuwa równowagę w kierunku osłabiającym bodziec, a dodatek gazu szlachetnego przy stałej objętości nie zmienia położenia równowagi.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Obliczenia równowagowe z tabelą ICE oraz analiza wpływu ciśnienia i temperatury",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2022 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2022-maj-f2015",
            taskHint:
              "Przesuwanie stanu równowagi i wyrażenie na stałą Kc w układach gazowych",
          },
        ],
      }),
    ],
  },
];
