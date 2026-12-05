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

export const BIO_MODULY_7_8: SportNotesModule[] = [
  {
    id: "bio-mod-7",
    title: "Moduł 7: Anatomia i Fizjologia Człowieka — cz. 2: Regulacja i Rozród",
    isFreePreview: false,
    lessons: [
      makeBioLesson({
        id: "bio-m7-l1",
        title:
          "Układ nerwowy: potencjał spoczynkowy i czynnościowy, synapsa chemiczna, łuk odruchowy oraz antagonizm układu autonomicznego",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 3–5 pkt + Atlas 3D",
        isFreePreview: false,
        figureId: "fig-bio-synapsa-chemiczna",
        atlasDeepLink: {
          label: "Otwórz Atlas 3D — mózgowie, rdzeń kręgowy i nerwy obwodowe",
          href: "/atlas",
        },
        relatedTheoryPath:
          "/theory/biologia/bio3-czesc-108-budowa-i-dzialanie-ukladu-nerwowego-synapsy",
        relatedChapter: {
          label: "Układ nerwowy i synapsy chemiczne (Biologia na czasie 3)",
          href: "/theory/biologia/bio3-czesc-108-budowa-i-dzialanie-ukladu-nerwowego-synapsy",
        },
        summary:
          "Ruch jonów Na⁺ i K⁺ w polaryzacji i depolaryzacji aksonu (zasada „wszystko albo nic”, skokowe przewodzenie na przewężeniach Ranviera), synapsa pobudzająca vs hamująca oraz łuk odruchowy i układ współczulny/przywspółczulny.",
        coreExplanation: [
          "W stanie spoczynku wnętrze aksonu ma potencjał ok. <strong>−70 mV</strong> dzięki ciągłej aktywności <strong>pompy sodowo-potasowej</strong> (3 Na⁺ na zewnątrz, 2 K⁺ do wnętrza kosztem ATP) oraz stałej ucieczce K⁺ przez kanały spoczynkowe i dużym anionom białkowym w aksoplazmie. Przekroczenie progu pobudliwości otwiera napięciozależne kanały <strong>Na⁺</strong> — gwałtowny napływ Na⁺ do wnętrza odwraca polaryzację (<strong>depolaryzacja</strong> do ok. +35 mV, zasada „wszystko albo nic”). Następnie kanały Na⁺ inaktywują się, a otwarcie kanałów <strong>K⁺</strong> powoduje wypływ K⁺ i powrót ładunku ujemnego (<strong>repolaryzacja</strong> i przejściowa <strong>hiperpolaryzacja</strong>, zapewniająca okres refrakcji i jednokierunkowość impulsu). W aksonach z <strong>osłonką mielinową</strong> (komórki Schwanna w obwodowym lub oligodendrocyty w ośrodkowym) depolaryzacja przeskakuje wyłącznie w <strong>przewężeniach Ranviera</strong> (przewodzenie skokowe znacznie szybsze niż ciągłe).",
          "W <strong>synapsie chemicznej</strong> impuls docierający do kolbki presynaptycznej otwiera napięciozależne kanały <strong>Ca²⁺</strong> — napływ Ca²⁺ wywołuje fuzję pęcherzyków z błoną i <strong>egzocytozę neuroprzekaźnika</strong> do szczeliny synaptycznej. Związanie neuroprzekaźnika z receptorem błony postsynaptycznej otwiera kanały <strong>Na⁺</strong> (depolaryzacja — synapsa <em>pobudzająca</em>, np. acetylocholina w płytce mięśniowej) albo kanały <strong>Cl⁻</strong> lub K⁺ (hiperpolaryzacja — synapsa <em>hamująca</em>, np. GABA). Przekaz jest zawsze jednokierunkowy, ponieważ pęcherzyki z mediatorem występują tylko po stronie presynaptycznej, a receptory po postsynaptycznej.",
          "<strong>Łuk odruchowy</strong> tworzą kolejno: receptor → neuron czuciowy (dośrodkowy, wchodzi do rdzenia kręgowego <strong>korzeniem grzbietowym</strong> — ciało komórki leży w zwoju międzykręgowym) → ośrodek w istocie szarej rdzenia/mózgowia (neuron pośredniczący lub bezpośrednia synapsa w odruchu kolanowym) → neuron ruchowy (odśrodkowy, wychodzi <strong>korzeniem brzusznym</strong>) → efektor (mięsień lub gruczoł). W autonomicznym układzie nerwowym część <strong>współczulna</strong> („walka lub ucieczka”, noradrenalina na efektorze) przyspiesza akcję serca, rozszerza oskrzela i źrenice oraz hamuje trawienie, natomiast <strong>przywspółczulna</strong> (acetylocholina, nerw błędny X) zwalnia akcję serca, zwęża źrenice i pobudza perystaltykę oraz wydzielanie gruczołów trawiennych.",
        ],
        keyTakeaways: [
          "Podczas depolaryzacji gwałtownie otwierają się kanały dla Na⁺ (napływ do komórki), a podczas repolaryzacji otwarte są kanały K⁺ (wypływ z komórki).",
          "Jony Ca²⁺ wnikają po stronie PRESYNAPTYCZNEJ, inicjując egzocytozę pęcherzyków synaptycznych — bez Ca²⁺ w płynie zewnątrzkomórkowym przewodzenie w synapsie chemicznej ustaje.",
          "Korzenie grzbietowe rdzenia kręgowego zawierają włókna czuciowe, a korzenie brzuszne — włókna ruchowe.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Otwarcie napięciozależnych kanałów sodowych po zadziałaniu bodźca zachodzi przy udziale pompy Na⁺/K⁺ zużywającej bezpośrednio ATP na samą depolaryzację.",
            correctAnswer:
              "Depolaryzacja i repolaryzacja są bierną dyfuzją jonów Na⁺ i K⁺ przez kanały jonowe zgodnie z gradientem elektrochemicznym (ATP jest zużywane przez pompę Na⁺/K⁺ do odbudowy i utrzymania gradientu spoczynkowego).",
            examinerReason:
              "Mylenie biernego przepływu przez kanały bramkowane napięciem w trakcie potencjału czynnościowego z aktywną pompą jonową.",
          },
          {
            wrongAnswer:
              "Acetylocholinesteraza rozkłada acetylocholinę po stronie presynaptycznej przed jej uwolnieniem, aby zwiększyć siłę impulsu.",
            correctAnswer:
              "Acetylocholinesteraza rozkłada acetylocholinę już w szczelinie synaptycznej po przekazaniu pobudzenia na błonę postsynaptyczną, co kończy sygnał i zapobiega ciągłemu skurczowi lub nadpobudliwości.",
            examinerReason:
              "Błędne rozumienie funkcji enzymu kończącego transmisję synaptyczną (np. mechanizm działania bojowych środków paralityczno-drgawkowych lub pestycydów fosforoorganicznych).",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m7-l1-tf",
            type: "tf",
            statement:
              "Uszkodzenie osłonek mielinowych (demielinizacja, np. w stwardnieniu rozsianym) spowalnia lub blokuje przewodzenie impulsów nerwowych, ponieważ uniemożliwia przewodzenie skokowe między przewężeniami Ranviera.",
            isTrue: true,
            explanation:
              "Prawda — brak izolacji lipidowej powoduje rozpraszanie prądów lokalnych na całej długości błony aksonu i znaczny spadek szybkości przewodzenia.",
          },
          {
            id: "bio-m7-l1-mcq",
            type: "mcq",
            question:
              "Toksyna tężcowa lub jad pająka latrodecta zaburza egzocytozę neuroprzekaźnika z zakończenia presynaptycznego, a kurara blokuje receptory acetylocholinowe na błonie komórki mięśniowej. Które stwierdzenie opisuje bezpośredni efekt działania kurary?",
            options: [
              "Jony Na⁺ nie napływają do sarkolemy i nie dochodzi do depolaryzacji oraz skurczu mięśnia (porażenie wiotkie).",
              "Kanały Ca²⁺ w kolbce presynaptycznej pozostają stale otwarte, powodując skurcz tężcowy.",
              "W aksonie motoneuronu zostaje zablokowana pompa sodowo-potasowa podczas potencjału spoczynkowego.",
              "W mięśniu dochodzi do ciągłego uwalniania acetylocholiny bez rozkładu przez esterazę.",
            ],
            correctIndex: 0,
            explanation:
              "Kurara jako kompetycyjny antagonista receptora nikotynowego na płytce motorycznej blokuje dostęp acetylocholiny, więc kanały Na⁺ mięśnia nie otwierają się i mięsień ulega zwiotczeniu.",
          },
          {
            id: "bio-m7-l1-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij, dlaczego w synapsie chemicznej impuls nerwowy może przemieszczać się wyłącznie w jednym kierunku (od neuronu presynaptycznego do postsynaptycznego).",
            modelAnswer:
              "Pęcherzyki synaptyczne zawierające neuroprzekaźnik (oraz mechanizm jego egzocytozy zależny od Ca²⁺) znajdują się wyłącznie w kolbce aksonalnej błony presynaptycznej, natomiast swoiste białkowe receptory dla neuroprzekaźnika są wbudowane wyłącznie w błonę postsynaptyczną.",
            rubricChecklist: [
              "wskazano lokalizację pęcherzyków z neuroprzekaźnikiem wyłącznie po stronie presynaptycznej",
              "wskazano obecność swoistych receptorów neuroprzekaźnika wyłącznie na błonie postsynaptycznej",
              "powiązano tę asymetrię budowy z brakiem możliwości wywołania sygnału w odwrotnym kierunku",
            ],
          },
        ],
        audioSummaryScript:
          "Zapamiętaj kolejność jonów w potencjale czynnościowym neuronu. Spoczynkowe minus siedemdziesiąt miliwoltów utrzymuje pompa sodowo-potasowa oraz wyciek potasu. Przekroczenie progu otwiera kanały sodowe: sód wpływa do wnętrza, wywołując depolaryzację. Chwilę potem kanały potasowe otwierają się, a potas wypływa na zewnątrz, przywracając ładunek ujemny w repolaryzacji. W osłonce mielinowej impuls przeskakuje wyłącznie między przewężeniami Ranviera. Na końcu aksonu w synapsie chemicznej napływ jonów wapnia do kolbki presynaptycznej uruchamia egzocytozę pęcherzyków z neuroprzekaźnikiem, który otwiera kanały na błonie postsynaptycznej — dlatego przekaz idzie tylko w jedną stronę.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2024 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2024-maj-f2023",
            taskHint:
              "Zad. 4: potencjał czynnościowy neuronu, pompy i kanały jonowe Na⁺/K⁺",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2023 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2023-maj-f2023",
            taskHint:
              "Zad. 12: złącze nerwowo-mięśniowe, acetylocholina i mechanizm toksyn",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m7-l2",
        title:
          "Narządy zmysłów: akomodacja soczewki i fotorecepcja w siatkówce oka oraz przewodzenie dźwięku i równowaga w uchu",
        estimatedMinutes: 13,
        examWeightLabel: "Pewniak CKE • 2–4 pkt + Atlas 3D",
        isFreePreview: false,
        figureId: "fig-anat-rdzen-odruch",
        atlasDeepLink: {
          label: "Otwórz Atlas 3D — narządy głowy, gałka oczna i ucho wewnętrzne",
          href: "/atlas",
        },
        relatedTheoryPath:
          "/theory/biologia/bio3-czesc-122-narzady-zmyslow-u-zwierzat-sluch-rownowaga-i-wzrok",
        relatedChapter: {
          label: "Narządy zmysłów: słuch, równowaga i wzrok (Biologia na czasie 3)",
          href: "/theory/biologia/bio3-czesc-122-narzady-zmyslow-u-zwierzat-sluch-rownowaga-i-wzrok",
        },
        summary:
          "Mechanizm akomodacji (mięsień rzęskowy i więzadła obwódkowe), budowa siatkówki (pręciki vs czopki, plamka żółta i tarcza nerwu wzrokowego), korekcja wad wzroku oraz narząd Cortiego i błędnik błoniasty.",
        coreExplanation: [
          "Podczas <strong>akomodacji oka</strong> do widzenia z bliska okrężny <strong>mięsień rzęskowy ulega skurczowi</strong> (zmniejsza średnicę pierścienia), przez co więzadła obwódkowe (więzadełka Zinna) ulegają <strong>rozluźnieniu</strong>, a elastyczna <strong>soczewka staje się bardziej wypukła</strong> (silniej załamuje promienie na siatkówkę). Przy patrzeniu w dal mięsień rzęskowy się rozkurcza, więzadła napinają się, spłaszczając soczewkę. Krótkowzroczność (obraz przed siatkówką) koryguje soczewka rozpraszająca (dwuwklęsła), a dalekowzroczność (obraz za siatkówką) — soczewka skupiająca (dwuwypukła).",
          "W <strong>siatkówce</strong> światło przechodzi przez warstwę komórek zwojowych i dwubiegunowych zanim dotrze do fotoreceptorów przy naczyniówce: <strong>pręciki</strong> (barwnik <em>rodopsyna</em> z retinalem — pochodną witaminy A i opsyną) cechuje ogromna czułość (widzenie skotopowe, w półmroku, bez barw, z dużą zbieżnością do komórek dwubiegunowych), natomiast <strong>czopki</strong> (trzy typy jodopsyn dla barw RGB, skupione głównie w dołku środkowym plamki żółtej) odpowiadają za widzenie ostre i barwne w jasnym świetle. Miejsce wyjścia nerwu wzrokowego (tarcza — <em>plamka ślepa</em>) nie zawiera fotoreceptorów.",
          "W <strong>uchu</strong> fala dźwiękowa wprawia w drgania błonę bębenkową i trzy <strong>kosteczki słuchowe ucha środkowego</strong> (młoteczek, kowadełko, strzemiączko — wzmacniają amplitudę ciśnienia), które przez okienko owalne pobudzają przychłonkę w <strong>ślimaku</strong> ucha wewnętrznego. Ruch błony podstawnej ugina rzęski mechanoreceptorowych komórek słuchowych w <strong>narządzie Cortiego</strong> o nakrywającą je błonę nakrywkową (otwarcie kanałów kationowych i depolaryzacja). Narządem równowagi są trzy <strong>kanały półkoliste</strong> (rejestrują przyspieszenia kątowe — ruchy obrotowe głowy) oraz woreczek i łagiewka z kamyczkami błędnikowymi/otolitami (przyspieszenia liniowe i położenie względem siły ciężkości).",
        ],
        keyTakeaways: [
          "Widzenie z bliska = skurcz mięśnia rzęskowego → rozluźnienie więzadełek soczewki → uwypuklenie soczewki.",
          "Niedobór witaminy A upośledza regenerację retinalu w rodopsynie pręcików, prowadząc do ślepoty zmierzchowej („kurzej ślepoty”).",
          "Receptory słuchu leżą w ślimaku (narząd Cortiego), a receptory równowagi w kanałach półkolistych, woreczku i łagiewce; trąbka Eustachiusza ucha środkowego wyrównuje ciśnienie z gardłem.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Aby obejrzeć tekst książki z bliska, mięsień rzęskowy rozkurcza się i mocniej naciąga soczewkę na boki, czyniąc ją grubszą.",
            correctAnswer:
              "Oglądanie bliskich przedmiotów wymaga skurczu okrężnego mięśnia rzęskowego, co zmniejsza napięcie więzadełek utrzymujących soczewkę i pozwala jej elastycznie zwiększyć wypukłość.",
            examinerReason:
              "Okrężna geometria mięśnia rzęskowego: skurcz zacieśnia obwód i ZMNIEJSZA naprężenie więzadełek, dokładnie odwrotnie niż intuicja liniowa.",
          },
          {
            wrongAnswer:
              "Światło padające do oka najpierw uderza bezpośrednio w warstwę pręcików i czopków, zanim dotrze do komórek nerwowych siatkówki.",
            correctAnswer:
              "Siatkówka kręgowców ma budowę odwróconą: światło musi przejść przez warstwę komórek zwojowych i dwubiegunowych, aby pobudzić zewnętrzne segmenty pręcików i czopków skierowane w stronę warstwy barwnikowej.",
            examinerReason:
              "Znajomość odwróconego układu warstw siatkówki była wprost sprawdzana na rysunkach schematycznych CKE (Maj 2019).",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m7-l2-tf",
            type: "tf",
            statement:
              "W plamce żółtej (a szczególnie w jej dołku środkowym) dominują gęsto upakowane czopki połączone niemal indywidualnie z neuronami dwubiegunowymi, co zapewnia największą ostrość wzroku i rozpoznawanie barw.",
            isTrue: true,
            explanation:
              "Prawda — niska konwergencja (brak uśredniania sygnału z wielu fotoreceptorów) w dołku środkowym maksymalizuje rozdzielczość widzenia dziennego.",
          },
          {
            id: "bio-m7-l2-mcq",
            type: "mcq",
            question:
              "Które struktury ucha wewnętrznego odpowiadają bezpośrednio za wykrycie przyspieszenia liniowego (np. ruszania windą w górę) i położenia głowy względem siły grawitacji?",
            options: [
              "Narząd Cortiego na błonie podstawnej ślimaka.",
              "Woreczek i łagiewka z komórkami rzęsatymi i kryształkami węglanu wapnia (otolitami).",
              "Młoteczek, kowadełko i strzemiączko w uchu środkowym.",
              "Trąbka słuchowa (Eustachiusza) łącząca jamę bębenkową z gardłem.",
            ],
            correctIndex: 1,
            explanation:
              "Przesunięcie galaretowatej błony obciążonej otolitami w woreczku i łagiewce ugina rzęski receptorów przy ruchu liniowym i pochyleniu głowy; kanały półkoliste wykrywają ruch obrotowy.",
          },
          {
            id: "bio-m7-l2-open",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wykaż związek między obecnością barwnika melaniny w warstwie barwnikowej siatkówki oka a ostrością widzenia w jasnym świetle.",
            modelAnswer:
              "Melanina pochłania światło, które przeszło obok fotoreceptorów, zapobiegając jego rozproszeniu i odbiciu wstecznemu wewnątrz gałki ocznej, dzięki czemu obraz na siatkówce pozostaje wyraźny i ostry.",
            rubricChecklist: [
              "wskazano pochłanianie nadmiaru / rozproszonego światła przez melaninę",
              "wskazano zapobieganie odbiciom światła wewnątrz gałki ocznej na siatkówce",
              "powiązano brak rozproszenia światła z większą ostrością i kontrastem obrazu",
            ],
          },
        ],
        audioSummaryScript:
          "Zapamiętaj mechanizm akomodacji oraz parę wzrok–słuch. Gdy patrzysz z bliska, okrężny mięsień rzęskowy kurczy się, dzięki czemu zwalnia napięcie więzadełek i sprężysta soczewka zaokrągla się, silniej załamując promienie. Krótkowidza ratuje soczewka rozpraszająca, dalekowidza skupiająca. W siatkówce o odwróconym układzie warstw czopki w plamce żółtej dają kolor i ostrość za dnia, a pręciki z rodopsyną zależną od witaminy A działają o zmierzchu. W uchu środkowym kosteczki wzmacniają drgania błony bębenkowej na okienko owalne ślimaka, gdzie dźwięk odbiera narząd Cortiego, a równowagę kontrolują kanały półkoliste oraz otolity woreczka i łagiewki.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2019 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2019-maj-f2015",
            taskHint:
              "Zad. 15: odwrócona budowa siatkówki, pręciki i czopki oka człowieka",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2015 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2015-maj-f2015",
            taskHint:
              "Zad. 14: adaptacja pręcików do ciemności, rodopsyna i udział witaminy A",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m7-l3",
        title:
          "Układ hormonalny: oś podwzgórze–przysadka, sprzężenie zwrotne ujemne oraz antagonistyczna regulacja glikemii i wapnia",
        estimatedMinutes: 14,
        examWeightLabel: "Pewniak CKE • 3–5 pkt + Atlas 3D",
        isFreePreview: false,
        figureId: "fig-fizjo-os-hpa-stres",
        atlasDeepLink: {
          label: "Otwórz Atlas 3D — gruczoły dokrewne (przysadka, tarczyca, nadnercza, trzustka)",
          href: "/atlas",
        },
        relatedTheoryPath:
          "/theory/biologia/bio3-czesc-135-hormony-gruczolow-dokrewnych-niezaleznych-od-przysadki-oraz-rola-podwzgorza-i-przysadki",
        relatedChapter: {
          label: "Hormony i oś podwzgórze–przysadka (Biologia na czasie 3)",
          href: "/theory/biologia/bio3-czesc-135-hormony-gruczolow-dokrewnych-niezaleznych-od-przysadki-oraz-rola-podwzgorza-i-przysadki",
        },
        summary:
          "Mechanizm działania hormonów steroidowych vs peptydowych (receptory błonowe i cAMP vs receptory jądrowe), pętla ujemnego sprzężenia zwrotnego (TSH–tyroksyna, ACTH–kortyzol) oraz hormony trzustki i tarczycy/przytarczyc.",
        coreExplanation: [
          "Sposób działania hormonu na komórkę docelową zależy od jego natury chemicznej: <strong>hormony peptydowe i pochodne aminokwasów katecholaminowe</strong> (np. insulina, glukagon, adrenalina, TSH) są hydrofilowe, więc nie przenikają przez dwuwarstwę lipidową — wiążą się z <strong>receptorami na powierzchni błony</strong> i uruchamiają kaskadę <strong>wtórnych przekaźników (np. cAMP)</strong> modyfikujących aktywność istniejących enzymów (szybka reakcja). Natomiast lipofilowe <strong>hormony steroidowe i tyroksyna (T₃/T₄)</strong> przekraczają błonę, łączą się z <strong>receptorami wewnątrzkomórkowymi (cytozolowymi/jądrowymi)</strong> i regulują bezpośrednio <strong>transkrypcję genów</strong>.",
          "Praca większości gruczołów podlega hierarchii: <strong>podwzgórze</strong> wydziela hormony uwalniające (liberyny, np. TRH, CRH) do sieci wrotnej przysadki → <strong>przedni płat przysadki</strong> wydziela hormony tropowe (np. <strong>TSH</strong> pobudzający tarczycę do produkcji tyroksyny T₄ zawierającej jod, lub <strong>ACTH</strong> pobudzający korę nadnerczy do wydzielania kortyzolu). Nadmiar hormonów docelowych (T₃/T₄, kortyzolu) hamuje wydzielanie zarówno przysadki, jak i podwzgórza na zasadzie <strong>ujemnego sprzężenia zwrotnego</strong>. (Wazopresyna ADH i oksytocyna są syntetyzowane w podwzgórzu, a w <em>tylnym płacie przysadki</em> wyłącznie magazynowane i uwalniane). Niedobór jodu obniża T₄, przerywa hamowanie zwrotne i powoduje wysoki poziom TSH prowadzący do przerostu tarczycy (wola endemicznego).",
          "<strong>Regulacja glikemii</strong> (niezależna od przysadki!) opiera się na wysepkach Langerhansa trzustki: przy hiperglikemii po posiłku komórki β uwalniają <strong>insulinę</strong> (zwiększa liczbę transporterów GLUT4 na miocytach i adipocytach, pobudza glikogenogenezę w wątrobie i mięśniach — obniża glukozę we krwi), a na czczo komórki α wydzielają <strong>glukagon</strong> (stymuluje glikogenolizę i glukoneogenezę w wątrobie — podnosi glukozę). Podobnie <strong>parathormon (PTH)</strong> z przytarczyc podnosi stężenie Ca²⁺ we krwi (uwalnia z kości, zwiększa wchłanianie w nerkach i aktywuje witaminę D dla jelit), działając antagonistycznie do <strong>kalcytoniny</strong> z tarczycy.",
        ],
        keyTakeaways: [
          "Oś podwzgórze–przysadka reguluje tarczycę, korę nadnerczy i gonady; NIE reguluje wysp trzustkowych, przytarczyc ani rdzenia nadnerczy.",
          "Insulina jest jedynym głównym hormonem wyraźnie obniżającym stężenie glukozy we krwi; glukagon, adrenalina i kortyzol działają hiperglikemicznie.",
          "Tyroksyna T₄ jako hormon tarczycy hamuje wydzielanie TSH z przysadki na drodze ujemnego sprzężenia zwrotnego.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Tylny płat przysadki mózgowej produkuje wazopresynę (ADH) oraz oksytocynę pod wpływem hormonów tropowych podwzgórza.",
            correctAnswer:
              "Oksytocyna i ADH (wazopresyna) są syntetyzowane przez komórki neurosekrecyjne podwzgórza i transportowane wzdłuż aksonów do tylnego płata przysadki (przysadki nerwowej), który wyłącznie je magazynuje i uwalnia do krwi.",
            examinerReason:
              "Tylny płat przysadki nie ma własnych komórek gruczołowych wytwarzających te hormony — rozróżnienie syntezy (podwzgórze) od uwalniania (tylny płat) jest częstym punktem CKE.",
          },
          {
            wrongAnswer:
              "Przy niedoczynności tarczycy spowodowanej brakiem jodu w diecie stężenie TSH we krwi jest bardzo niskie.",
            correctAnswer:
              "Brak jodu uniemożliwia syntezę T₃ i T₄; niskie stężenie hormonów tarczycy osłabia hamowanie przez ujemne sprzężenie zwrotne, więc przysadka wydziela bardzo dużo TSH (co powoduje przerost tarczycy).",
            examinerReason:
              "Błędne odczytanie kierunku sprzężenia zwrotnego ujemnego w osi TRH–TSH–T₃/T₄.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m7-l3-tf",
            type: "tf",
            statement:
              "Wiązanie adrenaliny z błonowym receptorem adrenergicznym hepatocytu prowadzi za pośrednictwem wewnątrzkomórkowego cAMP do aktywacji enzymów rozkładających glikogen (glikogenolizy), podnosząc poziom glukozy we krwi.",
            isTrue: true,
            explanation:
              "Prawda — adrenalina działa przez receptor powierzchniowy i wtórny przekaźnik cAMP, błyskawicznie mobilizując glukozę w reakcji stresu.",
          },
          {
            id: "bio-m7-l3-mcq",
            type: "mcq",
            question:
              "U pacjenta badania wykazały silnie obniżone stężenie tyroksyny (fT4) przy jednocześnie wielokrotnie podwyższonym stężeniu tyreotropiny (TSH) i obecności wola tarczycy. Która przyczyna tłumaczy taki obraz laboratoryjny?",
            options: [
              "Nadczynność przedniego płata przysadki produkującego nadmiar insuliny.",
              "Pierwotna niedoczynność tarczycy (np. niedobór jodu lub uszkodzenie gruczołu tarczowego), która zniosła ujemne sprzężenie zwrotne hamujące przysadkę.",
              "Nowotwór przytarczyc wydzielający nadmiar parathormonu.",
              "Niedoczynność tylnego płata przysadki wydzielającego za mało oksytocyny.",
            ],
            correctIndex: 1,
            explanation:
              "Pierwotny spadek produkcji hormonów tarczycy uwalnia przysadkę spod hamowania zwrotnego, powodując kompensacyjny wyrzut TSH i rozrost tkanki tarczycy.",
          },
          {
            id: "bio-m7-l3-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Po podaniu insuliny u chorego na cukrzycę typu I stężenie glukozy we krwi wyraźnie spada. Wyjaśnij mechanizm komórkowy tego spadku na przykładzie mięśni szkieletowych i wątroby.",
            modelAnswer:
              "Insulina wiąże się z receptorami błonowymi komórek mięśniowych (i tłuszczowych), zwiększając wbudowanie w błonę transporterów glukozy (GLUT4) i nasilając pobieranie glukozy z krwi, a w komórkach wątroby i mięśni aktywuje syntezę glikogenu z glukozy (glikogenogenezę) i hamuje glukoneogenezę.",
            rubricChecklist: [
              "wskazano zwiększony wychwyt / transport glukozy z krwi do komórek docelowych (np. mięśniowych)",
              "wskazano nasilenie syntezy glikogenu (glikogenogenezy) w wątrobie/mięśniach (lub hamowanie glikogenolizy/glukoneogenezy)",
              "powiązano oba efekty z obniżeniem stężenia wolnej glukozy we krwi",
            ],
          },
        ],
        audioSummaryScript:
          "W układzie hormonalnym oddzielaj sposób odbioru sygnału od osi regulacji. Hormony białkowe i aminokwasowe, jak insulina czy adrenalina, działają na receptory w błonie przez przekaźniki takie jak cAMP; natomiast lipidowe steroidy i tyroksyna wnikają do wnętrza komórki, sterując transkrypcją genów. Podwzgórze produkuje wazopresynę i oksytocynę, które tylko uwalnia tylny płat przysadki, oraz liberyny pobudzające przedni płat przysadki. Gdy w diecie zabraknie jodu, spada tyroksyna, więc przez brak hamowania zwrotnego rośnie TSH i rozwija się wole. Pamiętaj też niezależną regulację glikemii: insulina obniża glukozę, a glukagon, adrenalina i kortyzol ją podnoszą.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2024 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2024-maj-f2023",
            taskHint:
              "Zad. 11 i Zad. 13: rozmieszczenie gruczołów dokrewnych oraz rola jodu i TSH",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2016 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2016-maj-f2015",
            taskHint:
              "Zad. 16: antagonistyczne działanie insuliny i glukagonu na metabolizm wątroby",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m7-l4",
        title:
          "Układ rozrodczy człowieka: spermatogeneza vs oogeneza oraz regulacja hormonalna cyklu jajnikowego i macicznego (FSH, LH, estradiol, progesteron)",
        estimatedMinutes: 14,
        examWeightLabel: "Pewniak CKE • 3–5 pkt + Atlas 3D",
        isFreePreview: false,
        atlasDeepLink: {
          label: "Otwórz Atlas 3D — narządy układu rozrodczego i miednicy mniejszej",
          href: "/atlas",
        },
        relatedTheoryPath:
          "/theory/biologia/bio3-czesc-149-cykl-miesiaczkowy-i-jego-hormonalna-regulacja",
        relatedChapter: {
          label: "Cykl miesiączkowy i jego hormonalna regulacja (Biologia na czasie 3)",
          href: "/theory/biologia/bio3-czesc-149-cykl-miesiaczkowy-i-jego-hormonalna-regulacja",
        },
        summary:
          "Różnice w przebiegu mejozy w spermatogenezie i oogenezie (pauzy mejotyczne i ciałka kierunkowe), synchronizacja cyklu jajnikowego z macicznym oraz rola hCG w utrzymaniu ciałka żółtego ciążowego.",
        coreExplanation: [
          "W <strong>gametogenezie człowieka</strong> z każdego spermatocytu I rzędu (2n) powstają 4 równe funkcjonalne plemniki (1n) w sposób ciągły od dojrzewania płciowego. W <strong>oogenezie</strong> proces zaczyna się w życiu płodowym, zatrzymuje w <strong>profazie I</strong> aż do cyklu owulacyjnego, a podział cytoplazmy jest skrajnie asymetryczny — z jednego oocytu I rzędu powstaje wyłącznie <strong>jedna</strong> duża komórka jajowa (bogata w materiały zapasowe i mitochondria dziedziczone wyłącznie w linii matczynej!) oraz małe ciałka kierunkowe. Kobieta owuluje <strong>oocyt II rzędu (1n, 2c)</strong> zatrzymany w <em>metafazie II</em> — dokończenie mejozy II następuje dopiero w chwili zapłodnienia (wniknięcia plemnika w bańce jajowodu).",
          "W 28-dniowym cyklu kobiety sprzężone są dwie osie czasowe: w <strong>fazie folikularnej (dni 1–14)</strong> hormon <strong>FSH</strong> przysadki stymuluje dojrzewanie pęcherzyka jajnikowego, który wydziela coraz więcej <strong>estrogenów (estradiolu)</strong>. Niskie stężenie estradiolu hamuje FSH/LH (ujemne sprzężenie), lecz gwałtowny szczyt estradiolu ok. 12–13. dnia przełącza regulację na <strong>dodatnie sprzężenie zwrotne</strong>, wywołując nagły pik <strong>LH</strong> (i mniejszy FSH) uruchamiający <strong>owulację</strong> (~14. dzień) i równocześnie stymulując odbudowę błony śluzowej macicy (<strong>endometrium</strong> — faza proliferacyjna).",
          "W <strong>fazie lutealnej (dni 15–28)</strong> pęknięty pęcherzyk pod wpływem LH przekształca się w <strong>ciałko żółte</strong> wydzielające duże ilości <strong>progesteronu</strong> (oraz estradiol). Progesteron przekształca endometrium w grubą, silnie unaczynioną tkankę wydzielniczą (<strong>faza sekrecyjna</strong>) gotową na implantację blastocysty oraz hamuje skurcze macicy i wydzielanie FSH/LH (brak kolejnej owulacji). Jeśli nie dojdzie do implantacji, ciałko żółte zanika po ok. 12–14 dniach, spadek progesteronu zamyka naczynia i powoduje złuszczenie endometrium (<strong>menstruacja</strong>). W razie implantacji zarodek (trofoblast) wydziela <strong>hCG</strong> (gonadotropinę kosmówkową), która podtrzymuje ciałko żółte ciążowe aż do przejęcia produkcji progesteronu przez łożysko.",
        ],
        keyTakeaways: [
          "Owulacji ulega oocyt II rzędu (1n) zatrzymany w metafazie II; mejoza II kończy się dopiero po wniknięciu plemnika (zapłodnieniu).",
          "Szczyt LH (wyzwolony wysokim szczytem estradiolu) jest bezpośrednim sygnałem owulacji ok. 14. dnia cyklu.",
          "Estrogeny dominują w fazie folikularnej (odbudowa endometrium), a progesteron z ciałka żółtego — w fazie lutealnej (sekrecja i utrzymanie endometrium).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W trakcie owulacji z pęcherzyka Graafa uwalniana jest w pełni dojrzała po obu podziałach mejotycznych komórka jajowa (1n, 1c).",
            correctAnswer:
              "Podczas owulacji z jajnika uwalnia się oocyt II rzędu zatrzymany w metafazie drugiego podziału mejotycznego (1n, 2c) — drugi podział mejotyczny kończy się dopiero w momencie wniknięcia plemnika.",
            examinerReason:
              "Częsty sprawdzian dokładnej znajomości etapów oogenezy człowieka w zadaniach P/F i schematach ploidalności.",
          },
          {
            wrongAnswer:
              "Podczas wczesnej ciąży wysoki poziom progesteronu we krwi pochodzi od początku w całości z w pełni rozwiniętego łożyska.",
            correctAnswer:
              "W pierwszym trymestrze ciąży zarodek wydziela hormon hCG, który chroni przed zanikiem i pobudza ciałko żółte ciążowe w jajniku do dalszej syntezy progesteronu, dopóki rozwinięte łożysko nie przejmie tej roli.",
            examinerReason:
              "Pominięcie roli gonadotropiny kosmówkowej (hCG) i ciałka żółtego ciążowego na początku ciąży.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m7-l4-tf",
            type: "tf",
            statement:
              "Wysokie stężenie progesteronu w dwuskładnikowych tabletkach antykoncepcyjnych hamuje wydzielanie gonadotropin przysadkowych (FSH i LH) na zasadzie ujemnego sprzężenia zwrotnego, zapobiegając dojrzewaniu pęcherzyka i owulacji.",
            isTrue: true,
            explanation:
              "Prawda — utrzymanie wysokiego poziomu progestagenów i estrogenów blokuje wyrzut GnRH z podwzgórza oraz szczyt LH potrzebny do owulacji.",
          },
          {
            id: "bio-m7-l4-mcq",
            type: "mcq",
            question:
              "Które wydarzenie hormonalne i strukturalne zachodzi bezpośrednio PRZED owulacją (~13.–14. dzień modelowego 28-dniowego cyklu) oraz wyzwala uwolnienie oocytu II rzędu?",
            options: [
              "Gwałtowny spadek stężenia estrogenów i zanik ciałka żółtego.",
              "Wysoki szczyt estradiolu wywołuje na zasadzie dodatniego sprzężenia zwrotnego gwałtowny wyrzut LH (i FSH) z przedniego płata przysadki.",
              "Wydzielenie dużej dawki oksytocyny z łożyska oraz hCG z trofoblastu.",
              "Obniżenie temperatury ciała spowodowane działaniem progesteronu.",
            ],
            correctIndex: 1,
            explanation:
              "Próg wysokiego stężenia estradiolu odwraca sprzężenie zwrotne w przysadce na dodatnie, powodując pik LH inicjujący pęknięcie pęcherzyka Graafa.",
          },
          {
            id: "bio-m7-l4-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij rolę biologiczną skrajnie nierównego podziału cytoplazmy (powstawania jednej dużej komórki oraz drobnych ciałek kierunkowych) w trakcie oogenezy u ssaków.",
            modelAnswer:
              "Nierówny podział cytoplazmy pozwala zgromadzić niemal całą pulę organelli (w tym mitochondriów), mRNA oraz materiałów odżywczych w jednej przyszłej komórce jajowej kosztem odrzuconych ciałek kierunkowych, co zapewnia odżywcze i metaboliczne wsparcie zygoty podczas pierwszych podziałów bruzdkowania po zapłodnieniu.",
            rubricChecklist: [
              "wskazano zachowanie / zgromadzenie cytoplazmy, organelli lub materiałów zapasowych w jednej komórce (oocycie/komórce jajowej)",
              "powiązano to z odrzuceniem zbędnej części chromosomów w ciałkach kierunkowych przy mejozie",
              "wskazano korzyść dla rozwoju zarodka / wczesnych podziałów zygoty po zapłodnieniu",
            ],
          },
        ],
        audioSummaryScript:
          "Porównując spermatogenezę i oogenezę, pamiętaj trzy fakty: w oogenezie cytoplazma dzieli się asymetrycznie na jedną zasobną komórkę i trzy ciałka kierunkowe; z jajnika podczas owulacji wydostaje się oocyt drugiego rzędu zatrzymany w metafazie drugiej; a sama mejoza druga kończy się dopiero po wniknięciu plemnika. W regulacji cyklu miesiączkowego faza folikularna należy do FSH i estradiolu, który odbudowuje śluzówkę macicy i swoim szczytem wyzwala nagły wyrzut LH odpowiedzialny za owulację. W fazie lutealnej powstaje ciałko żółte produkujące progesteron, który utrzymuje ukrwioną śluzówkę — a po zapłodnieniu przed zanikiem chroni je gonadotropina kosmówkowa hCG.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2017 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2017-maj-f2015",
            taskHint:
              "Zad. 12: etapy spermatogenezy, zmiany ploidalności komórek rozrodczych",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2021 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2021-maj-f2015",
            taskHint:
              "Zad. 1: przysadka mózgowa i hormonalna regulacja narządów układu rozrodczego",
          },
        ],
      }),
    ],
  },
  {
    id: "bio-mod-8",
    title: "Moduł 8: Genetyka, Biotechnologia, Ewolucja i Ekologia",
    isFreePreview: false,
    lessons: [
      makeBioLesson({
        id: "bio-m8-l1",
        title:
          "Podziały komórkowe (mitoza vs mejoza, zmiany n i c), replikacja DNA oraz ekspresja genów (transkrypcja, splicing, translacja, operon laktozowy)",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 4–6 pkt z genetyki molekularnej",
        isFreePreview: false,
        figureId: "fig-bio-widelki-replikacyjne",
        relatedTheoryPath:
          "/theory/biologia/bio4-czesc-7-mechanizm-replikacji-dna-replisom-telomeraza-i-korekta-bledow",
        relatedChapter: {
          label: "Mechanizm replikacji DNA i ekspresja genów (Biologia na czasie 4)",
          href: "/theory/biologia/bio4-czesc-7-mechanizm-replikacji-dna-replisom-telomeraza-i-korekta-bledow",
        },
        summary:
          "Wyznaczanie ploidalności (n) i DNA (c) na wykresach cyklu komórkowego, kierunek pracy polimerazy DNA i nici wiodąca/opóźniona, obróbka pre-mRNA (introny/eksony) oraz model operonu laktozowego.",
        coreExplanation: [
          "Na wykresach cyklu komórkowego pilnuj rozróżnienia między liczbą chromosomów (<strong>n</strong> — liczymy po liczbie centromerów) a ilością DNA (<strong>c</strong>): w fazie G₁ diploidalnej komórki jest <strong>2n, 2c</strong> (chromosomy jednochormatydowe). W fazie <strong>S</strong> ulega podwojeniu DNA (<strong>2n, 4c</strong> — chromatydy siostrzane wciąż łączy jeden centromer, więc n pozostaje 2n!). W anafazie <strong>mitozy</strong> pękają centromery i rozchodzą się chromatydy, dając po podziale dwie identyczne komórki (<strong>2n, 2c</strong>). W <strong>mejozie I</strong> w profazie I zachodzi crossing-over między chromatydami <em>niesiostrzanymi</em> biwalentów, a w anafazie I rozchodzą się całe chromosomy homologiczne bez pękania centromerów (po telofazie I dwie komórki po <strong>1n, 2c</strong>); dopiero anafaza II rozdziela chromatydy siostrzane do 4 komórek <strong>1n, 1c</strong>.",
          "<strong>Replikacja DNA</strong> jest <em>semikonserwatywna</em> (doświadczenie Meselsona-Stahla). Helikaza rozplata helisę, zrywając wiązania wodorowe, prymaza syntetyzuje krótki starter RNA (wolna grupa 3'-OH), a polimeraza DNA III dokłada nukleotydy wyłącznie w kierunku <strong>5' → 3'</strong> (odczytując matrycę w kierunku <strong>3' → 5'</strong>). Dlatego jedna nić powstaje w sposób ciągły (<strong>wiodąca</strong>), a druga odcinkami jako <strong>fragmenty Okazaki</strong> (<strong>opóźniona</strong>), które po usunięciu starterów spaja <strong>ligaza DNA</strong> (tworząca wiązania fosfodiestrowe).",
          "Podczas <strong>ekspresji genów</strong> polimeraza RNA II przepisuje nić <em>matrycową</em> DNA (czytaną 3' → 5') na <strong>pre-mRNA</strong> (5' → 3', komplementarne do matrycy i identyczne z nicią <em>kodującą</em> po zamianie T na U). U eukariontów następuje modyfikacja potranskrypcyjna (dodanie czapeczki 5', ogona poli-A 3' oraz <strong>splicing</strong> — wycięcie niekodujących intronów i połączenie eksonów, umożliwiające <em>alternatywny splicing</em> dający wiele izoform białka z jednego genu). W <strong>translacji</strong> rybosom odczytuje trójkowe kodony mRNA od kodonu start AUG w kierunku 5' → 3', a antykodon tRNA ustawia się antyrównolegle (3' → 5') aż do kodonu stop (UAA, UAG, UGA). U bakterii w <strong>operonie laktozowym</strong> w obecności laktozy (allolaktozy) induktor odłącza aktywny represor od operatora, otwierając transkrypcję enzymów metabolizujących laktozę (regulacja negatywna indukcyjna).",
        ],
        keyTakeaways: [
          "Faza S podwaja zawartość DNA (2c → 4c), ale NIE zwiększa liczby chromosomów (pozostaje 2n, bo chromatydy mają wspólny centromer).",
          "Polimerazy DNA i RNA zawsze wydłużają nową nić w kierunku 5' → 3'; tabelę kodu genetycznego zawsze odczytuje się z sekwencji mRNA (5' → 3'), nigdy z nici matrycowej DNA.",
          "W operonie laktozowym E. coli laktoza pełni funkcję induktora unieczynniającego białko represorowe (ułatwia transkrypcję genów strukturalnych).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Podczas anafazy I mejozy dzielą się centromery i do biegunów wrzeciona wędrują pojedyncze chromatydy, redukując liczbę DNA z 4c do 2c.",
            correctAnswer:
              "W anafazie I mejozy centromery NIE dzielą się — do przeciwległych biegunów rozchodzą się całe dwuchromatydowe chromosomy homologiczne (redukcja 2n → 1n przy ilości DNA 2c w każdej komórce potomnej po mejozie I).",
            examinerReason:
              "Podział centromerów i rozejście chromatyd zachodzi w anafazie mitozy oraz anafazie II mejozy, nigdy w mejozie I.",
          },
          {
            wrongAnswer:
              "Przecięty genom po usunięciu intronów u eukariontów nie wymaga modyfikacji i mRNA jest natychmiast tłumaczone w jądrze równocześnie z transkrypcją.",
            correctAnswer:
              "U eukariontów transkrypcja i obróbka pre-mRNA (splicing, czapeczka 5', ogon poli-A) są oddzielone przestrzennie otoczką jądrową od translacji zachodzącej na rybosomach w cytozolu lub na RER (u bakterii brak otoczki i brak intronów umożliwia równoczesną transkrypcję i translację).",
            examinerReason:
              "Zestawienie organizacji ekspresji prokariota vs eukariota pojawia się co roku w Formule 2023.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m8-l1-tf",
            type: "tf",
            statement:
              "Jeśli nić matrycowa fragmentu DNA ma zapis 3'-TAC GGA ATT-5', to zsyntetyzowany na jej podstawie fragment mRNA ma sekwencję 5'-AUG CCU UAA-3' i koduje kolejno metioninę, prolinę oraz kodon stop.",
            isTrue: true,
            explanation:
              "Prawda — według reguły komplementarności A→U, T→A, C→G, G→C z zachowaniem antyrównoległości 3'→5' matrycy względem 5'→3' mRNA powstaje 5'-AUG CCU UAA-3'.",
          },
          {
            id: "bio-m8-l1-mcq",
            type: "mcq",
            question:
              "Mutacja w genie regulatorowym lacI operonu laktozowego u E. coli doprowadziła do całkowitej utraty zdolności białka represora do wiązania się z operatorem. Jaki będzie skutek tego defektu?",
            options: [
              "Geny rozkładu laktozy nie ulegną transkrypcji nawet przy wysokim stężeniu laktozy w pożywce.",
              "Transkrypcja genów strukturalnych operonu laktozowego będzie zachodzić w sposób ciągły (konstytutywny), niezależnie od obecności laktozy.",
              "Polimeraza RNA zostanie nieodwracalnie zablokowana przed promotorem.",
              "W komórce bakteryjnej rozpocznie się splicing alternatywny intronów mRNA.",
            ],
            correctIndex: 1,
            explanation:
              "Niefunkcjonalny represor nie blokuje operatora przed polimerazą RNA, dlatego geny enzymów rozkładu laktozy są stale ulegające ekspresji (ekspresja konstytutywna).",
          },
          {
            id: "bio-m8-l1-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Dlaczego podczas replikacji dwuniciowego DNA jedna z nowych nici powstaje w sposób ciągły, a druga w postaci krótkich fragmentów Okazaki łączonych później przez ligazę?",
            modelAnswer:
              "Obie nici matrycowe DNA są ułożone antyrównolegle (3'→5' oraz 5'→3'), natomiast polimeraza DNA potrafi syntetyzować nową nić wyłącznie w kierunku 5'→3'. W związku z tym wzdłuż nici matrycowej 3'→5' synteza postępuje ciągle zgodnie z ruchem widełek replikacyjnych, a na drugiej matrycy musi odbywać się odcinkami w kierunku przeciwnym do rozplatania widełek.",
            rubricChecklist: [
              "wskazano antyrównoległy przebieg obu nici matrycowych DNA",
              "podano wyłączny kierunek syntezy nowej nici przez polimerazę DNA: 5'→3'",
              "powiązano oba fakty z ciągłą syntezą w stronę widełek na jednej nici i odcinkową (przeciwną do ruchu widełek) na drugiej",
            ],
          },
        ],
        audioSummaryScript:
          "W genetyce molekularnej zapamiętaj trzy żelazne reguły. Po pierwsze, w fazie S przed podziałem ilość DNA podwaja się z dwa-c do cztery-c, lecz liczba chromosomów nadal wynosi dwa-n, bo siostrzane chromatydy spina wspólny centromer; centromer w mejozie pęka dopiero w anafazie drugiej. Po drugie, w replikacji i transkrypcji nowa nić powstaje zawsze w kierunku pięć prim do trzy prim — dlatego na jednej nici widełek replikacja idzie ciągle, a na drugiej odcinkami Okazaki spajanymi ligazą. Po trzecie, u eukariontów wycinanie intronów przez splicing alternatywny mnoży liczbę białek z jednego genu, a u bakterii obecność laktozy zdejmuje represor z operatora.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2024 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2024-maj-f2023",
            taskHint:
              "Zad. 19: porównanie etapów transkrypcji, obróbki potranskrypcyjnej i translacji",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2019 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2019-maj-f2015",
            taskHint:
              "Zad. 17: regulacja ekspresji genów w operonie bakteryjnym",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m8-l2",
        title:
          "Krzyżówki genetyczne (prawa Mendla, sprzężenie z płcią i autosomalne, allele wielokrotne), analiza rodowodów oraz mutacje genowe i chromosomowe",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 4–6 pkt w każdym arkuszu",
        isFreePreview: false,
        figureId: "fig-bio-mitoza-mejoza",
        relatedTheoryPath:
          "/theory/biologia/bio4-czesc-30-dziedziczenie-jednogenowe-geny-letalne-allele-wielokrotne-i-grupy-krwi-ab0",
        relatedChapter: {
          label: "Dziedziczenie jednogenowe, allele wielokrotne i grupy krwi AB0 (Biologia na czasie 4)",
          href: "/theory/biologia/bio4-czesc-30-dziedziczenie-jednogenowe-geny-letalne-allele-wielokrotne-i-grupy-krwi-ab0",
        },
        summary:
          "Algorytm eliminacji na rodowodach, zapis krzyżówek ze sprzężeniem z płcią (XᴴXʰ) i z mapowaniem genów sprzężonych (crossing-over), kodominacja w AB0 oraz mutacje punktowe (ciche, zmiany sensu, nonsensowne, przesunięcia ramki).",
        coreExplanation: [
          "Rozwiązując <strong>rodowód genetyczny</strong> w zadaniach CKE, nigdy nie argumentuj częstością występowania płci na małym drzewie — stosuj twardą eliminację logiczną z podaniem numerów konkretnych osobników: (1) <strong>dwoje zdrowych rodziców ma chore dziecko</strong> → cecha jest na pewno <strong>recesywna</strong>; (2) <strong>dwoje chorych rodziców ma zdrowe dziecko</strong> → cecha jest na pewno <strong>dominująca</strong>; (3) aby wykluczyć <strong>recesywne sprzężenie z X</strong>, wskaż chorą matkę (XᵃXᵃ) mającą zdrowego syna (XᴬY) albo chorego córkę (XᵃXᵃ) ze zdrowym ojcem (XᴬY); aby wykluczyć <strong>dominujące sprzężenie z X</strong>, wskaż chorego ojca (XᴬY) ze zdrową córką (XᵃXᵃ).",
          "W krzyżówkach pamiętaj zapisy punktowane przez CKE: allele sprzężone z chromosomem X zapisujemy w indeksie górnym przy symbolu chromosomu (np. <strong>XᴰXᵈ × XᵈY</strong>, zawsze podając legendę alleli i osobny rozdział fenotypów dla obu płci!). W układzie grup krwi <strong>AB0</strong> występują allele wielokrotne Iᴬ, Iᴮ (kodominujące względem siebie) oraz i (recesywny), co przy parze Iᴬi × Iᴮi daje aż 4 grupy krwi w potomstwie (1:1:1:1). Gdy geny A i B są położone na tym samym chromosomie (<strong>sprzężone</strong>), heterozygoty podwójne w układzie <em>cis</em> (AB/ab) wytwarzają głównie gamety rodzicielskie (AB, ab), a w niskim procencie — zrekombinowane gamety (Ab, aB) powstałe przez crossing-over (odległość w centymorganach 1 cM = 1 % rekombinantów).",
          "<strong>Mutacje genowe (punktowe)</strong> wykazują różne skutki w zależności od kodu genetycznego: dzięki <strong>degeneracji kodu</strong> zamiana zwykle trzeciej zasady kodonu bywa <em>mutacją cichą (synonimową)</em> bez zmiany aminokwasu; zmiana aminokwasu to <em>mutacja zmiany sensu</em> (np. anemia sierpowata), a przedwczesny kodon stop to <em>mutacja nonsensowna</em>. Insercja lub delecja liczby nukleotydów niepodzielnej przez 3 wywołuje <strong>przesunięcie ramki odczytu</strong>, zmieniając niemal wszystkie kolejne kodony. <strong>Mutacje chromosomowe</strong> obejmują zmiany struktury (np. wzajemna translokacja między chromosomami 9 i 22 tworząca chromosom Filadelfia w przewlekłej białaczce szpikowej) oraz liczby (aneuploidie po <em>nondysjunkcji</em> w mejozie, np. trisomia 21 w zespole Downa, lub poliploidy pospolite u roślin uprawnych).",
        ],
        keyTakeaways: [
          "W uzasadnieniu typu dziedziczenia na rodowodzie zawsze powołuj się na konkretną parę rodziców i dziecko (np. „osobnicy II.3, II.4 i ich córka III.2”).",
          "Allele wielokrotne występują w skali całej populacji (np. Iᴬ, Iᴮ, i), ale pojedynczy diploidalny osobnik nosi maksymalnie dwa z nich.",
          "Delecja lub insercja dokładnie 3 nukleotydów (lub wielokrotności 3) w sekwencji kodującej usuwa/dodaje pojedynczy aminokwas, nie przesuwając dalszej ramki odczytu.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Choroba jest recesywna sprzężona z chromosomem X, ponieważ w tym małym rodowodzie chorują czterej mężczyźni i ani jedna kobieta.",
            correctAnswer:
              "Częstość płci na małym drzewie genealogicznym może wynikać z przypadku — w kluczu CKE należy udowodnić lub wykluczyć sprzężenie z X przez podanie konkretnych genotypów rodziców i dzieci (np. chora matka i zdrowy syn wykluczają recesywne sprzężenie z X).",
            examinerReason:
              "Argument statystyczny z liczebności płci daje 0 pkt w każdym arkuszu CKE z genetyki.",
          },
          {
            wrongAnswer:
              "W krzyżówce heterozygoty z cechą sprzężoną z chromosomem X rodzice XᴴXʰ i XᴴY mają genotypy zapisane jako Hh × HY.",
            correctAnswer:
              "Dla genów położonych na chromosomie X zapis genotypu musi zawierać symbole chromosomów płci (XᴴXʰ × XᴴY), a brak allelu na chromosomie Y wyraźnie zaznacza się samym symbolem Y.",
            examinerReason:
              "Klucz CKE wyraźnie wymaga w zadaniach o sprzężeniu z płcią rozróżnienia chromosomów X i Y w zapisie szachownicy Punnetta.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m8-l2-tf",
            type: "tf",
            statement:
              "Zdrowi rodzice mający wspólną córkę chorą na mukowiscydozę stanowią bezsporny dowód, że choroba dziedziczy się autosomalnie recesywnie.",
            isTrue: true,
            explanation:
              "Prawda — zdrowi rodzice muszą być oboje nosicielami allelu recesywnego (aa u dziecka), a ponieważ dotyczy to córki przy zdrowym ojcu (A_), wyklucza to jednocześnie dziedziczenie recesywne sprzężone z X.",
          },
          {
            id: "bio-m8-l2-mcq",
            type: "mcq",
            question:
              "Która mutacja w środku sekwencji kodującej eksonu zmieni prawdopodobnie strukturę białka najmniej drastycznie z perspektywy długości i dalszej sekwencji peptydowej?",
            options: [
              "Delecja 1 nukleotydu w kodonie nr 4 (przesunięcie ramki odczytu).",
              "Insercja 2 nukleotydów po kodonie start AUG.",
              "Substytucja trzeciego nukleotydu w kodonie GAA → GAG, kodującym ten sam aminokwas (kwas glutaminowy).",
              "Substytucja zamieniająca kodon UAC (tyrozyna) na kodon UAA (stop) w 10. pozycji łańcucha z 300 aminokwasów.",
            ],
            correctIndex: 2,
            explanation:
              "Z powodu degeneracji kodu genetycznego substytucja na 3. pozycji bywa mutacją synonimową (cichą) — sekwencja aminokwasowa powstającego białka pozostaje identyczna.",
          },
          {
            id: "bio-m8-l2-open",
            type: "open-rubric",
            operationalVerb: "Wykonaj krzyżówkę i podaj prawdopodobieństwo",
            pointsLabel: "0–2 pkt",
            prompt:
              "Kobieta o grupie krwi A będąca nosicielką allelu daltonizmu (niechorująca; grupa krwi ojca kobiety to 0) spodziewa się dziecka z mężczyzną o grupie krwi B chorym na daltonizm (jego matka miała grupę 0). Zapisz pełne genotypy rodziców (Iᴬ/Iᴮ/i oraz Xᴰ/Xᵈ/Y) i oblicz prawdopodobieństwo urodzenia syna z grupą krwi 0 i prawidłowym rozpoznawaniem barw.",
            modelAnswer:
              "Genotyp matki: Iᴬi XᴰXᵈ (ojciec grupy 0 przekazał allel i). Genotyp ojca: Iᴮi XᵈY (matka grupy 0 przekazała allel i). Prawdopodobieństwo dziecka o grupie 0 (ii) z krzyżówki Iᴬi × Iᴮi wynosi 1/4. Z krzyżówki XᴰXᵈ × XᵈY prawdopodobieństwo syna prawidłowo widzącego barwy (XᴰY) wynosi 1/4. Łączne prawdopodobieństwo niezależnych zdarzeń: 1/4 × 1/4 = 1/16 (6,25 %).",
            rubricChecklist: [
              "ustalono i zapisano poprawne genotypy obu rodziców (Iᴬi XᴰXᵈ oraz Iᴮi XᵈY)",
              "wyznaczono udział grupy krwi 0 (ii) jako 1/4",
              "wyznaczono udział zdrowego syna (XᴰY) jako 1/4 i prawidłowo obliczono iloczyn 1/16 (6,25 %)",
            ],
          },
        ],
        audioSummaryScript:
          "W zadaniach z genetyki klasycznej trzymaj się żelaznej procedury. Na rodowodzie najpierw szukaj identycznych rodziców z odmiennym dzieckiem: zdrowi rodzice i chore dziecko dowodzą cechy recesywnej, a jeśli to chora córka ze zdrowym ojcem, wykluczasz dodatkowo sprzężenie z chromosomem X. W krzyżówkach z płcią zawsze pisz chromosomy X i Y z allelami w górnym indeksie. Przy mutacjach punktowych rozdzielaj zamianę zasady niezmieniającą aminokwasu, czyli mutację cichą dzięki degeneracji kodu, od delecji jednego lub dwóch nukleotydów przesuwających całą ramkę odczytu oraz od mutacji nonsensownej stawiającej przedwczesny kodon stop.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2024 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2024-maj-f2023",
            taskHint:
              "Zad. 20: wzajemna translokacja chromosomowa i chromosom Filadelfia",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2023 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2023-maj-f2023",
            taskHint:
              "Zad. 13: krzyżówka genetyczna, allele letalne i analiza rodowodu",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m8-l3",
        title:
          "Biotechnologia molekularna: PCR, elektroforeza żelowa, enzymy restrykcyjne, wektory plazmidowe, organizmy transgeniczne (GMO) i CRISPR-Cas9",
        estimatedMinutes: 14,
        examWeightLabel: "Pewniak CKE • 3–5 pkt w Formule 2023",
        isFreePreview: false,
        figureId: "fig-bio-pcr-i-crispr-cas9",
        relatedTheoryPath:
          "/theory/biologia/bio4-czesc-901-biotechnologia-molekularna-pcr-elektroforeza-i-crispr",
        relatedChapter: {
          label: "Biotechnologia molekularna: PCR, elektroforeza i CRISPR (Biologia na czasie 4)",
          href: "/theory/biologia/bio4-czesc-901-biotechnologia-molekularna-pcr-elektroforeza-i-crispr",
        },
        summary:
          "Trzy etapy cyklu PCR i rola polimerazy Taq, kierunek wędrówki prążków w elektroforezie DNA, klonowanie w plazmidach z genami markerowymi (ampicylina) oraz mechanizm edycji genomu CRISPR-Cas9.",
        coreExplanation: [
          "<strong>Reakcja łańcuchowa polimerazy (PCR)</strong> powiela wybrane odcinki DNA in vitro w termocyklerze przy udziale matrycy DNA, dwóch specyficznych krótkich <strong>starterów (primerów) DNA</strong> wyznaczających granice ampliconu, dNTP oraz <strong>termostabilnej polimerazy DNA Taq</strong> (z bakterii termofilnej <em>Thermus aquaticus</em>). Każdy cykl trwa przez 3 progi temperatury: (1) <strong>denaturacja</strong> (~94–95 °C — zerwanie wiązań wodorowych między nićmi DNA), (2) <strong>przyłączanie starterów (hybrydyzacja)</strong> (~50–65 °C) oraz (3) <strong>wydłużanie (elongacja)</strong> (~72 °C — optimum pracy polimerazy Taq w kierunku 5' → 3'). Liczba kopii rośnie wykładniczo (2ⁿ).",
          "<strong>Elektroforeza żelowa</strong> rozdziela fragmenty DNA według wielkości (liczby par zasad pz/bp): ze względu na ujemnie naładowane reszty fosforanowe w szkielecie cukrowo-fosforanowym DNA zawsze wędruje od elektrody ujemnej (<strong>katody −</strong>) w stronę elektrody dodatniej (<strong>anody +</strong>). Przez oczka żelu agarozowego szybciej przemieszczają się fragmenty <strong>krótsze</strong> (prążki najdalej od studzienek startowych), a wolniej — fragmenty najdłuższe (prążki przy katodzie), porównywane ze wzorcem masy cząsteczkowej (drabinką DNA).",
          "W <strong>klonowaniu molekularnym</strong> i tworzeniu <strong>organizmów transgenicznych (GMO)</strong> ten sam <strong>enzym restrykcyjny (restryktaza)</strong> nacina plazmid wektorowy i obcy gen, tworząc komplementarne <strong>lepkie końce</strong>, które po hybrydyzacji spaja <strong>ligaza DNA</strong>. Plazmid wprowadza się do bakterii przez transformację, a selekcję transformantów zapewniają <strong>geny markerowe oporności na antybiotyki</strong> (np. gen oporności na ampicylinę). Przy produkcji ludzkich białek przez bakterie (np. insuliny) do plazmidu wklonowuje się <strong>cDNA</strong> (bez intronów, z mRNA przez odwrotną transkryptazę), ponieważ bakterie nie wycinają intronów. Nowoczesny system <strong>CRISPR-Cas9</strong> wykorzystuje kierujące <strong>gRNA</strong> komplementarne do sekwencji docelowej DNA oraz nukleazę <strong>Cas9</strong> przecinającą obie nici dokładnie w zadanym miejscu w celu inaktywacji genu lub naprawy mutacji.",
        ],
        keyTakeaways: [
          "Polimeraza Taq nie denaturuje podczas etapu rozdzielania nici w 95 °C, umożliwiając automatyzację wielu cykli PCR bez dodawania enzymu.",
          "W elektroforezie fragmenty DNA są naładowane ujemnie, więc płyną ku anodzie (+), a najkrótsze odcinki wędrują najdalej od studzienki.",
          "Do ekspresji ludzkiego genu w komórce E. coli należy użyć cDNA bez intronów, gdyż prokarionty nie przeprowadzają splicingu.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W elektroforezie żelowej DNA cięższe i dłuższe odcinki przepływają najdalej w kierunku katody (−) z powodu większego ładunku elektrycznego.",
            correctAnswer:
              "Fragmenty DNA płyną zawsze w stronę ANODY (+) ze względu na ujemny ładunek grup fosforanowych, przy czym opór żelu hamuje długie cząsteczki — dlatego najdalej wędrują fragmenty NAJKRÓTSZE.",
            examinerReason:
              "Podwójne pomylenie elektroforezy: biegun docelowy (+) oraz relacja masy/długości fragmentu z przebytą odległością.",
          },
          {
            wrongAnswer:
              "W systemie edycji genomu CRISPR-Cas9 cząsteczka białkowa gRNA bezpośrednio tnie obie nici DNA, a enzym Cas9 dostarcza nukleotydów.",
            correctAnswer:
              "Funkcję rozpoznawczą pełni krótki RNA kierujący (gRNA) na zasadzie komplementarności zasad z docelowym DNA, natomiast przecięcia obu nici dokonuje białkowa endonukleaza Cas9.",
            examinerReason:
              "Odwrócenie ról gRNA (rozpoznawanie sekwencji) i białka Cas9 (aktywność nukleazowa).",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m8-l3-tf",
            type: "tf",
            statement:
              "Aby bakterie E. coli prawidłowo syntetyzowały aktywną ludzką insulinę z wklonowanego plazmidu, wprowadzany gen musi mieć postać cDNA pozbawionego intronów, uzyskanego na matrycy dojrzałego mRNA.",
            isTrue: true,
            explanation:
              "Prawda — bakterie nie posiadają spliceosomu ani mechanizmu wycinania intronów, więc surowy gen eukariotyczny z intronami dałby niefunkcjonalny peptyd.",
          },
          {
            id: "bio-m8-l3-mcq",
            type: "mcq",
            question:
              "Podczas elektroforezy produktów trawienia restrykcyjnego plazmidu uzyskano prążki na pozycjach odpowiadających markerom: prążek X najbliżej studzienki startowej przy elektrodzie ujemnej oraz prążek Y najbliżej przeciwległego końca żelu przy elektrodzie dodatniej. Który prążek zawiera fragment DNA o największej liczbie par zasad?",
            options: [
              "Prążek X położony bliżej katody (−), ponieważ długie cząsteczki napotykają największy opór porów żelu.",
              "Prążek Y położony bliżej anody (+), ponieważ długie cząsteczki są przyciągane najszybciej.",
              "Oba prążki mają identyczną masę cząsteczkową i różnią się wyłącznie zawartością par A-T.",
              "Prążek X składa się z białek ligazy, a nie z kwasów nukleinowych.",
            ],
            correctIndex: 0,
            explanation:
              "Żel agarozowy działa jak sito molekularne: najdłuższe fragmenty DNA poruszają się najwolniej i zostają blisko studzienki przy katodzie (−).",
          },
          {
            id: "bio-m8-l3-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij, dlaczego przy konstruowaniu zrekombinowanego plazmidu DNA korzystniejsze jest przecinanie zarówno wektora, jak i wprowadzanego genu tym samym enzymem restrykcyjnym wytwarzającym tzw. lepkie końce, zamiast rozcinania ich na tępo.",
            modelAnswer:
              "Ten sam enzym rozpoznaje identyczną sekwencję palindromową i zostawia pojedynczoniciowe, nawisające końce (lepkie końce) o wzajemnie komplementarnych zasadach. Pozwala to na utworzenie wiązań wodorowych między wektorem a genem w określonej orientacji, co znacznie ułatwia ligazie DNA kowalencyjne zamknięcie wiązań fosfodiestrowych.",
            rubricChecklist: [
              "wskazano powstanie identycznych / komplementarnych jednoniciowych lepkich końców",
              "wskazano wiązanie się (hybrydyzację / tworzenie wiązań wodorowych) między końcami wektora a wklonowanym fragmentem",
              "powiązano to z wydajniejszym / kierunkowym połączeniem obu cząsteczek przez ligazę DNA",
            ],
          },
        ],
        audioSummaryScript:
          "W biotechnologii molekularnej opanuj trzy flagowe techniki CKE. W PCR denaturacja zachodzi w dziewięćdziesięciu pięciu stopniach, dlatego używa się termostabilnej polimerazy Taq z bakterii gorących źródeł; startery wyznaczają granice odcinka i kierują wydłużeniem nici w siedemdziesięciu dwóch stopniach. W elektroforezie ujemnie naładowany DNA wędruje do dodatniej anody, a krótsze fragmenty biegną najdalej od studzienek. Przy tworzeniu GMO oba DNA tnie ta sama restryktaza dla uzyskania komplementarnych lepkich końców spajanych ligazą, a ludzkie geny bakterie odczytują jako cDNA bez intronów. W CRISPR-Cas9 kierunek wyznacza gRNA, a tnie białko Cas9.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2024 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2024-maj-f2023",
            taskHint:
              "Zad. 15: biotechnologiczne zastosowanie rekombinowanych enzymów degradujących PET",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2017 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2017-maj-f2015",
            taskHint:
              "Zad. 17: etapy otrzymywania organizmu transgenicznego w inżynierii genetycznej",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m8-l4",
        title:
          "Ewolucjonizm (dobór naturalny, dryf, równowaga Hardy'ego-Weinberga, specjacja) oraz Ekologia (nisza Gausego, piramidy energii, sukcesja i obiegi C/N)",
        estimatedMinutes: 15,
        examWeightLabel: "Pewniak CKE • 4–6 pkt w każdym arkuszu",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio4-czesc-902-ekologia-populacji-obiegi-pierwiastkow-i-bioroznorodnosc",
        relatedChapter: {
          label: "Ekologia populacji, obiegi pierwiastków i ewolucja (Biologia na czasie 4)",
          href: "/theory/biologia/bio4-czesc-902-ekologia-populacji-obiegi-pierwiastkow-i-bioroznorodnosc",
        },
        summary:
          "Typy doboru naturalnego (stabilizujący, kierunkowy, rozrywający), obliczenia p²+2pq+q²=1, specjacja allopatryczna vs sympatryczna, narządy homologiczne vs analogiczne, zasada Gausego, zasada 10% Lindemana i obieg azotu.",
        coreExplanation: [
          "W <strong>ewolucji biologicznej</strong> pamiętaj różnicę mechanizmów: <strong>dobór naturalny</strong> działa zawsze kierunkowo na fenotypy (stabilizujący utrzymuje wartość średnią; kierunkowy przesuwa ją w stronę zmienionego środowiska; rozrywający premiuje oba skrajne warianty i sprzyja specjacji). <strong>Dryf genetyczny</strong> to czysto <em>losowa</em> zmiana częstości alleli szczególnie silna w małych populacjach (<strong>efekt wąskiego gardła</strong> oraz <strong>efekt założyciela</strong> — redukują zmienność genetyczną populacji!). Stan braku ewolucji opisuje <strong>prawo Hardy'ego-Weinberga</strong> (<em>p + q = 1</em>; <em>p² + 2pq + q² = 1</em>) w populacji panmiktycznej, nieskończenie wielkiej, bez mutacji, migracji i doboru. Gdy izolacja (geograficzna w <em>specjacji allopatrycznej</em> lub ekologiczna/behawioralna/poliploidalność w <em>specjacji sympatrycznej</em>) doprowadzi do wykształcenia barier rozrodczych, powstają odrębne gatunki. Zestawiaj też <strong>narządy homologiczne</strong> (wspólny plan i pochodzenie — dywergencja, np. skrzydło nietoperza i płetwa wieloryba) oraz <strong>analogiczne</strong> (niezależne pochodzenie o podobnej funkcji — konwergencja, np. skrzydło ptaka i owada).",
          "W <strong>ekologii</strong> gatunek zajmuje w środowisku węższą <em>niszę realizowaną</em> niż <em>niszę podstawową</em> na skutek konkurencji i drapieżnictwa. Według <strong>zasady wykluczania Gausego</strong> dwa gatunki o identycznych niszach ekologicznych nie mogą współwystępować trwale w tym samym siedlisku — słabszy zostaje wyparty lub następuje zróżnicowanie nisz (podział pokarmu lub pory żerowania). W łańcuchach troficznych między kolejnymi poziomami przechodzi średnio zaledwie ok. <strong>10 % energii</strong> (reguła Lindemana — ~90 % jest zużywane na oddychanie, ciepło i niestrawione resztki), co ogranicza liczbę poziomów do 4–5 (wyjątkiem odwróconych piramid liczebności/biomasy mogą być las z jednym drzewem i tysiącami roślinożerców lub fitoplankton o bardzo szybkim tempie obrotu).",
          "<strong>Sukcesja ekologiczna</strong> dzieli się na <strong>pierwotną</strong> (na podłożu całkowicie pozbawionym gleby i diaspor, np. świeżej skale wulkanicznej, wydmach — pionierskie porosty i mszaki) i <strong>wtórną</strong> (po zniszczeniu wcześniejszej biocenozy, np. pożar lasu — z zachowaną glebą i bankiem nasion). W <strong>obiegu azotu</strong> bakterie brodawkowe i wolno żyjące wiążą N₂ do NH₃/NH₄⁺ (<strong>amonifikacja</strong> z rozkładu białek też daje NH₄⁺), bakterie <strong>nitryfikacyjne</strong> (chemoautotrofy tlenowe) utleniają NH₄⁺ → NO₂⁻ → NO₃⁻ (najlepiej przyswajalne przez rośliny), a bakterie <strong>denitryfikacyjne</strong> w glebach beztlenowych redukują NO₃⁻ z powrotem do gazowego N₂. Nadmiar azotanów i fosforanów ze spływów rolniczych wywołuje <strong>eutrofizację</strong> wód (zakwit glonów → obumieranie → rozkład tlenowy przez destruentów → deficyt O₂ i przyducha).",
        ],
        keyTakeaways: [
          "W zadaniach z Hardy'ego-Weinberga zawsze zacznij od częstości fenotypu recesywnego q² → wylicz q = √q² → p = 1 − q → heterozygoty (nosiciele) = 2pq.",
          "Dywergencja daje narządy homologiczne (wspólny przodek, różne funkcje); konwergencja daje narządy analogiczne (różne pochodzenie, podobna funkcja w podobnym środowisku).",
          "Nitryfikacja jest procesem tlenowym dostarczającym azotanów (NO₃⁻) roślinom; denitryfikacja jest procesem beztlenowym uwalniającym N₂ do atmosfery.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Jeśli w populacji częstość choroby autosomalnej recesywnej (q²) wynosi 1 %, to częstość nosicieli (heterozygot 2pq) wynosi również ok. 1 %.",
            correctAnswer:
              "Skoro q² = 0,01, to q = 0,1 oraz p = 1 − 0,1 = 0,9. Częstość heterozygotycznych nosicieli wynosi 2pq = 2 × 0,9 × 0,1 = 0,18, czyli aż 18 % populacji (nie 1 %!).",
            examinerReason:
              "Zapominanie o spierwiastkowaniu q² przed obliczeniem q i 2pq to najczęstszy błąd rachunkowy w zadaniach z genetyki populacyjnej.",
          },
          {
            wrongAnswer:
              "Eutrofizacja zbiorników wodnych zabija ryby bezpośrednio przez to, że sinice i glony zużywają cały tlen już za dnia podczas zakwitu.",
            correctAnswer:
              "Za dnia glony i sinice wytwarzają tlen w fotosyntezie; śmiercionośny deficyt O₂ (przyducha) pojawia się dopiero wtedy, gdy ogromna biomasa obumarłych glonów zaczyna opadać na dno i ulegać rozkładowi tlenowemu przez destruentów bakteryjnych oraz gdy nocne oddychanie zużywa pozostały tlen.",
            examinerReason:
              "Pominięcie kluczowego ogniwa mechanizmu w wyjaśnianiu przyduchy przy eutrofizacji (aktywność tlenowych destruentów/bakterii na obumarłej biomasie).",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m8-l4-tf",
            type: "tf",
            statement:
              "Zbudowanie programu restytucji zagrożonego gatunku wyłącznie w oparciu o kilkanaście ocalałych osobników ze stada tworzy efekt wąskiego gardła i obniża heterozygotyczność oraz zdolność adaptacji populacji w długim okresie.",
            isTrue: true,
            explanation:
              "Prawda — silna redukcja liczby rozrodzczych osobników drastycznie zubaża pulę genową (dryf genetyczny + chów wsobny), zwiększając ryzyko ujawnienia alleli recesywnych letalnych.",
          },
          {
            id: "bio-m8-l4-mcq",
            type: "mcq",
            question:
              "W populacji pozostającej w równowadze Hardy'ego-Weinberga 16 % osobników wykazuje cechę uwarunkowaną allelem recesywnym (aa). Jaki odsetek tej populacji stanowią heterozygoty (Aa)?",
            options: ["16 %", "36 %", "48 %", "84 %"],
            correctIndex: 2,
            explanation:
              "q² = 0,16 → q = 0,4 → p = 0,6 → 2pq = 2 × 0,6 × 0,4 = 0,48 = 48 %.",
          },
          {
            id: "bio-m8-l4-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Na podstawie reguły 10 % wyjaśnij, dlaczego w ekosystemach lądowych produkcja wtórna drapieżników najwyższego rzędu jest wielokrotnie mniejsza niż produkcja pierwotna roślin oraz dlaczego łańcuchy pokarmowe liczą zwykle najwyżej 4–5 ogniw.",
            modelAnswer:
              "Przy przejściu między kolejnymi poziomami troficznymi około 90 % energii zostaje rozproszone lub zużyte na oddychanie komórkowe organizmów i wydalone w postaci niestrawionych resztek, a jedynie około 10 % zostaje wbudowane w biomasę kolejnego poziomu. Z tego powodu po 4–5 poziomach ilość dostępnej energii staje się zbyt mała, by utrzymać populację kolejnego rzędu drapieżników.",
            rubricChecklist: [
              "wskazano straty ~90 % energii na każdym poziomie troficznym (na oddychanie komórkowe / ciepło / niestrawioną materię)",
              "wskazano przekazywanie jedynie ~10 % energii na kolejny poziom",
              "powiązano wyczerpywanie energii z ograniczeniem liczebności biomasy na szczycie i długością łańcuchów pokarmowych",
            ],
          },
        ],
        audioSummaryScript:
          "Zamykamy cały kurs dwoma pewniakami maturalnymi: ewolucją i ekologią. W prawie Hardy’ego-Weinberga zawsze startuj od recesywnych homozygot q kwadrat, spierwiastkuj do samego q, oblicz p jako jeden minus q, a dopiero na końcu wyliczaj nosicieli ze wzoru dwa p q. Pamiętaj: dryf genetyczny w małej populacji zmienia częstość alleli całkowicie losowo, podczas gdy dobór działa kierunkowo na przystosowanie. W ekologii reguła dziesięciu procent tłumaczy długość łańcuchów pokarmowych, zasada Gausego wyklucza dwa identyczne niszowo gatunki, a w obiegu azotu nitryfikacja tlenowo daje roślinom azotany, zaś przeżyźnienie wód wywołuje przyduchę przez bakteryjny rozkład obumarłych zakwitów.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2024 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2024-maj-f2023",
            taskHint:
              "Zad. 21, 22 i 23: ochrona bioróżnorodności, efekt wąskiego gardła w restytucji i allelopatia",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2019 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2019-maj-f2015",
            taskHint:
              "Zad. 16 i Zad. 21: obliczenia Hardy'ego-Weinberga oraz wydajność produkcji wtórnej",
          },
        ],
      }),
    ],
  },
];
