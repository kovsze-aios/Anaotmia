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
        estimatedMinutes: 19,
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
          "Klasyfikacja wiązań według różnicy elektroujemności i wyjątków Paulinga, poprawne rysowanie wzorów elektronowych Lewisa z wiązaniami koordynacyjnymi, zakaz rozszerzania oktetu w 2. okresie oraz zależność przewodnictwa od typu sieci.",
        coreExplanation: [
          "Powstawanie wiązań chemicznych wynika z obniżenia energii potencjalnej układu oraz dążenia atomów do trwałej konfiguracji gazu szlachetnego (dubletu dla wodoru i litu lub oktetu dla pierwiastków grup głównych). Punktem wyjścia jest różnica elektroujemności w skali Paulinga $\\Delta \\chi = |\\chi_A - \\chi_B|$, jednak arkusze CKE konsekwentnie weryfikują znajomość wyjątków. Czysty gazowy fluorowodór $\\ce{HF}$ mimo $\\Delta \\chi = 4{,}0 - 2{,}2 = 1{,}8$ (formalnie powyżej $1{,}7$) jest związkiem o wiązaniu <strong>kowalencyjnym silnie spolaryzowanym</strong>, o czym świadczą jego niska temperatura topnienia ($-83{,}6\\,^\\circ\\text{C}$) i wrzenia ($19{,}5\\,^\\circ\\text{C}$) oraz brak przewodnictwa w stanie ciekłym. Z drugiej strony stałe sole amonowe, takie jak $\\ce{NH4Cl}$ i $\\ce{NH4NO3}$, zawierają wyłącznie niemetale, lecz mają budowę jonową: między kationem $\\ce{NH4+}$ a anionem działa <strong>wiązanie jonowe</strong>, podczas gdy wewnątrz jonów złożonych występują wiązania kowalencyjne spolaryzowane i koordynacyjne. $$[Kryterium elektroujemności Paulinga i wyjątki CKE | metal + niemetal vs niemetale]\\Delta\\chi \\ge 1{,}7 \\Rightarrow \\text{jonowe (np. }\\ce{NaCl, CaO}\\text{)}, \\qquad 0{,}4 \\le \\Delta\\chi \\lt 1{,}7 \\Rightarrow \\text{kowalencyjne spolaryzowane}, \\qquad \\Delta\\chi \\lt 0{,}4 \\Rightarrow \\text{niespolaryzowane}$$",
          "<strong>Wiązanie kowalencyjne</strong> polega na uwspólnieniu pary elektronów walencyjnych o przeciwnych spinach. Gdy $\\Delta \\chi \\lt 0{,}4$ (np. $\\ce{H2, Cl2, N2, C-H}$), gęstość chmury elektronowej rozkłada się symetrycznie (wiązanie niespolaryzowane). Gdy $0{,}4 \\le \\Delta \\chi \\lt 1{,}7$ (np. $\\ce{HCl, H2O, CO2}$), wspólna para przesuwa się ku atomowi bardziej elektroujemnemu, generując cząstkowe ładunki $\\delta^+$ i $\\delta^-$. Szczególną odmianą wiązania kowalencyjnego jest <strong>wiązanie koordynacyjne (donorowo-akceptorowe)</strong>, w którym oba elektrony pary wiążącej dostarcza jeden atom — <strong>donor</strong> posiadający wolną parę elektronową (np. $\\ce{N}$ w $\\ce{NH3}$, $\\ce{O}$ w $\\ce{H2O}$, $\\ce{F-}$), przekazując ją na pusty orbital walencyjny <strong>akceptora</strong> (np. $\\ce{H+}$ lub $\\ce{B}$ w $\\ce{BF3}$). Po utworzeniu takiego wiązania w kationie $\\ce{NH4+}$ lub $\\ce{H3O+}$ wszystkie wiązania stają się równocenne pod względem długości i energii. $$[Tworzenie wiązań koordynacyjnych w drobinach maturalnych | donor → akceptor]\\ce{:\\!NH3 + H+ -> [NH4]+}, \\qquad \\ce{H2O\\!: + H+ -> [H3O]+}, \\qquad \\ce{BF3 + F- -> [BF4]-}$$",
          "Konstruując <strong>wzór elektronowy Lewisa</strong> cząsteczki lub jonu wieloatomowego, zlicz sumę wszystkich elektronów walencyjnych (dla kationów odejmij ładunek, dla anionów dodaj), połącz atomy wiązaniami pojedynczymi, uzupełnij oktety atomów zewnętrznych, a pozostałe pary umieść na atomie centralnym lub utwórz wiązania wielokrotne. Na maturze CKE obowiązuje bezwzględna zasada: pierwiastki <strong>2. okresu ($\\ce{C, N, O, F}$)</strong> dysponują wyłącznie czterema orbitalami walencyjnymi ($2s, 2p_x, 2p_y, 2p_z$) i <strong>nigdy nie mogą przekroczyć oktetu</strong> (maksymalnie 4 pary elektronowe = 8 elektronów, w tym maksymalnie 4 wiązania). Dlatego w $\\ce{HNO3}$ atom azotu tworzy jedno wiązanie pojedyncze z grupą $\\ce{-OH}$, jedno podwójne z tlenem oraz jedno koordynacyjne z drugim tlenem (w sumie 4 pary wiążące), a w $\\ce{CO}$ atom tlenu przekazuje parę koordynacyjną węglowi, tworząc wiązanie potrójne. Pierwiastki od 3. okresu wzwyż (np. $\\ce{S}$ w $\\ce{H2SO4}$, $\\ce{P}$ w $\\ce{PCl5}$) w modelach szkolnych mogą tworzyć zarówno struktury oktetowe z wiązaniami koordynacyjnymi, jak i zapisy z rozszerzonym oktetem. $$[Wzory Lewisa z zachowaniem limitu 4 par w 2. okresie | HNO3 i CO]\\ce{H-O-N(=O)->O}\\;(\\text{oktet na N: }4\\text{ pary, }0\\text{ WPE}), \\qquad \\ce{:C#O:}\\;(\\text{2 kowalencyjne} + \\text{1 koordynacyjne }\\ce{O -> C})$$",
          "<strong>Wiązanie metaliczne</strong> powstaje między atomami o małej liczbie elektronów walencyjnych i niskiej energii jonizacji: dodatnie rdzenie atomowe (kationy metalu) tworzą sieć przestrzenną zanurzoną we wspólnym, zdelokalizowanym <strong>„gazie elektronowym”</strong>. Swobodna ruchliwość elektronów odpowiada za połysk metaliczny, doskonałe przewodnictwo cieplne oraz <strong>przewodnictwo elektryczne metali zarówno w stanie stałym, jak i ciekłym (stopionym)</strong>. Metale są kowalne i ciągliwe, ponieważ przesunięcie warstw kationów nie zaburza symetrii oddziaływań z otaczającym morzem elektronów. Odwrotnie zachowują się kryształy jonowe ($\\ce{NaCl, KBr}$): w stanie stałym jony są unieruchomione w węzłach sieci, więc substancja jest izolatorem i wykazuje kruchość (po przesunięciu warstw jednoimienne jony odpychają się i rozsadzają kryształ), natomiast po stopieniu lub rozpuszczeniu w wodzie sieć pęka i uwolnione jony przewodzą prąd. $$[Przewodnictwo elektryczne a ruchomość nośników ładunku | stan stały vs stopiony]\\ce{KCl(s)}\\;(\\text{izolator}) \\xrightarrow{T_{\\text{top}} = 770\\,^\\circ\\text{C}} \\ce{K+(l) + Cl-(l)}\\;(\\text{przewodzi prąd}), \\qquad \\ce{Cu(s)}\\;(\\text{przewodzi dzięki zdelokalizowanym }e^-)$$",
        ],
        workedExamples: [
          {
            title: "Wzór Lewisa i rodzaje wiązań w azotanie(V) amonu i kwasie azotowym(V)",
            taskPrompt:
              "Ustal rodzaje wszystkich wiązań chemicznych występujących w stałym azotanie(V) amonu $\\ce{NH4NO3}$ oraz uzasadnij, dlaczego atom azotu w cząsteczce $\\ce{HNO3}$ nie może tworzyć pięciu wiązań kowalencyjnych.",
            givenAndEquation:
              "Skład jonowy soli: $\\ce{NH4NO3(s)} = \\ce{NH4+} + \\ce{NO3-}$; konfiguracja walencyjna azotu: $2s^2 2p^3$ (4 orbitale walencyjne).",
            steps: [
              "Rozdziel sól na jony składowe: kation amonowy $\\ce{NH4+}$ i anion azotanowy(V) $\\ce{NO3-}$ są połączone w sieci krystalicznej wiązaniem jonowym (oddziaływanie elektrostatyczne między różnoimiennymi jonami).",
              "Policz elektrony walencyjne w $\\ce{NH4+}$: $5 + 4\\cdot 1 - 1 = 8\\;e^-$ (4 pary wiążące). Powstają 3 wiązania kowalencyjne spolaryzowane $\\ce{N-H}$ oraz 1 wiązanie koordynacyjne od wolnej pary $\\ce{N}$ do akceptora $\\ce{H+}$ (po utworzeniu wszystkie 4 wiązania $\\ce{N-H}$ są równocenne).",
              "Policz elektrony walencyjne w $\\ce{HNO3}$ lub $\\ce{NO3-}$: w $\\ce{HNO3}$ mamy $1 + 5 + 3\\cdot 6 = 24\\;e^-$ (12 par). Azot ma do dyspozycji tylko 4 orbitale ($2s, 2p_x, 2p_y, 2p_z$), więc może utworzyć najwyżej 4 pary wiążące: $\\ce{H-O-N(=O)->O}$.",
              "W anionie $\\ce{NO3-}$ ($5 + 3\\cdot 6 + 1 = 24\\;e^-$) atom $\\ce{N}$ tworzy jedno wiązanie podwójne, jedno pojedyncze i jedno koordynacyjne z atomami tlenu (z delokalizacją $\\pi$ na wszystkie trzy tleny).",
            ],
            finalAnswer:
              "W $\\ce{NH4NO3}$ występują <strong>wiązania jonowe</strong> (między $\\ce{NH4+}$ a $\\ce{NO3-}$) oraz wewnątrz jonów <strong>wiązania kowalencyjne spolaryzowane i koordynacyjne</strong>. Atom azotu w $\\ce{HNO3}$ nie tworzy 5 wiązań, ponieważ leży w <strong>2. okresie</strong> i posiada jedynie 4 orbitale walencyjne (maksymalnie oktet — 4 pary elektronowe).",
          },
          {
            title: "Rozpoznawanie typu sieci i wiązania po przewodnictwie elektrycznym",
            taskPrompt:
              "Dwie białe substancje stałe X i Y zbadano pod kątem przewodnictwa elektrycznego. Substancja X nie przewodzi prądu jako ciało stałe, ale przewodzi po stopieniu i po rozpuszczeniu w wodzie. Substancja Y przewodzi prąd jako ciało stałe i jako ciecz, a w wodzie nie rozpuszcza się. Zidentyfikuj typy wiązań w X i Y.",
            givenAndEquation:
              "Nośniki ładunku w ciele stałym: jony unieruchomione w sieci (X) vs zdelokalizowane elektrony (Y).",
            steps: [
              "Substancja X jest izolatorem w stanie stałym, co wyklucza wiązanie metaliczne, ale zaczyna przewodzić po stopieniu — oznacza to obecność jonów uwięzionych w sieci krystalicznej.",
              "Po stopieniu lub rozpuszczeniu w wodzie sieć jonowa X ulega rozerwaniu i swobodne kationy oraz aniony przenoszą ładunek elektryczny (np. $\\ce{KCl}$, $\\ce{NaBr}$).",
              "Substancja Y przewodzi prąd już w stanie stałym (i ciekłym) bez rozkładu chemicznego oraz jest nierozpuszczalna w wodzie — jest to cecha kryształu metalicznego ze swobodnym gazem elektronowym.",
            ],
            finalAnswer:
              "Substancja X ma <strong>wiązanie jonowe</strong> (kryształ jonowy), natomiast substancja Y ma <strong>wiązanie metaliczne</strong> (kryształ metaliczny z zdelokalizowanymi elektronami).",
          },
        ],
        comparisonMatrix: {
          title: "Porównanie typów wiązań chemicznych i własności fizycznych (standard CKE)",
          headers: [
            "Rodzaj wiązania",
            "Mechanizm powstawania",
            "Przewodnictwo (stały / stop / r-r wodny)",
            "Przykłady i cechy CKE",
          ],
          rows: [
            [
              "Jonowe",
              "Przyciąganie elektrostatyczne kationów i anionów po przekazaniu elektronów ($\\Delta\\chi \\ge 1{,}7$ dla metal–niemetal)",
              "Nie / Tak / Tak (ruchome jony po stopieniu lub dysocjacji)",
              "$\\ce{NaCl, CaF2, NH4Cl}$ — kruche, wysokie $T_{\\text{top}}$",
            ],
            [
              "Kowalencyjne niespolaryzowane",
              "Symetryczne uwspólnienie pary elektronów przez atomy o równej lub zbliżonej elektroujemności ($\\Delta\\chi \\lt 0{,}4$)",
              "Nie / Nie / Nie (brak jonów w roztworze)",
              "$\\ce{H2, N2, Cl2, CH4}$ — gazy lub lotne ciecze/ciała stałe",
            ],
            [
              "Kowalencyjne spolaryzowane",
              "Niesymetryczne uwspólnienie pary elektronów przesuniętej ku atomowi o większym $\\chi$ ($0{,}4 \\le \\Delta\\chi \\lt 1{,}7$ + wyjątek $\\ce{HF}$)",
              "Nie / Nie / Tak tylko dla elektrolitów po protolizie (np. $\\ce{HCl}$)",
              "$\\ce{HF, HCl, H2O, CO2}$ — bieguny $\\delta^+$ i $\\delta^-$",
            ],
            [
              "Koordynacyjne (donorowo-akceptorowe)",
              "Przekazanie wolnej pary elektronowej przez atom donora na pusty orbital atomu akceptora",
              "Zależy od drobiny (np. sól $\\ce{NH4Cl}$ przewodzi w stopie i r-r)",
              "$\\ce{NH4+, H3O+, CO, HNO3, BF4-}$ — po utworzeniu równocenne z kowalencyjnym",
            ],
            [
              "Metaliczne",
              "Oddziaływanie kationów metalu w węzłach sieci ze wspólnym, zdelokalizowanym gazem elektronowym",
              "Tak / Tak / nie dotyczy (nierozpuszczalne, ew. reagują z $\\ce{H2O}$)",
              "$\\ce{Na, Fe, Cu, Al}$ — kowalne, ciągliwe, przewodzą ciepło i prąd",
            ],
          ],
          caption:
            "Pamiętaj o wyjątkach CKE: czysty ciekły HCl i HF nie przewodzą prądu (cząsteczki kowalencyjne), a przewodzą dopiero po reakcji protolizy z wodą.",
        },
        methodologyBox: {
          title: "Doświadczenie CKE: Badanie przewodnictwa elektrycznego chlorku sodu w różnych stanach skupienia",
          scenario:
            "Uczeń zestawił obwód elektryczny z żarówką i elektrodami grafitowymi, zanurzając je kolejno w naczyniu ze stałym krystalicznym chlorkiem sodu $\\ce{NaCl(s)}$ (probówka 1), ze stopionym $\\ce{NaCl(l)}$ w temperaturze $820\\,^\\circ\\text{C}$ (probówka 2) oraz z wodnym roztworem $\\ce{NaCl(aq)}$ w wodzie destylowanej (probówka 3; kontrolnie zbadano samą wodę destylowaną).",
          researchProblem:
            "Czy stan skupienia oraz rozpuszczenie związku jonowego w wodzie wpływają na zdolność chlorku sodu do przewodzenia prądu elektrycznego?",
          hypothesis:
            "Chlorek sodu przewodzi prąd elektryczny dopiero po stopieniu lub rozpuszczeniu w wodzie, ponieważ dopiero wtedy jony uzyskują swobodę ruchu.",
          independentVariable:
            "Stan fizyczny próbki chlorku sodu (ciało stałe krystaliczne, ciecz stopiona, roztwór wodny).",
          dependentVariable:
            "Świecenie żarówki / natężenie prądu płynącego przez układ pomiarowy (przewodnictwo elektryczne).",
          controlSetup:
            "Naczynie z samą wodą destylowaną (żarówka nie świeci — wyklucza przewodnictwo samego rozpuszczalnika) oraz probówka ze stałym $\\ce{NaCl(s)}$.",
          expectedConclusion:
            "Obserwacja: W probówce 1 (stały $\\ce{NaCl}$) oraz w wodzie destylowanej żarówka nie świeci, natomiast w probówkach 2 i 3 świeci jasno. Wniosek: W stałej sieci jonowej kationy $\\ce{Na+}$ i aniony $\\ce{Cl-}$ są unieruchomione i nie przenoszą ładunku; stopienie lub dysocjacja elektrolityczna w wodzie uwalnia ruchome jony zdolne do przewodzenia prądu.",
        },
        keyTakeaways: [
          "Kryterium $\\Delta \\chi \\ge 1{,}7$ nie działa mechanicznie dla związków dwóch niemetali: czysty $\\ce{HF}$ ma wiązanie kowalencyjne spolaryzowane.",
          "Pierwiastki 2. okresu ($\\ce{C, N, O, F}$) nigdy nie tworzą więcej niż 4 wiązań (zakaz rozszerzania oktetu); w $\\ce{HNO3}$ azot tworzy 4 pary wiążące (w tym jedno wiązanie koordynacyjne).",
          "W jonie $\\ce{NH4+}$ lub $\\ce{H3O+}$ wiązanie koordynacyjne po utworzeniu nie różni się długością ani energią od pozostałych wiązań.",
          "Sole amonowe zbudowane z samych niemetali (np. $\\ce{NH4Cl}$, $\\ce{NH4NO3}$) mają w sieci krystalicznej wiązanie jonowe między kationem $\\ce{NH4+}$ a anionem.",
          "Substancje jonowe nie przewodzą prądu w stanie stałym (brak swobodnych jonów), natomiast metale przewodzą prąd zarówno jako ciała stałe, jak i stopy dzięki gazowi elektronowemu.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W cząsteczce kwasu azotowego(V) HNO₃ atom azotu tworzy pięć wiązań kowalencyjnych: dwa podwójne z atomami tlenu i jedno pojedyncze z grupą –OH.",
            correctAnswer:
              "Atom azotu w $\\ce{HNO3}$ tworzy <strong>cztery pary wiążące</strong>: jedno pojedyncze wiązanie z grupą $\\ce{-OH}$, jedno podwójne z jednym atomem tlenu oraz jedno <strong>wiązanie koordynacyjne</strong> (donorowo-akceptorowe) z drugim atomem tlenu.",
            examinerReason:
              "Azot leży w 2. okresie i dysponuje jedynie czterema orbitalami walencyjnymi ($2s, 2p$), więc utworzenie pięciu wiązań (10 elektronów) łamie regułę oktetu i skutkuje 0 pkt.",
          },
          {
            wrongAnswer:
              "Związek NH₄NO₃ zawiera wyłącznie wiązania kowalencyjne spolaryzowane, ponieważ składa się z samych niemetali (N, H, O).",
            correctAnswer:
              "Azotan(V) amonu $\\ce{NH4NO3}$ ma budowę jonową: między kationem $\\ce{NH4+}$ a anionem $\\ce{NO3-}$ występuje <strong>wiązanie jonowe</strong>, natomiast wewnątrz obu jonów wieloatomowych działają wiązania kowalencyjne spolaryzowane i koordynacyjne.",
            examinerReason:
              "Sole amonowe zbudowane z samych niemetali są klasyczną pułapką CKE — brak atomu metalu nie wyklucza wiązania jonowego między jonami złożonymi.",
          },
          {
            wrongAnswer:
              "W kationie amonowym NH₄⁺ trzy wiązania N–H są krótsze i mocniejsze, a czwarte wiązanie koordynacyjne jest dłuższe i słabsze.",
            correctAnswer:
              "Po utworzeniu wiązania koordynacyjnego w jonie $\\ce{NH4+}$ wszystkie cztery wiązania $\\ce{N-H}$ są <strong>całkowicie równocenne</strong> pod względem długości i energii wiązania.",
            examinerReason:
              "Odróżnienie sposobu powstania wiązania (donor–akceptor) od stanu końcowego chmury elektronowej w symetrycznym tetraedrze $\\ce{NH4+}$ jest częstym pytaniem P/F na maturze.",
          },
          {
            wrongAnswer:
              "Fluorowodór HF jest związkiem jonowym, ponieważ różnica elektroujemności Paulinga między fluorem (4,0) a wodorem (2,2) wynosi 1,8 > 1,7.",
            correctAnswer:
              "Czysty $\\ce{HF}$ ma budowę cząsteczkową i wiązanie <strong>kowalencyjne silnie spolaryzowane</strong> — nie tworzy sieci jonowej, jest gazem/cieczą o niskiej temperaturze wrzenia ($19{,}5\\,^\\circ\\text{C}$) i jako ciecz bezwodna nie przewodzi prądu.",
            examinerReason:
              "Reguła $\\Delta \\chi \\ge 1{,}7$ jest przybliżeniem dla połączeń metal–niemetal i nie może być stosowana bezrefleksyjnie do wodorków niemetali.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m3-l1-tf-1",
            type: "tf",
            statement:
              "W cząsteczce tlenku węgla(II) CO występują dwa wiązania kowalencyjne uwspólnione oraz jedno wiązanie koordynacyjne, w którym donorem pary elektronowej jest atom tlenu.",
            isTrue: true,
            explanation:
              "Prawda — atom węgla (4 elektrony walencyjne) i atom tlenu (6 elektronów walencyjnych) tworzą dwa klasyczne wiązania kowalencyjne oraz trzecie wiązanie koordynacyjne od tlenu (donor) do węgla (akceptor), dzięki czemu oba atomy osiągają oktet.",
          },
          {
            id: "chem-m3-l1-tf-2",
            type: "tf",
            statement:
              "Chlorek amonu NH₄Cl przewodzi prąd elektryczny w temperaturze pokojowej w stanie stałym, ponieważ zawiera kationy amonowe i aniony chlorkowe.",
            isTrue: false,
            explanation:
              "Fałsz — w stanie stałym jony $\\ce{NH4+}$ i $\\ce{Cl-}$ są sztywno unieruchomione w węzłach sieci jonowej; przewodnictwo pojawia się dopiero po rozpuszczeniu w wodzie lub stopieniu.",
          },
          {
            id: "chem-m3-l1-mcq-1",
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
            id: "chem-m3-l1-open-1",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij na poziomie mikroskopowym (odnosząc się do budowy sieci krystalicznej), dlaczego chlorek sodu NaCl nie przewodzi prądu elektrycznego w stanie stałym, natomiast przewodzi go po stopieniu oraz po rozpuszczeniu w wodzie.",
            modelAnswer:
              "W stałym krysztale $\\ce{NaCl}$ kationy $\\ce{Na+}$ i aniony $\\ce{Cl-}$ są <strong>unieruchomione w węzłach sieci krystalicznej</strong> i nie mogą przemieszczać się w polu elektrycznym. Dopiero po stopieniu lub dysocjacji w wodzie sieć jonowa ulega rozerwaniu, a uwolnione jony stają się <strong>ruchomymi nośnikami ładunku elektrycznego</strong>.",
            rubricChecklist: [
              "wskazano obecność kationów $\\ce{Na+}$ i anionów $\\ce{Cl-}$ unieruchomionych w węzłach sieci krystalicznej ciała stałego",
              "powiązano brak przewodnictwa w stanie stałym z brakiem swobodnych/ruchomych nośników ładunku",
              "wyjaśniono, że stopienie lub rozpuszczenie w wodzie uwalnia jony zdolne do uporządkowanego ruchu w polu elektrycznym",
            ],
          },
          {
            id: "chem-m3-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Określ i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Narysuj schematyczny zapis wiązań Lewisa w jonie oksoniowym H₃O⁺ oraz uzasadnij, wskazując donora i akceptora, który atom odpowiada za powstanie wiązania koordynacyjnego.",
            modelAnswer:
              "W cząsteczce wody $\\ce{H2O}$ atom tlenu posiada dwie wolne pary elektronowe. Podczas przyłączania kationu wodoru $\\ce{H+}$ (posiadającego pusty orbital $1s$) atom tlenu pełni rolę <strong>donora pary elektronowej</strong>, a kation $\\ce{H+}$ rolę <strong>akceptora</strong>. Powstaje jon $\\ce{[H-O+(H)-H]}$ z jedną wolną parą elektronową na atomie tlenu i trzema równocennymi wiązaniami $\\ce{O-H}$.",
            rubricChecklist: [
              "poprawnie wskazano atom tlenu w $\\ce{H2O}$ jako donora wolnej pary elektronowej",
              "poprawnie wskazano kation $\\ce{H+}$ z pustym orbitalem $1s$ jako akceptora pary elektronowej",
              "podano poprawny bilans par elektronowych na tlenie w $\\ce{H3O+}$ (3 pary wiążące + 1 wolna para elektronowa)",
            ],
          },
          {
            id: "chem-m3-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Dlaczego metale takie jak miedź lub glin są kowalne i można je walcować na cienką folię, podczas gdy kryształ jonowy NaCl pod wpływem uderzenia młotkiem pęka i kruszy się?",
            modelAnswer:
              "W sieci metalicznej przesunięcie warstw kationów nie wywołuje odpychania, ponieważ <strong>zdelokalizowany gaz elektronowy</strong> otacza kationy równomiernie i natychmiast stabilizuje nowe położenie. W krysztale jonowym przesunięcie warstw ustawia naprzeciw siebie <strong>jony o jednoimiennych ładunkach</strong>, co powoduje ich silne odpychanie elektrostatyczne i pęknięcie kryształu.",
            rubricChecklist: [
              "powiązano kowalność metali z obecnością zdelokalizowanego gazu elektronowego stabilizującego przesunięte warstwy kationów",
              "powiązano kruchość kryształów jonowych z pojawieniem się sąsiedztwa jednoimiennych jonów po przesunięciu warstw",
              "wykazano rolę odpychania elektrostatycznego jednoimiennych jonów w rozpadzie sieci jonowej",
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
        estimatedMinutes: 20,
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
          "Algorytm wyznaczania hybrydyzacji przez liczbę przestrzenną (LP = σ + WPE), rozróżnianie nakładania czołowego (σ) od bocznego (π), liczenie wiązań w układach sprzężonych oraz zjawisko delokalizacji elektronów w benzenie i anionach tlenowych.",
        coreExplanation: [
          "<strong>Hybrydyzacja</strong> to matematyczne uśrednienie (wymieszanie) orbitali atomowych $s$ i $p$ w obrębie jednej powłoki walencyjnej prowadzące do powstania równocennych energetycznie orbitali zhybrydyzowanych, skierowanych w przestrzeń tak, aby zminimalizować odpychanie par elektronowych. Aby bezbłędnie określić stan hybrydyzacji atomu centralnego (lub każdego atomu węgla, azotu i tlenu w cząsteczce organicznej), oblicz jego <strong>liczbę przestrzenną ($LP$)</strong> równą sumie utworzonych wiązań typu $\\sigma$ oraz wolnych par elektronowych ($n_{\\text{WPE}}$): $LP = 4$ odpowiada hybrydyzacji $sp^3$, $LP = 3$ odpowiada $sp^2$, a $LP = 2$ odpowiada $sp$. Pamiętaj: liczba powstałych orbitali zhybrydyzowanych jest zawsze równa liczbie użytych orbitali atomowych ($1s + 3p \\to 4\\;sp^3$; $1s + 2p \\to 3\\;sp^2$ oraz $1$ niezhybrydyzowany orbital $p$). $$[Algorytm wyznaczania hybrydyzacji atomu | wiązań π nigdy nie dodajemy do LP]LP = n_\\sigma + n_{\\text{WPE}}: \\quad LP = 4 \\Rightarrow sp^3\\;(0\\;p), \\qquad LP = 3 \\Rightarrow sp^2\\;(1\\;p), \\qquad LP = 2 \\Rightarrow sp\\;(2\\;p)$$",
          "<strong>Wiązanie $\\sigma$</strong> powstaje przez <strong>czołowe nakładanie</strong> orbitali wzdłuż osi łączącej jądra atomowe (może tworzyć się zarówno między orbitalami zhybrydyzowanymi, jak i czystymi orbitalami $s–s$, $s–p$, $p–p$). Każde wiązanie pojedyncze jest wiązaniem $\\sigma$, podwójne składa się z $1\\sigma + 1\\pi$, a potrójne z $1\\sigma + 2\\pi$. <strong>Wiązanie $\\pi$</strong> tworzy się wyłącznie przez <strong>boczne nakładanie</strong> równoległych, niezhybrydyzowanych orbitali $p$ leżących prostopadle do osi wiązania. Dlatego atom o hybrydyzacji $sp^3$ zużył wszystkie trzy orbitale $p$ na hybrydyzację i nie może utworzyć żadnego wiązania $\\pi$, atom $sp^2$ zachowuje jeden orbital $p$ (tworzy 1 wiązanie $\\pi$, np. w alkenach, aldehydach i kwasach karboksylowych), a atom $sp$ zachowuje dwa prostopadłe orbitale $p$ (tworzy 2 wiązania $\\pi$, np. w alkinach, nitrylach i $\\ce{CO2}$). $$[Zliczanie wiązań σ i π w związkach o mieszanej hybrydyzacji | propen vs but-1-en-3-yn]\\ce{CH2=CH-CH3}:\\; 8\\sigma,\\; 1\\pi\\;(C_1,C_2:\\;sp^2;\\;C_3:\\;sp^3) \\qquad \\ce{CH2=CH-C#CH}:\\; 7\\sigma,\\; 3\\pi\\;(sp^2,\\;sp^2,\\;sp,\\;sp)$$",
          "W zadaniach maturalnych CKE częstą pułapką jest wyznaczanie hybrydyzacji heteroatomów ($\\ce{N, O}$) w grupach funkcyjnych. W amoniaku $\\ce{NH3}$ ($3\\sigma + 1\\text{WPE}$) i wodzie $\\ce{H2O}$ ($2\\sigma + 2\\text{WPE}$) atom centralny ma $LP = 4$, więc przyjmuje hybrydyzację $sp^3$. W grupie karbonylowej $\\ce{C=O}$ (aldehydy, ketony) atom tlenu tworzy $1\\sigma + 1\\pi$ i ma $2$ wolne pary ($LP = 1 + 2 = 3 \\Rightarrow sp^2$), natomiast w grupie nitrylowej $\\ce{-C#N}$ atom azotu tworzy $1\\sigma + 2\\pi$ i ma $1$ wolną parę ($LP = 1 + 1 = 2 \\Rightarrow sp$). Uwaga również na grupy amidowe, aminy aromatyczne oraz estry: jeżeli wolna para elektronowa atomu $\\ce{N}$ lub $\\ce{O}$ sprzęga się z sąsiednim układem $\\pi$ (np. w anilinie lub grupie karboksylowej), atom ten przyjmuje hybrydyzację $sp^2$, aby umożliwić równoległe ułożenie orbitalu $p$ z tą parą. $$[Hybrydyzacja w grupach funkcyjnych | grupy karbonylowa, hydroksylowa i nitrylowa]\\ce{-C(=O)-H}\\;(C:\\;sp^2,\\; O:\\;sp^2), \\qquad \\ce{-CH2-OH}\\;(C:\\;sp^3,\\; O:\\;sp^3), \\qquad \\ce{-C#N}\\;(C:\\;sp,\\; N:\\;sp)$$",
          "<strong>Delokalizacja elektronów $\\pi$</strong> zachodzi wtedy, gdy trzy lub więcej sąsiednich atomów o hybrydyzacji $sp^2$ (rzadziej $sp$) tworzy płaski szkielet $\\sigma$, a ich prostopadłe, niezhybrydyzowane orbitale $p$ nakładają się bokami wzdłuż całego układu sprzężonego. W <strong>benzenie ($\\ce{C6H6}$)</strong> wszystkie sześć atomów węgla ma hybrydyzację $sp^2$, sześć zdelokalizowanych elektronów $\\pi$ tworzy zamknięty sekstet aromatyczny nad i pod płaszczyzną pierścienia, a każde wiązanie $\\ce{C-C}$ ma jednakową długość ($139\\text{ pm}$, pośrednią między $\\ce{C-C}$ $154\\text{ pm}$ a $\\ce{C=C}$ $134\\text{ pm}$) i rząd wiązania $1{,}5$. Analogiczna delokalizacja występuje w <strong>jonie azotanowym(V) $\\ce{NO3-}$</strong> i <strong>anionie węglanowym $\\ce{CO3^2-}$</strong> (atom centralny $sp^2$, cztery pary wiążące rozłożone równomiernie na trzy kierunki dają rząd wiązania $4/3 = 1{,}33$ oraz identyczne długości wiązań), w <strong>anionie karboksylanowym $\\ce{RCOO-}$</strong> (rząd wiązania $\\ce{C-O}$ równy $1{,}5$) oraz w warstwach grafitu. $$[Rząd i długość wiązań przy delokalizacji π | benzen oraz aniony NO3⁻ i CO3²⁻]\\text{Rząd wiązania }\\ce{C-O}\\text{ w }\\ce{CO3^2-} = \\text{rz. }\\ce{N-O}\\text{ w }\\ce{NO3-} = \\frac{4}{3} = 1{,}33, \\qquad l_{\\ce{C=C}} \\lt l_{\\text{benzen}} \\lt l_{\\ce{C-C}}$$",
        ],
        workedExamples: [
          {
            title: "Zliczanie wiązań σ i π oraz hybrydyzacji w cząsteczce wielofunkcyjnej",
            taskPrompt:
              "Dla cząsteczki akrylonitrylu $\\ce{CH2=CH-C#N}$ wskaż hybrydyzację każdego atomu węgla oraz atomu azotu, a także podaj łączną liczbę wiązań $\\sigma$ i $\\pi$ w jednej cząsteczce.",
            givenAndEquation:
              "Wzór półstrukturalny z wiązaniami: $\\ce{H2C=CH-C#N:}$ (atom azotu posiada 1 wolną parę elektronową).",
            steps: [
              "Rozpisz wszystkie wiązania pojedyncze jako $\\sigma$: $2\\;(\\ce{C-H}) + 1\\;(\\ce{C=C}) + 1\\;(\\ce{C-H}) + 1\\;(\\ce{C-C}) + 1\\;(\\ce{C#N}) = 6\\,\\sigma$.",
              "Policz wiązania $\\pi$ (drugie wiązanie w podwójnym oraz drugie i trzecie w potrójnym): $1\\;(\\text{z }\\ce{C=C}) + 2\\;(\\text{z }\\ce{C#N}) = 3\\,\\pi$.",
              "Wyznacz liczbę przestrzenną $LP = n_\\sigma + n_{\\text{WPE}}$ dla atomów szkieletu: $C_1$ w $\\ce{CH2=}$ ma $3\\sigma + 0\\text{ WPE} = 3 \\Rightarrow sp^2$; $C_2$ w $\\ce{=CH-}$ ma $3\\sigma + 0\\text{ WPE} = 3 \\Rightarrow sp^2$; $C_3$ w $\\ce{-C#N}$ ma $2\\sigma + 0\\text{ WPE} = 2 \\Rightarrow sp$; atom $N$ ma $1\\sigma + 1\\text{ WPE} = 2 \\Rightarrow sp$.",
            ],
            finalAnswer:
              "Cząsteczka akrylonitrylu zawiera <strong>$6$ wiązań $\\sigma$ i $3$ wiązania $\\pi$</strong>; atomy węgla przy wiązaniu podwójnym ($C_1, C_2$) mają hybrydyzację <strong>$sp^2$</strong>, a atomy grupy nitrylowej ($C_3, N$) mają hybrydyzację <strong>$sp$</strong>.",
          },
          {
            title: "Delokalizacja elektronów π i porównanie długości wiązań w jonach tlenowych",
            taskPrompt:
              "Wyjaśnij, dlaczego w anionie węglanowym $\\ce{CO3^2-}$ wszystkie trzy wiązania węgiel–tlen mają jednakową długość, mimo że klasyczny wzór Lewisa zawiera jedno wiązanie podwójne $\\ce{C=O}$ i dwa pojedyncze $\\ce{C-O-}$." ,
            givenAndEquation:
              "Jon $\\ce{CO3^2-}$: $4 + 3\\cdot 6 + 2 = 24$ elektrony walencyjne; atom $\\ce{C}$ tworzy $3\\,\\sigma$ i ma $0$ wolnych par.",
            steps: [
              "Atom węgla tworzy trzy równoległe do płaszczyzny wiązania $\\sigma$ i nie ma wolnych par ($LP = 3$), więc przyjmuje hybrydyzację $sp^2$ (kąty $120^\\circ$, budowa płaskiego trójkąta).",
              "Czwarty elektron walencyjny węgla znajduje się na niezhybrydyzowanym orbitalu $2p$ prostopadłym do płaszczyzny jonu i nakłada się bokami równocześnie z równoległymi orbitalami $2p$ wszystkich trzech atomów tlenu.",
              "Para elektronów $\\pi$ ulega całkowitej delokalizacji na cały anion (trzy równoważne struktury rezonansowe), co daje rząd każdego wiązania $\\ce{C-O}$ równy $\\frac{4}{3} = 1{,}33$.",
            ],
            finalAnswer:
              "Atom węgla ma hybrydyzację <strong>$sp^2$</strong>, a elektrony $\\pi$ ulegają <strong>delokalizacji</strong> na wszystkie trzy wiązania $\\ce{C-O}$, wskutek czego każde wiązanie ma identyczny rząd ($1{,}33$), jednakową długość oraz energię.",
          },
        ],
        comparisonMatrix: {
          title: "Zestawienie typów hybrydyzacji, orbitali i geometrii szkieletu",
          headers: [
            "Hybrydyzacja i LP",
            "Skład orbitali atomowych",
            "Liczba wolnych orbitali p (zdolność do π)",
            "Kąty idealne i przykłady CKE",
          ],
          rows: [
            [
              "$sp^3$ ($LP = 4$, 0 WPE)",
              "$1s + 3p \\to 4$ orbitale $sp^3$",
              "$0$ niezhybrydyzowanych orbitali $p$ ($0\\,\\pi$)",
              "$109{,}5^\\circ$ — $\\ce{CH4, C2H6, NH4+, CCl4}$",
            ],
            [
              "$sp^3$ ($LP = 4$, 1–2 WPE)",
              "$1s + 3p \\to 4$ orbitale $sp^3$",
              "$0$ niezhybrydyzowanych orbitali $p$ ($0\\,\\pi$)",
              "$107{,}3^\\circ / 104{,}5^\\circ$ — $\\ce{NH3, H2O, CH3OH}$",
            ],
            [
              "$sp^2$ ($LP = 3$)",
              "$1s + 2p \\to 3$ orbitale $sp^2$",
              "$1$ niezhybrydyzowany orbital $p$ (tworzy $1\\,\\pi$)",
              "$120^\\circ$ — $\\ce{C2H4, C6H6, BF3, CO3^2-, NO3-, SO2}$",
            ],
            [
              "$sp$ ($LP = 2$)",
              "$1s + 1p \\to 2$ orbitale $sp$",
              "$2$ niezhybrydyzowane orbitale $p$ (tworzą $2\\,\\pi$)",
              "$180^\\circ$ — $\\ce{C2H2, CO2, HCN, BeCl2}$",
            ],
          ],
          caption:
            "Wiązania π nie biorą udziału w hybrydyzacji i nie powiększają liczby przestrzennej LP atomu.",
        },
        methodologyBox: {
          title: "Doświadczenie CKE: Wpływ delokalizacji elektronów π na reaktywność wobec wody bromowej",
          scenario:
            "Do dwóch probówek wlano po $2\\text{ cm}^3$ żółtopomarańczowej wody bromowej $\\ce{Br2(aq)}$. Do probówki 1 dodano $2\\text{ cm}^3$ cykloheksenu ($\\ce{C6H10}$, jedno zlokalizowane wiązanie $\\ce{C=C}$), a do probówki 2 dodano $2\\text{ cm}^3$ benzenu ($\\ce{C6H6}$, układ zdelokalizowany) w ciemności bez katalizatora i obie probówki wytrząśnięto.",
          researchProblem:
            "Czy delokalizacja sześciu elektronów π w pierścieniu benzenowym wpływa na podatność węglowodoru na addycję bromu w porównaniu z izolowanym wiązaniem podwójnym alkenu?",
          hypothesis:
            "Benzen dzięki stabilizującej delokalizacji sekstetu elektronów π nie odbarwia wody bromowej w temperaturze pokojowej bez katalizatora, w przeciwieństwie do cykloheksenu ulegającego szybkiej addycji.",
          independentVariable:
            "Rodzaj węglowodoru dodanego do wody bromowej (cykloheksen z izolowanym wiązaniem $\\ce{C=C}$ vs benzen ze zdelokalizowanym układem $\\pi$).",
          dependentVariable:
            "Odbarwienie pomarańczowej wody bromowej świadczące o przebiegu addycji elektrofilowej bromu.",
          controlSetup:
            "Probówka z wodą bromową i cykloheksanem (węglowodór nasycony $sp^3$) lub sama woda bromowa pokazująca brak samorzutnego odbarwienia bez wiązań $\\pi$ (w probówce z benzenem brom może przejść fizycznie do warstwy górnej bez odbarwienia układu).",
          expectedConclusion:
            "Obserwacja: W probówce 1 następuje natychmiastowe odbarwienie warstwy wodnej i brak barwy bromu; w probówce 2 brom jedynie ekstrahuje się do warstwy węglowodorowej, lecz układ nie ulega odbarwieniu (nie zachodzi reakcja chemiczna). Wniosek: Cykloheksen przyłącza brom do zlokalizowanego wiązania $\\pi$, natomiast aromatyczny sekstet zdelokalizowanych elektronów $\\pi$ benzenu stabilizuje cząsteczkę i blokuje addycję.",
        },
        keyTakeaways: [
          "Do liczby przestrzennej $LP = n_\\sigma + n_{\\text{WPE}}$ wliczamy wyłącznie wiązania $\\sigma$ oraz wolne pary elektronowe — nigdy wiązań $\\pi$!",
          "Wszystkie atomy węgla tworzące wiązanie podwójne $\\ce{C=C}$ lub $\\ce{C=O}$ mają hybrydyzację $sp^2$ (kąty ok. $120^\\circ$, układ płaski wokół atomu).",
          "Wiązanie $\\sigma$ powstaje przez czołowe nakładanie dowolnych orbitali wzdłuż osi wiązania, natomiast wiązanie $\\pi$ wymaga bocznego nakładania równoległych niezhybrydyzowanych orbitali $p$.",
          "Delokalizacja elektronów $\\pi$ w $\\ce{C6H6}$, $\\ce{NO3-}$, $\\ce{CO3^2-}$ i $\\ce{RCOO-}$ wyrównuje długości i energie wiązań oraz stabilizuje termodynamicznie drobinę.",
          "Atomy o hybrydyzacji $sp^3$ mają zero niezhybrydyzowanych orbitali $p$, więc nie tworzą wiązań $\\pi$.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W cząsteczce etenu C₂H₄ atomy węgla mają hybrydyzację sp³, ponieważ każdy węgiel tworzy łącznie cztery wiązania.",
            correctAnswer:
              "Każdy atom węgla w etenie $\\ce{CH2=CH2}$ tworzy trzy wiązania $\\sigma$ (dwa z $\\ce{H}$ i jedno z $\\ce{C}$) oraz jedno wiązanie $\\pi$ z niezhybrydyzowanego orbitalu $2p$, zatem <strong>$LP = 3$, co oznacza hybrydyzację $sp^2$</strong>.",
            examinerReason:
              "Błędne wliczanie wiązań $\\pi$ do liczby przestrzennej $LP$; w hybrydyzacji biorą udział jedynie orbitale tworzące szkielet $\\sigma$ oraz wolne pary.",
          },
          {
            wrongAnswer:
              "W jonie azotanowym(V) NO₃⁻ jedno wiązanie N=O jest krótsze, a pozostałe dwa wiązania N–O są dłuższe.",
            correctAnswer:
              "Wszystkie trzy wiązania $\\ce{N-O}$ w jonie $\\ce{NO3-}$ są <strong>identycznej długości i energii</strong> (rząd wiązania $1{,}33$) na skutek delokalizacji elektronów $\\pi$ na płaskim trójkącie atomu azotu o hybrydyzacji $sp^2$.",
            examinerReason:
              "Traktowanie pojedynczego wzoru granicznego Lewisa dosłownie zamiast uwzględnienia rezonansowej delokalizacji chmury $\\pi$.",
          },
          {
            wrongAnswer:
              "W cząsteczce etynu (acetylenu) C₂H₂ każde z trzech wiązań między atomami węgla powstaje przez czołowe nakładanie orbitali sp.",
            correctAnswer:
              "W wiązaniu potrójnym $\\ce{C#C}$ tylko jedno wiązanie jest typu $\\sigma$ (czołowe nakładanie orbitali $sp$–$sp$), natomiast dwa pozostałe to <strong>wiązania $\\pi$ powstałe przez boczne nakładanie niezhybrydyzowanych orbitali $2p$</strong>.",
            examinerReason:
              "Między dwoma tymi samymi jądrami atomowymi wzdłuż osi może powstać najwyżej jedno wiązanie $\\sigma$.",
          },
          {
            wrongAnswer:
              "W cząsteczce metanalu HCHO atom tlenu ma hybrydyzację sp³, podobnie jak w cząsteczce wody H₂O.",
            correctAnswer:
              "Atom tlenu w grupie karbonylowej $\\ce{C=O}$ tworzy jedno wiązanie $\\sigma$, jedno wiązanie $\\pi$ oraz posiada dwie wolne pary elektronowe ($LP = 1 + 2 = 3$), więc ma <strong>hybrydyzację $sp^2$</strong> i używa jednego orbitalu $2p$ do utworzenia wiązania $\\pi$.",
            examinerReason:
              "Automatyczne przypisywanie tlenowi hybrydyzacji $sp^3$ bez policzenia jego wiązań $\\sigma$ i potrzebnych orbitali $p$ do wiązania podwójnego.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m3-l2-tf-1",
            type: "tf",
            statement:
              "W cząsteczce akrylonitrylu CH₂=CH–C≡N liczba wiązań typu σ wynosi 6, a liczba wiązań typu π wynosi 3.",
            isTrue: true,
            explanation:
              "Prawda — szkielet pojedynczych wiązań $\\sigma$ tworzy 6 wiązań (3 $\\ce{C-H}$, 2 $\\ce{C-C}$, 1 $\\ce{C-N}$), a wiązania wielokrotne wnoszą $1\\,\\pi$ z $\\ce{C=C}$ oraz $2\\,\\pi$ z $\\ce{C#N}$, czyli łącznie $3\\,\\pi$.",
          },
          {
            id: "chem-m3-l2-tf-2",
            type: "tf",
            statement:
              "W cząsteczce dwutlenku węgla CO₂ atom węgla ma hybrydyzację sp, a jego dwa niezhybrydyzowane orbitale 2p tworzą po jednym wiązaniu π z każdym z atomów tlenu.",
            isTrue: true,
            explanation:
              "Prawda — w $\\ce{O=C=O}$ węgiel tworzy $2\\sigma$ i nie ma wolnych par ($LP = 2 \\Rightarrow sp$), a pozostałe dwa prostopadłe orbitale $2p$ tworzą dwa wiązania $\\pi$.",
          },
          {
            id: "chem-m3-l2-mcq-1",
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
            id: "chem-m3-l2-open-1",
            type: "open-rubric",
            operationalVerb: "Określ i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Określ typ hybrydyzacji atomów węgla w cząsteczce benzenu C₆H₆ oraz wyjaśnij, dlaczego benzen nie ulega łatwo reakcjom addycji charakterystycznym dla alkenów, lecz preferuje substytucję elektrofilową.",
            modelAnswer:
              "Wszystkie sześć atomów węgla w benzenie ma <strong>hybrydyzację $sp^2$</strong> ($LP = 3$). Sześć niezhybrydyzowanych orbitali $2p$ prostopadłych do płaszczyzny pierścienia nakłada się bokami w zamknięty układ sprzężony, tworząc <strong>zdelokalizowany sekstet elektronów $\\pi$</strong>. Układ ten ma obniżoną energię (wysoką stabilność aromatyczną), a addycja zniszczyłaby delokalizację, dlatego benzen preferuje substytucję odtwarzającą pierścień aromatyczny.",
            rubricChecklist: [
              "poprawnie określono hybrydyzację $sp^2$ wszystkich atomów węgla w benzenie",
              "wskazano boczne nakładanie się sześciu orbitali $2p$ prowadzące do delokalizacji elektronów $\\pi$ (sekstetu aromatycznego)",
              "wyjaśniono, że zachowanie stabilnego energetycznie układu aromatycznego faworyzuje substytucję zamiast addycji",
            ],
          },
          {
            id: "chem-m3-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Porównaj i wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Uszereguj według rosnącej długości wiązania węgiel–węgiel drobiny: etan (C₂H₆), eten (C₂H₄) oraz benzen (C₆H₆), a następnie uzasadnij miejsce benzenu w tym szeregu.",
            modelAnswer:
              "Rosnąca długość wiązań $\\ce{C-C}$: <strong>eten ($134\\text{ pm}$) < benzen ($139\\text{ pm}$) < etan ($154\\text{ pm}$)</strong>. W benzenie sześć elektronów $\\pi$ ulega <strong>delokalizacji</strong> na cały pierścień, przez co rząd każdego wiązania węgiel–węgiel wynosi $1{,}5$ — wiązania są dłuższe niż podwójne w etenie ($rz = 2$), ale krótsze niż pojedyncze w etanie ($rz = 1$).",
            rubricChecklist: [
              "poprawnie podano kolejność: eten < benzen < etan",
              "wskazano delokalizację elektronów $\\pi$ w pierścieniu benzenu",
              "powiązano pośrednią długość wiązania w benzenie z rzędem wiązania równym $1{,}5$ (pośrednim między $1$ a $2$)",
            ],
          },
          {
            id: "chem-m3-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Określ",
            pointsLabel: "0–2 pkt",
            prompt:
              "W kwasie mrówkowym HCOOH oraz w anionie mrówczanowym HCOO⁻ wskaż hybrydyzację atomu węgla oraz porównaj długości wiązań węgiel–tlen w obu drobinach.",
            modelAnswer:
              "W obu drobinach atom węgla ma liczbę przestrzenną $LP = 3$ i <strong>hybrydyzację $sp^2$</strong>. W cząsteczce $\\ce{HCOOH}$ wiązania mają różną długość (krótsze $\\ce{C=O}$ i dłuższe $\\ce{C-OH}$), natomiast w jonie $\\ce{HCOO-}$ po oderwaniu protonu następuje <strong>delokalizacja pary elektronów $\\pi$</strong> na oba atomy tlenu, co wyrównuje długości obu wiązań $\\ce{C-O}$ (rząd $1{,}5$).",
            rubricChecklist: [
              "określono hybrydyzację $sp^2$ atomu węgla w obu drobinach",
              "wskazano zróżnicowanie długości $\\ce{C=O}$ i $\\ce{C-OH}$ w kwasie $\\ce{HCOOH}$",
              "wyjaśniono wyrównanie długości obu wiązań $\\ce{C-O}$ w anionie $\\ce{HCOO-}$ przez delokalizację elektronów $\\pi$",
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
        estimatedMinutes: 20,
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
          "Przewidywanie kształtu przestrzennego metodą VSEPR (w tym PCl₅, SF₆, XeF₄), odróżnianie geometrii elektronowej od kształtu cząsteczki, ściskanie kątów przez wolne pary oraz wektorowe sumowanie momentów dipolowych.",
        coreExplanation: [
          "<strong>Teoria VSEPR</strong> (odpychania par elektronowych powłoki walencyjnej) pozwala przewidzieć przestrzenne rozmieszczenie wiązań na podstawie całkowitej liczby domen elektronowych wokół atomu centralnego ($LP = n_\\sigma + n_{\\text{WPE}}$). Fundamentalną zasadą oceniania CKE jest odróżnienie <strong>geometrii elektronowej</strong> (układu wszystkich domen: wiązań $\\sigma$ oraz wolnych par elektronowych) od <strong>kształtu cząsteczki</strong> (położenia samych jąder atomowych, w opisie typu $\\text{AX}_m\\text{E}_n$). Dla $LP = 4$ ($sp^3$) wszystkie trzy drobiny izoelektronowe mają geometrię elektronową tetraedru, lecz ich kształt cząsteczki zmienia się zależnie od liczby wolnych par: $\\ce{CH4}$ ($\\text{AX}_4$) jest <strong>tetraedryczny</strong>, $\\ce{NH3}$ ($\\text{AX}_3\\text{E}$) tworzy <strong>piramidę trygonalną</strong>, a $\\ce{H2O}$ ($\\text{AX}_2\\text{E}_2$) jest <strong>kątowa</strong>. $$[Geometria elektronowa vs kształt cząsteczki dla LP = 2, 3, 4 | zapis AXmEn]\\text{AX}_2\\;(\\ce{CO2}):\\;\\text{liniowa}, \\qquad \\text{AX}_3\\;(\\ce{BF3}):\\;\\text{płaski trójkąt}, \\qquad \\text{AX}_2\\text{E}\\;(\\ce{SO2}):\\;\\text{kątowa}, \\qquad \\text{AX}_3\\text{E}\\;(\\ce{NH3}):\\;\\text{piramida trygonalna}$$",
          "Na maturze rozszerzonej CKE pojawiają się również drobiny pierwiastków 3. i dalszych okresów o <strong>liczbie przestrzennej $LP = 5$ oraz $LP = 6$</strong>. Przy $LP = 5$ domeny przyjmują geometrię elektronową <strong>bipiramidy trygonalnej</strong> (np. $\\ce{PCl5}$, $\\text{AX}_5$: trzy wiązania równikowe pod kątem $120^\\circ$ oraz dwa wiązania osiowe pod kątem $90^\\circ$ do płaszczyzny równika). Przy $LP = 6$ domeny rozmieszczają się w narożach <strong>oktaedru</strong> (kąty $90^\\circ$), czego klasycznym przykładem jest $\\ce{SF6}$ ($\\text{AX}_6$). Jeśli przy $LP = 6$ atom centralny posiada dwie wolne pary elektronowe, jak w tetrafluorku ksenonu $\\ce{XeF4}$ ($\\text{AX}_4\\text{E}_2$: $8$ elektronów $\\ce{Xe}$, $4$ na wiązania, $4$ w $2$ WPE), wolne pary zajmują pozycje przeciwległe ($180^\\circ$), minimalizując odpychanie, dzięki czemu cztery atomy fluoru tworzą idealny <strong>płaski kwadrat</strong>. $$[Rozszerzone modele VSEPR dla LP = 5 i LP = 6 | PCl5, SF6, XeF4]\\ce{PCl5}\\;(\\text{AX}_5):\\;\\text{bipiramida trygonalna}\\;(90^\\circ/120^\\circ), \\qquad \\ce{SF6}\\;(\\text{AX}_6):\\;\\text{oktaedr}\\;(90^\\circ), \\qquad \\ce{XeF4}\\;(\\text{AX}_4\\text{E}_2):\\;\\text{płaski kwadrat}\\;(90^\\circ)$$",
          "Wolna para elektronowa (WPE) znajduje się wyłącznie w polu przyciągania jednego jądra, dlatego jej chmura jest szersza i wypycha sąsiednie wiązania mocniej niż para wiążąca (BP). Hierarchia sił odpychania wynosi: <strong>WPE–WPE > WPE–BP > BP–BP</strong>. Skutkuje to systematycznym zmniejszaniem (zacieśnianiem) kąta między wiązaniami: w serii $sp^3$ kąt spada od idealnego $109{,}5^\\circ$ w $\\ce{CH4}$ ($0$ WPE) przez $107{,}3^\\circ$ w $\\ce{NH3}$ ($1$ WPE) do $104{,}5^\\circ$ w $\\ce{H2O}$ ($2$ WPE). Analogicznie przy $LP = 3$ ($sp^2$) w $\\ce{SO3}$ i $\\ce{BF3}$ kąty wynoszą dokładnie $120^\\circ$, natomiast w $\\ce{SO2}$ jedna wolna para na atomie siarki ściska kąt $\\ce{O-S-O}$ do ok. $119^\\circ$. Podobnie wiązanie wielokrotne (większa gęstość elektronów $\\sigma + \\pi$) odpycha sąsiednie wiązania silniej niż wiązanie pojedyncze. $$[Zacieśnianie kąta walencyjnego przez wolne pary | szeregi CKE sp³ i sp²]\\ce{CH4}\\;(109{,}5^\\circ) \\gt \\ce{NH3}\\;(107{,}3^\\circ) \\gt \\ce{H2O}\\;(104{,}5^\\circ), \\qquad \\ce{SO3}\\;(120^\\circ,\\;\\text{płaski trójkąt}) \\gt \\ce{SO2}\\;(\\approx 119^\\circ,\\;\\text{kątowa})$$",
          "<strong>Polarność całej cząsteczki</strong> (niezerowy wypadkowy moment dipolowy $\\mu \\gt 0$) wynika z <strong>wektorowej sumy momentów dipolowych wszystkich wiązań i wolnych par</strong>, a nie z samej obecności polarnych wiązań! W cząsteczkach o pełnej symetrii i identycznych podstawnikach ($\\ce{BeCl2}$, $\\ce{CO2}$, $\\ce{BF3}$, $\\ce{SO3}$, $\\ce{CCl4}$, $\\ce{PCl5}$, $\\ce{SF6}$, $\\ce{XeF4}$) wszystkie równe wektory dipoli rozłożone symetrycznie znoszą się wzajemnie, dając <strong>$\\mu = 0$ (cząsteczki niepolarne)</strong>. Naruszenie symetrii przez inny podstawnik (np. $\\ce{CHCl3}$, $\\ce{CH2Cl2}$) lub przez nieskompensowane wolne pary ($\\ce{H2O}$, $\\ce{NH3}$, $\\ce{SO2}$, $\\ce{NF3}$) sprawia, że wektory nie sumują się do zera i cząsteczka jest <strong>polarna ($\\mu \\gt 0$)</strong>. Ciekawostką CKE jest znacznie mniejszy moment dipolowy $\\ce{NF3}$ niż $\\ce{NH3}$: w $\\ce{NH3}$ wektor wolnej pary i wektory wiązań $\\ce{H->N}$ sumują się zgodnie do góry, natomiast w $\\ce{NF3}$ wektory silnie spolaryzowanych wiązań $\\ce{N->F}$ skierowane w dół częściowo znoszą moment wolnej pary. $$[Wektorowa suma dipoli a polarność cząsteczki | symetryczne (μ = 0) vs niesymetryczne (μ ＞ 0)]\\vec{\\mu}_{\\text{wyp}} = \\sum \\vec{\\mu}_i: \\quad \\ce{CO2, BF3, CCl4, SF6, XeF4}\\;(\\mu = 0) \\quad \\text{vs} \\quad \\ce{SO2, NH3, H2O, CHCl3}\\;(\\mu \\gt 0)$$",
        ],
        workedExamples: [
          {
            title: "Pełna analiza VSEPR i polarności dla SO₂, PCl₅ i XeF₄",
            taskPrompt:
              "Określ liczbę przestrzenną $LP$, geometrię elektronową, kształt cząsteczki, przybliżony kąt między wiązaniami oraz polarność cząsteczek $\\ce{SO2}$, $\\ce{PCl5}$ i $\\ce{XeF4}$.",
            givenAndEquation:
              "Elektrony walencyjne atomów centralnych: $\\ce{S}$ ($6$), $\\ce{P}$ ($5$), $\\ce{Xe}$ ($8$).",
            steps: [
              "Dla $\\ce{SO2}$: atom siarki tworzy $2$ wiązania $\\sigma$ z atomami tlenu i zachowuje $1$ wolną parę elektronową ($LP = 2 + 1 = 3$, typ $\\text{AX}_2\\text{E}$). Geometria elektronowa to płaski trójkąt, ale kształt cząsteczki jest kątowy ($\\approx 119^\\circ$), a wypadkowy moment dipolowy $\\mu \\gt 0$ (cząsteczka polarna).",
              "Dla $\\ce{PCl5}$: atom fosforu tworzy $5$ wiązań $\\sigma$ i ma $0$ wolnych par ($LP = 5$, typ $\\text{AX}_5$). Kształt cząsteczki jest zgodny z geometrią elektronową — bipiramida trygonalna (kąty $120^\\circ$ i $90^\\circ$), a pełna symetria znosi wektory dipoli $\\ce{P-Cl}$ ($\\mu = 0$, niepolarna).",
              "Dla $\\ce{XeF4}$: atom ksenonu tworzy $4$ wiązania $\\sigma$ z atomami fluoru i zachowuje $4$ niewiążące elektrony $= 2$ wolne pary ($LP = 4 + 2 = 6$, typ $\\text{AX}_4\\text{E}_2$). Geometria elektronowa to oktaedr, dwie wolne pary leżą po przeciwnych stronach płaszczyzny ($180^\\circ$), dając kształt płaskiego kwadratu (kąt $90^\\circ$) i znosząc wektory dipoli ($\\mu = 0$, niepolarna).",
            ],
            finalAnswer:
              "$\\ce{SO2}$: <strong>kątowa</strong> ($\\approx 119^\\circ$, <strong>polarna</strong>); $\\ce{PCl5}$: <strong>bipiramida trygonalna</strong> ($90^\\circ/120^\\circ$, <strong>niepolarna</strong>); $\\ce{XeF4}$: <strong>płaski kwadrat</strong> ($90^\\circ$, <strong>niepolarna</strong>).",
          },
          {
            title: "Porównanie polarności wiązań i całej cząsteczki w serii CH₄, CHCl₃ i CCl₄",
            taskPrompt:
              "Uzasadnij, dlaczego spośród cząsteczek $\\ce{CH4}$, $\\ce{CHCl3}$ i $\\ce{CCl4}$ wyłącznie chloroform $\\ce{CHCl3}$ ma duży wypadkowy moment dipolowy, choć $\\ce{CCl4}$ zawiera aż cztery silnie spolaryzowane wiązania $\\ce{C-Cl}$.",
            givenAndEquation:
              "Wszystkie trzy cząsteczki mają $LP = 4$ (hybrydyzacja $sp^3$, kształt tetraedru); $\\chi_{\\text{Cl}} = 3{,}16 \\gt \\chi_{\\text{C}} = 2{,}55 \\gt \\chi_{\\text{H}} = 2{,}20$.",
            steps: [
              "W $\\ce{CH4}$ wiązania $\\ce{C-H}$ są bardzo słabo spolaryzowane ($\\Delta\\chi = 0{,}35$) i w regularnym tetraedrze ($109{,}5^\\circ$) ich wektory znoszą się do zera ($\\mu = 0$).",
              "W $\\ce{CCl4}$ wszystkie cztery wiązania $\\ce{C-Cl}$ są silnie spolaryzowane ($\\Delta\\chi = 0{,}61$), lecz mają równą wartość i są skierowane w wierzchołki regularnego tetraedru, dlatego ich suma wektorowa wynosi $\\mu = 0$.",
              "W $\\ce{CHCl3}$ jeden atom wodoru zastępuje chlor, łamiąc symetrię ładunków: trzy wektory $\\ce{C->Cl}$ oraz wektor $\\ce{H->C}$ dają niezerową sumę wektorową ($\\mu \\gt 0$).",
            ],
            finalAnswer:
              "Zarówno $\\ce{CH4}$, jak i $\\ce{CCl4}$ są <strong>niepolarne ($\\mu = 0$)</strong> z powodu pełnej symetrii tetraedrycznej znoszącej wektory dipoli. Jedynie niesymetryczny <strong>$\\ce{CHCl3}$ jest polarny ($\\mu \\gt 0$)</strong>, ponieważ różne momenty dipolowe wiązań $\\ce{C-Cl}$ i $\\ce{C-H}$ nie kompensują się wektorowo.",
          },
        ],
        comparisonMatrix: {
          title: "Klasyfikacja VSEPR: liczba przestrzenna, kształt cząsteczki i polarność",
          headers: [
            "Drobina i typ AXmEn",
            "LP i geometria elektronowa",
            "Kształt cząsteczki i kąt",
            "Moment dipolowy (polarność)",
          ],
          rows: [
            [
              "$\\ce{CO2}$, $\\ce{BeCl2}$ ($\\text{AX}_2$)",
              "$LP = 2$, liniowa",
              "Liniowa ($180^\\circ$)",
              "$\\mu = 0$ (niepolarna — wektory przeciwne)",
            ],
            [
              "$\\ce{BF3}$, $\\ce{SO3}$ ($\\text{AX}_3$)",
              "$LP = 3$, płaski trójkąt",
              "Płaski trójkąt ($120^\\circ$)",
              "$\\mu = 0$ (niepolarna — pełna symetria)",
            ],
            [
              "$\\ce{SO2}$, $\\ce{O3}$ ($\\text{AX}_2\\text{E}$)",
              "$LP = 3$, płaski trójkąt",
              "Kątowa ($\\approx 117–119^\\circ$)",
              "$\\mu \\gt 0$ (polarna — 1 wolna para)",
            ],
            [
              "$\\ce{CH4}$, $\\ce{CCl4}$, $\\ce{NH4+}$ ($\\text{AX}_4$)",
              "$LP = 4$, tetraedr",
              "Tetraedr ($109{,}5^\\circ$)",
              "$\\mu = 0$ (symetryczna niepolarna; brak dipola dla $\\ce{CH4, CCl4}$)",
            ],
            [
              "$\\ce{NH3}$, $\\ce{NF3}$, $\\ce{H3O+}$ ($\\text{AX}_3\\text{E}$)",
              "$LP = 4$, tetraedr",
              "Piramida trygonalna ($\\approx 107^\\circ$)",
              "$\\mu \\gt 0$ (polarna — wektory nie znoszą się)",
            ],
            [
              "$\\ce{H2O}$, $\\ce{OF2}$ ($\\text{AX}_2\\text{E}_2$)",
              "$LP = 4$, tetraedr",
              "Kątowa ($\\approx 104{,}5^\\circ$)",
              "$\\mu \\gt 0$ (silnie polarna dla $\\ce{H2O}$)",
            ],
            [
              "$\\ce{PCl5}$ ($\\text{AX}_5$) / $\\ce{SF6}$ ($\\text{AX}_6$) / $\\ce{XeF4}$ ($\\text{AX}_4\\text{E}_2$)",
              "$LP = 5$ (bipiramida) / $LP = 6$ (oktaedr)",
              "Bipiramida / Oktaedr / Płaski kwadrat ($90^\\circ$)",
              "$\\mu = 0$ (niepolarne przy identycznych ligandach)",
            ],
          ],
          caption:
            "Pamiętaj: zawsze najpierw sprawdź liczbę wolnych par na atomie centralnym, zanim nazwiesz kształt cząsteczki.",
        },
        methodologyBox: {
          title: "Doświadczenie CKE: Identyfikacja polarności cieczy przez odchylenie strugi w polu elektrostatycznym",
          scenario:
            "Z dwóch biuret wypuszczono cienkie strugi dwóch bezbarwnych cieczy: w układzie 1 wody destylowanej $\\ce{H2O(l)}$, a w układzie 2 tetrachlorometanu $\\ce{CCl4(l)}$. Do obu strug zbliżono na tę samą odległość naelektryzowaną ujemnie pałeczkę ebonitową potartą suknem.",
          researchProblem:
            "Czy cząsteczki wody oraz tetrachlorometanu posiadają trwały wypadkowy moment dipolowy reagujący na niejednorodne pole elektrostatyczne?",
          hypothesis:
            "Struga wody ulega wyraźnemu odchyleniu w stronę naelektryzowanej pałeczki dzięki polarnej budowie cząsteczek H₂O, natomiast struga niepolarnego CCl₄ spływa pionowo.",
          independentVariable:
            "Rodzaj badanej cieczy i polarność jej cząsteczek ($\\ce{H2O}$ polarne vs $\\ce{CCl4}$ niepolarne).",
          dependentVariable:
            "Kierunek i obecność odchylenia strugi cieczy w stronę naelektryzowanej pałeczki.",
          controlSetup:
            "Biureta ze strugą badanej cieczy przed zbliżeniem naelektryzowanej pałeczki (strugi w obu biuretach spadają idealnie pionowo pod działaniem grawitacji).",
          expectedConclusion:
            "Obserwacja: Struga $\\ce{H2O}$ wyraźnie odchyla się ku pałeczce ebonitowej, natomiast struga $\\ce{CCl4}$ pozostaje pionowa. Wniosek: Woda ma budowę kątową ($\\mu \\gt 0$), więc jej trwałe dipole orientują się i przyciągają w niejednorodnym polu elektrycznym, podczas gdy symetryczny tetraedr $\\ce{CCl4}$ ma $\\mu = 0$ i mimo polarnych wiązań $\\ce{C-Cl}$ jest jako całość niepolarny.",
        },
        keyTakeaways: [
          "Wolne pary elektronowe nie wchodzą w opis kształtu cząsteczki (geometria jąder), lecz silniej odpychają pary wiążące i zmniejszają kąty walencyjne.",
          "Natężenie odpychania w teorii VSEPR maleje w szeregu: WPE–WPE > WPE–wiązanie > wiązanie–wiązanie (stąd $109{,}5^\\circ > 107{,}3^\\circ > 104{,}5^\\circ$).",
          "Cząsteczka zawierająca wiązania polarne (np. $\\ce{CCl4}$, $\\ce{BF3}$, $\\ce{CO2}$, $\\ce{SF6}$, $\\ce{XeF4}$) jest niepolarna ($\\mu = 0$), jeśli jej symetryczna budowa znosi wektory dipoli.",
          "Dla $LP = 5$ ($\\ce{PCl5}$) kształt to bipiramida trygonalna, dla $LP = 6$ ($\\ce{SF6}$) — oktaedr, a przy $LP = 6$ z dwiema wolnymi parami ($\\ce{XeF4}$) — płaski kwadrat.",
          "Wykazanie polarności cząsteczki w zadaniu CKE wymaga podania jednocześnie kształtu przestrzennego i braku lub obecności kompensacji wektorów momentów dipolowych.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Cząsteczka CCl₄ jest polarna, ponieważ wiązania C–Cl są silnie spolaryzowane w stronę elektroujemnego chloru.",
            correctAnswer:
              "Cząsteczka $\\ce{CCl4}$ ma kształt <strong>symetrycznego tetraedru regularnego</strong> ($109{,}5^\\circ$), w którym cztery równe wektory momentów dipolowych wiązań $\\ce{C-Cl}$ <strong>znoszą się wzajemnie</strong>, dając wypadkowy moment dipolowy $\\mu = 0$ (cząsteczka niepolarna).",
            examinerReason:
              "Mylenie polarności pojedynczego wiązania z polarnością całej cząsteczki — klucz CKE wymaga odwołania się do symetrii i sumy wektorowej dipoli.",
          },
          {
            wrongAnswer:
              "Kształt cząsteczki wody H₂O jest tetraedryczny, ponieważ atom tlenu ma hybrydyzację sp³.",
            correctAnswer:
              "Atom tlenu w $\\ce{H2O}$ ma hybrydyzację $sp^3$ (tetraedryczne rozmieszczenie 4 domen elektronowych), ale <strong>kształt samej cząsteczki jest kątowy</strong> (ok. $104{,}5^\\circ$), ponieważ dwie domeny zajmują wolne pary elektronowe niewidoczne w szkielecie jąder.",
            examinerReason:
              "Utożsamianie geometrii elektronowej (tetraedr) z geometrią/kształtem cząsteczki (kątowa).",
          },
          {
            wrongAnswer:
              "Cząsteczka SO₂ ma kształt liniowy i jest niepolarna, analogicznie do cząsteczki CO₂.",
            correctAnswer:
              "W $\\ce{CO2}$ węgiel nie ma wolnych par ($LP = 2$, budowa liniowa, $\\mu = 0$), natomiast w $\\ce{SO2}$ na atomie siarki pozostaje <strong>jedna wolna para elektronowa</strong> ($LP = 3$), wymuszająca <strong>kształt kątowy</strong> ($\\approx 119^\\circ$) i polarność ($\\mu \\gt 0$).",
            examinerReason:
              "Sugerowanie się podobnym wzorem sumarycznym ($\\text{XO}_2$) bez sprawdzenia liczby elektronów walencyjnych atomu centralnego.",
          },
          {
            wrongAnswer:
              "Cząsteczka XeF₄ tworzy z czterema atomami fluoru symetryczny tetraedr, tak jak CH₄.",
            correctAnswer:
              "Atom ksenonu ma $8$ elektronów walencyjnych, więc oprócz $4$ wiązań $\\ce{Xe-F}$ posiada jeszcze <strong>dwie wolne pary elektronowe</strong> ($LP = 6$), które układają się po przeciwnych stronach oktaedru, dając cząsteczce kształt <strong>płaskiego kwadratu</strong>.",
            examinerReason:
              "Ignorowanie wolnych par elektronowych atomu centralnego przy identyfikacji kształtu z samego wzoru $\\text{XF}_4$.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m3-l3-tf-1",
            type: "tf",
            statement:
              "Zarówno jon amonowy NH₄⁺, jak i cząsteczka wody H₂O mają dokładnie taką samą liczbę przestrzenną (LP = 4), lecz różnią się kształtem przestrzennym i wielkością kąta między wiązaniami.",
            isTrue: true,
            explanation:
              "Prawda — w obu drobinach atom centralny ma $LP = 4$ ($sp^3$), ale $\\ce{NH4+}$ nie ma wolnych par (kształt tetraedru, kąt $109{,}5^\\circ$), natomiast $\\ce{H2O}$ ma dwie wolne pary ściskające wiązania $\\ce{O-H}$ (kształt kątowy, kąt $104{,}5^\\circ$).",
          },
          {
            id: "chem-m3-l3-tf-2",
            type: "tf",
            statement:
              "Cząsteczka fluorku boru BF₃ ma kształt piramidy trygonalnej, podobnie jak cząsteczka amoniaku NH₃, dlatego obie są polarne.",
            isTrue: false,
            explanation:
              "Fałsz — atom boru w $\\ce{BF3}$ ma tylko 3 elektrony walencyjne i tworzy 3 wiązania bez wolnej pary ($LP = 3$), więc $\\ce{BF3}$ jest płaskim trójkątem równobocznym ($120^\\circ$) o zerowym momencie dipolowym ($\\mu = 0$).",
          },
          {
            id: "chem-m3-l3-mcq-1",
            type: "mcq",
            question:
              "Która para cząsteczek zawiera wyłącznie drobiny o niezerowym wypadkowym momencie dipolowym (μ > 0)?",
            options: [
              "CO₂ i SO₃",
              "SO₂ i NH₃",
              "BF₃ i CCl₄",
              "BeCl₂ i SF₆",
            ],
            correctIndex: 1,
            explanation:
              "Poprawna jest odpowiedź B: $\\ce{SO2}$ ma budowę kątową (1 wolna para na $\\ce{S}$), a $\\ce{NH3}$ ma kształt piramidy trygonalnej (1 wolna para na $\\ce{N}$), więc w obu przypadkach wektory dipoli nie znoszą się ($\\mu > 0$). Pozostałe opcje zawierają symetryczne cząsteczki niepolarne.",
          },
          {
            id: "chem-m3-l3-open-1",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyjaśnij, dlaczego tlenek węgla(IV) CO₂ jest cząsteczką niepolarną, mimo że wiązania węgiel–tlen są silnie spolaryzowane, natomiast woda H₂O o identycznej liczbie atomów (cząsteczka trójatomowa) jest silnie polarna.",
            modelAnswer:
              "Atom węgla w $\\ce{CO2}$ nie ma wolnych par elektronowych ($LP = 2$), dlatego cząsteczka ma <strong>budowę liniową</strong> ($180^\\circ$) i dwa przeciwne wektory dipoli wiązań $\\ce{C=O}$ <strong>znoszą się wzajemnie</strong> ($\\mu = 0$). Atom tlenu w $\\ce{H2O}$ posiada dwie wolne pary elektronowe ($LP = 4$), które wymuszają <strong>kątową geometrię</strong> cząsteczki ($104{,}5^\\circ$); dzięki temu wektory momentów dipolowych nie kompensują się i cząsteczka wykazuje $\\mu \\gt 0$.",
            rubricChecklist: [
              "powiązano liniową budowę $\\ce{CO2}$ ($180^\\circ$, brak wolnych par na C) z wektorowym zniesieniem momentów dipolowych ($\\mu = 0$)",
              "wskazano obecność dwóch wolnych par elektronowych na atomie tlenu w $\\ce{H2O}$",
              "powiązano kątową geometrię $\\ce{H2O}$ z brakiem kompensacji wektorów dipoli ($\\mu > 0$)",
            ],
          },
          {
            id: "chem-m3-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Porównaj i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Uszereguj drobiny CH₄, NH₃ oraz H₂O według malejącej wielkości kąta między wiązaniami i uzasadnij tę kolejność na podstawie teorii VSEPR.",
            modelAnswer:
              "Kolejność malejących kątów: <strong>$\\ce{CH4}$ ($109{,}5^\\circ$) > $\\ce{NH3}$ ($107{,}3^\\circ$) > $\\ce{H2O}$ ($104{,}5^\\circ$)</strong>. Wszystkie trzy drobiny mają $LP = 4$, ale wzrasta w nich liczba <strong>wolnych par elektronowych</strong> na atomie centralnym ($0, 1, 2$). Chmura wolnej pary jest bardziej rozmyta i odpycha pary wiążące silniej niż inne pary wiążące (WPE–WPE > WPE–wiązanie > wiązanie–wiązanie), coraz mocniej ściskając kąt między wiązaniami.",
            rubricChecklist: [
              "podano poprawną kolejność kątów: $\\ce{CH4} > \\ce{NH3} > \\ce{H2O}$",
              "wskazano rosnącą liczbę wolnych par elektronowych ($0, 1, 2$) przy $LP = 4$",
              "wykazano silniejsze odpychanie przez wolne pary niż przez pary wiążące (WPE–BP > BP–BP)",
            ],
          },
          {
            id: "chem-m3-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Określ",
            pointsLabel: "0–2 pkt",
            prompt:
              "Dla cząsteczek SF₆ oraz XeF₄ podaj liczbę przestrzenną atomu centralnego, nazwę kształtu cząsteczki oraz rozstrzygnij, czy cząsteczki te mają niezerowy wypadkowy moment dipolowy.",
            modelAnswer:
              "Obie cząsteczki mają liczbę przestrzenną <strong>$LP = 6$</strong> (geometria elektronowa oktaedru). $\\ce{SF6}$ nie ma wolnych par na siarce, ma kształt <strong>oktaedru</strong> i jest <strong>niepolarna ($\\mu = 0$)</strong>. $\\ce{XeF4}$ ma dwie wolne pary leżące naprzeciw siebie, ma kształt <strong>płaskiego kwadratu</strong> i również jest <strong>niepolarna ($\\mu = 0$)</strong>, ponieważ wektory dipoli czterech wiązań $\\ce{Xe-F}$ znoszą się symetrycznie.",
            rubricChecklist: [
              "poprawnie wyznaczono $LP = 6$ dla obu cząsteczek",
              "poprawnie nazwano kształty: oktaedr dla $\\ce{SF6}$ i płaski kwadrat dla $\\ce{XeF4}$",
              "poprawnie oceniono obie cząsteczki jako niepolarne ($\\mu = 0$) z powodu symetrycznego zniesienia wektorów",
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
        estimatedMinutes: 19,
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
          "Hierarchia oddziaływań międzycząsteczkowych, anomalie temperatur wrzenia i gęstości lodu dla H₂O, HF i NH₃, zasada podobieństwa w rozpuszczalności, wpływ masy molowej i rozgałęzienia na siły Londona oraz rozpoznawanie czterech typów sieci krystalicznych.",
        coreExplanation: [
          "<strong>Wiązanie wodorowe</strong> to silne, kierunkowe oddziaływanie międzycząsteczkowe (ok. $10–40\\text{ kJ/mol}$) powstające wyłącznie wtedy, gdy atom wodoru połączony kowalencyjnie z małym, silnie elektroujemnym atomem <strong>$\\ce{F, O}$ lub $\\ce{N}$</strong> oddziałuje z wolną parą elektronową sąsiedniego atomu <strong>$\\ce{F, O}$ lub $\\ce{N}$</strong>. Tłumaczy ono gwałtowną anomalię temperatur wrzenia w grupach 15–17: $\\ce{H2O}$ ($100\\,^\\circ\\text{C}$), $\\ce{HF}$ ($19{,}5\\,^\\circ\\text{C}$) i $\\ce{NH3}$ ($-33\\,^\\circ\\text{C}$) wrą znacznie wyżej od cięższych wodorków kolejnych okresów ($\\ce{H2S}$ wrze w $-60\\,^\\circ\\text{C}$). Wyjaśnia też <strong>anomalię gęstości wody i lodu</strong>: każda cząsteczka $\\ce{H2O}$ tworzy w lodzie $4$ kierunkowe wiązania wodorowe (2 jako donor $\\ce{H}$ i 2 jako akceptor przez wolne pary $\\ce{O}$), tworząc ażurową, otwartą sieć tetraedryczną o większej objętości (mniejszej gęstości $0{,}92\\text{ g/cm}^3$) niż woda ciekła osiągająca maksimum gęstości w $4\\,^\\circ\\text{C}$. Ponadto w związkach organicznych wiązania wodorowe <strong>międzycząsteczkowe</strong> (alkohole, kwasy karboksylowe, izomery <em>para</em>) podnoszą $T_{\\text{wrz}}$, natomiast <strong>wewnątrzcząsteczkowe</strong> (izomery <em>orto</em>, np. kwas salicylowy) osłabiają asocjację między cząsteczkami, obniżając temperaturę topnienia i zwiększając lotność. $$[Anomalia temperatur wrzenia wodorków 16. grupy | wiązania wodorowe vs siły van der Waalsa]T_{\\text{wrz}}:\\; \\ce{H2O}\\;(100\\,^\\circ\\text{C}) \\gg \\ce{H2S}\\;(-60\\,^\\circ\\text{C}) \\lt \\ce{H2Se}\\;(-41\\,^\\circ\\text{C}) \\lt \\ce{H2Te}\\;(-2\\,^\\circ\\text{C})$$",
          "Pomiędzy cząsteczkami niezdolnymi do tworzenia wiązań wodorowych działają słabsze <strong>siły van der Waalsa</strong>: oddziaływania <strong>dipol–dipol</strong> (pomiędzy trwałymi dipolami cząsteczek polarnych, np. $\\ce{HCl, CH3Cl}$, eter dimetylowy, aceton) oraz uniwersalne <strong>siły dyspersyjne Londona</strong> wywołane chwilowymi fluktuacjami chmury elektronowej (jedyne siły między cząsteczkami niepolarnymi i gazami szlachetnymi: $\\ce{CH4, CO2, I2, Ar}$). Siły Londona rosną wraz z <strong>masą molową / liczbą elektronów</strong> (stąd w temperaturze pokojowej $\\ce{F2, Cl2}$ to gazy, $\\ce{Br2}$ to ciecz, a $\\ce{I2}$ to ciało stałe) oraz z wielkością powierzchni styku: liniowy <em>n</em>-pentan wrze w $36\\,^\\circ\\text{C}$, a rozgałęziony, kulisty neopentan (2,2-dimetylopropan) o tej samej masie molowej wrze już w $9{,}5\\,^\\circ\\text{C}$. $$[Wzrost sił dyspersyjnych z masą molową i powierzchnią styku | fluorowce i izomery]\\ce{F2}\\;(T_{\\text{wrz}} = -188\\,^\\circ\\text{C}) \\lt \\ce{Cl2}\\;(-34\\,^\\circ\\text{C}) \\lt \\ce{Br2}\\;(59\\,^\\circ\\text{C}) \\lt \\ce{I2}\\;(184\\,^\\circ\\text{C})$$",
          "Oddziaływania międzycząsteczkowe rządzą również regułą rozpuszczalności <strong>„podobne rozpuszcza się w podobnym”</strong>. Rozpuszczalnik polarny i zdolny do wiązań wodorowych (woda) rozpuszcza substancje jonowe (hydratacja jonów) oraz cząsteczki polarne tworzące z wodą wiązania wodorowe (metanol, etanol, glukoza, niższe kwasy karboksylowe, ketony). Wraz ze wydłużaniem niepolarnego łańcucha węglowodorowego (np. od metanolu do heksan-1-olu) rośnie udział oddziaływań hydrofobowych i rozpuszczalność w wodzie gwałtownie spada. Z kolei w rozpuszczalnikach niepolarnych ($\\ce{C6H14, CCl4}$) najlepiej rozpuszczają się substancje niepolarne ($\\ce{I2, S8}$, tłuszcze, alkany), ponieważ energia potrzebna do rozbicia słabych sił Londona łatwo rekompensuje się powstawaniem nowych sił dyspersyjnych między substancją a rozpuszczalnikiem. $$[Zasada podobieństwa w rozpuszczalności | wiązania wodorowe vs hydrofobowe]\\ce{CH3OH, C2H5OH}\\;(\\text{mieszają się z }\\ce{H2O}\\text{ bez ograniczeń}) \\qquad \\text{vs} \\qquad \\ce{I2, S8}\\;(\\text{rozpuszczalne w }\\ce{CCl4, C6H14})$$",
          "Właściwości ciał stałych na maturze CKE przyporządkowujemy do jednego z <strong>czterech typów sieci krystalicznych</strong>. <strong>Kryształy kowalencyjne (atomowe)</strong> — diament ($sp^3$), kwarc $\\ce{SiO2}$, węglik krzemu $\\ce{SiC}$ — tworzą trójwymiarową sieć silnych wiązań kowalencyjnych: są skrajnie twarde, nierozpuszczalne w wodzie i topią się powyżej $1700–3500\\,^\\circ\\text{C}$ (wyjątek: warstwowy grafit $sp^2$, miękki i przewodzący prąd równolegle do warstw dzięki zdelokalizowanym elektronom $\\pi$). <strong>Kryształy jonowe</strong> ($\\ce{NaCl, CaF2}$) są wysokotopliwe, twarde i kruche; <strong>kryształy metaliczne</strong> są kowalne i przewodzą prąd w stanie stałym; natomiast <strong>kryształy cząsteczkowe (molekularne)</strong> — $\\ce{I2, S8, P4}$, suchy lód $\\ce{CO2(s)}$, lód $\\ce{H2O(s)}$, sacharoza — mają w węzłach całe cząsteczki utrzymywane jedynie słabymi siłami międzycząsteczkowymi, dlatego są miękkie, niskotopliwe lub sublimują, a podczas ich topnienia i wrzenia <strong>nigdy nie pękają wiązania kowalencyjne wewnątrz cząsteczek</strong>! $$[Porównanie temperatur topnienia czterech typów sieci krystalicznych | wiązania w węzłach]\\ce{SiO2}\\;(\\text{kowalencyjna},\\;1710\\,^\\circ\\text{C}) \\gt \\ce{Cu}\\;(\\text{metaliczna},\\;1085\\,^\\circ\\text{C}) \\gt \\ce{NaCl}\\;(\\text{jonowa},\\;801\\,^\\circ\\text{C}) \\gt \\ce{I2}\\;(\\text{cząsteczkowa},\\;114\\,^\\circ\\text{C})$$",
        ],
        workedExamples: [
          {
            title: "Uszeregowanie temperatur wrzenia związków o zbliżonej masie molowej",
            taskPrompt:
              "Uszereguj w kolejności rosnącej temperatury wrzenia następujące związki organiczne o zbliżonej masie molowej ($44–46\\text{ g/mol}$): etan ($\\ce{C2H6}$), propan ($\\ce{C3H8}$), eter dimetylowy ($\\ce{CH3OCH3}$) oraz etanol ($\\ce{C2H5OH}$), a następnie uzasadnij kolejność.",
            givenAndEquation:
              "Masy molowe: $M(\\ce{C2H6}) = 30$, $M(\\ce{C3H8}) = 44$, $M(\\ce{CH3OCH3}) = 46$, $M(\\ce{C2H5OH}) = 46\\text{ g/mol}$.",
            steps: [
              "Etan i propan są węglowodorami niepolarnymi, więc między ich cząsteczkami działają wyłącznie siły dyspersyjne Londona; większą masę molową i dłuższą cząsteczkę ma propan, więc wrze wyżej niż etan ($-89\\,^\\circ\\text{C} \\lt -42\\,^\\circ\\text{C}$).",
              "Eter dimetylowy $\\ce{CH3OCH3}$ ma grupę $\\ce{-O-}$ bez atomu wodoru przy tlenie, nie tworzy więc wiązań wodorowych między własnymi cząsteczkami, ale jest polarnym dipolem (siły dipol–dipol + Londona), przez co wrze wyżej od niepolarnego propanu ($-24\\,^\\circ\\text{C}$).",
              "Etanol $\\ce{C2H5OH}$ zawiera grupę hydroksylową $\\ce{-OH}$, więc jego cząsteczki asocjują przez silne międzycząsteczkowe wiązania wodorowe, wymagające najwięcej energii do odparowania ($+78\\,^\\circ\\text{C}$).",
            ],
            finalAnswer:
              "Kolejność rosnących temperatur wrzenia: <strong>$\\ce{C2H6} \\lt \\ce{C3H8} \\lt \\ce{CH3OCH3} \\lt \\ce{C2H5OH}$</strong>. Decydują kolejno: wzrost masy molowej (siły Londona), obecność trwałego dipola (dipol–dipol) oraz zdolność do tworzenia <strong>wiązań wodorowych</strong>.",
          },
          {
            title: "Identyfikacja typów kryształów z danych eksperymentalnych",
            taskPrompt:
              "Przyporządkuj substancje A, B, C i D do typów sieci krystalicznych: A topi się w $114\\,^\\circ\\text{C}$ i sublimuje (nie przewodzi prądu); B topi się w $1710\\,^\\circ\\text{C}$, nie rozpuszcza się w wodzie i nie przewodzi prądu w stanie stałym ani stopionym; C topi się w $801\\,^\\circ\\text{C}$, jest kruche i przewodzi po stopieniu; D topi się w $1538\\,^\\circ\\text{C}$ i przewodzi prąd już w stanie stałym.",
            givenAndEquation:
              "Cztery sieci CKE: cząsteczkowa, kowalencyjna (atomowa), jonowa, metaliczna.",
            steps: [
              "Substancja A ma bardzo niską $T_{\\text{top}}$, sublimuje i jest izolatorem — w węzłach sieci leżą całe cząsteczki utrzymywane słabymi siłami van der Waalsa (np. $\\ce{I2}$), więc to kryształ cząsteczkowy.",
              "Substancja B ma ekstremalnie wysoką $T_{\\text{top}}$ i nie przewodzi prądu nawet po stopieniu — brak jonów i swobodnych elektronów, węzły tworzą atomy połączone wiązaniami kowalencyjnymi (np. $\\ce{SiO2}$), czyli kryształ kowalencyjny.",
              "Substancja C przewodzi prąd dopiero po stopieniu i jest krucha — jest to kryształ jonowy (np. $\\ce{NaCl}$), a substancja D przewodząca prąd już w stanie stałym to kryształ metaliczny (np. $\\ce{Fe}$).",
            ],
            finalAnswer:
              "A — <strong>kryształ cząsteczkowy</strong>; B — <strong>kryształ kowalencyjny (atomowy)</strong>; C — <strong>kryształ jonowy</strong>; D — <strong>kryształ metaliczny</strong>.",
          },
        ],
        comparisonMatrix: {
          title: "Porównanie czterech typów sieci krystalicznych (pewniak CKE)",
          headers: [
            "Typ sieci krystalicznej",
            "Elementy w węzłach i siły wiążące",
            "Własności mechaniczne i T. topnienia",
            "Przewodnictwo i przykłady CKE",
          ],
          rows: [
            [
              "Kowalencyjna (atomowa)",
              "Atomy połączone kierunkowymi wiązaniami kowalencyjnymi w gigantyczną sieć",
              "Bardzo wysoka $T_{\\text{top}}$ ($\\gt 1700\\,^\\circ\\text{C}$), skrajnie twarde, nierozpuszczalne",
              "Izolatory (wyjątek: warstwowy grafit $sp^2$); diament, $\\ce{SiO2, SiC}$",
            ],
            [
              "Jonowa",
              "Naprzemienne kationy i aniony utrzymywane wiązaniami jonowymi",
              "Wysoka $T_{\\text{top}}$ ($600–2800\\,^\\circ\\text{C}$), twarde i kruche",
              "Izolator stały, przewodzi po stopieniu i w $\\ce{H2O}$; $\\ce{NaCl, KNO3, CaF2}$",
            ],
            [
              "Metaliczna",
              "Kationy metalu zanurzone w zdelokalizowanym gazie elektronowym",
              "Zróżnicowana $T_{\\text{top}}$, kowalne, ciągliwe, połysk",
              "Przewodzi prąd i ciepło w stanie stałym i stopionym; $\\ce{Cu, Fe, Al}$",
            ],
            [
              "Cząsteczkowa (molekularna)",
              "Cząsteczki utrzymywane słabymi siłami van der Waalsa lub wiązaniami wodorowymi",
              "Niska $T_{\\text{top}}$ ($\\lt 300\\,^\\circ\\text{C}$), miękkie, często sublimują",
              "Nie przewodzą prądu (ani stałe, ani stopione); $\\ce{I2, S8, CO2(s), H2O(s)}$",
            ],
          ],
          caption:
            "Podczas topnienia i wrzenia kryształów cząsteczkowych pokonywane są wyłącznie oddziaływania międzycząsteczkowe, a nie wiązania kowalencyjne.",
        },
        methodologyBox: {
          title: "Doświadczenie CKE: Weryfikacja reguły „podobne rozpuszcza się w podobnym” na przykładzie jodu",
          scenario:
            "Do dwóch probówek wsypano po jednym małym kryształku stałego jodu $\\ce{I2(s)}$. Do probówki 1 dodano $3\\text{ cm}^3$ wody destylowanej, a do probówki 2 dodano $3\\text{ cm}^3$ niepolarnego heksanu $\\ce{C6H14(l)}$, po czym zawartość obu probówek intensywnie wymieszano.",
          researchProblem:
            "W jakim typie rozpuszczalnika — polarnym protowym czy niepolarnym — kryształ cząsteczkowy niepolarnego jodu rozpuszcza się znacznie lepiej?",
          hypothesis:
            "Niepolarny jod rozpuszcza się zdecydowanie lepiej w niepolarnym heksanie niż w polarnej wodzie, zgodnie z zasadą podobieństwa oddziaływań międzycząsteczkowych.",
          independentVariable:
            "Rodzaj i polarność użytego rozpuszczalnika (polarna woda tworząca wiązania wodorowe vs niepolarny heksan).",
          dependentVariable:
            "Stopień rozpuszczenia kryształu jodu oraz intensywność zabarwienia roztworu.",
          controlSetup:
            "Probówka z wodą destylowaną i kryształkiem jodu porównywana z probówką zawierającą heksan (lub układ dwufazowy $\\ce{H2O + C6H14}$ z jodem, w którym jod gromadzi się w górnej warstwie heksanowej).",
          expectedConclusion:
            "Obserwacja: W probówce 1 (woda) kryształ jodu niemal nie rozpuszcza się, a roztwór przyjmuje jedynie bardzo bladożółte zabarwienie; w probówce 2 (heksan) jod rozpuszcza się całkowicie, barwiąc roztwór na intensywnie fioletowo. Wniosek: Niepolarne cząsteczki $\\ce{I2}$ oddziałują z cząsteczkami heksanu siłami dyspersyjnymi Londona, łatwo wnikając między nie, natomiast silna sieć wiązań wodorowych wody nie ulega rozerwaniu przez niepolarne cząsteczki jodu.",
        },
        keyTakeaways: [
          "Wiązania wodorowe tworzą wyłącznie cząsteczki mające atom $\\ce{H}$ przy $\\ce{F, O}$ lub $\\ce{N}$; powodują one anomalię wysokiego $T_{\\text{wrz}}$ dla $\\ce{H2O, HF, NH3}$ oraz mniejszą gęstość lodu od wody.",
          "Wśród związków niepolarnych o temperaturze wrzenia decydują siły dyspersyjne Londona, rosnące wraz z masą molową i malejące wraz z rozgałęzieniem łańcucha węglowego.",
          "Wewnątrzcząsteczkowe wiązanie wodorowe (izomery <em>orto</em>) blokuje tworzenie mostków między cząsteczkami, obniżając $T_{\\text{top}}$ względem izomerów <em>para</em>.",
          "Kryształy kowalencyjne ($\\ce{SiO2}$, diament) mają w węzłach atomy połączone wiązaniami kowalencyjnymi, a kryształy cząsteczkowe ($\\ce{CO2, I2, S8}$) — całe cząsteczki utrzymywane siłami van der Waalsa.",
          "Zasada „podobne rozpuszcza się w podobnym” wynika z bilansu energetycznego zrywania i tworzenia oddziaływań międzycząsteczkowych.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Podczas wrzenia wody pękają silne wiązania kowalencyjne O–H wewnątrz cząsteczek H₂O, co uwalnia parę wodną.",
            correctAnswer:
              "Podczas wrzenia wody pękają wyłącznie <strong>międzycząsteczkowe wiązania wodorowe</strong> oraz słabe siły van der Waalsa pomiędzy cząsteczkami $\\ce{H2O}$; kowalencyjne wiązania $\\ce{O-H}$ wewnątrz cząsteczek pozostają nienaruszone.",
            examinerReason:
              "Mylenie przemian fizycznych (pokonywanie oddziaływań międzycząsteczkowych podczas zmiany stanu skupienia) z reakcją chemiczną (rozrywaniem wiązań wewnątrzcząsteczkowych).",
          },
          {
            wrongAnswer:
              "Siarkowodór H₂S tworzy wiązania wodorowe podobnie jak H₂O, tylko nieco słabsze, dlatego ma niższą temperaturę wrzenia.",
            correctAnswer:
              "Atom siarki ma zbyt duży promień atomowy i zbyt niską elektroujemność ($2{,}58$, równą niemal węglowi), aby tworzyć wiązania wodorowe; między cząsteczkami $\\ce{H2S}$ dominują <strong>słabe oddziaływania van der Waalsa</strong>.",
            examinerReason:
              "Klucz CKE ściśle ogranicza występowanie wiązań wodorowych do atomów $\\ce{F, O}$ i $\\ce{N}$.",
          },
          {
            wrongAnswer:
              "Zarówno suchy lód CO₂(s), jak i krzemionka SiO₂(s) tworzą kryształy kowalencyjne o bardzo wysokiej temperaturze topnienia, ponieważ oba są tlenkami niemetali grupy 14.",
            correctAnswer:
              "Krzemionka $\\ce{SiO2}$ tworzy trójwymiarowy <strong>kryształ kowalencyjny (atomowy)</strong> ($T_{\\text{top}} \\approx 1710\\,^\\circ\\text{C}$), natomiast suchy lód $\\ce{CO2}$ jest <strong>kryształem cząsteczkowym</strong> złożonym z pojedynczych niepolarnych drobin utrzymywanych siłami Londona (sublimuje w $-78{,}5\\,^\\circ\\text{C}$).",
            examinerReason:
              "Pominięcie faktu, że węgiel tworzy trwałe wiązania podwójne $\\ce{C=O}$ (cząsteczki $\\ce{CO2}$), podczas gdy większy krzem tworzy przestrzenną sieć pojedynczych wiązań $\\ce{Si-O-Si}$.",
          },
          {
            wrongAnswer:
              "Eter dimetylowy CH₃OCH₃ jest rozpuszczalny w wodzie, ponieważ tworzy wiązania wodorowe pomiędzy swoimi cząsteczkami w czystej cieczy.",
            correctAnswer:
              "Eter dimetylowy nie ma atomu wodoru połączonego z tlenem, więc <strong>nie tworzy wiązań wodorowych z samym sobą</strong> (stąd niskie $T_{\\text{wrz}} = -24\\,^\\circ\\text{C}$), lecz jako akceptor (wolne pary na $\\ce{O}$) może tworzyć <strong>wiązania wodorowe z cząsteczkami wody</strong>.",
            examinerReason:
              "Rozróżnienie między zdolnością cząsteczki do pełnienia funkcji donora wodoru a funkcją samego akceptora pary elektronowej w obecności wody.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m3-l4-tf-1",
            type: "tf",
            statement:
              "Podczas sublimacji suchego lodu (stałego CO₂) pokonywane są słabe oddziaływania międzycząsteczkowe van der Waalsa, natomiast wiązania podwójne C=O wewnątrz cząsteczek nie ulegają rozerwaniu.",
            isTrue: true,
            explanation:
              "Prawda — suchy lód jest kryształem cząsteczkowym (molekularnym), w którym niepolarne cząsteczki $\\ce{CO2}$ utrzymują w sieci jedynie siły dyspersyjne Londona.",
          },
          {
            id: "chem-m3-l4-tf-2",
            type: "tf",
            statement:
              "Gęstość lodu jest mniejsza od gęstości wody ciekłej w temperaturze 0 °C, ponieważ w strukturze krystalicznej lodu cząsteczki H₂O tworzą uporządkowaną, otwartą sieć tetraedryczną połączoną wiązaniami wodorowymi.",
            isTrue: true,
            explanation:
              "Prawda — otwarta przestrzenna sieć wiązań wodorowych w lodzie (4 wiązania na każdą cząsteczkę) zawiera wolne przestrzenie i zajmuje większą objętość przy tej samej masie niż woda ciekła.",
          },
          {
            id: "chem-m3-l4-mcq-1",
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
            id: "chem-m3-l4-open-1",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Temperatura wrzenia n-butanu wynosi −0,5 °C, a jego izomeru 2-metylopropanu (izobutanu) wynosi −11,7 °C, mimo że oba węglowodory mają ten sam wzór sumaryczny C₄H₁₀ i identyczną masę molową. Wyjaśnij przyczynę tej różnicy.",
            modelAnswer:
              "Oba związki są niepolarne i oddziałują wyłącznie <strong>siłami dyspersyjnymi Londona</strong>. Nierozgałęziona cząsteczka <em>n</em>-butanu ma bardziej wydłużony kształt i <strong>większą powierzchnię styku</strong> z sąsiednimi cząsteczkami niż bardziej kulista, rozgałęziona cząsteczka 2-metylopropanu. Silniejsze oddziaływania międzycząsteczkowe w ciekłym <em>n</em>-butanie wymagają większej ilości energii do odparowania, co skutkuje wyższą temperaturą wrzenia.",
            rubricChecklist: [
              "zidentyfikowano typ oddziaływań jako siły dyspersyjne (Londona / van der Waalsa)",
              "wskazano mniejszą powierzchnię styku rozgałęzionej (bardziej kulistej) cząsteczki 2-metylopropanu względem liniowego n-butanu",
              "powiązano silniejsze oddziaływania międzycząsteczkowe w n-butanie z większą energią potrzebną do przejścia w stan gazowy (wyższą $T_{\\text{wrz}}$)",
            ],
          },
          {
            id: "chem-m3-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Metanol CH₃OH miesza się z wodą w każdym stosunku, natomiast heksan-1-ol C₆H₁₃OH rozpuszcza się w wodzie bardzo słabo. Wyjaśnij tę różnicę, odwołując się do budowy cząsteczek obu alkoholi i oddziaływań z wodą.",
            modelAnswer:
              "Obie cząsteczki mają hydrofilową grupę $\\ce{-OH}$ zdolną do tworzenia <strong>wiązań wodorowych</strong> z cząsteczkami wody. W metanolu krótka grupa metylowa nie zakłóca sieci wiązań wodorowych wody, więc dominują oddziaływania grupy $\\ce{-OH}$. W heksan-1-olu dominuje długi, niepolarny <strong>łańcuch hydrofobowy</strong> ($\\ce{C6H13-}$), którego wniknięcie między cząsteczki wody wymagałoby rozerwania zbyt wielu korzystnych energetycznie wiązań wodorowych w wodzie.",
            rubricChecklist: [
              "wskazano obecność grupy hydrofilowej $\\ce{-OH}$ tworzącej wiązania wodorowe z wodą",
              "wskazano wzrost długości niepolarnego (hydrofobowego) łańcucha węglowodorowego w heksan-1-olu",
              "wyjaśniono spadek rozpuszczalności przewagą oddziaływań hydrofobowych i brakiem kompensacji energetycznej rozrywanych wiązań wodorowych wody",
            ],
          },
          {
            id: "chem-m3-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Porównaj i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Kwas 2-hydroksybenzoesowy (salicylowy, izomer orto) ma temperaturę topnienia 159 °C, natomiast kwas 4-hydroksybenzoesowy (izomer para) topi się dopiero w 215 °C. Wyjaśnij przyczynę tej różnicy.",
            modelAnswer:
              "W izomerze <em>orto</em> grupy $\\ce{-OH}$ i $\\ce{-COOH}$ leżą blisko siebie, co umożliwia utworzenie <strong>wewnątrzcząsteczkowego wiązania wodorowego</strong> zamykającego pierścień i ograniczającego asocjację z sąsiednimi cząsteczkami. W izomerze <em>para</em> grupy te są oddalone, dlatego cząsteczki łączą się silnymi <strong>międzycząsteczkowymi wiązaniami wodorowymi</strong> w trwałą sieć krystaliczną wymagającą wyższej temperatury topnienia.",
            rubricChecklist: [
              "wskazano powstawanie wewnątrzcząsteczkowego wiązania wodorowego w izomerze orto (kwasie salicylowym)",
              "wskazano tworzenie silnych międzycząsteczkowych wiązań wodorowych między cząsteczkami izomeru para",
              "powiązano słabsze oddziaływania międzycząsteczkowe izomeru orto z jego niższą temperaturą topnienia",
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
        estimatedMinutes: 20,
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
          "Odczytywanie wykresów postępu reakcji, ścisła relacja między ΔH°, energią aktywacji reakcji wprost i odwrotnej, skalowanie równań termochemicznych ze stanami skupienia, działanie katalizatora oraz obliczenia kalorymetryczne.",
        coreExplanation: [
          "W przemianach prowadzonych pod stałym ciśnieniem ($p = \\text{const}$) wymienione z otoczeniem ciepło równe jest zmianie funkcji stanu zwanej <strong>entalpią układu</strong>: $\\Delta H = H_{\\text{produktów}} - H_{\\text{substratów}}$ (w warunkach standardowych $298\\text{ K}$ i $1000/1013\\text{ hPa}$ oznaczanej jako $\\Delta H^\\circ$). W reakcji <strong>egzotermicznej ($\\Delta H \\lt 0$)</strong> produkty mają niższą entalpię niż substraty, układ oddaje ciepło do otoczenia i temperatura roztworu/naczynia rośnie. W reakcji <strong>endotermicznej ($\\Delta H \\gt 0$)</strong> entalpia produktów leży wyżej na wykresie energetycznym, układ pobiera ciepło z otoczenia i ulega ono ochłodzeniu. W każdym równaniu termochemicznym CKE należy bezwzględnie zapisywać <strong>stany skupienia reagentów</strong> ($\\text{s, l, g, aq}$), ponieważ przemiana fazowa (np. kondensacja pary wodnej do cieczy) zmienia efekt cieplny reakcji. $$[Definicja entalpii reakcji i związek z energiami aktywacji | reakcja wprost vs odwrotna]\\Delta H^\\circ = H^\\circ_{\\text{produktów}} - H^\\circ_{\\text{substratów}} = E_{a,\\text{przód}} - E_{a,\\text{tył}}$$",
          "Na profilu energetycznym (wykresie zależności energii/entalpii od postępu reakcji) <strong>energia aktywacji reakcji wprost ($E_{a,\\text{przód}}$)</strong> to zawsze dodatnia ($E_a \\gt 0$) różnica między szczytem bariery (stanem przejściowym, czyli kompleksem aktywnym) a poziomem substratów. Natomiast <strong>energia aktywacji reakcji odwrotnej ($E_{a,\\text{tył}}$)</strong> to odległość od poziomu produktów do tego samego stanu przejściowego. Z geometrii wykresu wynika kluczowa tożsamość: $E_{a,\\text{tył}} = E_{a,\\text{przód}} - \\Delta H$. Dla reakcji egzotermicznej ($\\Delta H \\lt 0$) próg $E_{a,\\text{tył}}$ jest zawsze większy od $E_{a,\\text{przód}}$ (np. dla $\\Delta H = -85\\text{ kJ/mol}$ i $E_{a,\\text{przód}} = 40\\text{ kJ/mol}$ otrzymujemy $E_{a,\\text{tył}} = 40 - (-85) = 125\\text{ kJ/mol}$). <strong>Katalizator</strong> obniża energię stanu przejściowego, zmniejszając o identyczną wartość zarówno $E_{a,\\text{przód}}$, jak i $E_{a,\\text{tył}}$, lecz <strong>nie zmienia poziomów energetycznych substratów ani produktów, więc $\\Delta H$ pozostaje stałe</strong>. $$[Obliczanie Ea odwrotnej i brak wpływu katalizatora na ΔH | Ea jest zawsze dodatnie]E_{a,\\text{tył}} = E_{a,\\text{przód}} - \\Delta H, \\qquad E_{a,\\text{kat}} \\lt E_a, \\qquad \\Delta H_{\\text{kat}} = \\Delta H$$",
          "<strong>Skalowanie równań termochemicznych</strong> opiera się na ekstensywności entalpii: podany przy równaniu efekt $\\Delta H$ odnosi się dokładnie do liczb moli wskazanych przez współczynniki stechiometryczne. Pomnożenie całego równania przez współczynnik $k$ mnoży $\\Delta H$ przez $k$, natomiast zapisanie reakcji w przeciwną stronę zmienia znak $\\Delta H$ na przeciwny ($\\Delta H_{\\text{odwr}} = -\\Delta H_{\\text{wprost}}$). Przykładowo dla $\\ce{2 H2(g) + O2(g) -> 2 H2O(l)}$, $\\Delta H^\\circ = -571{,}6\\text{ kJ}$, spalenie $1\\text{ mol}$ wodoru wydzieli $285{,}8\\text{ kJ}$, a elektrolityczny rozkład $2\\text{ moli}$ ciekłej wody pochłonie dokładnie $+571{,}6\\text{ kJ}$. $$[Skalowanie i odwracanie równań termochemicznych | proporcjonalność do moli]\\ce{N2(g) + 3 H2(g) -> 2 NH3(g)}\\;(\\Delta H = -92\\text{ kJ}) \\Rightarrow 1\\text{ mol }\\ce{NH3}:\\;-46\\text{ kJ}; \\qquad \\text{rozkład }2\\text{ mol }\\ce{NH3}:\\;+92\\text{ kJ}$$",
          "W zadaniach doświadczalnych z <strong>kalorymetru</strong> wyznaczamy ciepło reakcji lub rozpuszczania z pomiaru zmiany temperatury $\\Delta T = T_{\\text{końc}} - T_{\\text{pocz}}$ ze wzoru $Q = m_{\\text{całk}} \\cdot c_w \\cdot \\Delta T$. Pamiętaj o zsumowaniu mas obu mieszanych roztworów lub masy soli i wody! Jeśli zmieszano $50\\text{ cm}^3$ kwasu i $50\\text{ cm}^3$ zasady o gęstości $d \\approx 1{,}00\\text{ g/cm}^3$, masa całkowita wynosi $m_{\\text{całk}} = 100\\text{ g}$. Gdy temperatura rośnie ($\\Delta T \\gt 0$), proces wydzielił ciepło do roztworu i entalpia molowa jest <strong>ujemna</strong> ($\\Delta H_{\\text{mol}} = -Q / n_{\\text{limitującego}}$); gdy temperatura spada ($\\Delta T \\lt 0$), proces jest endotermiczny ($\\Delta H_{\\text{mol}} \\gt 0$). $$[Bilans kalorymetryczny w roztworze wodnym | ΔT ＞ 0 daje ΔH ＜ 0]Q = m_{\\text{roztworu}} \\cdot c_w \\cdot \\Delta T, \\qquad \\Delta H_{\\text{mol}} = \\frac{-Q}{n_{\\text{przereagowanego}}}$$",
        ],
        workedExamples: [
          {
            title: "Kalorymetryczne wyznaczanie molowej entalpii zobojętniania",
            taskPrompt:
              "W kalorymetrze zmieszano $50{,}0\\text{ cm}^3$ roztworu $\\ce{HCl}$ o stężeniu $1{,}00\\text{ mol/dm}^3$ z $50{,}0\\text{ cm}^3$ roztworu $\\ce{NaOH}$ o stężeniu $1{,}00\\text{ mol/dm}^3$. Temperatura wzrosła z $21{,}0\\,^\\circ\\text{C}$ do $27{,}8\\,^\\circ\\text{C}$. Przyjmij gęstość powstałego roztworu $d = 1{,}00\\text{ g/cm}^3$ i ciepło właściwe $c_w = 4{,}19\\text{ J}/(\\text{g}\\cdot\\text{K})$. Oblicz molową entalpię zobojętniania $\\Delta H_{\\text{zoboj}}$.",
            givenAndEquation:
              "$\\ce{H+(aq) + OH-(aq) -> H2O(l)}$; $V_{\\text{całk}} = 100{,}0\\text{ cm}^3$; $\\Delta T = 27{,}8 - 21{,}0 = +6{,}8\\text{ K}$.",
            steps: [
              "Oblicz masę całego roztworu po zmieszaniu: $m_{\\text{całk}} = 100{,}0\\text{ cm}^3 \\cdot 1{,}00\\text{ g/cm}^3 = 100{,}0\\text{ g}$.",
              "Oblicz ciepło pobrane przez roztwór: $Q = m_{\\text{całk}} \\cdot c_w \\cdot \\Delta T = 100{,}0 \\cdot 4{,}19 \\cdot 6{,}8 = 2849{,}2\\text{ J} \\approx 2{,}849\\text{ kJ}$.",
              "Oblicz liczbę moli powstałej wody (oba substraty są w ilościach stechiometrycznych): $n(\\ce{H2O}) = 0{,}0500\\text{ dm}^3 \\cdot 1{,}00\\text{ mol/dm}^3 = 0{,}0500\\text{ mol}$.",
              "Uwzględnij znak procesu: temperatura roztworu wzrosła ($\\Delta T \\gt 0$), więc reakcja jest egzotermiczna ($\\Delta H \\lt 0$): $\\Delta H_{\\text{zoboj}} = -\\frac{2{,}8492\\text{ kJ}}{0{,}0500\\text{ mol}} = -56{,}98\\text{ kJ/mol} \\approx -57{,}0\\text{ kJ/mol}$.",
            ],
            finalAnswer:
              "Molowa entalpia zobojętniania wynosi <strong>$\\Delta H_{\\text{zoboj}} = -57{,}0\\text{ kJ/mol}$</strong> (proces egzotermiczny).",
          },
          {
            title: "Analiza profilu energetycznego z katalizatorem i skalowanie ΔH",
            taskPrompt:
              "Dla reakcji $\\ce{2 A(g) + B(g) -> 2 C(g)}$ energia aktywacji reakcji wprost bez katalizatora wynosi $E_{a,\\text{przód}} = 110\\text{ kJ/mol}$, a energia aktywacji reakcji odwrotnej wynosi $E_{a,\\text{tył}} = 190\\text{ kJ/mol}$. Katalizator obniża barierę aktywacji o $35\\text{ kJ/mol}$. Oblicz $\\Delta H$ reakcji, $E_{a,\\text{tył}}$ z katalizatorem oraz ilość ciepła wydzielonego po przereagowaniu $0{,}25\\text{ mol}$ substratu B.",
            givenAndEquation:
              "$\\Delta H = E_{a,\\text{przód}} - E_{a,\\text{tył}}$; w równaniu zużywa się $1\\text{ mol}$ substancji B.",
            steps: [
              "Wyznacz $\\Delta H$ dla podanego równania: $\\Delta H = 110 - 190 = -80\\text{ kJ}$ (na $1\\text{ mol}$ B / $2\\text{ mole}$ C).",
              "Wyznacz energię aktywacji reakcji odwrotnej w obecności katalizatora: katalizator obniża oba progi aktywacji o $35\\text{ kJ/mol}$ ($E'_{a,\\text{przód}} = 75\\text{ kJ/mol}$, $E'_{a,\\text{tył}} = 190 - 35 = 155\\text{ kJ/mol}$; sprawdzenie: $75 - 155 = -80\\text{ kJ}$).",
              "Przeskaluj efekt cieplny dla $0{,}25\\text{ mol}$ B: skoro $1\\text{ mol}$ B uwalnia $80\\text{ kJ}$, to $0{,}25\\text{ mol}$ B uwalnia $0{,}25 \\cdot 80 = 20\\text{ kJ}$.",
            ],
            finalAnswer:
              "<strong>$\\Delta H = -80\\text{ kJ}$</strong>; energia aktywacji reakcji odwrotnej z katalizatorem wynosi <strong>$155\\text{ kJ/mol}$</strong>; podczas przereagowania $0{,}25\\text{ mol}$ B wydzieli się <strong>$20\\text{ kJ}$</strong> ciepła.",
          },
        ],
        comparisonMatrix: {
          title: "Zestawienie parametrów profili energetycznych w termochemii CKE",
          headers: [
            "Typ przemiany / modyfikacja",
            "Znak ΔH i relacja H",
            "Temperatura otoczenia (kalorymetr)",
            "Relacja Ea,przód i Ea,tył",
          ],
          rows: [
            [
              "Reakcja egzotermiczna",
              "$\\Delta H \\lt 0$ ($H_{\\text{prod}} \\lt H_{\\text{substr}}$)",
              "Rośnie ($\\Delta T \\gt 0$) — układ oddaje ciepło",
              "$E_{a,\\text{przód}} \\lt E_{a,\\text{tył}}$",
            ],
            [
              "Reakcja endotermiczna",
              "$\\Delta H \\gt 0$ ($H_{\\text{prod}} \\gt H_{\\text{substr}}$)",
              "Spada ($\\Delta T \\lt 0$) — układ pobiera ciepło",
              "$E_{a,\\text{przód}} \\gt E_{a,\\text{tył}}$",
            ],
            [
              "Dodanie katalizatora",
              "$\\Delta H = \\text{const}$ (poziomy substratów i produktów bez zmian)",
              "Całkowite wydzielone/pobrane ciepło nie zmienia się",
              "Obie bariery maleją o tę samą wartość $\\Delta E_a$",
            ],
            [
              "Odwrócenie równania",
              "$\\Delta H_{\\text{odwr}} = -\\Delta H_{\\text{wprost}}$",
              "Zmienia kierunek przepływu ciepła na przeciwny",
              "Role $E_{a,\\text{przód}}$ i $E_{a,\\text{tył}}$ zamieniają się miejscami",
            ],
          ],
          caption:
            "Pamiętaj: energia aktywacji Ea jest zawsze wielkością dodatnią (Ea > 0), nawet dla bardzo silnie egzotermicznych reakcji.",
        },
        methodologyBox: {
          title: "Doświadczenie CKE: Określanie znaku efektu cieplnego rozpuszczania soli i wodorotlenku w kalorymetrze",
          scenario:
            "Do dwóch identycznych zlewek izolowanych styropianem (kalorymetrów) wlano po $100\\text{ cm}^3$ wody destylowanej o temperaturze początkowej $20{,}0\\,^\\circ\\text{C}$. Do zlewki 1 wsypano $0{,}10\\text{ mol}$ stałego $\\ce{NaOH(s)}$, a do zlewki 2 wsypano $0{,}10\\text{ mol}$ stałego $\\ce{NH4NO3(s)}$ i mieszano termometrem do całkowitego rozpuszczenia.",
          researchProblem:
            "Który z badanych procesów rozpuszczania — wodorotlenku sodu czy azotanu(V) amonu — ma dodatnią, a który ujemną entalpię rozpuszczania?",
          hypothesis:
            "Rozpuszczanie NaOH w wodzie jest procesem egzotermicznym podwyższającym temperaturę roztworu, natomiast rozpuszczanie NH₄NO₃ jest procesem endotermicznym obniżającym temperaturę roztworu.",
          independentVariable:
            "Rodzaj substancji stałej rozpuszczanej w wodzie ($\\ce{NaOH(s)}$ vs $\\ce{NH4NO3(s)}$).",
          dependentVariable:
            "Zmiana temperatury roztworu $\\Delta T = T_{\\text{końc}} - T_{\\text{pocz}}$ mierzona termometrem.",
          controlSetup:
            "Trzecia izolowana zlewka z samą wodą destylowaną mieszana termometrem przez taki sam czas (weryfikuje brak zmiany temperatury z powodu samego mieszania lub otoczenia).",
          expectedConclusion:
            "Obserwacja: W zlewce 1 ($\\ce{NaOH}$) temperatura rośnie do ok. $30{,}5\\,^\\circ\\text{C}$ ($\\Delta T \\gt 0$), a w zlewce 2 ($\\ce{NH4NO3}$) spada do ok. $14{,}0\\,^\\circ\\text{C}$ ($\\Delta T \\lt 0$). Wniosek: Rozpuszczanie $\\ce{NaOH}$ jest egzotermiczne ($\\Delta H_{\\text{rozp}} \\lt 0$ — energia hydratacji przewyższa energię sieci), a rozpuszczanie $\\ce{NH4NO3}$ jest endotermiczne ($\\Delta H_{\\text{rozp}} \\gt 0$ — przeważa nakład energii na rozbicie sieci).",
        },
        keyTakeaways: [
          "$\\Delta H \\lt 0$ (egzotermiczna): produkty leżą niżej na wykresie niż substraty; temperatura mieszaniny w zlewce rośnie ($\\Delta T \\gt 0$).",
          "Tożsamość z wykresu energetycznego: $\\Delta H = E_{a,\\text{przód}} - E_{a,\\text{tył}}$, przy czym obie energie aktywacji są zawsze dodatnie.",
          "Katalizator obniża energię aktywacji wprost i odwrotną o tę samą wartość ($\\Delta E_a$), nigdy nie zmieniając $\\Delta H$ ani położenia równowagi.",
          "W równaniach termochemicznych stan skupienia ma znaczenie: woda ciekła $\\ce{H2O(l)}$ ma bardziej ujemną entalpię niż para wodna $\\ce{H2O(g)}$ o ciepło skraplania.",
          "W kalorymetrze do masy roztworu $m_{\\text{całk}}$ wliczasz masę całej mieszaniny (rozpuszczalnika + rozpuszczonej substancji lub sumę mas obu roztworów).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Reakcja rozpuszczania azotanu(V) amonu NH₄NO₃ jest egzotermiczna, ponieważ w jej trakcie temperatura roztworu wyraźnie spada.",
            correctAnswer:
              "Spadek temperatury roztworu ($\\Delta T \\lt 0$) świadczy o tym, że proces rozpuszczania $\\ce{NH4NO3}$ pobrał ciepło z otaczającej wody, więc jest to proces <strong>endotermiczny ($\\Delta H \\gt 0$)</strong>.",
            examinerReason:
              "Odwrócenie kierunku przepływu ciepła między układem (procesem chemicznym/fizycznym) a otoczeniem (roztworem i termometrem).",
          },
          {
            wrongAnswer:
              "Jeśli dla reakcji A → B wartość ΔH = −60 kJ/mol, a energia aktywacji Ea1 = 35 kJ/mol, to energia aktywacji reakcji odwrotnej B → A wynosi 60 − 35 = 25 kJ/mol.",
            correctAnswer:
              "Dla reakcji egzotermicznej produkty leżą o $60\\text{ kJ/mol}$ niżej od substratów, więc reakcja odwrotna musi pokonać zarówno próg $|\\Delta H|$, jak i $E_{a,\\text{przód}}$: <strong>$E_{a,\\text{tył}} = E_{a,\\text{przód}} - \\Delta H = 35 - (-60) = 95\\text{ kJ/mol}$</strong>.",
            examinerReason:
              "Nieuwzględnienie znaku minus w formule $\\Delta H = E_{a,\\text{przód}} - E_{a,\\text{tył}}$ i pominięcie szybkiego szkicu profilu energetycznego.",
          },
          {
            wrongAnswer:
              "Dodanie katalizatora do reakcji egzotermicznej zwiększa ilość wydzielanego ciepła, ponieważ obniża próg energetyczny reakcji.",
            correctAnswer:
              "Katalizator jedynie przyspiesza dojście do produktów przez obniżenie $E_a$, natomiast <strong>całkowita zmiana entalpii $\\Delta H$ i ilość wydzielonego ciepła pozostają identyczne</strong>.",
            examinerReason:
              "Mylenie szybkości wydzielania ciepła (kinetyki) z całkowitym bilansem energetycznym między stanem początkowym i końcowym (termodynamiką).",
          },
          {
            wrongAnswer:
              "Przy mieszaniu 100 g roztworu kwasu z 100 g roztworu zasady we wzorze kalorymetrycznym Q = m·c·ΔT podstawiam masę jednego reagenta równą 100 g.",
            correctAnswer:
              "Wydzielone ciepło ogrzewa całą objętość powstałego roztworu poreakcyjnego, dlatego we wzorze $Q = m_{\\text{całk}} \\cdot c_w \\cdot \\Delta T$ należy podstawić <strong>łączną masę mieszaniny równą $200\\text{ g}$</strong>.",
            examinerReason:
              "Zaniżenie wartości obliczonego ciepła dwukrotnie w wyniku pominięcia masy drugiego zmieszanego roztworu.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m4-l1-tf-1",
            type: "tf",
            statement:
              "Dodanie katalizatora do układu reakcyjnego zmniejsza energię aktywacji reakcji wprost o 25 kJ/mol i jednocześnie obniża wartość entalpii reakcji ΔH o 25 kJ/mol.",
            isTrue: false,
            explanation:
              "Fałsz — katalizator obniża wyłącznie energię aktywacji (o tę samą wartość dla reakcji wprost i odwrotnej), natomiast różnica poziomów energetycznych produktów i substratów, czyli $\\Delta H$, pozostaje całkowicie niezmieniona.",
          },
          {
            id: "chem-m4-l1-tf-2",
            type: "tf",
            statement:
              "Dla każdej reakcji endotermicznej (ΔH > 0) energia aktywacji reakcji wprost musi być większa od wartości ΔH tej reakcji.",
            isTrue: true,
            explanation:
              "Prawda — skoro $E_{a,\\text{przód}} = \\Delta H + E_{a,\\text{tył}}$, a każda energia aktywacji $E_{a,\\text{tył}} \\gt 0$, to dla $\\Delta H \\gt 0$ zachodzi $E_{a,\\text{przód}} \\gt \\Delta H$.",
          },
          {
            id: "chem-m4-l1-mcq-1",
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
            id: "chem-m4-l1-open-1",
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
          {
            id: "chem-m4-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zgodnie z równaniem termochemicznym 2 H₂(g) + O₂(g) → 2 H₂O(g) zachodzi ΔH = −484 kJ. Oblicz ilość ciepła wydzieloną podczas spalenia 11,2 dm³ wodoru (warunki normalne) do pary wodnej.",
            modelAnswer:
              "Liczba moli wodoru: $n(\\ce{H2}) = \\frac{11{,}2\\text{ dm}^3}{22{,}4\\text{ dm}^3/\\text{mol}} = 0{,}50\\text{ mol}$. Ze stechiometrii równania spalenie $2\\text{ moli}$ $\\ce{H2}$ uwalnia $484\\text{ kJ}$ ($242\\text{ kJ/mol}$ $\\ce{H2}$), więc spalenie $0{,}50\\text{ mol}$ wodoru wydzieli <strong>$0{,}50 \\cdot 242 = 121\\text{ kJ}$</strong> ciepła.",
            rubricChecklist: [
              "poprawnie obliczono liczbę moli wodoru ($0{,}50\\text{ mol}$)",
              "powiązano wartość $-484\\text{ kJ}$ z $2\\text{ molami}$ spalanego wodoru ($-242\\text{ kJ/mol}$)",
              "obliczono prawidłową wartość wydzielonego ciepła: $121\\text{ kJ}$",
            ],
          },
          {
            id: "chem-m4-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Dlaczego wartość bezwzględna entalpii spalania 1 mola metanu do ciekłej wody H₂O(l) jest większa niż do pary wodnej H₂O(g)?",
            modelAnswer:
              "Skraplanie pary wodnej ($\\ce{H2O(g) -> H2O(l)}$) jest <strong>procesem egzotermicznym</strong> uwalniającym dodatkową porcję ciepła ($\\Delta H_{\\text{skrapl}} \\approx -44\\text{ kJ/mol}$). Dlatego przy powstawaniu $2\\text{ moli}$ ciekłej wody układ oddaje do otoczenia o ok. $88\\text{ kJ}$ więcej energii niż przy powstawaniu pary wodnej.",
            rubricChecklist: [
              "wskazano, że skraplanie pary wodnej do cieczy jest procesem egzotermicznym",
              "powiązano dodatkowe wydzielenie ciepła skraplania z bardziej ujemną (większą co do wartości bezwzględnej) entalpią spalania do $\\ce{H2O(l)}$",
              "uwzględniono stechiometryczną różnicę stanów skupienia wody w równaniu spalania",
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
        estimatedMinutes: 21,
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
          "Cztery niezawodne ścieżki obliczeń termochemicznych na maturze CKE: cykle i składanie równań Hessa, reguła Produkty − Substraty dla entalpii tworzenia, odwrócony znak dla entalpii spalania oraz obliczanie entalpii ze średnich energii wiązań.",
        coreExplanation: [
          "<strong>Prawo Hessa</strong> głosi, że efekt cieplny reakcji (przy $p = \\text{const}$ lub $V = \\text{const}$) nie zależy od drogi ani liczby etapów pośrednich, lecz wyłącznie od stanu początkowego substratów i końcowego produktów. Pozwala to tworzyć zamknięte <strong>cykle termochemiczne</strong> i przekształcać równania cząstkowe dokładnie tak jak układ równań algebraicznych: pomnożenie równania przez liczbę $k$ mnoży jego $\\Delta H$ przez $k$, odwrócenie równania zmienia znak $\\Delta H$ na przeciwny, a dodanie równań stronami sumuje ich wartości $\\Delta H$. Przykładowo dla niecałkowitego spalania grafitu: mając (1) $\\ce{C(s) + O2(g) -> CO2(g)}$, $\\Delta H_1 = -393{,}5\\text{ kJ}$ i (2) $\\ce{2CO(g) + O2(g) -> 2CO2(g)}$, $\\Delta H_2 = -566{,}0\\text{ kJ}$, dzielimy równanie (2) przez $2$ i odwracamy ($\\Delta H'_2 = +283{,}0\\text{ kJ}$), po czym dodajemy do (1), skracając $\\ce{CO2}$ i $\\frac{1}{2}\\,\\ce{O2}$. $$[Składanie równań w cyklu Hessa | niecałkowite spalanie grafitu]\\ce{C(s) + 1/2 O2(g) -> CO(g)}, \\qquad \\Delta H^\\circ = -393{,}5 + 283{,}0 = -110{,}5\\;\\text{kJ/mol}$$",
          "Druga metoda wykorzystuje <strong>standardowe entalpie tworzenia ($\\Delta H^\\circ_{\\text{tw}}$)</strong>, zdefiniowane jako efekt cieplny powstania $1\\text{ mol}$ związku w warunkach standardowych ($298\\text{ K},\\;1000/1013\\text{ hPa}$) z pierwiastków w ich najtrwalszych stanach podstawowych. Kluczowa reguła tablicowa CKE: <strong>$\\Delta H^\\circ_{\\text{tw}} = 0\\text{ kJ/mol}$</strong> przyjmujemy dla pierwiastków w stanie odniesienia: $\\ce{O2(g), N2(g), H2(g), Cl2(g), C_{\\text{grafit}}(s), Br2(l), I2(s)}$ — natomiast wartości niezerowe mają odmiany nietrwałe lub inne stany skupienia, jak ozon $\\ce{O3(g)}$ ($+142{,}7\\text{ kJ/mol}$), diament ($+1{,}9\\text{ kJ/mol}$) czy gazowy brom $\\ce{Br2(g)}$ ($+30{,}9\\text{ kJ/mol}$). Entalpię reakcji liczymy ze wzoru: Produkty minus Substraty z uwzględnieniem współczynników stechiometrycznych. $$[Wniosek z prawa Hessa dla entalpii tworzenia | Produkty − Substraty]\\Delta H^\\circ_{\\text{reakcji}} = \\sum n_p \\Delta H^\\circ_{\\text{tw}}(\\text{produkty}) - \\sum n_s \\Delta H^\\circ_{\\text{tw}}(\\text{substraty})$$",
          "Trzecia metoda korzysta ze <strong>standardowych entalpii spalania ($\\Delta H^\\circ_{\\text{spal}}$)</strong>, gdzie w cyklu Hessa wspólnym stanem końcowym wszystkich składników są tlenki końcowe ($\\ce{CO2(g), H2O(l)}$). Ponieważ równania spalania produktów musimy odwrócić, <strong>kolejność odejmowania odwraca się na Substraty minus Produkty</strong>! Uwaga: pierwiastki palne takie jak $\\ce{H2(g)}$ ($-285{,}8\\text{ kJ/mol}$) lub $\\ce{C_{\\text{grafit}}(s)}$ ($-393{,}5\\text{ kJ/mol}$) mają ujemne, niezerowe entalpie spalania (zerowe $\\Delta H^\\circ_{\\text{spal}}$ mają dopiero same produkty pełnego spalania: $\\ce{CO2(g), H2O(l), O2(g)}$). Dla reakcji $\\ce{C2H4(g) + H2(g) -> C2H6(g)}$ przy entalpiach spalania $-1411$, $-286$ i $-1560\\text{ kJ/mol}$ dostajemy $\\Delta H^\\circ_{\\text{r}} = (-1411 - 286) - (-1560) = -137\\text{ kJ/mol}$. $$[Odwrócona reguła dla entalpii spalania | Substraty − Produkty]\\Delta H^\\circ_{\\text{reakcji}} = \\sum n_s \\Delta H^\\circ_{\\text{spal}}(\\text{substraty}) - \\sum n_p \\Delta H^\\circ_{\\text{spal}}(\\text{produkty})$$",
          "Czwarty schemat CKE polega na szacowaniu entalpii reakcji w fazie gazowej ze <strong>średnich energii wiązań ($E_w \\gt 0$)</strong>. Rozerwanie wiązań w substratach jest procesem endotermicznym ($+E_{\\text{zer}}$), a utworzenie nowych wiązań w produktach — procesem egzotermicznym ($-E_{\\text{utw}}$). Dlatego tutaj również odejmujemy <strong>zerwane minus utworzone (Substraty minus Produkty)</strong>: $\\Delta H_{\\text{reakcji}} = \\sum E_{\\text{zer}} - \\sum E_{\\text{utw}}$. Aby uniknąć błędu przy liczeniu wiązań, zawsze rozrysuj pełne wzory strukturalne reagentów (np. w $\\ce{CO2}$ są dwa podwójne wiązania $\\ce{C=O}$, w $\\ce{O2}$ jedno $\\ce{O=O}$, w $\\ce{H2O}$ dwa $\\ce{O-H}$). $$[Obliczanie ΔH ze średnich energii wiązań | zerwane (substraty) − utworzone (produkty)]\\Delta H_{\\text{reakcji}} \\approx \\sum n_i E_{\\text{zer}}(\\text{substraty}) - \\sum n_j E_{\\text{utw}}(\\text{produkty})$$",
        ],
        workedExamples: [
          {
            title: "Obliczanie entalpii reakcji ze standardowych entalpii spalania",
            taskPrompt:
              "Oblicz standardową entalpię reakcji syntezy metanolu z tlenku węgla(II) i wodoru: $\\ce{CO(g) + 2 H2(g) -> CH3OH(l)}$, wykorzystując standardowe entalpie spalania: $\\Delta H^\\circ_{\\text{spal}}(\\ce{CO(g)}) = -283{,}0\\text{ kJ/mol}$, $\\Delta H^\\circ_{\\text{spal}}(\\ce{H2(g)}) = -285{,}8\\text{ kJ/mol}$, $\\Delta H^\\circ_{\\text{spal}}(\\ce{CH3OH(l)}) = -726{,}1\\text{ kJ/mol}$.",
            givenAndEquation:
              "$\\ce{CO(g) + 2 H2(g) -> CH3OH(l)}$; reguła dla $\\Delta H^\\circ_{\\text{spal}}$: Substraty − Produkty.",
            steps: [
              "Zapisz bilans równań spalania zgodnie z prawem Hessa: sumujesz spalanie $1\\text{ mol}$ $\\ce{CO}$ i $2\\text{ moli}$ $\\ce{H2}$, a odejmujesz (odwracasz) spalanie $1\\text{ mol}$ $\\ce{CH3OH(l)}$.",
              "Podstaw dane ze współczynnikami stechiometrycznymi: $\\sum n_s \\Delta H^\\circ_{\\text{spal}}(\\text{substraty}) = 1\\cdot(-283{,}0) + 2\\cdot(-285{,}8) = -854{,}6\\text{ kJ}$.",
              "Odejmij entalpię spalania produktu: $\\Delta H^\\circ_{\\text{reakcji}} = -854{,}6 - (-726{,}1) = -128{,}5\\text{ kJ/mol}$.",
            ],
            finalAnswer:
              "Standardowa entalpia syntezy $1\\text{ mola}$ ciekłego metanolu wynosi <strong>$\\Delta H^\\circ_{\\text{reakcji}} = -128{,}5\\text{ kJ/mol}$</strong>.",
          },
          {
            title: "Wyznaczanie ΔH reakcji chlorowania metanu ze średnich energii wiązań",
            taskPrompt:
              "Korzystając ze średnich energii wiązań: $E(\\ce{C-H}) = 413\\text{ kJ/mol}$, $E(\\ce{Cl-Cl}) = 243\\text{ kJ/mol}$, $E(\\ce{C-Cl}) = 339\\text{ kJ/mol}$, $E(\\ce{H-Cl}) = 432\\text{ kJ/mol}$, oblicz entalpię reakcji $\\ce{CH4(g) + Cl2(g) -> CH3Cl(g) + HCl(g)}$.",
            givenAndEquation:
              "$\\Delta H_{\\text{r}} = \\sum E_{\\text{zer}} - \\sum E_{\\text{utw}}$; wiązania w substratach: $4\\times\\ce{C-H} + 1\\times\\ce{Cl-Cl}$; w produktach: $3\\times\\ce{C-H} + 1\\times\\ce{C-Cl} + 1\\times\\ce{H-Cl}$.",
            steps: [
              "Oblicz energię potrzebną na rozerwanie wszystkich wiązań w substratach: $E_{\\text{zer}} = 4\\cdot 413 + 243 = 1652 + 243 = 1895\\text{ kJ}$.",
              "Oblicz energię wydzieloną podczas utworzenia wiązań w produktach: $E_{\\text{utw}} = 3\\cdot 413 + 339 + 432 = 1239 + 771 = 2010\\text{ kJ}$ (lub uprość $3\\times\\ce{C-H}$ po obu stronach).",
              "Odejmij utworzone od zerwanych: $\\Delta H_{\\text{r}} = 1895 - 2010 = -115\\text{ kJ/mol}$.",
            ],
            finalAnswer:
              "Szacowana entalpia reakcji substytucji metanu chlorem wynosi <strong>$\\Delta H_{\\text{r}} = -115\\text{ kJ/mol}$</strong> (reakcja egzotermiczna).",
          },
        ],
        comparisonMatrix: {
          title: "Cztery metody obliczania entalpii reakcji na podstawie prawa Hessa",
          headers: [
            "Rodzaj danych wejściowych",
            "Wzór obliczeniowy CKE",
            "Wartości dla pierwiastków (O₂, H₂, C grafit)",
            "Główna pułapka maturalna",
          ],
          rows: [
            [
              "Równania cząstkowe Hessa",
              "$\\Delta H_{\\text{r}} = \\sum k_i \\Delta H_i$",
              "Wynikają wprost z podanych równań",
              "Brak zmiany znaku $\\Delta H$ przy odwróceniu równania lub brak mnożenia przy skalowaniu",
            ],
            [
              "Entalpie tworzenia ($\\Delta H^\\circ_{\\text{tw}}$)",
              "$\\sum n_p \\Delta H^\\circ_{\\text{tw}}(\\text{prod}) - \\sum n_s \\Delta H^\\circ_{\\text{tw}}(\\text{substr})$",
              "$\\Delta H^\\circ_{\\text{tw}} = 0$ dla stanu podstawowego ($\\neq 0$ dla $\\ce{O3}$, diamentu)",
              "Zły stan skupienia (np. $\\ce{H2O(g)}$ zamiast $\\ce{H2O(l)}$) albo niezerowe wartości dla $\\ce{O3}$",
            ],
            [
              "Entalpie spalania ($\\Delta H^\\circ_{\\text{spal}}$)",
              "$\\sum n_s \\Delta H^\\circ_{\\text{spal}}(\\text{substr}) - \\sum n_p \\Delta H^\\circ_{\\text{spal}}(\\text{prod})$",
              "Niezerowe dla pierwiastków palnych ($\\ce{H2, C}$), zero dla $\\ce{CO2, H2O(l), O2}$",
              "Zastosowanie kolejności Produkty − Substraty (zmienia znak wyniku na przeciwny)",
            ],
            [
              "Średnie energie wiązań ($E_w$)",
              "$\\sum E_{\\text{zer}}(\\text{substr}) - \\sum E_{\\text{utw}}(\\text{prod})$",
              "$E(\\ce{H-H}) = 436$, $E(\\ce{O=O}) = 498\\text{ kJ/mol}$ (zawsze $\\gt 0$)",
              "Pominięcie wiązań wielokrotnych lub zastosowanie kolejności Produkty − Substraty",
            ],
          ],
          caption:
            "Gdy masz wątpliwość co do znaku we wzorze skróconym, zapisz pełne równania tworzenia lub spalania i złóż je algebraicznie.",
        },
        methodologyBox: {
          title: "Doświadczenie CKE: Eksperymentalna weryfikacja prawa Hessa w dwóch kalorymetrach",
          scenario:
            "Uczniowie zbadali efekt cieplny reakcji $0{,}10\\text{ mol}$ stałego $\\ce{NaOH(s)}$ z $100\\text{ cm}^3$ kwasu $\\ce{HCl(aq)}$ ($1{,}0\\text{ mol/dm}^3$) na dwie drogi: w zestawie 1 rozpuszczono $\\ce{NaOH(s)}$ bezpośrednio w roztworze $\\ce{HCl(aq)}$ ($\\Delta H_{\\text{całk}}$), natomiast w zestawie 2 najpierw rozpuszczono $\\ce{NaOH(s)}$ w $50\\text{ cm}^3$ wody ($\\Delta H_1$), a następnie dodano $50\\text{ cm}^3$ $\\ce{HCl(aq)}$ $2{,}0\\text{ mol/dm}^3$ ($\\Delta H_2$).",
          researchProblem:
            "Czy całkowita entalpia przemiany stałego wodorotlenku sodu w roztwór chlorku sodu zależy od podziału procesu na etapy pośrednie?",
          hypothesis:
            "Suma entalpii rozpuszczania stałego NaOH w wodzie i entalpii zobojętniania jego roztworu kwasem solnym jest w granicach błędu pomiarowego równa entalpii bezpośredniej reakcji stałego NaOH z HCl(aq).",
          independentVariable:
            "Droga prowadzenia przemiany (jednoetapowa w zestawie 1 vs dwuetapowa z roztworem pośrednim w zestawie 2).",
          dependentVariable:
            "Sumaryczny efekt cieplny wyznaczony z przyrostów temperatury w kalorymetrze ($\\Delta H_{\\text{całk}}$ vs $\\Delta H_1 + \\Delta H_2$).",
          controlSetup:
            "Izolowany kalorymetr z czystą wodą bez reagentów oraz utrzymanie identycznej liczby moli reagentów i łącznej objętości końcowej roztworu w obu drogach.",
          expectedConclusion:
            "Obserwacja: W obu zestawach obserwuje się wyraźny wzrost temperatury; wyznaczona wartość $\\Delta H_{\\text{całk}} \\approx -101\\text{ kJ/mol}$ jest równa sumie $\\Delta H_1 + \\Delta H_2 \\approx (-44) + (-57) = -101\\text{ kJ/mol}$. Wniosek: Doświadczenie potwierdza prawo Hessa — entalpia reakcji jest funkcją stanu i nie zależy od liczby etapów pośrednich.",
        },
        keyTakeaways: [
          "Dla $\\Delta H^\\circ_{\\text{tw}}$ odejmujesz $\\sum \\text{Produkty} - \\sum \\text{Substraty}$, natomiast dla $\\Delta H^\\circ_{\\text{spal}}$ oraz energii wiązań $E_w$ odejmujesz $\\sum \\text{Substraty} - \\sum \\text{Produkty}$.",
          "Pierwiastki w stanie podstawowym ($\\ce{O2(g), H2(g), C_{\\text{grafit}}(s), Br2(l)}$) mają $\\Delta H^\\circ_{\\text{tw}} = 0\\text{ kJ/mol}$, lecz mają niezerową entalpię spalania (np. $\\ce{H2}$ i $\\ce{C}$) oraz dodatnią energię wiązania.",
          "Nietrwałe odmiany alotropowe ($\\ce{O3(g)}$, diament) i niestandardowe stany skupienia ($\\ce{Br2(g)}$) mają $\\Delta H^\\circ_{\\text{tw}} \\neq 0$.",
          "Przy energii wiązań zawsze narysuj pełne wzory strukturalne, aby poprawnie zliczyć wiązania pojedyncze, podwójne ($\\ce{O=O, C=O}$) i potrójne ($\\ce{N#N}$).",
          "Jeśli równanie reakcji zawiera współczynnik $2$ przed związkiem, wartość $\\Delta H_{\\text{r}}$ dotyczy $2\\text{ moli}$ — aby podać entalpię molową na $1\\text{ mol}$ tego związku, podziel wynik przez $2$.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Obliczając entalpię reakcji z podanych w tabeli entalpii spalania substratów i produktów, stosuję wzór Σ Produkty − Σ Substraty.",
            correctAnswer:
              "Dla entalpii spalania obowiązuje odwrotna kolejność niż dla entalpii tworzenia: <strong>$\\Delta H^\\circ_{\\text{r}} = \\sum n_s \\Delta H^\\circ_{\\text{spal}}(\\text{substraty}) - \\sum n_p \\Delta H^\\circ_{\\text{spal}}(\\text{produkty})$</strong> (ponieważ równania spalania produktów trzeba odwrócić).",
            examinerReason:
              "Mechaniczne podstawienie entalpii spalania do wzoru na entalpię tworzenia zmienia znak całego wyniku końcowego na przeciwny (0 pkt za metodę).",
          },
          {
            wrongAnswer:
              "Przy obliczaniu ΔH spalania etanu 2 C₂H₆ + 7 O₂ → 4 CO₂ + 6 H₂O używam w obliczeniu wielkości ΔH°tw dla 1 mola etanu bez mnożenia przez 2.",
            correctAnswer:
              "Wartość $\\Delta H^\\circ_{\\text{r}}$ zależy od współczynników zapisanego równania: przy równaniu na $2\\text{ mole}$ etanu mnożymy wszystkie $\\Delta H^\\circ_{\\text{tw}}$ przez odpowiednie współczynniki ($4$, $6$ i $2$), a gdy pytanie dotyczy <strong>molowej entalpii spalania</strong>, wynik końcowy dzielimy przez $2$.",
            examinerReason:
              "Niezgodność współczynników stechiometrycznych w równaniu reakcji z jednostką entalpii molowej (kJ vs kJ/mol spalanego związku).",
          },
          {
            wrongAnswer:
              "Entalpia reakcji obliczona ze średnich energii wiązań równa się Σ E(produkty) − Σ E(substraty), ponieważ produkty tworzą się na końcu.",
            correctAnswer:
              "Rozrywanie wiązań w substratach pochłania energię ($+E_{\\text{zer}}$), a tworzenie wiązań w produktach ją wydziela ($-E_{\\text{utw}}$), więc poprawne wyrażenie to <strong>$\\Delta H = \\sum E_{\\text{zer}}(\\text{substraty}) - \\sum E_{\\text{utw}}(\\text{produkty})$</strong>.",
            examinerReason:
              "Pomylenie dodatniej energii potrzebnej na dysocjację wiązania z ujemną entalpią tworzenia związku.",
          },
          {
            wrongAnswer:
              "W reakcji powstawania ozonu 3 O₂(g) → 2 O₃(g) oba reagenty są pierwiastkami (tlenem), więc entalpia tworzenia O₃(g) również wynosi 0 kJ/mol.",
            correctAnswer:
              "Entalpia tworzenia równa zero dotyczy wyłącznie <strong>najtrwalszej odmiany alotropowej</strong> w stanie standardowym ($\\ce{O2(g)}$, grafit), dlatego <strong>$\\Delta H^\\circ_{\\text{tw}}(\\ce{O3(g)}) = +142{,}7\\text{ kJ/mol} \\neq 0$</strong>.",
            examinerReason:
              "Założenie, że każdy pierwiastek w dowolnej formie alotropowej lub stanie skupienia ma zerową entalpię tworzenia.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m4-l2-tf-1",
            type: "tf",
            statement:
              "Standardowa entalpia tworzenia tlenu cząsteczkowego O₂(g) w temperaturze 298 K wynosi 0 kJ/mol, a standardowa entalpia tworzenia ciekłej wody H₂O(l) i pary wodnej H₂O(g) mają identyczną wartość.",
            isTrue: false,
            explanation:
              "Fałsz — $\\Delta H^\\circ_{\\text{tw}}(\\ce{O2(g)}) = 0$, ale $\\ce{H2O(l)}$ ($-285{,}8\\text{ kJ/mol}$) i $\\ce{H2O(g)}$ ($-241{,}8\\text{ kJ/mol}$) różnią się o ciepło parowania wody ($+44{,}0\\text{ kJ/mol}$).",
          },
          {
            id: "chem-m4-l2-tf-2",
            type: "tf",
            statement:
              "Jeśli równanie reakcji termochemicznej pomnożymy przez 2 i odwrócimy jego kierunek, to nową wartość entalpii reakcji uzyskamy, mnożąc wyjściowe ΔH przez −2.",
            isTrue: true,
            explanation:
              "Prawda — skalowanie współczynników przez $2$ podwaja wartość bezwzględną $\\Delta H$, a odwrócenie kierunku zmienia znak na przeciwny.",
          },
          {
            id: "chem-m4-l2-mcq-1",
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
            id: "chem-m4-l2-open-1",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wykorzystując prawo Hessa oraz podane równania:\n(1) 2 Fe(s) + 3/2 O₂(g) → Fe₂O₃(s), ΔH₁ = −824 kJ\n(2) 2 Al(s) + 3/2 O₂(g) → Al₂O₃(s), ΔH₂ = −1676 kJ\noblicz standardową entalpię reakcji termitowej: Fe₂O₃(s) + 2 Al(s) → Al₂O₃(s) + 2 Fe(s).",
            modelAnswer:
              "Aby uzyskać równanie reakcji termitowej, <strong>odwracamy równanie (1)</strong>: $\\ce{Fe2O3(s) -> 2 Fe(s) + 3/2 O2(g)}$ ($\\Delta H'_1 = +824\\text{ kJ}$) i dodajemy je stronami do równania (2) ($\\Delta H_2 = -1676\\text{ kJ}$). Po skróceniu tlenu otrzymujemy <strong>$\\Delta H_{\\text{r}} = +824 + (-1676) = -852\\text{ kJ}$</strong>.",
            rubricChecklist: [
              "poprawnie odwrócono równanie (1) ze zmianą znaku entalpii na $+824\\text{ kJ}$",
              "zsumowano algebraicznie zmodyfikowane równania z równaniem (2) ze skróceniem $\\frac{3}{2}\\,\\ce{O2(g)}$",
              "otrzymano poprawny wynik końcowy $-852\\text{ kJ}$ (z jednostką i znakiem minus)",
            ],
          },
          {
            id: "chem-m4-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Standardowe entalpie spalania wynoszą: grafitu C(s) = −393,5 kJ/mol, wodoru H₂(g) = −285,8 kJ/mol, a metanu CH₄(g) = −890,3 kJ/mol. Korzystając z tych danych, oblicz standardową entalpię tworzenia metanu z pierwiastków: C(s) + 2 H₂(g) → CH₄(g).",
            modelAnswer:
              "Stosujemy regułę dla entalpii spalania (<strong>Substraty − Produkty</strong>): $\\Delta H^\\circ_{\\text{tw}}(\\ce{CH4}) = [1\\cdot(-393{,}5) + 2\\cdot(-285{,}8)] - [1\\cdot(-890{,}3)] = -965{,}1 + 890{,}3 =$ <strong>$-74{,}8\\text{ kJ/mol}$</strong>.",
            rubricChecklist: [
              "zastosowano poprawną kolejność obliczeń dla entalpii spalania (Substraty − Produkty)",
              "uwzględniono współczynnik stechiometryczny $2$ przy entalpii spalania wodoru",
              "otrzymano prawidłowy wynik końcowy $-74{,}8\\text{ kJ/mol}$",
            ],
          },
          {
            id: "chem-m4-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Oblicz entalpię reakcji syntezy amoniaku N₂(g) + 3 H₂(g) → 2 NH₃(g) na podstawie średnich energii wiązań: E(N≡N) = 945 kJ/mol, E(H–H) = 436 kJ/mol, E(N–H) = 391 kJ/mol.",
            modelAnswer:
              "Energia wiązań zerwanych (substraty): $E_{\\text{zer}} = 1\\cdot 945 + 3\\cdot 436 = 945 + 1308 = 2253\\text{ kJ}$. Energia wiązań utworzonych (2 cząsteczki $\\ce{NH3}$, czyli $6$ wiązań $\\ce{N-H}$): $E_{\\text{utw}} = 6\\cdot 391 = 2346\\text{ kJ}$. Stąd $\\Delta H_{\\text{r}} = 2253 - 2346 =$ <strong>$-93\\text{ kJ}$</strong> (czyli $-46{,}5\\text{ kJ/mol}$ $\\ce{NH3}$).",
            rubricChecklist: [
              "poprawnie zliczono wiązania zerwane ($1\\times\\ce{N#N}$ i $3\\times\\ce{H-H}$) oraz utworzone ($6\\times\\ce{N-H}$)",
              "zastosowano poprawny bilans $\\Delta H = \\sum E_{\\text{zer}} - \\sum E_{\\text{utw}}$",
              "obliczono prawidłową wartość $-93\\text{ kJ}$ dla podanego równania (lub $-46{,}5\\text{ kJ/mol}$ $\\ce{NH3}$)",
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
        estimatedMinutes: 20,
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
          "Definicja szybkości reakcji, wyznaczanie równania kinetycznego i rzędu reakcji z tabel początkowych, rozróżnienie rzędu i cząsteczkowości reakcji, wpływ objętości gazów, reguła van 't Hoffa oraz teoria zderzeń z rolą temperatury i katalizatora.",
        coreExplanation: [
          "<strong>Szybkość reakcji chemicznej ($v$)</strong> wyraża ubytek stężenia molowego substratu lub przyrost stężenia produktu w jednostce czasu, znormalizowany przez odpowiedni współczynnik stechiometryczny, tak aby wartość $v$ była identyczna niezależnie od śledzonego reagenta (jednostka np. $\\text{mol}\\cdot\\text{dm}^{-3}\\cdot\\text{s}^{-1}$). Dla syntezy amoniaku $\\ce{N2 + 3H2 -> 2NH3}$ zachodzi: $v = -\\frac{\\Delta[\\ce{N2}]}{\\Delta t} = -\\frac{1}{3}\\frac{\\Delta[\\ce{H2}]}{\\Delta t} = +\\frac{1}{2}\\frac{\\Delta[\\ce{NH3}]}{\\Delta t}$ (zatem wodór znika trzy razy szybciej niż azot!). Zależność szybkości od stężeń reagentów opisuje wyznaczane <strong>wyłącznie doświadczalnie równanie kinetyczne</strong>: $v = k \\cdot [\\ce{A}]^\\alpha \\cdot [\\ce{B}]^\\beta$, gdzie $k$ to stała szybkości zależna od temperatury i obecności katalizatora (nigdy od stężeń!), wykładniki $\\alpha, \\beta$ to <strong>rzędy cząstkowe</strong> względem reagentów, a ich suma $\\alpha + \\beta$ to <strong>całkowity rząd reakcji</strong> (jednostka stałej $k$ zmienia się wraz z rzędem całkowitym!). $$[Stechiometria szybkości i wyznaczanie rzędów z tabeli pomiarowej | metoda początkowych szybkości]\\frac{v_2}{v_1} = \\left(\\frac{[\\ce{A}]_2}{[\\ce{A}]_1}\\right)^\\alpha \\quad (\\text{dla }[\\ce{B}] = \\text{const}), \\qquad \\text{rząd całkowity } n = \\alpha + \\beta$$",
          "Fundamentalnym pojęciem maturalnym jest różnica między <strong>rzędowością reakcji</strong> a <strong>cząsteczkowością reakcji</strong>. <strong>Cząsteczkowość</strong> to liczba drobin (atomów, cząsteczek, jonów) zderzających się jednocześnie w pojedynczym akcie elementarnym — musi być liczbą naturalną ($1$ — jednocząsteczkowa, $2$ — dwucząsteczkowa, bardzo rzadko $3$). <strong>Rząd reakcji</strong> jest wielkością empiryczną z równania kinetycznego i w reakcjach złożonych (wieloetapowych) o równaniu kinetycznym decyduje wyłącznie najwolniejszy etap limitujący szybkość: dlatego rozkład $\\ce{2 N2O5 -> 4 NO2 + O2}$ jest reakcją I rzędu ($v = k[\\ce{N2O5}]^1$), a wykładnik może wynosić nawet $0$ (reakcja rzędu zerowego, niezależna od stężenia substratu) lub być ułamkiem. Wykładniki równają się współczynnikom stechiometrycznym wyłącznie wtedy, gdy treść zadania jawnie informuje, że reakcja przebiega jako proces elementarny (jednoetapowy). $$[Reakcja elementarna vs złożona | rząd może wynosić 0 lub różnić się od stechiometrii]\\ce{2 N2O5(g) -> 4 NO2(g) + O2(g)}\\;(\\text{złożona}):\\; v = k[\\ce{N2O5}]^1 \\quad \\text{vs} \\quad \\text{elementarna }\\ce{A + 2B -> C}:\\; v = k[\\ce{A}][\\ce{B}]^2$$",
          "W zadaniach CKE na układy gazowe bardzo często zmienia się objętość naczynia reakcyjnego w stałej temperaturze. Skoro $c = n / V$, to <strong>$x$-krotne zmniejszenie objętości</strong> reaktora (lub $x$-krotne sprężenie izotermiczne) powoduje $x$-krotny wzrost stężeń molowych wszystkich substratów gazowych. Dla reakcji o równaniu $v = k[\\ce{NO}]^2[\\ce{O2}]$ trzykrotne zmniejszenie objętości zwiększa $[\\ce{NO}]$ i $[\\ce{O2}]$ trzykrotnie, dając $v_2 / v_1 = 3^2 \\cdot 3^1 = 27$-krotny wzrost szybkości. Pamiętaj ponadto, że <strong>czyste ciała stałe i czyste ciecze nie wchodzą do równania kinetycznego</strong> (ich stężenie w fazie własnej jest stałe), a szybkość w układach heterogenicznych zależy od <strong>stopnia rozdrobnienia (powierzchni styku faz)</strong> i mieszania. $$[Zmiana objętości reaktora w reakcji gazowej | v = k[NO]²[O2]]V_2 = \\frac{1}{3}V_1 \\Rightarrow [\\ce{NO}]_2 = 3[\\ce{NO}]_1,\\; [\\ce{O2}]_2 = 3[\\ce{O2}]_1 \\Rightarrow \\frac{v_2}{v_1} = 3^2 \\cdot 3 = 27$$",
          "Zgodnie z <strong>teorią zderzeń aktywnych</strong> do zajścia reakcji konieczne są dwa warunki: zderzające się cząsteczki muszą mieć odpowiednią orientację przestrzenną oraz łączną energię kinetyczną równą co najmniej <strong>energii aktywacji ($E \\ge E_a$)</strong>. <strong>Wzrost temperatury</strong> zwiększa średnią energię kinetyczną drobin i ułamek zderzeń efektywnych (przesuwa krzywą rozkładu energii w prawo), co podnosi stałą szybkości $k$ (przybliżona <strong>reguła van ’t Hoffa</strong>: podniesienie $T$ o $10\\text{ K}$ przyspiesza reakcję $\\gamma = 2–4$ razy: $v_2 / v_1 = \\gamma^{(T_2 - T_1)/10}$), lecz <strong>nigdy nie obniża samej energii aktywacji $E_a$</strong>! Z kolei <strong>katalizator</strong> otwiera alternatywną ścieżkę reakcji o niższej barierze $E_a$ (tworząc nietrwałe związki pośrednie i odtwarzając się na końcu), przyspieszając w równym stopniu reakcję wprost i odwrotną oraz skracając czas dojścia do równowagi bez zmiany $\\Delta H$ i bez zmiany stałej równowagi $K$. $$[Reguła van 't Hoffa oraz kontrast wpływu T i katalizatora | tylko katalizator obniża Ea]\\frac{v_2}{v_1} = \\gamma^{\\frac{T_2 - T_1}{10}}, \\qquad \\text{Wzrost }T:\\; k\\uparrow,\\;E_a = \\text{const} \\qquad | \\qquad \\text{Katalizator}:\\; E_a\\downarrow,\\; k\\uparrow,\\; \\Delta H = \\text{const},\\; K = \\text{const}$$",
        ],
        workedExamples: [
          {
            title: "Wyznaczanie równania kinetycznego, stałej k (z jednostką) i wpływu objętości",
            taskPrompt:
              "Dla reakcji $\\ce{2 NO(g) + Cl2(g) -> 2 NOCl(g)}$ zmierzono szybkość początkową w stałej temperaturze:\n• Pomiar 1: $[\\ce{NO}]_0 = 0{,}10$, $[\\ce{Cl2}]_0 = 0{,}10\\text{ mol/dm}^3$, $v_1 = 0{,}0018\\text{ mol}/(\\text{dm}^3\\cdot\\text{s})$\n• Pomiar 2: $[\\ce{NO}]_0 = 0{,}10$, $[\\ce{Cl2}]_0 = 0{,}20\\text{ mol/dm}^3$, $v_2 = 0{,}0036\\text{ mol}/(\\text{dm}^3\\cdot\\text{s})$\n• Pomiar 3: $[\\ce{NO}]_0 = 0{,}20$, $[\\ce{Cl2}]_0 = 0{,}20\\text{ mol/dm}^3$, $v_3 = 0{,}0144\\text{ mol}/(\\text{dm}^3\\cdot\\text{s})$\nZapisz równanie kinetyczne, oblicz stałą $k$ z jednostką oraz określ, jak zmieni się szybkość po dwukrotnym zmniejszeniu objętości naczynia.",
            givenAndEquation:
              "$v = k \\cdot [\\ce{NO}]^\\alpha \\cdot [\\ce{Cl2}]^\\beta$; $T = \\text{const}$.",
            steps: [
              "Porównaj pomiary 1 i 2 ($[\\ce{NO}] = \\text{const}$): stężenie $\\ce{Cl2}$ rośnie $2$-krotnie, a szybkość rośnie $\\frac{0{,}0036}{0{,}0018} = 2$-krotnie ($2^\\beta = 2 \\Rightarrow \\beta = 1$).",
              "Porównaj pomiary 2 i 3 ($[\\ce{Cl2}] = \\text{const}$): stężenie $\\ce{NO}$ rośnie $2$-krotnie, a szybkość rośnie $\\frac{0{,}0144}{0{,}0036} = 4$-krotnie ($2^\\alpha = 4 \\Rightarrow \\alpha = 2$).",
              "Oblicz stałą szybkości $k$ z pomiaru 1: $k = \\frac{v_1}{[\\ce{NO}]_1^2 [\\ce{Cl2}]_1} = \\frac{0{,}0018}{(0{,}10)^2 \\cdot 0{,}10} = \\frac{0{,}0018}{0{,}0010} = 1{,}8\\;\\text{dm}^6\\cdot\\text{mol}^{-2}\\cdot\\text{s}^{-1}$.",
              "Dwukrotne zmniejszenie objętości naczynia podwaja oba stężenia gazów ($2\\times$): $\\frac{v_{\\text{nowe}}}{v_{\\text{stare}}} = 2^2 \\cdot 2^1 = 8$ (szybkość wzrośnie $8$-krotnie).",
            ],
            finalAnswer:
              "Równanie kinetyczne: <strong>$v = k[\\ce{NO}]^2[\\ce{Cl2}]$</strong> (całkowity rząd $3$); stała <strong>$k = 1{,}8\\;\\text{dm}^6\\cdot\\text{mol}^{-2}\\cdot\\text{s}^{-1}$</strong>; po dwukrotnym zmniejszeniu objętości szybkość wzrośnie <strong>$8$-krotnie</strong>.",
          },
          {
            title: "Reguła van ’t Hoffa i przeliczanie szybkości między reagentami",
            taskPrompt:
              "Dla reakcji $\\ce{N2(g) + 3 H2(g) -> 2 NH3(g)}$ średnia szybkość zużycia wodoru w temperaturze $300\\,^\\circ\\text{C}$ wynosi $0{,}060\\text{ mol}/(\\text{dm}^3\\cdot\\text{s})$. Oblicz szybkość powstawania $\\ce{NH3}$ w tej temperaturze oraz szybkość powstawania $\\ce{NH3}$ w $320\\,^\\circ\\text{C}$, jeśli współczynnik temperaturowy van ’t Hoffa wynosi $\\gamma = 2{,}5$.",
            givenAndEquation:
              "$v = -\\frac{1}{3}\\frac{\\Delta[\\ce{H2}]}{\\Delta t} = +\\frac{1}{2}\\frac{\\Delta[\\ce{NH3}]}{\\Delta t}$; $\\Delta T = 20\\text{ K}$.",
            steps: [
              "Wyznacz szybkość powstawania $\\ce{NH3}$ ze stechiometrii w $300\\,^\\circ\\text{C}$: $\\frac{\\Delta[\\ce{NH3}]}{\\Delta t} = \\frac{2}{3} \\cdot 0{,}060 = 0{,}040\\text{ mol}/(\\text{dm}^3\\cdot\\text{s})$.",
              "Zastosuj regułę van ’t Hoffa dla $\\Delta T = 320 - 300 = 20\\text{ K}$: krotność wzrostu szybkości wynosi $\\gamma^{\\Delta T / 10} = 2{,}5^{20/10} = 2{,}5^2 = 6{,}25$.",
              "Pomnóż szybkość powstawania amoniaku przez wyznaczoną krotność: $0{,}040 \\cdot 6{,}25 = 0{,}25\\text{ mol}/(\\text{dm}^3\\cdot\\text{s})$.",
            ],
            finalAnswer:
              "Szybkość powstawania $\\ce{NH3}$ w $300\\,^\\circ\\text{C}$ wynosi <strong>$0{,}040\\text{ mol}/(\\text{dm}^3\\cdot\\text{s})$</strong>, a w $320\\,^\\circ\\text{C}$ wzrasta do <strong>$0{,}25\\text{ mol}/(\\text{dm}^3\\cdot\\text{s})$</strong>.",
          },
        ],
        comparisonMatrix: {
          title: "Wpływ czynników kinetycznych na stałą szybkości k, energię aktywacji Ea i równowagę K",
          headers: [
            "Czynnik zewnętrzny",
            "Wpływ na stałą szybkości k",
            "Wpływ na barierę Ea",
            "Wpływ na szybkość v i stałą K",
          ],
          rows: [
            [
              "Wzrost stężenia substratu (lub zmniejszenie $V$ gazu)",
              "Bez zmian ($k = \\text{const}$ przy $T = \\text{const}$)",
              "Bez zmian ($E_a = \\text{const}$)",
              "Rośnie $v$ (dla rzędu $\\gt 0$), stała $K = \\text{const}$",
            ],
            [
              "Wzrost temperatury ($T\\uparrow$)",
              "Rośnie wykładniczo ($k\\uparrow$)",
              "Bez zmian ($E_a = \\text{const}$!)",
              "Rośnie $v$ (reguła van ’t Hoffa), zmienia się wartość $K$",
            ],
            [
              "Dodanie katalizatora",
              "Rośnie ($k\\uparrow$, zarówno wprost, jak i odwrotna)",
              "Maleje ($E_a\\downarrow$)",
              "Rośnie $v$, krótszy czas do równowagi, stała $K = \\text{const}$",
            ],
            [
              "Rozdrobnienie ciała stałego",
              "Stała $k$ nie zmienia się",
              "Bez zmian ($E_a = \\text{const}$)",
              "Rośnie $v$ (większa powierzchnia styku faz), stała $K = \\text{const}$",
            ],
          ],
          caption:
            "Pamiętaj o rozróżnieniu: temperatura zwiększa energię kinetyczną zderzeń (Ea bez zmian), a katalizator obniża samą barierę Ea.",
        },
        methodologyBox: {
          title: "Doświadczenie CKE: Wpływ katalizatora i stopnia rozdrobnienia na szybkość reakcji heterogenicznej",
          scenario:
            "Do dwóch probówek z jednakową objętością ($5\\text{ cm}^3$) świeżego $3\\%$ roztworu nadtlenku wodoru $\\ce{H2O2(aq)}$ w temperaturze $20\\,^\\circ\\text{C}$ nie dodano nic (probówka 1), a do probówki 2 wsypano niewielką ilość czarnego proszku tlenku manganu(IV) $\\ce{MnO2(s)}$ (alternatywnie: do $\\ce{HCl(aq)}$ wrzucono jednakową masę marmuru $\\ce{CaCO3}$ w jednym kawałku vs sproszkowanego).",
          researchProblem:
            "Czy dodatek stałego tlenku manganu(IV) wpływa na szybkość rozkładu wodnego roztworu nadtlenku wodoru w temperaturze pokojowej?",
          hypothesis:
            "Dodatek stałego MnO₂ jako katalizatora znacznie przyspiesza wydzielanie tlenu podczas rozkładu H₂O₂ dzięki obniżeniu energii aktywacji reakcji.",
          independentVariable:
            "Obecność katalizatora $\\ce{MnO2(s)}$ (probówka 1 bez katalizatora vs probówka 2 z dodatkiem $\\ce{MnO2}$).",
          dependentVariable:
            "Intensywność wydzielania pęcherzyków bezbarwnego gazu ($\\ce{O2}$) oraz tempo rozjarzenia wprowadzonego żarzącego się łuczywka.",
          controlSetup:
            "Probówka 1 zawierająca wyłącznie $3\\%$ roztwór $\\ce{H2O2(aq)}$ w tej samej temperaturze $20\\,^\\circ\\text{C}$ (brak widocznego burzliwego wydzielania gazu).",
          expectedConclusion:
            "Obserwacja: W probówce 1 nie widać wyraźnego pienienia się roztworu, natomiast w probówce 2 natychmiast wydziela się bardzo intensywnie bezbarwny gaz podtrzymujący palenie (żarzące się łuczywko zapala się jasnym płomieniem), a czarny osad $\\ce{MnO2}$ pozostaje po reakcji niezmieniony. Wniosek: $\\ce{MnO2}$ pełni rolę katalizatora heterogenicznego przyspieszającego rozkład $\\ce{2 H2O2 -> 2 H2O + O2 ^}$ przez obniżenie energii aktywacji, nie zwiększając maksymalnej ilości gazu możliwej do uzyskania z danej porcji $\\ce{H2O2}$.",
        },
        keyTakeaways: [
          "Wykładników $\\alpha, \\beta$ w równaniu kinetycznym nie odczytujemy ze współczynników stechiometrycznych równania sumarycznego (chyba że zadanie jawnie określa reakcję jako elementarną).",
          "Cząsteczkowość dotyczy wyłącznie pojedynczego aktu elementarnego (liczba naturalna 1, 2 lub 3), podczas gdy rząd reakcji wyznaczany doświadczalnie może wynosić 0 lub być ułamkiem.",
          "Wzrost temperatury zwiększa stałą szybkości $k$ i ułamek zderzeń aktywnych, ale nie zmienia wartości energii aktywacji $E_a$.",
          "Ciała stałe i czyste ciecze nie występują w równaniu kinetycznym — w reakcjach heterogenicznych na szybkość wpływa stopień ich rozdrobnienia.",
          "Dodanie katalizatora obniża $E_a$, przyspiesza reakcję wprost i odwrotną oraz skraca czas dojścia do równowagi, lecz nie zmienia $\\Delta H$, stałej równowagi $K$ ani wydajności końcowej.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Dla reakcji 2 N₂O₅(g) → 4 NO₂(g) + O₂(g) równanie kinetyczne ma zawsze postać v = k·[N₂O₅]², ponieważ przed N₂O₅ stoi współczynnik 2.",
            correctAnswer:
              "Wykładnik w równaniu kinetycznym wyznacza się wyłącznie doświadczalnie — rozkład $\\ce{N2O5}$ jest reakcją wieloetapową I rzędu o równaniu <strong>$v = k \\cdot [\\ce{N2O5}]^1$</strong>, a wykładniki są równe współczynnikom jedynie w pojedynczych aktach elementarnych.",
            examinerReason:
              "Bezkrytyczne przepisywanie współczynników stechiometrycznych równania sumarycznego jako wykładników w równaniu kinetycznym.",
          },
          {
            wrongAnswer:
              "Podgrzanie układu reakcyjnego przyspiesza reakcję, ponieważ wzrost temperatury obniża energię aktywacji Ea substratów.",
            correctAnswer:
              "Wzrost temperatury <strong>nie zmienia energii aktywacji $E_a$</strong> (zależy ona od mechanizmu reakcji i katalizatora), lecz zwiększa średnią energię kinetyczną cząsteczek, dzięki czemu większy ich ułamek pokonuje barierę $E_a$ i rośnie stała $k$.",
            examinerReason:
              "Mylenie mechanizmu przyspieszenia reakcji przez temperaturę (energia zderzeń) z mechanizmem działania katalizatora (obniżenie $E_a$).",
          },
          {
            wrongAnswer:
              "Dla reakcji CaCO₃(s) + 2 HCl(aq) → CaCl₂(aq) + CO₂(g) + H₂O(l) równanie kinetyczne zawiera stężenie CaCO₃ oraz po sproszkowaniu marmuru wydzieli się więcej CO₂.",
            correctAnswer:
              "Stężenie ciała stałego $\\ce{CaCO3(s)}$ jest stałe i nie wchodzi do równania kinetycznego; rozdrobnienie zwiększa <strong>powierzchnię kontaktu faz i szybkość początkową</strong>, ale <strong>całkowita objętość wydzielonego $\\ce{CO2}$ zależy wyłącznie od liczby moli substratu limitującego</strong>.",
            examinerReason:
              "Mylenie szybkości reakcji (kinetyki) z całkowitym bilansem stechiometrycznym ilości otrzymanego produktu.",
          },
          {
            wrongAnswer:
              "Stała szybkości k rośnie po dodaniu większej ilości substratu, ponieważ rośnie szybkość v.",
            correctAnswer:
              "Stała szybkości $k$ jest niezależna od stężeń substratów — po wzroście stężenia rośnie szybkość $v$, natomiast <strong>wartość $k$ zależy wyłącznie od temperatury i obecności katalizatora</strong>.",
            examinerReason:
              "Traktowanie stałej szybkości $k$ jako zmiennej zależnej od stężenia w równaniu $v = k[A]^a$.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m4-l3-tf-1",
            type: "tf",
            statement:
              "W reakcji CaCO₃(s) + 2 HCl(aq) → CaCl₂(aq) + CO₂(g) + H₂O(l) rozdrobnienie marmuru przy zachowaniu tej samej masy węglanu wapnia i stężenia kwasu przyspiesza wydzielanie CO₂, ale nie zwiększa całkowitej objętości wydzielonego gazu.",
            isTrue: true,
            explanation:
              "Prawda — większe rozdrobnienie ciała stałego zwiększa powierzchnię kontaktu faz i szybkość początkową reakcji, lecz końcowa ilość produktu zależy wyłącznie od stechiometrycznej liczby moli substratu limitującego.",
          },
          {
            id: "chem-m4-l3-tf-2",
            type: "tf",
            statement:
              "Jednostka stałej szybkości k jest identyczna dla wszystkich reakcji chemicznych niezależnie od ich rzędu całkowitego i wynosi zawsze dm³·mol⁻¹·s⁻¹.",
            isTrue: false,
            explanation:
              "Fałsz — jednostka stałej $k$ zależy od całkowitego rzędu reakcji $n$: dla rzędu 0 to $\\text{mol}\\cdot\\text{dm}^{-3}\\cdot\\text{s}^{-1}$, dla I rzędu to $\\text{s}^{-1}$, dla II rzędu to $\\text{dm}^3\\cdot\\text{mol}^{-1}\\cdot\\text{s}^{-1}$, a dla III rzędu to $\\text{dm}^6\\cdot\\text{mol}^{-2}\\cdot\\text{s}^{-1}$.",
          },
          {
            id: "chem-m4-l3-mcq-1",
            type: "mcq",
            question:
              "Dla reakcji A(g) + 2 B(g) → C(g) wyznaczono doświadczalnie: podwojenie [A] przy stałym [B] zwiększa szybkość v 2-krotnie, a podwojenie [B] przy stałym [A] zwiększa v 4-krotnie. Jak zmieni się szybkość tej reakcji, jeśli w stałej temperaturze stężenie A wzrośnie 3-krotnie, a stężenie B spadnie 2-krotnie?",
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
            id: "chem-m4-l3-open-1",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Współczynnik temperaturowy szybkości reakcji van ’t Hoffa wynosi γ = 3. Oblicz, o ile stopni Celsjusza należy podnieść temperaturę, aby szybkość tej reakcji wzrosła 27-krotnie.",
            modelAnswer:
              "Ze wzoru van ’t Hoffa: $\\frac{v_2}{v_1} = \\gamma^{\\frac{\\Delta T}{10}}$, podstawiamy $27 = 3^{\\frac{\\Delta T}{10}}$, czyli $3^3 = 3^{\\frac{\\Delta T}{10}}$. Stąd $\\frac{\\Delta T}{10} = 3$, co daje przyrost temperatury równy <strong>$\\Delta T = 30\\,^\\circ\\text{C}$</strong> (lub $30\\text{ K}$).",
            rubricChecklist: [
              "zapisano poprawny wzór van ’t Hoffa $\\frac{v_2}{v_1} = \\gamma^{\\Delta T / 10}$",
              "podstawiono $v_2 / v_1 = 27$ oraz $\\gamma = 3$, uzyskując wykładnik równy $3$",
              "obliczono prawidłowo przyrost temperatury $\\Delta T = 30\\,^\\circ\\text{C}$ (lub $30\\text{ K}$)",
            ],
          },
          {
            id: "chem-m4-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyjaśnij na gruncie teorii zderzeń aktywnych, w jaki sposób podwyższenie temperatury przyspiesza reakcję chemiczną, i wskaż, czym mechanizm ten różni się od działania katalizatora.",
            modelAnswer:
              "Podniesienie temperatury zwiększa średnią energię kinetyczną cząsteczek, dzięki czemu rośnie częstość zderzeń oraz przede wszystkim <strong>ułamek cząsteczek posiadających energię co najmniej równą $E_a$</strong> (przy niezmienionej wartości samej $E_a$). Natomiast <strong>katalizator obniża energię aktywacji $E_a$</strong>, otwierając alternatywną drogę reakcji bez zmiany energii kinetycznej cząsteczek.",
            rubricChecklist: [
              "wskazano wzrost średniej energii kinetycznej i większy ułamek zderzeń efektywnych o energii $\\ge E_a$ przy wzroście temperatury",
              "podkreślono, że wzrost temperatury nie obniża samej energii aktywacji $E_a$",
              "wskazano, że katalizator przyspiesza reakcję poprzez obniżenie bariery energetycznej $E_a$",
            ],
          },
          {
            id: "chem-m4-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Określ i oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Reakcja gazowa przebiega według równania kinetycznego v = k·[X]²·[Y]⁰. Określ całkowity rząd reakcji oraz oblicz, jak zmieni się jej szybkość, jeśli w stałej temperaturze objętość reaktora zmniejszymy 3-krotnie.",
            modelAnswer:
              "Całkowity rząd reakcji wynosi $2 + 0 =$ <strong>$2$ (drugi rząd)</strong>, a ponieważ wykładnik przy $\\ce{Y}$ wynosi $0$, szybkość nie zależy od $[\\ce{Y}]$. Trzykrotne zmniejszenie objętości zwiększa stężenie gazu $\\ce{X}$ $3$-krotnie ($[\\ce{X}]_2 = 3[\\ce{X}]_1$), dlatego szybkość wzrośnie $3^2 =$ <strong>$9$-krotnie</strong>.",
            rubricChecklist: [
              "poprawnie określono całkowity rząd reakcji równy $2$",
              "uwzględniono zerowy wpływ zmiany stężenia $\\ce{Y}$ oraz $3$-krotny wzrost stężenia $\\ce{X}$",
              "poprawnie obliczono $9$-krotny wzrost szybkości reakcji",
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
        estimatedMinutes: 22,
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
          "Prawo działania mas dla Kc i Kp z pominięciem ciał stałych i czystego rozpuszczalnika, iloraz reakcyjny Q vs K, algorytm tabelkowy ICE ze stopniem przereagowania α oraz analiza bodźców w regule przekory (w tym gaz szlachetny przy V = const i p = const).",
        coreExplanation: [
          "W reakcji odwracalnej w układzie zamkniętym stan <strong>równowagi dynamicznej</strong> osiągany jest w chwili zrównania szybkości reakcji wprost i odwrotnej ($v_{\\rightarrow} = v_{\\leftarrow}$), gdy makroskopowe stężenia i ciśnienia cząstkowe przestają ulegać zmianie. Zgodnie z prawem działania mas dla reakcji $a\\,\\ce{A} + b\\,\\ce{B} <=> c\\,\\ce{C} + d\\,\\ce{D}$ zapisujemy <strong>stężeniową stałą równowagi ($K_c$)</strong> lub dla gazów <strong>ciśnieniową stałą równowagi ($K_p$)</strong>. Żelazna zasada CKE: do wyrażeń na $K_c$ i $K_p$ wpisujemy wyłącznie składniki gazowe ($\\text{g}$) i rozpuszczone ($\\text{aq}$) — <strong>nigdy nie wpisujemy czystych ciał stałych</strong> ($\\ce{CaCO3(s), C(s)}$) ani <strong>czystego rozpuszczalnika w nadmiarze</strong> ($\\ce{H2O(l)}$ w rozcieńczonym roztworze wodnym). Odwrócenie równania zamienia $K$ na $1/K$, pomnożenie przez $n$ podnosi $K$ do potęgi $n$, a zależność między stałymi dla gazów wyraża wzór $K_p = K_c(RT)^{\\Delta n_{\\text{gaz}}}$, gdzie $\\Delta n_{\\text{gaz}} = n_{\\text{prod, gaz}} - n_{\\text{substr, gaz}}$. $$[Stała Kc, Kp oraz relacja Kp z Kc | pomijamy ciała stałe i czysty rozpuszczalnik]\\ce{CaCO3(s) <=> CaO(s) + CO2(g)}:\\; K_c = [\\ce{CO2}],\\; K_p = p_{\\ce{CO2}}; \\qquad K_p = K_c(RT)^{\\Delta n_{\\text{gaz}}}$$",
          "Aby sprawdzić, czy układ niebędący jeszcze w równowadze pobiegnie samorzutnie w prawo, czy w lewo, obliczamy <strong>iloraz reakcyjny ($Q_c$)</strong> mający identyczną postać matematyczną jak $K_c$, lecz dla stężeń chwilowych (początkowych). Jeżeli <strong>$Q_c \\lt K_c$</strong>, w mieszaninie jest za mało produktów względem równowagi i przeważa reakcja wprost (układ dąży w prawo); jeżeli <strong>$Q_c = K_c$</strong>, układ znajduje się w stanie równowagi; jeżeli <strong>$Q_c \\gt K_c$</strong>, nadmiar produktów wymusza przebieg reakcji odwrotnej (w lewo). Wartość liczbową $Q_c$ porównujesz bezpośrednio z $K_c$ po przeliczeniu podanych moli na stężenia molowe ($c = n/V$). $$[Przewidywanie kierunku reakcji za pomocą ilorazu reakcyjnego Qc | Q vs K]Q_c \\lt K_c \\Rightarrow \\text{reakcja biegnie w prawo (}\\rightarrow\\text{)}, \\qquad Q_c = K_c \\Rightarrow \\text{równowaga}, \\qquad Q_c \\gt K_c \\Rightarrow \\text{reakcja biegnie w lewo (}\\leftarrow\\text{)}$$",
          "Wszystkie zadania rachunkowe z równowagi rozwiązuj przy użyciu trzywierszowej <strong>tabeli ICE</strong> (<em>Początek – Zmiana – Równowaga</em>) w <strong>stężeniach molowych ($\\text{mol/dm}^3$)</strong>! Gdy w treści podano liczby moli oraz objętość reaktora $V \\neq 1\\text{ dm}^3$, <strong>obowiązkowo podziel wszystkie mole przez $V$ przed podstawieniem do $K_c$</strong> (tylko gdy $\\Delta n_{\\text{gaz}} = 0$, objętości skracają się w ułamku, ale praca na stężeniach eliminuje błędy w 100% zadań). <strong>Stopień przereagowania ($\\alpha$)</strong> substratu $\\ce{A}$ definiujemy jako stosunek ilości przereagowanej do początkowej: $\\alpha = \\frac{\\Delta n_{\\text{A}}}{n_{\\text{A},0}} = \\frac{\\Delta[\\ce{A}]}{[\\ce{A}]_0}$ (często w procentach). Przykładowo dla $\\ce{H2(g) + I2(g) <=> 2HI(g)}$ przy $[\\ce{H2}]_0 = [\\ce{I2}]_0 = 1{,}0\\text{ mol/dm}^3$ i $\\alpha = 80\\%$: w wierszu zmiany wpisujemy $-0{,}8$, $-0{,}8$ oraz $+1{,}6$, co daje $[\\ce{HI}]_{\\text{rów}} = 1{,}6\\text{ mol/dm}^3$ i $K_c = \\frac{1{,}6^2}{0{,}2 \\cdot 0{,}2} = 64$. $$[Tabela ICE oraz związek zmiany x ze stopniem przereagowania α | obowiązkowe stężenia c = n/V]\\alpha = \\frac{\\Delta[\\ce{A}]}{[\\ce{A}]_0} \\cdot 100\\%, \\qquad \\ce{H2 + I2 <=> 2HI}\\;(\\alpha = 80\\%):\\; K_c = \\frac{(1{,}6)^2}{0{,}2 \\cdot 0{,}2} = 64$$",
          "Zgodnie z <strong>regułą przekory Le Chateliera–Brauna</strong> układ w równowadze odpowiada na bodziec zewnętrzny w taki sposób, aby osłabić skutek tego bodźca. Dodanie substratu lub usunięcie produktu przesuwa równowagę w prawo (ale <strong>stała $K_c$ pozostaje bez zmian!</strong>). Sprężenie układu gazowego (wzrost ciśnienia przez zmniejszenie objętości $V$) przesuwa równowagę w stronę o <strong>mniejszej sumie moli składników gazowych</strong>; gdy $\\Delta n_{\\text{gaz}} = 0$, zmiana ciśnienia/objętości nie przesuwa równowagi. Klasyczna pułapka maturalna dotyczy wtłoczenia obojętnego gazu szlachetnego ($\\ce{Ar, He}$): przy <strong>stałej objętości ($V = \\text{const}$)</strong> stężenia i ciśnienia cząstkowe reagentów nie zmieniają się, więc równowaga nie ulega przesunięciu; przy <strong>stałym ciśnieniu ($p = \\text{const}$)</strong> gaz szlachetny zwiększa objętość naczynia (rozcieńcza reagenty), przesuwając równowagę w stronę <strong>większej liczby moli gazów</strong>! <strong>Jedynym czynnikiem zmieniającym wartość stałej $K_c$ (i $K_p$) jest temperatura</strong>: ogrzewanie przesuwa równowagę w stronę reakcji endotermicznej ($\\Delta H \\gt 0$). $$[Reguła przekory dla syntezy amoniaku i pułapka z gazem szlachetnym | tylko T zmienia Kc]\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}\\;(\\Delta H = -92\\text{ kJ}):\\; p\\uparrow \\Rightarrow \\text{w prawo}\\;(K_c = \\text{const}),\\; T\\uparrow \\Rightarrow \\text{w lewo}\\;(K_c\\downarrow)$$",
        ],
        workedExamples: [
          {
            title: "Tabela ICE, objętość V ≠ 1 dm³ i stopień przereagowania α",
            taskPrompt:
              "Do reaktora o pojemności $V = 2{,}0\\text{ dm}^3$ wprowadzono $1{,}00\\text{ mol}$ gazowego $\\ce{PCl5}$. W temperaturze $500\\text{ K}$ ustaliła się równowaga $\\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$, a stopień przereagowania $\\ce{PCl5}$ wyniósł $\\alpha = 50\\%$. Oblicz stężenia równowagowe wszystkich gazów oraz stałą równowagi $K_c$ w temperaturze $500\\text{ K}$.",
            givenAndEquation:
              "$\\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$; $V = 2{,}0\\text{ dm}^3$; $n_0(\\ce{PCl5}) = 1{,}00\\text{ mol}$; $\\alpha = 0{,}50$.",
            steps: [
              "Przelicz mole na stężenia początkowe (wiersz I): $[\\ce{PCl5}]_0 = \\frac{1{,}00\\text{ mol}}{2{,}0\\text{ dm}^3} = 0{,}50\\text{ mol/dm}^3$; $[\\ce{PCl3}]_0 = 0$; $[\\ce{Cl2}]_0 = 0$.",
              "Wyznacz wiersz zmiany (C) ze stopnia przereagowania $\\alpha = 0{,}50$: ubywa $x = 0{,}50 \\cdot 0{,}50 = 0{,}25\\text{ mol/dm}^3$ $\\ce{PCl5}$, a w stosunku 1:1:1 powstaje po $+0{,}25\\text{ mol/dm}^3$ $\\ce{PCl3}$ i $\\ce{Cl2}$.",
              "Odczytaj wiersz równowagi (E): $[\\ce{PCl5}] = 0{,}50 - 0{,}25 = 0{,}25\\text{ mol/dm}^3$, $[\\ce{PCl3}] = 0{,}25\\text{ mol/dm}^3$, $[\\ce{Cl2}] = 0{,}25\\text{ mol/dm}^3$.",
              "Podstaw stężenia równowagowe do wyrażenia na stałą równowagi: $K_c = \\frac{[\\ce{PCl3}][\\ce{Cl2}]}{[\\ce{PCl5}]} = \\frac{0{,}25 \\cdot 0{,}25}{0{,}25} = 0{,}25$.",
            ],
            finalAnswer:
              "Stężenia równowagowe wynoszą po <strong>$0{,}25\\text{ mol/dm}^3$</strong> dla każdego z trzech gazów, a stała równowagi wynosi <strong>$K_c = 0{,}25$</strong>.",
          },
          {
            title: "Wykorzystanie ilorazu reakcyjnego Q i tabeli ICE do wyznaczenia składu końcowego",
            taskPrompt:
              "Dla reakcji $\\ce{H2(g) + I2(g) <=> 2 HI(g)}$ w temperaturze $700\\text{ K}$ stała równowagi wynosi $K_c = 64$. Do reaktora o pojemności $2{,}0\\text{ dm}^3$ wprowadzono $0{,}20\\text{ mol}$ $\\ce{H2}$, $0{,}20\\text{ mol}$ $\\ce{I2}$ oraz $0{,}40\\text{ mol}$ $\\ce{HI}$. Określ kierunek przebiegu reakcji do stanu równowagi i oblicz stężenie równowagowe $\\ce{HI}$.",
            givenAndEquation:
              "$K_c = \\frac{[\\ce{HI}]^2}{[\\ce{H2}][\\ce{I2}]} = 64$; stężenia początkowe: $[\\ce{H2}]_0 = 0{,}10$, $[\\ce{I2}]_0 = 0{,}10$, $[\\ce{HI}]_0 = 0{,}20\\text{ mol/dm}^3$.",
            steps: [
              "Oblicz iloraz reakcyjny $Q_c$: $Q_c = \\frac{0{,}20^2}{0{,}10 \\cdot 0{,}10} = \\frac{0{,}04}{0{,}01} = 4$. Ponieważ $Q_c = 4 \\lt K_c = 64$, reakcja biegnie w prawo (przybywa $\\ce{HI}$, ubywa $\\ce{H2}$ i $\\ce{I2}$).",
              "Zapisz wiersz równowagi (E) w tabeli ICE: $[\\ce{H2}] = 0{,}10 - x$, $[\\ce{I2}] = 0{,}10 - x$, $[\\ce{HI}] = 0{,}20 + 2x$.",
              "Rozwiąż równanie równowagowe przez spierwiastkowanie obu stron: $\\frac{(0{,}20 + 2x)^2}{(0{,}10 - x)^2} = 64 \\Rightarrow \\frac{0{,}20 + 2x}{0{,}10 - x} = 8 \\Rightarrow 0{,}20 + 2x = 0{,}80 - 8x \\Rightarrow 10x = 0{,}60 \\Rightarrow x = 0{,}060\\text{ mol/dm}^3$.",
              "Oblicz stężenie równowagowe $\\ce{HI}$: $[\\ce{HI}] = 0{,}20 + 2\\cdot 0{,}060 = 0{,}32\\text{ mol/dm}^3$.",
            ],
            finalAnswer:
              "Ponieważ $Q_c = 4 \\lt K_c = 64$, układ przesuwa się <strong>w prawo (synteza $\\ce{HI}$)</strong>, a końcowe stężenie równowagowe jodowodoru wynosi <strong>$[\\ce{HI}] = 0{,}32\\text{ mol/dm}^3$</strong>.",
          },
        ],
        comparisonMatrix: {
          title: "Odpowiedź układu w równowadze na bodźce zewnętrzne (reguła przekory CKE)",
          headers: [
            "Bodziec zewnętrzny",
            "Kierunek przesunięcia równowagi",
            "Zmiana wartości Kc i Kp",
            "Komentarz egzaminacyjny CKE",
          ],
          rows: [
            [
              "Dodanie substratu lub usunięcie produktu ($T = \\text{const}$)",
              "W prawo (ku produktom)",
              "Bez zmian ($K = \\text{const}$)",
              "Zmieniają się stężenia poszczególnych składników, lecz iloraz $Q_c$ powraca do tego samego $K_c$",
            ],
            [
              "Wzrost ciśnienia przez zmniejszenie objętości $V$ ($T = \\text{const}$)",
              "W stronę mniejszej liczby moli gazów (brak zmian, gdy $\\Delta n_{\\text{gaz}} = 0$)",
              "Bez zmian ($K = \\text{const}$)",
              "Zliczaj wyłącznie współczynniki reagentów gazowych ($\\text{g}$), pomijając ciała stałe ($\\text{s}$) i ciecze ($\\text{l}$)",
            ],
            [
              "Dodatek gazu szlachetnego ($\ce{Ar, He}$)",
              "Przy $V = \\text{const}$: brak przesunięcia; przy $p = \\text{const}$: w stronę większej liczby moli gazów",
              "Bez zmian ($K = \\text{const}$)",
              "Przy $V = \\text{const}$ ciśnienia cząstkowe reagentów nie ulegają zmianie!",
            ],
            [
              "Podwyższenie temperatury ($T\\uparrow$)",
              "W stronę reakcji endotermicznej ($\\Delta H \\gt 0$)",
              "<strong>Zmienia się</strong> ($K\\uparrow$ dla $\\Delta H \\gt 0$; $K\\downarrow$ dla $\\Delta H \\lt 0$)",
              "Temperatura jest jedynym czynnikiem zmieniającym wartość liczbową stałych $K_c$ i $K_p$",
            ],
            [
              "Dodanie katalizatora",
              "Brak przesunięcia równowagi",
              "Bez zmian ($K = \\text{const}$)",
              "Katalizator zwiększa $v_{\\rightarrow}$ i $v_{\\leftarrow}$ dokładnie tyle samo razy, przyspieszając tylko dojście do równowagi",
            ],
          ],
          caption:
            "Zawsze odróżniaj przesunięcie położenia równowagi (zmianę stężeń) od zmiany stałej równowagi K (wyłącznie przy zmianie T).",
        },
        methodologyBox: {
          title: "Doświadczenie CKE: Badanie wpływu stężenia reagentów na przesunięcie równowagi w układzie Fe³⁺ / SCN⁻",
          scenario:
            "Do zlewki z roztworem roboczym otrzymanym przez zmieszanie $20\\text{ cm}^3$ rozcieńczonego $\\ce{FeCl3(aq)}$ i $20\\text{ cm}^3$ $\\ce{KSCN(aq)}$ o krwistoczerwonej barwie (równowaga $\\ce{Fe^3+(aq) + 3 SCN-(aq) <=> [Fe(SCN)3](aq)}$) rozlano po $5\\text{ cm}^3$ do trzech probówek. Probówkę 1 pozostawiono jako wzorzec, do probówki 2 dodano kilka kryształków $\\ce{KSCN(s)}$, a do probówki 3 dodano kilka kropel stężonego roztworu $\\ce{NaOH(aq)}$.",
          researchProblem:
            "W jaki sposób dodanie jonu wspólnego oraz wytrącenie jednego z substratów wpływają na położenie stanu równowagi kompleksowania żelaza(III)?",
          hypothesis:
            "Zwiększenie stężenia jonów tiocyjanianowych SCN⁻ przesuwa równowagę w prawo (pogłębia barwę roztworu), natomiast związanie jonów Fe³⁺ przez jony OH⁻ przesuwa równowagę w lewo (odbarwia roztwór).",
          independentVariable:
            "Dodatek odczynnika modyfikującego stężenie substratów ($\\ce{KSCN}$ zwiększający $[\\ce{SCN-}]$ vs $\\ce{NaOH}$ wiążący $\\ce{Fe^3+}$).",
          dependentVariable:
            "Zmiana intensywności krwistoczerwonego zabarwienia roztworu kompleksu $\\ce{[Fe(SCN)3](aq)}$ oraz pojawienie się osadu wodorotlenku.",
          controlSetup:
            "Probówka 1 z wyjściowym roztworem równowagowym bez żadnych dodatków (służy do wizualnego porównania odcienia barwy czerwonej).",
          expectedConclusion:
            "Obserwacja: W probówce 2 krwistoczerwone zabarwienie wyraźnie ciemnieje względem probówki kontrolnej 1; w probówce 3 czerwona barwa zanika i wytrąca się brunatny osad $\\ce{Fe(OH)3 v}$. Wniosek: Zgodnie z regułą przekory wzrost $[\\ce{SCN-}]$ przesuwa równowagę w prawo (wzrost $[\\ce{Fe(SCN)3}]$), a usunięcie $\\ce{Fe^3+}$ w postaci osadu przesuwa równowagę w lewo (rozpad kompleksu), przy czym stała $K_c$ w stałej temperaturze nie ulega zmianie.",
        },
        keyTakeaways: [
          "Wartość stałej równowagi $K_c$ (i $K_p$) zależy wyłącznie od temperatury — zmiana stężenia, ciśnienia czy dodatek katalizatora nie zmieniają $K_c$.",
          "Do wyrażenia na $K_c$ wpisujemy tylko gazy i składniki rozpuszczone; zawsze pomijamy czyste ciała stałe ($\\ce{C(s), CaCO3(s)}$) i czystą wodę jako rozpuszczalnik.",
          "Przed podstawieniem do $K_c$ (gdy $\\Delta n_{\\text{gaz}} \\neq 0$) zawsze przelicz mole z tabeli ICE na stężenia molowe, dzieląc przez objętość reaktora $V$.",
          "Iloraz reakcyjny $Q_c \\lt K_c$ oznacza samorzutny bieg reakcji w prawo, a $Q_c \\gt K_c$ — bieg w lewo.",
          "Dodatek gazu szlachetnego przy $V = \\text{const}$ nie przesuwa równowagi, a przy $p = \\text{const}$ zwiększa objętość i przesuwa układ w stronę większej liczby moli gazów.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Dla reakcji N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) dodanie wodoru do układu w stałej temperaturze zwiększa stałą równowagi Kc.",
            correctAnswer:
              "Dodanie $\\ce{H2}$ przesuwa stan równowagi w prawo (wzrasta ilość $\\ce{NH3}$, spada ilość $\\ce{N2}$), lecz <strong>wartość stałej równowagi $K_c$ pozostaje dokładnie taka sama</strong>, ponieważ nie zmieniła się temperatura.",
            examinerReason:
              "Mylenie przesunięcia położenia równowagi (zmiany stężeń poszczególnych reagentów) ze zmianą samej stałej $K_c$ zależnej wyłącznie od $T$.",
          },
          {
            wrongAnswer:
              "W równaniu heterogenicznym C(s) + CO₂(g) ⇌ 2 CO(g) stała równowagi wynosi Kc = [CO]² / ([C]·[CO₂]).",
            correctAnswer:
              "Stałe stężenie czystego węgla stałego $\\ce{C(s)}$ jest włączone w stałą równowagi, więc poprawne wyrażenie ma postać <strong>$K_c = \\frac{[\\ce{CO}]^2}{[\\ce{CO2}]}$</strong> (z pominięciem ciała stałego).",
            examinerReason:
              "Umieszczenie stężenia czystego ciała stałego w wyrażeniu na stałą równowagi automatycznie odbiera punkt za prawo działania mas.",
          },
          {
            wrongAnswer:
              "Wtłoczenie obojętnego helu do reaktora o stałej objętości zawierającego układ N₂O₄(g) ⇌ 2 NO₂(g) podnosi ciśnienie całkowite i przesuwa równowagę w lewo.",
            correctAnswer:
              "Przy <strong>stałej objętości ($V = \\text{const}$)</strong> dodanie obojętnego helu nie zmienia stężeń molowych ani ciśnień cząstkowych $\\ce{N2O4}$ i $\\ce{NO2}$, dlatego <strong>stan równowagi nie ulega przesunięciu</strong>.",
            examinerReason:
              "Utożsamianie wzrostu ciśnienia całkowitego przez dodatek gazu obojętnego ze wzrostem ciśnień cząstkowych reagentów lub zmniejszeniem objętości.",
          },
          {
            wrongAnswer:
              "W zadaniu z reaktorem o pojemności 2 dm³ wstawiam do wzoru na Kc bezpośrednio równowagowe liczby moli dla reakcji N₂ + 3 H₂ ⇌ 2 NH₃.",
            correctAnswer:
              "Ponieważ $\\Delta n_{\\text{gaz}} = 2 - 4 = -2 \\neq 0$, objętość nie skraca się w ułamku — przed podstawieniem do $K_c$ <strong>koniecznie podziel wszystkie liczby moli przez $V = 2{,}0\\text{ dm}^3$</strong>, aby uzyskać stężenia molowe.",
            examinerReason:
              "Podstawienie moli zamiast stężeń molowych do stałej $K_c$ przy $\\Delta n_{\\text{gaz}} \\neq 0$ daje błędny wynik liczbowy ($4$-krotny błąd przy $V = 2\\text{ dm}^3$).",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m4-l4-tf-1",
            type: "tf",
            statement:
              "Dla endotermicznej reakcji CaCO₃(s) ⇌ CaO(s) + CO₂(g) (ΔH > 0) podwyższenie temperatury zwiększa wartość stałej równowagi Kc oraz zwiększa stężenie równowagowe tlenku węgla(IV).",
            isTrue: true,
            explanation:
              "Prawda — według reguły przekory ogrzanie układu wspiera proces endotermiczny ($\\Delta H > 0$, czyli w prawo), co zwiększa $K_c = [\\ce{CO2}]$.",
          },
          {
            id: "chem-m4-l4-tf-2",
            type: "tf",
            statement:
              "Dla reakcji gazowej H₂(g) + I₂(g) ⇌ 2 HI(g) stała ciśnieniowa Kp jest zawsze liczbowo równa stałej stężeniowej Kc w każdej temperaturze.",
            isTrue: true,
            explanation:
              "Prawda — w tym równaniu $\\Delta n_{\\text{gaz}} = 2 - (1 + 1) = 0$, więc $K_p = K_c(RT)^0 = K_c$.",
          },
          {
            id: "chem-m4-l4-mcq-1",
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
            id: "chem-m4-l4-open-1",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Do reaktora o pojemności 2,0 dm³ wprowadzono 0,80 mol gazu A i 0,80 mol gazu B. Po ustaleniu się równowagi w temperaturze T dla reakcji A(g) + B(g) ⇌ 2 C(g) stwierdzono, że przereagowało 50% substancji A. Oblicz wartość stałej równowagi Kc tej reakcji w temperaturze T.",
            modelAnswer:
              "Stężenia początkowe: $[\\ce{A}]_0 = [\\ce{B}]_0 = \\frac{0{,}80}{2{,}0} = 0{,}40\\text{ mol/dm}^3$. Skoro przereagowało $50\\%$ substancji A, to $\\Delta[\\ce{A}] = \\Delta[\\ce{B}] = 0{,}20\\text{ mol/dm}^3$, a powstaje $\\Delta[\\ce{C}] = 2 \\cdot 0{,}20 = 0{,}40\\text{ mol/dm}^3$. Stężenia równowagowe: $[\\ce{A}] = 0{,}20$, $[\\ce{B}] = 0{,}20$, $[\\ce{C}] = 0{,}40\\text{ mol/dm}^3$. Stąd $K_c = \\frac{[\\ce{C}]^2}{[\\ce{A}][\\ce{B}]} = \\frac{0{,}40^2}{0{,}20 \\cdot 0{,}20} = \\frac{0{,}16}{0{,}04} =$ <strong>$4{,}0$</strong>.",
            rubricChecklist: [
              "poprawnie wyznaczono ilości lub stężenia równowagowe reagentów ($n_{\\text{A}} = n_{\\text{B}} = 0{,}40\\text{ mol}$, $n_{\\text{C}} = 0{,}80\\text{ mol}$ lub stężenia $0{,}20;\\;0{,}20;\\;0{,}40\\text{ mol/dm}^3$)",
              "zapisano poprawne wyrażenie na stałą równowagi $K_c = \\frac{[\\ce{C}]^2}{[\\ce{A}]\\cdot[\\ce{B}]}$",
              "otrzymano prawidłową bezwymiarową wartość $K_c = 4$ (lub $4{,}0$)",
            ],
          },
          {
            id: "chem-m4-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "W temperaturze T w reaktorze o pojemności 1,0 dm³ dla reakcji 2 NO(g) + O₂(g) ⇌ 2 NO₂(g) w stanie równowagi stwierdzono: [NO] = 0,20 mol/dm³, [O₂] = 0,10 mol/dm³ oraz [NO₂] = 0,40 mol/dm³. Oblicz stałą Kc oraz początkowe stężenia NO i O₂ (zakładając brak NO₂ na początku).",
            modelAnswer:
              "Stała równowagi: $K_c = \\frac{[\\ce{NO2}]^2}{[\\ce{NO}]^2[\\ce{O2}]} = \\frac{0{,}40^2}{0{,}20^2 \\cdot 0{,}10} = \\frac{0{,}16}{0{,}0040} =$ <strong>$40$</strong>. Ponieważ powstało $0{,}40\\text{ mol/dm}^3$ $\\ce{NO2}$, zgodnie ze stechiometrią przereagowało $0{,}40\\text{ mol/dm}^3$ $\\ce{NO}$ oraz $0{,}20\\text{ mol/dm}^3$ $\\ce{O2}$. Stężenia początkowe wynosiły: <strong>$[\\ce{NO}]_0 = 0{,}20 + 0{,}40 = 0{,}60\\text{ mol/dm}^3$</strong> i <strong>$[\\ce{O2}]_0 = 0{,}10 + 0{,}20 = 0{,}30\\text{ mol/dm}^3$</strong>.",
            rubricChecklist: [
              "poprawnie zapisano i obliczono stałą równowagi $K_c = 40$",
              "poprawnie powiązano przyrost $\\Delta[\\ce{NO2}] = 0{,}40$ z ubytkami $\\Delta[\\ce{NO}] = 0{,}40$ i $\\Delta[\\ce{O2}] = 0{,}20\\text{ mol/dm}^3$",
              "obliczono prawidłowe stężenia początkowe: $[\\ce{NO}]_0 = 0{,}60$ i $[\\ce{O2}]_0 = 0{,}30\\text{ mol/dm}^3$",
            ],
          },
          {
            id: "chem-m4-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Rozstrzygnij i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "W cylindrze z ruchomym tłokiem (utrzymującym stałe ciśnienie p = const i stałą temperaturę T = const) ustalono stan równowagi reakcji 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g). Rozstrzygnij, jak zmieni się równowagowa liczba moli SO₃ po wtłoczeniu do cylindra obojętnego azotu (N₂), i uzasadnij odpowiedź.",
            modelAnswer:
              "Równowagowa liczba moli $\\ce{SO3}$ <strong>zmaleje</strong> (równowaga przesunie się w lewo). Przy <strong>stałym ciśnieniu i stałej temperaturze</strong> wtłoczenie obojętnego azotu zwiększa całkowitą objętość układu gazowego, co zmniejsza ciśnienia cząstkowe i stężenia molowe reagentów. Zgodnie z regułą przekory układ przeciwdziała spadkowi stężeń, przesuwając się w stronę <strong>większej liczby moli gazów</strong> ($2 \\rightarrow 3$ mole, czyli w lewo).",
            rubricChecklist: [
              "poprawnie rozstrzygnięto, że liczba moli $\\ce{SO3}$ zmaleje (przesunięcie w lewo)",
              "wskazano wzrost objętości reaktora przy $p = \\text{const}$ i spadek ciśnień cząstkowych/stężeń reagentów",
              "powiązano kierunek przesunięcia z większą sumą moli gazów po stronie substratów ($3 \\gt 2$)",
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
