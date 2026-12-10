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
        estimatedMinutes: 19,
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
          "Mechanizm obniżania energii aktywacji przez kompleks ES (indukowane dopasowanie), budowa holoenzymu, interpretacja Vmax i stałej Michaelisa Km, inhibicja kompetycyjna vs niekompetycyjna oraz regulacja allosteryczna i krzywe pH/temperatury.",
        coreExplanation: [
          "<strong>Enzymy</strong> są wysoce swoistymi biokatalizatorami (głównie białkowymi, choć znane są także katalityczne RNA — rybozymy), które wielokrotnie przyspieszają osiąganie stanu równowagi reakcji przez obniżenie jej <strong>energii aktywacji ($E_a$)</strong>. Przyłączenie substratu ($S$) do centrum aktywnego enzymu ($E$) tworzy krótkotrwały <strong>kompleks enzym–substrat ($ES$)</strong>, w którym następuje stabilizacja stanu przejściowego i osłabienie wiązań chemicznych substratu — kluczowy jest tu <strong>model indukowanego dopasowania (Koshlanda)</strong>, zgodnie z którym wiązanie substratu indukuje precyzyjną zmianę konformacji centrum aktywnego, w przeciwieństwie do sztywnego modelu klucza i zamka. Enzym nigdy nie zmienia entalpii swobodnej ($\\Delta G$), kierunkowości ani końcowego bilansu produktu reakcji oraz nie ulega trwałemu zużyciu.",
          "Wiele enzymów wymaga do aktywności katalitycznej obecności części niebiałkowej. Sama część białkowa to katalitycznie nieaktywny <strong>apoenzym</strong>, który odpowiada za swoistość substratową i wiązanie substratu; dopiero po połączeniu z częścią niebiałkową powstaje czynny <strong>holoenzym</strong>. Częścią niebiałkową może być nieorganiczny <strong>kofaktor</strong> (jony metali, np. $\\text{Mg}^{2+}$ stabilizujący ATP dla kinaz i polimeraz DNA, $\\text{Zn}^{2+}$ w anhydrazie węglanowej) lub związek organiczny: luźno i przejściowo wiążący się <strong>koenzym</strong> będący przenośnikiem elektronów lub grup funkcyjnych (np. $\\text{NAD}^+$, $\\text{FAD}$, koenzym A — pochodne witamin z grupy B) albo trwale, często kowalencyjnie związana z apoenzymem <strong>grupa prostetyczna</strong> (np. hem w katalazie i peroksydazie lub biotyna w karboksylazach).",
          "W kinetyce Michaelisa–Menten szybkość reakcji enzymatycznej ($v$) rośnie hiperbolicznie wraz ze wzrostem stężenia substratu $[S]$ jedynie do momentu pełnego wysycenia wszystkich centrów aktywnych dostępnych cząsteczek enzymu — jest to <strong>szybkość maksymalna ($V_{\\max}$)</strong>, którą można zwiększyć wyłącznie przez podniesienie stężenia samego enzymu. Miarą powinowactwa enzymu do substratu jest <strong>stała Michaelisa ($K_m$)</strong>, definiowana jako stężenie substratu, przy którym szybkość reakcji osiąga dokładnie $\\frac{1}{2} V_{\\max}$. Zależność jest odwrotna: im <strong>mniejsza wartość $K_m$</strong>, tym <strong>większe powinowactwo</strong> enzymu do substratu (np. heksokinaza w mięśniach o niskim $K_m \\approx 0{,}1\\text{ mmol/dm}^3$ pracuje z pełną mocą już na czczo, podczas gdy glukokinaza wątrobowa o wysokim $K_m \\approx 10\\text{ mmol/dm}^3$ wychwytuje nadmiar glukozy dopiero po posiłku).",
          "Odwracalne inhibitory rozróżnia się jednoznacznie na wykresach $v([S])$: <strong>inhibitor kompetycyjny</strong> ma budowę przestrzenną zbliżoną do substratu i konkuruje z nim o to samo centrum aktywne, przez co rośnie pozorna wartość $K_m$ (spada pozorne powinowactwo), natomiast <strong>$V_{\\max}$ pozostaje niezmienione</strong>, ponieważ duży nadmiar substratu wypiera inhibitor z centrum aktywnego (np. etanol wypiera metanol z dehydrogenazy alkoholowej). <strong>Inhibitor niekompetycyjny</strong> wiąże się poza centrum aktywnym (zarówno z wolnym $E$, jak i z kompleksem $ES$), deformując konformację centrum aktywnego — w efekcie <strong>$V_{\\max}$ maleje</strong> (część cząsteczek enzymu jest wyłączona z katalizy), a $K_m$ dla pozostałych aktywnych cząsteczek nie ulega zmianie i nadmiar substratu nie znosi inhibicji. W regulacji szlaków metabolicznych dominuje natomiast <strong>inhibicja allosteryczna na zasadzie ujemnego sprzężenia zwrotnego</strong>: produkt końcowy szlaku wiąże się z miejscem allosterycznym pierwszego lub kluczowego enzymu regulatorowego (np. fosfofruktokinazy w glikolizie czy dehydratazy treoninowej), stabilizując formę nieaktywną T i dając sigmoidalną krzywą wysycenia.",
          "Wpływ temperatury i pH na aktywność enzymów ma przebieg krzywych z wyraźnym optimum. Wzrost temperatury początkowo zwiększa energię kinetyczną i częstość efektywnych zderzeń $E + S$, lecz powyżej ok. 45–50 °C u większości enzymów ssaków zrywają się słabe wiązania wodorowe, jonowe i oddziaływania hydrofobowe, co prowadzi do nieodwracalnej <strong>denaturacji termicznej</strong> (wyjątek stanowią enzymy organizmów termofilnych o gęstych mostkach disiarczkowych i wiązaniach jonowych, jak <strong>polimeraza <em>Taq</em></strong> z <em>Thermus aquaticus</em> o optimum ok. 72 °C i odporności na 95 °C w PCR). Obniżenie temperatury do 0–4 °C nie denaturuje białka, lecz odwracalnie hamuje szybkość reakcji. Zmiana <strong>pH</strong> modyfikuje stan jonizacji (ładunek) grup funkcyjnych łańcuchów bocznych aminokwasów centrum aktywnego i substratu, prowadząc poza wąskim optimum do spadku aktywności i denaturacji — stąd <strong>pepsyna</strong> w żołądku ma optimum przy pH ≈ 1,5–2,0, <strong>amylaza ślinowa</strong> przy pH ≈ 6,8–7,0, a <strong>trypsyna</strong> w dwunastnicy przy pH ≈ 8,0.",
        ],
        comparisonMatrix: {
          title:
            "Porównanie typów odwracalnej inhibicji enzymatycznej w zadaniach CKE",
          headers: [
            "Cecha kinetyczna / mechanizm",
            "Inhibicja kompetycyjna",
            "Inhibicja niekompetycyjna",
            "Inhibicja allosteryczna (sprzężenie zwrotne)",
          ],
          rows: [
            [
              "Miejsce wiązania inhibitora",
              "Centrum aktywne enzymu (konkurencja z substratem)",
              "Miejsce poza centrum aktywnym (wiązanie z E lub ES)",
              "Odrębne miejsce allosteryczne na podjednostce regulatorowej",
            ],
            [
              "Podobieństwo do substratu",
              "Tak — inhibitor jest analogiem strukturalnym substratu",
              "Nie — brak podobieństwa przestrzennego do substratu",
              "Nie — efektorem jest zwykle produkt końcowy szlaku lub ATP/cytrynian",
            ],
            [
              "Wpływ na szybkość maksymalną Vmax",
              "Bez zmian (Vmax osiągalne przy dużym [S])",
              "Maleje (spadek puli katalitycznie sprawnego enzymu)",
              "Przesunięcie równowagi konformacyjnej R ↔ T (spadek aktywności)",
            ],
            [
              "Wpływ na stałą Michaelisa Km",
              "Pozorne Km rośnie (spada pozorne powinowactwo do S)",
              "Bez zmian (nie zmienia powinowactwa czynnych centrów)",
              "Krzywa sigmoidalna (rośnie K0,5 dla substratu przy stabilizacji formy T)",
            ],
            [
              "Skutek dużego nadmiaru substratu [S]",
              "Znosi inhibicję — substrat wypiera inhibitor",
              "Nie znosi inhibicji — wykres pozostaje poniżej krzywej kontrolnej",
              "Nadmiar substratu może częściowo przesunąć równowagę ku formie R",
            ],
            [
              "Przykład maturalny / medyczny",
              "Etanol wypierający metanol z dehydrogenazy alkoholowej; sulfonamidy",
              "Jony metali ciężkich (Hg²⁺, Pb²⁺) lub odwracalne ligandy deformujące centrum",
              "Hamowanie fosfofruktokinazy (PFK) przez wysoki poziom ATP i cytrynianu",
            ],
          ],
          caption:
            "Wskazówka CKE: na wykresie v([S]) krzywa z inhibitorem kompetycyjnym dąży do tego samego pułapu Vmax co próba kontrolna, natomiast krzywa z inhibitorem niekompetycyjnym wypłaszcza się wyraźnie niżej.",
        },
        methodologyBox: {
          title:
            "Wpływ temperatury oraz denaturacji termicznej na aktywność katalazy w ekstrakcie z bulwy ziemniaka",
          scenario:
            "Przygotowano 4 probówki z jednakową objętością świeżego homogenatu z bulwy ziemniaka (źródło katalazy) i umieszczono je na 10 min w łaźniach wodnych o temperaturach: 1) 4 °C, 2) 37 °C, 3) 95 °C, 4) 95 °C, po czym probówkę nr 4 ostudzono do 37 °C. Następnie do wszystkich probówek dodano po 2 cm³ 3-procentowego roztworu nadtlenku wodoru (H₂O₂) o jednakowym pH 7,0 i zmierzono objętość wydzielonego gazu (O₂) w ciągu 60 sekund.",
          researchProblem:
            "Czy temperatura inkubacji wpływa na aktywność katalityczną katalazy oraz czy skutki działania temperatury 95 °C są odwracalne po schłodzeniu enzymu?",
          hypothesis:
            "Katalaza wykazuje najwyższą aktywność w temperaturze 37 °C, natomiast ogrzanie enzymu do 95 °C powoduje nieodwracalną utratę aktywności nawet po ponownym ostudzeniu do 37 °C.",
          independentVariable:
            "Temperatura wcześniejszej inkubacji ekstraktu enzymatycznego (oraz powrót z 95 °C do 37 °C)",
          dependentVariable:
            "Objętość tlenu (cm³ O₂) wydzielonego podczas rozkładu H₂O₂ w jednostce czasu",
          controlSetup:
            "Próba kontrolna w temperaturze fizjologicznej/optymalnej (37 °C) oraz równoległa próba z buforem bez dodatku homogenatu (wykluczenie spontanicznego rozpadu H₂O₂); stałe objętości i stężenia substratu, jednakowe pH 7,0 i czas pomiaru.",
          expectedConclusion:
            "W probówce 1 (4 °C) wydzielanie O₂ jest powolne z powodu obniżenia energii kinetycznej cząsteczek; w probówce 2 (37 °C) jest intensywne; w probówkach 3 i 4 (95 °C oraz 95 °C → 37 °C) tlen się nie wydziela, co dowodzi nieodwracalnej denaturacji termicznej białkowej struktury katalazy w 95 °C.",
        },
        keyTakeaways: [
          "Enzym obniża wyłącznie energię aktywacji ($E_a$) przez stabilizację kompleksu ES w modelu indukowanego dopasowania — nigdy nie zmienia $\\Delta G$ ani stałej równowagi reakcji.",
          "Holoenzym = apoenzym (białko odpowiadające za swoistość) + część niebiałkowa (jonowy kofaktor, luźno wiążący się koenzym lub trwale związana grupa prostetyczna).",
          "Im mniejsza stała Michaelisa $K_m$, tym większe powinowactwo enzymu do substratu (połowa $V_{\\max}$ osiągana przy niższym $[S]$).",
          "Nadmiar substratu znosi inhibicję kompetycyjną ($V_{\\max}$ stałe, $K_m$ rośnie), ale nie znosi inhibicji niekompetycyjnej ($V_{\\max}$ maleje, $K_m$ stałe).",
          "Niska temperatura (0–4 °C) hamuje enzym odwracalnie (spadek energii kinetycznej), natomiast wysoka temperatura i skrajne pH powodują denaturację i deformację centrum aktywnego.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Enzymy przyspieszają reakcję, dostarczając cząsteczkom substratów dodatkowej energii cieplnej, co podnosi energię aktywacji.",
            correctAnswer:
              "Enzym tworzy kompleks przejściowy ES przebiegający alternatywną ścieżką o <strong>niższej energii aktywacji ($E_a$)</strong> bez zmiany entalpii swobodnej ($\\Delta G$), dzięki czemu większa frakcja cząsteczek substratu pokonuje barierę energetyczną w temperaturze fizjologicznej.",
            examinerReason:
              "Odwrócenie wpływu katalizatora na barierę aktywacji lub błędne przypisanie mu dostarczania energii cieplnej.",
          },
          {
            wrongAnswer:
              "Przy spadku temperatury z 37 °C do 2 °C wszystkie enzymy ssaków ulegają denaturacji i po ogrzaniu nie odzyskają aktywności.",
            correctAnswer:
              "Niska temperatura (2 °C) jedynie spowalnia ruchy cieplne cząsteczek i częstość zderzeń $E + S$ (<strong>odwracalne zahamowanie kinetyczne</strong>), natomiast nie niszczy <strong>struktury III-rzędowej enzymu</strong>; po ogrzaniu do 37 °C enzym w pełni odzyskuje aktywność.",
            examinerReason:
              "Mylenie odwracalnego zahamowania kinetycznego w niskiej temperaturze z nieodwracalną denaturacją termiczną w wysokiej temperaturze.",
          },
          {
            wrongAnswer:
              "Dodanie dużego nadmiaru substratu przywraca pierwotną szybkość maksymalną Vmax w obecności zarówno inhibitora kompetycyjnego, jak i niekompetycyjnego.",
            correctAnswer:
              "Nadmiar substratu wypiera wyłącznie <strong>inhibitor kompetycyjny</strong> konkurujący o centrum aktywne ($V_{\\max}$ bez zmian), natomiast <strong>inhibitor niekompetycyjny</strong> wiąże się poza centrum aktywnym i trwale obniża <strong>$V_{\\max}$</strong> niezależnie od stężenia substratu.",
            examinerReason:
              "Brak rozróżnienia miejsca wiązania obu inhibitorów i wpływu nadmiaru substratu na parametr Vmax.",
          },
          {
            wrongAnswer:
              "Apoenzym jest niebiałkową częścią enzymu (np. jonem Mg²⁺ lub NAD⁺), która łączy się z białkowym kofaktorem.",
            correctAnswer:
              "<strong>Apoenzym</strong> to białkowa, termolabilna część enzymu odpowiadająca za swoistość substratową, która dopiero po połączeniu z niebiałkowym <strong>kofaktorem</strong>, <strong>koenzymem</strong> lub <strong>grupą prostetyczną</strong> tworzy katalitycznie czynny <strong>holoenzym</strong>.",
            examinerReason:
              "Odwrócenie definicji apoenzymu i niebiałkowego składnika holoenzymu, regularnie sprawdzane w zadaniach typu prawda/fałsz.",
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
            id: "bio-m3-l1-tf-2",
            type: "tf",
            statement:
              "Zastosowanie polimerazy DNA Taq wyizolowanej z bakterii termofilnych Thermus aquaticus w technice PCR pozwala uniknąć dodawania świeżego enzymu po każdym cyklu denaturacji DNA w temperaturze 94–95 °C.",
            isTrue: true,
            explanation:
              "Prawda — polimeraza Taq ma liczne wiązania stabilizujące strukturę przestrzenną w wysokich temperaturach, dzięki czemu nie ulega denaturacji podczas rozdzielania nici DNA w ok. 95 °C i zachowuje maksimum aktywności w ok. 72 °C.",
          },
          {
            id: "bio-m3-l1-mcq",
            type: "mcq",
            question:
              "W zatruciu metanolem dehydrogenaza alkoholowa przekształca metanol w toksyczny formaldehyd i kwas mrówkowy. Podanie pacjentowi etanolu jako leku hamuje ten proces. Jaki typ inhibicji zachodzi w tej terapii i jak zmieniają się parametry kinetyczne dla metanolu?",
            options: [
              "Inhibicja niekompetycyjna — etanol denaturuje dehydrogenazę alkoholową, obniżając Vmax.",
              "Inhibicja kompetycyjna — etanol konkuruje z metanolem o centrum aktywne tego samego enzymu, podnosząc pozorne Km bez zmiany Vmax.",
              "Sprzężenie zwrotne dodatnie z udziałem kwasu mrówkowego obniżające Km dla metanolu.",
              "Inhibicja allosteryczna obniżająca Vmax poprzez rozerwanie mostków disiarczkowych.",
            ],
            correctIndex: 1,
            explanation:
              "Etanol i metanol mają zbliżoną budowę, więc wysokie stężenie etanolu konkuruje z metanolem o centrum aktywne dehydrogenazy alkoholowej (zadanie CKE 2016) — rośnie pozorne Km, a Vmax się nie zmienia.",
          },
          {
            id: "bio-m3-l1-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Pepsyna (proteaza soku żołądkowego o optimum pH około 2,0) po przejściu z treścią pokarmową do dwunastnicy (pH około 8,0) traci zdolność hydrolizowania białek. Wyjaśnij przyczynę molekularną tego zjawiska.",
            modelAnswer:
              "Zmiana pH z 2,0 na 8,0 zmienia <strong>stopień jonizacji (ładunek) grup funkcyjnych</strong> łańcuchów bocznych aminokwasów, co zrywa wiązania jonowe i wodorowe stabilizujące <strong>strukturę III-rzędową (denaturacja)</strong> pepsyny oraz deformuje <strong>centrum aktywne</strong>, uniemożliwiając wiązanie substratu białkowego i utworzenie kompleksu ES.",
            rubricChecklist: [
              "powiązano zmianę pH ze zmianą ładunku/jonizacji grup bocznych aminokwasów lub rozerwaniem wiązań stabilizujących strukturę III-rzędową",
              "wskazano zmianę kształtu centrum aktywnego (lub denaturację enzymu)",
              "wykazano utratę zdolności wiązania substratu / tworzenia kompleksu enzym-substrat",
            ],
          },
          {
            id: "bio-m3-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–2 pkt",
            prompt:
              "W dwóch seriach pomiarowych zbadano zależność szybkości reakcji enzymatycznej od stężenia substratu w obecności dwóch różnych inhibitorów odwracalnych: inhibitora X (kompetycyjnego) oraz inhibitora Y (niekompetycyjnego). Porównaj wpływ obu inhibitorów na parametry Km i Vmax oraz na skutek dodania dużego nadmiaru substratu.",
            modelAnswer:
              "Inhibitor X (kompetycyjny) wiąże się w centrum aktywnym i zwiększa pozorną wartość <strong>Km</strong> (spada powinowactwo), nie zmieniając <strong>Vmax</strong>, natomiast inhibitor Y (niekompetycyjny) wiąże się poza centrum aktywnym i obniża <strong>Vmax</strong>, nie zmieniając <strong>Km</strong>. Duży nadmiar substratu wypiera inhibitor X z centrum aktywnego i znosi jego działanie, podczas gdy w obecności inhibitora Y zwiększanie stężenia substratu nie przywraca wyjściowego Vmax.",
            rubricChecklist: [
              "zestawiono wpływ obu inhibitorów na wartość Km (X podnosi pozorne Km, Y nie zmienia Km)",
              "zestawiono wpływ obu inhibitorów na wartość Vmax (X nie zmienia Vmax, Y obniża Vmax)",
              "wskazano, że duży nadmiar substratu znosi inhibicję kompetycyjną X, natomiast nie znosi inhibicji niekompetycyjnej Y",
            ],
          },
          {
            id: "bio-m3-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "Heksokinaza w komórkach mięśni szkieletowych ma stałą Km dla glukozy równą ok. 0,1 mmol/dm³, natomiast glukokinaza w hepatocytach wątroby ma Km ok. 10 mmol/dm³ (fizjologiczne stężenie glukozy we krwi na czczo wynosi ok. 4–5 mmol/dm³, a po posiłku rośnie powyżej 8 mmol/dm³). Wykaż fizjologiczne znaczenie tak wysokiej wartości Km glukokinazy wątrobowej.",
            modelAnswer:
              "Wysoka wartość <strong>Km</strong> glukokinazy oznacza jej <strong>niskie powinowactwo do glukozy</strong>, dzięki czemu na czczo (4–5 mmol/dm³) wątroba nie wychwytuje i nie magazynuje glukozy kosztem mózgu oraz mięśni (których heksokinaza o niskim Km działa z maksymalną wydajnością). Dopiero po posiłku, gdy stężenie glukozy we krwi żyły wrotnej wyraźnie wzrasta, szybkość pracy <strong>glukokinazy</strong> proporcjonalnie rośnie, umożliwiając sprawne odkładanie nadmiaru glukozy w postaci <strong>glikogenu</strong>.",
            rubricChecklist: [
              "powiązano wysoką wartość Km z niskim powinowactwem glukokinazy do glukozy",
              "wykazano, że na czczo wątroba nie konkuruje o glukozę z mięśniami/mózgiem",
              "wskazano proporcjonalny wzrost aktywności glukokinazy dopiero przy poposiłkowym wzroście glikemii w celu magazynowania glikogenu",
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
        estimatedMinutes: 21,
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
          "Pełna kompartmentacja i stechiometria 4 etapów oddychania tlenowego (regulacja PFK w glikolizie, kompleksy I–IV, siła protonomotoryczna syntazy ATP) oraz odróżnianie inhibitorów łańcucha oddechowego (CN⁻, CO, rotenon) od rozprzęgaczy (DNP, termogenina UCP1).",
        coreExplanation: [
          "<strong>1. Glikoliza</strong> zachodzi wyłącznie w <strong>cytozolu</strong> wszystkich komórek i nie wymaga obecności tlenu. Z 1 cząsteczki glukozy (6C) w fazie inwestycji zużywa się <strong>2 ATP</strong> do fosforylacji heksoz (kluczowym punktem kontroli jest allosteryczna <strong>fosfofruktokinaza PFK</strong>, hamowana przez wysokie stężenia <strong>ATP i cytrynianu</strong>, a aktywowana przez <strong>AMP i ADP</strong>), po czym 6-węglowy cukier rozpada się na dwie triozy (aldehyd 3-fosfoglicerynowy, PGAL). W fazie zysku utlenienie obu trioz dostarcza <strong>2 NADH + 2 H⁺</strong> oraz <strong>4 ATP</strong> na drodze <strong>fosforylacji substratowej</strong> — końcowy zysk netto z glikolizy to <strong>2 cząsteczki pirogronianu (3C), 2 ATP netto oraz 2 NADH + 2 H⁺</strong>.",
          "<strong>2. Reakcja pomostowa</strong> i <strong>3. Cykl Krebsa</strong> u eukariontów przebiegają w <strong>macierzy (matriks) mitochondrium</strong> (u bakterii tlenowych w cytozolu). Po aktywnym transporcie pirogronianu do macierzy kompleks dehydrogenazy pirogronianowej przeprowadza oksydacyjną dekarboksylację obu cząsteczek pirogronianu do <strong>2 acetylo-CoA (2C)</strong>, uwalniając <strong>2 CO₂</strong> i redukując <strong>2 NAD⁺ → 2 NADH + 2 H⁺</strong>. W <strong>cyklu Krebsa</strong> (2 obroty na 1 glukozę) każda reszta acetylowa łączy się ze szczawiooctanem (4C) w cytrynian (6C) i ulega dwóm dekarboksylacjom oraz czterem odwodorowaniom, dając łącznie z 1 glukozy: <strong>4 CO₂, 6 NADH + 6 H⁺, 2 FADH₂ oraz 2 GTP/ATP</strong> (fosforylacja substratowa). Cykl Krebsa nie zużywa bezpośrednio O₂, lecz w warunkach beztlenowych zatrzymuje się z powodu braku reoksydacji NADH i FADH₂ do NAD⁺ i FAD.",
          "<strong>4. Łańcuch oddechowy (transport elektronów)</strong> zlokalizowany jest w <strong>wewnętrznej błonie mitochondrium (grzebieniach mitochondrialnych)</strong>, tworzącej silnie pofałdowaną, nieprzepuszczalną dla protonów barierę (w przeciwieństwie do swobodnie przepuszczalnej przez poryny błony zewnętrznej). Elektrony z <strong>NADH</strong> wchodzą przez <strong>kompleks I</strong> (dehydrogenaza NADH), natomiast z <strong>FADH₂</strong> przez <strong>kompleks II</strong> (dehydrogenaza bursztynianowa, która <em>nie pompuje protonów</em>), następnie przechodzą przez ruchomy <strong>ubichinon (koenzym Q)</strong> do <strong>kompleksu III</strong>, przez białkowy <strong>cytochrom c</strong> do <strong>kompleksu IV</strong> (oksydaza cytochromowa), który przekazuje je na ostateczny akceptor — <strong>cząsteczkowy O₂</strong>, redukowany z udziałem protonów do wody metabolicznej ($\\ce{O2 + 4 H+ + 4 e- -> 2 H2O}$). Podczas przepływu elektronów kompleksy <strong>I, III i IV</strong> pompują protony H⁺ z macierzy do <strong>przestrzeni międzybłonowej</strong>, silnie ją zakwaszając.",
          "Powstały w poprzek wewnętrznej błony gradient elektrochemiczny protonów (<strong>siła protonomotoryczna</strong>) napędza <strong>chemiosmotyczną syntazę ATP</strong> ($F_0F_1$): powrotny strumień H⁺ z przestrzeni międzybłonowej do macierzy przez kanał $F_0$ obraca rotor podjednostki katalitycznej $F_1$ i wymusza syntezę ATP z ADP i $P_i$ (<strong>fosforylacja oksydacyjna</strong>). Utlenienie 1 NADH daje ok. <strong>2,5 ATP</strong>, a 1 FADH₂ ok. <strong>1,5 ATP</strong> (ponieważ FADH₂ omija pierwszą pompę protonową — kompleks I). Po uwzględnieniu nakładu na transport równoważników redukcyjnych z cytozolowego NADH do macierzy (czółenko glicerofosforanowe vs jabłczanowo-asparaginianowe) oraz 4 ATP z fosforylacji substratowej całkowity bilans z 1 glukozy wynosi ok. <strong>28–32 ATP</strong> (klasycznie ~30–32 ATP).",
          "W zadaniach CKE kluczowe jest odróżnianie inhibitorów od rozprzęgaczy: <strong>rotenon</strong> (blokuje kompleks I) oraz <strong>cyjanek ($\\text{CN}^-$) i tlenek węgla (CO)</strong> (blokują kompleks IV) całkowicie zatrzymują przepływ elektronów — spada zarówno <strong>zużycie O₂</strong>, jak i gradient H⁺ oraz synteza ATP. Z kolei <strong>rozprzęgacze</strong> (jonofory protonowe, np. toksyczny <strong>2,4-dinitrofenol DNP</strong> lub naturalne białko <strong>termogenina UCP1</strong> w mitochondriach brunatnej tkanki tłuszczowej noworodków i zwierząt hibernujących) tworzą w wewnętrznej błonie kanały przepuszczające H⁺ z powrotem do macierzy <em>z pominięciem syntazy ATP</em>. Wskutek zaniku gradientu synteza ATP gwałtownie spada, brakuje hamowania zwrotnego przez ATP, więc komórka przyspiesza cykl Krebsa, transport elektronów i <strong>zużycie O₂</strong>, a energia swobodna ulega rozproszeniu jako <strong>ciepło (termogeneza bezdrżeniowa)</strong>.",
        ],
        comparisonMatrix: {
          title:
            "Kompartmentacja, bilans i mechanizm fosforylacji w etapach oddychania tlenowego (z 1 glukozy)",
          headers: [
            "Etap oddychania",
            "Lokalizacja (Eukariota)",
            "Główne substraty",
            "Produkty (na 1 glukozę)",
            "Mechanizm i zysk ATP",
          ],
          rows: [
            [
              "1. Glikoliza",
              "Cytozol",
              "1 glukoza, 2 NAD⁺, 2 ATP (inwestycja), 4 ADP + Pi",
              "2 pirogroniany, 2 NADH + 2 H⁺, 2 H₂O",
              "Fosforylacja substratowa: 4 brutto − 2 = 2 ATP netto",
            ],
            [
              "2. Reakcja pomostowa",
              "Macierz (matriks) mitochondrium",
              "2 pirogroniany, 2 CoA-SH, 2 NAD⁺",
              "2 acetylo-CoA, 2 CO₂, 2 NADH + 2 H⁺",
              "0 ATP bezpośrednio (zysk z 2 NADH na końcu)",
            ],
            [
              "3. Cykl Krebsa (2 obroty)",
              "Macierz (matriks) mitochondrium",
              "2 acetylo-CoA, 6 NAD⁺, 2 FAD, 2 GDP/ADP + Pi",
              "4 CO₂, 6 NADH + 6 H⁺, 2 FADH₂, 2 CoA-SH",
              "Fosforylacja substratowa: 2 GTP (równoważne 2 ATP)",
            ],
            [
              "4. Łańcuch oddechowy + syntaza ATP",
              "Wewnętrzna błona mitochondrium (grzebienie)",
              "10 NADH, 2 FADH₂, 6 O₂, ok. 26–28 ADP + Pi",
              "10 NAD⁺, 2 FAD, 12 H₂O (6 H₂O netto)",
              "Fosforylacja oksydacyjna (chemiosmoza): ok. 24–28 ATP",
            ],
            [
              "Bilans sumaryczny (1 glukoza)",
              "Cytozol + mitochondrium",
              "C₆H₁₂O₆ + 6 O₂",
              "6 CO₂ + 6 H₂O",
              "Łącznie ok. 28–32 ATP netto (4 substr. + 24–28 oksyd.)",
            ],
          ],
          caption:
            "Uwaga CKE: u bakterii tlenowych glikoliza i cykl Krebsa zachodzą w cytozolu, a łańcuch oddechowy w wpukleniach błony komórkowej (gradient H⁺ budowany jest w przestrzeni peryplazmatycznej / na zewnątrz błony).",
        },
        methodologyBox: {
          title:
            "Wpływ cyjanku potasu (KCN) oraz rozprzęgacza DNP na zużycie tlenu i syntezę ATP w zawiesinie mitochondriów",
          scenario:
            "W trzech naczyniach pomiarowych umieszczono jednakową zawiesinę izolowanych, nienaruszonych mitochondriów wątroby szczura w buforze izotonicznym z dodatkiem bursztynianu (substratu cyklu Krebsa) oraz ADP i fosforanów (Pi). Do naczynia B dodano cyjanek potasu (KCN), do naczynia C — 2,4-dinitrofenol (DNP), a naczynie A pozostawiono bez inhibitorów. Przez 10 minut monitorowano stężenie rozpuszczonego O₂ elektrodą tlenową oraz przyrost ATP.",
          researchProblem:
            "Jaki jest wpływ cyjanku potasu oraz 2,4-dinitrofenolu na tempo zużycia tlenu i wydajność syntezy ATP w izolowanych mitochondriach?",
          hypothesis:
            "Cyjanek potasu hamuje jednocześnie zużycie tlenu i syntezę ATP, natomiast 2,4-dinitrofenol hamuje syntezę ATP przy jednoczesnym przyspieszeniu zużycia tlenu.",
          independentVariable:
            "Dodatek substancji modyfikującej pracę łańcucha oddechowego (brak dodatku / KCN / DNP)",
          dependentVariable:
            "Szybkość zużycia O₂ z roztworu oraz ilość syntetyzowanego ATP na minutę",
          controlSetup:
            "Naczynie A z aktywnymi mitochondriami, bursztynianem oraz ADP + Pi bez KCN i DNP (kontrola pozytywna prawidłowo sprzężonego oddychania); identyczna temperatura, pH buforu i gęstość zawiesiny we wszystkich naczyniach.",
          expectedConclusion:
            "KCN zablokował kompleks IV, zatrzymując transport elektronów na O₂ i budowę gradientu H⁺ (brak zużycia O₂ i brak syntezy ATP). DNP rozproszył gradient protonowy przez przenoszenie H⁺ poza syntazą ATP (spadek syntezy ATP), co zniosło kontrolę oddechową i przyspieszyło transport elektronów oraz zużycie O₂, zamieniając energię w ciepło.",
        },
        keyTakeaways: [
          "Glikoliza (cytozol) daje 2 ATP netto (fosforylacja substratowa) i jest regulowana allosterycznie przez PFK (hamowana przez ATP i cytrynian).",
          "Tlen pełni wyłącznie funkcję ostatecznego akceptora elektronów w kompleksie IV łańcucha oddechowego (powstaje H₂O), a wydychany CO₂ pochodzi z reakcji pomostowej i cyklu Krebsa.",
          "Z 1 NADH powstaje więcej ATP (~2,5) niż z 1 FADH₂ (~1,5), ponieważ FADH₂ oddaje elektrony na kompleks II, omijając pompę protonową kompleksu I.",
          "Kompleksy I, III i IV pompują H⁺ z macierzy do przestrzeni międzybłonowej — dlatego w przestrzeni międzybłonowej panuje niższe pH niż w macierzy.",
          "Inhibitory (rotenon, CN⁻, CO) zatrzymują zużycie O₂ i syntezę ATP; rozprzęgacze (DNP, termogenina UCP1) hamują syntezę ATP, ale ZWIĘKSZAJĄ zużycie O₂ i produkcję ciepła.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Łańcuch oddechowy zachodzi w macierzy mitochondrium, a syntaza ATP znajduje się w błonie zewnętrznej mitochondrium.",
            correctAnswer:
              "Kompleksy łańcucha oddechowego oraz syntaza ATP są wbudowane w <strong>wewnętrzną błonę mitochondrium (grzebienie mitochondrialne)</strong>, co umożliwia budowanie <strong>gradientu H⁺</strong> w przestrzeni międzybłonowej.",
            examinerReason:
              "Zewnętrzna błona mitochondrium zawiera kanały porynowe i jest swobodnie przepuszczalna dla małych jonów — gradient protonowy może powstać wyłącznie na szczelnej błonie wewnętrznej.",
          },
          {
            wrongAnswer:
              "W cyklu Krebsa tlen cząsteczkowy O₂ przyłącza się do atomów węgla, tworząc uwalniany dwutlenek węgla CO₂.",
            correctAnswer:
              "Cząsteczkowy O₂ nie bierze bezpośredniego udziału w reakcjach cyklu Krebsa — jest zużywany wyłącznie w końcowym etapie łańcucha oddechowego przy <strong>kompleksie IV</strong> jako ostateczny akceptor elektronów, tworząc <strong>wodę metaboliczną H₂O</strong>.",
            examinerReason:
              "Mylenie pochodzenia atomów tlenu w wydychanym CO₂ (pochodzących ze szkieletów organicznych i wody cyklu Krebsa) z redukcją O₂ do H₂O.",
          },
          {
            wrongAnswer:
              "Białko rozprzęgające termogenina (UCP1) w brunatnej tkance tłuszczowej blokuje kompleks IV łańcucha oddechowego, przez co zmniejsza zużycie tlenu.",
            correctAnswer:
              "Termogenina tworzy w wewnętrznej błonie <strong>kanał protonowy omijający syntazę ATP</strong>, co rozprasza gradient H⁺ jako <strong>ciepło</strong> i przyspiesza przepływ elektronów oraz <strong>zwiększa zużycie O₂</strong>.",
            examinerReason:
              "Mylenie mechanizmu i skutku oddechowego rozprzęgacza (UCP1, DNP) z inhibitorem transportu elektronów (CN⁻, CO, rotenon).",
          },
          {
            wrongAnswer:
              "Wszystkie cząsteczki ATP powstające w oddychaniu tlenowym są wytwarzane przez syntazę ATP na drodze fosforylacji oksydacyjnej.",
            correctAnswer:
              "Cztery cząsteczki ATP (2 netto w glikolizie oraz 2 GTP/ATP w cyklu Krebsa) powstają na drodze <strong>fosforylacji substratowej</strong> bez udziału łańcucha oddechowego, a pozostała pula (~24–28 ATP) powstaje w <strong>fosforylacji oksydacyjnej</strong>.",
            examinerReason:
              "Pominięcie fosforylacji substratowej w cytozolu i macierzy mitochondrialnej.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m3-l2-tf",
            type: "tf",
            statement:
              "Białka rozprzęgające (np. termogenina UCP1 w brunatnej tkance tłuszczowej noworodków i zwierząt hibernujących) zwiększają zużycie tlenu i tempo spalania substratów przy jednoczesnym spadku wydajności syntezy ATP na mol zużytego tlenu.",
            isTrue: true,
            explanation:
              "Prawda — utworzenie kanału powrotnego dla protonów H⁺ zmniejsza gradient napędzający syntazę ATP, więc energia elektronów zamienia się w ciepło, a komórka przyspiesza łańcuch oddechowy, aby nadrobić deficyt ATP.",
          },
          {
            id: "bio-m3-l2-tf-2",
            type: "tf",
            statement:
              "Wysokie stężenie cytrynianu oraz ATP w komórce aktywuje allosterycznie fosfofruktokinazę (PFK), przyspieszając rozkład glukozy w glikolizie.",
            isTrue: false,
            explanation:
              "Fałsz — wysokie stężenie ATP i cytrynianu sygnalizuje nadmiar energii i półproduktów, więc hamuje allosterycznie fosfofruktokinazę (ujemne sprzężenie zwrotne); aktywatorem PFK jest AMP.",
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
              "Brak tlenu zatrzymuje transport elektronów w <strong>łańcuchu oddechowym</strong>, przez co zredukowane przenośniki NADH i FADH₂ nie mogą zostać utlenione z powrotem do <strong>NAD⁺ i FAD</strong>. Wyczerpanie puli utlenionych koenzymów NAD⁺ i FAD w macierzy mitochondrium blokuje reakcje odwodorowania zachodzące w <strong>cyklu Krebsa</strong>.",
            rubricChecklist: [
              "wskazano zatrzymanie łańcucha oddechowego z powodu braku tlenu jako akceptora elektronów",
              "powiązano to z zahamowaniem reoksydacji NADH i FADH₂ do NAD⁺ i FAD",
              "wskazano, że brak utlenionych koenzymów NAD⁺/FAD uniemożliwia przebieg reakcji cyklu Krebsa",
            ],
          },
          {
            id: "bio-m3-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Pacjent uległ zatruciu tlenkiem węgla (CO) blokującym kompleks IV łańcucha oddechowego, natomiast u zwierzęcia wybudzającego się z hibernacji aktywowane jest białko termogenina (UCP1). Porównaj wpływ obu tych czynników na gradient protonowy H⁺, zużycie tlenu oraz syntezę ATP w mitochondriach.",
            modelAnswer:
              "Zarówno tlenek węgla, jak i termogenina (UCP1) zmniejszają <strong>gradient protonowy H⁺</strong> i obniżają <strong>syntezę ATP</strong> w fosforylacji oksydacyjnej. Różnica dotyczy zużycia tlenu: CO zatrzymuje przepływ elektronów w kompleksie IV, więc <strong>zużycie O₂ gwałtownie spada</strong>, natomiast UCP1 rozprzęga fosforylację przez przepuszczanie protonów poza syntazą ATP, dzięki czemu transport elektronów przyspiesza i <strong>zużycie O₂ wzrasta</strong> (energia uwalnia się jako ciepło).",
            rubricChecklist: [
              "wskazano wspólny skutek w postaci spadku gradientu H⁺ i spadku syntezy ATP",
              "określono, że CO (inhibitor kompleksu IV) zatrzymuje transport elektronów i obniża zużycie O₂",
              "określono, że UCP1 (rozprzęgacz) przepuszcza H⁺ z pominięciem syntazy ATP i zwiększa zużycie O₂ oraz produkcję ciepła",
            ],
          },
          {
            id: "bio-m3-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Uzasadnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "W mitochondrium utlenienie jednej cząsteczki NADH napędza syntezę ok. 2,5 cząsteczki ATP, natomiast utlenienie jednej cząsteczki FADH₂ pozwala na wytworzenie jedynie ok. 1,5 cząsteczki ATP. Uzasadnij tę różnicę wydajności energetycznej, odwołując się do budowy łańcucha oddechowego.",
            modelAnswer:
              "Elektrony z NADH są przekazywane na <strong>kompleks I</strong>, dzięki czemu wzdłuż łańcucha pracują wszystkie trzy pompy protonowe (kompleksy <strong>I, III i IV</strong>). Natomiast FADH₂ oddaje elektrony na <strong>kompleks II</strong> (niepompujący protonów), omijając kompleks I, przez co przez błonę przepompowywanych jest mniej protonów H⁺ (pracują tylko kompleksy III i IV) i powstaje słabszy gradient napędzający syntazę ATP.",
            rubricChecklist: [
              "wskazano różne miejsca wejścia elektronów (NADH → kompleks I, FADH₂ → kompleks II)",
              "odniesiono się do faktu, że kompleks II nie pompuje protonów H⁺ / FADH₂ omija pompę kompleksu I",
              "powiązano mniejszą liczbę przepompowanych H⁺ z mniejszym gradientem elektrochemicznym i mniejszą syntezą ATP",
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
        estimatedMinutes: 18,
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
          "Metaboliczny sens redukcji pirogronianu w fermentacji (regeneracja NAD⁺ dla GAPDH w glikolizie), fermentacja mlekowa vs alkoholowa, cykl Corich w wątrobie, efekt Pasteura oraz oddychanie beztlenowe bakterii (NO₃⁻, SO₄²⁻).",
        coreExplanation: [
          "Gdy w komórce brakuje tlenu lub brakuje mitochondriów (jak w dojrzałych erytrocytach ssaków), łańcuch oddechowy ulega zatrzymaniu i nie utlenia NADH z powrotem do NAD⁺. W glikolizie enzym <strong>dehydrogenaza aldehydu 3-fosfoglicerynowego (GAPDH)</strong> bezwzględnie wymaga wolnego, utlenionego koenzymu <strong>NAD⁺</strong> do przeprowadzenia reakcji sprzężonej z późniejszą syntezą ATP. Aby utrzymać choćby niskowydajną produkcję energii (<strong>2 ATP netto z 1 glukozy</strong> w drodze fosforylacji substratowej), w <strong>cytozolu</strong> uruchamia się <strong>fermentacja</strong>. Żelazna reguła CKE brzmi: sam etap przekształcenia pirogronianu po glikolizie <strong>nie wytwarza żadnej cząsteczki ATP</strong> — jego jedynym celem biochemicznym jest <strong>regeneracja NAD⁺</strong> przez przekazanie elektronów z NADH na organiczny akceptor wewnątrzkomórkowy.",
          "W <strong>fermentacji mlekowej</strong> (zachodzącej w pracujących mięśniach szkieletowych przy niedoborze O₂, w erytrocytach oraz u bakterii mlekowych np. <em>Lactobacillus</em>) dehydrogenaza mleczanowa bezpośrednio redukuje dwie cząsteczki pirogronianu (3C) przy użyciu 2 NADH + 2 H⁺ do dwóch cząsteczek <strong>mleczanu (kwasu mlekowego, 3C)</strong>, bez wydzielania dwutlenku węgla. W <strong>fermentacji alkoholowej</strong> (drożdże <em>Saccharomyces</em>, a przejściowo także komórki korzeni roślin zalanych wodą) proces przebiega dwuetapowo: najpierw dekarboksylaza pirogronianowa odszczepia z każdego pirogronianu <strong>CO₂</strong> (łącznie 2 CO₂ na 1 glukozę), tworząc <strong>aldehyd octowy (etanal, 2C)</strong>, a dopiero potem dehydrogenaza alkoholowa redukuje etanal za pomocą NADH do <strong>etanolu (2C)</strong>.",
          "U kręgowców mleczan powstały w beztlenowo pracujących mięśniach nie jest marnowany ani nie wraca bezpośrednio do glukozy w samym mięśniu (brak glukozo-6-fosfatazy). Dyfunduje on do krwi i dociera do <strong>wątroby</strong>, gdzie w ramach <strong>cyklu Corich</strong> hepatocyty utleniają mleczan do pirogronianu i odtwarzają glukozę na drodze <strong>glukoneogenezy</strong> (zużywając 6 ATP na 1 glukozę, co jest częścią spłaty powysiłkowego długu tlenowego). Z kolei u względnych beztlenowców (jak drożdże piekarskie) po udostępnieniu O₂ obserwuje się tzw. <strong>efekt Pasteura</strong>: fermentacja ustaje, a tempo zużycia glukozy gwałtownie spada, ponieważ oddychanie tlenowe dostarcza ok. 15 razy więcej ATP z 1 mola glukozy (~30–32 vs 2 ATP), a rosnące stężenia ATP i cytrynianu hamują allosterycznie fosfofruktokinazę (PFK).",
          "W wymaganiach maturalnych CKE należy bezwzględnie odróżniać <strong>fermentację</strong> od <strong>oddychania beztlenowego</strong>. W fermentacji nie uczestniczą błonowy łańcuch oddechowy ani cykl Krebsa, ostatecznym akceptorem elektronów jest <strong>związek organiczny</strong> (pirogronian lub aldehyd octowy), a jedynym źródłem ATP jest fosforylacja substratowa w glikolizie (2 ATP). Natomiast <strong>oddychanie beztlenowe</strong> występuje u wyspecjalizowanych bakterii (np. denitryfikacyjnych <em>Pseudomonas</em> czy redukujących siarczany <em>Desulfovibrio</em>), które posiadają cykl Krebsa, błonowy <strong>łańcuch transportu elektronów</strong> oraz syntazę ATP, lecz zamiast O₂ rolę ostatecznego akceptora elektronów pełnią <strong>nieorganiczne jony utlenione</strong> — takie jak azotany(V) ($\\ce{NO3-}$ redukowane do $\\ce{N2O}$ lub $\\ce{N2}$) lub siarczany(VI) ($\\ce{SO4^2-}$ redukowane do $\\ce{H2S}$). Zysk energetyczny oddychania beztlenowego przewyższa fermentację (wykorzystuje fosforylację oksydacyjną), choć jest mniejszy niż w oddychaniu tlenowym.",
        ],
        comparisonMatrix: {
          title:
            "Porównanie fermentacji mlekowej, alkoholowej, oddychania beztlenowego bakterii i oddychania tlenowego",
          headers: [
            "Cecha porównawcza",
            "Fermentacja mlekowa",
            "Fermentacja alkoholowa",
            "Oddychanie beztlenowe bakterii",
            "Oddychanie tlenowe (eukarionty)",
          ],
          rows: [
            [
              "Lokalizacja w komórce",
              "Cytozol",
              "Cytozol",
              "Cytozol + błona komórkowa bakterii",
              "Cytozol + macierz i grzebienie mitochondrium",
            ],
            [
              "Udział cyklu Krebsa i łańcucha oddechowego",
              "Nie (brak mitochondriów lub brak O₂)",
              "Nie",
              "Tak (cykl Krebsa + bakteryjny łańcuch ETC)",
              "Tak (cykl Krebsa + mitochondrialny ETC)",
            ],
            [
              "Ostateczny akceptor elektronów",
              "Związek organiczny: pirogronian",
              "Związek organiczny: aldehyd octowy (etanal)",
              "Związek nieorganiczny inny niż O₂: np. NO₃⁻, SO₄²⁻",
              "Tlen cząsteczkowy O₂",
            ],
            [
              "Wydzielanie CO₂ i produkt końcowy (z 1 glukozy)",
              "Brak CO₂; 2 mleczany (3C)",
              "2 CO₂; 2 cząsteczki etanolu (2C)",
              "CO₂ oraz zredukowane formy nieorganiczne (N₂, H₂S)",
              "6 CO₂ oraz 6 H₂O netto",
            ],
            [
              "Mechanizm fosforylacji i zysk ATP z 1 glukozy",
              "Wyłącznie substratowa (2 ATP netto z glikolizy)",
              "Wyłącznie substratowa (2 ATP netto z glikolizy)",
              "Substratowa + oksydacyjna (więcej niż 2 ATP, mniej niż ~30 ATP)",
              "Substratowa + oksydacyjna (ok. 28–32 ATP netto)",
            ],
            [
              "Przykłady występowania",
              "Mięśnie szkieletowe, erytrocyty, bakterie mlekowe",
              "Drożdże Saccharomyces, zalane korzenie roślin",
              "Bakterie denitryfikacyjne (Pseudomonas), siarkowe",
              "Większość komórek roślin, zwierząt, grzybów i protistów",
            ],
          ],
          caption:
            "Złota reguła CKE: w obu fermentacjach całe 2 ATP powstaje na etapie glikolizy — sama redukcja pirogronianu lub aldehydu octowego jedynie odtwarza NAD⁺.",
        },
        methodologyBox: {
          title:
            "Wpływ dostępności tlenu na tempo zużycia glukozy i wydzielanie CO₂ u drożdży (efekt Pasteura)",
          scenario:
            "W dwóch szczelnych kolbach z pożywką zawierającą jednakowe stężenie glukozy (20 g/dm³) zaszczepiono taką samą masę drożdży Saccharomyces cerevisiae w temperaturze 28 °C. Przez kolbę A przepuszczano stale sterylne powietrze (warunki tlenowe), natomiast powierzchnię płynu w kolbie B przykryto warstwą oleju parafinowego (warunki beztlenowe). Po 3 godzinach zmierzono ubytek glukozy z pożywki, przyrost biomasy drożdży oraz obecność etanolu.",
          researchProblem:
            "Jak dostępność tlenu wpływa na szybkość zużywania glukozy oraz kierunek przemian katabolicznych u drożdży Saccharomyces cerevisiae?",
          hypothesis:
            "W warunkach tlenowych drożdże zużywają znacznie mniej glukozy w przeliczeniu na jednostkę przyrostu biomasy i nie gromadzą etanolu, ponieważ prowadzą wysokowydajne oddychanie tlenowe.",
          independentVariable:
            "Dostępność tlenu w hodowli drożdży (napowietrzanie vs odcięcie O₂ warstwą oleju parafinowego)",
          dependentVariable:
            "Ilość zużytej glukozy na jednostkę biomasy oraz stężenie wytworzonego etanolu",
          controlSetup:
            "Obie kolby zawierają ten sam szczep drożdży, identyczną początkową gęstość zawiesiny, jednakowe stężenie glukozy, temperaturę 28 °C i czas inkubacji (dodatkowo kolba kontrolna bez drożdży wykluczająca samoistny rozpad glukozy).",
          expectedConclusion:
            "W kolbie B (beztlenowej) drożdże zużyły kilkukrotnie więcej glukozy przy niewielkim przyroście biomasy i nagromadziły etanol (fermentacja alkoholowa daje tylko 2 ATP/glukozę). W kolbie A (tlenowej) oddychanie tlenowe dostarczyło ~30–32 ATP/glukozę, więc wzrost biomasy był duży przy niskim zużyciu glukozy (efekt Pasteura).",
        },
        keyTakeaways: [
          "Redukcja pirogronianu do mleczanu lub etanalu do etanolu NIE wytwarza ATP — jej wyłączną funkcją jest regeneracja NAD⁺ potrzebnego dla GAPDH w glikolizie.",
          "Fermentacja mlekowa przebiega bez wydzielania CO₂ (pirogronian 3C → mleczan 3C); fermentacja alkoholowa uwalnia 2 CO₂ na 1 glukozę (etanol ma 2C).",
          "W cyklu Corich mleczan transportowany jest krwią z mięśni do wątroby, gdzie w glukoneogenezie odtwarza glukozę (kosztem ATP z wątrobowego oddychania tlenowego).",
          "Efekt Pasteura to spadek zużycia glukozy po dopływie tlenu u względnych beztlenowców dzięki ~15-krotnie wyższej wydajności ATP w oddychaniu tlenowym.",
          "Oddychanie beztlenowe bakterii posiada łańcuch oddechowy z akceptorem nieorganicznym (np. NO₃⁻, SO₄²⁻), podczas gdy fermentacja nie ma łańcucha i kończy się na akceptorze organicznym.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Przekształcenie pirogronianu w kwas mlekowy dostarcza mięśniom dodatkowych 2 cząsteczek ATP w warunkach deficytu tlenu.",
            correctAnswer:
              "Redukcja pirogronianu do mleczanu nie produkuje ATP — jedynie <strong>regeneruje utleniony NAD⁺</strong> potrzebny <strong>dehydrogenazie aldehydu 3-fosfoglicerynowego (GAPDH)</strong> do podtrzymania glikolizy, w której powstają 2 ATP netto.",
            examinerReason:
              "Błędne przypisanie syntezy ATP drugiemu etapowi fermentacji (redukcji pirogronianu) zamiast samej glikolizie.",
          },
          {
            wrongAnswer:
              "Oddychanie beztlenowe i fermentacja są terminami całkowicie tożsamymi i nie angażują żadnych łańcuchów transportu elektronów.",
            correctAnswer:
              "W <strong>fermentacji</strong> brak łańcucha oddechowego i akceptorem elektronów jest <strong>związek organiczny</strong> z metabolizmu, natomiast <strong>oddychanie beztlenowe</strong> u bakterii wykorzystuje <strong>łańcuch oddechowy</strong> oraz nieorganiczne akceptory elektronów (np. $\\ce{NO3-}$ lub $\\ce{SO4^2-}$).",
            examinerReason:
              "W wymaganiach maturalnych CKE terminy te są ściśle rozdzielone.",
          },
          {
            wrongAnswer:
              "Zarówno podczas fermentacji mlekowej mięśni, jak i alkoholowej drożdży uwalnia się gazowy CO₂.",
            correctAnswer:
              "W <strong>fermentacji mlekowej</strong> nie dochodzi do dekarboksylacji (szkielet 3-węglowy zostaje zachowany w mleczanie, brak CO₂), natomiast w <strong>fermentacji alkoholowej</strong> odszczepienie CO₂ tworzy aldehyd octowy (2C) przed redukcją do etanolu.",
            examinerReason:
              "Częsty błąd w zadaniach doświadczeń z balonikiem/rurką gazową przy porównywaniu bakterii mlekowych z drożdżami.",
          },
          {
            wrongAnswer:
              "Po ustaniu wysiłku w komórkach mięśni szkieletowych nagromadzony mleczan zostaje bezpośrednio przekształcony w glukozę w ramach cyklu Corich.",
            correctAnswer:
              "W <strong>cyklu Corich</strong> mleczan dyfunduje z mięśni do krwi i jest odtwarzany do glukozy na drodze <strong>glukoneogenezy w wątrobie</strong> (a nie w mięśniach), po czym wraca krwią do mięśni.",
            examinerReason:
              "Komórki mięśniowe nie mają glukozo-6-fosfatazy i nie uwalniają wolnej glukozy z glukoneogenezy.",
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
            id: "bio-m3-l3-tf-2",
            type: "tf",
            statement:
              "W procesie denitryfikacji prowadzonym przez bakterie beztlenowe (np. Pseudomonas) ostatecznym akceptorem elektronów w błonowym łańcuchu oddechowym są jony azotanowe(V) (NO₃⁻), a nie związek organiczny.",
            isTrue: true,
            explanation:
              "Prawda — denitryfikacja jest przykładem bakteryjnego oddychania beztlenowego z łańcuchem transportu elektronów zakończonym na nieorganicznym akceptorze NO₃⁻.",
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
              "Redukcja pirogronianu do mleczanu utlenia zredukowany NADH z powrotem do <strong>NAD⁺</strong>, co zapewnia stały dopływ utlenionego przenośnika niezbędnego dla enzymu <strong>GAPDH</strong> w przebiegu <strong>glikolizy</strong> i umożliwia uzyskiwanie <strong>2 cząsteczek ATP netto</strong> z każdej cząsteczki glukozy w fosforylacji substratowej mimo braku tlenu.",
            rubricChecklist: [
              "wskazano odtworzenie / regenerację utlenionego NAD⁺ z NADH",
              "powiązano dostępność NAD⁺ z podtrzymaniem procesu glikolizy (pracy dehydrogenazy GAPDH)",
              "wskazano utrzymanie syntezy ATP (fosforylacja substratowa w glikolizie) podczas deficytu O₂",
            ],
          },
          {
            id: "bio-m3-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Porównaj fermentację alkoholową prowadzoną przez drożdże oraz oddychanie beztlenowe bakterii denitryfikacyjnych pod względem udziału łańcucha transportu elektronów, rodzaju ostatecznego akceptora elektronów oraz względnej wydajności syntezy ATP z 1 mola glukozy.",
            modelAnswer:
              "W fermentacji alkoholowej <strong>brak jest łańcucha transportu elektronów</strong>, a ostatecznym akceptorem jest związek <strong>organiczny</strong> (aldehyd octowy), natomiast w oddychaniu beztlenowym bakterii działa błonowy <strong>łańcuch oddechowy</strong> z akceptorem <strong>nieorganicznym</strong> (jonami azotanowymi $\\ce{NO3-}$). Dzięki sprzężeniu łańcucha z syntazą ATP (fosforylacja oksydacyjna) oddychanie beztlenowe dostarcza <strong>więcej ATP z 1 mola glukozy</strong> niż fermentacja ograniczona do 2 ATP z glikolizy.",
            rubricChecklist: [
              "zestawiono brak łańcucha oddechowego w fermentacji wobec obecności błonowego łańcucha w oddychaniu beztlenowym",
              "wskazano akceptor organiczny (aldehyd octowy) w fermentacji vs nieorganiczny (NO₃⁻) w oddychaniu beztlenowym",
              "wskazano wyższą wydajność energetyczną (ATP) oddychania beztlenowego w porównaniu z 2 ATP w fermentacji",
            ],
          },
          {
            id: "bio-m3-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "Po napowietrzeniu beztlenowej hodowli drożdży zaobserwowano gwałtowny spadek zużycia glukozy z pożywki przy jednoczesnym wzroście stężenia wewnątrzkomórkowego ATP (efekt Pasteura). Wykaż związek przyczynowo-skutkowy między przejściem na oddychanie tlenowe a zahamowaniem tempa glikolizy.",
            modelAnswer:
              "Przejście na oddychanie tlenowe zwiększa wydajność produkcji ATP z 2 do ok. <strong>30–32 cząsteczek ATP z 1 glukozy</strong>, więc do zaspokojenia potrzeb energetycznych komórki potrzeba znacznie mniej glukozy. Jednocześnie rosnące stężenie <strong>ATP i cytrynianu</strong> hamuje allosterycznie kluczowy enzym glikolizy — <strong>fosfofruktokinazę (PFK)</strong>, ograniczając szybkość zużycia glukozy.",
            rubricChecklist: [
              "powiązano oddychanie tlenowe ze znacznie wyższą wydajnością produkcji ATP na cząsteczkę glukozy",
              "wskazano wzrost poziomu ATP i/lub cytrynianu w komórce",
              "wskazano allosteryczne hamowanie fosfofruktokinazy (PFK) spowalniające glikolizę",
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
        estimatedMinutes: 21,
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
          "Widmo absorpcyjne vs czynnościowe Engelmanna, fosforylacja niecykliczna i cykliczna (P680/P700, stosunek ATP/NADPH), cykl Calvina w stromie (9 ATP + 6 NADPH na 1 PGAL), adaptacje C3/C4/CAM oraz krzywa Blackmana.",
        coreExplanation: [
          "W błonach tylakoidów chloroplastów funkcjonują barwniki fotosyntetyczne: <strong>chlorofil a</strong> (główny barwnik centrów reakcji oraz kompleksu antenowego), <strong>chlorofil b</strong> (barwnik pomocniczy poszerzający zakres pochłaniania światła) oraz <strong>karotenoidy</strong> (pełniące rolę pomocniczych anten i fotoprotektorów chroniących przed wolnymi rodnikami tlenowymi). Chlorofile wykazują dwa maksima widma absorpcji — w świetle <strong>niebiesko-fioletowym (~430–460 nm)</strong> oraz <strong>czerwonym (~650–680 nm)</strong> — odbijając światło zielone. Klasyczne doświadczenie <strong>T. Engelmanna</strong> (bakterie tlenowe gromadzące się wokół nitki glonu skrętnicy oświetlonej widmem z pryzmatu wyłącznie w strefie błękitno-fioletowej i czerwonej) wykazało ścisłą zgodność <strong>widma czynnościowego</strong> wydzielania O₂ z widmem absorpcji chlorofili.",
          "W <strong>fazie zależnej od światła</strong> (<em>błony tylakoidów</em>) w transporcie <strong>niecyklicznym</strong> uczestniczą oba fotosystemy: kwanty światła wzbudzają parę chlorofilu a w centrum reakcji <strong>PSII (P680)</strong>, skąd elektrony wędrują przez plastochinon (PQ), kompleks cytochromów $b_6f$ i plastocyjaninę (PC) do centrum <strong>PSI (P700)</strong>, a po kolejnym wzbudzeniu przez ferredoksynę i <strong>reduktazę NADP⁺</strong> redukują $\\text{NADP}^+ + \\text{H}^+ \\to \\text{NADPH}$. Lukę elektronową w PSII uzupełnia <strong>fotoliza wody</strong> po stronie wewnętrznej tylakoidu ($\\ce{2 H2O -> O2 + 4 H+ + 4 e-}$). Zarówno fotoliza, jak i praca cytochromu $b_6f$ gromadzą protony H⁺ we <strong>wnętrzu (świetle / lumenie) tylakoidu</strong>, tworząc gradient napędzający syntazę ATP odprowadzającą H⁺ z powrotem do stromy. Ponieważ cykl Calvina zużywa więcej ATP niż NADPH (stosunek <strong>3 : 2</strong>), część elektronów z ferredoksyny zawraca przez cytochrom $b_6f$ z powrotem do PSI w ramach <strong>fosforylacji cyklicznej</strong> — powstaje wtedy wyłącznie <strong>ATP</strong>, bez fotolizy wody, bez O₂ i bez NADPH.",
          "W <strong>cyklu Calvina</strong> (<em>stroma chloroplastu</em>) przebiegają trzy fazy wykorzystujące siłę asymilacyjną z fazy jasnej: (1) <strong>karboksylacja</strong> — enzym <strong>RuBisCO</strong> przyłącza 3 cząsteczki $\\text{CO}_2$ do 3 cząsteczek <strong>rybulozo-1,5-bisfosforanu (RuBP, 5C)</strong>, co daje 6 cząsteczek <strong>PGA (3-fosfoglicerynianu, 3C)</strong>; (2) <strong>redukcja</strong> — fosforylacja PGA przez <strong>6 ATP</strong> oraz redukcja przez <strong>6 NADPH</strong> daje 6 cząsteczek <strong>PGAL (aldehydu 3-fosfoglicerynowego / G3P, 3C)</strong>; (3) <strong>regeneracja</strong> — dokładnie 1 cząsteczka PGAL opuszcza cykl jako zysk netto do syntezy glukozy, sacharozy i skrobi (na 1 heksozę potrzeba 2 PGAL, czyli 18 ATP + 12 NADPH), natomiast pozostałe 5 PGAL ulega przebudowie kosztem kolejnych <strong>3 ATP</strong> do 3 cząsteczek RuBP. Łączny nakład na 1 netto PGAL wynosi więc <strong>9 ATP oraz 6 NADPH</strong>.",
          "Enzym <strong>RuBisCO</strong> ma aktywność zarówno karboksylazy, jak i oksygenazy: w gorącym, suchym klimacie przy przymkniętych szparkach w liściu spada stężenie CO₂ i gromadzi się O₂ z fazy jasnej, przez co RuBisCO przyłącza tlen do RuBP, wywołując stratne <strong>fotooddychanie</strong> (zużywa ATP i uwalnia CO₂ bez produkcji cukrów). Rośliny <strong>C4</strong> (kukurydza, trzcina cukrowa, proso — anatomia wieńcowa Kranza) eliminują ten problem przez <strong>rozdział przestrzenny</strong>: w miękiszu asymilacyjnym <strong>karboksylaza PEP</strong> (o dużym powinowactwie do węgla i braku powinowactwa do O₂) wiąże CO₂ w 4-węglowy szczawiooctan → jabłczan, transportowany do komórek pochwy okołowiązkowej, gdzie dekarboksylacja zagęszcza CO₂ wokół RuBisCO. Sukulenty <strong>CAM</strong> (kaktusy, grubosz, agawa, ananas) stosują <strong>rozdział czasowy</strong>: otwierają szparki wyłącznie w nocy, wiążąc CO₂ przez karboksylazę PEP do jabłczanu magazynowanego w wakuolach, a za dnia przy zamkniętych szparkach dekarboksylują jabłczan i prowadzą cykl Calvina przy dostępie ATP i NADPH ze światła słonecznego.",
          "Według <strong>prawa czynników ograniczających (Blackmana)</strong> o tempie fotosyntezy decyduje czynnik znajdujący się w największym niedoborze (minimum). Na wykresie zależności wymiany gazowej CO₂ od natężenia światła przy niskim oświetleniu przeważa oddychanie komórkowe (bilans netto ujemny). W <strong>świetlnym punkcie kompensacyjnym</strong> intensywność fotosyntezy zrównuje się z intensywnością oddychania (pobieranie CO₂ = wydzielaniu CO₂, fotosynteza netto = 0). Po dalszym wzroście natężenia światła krzywa osiąga plateau w <strong>punkcie wysycenia świetlnego</strong> — światło przestaje ograniczać proces, a czynnikiem limitującym staje się niskie stężenie atmosferycznego CO₂ (~0,04 %) lub zbyt niska/zbyt wysoka temperatura hamująca enzymy stromy.",
        ],
        comparisonMatrix: {
          title:
            "Porównanie asymilacji węgla u roślin typu C3, C4 oraz sukulentów CAM",
          headers: [
            "Cecha fizjologiczno-anatomiczna",
            "Rośliny C3 (np. pszenica, dąb)",
            "Rośliny C4 (np. kukurydza, trzcina)",
            "Rośliny CAM (np. grubosz, ananas)",
          ],
          rows: [
            [
              "Pierwotny enzym wiążący CO₂ z powietrza",
              "RuBisCO (rybulozo-1,5-bisfosforan)",
              "Karboksylaza PEP (fosfoenolopirogronian)",
              "Karboksylaza PEP (w nocy)",
            ],
            [
              "Pierwszy stabilny produkt karboksylacji",
              "PGA — związek 3-węglowy (3C)",
              "Szczawiooctan / jabłczan — związek 4-węglowy (4C)",
              "Szczawiooctan / jabłczan gromadzony w wakuoli (4C)",
            ],
            [
              "Sposób rozdzielenia wiązania CO₂ i cyklu Calvina",
              "Brak rozdziału (oba w tych samych komórkach mezofilu za dnia)",
              "Rozdział przestrzenny: mezofil (wiązanie C4) → pochwa okołowiązkowa (RuBisCO)",
              "Rozdział czasowy: noc (wiązanie C4) → dzień (dekarboksylacja i cykl Calvina)",
            ],
            [
              "Otwarcie szparek i gospodarka wodna",
              "Otwarte w dzień; duża transpiracja, zamykanie w upał",
              "Częściowo przymknięte w dzień; wysoka efektywność zużycia wody",
              "Otwarte wyłącznie w nocy; minimalna utrata wody na pustyni",
            ],
            [
              "Wrażliwość na fotooddychanie",
              "Wysoka w upale i przy niskim stężeniu CO₂",
              "Znikoma (aktywne pompowanie CO₂ wokół RuBisCO)",
              "Niska (wysokie wewnętrzne stężenie CO₂ z rozkładu jabłczanu w dzień)",
            ],
          ],
          caption:
            "Uwaga maturalna: zarówno rośliny C4, jak i CAM posiadają enzym RuBisCO i przeprowadzają pełny cykl Calvina wyłącznie w dzień, ponieważ wymaga on ATP i NADPH z fazy jasnej.",
        },
        methodologyBox: {
          title:
            "Wyznaczenie czynnika ograniczającego fotosyntezę (stężenie CO₂ vs natężenie światła) u moczarki kanadyjskiej",
          scenario:
            "Pędy moczarki kanadyjskiej (Elodea canadensis) o jednakowej długości i masie umieszczono kolejno w czterech zlewkach z wodą o stałej temperaturze 22 °C zawierających wodorowęglan sodu (NaHCO₃ będący źródłem rozpuszczonego CO₂) o stężeniach: 0 %, 0,2 %, 0,5 % i 1,0 %. Każdą serię oświetlono lampą LED dającą wysokie, wysycające natężenie światła białego i policzono liczbę pęcherzyków O₂ wydzielanych z ciętej łodygi w ciągu 3 minut.",
          researchProblem:
            "Czy przy stałym, wysycającym natężeniu światła wzrost stężenia NaHCO₃ (źródła CO₂) wpływa na intensywność fotosyntezy u moczarki kanadyjskiej?",
          hypothesis:
            "Przy wysycającym natężeniu światła wzrost stężenia NaHCO₃ w zakresie 0–0,5 % zwiększa intensywność wydzielania tlenu w fotosyntezie aż do wysycenia układu enzymatycznego.",
          independentVariable:
            "Stężenie NaHCO₃ (dostępność CO₂) w roztworze otaczającym moczarkę",
          dependentVariable:
            "Liczba pęcherzyków O₂ wydzielanych przez pęd moczarki w ciągu 3 minut",
          controlSetup:
            "Próba kontrolna w wodzie przegotowanej bez dodatku NaHCO₃ (0 % — brak źródła węgla) oraz kontrola zaciemniona przy 0,5 % NaHCO₃ (weryfikacja, że pęcherzyki O₂ pochodzą z fotosyntezy); stała temperatura 22 °C, identyczne oświetlenie i ten sam fragment rośliny.",
          expectedConclusion:
            "W próbie bez NaHCO₃ pęcherzyki nie wydzielają się; wraz ze wzrostem stężenia NaHCO₃ z 0,2 % do 0,5 % tempo wydzielania O₂ wyraźnie rośnie, co dowodzi, że powyżej punktu wysycenia świetlnego czynnikiem ograniczającym fotosyntezę (zgodnie z prawem Blackmana) było stężenie CO₂.",
        },
        keyTakeaways: [
          "Cały wydzielany O₂ w fotosyntezie pochodzi z fotolizy H₂O w PSII (P680), nigdy z cząsteczki CO₂.",
          "Fosforylacja niecykliczna (PSII + PSI) daje ATP, NADPH i O₂; fosforylacja cykliczna (tylko PSI) wytwarza wyłącznie ATP, równoważąc zapotrzebowanie cyklu Calvina (9 ATP : 6 NADPH na 1 PGAL).",
          "W chloroplastach H⁺ pompowane są ze stromy do wnętrza (światła) tylakoidu — tam panuje najniższe pH, a syntaza ATP wypuszcza H⁺ z powrotem do stromy.",
          "Rośliny C4 rozdzielają wiązanie węgla przestrzennie (mezofil → pochwa okołowiązkowa), a CAM czasowo (noc → dzień) dzięki karboksylazie PEP.",
          "W świetlnym punkcie kompensacyjnym fotosynteza równoważy oddychanie komórkowe (wymiana netto CO₂ = 0); powyżej punktu wysycenia świetlnego proces limituje CO₂ lub temperatura.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Rośliny typu CAM przeprowadzają cykl Calvina w nocy, kiedy aparaty szparkowe są otwarte i pobierają CO₂.",
            correctAnswer:
              "W nocy rośliny CAM jedynie wiążą pobrany CO₂ przez karboksylazę PEP w <strong>kwas jabłkowy</strong> (magazynowany w wakuoli), natomiast sam <strong>cykl Calvina</strong> przebiega za dnia, ponieważ wymaga bieżącej dostawy <strong>ATP i NADPH</strong> z fazy zależnej od światła.",
            examinerReason:
              "Cykl Calvina nie może zachodzić bez ATP i NADPH wytwarzanych w fazie jasnej przy oświetleniu.",
          },
          {
            wrongAnswer:
              "Gdy roślina otrzymuje światło białe w nadmiarze, zwiększenie natężenia światła przy niskim stężeniu CO₂ (0,04 %) przyspiesza fotosyntezę w nieskończoność.",
            correctAnswer:
              "Po przekroczeniu <strong>punktu wysycenia świetlnego</strong> natężenie światła przestaje być czynnikiem ograniczającym — tempo fotosyntezy limituje wtedy <strong>stężenie CO₂</strong> (substratu dla RuBisCO) lub aktywność enzymów w danej temperaturze (<strong>prawo Blackmana</strong>).",
            examinerReason:
              "Niedocenianie prawa minimum (czynnika ograniczającego Blackmana) na krzywych plateau w zadaniach CKE.",
          },
          {
            wrongAnswer:
              "Podczas fotolizy wody w fazie jasnej uwalniany tlen pochodzi częściowo z rozszczepienia dwutlenku węgla przyłączonego przez RuBisCO.",
            correctAnswer:
              "Cały cząsteczkowy tlen (<strong>O₂</strong>) wydzielany w fotosyntezie pochodzi wyłącznie z <strong>fotolizy wody (H₂O)</strong> przy fotosystemie II (PSII); atomy tlenu z CO₂ trafiają do szkieletów cukrów oraz cząsteczek H₂O powstających wtórnie.",
            examinerReason:
              "Klasyczny błąd izotopowy (eksperyment z ¹⁸O): znakowanie H₂¹⁸O daje ¹⁸O₂, natomiast C¹⁸O₂ nie znakuje wydzielanego tlenu.",
          },
          {
            wrongAnswer:
              "W fosforylacji cyklicznej z udziałem samego PSI powstają jednocześnie ATP, zredukowany NADPH oraz niewielkie ilości tlenu.",
            correctAnswer:
              "W transporcie <strong>cyklicznym</strong> elektrony wracają z ferredoksyny przez cytochrom $b_6f$ na <strong>PSI</strong>, dlatego powstaje wyłącznie <strong>ATP</strong> — nie zachodzi fotoliza wody (brak O₂) ani redukcja NADP⁺ (brak NADPH).",
            examinerReason:
              "Przypisywanie fotolizy i redukcji NADP⁺ fosforylacji cyklicznej zamiast niecyklicznej.",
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
            id: "bio-m3-l4-tf-2",
            type: "tf",
            statement:
              "W eksperymencie T. Engelmanna bakterie tlenowe najliczniej gromadziły się wokół fragmentów skrętnicy oświetlonych światłem zielonym (ok. 530–560 nm), ponieważ chlorofile najsilniej pochłaniają tę długość fali.",
            isTrue: false,
            explanation:
              "Fałsz — chlorofile odbijają światło zielone (stąd barwa liści), a najsilniej absorbują barwę fioletowo-niebieską oraz czerwoną, dlatego w tych właśnie pasmach bakterie tlenowe gromadziły się najliczniej (najintensywniejsze wydzielanie O₂).",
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
              "Zamknięcie aparatów szparkowych odcina dopływ CO₂ z atmosfery przy równoczesnym wydzielaniu O₂ z fazy jasnej fotosyntezy, co drastycznie obniża stosunek stężeń CO₂ do O₂ w przestrzeniach międzykomórkowych liścia. Ponieważ <strong>RuBisCO</strong> ma właściwości zarówno <strong>karboksylazy, jak i oksygenazy</strong>, przy wysokim stężeniu O₂ wiąże do <strong>RuBP tlen zamiast dwutlenku węgla</strong>.",
            rubricChecklist: [
              "wskazano spadek stężenia CO₂ i/lub wzrost stężenia O₂ w liściu po zamknięciu aparatów szparkowych",
              "odniesiono się do podwójnej funkcji RuBisCO (konkurencja O₂ z CO₂ o miejsce aktywne / aktywność oksygenazowa)",
              "powiązano to z przyłączaniem O₂ do RuBP kosztem karboksylacji",
            ],
          },
          {
            id: "bio-m3-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Porównaj fosforylację niecykliczną i fosforylację cykliczną w fazie jasnej fotosyntezy pod względem uczestniczących fotosystemów, zachodzenia fotolizy wody, powstających produktów oraz znaczenia dla zbilansowania cyklu Calvina.",
            modelAnswer:
              "W fosforylacji <strong>niecyklicznej</strong> współpracują oba fotosystemy (<strong>PSII i PSI</strong>), zachodzi <strong>fotoliza wody</strong> z wydzieleniem O₂, a produktami są <strong>ATP oraz NADPH</strong>; natomiast w fosforylacji <strong>cyklicznej</strong> uczestniczy wyłącznie <strong>PSI</strong>, nie zachodzi rozkład wody ani wydzielanie O₂, a jedynym produktem jest <strong>ATP</strong>. Cykl Calvina zużywa więcej ATP niż NADPH (stosunek <strong>9 ATP : 6 NADPH</strong> na 1 PGAL), dlatego fosforylacja cykliczna uzupełnia niedobór ATP.",
            rubricChecklist: [
              "wskazano udział PSII + PSI w niecyklicznej vs samego PSI w cyklicznej",
              "wskazano fotolizę wody/wydzielanie O₂ i syntezę NADPH wyłącznie w niecyklicznej wobec produkcji samego ATP w cyklicznej",
              "uzasadniono funkcję fosforylacji cyklicznej uzupełnianiem wyższego zapotrzebowania cyklu Calvina na ATP względem NADPH",
            ],
          },
          {
            id: "bio-m3-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "Na wykresie przedstawiającym intensywność wymiany gazowej u rośliny światłolubnej przy stężeniu CO₂ równym 0,04 % krzywa osiąga wartość zerową przy natężeniu światła 40 µmol/(m²·s), a powyżej 600 µmol/(m²·s) przestaje rosnąć mimo dalszego zwiększania oświetlenia. Po podniesieniu stężenia CO₂ do 0,10 % krzywa plateau przesuwa się wyraźnie w górę. Wykaż, jakie procesy odpowiadają za oba punkty graniczne na krzywej przy 0,04 % CO₂.",
            modelAnswer:
              "Przy natężeniu 40 µmol/(m²·s) znajduje się <strong>świetlny punkt kompensacyjny</strong>, w którym tempo pobierania CO₂ w fotosyntezie dokładnie równoważy tempo wydzielania CO₂ w <strong>oddychaniu komórkowym</strong> (wymiana netto = 0). Powyżej 600 µmol/(m²·s) roślina osiąga <strong>punkt wysycenia świetlnego</strong> i zgodnie z prawem Blackmana czynnikiem limitującym staje się niskie stężenie <strong>CO₂</strong> (0,04 %) — czego dowodzi wzrost plateau po zwiększeniu stężenia CO₂ do 0,10 %.",
            rubricChecklist: [
              "zidentyfikowano punkt 40 µmol/(m²·s) jako świetlny punkt kompensacyjny (zrównanie fotosyntezy z oddychaniem)",
              "zidentyfikowano 600 µmol/(m²·s) jako punkt wysycenia świetlnego",
              "wykazano, że powyżej punktu wysycenia czynnikiem ograniczającym było stężenie CO₂ (wzrost po podniesieniu do 0,10 %)",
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
        estimatedMinutes: 20,
        examWeightLabel: "Pewniak CKE • 3–5 pkt z mikrobiologii i wirusologii",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-901-wirusy-bakterie-plazmidy-i-antybiotykoopornosc",
        relatedChapter: {
          label: "Wirusy, bakterie, plazmidy i antybiotykooporność (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-901-wirusy-bakterie-plazmidy-i-antybiotykoopornosc",
        },
        summary:
          "Symetrie kapsydów, cykl lityczny vs lizogeniczny (profag), cykl replikacyjny retrowirusa HIV (CD4⁺, odwrotna transkryptaza, integraza, proteaza), ściana bakterii G+ vs G−, transfer poziomy genów (koniugacja, transformacja, transdukcja) oraz nitrogenaza w brodawkach i heterocystach.",
        coreExplanation: [
          "<strong>Wirusy</strong> są bezkomórkowymi pasożytami wewnątrzkomórkowymi pozbawionymi własnych rybosomów i metabolizmu energetycznego. Kompletny wirion składa się z jednego rodzaju kwasu nukleinowego (dsDNA, ssDNA, dsRNA lub ssRNA) oraz białkowego <strong>kapsydu</strong> o symetrii <strong>helikalnej</strong> (np. wirus mozaiki tytoniu TMV), <strong>ikosaedralnej / dwudziestościennej</strong> (np. adenowirusy, kapsyd rdzeniowy HIV) lub <strong>złożonej</strong> (bakteriofagi typu T4 z główką ikosaedralną, kurczliwym ogonkiem i włókienkami przyczepowymi). Wirusy osłonkowe (HIV, grypa, SARS-CoV-2) mają dodatkowo zewnętrzną dwuwarstwę lipidową pobraną z błony gospodarza z wbudowanymi własnymi glikoproteinami rozpoznającymi receptory komórki docelowej.",
          "Po wniknięciu genomu do komórki bakterii bakteriofagi mogą realizować dwie strategie: w <strong>cyklu litycznym</strong> (fagi wirulentne) natychmiast przejmują rybosomy 70S i nukleotydy bakterii, syntetyzują białka kapsydu, namnażają DNA faga i powodują <strong>lizę</strong> komórki przy udziale fagowego lizozymu, uwalniając potomne wiriony. W <strong>cyklu lizogenicznym</strong> (fagi łagodne, np. fag λ) DNA faga integruje się z chromosomem bakteryjnym jako nieaktywny <strong>profag</strong> i powiela biernie przy kolejnych podziałach bakterii, nie zabijając jej i nadając odporność na nadkażenie. Pod wpływem czynników stresowych (np. promieniowania UV uszkadzającego DNA) dochodzi do <strong>indukcji profaga</strong> — wycięcia go z chromosomu i przejścia w cykl lityczny.",
          "<strong>Retrowirusy</strong> (np. HIV) są wirusami osłonkowymi zawierającymi w stożkowatym kapsydzie dwie kopie (+)ssRNA oraz trzy kluczowe enzymy wirusowe: <strong>odwrotną transkryptazę</strong>, <strong>integrazę</strong> i <strong>proteazę</strong>. Glikoproteina gp120 osłonki rozpoznaje receptor <strong>CD4</strong> (wraz z koreceptorem CCR5/CXCR4) na powierzchni <strong>limfocytów T pomocniczych ($T_h$)</strong> i makrofagów. Po fuzji osłonki z błoną odwrotna transkryptaza przepisuje ssRNA na dsDNA (<strong>prowirus</strong>), integraza wbudowuje go w genom jądrowy gospodarza (stąd przewlekła latencja i brak możliwości pełnej eradykacji klasycznymi metodami), a proteaza tnie długie poliproteiny wirusowe podczas dojrzewania nowych wirionów. Zastosowanie inhibitorów odwrotnej transkryptazy, integrazy i proteazy hamuje replikację HIV, natomiast antybiotyki są wobec wirusów całkowicie bezsilne.",
          "<strong>Bakterie</strong> to prokarionty bez otoczki jądrowej (kolisty genofor w nukleoidzie, opcjonalne koliste <strong>plazmidy</strong>, rybosomy 70S). Budowa ściany komórkowej z <strong>peptydoglikanu (mureiny)</strong> decyduje o wyniku barwienia Grama: bakterie <strong>Gram-dodatnie ($\\text{G}^+$)</strong> posiadają grubą, wielowarstwową ścianę mureinową z kwasami tejchojowymi (zatrzymują kompleks fioletu krystalicznego z jodem → barwa fioletowa), natomiast bakterie <strong>Gram-ujemne ($\\text{G}^-$)</strong> mają cienką warstwę mureiny przykrytą <strong>zewnętrzną błoną lipidowo-polisacharydową zawierającą endotoksynę LPS</strong> (odbarwiają się alkoholem i przyjmują różową safraninę). <strong>Penicyliny (β-laktamy)</strong> blokują transpeptydazy sieciujące mureinę (działają na dzielące się bakterie, silniej na $\\text{G}^+$), a <strong>lizozym</strong> (obecny we łzach i ślinie) hydrolizuje wiązania glikozydowe peptydoglikanu — oba nie działają na wirusy ani bezścienne mykoplazmy.",
          "Ponieważ bakterie dzielą się bezpłciowo przez podział poprzeczny (amitozę/rozszczepienie), zmienność genetyczną zapewnia im <strong>horyzontalny transfer genów</strong>: <strong>koniugacja</strong> (przekazanie replikowanej nici plazmidu F lub plazmidu antybiotykooporności <strong>R</strong> przez pilus płciowy z dawcy $\\text{F}^+$ do biorcy $\\text{F}^-$), <strong>transformacja</strong> (pobranie nagiego DNA z otoczenia przez komórki kompetentne) oraz <strong>transdukcja</strong> (przeniesienie fragmentu DNA bakteryjnego przez bakteriofaga). Kluczowym procesem metabolicznym wybranych prokariontów jest <strong>biologiczne wiązanie azotu atmosferycznego ($\\text{N}_2 \\to \\text{NH}_3/\\text{NH}_4^+$)</strong> przez kompleks <strong>nitrogenazy</strong> kosztem dużych nakładów ATP. Ponieważ nitrogenaza ulega nieodwracalnej inaktywacji przez wolny O₂, u bakterii brodawkowych <em>Rhizobium</em> tlen jest wiązany i dawkowany przez <strong>leghemoglobinę</strong> w brodawkach roślin bobowatych, natomiast u nitkowatych sinic (np. <em>Anabaena</em>) wiązanie $\\text{N}_2$ zachodzi w grubościennych <strong>heterocystach pozbawionych fotosystemu II (PSII)</strong> (nie wydzielają O₂, lecz wytwarzają ATP w cyklicznej fosforylacji przy PSI).",
        ],
        comparisonMatrix: {
          title:
            "Porównanie wirusów oraz bakterii Gram-dodatnich (G⁺) i Gram-ujemnych (G⁻)",
          headers: [
            "Cecha strukturalno-metaboliczna",
            "Wirusy (np. HIV, bakteriofag T4)",
            "Bakterie Gram-dodatnie (G⁺)",
            "Bakterie Gram-ujemne (G⁻)",
          ],
          rows: [
            [
              "Organizacja i materiał genetyczny",
              "Bezkomórkowa; DNA albo RNA (nigdy oba naraz w wirionie)",
              "Komórka prokariotyczna; kolisty genofor (dsDNA) + plazmidy",
              "Komórka prokariotyczna; kolisty genofor (dsDNA) + plazmidy",
            ],
            [
              "Osłony zewnętrzne i wynik barwienia Grama",
              "Białkowy kapsyd (+ ew. osłonka lipidowa gospodarza); nie barwią się metodą Grama",
              "Gruba, wielowarstwowa ściana z mureiny + kwasy tejchojowe; barwa fioletowa",
              "Cienka warstwa mureiny + zewnętrzna błona z LPS (endotoksyna); barwa różowa",
            ],
            [
              "Rybosomy i własny metabolizm ATP",
              "Brak rybosomów i własnego metabolizmu (korzystają z gospodarza)",
              "Rybosomy 70S; własny metabolizm (oddychanie, fermentacja, fotosynteza)",
              "Rybosomy 70S; własny metabolizm (w tym wiązanie N₂ u Rhizobium i sinic)",
            ],
            [
              "Wrażliwość na penicyliny i lizozym",
              "Całkowity brak wrażliwości (brak peptydoglikanu i rybosomów 70S)",
              "Wysoka wrażliwość (odsłonięta gruba warstwa peptydoglikanu)",
              "Niższa wrażliwość (zewnętrzna błona z LPS utrudnia przenikanie leku)",
            ],
            [
              "Sposób powielania i źródło zmienności",
              "Namnażanie wewnątrzkomórkowe (cykl lityczny/lizogeniczny); mutacje, rekombinacja",
              "Podział bezpośredni; zmienność przez koniugację, transformację, transdukcję",
              "Podział bezpośredni; zmienność przez koniugację (np. plazmid R), transformację, transdukcję",
            ],
          ],
          caption:
            "Zapamiętaj CKE: przetrwalniki bakterii (endospory) służą wyłącznie przetrwaniu skrajnych warunków przez jedną komórkę, a koniugacja jest procesem płciowym bez zwiększania liczebności.",
        },
        methodologyBox: {
          title:
            "Wykrywanie horyzontalnego transferu oporności na ampicylinę (plazmidu R) na drodze koniugacji bakteryjnej",
          scenario:
            "Przygotowano dwa szczepy Escherichia coli: szczep dawcy (A) niosący plazmid R z genem β-laktamazy (oporny na ampicylinę Amp⁺, ale wrażliwy na streptomycynę Str⁻) oraz szczep biorcy (B) bez plazmidu R, lecz z chromosomalną mutacją oporności na streptomycynę (Amp⁻, Str⁺). Oba szczepy zmieszano w bulionie (próba M), inkubowano 2 godziny w 37 °C, po czym wysiano próbę M oraz osobno oba szczepy wyjściowe (A i B) na podłoże stałe zawierające jednocześnie ampicylinę i streptomycynę.",
          researchProblem:
            "Czy inkubacja mieszana szczepów E. coli (Amp⁺ Str⁻ oraz Amp⁻ Str⁺) prowadzi do powstania komórek opornych jednocześnie na oba antybiotyki w wyniku transferu plazmidu R?",
          hypothesis:
            "Po wspólnej inkubacji w próbie mieszanej powstają kolonie oporne na ampicylinę i streptomycynę na skutek koniugacyjnego przekazania plazmidu R ze szczepu A do szczepu B.",
          independentVariable:
            "Skład posiewu bakteryjnego na płytkach selekcyjnych (szczep A solo vs szczep B solo vs mieszanka A + B po inkubacji)",
          dependentVariable:
            "Liczba kolonii bakteryjnych wyrastających na podłożu z ampicyliną i streptomycyną",
          controlSetup:
            "Posiew samego szczepu A oraz samego szczepu B na podłoże z dwoma antybiotykami (kontrole negatywne wykluczające spontaniczne mutacje podwójnej oporności); stała temperatura 37 °C i skład podłoża.",
          expectedConclusion:
            "Na płytkach z samym szczepem A oraz samym szczepem B nie wyrastają żadne kolonie, natomiast z mieszanki M wyrastają liczne kolonie (Amp⁺ Str⁺), co dowodzi przekazania plazmidu R oporności na ampicylinę ze szczepu A do biorcy B w procesie koniugacji.",
        },
        keyTakeaways: [
          "Antybiotyki (penicyliny, tetracykliny) nie działają na wirusy, ponieważ wirusy nie posiadają ściany peptydoglikanowej ani rybosomów 70S.",
          "W cyklu lizogenicznym DNA faga integruje się jako profag z chromosomem bakterii, a po stresie (np. UV) ulega indukcji i przechodzi w cykl lityczny.",
          "HIV infekuje komórki CD4⁺ (limfocyty T pomocnicze, makrofagi), przepisując ssRNA na dsDNA (prowirus) dzięki odwrotnej transkryptazie i integrując go z genomem gospodarza.",
          "Koniugacja bakterii przenosi plazmidy (np. plazmid R oporności na antybiotyki) i zwiększa zmienność bez rozmnażania; endospory to formy przetrwalnikowe, nie rozrodcze.",
          "Wiązanie N₂ przez wrażliwą na tlen nitrogenazę wymaga ochrony przed O₂: w brodawkach bobowatych zapewnia ją leghemoglobina, a u sinic — heterocysty pozbawione PSII.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Leczenie przeziębienia lub grypy wywołanej przez wirusy antybiotykiem β-laktamowym niszczy kapsydy wirusowe.",
            correctAnswer:
              "Antybiotyki β-laktamowe hamują enzymy syntetyzujące bakteryjną ścianę z <strong>peptydoglikanu (mureiny)</strong>, którego wirusy w ogóle nie posiadają (nie mają też <strong>rybosomów 70S</strong>), dlatego są całkowicie nieskuteczne wobec infekcji wirusowych.",
            examinerReason:
              "Brak wskazania molekularnego celu działania antybiotyków (mureina / rybosomy 70S) i nieobecności tych struktur u wirusów.",
          },
          {
            wrongAnswer:
              "Przetrwalniki (endospory) bakterii służą im do szybkiego rozmnażania bezpłciowego w korzystnych warunkach.",
            correctAnswer:
              "Endospora jest pojedynczą <strong>formą przetrwalnikową</strong> powstającą kosztem odwodnienia i otorbienia jednej komórki bakteryjnej w <strong>stresie środowiskowym</strong> — nie zwiększa liczebności populacji.",
            examinerReason:
              "Rozmnażanie bakterii zachodzi przez podział bezpośredni (amitozę/rozszczepienie poprzeczne), natomiast endospora jest wyłącznie strategią przeżycia.",
          },
          {
            wrongAnswer:
              "Koniugacja jest formą rozmnażania płciowego bakterii, ponieważ prowadzi do podwojenia liczby komórek po połączeniu gamet.",
            correctAnswer:
              "Koniugacja u bakterii jest <strong>procesem płciowym (horyzontalnym transferem genów)</strong> polegającym na przekazaniu kopii plazmidu lub fragmentu DNA przez pilus płciowy — nie dochodzi w niej do zlewania gamet ani wzrostu liczby komórek.",
            examinerReason:
              "Klucz CKE rygorystycznie rozróżnia proces płciowy (wymiana materiału genetycznego) od rozmnażania płciowego.",
          },
          {
            wrongAnswer:
              "Heterocysty u sinic produkują tlen w fotosystemie II, który przyspiesza wiązanie azotu atmosferycznego przez nitrogenazę.",
            correctAnswer:
              "Heterocysty sinic mają grubą ścianę ograniczającą dyfuzję O₂ i są całkowicie <strong>pozbawione fotosystemu II (PSII)</strong>, dzięki czemu nie uwalniają wolnego <strong>O₂ inaktywującego nitrogenazę</strong>, a potrzebne ATP czerpią z cyklicznej fosforylacji w PSI.",
            examinerReason:
              "Odwrotne powiązanie roli PSII i tlenu w regulacji aktywności kompleksu nitrogenazy.",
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
            id: "bio-m4-l1-tf-2",
            type: "tf",
            statement:
              "Bakteriofagi w stanie profaga nie niszczą natychmiast komórki bakteryjnej i powielają swój DNA wraz z chromosomem gospodarza podczas kolejnych podziałów bakterii.",
            isTrue: true,
            explanation:
              "Prawda — to definicyjna cecha cyklu lizogenicznego; dopiero stres (np. promieniowanie UV) indukuje wycięcie profaga i wejście w cykl lityczny.",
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
              "Przedwczesne przerwanie antybiotykoterapii po ustąpieniu objawów eliminuje jedynie najbardziej wrażliwe bakterie, pozostawiając w organizmie subpopulację o wyższej oporności (np. niosącą <strong>plazmid R</strong>). Po spadku stężenia leku te <strong>oporne szczepy</strong> namnażają się bez konkurencji (<strong>selekcja kierunkowa</strong>) i mogą przekazywać plazmidy oporności innym bakteriom w drodze <strong>koniugacji</strong>.",
            rubricChecklist: [
              "wskazano eliminację wyłącznie szczepów wrażliwych i przeżycie bakterii z mutacją lub genem oporności przy zbyt krótkiej terapii",
              "opisano selekcję / namnożenie szczepów opornych po odstawieniu presji antybiotyku",
              "uzasadniono utrwalenie cechy w populacji (podziały i/lub horyzontalny transfer przez koniugację)",
            ],
          },
          {
            id: "bio-m4-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Porównaj budowę ściany komórkowej bakterii Gram-dodatnich i Gram-ujemnych oraz wykaż, dlaczego penicyliny i lizozym działają zazwyczaj słabiej na bakterie Gram-ujemne.",
            modelAnswer:
              "Bakterie Gram-dodatnie mają <strong>grubą, wyeksponowaną warstwę peptydoglikanu (mureiny)</strong> z kwasami tejchojowymi, natomiast bakterie Gram-ujemne posiadają <strong>cienką warstwę mureiny przykrytą zewnętrzną błoną lipidowo-polisacharydową (LPS)</strong>. Obecność zewnętrznej błony u bakterii Gram-ujemnych stanowi barierę utrudniającą dotarcie cząsteczek penicyliny (hamujących sieciowanie mureiny) oraz lizozymu do warstwy peptydoglikanu.",
            rubricChecklist: [
              "zestawiono grubą mureinę bakterii G⁺ z cienką mureiną pod zewnętrzną błoną z LPS u bakterii G⁻",
              "powiązano zewnętrzną błonę G⁻ z funkcją bariery dyfuzyjnej ograniczającej dostęp leku/enzymu",
              "wskazano mureinę (peptydoglikan) jako molekularny cel działania penicyliny lub lizozymu",
            ],
          },
          {
            id: "bio-m4-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "W niciach sinicy Anabaena azot atmosferyczny wiązany jest w wyspecjalizowanych heterocystach, które są pozbawione fotosystemu II (PSII), lecz zachowują fotosystem I (PSI). Wykaż funkcjonalne znaczenie takiego zróżnicowania aparatu fotosyntetycznego heterocyst dla aktywności nitrogenazy.",
            modelAnswer:
              "Brak <strong>fotosystemu II (PSII)</strong> sprawia, że w heterocystach nie zachodzi fotoliza wody i nie uwalnia się <strong>wolny tlen (O₂)</strong>, który nieodwracalnie inaktywuje enzym <strong>nitrogenazę</strong>. Jednocześnie zachowany <strong>fotosystem I (PSI)</strong> prowadzi fosforylację cykliczną, dostarczając dużych ilości <strong>ATP</strong> niezbędnego do redukcji N₂ do amoniaku.",
            rubricChecklist: [
              "powiązano brak PSII z brakiem fotolizy wody i brakiem wydzielania O₂",
              "wskazano ochronę wrażliwego na tlen enzymu nitrogenazy",
              "wskazano rolę zachowanego PSI w cyklicznej produkcji ATP napędzającego wiązanie N₂",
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
        estimatedMinutes: 19,
        examWeightLabel: "Pewniak CKE • 2–4 pkt z różnorodności organizmów",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-24-roznorodnosc-metaboliczna-i-rozmnazanie-bakterii-protistow-grzybow-oraz-porostow",
        relatedChapter: {
          label: "Bakterie, protisty, grzyby i porosty (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-24-roznorodnosc-metaboliczna-i-rozmnazanie-bakterii-protistow-grzybow-oraz-porostow",
        },
        summary:
          "ATP-zależna osmoregulacja wodniczką tętniącą u protistów, trzy typy mejozy (postgamiczna, pregamiczna, pośrednia), cykle Plasmodium i Trypanosoma, biologia grzybów (chityna, glikogen, dikariofaza n+n), ektomikoryza vs endomikoryza oraz skala porostowa SO₂.",
        coreExplanation: [
          "<strong>Protisty</strong> to polifiletyczna grupa eukariontów obejmująca formy jednokomórkowe, kolonijne i wielokomórkowe plechy. Słodkowodne protisty pozbawione sztywnej ściany komórkowej (np. pantofelek, ameba, euglena) żyją w środowisku <strong>hipotonicznym</strong>, przez co woda stale napływa do ich wnętrza na drodze <strong>osmozy</strong>. Aby zapobiec rozsadzeniu komórki, woda jest aktywnie pompowana do <strong>wodniczek tętniących</strong> przez pompy protonowe (proces wymagający nakładu <strong>ATP</strong>) i cyklicznie usuwana na zewnątrz. W środowisku izotonicznym lub hipertonicznym (woda morska, pasożyty tkanek zwierząt) napływ osmotyczny wody spada lub ustaje, więc wodniczki tętniące zwalniają albo w ogóle nie występują.",
          "W cyklach rozwojowych protistów występują trzy warianty położenia mejozy: (1) <strong>mejoza postgamiczna (zygotyczna)</strong> — organizm jest haploidalny ($1n$), a mejozie ulega dopiero powstała po zapłodnieniu zygota ($2n$), odtwarzając fazę $1n$ (np. zielenica skrętnica, zarodziec malarii); (2) <strong>mejoza pregamiczna (gametyczna)</strong> — organizm jest diploidalny ($2n$), a mejoza wytwarza bezpośrednio haploidalne gamety (np. brunatnica morszczyn lub orzęsek pantofelek podczas procesu płciowego — koniugacji odnawiającej makronukleus z mikronukleusa); (3) <strong>mejoza pośrednia (sporyczna)</strong> — towarzysząca przemianie pokoleń izomorficznej (sałata morska <em>Ulva</em>) lub heteromorficznej (listownica <em>Laminaria</em> z dużym sporofitem $2n$).",
          "Dwa kluczowe pasożytnicze protisty w zadaniach CKE to zarodziec i świdrowiec. U <strong>zarodźca malarii (<em>Plasmodium</em>)</strong> <strong>żywicielem ostatecznym</strong> jest samica komara widliszka (<em>Anopheles</em>), ponieważ w jej jelicie dochodzi do fuzji gamet i <strong>rozmnażania płciowego</strong> (powstaje ruchoma ookineta i oocysta dająca sporozoity wędrujące do gruczołów ślinowych). Człowiek pełni funkcję <strong>żywiciela pośredniego</strong>, w którego hepatocytach, a następnie erytrocytach zachodzi wyłącznie wielokrotne rozmnażanie bezpłciowe (<strong>schizogonia</strong>), a jednoczesny rozpad zakażonych erytrocytów uwalnia toksyczne produkty powodujące cykliczne ataki gorączki. Z kolei <strong>świdrowiec gambijski (<em>Trypanosoma brucei</em>)</strong> wywołujący śpiączkę afrykańską (wektor: mucha tse-tse) unika zniszczenia przez układ odpornościowy dzięki <strong>zmienności antygenowej</strong> — cyklicznie wymienia glikoproteiny osłonki powierzchniowej (VSG), zmuszając limfocyty B gospodarza do produkcji nowej puli przeciwciał.",
          "<strong>Grzyby</strong> są cudzożywnymi eukariontami prowadzącymi <strong>odżywianie osmotroficzne (trawienie zewnętrzne)</strong>: wydzielają enzymy hydrolityczne na zewnątrz strzępek i wchłaniają rozpuszczone monomery całą powierzchnią ciała. Ich ściana komórkowa zbudowana jest z <strong>chityny</strong> (brak celulozy), a materiałem zapasowym jest <strong>glikogen</strong> (cecha wspólna ze zwierzętami). W cyklu rozwojowym workowców i podstawczaków po zlaniu cytoplazmy haploidalnych strzępek (<strong>plazmogamii</strong>) nie dochodzi od razu do zlania jąder — przez długi czas rozwija się grzybnia wtórna oraz owocnik w fazie <strong>dikariofazy ($n + n$)</strong> (komórki dwujądrowe z parą sprzężonych jąder $1n$), a dopiero tuż przed powstaniem zarodników mejotycznych zachodzi <strong>kariogamia ($2n$)</strong> i mejoza.",
          "Większość roślin lądowych żyje w mutualistycznej <strong>mikoryzie</strong> z grzybami: w <strong>ektomikoryzie</strong> (np. borowik i sosna) strzępki oplatają korzeń grubą mufką i wnikają wyłącznie między komórki kory pierwotnej (sieć Hartiga), zastępując włośniki; w <strong>endomikoryzie arbuskularnej</strong> (ok. 80 % roślin zielnych) strzępki przenikają przez ściany komórkowe do wnętrza komórek kory pierwotnej, tworząc rozgałęzione <strong>arbuskule</strong> (bez przebijania błony komórkowej). Grzyb wielokrotnie zwiększa powierzchnię pobierania wody oraz trudno dostępnych jonów (zwłaszcza <strong>fosforanów</strong>), otrzymując od rośliny cukry. <strong>Porosty</strong> (mutualizm grzyba z zielenicą lub sinicą) nie wykształcają kutykuli ani aparatów szparkowych, dlatego chłoną wodę i gazy całą powierzchnią plechy. Ponieważ dwutlenek siarki ($\\text{SO}_2$) zakwasza plechę i rozkłada chlorofil, porosty służą jako wzorcowe <strong>bioindykatory w skali porostowej</strong>: od najodporniejszych form <strong>skorupiastych</strong>, przez <strong>listkowate</strong>, po najbardziej wrażliwe formy <strong>krzaczkowate</strong>.",
        ],
        comparisonMatrix: {
          title:
            "Porównanie biologii protistów słodkowodnych, grzybów oraz porostów",
          headers: [
            "Cecha organizmu",
            "Protisty słodkowodne (np. orzęski)",
            "Grzyby (workowce / podstawczaki)",
            "Porosty (grzyb + zielenica lub sinica)",
          ],
          rows: [
            [
              "Ściana komórkowa i materiał zapasowy",
              "Brak ściany (pelikula białkowa); glikogen / wolutyna",
              "Ściana chitynowa; materiał zapasowy to glikogen i tłuszcze",
              "Strzępki grzyba z chityną + ściana celulozowa lub mureinowa fotobionta",
            ],
            [
              "Sposób odżywiania",
              "Heterotrofia (fagocytoza do wodniczek pokarmowych) lub miksotrofia",
              "Heterotrofia osmotroficzna (trawienie zewnętrzne hydrolazami)",
              "Autotrofia fotobionta (cukry dla grzyba) + pobór wody/soli przez grzyb",
            ],
            [
              "Osmoregulacja i chłonięcie wody",
              "Aktywna wodniczka tętniąca (zużycie ATP) usuwająca wodę osmotyczną",
              "Pobieranie wody z roztworu glebowego całą powierzchnią strzępek",
              "Chłonięcie wody i gazów całą powierzchnią plechy (brak kutykuli)",
            ],
            [
              "Specyficzne fazy cyklu życiowego",
              "Mejoza post-, pre- lub pośrednia; u orzęsków koniugacja (odnowa jąder)",
              "Plazmogamia → długotrwała dikariofaza (n + n) → kariogamia → mejoza",
              "Głównie rozmn. wegetatywne (urwistki, wyrostki) zapewniające oba bionty naraz",
            ],
            [
              "Znaczenie ekologiczne / medyczne",
              "Samooczyszczanie wód; pasożyty (Plasmodium, Trypanosoma)",
              "Destruenci materii organicznej; mikoryza (dostawa fosforanów)",
              "Organizmy pionierskie; bioindykatory stężenia SO₂ (skala porostowa)",
            ],
          ],
          caption:
            "Pamiętaj: dikariofaza (n + n) oznacza komórkę z dwoma odrębnymi jądrami haploidalnymi, a nie pojedyncze jądro diploidalne (2n).",
        },
        methodologyBox: {
          title:
            "Wpływ ciśnienia osmotycznego roztworu zewnętrznego na częstotliwość skurczów wodniczki tętniącej u pantofelka",
          scenario:
            "Kroplę hodowli pantofelka (Paramecium caudatum) umieszczono na trzech szkiełkach podstawowych: A) w wodzie destylowanej (0 % NaCl), B) w roztworze 0,25 % NaCl, C) w roztworze 0,5 % NaCl (zbliżonym do izotonicznego z cytoplazmą pantofelka). Pod mikroskopem świetlnym w temperaturze 20 °C policzono liczbę skurczów wodniczki tętniącej w ciągu 60 sekund dla 10 losowych osobników z każdego wariantu.",
          researchProblem:
            "Czy stężenie chlorku sodu w środowisku zewnętrznym wpływa na częstotliwość skurczów wodniczki tętniącej u pantofelka?",
          hypothesis:
            "Wzrost stężenia NaCl w roztworze zewnętrznym zmniejsza częstotliwość skurczów wodniczki tętniącej u pantofelka wskutek osłabienia osmotycznego napływu wody.",
          independentVariable:
            "Stężenie roztworu NaCl w środowisku zewnętrznym (0 % / 0,25 % / 0,5 %)",
          dependentVariable:
            "Średnia liczba skurczów wodniczki tętniącej na minutę",
          controlSetup:
            "Próba kontrolna w wodzie słodkiej / destylowanej (0 % NaCl — warunki maksymalnie hipotoniczne); pomiar u 10 osobników tego samego klonu, stała temperatura 20 °C i identyczny czas obserwacji.",
          expectedConclusion:
            "W wodzie destylowanej (A) skurcze są najczęstsze, w roztworze 0,25 % NaCl (B) wyraźnie rzadsze, a w 0,5 % NaCl (C) ustają niemal całkowicie, co dowodzi, że praca wodniczki tętniącej równoważy napływ wody wywołany różnicą stężeń osmotycznych.",
        },
        keyTakeaways: [
          "Wodniczka tętniąca protista słodkowodnego usuwa wodę wnikającą osmotycznie ze środowiska hipotonicznego dzięki aktywnemu transportowi z zużyciem ATP.",
          "Dla zarodźca malarii żywicielem ostatecznym jest samica komara widliszka (tam zachodzi rozmnażanie płciowe), a pośrednim człowiek (schizogonia bezpłciowa).",
          "Świdrowiec gambijski (Trypanosoma) ucieka przed układem odpornościowym dzięki cyklicznej zmienności antygenowej glikoprotein powierzchniowych.",
          "Grzyby mają ścianę chitynową, magazynują glikogen, odżywiają się osmotroficznie i przechodzą w cyklu workowców/podstawczaków przez fazę dikariotyczną (n + n).",
          "Porosty nie mają kutykuli i służą jako wskaźniki czystości powietrza (SO₂): najodporniejsze są skorupiaste, a najwrażliwsze krzaczkowate.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Dla zarodźca malarii (Plasmodium) żywicielem ostatecznym jest człowiek, ponieważ to u człowieka pojawiają się groźne objawy gorączki malarycznej.",
            correctAnswer:
              "Żywicielem ostatecznym zarodźca malarii jest <strong>samica komara widliszka</strong>, gdyż w jej przewodzie pokarmowym zachodzi <strong>rozmnażanie płciowe</strong> pasożyta (fuzja gamet); człowiek jest wyłącznie <strong>żywicielem pośrednim</strong>.",
            examinerReason:
              "Klucz CKE definiuje żywiciela ostatecznego ściśle według miejsca rozmnażania płciowego pasożyta, nie według ciężkości objawów klinicznych.",
          },
          {
            wrongAnswer:
              "Przeniesienie pantofelka z wody słodkiej do wody morskiej (hipertonicznej) przyspieszy częstotliwość skurczów jego wodniczki tętniącej.",
            correctAnswer:
              "W wodzie morskiej o wyższym stężeniu soli zmniejsza się (lub odwraca) <strong>napływ osmotyczny wody</strong> do wnętrza komórki, przez co częstotliwość skurczów wodniczki tętniącej gwałtownie <strong>spada</strong>.",
            examinerReason:
              "Im bardziej hipotoniczne środowisko zewnętrzne, tym szybsza praca wodniczki tętniącej — zależność dokładnie odwrotna od założenia błędnej odpowiedzi.",
          },
          {
            wrongAnswer:
              "Strzępki grzybni wtórnej podstawczaków w fazie dikariotycznej (n + n) zawierają pojedyncze jądra diploidalne (2n).",
            correctAnswer:
              "W <strong>dikariofazie (n + n)</strong> plazmogamia zachodzi bez natychmiastowej kariogamii, więc każda komórka strzępki zawiera <strong>dwa odrębne jądra haploidalne (1n + 1n)</strong>, które zlewają się w jądro diploidalne dopiero w podstawce tuż przed mejozą.",
            examinerReason:
              "Mylenie dwujądrowej komórki dikariotycznej (n + n) z komórką diploidalną (2n).",
          },
          {
            wrongAnswer:
              "Podobnie jak rośliny lądowe, grzyby budują ścianę komórkową z celulozy i odkładają w strzępkach skrobię.",
            correctAnswer:
              "Grzyby mają ścianę komórkową zbudowaną z <strong>chityny</strong>, a ich głównym materiałem zapasowym jest <strong>glikogen</strong> (podobnie jak u zwierząt), co stanowi jedną z cech odróżniających je od roślin.",
            examinerReason:
              "Przypisywanie grzybom cech biochemicznych królestwa roślin.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m4-l2-tf",
            type: "tf",
            statement:
              "Mikoryza jest przykładem mutualizmu, w którym grzyb dostarcza roślinie trudno dostępnych jonów fosforanowych i wody, pobierając w zamian związki organiczne z fotosyntezy.",
            isTrue: true,
            explanation:
              "Prawda — rozległa sieć strzępek wielokrotnie zwiększa powierzchnię eksploracji gleby względem samego systemu korzeniowego z włośnikami.",
          },
          {
            id: "bio-m4-l2-tf-2",
            type: "tf",
            statement:
              "W cyklu życiowym zielenicy skrętnicy (Spirogyra) mejoza ma charakter postgamiczny (zygotyczny), dlatego dominującym stadium roślinnym jest pokolenie haploidalne (1n).",
            isTrue: true,
            explanation:
              "Prawda — jedynym diploidalnym stadium u skrętnicy jest przetrwalnikowa zygospora, która kiełkując przechodzi mejozę i odtwarza haploidalną nitkę glonu.",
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
              "Brak ATP uniemożliwia działanie <strong>wodniczki tętniącej</strong> usuwającej nadmiar wody z cytozolu na drodze transportu aktywnego. W <strong>środowisku hipotonicznym</strong> woda stale napływa <strong>osmotycznie</strong> do wnętrza komórki pozbawionej sztywnej ściany komórkowej, co powoduje wzrost objętości i rozerwanie błony.",
            rubricChecklist: [
              "powiązano brak ATP z zahamowaniem aktywnej pracy wodniczki tętniącej",
              "wskazano stały napływ osmotyczny wody z hipotonicznego otoczenia",
              "powiązano brak usuwania wody i brak ściany komórkowej z napęcznieniem i pęknięciem komórki",
            ],
          },
          {
            id: "bio-m4-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Porównaj ektomikoryzę występującą u drzew leśnych (np. sosny z borowikiem) oraz endomikoryzę arbuskularną roślin zielnych pod względem położenia strzępek grzyba względem komórek kory pierwotnej korzenia i wpływu na obecność włośników.",
            modelAnswer:
              "W <strong>ektomikoryzie</strong> strzępki grzyba tworzą zewnętrzną mufkę na korzeniu i wnikają wyłącznie w <strong>przestrzenie międzykomórkowe kory pierwotnej</strong> (sieć Hartiga), powodując zanik włośników korzeniowych. W <strong>endomikoryzie arbuskularnej</strong> strzępki nie tworzą mufki, lecz przenikają przez ściany komórkowe do <strong>wnętrza komórek kory pierwotnej</strong>, formując drzewiaste arbuskule, a roślina zwykle zachowuje część włośników.",
            rubricChecklist: [
              "wskazano występowanie strzępek między komórkami kory + mufkę w ektomikoryzie",
              "wskazano wnikanie strzępek do wnętrza komórek kory pierwotnej (tworzenie arbuskul) w endomikoryzie",
              "zestawiono redukcję włośników w ektomikoryzie z brakiem ich całkowitego zaniku w endomikoryzie",
            ],
          },
          {
            id: "bio-m4-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Uzasadnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "U osób zakażonych świdrowcem gambijskim (Trypanosoma brucei) obserwuje się okresowe, naprzemienne fale namnażania się pasożyta we krwi pomimo intensywnej produkcji swoistych przeciwciał przez układ odpornościowy chorego. Uzasadnij przyczynę nieskuteczności jednorazowej odpowiedzi humoralnej w całkowitym usunięciu pasożyta.",
            modelAnswer:
              "Świdrowiec wykazuje <strong>zmienność antygenową</strong>: część populacji pasożyta przełącza ekspresję genów i wymienia białka powierzchniowe (glikoproteiny osłonki) na nowe warianty. Dotychczas wytworzone <strong>przeciwciała nie rozpoznają zmienionych antygenów</strong>, dzięki czemu ocalałe osobniki ponownie się namnażają, zanim układ odpornościowy wyprodukuje przeciwciała przeciwko kolejnemu wariantowi.",
            rubricChecklist: [
              "nazwano zjawisko zmienności antygenowej / okresowej zmiany glikoprotein powierzchniowych świdrowca",
              "wykazano utratę swoistości istniejących przeciwciał wobec nowego wariantu białek powierzchniowych",
              "powiązano przetrwanie zmienionych osobników z kolejnymi falami namnażania pasożyta",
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
        estimatedMinutes: 20,
        examWeightLabel: "Pewniak CKE • 3–5 pkt z anatomii i fizjologii roślin",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-32-tkanki-roslinne-sklerenchyma-i-tkanki-przewodzace",
        relatedChapter: {
          label: "Tkanki roślinne i przewodzenie (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-32-tkanki-roslinne-sklerenchyma-i-tkanki-przewodzace",
        },
        summary:
          "Merystemy (apikalne, interkalarne, kambium/fellogen), miękisze, kolenchyma vs sklerenchyma, ksylem (cewki/naczynia) vs floem (rurki sitowe i komórki towarzyszące), apoplast/symplast i pasemko Caspary'ego, teoria kohezyjno-napięciowa, parcie korzeniowe/gutacja, K⁺/ABA w szparkach oraz model Müncha.",
        coreExplanation: [
          "Wzrost roślin warunkują tkanki twórcze (<strong>merystemy</strong>): <strong>merystemy wierzchołkowe (apikalne)</strong> pędu i korzenia oraz <strong>merystemy interkalarne (wstawowe)</strong> u podstawy międzywęźli traw (umożliwiają szybki odrost po skoszeniu) odpowiadają za wzrost pierwotny na długość, natomiast <strong>merystemy boczne (wtórne)</strong> — <strong>kambium (miazga twórcza)</strong> odkładające wtórne drewno do wewnątrz i łyko na zewnątrz oraz <strong>fellogen (miazga korkotwórcza)</strong> wytwarzający korek i felodermę — odpowiadają za przyrost wtórny na grubość. Wśród tkanek miękiszowych rozróżniamy: miękisz asymilacyjny (palisadowy i gąbczasty liścia), spichrzowy (bulwy, nasiona), wodonośny (sukulenty) oraz powietrzny — <strong>aerenchymę</strong> o wielkich przestworach międzykomórkowych u roślin wodnych i bagiennych, doprowadzającą O₂ do korzeni w beztlenowym mule.",
          "W zadaniach mikroskopowych CKE zestawia tkanki wzmacniające i przewodzące. <strong>Kolenchyma (zwarcica)</strong> składa się z <em>żywych</em> komórek o nierównomiernie zgrubiałych celulozowo-pektynowych ścianach, dzięki czemu wzmacnia młode, nadal rosnące pędy bez blokowania wydłużania; <strong>sklerenchyma (twardzica)</strong> tworzą <em>martwe</em> komórki o równomiernie zgrubiałych, <strong>zdrewniałych (zlignifikowanych)</strong> ścianach wtórnych (włókna sklerenchymatyczne i sklereidy), usztywniające w pełni wyrośnięte organy. <strong>Ksylem (drewno)</strong> budują martwe, pozbawione protoplastów elementy przewodzące wodę z solami mineralnymi: węższe, wrzecionowate <strong>cewki</strong> z jamkami (dominują u paprotników i nagonasiennych) oraz szersze, drożne na końcach <strong>człony naczyń</strong> tworzące ciągłe rury (okrytonasienne). <strong>Floem (łyko)</strong> tworzą żywe, pozbawione jąder i rybosomów <strong>rurki sitowe</strong> z perforowanymi płytkami sitowymi, utrzymywane przy życiu przez połączone plazmodesmami, bogate w mitochondria <strong>komórki towarzyszące (przyrurkowe)</strong>.",
          "W korzeniu woda z rozpuszczonymi jonami wnika przez włośniki ryzodermy i przemieszcza się przez korę pierwotną dwiema drogami: <strong>apoplastem</strong> (poza protoplastami, przez porowate ściany komórkowe i przestwory międzykomórkowe) oraz <strong>symplastem</strong> (przez cytoplazmę połączoną plazmodesmami). W warstwie śródskórni (<strong>endodermy</strong>) hydrofobowe, przesycone suberyną i ligniną <strong>pasemko Caspary'ego</strong> blokuje przepływ apoplastyczny, zmuszając wodę i jony do przekroczenia wybiórczo przepuszczalnej błony komórkowej żywych komórek endodermy (selektywna bariera przed toksynami oraz aktywne pompowanie jonów do walca osiowego). Akumulacja jonów w naczyniach korzenia obniża potencjał wody i wciąga wodę osmotycznie, wytwarzając <strong>parcie korzeniowe</strong> — gdy wilgotność powietrza jest wysoka i nie zachodzi transpiracja, wypycha ono krople wody przez hydatody liści (<strong>gutacja</strong>). Na przekrojach łodyg dwuliścienne i nagonasienne mają wiązki <strong>otwarte</strong> (z kambium) ułożone w pierścień, a jednoliścienne — rozproszone wiązki <strong>zamknięte</strong> (bez kambium).",
          "Transport wody w górę wysokich drzew napędza bierny względem drewna mechanizm <strong>teorii kohezyjno-napięciowej</strong>: wyparowanie wody ze ścian mezofilu przez otwarte szparki (<strong>transpiracja</strong>) obniża potencjał wody w liściu i generuje ujemne ciśnienie hydrostatyczne (<strong>siłę ssącą</strong>). Słup wody w naczyniach nie ulega przerwaniu dzięki <strong>kohezji</strong> (wiązania wodorowe między cząsteczkami H₂O) oraz <strong>adhezji</strong> (przyleganie wody do hydrofilowych ścian naczyń). Otwarcie <strong>aparatów szparkowych</strong> na świetle wywołuje aktywny wyrzut protonów H⁺ z komórek szparkowych i napływ jonów <strong>K⁺</strong> (oraz Cl⁻/jabłczanu), co obniża potencjał wody w komórkach szparkowych, wciąga wodę osmotycznie i podnosi <strong>turgor</strong> (cieńsza ściana zewnętrzna wygina się mocniej niż gruba ściana od strony szparki). Podczas suszy fitohormon <strong>kwas abscysynowy (ABA)</strong> otwiera kanały wypływu K⁺, obniżając turgor i zamykając szparkę.",
          "Dwukierunkowy transport asymilatów we floemie wyjaśnia <strong>hipoteza przepływu masowego (model Müncha)</strong>: w organie-źródle (np. dojrzałym liściu) komórki towarzyszące przy udziale pomp protonowych zużywających <strong>ATP</strong> aktywnie ładują <strong>sacharozę</strong> do rurki sitowej. Nagromadzenie sacharozy drastycznie obniża potencjał wody w rurce sitowej, co zasysa wodę osmotycznie z sąsiedniego ksylemu i wytwarza wysokie ciśnienie hydrostatyczne (turgor). Roztwór płynie masowo do organu-biorcy (korzenia, pąka, rozwijającego się owocu), gdzie sacharoza jest rozładowywana (zużywana lub odkładana jako skrobia), potencjał wody w rurce rośnie i woda wraca do ksylemu.",
        ],
        comparisonMatrix: {
          title:
            "Zestawienie porównawcze tkanek wzmacniających i przewodzących roślin naczyniowych",
          headers: [
            "Cecha anatomiczno-fizjologiczna",
            "Kolenchyma (zwarcica)",
            "Sklerenchyma (twardzica)",
            "Ksylem (naczynia i cewki)",
            "Floem (rurki sitowe + kom. towarzyszące)",
          ],
          rows: [
            [
              "Stan komórek dojrzałych",
              "Żywe komórki z protoplastem",
              "Martwe komórki (brak protoplastu)",
              "Martwe człony naczyń i cewki",
              "Żywe rurki sitowe (bez jądra) + żywe kom. towarzyszące",
            ],
            [
              "Budowa ściany komórkowej",
              "Nierównomiernie zgrubiała, celulozowo-pektynowa (elastyczna)",
              "Równomiernie zgrubiała, silnie zdrewniała (lignina)",
              "Zdrewniała z zgrubieniami pierścieniowymi, spiralnymi lub jamkami",
              "Pierwotna celulozowa; poprzeczne ściany jako płytki sitowe",
            ],
            [
              "Podstawowa funkcja i kierunek",
              "Podpora młodych, rosnących organów",
              "Sztywna ochrona i wzmocnienie wyrośniętych organów",
              "Jednokierunkowy transport wody i soli mineralnych (korzeń → pęd)",
              "Dwukierunkowy transport asymilatów (źródło → biorca)",
            ],
            [
              "Udział energii ATP samej tkanki",
              "Metabolicznie aktywna (utrzymanie turgoru)",
              "Brak (funkcja czysto mechaniczna)",
              "Transport bierny (siła ssąca transpiracji, kohezja, adhezja)",
              "Aktywny załadunek i rozładunek sacharozy z użyciem ATP",
            ],
            [
              "Typowe występowanie",
              "Pod skórką rosnących łodyg, ogonków liściowych",
              "Łupiny orzechów, miąższ gruszki (sklereidy), włókna łodyg",
              "Wewnętrzna część wiązek przewodzących i słoje drewna",
              "Zewnętrzna część wiązek przewodzących (kora wewnętrzna pnia)",
            ],
          ],
          caption:
            "Na maturze CKE: zaobrączkowanie pnia (usunięcie pierścienia kory z łykiem) nie odcina od razu dopływu wody przez głębiej położony ksylem, ale odcina dopływ sacharozy do korzeni.",
        },
        methodologyBox: {
          title:
            "Wpływ obecności blaszek liściowych i zablokowania aparatów szparkowych wazeliną na szybkość transpiracji w potometrze",
          scenario:
            "Przygotowano trzy ulistnione pędy niecierpka o jednakowej powierzchni liści, odcięte pod wodą i zamocowane szczelnie w trzech identycznych potometrach (rurkach z podziałką mierzących pobór wody). W wariancie A liście pozostawiono nienaruszone; w wariancie B dolną powierzchnię wszystkich liści (gdzie znajdują się aparaty szparkowe) posmarowano cienką warstwą wazeliny; w wariancie C usunięto wszystkie blaszki liściowe. Zestawy umieszczono w jasnym, przewiewnym pomieszczeniu o temperaturze 22 °C i po 60 minutach odczytano ubytek wody z rurki.",
          researchProblem:
            "Czy powierzchnia liści oraz drożność aparatów szparkowych na dolnej stronie blaszki liściowej wpływają na tempo pobierania i transpiracji wody przez pęd rośliny?",
          hypothesis:
            "Zablokowanie aparatów szparkowych wazeliną lub usunięcie liści gwałtownie zmniejsza tempo pobierania wody przez pęd wskutek zahamowania transpiracji szparkowej i spadku siły ssącej.",
          independentVariable:
            "Stan powierzchni transpirującej pędu (liście nienaruszone / dolna strona posmarowana wazeliną / brak liści)",
          dependentVariable:
            "Objętość wody pobranej przez pęd z potometru (cm³/godzinę)",
          controlSetup:
            "Wariant A z nieposmarowanymi, ulistnionymi pędami oraz dodatkowy potometr z pędem zanurzonym w identycznych warunkach przy 100 % wilgotności (lub pędem w ciemności); jednakowe natężenie światła, ruch powietrza i temperatura 22 °C.",
          expectedConclusion:
            "Pęd A pobrał najwięcej wody, pęd B minimalną ilość (pozostała jedynie niewielka transpiracja kutykularna), a pęd C niemal nie pobierał wody — dowodzi to, że głównym motorem biernego transportu wody w ksylemie jest transpiracja przez aparaty szparkowe.",
        },
        keyTakeaways: [
          "Kolenchyma jest żywa (ściana celulozowo-pektynowa, podpiera organy rosnące); sklerenchyma jest martwa (ściana zdrewniała, usztywnia organy dorosłe).",
          "Przewodzenie wody w martwych naczyniach ksylemu napędza bierna siła ssąca transpiracji oraz kohezja i adhezja; ładowanie sacharozy do floemu przez komórki towarzyszące wymaga ATP.",
          "Pasemko Caspary'ego w endodermie korzenia blokuje apoplast i wymusza przekroczenie błony komórkowej (symplast), dając selektywną kontrolę jonową i budując parcie korzeniowe.",
          "Napływ K⁺ do komórek szparkowych podnosi turgor i otwiera szparkę; w stresie suszy hormon ABA powoduje wypływ K⁺ i zamknięcie szparki.",
          "Wiązki otwarte dwuliściennych i nagonasiennych mają kambium między ksylemem a floemem (przyrost wtórny); u jednoliściennych wiązki są zamknięte i rozproszone.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Woda w naczyniach drewna jest pompowana w górę pędu dzięki aktywnym skurczom żywych komórek naczyń zużywających ATP.",
            correctAnswer:
              "Człony naczyń i cewki ksylemu w stanie dojrzałym są <strong>komórkami martwymi</strong> pozbawionymi protoplastów — wodę napędza bierna <strong>siła ssąca transpiracji</strong> oraz siły <strong>kohezji i adhezji</strong>.",
            examinerReason:
              "Mylenie funkcji martwego drewna (transport bierny wody) z żywymi rurkami sitowymi i komórkami towarzyszącymi łyka (aktywny załadunek sacharozy z ATP).",
          },
          {
            wrongAnswer:
              "Kiedy w komórkach szparkowych spada stężenie jonów potasu K⁺, woda napływa do nich osmotycznie i szparka szeroko się otwiera.",
            correctAnswer:
              "<strong>Napływ jonów K⁺</strong> do komórek szparkowych obniża ich potencjał wody, powoduje napływ wody i <strong>wzrost turgoru</strong> (otwarcie szparki); <strong>wypływ K⁺</strong> (np. pod wpływem ABA) obniża turgor i powoduje jej <strong>zamknięcie</strong>.",
            examinerReason:
              "Odwrócenie kierunku przepływu jonów K⁺ oraz skutków osmotycznych otwierających i zamykających aparat szparkowy.",
          },
          {
            wrongAnswer:
              "Łodyga roślin jednoliściennych (np. kukurydzy) zawiera między drewnem a łykiem pierścień kambium umożliwiający coroczny przyrost na grubość.",
            correctAnswer:
              "Rośliny jednoliścienne posiadają rozproszone na całym przekroju łodygi <strong>wiązki przewodzące zamknięte (pozbawione kambium)</strong>, dlatego nie wykazują typowego przyrostu wtórnego na grubość.",
            examinerReason:
              "Przypisywanie kambium i wiązek otwartych roślinom jednoliściennym zamiast dwuliściennym i nagonasiennym.",
          },
          {
            wrongAnswer:
              "Gutacja u roślin zachodzi wtedy, gdy transpiracja jest maksymalnie przyspieszona w upalne, wietrzne południe.",
            correctAnswer:
              "<strong>Gutacja</strong> (wydzielanie kropel wody przez hydatody) występuje przy <strong>bardzo wysokiej wilgotności powietrza i zahamowanej transpiracji</strong> (np. w ciepły, wilgotny poranek), gdy nadciśnienie generowane w korzeniach przez <strong>parcie korzeniowe</strong> wypycha wodę w górę naczyń.",
            examinerReason:
              "Mylenie parcia korzeniowego (dodatnie ciśnienie w wilgotnych warunkach bez transpiracji) z siłą ssącą transpiracji (podciśnienie w suchy dzień).",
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
            id: "bio-m4-l3-tf-2",
            type: "tf",
            statement:
              "U roślin wodnych i bagiennych (np. grzybienia lub tataraku) w łodygach i ogonkach liściowych silnie rozwija się miękisz powietrzny (aerenchyma) zapewniający dyfuzję tlenu do zanurzonych części podwodnych.",
            isTrue: true,
            explanation:
              "Prawda — duże przestwory międzykomórkowe aerenchymy magazynują i przewodzą O₂ z części nadwodnych do korzeni i kłączy pogrążonych w beztlenowym osadzie.",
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
              "Zbudowane z suberyny i ligniny pasemko Caspary'ego <strong>blokuje swobodną wędrówkę roztworu glebowego ścianami komórkowymi (szlak apoplastyczny)</strong>. Woda i rozpuszczone jony muszą przejść przez wybiórczo przepuszczalną <strong>błonę komórkową</strong> żywych komórek endodermy (<strong>szlak symplastyczny</strong>), co pozwala selektywnie kontrolować pobór soli mineralnych i ograniczać wnikanie toksyn czy patogenów do walca osiowego.",
            rubricChecklist: [
              "wskazano zablokowanie transportu apoplastycznego (w ścianach komórkowych) przez pasemko Caspary'ego",
              "wskazano wymuszenie przejścia roztworu przez błonę komórkową żywej komórki endodermy (szlak symplastyczny)",
              "powiązano przekroczenie błony z selektywną kontrolą pobieranych jonów lub ochroną przed toksynami",
            ],
          },
          {
            id: "bio-m4-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Porównaj mechanizm transportu substancji w naczyniach ksylemu oraz w rurkach sitowych floemu, uwzględniając stan komórek przewodzących, kierunek przepływu oraz zapotrzebowanie samej tkanki przewodzącej na ATP.",
            modelAnswer:
              "W <strong>ksylemie</strong> wodę z solami mineralnymi przewodzą <strong>komórki martwe</strong> wyłącznie w górę pędu (od korzeni do liści) w sposób <strong>bierny bez zużycia ATP</strong> przez naczynia, napędzany siłą ssącą transpiracji i kohezją. We <strong>floemie</strong> asymilaty przewodzone są przez <strong>komórki żywe</strong> (rurki sitowe wspierane przez komórki towarzyszące) <strong>dwukierunkowo</strong> (od źródła do biorcy), a ładowanie sacharozy i utrzymanie przepływu masowego Müncha wymaga nakładu <strong>ATP</strong>.",
            rubricChecklist: [
              "zestawiono martwe komórki ksylemu vs żywe komórki rurek sitowych i komórek towarzyszących floemu",
              "porównano jednokierunkowy transport wody w górę w ksylemie vs dwukierunkowy transport asymilatów we floemie",
              "wskazano bierny charakter transportu w ksylemie wobec aktywnego (zależnego od ATP) załadunku sacharozy we floemie",
            ],
          },
          {
            id: "bio-m4-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "Podczas przedłużającej się suszy glebowej w liściach rośliny gwałtownie wzrasta stężenie kwasu abscysynowego (ABA). Wykaż ciąg przyczynowo-skutkowy prowadzący od wzrostu stężenia ABA do ograniczenia utraty wody przez roślinę.",
            modelAnswer:
              "Kwas abscysynowy (<strong>ABA</strong>) wiąże się z receptorami komórek szparkowych i powoduje otwarcie kanałów jonowych dla <strong>wypływu jonów K⁺</strong> (oraz anionów) z komórek szparkowych. Wzrost potencjału wody wywołuje <strong>osmotyczny odpływ wody</strong> z komórek szparkowych do sąsiednich komórek skórki, co obniża ich <strong>turgor</strong> i prowadzi do zamknięcia szparki, ograniczając transpirację.",
            rubricChecklist: [
              "wskazano wypływ jonów K⁺ (i spadek stężenia osmotycznego) w komórkach szparkowych pod wpływem ABA",
              "powiązano zmianę potencjału wody z odpływem wody z komórek szparkowych i spadkiem ich turgoru",
              "wykazano zamknięcie aparatu szparkowego i ograniczenie parowania wody (transpiracji)",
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
        estimatedMinutes: 21,
        examWeightLabel: "Pewniak CKE • 3–5 pkt z cyklów roślinnych i hormonów",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-902-botanika-porownawcza-przemiana-pokolen-i-fitohormony",
        relatedChapter: {
          label: "Botanika porównawcza: przemiana pokoleń i fitohormony (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-902-botanika-porownawcza-przemiana-pokolen-i-fitohormony",
        },
        summary:
          "Ewolucyjna redukcja gametofitu (mszaki → paprotniki → nagonasienne → okrytonasienne), homosporia vs heterosporia, podwójne zapłodnienie i ploidalność tkanek nasienia/owocu, wszystkie 5 klas fitohormonów (doświadczenia Wenta/Darwina, α-amylaza) oraz tropizmy vs nastie.",
        coreExplanation: [
          "W <strong>przemianie pokoleń</strong> wszystkich roślin lądowych obowiązują dwie żelazne reguły podziałów komórkowych: diploidalny <strong>sporofit ($2n$)</strong> wytwarza w zarodniach haploidalne <strong>zarodniki ($1n$)</strong> zawsze na drodze <strong>mejozy</strong>, natomiast haploidalny <strong>gametofit ($1n$)</strong> tworzy gamety (komórkę jajową w rodni i plemniki w plemni) zawsze na drodze <strong>mitozy</strong>. Ewolucyjnie obserwujemy postępującą redukcję gametofitu na rzecz dominacji sporofitu: u <strong>mszaków</strong> (np. płonnik) dominuje zielony, samodzielny <strong>gametofit ($1n$)</strong> (ulistniona łodyżka z chwytnikami), a bezlistny <strong>sporofit ($2n$)</strong> (seta z puszką zarodniową) pasożytuje na nim stale; u <strong>paprotników</strong> oba pokolenia są samodzielne, lecz dominuje duży <strong>sporofit ($2n$)</strong> z korzeniami, łodygą i liśćmi, a gametofit redukuje się do drobnego zielonego <strong>przedrośla ($1n$)</strong>. Większość paproci jest <strong>jednakozarodnikowa (izosporowa)</strong>, natomiast widliczki, paprocie wodne oraz wszystkie rośliny nasienne są <strong>różnozarodnikowe (heterosporowe)</strong> (mikrospory → gametofit męski; makrospory → gametofit żeński). Zarówno mszaki, jak i paprotniki wymagają zewnętrznej <strong>wody</strong> do przepłynięcia wiciowatych plemników do rodni.",
          "U <strong>roślin nasiennych</strong> gametofity ulegają skrajnej redukcji i rozwijają się w obrębie organów sporofitu, całkowicie uniezależniając zapłodnienie od obecności wody w środowisku dzięki lekkiemu <strong>ziarnu pyłku (mikrogametofitowi)</strong> przenoszonemu na zalążek lub znamię słupka oraz wrastającej w tkanki zalążka <strong>łagiewce pyłkowej</strong> dostarczającej komórki plemnikowe do komórki jajowej. U <strong>nagonasiennych</strong> (np. sosny — zapylanej wiatrem) nagie zalążki leżą na łuskach nasiennych szyszki, a odżywczą tkanką nasienia jest <strong>bielmo pierwotne ($1n$)</strong> wywodzące się z żeńskiego gametofitu jeszcze przed zapłodnieniem. U <strong>okrytonasiennych</strong> (zalążki ukryte w zalążni słupka) zachodzi unikalne <strong>podwójne zapłodnienie</strong>: pierwszy plemnik ($1n$) zlewa się z komórką jajową ($1n$), tworząc <strong>zygotę ($2n \to$ zarodek)</strong>, a drugi plemnik ($1n$) łączy się z diploidalnym jądrem wtórnym komórki centralnej woreczka zalążkowego ($2n$), dając <strong>triploidalne bielmo wtórne ($3n$)</strong>. Z całego zalążka rozwija się <strong>nasienie</strong> (przy czym <strong>łupina nasienna $2n$</strong> pochodzi z osłonek zalążka sporofitu macierzystego!), a ze ściany zalążni słupka — <strong>owocnia (owoc, $2n$)</strong>.",
          "<strong>Auksyny (IAA — kwas indolilo-3-octowy)</strong> produkowane głównie w stożku wzrostu pędu transportowane są biegunowo w dół. Zgodnie z <strong>hipotezą wzrostu kwaśnego</strong> pobudzają one w błonie pompy protonowe $\\text{H}^+$-ATPazy, zakwaszając ścianę komórkową i aktywując enzymy (ekspansyny) rozluźniające sieć celulozową, co pozwala turgorowi wydłużyć komórkę. Auksyny utrzymują <strong>dominację wierzchołkową</strong> (hamują rozwój pąków bocznych), stymulują ukorzenianie sadzonek oraz rozwój owoców partenokarpicznych (beznasiennych). Klasyczne doświadczenia <strong>Darwina i Wenta</strong> na koleoptylach owsa dowiodły, że w jednostronnym świetle auksyna przemieszcza się bocznie na <strong>stronę zacienioną</strong> wierzchołka pędu, pobudzając tam szybsze wydłużanie komórek i wygięcie pędu ku światłu (<strong>fototropizm dodatni</strong>); w korzeniu ułożonym poziomo wysokie stężenie IAA po dolnej stronie <em>hamuje</em> wydłużanie komórek, przez co górna strona rośnie szybciej i korzeń zakrzywia się w dół (<strong>grawitropizm dodatni</strong>).",
          "Pozostałe cztery klasy fitohormonów współdziałają lub równoważą działanie auksyn: <strong>gibereliny (GA)</strong> stymulują wydłużanie międzywęźli (znoszą karłowatość genetyczną) oraz <strong>przerywają spoczynek nasion</strong> — w kiełkujących ziarniakach zbóż dyfundują z zarodka do warstwy aleuronowej i indukują syntezę <strong>$\\alpha$-amylazy</strong> hydrolizującej skrobię bielma do cukrów prostych. <strong>Cytokininy</strong> (powstające głównie w merystemach korzeni) stymulują podziały mitotyczne, opóźniają starzenie liści i znoszą dominację wierzchołkową (pobudzają pąki boczne; w kulturach in vitro wysoki stosunek cytokinin do auksyn indukuje pąki pędowe, a niski — korzenie). <strong>Etylen ($\\text{C}_2\\text{H}_4$)</strong> jest jedynym gazowym hormonem roślinnym: przyspiesza dojrzewanie owoców (skok oddychania) i tworzy warstwę odcinającą w ogonkach liściowych przed jesiennym opadaniem liści. <strong>Kwas abscysynowy (ABA)</strong> to hormon stresu suszy i spoczynku — zamyka aparaty szparkowe (wypływ $\\text{K}^+$) oraz hamuje kiełkowanie nasion i rozwój pąków zimowych (antagonista giberelin).",
          "Reakcje ruchowe roślin dzielą się na <strong>tropizmy</strong> i <strong>nastie</strong>. <strong>Tropizmy</strong> są ruchami <em>wzrostowymi i ukierunkowanymi</em> zależnymi od kierunku działania bodźca (fototropizm dodatni pędu, grawitropizm dodatni korzenia i ujemny pędu, tigmotropizm wąsów czepnych owijających się wokół podpory). <strong>Nastie</strong> to ruchy <em>niezależne od kierunku bodźca</em> (zależą wyłącznie od progu natężenia bodźca i anatomii organu): mogą mieć charakter szybki i odwracalny na drodze zmian <strong>turgoru</strong> (sejsmonastyczne składanie listków mimozy wstydliwej oraz gwałtowne zatrzaskiwanie liści pułapkowych muchołówki amerykańskiej wywołane potencjałem czynnościowym po dwukrotnym dotknięciu włosków czuciowych) lub powolny charakter <strong>wzrostowy</strong> (termonastyczne otwieranie kwiatów tulipana przy wzroście temperatury).",
        ],
        comparisonMatrix: {
          title:
            "Ewolucyjne porównanie przemiany pokoleń i organów rozrodczych głównych grup roślin",
          headers: [
            "Cecha rozwojowa",
            "Mszaki (np. płonnik)",
            "Paprotniki (np. nerecznica)",
            "Nagonasienne (np. sosna)",
            "Okrytonasienne (np. pszenica, jabłoń)",
          ],
          rows: [
            [
              "Pokolenie dominujące i jego ploidalność",
              "Gametofit (1n) — ulistniona łodyżka z chwytnikami",
              "Sporofit (2n) — korzeń, kłącze i liście",
              "Sporofit (2n) — drzewo/krzew",
              "Sporofit (2n) — roślina zielna/drzewiasta",
            ],
            [
              "Samodzielność gametofitu i zależność od wody przy zapłodnieniu",
              "Gametofit samodzielny; sporofit na nim pasożytuje; zapłodnienie wymaga wody",
              "Oba pokolenia samodzielne (gametofit = przedrośle); zapłodnienie wymaga wody",
              "Gametofity zredukowane w szyszkach; uniezależnione od wody (pyłek + łagiewka)",
              "Gametofity skrajnie zredukowane (3-kom. pyłek, 7-kom. woreczek); łagiewka",
            ],
            [
              "Zarodnikowanie",
              "Jednakozarodnikowe (izosporowe)",
              "Zwykle izosporowe (wyjątki heterosporowe, np. widliczka)",
              "Zawsze różnozarodnikowe (mikro- i makrospory)",
              "Zawsze różnozarodnikowe (mikro- i makrospory)",
            ],
            [
              "Tkanka odżywcza nasienia (pochodzenie i ploidalność)",
              "Brak nasion",
              "Brak nasion",
              "Bielmo pierwotne (1n) z żeńskiego gametofitu (przed zapłodnieniem)",
              "Bielmo wtórne (3n) z podwójnego zapłodnienia (lub liścienie 2n)",
            ],
            [
              "Kwiat i owoc (owocnia)",
              "Brak",
              "Brak",
              "Brak kwiatów i owoców (nagie nasiona na łusce)",
              "Obecny kwiat; nasienie zamknięte w owocni (2n) z zalążni słupka",
            ],
          ],
          caption:
            "Złota reguła CKE: na sporoficie (2n) w wyniku MEJOZY powstają zarodniki (1n), natomiast na gametoficie (1n) w wyniku MITOZY powstają gamety (1n).",
        },
        methodologyBox: {
          title:
            "Lokalizacja syntezy i transportu auksyny (IAA) w fototropizmie dodatnim koleoptyla owsa (układ Darwina–Wenta)",
          scenario:
            "Siewki owsa (Avena sativa) hodowane w ciemności podzielono na 4 grupy po 15 roślin i oświetlono jednostronnie światłem białym z boku: 1) koleoptyle nienaruszone (kontrola); 2) koleoptyle z wierzchołkami przykrytymi nieprzepuszczalnym czarnym kapturkiem; 3) koleoptyle z odciętym wierzchołkiem na 2 mm; 4) koleoptyle pozbawione wierzchołka, którym w zupełnej ciemności nałożono na prawą połowę powierzchni cięcia bloczek agarowy nasączony wcześniej przez odcięte wierzchołki.",
          researchProblem:
            "Która część koleoptyla owsa odbiera bodziec świetlny i czy substancja chemiczna (auksyna) wywołuje jego wygięcie bez bezpośredniego oświetlenia strefy wzrostu?",
          hypothesis:
            "Wierzchołek koleoptyla odbiera bodziec świetlny i wydziela dyfundujący w dół hormon wzrostowy (auksynę), którego asymetryczne rozmieszczenie wygina koleoptyl nawet w ciemności.",
          independentVariable:
            "Modyfikacja wierzchołka koleoptyla oraz jednostronne umieszczenie bloczka agarowego z auksyną",
          dependentVariable:
            "Kierunek i kąt wygięcia strefy wydłużania koleoptyla",
          controlSetup:
            "Grupa 1 z nienaruszonym koleoptylem w tym samym jednostronnym świetle (kontrola pozytywna fototropizmu) oraz dodatkowa grupa kontrolna z czystym, nienasączonym bloczkiem agarowym ułożonym asymetrycznie w ciemności (wykluczenie wpływu samego agaru).",
          expectedConclusion:
            "Koleoptyle z grupy 1 wygięły się ku światłu, grupy 2 i 3 rosły prosto w górę (brak odbioru bodźca lub brak źródła IAA), natomiast w grupie 4 koleoptyl w ciemności wygiął się w lewo (od strony z bloczkiem agarowym), co dowodzi, że asymetryczne stężenie auksyny przyspiesza wydłużanie komórek po stronie bogatszej w hormon.",
        },
        keyTakeaways: [
          "U roślin gamety powstają zawsze przez MITOZĘ na gametoficie (1n), a mejoza służy wyłącznie wytworzeniu zarodników (1n) na sporoficie (2n).",
          "Bielmo pierwotne nagonasiennych pochodzi z żeńskiego gametofitu i jest haploidalne (1n); bielmo wtórne okrytonasiennych z podwójnego zapłodnienia jest triploidalne (3n), a łupina nasienna i owocnia są diploidalne (2n) z tkanek sporofitu macierzystego.",
          "Auksyny (IAA) gromadzą się po zacienionej stronie pędu i zakwaszają ściany komórkowe (wzrost kwaśny), powodując wydłużanie komórek i wygięcie pędu ku światłu.",
          "Gibereliny przerywają spoczynek nasion (indukują α-amylazę); ABA utrzymuje spoczynek i zamyka szparki; cytokininy znoszą dominację wierzchołkową; etylen przyspiesza dojrzewanie owoców.",
          "Tropizmy są ukierunkowanymi ruchami wzrostowymi zależnymi od kierunku bodźca; nastie (turgorowe lub wzrostowe) są niezależne od kierunku bodźca.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W woreczku zalążkowym roślin okrytonasiennych komórka jajowa powstaje na drodze mejozy, a łupina nasienna jest diploidalna z połączenia obu gamet.",
            correctAnswer:
              "Mejoza tworzy makrosporę (1n), z której po trzech <strong>mitozach</strong> powstaje haploidalny woreczek zalążkowy z <strong>komórką jajową (1n)</strong>; diploidalna <strong>łupina nasienna (2n)</strong> powstaje zaś wyłącznie z <strong>osłonek zalążka</strong> rośliny macierzystej.",
            examinerReason:
              "Rozróżnianie tkanek rośliny macierzystej 2n (łupina nasienna, ośrodek, owocnia), gametofitu 1n (antypody, synergidy, komórka jajowa) i produktów zapłodnienia (zarodek 2n, bielmo wtórne 3n).",
          },
          {
            wrongAnswer:
              "Auksyny podczas fototropizmu dodatniego przemieszczają się w wierzchołku pędu na stronę oświetloną, gdzie pobudzają częstsze podziały mitotyczne.",
            correctAnswer:
              "Auksyny przemieszczają się na <strong>stronę zacienioną</strong> wierzchołka pędu i stymulują tam <strong>wzrost wydłużeniowy</strong> (rozluźnienie ścian komórkowych w mechanizmie wzrostu kwaśnego), przez co strona zacieniona wydłuża się szybciej i pęd zgina się w stronę źródła światła.",
            examinerReason:
              "Podwójny błąd: błędna strona (oświetlona zamiast zacienionej) oraz błędny mechanizm komórkowy (podziały zamiast wzrostu elongacyjnego).",
          },
          {
            wrongAnswer:
              "Zarodniki mszaków i paprotników powstają na drodze mitozy na gametoficie, a u sosny bielmo nasienia jest triploidalne (3n).",
            correctAnswer:
              "Zarodniki (1n) powstają zawsze przez <strong>mejozę na sporoficie (2n)</strong>, natomiast u nagonasiennych (np. sosny) nie występuje podwójne zapłodnienie i odżywcze <strong>bielmo pierwotne jest haploidalne (1n)</strong>.",
            examinerReason:
              "Mylenie podziałów tworzących zarodniki i gamety oraz automatyczne przenoszenie ploidalności bielma okrytonasiennych (3n) na nagonasienne (1n).",
          },
          {
            wrongAnswer:
              "Zatrzaśnięcie liścia pułapkowego muchołówki amerykańskiej na owadzie jest przykładem tigmotropizmu, ponieważ zależy od kierunku dotyku owada.",
            correctAnswer:
              "Ruch pułapki muchołówki jest <strong>sejsmonastią (nastią turgorową)</strong>: kierunek zamknięcia liścia jest zawsze zdeterminowany budową zawiasową blaszki, niezależnie od strony podrażnienia włosków czuciowych, i zachodzi wskutek gwałtownej zmiany turgoru.",
            examinerReason:
              "Mylenie szybkich, niezależnych od kierunku bodźca ruchów turgorowych (nastii) z powolnymi wzrostowymi ruchami kierunkowymi (tropizmami).",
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
            id: "bio-m4-l4-tf-2",
            type: "tf",
            statement:
              "W kiełkujących ziarniakach zbóż kwas abscysynowy (ABA) indukuje w warstwie aleuronowej syntezę α-amylazy trawiącej skrobię bielma, natomiast gibereliny utrzymują spoczynek nasienia.",
            isTrue: false,
            explanation:
              "Fałsz — jest dokładnie odwrotnie: to gibereliny (GA) wydzielane przez zarodek przerywają spoczynek nasienia i indukują syntezę α-amylazy w warstwie aleuronowej, natomiast ABA hamuje kiełkowanie i utrzymuje spoczynek.",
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
              "U roślin nasiennych męskie gamety są przenoszone w lekkim <strong>ziarnie pyłku</strong> na zalążek lub znamię słupka (przez wiatr lub zwierzęta), a pozbawione wici komórki plemnikowe przemieszczają się do komórki jajowej przez wytwarzaną przez ziarno pyłku <strong>łagiewkę pyłkową</strong>, bez potrzeby obecności kropli wody umożliwiającej pływanie wiciowatym plemnikom jak u mszaków i paprotników.",
            rubricChecklist: [
              "wskazano rolę ziarna pyłku w transporcie męskiego gametofitu niezależnie od wody",
              "wskazano łagiewkę pyłkową dostarczającą komórki plemnikowe do komórki jajowej",
              "zestawiono to z zależnością mszaków/paprotników od wody jako środowiska ruchu uwicionych plemników",
            ],
          },
          {
            id: "bio-m4-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Porównaj ploidalność oraz pochodzenie rozwojowe bielma pierwotnego w nasieniu sosny, bielma wtórnego w ziarniaku pszenicy oraz łupiny nasiennej w obu nasionach.",
            modelAnswer:
              "Bielmo pierwotne sosny jest <strong>haploidalne (1n)</strong> i powstaje przed zapłodnieniem z tkanki <strong>żeńskiego gametofitu</strong>, natomiast bielmo wtórne pszenicy jest <strong>triploidalne (3n)</strong> i powstaje podczas <strong>podwójnego zapłodnienia</strong> (z połączenia drugiego plemnika $1n$ z jądrem wtórnym $2n$). W obu grupach <strong>łupina nasienna jest diploidalna (2n)</strong> i rozwija się bezpośrednio z <strong>osłonek zalążka</strong> rośliny macierzystej (sporofitu).",
            rubricChecklist: [
              "wskazano ploidalność i pochodzenie bielma pierwotnego sosny (1n, żeński gametofit)",
              "wskazano ploidalność i pochodzenie bielma wtórnego pszenicy (3n, podwójne zapłodnienie)",
              "wskazano ploidalność i pochodzenie łupiny nasiennej (2n, osłonki zalążka sporofitu macierzystego)",
            ],
          },
          {
            id: "bio-m4-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "W dwóch niezależnych doświadczeniach wykazano, że młody pęd rzeżuchy wygina się w stronę bocznego źródła światła, a ziarna jęczmienia poddane działaniu gibereliny kiełkują szybciej mimo obecności niskiej dawki kwasu abscysynowego (ABA). Wyjaśnij molekularny mechanizm fototropizmu pędu z udziałem auksyny oraz rolę gibereliny w pobudzaniu kiełkowania ziarniaka.",
            modelAnswer:
              "Pod wpływem bocznego światła <strong>auksyna (IAA)</strong> przemieszcza się na <strong>zacienioną stronę</strong> wierzchołka pędu, gdzie w mechanizmie <strong>wzrostu kwaśnego</strong> (aktywacja pomp $\\text{H}^+$, rozluźnienie ścian komórkowych) przyspiesza <strong>wydłużanie komórek</strong> i powoduje wygięcie pędu ku światłu. Z kolei <strong>giberelina</strong> przełamuje spoczynek utrzymywany przez ABA i indukuje w warstwie aleuronowej ziarniaka syntezę <strong>$\\alpha$-amylazy</strong>, która hydrolizuje skrobię bielma do cukrów odżywiających rosnący zarodek.",
            rubricChecklist: [
              "wskazano przemieszczenie auksyny (IAA) na zacienioną stronę pędu",
              "powiązano wyższe stężenie IAA po stronie zacienionej ze wzrostem wydłużeniowym komórek (wzrost kwaśny) i wygięciem ku światłu",
              "wskazano indukcję α-amylazy w warstwie aleuronowej przez giberelinę i hydrolizę skrobi bielma dla zarodka",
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
