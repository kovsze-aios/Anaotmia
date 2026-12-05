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

export const CHEM_MODULY_9_10: SportNotesModule[] = [
  {
    id: "chem-mod-9",
    title: "Moduł 9: Chemia Organiczna cz. 2: Pochodne Tlenowe i Estry",
    isFreePreview: false,
    lessons: [
      makeChemLesson({
        id: "chem-m9-l1",
        title:
          "Alkohole mono- i polihydroksylowe: odwodnienie, utlenianie, próba Lucasa i Cu(OH)₂",
        estimatedMinutes: 16,
        examWeightLabel: "Pewniak CKE • 3–5 pkt",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem3-czesc-11-alkohole-monohydroksylowe-i-polihydroksylowe-lucas-utlenianie-i-cuoh2",
        relatedChapter: {
          label:
            "Alkohole mono- i polihydroksylowe: próba Lucasa, utlenianie i Cu(OH)₂",
          href: "/theory/chemia/chem3-czesc-11-alkohole-monohydroksylowe-i-polihydroksylowe-lucas-utlenianie-i-cuoh2",
        },
        summary:
          "Reaktywność alkoholi I-, II- i III-rzędowych w próbie Lucasa i utlenianiu CuO/KMnO₄, reguła Zajcewa w dehydratacji oraz szafirowe kompleksy alkoholi polihydroksylowych ze świeżym Cu(OH)₂.",
        coreExplanation: [
          "Rzędowość alkoholu wynika z liczby atomów węgla połączonych z atomem węgla niosącym grupę <strong>$\\ce{-OH}$</strong> i bezpośrednio decyduje o szybkości <strong>próby Lucasa</strong> (stężony $\\ce{HCl}$ z bezwodnym $\\ce{ZnCl2}$ jako katalizatorem). Ponieważ stabilność karbokationów rośnie w szeregu $1^\\circ < 2^\\circ < 3^\\circ$, alkohol <strong>III-rzędowy</strong> tworzy z odczynnikiem Lucasa zmętnienie (kropelki nierozpuszczalnego halogenku $\\ce{R-Cl}$) natychmiast na zimno, <strong>II-rzędowy</strong> po kilku minutach lub lekkim ogrzaniu, a <strong>I-rzędowy</strong> w temperaturze pokojowej praktycznie nie reaguje. W przeciwieństwie do fenoli alkohole alifatyczne są słabszymi kwasami od wody — reagują z metalicznym $\\ce{Na}$ lub $\\ce{K}$ z wydzieleniem wodoru, ale <strong>nie reagują z $\\ce{NaOH_{(aq)}}$</strong>.",
          "<strong>Dehydratacja (odwodnienie)</strong> alkoholi pod wpływem stężonego $\\ce{H2SO4}$ lub nad $\\ce{Al2O3}$ zachodzi różnie zależnie od temperatury: w ok. <strong>170–180 °C</strong> przeważa wewnątrzcząsteczkowa eliminacja wody prowadząca do alkenu, natomiast w ok. <strong>130–140 °C</strong> dla alkoholi I-rzędowych zachodzi kondensacja międzycząsteczkowa do eteru. W eliminacji obowiązuje <strong>reguła Zajcewa</strong>: atom wodoru odrywa się przede wszystkim od sąsiedniego atomu węgla o <em>mniejszej</em> liczbie atomów wodoru, dzięki czemu głównym produktem jest alken o wyższym stopniu podstawienia wiązania podwójnego.",
          "$$[Próba Lucasa, dehydratacja Zajcewa i utlenianie CuO | Alkohole I–III°]\\ce{(CH3)3C-OH + HCl ->[\\ce{ZnCl2}] (CH3)3C-Cl v + H2O} \\qquad \\ce{CH3-CH2-OH + CuO ->[T] CH3-CHO + Cu + H2O}$$",
          "<strong>Utlenianie alkoholi</strong> (np. prażonym $\\ce{CuO}$ lub zakwaszonym $\\ce{KMnO4}$ / $\\ce{K2Cr2O7}$) pozwala bezbłędnie odróżnić rzędowość: alkohol <strong>I-rzędowy</strong> utlenia się najpierw do <strong>aldehydu</strong> (a przy nadmiarze silnego utleniacza w roztworze — dalej do kwasu karboksylowego), alkohol <strong>II-rzędowy</strong> daje wyłącznie <strong>keton</strong>, natomiast alkohol <strong>III-rzędowy</strong> nie ma atomu wodoru przy węglu z grupą $\\ce{-OH}$ i nie ulega łagodnemu utlenianiu. Z kolei <strong>alkohole polihydroksylowe</strong> o sąsiednich (wicynowych) grupach $\\ce{-OH}$ (glikol etylenowy, glicerol) roztwarzają na zimno świeżo strącony niebieski osad <strong>$\\ce{Cu(OH)2}$</strong>, tworząc klarowny <strong>szafirowy (ciemnoniebieski)</strong> roztwór związku kompleksowego — to klasyczna próba odróżniająca glicerol od etanolu.",
        ],
        keyTakeaways: [
          "Próba Lucasa ($\\ce{HCl_{(stęż.)}/ZnCl2}$): natychmiastowe zmętnienie na zimno wskazuje alkohol III-rzędowy (albo allilowy/benzylowy); alkohol I-rzędowy na zimno nie daje osadu.",
          "Alkohole I-rzędowe utleniają się do aldehydów (i dalej do kwasów), II-rzędowe do ketonów, a III-rzędowe są odporne na łagodne utlenianie.",
          "Reguła Zajcewa w dehydratacji alkoholi: głównym produktem jest bardziej podstawiony (trwalszy) alken.",
          "Świeży $\\ce{Cu(OH)2}$ na zimno z glikolem etylenowym lub glicerolem daje szafirowy roztwór kompleksu, a z etanolem pozostaje niebieskim osadem.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Etanol reaguje z wodnym roztworem NaOH z utworzeniem etanolanu sodu i wody, podobnie jak fenol.",
            correctAnswer:
              "Alkohole alifatyczne są słabszymi kwasami od wody, więc nie reagują z NaOH(aq); etanolan sodu powstaje w reakcji bezwodnego etanolu z metalicznym sodem (wydziela się H₂).",
            examinerReason:
              "Mylenie kwasowości alkoholi (pKa ok. 16–18) z kwasowością fenoli (pKa ok. 10) i zapisywanie niemożliwej reakcji zobojętniania alkoholu zasadą sodową.",
          },
          {
            wrongAnswer:
              "Ogrzewanie butan-2-olu z prażonym tlenkiem miedzi(II) prowadzi do powstania butanalu.",
            correctAnswer:
              "Butan-2-ol jest alkoholem II-rzędowym, dlatego w reakcji z CuO powstaje keton — butanon, a czarny CuO redukuje się do ceglastoczerwonej miedzi.",
            examinerReason:
              "Błędne przypisanie produktu utleniania alkoholu II-rzędowego do aldehydu zamiast do ketonu.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m9-l1-tf",
            type: "tf",
            statement:
              "W wyniku wewnątrzcząsteczkowego odwodnienia butan-2-olu wobec stężonego H₂SO₄ w podwyższonej temperaturze głównym produktem reakcji jest but-1-en.",
            isTrue: false,
            explanation:
              "Fałsz — zgodnie z regułą Zajcewa głównym produktem eliminacji jest bardziej podstawiony alken, czyli but-2-en (występujący w postaci izomerów cis/trans), a but-1-en powstaje w ilości podrzędnej.",
          },
          {
            id: "chem-m9-l1-mcq",
            type: "mcq",
            question:
              "W trzech nieoznakowanych probówkach znajdują się: propan-1-ol, propan-1,2,3-triol (glicerol) oraz 2-metylopropan-2-ol. Który zestaw dwóch prób pozwala jednoznacznie zidentyfikować zawartość każdej probówki?",
            options: [
              "Próba z świeżo strąconym Cu(OH)₂ na zimno oraz próba Lucasa na zimno",
              "Próba z metalicznym sodem oraz pomiar pH papierkiem uniwersalnym",
              "Próba Tollensa oraz próba z roztworem FeCl₃",
              "Reakcja z wodnym roztworem NaOH oraz reakcja z NaHCO₃",
            ],
            correctIndex: 0,
            explanation:
              "Świeżo strącony Cu(OH)₂ na zimno roztwarza się do szafirowego roztworu tylko z glicerolem (polihydroksyalkoholem). Następnie w próbie Lucasa na zimno 2-metylopropan-2-ol (III°) powoduje natychmiastowe zmętnienie, a propan-1-ol (I°) nie reaguje.",
          },
          {
            id: "chem-m9-l1-open",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj i opisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zaprojektuj doświadczenie pozwalające odróżnić etanol od etano-1,2-diolu za pomocą jednego odczynnika w temperaturze pokojowej. Podaj nazwę/wzór odczynnika oraz opisz obserwacje w obu probówkach.",
            modelAnswer:
              "Do obu probówek należy dodać świeżo strącony osad wodorotlenku miedzi(II) Cu(OH)₂ i wymieszać w temperaturze pokojowej. W probówce z etano-1,2-diolem niebieski osad roztwarza się i powstaje klarowny, szafirowy (ciemnoniebieski) roztwór, natomiast w probówce z etanolem niebieski osad Cu(OH)₂ pozostaje bez zmian.",
            rubricChecklist: [
              "wskazano świeżo strącony Cu(OH)₂ jako odczynnik w temperaturze pokojowej (bez ogrzewania)",
              "opisano roztworzenie osadu i powstanie szafirowego/ciemnoniebieskiego roztworu dla etano-1,2-diolu",
              "opisano brak zmian w probówce kontrolnej z etanolem",
            ],
          },
        ],
        audioSummaryScript:
          "Zapamiętaj trzy testy na alkohole. Pierwszy to próba Lucasa ze stężonym kwasem solnym i chlorkiem cynku. Alkohol trzeciorzędowy mętnieje natychmiast na zimno, drugorzędowy po kilku minutach, a pierwszorzędowy na zimno nie reaguje. Drugi to utlenianie tlenkiem miedzi na gorąco: alkohol pierwszorzędowy daje aldehyd, drugorzędowy daje keton, a trzeciorzędowy nie reaguje łagodnie. W odwodnieniu alkoholu działa reguła Zajcewa i powstaje bardziej podstawiony alken. Trzeci test dotyczy alkoholi polihydroksylowych, jak glikol i glicerol: na zimno roztwarzają świeży niebieski osad wodorotlenku miedzi, tworząc szafirowy roztwór kompleksu.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Zadania z pochodnych tlenowych: rzędowość alkoholi, odwodnienie i identyfikacja",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2021 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2021-maj-f2015",
            taskHint: "Utlenianie alkoholi I° i II° oraz próba z Cu(OH)₂",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m9-l2",
        title:
          "Fenole: kwasowość vs alkohole i H₂CO₃, reakcje z NaOH, Br₂ i FeCl₃",
        estimatedMinutes: 14,
        examWeightLabel: "Częsty pewniak CKE • 2–4 pkt",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem3-czesc-12-fenole-kwasowosc-sprzezenie-z-pierscieniem-i-reakcje-identyfikacyjne",
        relatedChapter: {
          label:
            "Fenole: kwasowość, sprzężenie z pierścieniem i reakcje identyfikacyjne",
          href: "/theory/chemia/chem3-czesc-12-fenole-kwasowosc-sprzezenie-z-pierscieniem-i-reakcje-identyfikacyjne",
        },
        summary:
          "Wpływ sprzężenia pary elektronowej tlenu z pierścieniem aromatycznym na kwasowość fenolu, porównanie mocy z alkoholami i H₂CO₃, reakcje z NaOH i CO₂ oraz identyfikacja za pomocą Br₂(aq) i FeCl₃.",
        coreExplanation: [
          "W cząsteczce <strong>fenolu</strong> ($\\\\ce{C6H5OH}$) atom tlenu grupy hydroksylowej jest związany bezpośrednio z pierścieniem benzenowym o hybrydyzacji $sp^2$. Wolna para elektronowa tlenu ulega <strong>sprzężeniu (efekt $+M$)</strong> z układem elektronów $\\\\pi$ pierścienia, co polaryzuje i osłabia wiązanie $\\\\ce{O-H}$ oraz silnie stabilizuje rezonansowo <strong>anion fenolanowy ($\\\\ce{C6H5O-}$)</strong> po odłączeniu protonu. Dzięki temu fenol ($K_a \\\\approx 1{,}0 \\\\cdot 10^{-10}$) jest około milion razy mocniejszym kwasem od alkoholi alifatycznych ($K_a \\\\approx 10^{-16}$), ale nadal pozostaje <strong>słabszym kwasem niż kwas węglowy</strong> ($K_{a1} \\\\approx 4{,}3 \\\\cdot 10^{-7}$) i kwasy karboksylowe.",
          "Różnica stałych dysocjacji przekłada się bezpośrednio na reakcje w roztworach wodnych: fenol — w przeciwieństwie do alkoholi — <strong>reaguje z mocną zasadą $\\ce{NaOH_{(aq)}}$</strong>, tworząc rozpuszczalną w wodzie sól (fenolan sodu), natomiast jako kwas słabszy od $\\ce{H2CO3}$ <strong>nie wypiera $\\ce{CO2}$ z $\\ce{NaHCO3}$</strong>. Co więcej, wpuszczenie gazowego $\\ce{CO2}$ do wodnego roztworu fenolanu sodu prowadzi do wyparcia słabszego kwasu z jego soli i zmętnienia roztworu od wytrącanego fenolu!",
          "$$[Kwasowość fenolu i substytucja elektrofilowa z wodą bromową | Brak katalizatora]\\ce{C6H5OH + NaOH -> C6H5ONa + H2O} \\qquad \\ce{C6H5ONa + CO2 + H2O -> C6H5OH v + NaHCO3}$$",
          "Silna aktywacja pierścienia przez grupę $\\\\ce{-OH}$ (podstawnik I rodzaju kierujący w pozycje <em>orto</em> i <em>para</em>) sprawia, że fenol reaguje natychmiast na zimno z <strong>wodą bromową ($\\\\ce{Br2_{(aq)}}$) bez żadnego katalizatora</strong> (nie potrzeba $\\\\ce{FeBr3}$), odbarwiając brunatny roztwór i strącając <strong>biały osad 2,4,6-tribromofenolu</strong>. Drugą standardową próbą odróżniającą fenole od alkoholi jest reakcja z roztworem <strong>chlorku żelaza(III) ($\\\\ce{FeCl3}$)</strong>, w której powstaje intensywnie <strong>fioletowe zabarwienie</strong> kompleksu żelaza(III).",
        ],
        keyTakeaways: [
          "Szereg wzrastającej kwasowości: alkohol alifatyczny < H₂O < fenol < H₂CO₃ < kwas karboksylowy.",
          "Fenol reaguje z $\\ce{NaOH_{(aq)}}$ (daje fenolan sodu), ale NIE reaguje z $\\ce{NaHCO3}$; z kolei $\\ce{CO2 + H2O}$ wypiera fenol z roztworu fenolanu sodu.",
          "Wykrywanie fenolu: woda bromowa (odbarwienie + biały osad 2,4,6-tribromofenolu bez katalizatora) oraz $\\ce{FeCl3_{(aq)}}$ (fioletowe zabarwienie).",
          "Fenol ma grupę $\\\\ce{-OH}$ połączoną z węglem pierścienia aromatycznego; alkohol benzylowy ($\\\\ce{C6H5-CH2-OH}$) jest alkoholem, więc NIE reaguje z $\\\\ce{NaOH}$ ani $\\\\ce{FeCl3}$!",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Alkohol benzylowy (fenylometanol) daje fioletowe zabarwienie z FeCl₃ i reaguje z NaOH, ponieważ zawiera pierścień benzenowy i grupę −OH.",
            correctAnswer:
              "Alkohol benzylowy ma grupę −OH przyłączoną do węgla sp³ grupy −CH₂−, nie bezpośrednio do pierścienia, więc nie ma sprzężenia z sekstetem π i wykazuje właściwości zwykłego alkoholu I-rzędowego (brak reakcji z NaOH i FeCl₃).",
            examinerReason:
              "Mylenie fenoli (grupa −OH bezpośrednio przy pierścieniu arenowym) z alkoholami aromatycznymi (grupa −OH w łańcuchu bocznym).",
          },
          {
            wrongAnswer:
              "Dodanie fenolu do wodnego roztworu wodorowęglanu sodu (NaHCO₃) powoduje burzliwe wydzielanie pęcherzyków CO₂.",
            correctAnswer:
              "Wydzielanie CO₂ z NaHCO₃ zachodzi z kwasami karboksylowymi, natomiast fenol jest słabszym kwasem od H₂CO₃ i nie reaguje z NaHCO₃ (przeciwnie — CO₂ wypiera fenol z fenolanu).",
            examinerReason:
              "Brak znajomości kolejności mocy kwasów: fenol < H₂CO₃ < RCOOH.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m9-l2-tf",
            type: "tf",
            statement:
              "Przepuszczenie tlenku węgla(IV) przez wodny roztwór fenolanu sodu powoduje wytrącenie lub wydzielenie fenolu, ponieważ kwas węglowy jest mocniejszym kwasem niż fenol.",
            isTrue: true,
            explanation:
              "Prawda — mocniejszy kwas (H₂CO₃) wypiera słabszy kwas (fenol) z jego soli, tworząc jednocześnie NaHCO₃.",
          },
          {
            id: "chem-m9-l2-mcq",
            type: "mcq",
            question:
              "Które równanie poprawnie opisuje reakcję fenolu z wodą bromową zachodzącą w temperaturze pokojowej bez dodatku katalizatora?",
            options: [
              "C₆H₅OH + 3 Br₂ → 2,4,6-tribromofenol + 3 HBr",
              "C₆H₅OH + Br₂ → 3-bromofenol + HBr",
              "C₆H₅OH + Br₂ → bromobenzen + H₂O + HBr",
              "C₆H₅OH + 2 Br₂ → 2,6-dibromocykloheksanol + 2 HBr",
            ],
            correctIndex: 0,
            explanation:
              "Grupa −OH silnie aktywuje pierścień i kieruje w pozycje orto oraz para (2, 4 i 6), dlatego z nadmiarem wody bromowej natychmiast powstaje biały osad 2,4,6-tribromofenolu oraz 3 mole HBr.",
          },
          {
            id: "chem-m9-l2-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij na podstawie budowy cząsteczki, dlaczego fenol wykazuje wyraźnie silniejsze właściwości kwasowe niż cykloheksanol.",
            modelAnswer:
              "W cząsteczce fenolu wolna para elektronowa atomu tlenu grupy −OH sprzęga się z układem zdelokalizowanych elektronów π pierścienia benzenowego (efekt mezomeryczny), co osłabia wiązanie O−H oraz dodatkowo stabilizuje rezonansowo powstający po dysocjacji anion fenolanowy. W cykloheksanolu brak jest układu π, a pierścień alicykliczny wykazuje efekt indukcyjny +I destabilizujący anion.",
            rubricChecklist: [
              "wskazano sprzężenie wolnej pary elektronowej tlenu z elektronami π pierścienia benzenowego",
              "powiązano sprzężenie z osłabieniem wiązania O−H lub delokalizacją ładunku w anionie fenolanowym",
              "wskazano brak takiej stabilizacji rezonansowej w cykloheksanolu",
            ],
          },
        ],
        audioSummaryScript:
          "Zapamiętaj pozycję fenolu w szeregu kwasowości: jest mocniejszy od wody i alkoholi, ale słabszy od kwasu węglowego i kwasów karboksylowych. Dzięki sprzężeniu wolnej pary tlenu z pierścieniem benzenowym wiązanie tlen wodór słabnie, a anion fenolanowy zyskuje stabilność rezonansową. Dlatego fenol reaguje z wodorotlenkiem sodu, lecz nie wypiera dwutlenku węgla z wodorowęglanu sodu. Co więcej, dwutlenek węgla wypiera fenol z fenolanu. W probówce fenol poznasz po dwóch szybkich testach: z roztworem chlorku żelaza trzy daje fioletowe zabarwienie, a z wodą bromową bez katalizatora strąca biały osad tribromofenolu.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint:
              "Porównanie kwasowości fenolu, alkoholu i kwasu karboksylowego",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2019 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2019-maj-f2015",
            taskHint: "Substytucja elektrofilowa fenolu z Br₂ i próba z FeCl₃",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m9-l3",
        title:
          "Aldehydy i ketony: próby Tollensa i Trommera, redukcja i odróżnianie izomerów",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 3–5 pkt",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem3-czesc-13-aldehydy-i-ketony-addycja-nukleofilowa-tollens-trommer-i-jodoform",
        relatedChapter: {
          label:
            "Aldehydy i ketony: addycja nukleofilowa, Tollens, Trommer i jodoform",
          href: "/theory/chemia/chem3-czesc-13-aldehydy-i-ketony-addycja-nukleofilowa-tollens-trommer-i-jodoform",
        },
        summary:
          "Mechanizm addycji nukleofilowej do grupy karbonylowej, precyzyjny zapis jonowy prób Tollensa i Trommera (z RCOO⁻ w środowisku zasadowym!), redukcja do alkoholi I° i II° oraz próba jodoformowa do rozróżniania izomerów.",
        coreExplanation: [
          "Wiązanie podwójne <strong>$\\ce{C=O}$</strong> grupy karbonylowej jest silnie spolaryzowane ku elektroujemnemu atomowi tlenu ($\\ce{C^{\\delta+}=O^{\\delta-}}$), dzięki czemu charakterystyczną reakcją aldehydów i ketonów jest <strong>addycja nukleofilowa ($\\text{A}_\\text{N}$)</strong> — np. przyłączenie $\\ce{HCN}$ do cyjanohydryny czy addycja alkoholu do hemiacetalu. Ponieważ w aldehydach przy węglu karbonylowym znajduje się atom wodoru ($\\ce{R-CHO}$), mają one silne <strong>właściwości redukujące</strong>, których nie wykazują proste ketony ($\\ce{R-CO-R'}$).",
          "Dwie obowiązkowe na maturze CKE próby wykrywające aldehydy przebiegają w <strong>środowisku zasadowym</strong> podczas ogrzewania. W <strong>próbie Tollensa</strong> odczynnikiem jest amoniakalny roztwór tlenku srebra(I) zawierający jony $\\ce{[Ag(NH3)2]+}$: na ściankach czystej probówki osadza się metaliczne <strong>lustro srebrowe ($\\ce{Ag}$)</strong>. W <strong>próbie Trommera</strong> świeżo strącony niebieski osad $\\ce{Cu(OH)2}$ po ogrzaniu przechodzi w <strong>ceglastoczerwony osad tlenku miedzi(I) ($\\ce{Cu2O}$)</strong>. Krytyczna zasada zapisu CKE: w środowisku zasadowym produktem utlenienia aldehydu jest zawsze <strong>anion karboksylanowy ($\\ce{R-COO-}$)</strong>, a nie wolny kwas karboksylowy! (Wyjątek: metanal $\\ce{HCHO}$ z nadmiarem utleniacza utlenia się aż do $\\ce{CO3^2-}$).",
          "$$[Próba Tollensa i Trommera w środowisku zasadowym | Produktem jest RCOO⁻]\\ce{R-CHO + 2 [Ag(NH3)2]+ + 3 OH- ->[T] R-COO- + 2 Ag v + 4 NH3 + 2 H2O} \\qquad \\ce{R-CHO + 2 Cu(OH)2 + OH- ->[T] R-COO- + Cu2O v + 3 H2O}$$",
          "<strong>Redukcja</strong> (katalitycznym wodorem $\\\\ce{H2 / Ni}$ lub wodorkami $\\\\ce{NaBH4}$, $\\\\ce{LiAlH4}$) przekształca <strong>aldehydy w alkohole I-rzędowe</strong>, a <strong>ketony w alkohole II-rzędowe</strong>. Aby odróżnić izomeryczne związki karbonylowe o tym samym wzorze sumarycznym $\\\\ce{C_n H_{2n} O}$ (np. propanal vs propanon), najpierw wykonujemy próbę Trommera lub Tollensa (pozytywna tylko dla aldehydu). Gdy musimy rozróżnić dwa ketony (np. pentan-2-on vs pentan-3-on), stosujemy <strong>próbę jodoformową ($\\\\ce{I2 / NaOH}$)</strong>: ugrupowanie metylokarbonylowe $\\\\ce{CH3-CO-R}$ (a także etanal i etanol) strąca charakterystyczny <strong>żółty osad jodoformu ($\\\\ce{CHI3}$)</strong>.",
        ],
        keyTakeaways: [
          "W równaniach prób Tollensa i Trommera w środowisku zasadowym zapisuj jako produkt anion karboksylanowy $\\ce{R-COO-}$ (sól), nigdy niezdysocjowany kwas $\\ce{R-COOH}$.",
          "Aldehyd po redukcji ($\\ce{H2 / Ni}$) daje alkohol I-rzędowy, a keton — alkohol II-rzędowy.",
          "Próba Trommera i Tollensa odróżnia aldehydy od prostych ketonów (np. butanal od butanonu).",
          "Próba jodoformowa ($\\ce{I2 / NaOH}$) daje żółty osad $\\ce{CHI3}$ wyłącznie dla związków z ugrupowaniem $\\ce{CH3-CO-}$ lub $\\ce{CH3-CH(OH)-}$ (np. propanon, etanal, etanol).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Zapisanie równania próby Trommera w postaci: CH₃CHO + 2 Cu(OH)₂ → CH₃COOH + Cu₂O + 2 H₂O.",
            correctAnswer:
              "W środowisku zasadowym próby Trommera (nadmiar OH⁻) kwas octowy nie może istnieć w formie niezdysocjowanej, dlatego poprawnym produktem jest anion octanowy: CH₃CHO + 2 Cu(OH)₂ + OH⁻ → CH₃COO⁻ + Cu₂O↓ + 3 H₂O.",
            examinerReason:
              "Częsty błąd w zapisie jonowym — w środowisku alkalicznym powstaje sól karboksylanowa, a nie wolny kwas karboksylowy.",
          },
          {
            wrongAnswer:
              "Próba Trommera dla aldehydu zachodzi w temperaturze pokojowej natychmiast po dodaniu Cu(OH)₂.",
            correctAnswer:
              "Na zimno aldehyd nie strąca Cu₂O — probówkę z zawiesiną Cu(OH)₂ i aldehydem należy ogrzać (w odróżnieniu od roztwarzania Cu(OH)₂ przez glicerol lub próby biuretowej, które zachodzą na zimno).",
            examinerReason:
              "Pominięcie warunku ogrzewania w opisie przebiegu próby Trommera lub Tollensa.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m9-l3-tf",
            type: "tf",
            statement:
              "Katalityczne uwodornienie (H₂, Ni) związku karbonylowego o wzorze C₄H₈O doprowadziło do powstania alkoholu, który w próbie Lucasa na zimno nie reaguje, a po łagodnym utlenieniu daje z powrotem ten sam związek C₄H₈O; wyjściowym związkiem był butanal.",
            isTrue: true,
            explanation:
              "Prawda — tylko aldehyd (tu: butanal lub metylopropanal) redukuje się do alkoholu I-rzędowego, który nie reaguje na zimno z odczynnikiem Lucasa; keton (butanon) dałby alkohol II-rzędowy (butan-2-ol), który reaguje w próbie Lucasa po ogrzaniu/kilku minutach.",
          },
          {
            id: "chem-m9-l3-mcq",
            type: "mcq",
            question:
              "Która para izomerów ulegnie rozróżnieniu w próbie jodoformowej (I₂ w obecności NaOH), dając żółty osad CHI₃ tylko w jednej z probówek?",
            options: [
              "Pentan-2-on i pentan-3-on",
              "Propanal i metylopropanal",
              "Etanal i propanon",
              "Butan-2-ol i propanon",
            ],
            correctIndex: 0,
            explanation:
              "Pentan-2-on zawiera grupę metylokarbonylową CH₃−CO− i daje żółty osad CHI₃, natomiast symetryczny pentan-3-on (CH₃CH₂−CO−CH₂CH₃) nie ma tego fragmentu i nie daje jodoformu. W pozostałych parach albo żaden związek (propanal/metylopropanal), albo oba dają wynik pozytywny.",
          },
          {
            id: "chem-m9-l3-open",
            type: "open-rubric",
            operationalVerb: "Zapisz i opisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zapisz w formie jonowej skróconej równanie reakcji propanalu w próbie Trommera (w środowisku zasadowym, podczas ogrzewania) oraz podaj dwie obserwacje towarzyszące tej reakcji.",
            modelAnswer:
              "Równanie: CH₃CH₂CHO + 2 Cu(OH)₂ + OH⁻ →(T) CH₃CH₂COO⁻ + Cu₂O↓ + 3 H₂O. Obserwacje: niebieski galaretowaty osad wodorotlenku miedzi(II) zanika i w probówce wytrąca się ceglastoczerwony osad tlenku miedzi(I) (Cu₂O).",
            rubricChecklist: [
              "poprawnie zbilansowano równanie z jonem OH⁻ po stronie substratów i anionem propanianowym CH₃CH₂COO⁻ po stronie produktów",
              "wskazano zanik/rozpuszczenie niebieskiego osadu Cu(OH)₂",
              "wskazano wytrącenie ceglastoczerwonego osadu Cu₂O",
            ],
          },
        ],
        audioSummaryScript:
          "Aldehydy i ketony łączy grupa karbonylowa, ale różni obecność atomu wodoru przy węglu karbonylowym w aldehydach. Dlatego aldehydy łatwo utleniają się na gorąco w próbie Tollensa do lustra srebrowego oraz w próbie Trommera do ceglastoczerwonego osadu tlenku miedzi jeden. Pamiętaj o ważnym szczególe w równaniach: obie próby biegną w roztworze zasadowym, więc produktem jest anion karboksylanowy, a nie wolny kwas. Podczas redukcji wodorem aldehyd daje alkohol pierwszorzędowy, a keton drugorzędowy. Jeśli chcesz odróżnić keton metylowy od innego ketonu, zastosuj próbę jodoformową z jodem w zasadzie, dającą żółty osad.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2022 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2022-maj-f2015",
            taskHint:
              "Próba Trommera/Tollensa, odróżnianie izomerów karbonylowych",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2018 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2018-maj-f2015",
            taskHint: "Redukcja aldehydów i ketonów oraz bilans prób redukcyjnych",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m9-l4",
        title:
          "Kwasy karboksylowe (moc — efekt indukcyjny), estry (estryfikacja Fischera, hydroliza), tłuszcze, mydła i hydroksykwasy (aspiryna)",
        estimatedMinutes: 18,
        examWeightLabel: "Klasyk CKE • 4–6 pkt",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem4-czesc-1-estry-estryfikacja-fischera-izotop-18o-i-hydroliza-kwasowa-oraz-zasadowa",
        relatedChapter: {
          label:
            "Estry: estryfikacja Fischera, izotop ¹⁸O i hydroliza kwasowa oraz zasadowa",
          href: "/theory/chemia/chem4-czesc-1-estry-estryfikacja-fischera-izotop-18o-i-hydroliza-kwasowa-oraz-zasadowa",
        },
        summary:
          "Wpływ efektu indukcyjnego (−I vs +I) na moc kwasów karboksylowych, wyjątkowe własności HCOOH, mechanizm estryfikacji Fischera (śladowy izotop ¹⁸O), hydroliza kwasowa i zasadowa estrów oraz tłuszcze, mydła i synteza aspiryny.",
        coreExplanation: [
          "<strong>Moc kwasów karboksylowych</strong> ($K_a \\approx 10^{-5}$) przewyższa moc kwasu węglowego, dlatego wypierają one $\\ce{CO2}$ z $\\ce{NaHCO3}$ i $\\ce{Na2CO3}$. O wartości $K_a$ decyduje <strong>efekt indukcyjny</strong> podstawników przy grupie $\\ce{-COOH}$: elektroujemne podstawniki elektronoakceptorowe (efekt <strong>$-I$</strong>, np. $\\ce{-F}$, $\\ce{-Cl}$, $\\ce{-Br}$) odciągają gęstość elektronową od wiązania $\\ce{O-H}$ i rozpraszają ładunek ujemny w anionie karboksylanowym, <strong>zwiększając moc kwasu</strong> ($\\ce{CCl3COOH > CHCl2COOH > CH2ClCOOH > CH3COOH}$). Natomiast grupy alkilowe wykazują słaby efekt <strong>$+I$</strong>, osłabiając kwasowość ($\\ce{HCOOH > CH3COOH > CH3CH2COOH}$). <strong>Kwas mrówkowy ($\\ce{HCOOH}$)</strong> posiada w swojej budowie zarówno grupę $\\ce{-COOH}$, jak i fragment aldehydowy $\\ce{-CHO}$ — stąd jako jedyny kwas monokarboksylowy daje pozytywne próby Tollensa i Trommera (utleniając się do $\\ce{CO3^2-}$) oraz odbarwia zakwaszony $\\ce{KMnO4}$.",
          "<strong>Estryfikacja Fischera</strong> między kwasem karboksylowym a alkoholem wobec stężonego $\\ce{H2SO4}$ (katalizatora i środka wiążącego wodę) jest reakcją odwracalną. Doświadczenia ze znakowaniem izotopowym tlenu <strong>$\\ce{^{18}O}$</strong> udowodniły, że w trakcie estryfikacji wiązanie pęka między węglem acylowym a grupą $\\ce{-OH}$ kwasu: <strong>grupa $\\ce{-OH}$ w powstającej cząsteczce $\\ce{H2O}$ pochodzi z kwasu karboksylowego</strong>, a atom tlenu alkoholu ($\\ce{R'-^{18}OH}$) zostaje wbudowany w ester ($\\ce{R-CO-^{18}OR'}$). Stąd <strong>hydroliza kwasowa</strong> estru jest odwracalna i prowadzi do równowagi z kwasem i alkoholem, podczas gdy <strong>hydroliza zasadowa (zmydlanie)</strong> z użyciem $\\ce{NaOH}$ lub $\\ce{KOH}$ przebiega praktycznie do końca, bo kwas zostaje nieodwracalnie związany w postaci trwałego anionu $\\ce{RCOO-}$.",
          "$$[Estryfikacja z izotopem ¹⁸O oraz hydroliza zasadowa estru | Zmydlanie nieodwracalne]\\ce{R-COOH + H-^{18}O-R' <=> [\\ce{H2SO4}] R-CO-^{18}OR' + H2O} \\qquad \\ce{R-COOR' + OH- ->[T] R-COO- + R'-OH}$$",
          "<strong>Tłuszcze</strong> są triestrami glicerolu i wyższych kwasów karboksylowych: tłuszcze stałe zawierają głównie reszty kwasów nasyconych (palmitynowego $\\\\ce{C15H31COOH}$, stearynowego $\\\\ce{C17H35COOH}$), a ciekłe oleje roślinne — nienasyconych (np. oleinowego $\\\\ce{C17H33COOH}$ o konfiguracji <em>cis</em>, odbarwiających $\\\\ce{Br2_{(aq)}}$ i dających się utwardzać $\\\\ce{H2/Ni}$). Zmydlanie tłuszczów $\\\\ce{NaOH}$ daje glicerol i <strong>mydła sodowe</strong> ($\\\\ce{RCOONa}$), które w wodzie hydrolizują zasadowo, a z jonami $\\\\ce{Ca^2+}$ i $\\\\ce{Mg^2+}$ w wodzie twardej strącają nierozpuszczalne osady mydeł wapniowo-magnezowych. Wśród <strong>hydroksykwasów</strong> kluczowe dla CKE są: <strong>kwas mlekowy</strong> (2-hydroksypropanowy — chiralny, izomery D/L) oraz <strong>kwas salicylowy</strong> (2-hydroksybenzoesowy), którego grupa fenolowa $\\\\ce{-OH}$ reaguje z bezwodnikiem octowym, tworząc lek — <strong>kwas acetylosalicylowy (aspirynę)</strong>, niebarwiący już roztworu $\\\\ce{FeCl3}$ na fioletowo.",
        ],
        keyTakeaways: [
          "Moc kwasów rośnie po wprowadzeniu podstawników elektronoakceptorowych (−I, np. Cl, F) blisko grupy −COOH i maleje wraz z efektem +I grup alkilowych.",
          "W estryfikacji Fischera grupa −OH odchodzi od kwasu karboksylowego, a atom H od grupy hydroksylowej alkoholu (potwierdzone izotopem ¹⁸O).",
          "Hydroliza zasadowa estrów (zmydlanie) jest praktycznie nieodwracalna w przeciwieństwie do odwracalnej hydrolizy kwasowej.",
          "Kwas salicylowy ma fenolową grupę −OH (reaguje z FeCl₃), a po estryfikacji do aspiryny (kwasu acetylosalicylowego) traci fenolowy −OH i nie daje fioletowego kompleksu z FeCl₃.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W estryfikacji kwasu octowego etanolem znakowanym ¹⁸O izotop ¹⁸O trafia do powstającej wody (H₂¹⁸O).",
            correctAnswer:
              "W estryfikacji Fischera tlen ¹⁸O z alkoholu pozostaje w cząsteczce estru (CH₃CO¹⁸OC₂H₅), a do wody przechodzi grupa −OH z kwasu karboksylowego.",
            examinerReason:
              "Błędne założenie, że alkohol oddaje grupę −OH, a kwas sam proton H⁺ (analogia do reakcji nieorganicznej kwas + wodorotlenek).",
          },
          {
            wrongAnswer:
              "Kwas acetylosalicylowy (aspiryna) barwi roztwór FeCl₃ na fioletowo, ponieważ w układzie aromatycznym zawiera grupę estrową.",
            correctAnswer:
              "Fioletowe zabarwienie z FeCl₃ daje wolna fenolowa grupa −OH obecna w kwasie salicylowym; w aspirynie jest ona zablokowana w postaci ugrupowania estrowego −OCOCH₃, więc próba z FeCl₃ jest negatywna.",
            examinerReason:
              "Mylenie reakcji charakterystycznej dla fenoli z obecnością samego pierścienia benzenowego w aspirynie.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m9-l4-tf",
            type: "tf",
            statement:
              "Wodne roztwory kwasów o jednakowym stężeniu molowym ustawione według rosnącego pH tworzą szereg: CCl₃COOH < CH₂ClCOOH < CH₃COOH.",
            isTrue: true,
            explanation:
              "Prawda — im więcej atomów chloru (−I), tym mocniejszy kwas (większe Ka, większe [H⁺] i niższe pH). Zatem kwas trichlorooctowy ma najniższe pH, a octowy najwyższe.",
          },
          {
            id: "chem-m9-l4-mcq",
            type: "mcq",
            question:
              "Które równanie poprawnie przedstawia hydrolizę zasadową propanianu metylu na gorąco w nadmiarze NaOH(aq)?",
            options: [
              "CH₃CH₂COOCH₃ + NaOH → CH₃CH₂COONa + CH₃OH",
              "CH₃CH₂COOCH₃ + NaOH → CH₃CH₂COOH + CH₃ONa",
              "CH₃CH₂COOCH₃ + H₂O → CH₃CH₂COOH + CH₃OH",
              "CH₃CH₂COOCH₃ + 2 NaOH → CH₃CH₂CH₂ONa + Na₂CO₃",
            ],
            correctIndex: 0,
            explanation:
              "W hydrolizie zasadowej estru powstaje sól sodowa kwasu karboksylowego (propanian sodu) oraz odpowiedni alkohol (metanol). Metanolan sodu nie może istnieć w roztworze wodnym.",
          },
          {
            id: "chem-m9-l4-open",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj i zapisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Zaprojektuj doświadczenie odróżniające wodny roztwór kwasu mrówkowego (HCOOH) od wodnego roztworu kwasu octowego (CH₃COOH). Podaj odczynnik, warunki i obserwacje w obu probówkach oraz wyjaśnij przyczynę różnicy.",
            modelAnswer:
              "Należy dodać do obu probówek amoniakalny roztwór tlenku srebra(I) [Ag(NH₃)₂]⁺ (próba Tollensa) i ogrzać (lub świeży Cu(OH)₂ i ogrzać). W probówce z kwasem mrówkowym pojawia się srebrne lustro (lub ceglastoczerwony osad Cu₂O), natomiast w probówce z kwasem octowym nie ma zmian. Kwas mrówkowy jako jedyny kwas monokarboksylowy zawiera w swojej budowie ugrupowanie −CHO o własnościach redukujących.",
            rubricChecklist: [
              "wskazano odczynnik Tollensa lub Trommera wraz z warunkiem ogrzewania (ewentualnie zakwaszony KMnO₄)",
              "opisano pozytywną obserwację dla HCOOH oraz brak reakcji dla CH₃COOH",
              "wskazano obecność ugrupowania aldehydowego −CHO w cząsteczce HCOOH jako przyczynę własności redukujących",
            ],
          },
        ],
        audioSummaryScript:
          "Moc kwasów karboksylowych zależy od efektu indukcyjnego. Podstawniki przyciągające elektrony, takie jak chlor czy fluor, stabilizują anion i zwiększają moc kwasu, natomiast grupy alkilowe ją obniżają. Wyjątkowy jest kwas mrówkowy, bo zawiera fragment aldehydowy i jako jedyny daje pozytywne próby Tollensa i Trommera. W estryfikacji Fischera kwas oddaje grupę hydroksylową, a alkohol wodór, co udowodniono izotopem tlenu osiemnaście. Hydroliza zasadowa estrów, czyli zmydlanie, jest nieodwracalna i daje mydła z tłuszczów. Pamiętaj też o hydroksykwasach: z kwasu salicylowego powstaje aspiryna, która nie reaguje już z chlorkiem żelaza trzy.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Moc kwasów karboksylowych, estryfikacja i hydroliza zasadowa",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2020 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2020-maj-f2015",
            taskHint: "Tłuszcze, mydła i synteza kwasu acetylosalicylowego",
          },
        ],
      }),
    ],
  },
  {
    id: "chem-mod-10",
    title: "Moduł 10: Związki Azotowe, Białka, Cukry, Polimery i Próby CKE",
    isFreePreview: false,
    lessons: [
      makeChemLesson({
        id: "chem-m10-l1",
        title:
          "Aminy alifatyczne i aromatyczne (anilina — zasadowość, HNO₂), amidy i mocznik",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 3–4 pkt",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem4-czesc-3-aminy-zasadowosc-rzadowosc-i-sole-alkiloamoniowe",
        relatedChapter: {
          label: "Aminy: zasadowość, rzędowość i sole alkiloamoniowe",
          href: "/theory/chemia/chem4-czesc-3-aminy-zasadowosc-rzadowosc-i-sole-alkiloamoniowe",
        },
        summary:
          "Różnica definicji rzędowości amin i alkoholi, porównanie zasadowości amin alifatycznych, amoniaku i aniliny (efekty +I oraz −M), reakcje z HNO₂ (diazowanie vs wydzielanie N₂), obojętny charakter amidów oraz mocznik.",
        coreExplanation: [
          "Rzędowość amin określamy liczbą podstawników węglowodorowych połączonych bezpośrednio z <strong>atomem azotu</strong> ($\\ce{R-NH2}$ to I-rzędowa, $\\ce{R2NH}$ — II-rzędowa, $\\ce{R3N}$ — III-rzędowa), co jest częstą pułapką w zestawieniu z alkoholami, gdzie rzędowość dotyczy atomu węgla. Dzięki wolnej parze elektronowej azotu aminy są zasadami Brønsteda: w wodzie przyjmują proton (odczyn zasadowy, barwią fenoloftaleinę na malinowo), a z kwasami tworzą rozpuszczalne w wodzie <strong>sole alkiloamoniowe</strong> (np. $\\ce{CH3NH3+Cl-}$), z których mocniejsze zasady ($\\ce{NaOH}$) z powrotem uwalniają wolną aminę.",
          "W roztworze wodnym I- i II-rzędowe aminy alifatyczne są <strong>silniejszymi zasadami niż amoniak</strong>, ponieważ grupy alkilowe wykazują efekt indukcyjny <strong>$+I$</strong> zwiększający gęstość elektronową na azocie. Przeciwnie zachowuje się <strong>anilina ($\\ce{C6H5NH2}$)</strong>: wolna para elektronowa azotu ulega delokalizacji na pierścień benzenowy (sprzężenie <strong>$+M$</strong> z elektronami $\\pi$), przez co jest znacznie mniej dostępna dla protonu. Dlatego anilina jest bardzo słabą zasadą — słabszą od $\\ce{NH3}$, nie zmienia barwy fenoloftaleiny i słabo rozpuszcza się w wodzie, ale roztwarza się w mocnym kwasie $\\ce{HCl}$ tworząc chlorek fenyloamoniowy (aniliniowy). Sprzężenie silnie aktywuje pierścień aniliny na $\\text{S}_\\text{E}$, więc z wodą bromową na zimno powstaje biały osad 2,4,6-tribromoaniliny.",
          "$$[Zasadowość amin, reakcja I-rzędowych amin z HNO₂ oraz hydroliza amidu | Alifatyczne > NH₃ > Anilina]\\ce{R-NH2 + HNO2 -> R-OH + N2 ^ + H2O} \\qquad \\ce{C6H5NH2 + HNO2 + HCl ->[0-5\\,^\\circ\\text{C}] [C6H5N2]+Cl- + 2 H2O}$$",
          "Reakcja z kwasem azotowym(III) ($\\ce{HNO2}$, generowanym <em>in situ</em> z $\\ce{NaNO2 + HCl}$) pozwala rozróżnić aminy I-rzędowe: <strong>alifatyczna</strong> wydziela pęcherzyki $\\ce{N2}$ i przechodzi w alkohol, a <strong>aromatyczna (anilina) w 0–5 °C</strong> tworzy sól diazoniową (po ogrzaniu uwalniającą $\\ce{N2}$ do fenolu). Z kolei w <strong>amidach ($\\ce{R-CONH2}$)</strong> wolna para azotu jest silnie sprzężona z grupą karbonylową $\\ce{C=O}$, więc amidy mają charakter <strong>obojętny</strong> (nie dają soli w wodnych kwasach) i ulegają hydrolizie: w kwasie do kwasu karboksylowego i jonu $\\ce{NH4+}$, a w zasadzie na gorąco do soli karboksylanowej i gazowego $\\ce{NH3}$. <strong>Mocznik ($\\ce{CO(NH2)2}$)</strong> to diamid kwasu węglowego — z $\\ce{HNO2}$ wydziela $\\ce{N2}$ i $\\ce{CO2}$, a przy ogrzewaniu kondensuje do biuretu.",
        ],
        keyTakeaways: [
          "Szereg zasadowości w wodzie: dimetyloamina > metyloamina > amoniak > anilina > amid (acetamid jest obojętny).",
          "Anilina rozpuszcza się w wodnym HCl (tworzy sól jonową $\\ce{C6H5NH3+Cl-}$), lecz nie zmienia barwy fenoloftaleiny w wodzie.",
          "Amina I-rzędowa alifatyczna z $\\ce{HNO2}$ daje alkohol i $\\ce{N2 ↑}$, a anilina w 0–5 °C tworzy nietrwały chlorek benzenodiazoniowy.",
          "Hydroliza zasadowa amidu uwalnia gazowy amoniak ($\\ce{NH3 ↑}$, charakterystyczny zapach, niebieszczenie zwilżonego papierka uniwersalnego).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Związek (CH₃)₃C−NH₂ jest aminą III-rzędową, ponieważ przy atomie węgla znajdują się trzy grupy metylowe.",
            correctAnswer:
              "Związek (CH₃)₃C−NH₂ (tert-butyloamina) jest aminą I-rzędową, gdyż atom azotu połączony jest tylko z jednym atomem węgla (ma dwie grupy N−H).",
            examinerReason:
              "Przenoszenie reguły rzędowości alkoholi (liczonej dla atomu węgla) na aminy (gdzie liczy się podstawienie przy azocie).",
          },
          {
            wrongAnswer:
              "Acetamid (CH₃CONH₂) wykazuje właściwości zasadowe zbliżone do etyloaminy i reaguje z wodnym HCl w temperaturze pokojowej jak zasada.",
            correctAnswer:
              "W amidach sprzężenie wolnej pary azotu z grupą karbonylową C=O znosi zasadowość — acetamid ma odczyn obojętny i nie tworzy trwałej soli z rozcieńczonym HCl.",
            examinerReason:
              "Nieuwzględnienie silnego efektu mezomerycznego grupy karbonylowej w amidach.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m10-l1-tf",
            type: "tf",
            statement:
              "Wodne roztwory etyloaminy, amoniaku i aniliny o takim samym stężeniu molowym uporządkowane według rosnącego pH tworzą szereg: anilina < amoniak < etyloamina.",
            isTrue: true,
            explanation:
              "Prawda — anilina jest najsłabszą zasadą (najniższe pH), amoniak ma pośrednią moc, a etyloamina dzięki efektowi +I grupy etylowej jest najmocniejszą zasadą z tej trójki (najwyższe pH).",
          },
          {
            id: "chem-m10-l1-mcq",
            type: "mcq",
            question:
              "Do roztworu chlorku fenyloamoniowego (aniliniowego, C₆H₅NH₃⁺Cl⁻) dodano nadmiar wodnego roztworu NaOH. Co zaobserwowano i dlaczego?",
            options: [
              "Roztwór mętnieje wskutek wydzielenia słabo rozpuszczalnej w wodzie ciekłej aniliny (C₆H₅NH₂).",
              "Wydzielają się pęcherzyki bezbarwnego gazu N₂.",
              "Roztwór barwi się na fioletowo wskutek powstania fenolanu.",
              "Nie zachodzą żadne widoczne zmiany, ponieważ sole amin są trwalsze od NaOH.",
            ],
            correctIndex: 0,
            explanation:
              "Mocna zasada (OH⁻) odbiera proton od słabego kwasu sprzężonego C₆H₅NH₃⁺, odtwarzając słabo rozpuszczalną w wodzie oleistą anilinę (zmętnienie/kropelki).",
          },
          {
            id: "chem-m10-l1-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij, odwołując się do struktury elektronowej cząsteczek, dlaczego metyloamina jest mocniejszą zasadą Brønsteda niż amoniak, natomiast anilina jest zasadą znacznie słabszą od amoniaku.",
            modelAnswer:
              "W metyloaminie grupa metylowa wywiera efekt indukcyjny +I (oddaje gęstość elektronową w stronę atomu azotu), co zwiększa dostępność wolnej pary elektronowej do przyłączenia H⁺ i stabilizuje kation metyloamoniowy. W anilinie wolna para elektronowa azotu ulega sprzężeniu (delokalizacji) z elektronami π pierścienia benzenowego, przez co jej gęstość na azocie i zdolność wiązania protonu gwałtownie maleją.",
            rubricChecklist: [
              "wskazano efekt indukcyjny +I grupy metylowej zwiększający gęstość elektronową na azocie w metyloaminie",
              "wskazano sprzężenie/delokalizację wolnej pary elektronowej azotu z pierścieniem benzenowym w anilinie",
              "powiązano dostępność wolnej pary elektronowej (lub stabilność kationu) ze zdolnością przyłączania protonu H⁺",
            ],
          },
        ],
        audioSummaryScript:
          "Zapamiętaj różnicę między aminą, aniliną i amidem. Rzędowość aminy liczymy po liczbie grup przy atomie azotu, nie przy węglu. Metyloamina jest mocniejszą zasadą niż amoniak, bo grupa metylowa pcha elektrony na azot. Anilina jest znacznie słabsza od amoniaku, bo jej wolna para ucieka w sprzężenie z pierścieniem benzenowym — nie barwi fenoloftaleiny, ale rozpuszcza się w kwasie solnym do soli i strąca biały osad z wodą bromową. Natomiast w amidach i moczniku sprzężenie z grupą karbonylową całkowicie znosi zasadowość, więc amidy są obojętne, a z zasadą na gorąco uwalniają amoniak.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint: "Zasadowość amin, reakcja aniliny z HCl i NaOH",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2017 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2017-maj-f2015",
            taskHint: "Aminy, amidy oraz rozróżnianie związków azotowych",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m10-l2",
        title:
          "Aminokwasy (D/L, zwitterjony, pI), peptydy i białka (wiązanie peptydowe, struktury I–IV, denaturacja, biuretowa/ksantoproteinowa)",
        estimatedMinutes: 17,
        examWeightLabel: "Pewniak CKE • 3–5 pkt",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/chemia/chem4-czesc-7-aminokwasy-jon-obojnaczy-punkt-izoelektryczny-pi-i-elektroforeza",
        relatedChapter: {
          label:
            "Aminokwasy: jon obojnaczy, punkt izoelektryczny pI i elektroforeza",
          href: "/theory/chemia/chem4-czesc-7-aminokwasy-jon-obojnaczy-punkt-izoelektryczny-pi-i-elektroforeza",
        },
        summary:
          "Konfiguracja D/L α-aminokwasów, równowagi jonowe w funkcji pH (kation, zwitterjon, anion) i migracja w elektroforezie przy zadanym pI, wiązanie peptydowe, struktury białek I–IV-rzędowe, koagulacja vs denaturacja oraz próba biuretowa i ksantoproteinowa.",
        coreExplanation: [
          "Wszystkie białkowe $\\alpha$-aminokwasy (oprócz achiralnej glicyny) mają asymetryczny atom węgla $\\alpha$ i w białkach organizmów żywych należą do <strong>szeregu L</strong> — w projekcji Fischera z grupą $\\ce{-COOH}$ u góry grupa $\\ce{-NH2}$ znajduje się po <strong>lewej stronie</strong>. W stanie stałym i roztworach wodnych dominuje forma <strong>jonu obojnaczego (zwitterjonu)</strong> $\\ce{H3N+-CH(R)-COO-}$, powstałego w wyniku przeniesienia protonu z kwasowej grupy $\\ce{-COOH}$ na zasadową $\\ce{-NH2}$. Jonowa budowa tłumaczy bardzo wysoką temperaturę topnienia aminokwasów, dobrą rozpuszczalność w wodzie i brak rozpuszczalności w rozpuszczalnikach niepolarnych.",
          "Zależnie od pH roztworu aminokwas wykazuje amfoteryczność i przyjmuje różne ładunki w polu elektrycznym (<strong>elektroforeza</strong>). W środowisku silnie kwasowym ($\\text{pH} < \\text{pI}$) dominuje <strong>kation</strong> $\\ce{H3N+-CH(R)-COOH}$ migrujący do <strong>katody ($\\ominus$)</strong>, a w silnie zasadowym ($\\text{pH} > \\text{pI}$) — <strong>anion</strong> $\\ce{H2N-CH(R)-COO-}$ migrujący do <strong>anody ($\\oplus$)</strong>. W <strong>punkcie izoelektrycznym ($\\text{pI}$)</strong> stężenie jonu obojnaczego jest maksymalne, wypadkowy ładunek wynosi zero, aminokwas nie porusza się w polu elektrycznym i ma najniższą rozpuszczalność w wodzie. Aminokwasy kwasowe (Glu, Asp) mają $\\text{pI} \\approx 3$, obojętne $\\text{pI} \\approx 5{,}5\\text{–}6{,}2$, a zasadowe (Lys, Arg) $\\text{pI} > 7{,}5$.",
          "$$[Równowagi jonowe aminokwasu w roztworze | Katoda ⊖ ← pH < pI | pH > pI → Anoda ⊕]\\ce{H3N+-CH(R)-COOH} \\xrightleftharpoons[-\\ce{H+}]{+\\ce{H+}} \\ce{H3N+-CH(R)-COO-} \\xrightleftharpoons[-\\ce{H+}]{+\\ce{H+}} \\ce{H2N-CH(R)-COO-}$$",
          "Łączenie aminokwasów przez płaskie <strong>wiązanie peptydowe ($\\ce{-CO-NH-}$)</strong> tworzy peptydy i białka (z jednego dipeptydu dwóch różnych aminokwasów powstają dwa izomery konstytucyjne różniące się końcem N i C). Struktura <strong>I-rzędowa</strong> to kolejność aminokwasów (wiązania peptydowe), <strong>II-rzędowa</strong> ($\\alpha$-helisa, $\\beta$-harmonijka) utrzymywana jest przez wiązania wodorowe szkieletu, <strong>III-rzędowa</strong> wynika z oddziaływań łańcuchów bocznych (m.in. mostki disiarczkowe $\\ce{-S-S-}$ cysteiny), a <strong>IV-rzędowa</strong> to połączenie podjednostek. <strong>Wysalanie</strong> (np. $\\ce{NaCl}$, $\\ce{(NH4)2SO4}$) to odwracalna koagulacja, natomiast <strong>denaturacja</strong> (ogrzewanie, sole metali ciężkich, etanol, stężone kwasy/zasady) nieodwracalnie niszczy struktury II–IV-rzędowe bez hydrolizy wiązań peptydowych. <strong>Próba biuretowa</strong> (świeży $\\ce{Cu(OH)2}$ na zimno → <strong>fioletowy</strong> roztwór) wykrywa <strong>co najmniej dwa wiązania peptydowe</strong> (tripeptydy i białka — nie zachodzi z pojedynczym aminokwasem ani dipeptydem!), a <strong>próba ksantoproteinowa</strong> (stężony $\\ce{HNO3}$ na gorąco → <strong>żółty</strong> osad/zabarwienie) wykrywa reszty aminokwasów aromatycznych.",
        ],
        keyTakeaways: [
          "Przy pH < pI aminokwas ma ładunek dodatni (wędruje do katody ⊖); przy pH > pI ma ładunek ujemny (wędruje do anody ⊕); przy pH = pI pozostaje w miejscu.",
          "Dwa różne aminokwasy (A i B) mogą utworzyć dwa różne dipeptydy (A–B oraz B–A) różniące się wolną grupą N- i C-końcową.",
          "Próba biuretowa ($\\ce{Cu(OH)2}$ na zimno → fiolet) jest dodatnia dla tripeptydów, polipeptydów i białek (wymaga min. 2 wiązań peptydowych — ujemna dla wolnych aminokwasów i dipeptydów).",
          "Próba ksantoproteinowa (stężony $\\ce{HNO3}$ → żółte zabarwienie) wykrywa białka zawierające pierścienie aromatyczne (np. tyrozynę, tryptofan, fenyloalaninę).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Glicyloglicyna (dipeptyd zawierający jedno wiązanie peptydowe) daje pozytywną próbę biuretową z Cu(OH)₂.",
            correctAnswer:
              "Do utworzenia fioletowego kompleksu z jonem Cu²⁺ w próbie biuretowej wymagane są co najmniej dwa wiązania peptydowe w cząsteczce (tripeptyd lub dłuższy łańcuch); dipeptyd nie daje klasycznej fioletowej próby biuretowej.",
            examinerReason:
              "Przekonanie, że obecność jakiegokolwiek wiązania peptydowego wystarcza do próby biuretowej.",
          },
          {
            wrongAnswer:
              "Podczas denaturacji białka przez ogrzewanie lub alkohol dochodzi do zerwania wiązań peptydowych i powstania wolnych aminokwasów.",
            correctAnswer:
              "Denaturacja niszczy jedynie wiązania stabilizujące struktury II-, III- i IV-rzędowe (wodorowe, jonowe, hydrofobowe, disiarczkowe), pozostawiając strukturę I-rzędową (wiązania peptydowe) nienaruszoną — hydroliza białka wymaga długiego gotowania z kwasem, zasadą lub enzymem.",
            examinerReason:
              "Mylenie nieodwracalnej denaturacji przestrzennej z chemiczną hydrolizą wiązań peptydowych.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m10-l2-tf",
            type: "tf",
            statement:
              "W roztworze buforowym o pH = 7,0 kwas asparaginowy (pI = 2,8) znajduje się głównie w formie anionu i w trakcie elektroforezy przemieszcza się w stronę anody (⊕).",
            isTrue: true,
            explanation:
              "Prawda — ponieważ pH roztworu (7,0) jest wyższe od punktu izoelektrycznego pI (2,8), środowisko jest dla tego aminokwasu zasadowe i oddaje on protony, przechodząc w ujemnie naładowany anion wędrujący ku dodatniej anodzie.",
          },
          {
            id: "chem-m10-l2-mcq",
            type: "mcq",
            question:
              "Do roztworu białka jaja kurzego dodano najpierw stężonego roztworu NaCl (próbka 1), a do drugiej porcji — stężonego kwasu azotowego(V) i lekko ogrzano (próbka 2). Który opis poprawnie charakteryzuje oba procesy?",
            options: [
              "W próbce 1 zaszło odwracalne wysalanie (koagulacja bez utraty struktury przestrzennej), a w próbce 2 — nieodwracalna denaturacja z żółtym zabarwieniem (próba ksantoproteinowa).",
              "W obu próbkach zaszła całkowita hydroliza białka do wolnych aminokwasów.",
              "W próbce 1 białko uległo denaturacji, a w próbce 2 pojawiło się fioletowe zabarwienie próby biuretowej.",
              "W obu próbkach osad rozpuszcza się natychmiast po dolaniu dużej ilości wody destylowanej.",
            ],
            correctIndex: 0,
            explanation:
              "Sól metalu lekkiego (NaCl) powoduje odwracalne wysolenie białka (osad rozpuszcza się po rozcieńczeniu wodą), natomiast stężony HNO₃ denaturuje białko nieodwracalnie i nitruje pierścienie aromatyczne, dając żółte zabarwienie (próba ksantoproteinowa).",
          },
          {
            id: "chem-m10-l2-open",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj i zapisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Na podstawie równania równowagi jonowej napisz wzór półstrukturalny dominującej formy alaniny (CH₃−CH(NH₂)−COOH, pI = 6,0) w roztworze o pH = 2,0 oraz opisz kierunek jej migracji podczas elektroforezy (do katody czy do anody), uzasadniając odpowiedź.",
            modelAnswer:
              "Wzór dominującej formy przy pH = 2,0: CH₃−CH(NH₃⁺)−COOH (forma kationowa). Ponieważ pH = 2,0 < pI = 6,0, w środowisku o wysokim stężeniu jonów H⁺ grupa karboksylowa ulega protonowaniu (pozostaje w formie −COOH), a grupa aminowa ma postać −NH₃⁺; cząsteczka ma wypadkowy ładunek dodatni i migruje do ujemnie naładowanej katody (⊖).",
            rubricChecklist: [
              "zapisano poprawny wzór kationu alaniny CH₃−CH(NH₃⁺)−COOH",
              "wskazano migrację w kierunku katody (elektrody ujemnej)",
              "powiązano wartość pH < pI (silnie kwasowe środowisko) z dodatnim ładunkiem wypadkowym jonu",
            ],
          },
        ],
        audioSummaryScript:
          "Aminokwasy w wodzie tworzą jony obojnacze, dlatego świetnie rozpuszczają się w wodzie i topią się w wysokich temperaturach. W elektroforezie kierunek ruchu zależy od porównania pH roztworu z punktem izoelektrycznym. Gdy pH jest mniejsze od pI, powstaje kation i wędruje do ujemnej katody. Gdy pH przewyższa pI, tworzy się anion i idzie do dodatniej anody. Przy równym pH aminokwas stoi w miejscu. W białkach pamiętaj o dwóch testach: próba biuretowa z wodorotlenkiem miedzi na zimno daje fiolet dla co najmniej dwóch wiązań peptydowych, a próba ksantoproteinowa ze stężonym kwasem azotowym pięć daje żółte zabarwienie dla reszt aromatycznych.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Formy jonowe aminokwasów przy różnym pH, elektroforeza i dipeptydy",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2016 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2016-maj-f2015",
            taskHint: "Denaturacja, wysalanie oraz próba biuretowa i ksantoproteinowa",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m10-l3",
        title:
          "Sacharydy (Fischera/Hawortha, anomery α/β, cukry redukujące vs nieredukujące, próba jodowa) i polimery",
        estimatedMinutes: 17,
        examWeightLabel: "Pewniak CKE • 3–5 pkt",
        isFreePreview: false,
        figureId: "fig-chem-cyklizacja-glukozy-haworth-i-pi",
        relatedTheoryPath:
          "/theory/chemia/chem4-czesc-9-monosacharydy-aldozy-ketozy-wzory-hawortha-mutarotacja-i-epimeryzacja",
        relatedChapter: {
          label:
            "Monosacharydy: aldozy, ketozy, wzory Hawortha, mutarotacja i epimeryzacja",
          href: "/theory/chemia/chem4-czesc-9-monosacharydy-aldozy-ketozy-wzory-hawortha-mutarotacja-i-epimeryzacja",
        },
        summary:
          "Cyklizacja glukozy i fruktozy do wzorów Hawortha (anomery α i β, mutarotacja), rozróżnianie cukrów redukujących i nieredukujących (sacharoza vs maltoza/laktoza, glukoza vs fruktoza z Br₂), próba jodowa skrobi oraz polimeryzacja vs polikondensacja.",
        coreExplanation: [
          "Monosacharydy w roztworze wodnym ulegają wewnątrzcząsteczkowej reakcji addycji grupy $\\ce{-OH}$ przy węglu C5 (lub C4) do grupy karbonylowej, tworząc cykliczny <strong>hemiacetal</strong>: 6-członowy pierścień <strong>piranozy</strong> (np. D-glukopiranoza) lub 5-członowy pierścień <strong>furanozy</strong> (np. D-fruktofuranoza). We wzorze Hawortha grupy umieszczone po <em>prawej</em> stronie w projekcji Fischera kierujemy <strong>w dół</strong>, a po <em>lewej</em> — <strong>w górę</strong> (dla szeregu D grupa $\\ce{-CH2OH}$ przy C5 jest nad płaszczyzną pierścienia). Przy nowo powstałym asymetrycznym <strong>węglu anomerycznym</strong> (C1 w aldozach, C2 w ketozach) grupa $\\ce{-OH}$ skierowana <strong>w dół</strong> (<em>trans</em> do $\\ce{-CH2OH}$) wyznacza <strong>anomer $\\alpha$</strong>, a skierowana <strong>w górę</strong> (<em>cis</em> do $\\ce{-CH2OH}$) — <strong>anomer $\\beta$</strong>. W roztworze oba anomery ustalają równowagę przez formę łańcuchową (<strong>mutarotacja</strong>).",
          "Obecność wolnej grupy hemiacetalowej ($\\ce{-OH}$ przy węglu anomerycznym) pozwala pierścieniowi otwierać się w roztworze zasadowym, dlatego glukoza, fruktoza (która w zasadzie izomeryzuje do glukozy i mannozy!) oraz disacharydy <strong>maltoza</strong> i <strong>laktoza</strong> dają pozytywne próby Tollensa i Trommera (<strong>cukry redukujące</strong>). Natomiast w <strong>sacharozie</strong> wiązanie $\\alpha$-1,2-glikozydowe blokuje oba węgle anomeryczne (C1 glukozy i C2 fruktozy) — brak wolnego hemiacetalu czyni sacharozę <strong>cukrem nieredukującym</strong> (dopiero po kwasowej hydrolizie inwertowanej mieszanina glukozy i fruktozy redukuje $\\ce{Cu(OH)2}$). Aby odróżnić aldozę (glukozę) od ketozy (fruktozy), stosujemy <strong>wodę bromową ($\\ce{Br2_{(aq)}}$)</strong>: utlenia ona wyłącznie glukozę do kwasu glukonowego, nie reagując z fruktozą.",
          "$$[Utlenianie aldozy wodą bromową vs hydroliza sacharozy | Odróżnianie glukozy od fruktozy]\\ce{D-glukoza + Br2 + H2O -> kwas\\;D-glukonowy + 2 HBr} \\qquad \\ce{C12H22O11 + H2O ->[\\ce{H+}] C6H12O6\\;(glukoza) + C6H12O6\\;(fruktoza)}$$",
          "Polisacharydy różnią się typem wiązań glikozydowych: <strong>skrobia</strong> zbudowana jest z reszt $\\alpha$-D-glukozy (wiązania $\\alpha$-1,4 w helikalnej amylozie i dodatkowo $\\alpha$-1,6 w rozgałęzionej amylopektynie) i daje z płynem Lugola ($\\ce{I2}$ w $\\ce{KI}$) <strong>ciemnogranatowy</strong> kompleks inkluzyjny (<strong>próba jodowa</strong> — zanika po ogrzaniu i wraca po ochłodzeniu), podczas gdy <strong>celuloza</strong> ma wiązania $\\beta$-1,4, tworzy sztywne włókna i nie daje próby jodowej. W dziale <strong>polimerów</strong> kluczowe jest rozróżnienie <strong>polimeryzacji addycyjnej</strong> (PE, PP, PVC, PTFE — pęka wiązanie $\\pi$ $\\ce{C=C}$, skład elementarny polimeru jest identyczny z monomerem, brak produktu ubocznego) od <strong>polikondensacji</strong> (poliamidy np. <strong>nylon 6,6</strong> z diaminy i dikwasu oraz poliestry np. <strong>PET</strong> z glikolu etylenowego i kwasu tereftalowego — wydziela się drobnocząsteczkowa woda).",
        ],
        keyTakeaways: [
          "W szeregu D we wzorze Hawortha grupa −CH₂OH jest u góry; anomer α ma anomeryczną grupę −OH na dole, a anomer β — u góry.",
          "Glukoza, fruktoza, maltoza i laktoza to cukry redukujące (dodatnia próba Trommera/Tollensa); sacharoza, skrobia i celuloza są nieredukujące.",
          "Woda bromowa (Br₂/H₂O) odróżnia glukozę (odbarwienie — aldoza) od fruktozy (brak reakcji — ketoza).",
          "Polimeryzacja addycyjna nie tworzy produktów ubocznych (PE, PVC, PTFE), natomiast polikondensacja (PET, nylon) odszczepia małą cząsteczkę (zwykle H₂O).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Fruktoza jako ketoza nie daje pozytywnej próby Trommera ani Tollensa, więc próba Trommera odróżnia glukozę od fruktozy.",
            correctAnswer:
              "W środowisku zasadowym prób Trommera i Tollensa fruktoza ulega enolizacji (izomeryzacji) do glukozy i mannozy, dając wynik pozytywny (ceglasty osad Cu₂O / lustro Ag); glukozę od fruktozy odróżnia się wodą bromową (Br₂/H₂O).",
            examinerReason:
              "Traktowanie ketoz jako całkowicie nieredukujących w środowisku zasadowym obu klasycznych prób.",
          },
          {
            wrongAnswer:
              "W roztworze sacharozy z gorącym Cu(OH)₂ po chwili wytrąca się ceglastoczerwony osad Cu₂O.",
            correctAnswer:
              "Sacharoza na zimno z Cu(OH)₂ tworzy szafirowy roztwór (ma sąsiednie grupy −OH), ale nawet po ogrzaniu nie strąca Cu₂O, bo nie ma wolnej grupy hemiacetalowej i nie jest cukrem redukującym (dopiero po wcześniejszej hydrolizie w środowisku kwasowym).",
            examinerReason:
              "Pomylenie tworzenia szafirowego kompleksu na zimno (cechy polioli i sacharydów) z redukcją Cu(OH)₂ do Cu₂O na gorąco.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m10-l3-tf",
            type: "tf",
            statement:
              "Ogrzanie wodnego roztworu skrobi z kilkoma kroplami płynu Lugola powoduje zanik ciemnogranatowego zabarwienia, które powraca po ponownym ochłodzeniu roztworu.",
            isTrue: true,
            explanation:
              "Prawda — podczas ogrzewania helikalna struktura amylozy rozluźnia się i cząsteczki jodu opuszczają jej wnętrze (odbarwienie), a po ostudzeniu helisa odtwarza się i ponownie wiąże jod na ciemnogranatowo.",
          },
          {
            id: "chem-m10-l3-mcq",
            type: "mcq",
            question:
              "Która para monomerów tworzy w reakcji polikondensacji politereftalan etylenu (PET)?",
            options: [
              "Etano-1,2-diol oraz kwas benzeno-1,4-dikarboksylowy (tereftalowy)",
              "Eten oraz benzen wobec katalizatora kwasowego",
              "Heksano-1,6-diamina oraz kwas heksanodiowy",
              "Propano-1,2,3-triol oraz kwas stearynowy",
            ],
            correctIndex: 0,
            explanation:
              "PET to poliester otrzymywany w polikondensacji glikolu etylenowego (etano-1,2-diolu) z kwasem tereftalowym (benzeno-1,4-dikarboksylowym) z wydzieleniem wody. Heksano-1,6-diamina i kwas heksanodiowy tworzą poliamid (nylon 6,6).",
          },
          {
            id: "chem-m10-l3-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij na podstawie budowy wiązania glikozydowego, dlaczego maltoza wykazuje właściwości redukujące w próbie Tollensa, natomiast sacharoza takich właściwości nie posiada.",
            modelAnswer:
              "W cząsteczce maltozy dwie reszty glukozy połączone są wiązaniem α-1,4-glikozydowym, dzięki czemu drugi pierścień zachowuje wolną grupę hemiacetalową (−OH przy węglu anomerycznym C1), która może otworzyć się do wolnej grupy aldehydowej w środowisku zasadowym. W sacharozie wiązanie α-1,2-glikozydowe łączy oba węgle anomeryczne (C1 glukozy i C2 fruktozy), przez co brak jest wolnej grupy hemiacetalowej i pierścienie nie mogą przejść w formę łańcuchową.",
            rubricChecklist: [
              "wskazano obecność wolnej grupy hemiacetalowej (wolnego węgla anomerycznego C1) w cząsteczce maltozy",
              "wskazano związanie obu węgli anomerycznych (wiązanie 1,2-glikozydowe) w cząsteczce sacharozy",
              "powiązano obecność/brak grupy hemiacetalowej z możliwością otwarcia pierścienia do formy redukującej (karbonylowej)",
            ],
          },
        ],
        audioSummaryScript:
          "W zamkniętym pierścieniu glukozy we wzorze Hawortha szukasz węgla anomerycznego pierwszego. Gdy grupa hydroksylowa przy nim jest skierowana w dół, masz anomer alfa, a gdy w górę, anomer beta. Glukoza, fruktoza, maltoza i laktoza są redukujące w próbach Tollensa i Trommera, ale sacharoza ma zablokowane oba węgle anomeryczne i nie redukuje. Glukozę od fruktozy odróżnisz wodą bromową, która reaguje tylko z glukozą. Skrobia ma wiązania alfa i daje granatową próbę jodową, celuloza ma wiązania beta. Pamiętaj też o polimerach: polietylen powstaje przez addycję bez produktów ubocznych, a nylon i PET przez polikondensację z wydzieleniem wody.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Wzory Hawortha cukrów, sacharydy redukujące oraz polimery kondensacyjne",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2023 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2023-maj-f2023",
            taskHint:
              "Cyklizacja monosacharydów, odróżnianie glukozy od fruktozy i sacharozy",
          },
        ],
      }),
      makeChemLesson({
        id: "chem-m10-l4",
        title:
          "Wielka mapa prób charakterystycznych i wieloetapowych ciągów przemian organicznych i nieorganicznych CKE",
        estimatedMinutes: 19,
        examWeightLabel: "Pewniak CKE • 5–8 pkt",
        isFreePreview: false,
        figureId: "fig-chem-szlak-syntez-organicznych",
        relatedTheoryPath:
          "/theory/chemia/chem3-czesc-2-alkohole-fenole-aldehydy-i-ketony-proby-analityczne",
        relatedChapter: {
          label:
            "Alkohole, fenole, aldehydy i ketony — analityczne próby charakterystyczne",
          href: "/theory/chemia/chem3-czesc-2-alkohole-fenole-aldehydy-i-ketony-proby-analityczne",
        },
        summary:
          "Kompletny algorytm rozwiązywania wieloetapowych ciągów przemian CKE (bilans węglowy, retrosynteza), tablica krzyżowa prób organicznych (Br₂, Cu(OH)₂, FeCl₃, NaHCO₃, Lucas, Tollens) i kluczowych identyfikacji nieorganicznych (amfoteryczność, Fe²⁺/Fe³⁺, MnO₄⁻, CrO₄²⁻/Cr₂O₇²⁻).",
        coreExplanation: [
          "Rozwiązywanie wieloetapowego <strong>ciągu przemian CKE</strong> (A → B → C → D) zacznij zawsze od <strong>bilansu liczby atomów węgla</strong> i identyfikacji warunków na strzałkach. Jeśli szkielet skraca się o 1 atom węgla, szukaj dekarboksylacji soli sodowej kwasu ($\\ce{R-COONa + NaOH ->[T] R-H + Na2CO3}$); jeśli wydłuża się o 1 atom węgla, najczęściej zachodzi substytucja halogenku cyjankiem ($\\ce{R-X + KCN -> R-CN}$) z następną hydrolizą do kwasu $\\ce{R-COOH}$; jeśli liczba węgli pozostaje stała, następuje zamiana grupy funkcyjnej (np. alkan $\\xrightarrow{\\ce{Cl2/h\\nu}}$ halogenoalkan $\\xrightarrow{\\ce{KOH/H2O}}$ alkohol $\\xrightarrow{\\ce{CuO/T}}$ aldehyd/keton). W związkach aromatycznych rozróżniaj katalizatory: $\\ce{FeCl3/FeBr3}$ wprowadza podstawnik do pierścienia ($\\text{S}_\\text{E}$), a światło $h\\nu$ w wysokiej temperaturze — do łańcucha bocznego ($\\text{S}_\\text{R}$).",
          "W <strong>drzewie decyzyjnym prób organicznych</strong> jeden odczynnik potrafi wyeliminować kilka klas jednocześnie: <strong>$\\ce{Br2_{(aq)}}$ na zimno</strong> odbarwiają natychmiast alkeny i alkiny (addycja bez wydzielania $\\ce{HBr}$), fenol i anilina (biały osad $\\text{S}_\\text{E}$) oraz aldozy (utlenienie do kwasu bez reakcji z ketozami); <strong>$\\ce{NaHCO3}$</strong> pieni się ($\\ce{CO2 ↑}$) wyłącznie z kwasami karboksylowymi (brak reakcji z fenolem i alkoholami); <strong>$\\ce{FeCl3}$</strong> daje fiolet z fenolami i kwasem salicylowym (ale nie z aspiryną!); a <strong>świeży $\\ce{Cu(OH)2}$ na zimno</strong> tworzy szafirowy roztwór z poliolami i sacharydami, fioletowy z peptydami (≥ 2 wiązania peptydowe) oraz po ogrzaniu ceglastoczerwony osad $\\ce{Cu2O}$ z aldehydami, $\\ce{HCOOH}$ i cukrami redukującymi.",
          "$$[Szlaki wydłużania, skracania i utleniania w ciągach przemian CKE | Strategia bilansu C]\\ce{R-Br ->[\\ce{KCN}] R-CN ->[\\ce{H3O+}] R-COOH} \\qquad \\ce{R-COONa + NaOH ->[\\ce{CaO, T}] R-H + Na2CO3}$$",
          "W zadaniach łączących chemię organiczną i <strong>nieorganiczną</strong> klucz CKE testuje stały kanon obserwacji: <strong>amfoteryczność</strong> osadów $\\ce{Al(OH)3}$, $\\ce{Zn(OH)2}$ i $\\ce{Cr(OH)3}$ (roztwarzają się zarówno w $\\ce{HCl}$, jak i w nadmiarze $\\ce{NaOH}$ do kompleksów $\\ce{[Al(OH)4]-}$ / $\\ce{[Zn(OH)4]^2-}$, podczas gdy zasadowe $\\ce{Mg(OH)2}$ i $\\ce{Fe(OH)3}$ w zasadzie nie reagują), rozróżnienie $\\ce{Fe^2+}$ (jasnozielony roztwór, reaguje z $\\ce{MnO4-/H+}$) vs $\\ce{Fe^3+}$ (brunatny osad z $\\ce{OH-}$ i krwistoczerwony kompleks $\\ce{[Fe(SCN)]^2+}$), równowagę chromian(VI)/dichromian(VI) ($\\ce{2 CrO4^2- (żółty) + 2 H+ <=> Cr2O7^2- (pomarańczowy) + H2O}$) oraz zależne od pH barwy redukcji $\\ce{MnO4-}$ (bezbarwny $\\ce{Mn^2+}$ w kwasie, brunatny osad $\\ce{MnO2}$ w obojętnym, zielony $\\ce{MnO4^2-}$ w stężonej zasadzie). W zadaniach „Zaprojektuj i opisz” zawsze zapisuj obserwację zarówno w probówce z reakcją pozytywną, jak i w probówce kontrolnej!",
        ],
        keyTakeaways: [
          "W schematach syntez najpierw policz atomy węgla: przyrost o +1 C daje szlak $\\ce{R-X -> R-CN -> R-COOH}$, a ubytek −1 C daje dekarboksylacja $\\ce{R-COONa + NaOH}$.",
          "Tylko kwasy karboksylowe pienią się z $\\ce{NaHCO3}$; fenol i alkohole nie uwalniają $\\ce{CO2}$ z wodorowęglanu.",
          "Świeży $\\ce{Cu(OH)2}$ na zimno: szafir = poliol/cukier, fiolet = ≥ 2 wiązania peptydowe; po ogrzaniu: ceglasty $\\ce{Cu2O}$ = aldehyd, $\\ce{HCOOH}$ lub cukier redukujący.",
          "W każdym opisie doświadczenia CKE podaj obserwację dla OBU probówek (pozytywnej i kontrolnej bez zmian) oraz dokładne warunki (np. ogrzewanie, bez katalizatora).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W zadaniu na odróżnienie propanalu od propanonu napisanie wyłącznie: „W probówce z propanalem wytrąca się ceglastoczerwony osad Cu₂O”.",
            correctAnswer:
              "Należy opisać obie probówki: „W probówce z propanalem niebieski osad Cu(OH)₂ zanika i pojawia się ceglastoczerwony osad Cu₂O, natomiast w probówce z propanonem nie obserwuje się ceglastoczerwonego osadu (zawartość pozostaje niebieska / tworzy czarny CuO po silnym ogrzaniu)”.",
            examinerReason:
              "Zgodnie z zasadami oceniania CKE brak opisania wyniku w probówce kontrolnej skutkuje utratą punktu za obserwacje.",
          },
          {
            wrongAnswer:
              "Hydroliza halogenoalkanu (np. CH₃CH₂Cl) z KOH w roztworze etanolowym na gorąco daje alkohol (etanol).",
            correctAnswer:
              "Z KOH w roztworze WODNYM zachodzi substytucja do alkoholu, natomiast KOH w roztworze ALKOHOLOWYM (etanolowym) na gorąco wywołuje eliminację HCl z utworzeniem alkenu (etenu).",
            examinerReason:
              "Pominięcie roli rozpuszczalnika (woda vs alkohol) przy strzałce z KOH/NaOH w ciągach przemian organicznych.",
          },
        ],
        interactiveDrills: [
          {
            id: "chem-m10-l4-tf",
            type: "tf",
            statement:
              "Ogrzewanie 2-chlorobutanu z alkoholowym roztworem KOH prowadzi głównie do powstania butan-2-olu w wyniku reakcji substytucji nukleofilowej.",
            isTrue: false,
            explanation:
              "Fałsz — alkoholowy (etanolowy) roztwór KOH na gorąco powoduje reakcję eliminacji (dehydrohalogenowania) z utworzeniem głównie but-2-enu (reguła Zajcewa); alkohol powstaje przy użyciu wodnego roztworu KOH/NaOH.",
          },
          {
            id: "chem-m10-l4-mcq",
            type: "mcq",
            question:
              "W czterech probówkach znajdują się wodne roztwory lub ciekłe próbki: glicerolu, kwasu octowego, fenolu oraz etanalu. Który pojedynczy odczynnik pozwala w jednym doświadczeniu (z ewentualnym ogrzaniem wybranych próbek) lub bezpośrednio po jego użyciu zidentyfikować w pierwszej kolejności kwas octowy vs pozostałe?",
            options: [
              "Wodorowęglan sodu NaHCO₃(aq) — burzliwe wydzielanie CO₂ zachodzi wyłącznie z kwasem octowym",
              "Chlorek żelaza(III) FeCl₃ — fioletowy roztwór powstaje wyłącznie z kwasem octowym",
              "Woda bromowa Br₂(aq) — biały osad powstaje wyłącznie z kwasem octowym",
              "Metaliczny sód Na — wodór wydziela się wyłącznie z kwasem octowym",
            ],
            correctIndex: 0,
            explanation:
              "Z podanej czwórki tylko kwas octowy jest mocniejszy od H₂CO₃ i wypiera CO₂ z NaHCO₃ (fenol, glicerol i etanal nie pienią się z NaHCO₃). FeCl₃ wykryje fenol, Br₂(aq) strąci osad z fenolem i odbarwi się z etanalem, a sód reaguje z trzema pierwszymi.",
          },
          {
            id: "chem-m10-l4-open",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj i zapisz",
            pointsLabel: "0–3 pkt",
            prompt:
              "Masz dwie nieoznakowane probówki z wodnymi roztworami soli: AlCl₃ oraz MgCl₂. Zaprojektuj jednoetapowe doświadczenie z użyciem jednego odczynnika dodawanego kroplami aż do nadmiaru, które pozwoli je odróżnić. Podaj odczynnik, obserwacje w obu probówkach oraz zapisz równania reakcji zachodzące w probówce z AlCl₃ (formy jonowe skrócone).",
            modelAnswer:
              "Odczynnik: wodny roztwór NaOH (dodawany kroplami do nadmiaru). Obserwacje: w obu probówkach początkowo wytrącają się białe, galaretowate osady; po dodaniu nadmiaru NaOH biały osad w probówce z AlCl₃ całkowicie się roztwarza (klarowny roztwór), natomiast w probówce z MgCl₂ biały osad pozostaje nieroztworzony. Równania dla AlCl₃: Al³⁺ + 3 OH⁻ → Al(OH)₃↓ oraz Al(OH)₃ + OH⁻ → [Al(OH)₄]⁻.",
            rubricChecklist: [
              "wskazano roztwór NaOH (lub KOH) dodawany aż do nadmiaru",
              "opisano wytrącenie białych osadów w obu probówkach i roztworzenie osadu w nadmiarze zasady tylko dla AlCl₃",
              "zapisano oba poprawne równania jonowe skrócone: strącenia Al(OH)₃ i utworzenia kompleksu [Al(OH)₄]⁻",
            ],
          },
        ],
        audioSummaryScript:
          "W wieloetapowych schematach maturalnych patrz najpierw na liczbę atomów węgla oraz rozpuszczalnik nad strzałką. Wodorotlenek potasu w wodzie zamienia halogenek w alkohol, ale w etanolu na gorąco daje alken. Gdy przybywa jeden węgiel, szukaj cyjanku potasu i hydrolizy do kwasu. W doświadczeniach odróżniających pamiętaj o czterech pewniakach: wodorowęglan sodu pieni się tylko z kwasami karboksylowymi, chlorek żelaza trzy barwi na fioletowo fenole, wodorotlenek miedzi dwa na zimno daje szafir z poliolami i fiolet z białkami, a na gorąco ceglasty osad z aldehydami. Zawsze opisuj obserwację w obu probówkach, także tam, gdzie nic się nie zmienia.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Chemia — Maj 2024 (Formuła 2023)",
            href: "/matura/chemia?arkusz=chemia-2024-maj-f2023",
            taskHint:
              "Wieloetapowy szlak syntez organicznych oraz projektowanie doświadczeń",
          },
          {
            label: "Arkusz CKE Chemia — Maj 2022 (Formuła 2015)",
            href: "/matura/chemia?arkusz=chemia-2022-maj-f2015",
            taskHint: "Ciągi przemian aromatycznych i identyfikacja osadów amfoterycznych",
          },
        ],
      }),
    ],
  },
];
