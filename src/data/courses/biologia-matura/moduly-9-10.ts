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
        estimatedMinutes: 20,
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
          "Dwuetapowa energetyka chemosyntezy u bakterii nitryfikacyjnych, siarkowych, żelazowych i wodorowych, trzyorganellowy szlak glikolanowy fotorespiracji (RuBisCO) oraz anatomiczne i czasowe przystosowania roślin C4 (Kranz) i CAM.",
        coreExplanation: [
          "<strong>Chemosynteza</strong> jest procesem autotroficznym zachodzącym wyłącznie u wybranych prokariontów (bakterii i archeonów) bez udziału światła i barwników fotosyntetycznych. W <strong>I etapie (energetycznym)</strong> chemoautotrof utlenia zredukowany substrat nieorganiczny jako <strong>donora elektronów</strong>, a uwolnioną energię wykorzystuje w łańcuchu oddechowym do wytworzenia <strong>ATP</strong> oraz siły redukcyjnej <strong>NADH</strong> (często przez odwrotny transport elektronów): bakterie nitryfikacyjne I fazy (<em>Nitrosomonas</em>) utleniają amoniak ($2\\,\\text{NH}_3 + 3\\,\\text{O}_2 \\rightarrow 2\\,\\text{HNO}_2 + 2\\,\\text{H}_2\\text{O}$), bakterie II fazy (<em>Nitrobacter</em>) utleniają azotyny ($2\\,\\text{HNO}_2 + \\text{O}_2 \\rightarrow 2\\,\\text{HNO}_3$), bakterie siarkowe (np. <em>Beggiatoa</em>, <em>Thiobacillus</em>) utleniają $\\text{H}_2\\text{S} \\rightarrow \\text{S}^0 \\rightarrow \\text{SO}_4^{2-}$, bakterie wodorowe $\\text{H}_2 \\rightarrow \\text{H}_2\\text{O}$, a żelazowe $\\text{Fe}^{2+} \\rightarrow \\text{Fe}^{3+}$. W <strong>II etapie (anabolicznym)</strong> powstałe ATP i NADH napędzają redukcję <strong>CO₂</strong> — będącego wyłącznym źródłem węgla — do związków organicznych w <strong>cyklu Calvina</strong> (u niektórych archeonów działają alternatywne szlaki wiązania CO₂).",
          "U roślin o klasycznym typie fotosyntezy <strong>C3</strong> (np. pszenica, fasola, dąb) pierwszym produktem karboksylacji katalizowanej przez <strong>RuBisCO</strong> w stromie chloroplastu jest 3-węglowy kwas 3-fosfoglicerynowy (3-PGA). Ponieważ RuBisCO ma podwójną aktywność (karboksylazy i oksygenazy), w warunkach <strong>suszy, wysokiej temperatury i zamkniętych aparatów szparkowych</strong> spada stężenie CO₂, rośnie stężenie O₂, a powinowactwo enzymu do CO₂ maleje. RuBisCO przyłącza wtedy O₂ do rybulozo-1,5-bisfosforanu (RuBP), rozszczepiając go na jedną cząsteczkę 3-PGA i jedną cząsteczkę toksycznego <strong>2-fosfoglikolanu</strong>, co uruchamia energetycznie kosztowną <strong>fotorespirację (szlak glikolanowy)</strong>.",
          "<strong>Szlak fotorespiracji</strong> przebiega kolejno w <strong>trzech organellach komórkowych</strong>: w <strong>chloroplaście</strong> 2-fosfoglikolan ulega defosforylacji do glikolanu; w <strong>peroksysomie</strong> oksydaza glikolanowa utlenia glikolan do glioksalanu z wytworzeniem H₂O₂ (rozkładanego przez katalazę) i przekształca go w glicynę; w <strong>mitochondrium</strong> dwie cząsteczki glicyny tworzą jedną cząsteczkę seryny z jednoczesnym uwolnieniem <strong>CO₂ i NH₃</strong>. Seria reakcji powrotnych do RuBP w chloroplaście zużywa dodatkowo ATP oraz siłę redukcyjną, przez co fotorespiracja prowadzi do utraty ok. 25–40 % uprzednio zasymilowanego węgla bez produkcji ATP czy cukrów, gwałtownie obniżając plonowanie roślin C3 w upale.",
          "Rośliny <strong>C4</strong> (np. kukurydza, trzcina cukrowa, sorgo) oraz <strong>CAM</strong> (sukulenty, np. ananas, opuncja, grubosz) ograniczają fotorespirację dzięki wstępnemu wiązaniu CO₂ (w formie HCO₃⁻) przez <strong>karboksylazę fosfoenolopirogronianową (karboksylazę PEP)</strong>, która nie wykazuje powinowactwa do O₂ i działa sprawnie nawet przy bardzo niskim stężeniu CO₂. W szlaku <strong>C4</strong> występuje <strong>rozdział przestrzenny (anatomia wieńcowa typu Kranz)</strong>: w komórkach miękiszu asymilacyjnego powstaje 4-węglowy szczawiooctan redukowany do <strong>jabłczanu</strong>, który przez plazmodesmy trafia do grubościennych komórek <strong>pochwy okołowiązkowej</strong>, gdzie ulega dekarboksylacji, stężając CO₂ wokół RuBisCO w cyklu Calvina (pirogronian wraca do miękiszu i odtwarza PEP kosztem dodatkowych 2 ATP). W szlaku <strong>CAM</strong> występuje <strong>rozdział czasowy</strong> w tej samej komórce: <em>nocą</em> przy otwartych szparkach CO₂ wiązany jest do jabłczanu gromadzonego w <strong>wakuoli</strong> jako kwas jabłkowy, natomiast <em>za dnia</em> szparki zamykają się, a jabłczan uwalnia CO₂ dla cyklu Calvina zasilanego przez ATP i NADPH z fazy jasnej.",
          "Pod względem energetycznym szlak C3 zużywa teoretycznie <strong>$3\\text{ ATP}$ i $2\\text{ NADPH}$</strong> na redukcję 1 cząsteczki CO₂, podczas gdy pompowanie CO₂ u roślin C4 i CAM kosztuje łącznie <strong>$5\\text{ ATP}$ i $2\\text{ NADPH}$</strong> na 1 CO₂ (dodatkowe 2 wiązania wysokoenergetyczne na regenerację PEP z pirogronianu). W chłodnym i wilgotnym klimacie wygrywają rośliny C3 dzięki mniejszemu kosztowi energetycznemu, natomiast w klimacie gorącym i suchym C4 oraz CAM przewyższają C3 pod względem <strong>efektywności wykorzystania wody (WUE)</strong> — rośliny CAM tracą na każdy gram zasymilowanego CO₂ wielokrotnie mniej wody w transpiracji niż rośliny C3.",
        ],
        comparisonMatrix: {
          title: "Porównanie fotosyntezy C3, C4 i CAM oraz chemosyntezy (standard CKE)",
          headers: [
            "Cecha porównawcza",
            "Rośliny C3 (np. pszenica)",
            "Rośliny C4 (np. kukurydza)",
            "Rośliny CAM (np. ananas)",
          ],
          rows: [
            [
              "Pierwszy enzym wiążący CO₂",
              "RuBisCO (posiada aktywność oksygenazową)",
              "Karboksylaza PEP (brak aktywności wobec O₂), potem RuBisCO",
              "Karboksylaza PEP nocą, RuBisCO za dnia",
            ],
            [
              "Pierwszy stabilny produkt karboksylacji",
              "Kwas 3-fosfoglicerynowy (3-PGA, 3C)",
              "Szczawiooctan → jabłczan (4C)",
              "Szczawiooctan → jabłczan magazynowany w wakuoli (4C)",
            ],
            [
              "Typ rozdziału procesów i anatomia",
              "Brak rozdziału; zwykły miękisz palisadowy i gąbczasty",
              "Rozdział przestrzenny: anatomia wieńcowa (Kranz) — miękisz vs pochwa okołowiązkowa",
              "Rozdział czasowy w tej samej komórce miękiszu (noc vs dzień)",
            ],
            [
              "Koszt energetyczny na 1 mol CO₂",
              "3 ATP + 2 NADPH (najniższy koszt w chłodzie)",
              "5 ATP + 2 NADPH (+2 ATP na regenerację PEP)",
              "5 ATP + 2 NADPH (cykl Calvina tylko za dnia przy ATP/NADPH z fazy jasnej)",
            ],
            [
              "Nasilenie fotorespiracji w upale",
              "Wysokie (strata 25–40 % C przez szlak chloroplast–peroksysom–mitochondrium)",
              "Minimalne (pompa CO₂ wysyca RuBisCO)",
              "Bardzo niskie (wysokie wewnętrzne stężenie CO₂ za dnia)",
            ],
            [
              "Pora otwarcia szparek i oszczędność wody",
              "Za dnia; najniższa efektywność wykorzystania wody",
              "Za dnia (częściowo przymknięte w suszy); wysoka oszczędność wody",
              "Wyłącznie nocą; najwyższa oszczędność wody (sukulenty)",
            ],
          ],
          caption:
            "Uwaga: Chemoautotrofy (np. Nitrosomonas, Nitrobacter, bakterie siarkowe) również używają cyklu Calvina, lecz ATP i NADH czerpią z utleniania substratów nieorganicznych (NH₃, NO₂⁻, H₂S, H₂, Fe²⁺), a nie ze światła.",
        },
        methodologyBox: {
          title:
            "Doświadczenie CKE: Wpływ temperatury i stężenia O₂ na intensywność fotorespiracji i fotosyntezy netto u pszenicy (C3) i kukurydzy (C4)",
          scenario:
            "Badacze umieścili liście pszenicy (C3) oraz kukurydzy (C4) w szczelnych komorach asymilacyjnych o stałym natężeniu światła i wilgotności, regulując stężenie tlenu (21 % O₂ jak w powietrzu atmosferycznym vs 2 % O₂) w temperaturze 35 °C, a następnie zmierzyli szybkość pochłaniania CO₂ netto.",
          researchProblem:
            "Czy obniżenie stężenia tlenu w otoczeniu w wysokiej temperaturze (35 °C) silniej zwiększa intensywność fotosyntezy netto u roślin C3 (pszenicy) niż u roślin C4 (kukurydzy)?",
          hypothesis:
            "Obniżenie stężenia O₂ z 21 % do 2 % w temperaturze 35 °C wyraźnie zwiększy fotosyntezę netto u pszenicy (C3) wskutek zahamowania fotorespiracji, natomiast u kukurydzy (C4) nie wywoła istotnego wzrostu asymilacji CO₂.",
          independentVariable:
            "Stężenie O₂ w komorze (21 % vs 2 %) oraz typ fotosyntezy badanej rośliny (C3 vs C4).",
          dependentVariable:
            "Intensywność fotosyntezy netto mierzona jako szybkość pobierania CO₂ (µmol CO₂ · m⁻² · s⁻¹).",
          controlSetup:
            "Rośliny badane w fizjologicznym stężeniu tlenu atmosferycznego (21 % O₂) w tej samej temperaturze 35 °C, identycznym oświetleniu i stężeniu CO₂ (400 ppm).",
          expectedConclusion:
            "Przy 2 % O₂ fotosynteza netto pszenicy gwałtownie rośnie (brak substratu dla oksygenazowej aktywności RuBisCO eliminuje straty węgla w fotorespiracji), podczas gdy u kukurydzy wynik pozostaje niemal stały dzięki aktywnemu stężaniu CO₂ w pochwach okołowiązkowych przez karboksylazę PEP.",
        },
        keyTakeaways: [
          "W chemosyntezie substrat nieorganiczny (NH₃, NO₂⁻, H₂S, H₂, Fe²⁺) jest dawcą elektronów i źródłem energii do syntezy ATP/NADH, a nie źródłem atomów węgla — węgiel pochodzi z CO₂ wiązanego w cyklu Calvina.",
          "Fotorespiracja przebiega kolejno w trzech organellach (chloroplast → peroksysom → mitochondrium): zużywa O₂ i ATP oraz uwalnia wcześniej związany węgiel jako CO₂, nie dając cukrów.",
          "Karboksylaza PEP u roślin C4 i CAM nie reaguje z tlenem: u C4 fazy są rozdzielone przestrzennie (anatomia Kranz: miękisz vs pochwa okołowiązkowa), a u CAM czasowo (noc vs dzień, magazyn jabłczanu w wakuoli).",
          "Szlak C4/CAM kosztuje $5\\text{ ATP}$ na 1 CO₂ (wobec $3\\text{ ATP}$ w C3), dlatego w chłodzie wydajniejsze są rośliny C3, a w upale i suszy przewagę zyskują C4 i CAM.",
          "W teście CKE zwracaj uwagę na pojęcie fotosyntezy netto (pobieranie CO₂ minus straty na oddychanie komórkowe i fotorespirację) w odpowiedzi na zmianę stosunku CO₂/O₂.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Bakterie nitryfikacyjne przeprowadzają chemosyntezę w warunkach beztlenowych, redukując azotany do azotu atmosferycznego.",
            correctAnswer:
              "Bakterie nitryfikacyjne to <strong>chemoautotrofy tlenowe</strong> utleniające kolejno NH₃/NH₄⁺ do NO₂⁻ (<em>Nitrosomonas</em>) i NO₃⁻ (<em>Nitrobacter</em>); redukcja NO₃⁻ do N₂ w warunkach beztlenowych to <strong>denitryfikacja</strong> przeprowadzana przez bakterie heterotroficzne.",
            examinerReason:
              "Częste mylenie chemosyntetyzujących nitryfikantów tlenowych z heterotroficznymi denitryfikantami beztlenowymi na schematach obiegu azotu.",
          },
          {
            wrongAnswer:
              "Rośliny typu CAM przeprowadzają cały cykl Calvina nocą, ponieważ wtedy mają otwarte aparaty szparkowe.",
            correctAnswer:
              "Nocą rośliny CAM jedynie wiążą CO₂ w postaci <strong>jabłczanu gromadzonego w wakuoli</strong>; właściwy <strong>cykl Calvina zachodzi za dnia</strong> przy zamkniętych szparkach, ponieważ wymaga ATP i NADPH dostarczanych na bieżąco przez zależną od światła fazę jasną.",
            examinerReason:
              "Pominięcie ścisłej zależności cyklu Calvina od produktów fazy jasnej (ATP i NADPH), które nie są magazynowane na zapas w dużych ilościach.",
          },
          {
            wrongAnswer:
              "Podczas chemosyntezy bakterie siarkowe włączają siarkę z H₂S bezpośrednio do glukozy jako zamiennik węgla lub źródło atomów do budowy cukrów.",
            correctAnswer:
              "Związek nieorganiczny (H₂S, NH₃, H₂, Fe²⁺) pełni w chemosyntezie wyłącznie rolę <strong>donora elektronów i źródła energii do fosforylacji ATP oraz redukcji NADH</strong>; atomy węgla do syntezy cukrów pochodzą wyłącznie z <strong>CO₂</strong>.",
            examinerReason:
              "Mylenie roli dawcy energii/elektronów z funkcją substratu węglowego w budowie cząsteczek organicznych.",
          },
          {
            wrongAnswer:
              "Fotorespiracja zachodzi wyłącznie w mitochondriach i pozwala roślinie produkować zapasowe ATP w czasie suszy.",
            correctAnswer:
              "Fotorespiracja wymaga współdziałania <strong>chloroplastu, peroksysomu i mitochondrium</strong>, a zamiast wytwarzać ATP, <strong>zużywa ATP i uwalnia CO₂</strong>, obniżając bilans energetyczny i węglowy roślin C3.",
            examinerReason:
              "Skojarzenie słowa „respiracja” z zyskiem energetycznym ATP zamiast ze stratą węgla i energii na szlaku glikolanowym.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m9-l1-tf-1",
            type: "tf",
            statement:
              "Zarówno w fotosyntezie roślin, jak i w chemosyntezie bakterii nitryfikacyjnych końcowym etapem prowadzącym do powstania trioz i glukozy jest redukcja CO₂ przy udziale ATP oraz siły redukcyjnej (NADPH lub NADH).",
            isTrue: true,
            explanation:
              "Prawda — oba procesy różnią się pierwotnym źródłem energii do wytworzenia ATP i zredukowanych dinukleotydów (światło vs utlenianie związków nieorganicznych), lecz sama redukcja węgla z CO₂ opiera się na cyklu Calvina.",
          },
          {
            id: "bio-m9-l1-tf-2",
            type: "tf",
            statement:
              "Koszt energetyczny zasymilowania jednej cząsteczki CO₂ w szlaku C4 jest niższy niż w szlaku C3, ponieważ rośliny C4 nie tracą energii na fotorespirację.",
            isTrue: false,
            explanation:
              "Fałsz — sam biochemiczny koszt cyklu w C4 wynosi 5 ATP na 1 CO₂ (wobec 3 ATP w C3) z powodu dodatkowego nakładu ATP na odtworzenie PEP z pirogronianu; zysk C4 ujawnia się dopiero w upale i suszy dzięki uniknięciu strat fotorespiracyjnych.",
          },
          {
            id: "bio-m9-l1-mcq-1",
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
              "Szlak C4 za pomocą karboksylazy PEP aktywnie pompuje i stęża CO₂ w komórkach pochwy okołowiązkowej (anatomia Kranz), dzięki czemu RuBisCO pracuje tam w środowisku bogatym w CO₂ i fotorespiracja jest znikoma.",
          },
          {
            id: "bio-m9-l1-open-1",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyjaśnij, dlaczego długotrwała susza w słoneczny, upalny dzień prowadzi u roślin typu C3 do gwałtownego nasilenia fotorespiracji i spadku przyrostu biomasy.",
            modelAnswer:
              "Susza powoduje <strong>zamknięcie aparatów szparkowych</strong> w celu ograniczenia transpiracji, co odcina dopływ CO₂ z atmosfery do wnętrza liścia i jednocześnie zatrzymuje O₂ powstający w fazie jasnej. Przy niskim stężeniu CO₂, wysokim stężeniu O₂ oraz wysokiej temperaturze enzym <strong>RuBisCO</strong> zamiast karboksylacji katalizuje przyłączanie O₂ do RuBP (aktywność oksygenazowa), uruchamiając <strong>fotorespirację</strong> — na szlaku chloroplast–peroksysom–mitochondrium dochodzi do utraty zasymilowanego węgla jako CO₂ i zużycia ATP bez syntezy cukrów.",
            rubricChecklist: [
              "wskazano zamknięcie aparatów szparkowych w odpowiedzi na suszę i spadek stosunku CO₂/O₂ wewnątrz liścia",
              "wskazano przyłączanie O₂ zamiast CO₂ do RuBP przez enzym RuBisCO (aktywność oksygenazowa)",
              "powiązano fotorespirację ze stratą węgla (wydzielaniem CO₂) i zużyciem ATP bez produkcji cukrów",
            ],
          },
          {
            id: "bio-m9-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Porównaj I i II etap chemosyntezy u bakterii nitryfikacyjnych z rodzaju Nitrosomonas i Nitrobacter pod względem wykorzystywanego substratu nieorganicznego oraz roli cyklu Calvina.",
            modelAnswer:
              "W I etapie chemosyntezy bakterie <em>Nitrosomonas</em> utleniają tlenowo <strong>amoniak (NH₃/NH₄⁺) do azotynów (NO₂⁻)</strong>, a bakterie <em>Nitrobacter</em> utleniają <strong>azotyny (NO₂⁻) do azotanów (NO₃⁻)</strong>, wykorzystując uwolnioną energię do syntezy <strong>ATP i NADH</strong>. W II etapie oba rodzaje bakterii wykorzystują wytworzone ATP i NADH do redukcji <strong>CO₂ do związków organicznych w cyklu Calvina</strong>.",
            rubricChecklist: [
              "poprawnie przypisano utlenianie NH₃ → NO₂⁻ bakteriom Nitrosomonas oraz NO₂⁻ → NO₃⁻ bakteriom Nitrobacter",
              "wskazano wytworzenie ATP i NADH w I etapie energetycznym",
              "wskazano wykorzystanie ATP i NADH do wiązania i redukcji CO₂ w cyklu Calvina w II etapie",
            ],
          },
          {
            id: "bio-m9-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Wskaż i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Roślinę pustynną typu CAM umieszczono w komorze oświetlanej w dzień, lecz całkowicie pozbawionej CO₂ w fazie ciemnej (nocą). Określ, czy w ciągu następnego dnia zajdzie w jej liściach intensywna synteza cukrów w cyklu Calvina, i uzasadnij odpowiedź.",
            modelAnswer:
              "Intensywna synteza cukrów <strong>nie zajdzie</strong>. Rośliny CAM zamykają aparaty szparkowe za dnia, więc jedynym źródłem CO₂ dla cyklu Calvina w fazie jasnej jest rozkład <strong>jabłczanu zgromadzonego w wakuoli podczas nocy</strong>. Brak CO₂ w nocy uniemożliwił jego wstępne związanie przez <strong>karboksylazę PEP</strong>, dlatego mimo obecności światła (ATP i NADPH) za dnia zabraknie substratu węglowego dla RuBisCO.",
            rubricChecklist: [
              "jednoznacznie stwierdzono, że synteza cukrów w cyklu Calvina nie zajdzie (będzie minimalna)",
              "wskazano brak nocnego wiązania CO₂ przez karboksylazę PEP i brak zapasu jabłczanu w wakuoli",
              "powiązano zamknięcie szparek za dnia u roślin CAM z uzależnieniem cyklu Calvina od wewnętrznego CO₂ z dekarboksylacji jabłczanu",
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
        estimatedMinutes: 20,
        examWeightLabel: "Pewniak CKE • 2–4 pkt (przekroje mikroskopowe)",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-37-ped-budowa-i-funkcje-lodygi",
        relatedChapter: {
          label: "Pęd — budowa i funkcje łodygi oraz korzenia (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-37-ped-budowa-i-funkcje-lodygi",
        },
        summary:
          "Rozpoznawanie przekrojów pierwotnych i wtórnych korzenia i łodygi (jedno- vs dwuliścienne), apoplast vs symplast, śródskórnia z pasemkami Caspary’ego i okolnica, typy wiązek przewodzących, praca kambium i felogenu (korkowica) oraz doświadczenia z obrączkowaniem pnia.",
        coreExplanation: [
          "W <strong>budowie pierwotnej korzenia</strong> od zewnątrz leży jednowarstwowa <strong>ryzoderma (epiblema)</strong> z włośnikami i bez kutykuli, przystosowana do pobierania wody i soli mineralnych, pod nią zaś szeroka <strong>kora pierwotna</strong> z miękiszem spichrzowym, zakończona od wewnątrz warstwą <strong>śródskórni (endodermy)</strong>. Woda i jony przemieszczają się przez korę pierwotną dwiema głównymi drogami: <strong>apoplastem</strong> (przez wolne przestrzenie w ścianach komórkowych i między komórkami) oraz <strong>symplastem</strong> (przez cytoplazmę połączoną plazmodesmami). Komórki śródskórni mają w ścianach poprzecznych i promienistych nieprzepuszczalne zgrubienia z suberyny i ligniny — <strong>pasemka Caspary’ego</strong>, które blokują apoplast i wymuszają przejście roztworu przez selektywnie przepuszczalną błonę komórkową endodermy, zapewniając kontrolę jonów trafiających do walca osiowego.",
          "Bezpośrednio pod śródskórnią leży pierścień żywych komórek merystematycznych — <strong>okolnica (perycykl)</strong>, która daje początek <strong>korzeniom bocznym</strong> (rozwój endogenny, z głębi organu, w przeciwieństwie do egzogennych liści i pędów bocznych) oraz częściowo uczestniczy w formowaniu miazgi podczas przyrostu wtórnego. Centrum walca osiowego korzenia zajmuje pojedyncza <strong>promienista wiązka przewodząca</strong>: u <strong>dwuliściennych</strong> pasma ksylemu tworzą zwykle 2–5 ramion układających się w centrum w kształt gwiazdy (bez rdzenia) z pasmami floemu pomiędzy nimi, natomiast u <strong>jednoliściennych</strong> ramion drewna jest więcej (wiązka poliarchiczna), a w samym środku często występuje miękiszowy rdzeń.",
          "W <strong>budowie pierwotnej łodygi</strong> powierzchnię okrywa <strong>epiderma</strong> z nieprzepuszczalną kutykulą i aparatami szparkowymi, a układ wiązek w walcu osiowym jednoznacznie odróżnia dwie klasy okrytonasiennych. U <strong>dwuliściennych</strong> (i nagonasiennych) wiązki przewodzące są <strong>kolateralne otwarte</strong> (łyko po stronie zewnętrznej, drewno po stronie wewnętrznej, rozdzielone pasmem merystematycznego <strong>kambium wiązkowego</strong>) i ułożone regularnie w <strong>jeden pierścień</strong> wokół wyraźnego miękiszowego rdzenia. U <strong>jednoliściennych</strong> (np. kukurydza, trzcina) wiązki są <strong>kolateralne zamknięte</strong> (brak kambium — brak przyrostu wtórnego na grubość) i są <strong>rozproszone</strong> w miękiszu zasadniczym na całym przekroju łodygi, bez wyraźnej granicy między korą pierwotną a rdzeniem.",
          "<strong>Przyrost wtórny na grubość</strong> u nagonasiennych i większości dwuliściennych napędzają dwa merystemy boczne (wtórne). Po połączeniu kambium wiązkowego i międzywiązkowego w pełny cylinder <strong>kambium (miazga twórcza)</strong> odkłada liczne warstwy <strong>drewna wtórnego (ksylemu)</strong> do wnętrza organu i znacznie cieńszą warstwę <strong>łyka wtórnego (floemu)</strong> na zewnątrz. W klimacie umiarkowanym sezonowa zmienność aktywności kambium tworzy <strong>słoje roczne</strong> w drewnie: wiosną powstaje jasne <strong>drewno wczesne</strong> o szerokich, cienkościennych naczyniach/cewkach (sprawne przewodzenie wody przy rozwoju liści), a latem ciemniejsze <strong>drewno późne</strong> o drobnych, grubościennych komórkach (głównie funkcja wzmacniająca). Drugi merystem, <strong>felogen (miazga korkotwórcza)</strong>, powstaje w obwodowej części organu i produkuje na zewnątrz martwe, skorkowaciałe komórki <strong>korka (fellemu)</strong> z <strong>przetchlinkami</strong> umożliwiającymi wymianę gazową, a do wewnątrz żywy miękisz — <strong>felodermę</strong>; zespół korek + felogen + feloderma tworzy <strong>korkowicę (perydermę)</strong> zastępującą pękającą epidermę.",
          "Klasycznym dowodem rozdzielności dróg transportu w łodydze drzewiastej są <strong>doświadczenia z obrączkowaniem pnia</strong>: wycięcie pierścienia kory wraz z perydermą, łykiem wtórnym i kambium aż do powierzchni drewna nie powoduje natychmiastowego zwiędnięcia korony, ponieważ woda z solami mineralnymi wciąż płynie w górę przez nieuszkodzone <strong>drewno (ksylem)</strong>. Przerwanie ciągłości <strong>łyka (floemu)</strong> blokuje jednak dopływ sacharozy z liści w dół — asymilaty gromadzą się nad obrączką (tworząc nabrzmienie kallusowe), podczas gdy korzenie po wyczerpaniu zapasów skrobi zamierają z głodu, co po kilku miesiącach prowadzi do obumarcia całego drzewa.",
        ],
        comparisonMatrix: {
          title:
            "Porównanie budowy pierwotnej korzenia, łodygi dwuliściennej i łodygi jednoliściennej",
          headers: [
            "Cecha anatomiczna",
            "Korzeń pierwotny (dwuliścienne)",
            "Łodyga pierwotna dwuliściennych",
            "Łodyga pierwotna jednoliściennych",
          ],
          rows: [
            [
              "Tkanka okrywająca",
              "Ryzoderma (epiblema) z włośnikami, brak kutykuli i szparek",
              "Epiderma z kutykulą i aparatami szparkowymi",
              "Epiderma z kutykulą i aparatami szparkowymi",
            ],
            [
              "Śródskórnia z pasemkami Caspary’ego",
              "Obecna na wewnętrznej granicy kory pierwotnej (kontrola apoplastu)",
              "Zwykle niewykształcona jako typowa bariera suberynowa",
              "Brak typowej endodermy (brak podziału na korę i walec)",
            ],
            [
              "Typ wiązek przewodzących",
              "Pojedyncza wiązka promienista (gwiaździsty ksylem, między ramionami floem)",
              "Wiązki kolateralne otwarte (z kambium między łykiem a drewnem)",
              "Wiązki kolateralne zamknięte (bez kambium)",
            ],
            [
              "Układ wiązek na przekroju",
              "Centralny walec osiowy (stele) bez rdzenia u dwuliściennych",
              "Wiązki ułożone regularnie w jeden pierścień wokół rdzenia",
              "Wiązki rozproszone w miękiszu zasadniczym na całym przekroju",
            ],
            [
              "Zdolność do przyrostu wtórnego",
              "Obecna (kambium powstaje z pasm pod floemem i okolnicy + felogen)",
              "Obecna (pełny pierścień kambium + felogen tworzący korkowicę)",
              "Brak typowego przyrostu wtórnego na grubość",
            ],
          ],
          caption:
            "Kierunki pracy merystemów bocznych: kambium → drewno do środka, łyko na zewnątrz; felogen → korek (fellem) na zewnątrz, feloderma do środka.",
        },
        methodologyBox: {
          title:
            "Doświadczenie CKE: Skutki obrączkowania pędu (usunięcia pierścienia kory z łykiem) dla transportu asymilatów i przeżycia rośliny",
          scenario:
            "Na młodym drzewku jabłoni (dwuliścienna) usunięto w połowie wysokości pnia pierścień tkanek zewnętrznych o szerokości 2 cm aż do warstwy drewna (usunięto korkowicę, łyko wtórne i kambium), pozostawiając nienaruszone drewno wtórne. Drugie identyczne drzewko pozostawiono bez zabiegu, po czym oba obserwowano przez 4 miesiące sezonu wegetacyjnego.",
          researchProblem:
            "W jaki sposób przerwanie ciągłości łyka w pniu drzewa wpływa na transport wody do liści oraz na zaopatrzenie korzeni w produkty fotosyntezy?",
          hypothesis:
            "Usunięcie pierścienia z łykiem nie zahamuje natychmiast transportu wody drewnem do liści, lecz odetnie odpływ asymilatów z liści do korzeni, powodując zgrubienie kory powyżej obrączki i stopniowe zamieranie korzeni.",
          independentVariable:
            "Przerwanie ciągłości tkanek obwodowych (korkowicy, łyka wtórnego i kambium) wokół obwodu pnia.",
          dependentVariable:
            "Turgor liści (pierwsze tygodnie), zawartość sacharozy/skrobi powyżej i poniżej pierścienia oraz przeżywalność systemu korzeniowego i całej rośliny.",
          controlSetup:
            "Identyczne pod względem gatunku, wieku i wielkości drzewko jabłoni bez obrączkowania, rosnące w identycznych warunkach glebowych, wodnych i świetlnych.",
          expectedConclusion:
            "Liście na pędzie obrączkowanym zachowują turgor przez wiele tygodni (woda płynie dalej nienaruszonym drewnem), natomiast nad pierścieniem gromadzi się sacharoza (nabrzmienie pnia), a korzenie pozbawione dopływu asymilatów z łyka obumierają, doprowadzając wtórnie do uschnięcia całego drzewa.",
        },
        keyTakeaways: [
          "Korzeń pierwotny ma pojedynczą wiązkę promienistą i śródskórnię z pasemkami Caspary’ego; łodyga ma wiązki kolateralne (otwarte w pierścieniu u dwuliściennych, zamknięte rozproszone u jednoliściennych).",
          "Pasemka Caspary’ego nie zatrzymują wody całkowicie — blokują jedynie drogę apoplastową i zmuszają wodę z jonami do przejścia przez selektywnie przepuszczalne błony śródskórni (symplast).",
          "Kambium odkłada drewno do ŚRODKA i łyko na ZEWNĄTRZ; felogen odkłada korek (fellem) na ZEWNĄTRZ i felodermę do ŚRODKA (korkowica = fellem + felogen + feloderma).",
          "Słoje roczne to warstwy drewna wtórnego: szerokie naczynia drewna wczesnego (wiosna) kontrastują z drobnymi, grubościennymi komórkami drewna późnego (lato) z poprzedniego roku.",
          "Obrączkowanie pnia przerywa łyko (odcina asymilaty dla korzeni), nie naruszając początkowo przewodzenia wody przez głębiej położone drewno.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W pniu starego drzewa warstwa łyka wtórnego jest grubsza od drewna wtórnego i to na podstawie słojów łyka liczy się wiek drzewa.",
            correctAnswer:
              "Kambium odkłada wielokrotnie więcej <strong>drewna wtórnego (do środka)</strong> niż łyka wtórnego (na zewnątrz); to <strong>drewno wtórne</strong> tworzy trzon pnia i słoje roczne (drewno wczesne i późne), podczas gdy stare łyko jest zgniatane i złuszczane.",
            examinerReason:
              "Odwrócenie kierunku podziałów kambium lub błędne przypisanie przyrostów rocznych łyku bądź korkowicy.",
          },
          {
            wrongAnswer:
              "Pasemka Caspary’ego w śródskórni korzenia całkowicie zatrzymują transport wody do walca osiowego podczas suszy.",
            correctAnswer:
              "Pasemka Caspary’ego zamykają wyłącznie <strong>drogę apoplastową</strong> (przez ściany komórkowe), wymuszając przejście wody i jonów przez <strong>błonę komórkową endodermy (drogę symplastową/transbłonową)</strong> i umożliwiając kontrolę składu roztworu.",
            examinerReason:
              "Uproszczenie prowadzące do utraty punktu: kluczowe jest rozróżnienie blokady apoplastu i wymuszenia kontroli błonowej.",
          },
          {
            wrongAnswer:
              "Korzenie boczne wyrastają z ryzodermy korzenia głównego na tej samej zasadzie co włośniki.",
            correctAnswer:
              "Włośniki są jedynie wypustkami pojedynczych komórek ryzodermy, natomiast <strong>korzenie boczne powstają endogennie z komórek okolnicy (perycyklu)</strong> leżącej w głębi walca osiowego pod śródskórnią.",
            examinerReason:
              "Mylenie jedno-komórkowych włośników skórki korzenia z wielokomórkowymi korzeniami bocznymi pochodzącymi z okolnicy.",
          },
          {
            wrongAnswer:
              "Korkowica (peryderma) składa się z samego martwego korka i całkowicie odcina żywe wnętrze łodygi od dostępu tlenu.",
            correctAnswer:
              "Korkowicę tworzą trzy warstwy (<strong>fellem/korek + felogen + feloderma</strong>), a ciągłość wymiany gazowej żywych tkanek pnia pod nieprzepuszczalnym korkiem zapewniają luźno ułożone komórki w <strong>przetchlinkach</strong>.",
            examinerReason:
              "Pominięcie definicji perydermy oraz roli przetchlinek w wentylacji pędów okrytych korkiem.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m9-l2-tf-1",
            type: "tf",
            statement:
              "Na przekroju poprzecznym łodygi rośliny jednoliściennej wiązki przewodzące mają budowę kolateralną zamkniętą (bez kambium) i są rozmieszczone nieregularnie na całym przekroju w miękiszu zasadniczym.",
            isTrue: true,
            explanation:
              "Prawda — brak kambium w wiązkach zamkniętych jest bezpośrednią przyczyną braku typowego przyrostu wtórnego na grubość u większości jednoliściennych.",
          },
          {
            id: "bio-m9-l2-tf-2",
            type: "tf",
            statement:
              "W pojedynczym słoju rocznym drewna wtórnego szerokolumenowe naczynia o cienkich ścianach powstają późnym latem i tworzą tzw. drewno późne.",
            isTrue: false,
            explanation:
              "Fałsz — szerokie, cienkościenne elementy przewodzące tworzą się wiosną (drewno wczesne) przy intensywnym zaopatrzeniu rozwijających się pąków w wodę; latem powstaje zbite, grubościenne drewno późne.",
          },
          {
            id: "bio-m9-l2-mcq-1",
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
            id: "bio-m9-l2-open-1",
            type: "open-rubric",
            operationalVerb: "Porównaj i wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Na podstawie analizy przekroju poprzecznego młodego korzenia rośliny dwuliściennej wyjaśnij rolę pasemek Caspary’ego w śródskórni oraz wskaż tkankę, z której powstają korzenie boczne.",
            modelAnswer:
              "<strong>Pasemka Caspary’ego</strong> to wysycone suberyną i ligniną nieprzepuszczalne pasma w ścianach komórek śródskórni, które <strong>blokują bierny przepływ wody i jonów drogą apoplastową</strong> i zmuszają roztwór do przejścia przez selektywnie przepuszczalne błony komórkowe (<strong>drogę symplastową</strong>) przed wejściem do walca osiowego. <strong>Korzenie boczne powstają endogennie z komórek okolnicy (perycyklu)</strong> leżącej bezpośrednio pod śródskórnią.",
            rubricChecklist: [
              "wskazano zablokowanie drogi apoplastowej (przez ściany komórkowe) przez pasemka Caspary’ego",
              "wskazano wymuszenie transportu przez błony komórkowe / symplast umożliwiające selekcję jonów",
              "poprawnie podano okolnicę (perycykl) jako tkankę dającą początek korzeniom bocznym",
            ],
          },
          {
            id: "bio-m9-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wykaż związek między budową anatomiczną wiązek przewodzących łodygi a brakiem przyrostu wtórnego na grubość u większości roślin jednoliściennych (np. u kukurydzy lub zbóż).",
            modelAnswer:
              "W łodygach jednoliściennych występują rozproszone <strong>wiązki kolateralne zamknięte</strong>, w których między łykiem a drewnem <strong>nie występuje kambium (miazga twórcza)</strong>. Ponieważ brak jest tkanki twórczej zdolnej do odkładania wtórnego drewna i łyka oraz nie zamyka się pełny pierścień miazgi, łodygi tych roślin nie przyrastają wtórnie na grubość.",
            rubricChecklist: [
              "nazwano wiązki przewodzące jednoliściennych jako kolateralne zamknięte",
              "wskazano brak kambium (merystemu wtórnego) między łykiem a drewnem",
              "powiązano brak kambium z brakiem przyrostu wtórnego na grubość",
            ],
          },
          {
            id: "bio-m9-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Na przekroju poprzecznym pnia drzewa liściastego z klimatu umiarkowanego widoczne są wyraźne naprzemienne pasma jasnego i ciemnego drewna. Wyjaśnij, z czego wynikają różnice w budowie komórek tych dwóch stref w obrębie jednego słoja rocznego.",
            modelAnswer:
              "Wiosną, gdy rozwijają się młode liście i transpiracja gwałtownie rośnie, kambium produkuje <strong>drewno wczesne</strong> złożone z <strong>szerokich, cienkościennych naczyń</strong> (jasne pasmo), maksymalizujących przewodzenie wody. Późnym latem aktywność wzrostowa słabnie, a kambium odkłada <strong>drewno późne</strong> zbudowane z <strong>drobnych, grubościennych komórek</strong> (ciemne pasmo), które zwiększają głównie wytrzymałość mechaniczną pnia przed zimą.",
            rubricChecklist: [
              "powiązano drewno wczesne (wiosenne) z szerokimi, cienkościennymi naczyniami i intensywnym transportem wody",
              "powiązano drewno późne (letnie) z drobnymi, grubościennymi komórkami o funkcji wzmacniającej",
              "wskazano sezonową zmianę aktywności kambium w klimacie umiarkowanym",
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
        estimatedMinutes: 19,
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
          "Reakcja fotoperiodyczna na krytyczną długość nieprzerwanej nocy (SDP, LDP, neutralne), przełącznik fitochromowy Pr/Pfr i zasada ostatniego błysku, białko florygen (FT), wernalizacja epigenetyczna oraz mechanika osmotyczna komórek szparkowych (H⁺-ATPaza, K⁺, jabłczan vs ABA/Ca²⁺).",
        coreExplanation: [
          "<strong>Fotoperiodyzm</strong> to zdolność roślin do pomiaru dobowego stosunku światła i ciemności, warunkująca przejście w fazę generatywną (kwitnienie). Czynnikiem bezpośrednio mierzonym przez roślinę nie jest długość dnia, lecz <strong>krytyczna długość nieprzerwanej nocy (ciemności)</strong>. <strong>Rośliny dnia krótkiego (SDP)</strong>, np. chryzantema, soja, poinsecja, zakwitają wyłącznie wtedy, gdy okres nieprzerwanej ciemności jest <em>dłuższy</em> od wartości krytycznej (przerwanie długiej nocy nawet krótkim błyskiem światła blokuje kwitnienie). <strong>Rośliny dnia długiego (LDP)</strong>, np. szpinak, rzodkiewnik, pszenica ozima, zakwitają, gdy nieprzerwana noc jest <em>krótsza</em> od krytycznej (stąd przerwanie długiej nocy błyskiem światła <strong>indukuje</strong> kwitnienie LDP). <strong>Rośliny neutralne fotoperiodycznie</strong> (np. pomidor, mniszek, kukurydza) zakwitają po osiągnięciu odpowiedniego stadium rozwojowego niezależnie od długości nocy.",
          "Fotoreceptorem rejestrującym długość nocy jest chromoproteinowy <strong>fitochrom</strong> występujący w dwóch fotoodwracalnych formach: <strong>Pr</strong> (nieaktywnej, o maksimum absorpcji w czerwieni $660\\text{ nm}$) oraz <strong>Pfr</strong> (biologicznie aktywnej, pochłaniającej daleką czerwień $730\\text{ nm}$). W świetle dziennym (bogatym w czerwień $660\\text{ nm}$) Pr ulega szybkiej konwersji w aktywne <strong>Pfr</strong>; w ciemności Pfr stopniowo powraca lub ulega degradacji do Pr, a naświetlenie daleką czerwienią ($730\\text{ nm}$) natychmiast przekształca Pfr z powrotem w Pr. Wysokie stężenie Pfr na końcu krótkiej nocy pobudza zakwitanie LDP (hamuje zaś SDP), dlatego w doświadczeniach z serią błysków przerywających ciemność obowiązuje <strong>zasada ostatniego błysku</strong>: sekwencja czerwień → daleka czerwień kończy się formą Pr (SDP zakwita, LDP nie), a sekwencja czerwień → daleka czerwień → czerwień formą Pfr (LDP zakwita, SDP nie).",
          "Bodziec fotoperiodyczny odbierają <strong>liście</strong>, gdzie w odpowiednich warunkach uruchamiana jest synteza białkowego hormonu kwitnienia — <strong>florygenu (białko FT)</strong>, transportowanego następnie z prądem asymilatów przez <strong>rurki sitowe łyka (floem)</strong> do merystemu wierzchołkowego pędu, gdzie przekształca on stożek wzrostu w zawiązek kwiatostanu. Dodatkowo wiele roślin dwuletnich i zbóż ozimych wymaga uprzedniej <strong>wernalizacji</strong> — wielotygodniowej ekspozycji na niską temperaturę ($0\\text{–}5\\,^\\circ\\text{C}$). Chłód znosi na drodze <strong>epigenetycznej</strong> (przez modyfikacje chromatyny i wyciszenie genu represora kwitnienia, np. <em>FLC</em>) blokadę rozwoju generatywnego, co uniemożliwia roślinie przedwczesne zakwitnięcie ciepłą jesienią przed zimowymi mrozami.",
          "<strong>Aparaty szparkowe</strong> regulują wymianę gazową i transpirację poprzez odwracalne zmiany <strong>turgoru</strong> dwóch komórek szparkowych o asymetrycznie zgrubiałych ścianach (ściana wewnętrzna od strony szpary grubsza i mniej rozciągliwa) oraz promienistym ułożeniu mikrofibryli celulozy. <strong>Otwieranie szparki</strong> (indukowane przez światło niebieskie i niskie stężenie CO₂ w przestworzach międzykomórkowych): aktywna pompa protonowa <strong>$\\text{H}^+$-ATPaza</strong> wypompowuje protony na zewnątrz błony komórkowej, powodując jej <strong>hiperpolaryzację</strong> → otwierają się kanały dla napływu <strong>$\\text{K}^+$</strong> (równoważonego napływem $\\text{Cl}^-$ i syntezą anionów $\\text{malate}^{2-}$ ze skrobi) → gwałtownie maleje potencjał osmotyczny i potencjał wody ($\\Psi_w$) wnętrza komórek → woda napływa biernie osmotycznie z sąsiednich komórek epidermy → wzrost turgoru wygina cieńsze ściany zewnętrzne i rozwiera szparkę.",
          "<strong>Zamykanie szparki w stresie suszy</strong> sterowane jest przez fitohormon <strong>kwas abscysynowy (ABA)</strong> syntetyzowany w odwodnionych korzeniach i liściach. Związanie ABA z receptorem w komórce szparkowej podnosi cytozolowe stężenie jonów <strong>$\\text{Ca}^{2+}$</strong>, co prowadzi do zahamowania $\\text{H}^+$-ATPazy i otwarcia kanałów anionowych oraz kanałów wypływu <strong>$\\text{K}^+$</strong> na zewnątrz komórki. Utrata jonów osmotycznie czynnych podnosi potencjał wody ($\\Psi_w$) w komórce szparkowej powyżej wartości w otaczającej epidermie, woda wypływa osmotycznie na zewnątrz, turgor spada, a elastyczna ściana przy szparze prostuje się, zamykając aparat szparkowy i chroniąc roślinę przed nadmierną transpiracją.",
        ],
        comparisonMatrix: {
          title:
            "Porównanie regulacji fotoperiodycznej (SDP vs LDP) oraz mechaniki komórek szparkowych",
          headers: [
            "Układ / Proces",
            "Czynnik wyzwalający",
            "Mechanizm molekularny / jonowy",
            "Efekt fizjologiczny",
          ],
          rows: [
            [
              "Roślina dnia krótkiego (SDP)",
              "Nieprzerwana noc dłuższa od krytycznej (lub ostatni błysk 730 nm)",
              "Spadek aktywnego fitochromu Pfr do formy Pr → ekspresja florygenu (FT)",
              "Transport FT w łyku do stożka wzrostu i indukcja kwitnienia",
            ],
            [
              "Roślina dnia długiego (LDP)",
              "Nieprzerwana noc krótsza od krytycznej (lub ostatni błysk 660 nm)",
              "Wysokie stężenie aktywnego Pfr → indukcja syntezy białka FT w liściach",
              "Zakwitanie wiosną / wczesnym latem (np. szpinak, zboża jare)",
            ],
            [
              "Wernalizacja (jaryzacja)",
              "Długotrwały chłód (0–5 °C) przed indukcją fotoperiodyczną",
              "Epigenetyczne wyciszenie genu represora kwitnienia (remodeling chromatyny)",
              "Nabycie kompetencji do kwitnienia dopiero po zimie",
            ],
            [
              "Otwieranie aparatu szparkowego",
              "Światło niebieskie, niskie stężenie CO₂ w liściu, dobry bilans wodny",
              "H⁺-ATPaza hiperpolaryzuje błonę → napływ K⁺, Cl⁻ i synteza jabłczanu²⁻ → spadek Ψw",
              "Bierny osmotyczny napływ H₂O, wzrost turgoru i rozwarcie szparki",
            ],
            [
              "Zamykanie szparki w suszy",
              "Deficyt wody i wzrost stężenia hormonu stresu — ABA",
              "Wzrost Ca²⁺ w cytozolu → wypływ Cl⁻ i K⁺ z komórki → wzrost Ψw",
              "Osmotyczny odpływ H₂O, spadek turgoru i zamknięcie szparki",
            ],
          ],
          caption:
            "Zasada ostatniego błysku dla fitochromu: 660 nm (R) → Pfr (aktywne); 730 nm (FR) → Pr (nieaktywne).",
        },
        methodologyBox: {
          title:
            "Doświadczenie CKE: Fotoodwracalność fitochromu w przerywaniu długiej nocy u rośliny dnia krótkiego (chryzantemy) i dnia długiego (szpinaku)",
          scenario:
            "Ustawiono cztery identyczne grupy chryzantem (SDP) i szpinaku (LDP) w cyklu 8 h światła / 16 h ciemności. Grupa I miała nieprzerwaną noc 16 h; grupie II przerwano noc w połowie 5-minutowym błyskiem czerwieni R (660 nm); grupie III podano R, a natychmiast po nim 5 min dalekiej czerwieni FR (730 nm); grupie IV podano sekwencję R → FR → R.",
          researchProblem:
            "Czy o efekcie przerwania długiej nocy na kwitnienie roślin SDP i LDP decyduje łączna ilość światła, czy rodzaj ostatniego błysku przełączającego formę fitochromu?",
          hypothesis:
            "O reakcji fotoperiodycznej decyduje wyłącznie ostatni błysk światła w nocy: zakończenie sekwencji daleką czerwienią (FR) pozwoli na zakwitnięcie chryzantem (SDP), natomiast zakończenie czerwienią (R) zainicjuje kwitnienie szpinaku (LDP).",
          independentVariable:
            "Sekwencja błysków światła (brak błysku vs R vs R→FR vs R→FR→R) przerywająca 16-godzinną noc.",
          dependentVariable:
            "Odsetek osobników wytwarzających pąki kwiatowe u obu gatunków po 3 tygodniach hodowli.",
          controlSetup:
            "Grupa I przebywająca w nieprzerwanej 16-godzinnej ciemności (bez żadnego błysku przerywającego noc) w tej samej temperaturze i wilgotności.",
          expectedConclusion:
            "W grupie I i III (ostatni błysk FR → Pr) zakwita chryzantema (SDP), a szpinak (LDP) pozostaje wegetatywny; w grupie II i IV (ostatni błysk R → Pfr) zakwita szpinak (LDP), a kwitnienie chryzantemy zostaje zablokowane, co dowodzi fotoodwracalności fitochromu.",
        },
        keyTakeaways: [
          "O zakwitaniu decyduje długość NIEPRZERWANEJ NOCY oraz forma fitochromu po ostatnim błysku światła (660 nm → aktywne Pfr; 730 nm → nieaktywne Pr).",
          "Przerwanie długiej nocy błyskiem czerwieni (660 nm) blokuje SDP i pobudza LDP; natychmiastowy błysk dalekiej czerwieni (730 nm) odwraca ten efekt.",
          "Sygnał fotoperiodyczny odbierają liście, produkując białko florygen (FT) przemieszczające się łykiem (floemem) do stożka wzrostu pędu.",
          "Wernalizacja (chłód 0–5 °C) znosi epigenetyczną blokadę kwitnienia u roślin dwuletnich i zbóż ozimych, chroniąc je przed zakwitnięciem jesienią.",
          "Otwieranie szparek: H⁺-ATPaza hiperpolaryzuje błonę → napływ K⁺/Cl⁻/jabłczanu → spadek Ψw → osmotyczny napływ H₂O; w suszy ABA przez Ca²⁺ uruchamia wypływ K⁺ i zamyka szparę.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Roślina dnia krótkiego nie zakwitnie, jeśli po krótkim błysku światła czerwonego w środku długiej nocy otrzyma natychmiast błysk dalekiej czerwieni.",
            correctAnswer:
              "O reakcji decyduje <strong>ostatni impuls świetlny</strong>: czerwień tworzy aktywne Pfr (hamujące SDP), ale natychmiastowy błysk dalekiej czerwieni (730 nm) przekształca Pfr z powrotem w <strong>nieaktywne Pr</strong>, dzięki czemu roślina dnia krótkiego zakwitnie tak jak w nieprzerwanej nocy.",
            examinerReason:
              "Najczęstsza pułapka maturalna na klasycznych schematach z sekwencją błysków R / FR / R / FR przerywających ciemność.",
          },
          {
            wrongAnswer:
              "Podczas otwierania aparatu szparkowego komórki szparkowe aktywnie pompują do środka wodę za pomocą akwaporyn z udziałem ATP.",
            correctAnswer:
              "Woda zawsze wnika do komórek szparkowych <strong>biernie na drodze osmozy</strong> (przez dwuwarstwę i akwaporyny) zgodnie z gradientem potencjału wody; <strong>ATP zużywa wyłącznie pompa protonowa H⁺-ATPaza</strong> generująca gradient do napływu jonów K⁺.",
            examinerReason:
              "Przypisywanie transportu aktywnego wodzie zamiast pompowaniu H⁺ i napływowi jonów K⁺ obniżających potencjał osmotyczny.",
          },
          {
            wrongAnswer:
              "Wernalizacja polega na tym, że mróz bezpośrednio rozrywa łuskę pąków kwiatowych i wywołuje zakwitnięcie natychmiast w zimie.",
            correctAnswer:
              "Wernalizacja (0–5 °C) nie wywołuje kwitnienia w zimie, lecz stanowi <strong>warunek wstępny (epigenetyczne odblokowanie kompetencji do kwitnienia)</strong>, dzięki czemu roślina zakwita dopiero po nadejściu właściwego fotoperiodu wiosną.",
            examinerReason:
              "Mylenie funkcji wernalizacji (przygotowanie do odpowiedzi na fotoperiod) z samym bodźcem świetlnym.",
          },
          {
            wrongAnswer:
              "Bodziec fotoperiodyczny jest odbierany bezpośrednio przez bezlistny stożek wzrostu pędu, gdzie fitochrom zmienia się w florygen.",
            correctAnswer:
              "Fotoperiod rejestruje fitochrom w <strong>liściach</strong>, które po indukcji syntetyzują <strong>florygen (białko FT)</strong> transportowany następnie przez <strong>łyko (floem)</strong> do merystemu wierzchołkowego pędu.",
            examinerReason:
              "Pominięcie miejsca odbioru bodźca (liście) oraz drogi transportu sygnału (floem) sprawdzanych w zadaniach ze szczepieniem liści.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m9-l3-tf-1",
            type: "tf",
            statement:
              "Zastosowanie błysku światła czerwonego (660 nm), a tuż po nim błysku dalekiej czerwieni (730 nm) w środku długiej nocy spowoduje zakwitnięcie rośliny dnia krótkiego (SDP), lecz nie wywoła zakwitnięcia rośliny dnia długiego (LDP).",
            isTrue: true,
            explanation:
              "Prawda — ostatni błysk dalekiej czerwieni przywraca fitochrom do formy Pr (jak w zwykłej długiej nocy), co umożliwia kwitnienie SDP i blokuje kwitnienie LDP.",
          },
          {
            id: "bio-m9-l3-tf-2",
            type: "tf",
            statement:
              "Zaszczepienie jednego liścia rośliny SDP poddanego wcześniej działaniu długich nocy na pęd rośliny tego samego gatunku trzymanej w warunkach krótkich nocy może wywołać zakwitnięcie rośliny biorcy dzięki transportowi florygenu w drewnie.",
            isTrue: false,
            explanation:
              "Fałsz — białko florygen (FT) przemieszcza się z indukowanego liścia do pąków szczytowych przez rurki sitowe łyka (floem), a nie przez martwe naczynia drewna.",
          },
          {
            id: "bio-m9-l3-mcq-1",
            type: "mcq",
            question:
              "W doświadczeniu na liście rośliny lądowej podano kwas abscysynowy (ABA) w warunkach pełnego oświetlenia. Która sekwencja zdarzeń opisuje właściwą reakcję komórek szparkowych?",
            options: [
              "Wzrost Ca²⁺ w cytozolu → wypływ jonów Cl⁻ i K⁺ z komórek szparkowych → wzrost potencjału wody w ich wnętrzu → osmotyczny odpływ wody → spadek turgoru i zamknięcie szparki.",
              "Napływ jonów K⁺ do komórek szparkowych → spadek potencjału wody → napływ wody i pełne rozwarcie szparki.",
              "Aktywacja H⁺-ATPazy i synteza giberelin → rozciągnięcie ściany przy szparze i jej otwarcie.",
              "Depolimeryzacja mikrofibryli celulozy w ścianie zewnętrznej → trwałe otwarcie aparatu szparkowego.",
            ],
            correctIndex: 0,
            explanation:
              "ABA jest hormonem stresu wodnego: poprzez Ca²⁺ indukuje wypływ Cl⁻ i K⁺ z komórek szparkowych, co podnosi ich potencjał wody, powoduje osmotyczny wypływ wody, spadek turgoru i zamknięcie szpary.",
          },
          {
            id: "bio-m9-l3-open-1",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij, jakie znaczenie adaptacyjne dla roślin dwuletnich i zbóż ozimych strefy umiarkowanej ma zjawisko wernalizacji.",
            modelAnswer:
              "Konieczność przejścia długiego okresu niskich temperatur (<strong>chłodu zimowego 0–5 °C</strong>) w celu zniesienia <strong>epigenetycznej blokady kwitnienia</strong> zapobiega zakwitnięciu rośliny w cieplejszych dniach jesieni, kiedy kwiaty i zawiązywane nasiona zostałyby zniszczone przez nadchodzące mrozy, i synchronizuje kwitnienie z wiosną.",
            rubricChecklist: [
              "wskazano konieczność działania niskich temperatur (okresu chłodu/zimy) przed indukcją kwitnienia",
              "wskazano ochronę przed przedwczesnym zakwitnięciem jesienią i przemarznięciem kwiatów/nasion",
              "powiązano mechanizm z przeżyciem i rozrodem w sprzyjających warunkach wiosennych",
            ],
          },
          {
            id: "bio-m9-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Opisz i wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyjaśnij mechanizm otwierania aparatu szparkowego po zadziałaniu światła niebieskiego rano, uwzględniając pracę pompy protonowej, ruch jonów oraz rolę budowy ściany komórkowej komórek szparkowych.",
            modelAnswer:
              "Światło niebieskie aktywuje w błonie komórek szparkowych pompę <strong>H⁺-ATPazę</strong>, która wypompowuje H⁺ i <strong>hiperpolaryzuje błonę</strong>, napędzając napływ jonów <strong>K⁺</strong> (wraz z Cl⁻ i syntezą jabłczanu²⁻). Obniża to <strong>potencjał wody (Ψw)</strong> we wnętrzu komórek, więc woda napływa do nich biernie osmotycznie, zwiększając <strong>turgor</strong>. Ponieważ ściana komórkowa od strony szpary jest grubsza, a mikrofibryle celulozy ułożone są promieniście, cienkie ściany zewnętrzne rozciągają się i odginają na zewnątrz, otwierając szparkę.",
            rubricChecklist: [
              "wskazano aktywację H⁺-ATPazy i napływ jonów K⁺ do komórek szparkowych",
              "wskazano spadek potencjału wody, bierny napływ wody osmozą i wzrost turgoru",
              "powiązano nierównomierne zgrubienie ścian (lub promieniste ułożenie mikrofibryli) z rozwarciem szpary",
            ],
          },
          {
            id: "bio-m9-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Przewidź i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Szpinak (LDP) i soja (SDP) o krytycznej długości nocy równej 10 godzin hodowano w cyklu 10 h światła i 14 h ciemności, przerywając ciemność w 7. godzinie kolejno błyskiem R (660 nm), a po 2 minutach błyskiem FR (730 nm). Przewidź, który gatunek zakwitnie, i uzasadnij odpowiedź.",
            modelAnswer:
              "Zakwitnie wyłącznie <strong>soja (SDP)</strong>, natomiast szpinak (LDP) nie zakwitnie. W podanym układzie ostatnim zastosowanym impulsem świetlnym jest daleka czerwień (<strong>FR, 730 nm</strong>), która przekształca aktywny fitochrom <strong>Pfr z powrotem w nieaktywny Pr</strong>. Dla obu roślin fizjologicznie oznacza to brak przerwania 14-godzinnej nocy (dłuższej niż krytyczne 10 h), co znosi hamowanie kwitnienia u SDP i nie wystarcza do pobudzenia LDP.",
            rubricChecklist: [
              "poprawnie wskazano, że zakwitnie soja (SDP), a szpinak (LDP) nie zakwitnie",
              "wskazano, że ostatni błysk FR (730 nm) przekształca Pfr w nieaktywną formę Pr",
              "powiązano obecność formy Pr (efekt nieprzerwanej długiej nocy > 10 h) z reakcją SDP i LDP",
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
        estimatedMinutes: 21,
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
          "Kluczowa terminologia żywicieli (ostateczny vs pośredni), pełne cykle rozwojowe tasiemców (Taenia saginata, T. solium — wągrzyca, Echinococcus granulosus), przywry (Fasciola hepatica), nicieni (Ascaris, Enterobius, Trichinella spiralis) i Plasmodium oraz hormonalna regulacja metamorfozy owadów (ekdyzon + JH).",
        coreExplanation: [
          "W biologii ewolucyjnej i na egzaminie CKE definicja żywiciela jest bezwzględna: <strong>żywiciel ostateczny</strong> to organizm, w którym pasożyt osiąga dojrzałość płciową i <strong>rozmnaża się płciowo</strong>, natomiast <strong>żywiciel pośredni</strong> gości stadia larwalne lub formy rozmnażające się <strong>bezpłciowo</strong>. U <strong>tasiemca nieuzbrojonego</strong> (<em>Taenia saginata</em>) i <strong>uzbrojonego</strong> (<em>Taenia solium</em>) żywicielem ostatecznym jest człowiek (postać dorosła w jelicie cienkim, brak układu pokarmowego, wchłanianie przez oskórek z mikrokosmkami, oddychanie beztlenowe). Człowiek zaraża się, zjadając surowe lub niedogotowane mięso z <strong>wągrem</strong> (bydło jest żywicielem pośrednim dla nieuzbrojonego, świnia dla uzbrojonego). Wyjątkowo w przypadku <em>T. solium</em> połknięcie przez człowieka samych jaj (autoinwazja lub brudne ręce) czyni człowieka <strong>żywicielem pośrednim</strong> — z onkosfer rozwijają się wągry w mózgu, oku lub mięśniach (<strong>wągrzyca / cysticerkoza</strong>). W przypadku <strong>tasiemca bąblowca</strong> (<em>Echinococcus granulosus</em>) żywicielem ostatecznym są psowate (pies, wilk, lis), a człowiek po połknięciu jaj z niemytych owoców leśnych lub sierści psa staje się <strong>przypadkowym żywicielem pośrednim</strong> z groźną torbielą bąblowcową w wątrobie lub płucach.",
          "U <strong>motylicy wątrobowej</strong> (<em>Fasciola hepatica</em>) żywicielem ostatecznym są przeżuwacze (bydło, owce, rzadziej człowiek — dorosła przywra w przewodach żółciowych wątroby), a żywicielem pośrednim wodno-lądowy ślimak <strong>błotniarka moczarowa</strong> (<em>Galba truncatula</em> / <em>Lymnaea</em>): w wodzie z jaja wykluwa się urzęsione dziwadło (<em>miracidium</em>), w ślimaku przez sporocystę i redie rozmnażające się bezpłciowo powstaje cerkaria, która opuszcza ślimaka i otorbia się na trawach nadwodnych jako stadium inwazyjne — <strong>metacerkaria</strong>. W grupie nicieni <strong>glista ludzka</strong> (<em>Ascaris lumbricoides</em>) ma cykl <strong>prosty, bez żywiciela pośredniego</strong>: wydalone z kałem jaja wymagają dojrzewania w <strong>natlenionej glebie</strong> (zakażenie przez nieumyte warzywa), a po połknięciu larwa przebija ścianę jelita i z krwią wędruje przez wątrobę do <strong>płuc</strong> (dojrzewa tlenowo w pęcherzykach płucnych), skąd wędruje tchawicą do gardła i jest połykana z powrotem do jelita. Również <strong>owsik ludzki</strong> (<em>Enterobius vermicularis</em>) nie ma żywiciela pośredniego — samica składa jaja w fałdach odbytu (łatwa autoinwazja bez etapu glebowego). Z kolei u <strong>włośnia krętego</strong> (<em>Trichinella spiralis</em>) ten <strong>sam ssak</strong> (świnia, dzik, szczur, człowiek po zjedzeniu zakażonego mięsa) pełni kolejno rolę <strong>żywiciela ostatecznego</strong> (rozród płciowy dorosłych w ścianie jelita) oraz <strong>żywiciela pośredniego</strong> (otorbione larwy w mięśniach poprzecznie prążkowanych).",
          "U pierwotniaka <strong>zarodźca malarii</strong> (<em>Plasmodium</em>) żywicielem ostatecznym jest samica <strong>komara widliszka</strong> (<em>Anopheles</em>), w której przewodzie pokarmowym zachodzi <strong>rozród płciowy</strong> (zapłodnienie gametocytów), a następnie <strong>sporogonia</strong> prowadząca do powstania inwazyjnych <strong>sporozoitów</strong> w gruczołach ślinowych komara. Człowiek pełni rolę <strong>żywiciela pośredniego</strong>: po ukłuciu sporozoity z krwią docierają najpierw do <strong>hepatocytów wątroby</strong> (bezpłciowa schizogonia wątrobowa), a uwolnione merozoity zakażają następnie <strong>erytrocyty</strong> (schizogonia erytrocytarna); zsynchronizowany rozpad krwinek czerwonych co 48–72 h i wyrzut toksycznych metabolitów wywołują charakterystyczne napady wysokiej gorączki i dreszczy.",
          "W rozwoju pozazarodkowym owadów wyróżnia się dwa główne typy przeobrażenia. <strong>Przeobrażenie zupełne (holometabolia)</strong> obejmuje cztery stadia: jajo → <strong>larwa</strong> (np. gąsienica, pędrak, czerw — o zupełnie innej budowie, często odmiennym aparacie gębowym i diecie niż postać dorosła) → nieruchoma, niepobierająca pokarmu <strong>poczwarka</strong> (zachodzi tu <em>histoliza</em> narządów larwalnych i <em>histogeneza</em> narządów dorosłych z tarczek zarodkowych) → <strong>imago</strong> (motyle, chrząszcze, muchówki, błonkówki). Rozdział nisz pokarmowych larwy i imago eliminuje konkurencję wewnątrzgatunkową. <strong>Przeobrażenie niezupełne (hemimetabolia)</strong> przebiega bez stadium poczwarki: jajo → kolejne stadia <strong>larwy/nimfy</strong> (przypominające zminiaturyzowane imago, pozbawione skrzydeł i dojrzałych gonad) → <strong>imago</strong> (np. prostoskrzydłe, pluskwiaki, ważki, karaczany).",
          "Przejścia między stadiami rozwojowymi owadów podlegają ścisłej <strong>kontroli neurohormonalnej</strong>: neurosekrecyjny hormon mózgowy (PTTH) pobudza gruczoły przedtułowiowe do pulsacyjnego wydzielania <strong>ekdyzonu</strong> (hormonu linienia), a o charakterze kolejnego linienia decyduje stężenie <strong>hormonu juwenilnego (JH)</strong> wydzielanego przez ciała przyległe (<em>corpora allata</em>). Wysoki poziom JH podczas impulsu ekdyzonu wymusza linienie <strong>larwa → kolejna larwa</strong>; spadek poziomu JH do wartości niskich (pośrednich) przy kolejnym pulsie ekdyzonu u owadów holometabolicznych indukuje przejście <strong>larwa → poczwarka</strong>; całkowity brak JH przy pulsie ekdyzonu wyzwala przeobrażenie w <strong>imago</strong> (u hemimetabola spadek/zanik JH kieruje ostatnią nimfę wprost do stadium imago).",
        ],
        comparisonMatrix: {
          title:
            "Cykle rozwojowe najważniejszych pasożytów człowieka i zwierząt (standard CKE)",
          headers: [
            "Pasożyt",
            "Żywiciel ostateczny (rozród płciowy)",
            "Żywiciel pośredni (larwy / rozród bezpłciowy)",
            "Postać inwazyjna i droga zarażenia człowieka",
          ],
          rows: [
            [
              "Tasiemiec nieuzbrojony (Taenia saginata)",
              "Człowiek (jelito cienkie)",
              "Bydło (wągier w mięśniach)",
              "Wągier (cysticercus) w surowej/niedogotowanej wołowinie",
            ],
            [
              "Tasiemiec uzbrojony (Taenia solium)",
              "Człowiek (jelito cienkie)",
              "Świnia (lub przypadkowo człowiek — wągrzyca!)",
              "Wągier w wieprzowinie (tasiemczyca) lub jaja/onkosfery z brudnych rąk (wągrzyca)",
            ],
            [
              "Tasiemiec bąblowiec (Echinococcus granulosus)",
              "Pies, lis, wilk (psowate)",
              "Owce, bydło, przypadkowo człowiek",
              "Jajo z onkosferą z niemytych owoców leśnych lub sierści psa → torbiel w wątrobie/płucach",
            ],
            [
              "Motylica wątrobowa (Fasciola hepatica)",
              "Przeżuwacze (bydło, owce), rzadko człowiek",
              "Ślimak błotniarka moczarowa (Galba/Lymnaea)",
              "Metacerkaria na roślinach wodnych/trawach nadwodnych (spożycie np. rukwi wodnej)",
            ],
            [
              "Glista ludzka (Ascaris lumbricoides)",
              "Człowiek (cykl prosty — bez żywiciela pośredniego)",
              "Brak (rozwój jaja w tlenowej glebie, wędrówka larwy przez płuca)",
              "Jajo z dojrzałą larwą inwazyjną na nieumytych warzywach lub w skażonej wodzie",
            ],
            [
              "Włosień kręty (Trichinella spiralis)",
              "Ten sam ssak: świnia, dzik, człowiek (w jelicie)",
              "Ten sam ssak: larwy w mięśniach poprzecznie prążkowanych",
              "Larwa otorbiona w surowym/niedogotowanym mięsie wieprzowym lub z dzika",
            ],
            [
              "Zarodziec malarii (Plasmodium)",
              "Samica komara widliszka (Anopheles)",
              "Człowiek (schizogonia w wątrobie i erytrocytach)",
              "Sporozoit wprowadzany ze śliną samicy komara podczas ukłucia",
            ],
          ],
          caption:
            "Dodatkowo: u owsika ludzkiego (Enterobius vermicularis) cykl jest prosty bez żywiciela pośredniego i bez etapu glebowego, co sprzyja autoinwazji.",
        },
        methodologyBox: {
          title:
            "Doświadczenie CKE: Rola hormonu juwenilnego (JH) i ekdyzonu w regulacji przeobrażenia zupełnego u gąsienic motyla",
          scenario:
            "Hodowano trzy grupy genetycznie jednorodnych gąsienic motyla w stadium przedostatniej larwy: grupie I chirurgicznie usunięto ciała przyległe (corpora allata) produkujące hormon juwenilny (JH); grupie II pozostawiono ciała przyległe i dodatkowo podano syntetyczny analog JH w ostatnim stadium larwalnym; grupa III nie była poddana żadnym zabiegom.",
          researchProblem:
            "W jaki sposób obniżenie lub sztuczne podtrzymanie wysokiego stężenia hormonu juwenilnego (JH) podczas pulsów ekdyzonu wpływa na kierunek przeobrażenia gąsienic motyla?",
          hypothesis:
            "Usunięcie źródła hormonu juwenilnego wywoła przedwczesne przepoczwarczenie, natomiast podanie analogu JH pod koniec okresu larwalnego wymusi dodatkowe linienie larwalne zamiast powstania poczwarki.",
          independentVariable:
            "Poziom hormonu juwenilnego (JH): brak JH (usunięcie ciał przyległych) vs nadmiar analogu JH vs poziom fizjologiczny.",
          dependentVariable:
            "Stadium rozwojowe uzyskane po kolejnym linieniu wywołanym przez ekdyzon (miniaturowa poczwarka/imago vs nadliczbowe stadium larwy vs prawidłowa poczwarka).",
          controlSetup:
            "Grupa III gąsienic poddana pozorowanej operacji (nacięcie bez usunięcia ciał przyległych) i hodowana w tej samej temperaturze, fotoperiodzie i diecie.",
          expectedConclusion:
            "Grupa I bez JH natychmiast przepoczwarczy się w karłowatą poczwarkę (i miniaturowego motyla), a grupa II z nadmiarem JH przejdzie w przerośniętą, nadliczbową gąsienicę. Dowodzi to, że ekdyzon wyzwala samo linienie, ale o tym, czy będzie to linienie larwalne, poczwarkowe czy imaginalne, decyduje stężenie JH.",
        },
        keyTakeaways: [
          "Żywiciel ostateczny = rozród płciowy pasożyta (komar widliszek dla zarodźca malarii, pies/lis dla bąblowca, człowiek dla tasiemca nieuzbrojonego).",
          "Człowiek może pełnić podwójną rolę dla tasiemca uzbrojonego (ostateczny z mięsa, pośredni z jaj → wągrzyca) i włośnia krętego (kolejno ostateczny i pośredni w tym samym organizmie).",
          "Glista ludzka nie ma żywiciela pośredniego, ale jej jaja wymagają tlenu w glebie, a larwy odbywają obowiązkową wędrówkę przez pęcherzyki płucne.",
          "Przeobrażenie zupełne ma stadium POCZWARKI (histoliza/histogeneza) i rozdziela nisze pokarmowe larwy i imago; niezupełne przebiega bez poczwarki przez stadia nimf.",
          "W metamorfozie owadów ekdyzon napędza każde linienie: wysoki JH daje larwę, niski JH poczwarkę, a brak JH dorosłego owada (imago).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Człowiek jest żywicielem ostatecznym zarodźca malarii (Plasmodium), ponieważ to u człowieka występują groźne objawy choroby.",
            correctAnswer:
              "Żywicielem ostatecznym zarodźca malarii jest <strong>samica komara widliszka (<em>Anopheles</em>)</strong> (tam zachodzi rozmnażanie płciowe — zapłodnienie gametocytów), a człowiek jest <strong>żywicielem pośrednim</strong> (wyłącznie bezpłciowa schizogonia w wątrobie i erytrocytach).",
            examinerReason:
              "Klasyczna pułapka CKE: przypisywanie roli żywiciela ostatecznego człowiekowi na podstawie ciężkości objawów klinicznych, zamiast definicji miejsca rozrodu płciowego.",
          },
          {
            wrongAnswer:
              "Człowiek zaraża się tasiemcem bąblowcem poprzez zjedzenie niedogotowanego mięsa wołowego zawierającego wągry.",
            correctAnswer:
              "Wągry w wołowinie to źródło zarażenia <strong>tasiemcem nieuzbrojonym</strong> (człowiek = żywiciel ostateczny); <strong>bąblowicą</strong> człowiek zaraża się po połknięciu jaj z kału psa lub lisa (np. na niemytych jagodach), stając się <strong>przypadkowym żywicielem pośrednim</strong>.",
            examinerReason:
              "Mylenie dróg inwazji i statusu żywiciela między tasiemcem nieuzbrojonym/uzbrojonym a bąblowcem.",
          },
          {
            wrongAnswer:
              "Aby zwalczać tasiemca uzbrojonego i glistę ludzką, wystarczy wyłącznie badać mięso wieprzowe w rzeźni.",
            correctAnswer:
              "Badanie mięsa eliminuje źródło zakażenia <strong>tasiemcem uzbrojonym</strong> (wągry) i <strong>włośniem krętym</strong>, ale nie chroni przed <strong>glistą ludzką</strong> (jaja z gleby na warzywach) ani przed <strong>wągrzycą</strong> wywołaną przez jaja <em>T. solium</em> z brudnych rąk.",
            examinerReason:
              "Brak rozróżnienia profilaktyki inwazji drogą pokarmową przez mięso od inwazji przez jaja z gleby lub brudnych rąk.",
          },
          {
            wrongAnswer:
              "U owadów o przeobrażeniu zupełnym poziom hormonu juwenilnego (JH) jest najwyższy tuż przed wyjściem dorosłego imago z poczwarki.",
            correctAnswer:
              "Wysoki poziom <strong>JH utrzymuje stadium larwalne</strong>; do przeobrażenia poczwarki w <strong>imago</strong> potrzebny jest puls ekdyzonu przy <strong>całkowitym zaniku JH</strong>.",
            examinerReason:
              "Odwrócenie działania hormonu juwenilnego (JH) — jego nazwa pochodzi od utrzymywania cech młodzieńczych (larwalnych).",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m9-l4-tf-1",
            type: "tf",
            statement:
              "Obecność stadium poczwarki w cyklu rozwojowym motyli i chrząszczy umożliwia głęboką przebudowę narządów (w tym zmianę aparatu gębowego), co zmniejsza konkurencję o pokarm między larwami a postaciami dorosłymi (imago).",
            isTrue: true,
            explanation:
              "Prawda — np. gąsienica motyla ma aparat gębowy gryzący i zjada liście, a imago ma ssawkę i spija nektar.",
          },
          {
            id: "bio-m9-l4-tf-2",
            type: "tf",
            statement:
              "W cyklu rozwojowym włośnia krętego (Trichinella spiralis) człowiek może być zarażony wyłącznie poprzez zjedzenie niemytych warzyw zanieczyszczonych jajami tego nicienia.",
            isTrue: false,
            explanation:
              "Fałsz — włosień kręty przenosi się wyłącznie drogą mięsną (zjedzenie surowego lub niedogotowanego mięsa, głównie wieprzowiny lub dziczyzny, zawierającego otorbione larwy w mięśniach).",
          },
          {
            id: "bio-m9-l4-mcq-1",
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
              "Glista ludzka przenosi się przez jaja z larwą inwazyjną dojrzałe w tlenowej glebie (brudne warzywa/woda). Bąblowiec przenosi się przez jaja z kału psowatych, tasiemiec nieuzbrojony przez wągry w wołowinie, a motylica przez metacerkarie na roślinach wodnych.",
          },
          {
            id: "bio-m9-l4-open-1",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–2 pkt",
            prompt:
              "Podaj dwie cechy budowy lub fizjologii tasiemca (np. tasiemca uzbrojonego) oraz wyjaśnij, w jaki sposób każda z nich stanowi przystosowanie do pasożytnictwa w jelicie cienkim kręgowca.",
            modelAnswer:
              "1. Obecność <strong>narządów czepnych na główce (przyssawek i wieńca haczyków</strong> u <em>T. solium</em>) umożliwia trwałe zakotwiczenie w błonie śluzowej jelita, chroniąc pasożyta przed usunięciem przez ruchy perystaltyczne. 2. <strong>Brak układu pokarmowego i gruby oskórek (tegument) z mikrokosmkami</strong> odporny na enzymy trawienne chroni przed strawieniem i pozwala na wydajne wchłanianie gotowych składników odżywczych całą powierzchnią ciała.",
            rubricChecklist: [
              "wskazano pierwszą cechę (np. narządy czepne — przyssawki/haczyki lub zanik układu pokarmowego z oskórkiem chłonnym lub oddychanie beztlenowe lub hermafrodytyzm/ogromną płodność)",
              "poprawnie wyjaśniono przystosowawczą funkcję pierwszej cechy w środowisku jelita",
              "wskazano drugą odrębną cechę i poprawnie wyjaśniono jej funkcję przystosowawczą w jelicie",
            ],
          },
          {
            id: "bio-m9-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyjaśnij, dlaczego w cyklu rozwojowym tasiemca uzbrojonego (Taenia solium) człowiek może stać się nie tylko żywicielem ostatecznym, lecz także żywicielem pośrednim, oraz jakie są tego skutki zdrowotne.",
            modelAnswer:
              "Człowiek jest <strong>żywicielem ostatecznym</strong> po zjedzeniu mięsa z wągrami (dorosły tasiemiec rozwija się w jelicie i rozmnaża płciowo). Jeśli jednak człowiek połknie <strong>jaja z onkosferami</strong> (np. przez brudne ręce lub autoinwazję), larwy przebijają ścianę jelita i z krwią trafiają do mięśni, oka lub mózgu, gdzie tworzą wągry (<strong>wągrzyca/cysticerkoza</strong>) — człowiek pełni wtedy rolę <strong>żywiciela pośredniego</strong>.",
            rubricChecklist: [
              "wskazano drogę prowadzącą do roli żywiciela ostatecznego (zjedzenie wągra w wieprzowinie)",
              "wskazano drogę prowadzącą do roli żywiciela pośredniego (połknięcie jaj/onkosfer)",
              "powiązano rozwój wągrów w tkankach/narządach człowieka (wągrzyca) ze statusem żywiciela pośredniego",
            ],
          },
          {
            id: "bio-m9-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Określ i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "W badaniu parazytologicznym stwierdzono u pacjenta obecność jaj glisty ludzkiej (Ascaris lumbricoides) w kale, a lekarz zalecił powtórną kontrolę oraz wyjaśnił, że bezpośrednio od pacjenta domownicy nie zarażą się przez sam kontakt z jego skórą czy świeżo wydalonym kałem. Określ etap cyklu, z którego wynika brak natychmiastowej zakaźności, oraz wskaż rolę płuc w rozwoju tego nicienia.",
            modelAnswer:
              "Świeżo wydalone jaja glisty ludzkiej nie zawierają jeszcze larwy inwazyjnej — muszą przejść <strong>dojrzewanie w warunkach tlenowych w glebie</strong> przez kilka tygodni, zanim staną się zakaźne. Po połknięciu takiego jaja przez nowego żywiciela larwa wędruje z krwią do <strong>pęcherzyków płucnych</strong>, ponieważ do dalszego wzrostu i linienia wymaga <strong>środowiska bogatego w tlen</strong>, po czym odkrztuszona i połknięta wraca do jelita cienkiego.",
            rubricChecklist: [
              "wskazano konieczność dojrzewania jaj glisty w obecności tlenu w glebie przed uzyskaniem inwazyjności",
              "wskazano wędrówkę larwy przez płuca jako etap wymagający wysokiego stężenia tlenu do rozwoju",
              "poprawnie powiązano oba etapy z drogą zamknięcia cyklu w jelicie cienkim",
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
        estimatedMinutes: 19,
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
          "Warstwy powłoki ciała (naskórek z melanocytami, unaczyniona skóra właściwa z ciałkami Meissnera i Paciniego, tkanka podskórna), gruczoły ekrynowe, łojowe i mlekowe, fotobiochemiczna ścieżka witaminy D₃ (UVB → wątroba → nerki), termoregulacja podwzgórzowa i brunatna tkanka tłuszczowa (UCP1) oraz patofizjologia gorączki.",
        coreExplanation: [
          "Powłoka ciała człowieka składa się ze skóry właściwej, naskórka i tkanki podskórnej. Zewnętrzny <strong>naskórek</strong> buduje nabłonek wielowarstwowy płaski rogowaciejący, całkowicie <strong>pozbawiony naczyń krwionośnych</strong> (odżywia się przez dyfuzję ze skóry właściwej): głęboka <strong>warstwa rozrodcza</strong> dzieli się mitotycznie i zawiera <strong>melanocyty</strong> produkujące melaninę (chroniącą DNA komórek dzielących się przed mutagennym UV oraz kwas foliowy przed fotolizą), podczas gdy powierzchowna <strong>warstwa rogowa</strong> złożona jest z martwych komórek wypełnionych wodoodporną <strong>keratyną</strong>. Pod nią leży <strong>skóra właściwa</strong> z tkanki łącznej z włóknami <strong>kolagenowymi</strong> (wytrzymałość na rozerwanie) i <strong>elastynowymi</strong> (sprężystość), gęstą siecią naczyń krwionośnych, wytworami naskórka oraz receptorami: dotyku (<strong>ciałka Meissnera</strong>), ucisku/wibracji (<strong>ciałka Paciniego</strong>), bólu i termoreceptorami. <strong>Tkanka podskórna</strong> z tkanki tłuszczowej białej zapewnia izolację termiczną, amortyzację i magazyn energetyczny.",
          "Wyspecjalizowane gruczoły skóry pełnią odmienne funkcje homeostatyczne: <strong>gruczoły potowe ekrynowe</strong> (na całej powierzchni ciała) wydzielają wodnisty pot odbierający nadmiar ciepła przy parowaniu oraz usuwają wodę, NaCl i śladowy mocznik; <strong>gruczoły łojowe</strong> (uchodzące do mieszków włosowych) wydzielają łój natłuszczający włos i naskórek oraz utrzymujący lekko kwaśne pH hamujące drobnoustroje; zmodyfikowanymi gruczołami apokrynowymi są <strong>gruczoły mlekowe</strong>. W żywych warstwach naskórka zachodzi także kluczowa reakcja fotobiochemiczna: promieniowanie <strong>UVB</strong> przekształca pochodną cholesterolu — <strong>7-dehydrocholesterol</strong> — w prowitaminę D₃ (cholekalcyferol), która po hydroksylacji najpierw w <strong>wątrobie</strong> (25-OH-D₃), a następnie w <strong>nerkach</strong> przekształca się w aktywny hormon — <strong>kalcytriol (witaminę D₃)</strong>, zwiększający wchłanianie Ca²⁺ i PO₄³⁻ w jelicie cienkim i prawidłową mineralizację kości.",
          "<strong>Termoregulacja</strong> podlega kontroli ośrodka w <strong>podwzgórzu</strong> na zasadzie ujemnego sprzężenia zwrotnego. W środowisku gorącym lub przy wysiłku zachodzi <strong>wazodylatacja</strong> (rozkurcz mięśni gładkich tętniczek skórnych → wzmożony napływ ciepłej krwi pod powierzchnię naskórka → utrata ciepła przez promieniowanie i konwekcję) oraz obfite <strong>wydzielanie potu</strong> — przemiana wody z cieczy w parę pobiera ze skóry duże ciepło parowania (mechanizm ten zawodzi przy wysokiej wilgotności powietrza). W chłodzie następuje <strong>wazokonstrykcja</strong> (zwężenie naczyń skórnych kierujące krew do narządów głębokich i ograniczające ucieczkę ciepła), <strong>drżenie mięśni szkieletowych</strong> (termogeneza drżeniowa uwalniająca ciepło z hydrolizy ATP) oraz u noworodków <strong>termogeneza bezdrżeniowa w brunatnej tkance tłuszczowej</strong> — białko <strong>UCP1 (termogenina)</strong> w wewnętrznej błonie licznych mitochondriów rozprzęga łańcuch oddechowy od syntezy ATP, rozpraszając energię gradientu protonowego bezpośrednio jako ciepło.",
          "<strong>Gorączka</strong> jest kontrolowaną reakcją obronną polegającą na celowym podniesieniu punktu nastawczego termoregulacji w podwzgórzu (w odróżnieniu od udaru cieplnego/hipertermii, gdzie nastawa pozostaje prawidłowa). Egzogenne i endogenne <strong>pirogeny</strong> (np. lipopolisacharyd bakteryjny, cytokiny IL-1, TNF-α) indukują w podwzgórzu syntezę <strong>prostaglandyny E₂ (PGE₂)</strong>, która przestawia biologiczny termostat z $36{,}6\\,^\\circ\\text{C}$ np. na $39{,}0\\,^\\circ\\text{C}$. W pierwszej fazie (narastania gorączki) dotychczasowa temperatura $36{,}6\\,^\\circ\\text{C}$ odbierana jest jako niedogrzanie — pojawiają się więc <strong>wazokonstrykcja</strong> (blada, chłodna skóra), uczucie zimna i <strong>dreszcze</strong> podnoszące temperaturę wnętrza ciała. Gdy leki przeciwgorączkowe (NLPZ, paracetamol) zahamują syntezę PGE₂, punkt nastawczy wraca do normy, a podwzgórze uruchamia gwałtowną <strong>wazodylatację i poty</strong> (faza spadku gorączki), przywracając $36{,}6\\,^\\circ\\text{C}$.",
        ],
        comparisonMatrix: {
          title:
            "Porównanie mechanizmów termoregulacji i faz gorączki u człowieka (standard CKE)",
          headers: [
            "Stan fizjologiczny",
            "Punkt nastawczy w podwzgórzu",
            "Naczynia skórne i gruczoły potowe",
            "Termogeneza mięśniowa / brunatna tkanka tłuszczowa",
          ],
          rows: [
            [
              "Przegrzanie / wysiłek fizyczny",
              "Prawidłowy (ok. 36,6 °C)",
              "Wazodylatacja (zaczerwienienie) + obfite wydzielanie i parowanie potu",
              "Zahamowana (brak dreszczy, spadek napięcia)",
            ],
            [
              "Wychłodzenie u dorosłego",
              "Prawidłowy (ok. 36,6 °C)",
              "Wazokonstrykcja (bladość) + brak wydzielania potu",
              "Silna termogeneza drżeniowa (skurcze mięśni szkieletowych)",
            ],
            [
              "Wychłodzenie u noworodka",
              "Prawidłowy (ok. 36,6–37,0 °C)",
              "Wazokonstrykcja; duża utrata ciepła przez duży stosunek S/V",
              "Termogeneza bezdrżeniowa w brunatnej tkance tłuszczowej (białko UCP1)",
            ],
            [
              "Gorączka — faza narastania",
              "Podniesiony przez PGE₂ (np. do 39 °C)",
              "Wazokonstrykcja (zimna, blada skóra) + brak pocenia",
              "Dreszcze i uczucie zimna mimo rosnącej temperatury głębokiej",
            ],
            [
              "Gorączka — faza spadku (po leku)",
              "Obniżony z powrotem do 36,6 °C (hamowanie PGE₂)",
              "Silna wazodylatacja + zlewne poty oddające nadmiar ciepła",
              "Brak dreszczy (organizm intensywnie się chłodzi)",
            ],
          ],
          caption:
            "Pamiętaj: w naskórku leżą melanocyty (ochrona UV) i synteza prowitaminy D₃ (UVB), natomiast naczynia krwionośne, gruczoły oraz ciałka Meissnera i Paciniego znajdują się w skórze właściwej.",
        },
        methodologyBox: {
          title:
            "Doświadczenie CKE: Wpływ wilgotności powietrza na skuteczność chłodzenia parowaniem potu podczas wysiłku",
          scenario:
            "Dwie grupy zdrowych ochotników wykonywały przez 30 minut jednakowy wysiłek na ergometrze rowerowym o stałym obciążeniu w temperaturze otoczenia 32 °C: grupa A w powietrzu suchym (wilgotność względna 25 %), a grupa B w komorze o powietrzu nasyconym parą wodną (wilgotność 95 %). Mierzono temperaturę wewnętrzną (głęboką) ciała oraz ilość wydzielonego potu.",
          researchProblem:
            "Czy wysoka wilgotność względna powietrza ogranicza skuteczność parowania potu w zapobieganiu wzrostowi temperatury głębokiej ciała podczas wysiłku w cieple?",
          hypothesis:
            "W powietrzu o wilgotności 95 % temperatura głęboka ciała wzrośnie szybciej i wyżej niż w powietrzu o wilgotności 25 %, ponieważ nasycenie powietrza parą wodną uniemożliwia efektywne parowanie potu ze skóry.",
          independentVariable:
            "Wilgotność względna powietrza w komorze (25 % vs 95 %) przy tej samej temperaturze 32 °C.",
          dependentVariable:
            "Przyrost temperatury głębokiej ciała (°C) oraz masa potu pozostającego w stanie ciekłym vs odparowanego.",
          controlSetup:
            "Grupa A ćwicząca w identycznej temperaturze (32 °C), obciążeniu ergometru i nawodnieniu, ale w niskiej wilgotności względnej (25 %) umożliwiającej swobodne parowanie potu.",
          expectedConclusion:
            "W grupie B mimo silnego pocenia pot spływa po skórze bez odparowania (nie odbiera ciepła parowania), wskutek czego temperatura głęboka ciała rośnie znacznie szybciej niż w grupie A, co grozi hipertermią.",
        },
        keyTakeaways: [
          "Naskórek jest całkowicie nieunaczyniony (odżywia się przez dyfuzję ze skóry właściwej); zawiera keratynę, melanocyty i zachodzi w nim pierwszy etap syntezy witaminy D₃ pod wpływem UVB.",
          "Prawidłowa ścieżka aktywacji witaminy D₃: skóra (UVB + 7-dehydrocholesterol → cholekalcyferol) → wątroba (25-OH) → nerki (aktywny kalcytriol regulujący wchłanianie Ca²⁺/PO₄³⁻).",
          "Wazodylatacja i parowanie potu chłodzą organizm w upale; wazokonstrykcja, dreszcze oraz białko UCP1 w brunatnej tkance tłuszczowej noworodka chronią przed wychłodzeniem.",
          "Podczas narastania gorączki PGE₂ podnosi punkt nastawczy w podwzgórzu, przez co chory odczuwa zimno, ma skurczone naczynia skórne i dreszcze mimo gorącego wnętrza ciała.",
          "Leki przeciwgorączkowe hamują syntezę PGE₂ i przywracają punkt nastawczy do 36,6 °C, co włącza rozszerzenie naczyń skórnych i poty.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W naskórku występują naczynia włosowate, które podczas wysiłku rozszerzają się i bezpośrednio zasilają komórki warstwy rogowej.",
            correctAnswer:
              "Naskórek jest tkanką nabłonkową <strong>całkowicie pozbawioną naczyń krwionośnych</strong>; naczynia włosowate oraz receptory dotyku i ucisku leżą dopiero w <strong>skórze właściwej</strong>, a komórki warstwy rogowej są martwe i złuszczają się.",
            examinerReason:
              "Błędne lokalizowanie naczyń krwionośnych i ciałek czuciowych w naskórku zamiast w skórze właściwej.",
          },
          {
            wrongAnswer:
              "W czasie upału organizm obniża temperaturę ciała głównie przez samo otwarcie porów potowych bez udziału układu krążenia, a pot chłodzi ciało przez swoją niską temperaturę w gruczole.",
            correctAnswer:
              "Chłodzenie skóry zależy równolegle od <strong>wazodylatacji naczyń skórnych</strong> (przenoszenie ciepła krwią na powierzchnię) oraz od <strong>parowania wody z potu</strong>, które odbiera dużą ilość ciepła parowania (przy 100 % wilgotności samo spływanie potu nie chłodzi).",
            examinerReason:
              "Brak wskazania przemiany fazowej (parowania wody odbierającego ciepło ze skóry) przy tłumaczeniu mechanizmu pocenia.",
          },
          {
            wrongAnswer:
              "Skóra sama wytwarza gotową, w pełni aktywną biologicznie witaminę D₃ (kalcytriol) natychmiast po ekspozycji na słońce.",
            correctAnswer:
              "W naskórku pod wpływem <strong>UVB</strong> powstaje jedynie <strong>cholekalcyferol</strong> z 7-dehydrocholesterolu; do uzyskania aktywnego <strong>kalcytriolu</strong> niezbędne są dwie kolejne hydroksylacje: w <strong>wątrobie</strong> oraz w <strong>nerkach</strong>.",
            examinerReason:
              "Pominięcie roli wątroby i nerek w dwuetapowej aktywacji witaminy D₃, co bywa sprawdzane przy niewydolności tych narządów.",
          },
          {
            wrongAnswer:
              "W trakcie udaru cieplnego i w trakcie gorączki mechanizm w podwzgórzu działa identycznie — w obu przypadkach rośnie punkt nastawczy.",
            correctAnswer:
              "W <strong>gorączce</strong> punkt nastawczy w podwzgórzu zostaje celowo <strong>podniesiony przez PGE₂</strong>, natomiast w <strong>hipertermii (udarze cieplnym)</strong> punkt nastawczy pozostaje prawidłowy (36,6 °C), lecz mechanizmy oddawania ciepła są niewydolne wobec upału.",
            examinerReason:
              "Utożsamianie gorączki (regulowanej przez podwzgórze) z biernym przegrzaniem organizmu w hipertermii.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m10-l1-tf-1",
            type: "tf",
            statement:
              "Zwiększona zawartość melaniny w skórze skutecznie chroni DNA komórek warstwy rozrodczej naskórka przed uszkodzeniami wywołanymi przez promieniowanie UV, jednak przy bardzo małym nasłonecznieniu ogranicza skórną syntezę witaminy D₃.",
            isTrue: true,
            explanation:
              "Prawda — jest to klasyczny ewolucyjny kompromis między ochroną przed fotolizą kwasu foliowego i mutacjami nowotworowymi (wysokie UV przy równiku) a wystarczającą syntezą witaminy D₃ (niskie UV na dużych szerokościach geograficznych).",
          },
          {
            id: "bio-m10-l1-tf-2",
            type: "tf",
            statement:
              "W brunatnej tkance tłuszczowej noworodków białko UCP1 (termogenina) stymuluje syntazę ATP w mitochondriach, przyspieszając produkcję ATP zużywanego na dreszcze mięśniowe.",
            isTrue: false,
            explanation:
              "Fałsz — białko UCP1 rozprzęga łańcuch oddechowy od fosforylacji oksydacyjnej (przepuszcza H⁺ z pominięciem syntazy ATP), dzięki czemu energia gradientu protonowego uwalnia się bezpośrednio jako ciepło w termogenezie bezdrżeniowej.",
          },
          {
            id: "bio-m10-l1-mcq-1",
            type: "mcq",
            question:
              "Po podaniu ibuprofenu osobie z gorączką 39,2 °C spada stężenie prostaglandyn PGE₂ w podwzgórzu i punkt nastawczy wraca do 36,6 °C. Która reakcja fizjologiczna pozwala teraz szybko obniżyć temperaturę ciała?",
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
            id: "bio-m10-l1-open-1",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wyjaśnij, w jaki sposób dwa różne mechanizmy fizjologiczne uruchamiane przez skórę i układ krążenia pomagają utrzymać stałą temperaturę ciała człowieka podczas przebywania na mrozie.",
            modelAnswer:
              "1. Skurcz naczyń krwionośnych skóry właściwej (<strong>wazokonstrykcja</strong>) ogranicza dopływ ciepłej krwi pod powierzchnię naskórka, zmniejszając utratę ciepła do otoczenia przez promieniowanie i konwekcję. 2. Warstwa <strong>tkanki tłuszczowej podskórnej</strong> działa jak izolator termiczny (uzupełniana przez zahamowanie wydzielania potu oraz mimowolne skurcze mięśni — <strong>dreszcze</strong> dostarczające dodatkowego ciepła).",
            rubricChecklist: [
              "wskazano zwężenie naczyń krwionośnych skóry (wazokonstrykcję) ograniczające straty ciepła na powierzchni",
              "wskazano rolę izolacyjną tkanki tłuszczowej podskórnej lub zahamowanie pocenia / termogenezę drżeniową",
              "powiązano oba mechanizmy z utrzymaniem stałej temperatury głębokiej (stałocieplności)",
            ],
          },
          {
            id: "bio-m10-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "U pacjentów z zaawansowaną przewlekłą niewydolnością nerek często rozwija się osteomalacja (rozmiękanie kości) i hipokalcemia mimo prawidłowej diety oraz codziennych spacerów na słońcu. Uzasadnij przyczynowo tę zależność.",
            modelAnswer:
              "Promieniowanie <strong>UVB</strong> w skórze przekształca 7-dehydrocholesterol wyłącznie w nieaktywny cholekalcyferol, a wątroba przeprowadza tylko pierwszą hydroksylację (25-OH-D₃). Drugi, kluczowy etap aktywacji witaminy D₃ do czynnego hormonu — <strong>kalcytriolu</strong> — zachodzi w <strong>nerkach</strong>. Niewydolność nerek blokuje powstanie kalcytriolu, co upośledza <strong>wchłanianie Ca²⁺ i PO₄³⁻ w jelicie cienkim</strong> i zaburza mineralizację tkanki kostnej.",
            rubricChecklist: [
              "wskazano rolę nerek jako miejsca końcowej hydroksylacji (powstawania aktywnego kalcytriolu / witaminy D₃)",
              "wskazano spadek wchłaniania jonów Ca²⁺ (i PO₄³⁻) w jelicie przy niedoborze kalcytriolu",
              "powiązano niedobór wapnia/fosforanów z odwapnieniem i rozmiękaniem kości (osteomalacją)",
            ],
          },
          {
            id: "bio-m10-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "W początkowej fazie infekcji bakteryjnej chory ma dreszcze oraz zimną i bladą skórę, mimo że termometr wskazuje już 38,3 °C. Wyjaśnij mechanizm powstawania tych pozornie sprzecznych objawów.",
            modelAnswer:
              "Pirogeny bakteryjne i cytokiny zapalne stymulują produkcję <strong>prostaglandyny E₂ (PGE₂)</strong> w <strong>podwzgórzu</strong>, co podnosi biologiczny <strong>punkt nastawczy</strong> termoregulacji (np. do 39 °C). Ponieważ aktualna temperatura krwi (38,3 °C) jest niższa od nowej nastawy, podwzgórze uruchamia reakcje oszczędzania i produkcji ciepła: <strong>wazokonstrykcję naczyń skórnych</strong> (stąd blada, chłodna skóra) oraz <strong>dreszcze mięśniowe</strong>.",
            rubricChecklist: [
              "wskazano podniesienie punktu nastawczego w podwzgórzu pod wpływem pirogenów / prostaglandyn PGE₂",
              "wskazano, że temperatura ciała jest niższa od nowej nastawy i interpretowana jako wychłodzenie",
              "powiązano reakcję z wazokonstrykcją skórną (bladość, zimna skóra) i dreszczami (produkcja ciepła)",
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
        estimatedMinutes: 21,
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
          "Odporność nieswoista (makrofagi, układ dopełniacza z kompleksem MAC, interferony, komórki NK rozpoznające brak MHC I), narządy limfatyczne, prezentacja antygenów na MHC I (CD8⁺ Tc) i MHC II (APC → CD4⁺ Th → limfocyty B), klasy Ig, kinetyka odpowiedzi pierwotnej i wtórnej, matryca 4 typów odporności, profilaktyka anty-D, alergia IgE i mechanizm HIV.",
        coreExplanation: [
          "<strong>Odporność nieswoista (wrodzona)</strong> zapewnia pierwszą linię obrony bez uprzedniego kontaktu z patogenem i nie tworzy pamięci: tworzą ją bariery fizykochemiczne (rogowa warstwa skóry, lizozym we łzach i ślinie, HCl w żołądku, mikrobiom), <strong>komórki żerne</strong> (neutrofile i makrofagi), <strong>białka układu dopełniacza</strong> (kaskada białek osocza prowadząca do opsonizacji, stanu zapalnego i utworzenia w błonie bakterii porotwórczego <strong>kompleksu atakującego błonę MAC</strong> powodującego lizę osmotyczną), <strong>interferony</strong> (wydzielane przez komórki zakażone wirusem w celu zahamowania translacji wirusowego RNA w sąsiednich komórkach) oraz <strong>komórki NK (Natural Killers)</strong>. Komórki NK działają na zasadzie rozpoznania <em>„braku własnego” (missing-self)</em>: niszczą komórki własne pozbawione cząsteczek <strong>MHC klasy I</strong> (częste w nowotworach i zakażeniach wirusowych próbujących ukryć się przed limfocytami Tc). <strong>Centralnymi narządami limfatycznymi</strong> są <strong>szpik kostny czerwony</strong> (powstawanie krwinek i dojrzewanie limfocytów B) i <strong>grasica</strong> (selekcja i dojrzewanie limfocytów T), a <strong>obwodowymi</strong> — węzły chłonne, śledziona i tkanka MALT.",
          "<strong>Odporność swoista (nabyta)</strong> uruchamia się wolniej (kilka dni przy pierwszym kontakcie), lecz działa wysoce specyficznie i pozostawia <strong>komórki pamięci</strong>. Kluczowym mechanizmem jest prezentacja peptydów antygenowych na białkach <strong>głównego układu zgodności tkankowej (MHC)</strong>. Cząsteczki <strong>MHC klasy I</strong> znajdują się na powierzchni <em>wszystkich komórek jądrzastych</em> (nie mają ich dojrzałe erytrocyty!) i prezentują fragmenty białek syntetyzowanych wewnątrz komórki (wirusowych lub zmutowanych nowotworowych). Rozpoznają je <strong>limfocyty T cytotoksyczne (Tc, CD8⁺)</strong>, które w ramach <strong>odpowiedzi komórkowej</strong> wydzielają <strong>perforyny</strong> (tworzące pory w błonie celu) oraz <strong>granzymy</strong> (wnikające przez pory i indukujące <strong>apoptozę</strong> zakażonej komórki). Cząsteczki <strong>MHC klasy II</strong> występują wyłącznie na profesjonalnych <strong>komórkach prezentujących antygen (APC: makrofagach, komórkach dendrytycznych, limfocytach B)</strong> i eksponują antygeny zewnątrzkomórkowe (pochłonięte w fagocytozie/endocytozie) <strong>limfocytom T pomocniczym (Th, CD4⁺)</strong>.",
          "Aktywowany limfocyt <strong>Th (CD4⁺)</strong> wydziela <strong>cytokiny (interleukiny)</strong>, które stanowią niezbędny sygnał kostymulujący zarówno dla limfocytów Tc, jak i dla <strong>limfocytów B</strong> w <strong>odpowiedzi humoralnej</strong>. Limfocyt B, który związał natywny antygen receptorem BCR (i zaprezentował go na własnym MHC II dla Th), dzieli się klonalnie i różnicuje w <strong>komórki plazmatyczne</strong> wydzielające swoiste <strong>przeciwciała (immunoglobuliny)</strong> oraz długożyjące <strong>komórki pamięci B</strong>. Przeciwciała (np. IgG o kształcie litery Y z dwoma zmiennymi miejscami wiązania antygenu Fab i stałym fragmentem Fc) działają przez neutralizację toksyn/wirusów, aglutynację i opsonizację; główne klasy to: <strong>IgM</strong> (pentamer, dominuje na początku odpowiedzi pierwotnej), <strong>IgG</strong> (monomer, najliczniejsze w osoczu i w odpowiedzi wtórnej, jako jedyne przechodzą przez <strong>łożysko</strong>), <strong>IgA</strong> (dimer w błonach śluzowych i mleku matki) oraz <strong>IgE</strong> (udział w reakcjach alergicznych i przeciwpasożytniczych).",
          "Przy pierwszym kontakcie z antygenem (<strong>odpowiedź pierwotna</strong>) po kilkudniowej fazie utajenia rośnie najpierw miano IgM, a następnie niewysokie miano IgG. Przy ponownym kontakcie z tym samym antygenem (<strong>odpowiedź wtórna</strong>) liczne <strong>komórki pamięci B i T</strong> reagują już po 1–3 dniach, wytwarzając wielokrotnie wyższe stężenie przeciwciał (głównie IgG o dużym powinowactwie), co zwykle zapobiega rozwojowi objawów choroby. Ze względu na pochodzenie przeciwciał odporność swoistą dzieli się na cztery kategorie: <strong>czynna naturalna</strong> (po przechorowaniu), <strong>czynna sztuczna</strong> (<strong>szczepionka</strong> — zawiera osłabione/zabite patogeny, antygeny lub mRNA, uczy układ immunologiczny i daje pamięć), <strong>bierna naturalna</strong> (przeciwciała IgG przez łożysko oraz IgA z mlekiem matki) oraz <strong>bierna sztuczna</strong> (<strong>surowica odpornościowa</strong> z gotowymi przeciwciałami, np. przeciwtężcowa lub <strong>immunoglobulina anty-D</strong> podawana matkom Rh⁻ po porodzie dziecka Rh⁺ w celu zniszczenia płodowych erytrocytów zanim matka wytworzy własne przeciwciała i komórki pamięci przeciwko czynnikowi Rh).",
          "Zaburzenia regulacji lub zniszczenie kluczowych ogniw układu odpornościowego mają poważne konsekwencje kliniczne. W <strong>alergii (nadwrażliwości typu I)</strong> pierwszy kontakt z alergenem stymuluje produkcję przeciwciał <strong>IgE</strong>, które opłaszczają <strong>komórki tuczne (mastocyty)</strong> i bazofile; powtórny kontakt z alergenem krzyżowo spina IgE i wywołuje gwałtowną degranulację z wyrzutem <strong>histaminy</strong> (rozszerzenie naczyń, spadek ciśnienia tętniczego, skurcz oskrzeli — aż po wstrząs anafilaktyczny). Z kolei <strong>wirus HIV</strong> zakaża i niszczy właśnie <strong>limfocyty Th (CD4⁺)</strong> — postępujący ubytek komórek Th paraliżuje koordynację <em>zarówno</em> odpowiedzi humoralnej (brak stymulacji limfocytów B), jak i komórkowej (brak pełnej aktywacji Tc), co w stadium <strong>AIDS</strong> otwiera drogę śmiertelnym zakażeniom oportunistycznym i nowotworom.",
        ],
        comparisonMatrix: {
          title:
            "Klasyfikacja odporności swoistej oraz kluczowych mechanizmów immunologicznych (standard CKE)",
          headers: [
            "Typ odporności / proces",
            "Źródło antygenu lub przeciwciał",
            "Czas powstania i trwałość",
            "Obecność komórek pamięci i przykład",
          ],
          rows: [
            [
              "Odporność czynna naturalna",
              "Kontakt z żywym patogenem podczas zakażenia",
              "Kilka–kilkanaście dni; długotrwała (często dożywotnia)",
              "Tak (komórki pamięci B i T); np. przebycie ospy wietrznej",
            ],
            [
              "Odporność czynna sztuczna",
              "Szczepionka (antygeny, atenuowane drobnoustroje lub mRNA)",
              "Kilka–kilkanaście dni; długotrwała (dawki przypominające)",
              "Tak (własne przeciwciała i pamięć); np. szczepienie WZW B, tężec",
            ],
            [
              "Odporność bierna naturalna",
              "Gotowe przeciwciała matki: IgG przez łożysko, IgA w siarze/mleku",
              "Natychmiastowa; krótkotrwała (kilka miesięcy życia niemowlęcia)",
              "Nie (brak komórek pamięci dziecka)",
            ],
            [
              "Odporność bierna sztuczna",
              "Gotowe przeciwciała w surowicy (antytoksyna / immunoglobulina)",
              "Natychmiastowa; krótkotrwała (kilka tygodni, do rozkładu Ig)",
              "Nie; np. surowica przeciwtężcowa, profilaktyka anty-D (Rh)",
            ],
            [
              "Prezentacja MHC I vs MHC II",
              "MHC I: wszystkie komórki jądrzaste (antygen wewnętrzny); MHC II: tylko APC (antygen pochłonięty)",
              "MHC I aktywuje Tc (CD8⁺); MHC II aktywuje Th (CD4⁺)",
              "Tc niszczy komórkę (perforyny/granzymy); Th wydziela cytokiny",
            ],
          ],
          caption:
            "Uwaga: Komórki NK należą do odporności nieswoistej i niszczą komórki pozbawione MHC I (odwrotnie niż limfocyty Tc wymagające rozpoznania peptydu na MHC I).",
        },
        methodologyBox: {
          title:
            "Doświadczenie CKE: Kinetyka produkcji przeciwciał w pierwotnej i wtórnej odpowiedzi humoralnej na dwa różne antygeny",
          scenario:
            "Zdrowemu zwierzęciu doświadczalnemu podano w dniu 0 antygen A (pierwszy kontakt). W dniu 28 temu samemu zwierzęciu podano równocześnie drugą dawkę antygenu A oraz pierwszą dawkę zupełnie nowego antygenu B, po czym codziennie oznaczano w surowicy stężenie swoistych przeciwciał anty-A i anty-B.",
          researchProblem:
            "Czy wtórny kontakt z uprzednio poznanym antygenem A wywołuje szybszą i silniejszą produkcję swoistych przeciwciał niż jednoczesny pierwszy kontakt z nowym antygenem B?",
          hypothesis:
            "Po dniu 28 miano przeciwciał anty-A wzrośnie znacznie szybciej i osiągnie wielokrotnie wyższą wartość niż miano przeciwciał anty-B, ponieważ odpowiedź na antygen A wykorzystuje gotowe komórki pamięci immunologicznej.",
          independentVariable:
            "Wcześniejsza ekspozycja na dany antygen (powtórna dawka antygenu A vs pierwszorazowa dawka antygenu B).",
          dependentVariable:
            "Czas opóźnienia (faza utajenia) oraz maksymalne stężenie swoistych przeciwciał anty-A i anty-B w surowicy krwi.",
          controlSetup:
            "Reakcja na pierwszą dawkę antygenu B w dniu 28 (odpowiedź pierwotna u tego samego osobnika w tych samych warunkach fizjologicznych) oraz grupa zwierząt otrzymująca wyłącznie roztwór soli fizjologicznej.",
          expectedConclusion:
            "Antygen A po dniu 28 wywołuje gwałtowną odpowiedź wtórną już po 2–3 dniach (wysokie miano IgG z udziałem komórek pamięci B powstałych po dniu 0), podczas gdy antygen B uruchamia typową powolną i słabszą odpowiedź pierwotną, potwierdzając swoistość pamięci immunologicznej.",
        },
        keyTakeaways: [
          "MHC I (wszystkie komórki jądrzaste) → aktywuje limfocyty Tc (CD8⁺: perforyny + granzymy → apoptoza); MHC II (tylko APC: makrofagi, kom. dendrytyczne, limfocyty B) → aktywuje limfocyty Th (CD4⁺).",
          "Komórki NK (odporność nieswoista) niszczą komórki pozbawione MHC I (zakażone lub nowotworowe), uzupełniając działanie limfocytów Tc.",
          "Wirus HIV niszczy limfocyty Th (CD4⁺), co paraliżuje zarówno odpowiedź humoralną (limfocyty B), jak i komórkową (limfocyty Tc).",
          "Szczepionka = odporność czynna sztuczna (długotrwała, z pamięcią); surowica odpornościowa i profilaktyka Rh anty-D = odporność bierna sztuczna (natychmiastowa, bez pamięci).",
          "W alergii typu I przeciwciała IgE na mastocytach uwalniają histaminę, powodując rozszerzenie naczyń, obrzęk i skurcz oskrzeli.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Szczepionka zawiera gotowe przeciwciała przeciwko patogenowi, dzięki czemu zapewnia odporność natychmiast po podaniu.",
            correctAnswer:
              "Szczepionka zawiera <strong>antygeny patogenu (lub mRNA)</strong>, które stymulują własny układ odpornościowy biorcy do wytworzenia przeciwciał i <strong>komórek pamięci</strong> (odporność czynna sztuczna rozwijająca się w ciągu kilkunastu dni); gotowe przeciwciała znajdują się w <strong>surowicy odpornościowej</strong>.",
            examinerReason:
              "Klasyczne mylenie składu i mechanizmu działania szczepionki z surowicą odpornościową.",
          },
          {
            wrongAnswer:
              "Przeciwciała wydzielane przez komórki plazmatyczne bezpośrednio zabijają bakterie poprzez lizę ich ściany komórkowej własnymi enzymami hydrolitycznymi.",
            correctAnswer:
              "Przeciwciała <strong>nie mają aktywności enzymatycznej niszczącej patogen</strong> — unieczynniają patogeny/toksyny przez wiązanie (<strong>neutralizacja, aglutynacja, opsonizacja</strong>), co ułatwia ich pochłonięcie przez fagocyty lub lizę przez białka układu dopełniacza (MAC).",
            examinerReason:
              "Przypisywanie immunoglobulinom bezpośredniego trawienia patogenów zamiast roli znakującej/neutralizującej.",
          },
          {
            wrongAnswer:
              "Podanie matce Rh⁻ immunoglobuliny anty-D po porodzie dziecka Rh⁺ ma na celu wywołanie u niej trwałej pamięci immunologicznej przeciwko krwinkom płodu.",
            correctAnswer:
              "Immunoglobulina <strong>anty-D (odporność bierna sztuczna)</strong> natychmiast opłaszcza i niszczy krwinki płodu Rh⁺ we krwi matki, <strong>zapobiegając aktywacji jej limfocytów B</strong> i powstaniu pamięci immunologicznej zagrażającej kolejnej ciąży Rh⁺.",
            examinerReason:
              "Całkowite odwrócenie celu profilaktyki konfliktu serologicznego Rh.",
          },
          {
            wrongAnswer:
              "Wszystkie komórki organizmu człowieka, w tym dojrzałe erytrocyty, prezentują antygeny wewnątrzkomórkowe na cząsteczkach MHC klasy I.",
            correctAnswer:
              "Cząsteczki <strong>MHC klasy I</strong> występują wyłącznie na <strong>komórkach jądrzastych</strong>; dojrzałe ludzkie erytrocyty nie mają jądra komórkowego ani MHC I (dlatego zarodziec malarii w erytrocytach unika bezpośredniego rozpoznania przez Tc).",
            examinerReason:
              "Brak wykluczenia bezjądrzastych erytrocytów przy omawianiu dystrybucji MHC klasy I.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m10-l2-tf-1",
            type: "tf",
            statement:
              "Komórka dendrytyczna prezentuje fragmenty sfagocytowanych bakterii na białkach MHC klasy II, aktywując limfocyty T pomocnicze (Th), które następnie za pomocą cytokin wspomagają aktywację limfocytów B.",
            isTrue: true,
            explanation:
              "Prawda — jest to kanoniczna ścieżka uruchamiania odpowiedzi swoistej na patogeny zewnątrzkomórkowe.",
          },
          {
            id: "bio-m10-l2-tf-2",
            type: "tf",
            statement:
              "Wirusowe zakażenie powodujące usunięcie cząsteczek MHC klasy I z powierzchni komórki gospodarza całkowicie chroni tę komórkę przed zniszczeniem przez wszystkie typy leukocytów.",
            isTrue: false,
            explanation:
              "Fałsz — brak MHC klasy I uniemożliwia wprawdzie rozpoznanie przez limfocyty Tc (CD8⁺), ale równocześnie aktywuje komórki NK (Natural Killers) odporności nieswoistej, które niszczą komórki pozbawione własnego MHC I.",
          },
          {
            id: "bio-m10-l2-mcq-1",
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
            id: "bio-m10-l2-open-1",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Na wykresie odpowiedzi immunologicznej po pierwszym podaniu antygenu X szczyt stężenia przeciwciał jest niski i pojawia się po ok. 10 dniach, natomiast po drugim podaniu antygenu X po miesiącu stężenie przeciwciał rośnie gwałtownie już po 2–3 dniach i osiąga wielokrotnie wyższą wartość. Wyjaśnij przyczynę tej różnicy.",
            modelAnswer:
              "Podczas pierwszego kontaktu z antygenem X (<strong>odpowiedź pierwotna</strong>) obok komórek plazmatycznych powstają długożyjące <strong>komórki pamięci immunologicznej (limfocyty B i T pamięci)</strong> swoiste wobec tego antygenu. Przy ponownym podaniu antygenu X (<strong>odpowiedź wtórna</strong>) liczne komórki pamięci natychmiast rozpoznają antygen i szybko dzielą się oraz różnicują w <strong>komórki plazmatyczne</strong>, wydzielając znacznie większą ilość przeciwciał (głównie IgG) w krótszym czasie.",
            rubricChecklist: [
              "wskazano powstanie komórek pamięci immunologicznej (limfocytów B/T pamięci) podczas odpowiedzi pierwotnej",
              "wskazano szybką aktywację i różnicowanie komórek pamięci w komórki plazmatyczne przy powtórnym kontakcie",
              "powiązano to z krótszym czasem reakcji i wielokrotnie wyższym poziomem przeciwciał (IgG) w odpowiedzi wtórnej",
            ],
          },
          {
            id: "bio-m10-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Wirus HIV atakuje selektywnie limfocyty T pomocnicze (CD4⁺). Wyjaśnij, dlaczego spadek liczby limfocytów Th w przebiegu AIDS prowadzi do załamania również produkcji przeciwciał przez limfocyty B, mimo że wirus bezpośrednio nie niszczy limfocytów B.",
            modelAnswer:
              "Limfocyty <strong>Th (CD4⁺)</strong> pełnią rolę nadrzędnego koordynatora odpowiedzi swoistej: po rozpoznaniu antygenu na MHC II wydzielają <strong>cytokiny (interleukiny)</strong>, które są niezbędne do pełnej aktywacji, proliferacji klonalnej oraz różnicowania <strong>limfocytów B w komórki plazmatyczne</strong> produkujące przeciwciała. Ubytek limfocytów Th odcina limfocyty B (a także Tc) od sygnałów pobudzających.",
            rubricChecklist: [
              "wskazano rolę limfocytów Th (CD4⁺) w wydzielaniu cytokin aktywujących inne komórki odpornościowe",
              "wskazano konieczność pobudzenia limfocytów B przez Th do przekształcenia w komórki plazmatyczne",
              "powiązano brak limfocytów Th z brakiem wytwarzania przeciwciał i załamaniem odpowiedzi humoralnej",
            ],
          },
          {
            id: "bio-m10-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Opisz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Opisz mechanizm komórkowy prowadzący do wystąpienia gwałtownej reakcji alergicznej (np. obrzęku i skurczu oskrzeli) przy powtórnym kontakcie osoby uczulonej z alergenem pokarmowym lub jadem owada.",
            modelAnswer:
              "Podczas pierwszego kontaktu z alergenem układ odpornościowy wytwarza swoiste przeciwciała klasy <strong>IgE</strong>, które wiążą się swoimi fragmentami stałymi Fc z powierzchnią <strong>komórek tucznych (mastocytów)</strong> i bazofilów. Przy powtórnym kontakcie alergen krzyżowo łączy sąsiednie IgE na mastocytach, wywołując ich gwałtowną <strong>degranulację i uwolnienie histaminy</strong>, która rozszerza i zwiększa przepuszczalność naczyń (obrzęk, spadek ciśnienia) oraz powoduje skurcz mięśni gładkich oskrzeli.",
            rubricChecklist: [
              "wskazano opłaszczenie komórek tucznych (mastocytów) lub bazofilów przeciwciałami IgE po pierwszym kontakcie",
              "wskazano krzyżowe związanie IgE przez alergen i degranulację z wyrzutem histaminy",
              "powiązano działanie histaminy z rozszerzeniem/przepuszczalnością naczyń (obrzękiem) lub skurczem oskrzeli",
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
        estimatedMinutes: 20,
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
          "Dziedziczne zmiany aktywności genów bez zmiany sekwencji DNA (epigenetyka), remodelowanie chromatyny (HAT vs HDAC, metylacja wysp CpG), inaktywacja chromosomu X (ciałko Barra) i piętno rodzicielskie, promotory/enhancery/silencery, splicing alternatywny, ubikwitynacja w proteasomach oraz interferencja RNA (miRNA/siRNA + RISC).",
        coreExplanation: [
          "Wszystkie komórki somatyczne organizmu wielokomórkowego (np. neuron i hepatocyt) zawierają niemal identyczny genom, lecz syntetyzują odmienne zestawy białek dzięki wielopoziomowej regulacji ekspresji genów. <strong>Epigenetyka</strong> bada stabilne, dziedziczone w podziałach mitotycznych (a czasem międzypokoleniowo) zmiany aktywności genów zachodzące <strong>bez modyfikacji sekwencji nukleotydów DNA</strong>. Pierwszym poziomem jest <strong>remodeling chromatyny</strong>: <strong>acetylotransferazy histonowe (HAT)</strong> przyłączają grupy acetylowe do dodatnio naładowanych reszt lizyny w ogonach histonów, neutralizując ich ładunek dodatni → słabnie elektrostatyczne wiązanie z ujemnie naładowanym szkieletem cukrowo-fosforanowym DNA → chromatyna rozluźnia się w aktywną transkrypcyjnie <strong>euchromatynę</strong> (transkrypcja WŁĄCZONA). Odwrotnie działają <strong>deacetylazy histonowe (HDAC)</strong> — usuwają grupy acetylowe, kondensując chromatynę w niedostępną dla polimerazy RNA II <strong>heterochromatynę</strong>.",
          "Drugim filarem epigenetyki jest <strong>metylacja DNA</strong>: enzymy metylotransferazy przyłączają grupy metylowe ($-\\text{CH}_3$) do cytozyn w <strong>wyspach CpG</strong> położonych w rejonach promotorowych. Hipermetylacja promotora bezpośrednio utrudnia przyłączenie <strong>czynników transkrypcyjnych</strong> i rekrutuje białka zagęszczające chromatynę, <strong>wyciszając transkrypcję</strong> (np. wyciszanie genów supresorowych w nowotworach). Mechanizmy epigenetyczne odpowiadają też za dwa klasyczne zjawiska maturalne: <strong>inaktywację jednego chromosomu X</strong> (lyonizację) w komórkach somatycznych samic ssaków (XX) polegającą na jego kondensacji w heterochromatynowe <strong>ciałko Barra</strong> (co wyrównuje dawkę genów z samcami XY i daje fenotypową <strong>mozaikowatość</strong>, np. trójbarwne umaszczenie kotek szylkretowych) oraz <strong>piętno rodzicielskie (imprinting genomowy)</strong>, w którym metylacja w gametach sprawia, że w potomstwie ekspresji ulega wyłącznie allel od jednego z rodziców.",
          "Na poziomie samej <strong>inicjacji transkrypcji</strong> w eukariotycznym DNA poza podstawowym <strong>promotorem</strong> (zawierającym kasetę TATA, z którą wiążą się podstawowe czynniki transkrypcyjne i polimeraza RNA II) występują także odległe sekwencje regulatorowe: <strong>wzmacniacze (enhancery)</strong> wiążące białka aktywatorowe oraz <strong>wyciszacze (silencery)</strong> wiążące represory. Dzięki białkom pośredniczącym (kompleks mediatora) oraz <strong>wygięciu pętli DNA</strong> odległe o tysiące par zasad enhancery mogą fizycznie kontaktować się z kompleksem promotorowym i wielokrotnie przyspieszać tempo transkrypcji tylko w określonym typie tkanek.",
          "Po zsyntetyzowaniu pre-mRNA zachodzi precyzyjna regulacja <strong>potranskrypcyjna</strong>. Podczas <strong>splicingu alternatywnego</strong> z jednego pierwotnego transkryptu wycinane są wszystkie introny oraz różne zestawy wybranych eksonów (przy zachowaniu ich liniowej kolejności 5' → 3'). Dzięki kombinatoryce eksonów z zaledwie ~20 tysięcy genów człowieka powstaje ponad 100 tysięcy różnych izoform białek o wyspecjalizowanych funkcjach (np. przeciwciała błonowe na limfocytach B vs wydzielnicze z komórek plazmatycznych). Z kolei już wyprodukowane białka podlegają <strong>regulacji potranslacyjnej</strong> przez znakowanie łańcuchem małego białka <strong>ubikwityny</strong>, co kieruje zużyte lub cyklino-zależne białka regulatorowe do kontrolowanej degradacji przez kompleks enzymatyczny <strong>proteasomu</strong>.",
          "Stabilność dojrzałego mRNA i wydajność translacji w cytoplazmie reguluje <strong>interferencja RNA (RNAi)</strong> z udziałem krótkich (~21–23 nukleotydowych) niekodujących cząsteczek RNA włączonych do kompleksu rybonukleoproteinowego <strong>RISC</strong>. Endogenne cząsteczki <strong>miRNA</strong> (powstające z własnych genów jądrowych o strukturze spinki do włosów) łączą się z docelowym mRNA najczęściej z <em>niepełną komplementarnością</em>, co <strong>blokuje rybosomy (hamuje translację)</strong> lub przyspiesza skracanie ogona poli-A i rozkład mRNA. Egzogenne lub powstające z długiego dwuniciowego RNA (np. wirusowego lub laboratoryjnego dsRNA) cząsteczki <strong>siRNA</strong> parują z docelowym mRNA zazwyczaj z <em>pełną komplementarnością</em>, co uruchamia aktywność nukleazową kompleksu RISC prowadzącą do <strong>przecięcia i szybkiej degradacji mRNA</strong>.",
        ],
        comparisonMatrix: {
          title:
            "Wielopoziomowa regulacja ekspresji genów u eukariontów (standard CKE)",
          headers: [
            "Poziom regulacji",
            "Mechanizm / czynnik molekularny",
            "Wpływ na strukturę lub cząsteczkę",
            "Skutek dla ilości białka",
          ],
          rows: [
            [
              "Chromatynowy (epigenetyczny)",
              "Acetylacja histonów przez HAT (vs deacetylacja przez HDAC)",
              "Neutralizacja ładunku + lizyn → luźna euchromatyna (vs zwarta heterochromatyna)",
              "HAT włącza transkrypcję; HDAC ją wycisza",
            ],
            [
              "Chromatynowy (epigenetyczny)",
              "Metylacja cytozyn w wyspach CpG promotora",
              "Przyłączenie –CH₃ blokuje czynniki transkrypcyjne i zagęszcza chromatynę",
              "Trwałe wyciszenie transkrypcji (ciałko Barra, imprinting)",
            ],
            [
              "Transkrypcyjny",
              "Promotor (TATA) + enhancery / silencery + pętla DNA",
              "Kontakt aktywatorów lub represorów z kompleksem polimerazy RNA II",
              "Tkankowo swoiste nasilenie lub zahamowanie inicjacji transkrypcji",
            ],
            [
              "Potranskrypcyjny",
              "Splicing alternatywny pre-mRNA",
              "Wycięcie intronów i łączenie różnych kombinacji eksonów z jednego genu",
              "Powstanie wielu izoform białek (~20 tys. genów → >100 tys. białek)",
            ],
            [
              "Potranskrypcyjny / translacyjny",
              "Interferencja RNA: miRNA lub siRNA + kompleks RISC",
              "Parowanie z mRNA → przecięcie mRNA (siRNA) lub blokada translacji (miRNA)",
              "Wyciszenie ekspresji po transkrypcji (spadek syntezy białka)",
            ],
            [
              "Potranslacyjny",
              "Poliubikwitynacja i proteasom",
              "Znakowanie białka ubikwityną i hydroliza na krótkie peptydy w proteasomie",
              "Szybkie usunięcie aktywnych białek (np. cyklin w cyklu komórkowym)",
            ],
          ],
          caption:
            "Pamiętaj: modyfikacje epigenetyczne NIE zmieniają kolejności nukleotydów w DNA (nie są mutacjami) i mogą być dziedziczone w podziałach mitotycznych.",
        },
        methodologyBox: {
          title:
            "Doświadczenie CKE: Epigenetyczna reaktywacja wyciszonego genu supresorowego nowotworów przez inhibitor metylacji DNA (5-azacytydynę)",
          scenario:
            "W linii komórek ludzkiego raka okrężnicy stwierdzono całkowity brak mRNA i białka p16 (supresora cyklu komórkowego), mimo że sekwencjonowanie potwierdziło brak jakichkolwiek mutacji w tym genie, a analiza promotora wykazała silną hipermetylację wysp CpG. Część hodowli traktowano przez 72 h związkiem hamującym metylotransferazy DNA (5-azacytydyną), a drugą część pozostawiono w samej pożywce.",
          researchProblem:
            "Czy chemiczne zahamowanie metylacji wysp CpG promotora przywraca transkrypcję niezmienionego sekwencyjnie genu supresorowego p16 w badanych komórkach nowotworowych?",
          hypothesis:
            "Dodanie inhibitora metylotransferaz DNA obniży poziom metylacji promotora genu p16 i przywróci syntezę jego mRNA oraz białka, spowalniając podziały komórek nowotworowych.",
          independentVariable:
            "Obecność inhibitora metylotransferaz DNA (5-azacytydyny) w pożywce hodowlanej komórek nowotworowych.",
          dependentVariable:
            "Poziom metylacji wysp CpG promotora p16 oraz stężenie mRNA i białka p16 (a wtórnie tempo proliferacji komórek).",
          controlSetup:
            "Hodowla tej samej linii komórek raka okrężnicy w identycznej pożywce i warunkach inkubacji, ale bez dodatku 5-azacytydyny.",
          expectedConclusion:
            "W grupie z inhibitorem następuje demetylacja wysp CpG promotora, pojawienie się mRNA i białka p16 oraz zahamowanie proliferacji, co dowodzi, że wyciszenie genu miało charakter odwracalny i epigenetyczny, a nie mutacyjny.",
        },
        keyTakeaways: [
          "Epigenetyka zmienia aktywność genów bez zmiany sekwencji nukleotydów DNA: acetylacja histonów (HAT) otwiera euchromatynę (ON), a deacetylacja (HDAC) i metylacja CpG zamykają heterochromatynę (OFF).",
          "Inaktywacja jednego chromosomu X w ciałko Barra (mozaikowatość u samic XX) i piętno rodzicielskie są przykładami fizjologicznej regulacji epigenetycznej.",
          "Splicing alternatywny łączy różne zestawy eksonów z jednego pre-mRNA (zawsze w kolejności 5' → 3'), zwiększając różnorodność białek bez zwiększania liczby genów.",
          "Krótkie RNA (miRNA, siRNA) w kompleksie RISC wyciszają ekspresję po transkrypcji: siRNA przy pełnej komplementarności tnie mRNA, a miRNA przy częściowej hamuje translację.",
          "Zbędne lub regulatorowe białka są oznaczane ubikwityną i degradowane w proteasomach.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Modyfikacje epigenetyczne, takie jak metylacja DNA i acetylacja histonów, wprowadzają trwałe mutacje punktowe w promotorze genu.",
            correctAnswer:
              "Zmiany epigenetyczne <strong>nie zmieniają sekwencji zasad azotowych w DNA (nie są mutacjami)</strong> — modyfikują jedynie chemicznie cytozyny (grupy metylowe) lub ogony histonów (grupy acetylowe), regulując dostępność genu i będąc potencjalnie odwracalnymi.",
            examinerReason:
              "Mylenie regulacji epigenetycznej z mutacją genetyczną lub rekombinacją.",
          },
          {
            wrongAnswer:
              "Splicing alternatywny polega na tym, że jeden odcinek mRNA koduje białko w przód, a potem w tył, lub łączy eksony z różnych chromosomów.",
            correctAnswer:
              "W splicingu alternatywnym wycinane są introny oraz wybrane eksony z <strong>jednego pre-mRNA w stałej kolejności od końca 5' do 3'</strong>, co generuje różne kombinacje eksonów pochodzących z tego samego genu.",
            examinerReason:
              "Błędny opis mechanizmu składania eksonów w zadaniach wyjaśniających, skąd bierze się większa liczba białek niż genów u człowieka.",
          },
          {
            wrongAnswer:
              "Cząsteczki miRNA i siRNA hamują ekspresję genów w jądrze komórkowym, blokując przyłączanie polimerazy RNA II do promotora.",
            correctAnswer:
              "Interferencja RNA z udziałem <strong>miRNA i siRNA w kompleksie RISC</strong> działa na poziomie <strong>potranskrypcyjnym</strong> — wiąże się z gotowym, dojrzałym <strong>mRNA</strong> w cytoplazmie, powodując jego degradację lub blokadę translacji na rybosomach.",
            examinerReason:
              "Przenoszenie mechanizmu działania małych regulatorowych RNA na etap transkrypcji w miejsce degradacji lub blokady translacji mRNA.",
          },
          {
            wrongAnswer:
              "W komórkach somatycznych zdrowej kobiety jeden z dwóch chromosomów X jest usuwany z jądra komórkowego podczas mitozy.",
            correctAnswer:
              "Żaden chromosom X nie jest tracony — jeden z nich ulega losowej, epigenetycznej <strong>kondensacji do heterochromatynowego ciałka Barra</strong>, pozostając fizycznie w jądrze i replikując się przed podziałem komórki.",
            examinerReason:
              "Utożsamianie inaktywacji (kondensacji w heterochromatynę) z fizyczną delecją chromosomu.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m10-l3-tf-1",
            type: "tf",
            statement:
              "Silna hipermetylacja wysp CpG w promotorze genu supresorowego nowotworów prowadzi do zahamowania jego transkrypcji, co może sprzyjać rozwojowi nowotworu mimo braku mutacji w sekwencji kodującej tego genu.",
            isTrue: true,
            explanation:
              "Prawda — epigenetyczne wyciszenie genów supresorowych (np. kontrolujących cykl komórkowy lub naprawę DNA) jest jednym z głównych mechanizmów kancerogenezy.",
          },
          {
            id: "bio-m10-l3-tf-2",
            type: "tf",
            statement:
              "Zjawisko piętna rodzicielskiego polega na całkowitym usunięciu allelu pochodzącego od jednego z rodziców w trakcie zapłodnienia.",
            isTrue: false,
            explanation:
              "Fałsz — oba allele pozostają obecne w diploidalnym genomie zygoty, jednak jeden z nich jest epigenetycznie wyciszony (zwykle przez metylację DNA powstałą podczas gametogenezy), więc ulega ekspresji tylko allel z drugiego chromosomu homologicznego.",
          },
          {
            id: "bio-m10-l3-mcq-1",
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
            id: "bio-m10-l3-open-1",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Liczba genów kodujących białka w genomie człowieka wynosi około 20 tysięcy, natomiast liczba różnych białek syntetyzowanych w ludzkim organizmie wielokrotnie przekracza 100 tysięcy. Wyjaśnij mechanizm powstawania tej różnorodności na poziomie potranskrypcyjnym.",
            modelAnswer:
              "Głównym mechanizmem potranskrypcyjnym jest <strong>splicing alternatywny</strong>, podczas którego z jednego pierwotnego transkryptu (<strong>pre-mRNA</strong>) wycinane są wszystkie introny oraz <strong>różne kombinacje eksonów</strong> w zależności od tkanki lub etapu rozwoju. W efekcie z jednego genu powstaje wiele różnych cząsteczek dojrzałego mRNA, które podczas translacji dają odmienne izoformy białek.",
            rubricChecklist: [
              "wskazano proces splicingu alternatywnego na poziomie obróbki pre-mRNA",
              "wskazano łączenie różnych zestawów/kombinacji eksonów z jednego genu",
              "powiązano powstanie wielu wariantów dojrzałego mRNA z syntezą wielu różnych białek",
            ],
          },
          {
            id: "bio-m10-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Bliźnięta jednojajowe mają identyczną sekwencję DNA, jednak w wieku dorosłym mogą wykazywać różne predyspozycje do chorób metabolicznych lub nowotworowych pod wpływem odmiennego stylu życia (diety, stresu, palenia tytoniu). Wyjaśnij molekularne podłoże tych różnic.",
            modelAnswer:
              "Czynniki środowiskowe modyfikują tzw. epigenom bez zmiany sekwencji nukleotydów DNA poprzez zmianę wzorca <strong>metylacji cytozyn w wyspach CpG promotorów</strong> oraz poziomu <strong>acetylacji/modyfikacji histonów</strong>. Różnice te zmieniają stopień kondensacji chromatyny (euchromatyna vs heterochromatyna) i dostępność genów dla polimerazy RNA II, prowadząc do odmiennej <strong>ekspresji identycznych genów</strong> u obu bliźniąt.",
            rubricChecklist: [
              "wskazano brak zmian w samej sekwencji nukleotydów DNA u bliźniąt jednojajowych",
              "wymieniono konkretne mechanizmy epigenetyczne (metylacja DNA lub acetylacja/modyfikacje histonów)",
              "powiązano wpływ środowiska z odmiennym poziomem transkrypcji i fenotypem w dorosłości",
            ],
          },
          {
            id: "bio-m10-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–2 pkt",
            prompt:
              "U kotek o genotypie heterozygotycznym (XᴬXᵃ, gdzie A daje sierść rudą, a a czarną) sierść ma mozaikowy wzór szylkretowy (łaty rude i czarne), podczas gdy kocury są jednolicie rude lub czarne. Wyjaśnij przyczynę tego zjawiska.",
            modelAnswer:
              "We wczesnym rozwoju zarodkowym w każdej komórce somatycznej samicy (XX) jeden z dwóch chromosomów X ulega <strong>losowej inaktywacji epigenetycznej (kondensacji w heterochromatynowe ciałko Barra)</strong>, a ten wzorzec wyciszenia jest dziedziczony przez potomne klony komórek w mitozie. W efekcie w części płatów skóry aktywny pozostaje allel A (ruda sierść), a w innych allel a (czarna), tworząc <strong>mozaikowatość</strong>; samce XY mają tylko jeden chromosom X, więc u nich ciałko Barra nie powstaje.",
            rubricChecklist: [
              "wskazano losową inaktywację jednego chromosomu X w komórkach somatycznych samic (ciałko Barra)",
              "wskazano dziedziczenie wzorca inaktywacji w podziałach mitotycznych dające klony komórek z różną ekspresją alleli (mozaikowatość)",
              "wyjaśniono brak zjawiska u samców XY obecnością tylko jednego chromosomu X",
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
        estimatedMinutes: 18,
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
          "Trzy poziomy bioróżnorodności, metody ochrony in situ vs ex situ i reintrodukcja, ochrona ścisła (bierna) vs czynna (zatrzymywanie sukcesji wtórnej), hierarchia form ochrony przyrody w Polsce, konwencje (CITES, Ramsar, CBD), fragmentacja i efekt brzegowy, korytarze ekologiczne vs dryf genetyczny oraz gatunki inwazyjne, kluczowe, parasolowe i wskaźnikowe.",
        coreExplanation: [
          "<strong>Różnorodność biologiczna (bioróżnorodność)</strong> obejmuje trzy powiązane poziomy: <strong>genetyczną</strong> (zmienność alleli i pula genowa populacji), <strong>gatunkową</strong> (bogactwo gatunków i ich względna liczebność) oraz <strong>ekosystemową</strong> (różnorodność siedlisk, biocenoz i procesów ekologicznych). Ochronę realizuje się w środowisku naturalnym jako ochronę <strong>in situ</strong> (np. parki narodowe, rezerwaty — chroni całe sieci zależności troficznych i naturalną selekcję) lub poza nim jako ochronę <strong>ex situ</strong> (ogrody botaniczne, zoologiczne, banki nasion i materiału genetycznego), stanowiącą rezerwuar do <strong>reintrodukcji</strong> gatunków wymarłych w naturze (np. przywrócenie żubra w Puszczy Białowieskiej). W obrębie obszarów chronionych stosuje się <strong>ochronę ścisłą (bierną)</strong> — całkowite zaniechanie ingerencji człowieka umożliwiające naturalny przebieg sukcesji i rozkładu drewna — oraz <strong>ochronę czynną</strong> polegającą na celowych zabiegach (koszenie łąk, ekstensywny wypas owiec, usuwanie podrostu krzewów), które hamują <strong>sukcesję wtórną</strong> i ratują światłolubne gatunki siedlisk nieleśnych (muraw kserotermicznych, torfowisk niskich).",
          "Polska ustawa o ochronie przyrody definiuje 10 form ochrony o zróżnicowanym rygorze prawnym. Najwyższą rangę mają <strong>parki narodowe</strong> (w Polsce 23, pow. powyżej 1000 ha, ochrona całości przyrody i walorów krajobrazowych, zakaz gospodarki komercyjnej) oraz <strong>rezerwaty przyrody</strong> (mniejsze obiekty o wysokim rygorze powołane dla ochrony konkretnych ekosystemów lub gatunków, np. torfowiskowe, stepowe, faunistyczne). Kolejne stopnie to <strong>parki krajobrazowe</strong> i <strong>obszary chronionego krajobrazu</strong> (godzące ochronę ze zrównoważoną gospodarką rolną i leśną), unijna sieć <strong>Natura 2000</strong> — dzielona na <strong>SOO</strong> (Specjalne Obszary Ochrony Siedlisk) i <strong>OSO</strong> (Obszary Specjalnej Ochrony Ptaków) — <strong>ochrona gatunkowa</strong> roślin, zwierząt i grzybów (ścisła i częściowa) oraz formy indywidualne: <strong>pomniki przyrody</strong> (np. wiekowe drzewa, głazy narzutowe, jaskinie), stanowiska dokumentacyjne, użytki ekologiczne i zespoły przyrodniczo-krajobrazowe.",
          "Na poziomie międzynarodowym ochronę wspierają trzy fundamentalne porozumienia: <strong>CITES (Konwencja Waszyngtońska)</strong> regulująca lub całkowicie zakazująca międzynarodowego handlu zagrożonymi gatunkami dzikiej fauny i flory oraz wytworzonymi z nich produktami (np. kością słoniową, storczykami, koralowcami), <strong>Konwencja Ramsar</strong> chroniąca cenne <strong>obszary wodno-błotne</strong> będące ostojami ptactwa wodno-błotnego (w Polsce m.in. Biebrzański Park Narodowy i Stawy Milickie) oraz <strong>Konwencja o różnorodności biologicznej (CBD)</strong> zobowiązująca państwa do ochrony wszystkich trzech poziomów bioróżnorodności i zrównoważonego użytkowania zasobów.",
          "Najgroźniejszym współczesnym zagrożeniem obok bezpośredniego niszczenia siedlisk jest ich <strong>fragmentacja</strong> (np. przez sieć autostrad i zabudowę). Dzieląc duży kompleks na małe płaty, fragmentacja nasila niekorzystny <strong>efekt brzegowy</strong> (zmianę mikroklimatu na skraju lasu — wyższą temperaturę, silniejszy wiatr, wysychanie i wnikanie drapieżników z zewnątrz) oraz izoluje lokalne populacje, co uruchamia <strong>efekt wąskiego gardła, dryf genetyczny i chów wsobny (depresję wsobną)</strong>. Przeciwdziała temu zachowanie ciągłości <strong>korytarzy ekologicznych</strong> i budowa przejść dla zwierząt (zielonych mostów), które przywracają migrację i przepływ genów. Równie groźne są <strong>gatunki obce i inwazyjne</strong> (np. barszcz Sosnowskiego, rdestowiec ostrokończysty, norka amerykańska, rak pręgowany), które pozbawione naturalnych wrogów i chorób wygrywają konkurencję (zasada wypierania konkurencyjnego Gausego) i wypierają gatunki rodzime.",
          "W praktycznym planowaniu ochrony przyrody wykorzystuje się trzy pojęcia funkcjonalne gatunków. <strong>Gatunek parasolowy</strong> (np. żubr, ryś, wilk, głuszec) wymaga rozległych, mało przekształconych siedlisk o dużej powierzchni — chroniąc jego areał, automatycznie zabezpiecza się tysiące mniej wymagających gatunków współwystępujących. <strong>Gatunek kluczowy</strong> (np. bóbr europejski budujący tamy i rozlewiska, wydra jako drapieżnik szczytowy) wywiera nieproporcjonalnie duży wpływ na strukturę troficzną i fizyczną ekosystemu w stosunku do swojej biomasy. Z kolei <strong>gatunki wskaźnikowe (bioindykatory)</strong> (np. porosty o różnej wrażliwości na SO₂, pstrąg potokowy w czystych wodach natlenionych) informują o stanie i czystości środowiska na podstawie swojej obecności lub braku.",
        ],
        comparisonMatrix: {
          title:
            "Wybrane formy ochrony przyrody w Polsce i konwencje międzynarodowe (standard CKE)",
          headers: [
            "Forma ochrony / konwencja",
            "Zasięg i główny przedmiot ochrony",
            "Rygor i dopuszczalna działalność człowieka",
            "Przykłady zastosowania i kluczowe pojęcie CKE",
          ],
          rows: [
            [
              "Park narodowy (in situ)",
              "Najwyższa forma krajowa; ≥1000 ha, cały zespół przyrodniczo-krajobrazowy",
              "Bardzo wysoki rygor (strefy ochrony ścisłej, czynnej i krajobrazowej)",
              "Białowieski PN, Biebrzański PN; 23 parki narodowe w Polsce",
            ],
            [
              "Rezerwat przyrody (in situ)",
              "Wybrany cenny ekosystem, fragment siedliska lub stanowisko gatunku",
              "Wysoki rygor; możliwa ochrona bierna lub czynna (np. koszenie)",
              "Rezerwat stepowy/murawowy (ochrona czynna przeciw sukcesji wtórnej)",
            ],
            [
              "Sieć Natura 2000 (SOO i OSO)",
              "System UE chroniący konkretne siedliska przyrodnicze (SOO) i ptaki (OSO)",
              "Zakaz znaczącego pogorszenia stanu przedmiotów ochrony (ocena oddziaływania)",
              "Dolina Biebrzy, Puszcza Knyszyńska; dopuszcza rolnictwo ekstensywne",
            ],
            [
              "Park krajobrazowy i pomnik przyrody",
              "Park: duże walory krajobrazowe; Pomnik: pojedyncze twory przyrody",
              "Umiarkowany (park krajobrazowy dopuszcza gospodarkę i turystykę)",
              "Stare dęby, głazy narzutowe, jaskinie jako pomniki przyrody",
            ],
            [
              "Ochrona ex situ (banki genów, ZOO)",
              "Osobniki, nasiona, zarodki i gamety przechowywane poza siedliskiem",
              "Pełna kontrola warunków laboratoryjnych / hodowlanych",
              "Baza do reintrodukcji gatunków krytycznie zagrożonych (np. żubr)",
            ],
            [
              "Konwencje: CITES / Ramsar / CBD",
              "CITES: handel gatunkami; Ramsar: mokradła; CBD: cała bioróżnorodność",
              "Międzynarodowe zobowiązania celne i planistyczne państw-stron",
              "Kontrola przewozu kości słoniowej/storczyków (CITES), torfowisk (Ramsar)",
            ],
          ],
          caption:
            "Ochrona ścisła (bierna) zakłada brak ingerencji (dobre dla lasów naturalnych), natomiast ochrona czynna (koszenie, wypas) jest konieczna do utrzymania łąk, muraw i torfowisk przed zarośnięciem.",
        },
        methodologyBox: {
          title:
            "Doświadczenie CKE: Wpływ ochrony czynnej (koszenia) vs ochrony biernej na bioróżnorodność światłolubnych storczyków na łące zmiennowilgotnej",
          scenario:
            "Cenny fragment łąki z populacją storczyka kukułki szerokolistnej podzielono na dwie przyległe powierzchnie badawcze o identycznych warunkach glebowych i wodnych. Na poletku I prowadzono coroczne późnoletnie koszenie z usunięciem biomasy (ochrona czynna), a poletko II wyłączono całkowicie z jakiegokolwiek użytkowania (ochrona bierna) przez 8 lat.",
          researchProblem:
            "Czy coroczne późnoletnie koszenie z usuwaniem pokosu (ochrona czynna) utrzymuje wyższe zagęszczenie światłolubnych storczyków i ogranicza zarastanie łąki w porównaniu z ochroną bierną?",
          hypothesis:
            "Na poletku koszonym corocznie liczebność pędów kwitnących storczyków utrzyma się na wysokim poziomie dzięki lepszemu dostępowi światła do dna łąki, podczas gdy na poletku objętym ochroną bierną nastąpi sukcesja wtórna i wyparcie storczyków.",
          independentVariable:
            "Sposób gospodarowania na poletku (coroczne późnoletnie koszenie z wywozem biomasy vs brak zabiegów — ochrona bierna).",
          dependentVariable:
            "Liczba osobników storczyków na m², wysokość pokrycia przez krzewy/drzewa (%) oraz natężenie światła docierającego do poziomu gruntu.",
          controlSetup:
            "Poletko II pozostawione bez ingerencji człowieka (ochrona bierna), odzwierciedlające naturalny bieg sukcesji wtórnej na tym samym typie gleby i w tym samym mikroklimacie.",
          expectedConclusion:
            "Na poletku niekoszonym odkładająca się wojłokowata ściółka oraz szybki rozwój wierzb i brzóz (sukcesja wtórna) odcinają światło przy gruncie, powodując gwałtowny spadek liczebności storczyków, co potwierdza niezbędność ochrony czynnej dla ekosystemów nieleśnych.",
        },
        keyTakeaways: [
          "Ochrona czynna (koszenie, wypas, usuwanie samosiejek) celowo zatrzymuje sukcesję wtórną, aby uratować światłolubne gatunki łąk, muraw kserotermicznych i torfowisk niskich.",
          "Ochrona in situ zabezpiecza gatunek wraz z jego naturalnym siedliskiem i relacjami ekologicznymi; ex situ (banki nasion, ZOO, ogrody botaniczne) służy jako rezerwa genetyczna i baza do reintrodukcji.",
          "CITES = kontrola międzynarodowego handlu gatunkami zagrożonymi; Ramsar = ochrona obszarów wodno-błotnych; Natura 2000 = sieć UE (ostoje siedliskowe SOO i ptasie OSO).",
          "Fragmentacja siedlisk nasila efekt brzegowy, izolację oraz dryf genetyczny i depresję wsobną; łagodzą ją korytarze ekologiczne umożliwiające przepływ genów.",
          "Gatunek parasolowy (np. ryś, żubr) chroni swoim dużym areałem inne gatunki, gatunek kluczowy (np. bóbr) kształtuje strukturę ekosystemu, a inwazyjny (np. barszcz Sosnowskiego) wypiera florę/faunę rodzimą.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W każdym parku narodowym i rezerwacie przyrody obowiązuje wyłącznie ochrona ścisła zakazująca jakiejkolwiek działalności ludzkiej na jego terenie.",
            correctAnswer:
              "W parkach narodowych i rezerwatach wyznacza się strefy ochrony <strong>ścisłej, czynnej i krajobrazowej</strong>; wiele cennych siedlisk (np. storczykowe łąki, murawy kserotermiczne) wyginęłoby bez <strong>ochrony czynnej</strong> (koszenia lub wypasu) hamującej sukcesję leśną.",
            examinerReason:
              "Mylenie reżimu parku narodowego jako całości ze strefą ochrony ścisłej.",
          },
          {
            wrongAnswer:
              "Gatunki inwazyjne zwiększają lokalną bioróżnorodność ekosystemu na stałe, ponieważ dodają nowy gatunek do listy występującej flory lub fauny.",
            correctAnswer:
              "Gatunki inwazyjne <strong>drastycznie obniżają bioróżnorodność rodzimą</strong>, ponieważ pozbawione naturalnych wrogów i pasożytów wygrywają konkurencję (<strong>zasada Gausego</strong>) lub przekształcają siedlisko, prowadząc do wymierania wielu gatunków rodzimych.",
            examinerReason:
              "Pozornie logiczne założenie „+1 gatunek = wyższa bioróżnorodność” bez uwzględnienia wypierania wielogatunkowych zespołów rodzimych.",
          },
          {
            wrongAnswer:
              "Każdy mały płat lasu pozostały po wycince lub rozcięciu autostradą zachowuje dokładnie taki sam mikroklimat i skład gatunkowy w całym swoim wnętrzu.",
            correctAnswer:
              "Rozdrobnienie siedliska nasila <strong>efekt brzegowy</strong> (silniejsze nasłonecznienie, wiatr, wysychanie i presję drapieżników od krawędzi), przez co w małych płatach zanika bezpieczna strefa wnętrza dla gatunków wrażliwych.",
            examinerReason:
              "Pomijanie konsekwencji ekologicznych stosunku obwodu do powierzchni po fragmentacji siedliska.",
          },
          {
            wrongAnswer:
              "Konwencja CITES zajmuje się wyłącznie wyznaczaniem rezerwatów na terenach podmokłych w Europie.",
            correctAnswer:
              "<strong>CITES (Konwencja Waszyngtońska)</strong> reguluje <strong>międzynarodowy handel dzikimi gatunkami zagrożonymi</strong> i produktami z nich (np. na przejściach granicznych), natomiast za ochronę mokradeł odpowiada <strong>Konwencja Ramsar</strong>, a sieć siedliskowo-ptasią UE tworzy <strong>Natura 2000</strong>.",
            examinerReason:
              "Mylenie zakresu przedmiotowego głównych konwencji i sieci ochrony przyrody.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m10-l4-tf-1",
            type: "tf",
            statement:
              "Tworzenie korytarzy ekologicznych oraz zielonych mostów nad autostradami przeciwdziała skutkom fragmentacji siedlisk, ponieważ umożliwia migrację osobników i przepływ genów między rozdzielonymi populacjami.",
            isTrue: true,
            explanation:
              "Prawda — przepływ genów zapobiega izolacji genetycznej, dryfowi genetycznemu i depresji wsobnej w małych populacjach.",
          },
          {
            id: "bio-m10-l4-tf-2",
            type: "tf",
            statement:
              "Zbudowanie przez bobra europejskiego tamy na leśnym potoku, tworzącej rozlewiska zmieniające warunki bytowania płazów, bezkręgowców wodnych i ptaków, jest przykładem działania gatunku wskaźnikowego.",
            isTrue: false,
            explanation:
              "Fałsz — bóbr kształtuje strukturę fizyczną całego ekosystemu nieproporcjonalnie silnie w stosunku do swojej biomasy, więc jest podręcznikowym przykładem gatunku kluczowego (inżyniera ekosystemu), a nie wskaźnikowego.",
          },
          {
            id: "bio-m10-l4-mcq-1",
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
            id: "bio-m10-l4-open-1",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Na łące objętej rezerwatem przyrody zaniechano tradycyjnego koszenia i wypasu bydła, obejmując ją ochroną ścisłą. Po 15 latach populacje rzadkich storczyków i motyli modraszków niemal całkowicie wyginęły. Wyjaśnij ekologiczną przyczynę tego zjawiska oraz zaproponuj właściwą formę ochrony.",
            modelAnswer:
              "Zaprzestanie koszenia i wypasu uruchomiło na łące <strong>sukcesję wtórną</strong> — siedlisko zaczęły zarastać wysokie trawy, krzewy i samosiejki drzew, co zacieniło podłoże i wyparło światłolubne storczyki oraz rośliny żywicielskie gąsienic modraszków. Aby utrzymać ten ekosystem nieleśny, należy wprowadzić <strong>ochronę czynną</strong> polegającą na regularnym, okresowym koszeniu łąki (z usuwaniem biomasy) lub ekstensywnym wypasie.",
            rubricChecklist: [
              "wskazano zajście sukcesji wtórnej (zarastanie łąki przez krzewy/drzewa i wysokie trawy po zaprzestaniu użytkowania)",
              "powiązano zacienienie/zmianę warunków siedliskowych z wyparciem światłolubnych storczyków lub roślin żywicielskich motyli",
              "zaproponowano ochronę czynną (np. okresowe koszenie z wywozem biomasy lub wypas)",
            ],
          },
          {
            id: "bio-m10-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Rozbudowa ogrodzonej autostrady przecięła kompleks leśny na dwie odizolowane części zamieszkałe przez niewielką populację rysiów. Wyjaśnij, dlaczego bez budowy przejść dla zwierząt (zielonych mostów) grozi jej spadek różnorodności genetycznej i wyginięcie.",
            modelAnswer:
              "Odcięcie migracji między fragmentami lasu znosi <strong>przepływ genów</strong> i zmniejsza efektywną liczebność każdej z odizolowanych podpopulacji. W małych, zamkniętych grupach nasilają się losowe wahania częstości alleli (<strong>dryf genetyczny</strong>) oraz kojarzenie osobników spokrewnionych (<strong>chów wsobny / depresja wsobna</strong>), co prowadzi do ujawniania się szkodliwych alleli recesywnych, spadku dostosowania i ryzyka wymarcia.",
            rubricChecklist: [
              "wskazano zablokowanie migracji i przepływu genów między rozdzielonymi fragmentami",
              "wskazano nasilenie dryfu genetycznego i/lub chowu wsobnego (depresji wsobnej) w małej populacji",
              "powiązano spadek zmienności genetycznej z obniżeniem dostosowania i ryzykiem wyginięcia",
            ],
          },
          {
            id: "bio-m10-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Uzasadnij, dlaczego norka amerykańska (Neogale vison) lub barszcz Sosnowskiego stanowią w Polsce poważne zagrożenie dla bioróżnorodności, oraz wskaż, dlaczego objęcie żubra lub rysia ochroną w rozległym obszarze chronionym nazywa się działaniem na rzecz gatunku parasolowego.",
            modelAnswer:
              "<strong>Gatunki inwazyjne</strong> (norka amerykańska, barszcz Sosnowskiego) w nowym środowisku nie mają wyspecjalizowanych naturalnych wrogów ani patogenów i szybko się rozmnażają, wskutek czego <strong>wypierają gatunki rodzime przez konkurencję</strong> (zasada Gausego) lub drapieżnictwo, zubażając lokalną sieć troficzną. Z kolei <strong>gatunek parasolowy</strong> (żubr, ryś) wymaga wielkich, niezaburzonych obszarów siedliskowych — chroniąc jego terytorium, automatycznie chroni się setki mniejszych gatunków dzielących ten sam ekosystem.",
            rubricChecklist: [
              "wskazano brak naturalnych wrogów/ograniczników u gatunku inwazyjnego i wypieranie konkurencyjne/drapieżnicze gatunków rodzimych",
              "wskazano wysokie wymagania przestrzenne/siedliskowe gatunku parasolowego",
              "wyjaśniono, że ochrona dużego areału gatunku parasolowego zabezpiecza jednocześnie inne współwystępujące gatunki",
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
