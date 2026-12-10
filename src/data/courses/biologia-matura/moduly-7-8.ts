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
        estimatedMinutes: 19,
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
          "Ruch jonów Na⁺ i K⁺ w polaryzacji spoczynkowej (−70 mV) i depolaryzacji aksonu (próg −55 mV, zasada „wszystko albo nic”, okres refrakcji, przewodzenie skokowe na przewężeniach Ranviera), synapsa pobudzająca (EPSP) vs hamująca (IPSP), toksyny synaptyczne oraz łuk odruchowy i antagonizm układu współczulnego i przywspółczulnego.",
        coreExplanation: [
          "W stanie spoczynku wnętrze aksonu wykazuje ujemny <strong>potencjał spoczynkowy ok. −70 mV</strong> względem płynu zewnątrzkomórkowego. Przyczyną tej polaryzacji jest ciągła aktywność <strong>pompy sodowo-potasowej (Na⁺/K⁺-ATPazy)</strong>, która wbrew gradientowi stężeń wyrzuca 3 jony Na⁺ na zewnątrz i wprowadza 2 jony K⁺ do wnętrza kosztem hydrolizy ATP (stąd wysokie stężenie Na⁺ na zewnątrz i K⁺ wewnątrz), w połączeniu z większą przepuszczalnością błony w spoczynku dla K⁺ przez <strong>kanały potasowe stale otwarte (kanały wycieku K⁺)</strong> oraz obecnością ujemnie naładowanych anionów białkowych w aksoplazmie. Gdy bodziec wywoła miejscową depolaryzację przekraczającą <strong>próg pobudliwości (−55 mV)</strong>, gwałtownie otwierają się <strong>napięciozależne kanały Na⁺</strong> — bierny napływ Na⁺ do wnętrza odwraca polaryzację błony (<strong>depolaryzacja</strong> do ok. +35 mV) zgodnie z zasadą <strong>„wszystko albo nic”</strong> (każdy impuls ma tę samą amplitudę, a siła bodźca kodowana jest <em>częstotliwością</em> wyładowań).",
          "W szczycie potencjału czynnościowego kanały Na⁺ ulegają szybkiej <strong>inaktywacji</strong> (nie można ich ponownie otworzyć żadnym bodźcem — to <strong>okres refrakcji bezwzględnej</strong>), a otwarcie napięciozależnych kanałów <strong>K⁺</strong> powoduje masowy wypływ K⁺ z komórki, przywracając ładunek ujemny (<strong>repolaryzacja</strong>). Ponieważ kanały K⁺ zamykają się z opóźnieniem, zachodzi przejściowa <strong>hiperpolaryzacja</strong> (ok. −80 mV — <strong>okres refrakcji względnej</strong>, wymagający silniejszego bodźca). Refrakcja wymusza <strong>jednokierunkowe rozchodzenie się impulsu</strong> od wzgórka aksonu ku zakończeniom (odcinek za falą jest chwilowo niepobudliwy). W aksonach otoczonych <strong>osłonką mielinową</strong> (wytwarzaną w OUN przez <strong>oligodendrocyty</strong> oplatające wiele aksonów, a w obwodowym przez <strong>komórki Schwanna</strong> — jedna komórka na jeden międzywęźle) kanały jonowe skupiają się w <strong>przewężeniach Ranviera</strong>, dzięki czemu prąd lokalny przeskakuje między przewężeniami (<strong>przewodzenie skokowe</strong> — wielokrotnie szybsze i oszczędniejsze energetycznie dla pompy Na⁺/K⁺ niż przewodzenie ciągłe).",
          "Przekaz sygnału między komórkami odbywa się w <strong>synapsach elektrycznych</strong> (połączenia szczelinowe z koneksonami przepuszczające jony bezpośrednio w obu kierunkach — błyskawiczne, bez opóźnienia, np. w mięśniu sercowym i wybranych interneuronach mózgu) albo w znacznie częstszych <strong>synapsach chemicznych</strong>. W synapsie chemicznej depolaryzacja kolbki presynaptycznej otwiera napięciozależne kanały <strong>Ca²⁺</strong>; napływ Ca²⁺ z płynu zewnątrzkomórkowego uruchamia fuzję pęcherzyków z błoną i <strong>egzocytozę neuroprzekaźnika</strong> do szczeliny synaptycznej. Jeśli neuroprzekaźnik (np. acetylocholina w płytce nerwowo-mięśniowej, glutaminian) otwiera ligandowozależne kanały <strong>Na⁺</strong>/kationowe, powstaje <strong>EPSP (depolaryzujący potencjał postsynaptyczny pobudzający)</strong>; jeśli otwiera kanały <strong>Cl⁻</strong> (napływ Cl⁻) lub <strong>K⁺</strong> (wypływ K⁺), np. GABA i glicyna, powstaje <strong>IPSP (hiperpolaryzujący potencjał hamujący)</strong>.",
          "Aby synapsa mogła odbierać kolejne sygnały, neuroprzekaźnik musi zostać szybko usunięty ze szczeliny przez wychwyt zwrotny, dyfuzję lub rozkład enzymatyczny — np. <strong>acetylocholinoesteraza (AChE)</strong> hydrolizuje acetylocholinę na błonie postsynaptycznej. Zrozumienie tych etapów pozwala bezbłędnie przewidzieć skutki działania neurotoksyn CKE: <strong>toksyna botulinowa</strong> (jad kiełbasiany) blokuje białka fuzyjne pęcherzyków po stronie presynaptycznej (brak uwalniania ACh → <em>porażenie wiotkie</em>); <strong>kurara</strong> kompetycyjnie blokuje receptory ACh na błonie postsynaptycznej mięśnia (brak napływu Na⁺ → <em>porażenie wiotkie</em>); natomiast <strong>związki fosforoorganiczne</strong> (pestycydy, sarin) nieodwracalnie hamują AChE, przez co ACh zalega w szczelinie i wywołuje ciągłą depolaryzację (<em>porażenie spastyczne / drgawki</em>).",
          "Podstawą reakcji nerwowej jest <strong>łuk odruchowy</strong>: receptor → neuron czuciowy (ciało leży w <strong>zwoju międzykręgowym</strong> na <strong>korzeniu grzbietowym</strong> rdzenia) → ośrodek w istocie szarej → neuron ruchowy (ciało w <strong>rogach brzusznych</strong> istoty szarej, akson opuszcza rdzeń <strong>korzeniem brzusznym</strong>) → efektor. W <strong>odruchu monosynaptycznym</strong> (np. kolanowym) między neuronem czuciowym a ruchowym jest jedna synapsa (bez interneuronu — minimalny czas reakcji), a w <strong>odruchu polisynaptycznym</strong> (np. cofnięcia ręki od gorącego przedmiotu) pośredniczą interneurony integrujące skurcz zginaczy i rozluźnienie prostowników. Funkcje trzewne reguluje antagonistyczny <strong>układ autonomiczny</strong>: część <strong>współczulna</strong> (ośrodki piersiowo-lędźwiowe, mediator na efektorze to głównie <strong>noradrenalina</strong>) w stresie przyspiesza akcję serca, rozszerza oskrzela i źrenice, nasila glikogenolizę w wątrobie oraz hamuje perystaltykę i wydzielanie trawienne; część <strong>przywspółczulna</strong> (ośrodki czaszkowo-krzyżowe, m.in. <strong>nerw błędny X</strong>, mediator to <strong>acetylocholina</strong>) zwalnia rytm serca, zwęża oskrzela i źrenice oraz pobudza trawienie i opróżnianie pęcherza.",
        ],
        comparisonMatrix: {
          title:
            "Porównanie typów synaps oraz mechanizmów działania neurotoksyn w zadaniach CKE",
          headers: [
            "Typ synapsy / Czynnik",
            "Mechanizm na błonie i udział jonów",
            "Kierunek przekazu i szybkość",
            "Efekt fizjologiczny / wynik w arkuszu CKE",
          ],
          rows: [
            [
              "Synapsa elektryczna",
              "Bezpośredni przepływ jonów przez białkowe kanały szczelinowe (koneksony) bez neuroprzekaźnika",
              "Dwukierunkowa, praktycznie bez opóźnienia synaptycznego",
              "Synchronizacja skurczu kardiomiocytów w mięśniu sercowym i wybranych sieci neuronów OUN",
            ],
            [
              "Synapsa chemiczna pobudzająca (EPSP)",
              "Napływ Ca²⁺ presynaptycznie → egzocytoza ACh/glutaminianu → otwarcie kanałów Na⁺ (napływ Na⁺)",
              "Ściśle jednokierunkowa (opóźnienie ok. 0,5–1 ms)",
              "Depolaryzacja błony postsynaptycznej przybliżająca potencjał do progu −55 mV",
            ],
            [
              "Synapsa chemiczna hamująca (IPSP)",
              "Napływ Ca²⁺ presynaptycznie → egzocytoza GABA/glicyny → otwarcie kanałów Cl⁻ (napływ) lub K⁺ (wypływ)",
              "Ściśle jednokierunkowa",
              "Hiperpolaryzacja błony postsynaptycznej utrudniająca wywołanie potencjału czynnościowego",
            ],
            [
              "Toksyna botulinowa (jad kiełbasiany)",
              "Rozcina białka SNARE w kolbce presynaptycznej, blokując egzocytozę ACh mimo napływu Ca²⁺",
              "Blokada transmisji w synapsie nerwowo-mięśniowej",
              "Brak pobudzenia sarkolemy → porażenie wiotkie mięśni (zatrzymanie oddechu)",
            ],
            [
              "Kurara",
              "Kompetycyjny antagonista receptora nikotynowego ACh na błonie postsynaptycznej mięśnia",
              "Blokada otwarcia kanałów Na⁺ po stronie postsynaptycznej",
              "Brak depolaryzacji włókna mięśniowego → porażenie wiotkie mimo prawidłowego wydzielania ACh",
            ],
            [
              "Inhibitory AChE (np. sarin, pestycydy)",
              "Nieodwracalne hamowanie acetylocholinoesterazy w szczelinie synaptycznej",
              "Brak rozkładu ACh → ciągła stymulacja receptorów Na⁺",
              "Trwała depolaryzacja i skurcze tężcowe (porażenie spastyczne) przed wyczerpaniem synapsy",
            ],
          ],
          caption:
            "Zestawienie CKE: zawsze odróżniaj miejsce działania jonu Ca²⁺ (kolbka presynaptyczna) od jonów Na⁺/Cl⁻/K⁺ (błona postsynaptyczna).",
        },
        methodologyBox: {
          title:
            "Wpływ stężenia zewnątrzkomórkowego Ca²⁺ na transmisję w złączu nerwowo-mięśniowym",
          scenario:
            "Wyizolowany preparat nerwowo-mięśniowy żaby (nerw kulszowy połączony z mięśniem brzuchatym łydki) umieszczono w trzech naczyniach z izotonicznym roztworem Ringera różniącym się wyłącznie stężeniem jonów wapnia: próba 1 (0,0 mmol/dm³ Ca²⁺ + chelator EGTA), próba 2 (1,8 mmol/dm³ Ca²⁺ — stężenie fizjologiczne) oraz próba 3 (5,0 mmol/dm³ Ca²⁺). Nerw pobudzano identycznymi impulsami progowymi i rejestrowano stężenie acetylocholiny w płynie z okolicy płytki oraz siłę skurczu mięśnia.",
          researchProblem:
            "Wpływ stężenia jonów wapnia (Ca²⁺) w środowisku zewnątrzkomórkowym na uwalnianie acetylocholiny i siłę skurczu mięśnia szkieletowego po pobudzeniu nerwu ruchowego.",
          hypothesis:
            "Zwiększenie stężenia jonów Ca²⁺ w płynie otaczającym złącze nerwowo-mięśniowe nasila uwalnianie acetylocholiny z zakończenia presynaptycznego i zwiększa siłę skurczu mięśnia.",
          independentVariable:
            "Stężenie jonów Ca²⁺ w roztworze Ringera otaczającym złącze nerwowo-mięśniowe (0,0; 1,8; 5,0 mmol/dm³).",
          dependentVariable:
            "Ilość uwolnionej acetylocholiny w szczelinie synaptycznej oraz maksymalna siła skurczu mięśnia szkieletowego.",
          controlSetup:
            "Próba 2 z fizjologicznym stężeniem 1,8 mmol/dm³ Ca²⁺ stanowi próbę kontrolną (odniesienia); we wszystkich próbach utrzymano identyczne stężenie Na⁺ i K⁺, temperaturę, pH, parametry bodźca elektrycznego oraz preparat z tego samego gatunku.",
          expectedConclusion:
            "W próbie bez Ca²⁺ mimo prawidłowego przewodzenia potencjału czynnościowego wzdłuż aksonu nie dochodzi do egzocytozy acetylocholiny ani skurczu mięśnia, natomiast w próbie 5,0 mmol/dm³ Ca²⁺ uwalnianie neuroprzekaźnika i odpowiedź skurczowa są wyższe niż w kontroli — dowodzi to, że napływ Ca²⁺ do kolbki presynaptycznej jest niezbędnym warunkiem egzocytozy w synapsie chemicznej.",
        },
        keyTakeaways: [
          "Podczas depolaryzacji otwierają się kanały dla Na⁺ (bierny napływ do komórki), a podczas repolaryzacji kanały dla K⁺ (bierny wypływ z komórki) — pompa Na⁺/K⁺ nie generuje samego potencjału czynnościowego, lecz odbudowuje gradient spoczynkowy kosztem ATP.",
          "Okres refrakcji bezwzględnej (inaktywacja kanałów Na⁺) wymusza jednokierunkowe przewodzenie impulsu i sprawia, że siłę bodźca układ nerwowy koduje częstotliwością, a nie amplitudą potencjałów.",
          "Jony Ca²⁺ wnikają po stronie PRESYNAPTYCZNEJ, inicjując egzocytozę pęcherzyków synaptycznych; z kolei otwarcie kanałów Na⁺ (EPSP) albo Cl⁻/K⁺ (IPSP) zachodzi na błonie POSTSYNAPTYCZNEJ.",
          "W łuku odruchowym włókna czuciowe wchodzą do rdzenia korzeniem grzbietowym (ciała w zwoju międzykręgowym), a włókna ruchowe wychodzą korzeniem brzusznym (ciała w rogach brzusznych istoty szarej).",
          "Układ współczulny uwalnia na większości efektorów noradrenalinę (mobilizacja organizmu), natomiast układ przywspółczulny (m.in. nerw błędny X) uwalnia acetylocholinę (odpoczynek i trawienie).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Otwarcie napięciozależnych kanałów sodowych po zadziałaniu bodźca zachodzi przy udziale pompy Na⁺/K⁺ zużywającej bezpośrednio ATP na samą depolaryzację.",
            correctAnswer:
              "<strong>Depolaryzacja</strong> i <strong>repolaryzacja</strong> to bierny transport jonów Na⁺ i K⁺ przez kanały jonowe zgodnie z gradientem elektrochemicznym; <strong>pompa Na⁺/K⁺</strong> zużywa ATP stale na utrzymanie i odbudowę spoczynkowego gradientu stężeń.",
            examinerReason:
              "Mylenie biernego przepływu przez kanały bramkowane napięciem w trakcie potencjału czynnościowego z aktywną pompą jonową.",
          },
          {
            wrongAnswer:
              "Acetylocholinesteraza rozkłada acetylocholinę po stronie presynaptycznej przed jej uwolnieniem, aby zwiększyć siłę impulsu.",
            correctAnswer:
              "<strong>Acetylocholinesteraza (AChE)</strong> hydrolizuje acetylocholinę już w <strong>szczelinie synaptycznej</strong> po pobudzeniu błony postsynaptycznej, kończąc sygnał i zapobiegając ciągłej depolaryzacji (jak ma to miejsce przy zatruciu inhibitorami AChE).",
            examinerReason:
              "Błędne rozumienie lokalizacji i funkcji enzymu kończącego transmisję synaptyczną (częste w zadaniach o pestycydach fosforoorganicznych i gazach bojowych).",
          },
          {
            wrongAnswer:
              "Silniejszy bodziec dotykowy wywołuje w aksonie potencjał czynnościowy o większej amplitudzie (np. +70 mV zamiast +35 mV).",
            correctAnswer:
              "Zgodnie z zasadą <strong>„wszystko albo nic”</strong> każdy potencjał czynnościowy po przekroczeniu progu pobudliwości ma stałą amplitudę; większą intensywność bodźca neuron koduje wyższą <strong>częstotliwością potencjałów czynnościowych</strong>.",
            examinerReason:
              "Przenoszenie analogowego obrazu amplitudy na cyfrowe wyładowania potencjału czynnościowego aksonu.",
          },
          {
            wrongAnswer:
              "Osłonki mielinowe wszystkich neuronów ośrodkowego i obwodowego układu nerwowego wytwarzają wyłącznie komórki Schwanna.",
            correctAnswer:
              "W obwodowym układzie nerwowym mielinę tworzą <strong>komórki Schwanna</strong> (jedna komórka otacza odcinek jednego aksonu), natomiast w ośrodkowym układzie nerwowym (mózgowiu i rdzeniu kręgowym) rolę tę pełnią <strong>oligodendrocyty</strong>.",
            examinerReason:
              "Brak rozróżnienia komórek glejowych OUN (oligodendrocyty) i ObUN (komórki Schwanna).",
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
            id: "bio-m7-l1-tf-2",
            type: "tf",
            statement:
              "W odruchu kolanowym (monosynaptycznym) impuls z neuronu czuciowego przekazywany jest do motoneuronu poprzez co najmniej dwa neurony pośredniczące w rogach grzbietowych rdzenia kręgowego.",
            isTrue: false,
            explanation:
              "Fałsz — odruch kolanowy (na rozciąganie) jest odruchem monosynaptycznym: akson neuronu czuciowego tworzy bezpośrednią synapsę pobudzającą na motoneuronie w rogu brzusznym rdzenia, bez udziału interneuronu.",
          },
          {
            id: "bio-m7-l1-mcq",
            type: "mcq",
            question:
              "Toksyna botulinowa zaburza egzocytozę neuroprzekaźnika z zakończenia presynaptycznego, a kurara blokuje receptory acetylocholinowe na błonie komórki mięśniowej. Które stwierdzenie opisuje bezpośredni efekt działania kurary?",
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
              "<strong>Pęcherzyki synaptyczne</strong> zawierające neuroprzekaźnik (oraz aparat jego egzocytozy zależnej od <strong>Ca²⁺</strong>) występują wyłącznie w kolbce aksonalnej błony presynaptycznej, natomiast swoiste białkowe <strong>receptory neuroprzekaźnika</strong> są wbudowane wyłącznie w <strong>błonę postsynaptyczną</strong>, co uniemożliwia przekaz chemiczny w przeciwnym kierunku.",
            rubricChecklist: [
              "wskazano lokalizację pęcherzyków z neuroprzekaźnikiem wyłącznie po stronie presynaptycznej",
              "wskazano obecność swoistych receptorów neuroprzekaźnika wyłącznie na błonie postsynaptycznej",
              "powiązano tę asymetrię budowy z brakiem możliwości wywołania sygnału w odwrotnym kierunku",
            ],
          },
          {
            id: "bio-m7-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–1 pkt",
            prompt:
              "Porównaj działanie części współczulnej i przywspółczulnej autonomicznego układu nerwowego na akcję serca oraz perystaltykę jelita cienkiego, wskazując główne neuroprzekaźniki uwalniane bezpośrednio przy efektorach.",
            modelAnswer:
              "Część <strong>współczulna</strong> uwalnia przy efektorze głównie <strong>noradrenalinę</strong>, która <strong>przyspiesza akcję serca</strong> i <strong>hamuje perystaltykę</strong> jelit, natomiast część <strong>przywspółczulna</strong> uwalnia <strong>acetylocholinę</strong>, która <strong>zwalnia rytm serca</strong> oraz <strong>nasila perystaltykę</strong> i wydzielanie trawienne.",
            rubricChecklist: [
              "zestawiono wpływ obu części na akcję serca (współczulna przyspiesza vs przywspółczulna zwalnia)",
              "zestawiono wpływ obu części na perystaltykę jelit (współczulna hamuje vs przywspółczulna pobudza)",
              "wskazano poprawne neuroprzekaźniki pozazwojowe przy efektorach (noradrenalina vs acetylocholina)",
            ],
          },
          {
            id: "bio-m7-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wykaż związek między obecnością okresu refrakcji bezwzględnej w błonie aksonu a jednokierunkowym przewodzeniem potencjału czynnościowego od wzgórka aksonu ku synapsie.",
            modelAnswer:
              "Podczas <strong>okresu refrakcji bezwzględnej</strong> napięciozależne kanały <strong>Na⁺</strong> na odcinku aksonu, przez który właśnie przeszedł potencjał czynnościowy, pozostają w stanie <strong>inaktywacji</strong> i nie mogą ponownie się otworzyć. Dzięki temu prądy lokalne pobudzają wyłącznie niepobudzony jeszcze sąsiedni fragment błony przed falą, uniemożliwiając cofnięcie się impulsu.",
            rubricChecklist: [
              "wskazano stan inaktywacji napięciozależnych kanałów Na⁺ w okresie refrakcji bezwzględnej",
              "zaznaczono brak możliwości ponownej depolaryzacji odcinka leżącego za falą pobudzenia",
              "powiązano tę właściwość z propagacją impulsu wyłącznie w stronę kolbki aksonalnej",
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
        estimatedMinutes: 18,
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
          "Geometria mięśnia rzęskowego i więzadełek Zinna w akomodacji, korekcja krótkowzroczności, dalekowzroczności i astygmatyzmu, odwrócona budowa siatkówki (warstwa barwnikowa z melaniną, pręciki z rodopsyną vs czopki w plamce żółtej, plamka ślepa) oraz przewodzenie drgań w uchu (kosteczki słuchowe, narząd Cortiego, trąbka Eustachiusza, kanały półkoliste i otolity).",
        coreExplanation: [
          "<strong>Akomodacja oka</strong> polega na zmianie krzywizny elastycznej soczewki w zależności od odległości przedmiotu. Gdy obserwujemy obiekt <strong>z bliska</strong>, okrężny <strong>mięsień rzęskowy kurczy się</strong> (zmniejsza średnicę swojego pierścienia), przez co przyczepione do niego <strong>więzadła obwódkowe (więzadełka Zinna) ulegają rozluźnieniu</strong> — uwolniona od naciągu soczewka dzięki własnej sprężystości <strong>zaokrągla się (staje się bardziej wypukła)</strong> i silniej załamuje rozbieżne promienie świetlne, ogniskując je na siatkówce. Podczas patrzenia w dal mięsień rzęskowy rozkurcza się, więzadełka napinają się i spłaszczają soczewkę. Gdy układ optyczny załamuje światło zbyt mocno lub gałka oczna jest wydłużona (<strong>krótkowzroczność</strong>), obraz powstaje <em>przed siatkówką</em> — korygują go soczewki <strong>rozpraszające (dwuwklęsłe)</strong>. Przy zbyt krótkiej gałce lub słabym załamywaniu (<strong>dalekowzroczność</strong>) obraz ogniskowałby <em>za siatkówką</em> — pomagają soczewki <strong>skupiające (dwuwypukłe)</strong>, natomiast nierówną krzywiznę rogówki lub soczewki (<strong>astygmatyzm</strong>) wyrównują soczewki <strong>cylindryczne</strong>.",
          "<strong>Siatkówka kręgowców</strong> ma charakterystyczną <strong>budowę odwróconą</strong>: wiązka światła przechodzi kolejno przez warstwę włókien nerwowych i <strong>komórek zwojowych</strong>, następnie przez warstwę <strong>komórek dwubiegunowych</strong>, aby dopiero na końcu dotrzeć do segmentów zewnętrznych <strong>fotoreceptorów (pręcików i czopków)</strong> skierowanych w stronę naczyniówki. Bezpośrednio za nimi leży <strong>nabłonek barwnikowy z melaniną</strong>, która pochłania niewychwycone fotony i <strong>zapobiega odbiciom wewnętrznym światła</strong> w gałce ocznej (utrzymując ostrość i kontrast obrazu) oraz uczestniczy w regeneracji barwników wzrokowych. Miejsce, w którym aksony komórek zwojowych opuszczają oko jako nerw wzrokowy II — <strong>tarcza nerwu wzrokowego (plamka ślepa)</strong> — nie zawiera żadnych fotoreceptorów.",
          "Fotoreceptory dzielą się funkcjonalnie na dwie populacje. <strong>Pręciki</strong> zawierają barwnik <strong>rodopsynę</strong> (białko opsynę sprzężone z 11-cis-retinalem — pochodną <strong>witaminy A</strong>); wiele pręcików zbiega się na pojedynczej komórce dwubiegunowej (<strong>wysoka konwergencja</strong>), co daje ogromną czułość przy słabym oświetleniu (widzenie skotopowe, w odcieniach szarości) kosztem niskiej rozdzielczości — niedobór witaminy A upośledza odbudowę rodopsyny i wywołuje <strong>ślepotę zmierzchową („kurzą ślepotę”)</strong>. <strong>Czopki</strong> posiadają trzy odmiany jodopsyn wrażliwych na barwy czerwoną, zieloną i niebieską (RGB) i skupiają się w <strong>dołku środkowym plamki żółtej</strong>, gdzie niemal każdy czopek łączy się w układzie <strong>1:1</strong> z komórką dwubiegunową i zwojową (brak konwergencji → maksymalna <strong>ostrość wzroku</strong> i widzenie barwne za dnia).",
          "W <strong>narządzie słuchu</strong> fala dźwiękowa wprowadza w drgania <strong>błonę bębenkową</strong>, skąd energia mechaniczna przekazywana jest przez trzy połączone stawowo <strong>kosteczki słuchowe ucha środkowego</strong> (młoteczek → kowadełko → strzemiączko) na znacznie mniejszą powierzchnię <strong>okienka owalnego</strong>. Ten układ dźwigni i różnicy powierzchni <strong>wzmacnia amplitudę ciśnienia</strong> fali (kompensując przejście drgań z powietrza do cieczy), a ciśnienie po obu stronach błony bębenkowej wyrównuje <strong>trąbka słuchowa (Eustachiusza)</strong> łącząca jamę bębenkową z częścią nosową gardła. Ruch strzemiączka wprawia w drgania <strong>przychłonkę</strong> w schodach przedsionka i schodach bębenkowych <strong>ślimaka</strong> (drgania rozładowuje elastyczna błona <strong>okienka okrągłego</strong>), co wywołuje falę przemieszczającą <strong>błonę podstawną</strong> (wysokie częstotliwości pobudzają jej sztywną podstawę, niskie — wiotki wierzchołek).",
          "Unoszenie błony podstawnej w ślimaku dociska i ugina <strong>stereocylia (rzęski)</strong> komórek słuchowych <strong>narządu Cortiego</strong> o położoną nad nimi sztywną <strong>błonę nakrywkową</strong>. Mechaniczne zgięcie stereocyliów otwiera kanały kationowe (K⁺/Ca²⁺), prowadząc do <strong>depolaryzacji</strong> komórki receptorowej i uwolnienia neuroprzekaźnika do włókien nerwu przedsionkowo-ślimakowego (VIII). Niezależnie od słuchu część przedsionkowa ucha wewnętrznego rejestruje położenie i ruch ciała: trzy ustawione prostopadle do siebie <strong>kanały półkoliste</strong> wykrywają dzięki bezwładności śródchłonki w bańkach <strong>przyspieszenia kątowe (ruchy obrotowe głowy)</strong>, natomiast <strong>woreczek i łagiewka</strong> zawierają plamki statyczne przykryte galaretowatą błoną z kryształkami węglanu wapnia (<strong>otolitami</strong>), których przesunięcie rejestruje <strong>przyspieszenia liniowe oraz położenie głowy względem siły grawitacji</strong>.",
        ],
        comparisonMatrix: {
          title:
            "Fotoreceptory siatkówki oraz mechanoreceptory ucha wewnętrznego — zestawienie egzaminacyjne CKE",
          headers: [
            "Struktura / Receptor",
            "Bodziec specyficzny i element czuciowy",
            "Lokalizacja oraz organizacja sygnału",
            "Funkcja fizjologiczna i najczęstsze zaburzenie CKE",
          ],
          rows: [
            [
              "Pręciki siatkówki",
              "Światło o małym natężeniu; barwnik rodopsyna (opsyna + retinal z witaminy A)",
              "Peryferyjne obszary siatkówki (brak w dołku środkowym); wysoka konwergencja na neurony dwubiegunowe",
              "Widzenie zmierzchowe (skotopowe), achromatyczne; niedobór witaminy A → ślepota zmierzchowa",
            ],
            [
              "Czopki siatkówki",
              "Światło dzienne (barwy RGB); trzy rodzaje opsyn czopkowych",
              "Skupione w plamce żółtej, szczególnie w dołku środkowym; połączenia niemal 1:1 (niska konwergencja)",
              "Widzenie barwne (fotopowe) i najwyższa ostrość wzroku; brak opsyn → daltonizm",
            ],
            [
              "Narząd Cortiego (ślimak)",
              "Fala mechaniczna cieczy (przychłonki); uginanie stereocyliów o błonę nakrywkową",
              "Błona podstawna przewodu ślimakowego ucha wewnętrznego (tonotopia częstotliwości)",
              "Odbiór dźwięków (depolaryzacja komórek rzęsatych → nerw VIII); uszkodzenie rzęsek → głuchota odbiorcza",
            ],
            [
              "Kanały półkoliste",
              "Bezwładność śródchłonki wyginająca osklepek w bańkach błoniastych",
              "Trzy prostopadłe płaszczyzny w uchu wewnętrznym",
              "Rejestracja przyspieszeń kątowych (ruchów obrotowych głowy w 3 osiach)",
            ],
            [
              "Woreczek i łagiewka",
              "Przesunięcie galaretowatej błony obciążonej kryształkami CaCO₃ (otolitami)",
              "Przedsionek błędnika błoniastego ucha wewnętrznego",
              "Rejestracja przyspieszeń liniowych (np. jazda windą) oraz statycznego nachylenia głowy względem grawitacji",
            ],
          ],
          caption:
            "Pamiętaj: ucho środkowe (kosteczki i trąbka słuchowa) jedynie przewodzi i wzmacnia drgania oraz wyrównuje ciśnienie — właściwe receptory leżą wyłącznie w uchu wewnętrznym.",
        },
        methodologyBox: {
          title:
            "Adaptacja siatkówki do ciemności oraz rozkład pręcików i czopków w polu widzenia",
          scenario:
            "Badaniom poddano dwie grupy zdrowych ochotników po 25 minutach przebywania w całkowitej ciemności: grupie A prezentowano słabe błyski światła białego na obwodzie pola widzenia (20° od osi optycznej), a grupie B identyczne błyski kierowano dokładnie w centrum pola widzenia (dołek środkowy plamki żółtej). Wyznaczono minimalne natężenie światła (próg pobudliwości) rozpoznawane w obu strefach oraz oceniono zdolność rozpoznawania barwy błysku.",
          researchProblem:
            "Porównanie progu wrażliwości na światło o bardzo małym natężeniu oraz zdolności rozróżniania barw między dołkiem środkowym plamki żółtej a obwodową częścią siatkówki po adaptacji do ciemności.",
          hypothesis:
            "Obwodowa część siatkówki wykazuje znacznie niższy próg pobudliwości dla słabego światła niż dołek środkowy plamki żółtej, ale nie umożliwia rozpoznawania barw.",
          independentVariable:
            "Miejsce padania bodźca świetlnego na siatkówkę (centrum — dołek środkowy vs obwód — 20° od osi widzenia).",
          dependentVariable:
            "Minimalne natężenie światła wywołujące wrażenie wzrokowe oraz poprawność rozpoznania barwy bodźca.",
          controlSetup:
            "Wszyscy badani przeszli identyczną 25-minutową adaptację do ciemności (regeneracja rodopsyny), użyto tej samej długości fali światła odniesienia i jednakowego czasu ekspozycji bodźca; punkt centralny służył jako układ porównawczy dla widzenia fotopowego.",
          expectedConclusion:
            "Próg wykrycia światła na obwodzie siatkówki jest wielokrotnie niższy niż w dołku środkowym, lecz badani postrzegają błysk jako bezbarwny — potwierdza to dominację wrażliwych pręcików o dużej konwergencji na obwodzie oraz koncentrację czopków wymagających silniejszego światła w dołku środkowym.",
        },
        keyTakeaways: [
          "Widzenie z bliska = skurcz okrężnego mięśnia rzęskowego → rozluźnienie więzadełek Zinna → elastyczne uwypuklenie soczewki; widzenie w dal = rozkurcz mięśnia → napięcie więzadełek → spłaszczenie soczewki.",
          "Krótkowzroczność (obraz przed siatkówką) koryguje soczewka rozpraszająca (−), dalekowzroczność (obraz za siatkówką) soczewka skupiająca (+), a astygmatyzm soczewka cylindryczna.",
          "Odwrócona siatkówka przepuszcza światło kolejno przez warstwę komórek zwojowych i dwubiegunowych do fotoreceptorów; melanina w nabłonku barwnikowym pochłania rozproszone promienie, chroniąc ostrość obrazu.",
          "Niedobór witaminy A zaburza regenerację retinalu w rodopsynie pręcików (ślepota zmierzchowa), a największa ostrość widzenia w dołku środkowym wynika z układu 1:1 czopków i komórek dwubiegunowych.",
          "Kosteczki słuchowe wzmacniają ciśnienie fali na okienko owalne; dźwięk odbierają rzęski narządu Cortiego w ślimaku, obroty — kanały półkoliste, a przyspieszenia liniowe i grawitację — otolity woreczka i łagiewki.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Aby obejrzeć tekst książki z bliska, mięsień rzęskowy rozkurcza się i mocniej naciąga soczewkę na boki, czyniąc ją grubszą.",
            correctAnswer:
              "Oglądanie bliskich przedmiotów wymaga <strong>skurczu okrężnego mięśnia rzęskowego</strong>, co <strong>zmniejsza napięcie więzadełek obwódkowych</strong> utrzymujących soczewkę i pozwala jej elastycznie zwiększyć wypukłość.",
            examinerReason:
              "Okrężna geometria mięśnia rzęskowego: skurcz zacieśnia obwód i ZMNIEJSZA naprężenie więzadełek, dokładnie odwrotnie niż intuicja liniowa.",
          },
          {
            wrongAnswer:
              "Światło padające do oka najpierw uderza bezpośrednio w warstwę pręcików i czopków, zanim dotrze do komórek nerwowych siatkówki.",
            correctAnswer:
              "Siatkówka kręgowców ma <strong>budowę odwróconą</strong>: światło przechodzi najpierw przez warstwę <strong>komórek zwojowych</strong> i <strong>dwubiegunowych</strong>, aby pobudzić zewnętrzne segmenty pręcików i czopków skierowane ku warstwie barwnikowej.",
            examinerReason:
              "Znajomość odwróconego układu warstw siatkówki jest regularnie sprawdzana na schematach przekrojów oka CKE.",
          },
          {
            wrongAnswer:
              "Niedobór witaminy A powoduje daltonizm (brak rozróżniania barwy czerwonej i zielonej), ponieważ uszkadza czopki w plamce ślepej.",
            correctAnswer:
              "Witamina A jest prekursorem <strong>retinalu</strong> wchodzącego w skład <strong>rodopsyny pręcików</strong> (dlatego jej niedobór powoduje <strong>ślepotę zmierzchową</strong>, a nie daltonizm będący zwykle wadą genetyczną opsyn czopkowych); ponadto w plamce ślepej nie ma żadnych fotoreceptorów.",
            examinerReason:
              "Zbitka trzech błędów naraz: rola witaminy A w rodopsynie vs wady genetyczne barw oraz mylenie plamki żółtej z tarczą nerwu wzrokowego.",
          },
          {
            wrongAnswer:
              "Kanały półkoliste wykrywają wysokość dźwięku o niskiej częstotliwości, a narząd Cortiego rejestruje ruchy obrotowe głowy.",
            correctAnswer:
              "Dźwięki o wszystkich słyszalnych częstotliwościach odbiera <strong>narząd Cortiego na błonie podstawnej ślimaka</strong>, natomiast <strong>kanały półkoliste</strong> rejestrują <strong>przyspieszenia kątowe</strong> (obroty głowy), a woreczek i łagiewka z otolitami — przyspieszenia liniowe i grawitację.",
            examinerReason:
              "Mylenie funkcji ślimaka (słuch) z błędnikiem przedsionkowym (równowaga dynamiczna i statyczna).",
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
            id: "bio-m7-l2-tf-2",
            type: "tf",
            statement:
              "Trąbka słuchowa (Eustachiusza) przenosi drgania mechaniczne strzemiączka bezpośrednio do przychłonki ślimaka ucha wewnętrznego.",
            isTrue: false,
            explanation:
              "Fałsz — drgania ze strzemiączka przekazywane są do ślimaka przez okienko owalne; trąbka słuchowa łączy jamę bębenkową z gardłem i służy wyłącznie do wyrównywania ciśnienia powietrza po obu stronach błony bębenkowej.",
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
              "<strong>Melanina</strong> w warstwie barwnikowej <strong>pochłania nadmiar światła</strong>, które przeniknęło obok pręcików i czopków, co <strong>zapobiega jego odbiciu wstecznemu i rozpraszaniu</strong> wewnątrz gałki ocznej — dzięki temu fotoreceptory nie są powtórnie drażnione światłem odbitym, a obraz na siatkówce zachowuje ostrość i kontrast.",
            rubricChecklist: [
              "wskazano pochłanianie nadmiaru / rozproszonego światła przez melaninę",
              "wskazano zapobieganie odbiciom światła wewnątrz gałki ocznej na siatkówce",
              "powiązano brak rozproszenia światła z większą ostrością i kontrastem obrazu",
            ],
          },
          {
            id: "bio-m7-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij rolę układu kosteczek słuchowych oraz różnicy powierzchni między błoną bębenkową a okienkiem owalnym w skutecznym odbiorze dźwięków u ssaków lądowych.",
            modelAnswer:
              "<strong>Kosteczki słuchowe</strong> (młoteczek, kowadełko, strzemiączko) działają jak <strong>dźwignia mechaniczna</strong> skupiająca drgania z dużej powierzchni <strong>błony bębenkowej</strong> na wielokrotnie mniejszej powierzchni <strong>okienka owalnego</strong>, co <strong>zwiększa ciśnienie fali</strong> i umożliwia pokonanie większego oporu (bezwładności) cieczy wypełniającej ślimak (przychłonki) w porównaniu z powietrzem.",
            rubricChecklist: [
              "wskazano skupienie siły drgań z dużej błony bębenkowej na małym okienku owalnym (oraz mechanizm dźwigni kosteczek)",
              "podano skutek w postaci wzmocnienia ciśnienia fali akustycznej",
              "powiązano wzmocnienie ciśnienia z koniecznością wprawienia w ruch gęstszej cieczy (przychłonki) w uchu wewnętrznym",
            ],
          },
          {
            id: "bio-m7-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–1 pkt",
            prompt:
              "Porównaj pręciki i czopki siatkówki człowieka pod względem wrażliwości na natężenie światła oraz stopnia zbieżności (konwergencji) ich połączeń z komórkami dwubiegunowymi, podając konsekwencję tej różnicy dla jakości widzenia.",
            modelAnswer:
              "<strong>Pręciki</strong> reagują już na bardzo słabe światło i cechuje je <strong>wysoka konwergencja</strong> (wiele pręcików pobudza jedną komórkę dwubiegunową, co sumuje sygnały i zwiększa czułość kosztem rozdzielczości), natomiast <strong>czopki</strong> wymagają silniejszego światła dziennego i w dołku środkowym łączą się z neuronami w proporcji <strong>1:1</strong>, zapewniając najwyższą <strong>ostrość widzenia</strong>.",
            rubricChecklist: [
              "porównano wrażliwość na światło (pręciki — słabe/zmierzchowe vs czopki — silne/dzienne)",
              "porównano stopień konwergencji połączeń (wysoka u pręcików vs bliska 1:1 u czopków w plamce żółtej)",
              "powiązano architekturę połączeń ze skutkiem funkcjonalnym (czułość kosztem ostrości vs maksymalna ostrość obrazu)",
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
        estimatedMinutes: 19,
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
          "Transdukcja sygnału hormonów peptydowych/katecholaminowych (receptor błonowy, cAMP) vs steroidowych i T₃/T₄ (receptor jądrowy, transkrypcja), hierarchia TRH→TSH→T₃/T₄ i CRH→ACTH→kortyzol, profile kliniczne (wole jodowe, choroba Gravesa, niedoczynność pierwotna vs wtórna), neurosekrecja ADH/oksytocyny oraz regulacja glukozy i Ca²⁺.",
        coreExplanation: [
          "Mechanizm odbioru sygnału przez komórkę docelową wynika z budowy chemicznej hormonu. <strong>Hormony peptydowe, białkowe i katecholaminy</strong> (np. insulina, glukagon, adrenalina, TSH, ADH) są hydrofilowe i nie przechodzą przez hydrofobowe wnętrze dwuwarstwy lipidowej, dlatego wiążą się ze swoistymi <strong>receptorami na powierzchni błony komórkowej</strong>. Związanie liganda aktywuje białko G i cyklazę adenylową, podnosząc stężenie <strong>wtórnego przekaźnika (np. cAMP)</strong>, który przez kinazy białkowe szybko modyfikuje aktywność istniejących już enzymów w cytozolu. Natomiast lipofilowe <strong>hormony steroidowe</strong> (kortyzol, aldosteron, estradiol, testosteron) oraz jodowane pochodne tyrozyny — <strong>tyroksyna (T₄) i trijodotyronina (T₃)</strong> — przenikają przez błonę komórkową, łączą się z <strong>receptorami wewnątrzkomórkowymi (cytozolowymi lub jądrowymi)</strong> i jako czynniki transkrypcyjne bezpośrednio regulują <strong>transkrypcję określonych genów</strong> (wolniejszy, lecz trwalszy efekt metaboliczny).",
          "Większość gruczołów podlega osi <strong>podwzgórze–przedni płat przysadki (gruczołowy)</strong> połączonej naczyniowym krążeniem wrotnym przysadki. Podwzgórze wydziela <strong>liberyny</strong> (np. <strong>TRH</strong>, <strong>CRH</strong>), które stymulują przedni płat przysadki do uwalniania <strong>hormonów tropowych</strong>: <strong>TSH</strong> pobudza tarczycę do syntezy T₃ i T₄ (przyspieszających metabolizm podstawowy, aktywność Na⁺/K⁺-ATPazy, termogenezę i dojrzewanie OUN), a <strong>ACTH</strong> pobudza korę nadnerczy do wydzielania <strong>kortyzolu</strong> (nasilającego glukoneogenezę, lipolizę i hamującego reakcję zapalną w stresie przewlekłym). Wzrost stężenia hormonów docelowych (T₃/T₄ lub kortyzolu) hamuje wydzielanie zarówno podwzgórza, jak i przysadki na zasadzie <strong>ujemnego sprzężenia zwrotnego</strong>.",
          "Na znajomości pętli sprzężenia zwrotnego CKE buduje zadania diagnostyczne o tarczycy. W <strong>niedoborze jodu</strong> tarczyca nie może syntetyzować T₃/T₄ — niskie stężenie T₃/T₄ znosi hamowanie zwrotne, więc przysadka wydziela bardzo dużo <strong>TSH</strong>, które pobudza rozrost gruczołu (<strong>wole endemiczne</strong>). Ten sam profil (niskie fT₄, wysokie TSH) cechuje <strong>pierwotną niedoczynność tarczycy</strong>, podczas gdy uszkodzenie samej przysadki daje <strong>niedoczynność wtórną</strong> (niskie zarówno TSH, jak i fT₄). Odwrotnie w <strong>chorobie Gravesa-Basedowa</strong> (autoimmunologicznej nadczynności): przeciwciała stale stymulują receptor TSH na tarczycy — wysokie T₃/T₄ silnie hamuje przysadkę, dając obraz wysokiego fT₄ przy <strong>skrajnie niskim (zahamowanym) TSH</strong>. Tymczasem <strong>tylny płat przysadki (nerwowy)</strong> nie syntetyzuje hormonów, lecz wyłącznie magazynuje i uwalnia wyprodukowane w ciałach komórek neurosekrecyjnych podwzgórza <strong>oksytocynę</strong> (skurcze macicy i wypływ mleka) oraz <strong>wazopresynę (ADH)</strong>, która wbudowuje akwaporyny-2 w kanaliku zbiorczym nerki, zwiększając resorpcję zwrotną wody i zagęszczając mocz.",
          "<strong>Regulacja glikemii</strong> nie podlega przysadce, lecz bezpośrednio wysepkom Langerhansa trzustki. Przy hiperglikemii poposiłkowej komórki <strong>β</strong> trzustki wydzielają <strong>insulinę</strong>, która zwiększa wbudowanie transporterów <strong>GLUT4</strong> w błony miocytów i adipocytów, nasila glikolizę, lipogenezę oraz <strong>glikogenogenezę</strong> (syntezę glikogenu w wątrobie i mięśniach) i hamuje glukoneogenezę, obniżając stężenie glukozy we krwi. Niedobór insuliny (niszczenie komórek β w cukrzycy typu I) lub oporność receptorów na insulinę (typ II) skutkują hiperglikemią i glukozurią. Antagonistycznie do insuliny działają trzy główne hormony hiperglikemiczne: <strong>glukagon</strong> z komórek <strong>α</strong> trzustki (pobudza <strong>glikogenolizę</strong> i <strong>glukoneogenezę</strong> w wątrobie na czczo), <strong>adrenalina</strong> z rdzenia nadnerczy (szybki wyrzut glukozy z glikogenu wątrobowego przez receptor błonowy i cAMP w stresie) oraz <strong>kortyzol</strong> z kory nadnerczy.",
          "Również stężenie jonów wapnia (<strong>Ca²⁺</strong>) we krwi regulowane jest niezależnie od przysadki przez parę antagonistów. Gdy poziom Ca²⁺ we krwi spada (hipokalcemia), przytarczyce wydzielają <strong>parathormon (PTH)</strong>, który stymuluje osteoklasty do uwalniania Ca²⁺ z kości, zwiększa wchłanianie zwrotne Ca²⁺ w kanalikach nerkowych (hamując reabsorpcję fosforanów) oraz aktywuje w nerkach przemianę witaminy D do aktywnego <strong>kalcytriolu</strong> wzmagającego wchłanianie Ca²⁺ z jelita cienkiego. Nadmiar Ca²⁺ (hiperkalcemia) pobudza komórki C tarczycy do wydzielania <strong>kalcytoniny</strong>, która hamuje aktywność osteoklastów i sprzyja odkładaniu wapnia w tkance kostnej.",
        ],
        comparisonMatrix: {
          title:
            "Profile hormonalne osi TRH–TSH–T₃/T₄ oraz porównanie hormonów regulujących glikemię i kalcemię",
          headers: [
            "Stan fizjologiczny / Zaburzenie",
            "Stężenie TSH (lub bodziec pierwotny)",
            "Stężenie hormonu / efektora docelowego",
            "Mechanizm sprzężenia zwrotnego i konsekwencja",
          ],
          rows: [
            [
              "Niedobór jodu w diecie (wole endemiczne)",
              "Wysokie TSH (brak hamowania przysadki)",
              "Niskie fT₃ / fT₄ (brak jodu do syntezy)",
              "Brak ujemnego sprzężenia zwrotnego → nadmiar TSH pobudza przerost tarczycy (wole)",
            ],
            [
              "Pierwotna niedoczynność tarczycy",
              "Wysokie TSH",
              "Niskie fT₃ / fT₄",
              "Uszkodzenie tarczycy znosi hamowanie zwrotne przysadki; spadek metabolizmu i termogenezy",
            ],
            [
              "Wtórna niedoczynność tarczycy",
              "Niskie TSH (uszkodzenie przysadki)",
              "Niskie fT₃ / fT₄",
              "Brak bodźca tropowego TSH powoduje wtórny spadek aktywności zdrowej tarczycy",
            ],
            [
              "Choroba Gravesa-Basedowa (nadczynność)",
              "Skrajnie niskie (zahamowane) TSH",
              "Wysokie fT₃ / fT₄ (stymulacja autoprzeciwciałami)",
              "Nadmiar T₃/T₄ silnie hamuje przysadkę; tachykardia, chudnięcie, wysoka potliwość",
            ],
            [
              "Hiperglikemia poposiłkowa (insulina)",
              "Wysokie stężenie glukozy pobudza komórki β trzustki",
              "Wzrost insuliny, spadek glukagonu",
              "Transportery GLUT4 + glikogenogeneza w wątrobie i mięśniach obniżają glikemię",
            ],
            [
              "Hipokalcemia (PTH + kalcytriol)",
              "Niski poziom Ca²⁺ we krwi pobudza przytarczyce",
              "Wzrost PTH i aktywnego kalcytriolu (spadek kalcytoniny)",
              "Resorpcja Ca²⁺ z kości, reabsorpcja w nerkach i wchłanianie w jelitach podnoszą Ca²⁺",
            ],
          ],
          caption:
            "Zasada CKE: w chorobach pierwotnych gruczołu docelowego kierunek zmian TSH i T₃/T₄ jest PRZECIWNY; w chorobach przysadki (wtórnych) oba parametry zmieniają się w tę samą stronę.",
        },
        methodologyBox: {
          title:
            "Wpływ tyroksyny i inhibitora syntezy hormonów tarczycy na tempo zużycia tlenu u ssaków",
          scenario:
            "Trzy wyrównane wiekowo i masowo grupy dorosłych szczurów hodowano w temperaturze 22 °C na standardowej diecie: grupie I podawano codziennie roztwór soli fizjologicznej (kontrola), grupie II podawano egzogenną tyroksynę (T₄), a grupie III — propylotiouracyl (PTU, lek blokujący jodowanie tyrozyny w tarczycy). Po 14 dniach zmierzono u wszystkich osobników zużycie O₂ w cm³/(g masy ciała · h) w komorze respirometrycznej oraz masę gruczołu tarczowego.",
          researchProblem:
            "Wpływ podawania tyroksyny (T₄) oraz blokowania syntezy hormonów tarczycy (PTU) na tempo metabolizmu podstawowego (zużycie tlenu) i masę tarczycy u szczura.",
          hypothesis:
            "Podawanie tyroksyny zwiększa zużycie tlenu na jednostkę masy ciała i zmniejsza masę tarczycy wskutek zahamowania TSH, natomiast blokada syntezy T₃/T₄ obniża metabolizm i wywołuje przerost tarczycy.",
          independentVariable:
            "Rodzaj podawanego preparatu wpływającego na stężenie hormonów tarczycy (sól fizjologiczna vs tyroksyna vs inhibitor PTU).",
          dependentVariable:
            "Jednostkowe zużycie tlenu (cm³ O₂ / g · h) oraz masa gruczołu tarczowego po 14 dniach doświadczenia.",
          controlSetup:
            "Grupa I otrzymująca obojętną sól fizjologiczną w tej samej objętości i o tej samej porze dnia; wszystkie grupy utrzymywano w stałej temperaturze 22 °C, przy tym samym dostępie do pokarmu i wody.",
          expectedConclusion:
            "Szczury otrzymujące T₄ wykazują najwyższe zużycie O₂ i zmniejszoną masę własnej tarczycy (ujemne sprzężenie zwrotne hamuje TSH), natomiast szczury z PTU mają najniższe zużycie O₂ oraz wyraźnie powiększoną tarczycę (niskie T₄ odblokowuje wydzielanie TSH, powodując przerost gruczołu).",
        },
        keyTakeaways: [
          "Hormony peptydowe i adrenalina działają szybko przez receptory błonowe i wtórne przekaźniki (np. cAMP); steroidy i tyroksyna T₃/T₄ wnikają do komórki, łączą się z receptorami jądrowymi/cytozolowymi i regulują transkrypcję.",
          "Oś podwzgórze–przysadka reguluje tarczycę (TRH→TSH), korę nadnerczy (CRH→ACTH) i gonady; NIE reguluje wysp trzustkowych, przytarczyc ani rdzenia nadnerczy.",
          "Tylny płat przysadki nie produkuje hormonów — jedynie magazynuje i uwalnia wazopresynę (ADH) oraz oksytocynę syntetyzowane w podwzgórzu.",
          "W pierwotnej niedoczynności tarczycy lub niedoborze jodu fT₄ spada, a TSH rośnie (brak hamowania zwrotnego); w chorobie Gravesa-Basedowa wysokie fT₄ silnie tłumi TSH.",
          "Insulina obniża glikemię (GLUT4 + glikogenogeneza), a glukagon, adrenalina i kortyzol ją podnoszą; PTH z kalcytriolem podnosi poziom Ca²⁺ we krwi, działając antagonistycznie do kalcytoniny.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Tylny płat przysadki mózgowej produkuje wazopresynę (ADH) oraz oksytocynę pod wpływem hormonów tropowych podwzgórza.",
            correctAnswer:
              "<strong>Oksytocyna i wazopresyna (ADH)</strong> są syntetyzowane w ciałach komórek neurosekrecyjnych <strong>podwzgórza</strong> i transportowane aksonami do <strong>tylnego płata przysadki</strong>, który wyłącznie je magazynuje i uwalnia do krwi.",
            examinerReason:
              "Tylny płat przysadki nie ma komórek gruczołowych wytwarzających te hormony — rozróżnienie miejsca syntezy (podwzgórze) od uwalniania (tylny płat) jest częstym kryterium CKE.",
          },
          {
            wrongAnswer:
              "Przy niedoczynności tarczycy spowodowanej brakiem jodu w diecie stężenie TSH we krwi jest bardzo niskie.",
            correctAnswer:
              "Brak jodu uniemożliwia syntezę T₃ i T₄; niskie stężenie hormonów tarczycy osłabia hamowanie na drodze <strong>ujemnego sprzężenia zwrotnego</strong>, dlatego przysadka wydziela bardzo dużo <strong>TSH</strong> (co wywołuje przerost tarczycy — wole).",
            examinerReason:
              "Błędne odczytanie kierunku ujemnego sprzężenia zwrotnego w osi TRH–TSH–T₃/T₄.",
          },
          {
            wrongAnswer:
              "W chorobie Gravesa-Basedowa (nadczynność tarczycy) zarówno stężenie tyroksyny (fT₄), jak i tyreotropiny (TSH) jest silnie podwyższone.",
            correctAnswer:
              "W chorobie Gravesa-Basedowa tarczycę pobudzają autoprzeciwciała, więc bardzo wysokie stężenie <strong>T₃/T₄</strong> zwrotnie <strong>hamuje przysadkę</strong> — we krwi stwierdza się wysokie fT₄ i skrajnie niskie (zahamowane) <strong>TSH</strong>.",
            examinerReason:
              "Brak analizy ujemnego sprzężenia zwrotnego przy interpretacji wyników badań laboratoryjnych pacjenta.",
          },
          {
            wrongAnswer:
              "Tyroksyna jako pochodna aminokwasu tyrozyny nie przenika przez błonę komórkową i działa wyłącznie przez cAMP na powierzchni komórki.",
            correctAnswer:
              "Mimo pochodzenia aminokwasowego <strong>tyroksyna (T₄) i T₃</strong> są lipofilowe, przekraczają błonę komórkową (z udziałem transporterów) i wiążą się z <strong>receptorami jądrowymi</strong>, regulując transkrypcję genów podobnie jak steroidy.",
            examinerReason:
              "Automatyczne zaliczanie T₃/T₄ do hormonów hydrofilowych działających przez cAMP tylko dlatego, że są pochodnymi aminokwasu.",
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
            id: "bio-m7-l3-tf-2",
            type: "tf",
            statement:
              "Parathormon (PTH) obniża stężenie jonów Ca²⁺ we krwi poprzez hamowanie aktywności osteoklastów i ograniczanie wytwarzania aktywnej witaminy D (kalcytriolu) w nerkach.",
            isTrue: false,
            explanation:
              "Fałsz — opis dotyczy działania przeciwstawnego do PTH. Parathormon podnosi stężenie Ca²⁺ we krwi (pobudza osteoklasty, reabsorpcję nerkową Ca²⁺ i aktywację kalcytriolu), natomiast kościotwórczo i hipokalcemicznie działa kalcytonina.",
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
              "<strong>Insulina</strong> wiąże się z <strong>receptorami błonowymi</strong> komórek mięśniowych (i tłuszczowych), zwiększając wbudowanie w błonę transporterów glukozy (<strong>GLUT4</strong>) i nasilając pobieranie glukozy z krwi, a w komórkach wątroby i mięśni aktywuje syntezę glikogenu z glukozy (<strong>glikogenogenezę</strong>) oraz hamuje glukoneogenezę, co obniża glikemię.",
            rubricChecklist: [
              "wskazano zwiększony wychwyt / transport glukozy z krwi do komórek docelowych (np. przez transportery GLUT4)",
              "wskazano nasilenie syntezy glikogenu (glikogenogenezy) w wątrobie/mięśniach (lub hamowanie glukoneogenezy)",
              "powiązano oba efekty z obniżeniem stężenia wolnej glukozy we krwi",
            ],
          },
          {
            id: "bio-m7-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–1 pkt",
            prompt:
              "Porównaj molekularny mechanizm działania glukagonu (hormonu peptydowego) i kortyzolu (hormonu steroidowego) na komórki wątroby pod kątem lokalizacji receptora oraz etapu regulacji komórkowej.",
            modelAnswer:
              "<strong>Glukagon</strong> jako hormon hydrofilowy wiąże się z <strong>receptorem na powierzchni błony</strong> hepatocytu i przez wtórny przekaźnik (<strong>cAMP</strong>) szybko modyfikuje aktywność istniejących enzymów (np. glikogenolizy), natomiast lipofilowy <strong>kortyzol</strong> przenika przez błonę, łączy się z <strong>receptorem wewnątrzkomórkowym</strong> i reguluje <strong>transkrypcję genów</strong> (m.in. enzymów glukoneogenezy).",
            rubricChecklist: [
              "porównano lokalizację receptora (błona komórkowa dla glukagonu vs wnętrze komórki/cytozol/jądro dla kortyzolu)",
              "wskazano użycie wtórnego przekaźnika cAMP i szybką aktywację istniejących enzymów przy glukagonie",
              "wskazano regulację transkrypcji genów przez kompleks hormon–receptor w jądrze przy kortyzolu",
            ],
          },
          {
            id: "bio-m7-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Określ i uzasadnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "U pacjenta po długotrwałym przyjmowaniu wysokich dawek syntetycznego kortyzolu stwierdzono zanik (atrofię) kory nadnerczy oraz bardzo niskie stężenie ACTH we krwi. Określ, czy przyczyną zaniku kory nadnerczy jest zaburzenie na poziomie przysadki, czy ujemne sprzężenie zwrotne, i uzasadnij odpowiedź.",
            modelAnswer:
              "Przyczyną jest <strong>ujemne sprzężenie zwrotne</strong>: nadmiar egzogennego kortyzolu we krwi hamuje wydzielanie podwzgórzowego <strong>CRH</strong> oraz przysadkowego <strong>ACTH</strong>, a brak hormonu tropowego ACTH pobudzającego korę nadnerczy prowadzi do jej wtórnego zaniku.",
            rubricChecklist: [
              "wskazano ujemne sprzężenie zwrotne jako przyczynę spadku ACTH",
              "opisano hamowanie wydzielania CRH z podwzgórza i ACTH z przedniego płata przysadki przez wysoki poziom kortyzolu",
              "powiązano niedobór hormonu tropowego ACTH z brakiem stymulacji i zanikiem kory nadnerczy",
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
        estimatedMinutes: 19,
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
          "Porównanie spermatogenezy i oogenezy (czas trwania, asymetryczna cytokineza i ciałka kierunkowe, matczyne dziedziczenie mtDNA, pauzy mejotyczne w profazie I i metafazie II aż do zapłodnienia w bańce jajowodu), pełna synchronizacja cyklu jajnikowego i macicznego, dodatnie sprzężenie zwrotne estradiolu w piku LH oraz ratunek ciałka żółtego przez hCG i mechanizm antykoncepcji hormonalnej.",
        coreExplanation: [
          "<strong>Spermatogeneza</strong> i <strong>oogeneza</strong> różnią się czasem przebiegu, podziałem cytoplazmy i obecnością pauz mejotycznych. W jądrach od okresu dojrzewania każdy spermatocyt I rzędu (2n, 4c) przechodzi nieprzerwanie mejozę I i II z równym podziałem cytoplazmy, dając <strong>4 równocenne plemniki (1n, 1c)</strong> z mitochondriami ułożonymi w wstawce (które ulegają degradacji po zapłodnieniu). Natomiast w jajnikach już w życiu płodowym oogonia wchodzą w mejozę i zatrzymują się w <strong>profazie I</strong> jako oocyty I rzędu (2n, 4c) aż do kolejnych cykli owulacyjnych po pokwitaniu. W trakcie dojrzewania pęcherzyka zachodzi skrajnie <strong>asymetryczna cytokineza</strong>: z jednego oocytu I rzędu powstaje tylko <strong>jedna</strong> zasobna w mRNA, materiały zapasowe i mitochondria komórka (stąd <strong>dziedziczenie mitochondrialnego DNA wyłącznie w linii matczynej</strong>) oraz drobne, zanikające <strong>ciałka kierunkowe</strong>.",
          "Kluczowym punktem arkuszy CKE jest stan ploidalności w momencie owulacji: pod wpływem szczytu LH oocyt I rzędu kończy mejozę I (wyrzucając I ciałko kierunkowe), lecz <strong>zatrzymuje się w metafazie II</strong>. Z pękniętego pęcherzyka Graafa uwalnia się więc nie dojrzała komórka jajowa, lecz <strong>oocyt II rzędu (1n, 2c)</strong> otoczony wieńcem promienistym i osłonką przejrzystą! Drugi podział mejotyczny zostaje dokończony dopiero w chwili <strong>zapłodnienia</strong> (wniknięcia plemnika w <strong>bańce jajowodu</strong>), kiedy to powstaje dojrzała komórka jajowa (1n, 1c) i II ciałko kierunkowe, a jądra obu gamet zlewają się, odtwarzając diploidalną zygotę (2n, 2c).",
          "W modelowym <strong>28-dniowym cyklu miesiączkowym</strong> precyzyjnie synchronizują się zmiany w jajniku (cykl jajnikowy) i błonie śluzowej macicy (cykl maciczny). W <strong>fazie folikularnej (dni 1–14)</strong> podwzgórzowa gonadoliberyna (GnRH) pobudza przedni płat przysadki do wydzielania <strong>FSH</strong>, który stymuluje wzrost pęcherzyków jajnikowych i syntezę <strong>estrogenów (estradiolu)</strong> przez ich komórki ziarniste. W tym samym czasie na macicę przypada najpierw złuszczanie nabłonka z poprzedniego cyklu (<strong>menstruacja</strong>, dni 1–5), a następnie pod wpływem rosnącego estradiolu szybka odbudowa i pogrubianie naczyń oraz gruczołów błony śluzowej (<strong>faza proliferacyjna</strong>, dni 6–14).",
          "Przez większość fazy folikularnej umiarkowane stężenie estradiolu hamuje wydzielanie GnRH, FSH i LH (<strong>ujemne sprzężenie zwrotne</strong>), zapobiegając dojrzewaniu zbyt wielu pęcherzyków naraz. Jednak ok. <strong>12–13. dnia cyklu</strong> gwałtowny i utrzymujący się wysoki szczyt estradiolu odwraca regulację w podwzgórzu i przysadce na <strong>dodatnie sprzężenie zwrotne</strong> — skutkiem jest potężny, gwałtowny wyrzut <strong>LH</strong> (oraz mniejszy pik FSH), który wywołuje pęknięcie pęcherzyka Graafa i <strong>owulację ok. 14. dnia</strong>. Tę właśnie zależność wykorzystują <strong>dwuskładnikowe tabletki antykoncepcyjne</strong> (zawierające syntetyczne estrogeny i progestageny): utrzymują one stały poziom hormonów hamujący oś podwzgórze–przysadka na drodze ujemnego sprzężenia zwrotnego, co znosi pik LH i blokuje owulację (a dodatkowo zagęszcza śluz szyjkowy).",
          "Po owulacji rozpoczyna się <strong>faza lutealna (dni 15–28)</strong>: pod wpływem LH pozostałości pęcherzyka przekształcają się w <strong>ciałko żółte</strong> wydzielające wysokie stężenia <strong>progesteronu</strong> (oraz estradiolu). Progesteron wprowadza błonę śluzową macicy w <strong>fazę sekrecyjną</strong> (silne ukrwienie, rozrost gruczołów wydzielających glikogen dla ewentualnego zarodka), wycisza skurcze mięśniówki macicy oraz zwrotnie hamuje FSH i LH (brak nowej owulacji). Jeśli nie dojdzie do zapłodnienia, po ok. 12–14 dniach ciałko żółte zanika (<strong>luteoliza</strong>), a gwałtowny spadek progesteronu zamyka tętniczki spiralne endometrium, wywołując niedokrwienie i <strong>menstruację</strong>. Gdy jednak blastocysta zaimplantuje się w endometrium, jej trofoblast zaczyna wydzielać <strong>gonadotropinę kosmówkową (hCG)</strong>, która działa analogicznie do LH i podtrzymuje aktywność <strong>ciałka żółtego ciążowego</strong> przez cały <strong>I trymestr ciąży</strong>, dopóki w pełni ukształtowane <strong>łożysko</strong> nie przejmie samodzielnej produkcji progesteronu.",
        ],
        comparisonMatrix: {
          title:
            "Synchronizacja faz 28-dniowego cyklu jajnikowego, macicznego oraz regulacji hormonalnej",
          headers: [
            "Faza i przedział dni",
            "Zdarzenia w jajniku (oocyt i struktura)",
            "Zmiany w endometrium macicy",
            "Dominujące hormony i rodzaj sprzężenia",
          ],
          rows: [
            [
              "Menstruacja (dni 1–5)",
              "Rekrutacja wczesnych pęcherzyków pierwotnych (oocyt I rzędu w profazie I)",
              "Złuszczanie warstwy czynnościowej endometrium (krwawienie)",
              "Bardzo niski poziom estradiolu i progesteronu; początek wzrostu FSH",
            ],
            [
              "Faza folikularna / proliferacyjna (dni 6–12)",
              "Wzrost pęcherzyka dominującego pod wpływem FSH",
              "Odbudowa, pogrubianie i regeneracja naczyń błony śluzowej",
              "Rosnący estradiol wywiera ujemne sprzężenie zwrotne na FSH i LH",
            ],
            [
              "Szczyt przedowulacyjny i owulacja (dni 12–14)",
              "Dokończenie mejozy I → uwolnienie oocytu II rzędu (1n, 2c) w metafazie II",
              "Maksymalna grubość fazy proliferacyjnej, rzadki śluz szyjkowy",
              "Wysoki szczyt estradiolu → przełączenie na DODATNIE sprzężenie → pik LH",
            ],
            [
              "Faza lutealna / sekrecyjna (dni 15–28, brak ciąży)",
              "Ciałko żółte z pękniętego pęcherzyka; po ~12–14 dniach zanik (luteoliza)",
              "Gruczoły wydzielają śluz i glikogen; spadek progesteronu kończy fazę",
              "Wysoki progesteron (+ estradiol) → ujemne sprzężenie blokuje FSH/LH",
            ],
            [
              "Implantacja i I trymestr ciąży",
              "Ciałko żółte ciążowe podtrzymane i aktywne (brak nowej owulacji)",
              "Utrzymanie rozpulchnionego, ukrwionego endometrium bez menstruacji",
              "Trofoblast wydziela hCG (ratuje ciałko żółte) → ciągła produkcja progesteronu",
            ],
          ],
          caption:
            "Kluczowy szczegół CKE: spadek progesteronu i estradiolu pod koniec fazy lutealnej jest bezpośrednim sygnałem złuszczenia endometrium (menstruacji).",
        },
        methodologyBox: {
          title:
            "Porównanie profilu hormonalnego (LH, estradiol, progesteron) w cyklu naturalnym i podczas antykoncepcji hormonalnej",
          scenario:
            "W badaniu klinicznym monitorowano przez 28 dni stężenie endogennego LH, estradiolu oraz progesteronu w surowicy krwi oraz średnicę pęcherzyka jajnikowego (USG) u 20 zdrowych kobiet: 10 kobiet z naturalnym cyklem (grupa K) oraz 10 kobiet przyjmujących przez 21 dni dwuskładnikową tabletkę estrogenowo-progestagenową (grupa T).",
          researchProblem:
            "Wpływ przyjmowania dwuskładnikowych tabletek estrogenowo-progestagenowych na wydzielanie LH oraz występowanie owulacji i wzrost endogennego progesteronu w drugiej połowie cyklu.",
          hypothesis:
            "Przyjmowanie dwuskładnikowej tabletki antykoncepcyjnej znosi przedowulacyjny szczyt LH, co zapobiega owulacji oraz powstawaniu ciałka żółtego produkującego endogenny progesteron.",
          independentVariable:
            "Stosowanie egzogennych hormonów (dwuskładnikowej tabletki estrogenowo-progestagenowej w grupie T vs brak suplementacji hormonalnej w grupie K).",
          dependentVariable:
            "Stężenie endogennego LH (zwłaszcza w 12–14. dniu) i progesteronu w surowicy krwi oraz obecność pęcherzyka dominującego/owulacji w obrazie USG.",
          controlSetup:
            "Grupa K kobiet o udokumentowanych regularnych cyklach 28-dniowych nieprzyjmująca żadnych hormonów; u obu grup pobierano krew o tej samej porze dnia przy użyciu tej samej metody immunoenzymatycznej.",
          expectedConclusion:
            "W grupie K ok. 13–14. dnia pojawia się pik estradiolu i gwałtowny wyrzut LH, po którym następuje owulacja i wzrost progesteronu z ciałka żółtego; w grupie T brak jest szczytu LH, pęcherzyki nie osiągają dojrzałości owulacyjnej i nie wzrasta endogenny progesteron, co potwierdza blokadę owulacji przez stałe ujemne sprzężenie zwrotne.",
        },
        keyTakeaways: [
          "Oogeneza zaczyna się w życiu płodowym (pauza w profazie I), zachodzi z asymetryczną cytokinezą (1 komórka jajowa + ciałka kierunkowe, matczyne dziedziczenie mtDNA), a podczas owulacji uwalnia się oocyt II rzędu (1n, 2c) w metafazie II.",
          "Dokończenie mejozy II oocytu następuje dopiero po wniknięciu plemnika (zapłodnieniu w bańce jajowodu).",
          "Szczyt estradiolu ok. 12–13. dnia przełącza regulację przysadki z ujemnego na dodatnie sprzężenie zwrotne, wywołując pik LH będący bezpośrednim sygnałem owulacji ok. 14. dnia.",
          "Estrogeny odpowiadają za odbudowę endometrium (faza proliferacyjna), a progesteron z ciałka żółtego — za przygotowanie wydzielnicze (faza sekrecyjna) i blokadę skurczów macicy.",
          "W I trymestrze ciąży zarodek (trofoblast) wydziela hCG, która ratuje ciałko żółte ciążowe przed zanikiem, zapewniając progesteron do czasu przejęcia tej funkcji przez łożysko.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W trakcie owulacji z pęcherzyka Graafa uwalniana jest w pełni dojrzała po obu podziałach mejotycznych komórka jajowa (1n, 1c).",
            correctAnswer:
              "Podczas owulacji z jajnika uwalnia się <strong>oocyt II rzędu (1n, 2c)</strong> zatrzymany w <strong>metafazie drugiego podziału mejotycznego</strong> — mejoza II kończy się dopiero po wniknięciu plemnika podczas zapłodnienia.",
            examinerReason:
              "Częsty sprawdzian dokładnej znajomości etapów oogenezy człowieka w zadaniach P/F i schematach ploidalności.",
          },
          {
            wrongAnswer:
              "Podczas wczesnej ciąży wysoki poziom progesteronu we krwi pochodzi od początku w całości z w pełni rozwiniętego łożyska.",
            correctAnswer:
              "W pierwszym trymestrze ciąży zarodek wydziela <strong>hCG (gonadotropinę kosmówkową)</strong>, która chroni przed zanikiem i pobudza <strong>ciałko żółte ciążowe</strong> w jajniku do syntezy progesteronu, dopóki rozwinięte <strong>łożysko</strong> nie przejmie tej roli.",
            examinerReason:
              "Pominięcie roli gonadotropiny kosmówkowej (hCG) i ciałka żółtego ciążowego na początku ciąży.",
          },
          {
            wrongAnswer:
              "Estrogeny przez cały cykl miesiączkowy działają wyłącznie poprzez dodatnie sprzężenie zwrotne, stale podnosząc poziom LH.",
            correctAnswer:
              "W większości fazy folikularnej umiarkowany poziom <strong>estradiolu</strong> hamuje FSH i LH (<strong>ujemne sprzężenie zwrotne</strong>); dopiero wysoki, utrzymujący się szczyt estradiolu tuż przed owulacją (12–13. dzień) przełącza regulację na <strong>dodatnie sprzężenie</strong> wywołujące pik LH.",
            examinerReason:
              "Nierozróżnienie progowej zmiany znaku sprzężenia zwrotnego dla estradiolu.",
          },
          {
            wrongAnswer:
              "Mitochondrialne DNA (mtDNA) dziecka jest mieszaniną po połowie mitochondriów oocytu matki i wstawki plemnika ojca.",
            correctAnswer:
              "<strong>Mitochondrialne DNA</strong> dziedziczy się niemal wyłącznie <strong>w linii matczynej</strong>, ponieważ ogromna cytoplazma oocytu zawiera tysiące mitochondriów, natomiast nieliczne mitochondria ze wstawki plemnika nie wchodzą w skład puli zygoty (ulegają degradacji).",
            examinerReason:
              "Mylenie dziedziczenia DNA jądrowego (50/50) z pozajądrowym dziedziczeniem mitochondrialnym w kontekście asymetrii gametogenezy.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m7-l4-tf",
            type: "tf",
            statement:
              "Wysokie stężenie progestagenów i estrogenów w dwuskładnikowych tabletkach antykoncepcyjnych hamuje wydzielanie gonadotropin przysadkowych (FSH i LH) na zasadzie ujemnego sprzężenia zwrotnego, zapobiegając dojrzewaniu pęcherzyka i owulacji.",
            isTrue: true,
            explanation:
              "Prawda — utrzymanie stałego poziomu hormonów sterydowych blokuje wyrzut GnRH z podwzgórza oraz szczyt LH potrzebny do owulacji.",
          },
          {
            id: "bio-m7-l4-tf-2",
            type: "tf",
            statement:
              "W prawidłowym cyklu płciowym kobiety końcowy etap II podziału mejotycznego oocytu zachodzi w pęcherzyku Graafa na kilkanaście godzin przed jego pęknięciem podczas owulacji.",
            isTrue: false,
            explanation:
              "Fałsz — przed owulacją kończy się I podział mejotyczny, a oocyt II rzędu zatrzymuje się w metafazie II; dokończenie mejozy II następuje dopiero w jajowodzie po wniknięciu plemnika (zapłodnieniu).",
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
              "<strong>Nierówny podział cytoplazmy</strong> pozwala zgromadzić niemal całą pulę organelli (w tym mitochondriów), mRNA oraz materiałów odżywczych w <strong>jednej przyszłej komórce jajowej</strong> kosztem odrzuconych <strong>ciałek kierunkowych</strong> przejmujących zbędny zestaw chromosomów, co zapewnia wsparcie metaboliczne zarodkowi podczas wczesnych podziałów bruzdkowania po zapłodnieniu.",
            rubricChecklist: [
              "wskazano zachowanie / zgromadzenie cytoplazmy, organelli lub materiałów zapasowych w jednej komórce (oocycie/komórce jajowej)",
              "powiązano to z odrzuceniem zbędnej części chromosomów w ciałkach kierunkowych przy mejozie",
              "wskazano korzyść dla rozwoju zarodka / wczesnych podziałów zygoty po zapłodnieniu",
            ],
          },
          {
            id: "bio-m7-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wykaż znaczenie gonadotropiny kosmówkowej (hCG) wydzielanej przez trofoblast zarodka dla utrzymania wczesnej ciąży w pierwszych tygodniach po zapłodnieniu.",
            modelAnswer:
              "<strong>hCG</strong> działa podobnie do LH i <strong>zapobiega zanikowi (luteolizie) ciałka żółtego</strong> w jajniku, podtrzymując w nim ciągłą syntezę <strong>progesteronu</strong>, dzięki czemu ukrwiona błona śluzowa macicy (endometrium) nie ulega złuszczeniu (brak menstruacji) i zapewnia warunki do rozwoju zarodka aż do przejęcia funkcji dokrewnej przez łożysko.",
            rubricChecklist: [
              "wskazano podtrzymanie funkcji / ochronę przed zanikiem ciałka żółtego ciążowego przez hCG",
              "wskazano utrzymanie wysokiego stężenia progesteronu",
              "powiązano poziom progesteronu z utrzymaniem endometrium i brakiem złuszczenia (poronienia) w I trymestrze",
            ],
          },
          {
            id: "bio-m7-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–1 pkt",
            prompt:
              "Porównaj spermatogenezę i oogenezę u człowieka pod względem liczby funkcjonalnych gamet powstających z jednej komórki macierzystej wchodzącej w mejozę oraz występowania pauz mejotycznych.",
            modelAnswer:
              "W <strong>spermatogenezie</strong> z jednego spermatocytu I rzędu powstają <strong>4 równe funkcjonalne plemniki</strong> w procesie ciągłym bez długotrwałych zatrzymań mejozy, natomiast w <strong>oogenezie</strong> z jednego oocytu I rzędu powstaje wyłącznie <strong>1 funkcjonalna komórka jajowa</strong> (oraz ciałka kierunkowe), a podział ulega dwukrotnemu zatrzymaniu (w <strong>profazie I</strong> od życia płodowego oraz w <strong>metafazie II</strong> do zapłodnienia).",
            rubricChecklist: [
              "porównano wynik ilościowy (4 funkcjonalne plemniki vs 1 funkcjonalna komórka jajowa)",
              "porównano przebieg czasowy / obecność pauz (ciągły w spermatogenezie vs zatrzymania w profazie I i metafazie II w oogenezie)",
              "użyto spójnego zestawienia obu procesów według tych samych kryteriów",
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
          "Podziały komórkowe (mitoza vs mejoza, zmiany n i c), replikacja DNA oraz ekspresja genów (transkrypcja, splicing, translacja, operony bakteryjne)",
        estimatedMinutes: 21,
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
          "Zmiany liczby chromosomów (n, centromery) i DNA (c) w cyklu komórkowym, mitozie i mejozie (crossing-over, niezależna segregacja $2^n$), doświadczenie Meselsona-Stahla i mechanizm widełek replikacyjnych (polimerazy III i I, Okazaki, telomeraza), obróbka pre-mRNA (splicing), translacja oraz porównanie operonu laktozowego (indukcyjnego) i tryptofanowego (represyjnego).",
        coreExplanation: [
          "Na wykresach cyklu komórkowego odróżniaj liczbę chromosomów (<strong>n</strong> — równą liczbie <strong>centromerów</strong>) od zawartości DNA (<strong>c</strong> — liczbie chromatyd). Diploidalna komórka somatyczna w fazie <strong>G₁</strong> ma <strong>2n, 2c</strong> (chromosomy jednochormatydowe). W fazie <strong>S</strong> zachodzi replikacja DNA, więc każda cząsteczka zyskuje siostrzaną kopię połączoną wspólnym centromerem — komórka w fazie <strong>G₂</strong>, a także w <strong>profazie i metafazie mitozy</strong> ma <strong>2n, 4c</strong>. W <strong>anafazie mitozy</strong> pękają centromery i chromatydy siostrzane stają się niezależnymi chromosomami (chwilowo 4n, 4c w jednej komórce przed cytokinezą), dając po telofazie dwie komórki potomne <strong>2n, 2c</strong>. W <strong>mejozie I</strong> podczas <strong>profazy I</strong> chromosomy homologiczne łączą się w biwalenty i zachodzi <strong>crossing-over</strong> między chromatydami <em>niesiostrzanymi</em>, a w <strong>metafazie I</strong> losowe ustawienie par w płaszczyźnie równikowej (<strong>niezależna segregacja</strong> dająca $2^n$ kombinacji, u człowieka $2^{23}$) zwiększa zmienność genetyczną. W <strong>anafazie I</strong> rozchodzą się całe dwuchromatydowe chromosomy homologiczne <strong>bez pękania centromerów</strong>, więc po mejozie I powstają dwie komórki o zapisie <strong>1n, 2c</strong>; dopiero <strong>anafaza II</strong> rozdziela centromery i chromatydy siostrzane do czterech gamet <strong>1n, 1c</strong>.",
          "<strong>Replikacja DNA</strong> przebiega w sposób <strong>semikonserwatywny</strong> (każda nowa podwójna helisa składa się z jednej nici starej-macierzystej i jednej nowo zsyntetyzowanej), co udowodnili <strong>Meselson i Stahl</strong> na bakteriach <em>E. coli</em> znakowanych ciężkim azotem $^{15}\\text{N}$ przeniesionych na pożywkę z lekkim $^{14}\\text{N}$: w pokoleniu 0 obserwowano 100 % DNA ciężkiego ($^{15}\\text{N}/^{15}\\text{N}$), w pokoleniu 1 — 100 % pasma pośredniego/hybrydowego ($^{15}\\text{N}/^{14}\\text{N}$, co wykluczyło model konserwatywny), a w pokoleniu 2 — 50 % DNA hybrydowego i 50 % lekkiego ($^{14}\\text{N}/^{14}\\text{N}$, co wykluczyło model dyspersyjny). W widełkach replikacyjnych <strong>helikaza</strong> rozplata helisę (zrywa wiązania wodorowe), <strong>topoizomeraza (gyraza)</strong> usuwa naprężenia skrętne, a <strong>prymaza</strong> tworzy krótki starter RNA dostarczający wolną grupę <strong>3'-OH</strong>.",
          "<strong>Polimeraza DNA III</strong> dokłada deoksyrybonukleotydy (dNTP) wyłącznie do wolnego końca 3'-OH, czyli syntetyzuje nową nić zawsze w kierunku <strong>$5'\\to 3'$</strong> (czytając matrycę $3'\\to 5'$) i wykazuje aktywność egzonukleazy $3'\\to 5'$ korygującą błędy. Ponieważ obie nici matrycy są antyrównoległe, <strong>nić wiodąca</strong> powstaje ciągle w stronę przesuwających się widełek, natomiast <strong>nić opóźniona</strong> powstaje odcinkami w kierunku przeciwnym do ruchu widełek jako <strong>fragmenty Okazaki</strong>. Następnie <strong>polimeraza DNA I</strong> usuwa startery RNA i wypełnia luki nukleotydami DNA, a <strong>ligaza DNA</strong> łączy fragmenty wiązaniami fosfodiestrowymi. W komórkach rozrodczych, macierzystych i nowotworowych eukariontów skracanie końców chromosomów podczas replikacji nici opóźnionej kompensuje <strong>telomeraza</strong> (rybonukleoproteina z własną matrycą RNA dobudowująca powtórzenia telomerowe).",
          "Podczas <strong>ekspresji genów</strong> polimeraza RNA II przepisuje nić <em>matrycową</em> DNA (czytaną $3'\\to 5'$) na nić RNA ($5'\\to 3'$, komplementarną do matrycy i równoległą z nicią <em>kodującą</em> po zamianie T na U). U eukariontów transkrypcja w jądrze jest rozdzielona przestrzennie i czasowo otoczką jądrową od translacji w cytoplazmie: pierwotny <strong>pre-mRNA</strong> otrzymuje czapeczkę 5', ogon poli-A 3' i podlega <strong>splicingowi</strong> w spliceosomach (wycięcie <strong>intronów</strong> i połączenie <strong>eksonów</strong>; <em>alternatywny splicing</em> pozwala z jednego genu uzyskać różne izoformy białek). W <strong>translacji</strong> specyficzne <strong>syntetazy aminoacylo-tRNA</strong> przyłączają aminokwasy do tRNA kosztem ATP, a rybosom przesuwa się po mRNA od kodonu start <strong>AUG</strong> w kierunku $5'\\to 3'$, dopasowując antykodony tRNA ($3'\\to 5'$) i tworząc wiązania peptydowe aż do kodonów stop (<strong>UAA, UAG, UGA</strong>).",
          "U bakterii (gdzie brak otoczki jądrowej i intronów umożliwia równoczesną transkrypcję i translację polisomami) regulację ekspresji organizują <strong>operony</strong>: wspólny promotor i operator sterują zestawem genów strukturalnych. <strong>Operon laktozowy (<em>lac</em>)</strong> to układ <strong>indukcyjny</strong> (kataboliczny): aktywne białko represorowe (kodowane przez gen <em>lacI</em>) w braku laktozy blokuje operator; pojawienie się laktozy (jej izomeru <strong>allolaktozy</strong> — induktora) inaktywuje represor i otwiera transkrypcję, a dodatkowo przy braku glukozy kompleks <strong>CAP–cAMP</strong> (regulacja pozytywna) maksymalnie przyspiesza pracę polimerazy RNA. Przeciwnie działa <strong>operon tryptofanowy (<em>trp</em>)</strong> — układ <strong>represyjny</strong> (anaboliczny): bakteria domyślnie syntetyzuje tryptofan przy użyciu nieaktywnego aporepresora, lecz nadmiar <strong>tryptofanu</strong> działa jako <strong>korepresor</strong>, łącząc się z represorem i blokując operator, by nie marnować energii na zbędną syntezę aminokwasu.",
        ],
        comparisonMatrix: {
          title:
            "Dynamika liczby chromosomów (n) i zawartości DNA (c) w cyklu komórkowym, mitozie i mejozie",
          headers: [
            "Faza cyklu / Etap podziału",
            "Liczba chromosomów (n)",
            "Ilość DNA (c)",
            "Stan centromerów i chromatyd",
            "Zjawisko kluczowe dla zadań CKE",
          ],
          rows: [
            [
              "Faza G₁ (komórka somatyczna)",
              "2n",
              "2c",
              "Chromosomy jednochormatydowe (1 centromer = 1 cząsteczka DNA)",
              "Wzrost komórki, synteza białek i organelli przed replikacją",
            ],
            [
              "Koniec fazy S, G₂, profaza i metafaza mitozy",
              "2n",
              "4c",
              "Chromosomy dwuchromatydowe (2 chromatydy siostrzane spięte 1 centromerem)",
              "Podwojenie DNA w fazie S NIE zwiększa n (liczby chromosomów)",
            ],
            [
              "Anafaza mitozy → Telofaza (po podziale)",
              "4n (chwilowo) → 2n",
              "4c → 2c",
              "Centromery pękają; chromatydy siostrzane rozchodzą się do biegunów",
              "Powstają 2 genetycznie identyczne komórki potomne 2n, 2c",
            ],
            [
              "Profaza I i Metafaza I mejozy",
              "2n",
              "4c",
              "Chromosomy dwuchromatydowe sparowane w biwalenty (tetrady)",
              "Crossing-over (profaza I) oraz niezależna segregacja $2^n$ (metafaza I)",
            ],
            [
              "Anafaza I → Telofaza I mejozy",
              "1n (po podziale)",
              "2c (po podziale)",
              "Centromery NIE pękają; rozchodzą się całe chromosomy homologiczne",
              "Redukcja liczby chromosomów (2n → 1n) przy zachowaniu 2 chromatyd (2c)",
            ],
            [
              "Anafaza II → Telofaza II mejozy",
              "1n",
              "1c",
              "Centromery pękają; chromatydy siostrzane wędrują do 4 komórek",
              "Powstają 4 haploidalne gamety (lub spory roślinne) o zapisie 1n, 1c",
            ],
          ],
          caption:
            "Zasada CKE: liczbę chromosomów (n) liczysz wyłącznie po liczbie centromerów, a ilość DNA (c) po liczbie pojedynczych chromatyd.",
        },
        methodologyBox: {
          title:
            "Doświadczenie Meselsona i Stahla potwierdzające semikonserwatywny model replikacji DNA",
          scenario:
            "Bakterie Escherichia coli hodowano przez wiele pokoleń na pożywce zawierającej wyłącznie ciężki izotop azotu ¹⁵N (aż cały DNA stał się ciężki — pokolenie 0). Następnie bakterie przeniesiono na pożywkę z lekkim izotopem azotu ¹⁴N, izolowano DNA po dokładnie jednym (pokolenie 1) i dwóch (pokolenie 2) cyklach podziałowych i wirowano go w gradiencie gęstości chlorku cezu (CsCl).",
          researchProblem:
            "Ustalenie sposobu rozdziału nici rodzicielskich i nowo syntetyzowanych podczas replikacji DNA (weryfikacja modelu semikonserwatywnego, konserwatywnego i dyspersyjnego).",
          hypothesis:
            "Replikacja DNA ma charakter semikonserwatywny, dlatego po pierwszym podziale w pożywce z ¹⁴N wszystkie cząsteczki DNA będą hybrydami ¹⁵N/¹⁴N, a po drugim podziale połowa cząsteczek będzie hybrydowa, a połowa lekka (¹⁴N/¹⁴N).",
          independentVariable:
            "Liczba cykli replikacyjnych (pokoleń) przebytych przez bakterie po przeniesieniu z pożywki z izotopem ¹⁵N na pożywkę z izotopem ¹⁴N (pokolenie 0, 1, 2).",
          dependentVariable:
            "Położenie i proporcje pasm DNA o różnej gęstości (ciężkie ¹⁵N/¹⁵N, hybrydowe ¹⁵N/¹⁴N, lekkie ¹⁴N/¹⁴N) w gradiencie CsCl.",
          controlSetup:
            "DNA wyizolowany z pokolenia 0 hodowanego wyłącznie na ¹⁵N (wzorzec pasma ciężkiego) oraz równoległa próba bakterii hodowanych wyłącznie na ¹⁴N (wzorzec pasma lekkiego); utrzymano stałą temperaturę hodowli i identyczne warunki wirowania w CsCl.",
          expectedConclusion:
            "Obecność wyłącznie jednego pasma pośredniego (¹⁵N/¹⁴N) w pokoleniu 1 odrzuca model konserwatywny (który dałby pasmo ciężkie i lekkie), a pojawienie się w pokoleniu 2 w równych ilościach pasma pośredniego i lekkiego (1:1) odrzuca model dyspersyjny — jednoznacznie dowodzi to semikonserwatywnego mechanizmu replikacji DNA.",
        },
        keyTakeaways: [
          "Faza S podwaja zawartość DNA (2c → 4c), ale NIE zwiększa liczby chromosomów (pozostaje 2n, bo chromatydy siostrzane łączy jeden centromer); w mejozie centromery pękają dopiero w anafazie II.",
          "Polimerazy DNA i RNA zawsze wydłużają nową nić w kierunku 5' → 3' (czytając matrycę 3' → 5'); tabelę kodu genetycznego ZAWSZE odczytuje się z sekwencji mRNA (5' → 3'), nigdy z DNA ani antykodonu tRNA.",
          "W replikacji helikaza rozplata DNA, prymaza daje starter RNA z wolnym 3'-OH, polimeraza DNA III buduje nić wiodącą ciągle i opóźnioną w postaci fragmentów Okazaki, polimeraza DNA I usuwa startery, a ligaza spaja odcinki.",
          "U eukariontów obróbka pre-mRNA (czapeczka 5', ogon poli-A, splicing intronów i alternatywny splicing eksonów) w jądrze poprzedza translację w cytoplazmie; u bakterii transkrypcja i translacja biegną równocześnie.",
          "Operon lac jest indukcyjny (allolaktoza odłącza represor, a CAP–cAMP przy braku glukozy wzmacnia transkrypcję), natomiast operon trp jest represyjny (nadmiar tryptofanu jako korepresor aktywuje represor i wyłącza geny).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Podczas anafazy I mejozy dzielą się centromery i do biegunów wrzeciona wędrują pojedyncze chromatydy, redukując liczbę DNA z 4c do 2c.",
            correctAnswer:
              "W <strong>anafazie I mejozy</strong> centromery <strong>NIE dzielą się</strong> — do przeciwległych biegunów rozchodzą się całe dwuchromatydowe chromosomy homologiczne, dając po mejozie I dwie komórki o zapisie <strong>1n, 2c</strong>.",
            examinerReason:
              "Podział centromerów i rozejście chromatyd zachodzi w anafazie mitozy oraz anafazie II mejozy, nigdy w mejozie I.",
          },
          {
            wrongAnswer:
              "Przecięty genom po usunięciu intronów u eukariontów nie wymaga modyfikacji i mRNA jest natychmiast tłumaczone w jądrze równocześnie z transkrypcją.",
            correctAnswer:
              "U eukariontów <strong>otoczka jądrowa</strong> oddziela przestrzennie transkrypcję i obróbkę <strong>pre-mRNA</strong> (czapeczka 5', ogon poli-A, <strong>splicing</strong> intronów) w jądrze od translacji na rybosomach w cytoplazmie (tylko u bakterii oba procesy zachodzą równocześnie).",
            examinerReason:
              "Zestawienie organizacji ekspresji prokariota vs eukariota pojawia się regularnie w arkuszach CKE Formuły 2023.",
          },
          {
            wrongAnswer:
              "Odczytując tabelę kodu genetycznego dla trójki matrycowej DNA 3'-TAC-5', należy w tabeli szukać kodonu TAC (lub UAC — tyrozyna).",
            correctAnswer:
              "Kodon odczytuje się wyłącznie z dojrzałego <strong>mRNA w kierunku 5' → 3'</strong>: matryca DNA 3'-TAC-5' daje komplementarny kodon mRNA <strong>5'-AUG-3'</strong>, który koduje <strong>metioninę</strong> (kodon start), a nie tyrozynę.",
            examinerReason:
              "Odczytanie tabeli kodu genetycznego wprost z nici matrycowej DNA lub antykodonu tRNA bez przepisania na mRNA (5' → 3') to błąd za 0 pkt.",
          },
          {
            wrongAnswer:
              "W doświadczeniu Meselsona-Stahla po drugim pokoleniu bakterii w pożywce z ¹⁴N wszystkie cząsteczki DNA tworzą jedno pasmo hybrydowe ¹⁵N/¹⁴N.",
            correctAnswer:
              "Jedno pasmo hybrydowe (¹⁵N/¹⁴N) występuje wyłącznie po <strong>pierwszym</strong> podziale; po <strong>drugim</strong> podziale połowa cząsteczek nadal jest hybrydowa (¹⁵N/¹⁴N), a połowa składa się już z dwóch lekkich nici (<strong>¹⁴N/¹⁴N</strong> — stosunek pasm 1:1).",
            examinerReason:
              "Brak prześledzenia rozdziału nici w drugim pokoleniu podczas replikacji semikonserwatywnej.",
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
            id: "bio-m8-l1-tf-2",
            type: "tf",
            statement:
              "W operonie tryptofanowym (trp) u E. coli obecność nadmiaru tryptofanu w komórce pełni funkcję induktora, który odrywa białko represorowe od operatora i uruchamia syntezę enzymów szlaku.",
            isTrue: false,
            explanation:
              "Fałsz — operon trp jest operonem represyjnym: tryptofan pełni rolę korepresora, który łączy się z nieaktywnym aporepresorem, aktywuje go i blokuje operator, hamując własną syntezę.",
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
              "Niefunkcjonalny represor nie blokuje operatora przed polimerazą RNA, dlatego geny enzymów rozkładu laktozy ulegają stałej ekspresji (ekspresja konstytutywna).",
          },
          {
            id: "bio-m8-l1-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Dlaczego podczas replikacji dwuniciowego DNA jedna z nowych nici powstaje w sposób ciągły, a druga w postaci krótkich fragmentów Okazaki łączonych później przez ligazę?",
            modelAnswer:
              "Obie nici matrycowe DNA są ułożone <strong>antyrównolegle</strong> (3'→5' oraz 5'→3'), natomiast <strong>polimeraza DNA</strong> potrafi syntetyzować nową nić wyłącznie w kierunku <strong>5'→3'</strong>. Wzdłuż matrycy 3'→5' synteza biegnie więc ciągle zgodnie z ruchem widełek replikacyjnych, a na drugiej matrycy musi odbywać się odcinkami w kierunku przeciwnym do rozplatania widełek (jako <strong>fragmenty Okazaki</strong>).",
            rubricChecklist: [
              "wskazano antyrównoległy przebieg obu nici matrycowych DNA",
              "podano wyłączny kierunek syntezy nowej nici przez polimerazę DNA: 5'→3'",
              "powiązano oba fakty z ciągłą syntezą w stronę widełek na jednej nici i odcinkową (przeciwną do ruchu widełek) na drugiej",
            ],
          },
          {
            id: "bio-m8-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Określ i oblicz",
            pointsLabel: "0–2 pkt",
            prompt:
              "Komórka rozrodcza zwierzęcia o liczbie diploidalnej chromosomów 2n = 16 w fazie G₁ zawiera 12 pg DNA. Określ liczbę chromosomów (n) oraz masę DNA (w pg) w tej komórce w: (a) metafazie I mejozy oraz (b) telofazie I mejozy (w pojedynczej komórce potomnej po cytokinezie).",
            modelAnswer:
              "W fazie G₁ stan 2n = 16 odpowiada 2c = 12 pg DNA (stąd 1c = 6 pg). (a) W <strong>metafazie I mejozy</strong> (po replikacji w fazie S, przed rozdzieleniem chromosomów homologicznych) komórka ma <strong>16 chromosomów</strong> dwuchromatydowych (2n) oraz <strong>24 pg DNA</strong> (4c). (b) Po <strong>telofazie I mejozy</strong> w każdej z dwóch komórek potomnych znajduje się <strong>8 chromosomów</strong> dwuchromatydowych (<strong>1n</strong>) i <strong>12 pg DNA</strong> (<strong>2c</strong>).",
            rubricChecklist: [
              "podano poprawną liczbę chromosomów i masę DNA dla metafazy I (16 chromosomów, 24 pg DNA)",
              "podano poprawną liczbę chromosomów i masę DNA dla komórki po telofazie I (8 chromosomów, 12 pg DNA)",
              "zachowano spójność między brakiem podziału centromerów w anafazie I a stanem 1n, 2c",
            ],
          },
          {
            id: "bio-m8-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–1 pkt",
            prompt:
              "Porównaj przebieg dojrzewania i ekspresji mRNA u bakterii oraz w komórce eukariotycznej pod względem lokalizacji transkrypcji i translacji oraz występowania splicingu.",
            modelAnswer:
              "U <strong>bakterii</strong> (brak otoczki jądrowej i intronów) <strong>transkrypcja i translacja zachodzą równocześnie</strong> w cytozolu i mRNA nie ulega splicingowi, podczas gdy w komórce <strong>eukariotycznej</strong> transkrypcja oraz obróbka pre-mRNA (w tym <strong>splicing</strong> polegający na wycinaniu intronów) odbywają się w <strong>jądrze komórkowym</strong> i są rozdzielone przestrzennie i czasowo od translacji w cytoplazmie.",
            rubricChecklist: [
              "porównano relację czasowo-przestrzenną transkrypcji i translacji (równoczesna w cytozolu vs rozdzielona otoczką jądrową)",
              "porównano występowanie obróbki / splicingu intronów (brak u typowych bakterii vs obecność u eukariontów)",
              "zachowano dwustronną formę porównania w jednej wypowiedzi",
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
          "Krzyżówki genetyczne (prawa Mendla, dziedziczenie pozamendlowskie, sprzężenie z płcią i autosomalne), analiza rodowodów oraz mutacje genowe i chromosomowe",
        estimatedMinutes: 21,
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
          "Eliminacja logiczna na rodowodach z podaniem numerów osobników, krzyżówki mendlowskie i pozamendlowskie (niepełna dominacja, kodominacja AB0, allele letalne 2:1, epistaza 9:3:4 i 12:3:1), sprzężenie genów Morgana (cis vs trans, obliczanie odległości w centymorganach), sprzężenie z chromosomem X oraz mutacje punktowe (ramka odczytu) i chromosomowe (translokacja t(9;22), nondysjunkcja w mejozie I vs II).",
        coreExplanation: [
          "W analizie <strong>rodowodów genetycznych</strong> CKE nigdy nie wolno wnioskować z samej przewagi liczebnej jednej płci na małym drzewie genealogicznym — stosuj wyłącznie <strong>logiczną eliminację z podaniem dokładnych numerów osobników</strong> (np. II.3, II.4 i III.1): (1) jeżeli <strong>dwoje zdrowych rodziców ma chore dziecko</strong>, cecha jest na pewno <strong>recesywna</strong> (rodzice są heterozygotycznymi nosicielami $Aa$); (2) jeżeli <strong>dwoje chorych rodziców ma zdrowe dziecko</strong>, cecha jest na pewno <strong>dominująca</strong>; (3) aby wykluczyć <strong>recesywne sprzężenie z chromosomem X</strong>, wskaż chorą matkę ($\\text{X}^a\\text{X}^a$) mającą zdrowego syna ($\\text{X}^A\\text{Y}$) albo chorą córkę ($\\text{X}^a\\text{X}^a$) ze zdrowym ojcem ($\\text{X}^A\\text{Y}$); (4) aby wykluczyć <strong>dominujące sprzężenie z chromosomem X</strong>, wskaż chorego ojca ($\\text{X}^A\\text{Y}$) ze zdrową córką ($\\text{X}^a\\text{X}^a$) lub zdrową matkę ($\\text{X}^a\\text{X}^a$) z chorym synem ($\\text{X}^A\\text{Y}$).",
          "W zadaniach z <strong>dziedziczenia pozamendlowskiego</strong> pamiętaj wzorcowe odchylenia stosunków rozszczepień oraz obowiązkowe zasady zapisu CKE. W <strong>niepełnej dominacji</strong> heterozygota ma fenotyp pośredni (stosunek $1:2:1$ w $\\text{F}_2$). W układzie grup krwi <strong>AB0</strong> działają <strong>allele wielokrotne</strong> ($I^A, I^B$ są kodominujące względem siebie i w pełni dominujące nad $i$), dzięki czemu krzyżówka $I^Ai \\times I^Bi$ daje aż 4 grupy krwi ($1:1:1:1$). Gdy allel dominujący lub recesywny wywołuje śmierć zarodka (<strong>allele letalne</strong>), stosunek $1:2:1$ wśród żywego potomstwa heterozygot przechodzi w <strong>$2:1$</strong>. W <strong>epistazie</strong> jeden gen maskuje ekspresję drugiego: epistaza recesywna daje rozszczepienie <strong>$9:3:4$</strong>, dominująca <strong>$12:3:1$</strong>, a współdziałanie genów komplementarnych <strong>$9:7$</strong>. Dla genów na chromosomie X zapisuj zawsze symbole chromosomów płci (np. $\\text{X}^D\\text{X}^d \\times \\text{X}^d\\text{Y}$) z osobnym podaniem częstości fenotypów u córek i synów.",
          "Gdy dwa loci ($A$ i $B$) leżą na tym samym chromosomie (<strong>sprzężenie genów Morgana</strong>), łamią II prawo Mendla (niezależnej segregacji): w <strong>krzyżówce testowej</strong> podwójnej heterozygoty z podwójnym homozygotą recesywnym ($AaBb \\times aabb$) dominują klasy rodzicielskie, a nieliczne klasy zrekombinowane powstają w wyniku <strong>crossing-over</strong>. Kluczowe jest rozróżnienie układu alleli u heterozygoty: w układzie <strong><em>cis</em></strong> ($AB/ab$) gametami rodzicielskimi są $AB$ i $ab$, a rekombinantami $Ab$ i $aB$, natomiast w układzie <strong><em>trans</em></strong> ($Ab/aB$) odwrotnie — rodzicielskie to $Ab$ i $aB$, a zrekombinowane to $AB$ i $ab$! Odległość genetyczną między loci (w <strong>centymorganach, cM</strong>) wyznacza częstość rekombinacji: $\\text{RF} = \\frac{\\text{liczba osobników zrekombinowanych}}{\\text{łączna liczba osobników potomnych}} \\times 100\\%$ ($1\\% = 1\\text{ cM}$).",
          "<strong>Mutacje genowe (punktowe)</strong> wykazują różne skutki w zależności od typu zmiany w DNA. Dzięki <strong>degeneracji kodu genetycznego</strong> substytucja jednego nukleotydu (najczęściej na 3. pozycji kodonu) bywa <strong>mutacją cichą (synonimową)</strong> niezmieniającą sekwencji aminokwasowej białka. Zamiana sensu kodonu na inny aminokwas to <strong>mutacja zmiany sensu</strong> (np. anemia sierpowata: zamiana kwasu glutaminowego na walinę w łańcuchu β-globiny), a przekształcenie kodonu aminokwasu w kodon stop to <strong>mutacja nonsensowna</strong> skracająca polipeptyd. Wstawienie (insercja) lub wypadnięcie (delecja) liczby nukleotydów <strong>niepodzielnej przez 3</strong> wywołuje <strong>przesunięcie ramki odczytu</strong>, zmieniając wszystkie kolejne kodony aż do przedwczesnego kodonu stop, podczas gdy indel podzielny przez 3 usuwa lub dodaje jedynie całe aminokwasy bez zaburzenia dalszej ramki.",
          "<strong>Mutacje chromosomowe strukturalne</strong> obejmują delecje, duplikacje, inwersje oraz <strong>translokacje</strong> (np. wzajemna translokacja między chromosomami 9 i 22 tworząca <strong>chromosom Filadelfia</strong> z genem fuzyjnym w przewlekłej białaczce szpikowej). <strong>Mutacje genomowe (liczbowe)</strong> dzieli się na <strong>aneuploidie</strong> (zmiana liczby pojedynczych chromosomów wskutek <strong>nondysjunkcji</strong> — nierozdziału w mejozie: błąd w <strong>mejozie I</strong> daje wszystkie 4 gamety nieprawidłowe: dwie $n+1$ i dwie $n-1$; błąd w <strong>mejozie II</strong> daje dwie gamety prawidłowe $n$, jedną $n+1$ i jedną $n-1$, prowadząc po zapłodnieniu np. do trisomii 21 w zespole Downa, XXY w zespole Klinefeltera lub X0 w zespole Turnera) oraz <strong>euploidie/poliploidie</strong> ($3n, 4n$ — zwielokrotnienie całych genomów częste u roślin uprawnych).",
        ],
        comparisonMatrix: {
          title:
            "Algorytm analizy rodowodów CKE oraz kluczowe mechanizmy odchyleń od stosunków mendlowskich",
          headers: [
            "Typ dziedziczenia / Zjawisko",
            "Warunek rozstrzygający w rodowodzie lub krzyżówce",
            "Genotypy kluczowe / Rozszczepienie",
            "Najczęstsza pułapka egzaminacyjna CKE",
          ],
          rows: [
            [
              "Autosomalne recesywne",
              "Dwoje zdrowych rodziców ma chore dziecko + chora córka ze zdrowym ojcem wyklucza sprzężenie z X",
              "Rodzice: $Aa \\times Aa$ → chore dziecko $aa$ (25 %)",
              "Argumentowanie po samej liczbie chorujących kobiet i mężczyzn zamiast podania konkretnych ID",
            ],
            [
              "Autosomalne dominujące",
              "Dwoje chorych rodziców ma zdrowe dziecko + chory ojciec ma zdrową córkę wyklucza X-dominujące",
              "Rodzice: $Aa \\times Aa$ → zdrowe dziecko $aa$ (25 %)",
              "Twierdzenie, że cecha dominująca musi ujawniać się zawsze w co najmniej 75 % osób w małej rodzinie",
            ],
            [
              "Sprzężone z X recesywne",
              "Zdrowi rodzice → chory syn; chora matka ($\\text{X}^a\\text{X}^a$) ma WSZYSTKICH synów chorych ($\\text{X}^a\\text{Y}$)",
              "$\\text{X}^A\\text{X}^a \\times \\text{X}^A\\text{Y}$ (brak allelu na Y)",
              "Pomijanie symboli chromosomów X i Y w zapisie szachownicy Punnetta",
            ],
            [
              "Allele letalne i epistaza",
              "Śmierć określonego genotypu w rozwoju zarodkowym lub maskowanie ekspresji drugiego genu",
              "Letalne: $2:1$; epistaza recesywna $9:3:4$; dominująca $12:3:1$",
              "Dzielenie proporcji w allelach letalnych przez 4 zamiast przez 3 żywe klasy potomne",
            ],
            [
              "Sprzężenie genów (cis vs trans)",
              "W krzyżówce $AaBb \\times aabb$ potomstwo rodzicielskie przewyższa liczebnie rekombinanty",
              "$\\text{RF} = \\frac{\\text{rekombinanty}}{\\text{razem}} \\times 100\\% = \\text{cM}$",
              "Założenie z pamięci układu cis ($AB/ab$) bez sprawdzenia genotypów rodziców w układzie trans ($Ab/aB$)",
            ],
            [
              "Nondysjunkcja (mejoza I vs II)",
              "Nierozdział chromosomów homologicznych (I) vs chromatyd siostrzanych (II)",
              "Mejoza I: $n+1, n+1, n-1, n-1$; Mejoza II: $n, n, n+1, n-1$",
              "Twierdzenie, że błąd w mejozie I pozwala utworzyć choć jedną prawidłową gametę $n$",
            ],
          ],
          caption:
            "W uzasadnieniach rodowodowych ZAWSZE wymieniaj konkretne pary rodziców i dzieci z numeracji rzymsko-arabskiej schematu (np. I.1, I.2 i II.3).",
        },
        methodologyBox: {
          title:
            "Wyznaczanie sprzężenia genów i odległości na chromosomie w krzyżówce testowej muszki owocowej (Drosophila melanogaster)",
          scenario:
            "Samicę heterozygotyczną w dwóch loci w układzie cis — o ciele szarym i skrzydłach normalnych ($b^+ vg^+ / b\\ vg$) — skrzyżowano z samcem o ciele czarnym i skrzydłach szczątkowych ($b\\ vg / b\\ vg$). W pokoleniu potomnym uzyskano 1000 osobników: 415 o ciele szarym i skrzydłach normalnych, 415 o ciele czarnym i skrzydłach szczątkowych, 85 o ciele szarym i skrzydłach szczątkowych oraz 85 o ciele czarnym i skrzydłach normalnych (u samców Drosophila nie zachodzi crossing-over).",
          researchProblem:
            "Sprawdzenie, czy geny barwy ciała i kształtu skrzydeł u Drosophila melanogaster dziedziczą się niezależnie, czy są sprzężone na tym samym chromosomie, oraz określenie odległości między nimi.",
          hypothesis:
            "Geny barwy ciała i kształtu skrzydeł leżą na tym samym chromosomie (są sprzężone), dlatego w krzyżówce testowej samicy cis przeważają fenotypy rodzicielskie nad zrekombinowanymi.",
          independentVariable:
            "Występowanie crossing-over między badanymi loci w mejozie samicy F₁ (rekombinacja między chromatydami niesiostrzanymi).",
          dependentVariable:
            "Liczebność poszczególnych czterech klas fenotypowych w pokoleniu testowym oraz częstość rekombinacji (RF w cM).",
          controlSetup:
            "Oczekiwany teoretyczny rozkład mendlowski 1:1:1:1 (po 250 osobników każdej klasy) stanowi układ odniesienia dla genów niesprzężonych; użyto tej samej linii homozygot recesywnych samców w stałej temperaturze hodowli.",
          expectedConclusion:
            "Liczebność klas rodzicielskich (830/1000 = 83 %) znacznie przewyższa oczekiwane 50 % dla genów niezależnych, co dowodzi sprzężenia genów. Suma rekombinantów wynosi 85 + 85 = 170 osobników, czyli RF = 170 / 1000 × 100 % = 17 % — odległość między genami b i vg wynosi 17 cM.",
        },
        keyTakeaways: [
          "Na rodowodzie nigdy nie powołuj się na częstość płci — stosuj bezwzględną eliminację przez wskazanie ID konkretnych rodziców i dziecka (zdrowi rodzice + chore dziecko = recesywna; chora córka + zdrowy ojciec wyklucza X-recesywną).",
          "Dla genów na chromosomie X zawsze wpisuj symbole X i Y w genotypach (XᴴXʰ × XᴴY), a przy dwóch cechach niezależnych mnóż prawdopodobieństwa wyników dla każdej cechy osobno.",
          "W genach sprzężonych w układzie trans (Ab/aB) najliczniejszymi gametami rodzicielskimi są Ab oraz aB, a rekombinantami z crossing-over są AB i ab; 1 % rekombinantów = 1 cM.",
          "Delecja lub insercja liczby nukleotydów podzielnej przez 3 nie przesuwa dalszej ramki odczytu, natomiast indel 1 lub 2 nukleotydów zmienia wszystkie kolejne kodony od miejsca mutacji.",
          "Nondysjunkcja w mejozie I daje 100 % nieprawidłowych gamet (po dwie n+1 i n−1), a w mejozie II — 50 % prawidłowych (n) oraz po 25 % gamet n+1 i n−1.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Choroba jest recesywna sprzężona z chromosomem X, ponieważ w tym małym rodowodzie chorują czterej mężczyźni i ani jedna kobieta.",
            correctAnswer:
              "Sama częstość płci na małym drzewie genealogicznym może wynikać z przypadku — w kluczu CKE należy udowodnić lub wykluczyć sprzężenie z X przez podanie <strong>konkretnych genotypów i numerów ID rodziców oraz dzieci</strong> (np. chora matka i zdrowy syn wykluczają recesywne sprzężenie z X).",
            examinerReason:
              "Argument statystyczny z liczebności płci daje 0 pkt w każdym arkuszu CKE z genetyki.",
          },
          {
            wrongAnswer:
              "W krzyżówce heterozygoty z cechą sprzężoną z chromosomem X rodzice XᴴXʰ i XᴴY mają genotypy zapisane jako Hh × HY.",
            correctAnswer:
              "Dla genów położonych na chromosomie X zapis genotypu musi zawierać <strong>symbole chromosomów płci (XᴴXʰ × XᴴY)</strong>, a brak allelu na chromosomie Y zaznacza się samym symbolem Y.",
            examinerReason:
              "Klucz CKE wyraźnie wymaga w zadaniach o sprzężeniu z płcią rozróżnienia chromosomów X i Y w zapisie szachownicy Punnetta.",
          },
          {
            wrongAnswer:
              "W krzyżówce testowej podwójnej heterozygoty AaBb × aabb fenotypy AB i ab zawsze są klasami rodzicielskimi, a Ab i aB zawsze pochodzą z crossing-over.",
            correctAnswer:
              "To, które klasy są rodzicielskie, zależy od <strong>fazy sprzężenia (cis vs trans)</strong>: w układzie <strong><em>cis</em> (AB/ab)</strong> rodzicielskie są AB i ab, ale w układzie <strong><em>trans</em> (Ab/aB)</strong> gametami rodzicielskimi bez crossing-over są <strong>Ab i aB</strong>, a rekombinantami — AB i ab.",
            examinerReason:
              "Mechaniczne zakładanie układu cis bez weryfikacji genotypów dziadków/rodziców odwraca wynik obliczeń w zadaniach z mapowania.",
          },
          {
            wrongAnswer:
              "Nondysjunkcja pary chromosomów 21 podczas pierwszego podziału mejotycznego prowadzi do powstania dwóch gamet prawidłowych (n) i dwóch nieprawidłowych.",
            correctAnswer:
              "Błąd rozdziału chromosomów homologicznych już w <strong>mejozie I</strong> sprawia, że <strong>wszystkie cztery gamety są nieprawidłowe</strong> (dwie $n+1$ i dwie $n-1$); dwie prawidłowe gamety $n$ powstają tylko wtedy, gdy nondysjunkcja zajdzie dopiero w <strong>mejozie II</strong>.",
            examinerReason:
              "Mylenie skutków nondysjunkcji w mejozie I i mejozie II na schematach gametogenezy.",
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
            id: "bio-m8-l2-tf-2",
            type: "tf",
            statement:
              "W przypadku dwóch genów sprzężonych w układzie trans (Ab/aB) o odległości 10 cM gamety o układzie AB stanowią 45 % wszystkich wytworzonych gamet.",
            isTrue: false,
            explanation:
              "Fałsz — przy układzie trans (Ab/aB) gamety rodzicielskie (Ab i aB) stanowią łącznie 90 % (po 45 % każda), natomiast gamety AB są produktem crossing-over i wraz z ab stanowią łącznie 10 % (czyli AB stanowi zaledwie 5 %).",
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
              "Genotyp matki: <strong>Iᴬi XᴰXᵈ</strong> (ojciec grupy 0 przekazał allel i). Genotyp ojca: <strong>Iᴮi XᵈY</strong> (matka grupy 0 przekazała allel i). Prawdopodobieństwo dziecka o grupie 0 (ii) z krzyżówki Iᴬi × Iᴮi wynosi <strong>1/4</strong>. Z krzyżówki XᴰXᵈ × XᵈY prawdopodobieństwo syna prawidłowo widzącego barwy (<strong>XᴰY</strong>) wynosi <strong>1/4</strong>. Łączne prawdopodobieństwo niezależnych zdarzeń: 1/4 × 1/4 = <strong>1/16 (6,25 %)</strong>.",
            rubricChecklist: [
              "ustalono i zapisano poprawne genotypy obu rodziców (Iᴬi XᴰXᵈ oraz Iᴮi XᵈY)",
              "wyznaczono udział grupy krwi 0 (ii) jako 1/4",
              "wyznaczono udział zdrowego syna (XᴰY) jako 1/4 i prawidłowo obliczono iloczyn 1/16 (6,25 %)",
            ],
          },
          {
            id: "bio-m8-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Uzasadnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Na rodowodzie chory ojciec (I.1) i zdrowa matka (I.2) mają zdrową córkę (II.2) oraz chorego syna (II.3). Uzasadnij, który z dwóch trybów dziedziczenia — dominujący sprzężony z chromosomem X czy autosomalny dominujący — jest niemożliwy, powołując się na konkretnych osobników.",
            modelAnswer:
              "Dziedziczenie <strong>dominujące sprzężone z chromosomem X jest niemożliwe</strong>, ponieważ chory ojciec <strong>I.1 (XᴬY)</strong> przekazałby wszystkim swoim córkom chromosom X z dominującym allelem choroby, więc jego córka <strong>II.2</strong> musiałaby być chora, a jest zdrowa (dodatkowo chory syn <strong>II.3</strong> musiałby otrzymać zmutowany X od zdrowej matki <strong>I.2</strong>).",
            rubricChecklist: [
              "wykluczono dziedziczenie dominujące sprzężone z chromosomem X",
              "powołano się na konkretną relację chory ojciec I.1 – zdrowa córka II.2 (lub zdrowa matka I.2 – chory syn II.3)",
              "wyjaśniono mechanizm przekazywania chromosomu X z ojca na córkę",
            ],
          },
          {
            id: "bio-m8-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Oblicz i określ",
            pointsLabel: "0–1 pkt",
            prompt:
              "W krzyżówce testowej muszki owocowej uzyskano 430 osobników o fenotypie Ab, 430 o fenotypie aB, 70 o fenotypie AB oraz 70 o fenotypie ab. Oblicz odległość między genami A i B w centymorganach (cM) oraz określ układ alleli u badanej heterozygoty (cis czy trans).",
            modelAnswer:
              "Łączna liczba osobników wynosi 430 + 430 + 70 + 70 = 1000. Mniej liczne klasy zrekombinowane (AB oraz ab) liczą łącznie 70 + 70 = 140 osobników, więc częstość rekombinacji wynosi 140 / 1000 × 100 % = <strong>14 % (14 cM)</strong>. Ponieważ przeważają klasy rodzicielskie <strong>Ab oraz aB</strong>, badana heterozygota miała układ alleli <strong>trans (Ab/aB)</strong>.",
            rubricChecklist: [
              "zidentyfikowano klasy AB i ab jako rekombinanty (140 osobników z 1000)",
              "poprawnie obliczono odległość genetyczną 14 cM",
              "określono fazę sprzężenia heterozygoty jako trans (Ab/aB)",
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
          "Biotechnologia molekularna: PCR, elektroforeza żelowa, enzymy restrykcyjne, wektory plazmidowe, sekwencjonowanie Sangera, GMO i CRISPR-Cas9",
        estimatedMinutes: 19,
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
          "Etapy temperaturowe PCR i wykładniczy przyrost $2^n$ (oraz RT-PCR z RNA), kierunek migracji i rozdział wg wielkości w elektroforezie żelowej, cięcie palindromowe restryktaz (lepkie vs tępe końce, plazmid kolisty vs DNA liniowy), klonowanie cDNA w plazmidach z selekcją antybiotykową i biało-niebieską (lacZ), sekwencjonowanie Sangera (ddNTP) oraz edycja CRISPR-Cas9 (gRNA, PAM, NHEJ vs HDR).",
        coreExplanation: [
          "<strong>Reakcja łańcuchowa polimerazy (PCR)</strong> umożliwia wykładnicze powielanie wybranego odcinka DNA <em>in vitro</em> w termocyklerze. Do mieszaniny reakcyjnej dodaje się matrycowe DNA, dwa specyficzne krótkie <strong>startery (primery) DNA</strong> wyznaczające granice amplikonu, cztery dNTP, jony Mg²⁺ oraz <strong>termostabilną polimerazę DNA Taq</strong> (z bakterii <em>Thermus aquaticus</em>, odporną na wysoką temperaturę). Każdy cykl obejmuje trzy etapy: (1) <strong>denaturacja</strong> (~94–95 °C — zerwanie wiązań wodorowych i rozdzielenie nici), (2) <strong>przyłączanie starterów / hybrydyzacja</strong> (~50–65 °C) oraz (3) <strong>wydłużanie / elongacja</strong> (~72 °C — synteza nici w kierunku $5'\\to 3'$). W idealnych warunkach po $n$ cyklach liczba kopii docelowego fragmentu rośnie wykładniczo jak <strong>$2^n$</strong> (np. po 10 cyklach z jednej cząsteczki powstaje $2^{10} = 1024$ kopii). W diagnostyce wirusów RNA (np. SARS-CoV-2) i badaniu poziomu ekspresji genów stosuje się <strong>RT-PCR</strong>, w którym <strong>odwrotna transkryptaza</strong> przepisuje najpierw RNA na komplementarny <strong>cDNA</strong>.",
          "<strong>Elektroforeza żelowa</strong> rozdziela cząsteczki kwasów nukleinowych według ich długości (liczby par zasad pz/bp). Ponieważ grupy fosforanowe w szkielecie cukrowo-fosforanowym nadają DNA stały <strong>ładunek ujemny</strong> w pH buforu, próbki nakłada się do studzienek przy <strong>katodzie (−)</strong>, a fragmenty wędrują w polu elektrycznym zawsze w stronę <strong>anody (+)</strong>. Pory żelu agarozowego stawiają większy opór dużym cząsteczkom, dlatego <strong>fragmenty krótsze przemieszczają się najszybciej i najdalej</strong> od studzienek startowych, natomiast fragmenty najdłuższe zostają blisko katody (−); wielkość prążków odczytuje się przez porównanie z równolegle rozdzielaną <strong>drabinką DNA (wzorcem masy)</strong>.",
          "<strong>Enzymy restrykcyjne (restryktazy)</strong> rozpoznają specyficzne, zwykle 4–8-nukleotydowe <strong>sekwencje palindromowe</strong> (czytane identycznie $5'\\to 3'$ na obu niciach) i przecinają wiązania fosfodiestrowe obu nici, pozostawiając jednoniciowe nawisy zwane <strong>lepkimi końcami</strong> (np. <em>Eco</em>RI) albo <strong>tępe końce</strong> (np. <em>Sma</em>I). W zadaniach CKE z mapowania restrykcyjnego pilnuj geometrii ciętej cząsteczki: przecięcie <strong>kolistego plazmidu</strong> w $k$ miejscach restrykcyjnych daje dokładnie <strong>$k$ fragmentów</strong> (np. 1 cięcie linearyzuje plazmid do 1 pasma, 3 cięcia dają 3 fragmenty), podczas gdy przecięcie <strong>liniowej cząsteczki DNA</strong> w $k$ miejscach daje <strong>$k + 1$ fragmentów</strong>.",
          "W <strong>klonowaniu genów i tworzeniu GMO</strong> plazmid wektorowy oraz wstawkę tnie się tym samym enzymem restrykcyjnym tworzącym komplementarne lepkie końce, a po ich połączeniu wiązaniami wodorowymi <strong>ligaza DNA</strong> zamyka wiązania fosfodiestrowe. Gdy komórki bakterii <em>E. coli</em> mają produkować białko eukariotyczne (np. ludzką insulinę lub interferon), do plazmidu wklonowuje się <strong>cDNA pozbawiony intronów</strong> (zsyntetyzowany przez odwrotną transkryptazę na matrycy dojrzałego mRNA), gdyż prokarionty nie mają spliceosomu i nie wycinają intronów. Po transformacji bakterii transformanty selekcjonuje się za pomocą dwóch markerów: przeżywają tylko komórki z plazmidem niosącym <strong>gen oporności na antybiotyk</strong> (np. <em>ampᴿ</em> na podłożu z ampicyliną), a w obrębie nich <strong>selekcja biało-niebieska</strong> (gen <em>lacZ</em> kodujący β-galaktozydazę rozkładającą bezbarwny X-gal do niebieskiego produktu) odróżnia kolonie <strong>niebieskie</strong> (pusty plazmid, nienaruszony <em>lacZ</em>) od poszukiwanych kolonii <strong>białych</strong> (zrekombinowany plazmid, w którym wklonowany gen przerwał sekwencję <em>lacZ</em>).",
          "W nowoczesnej analizie i inżynierii genomów stosuje się <strong>sekwencjonowanie metodą Sangera</strong> oraz system <strong>CRISPR-Cas9</strong>. W metodzie Sangera dodatek niewielkiej puli znakowanych <strong>dideoksynukleotydów (ddNTP)</strong> pozbawionych grupy <strong>3'-OH</strong> zatrzymuje elongację nowej nici w miejscu wbudowania ddNTP, dając zestaw fragmentów różniących się o 1 nukleotyd do odczytu elektroforetycznego. Z kolei w edycji genomu <strong>CRISPR-Cas9</strong> krótki syntetyczny <strong>gRNA (RNA kierujący)</strong> rozpoznaje na zasadzie komplementarności docelowy odcinek DNA położony bezpośrednio przy krótkim motywie <strong>PAM</strong> (np. $5'\\text{-NGG-}3'$), naprowadzając białkową endonukleazę <strong>Cas9</strong>, która przecina obie nici DNA (DSB). Komórka naprawia pęknięcie albo przez podatne na błędy łączenie końców <strong>NHEJ</strong> (insercje/delecje przesuwające ramkę → <strong>wyłączenie / knock-out genu</strong>), albo przez precyzyjną naprawę homologiczną <strong>HDR</strong> w obecności matrycy naprawczej (wprowadzenie lub korekta mutacji). Rozwiązania te napędzają produkcję biofarmaceutyków, roślin odpornych na szkodniki (kukurydza Bt) czy terapii genowych.",
        ],
        comparisonMatrix: {
          title:
            "Narzędzia biotechnologii molekularnej i inżynierii genetycznej w zadaniach CKE",
          headers: [
            "Technika / Narzędzie",
            "Kluczowe odczynniki i mechanizm działania",
            "Sposób odczytu / Wynik procedury",
            "Najczęstsza pułapka lub zastosowanie CKE",
          ],
          rows: [
            [
              "PCR i RT-PCR",
              "Matryca, 2 startery DNA, dNTP, polimeraza Taq; cykle 95 °C / 55 °C / 72 °C (w RT-PCR wcześniej odwrotna transkryptaza)",
              "Wykładniczy przyrost kopii ($2^n$) wybranego odcinka DNA",
              "Użycie polimerazy zwykłej zamiast termostabilnej Taq prowadzi do jej denaturacji już w 1. cyklu",
            ],
            [
              "Elektroforeza żelowa DNA",
              "Żel agarozowy, bufor, pole elektryczne; ujemne reszty fosforanowe DNA",
              "Migracja od katody (−) do anody (+); krótsze fragmenty biegną najdalej",
              "Mylenie biegunów (− vs +) oraz założenie, że dłuższe fragmenty biegną dalej",
            ],
            [
              "Restryktazy i mapowanie",
              "Rozpoznanie palindromu i cięcie wiązań fosfodiestrowych (końce lepkie lub tępe)",
              "Plazmid kolisty: $k$ cięć = $k$ fragmentów; DNA liniowy: $k$ cięć = $k+1$ fragmentów",
              "Dodawanie +1 przy liczeniu prążków z trawienia kolistego plazmidu",
            ],
            [
              "Selekcja plazmidowa (ampᴿ + lacZ)",
              "Transformacja cDNA (bez intronów!) + pożywka z ampicyliną i X-gal",
              "Kolonie białe = plazmid z wstawką (przerwany gen lacZ); niebieskie = pusty wektor",
              "Wklonowanie ludzkiego DNA genomowego z intronami do E. coli daje niefunkcjonalne białko",
            ],
            [
              "Sekwencjonowanie Sangera",
              "dNTP + znakowane terminatory ddNTP pozbawione grupy 3'-OH",
              "Zestaw fragmentów różniących się długością o 1 nukleotyd",
              "Kolejność odczytu na żelu od najmniejszego fragmentu (najbliżej +) daje nić od 5' do 3'",
            ],
            [
              "Edycja genomu CRISPR-Cas9",
              "gRNA (rozpoznanie docelowej sekwencji przy motywie PAM) + endonukleaza Cas9 (cięcie DSB)",
              "Naprawa NHEJ (indels → wyciszenie genu) lub HDR z matrycą (korekta mutacji)",
              "Przypisywanie funkcji tnącej cząsteczce gRNA lub pominięcie wymogu sekwencji PAM",
            ],
          ],
          caption:
            "Pamiętaj: przed wklonowaniem genu eukariotycznego do bakterii zawsze potrzebujesz cDNA bez intronów (otrzymanego przez odwrotną transkrypcję z mRNA).",
        },
        methodologyBox: {
          title:
            "Weryfikacja wklonowania ludzkiego cDNA do plazmidu metodą selekcji biało-niebieskiej i trawienia restrykcyjnego",
          scenario:
            "Gen ludzkiej insuliny w postaci cDNA (1,2 kpz) wklonowano w miejsce cięcia EcoRI położone wewnątrz genu lacZ plazmidu o długości 3,8 kpz niosącego gen oporności na ampicylinę (ampᴿ). Mieszaninę po ligacji wprowadzono do bakterii E. coli i wysiano na płytkę z ampicyliną i substratem X-gal. Z wybranych pojedynczych kolonii białych i niebieskich wyizolowano plazmidy, strawiono je enzymem EcoRI i rozdzielono w żelu agarozowym.",
          researchProblem:
            "Sprawdzenie, czy bakterie tworzące białe kolonie na pożywce z ampicyliną i X-gal zawierają zrekombinowany plazmid ze wstawką ludzkiego cDNA.",
          hypothesis:
            "Bakterie z białych kolonii zawierają zrekombinowany plazmid z wstawką cDNA (przerwany gen lacZ), dlatego po trawieniu EcoRI dadzą w elektroforezie dwa prążki (3,8 kpz i 1,2 kpz), w przeciwieństwie do jednego prążka (3,8 kpz) z kolonii niebieskich.",
          independentVariable:
            "Rodzaj badanej kolonii bakterii pod względem obecności insercji w genie lacZ (kolonia biała vs kolonia niebieska).",
          dependentVariable:
            "Liczba i długość prążków DNA widocznych na żelu agarozowym po trawieniu wyizolowanych plazmidów restryktazą EcoRI.",
          controlSetup:
            "Plazmid wyizolowany z kolonii niebieskiej (pusty wektor bez wstawki, 3,8 kpz) oraz drabinka mas cząsteczkowych DNA w tym samym żelu i buforze elektroforetycznym.",
          expectedConclusion:
            "Na żelu z kolonii niebieskiej pojawia się pojedynczy prążek 3,8 kpz (zlinearyzowany pusty plazmid), natomiast DNA z kolonii białej daje dwa prążki: 3,8 kpz oraz 1,2 kpz — jednoznacznie potwierdza to skuteczne wklonowanie cDNA w miejsce EcoRI genu lacZ.",
        },
        keyTakeaways: [
          "W PCR denaturacja (94–95 °C) wymaga termostabilnej polimerazy Taq, przyłączanie starterów zachodzi w ok. 50–65 °C, a elongacja w 72 °C; liczba kopii rośnie wykładniczo jak $2^n$.",
          "W elektroforezie żelowej DNA wędruje od katody (−) do anody (+), przy czym najdalej przesuwają się fragmenty najkrótsze.",
          "Przecięcie kolistego plazmidu w $k$ miejscach daje $k$ fragmentów, a liniowego DNA w $k$ miejscach — $k+1$ fragmentów; ten sam enzym restrykcyjny daje komplementarne lepkie końce spajane przez ligazę DNA.",
          "Do ekspresji białka eukariotycznego w E. coli wprowadza się cDNA bez intronów; na pożywce z antybiotykiem i X-gal poszukiwane transformanty ze wstawką w genie lacZ tworzą kolonie białe.",
          "W CRISPR-Cas9 kierujący RNA (gRNA) rozpoznaje docelowy DNA sąsiadujący z motywem PAM, nukleaza Cas9 przecina obie nici, a naprawa NHEJ wyłącza gen (knock-out), zaś HDR umożliwia jego precyzyjną edycję.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W elektroforezie żelowej DNA cięższe i dłuższe odcinki przepływają najdalej w kierunku katody (−) z powodu większego ładunku elektrycznego.",
            correctAnswer:
              "Fragmenty DNA płyną zawsze w stronę <strong>anody (+)</strong> ze względu na ujemny ładunek reszt fosforanowych, przy czym opór porów żelu hamuje długie cząsteczki — dlatego najdalej wędrują fragmenty <strong>najkrótsze</strong>.",
            examinerReason:
              "Podwójne pomylenie elektroforezy: biegun docelowy (+) oraz relacja długości fragmentu z przebytą odległością.",
          },
          {
            wrongAnswer:
              "W systemie edycji genomu CRISPR-Cas9 cząsteczka białkowa gRNA bezpośrednio tnie obie nici DNA, a enzym Cas9 dostarcza nukleotydów.",
            correctAnswer:
              "Funkcję rozpoznawczą pełni krótki RNA kierujący (<strong>gRNA</strong>) na zasadzie komplementarności z docelowym DNA sąsiadującym z motywem <strong>PAM</strong>, natomiast przecięcia obu nici dokonuje białkowa endonukleaza <strong>Cas9</strong>.",
            examinerReason:
              "Odwrócenie ról gRNA (rozpoznawanie sekwencji) i białka Cas9 (aktywność nukleazowa).",
          },
          {
            wrongAnswer:
              "Jednokrotne przecięcie kolistego plazmidu restryktazą EcoRI rozdziela go na 2 liniowe fragmenty DNA na żelu elektroforetycznym.",
            correctAnswer:
              "Kolisty plazmid nie ma wolnych końców, dlatego <strong>1 cięcie</strong> otwiera pierścień i daje dokładnie <strong>1 liniowy fragment</strong> (ogólnie: $k$ cięć w plazmidzie kolistym daje $k$ fragmentów, w przeciwieństwie do $k+1$ w DNA liniowym).",
            examinerReason:
              "Stosowanie wzoru dla DNA liniowego ($k+1$) do kolistych plazmidów bakteryjnych.",
          },
          {
            wrongAnswer:
              "W selekcji biało-niebieskiej na podłożu z X-gal kolonie zawierające plazmid ze wstawką obcego genu wybarwiają się na niebiesko.",
            correctAnswer:
              "Wstawienie obcego genu przerywa sekwencję genu <strong>lacZ</strong> (brak aktywnej β-galaktozydazy), dlatego bakterie ze zrekombinowanym plazmidem tworzą <strong>kolonie białe</strong> (kolonie niebieskie mają pusty plazmid z nienaruszonym lacZ).",
            examinerReason:
              "Odwrócenie interpretacji testu β-galaktozydazowego (inaktywacji insercyjnej lacZ).",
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
            id: "bio-m8-l3-tf-2",
            type: "tf",
            statement:
              "W sekwencjonowaniu DNA metodą Sangera zatrzymanie wydłużania nici zachodzi w momencie przyłączenia dideoksynukleotydu (ddNTP), ponieważ nie posiada on grupy hydroksylowej −OH przy węglu 3' deoksyrybozy.",
            isTrue: true,
            explanation:
              "Prawda — brak grupy 3'-OH uniemożliwia polimerazie DNA utworzenie kolejnego wiązania fosfodiestrowego, co kończy syntezę łańcucha w dokładnie znanej pozycji.",
          },
          {
            id: "bio-m8-l3-mcq",
            type: "mcq",
            question:
              "Podczas elektroforezy produktów trawienia restrykcyjnego plazmidu uzyskano prążki na pozycjach odpowiadających markerom: prążek X najbliżej studzienki startowej przy elektrodzie ujemnej oraz prążek Y najbliżej przeciwległego końca żelu przy elektrodzie dodatniej. Który prążek zawiera fragment DNA o największej liczbie par zasad?",
            options: [
              "Prążek X położony bliżej katody (−), ponieważ długie cząsteczki napotykają największy opór porów żelu.",
              "Prążek Y położony bliżej anody (+), ponieważ długie cząstki są przyciągane najszybciej.",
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
              "Ten sam enzym rozpoznaje identyczną sekwencję palindromową i zostawia pojedynczoniciowe, nawisające <strong>lepkie końce</strong> o wzajemnie <strong>komplementarnych zasadach</strong>. Pozwala to na spontaniczne sparowanie i utworzenie <strong>wiązań wodorowych</strong> między wektorem a wstawką, co znacznie zwiększa wydajność kowalencyjnego łączenia przez <strong>ligazę DNA</strong>.",
            rubricChecklist: [
              "wskazano powstanie identycznych / komplementarnych jednoniciowych lepkich końców",
              "wskazano wiązanie się (hybrydyzację / tworzenie wiązań wodorowych) między końcami wektora a wklonowanym fragmentem",
              "powiązano to z wydajniejszym / kierunkowym połączeniem obu cząsteczek przez ligazę DNA",
            ],
          },
          {
            id: "bio-m8-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Oblicz i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "Kolisty plazmid o długości 6,0 kpz posiada 2 miejsca rozpoznawane przez restryktazę BamHI (oddalone o 2,0 kpz i 4,0 kpz) oraz 1 miejsce rozpoznawane przez EcoRI (leżące dokładnie w połowie odcinka 4,0 kpz). Oblicz liczbę i długości prążków na żelu po wspólnym trawieniu plazmidu oboma enzymami oraz określ, ile prążków powstałoby, gdyby plazmid przed trawieniem był cząsteczką liniową o tych samych miejscach cięcia (nieleżących na końcach).",
            modelAnswer:
              "Kolisty plazmid ma łącznie <strong>3 miejsca cięcia</strong> (2 BamHI + 1 EcoRI), więc rozpada się na dokładnie <strong>3 fragmenty</strong> o długościach po <strong>2,0 kpz każdy</strong> (ponieważ są identycznej długości, na żelu elektroforetycznym ułożą się w <strong>1 wspólny intensywny prążek</strong> odpowiadający 2,0 kpz!). Gdyby ta sama sekwencja była <strong>cząsteczką liniową</strong>, 3 cięcia wewnętrzne utworzyłyby <strong>4 fragmenty (3 + 1)</strong>.",
            rubricChecklist: [
              "wskazano powstanie 3 fragmentów po 2,0 kpz z kolistego plazmidu (i dostrzeżono ich nakładanie się w 1 prążku 2,0 kpz na żelu)",
              "poprawnie wyliczono powstanie 4 fragmentów (k + 1) dla cząsteczki liniowej przy 3 miejscach cięcia",
              "uzasadniono różnicę brakiem wolnych końców w kolistym plazmidzie w porównaniu z DNA liniowym",
            ],
          },
          {
            id: "bio-m8-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–1 pkt",
            prompt:
              "Porównaj dwa szlaki naprawy pęknięcia dwuniciowego DNA po cięciu przez nukleazę Cas9 — NHEJ oraz HDR — pod kątem zapotrzebowania na dodatkową matrycę DNA oraz efektu genetycznego w edytowanym genie.",
            modelAnswer:
              "Naprawa przez <strong>NHEJ</strong> przebiega bez zewnętrznej matrycy DNA i często wprowadza przypadkowe małe delecje lub insercje prowadzące do <strong>inaktywacji (knock-out) genu</strong>, natomiast naprawa <strong>HDR</strong> wymaga dostarczenia <strong>homologicznej matrycy DNA</strong> i pozwala na precyzyjną korektę mutacji lub wstawienie nowej sekwencji (<strong>knock-in</strong>).",
            rubricChecklist: [
              "porównano wymóg obecności matrycy naprawczej DNA (brak w NHEJ vs konieczna w HDR)",
              "porównano skutek molekularny (losowe indels / knock-out w NHEJ vs precyzyjna korekta lub wstawienie sekwencji w HDR)",
              "zachowano dwustronne porównanie w jednej wypowiedzi",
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
          "Ewolucjonizm (dobór naturalny, dryf, równowaga Hardy'ego-Weinberga, specjacja) oraz Ekologia (prawa Liebig/Shelforda, strategie r/K, nisza Gausego, piramidy, sukcesja i obiegi C/N)",
        estimatedMinutes: 21,
        examWeightLabel: "Pewniak CKE • 4–6 pkt w każdym arkuszu",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio4-czesc-902-ekologia-populacji-obiegi-pierwiastkow-i-bioroznorodnosc",
        relatedChapter: {
          label: "Ekologia populacji, obiegi pierwiastków i ewolucja (Biologia na czasie 4)",
          href: "/theory/biologia/bio4-czesc-902-ekologia-populacji-obiegi-pierwiastkow-i-bioroznorodnosc",
        },
        summary:
          "Typy doboru naturalnego, dryf genetyczny (wąskie gardło i efekt założyciela), obliczenia Hardy'ego-Weinberga dla genów autosomalnych ($p^2+2pq+q^2=1$) i sprzężonych z chromosomem X ($q$ u mężczyzn vs $q^2$ u kobiet), specjacja allopatryczna vs sympatryczna z barierami pre- i postzygotycznymi, homologia vs analogia oraz prawa Liebiga i Shelforda, krzywe przeżywania I/II/III i strategie r/K, zasada Gausego, oscylacje drapieżnik–ofiara, reguła 10 % i GPP vs NPP, obiegi C i N, sukcesja i eutrofizacja.",
        coreExplanation: [
          "W <strong>ewolucji biologicznej</strong> odróżniaj kierunkowe działanie doboru od zdarzeń losowych. <strong>Dobór naturalny</strong> selekcjonuje fenotypy najlepiej dostosowane: <em>stabilizujący</em> zwęża zmienność wokół średniej (np. masa urodzeniowa noworodków), <em>kierunkowy</em> przesuwa średnią cechy w stronę zmienionego środowiska (np. melanizm przemysłowy czy oporność bakterii na antybiotyki), a <em>rozrywający</em> premiuje oba skrajne fenotypy kosztem pośredniego, sprzyjając powstawaniu nowych gatunków. Odwrotnie <strong>dryf genetyczny</strong> polega na <em>losowej</em> zmianie częstości alleli szczególnie silnej w małych populacjach — <strong>efekt wąskiego gardła</strong> (nagła redukcja liczebności np. przez katastrofę) oraz <strong>efekt założyciela</strong> (kolonizacja wyspy przez garstkę osobników) silnie <strong>zmniejszają heterozygotyczność i zmienność genetyczną</strong> populacji, zwiększając ryzyko chowu wsobnego.",
          "Brak ewolucji opisuje <strong>prawo Hardy'ego-Weinberga</strong> ($p + q = 1$ oraz $p^2 + 2pq + q^2 = 1$) spełnione przy 5 założeniach (bardzo duża populacja, panmiksja, brak doboru, brak mutacji i brak migracji). W zadaniach autosomalnych zawsze zaczynaj od częstości homozygot recesywnych $q^2$, wyznacz $q = \\sqrt{q^2}$, następnie $p = 1 - q$ i nosicieli $2pq$. Dla cech <strong>sprzężonych z chromosomem X</strong> pamiętaj kluczową różnicę płci: hemizygotyczni mężczyźni mają tylko jeden allel, więc częstość chorych mężczyzn równa się bezpośrednio częstości allelu recesywnego <strong>$q$</strong> (zdrowych: $p$), podczas gdy u diploidalnych kobiet częstości genotypów wynoszą $p^2, 2pq, q^2$ (np. przy $q = 0{,}08$ choruje 8 % mężczyzn, ale tylko $q^2 = 0{,}64\\%$ kobiet, a nosicielkami jest $2pq \\approx 14{,}7\\%$ kobiet). Gdy izolacja geograficzna przerwie przepływ genów (<strong>specjacja allopatryczna</strong>) lub gdy na wspólnym terenie zadziałają różnice ekologiczne, behawioralne bądź poliploidalność roślin (<strong>specjacja sympatryczna</strong>), utrwalają się <strong>bariery rozrodcze prezygotyczne</strong> (siedliskowa, czasowa, etologiczna, mechaniczna, gametyczna) oraz <strong>postzygotyczne</strong> (nieżywotność lub bezpłodność mieszańców, np. muła). Zestawiaj też <strong>narządy homologiczne</strong> (wspólne pochodzenie, ewolucja rozbieżna — <strong>dywergencja</strong>, np. kończyna ssaków: ręka i płetwa walenia) oraz <strong>analogiczne</strong> (niezależne pochodzenie o podobnej funkcji — <strong>konwergencja</strong>, np. skrzydło ptaka i owada).",
          "Rozmieszczenie i liczebność populacji w <strong>ekologii</strong> wyznaczają czynniki abiotyczne i biotyczne. Według <strong>prawa minimum Liebiga</strong> wzrost i rozwój organizmu ogranicza ten niezbędny zasób, którego jest najmniej w stosunku do zapotrzebowania, natomiast <strong>prawo tolerancji Shelforda</strong> definiuje zakres między minimum a maksimum ekologicznym z optimum życiowym (organizmy o wąskiej tolerancji to <strong>stenobionty</strong> — doskonałe bioindykatory, np. porosty na skali porostowej czy pstrąg; o szerokiej — <strong>eurybionty</strong>). Rozkład śmiertelności z wiekiem obrazują trzy <strong>krzywe przeżywania</strong>: <strong>typ I</strong> (niska śmiertelność młodocianych, wysoka w starości, np. człowiek, słoń — typowy dla <strong>strategów K</strong> o małej liczbie potomstwa, dużej opiece rodzicielskiej i populacji bliskiej pojemności środowiska $K$), <strong>typ II</strong> (stała śmiertelność niezależna od wieku, np. drobne ptaki, gryzonie) oraz <strong>typ III</strong> (masowa śmiertelność na wczesnych stadiach i przeżycie nielicznych dorosłych, np. ostrygi, dęby, owady — typowy dla <strong>strategów r</strong> o szybkim rozrodzie i wczesnym dojrzewaniu).",
          "W biocenozie każdy gatunek ma węższą <strong>niszę realizowaną</strong> niż teoretyczna <strong>nisza podstawowa</strong> wskutek konkurencji i presji drapieżników. Zgodnie z <strong>zasadą wykluczania Gausego</strong> dwa gatunki o identycznych niszach ekologicznych nie mogą trwale współistnieć w jednym siedlisku — słabszy zostaje wyparty albo następuje podział nisz. Cykliczne oscylacje liczebności w układzie <strong>drapieżnik–ofiara</strong> charakteryzuje przesunięcie w fazie: maksimum liczebności drapieżników pojawia się zawsze z opóźnieniem po szczycie liczebności ofiar. Przepływ energii jest otwarty i podlega <strong>regule 10 % Lindemana</strong> (ok. 90 % energii ulega rozproszeniu w oddychaniu jako ciepło i w niestrawionych resztkach, co ogranicza łańcuchy do 4–5 ogniw). Pamiętaj też różnicę między <strong>produkcją pierwotną brutto (GPP)</strong> a <strong>netto (NPP = GPP − R</strong>, czyli po odjęciu kosztów oddychania producentów — tylko NPP jest dostępna dla roślinożerców!) oraz fakt, że odwrócone piramidy liczebności lub biomasy mogą wystąpić w lesie (1 dąb żywiący tysiące owadów) czy oceanie (szybko rozmnażający się fitoplankton o mniejszej chwilowej biomasie niż zooplankton).",
          "Krążenie materii w ekosystemach jest zamknięte w <strong>obiegach biogeochemicznych</strong>. W <strong>obiegu węgla</strong> fotosynteza i rozpuszczanie w oceanach (bufor węglanowy) wiążą CO₂, a oddychanie wszystkich organizmów, rozkład destruentów i spalanie paliw kopalnych uwalniają CO₂ do atmosfery. W <strong>obiegu azotu</strong> bakterie brodawkowe (np. <em>Rhizobium</em>) i wolno żyjące asymilują N₂ do NH₃/NH₄⁺; <strong>amonifikacja</strong> rozkłada białka do NH₄⁺; <strong>nitryfikacja</strong> prowadzona przez tlenowe bakterie chemoautotroficzne utlenia NH₄⁺ → NO₂⁻ → NO₃⁻ (najlepiej przyswajalne przez rośliny); a <strong>denitryfikacja</strong> w glebach beztlenowych redukuje NO₃⁻ do gazowego N₂. Długoterminową przemianę biocenozy w stronę stabilnego <strong>klimaksu</strong> opisuje <strong>sukcesja pierwotna</strong> (na jałowym podłożu bez gleby i diaspor — nagie skały, wydmy; pionierskie porosty i mchy) oraz znacznie szybsza <strong>sukcesja wtórna</strong> (np. po pożarze lasu lub na porzuconym polu z zachowaną glebą i bankiem nasion). Z kolei spływ nawozów azotowych i fosforowych do jezior wywołuje <strong>eutrofizację</strong>: gwałtowny zakwit glonów i sinic ogranicza światło w głębi, a gdy ogromna biomasa obumiera i opada na dno, <strong>tlenowi destruenci bakteryjni</strong> rozkładający tę materię zużywają niemal cały rozpuszczony tlen, wywołując <strong>przyduchę</strong> i śnięcie ryb.",
        ],
        comparisonMatrix: {
          title:
            "Strategie życiowe (r vs K), krzywe przeżywania, sukcesja, ewolucja i przemiany azotu — kompendium CKE",
          headers: [
            "Kategoria / Zjawisko",
            "Wariant A",
            "Wariant B",
            "Kluczowy wniosek lub pułapka CKE",
          ],
          rows: [
            [
              "Strategie życiowe",
              "Strategia r: szybki wzrost, liczne drobne potomstwo, brak opieki (krzywa przeżywania typ III)",
              "Strategia K: późne dojrzewanie, nieliczne potomstwo, silna opieka (krzywa przeżywania typ I)",
              "Stratedzy r dominują na wczesnych etapach sukcesji; stratedzy K w dojrzałym klimaksie",
            ],
            [
              "Prawa ekologiczne",
              "Prawo minimum Liebiga: ogranicza pojedynczy czynnik w największym niedoborze",
              "Prawo tolerancji Shelforda: ogranicza zarówno niedobór, jak i nadmiar czynnika (stenobiont vs eurybiont)",
              "Stenobionty (np. porosty, pstrąg) służą jako gatunki wskaźnikowe (bioindykatory)",
            ],
            [
              "Sukcesja ekologiczna",
              "Sukcesja pierwotna: podłoże nagie, bez gleby i diaspor (skała wulkaniczna, wydma)",
              "Sukcesja wtórna: zniszczona biocenoza na zachowanej glebie z bankiem nasion (pożar, zrąb)",
              "Sukcesja wtórna zachodzi wielokrotnie szybciej dzięki gotowej glebie i próchnicy",
            ],
            [
              "Ewolucja narządów",
              "Dywergencja → narządy homologiczne (wspólny plan budowy i przodek, różne funkcje)",
              "Konwergencja → narządy analogiczne (różne pochodzenie, podobna funkcja w podobnym środowisku)",
              "Np. płetwa walenia i skrzydło nietoperza (homologia) vs płetwa rekina i delfina (analogia)",
            ],
            [
              "Obieg azotu",
              "Nitryfikacja (tlenowa, chemoautotroficzna): NH₄⁺ → NO₂⁻ → NO₃⁻",
              "Denitryfikacja (beztlenowa, heterotroficzna): NO₃⁻ → N₂↑",
              "Nitryfikacja wzbogaca glebę w przyswajalne azotany; denitryfikacja zubaża glebę przy podmoknięciu",
            ],
            [
              "Równowaga Hardy'ego-Weinberga",
              "Autosomalna: częstość homozygot recesywnych $q^2$, nosicieli $2pq$",
              "Sprzężona z X: częstość chorych mężczyzn = $q$, chorych kobiet = $q^2$, nosicielek = $2pq$",
              "Dla genu sprzężonego z X częstość cechy u mężczyzn podaje wprost wartość $q$ bez pierwiastkowania",
            ],
          ],
          caption:
            "Pamiętaj o równaniu produkcji pierwotnej netto: $\\text{NPP} = \\text{GPP} - R$ (konsumenci korzystają wyłącznie z energii wbudowanej w NPP).",
        },
        methodologyBox: {
          title:
            "Wyznaczanie zakresu tolerancji ekologicznej (prawa Shelforda) dla stenobionta i eurybionta w gradiencie zasolenia",
          scenario:
            "W sześciu identycznych akwariach o stałej temperaturze 18 °C i pełnym napowietrzeniu przygotowano wodę o różnym zasoleniu: 0 ‰, 5 ‰, 10 ‰, 15 ‰, 25 ‰ i 35 ‰. W każdej próbie umieszczono po 30 osobników dwóch gatunków skorupiaków: gatunku X (żyjącego w jeziorach słodkowodnych) i gatunku Y (występującego w ujściach rzek o zmiennym zasoleniu). Po 7 dniach określono przeżywalność oraz tempo przyrostu masy ciała obu gatunków.",
          researchProblem:
            "Porównanie zakresu tolerancji na zasolenie wody (przeżywalności i tempa wzrostu) u skorupiaków gatunku X i gatunku Y.",
          hypothesis:
            "Gatunek Y (ujściowy) jest eurybiontem o znacznie szerszym zakresie tolerancji na zasolenie niż słodkowodny stenobiont — gatunek X.",
          independentVariable:
            "Zasolenie wody w akwariach (0, 5, 10, 15, 25, 35 ‰) oraz przynależność gatunkowa skorupiaków (X vs Y).",
          dependentVariable:
            "Odsetek osobników przeżywających po 7 dniach oraz średni przyrost masy ciała (wyznaczające minimum, optimum i maksimum ekologiczne).",
          controlSetup:
            "Próba 0 ‰ dla słodkowodnego gatunku X oraz identyczne warunki temperatury (18 °C), natlenienia, fotoperiodu i dostępności pokarmu we wszystkich sześciu akwariach.",
          expectedConclusion:
            "Gatunek X przeżywa i rośnie wyłącznie w przedziale 0–5 ‰ (wąski zakres tolerancji — stenobiont halofobny), natomiast gatunek Y zachowuje wysoką przeżywalność od 0 do 25 ‰ z optimum przy 10–15 ‰ (szeroki zakres — eurybiont euryhalinowy).",
        },
        keyTakeaways: [
          "W prawie Hardy'ego-Weinberga dla cech autosomalnych liczysz kolejno: $q^2 \\to q = \\sqrt{q^2} \\to p = 1 - q \\to 2pq$; dla cech sprzężonych z chromosomem X częstość fenotypu recesywnego u mężczyzn daje wprost $q$!",
          "Dryf genetyczny (efekt wąskiego gardła i założyciela) zmienia częstości alleli losowo i zawsze redukuje różnorodność genetyczną oraz heterozygotyczność małej populacji.",
          "Zasada wykluczania Gausego dotyczy identycznych nisz; krzywa przeżywania typu I charakteryzuje strategów K (człowiek), a typu III — strategów r (owady, ryby pelagiczne, większość roślin jednorocznych).",
          "Przepływ energii przez ekosystem podlega regule 10 % (NPP = GPP − R), natomiast biomasa może tworzyć odwróconą piramidę w oceanie dzięki szybkiemu obrotowi fitoplanktonu.",
          "W eutrofizacji wód przyduchę wywołują tlenowi destruenci bakteryjni rozkładający opadającą masę obumarłych glonów z zakwitu, a nie dzienna fotosynteza glonów.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Jeśli w populacji częstość choroby autosomalnej recesywnej (q²) wynosi 1 %, to częstość nosicieli (heterozygot 2pq) wynosi również ok. 1 %.",
            correctAnswer:
              "Skoro $q^2 = 0{,}01$, to $q = 0{,}1$ oraz $p = 1 - 0{,}1 = 0{,}9$. Częstość heterozygotycznych nosicieli wynosi <strong>$2pq = 2 \\times 0{,}9 \\times 0{,}1 = 0{,}18$ (aż 18 % populacji)</strong>, a nie 1 %!",
            examinerReason:
              "Zapominanie o spierwiastkowaniu $q^2$ przed obliczeniem $q$ i $2pq$ to najczęstszy błąd rachunkowy w zadaniach z genetyki populacyjnej.",
          },
          {
            wrongAnswer:
              "Eutrofizacja zbiorników wodnych zabija ryby bezpośrednio przez to, że sinice i glony zużywają cały tlen już za dnia podczas zakwitu.",
            correctAnswer:
              "Za dnia glony i sinice wytwarzają tlen w fotosyntezie; śmiercionośny deficyt O₂ (<strong>przyducha</strong>) następuje wtedy, gdy ogromna biomasa obumarłych glonów opada na dno i ulega <strong>rozkładowi tlenowemu przez bakterie (destruentów)</strong> oraz podczas nocnego oddychania.",
            examinerReason:
              "Pominięcie kluczowego ogniwa mechanizmu w wyjaśnianiu przyduchy przy eutrofizacji (aktywność tlenowych destruentów na obumarłej biomasie).",
          },
          {
            wrongAnswer:
              "Skoro daltonizm (recesywny, sprzężony z X) dotyka 8 % mężczyzn w populacji, to wśród kobiet również choruje 8 %, ponieważ kobiety otrzymują ten sam allel.",
            correctAnswer:
              "U mężczyzn cecha sprzężona z X ujawnia się w hemizygocie, więc 8 % chorych mężczyzn daje <strong>$q = 0{,}08$</strong>. U kobiet do ujawnienia choroby potrzeba dwóch alleli recesywnych, czyli choruje jedynie <strong>$q^2 = 0{,}08^2 = 0{,}0064$ (0,64 %)</strong> kobiet.",
            examinerReason:
              "Stosowanie wzoru autosomalnego ($q^2$) do płci męskiej lub automatyczne zrównywanie odsetka chorych kobiet i mężczyzn przy dziedziczeniu sprzężonym z X.",
          },
          {
            wrongAnswer:
              "Skrzydło ptaka i skrzydło motyla to narządy homologiczne powstałe w wyniku ewolucji dywergentnej od wspólnego skrzydlatego przodka.",
            correctAnswer:
              "Skrzydło ptaka (zmodyfikowana kończyna przednia kręgowca) i skrzydło owada (fałd oskórka tułowia) mają zupełnie odrębne pochodzenie rozwojowe i budowę — są to <strong>narządy analogiczne</strong> powstałe w wyniku <strong>ewolucji zbieżnej (konwergencji)</strong>.",
            examinerReason:
              "Mylenie podobieństwa funkcji (analogia / konwergencja) ze wspólnym pochodzeniem anatomicznym (homologia / dywergencja).",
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
            id: "bio-m8-l4-tf-2",
            type: "tf",
            statement:
              "Bakterie denitryfikacyjne to tlenowe chemoautotrofy, które utleniają jony amonowe NH₄⁺ do azotanów(V) NO₃⁻ bezpośrednio przyswajalnych przez system korzeniowy roślin.",
            isTrue: false,
            explanation:
              "Fałsz — opis dotyczy bakterii nitryfikacyjnych. Bakterie denitryfikacyjne są heterotrofami beztlenowymi redukującymi NO₃⁻ z powrotem do gazowego N₂ ulatniającego się do atmosfery.",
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
              "Przy przejściu między kolejnymi poziomami troficznymi około <strong>90 % energii</strong> zostaje utracone na <strong>oddychanie komórkowe</strong> (ciepło) oraz wydalone w postaci niestrawionych resztek, a jedynie około <strong>10 %</strong> trafia do biomasy kolejnego poziomu. Po 4–5 poziomach pula dostępnej energii staje się zbyt mała, by utrzymać populację kolejnego rzędu drapieżników.",
            rubricChecklist: [
              "wskazano straty ~90 % energii na każdym poziomie troficznym (na oddychanie komórkowe / ciepło / niestrawioną materię)",
              "wskazano przekazywanie jedynie ~10 % energii na kolejny poziom",
              "powiązano wyczerpywanie energii z ograniczeniem liczebności biomasy na szczycie i długością łańcuchów pokarmowych",
            ],
          },
          {
            id: "bio-m8-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Oblicz i uzasadnij",
            pointsLabel: "0–2 pkt",
            prompt:
              "W dużej populacji w stanie równowagi Hardy'ego-Weinberga częstość daltonizmu (cechy recesywnej sprzężonej z chromosomem X) wśród mężczyzn wynosi 10 % (0,10). Oblicz spodziewany odsetek kobiet chorych na daltonizm oraz odsetek kobiet będących zdrowymi nosicielkami tego allelu, uzasadniając pierwszy krok obliczeń.",
            modelAnswer:
              "Mężczyźni posiadają tylko jeden chromosom X (<strong>hemizygoty</strong> XᵈY), więc częstość chorych mężczyzn równa się bezpośrednio częstości allelu recesywnego: <strong>$q = 0{,}10$</strong> (zatem $p = 1 - 0{,}10 = 0{,}90$). Kobiety mają dwa chromosomy X, dlatego częstość chorych kobiet (XᵈXᵈ) wynosi <strong>$q^2 = 0{,}10^2 = 0{,}01$ (1 %)</strong>, a częstość zdrowych nosicielek (XᴰXᵈ) wynosi <strong>$2pq = 2 \\times 0{,}90 \\times 0{,}10 = 0{,}18$ (18 %)</strong>.",
            rubricChecklist: [
              "uzasadniono przyjęcie q = 0,10 na podstawie hemizygotyczności mężczyzn (jeden chromosom X)",
              "obliczono prawidłowy odsetek chorych kobiet q² = 1 % (0,01)",
              "obliczono prawidłowy odsetek nosicielek 2pq = 18 % (0,18)",
            ],
          },
          {
            id: "bio-m8-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–1 pkt",
            prompt:
              "Porównaj organizmy o strategii życiowej r i strategii K pod względem liczby potomstwa, wieku osiągania dojrzałości płciowej oraz odpowiadającego im typu krzywej przeżywania.",
            modelAnswer:
              "<strong>Stratedzy r</strong> osiągają dojrzałość płciową szybko, wydają <strong>bardzo liczne potomstwo</strong> bez opieki rodzicielskiej i charakteryzuje ich <strong>krzywa przeżywania typu III</strong> (wysoka śmiertelność młodocianych), natomiast <strong>stratedzy K</strong> dojrzewają późno, wydają <strong>nieliczne potomstwo</strong> otaczane silną opieką i reprezentują <strong>krzywą przeżywania typu I</strong> (wysoka przeżywalność młodych).",
            rubricChecklist: [
              "porównano liczbę potomstwa i/lub opiekę rodzicielską (liczne bez opieki u r vs nieliczne z opieką u K)",
              "porównano tempo dojrzewania płciowego (szybkie u r vs późne u K)",
              "przypisano poprawne typy krzywych przeżywania (typ III dla strategii r vs typ I dla strategii K)",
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
