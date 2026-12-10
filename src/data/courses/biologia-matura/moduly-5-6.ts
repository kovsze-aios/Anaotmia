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
          "Bezkręgowce: plany budowy (parzydełkowce, płazińce, nicienie, pierścienice, mięczaki, stawonogi) oraz adaptacje pasożytów",
        estimatedMinutes: 19,
        examWeightLabel: "Pewniak CKE • 3–5 pkt z zoologii bezkręgowców",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-106-przystosowania-tasiemcow-do-pasozytnictwa-oraz-znaczenie-plazincow",
        relatedChapter: {
          label: "Przystosowania tasiemców i płazińców (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-106-przystosowania-tasiemcow-do-pasozytnictwa-oraz-znaczenie-plazincow",
        },
        summary:
          "Porównawczy plan budowy bezkręgowców (jamy ciała: acoelomata, pseudoceloma, celoma, miksocel; układy wydalnicze, krwionośne i oddechowe) oraz adaptacje pasożytów wewnętrznych i reguły żywicieli.",
        coreExplanation: [
          "Ewolucja bezkręgowców w zadaniach CKE opiera się na sekwencji pojawiania się listków zarodkowych i <strong>jam ciała</strong>. Dwulistkowe <strong>parzydełkowce</strong> mają wyłącznie ślepo zakończoną jamę chłonąco-trawiącą, rozproszony układ nerwowy (siateczkowy) i brak układów krążenia, wydalania czy oddechowego — wymiana gazowa i usuwanie amoniaku zachodzą dyfuzyjnie całą powierzchnią ciała. Trójlistkowe <strong>płazińce</strong> są <strong>bezcelomatyczne</strong> (przestrzeń między worem powłokowo-mięśniowym a narządami wypełnia tkanka parenchymatyczna), zachowują ślepo zakończone jelito (u wirków i przywr) lub tracą je wtórnie (tasiemce) oraz wykształcają pierwsze wyspecjalizowane narządy wydalnicze — <strong>protonefrydia</strong> z orzęsionymi komórkami płomykowymi usuwającymi nadmiar wody (osmoregulacja) i metabolity. Z kolei <strong>nicienie</strong> posiadają <strong>pseudocelomę</strong> (pierwotną jamę ciała wyścieloną od strony zewnętrznej mięśniami podłużnymi, a od wewnątrz ścianą jelita), której płyn pod ciśnieniem pełni funkcję <strong>szkieletu hydrostatycznego</strong> współpracującego ze sprężystym oskórkiem kolagenowym; mają też drożny układ pokarmowy z odbytem oraz pozbawione rzęsek kanały wydalnicze (typu H-kształtnego).",
          "Przełomem organizacyjnym u <strong>pierścienic</strong> jest wtórna jama ciała — <strong>celoma</strong> wysłana nabłonkiem pochodzenia mezodermalnego i podzielona przegrodami na segmenty (<strong>metamerię</strong>). Ruch dżdżownic i wieloszczetów umożliwia współdziałanie mięśni okrężnych i podłużnych wora powłokowo-mięśniowego na tle płynnej celomy, a wyspecjalizowany <strong>zamknięty układ krwionośny</strong> (z barwnikiem oddechowym, np. hemoglobiną rozpuszczoną w osoczu) przyspiesza transport substancji mimo grubych powłok. Wydalanie u pierścienic realizują parzyste, segmentalne <strong>metanefrydia</strong>, których orzęsiony lejek (nefrostom) zbiera płyn celomatyczny z poprzedniego segmentu i wyprowadza mocz w kolejnym segmencie. U <strong>mięczaków</strong> celoma ulega redukcji do jamy osierdziowej i przestrzeni wokół gonad, pojawia się tarka (radula) u ślimaków i głowonogów (brak u filtrujących małży) oraz podział na <strong>otwarty układ krwionośny</strong> (małże, ślimaki — hemolimfa wylewa się do zatok jamy ciała) i wysoce sprawny <strong>zamknięty układ krwionośny u głowonogów</strong> wspomagany dodatkowymi sercami skrzelowymi do aktywnego drapieżnictwa.",
          "<strong>Stawonogi</strong> zawdzięczają sukces ewolucyjny członowanym odnóżom, mięśniom poprzecznie prążkowanym oraz zewnętrznemu <strong>chitynowemu oskórkowi</strong> (chroni przed wysychaniem i drapieżnikami, ale ogranicza wzrost, wymuszając okresowe linienie sterowane hormonem <strong>ekdyzonem</strong>). Ich jama ciała to <strong>miksocel</strong> powstały ze zlania resztek celomy i pierwotnej jamy ciała, w którym krąży hemolimfa pompowana przez serce grzbietowe z ostiami (<strong>otwarty układ krwionośny</strong>). Trzy główne gromady stawonogów rozróżniasz bezbłędnie według schematu: <strong>skorupiaki</strong> (głowotułów i odwłok, 2 pary czułków, co najmniej 5 par odnóży, skrzela, gruczoły czułkowe/antennalne), <strong>pajęczaki</strong> (głowotułów i odwłok, brak czułków i skrzydeł, szczękoczułki, nogogłaszczki i 4 pary odnóży krocznych, płucotchawki lub tchawki, cewki Malpighiego i gruczoły biodrowe) oraz <strong>owady</strong> (głowa, tułów, odwłok; 1 para czułków, 3 pary odnóży krocznych, zwykle 2 pary skrzydeł). U owadów sieć rozgałęzionych <strong>tchawek</strong> doprowadza gazowy $\\ce{O2}$ bezpośrednio do komórek (niezależnie od powolnej hemolimfy!), a <strong>cewki Malpighiego</strong> wydalają do jelita nierozpuszczalne kryształy kwasu moczowego.",
          "Pasożyty wewnętrzne przewodu pokarmowego (tasiemce z płazińców oraz glista ludzka z nicieni) wykazują konwergencyjne przystosowania sprawdzane w zadaniach CKE: <strong>beztlenowy metabolizm</strong> (fermentacja mimo bliskości dobrze ukrwionej ściany jelita), silnie rozwinięty <strong>układ rozrodczy</strong> (obojnactwo z możliwością samozapłodnienia u tasiemców w oderwanych członach macicznych — proglotydach, gigantyczna produkcja jaj), <strong>narządy czepne</strong> (przyssawki, haczyki na główce tasiemca), odporny <strong>nabłonek syncycjalny (tegument) z mikrokosmkami, glikokaliksem i antyenzymami</strong> (inhibitorami proteaz) chroniący przed strawieniem i wchłaniający gotowe monomery całą powierzchnią ciała (całkowity brak przewodu pokarmowego u tasiemców). W cyklach rozwojowych zawsze kontroluj kryterium CKE: <strong>żywiciel ostateczny</strong> gości postać dorosłą rozmnażającą się płciowo (człowiek dla tasiemca uzbrojonego/nieuzbrojonego, ale pies/lis dla tasiemca bąblowca, u którego człowiek jest przypadkowym żywicielem pośrednim z torbielami w wątrobie lub płucach; komar widliszek dla zarodźca malarii). Nicienie takie jak glista ludzka czy owsik mają cykl prosty (zakażenie przez połknięcie jaj inwazyjnych), natomiast u <strong>włośnia krętego</strong> ten sam ssak pełni kolejno rolę żywiciela ostatecznego (dorosłe w jelicie) i pośredniego (larwy otorbione w mięśniach poprzecznie prążkowanych).",
        ],
        comparisonMatrix: {
          title: "Porównanie planów budowy głównych typów i gromad bezkręgowców",
          headers: [
            "Takson",
            "Jama ciała",
            "Układ pokarmowy",
            "Układ krwionośny",
            "Narząd wydalniczy",
            "Wymiana gazowa",
          ],
          rows: [
            [
              "Parzydełkowce",
              "Brak (dwulistkowe, mezoglea)",
              "Ślepo zakończona jama chłonąco-trawiąca",
              "Brak",
              "Brak (dyfuzja NH₃ całą powierzchnią)",
              "Całą powierzchnią ciała",
            ],
            [
              "Płazińce (wirki / tasiemce)",
              "Brak — acoelomata (parenchyma)",
              "Ślepe jelito (wirki, przywry) lub całkowity brak (tasiemce)",
              "Brak",
              "Protonefrydia z komórkami płomykowymi",
              "Całą powierzchnią ciała (pasożyty: fermentacja)",
            ],
            [
              "Nicienie",
              "Pseudoceloma (szkielet hydrostatyczny)",
              "Drożny (otwór gębowy i odbyt)",
              "Brak",
              "Kanały wydalnicze typu H (bez rzęsek)",
              "Całą powierzchnią ciała (pasożyty: beztlenowo)",
            ],
            [
              "Pierścienice",
              "Celoma (wtórna, metameryczna)",
              "Drożny z wyspecjalizowanymi odcinkami",
              "Zamknięty (barwnik oddechowy w osoczu)",
              "Metanefrydia (orzęsiony lejek w celomie)",
              "Całą wilgotną powierzchnią ciała lub skrzela",
            ],
            [
              "Mięczaki (małże / głowonogi)",
              "Zredukowana celoma (osierdzie, gonady)",
              "Drożny; tarka (radula) poza małżami",
              "Otwarty (ślimaki, małże) / Zamknięty (głowonogi)",
              "Metanefrydia (nerki uchodzące do jamy płaszczowej)",
              "Skrzela (płuco u ślimaków płucodysznych)",
            ],
            [
              "Stawonogi: Owady / Pajęczaki / Skorupiaki",
              "Miksocel (zatarcie celomy)",
              "Drożny z gruczołami trawiennymi",
              "Otwarty (serce grzbietowe z ostiami, hemolimfa)",
              "Cewki Malpighiego (owady, pajęczaki) / gruczoły czułkowe (skorupiaki)",
              "Tchawki (owady) / płucotchawki (pajęczaki) / skrzela (skorupiaki)",
            ],
          ],
          caption:
            "Zestawienie kluczowych kryteriów kladystycznych i fizjologicznych bezkręgowców sprawdzanych w arkuszach CKE.",
        },
        methodologyBox: {
          title:
            "Wpływ zasolenia środowiska na osmoregulacyjną aktywność protonefrydiów u wirka słodkowodnego",
          scenario:
            "W dwóch równolicznych grupach wirków słodkowodnych (Planaria) badano częstość uderzeń pęczków rzęsek w komórkach płomykowych protonefrydiów pod mikroskopem po przeniesieniu zwierząt na 30 minut z wody akwariowej (próba kontrolna) do roztworu o wyższym ciśnieniu osmotycznym (izotonicznego wobec płynów ciała wirka).",
          researchProblem:
            "Czy wzrost stężenia soli (ciśnienia osmotycznego) w środowisku zewnętrznym wpływa na aktywność komórek płomykowych protonefrydiów u wirka słodkowodnego?",
          hypothesis:
            "Wzrost ciśnienia osmotycznego wody w otoczeniu zmniejsza częstotliwość ruchów rzęsek (płomyków) w protonefrydiach wirka słodkowodnego.",
          independentVariable:
            "Stężenie soli / ciśnienie osmotyczne roztworu wodnego, w którym umieszczono wirki.",
          dependentVariable:
            "Częstotliwość bicia pęczków rzęsek komórek płomykowych (lub objętość wody usuwanej przez protonefrydia w jednostce czasu).",
          controlSetup:
            "Grupa wirków tego samego gatunku i o podobnej masie ciała pozostawiona w wodzie słodkiej ze środowiska naturalnego (akwarium) w identycznej temperaturze i natlenieniu.",
          expectedConclusion:
            "Zmniejszenie różnicy stężeń między środowiskiem a płynami ciała ogranicza osmotyczny napływ wody do organizmu wirka, dlatego protonefrydia (pełniące głównie funkcję osmoregulacyjną) pracują znacznie wolniej.",
        },
        keyTakeaways: [
          "Tasiemiec bąblowcowy: pies/lis = żywiciel ostateczny; człowiek i roślinożercy = żywiciel pośredni (torbiele w wątrobie i płucach).",
          "Układ krwionośny jest zamknięty u pierścienic i głowonogów, natomiast otwarty u stawonogów oraz pozostałych mięczaków (ślimaków i małży).",
          "U owadów transport tlenu zachodzi siecią tchawek bezpośrednio do komórek z pominięciem hemolimfy, co pozwala na intensywny metabolizm w locie.",
          "Protonefrydia płazińców (komórki płomykowe) nie mają otwarcia do jamy ciała (acoelomata) i służą przede wszystkim osmoregulacji, a metanefrydia pierścienic zbierają płyn bezpośrednio z celomy.",
          "Nicienie są pseudocelomatyczne i mają wyłącznie mięśnie podłużne poruszające ciałem na zasadzie wygięć względem szkieletu hydrostatycznego pod napiętym oskórkiem.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Tasiemce wchłaniają strawiony pokarm ze światła jelita człowieka za pomocą zredukowanego jelita zakończonego ślepo.",
            correctAnswer:
              "<strong>Tasiemce są całkowicie pozbawione przewodu pokarmowego</strong> (nie mają ani otworu gębowego, ani jelita) — gotowe monomery pokarmowe pobierają całą powierzchnią ciała przez <strong>syncycjalny tegument z mikrokosmkami</strong>.",
            examinerReason:
              "Ślepo zakończony układ pokarmowy posiadają wirki i przywry (w tym motylica wątrobowa), natomiast tasiemce wtórnie zatraciły układ pokarmowy w całości.",
          },
          {
            wrongAnswer:
              "Zarażenie glistą ludzką wymaga zjedzenia niedogotowanego mięsa świni zawierającego wągry larwalne.",
            correctAnswer:
              "Człowiek zaraża się <strong>glistą ludzką</strong> (<em>Ascaris lumbricoides</em>), połykając <strong>inwazyjne jaja z rozwiniętą larwą</strong> zanieczyszczające niemyte warzywa, owoce lub wodę; jedzenie surowego mięsa z wągrami/larwami prowadzi do tasiemczycy lub włośnicy.",
            examinerReason:
              "Pomylenie drogi zakażenia nicieniem o cyklu prostym (jaja inwazyjne w glebie/wodzie) z pasożytami mięśniowymi i tkankowymi.",
          },
          {
            wrongAnswer:
              "Wszystkie mięczaki mają otwarty układ krwionośny, ponieważ brak u nich pełnej wtórnej jamy ciała (celomy).",
            correctAnswer:
              "Ślimaki i małże mają otwarty układ krwionośny, ale <strong>głowonogi wykształciły zamknięty układ krwionośny</strong> z sercem głównym i dodatkowymi sercami skrzelowymi, zapewniający wysokie ciśnienie krwi niezbędne do aktywnego pływania i drapieżnictwa.",
            examinerReason:
              "Generalizowanie cech ślimaków i małży na cały typ mięczaków — częsta pułapka w zadaniach Prawda/Fałsz.",
          },
          {
            wrongAnswer:
              "U owadów hemolimfa barwiona hemoglobiną przenosi tlen z tchawek do mięśni skrzydeł.",
            correctAnswer:
              "<strong>Tchawki owadów docierają bezpośrednio do samych komórek mięśniowych</strong> (tracheole), dostarczając gazowy $\\ce{O2}$ bez udziału hemolimfy, która zwykle jest bezbarwna i transportuje głównie składniki odżywcze, hormony oraz metabolity do cewek Malpighiego.",
            examinerReason:
              "Przypisanie hemolimfie owadów funkcji oddechowej — w przeciwieństwie do kręgowców czy skorupiaków z barwnikami oddechowymi.",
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
              "Prawda — rozgałęzione rurki tchawek (tracheole) kończą się bezpośrednio przy mitochondriach komórek mięśniowych, zapewniając szybkie dostarczanie O₂ w locie mimo otwartego układu krążenia.",
          },
          {
            id: "bio-m5-l1-tf-2",
            type: "tf",
            statement:
              "W cyklu rozwojowym włośnia krętego (Trichinella spiralis) człowiek może być wyłącznie żywicielem ostatecznym i nie dochodzi u niego do osiedlania się larw w mięśniach.",
            isTrue: false,
            explanation:
              "Fałsz — u włośnia krętego ten sam ssak (np. świnia, dzik lub człowiek po zjedzeniu zakażonego mięsa) jest najpierw żywicielem ostatecznym (dorosłe rozmnażają się płciowo w jelicie), a następnie żywicielem pośrednim (larwy migrują i otorbiają się w mięśniach poprzecznie prążkowanych).",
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
              "W świetle jelita cienkiego panują warunki ubogie w tlen, dlatego tasiemiec pozyskuje energię na drodze <strong>oddychania beztlenowego (fermentacji)</strong>. Jednocześnie obecność <strong>mikrokosmków na powierzchni tegumentu</strong> zwiększa powierzchnię wchłaniania gotowych substancji odżywczych, a gruby <strong>glikokaliks i wydzielane antyenzymy</strong> chronią go przed strawieniem przez proteazy gospodarza.",
            rubricChecklist: [
              "powiązano deficyt tlenu w jelicie z oddychaniem beztlenowym / fermentacją tasiemca",
              "powiązano obecność strawionych monomerów w jelicie z chłonięciem całą powierzchnią ciała (tegument z mikrokosmkami)",
              "wskazano ochronę przed enzymami trawiennymi gospodarza (glikokaliks / inhibitory proteaz)",
            ],
          },
          {
            id: "bio-m5-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–1 pkt",
            prompt:
              "Porównaj jamę ciała oraz układ krwionośny glisty ludzkiej (nicienia) i dżdżownicy ziemnej (pierścienicy).",
            modelAnswer:
              "Glista ludzka ma <strong>pierwotną jamę ciała (pseudocelomę)</strong> i jest pozbawiona układu krwionośnego, natomiast dżdżownica ziemna posiada <strong>wtórną jamę ciała (celomę)</strong> podzieloną metamerycznie oraz <strong>zamknięty układ krwionośny</strong>.",
            rubricChecklist: [
              "wskazano pseudocelomę u nicienia i celomę u pierścienicy",
              "wskazano brak układu krwionośnego u nicienia oraz zamknięty układ krwionośny u pierścienicy",
              "zastosowano poprawne zestawienie porównawcze obu organizmów według tych samych kryteriów",
            ],
          },
          {
            id: "bio-m5-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Uzasadnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "W odniesieniu do cyklu rozwojowego tasiemca bąblowcowego (Echinococcus granulosus) określ rolę człowieka w tym cyklu oraz uzasadnij swoją odpowiedź.",
            modelAnswer:
              "Człowiek pełni w cyklu tasiemca bąblowcowego rolę <strong>żywiciela pośredniego</strong>, ponieważ w jego narządach (najczęściej wątrobie lub płucach) rozwijają się wyłącznie <strong>larwy (pęcherze bąblowcowe)</strong>, natomiast postać dorosła rozmnażająca się płciowo bytuje w jelicie psa, lisa lub wilka (żywiciel ostateczny).",
            rubricChecklist: [
              "określono człowieka jako żywiciela pośredniego",
              "wskazano rozwój postaci larwalnych (torbieli/pęcherzy bąblowcowych) w organizmie człowieka",
              "odwołano się do kryterium rozmnażania płciowego postaci dorosłej u drapieżnika (żywiciela ostatecznego)",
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
        estimatedMinutes: 19,
        examWeightLabel: "Pewniak CKE • 2–4 pkt z anatomii porównawczej kręgowców",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-162-porownanie-ukladow-narzadow-kregowcow",
        relatedChapter: {
          label: "Porównanie układów narządów kręgowców (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-162-porownanie-ukladow-narzadow-kregowcow",
        },
        summary:
          "Cztery synapomorfie strunowców, przejście z jednego obiegu krwi u ryb do dwóch obiegów z niecałkowitym lub całkowitym rozdziałem krwi u czworonogów oraz konwergencja serca ptaków i ssaków.",
        coreExplanation: [
          "Wszystkie <strong>strunowce</strong> (bezczaszkowce — np. lancetnik, osłonice — np. żachwy oraz kręgowce) na przynajmniej wczesnym etapie rozwoju zarodkowego posiadają cztery podstawowe cechy osiowe (synapomorfie): <strong>strunę grzbietową</strong> (elastyczny pręt wspierający, u większości kręgowców zastępowany przez kostny lub chrzęstny kręgosłup), <strong>cewkę nerwową</strong> położoną grzbietowo nad struną, <strong>szczeliny skrzelowe w gardzieli</strong> (u czworonogów przekształcane w łuki gardłowe, ucho środkowe i gruczoły) oraz <strong>ogon zaodbytowy</strong> (a także brzuszne położenie serca i zamknięty układ krwionośny u lancetnika i kręgowców).",
          "Przemiana środowiska z wodnego na lądowe wymusiła przebudowę układu krążenia. <strong>Ryby</strong> (promieniopłetwe i chrzęstnoszkieletowe) mają <strong>jeden obieg krwi</strong> i serce dwudziałowe (zatoka żylna → 1 przedsionek → 1 komora → opuszka lub stożek tętniczy). Przez serce ryby płynie <strong>wyłącznie krew odtlenowana</strong> (żylna), kierowana od razu do gęstych naczyń włosowatych skrzeli. Przejście krwi przez sieć kapilar skrzelowych powoduje gwałtowny <strong>spadek ciśnienia hydrostatycznego</strong>, dlatego do aorty grzbietowej i tkanek krew dopływa już pod niskim ciśnieniem i stosunkowo wolno, co ogranicza tempo metabolizmu.",
          "Wyjście na ląd i pojawienie się płuc u <strong>płazów</strong> doprowadziło do powstania <strong>dwóch obiegów krwi</strong> (małego — płucno-skórnego i dużego — obwodowego) oraz serca trójdziałowego (<strong>2 przedsionki + 1 wspólna komora</strong> z beleczkowaniem ścian oraz <strong>zastawką spiralną</strong> w stożku tętniczym). Do prawego przedsionka wpływa krew odtlenowana z ciała (i częściowo natlenowana ze skóry!), a do lewego — krew utlenowana z płuc; choć komora jest wspólna, beleczki mięśniowe i zastawka spiralna ograniczają całkowite mieszanie krwi, kierując krew najbogatszą w $\\ce{O2}$ w stronę głowy (mózgu). U większości <strong>gadów</strong> (łuskonośnych, żółwi) w komorze wyrasta <strong>niepełna przegroda</strong>, która jeszcze skuteczniej oddziela oba strumienie krwi w czasie skurczu. Wyjątkiem wśród gadów są <strong>krokodyle</strong>, u których przegroda międzykomorowa jest już <strong>całkowicie zamknięta</strong> (a między prawym i lewym łukiem aorty znajduje się otwór Panizzy pozwalający ominąć krążenie płucne podczas długiego nurkowania).",
          "U stałocieplnych <strong>ptaków</strong> i <strong>ssaków</strong> serce jest <strong>czterodziałowe</strong> (2 przedsionki + 2 całkowicie oddzielone komory), co gwarantuje pełny rozdział krwi utlenowanej (lewa połowa serca) i odtlenowanej (prawa połowa) oraz pozwala utrzymywać <strong>niskie ciśnienie w obiegu płucnym</strong> (ochrona delikatnych kapilar pęcherzyków przed przesiękiem) przy jednoczesnym <strong>wysokim ciśnieniu w obiegu dużym</strong>, dostarczającym szybko $\\ce{O2}$ do intensywnego oddychania komórkowego podtrzymującego stałą temperaturę ciała. Jest to klasyczny przykład <strong>konwergencji ewolucyjnej</strong>: ptaki wywodzą się z zauropsydów (dinozaurów teropodów), zachowały <strong>prawy łuk aorty</strong> oraz <strong>jądrzaste erytrocyty</strong>, natomiast ssaki pochodzą od synapsydów, zachowały <strong>lewy łuk aorty</strong> i jako jedyne kręgowce mają dojrzałe erytrocyty <strong>bezjądrzaste</strong> (dwuwklęsłe krążki maksymalizujące pojemność hemoglobinową i elastyczność w kapilarach).",
        ],
        comparisonMatrix: {
          title: "Ewolucja układu krążenia oraz krwi w gromadach kręgowców",
          headers: [
            "Gromada / grupa",
            "Liczba obiegów",
            "Budowa serca i przegród",
            "Krew w sercu i łuk aorty",
            "Erytrocyty i metabolizm cieplny",
          ],
          rows: [
            [
              "Ryby (promieniopłetwe, chrzęstnoszkieletowe)",
              "1 obieg (pojedynczy)",
              "Dwudziałowe (1 przedsionek + 1 komora, zatoka żylna)",
              "Wyłącznie odtlenowana (żylna); spadek ciśnienia w skrzelach",
              "Jądrzaste; zmiennocieplne (ektotermiczne)",
            ],
            [
              "Płazy",
              "2 obiegi (płucno-skórny i duży)",
              "Trójdziałowe (2 przedsionki + 1 komora ze zastawką spiralną)",
              "Częściowe mieszanie krwi w komorze; oba łuki aorty",
              "Jądrzaste (duże); zmiennocieplne (ektotermiczne)",
            ],
            [
              "Gady (łuskonośne, żółwie)",
              "2 obiegi (płucny i duży)",
              "Trójdziałowe z niepełną przegrodą w komorze",
              "Ograniczone mieszanie krwi; zachowane oba łuki aorty",
              "Jądrzaste; zmiennocieplne (ektotermiczne)",
            ],
            [
              "Gady (krokodyle)",
              "2 obiegi (płucny i duży)",
              "Czterodziałowe (pełna przegroda międzykomorowa)",
              "Całkowity rozdział w sercu; oba łuki + otwór Panizzy",
              "Jądrzaste; zmiennocieplne (ektotermiczne)",
            ],
            [
              "Ptaki",
              "2 obiegi (płucny i duży)",
              "Czterodziałowe (2 przedsionki + 2 komory, pełna przegroda)",
              "Całkowity rozdział; zachowany prawy łuk aorty",
              "Jądrzaste (owalne); stałocieplne (endotermiczne)",
            ],
            [
              "Ssaki",
              "2 obiegi (płucny i duży)",
              "Czterodziałowe (2 przedsionki + 2 komory, pełna przegroda)",
              "Całkowity rozdział; zachowany lewy łuk aorty",
              "Bezjądrzaste dwuwklęsłe; stałocieplne (endotermiczne)",
            ],
          ],
          caption:
            "Zestawienie wyjaśniające niezależne (konwergencyjne) powstanie serca czterodziałowego w liniach zauropsydów i synapsydów.",
        },
        methodologyBox: {
          title:
            "Pomiar częstości skurczów serca żaby (ektoterm) i myszy (endoterm) w zmiennej temperaturze otoczenia",
          scenario:
            "W pracowni fizjologicznej monitorowano tętno (liczbę skurczów serca na minutę) u dorosłej żaby wodnej oraz u myszy domowej w dwóch komorach termostatycznych o temperaturze 10 °C (próba badawcza chłodzona) i 22 °C (próba kontrolna w temperaturze pokojowej) przy stałym dostępie powietrza.",
          researchProblem:
            "W jaki sposób obniżenie temperatury otoczenia wpływa na częstość skurczów serca u kręgowca zmiennocieplnego (żaby) i stałocieplnego (myszy)?",
          hypothesis:
            "Obniżenie temperatury otoczenia zmniejsza częstość skurczów serca u zmiennocieplnej żaby, natomiast u stałocieplnej myszy zwiększa tętno ze względu na wzmożone zapotrzebowanie na tlen do termogenezy.",
          independentVariable:
            "Temperatura otoczenia w komorze termostatycznej (10 °C vs 22 °C) oraz przynależność gatunkowa (ektoterm vs endoterm).",
          dependentVariable:
            "Częstość skurczów serca (liczba uderzeń na minutę).",
          controlSetup:
            "Osobniki tego samego gatunku przebywające w temperaturze pokojowej 22 °C przy identycznej wilgotności, oświetleniu i braku bodźców stresowych.",
          expectedConclusion:
            "Spadek temperatury otoczenia spowalnia metabolizm i pracę rozrusznika serca żaby (zmiennocieplność), podczas gdy mysz przyspiesza akcję serca i krążenie krwi, aby dostarczyć więcej tlenu na potrzeby utrzymania stałej temperatury ciała.",
        },
        keyTakeaways: [
          "W sercu ryb płynie wyłącznie krew odtlenowana (żylna), kierowana prosto na naczynia włosowate skrzeli, gdzie dochodzi do dużego spadku ciśnienia krwi.",
          "Całkowity rozdział obu krążeniów i pełna przegroda międzykomorowa (ptaki, ssaki, krokodyle) umożliwiają wysokie ciśnienie w obiegu dużym bez uszkodzenia kapilar płucnych.",
          "Czterodziałowe serce ptaków (prawy łuk aorty, erytrocyty jądrzaste) i ssaków (lewy łuk aorty, erytrocyty bezjądrzaste) wyewoluowało niezależnie jako konwergencja.",
          "W kladystyce tradycyjne „gady” bez ptaków są grupą parafiletyczną, bo krokodyle są bliżej spokrewnione z ptakami niż z jaszczurkami czy żółwiami.",
          "Zastawka spiralna w stożku tętniczym płazów kieruje krew lepiej utlenowaną z lewego przedsionka do łuków systemowych i mózgu, ograniczając mieszanie w pojedynczej komorze.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Serce dorosłych ssaków i ptaków wywodzi się z tego samego wspólnego przodka wyposażonego już w lewy łuk aorty i bezjądrzaste erytrocyty.",
            correctAnswer:
              "Czterodziałowe serce ptaków i ssaków powstało niezależnie w dwóch liniach owodniowców (<strong>konwergencja funkcjonalna</strong>): ptaki zachowały <strong>prawy łuk aorty i jądrzaste erytrocyty</strong>, a ssaki — <strong>lewy łuk aorty i bezjądrzaste erytrocyty</strong>.",
            examinerReason:
              "Przodkami ssaków były synapsydy, a przodkami ptaków — zauropsydy (dinozaury teropody); klucz CKE sprawdza pochodzenie konwergencyjne i asymetrię łuku aorty.",
          },
          {
            wrongAnswer:
              "Zatoka żylna i serce ryb pompują utlenowaną krew prosto ze skrzeli do mięśni tułowia i ogona.",
            correctAnswer:
              "Przez serce ryb przepływa <strong>wyłącznie krew odtlenowana z ciała</strong>, którą komora tłoczy najpierw do naczyń skrzelowych w celu natlenienia, a dopiero stamtąd krew utlenowana płynie aortą grzbietową do narządów.",
            examinerReason:
              "Odwrócenie kolejności pojedynczego obiegu krwi u ryb.",
          },
          {
            wrongAnswer:
              "Wszystkie gady mają serce trójdziałowe z niepełną przegrodą w komorze, więc u każdego gada dochodzi do mieszania krwi w komorze.",
            correctAnswer:
              "Niepełna przegroda międzykomorowa występuje u jaszczurek, węży i żółwi, natomiast <strong>u krokodyli przegroda międzykomorowa jest pełna</strong> (serce czterodziałowe), a niewielkie mieszanie krwi może zachodzić dopiero poza sercem przez otwór Panizzy podczas nurkowania.",
            examinerReason:
              "Pominięcie wyjątkowej budowy serca krokodyli (arhozaurów) w porównaniu z pozostałymi gadami.",
          },
          {
            wrongAnswer:
              "Krwinki czerwone ptaków, podobnie jak krwinki ssaków, w trakcie dojrzewania tracą jądro komórkowe, aby pomieścić więcej hemoglobiny na potrzeby lotu.",
            correctAnswer:
              "<strong>Bezjądrzaste erytrocyty występują wyłącznie u ssaków</strong> (poza bardzo nielicznymi płazami ogoniastymi w minimalnym odsetku); ptaki, gady, płazy i ryby mają dojrzałe erytrocyty <strong>jądrzaste</strong>.",
            examinerReason:
              "Fałszywa ekstrapolacja przystosowań ssaków do wysokiego metabolizmu na ptaki.",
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
              "Prawda — krokodyle i wymarłe dinozaury mają młodszego wspólnego przodka z ptakami niż z jaszczurkami czy żółwiami, więc klad zauropsydów obejmuje też ptaki.",
          },
          {
            id: "bio-m5-l2-tf-2",
            type: "tf",
            statement:
              "Wszystkie strunowce zachowują drożne szczeliny skrzelowe w gardzieli oraz nieprzekształconą strunę grzbietową jako jedyny szkielet osiowy przez całe życie dorosłe.",
            isTrue: false,
            explanation:
              "Fałsz — cztery cechy strunowców muszą wystąpić co najmniej w okresie zarodkowym; u większości dorosłych kręgowców struna grzbietowa zostaje wyparta przez kręgosłup, a szczeliny skrzelowe u czworonogów zanikają lub przekształcają się m.in. w trąbkę słuchową.",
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
              "Ryby promieniopłetwe mają pojedynczy obieg z dwudziałowym sercem (zatoka żylna, przedsionek, komora, opuszka tętnicza), pompującym odtlenowaną krew na skrzela (u dwudysznych rozwija się częściowa przegroda przez dodatkowy obieg płucny).",
          },
          {
            id: "bio-m5-l2-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij, dlaczego całkowite rozdzielenie krążenia małego (płucnego) i dużego (obwodowego) w czterodziałowym sercu ssaków i ptaków było warunkiem utrzymania stałocieplności.",
            modelAnswer:
              "<strong>Pełna przegroda między komorami</strong> zapobiega mieszaniu się krwi utlenowanej z krwią odtlenowaną oraz pozwala wytworzyć <strong>wysokie ciśnienie krwi w obiegu dużym</strong> przy niskim ciśnieniu chroniącym delikatne naczynia włosowate płuc. Zapewnia to maksymalne nasycenie tkanek tlenem, niezbędne do bardzo intensywnego <strong>oddychania komórkowego tlenowego</strong> produkującego ciepło metaboliczne.",
            rubricChecklist: [
              "wskazano brak mieszania się krwi utlenowanej z odtlenowaną dzięki pełnej przegrodzie",
              "wskazano utrzymanie wyższego ciśnienia w obiegu dużym / sprawniejsze zaopatrzenie tkanek w tlen",
              "powiązano wysoki dopływ O₂ z intensywnym metabolizmem tlenowym dostarczającym energii cieplnej",
            ],
          },
          {
            id: "bio-m5-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–1 pkt",
            prompt:
              "Porównaj układ krążenia ryb i ssaków pod względem liczby obiegów krwi oraz rodzaju krwi przepływającej przez komory serca.",
            modelAnswer:
              "Ryby mają <strong>jeden obieg krwi</strong> i przez jedyną komorę ich serca przepływa <strong>wyłącznie krew odtlenowana</strong> kierowana do skrzeli, natomiast ssaki mają <strong>dwa obiegi krwi</strong> (mały i duży), w których prawa komora pompuje <strong>krew odtlenowaną</strong> do płuc, a lewa komora — <strong>krew utlenowaną</strong> do całego ciała.",
            rubricChecklist: [
              "porównano liczbę obiegów (1 u ryb vs 2 u ssaków)",
              "określono rodzaj krwi w komorze ryby (tylko odtlenowana)",
              "określono rodzaj krwi w prawej i lewej komorze ssaka (odtlenowana vs utlenowana)",
            ],
          },
          {
            id: "bio-m5-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wykaż, że brak jądra komórkowego w dojrzałych erytrocytach ssaków stanowi przystosowanie zwiększające wydajność transportu tlenu.",
            modelAnswer:
              "Usunięcie jądra komórkowego (oraz mitochondriów) zwiększa wewnętrzną objętość erytrocytu dostępną dla cząsteczek <strong>hemoglobiny</strong> oraz nadaje krwince <strong>dwuwklęsły kształt</strong> zwiększający stosunek powierzchni do objętości i elastyczność, co ułatwia dyfuzję $\\ce{O2}$ i przeciśnięcie się przez najwęższe naczynia włosowate.",
            rubricChecklist: [
              "wskazano większą przestrzeń / ilość hemoglobiny wewnątrz erytrocytu",
              "powiązano brak jądra z dwuwklęsłym kształtem skracającym drogę dyfuzji O₂ (lub większą elastycznością w kapilarach)",
              "odniesiono cechę bezpośrednio do sprawniejszego transportu tlenu",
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
          "Wymiana gazowa, osmoregulacja i wydalanie (amoniak, mocznik, kwas moczowy) oraz termoregulacja kręgowców",
        estimatedMinutes: 20,
        examWeightLabel: "Pewniak CKE • 3–5 pkt z fizjologii porównawczej",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-163-uklad-wydalniczy-i-rozmnazanie-kregowcow",
        relatedChapter: {
          label: "Układ wydalniczy i rozmnażanie kręgowców (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-163-uklad-wydalniczy-i-rozmnazanie-kregowcow",
        },
        summary:
          "Mechanizm przeciwprądowy w skrzelach ryb, pompa gardzielowa płazów, podwójne oddychanie ptaków w parabronchiach, kompromis energetyczno-wodny wydalania azotu, osmoregulacja oraz reguły Bergmanna i Allena.",
        coreExplanation: [
          "Ewolucja <strong>narządów oddechowych kręgowców</strong> maksymalizuje powierzchnię dyfuzji i gradient ciśnień parcjalnych. W skrzelach ryb kostnoszkieletowych krew w kapilarach blaszek skrzelowych płynie w kierunku przeciwnym do przepływu wody (<strong>wymiana przeciwprądowa</strong>). Dzięki temu na całej długości styku ciśnienie parcjalne tlenu ($p\\ce{O2}$) w wodzie jest zawsze wyższe niż w sąsiedniej krwi, co pozwala odzyskać ponad <strong>80% tlenu</strong> z wody (w przepływie równoległym gradient zanikłby w połowie blaszki przy maks. 50% wysycenia). U <strong>płazów</strong> proste, cienkościenne płuca workowate mają niewielką powierzchnię i są wentylowane dodatnim ciśnieniem poprzez ruchy dna jamy gębowej (<strong>pompa gardzielowa</strong>), dlatego kluczową część wymiany gazowej przejmuje wilgotna, naga i gęsto unaczyniona <strong>skóra</strong> (szczególnie zimą pod wodą). Z kolei <strong>ptaki</strong> rozwinęły sztywne płuca rurkowate (<strong>parabronchia</strong>) połączone z nieunaczynionymi <strong>workami powietrznymi</strong> (przednimi i tylnymi), realizujące <strong>podwójne oddychanie</strong>: świeże, natlenowane powietrze płynie przez płuca jednokierunkowo zarówno podczas wdechu (część wprost przez płuca, część do worków tylnych), jak i podczas wydechu (z worków tylnych przez płuca na zewnątrz), bez mieszania ze zużytym powietrzem zalegającym.",
          "Wybór głównego <strong>produktu przemiany azotowej</strong> odzwierciedla kompromis między toksycznością, zapotrzebowaniem na wodę oraz nakładem energetycznym ATP: <strong>amoniak</strong> ($\\ce{NH3}$) — wydalany przez ryby słodkowodne i kijanki płazów — nie wymaga kosztownej syntezy ATP, lecz jest skrajnie toksyczny i silnie rozpuszczalny, dlatego wymaga stałego rozcieńczania dużymi ilościami wody (głównie przez skrzela). <strong>Mocznik</strong> (dorosłe płazy, ssaki, ryby chrzęstnoszkieletowe) powstaje w wątrobie w cyklu mocznikowym (ornitynowym) umiarkowanym kosztem ATP, jest znacznie mniej toksyczny i oszczędza wodę. <strong>Kwas moczowy</strong> (gady lądowe, ptaki, owady) pochłania najwięcej ATP na syntezę, ale ma minimalną toksyczność i niemal nie rozpuszcza się w wodzie, wytrącając się w postaci półstałych białych kryształów — umożliwia to ekstremalne oszczędzanie wody w środowiskach suchych oraz bezpieczny rozwój zarodków w zamkniętym <strong>jaju kleidoicznym</strong> (owodniowym) bez ryzyka zatrucia płynu owodniowego.",
          "W <strong>osmoregulacji ryb</strong> kierunek osmozy determinuje bilans wodno-jonowy. Ryba <strong>słodkowodna</strong> jest <strong>hipertoniczna</strong> względem otaczającej wody, więc woda stale napływa osmotycznie przez skrzela i nabłonek jamy gębowej — ryba <strong>nie pije wody</strong>, wydala bardzo obfity, silnie rozcieńczony mocz i aktywnie pobiera jony $\\text{Na}^+$ i $\\text{Cl}^-$ przez komórki solne skrzeli. Odwrotnie, ryba <strong>morska kostnoszkieletowa</strong> jest <strong>hipotoniczna</strong> względem oceanu i traci wodę przez osmozę — musi ciągle <strong>pić wodę morską</strong>, wydala niewielkie objętości moczu (izotonicznego wobec krwi) i aktywnie usuwa nadmiar soli ($\\text{Na}^+/\\text{Cl}^-$) przez wyspecjalizowane komórki skrzeli. Odmienną strategię przyjęły <strong>ryby chrzęstnoszkieletowe</strong> (np. rekiny): zatrzymują w płynach ustrojowych wysokie stężenia <strong>mocznika</strong> (oraz tlenku trimetyloaminy TMAO chroniącego białka przed denaturacją), dzięki czemu ich krew jest lekko hiperosmotyczna względem morza — woda nie ucieka osmotycznie, a nadmiar soli usuwa gruczoł rektalny.",
          "Kręgowce dzielą się też pod względem źródła ciepła na <strong>zmiennocieplne (ektotermiczne)</strong> — ryby, płazy, gady — których temperatura ciała i aktywność enzymatyczna zależą od temperatury otoczenia (niski koszt energetyczny przeżycia, łatwość zapadania w odrętwienie zimowe przy spadku metabolizmu), oraz <strong>stałocieplne (endotermiczne)</strong> — ptaki i ssaki — utrzymujące wysoką, stałą temperaturę ciała dzięki intensywnemu oddychaniu komórkowemu (wysoki wydatek pokarmowy, szczególnie zimą). U zwierząt stałocieplnych działają dwie klasyczne reguły ekogeograficzne: <strong>reguła Bergmanna</strong> (w chłodniejszym klimacie populacje tego samego gatunku lub blisko spokrewnionych gatunków osiągają większe rozmiary ciała, bo większa objętość obniża stosunek powierzchni do objętości $S/V$ i zmniejsza straty ciepła na gram masy) oraz <strong>reguła Allena</strong> (w zimnym klimacie występujące części ciała — uszy, ogony, kończyny — ulegają skróceniu, ograniczając powierzchnię promieniowania ciepła, a w gorącym ulegają wydłużeniu dla skuteczniejszego chłodzenia).",
        ],
        comparisonMatrix: {
          title: "Wymiana gazowa, wydalanie azotu i osmoregulacja kręgowców",
          headers: [
            "Grupa kręgowców",
            "Narząd oddechowy i wentylacja",
            "Główny produkt azotowy",
            "Bilans wodno-jonowy / osmoregulacja",
          ],
          rows: [
            [
              "Ryby kostnoszkieletowe słodkowodne",
              "Skrzela (wymiana przeciwprądowa >80% odzysku O₂)",
              "Amoniak (NH₃) — niski koszt ATP, dużo wody",
              "Hipertoniczne wobec wody: nie piją, obfity rozcieńczony mocz, pobór jonów skrzelami",
            ],
            [
              "Ryby kostnoszkieletowe morskie",
              "Skrzela (wymiana przeciwprądowa)",
              "Amoniak (NH₃) i część mocznika",
              "Hipotoniczne wobec morza: piją wodę morską, skąpy mocz, wydalanie NaCl skrzelami",
            ],
            [
              "Ryby chrzęstnoszkieletowe (rekiny)",
              "Skrzela (przepływ przez szpary skrzelowe)",
              "Mocznik (retencja we krwi z TMAO)",
              "Lekko hiperosmotyczne dzięki mocznikowi; nadmiar NaCl usuwa gruczoł rektalny",
            ],
            [
              "Płazy (kijanka vs dorosły)",
              "Kijanka: skrzela; dorosły: skóra + workowate płuca (pompa gardzielowa)",
              "Kijanka: amoniak (NH₃); dorosły: mocznik",
              "Chłoną wodę przez skórę na wilgotnym lądzie; wydalają obfity mocz w wodzie",
            ],
            [
              "Gady lądowe",
              "Płuca gąbczaste (wentylacja klatką piersiową)",
              "Kwas moczowy (kryształy, wysoki koszt ATP)",
              "Rogowa skóra hamuje parowanie; odzysk wody w kloace i jelicie grubym",
            ],
            [
              "Ptaki",
              "Sztywne płuca rurkowate + worki powietrzne (podwójne oddychanie)",
              "Kwas moczowy (brak pęcherza moczowego)",
              "Półstały kwas moczowy wydalany z kałem; u morskich ptaków gruczoły solne",
            ],
            [
              "Ssaki",
              "Płuca pęcherzykowate (przepona + mięśnie międzyżebrowe)",
              "Mocznik (cykl ornitynowy w wątrobie)",
              "Nerka z pętlą Henlego i regulacją ADH wytwarza mocz hipertoniczny",
            ],
          ],
          caption:
            "Kompleksowa matryca porównawcza CKE łącząca anatomię oddechową z gospodarką wodno-azotową.",
        },
        methodologyBox: {
          title:
            "Zależność tempa zużycia tlenu od temperatury otoczenia u kręgowca ektotermicznego i endotermicznego",
          scenario:
            "W zamkniętych respirometrach umieszczono pojedynczo jaszczurkę zwinkę (gad zmiennocieplny) oraz mysz polną (ssak stałocieplny) o zbliżonej masie ciała, mierząc ilość zużytego $\\ce{O2}$ (w ml/g masy/h) kolejno w temperaturach 5 °C, 15 °C i 25 °C (każdorazowo po 30 minutach aklimatyzacji).",
          researchProblem:
            "Jak zmiana temperatury otoczenia wpływa na intensywność oddychania tlenowego u przedstawiciela zmiennocieplnych gadów oraz stałocieplnych ssaków?",
          hypothesis:
            "Wraz ze spadkiem temperatury otoczenia tempo zużycia tlenu przez zmiennocieplną jaszczurkę maleje, natomiast u stałocieplnej myszy rośnie wskutek konieczności zwiększonej produkcji ciepła metabolicznego.",
          independentVariable:
            "Temperatura otoczenia w respirometrze (5 °C, 15 °C, 25 °C) oraz strategia termoregulacyjna badanego gatunku.",
          dependentVariable:
            "Szybkość pobierania tlenu przeliczona na jednostkę masy ciała i czasu (ml $\\ce{O2}$/g/h).",
          controlSetup:
            "Pomiar wykonany w temperaturze strefy komfortu termicznego (25 °C) z identycznym pochłaniaczem wydzielanego $\\ce{CO2}$ (np. wodorotlenkiem potasu) i bez dostępu pokarmu.",
          expectedConclusion:
            "U jaszczurki spadek temperatury obniża energię kinetyczną cząsteczek i tempo reakcji enzymatycznych (spadek metabolizmu), natomiast mysz uruchamia termogenezę drżeniową i bezdrżeniową wymagającą szybszej fosforylacji oksydacyjnej.",
        },
        keyTakeaways: [
          "Wymiana przeciwprądowa w skrzelach pozwala odzyskać ponad 80% O₂ z wody, bo stężenie O₂ w wodzie zawsze przewyższa stężenie O₂ w sąsiedniej kapilarze.",
          "U ptaków wymiana gazowa zachodzi w kapilarach powietrznych płuc rurkowatych (parabronchiach), a nie w workach powietrznych, które pełnią funkcję miechów wentylacyjnych.",
          "Przemiana amoniak → mocznik w cyklu mocznikowym (ornitynowym) zachodzi u ssaków i dorosłych płazów w wątrobie, a gotowy mocznik usuwają nerki.",
          "Ryby chrzęstnoszkieletowe (rekiny) utrzymują izo-/lekko hiperosmotyczność płynów ustrojowych względem wody morskiej poprzez retencję mocznika i TMAO.",
          "Zgodnie z regułą Bergmanna większe rozmiary ciała ssaków i ptaków polarnych obniżają stosunek powierzchni do objętości ($S/V$), zmniejszając względną utratę ciepła.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Worki powietrzne ptaków mają silnie unaczynione ściany i pełnią rolę głównych pęcherzyków płucnych wymiany gazowej podczas lotu.",
            correctAnswer:
              "<strong>Worki powietrzne ptaków nie prowadzą wymiany gazowej</strong> (są słabo unaczynione) — magazynują i tłoczą powietrze jednokierunkowo przez <strong>parabronchia sztywnych płuc</strong> zarówno na wdechu, jak i na wydechu.",
            examinerReason:
              "Myślenie o workach powietrznych jak o „dodatkowych płucach”; klucz CKE testuje wyraźnie funkcję wentylacyjną worków vs oddechową płuc rurkowatych.",
          },
          {
            wrongAnswer:
              "Ryba morska kostnoszkieletowa (np. dorsz) ma płyny ustrojowe bardziej stężone niż woda oceanu, więc stale wydala bardzo obfity, rozcieńczony mocz.",
            correctAnswer:
              "Ryba morska kostnoszkieletowa jest <strong>hipotoniczna względem wody morskiej</strong>, dlatego traci wodę przez osmozę, <strong>pije wodę słoną</strong> i oddaje bardzo małe ilości moczu, aktywnie wydalając nadmiar jonów $\\text{Na}^+/\\text{Cl}^-$ przez skrzela.",
            examinerReason:
              "Odwrócenie strategii osmoregulacyjnej ryb słodkowodnych (hipertonicznych) i morskich kostnoszkieletowych (hipotonicznych).",
          },
          {
            wrongAnswer:
              "Ptaki i gady lądowe wydalają kwas moczowy dlatego, że jego synteza wymaga najmniej energii ATP spośród wszystkich związków azotowych.",
            correctAnswer:
              "Synteza kwasu moczowego pochłania <strong>najwięcej energii ATP</strong>, ale jest opłacalna ewolucyjnie na lądzie i w jaju kleidoicznym, bo <strong>kwas moczowy jest nietoksyczny i nierozpuszczalny w wodzie</strong> (wytrąca się w kryształach, maksymalnie oszczędzając wodę).",
            examinerReason:
              "Pomylenie najtańszego energetycznie amoniaku z najoszczędniejszym wodnie kwasem moczowym.",
          },
          {
            wrongAnswer:
              "Małe ssaki, takie jak ryjówki, łatwiej przeżywają mroźną zimę bez jedzenia niż duże ssaki (np. niedźwiedzie), bo ich małe ciało wymaga bezwzględnie mniej ciepła.",
            correctAnswer:
              "Małe ssaki stałocieplne mają bardzo niekorzystny (<strong>wysoki</strong>) <strong>stosunek powierzchni ciała do jego objętości ($S/V$)</strong>, więc tracą ciepło proporcjonalnie znacznie szybciej i muszą stale żerować, by utrzymać stałą temperaturę ciała (reguła Bergmanna).",
            examinerReason:
              "Nieuwzględnienie zależności tempa utraty ciepła od stosunku powierzchni do objętości ($S/V$).",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m5-l3-tf",
            type: "tf",
            statement:
              "Przejście od wydalania amoniaku u kijanki żaby do wydalania mocznika u dorosłego płaza żerującego na lądzie wiąże się z koniecznością ograniczenia utraty wody przy jednoczesnym zachowaniu niskiej toksyczności metabolitów.",
            isTrue: true,
            explanation:
              "Prawda — wodna kijanka ma nieograniczony dostęp do wody i może bezpiecznie usuwać toksyczny amoniak, natomiast lądowy osobnik dorosły przestawia wątrobę na produkcję mniej toksycznego mocznika.",
          },
          {
            id: "bio-m5-l3-tf-2",
            type: "tf",
            statement:
              "W skrzelach ryb kostnoszkieletowych woda przepływa w tym samym kierunku co krew w naczyniach włosowatych blaszek skrzelowych, co pozwala wyrównać ciśnienie parcjalne tlenu do 50% wysycenia.",
            isTrue: false,
            explanation:
              "Fałsz — u ryb kostnoszkieletowych zachodzi przepływ przeciwprądowy (woda i krew płyną w przeciwnych kierunkach), dzięki czemu gradient dyfuzji utrzymuje się na całej długości blaszki i krew pobiera ponad 80% O₂ z wody.",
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
              "Płazy i gady są <strong>zmiennocieplne (ektotermiczne)</strong>, więc wraz ze spadkiem temperatury otoczenia spada temperatura ich ciała i szybkość reakcji enzymatycznych metabolizmu — mogą trwać w odrętwieniu zimowym z minimalnym zużyciem zapasów. Ryjówka jest <strong>stałocieplna (endotermiczna)</strong>, dlatego aby utrzymać wysoką temperaturę ciała zimą przy niekorzystnym stosunku powierzchni do objętości ($S/V$), musi nieprzerwanie bardzo intensywnie pobierać pokarm.",
            rubricChecklist: [
              "wskazano zmiennocieplność (ektotermię) płazów/gadów oraz spowolnienie metabolizmu w niskiej temperaturze",
              "wskazano stałocieplność (endotermię) ssaka i konieczność stałego wytwarzania ciepła metabolicznego",
              "powiązano wyższe straty ciepła (lub niekorzystny stosunek S/V) ryjówki z koniecznością ciągłego żerowania",
            ],
          },
          {
            id: "bio-m5-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–1 pkt",
            prompt:
              "Porównaj mechanizm wentylacji oraz wydajność wymiany gazowej w płucach ptaków i ssaków.",
            modelAnswer:
              "U ptaków powietrze przepływa przez sztywne <strong>płuca rurkowate (parabronchia) jednokierunkowo</strong> zarówno podczas wdechu, jak i wydechu dzięki pracy <strong>worków powietrznych</strong> (brak powietrza zalegającego w części oddechowej), natomiast u ssaków w ślepo zakończonych <strong>pęcherzykach płucnych</strong> ruch powietrza jest <strong>dwukierunkowy</strong> i część zużytego powietrza stale pozostaje w płucach, obniżając gradient $\\ce{O2}$.",
            rubricChecklist: [
              "wskazano jednokierunkowy przepływ powietrza przez płuca ptaków (parabronchia) wspierany przez worki powietrzne",
              "wskazano dwukierunkową wentylację ślepo zakończonych pęcherzyków płucnych ssaków",
              "powiązano brak objętości zalegającej w płucach ptaków z wyższą wydajnością poboru O₂",
            ],
          },
          {
            id: "bio-m5-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wykaż, że utrzymywanie wysokiego stężenia mocznika we krwi rekinów (ryb chrzęstnoszkieletowych) stanowi przystosowanie osmoregulacyjne do życia w słonej wodzie morskiej.",
            modelAnswer:
              "Retencja <strong>mocznika</strong> (oraz TMAO) podnosi ciśnienie osmotyczne płynów ustrojowych rekina do poziomu równego lub nieco wyższego od wody morskiej (<strong>izo-/lekko hiperosmotyczność</strong>), dzięki czemu woda nie wypływa osmotycznie przez skrzela do oceanu i rekin nie musi pić dużych ilości wody morskiej.",
            rubricChecklist: [
              "wskazano podniesienie ciśnienia osmotycznego / stężenia płynów ustrojowych przez mocznik",
              "określono płyny rekina jako izo- lub lekko hiperosmotyczne wobec wody morskiej",
              "wskazano skutek: zahamowanie osmotycznej ucieczki wody z organizmu do oceanu",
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
          "Błony płodowe owodniowców (owodnia, omocznia, kosmówka, pęcherzyk żółtkowy) oraz adaptacje do lądu, lotu i głębokiego nurkowania",
        estimatedMinutes: 18,
        examWeightLabel: "Pewniak CKE • 2–4 pkt z ewolucji kręgowców",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio2-czesc-147-gady-pierwsze-owodniowce",
        relatedChapter: {
          label: "Gady — pierwsze owodniowce (Biologia na czasie 2)",
          href: "/theory/biologia/bio2-czesc-147-gady-pierwsze-owodniowce",
        },
        summary:
          "Przełom ewolucyjny jaja owodniowców i przejście do łożyska ssaków, rogowaciejące powłoki ciała, adaptacje ptaków do aktywnego lotu oraz fizjologiczne mechanizmy nurkowania waleni chroniące przed chorobą kesonową.",
        coreExplanation: [
          "Bezowodniowce (ryby i płazy) składają nieosłonięty skrzek w środowisku wodnym, które zapewnia zarodkom ochronę mechaniczną, rozcieńcza amoniak i dostarcza tlen (jedyna błona pozazarodkowa to pęcherzyk żółtkowy). Pełne uniezależnienie rozrodu od wody osiągnęły <strong>owodniowce</strong> (gady, ptaki, ssaki) dzięki zapłodnieniu wewnętrznemu oraz wykształceniu kompleksu czterech błon pozazarodkowych zamkniętych (u form jajorodnych) w porowatej skorupce wapiennej lub skórzastej: <strong>owodnia</strong> wypełniona płynem owodniowym tworzy prywatne środowisko wodne chroniące zarodek przed wyschnięciem i wstrząsami; <strong>omocznia</strong> magazynuje nierozpuszczalne kryształy kwasu moczowego i w styku z kosmówką tworzy bogato unaczynioną powierzchnię do wymiany gazowej przez pory skorupki; <strong>kosmówka</strong> okrywa wszystkie błony i reguluje parowanie; <strong>pęcherzyk żółtkowy</strong> gromadzi i trawi substancje zapasowe żółtka. U <strong>ssaków łożyskowych</strong> jaja są skąpożółtkowe, pęcherzyk żółtkowy ulega redukcji (pełni wczesną funkcję krwiotwórczą), omocznia formuje naczynia pępowinowe, a kosmki <strong>kosmówki</strong> wrastają w błonę śluzową macicy matki, tworząc <strong>łożysko</strong> przejmujące odżywianie, oddychanie i wydalanie płodu.",
          "Przystosowaniu rozrodu do lądu towarzyszyła głęboka przebudowa powłok ciała: w przeciwieństwie do wilgotnej, przepuszczalnej i bogatej w gruczoły śluzowe skóry płazów, u owodniowców zewnętrzne warstwy naskórka uległy silnemu <strong>rogowaceniu (keratynizacji)</strong>, a gruczoły śluzowe zostały niemal całkowicie zredukowane. Zrogowaciałe łuski i tarcze gadów, pióra ptaków oraz włosy i warstwa rogowa naskórka ssaków drastycznie ograniczyły parowanie wody przez powierzchnię ciała, czyniąc płuca jedynym efektywnym narządem wymiany gazowej.",
          "<strong>Adaptacje ptaków do aktywnego lotu</strong> dzielą się w kluczu CKE na dwie komplementarne kategorie — <strong>wzrost siły napędowej i aerodynamiki</strong> oraz <strong>redukcję masy ciała</strong>. Do pierwszej grupy należą: opływowy kształt ciała, pióra lotne (lotki i sterówki) usztywnione zazębiającymi się haczykami promyków, wysoki <strong>grzebień mostka</strong> stanowiący przyczep dla potężnych mięśni piersiowych, <strong>wyrostki haczykowate żeber</strong> stabilizujące klatkę piersiową podczas pracy skrzydeł, kości obręczy barkowej ze zrośniętymi obojczykami (widełki) oraz stałocieplność z czterodziałowym sercem i podwójnym oddychaniem. Masę ciała obniżają natomiast: <strong>kości pneumatyczne</strong> z przestworami powietrznymi, brak ciężkich zębów i szczęk (lekki dziób rogowy), wydalanie półstałego kwasu moczowego z <strong>brakiem pęcherza moczowego</strong> oraz redukcja prawego jajnika i jajowodu u samic (funkcjonuje tylko jeden lewy układ rozrodczy).",
          "<strong>Wtórnie wodne ssaki</strong> (walenie, płetwonogie) rozwiązały problem wielominutowego bezdechu na dużych głębokościach zupełnie inaczej niż ssaki lądowe. Głównym magazynem tlenu nie są płuca, lecz ogromne zasoby <strong>mioglobiny</strong> w mięśniach oraz duża objętość krwi o wysokim hematokrycie i stężeniu <strong>hemoglobiny</strong>. W trakcie zanurzenia uruchamia się <strong>odruch nurkowy</strong>: gwałtowne zwolnienie akcji serca (<strong>bradykardia</strong>) oraz silne zwężenie obwodowych naczyń krwionośnych (<strong>wazokonstrykcja</strong>), co kieruje utlenowaną krew niemal wyłącznie do mózgu i serca, podczas gdy mięśnie szkieletowe przechodzą na glikolizę beztlenową. Co kluczowe w zadaniach CKE: pod wysokim ciśnieniem hydrostatycznym na głębokości elastyczna klatka piersiowa pozwala na <strong>kontrolowane zapadnięcie się pęcherzyków płucnych</strong> i wypchnięcie resztek powietrza do sztywnych, nieprowadzących wymiany oskrzeli — zapobiega to rozpuszczaniu się gazowego azotu ($\\ce{N2}$) we krwi i chroni przed <strong>chorobą dekompresyjną (kesonową)</strong> oraz narkozą azotową podczas wynurzania.",
        ],
        comparisonMatrix: {
          title:
            "Błony płodowe owodniowców oraz adaptacje do środowiska lądowego, powietrznego i wodnego",
          headers: [
            "Struktura / adaptacja",
            "Gady i ptaki (owodniowce jajorodne)",
            "Ssaki łożyskowe / walenie (modyfikacja lub funkcja)",
          ],
          rows: [
            [
              "Owodnia",
              "Tworzy jamę z płynem chroniącą zarodek przed wyschnięciem i urazami",
              "Zachowana jako błona tworząca worek owodniowy wokół płodu",
            ],
            [
              "Omocznia",
              "Magazynuje kwas moczowy i z kosmówką przewodzi gazy przez skorupkę",
              "Zredukowana jako magazyn; tworzy naczynia krwionośne pępowiny",
            ],
            [
              "Kosmówka",
              "Otacza wszystkie błony pod skorupką, uczestniczy w wymianie gazowej",
              "Wytwarza kosmki wrastające w ścianę macicy, budując część płodową łożyska",
            ],
            [
              "Pęcherzyk żółtkowy",
              "Gromadzi bogate zapasy żółtka i trawi je enzymami na potrzeby zarodka",
              "Silnie zredukowany (brak obfitego żółtka); wczesne ognisko krwiotworzenia",
            ],
            [
              "Powłoki ciała (keratyna)",
              "Zrogowaciałe łuski i tarcze (gady) lub pióra (ptaki); brak gruczołów śluzowych",
              "Zrogowaciały naskórek i włosy (ląd) lub gruba podskórna warstwa tłuszczu (walenie)",
            ],
            [
              "Zapas tlenu przy wysiłku / nurkowaniu",
              "Ptaki: sztywne płuca rurkowate i worki powietrzne utrzymują stały dowóz O₂ w locie",
              "Walenie: zapadanie pęcherzyków płucnych, magazyn O₂ w mioglobinie/Hb, bradykardia",
            ],
          ],
          caption:
            "Zestawienie wyjaśniające ciągłość ewolucyjną błon płodowych wszystkich owodniowców oraz odmienne strategie adaptacji kręgowców.",
        },
        methodologyBox: {
          title:
            "Porównanie szybkości utraty wody przez powłoki ciała płaza (skóra naga) i gada (łuski rogowe)",
          scenario:
            "W dwóch identycznych komorach o kontrolowanej niskiej wilgotności względnej powietrza (30%) i temperaturze 22 °C umieszczono na 2 godziny ważone wcześniej modele lub osobniki żaby trawnej oraz jaszczurki zwinki (z zachowaniem dobrostanu i stałego monitoringu, ważąc ubytek masy ciała co 30 minut).",
          researchProblem:
            "Czy zrogowaciała warstwa naskórka gada ogranicza parowanie wody z organizmu skuteczniej niż naga, wilgotna skóra płaza?",
          hypothesis:
            "Ubytek masy ciała spowodowany parowaniem wody w suchym powietrzu jest znacznie mniejszy u jaszczurki pokrytej zrogowaciałymi łuskami niż u żaby o nagiej skórze.",
          independentVariable:
            "Rodzaj pokrycia ciała badanego kręgowca (zrogowaciały naskórek gada vs naga skóra z gruczołami śluzowymi płaza).",
          dependentVariable:
            "Procentowy ubytek masy ciała w określonym czasie ekspozycji na suche powietrze.",
          controlSetup:
            "Grupy zwierząt umieszczone równolegle w komorze o wysokiej wilgotności względnej (95–100%) w tej samej temperaturze 22 °C.",
          expectedConclusion:
            "Zrogowacenie naskórka i brak gruczołów śluzowych u gadów stanowi barierę dla parowania wody, umożliwiając im zasiedlenie suchych środowisk lądowych niedostępnych dla płazów.",
        },
        keyTakeaways: [
          "Owodnia tworzy wodne mikrośrodowisko ochronne dla zarodka na lądzie; omocznia zbiera kwas moczowy i u ptaków/gadów uczestniczy w wymianie gazowej pod skorupką.",
          "U ssaków łożyskowych kosmówka (kosmki kosmówki) łączy się ze śluzówką macicy matki, tworząc łożysko przejmujące funkcje odżywcze, oddechowe i wydalnicze.",
          "Ptaki zredukowały masę przed lotem m.in. przez kości pneumatyczne, brak zębów, brak pęcherza moczowego (kwas moczowy) oraz pojedynczy czynny jajnik.",
          "Grzebień mostka oraz wyrostki haczykowate żeber u ptaków wzmacniają rusztowanie dla potężnych mięśni poruszających skrzydłami.",
          "Walenie podczas głębokiego nurkowania zapadają pęcherzyki płucne, przechowując tlen w mioglobinie i krwi — co eliminuje rozpuszczanie azotu pod ciśnieniem i chorobę kesonową.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Kosmków i błony kosmówki nie ma u ptaków i gadów; kosmówka występuje wyłącznie u ssaków łożyskowych tworzących łożysko.",
            correctAnswer:
              "Wszystkie właściwe błony płodowe (<strong>owodnia, omocznia i kosmówka</strong>) pojawiły się już u pierwszych owodniowców jajorodnych (gadów) — u ssaków <strong>kosmówka</strong> jedynie uległa modyfikacji w część płodową łożyska.",
            examinerReason:
              "Przekonanie, że kosmówka powstała dopiero u ssaków. Każda grupa owodniowców wykształca wszystkie błony płodowe.",
          },
          {
            wrongAnswer:
              "Walenie przed głębokim nurkowaniem nabierają gigantyczny wdech, aby podczas całego zanurzenia tlen pozostawał w rozdętych pęcherzykach płucnych.",
            correctAnswer:
              "Walenie magazynują główny zapas $\\ce{O2}$ w <strong>mioglobinie mięśni i hemoglobinie</strong> licznych erytrocytów (oraz stosują odruch nurkowy z <strong>bradykardią</strong> i wazokonstrykcją obwodową); podczas głębokiego nurkowania <strong>płuca ulegają kontrolowanemu zapadnięciu</strong>, aby azot pod ciśnieniem nie przenikał do krwi.",
            examinerReason:
              "Mechanizm unikania choroby kesonowej u ssaków morskich — sprawdzony bezpośrednio w arkuszach Formuły 2023 (CKE 2023).",
          },
          {
            wrongAnswer:
              "Płazy mają słabo rozwinięte błony płodowe — wykształcają jedynie owodnię bez omoczni i kosmówki.",
            correctAnswer:
              "Płazy i ryby są <strong>bezowodniowcami</strong> — nie posiadają ani owodni, ani omoczni, ani kosmówki (rozwija się u nich wyłącznie pęcherzyk żółtkowy u gatunków z większym żółtkiem).",
            examinerReason:
              "Przypisywanie błon płodowych owodniowców grupom wymagającym wody do rozrodu.",
          },
          {
            wrongAnswer:
              "Kości pneumatyczne ptaków są zupełnie puste w środku jak rurki bez żadnych struktur wewnętrznych, co czyni szkielet miękkim i giętkim.",
            correctAnswer:
              "<strong>Kości pneumatyczne</strong> zawierają komory powietrzne poprzetykane <strong>beleczkami kostnymi</strong>, które przenoszą naprężenia mechaniczne — dzięki temu kości są jednocześnie bardzo lekkie i zachowują dużą sztywność w locie.",
            examinerReason:
              "Pominięcie roli architektoniki beleczkowej w utrzymaniu wytrzymałości lekkiego szkieletu ptaków.",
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
            id: "bio-m5-l4-tf-2",
            type: "tf",
            statement:
              "W trakcie głębokiego nurkowania foki i walenie przyspieszają rytm serca (tachykardia) oraz rozszerzają naczynia skórne i jelitowe, aby jak najszybciej rozprowadzić tlen z pęcherzyków płucnych.",
            isTrue: false,
            explanation:
              "Fałsz — odruch nurkowy obejmuje bradykardię (spowolnienie akcji serca) i wazokonstrykcję obwodową (zwężenie naczyń narządów niekrytycznych), aby oszczędzać O₂ magazynowany we krwi i mioglobinie głównie dla mózgu oraz serca.",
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
              "1) <strong>Kości pneumatyczne</strong> zawierające puste przestrzenie wypełnione powietrzem zamiast szpiku (wsparte beleczkami) zmniejszają ciężar szkieletu przy zachowaniu wytrzymałości mechanicznej. 2) <strong>Brak pęcherza moczowego</strong> oraz szybkie usuwanie półstałego kwasu moczowego (lub <strong>brak zębów</strong> zastąpionych lekkim rogowym dziobem i jeden czynny jajnik) eliminuje zbędny balast wody/masy w organizmie, obniżając wydatek energetyczny na pokonanie siły grawitacji podczas lotu.",
            rubricChecklist: [
              "podano dwie prawidłowe cechy redukujące masę (np. kości pneumatyczne, brak zębów, brak pęcherza moczowego, pojedynczy czynny jajnik)",
              "odniesiono każdą cechę bezpośrednio do obniżenia ciężaru ciała / mniejszego wydatku energetycznego w locie",
              "zachowano poprawność terminologiczną (np. kości pneumatyczne zachowujące sztywność)",
            ],
          },
          {
            id: "bio-m5-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij, w jaki sposób kontrolowane zapadanie się pęcherzyków płucnych podczas głębokiego nurkowania chroni walenie przed chorobą dekompresyjną (kesonową).",
            modelAnswer:
              "Zapadnięcie się pęcherzyków płucnych wypycha powietrze do sztywnych oskrzeli o grubych ścianach nieprowadzących wymiany gazowej, dzięki czemu pod wysokim ciśnieniem na dużych głębokościach <strong>gazowy azot ($\\ce{N2}$) nie przenika i nie rozpuszcza się we krwi</strong> ani w tkankach, co zapobiega powstawaniu niebezpiecznych pęcherzyków gazu podczas wynurzania.",
            rubricChecklist: [
              "wskazano wypchnięcie powietrza z pęcherzyków płucnych do grubościennych dróg oddechowych (brak wymiany gazowej)",
              "powiązano zapadnięcie pęcherzyków z ograniczeniem rozpuszczania azotu we krwi pod wysokim ciśnieniem",
              "wskazano skutek: brak tworzenia pęcherzyków azotu w naczyniach przy wynurzaniu (ochrona przed chorobą kesonową)",
            ],
          },
          {
            id: "bio-m5-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–1 pkt",
            prompt:
              "Porównaj rolę pęcherzyka żółtkowego oraz kosmówki w rozwoju zarodkowym ptaków i ssaków łożyskowych.",
            modelAnswer:
              "U ptaków <strong>pęcherzyk żółtkowy</strong> jest głównym magazynem substancji odżywczych (żółtka) dla zarodka, a <strong>kosmówka</strong> współtworzy z omocznią powierzchnię wymiany gazowej pod skorupką; natomiast u ssaków łożyskowych pęcherzyk żółtkowy jest <strong>silnie zredukowany</strong> (brak żółtka), a <strong>kosmówka buduje płodową część łożyska</strong> zapewniającego zarówno odżywianie, jak i wymianę gazową płodu.",
            rubricChecklist: [
              "zestawiono funkcję pęcherzyka żółtkowego u ptaków (główne odżywianie z żółtka) i u ssaków (redukcja / wczesna hematopoeza)",
              "zestawiono funkcję kosmówki u ptaków (osłona i wymiana gazowa pod skorupką) i u ssaków (udział w budowie łożyska)",
              "zachowano poprawną strukturę porównania obu gromad",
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
          "Układ ruchu: histologia kości, stawy, mechanizm skurczu sarkomeru (Ca²⁺, aktyna, miozyna, ATP) i włókna I vs IIa/IIx",
        estimatedMinutes: 20,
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
          label:
            "Mięśnie szkieletowe człowieka i mechanizm skurczu (Biologia na czasie 3)",
          href: "/theory/biologia/bio3-czesc-24-miesnie-szkieletowe-czlowieka-przeglad-budowa-i-mechanizm-skurczu",
        },
        summary:
          "Kompozyt kości (osseina vs hydroksyapatyt), osteon i rodzaje szpiku, połączenia ścisłe i budowa stawu, molekularny cykl skurczu sarkomeru oraz metabolizm włókien mięśniowych typu I, IIa i IIx.",
        coreExplanation: [
          "Wytrzymałość mechaniczną <strong>tkanki kostnej</strong> zapewnia kompozyt dwóch frakcji istoty międzykomórkowej: frakcja organiczna — białko włókniste <strong>kolagen (osseina)</strong> — nadaje sprężystość i odporność na zginanie oraz rozciąganie, natomiast frakcja nieorganiczna — <strong>sole mineralne</strong>, głównie fosforan wapnia w postaci <strong>hydroksyapatytu</strong> $\\ce{Ca10(PO4)6(OH)2}$ — gwarantuje twardość i odporność na ściskanie. W klasycznych doświadczeniach CKE odwapnienie kości w rozcieńczonym kwasie (np. HCl) usuwa sole mineralne i pozostawia kość giętką jak guma, a wyprażenie kości w płomieniu spala osseinę i czyni ją niezwykle kruchą. Trzon kości długiej buduje <strong>istota zbita</strong> zorganizowana w <strong>osteony</strong> (koncentryczne blaszki kostne wokół centralnego <strong>kanału Haversa</strong> z naczyniami krwionośnymi i nerwami; sąsiednie kanały Haversa łączą poprzeczne <strong>kanały Volkmanna</strong>, a w jamkach leżą osteocyty). Nasady wypełnia <strong>istota gąbczasta</strong> o beleczkach ułożonych wzdłuż linii sił nacisku, mieszcząca <strong>szpik kostny czerwony</strong> (krwiotwórczy), podczas gdy jamę szpikową trzonu dorosłego człowieka wypełnia głównie <strong>szpik żółty</strong> (tłuszczowy). Przebudowę kości prowadzą osteoblasty (kościootwórcze) i osteoklasty (kościogubne).",
          "Kości łączą się za pomocą <strong>połączeń ścisłych</strong> o znikomej lub braku ruchomości (<strong>więzozrosty</strong> — np. szwy mózgoczaszki, <strong>chrząstkozrosty</strong> — np. krążki międzykręgowe i spojenie łonowe, <strong>kościozrosty</strong> — np. kość krzyżowa) albo <strong>połączeń ruchomych — stawów</strong>. Każdy staw budują: powierzchnie stawowe pokryte gładką <strong>chrząstką szklistą</strong> minimalizującą tarcie, <strong>torebka stawowa</strong> (warstwa włóknista zewnętrzna i wewnętrzna błona maziowa produkująca lepką <strong>maź stawową</strong> odżywiającą chrząstkę) oraz szczelna <strong>jama stawowa</strong> z podciśnieniem wspierana przez więzadła (a w stawie kolanowym także chrzęstne łąkotki). Ze względu na liczbę osi ruchu rozróżniamy m.in. stawy <strong>kuliste</strong> (ramienny, biodrowy — 3 osie), <strong>zawiasowe</strong> (ramienno-łokciowy, międzypaliczkowe — 1 oś zginanie/prostowanie), <strong>obrotowe</strong> (szczytowo-obrotowy, promieniowo-łokciowy — 1 oś) oraz <strong>siodełkowe</strong> (nadgarstkowo-śródręczny kciuka — 2 osie).",
          "<strong>Mechanizm ślizgowy skurczu mięśnia szkieletowego</strong> inicjuje impuls nerwowy z motoneuronu: wydzielona na płytce nerwowo-mięśniowej acetylocholina depolaryzuje błonę włókna (sarkolemę) i kanaliki T, powodując uwolnienie jonów <strong>$\\text{Ca}^{2+}$</strong> z siateczki śródplazmatycznej (SR). Jony $\\text{Ca}^{2+}$ wiążą się z <strong>troponiną</strong> na filamentach cienkich, zmieniając konformację kompleksu <strong>troponina–tropomiozyna</strong> i odsłaniając miejsca aktywne na <strong>aktynie</strong>. Główka <strong>miozyny</strong> (filament gruby), uprzednio napięta dzięki hydrolizie <strong>ATP</strong> ($\\text{ATP} \\rightarrow \\text{ADP} + \\text{P}_i$), wiąże się z aktyną (mostek poprzeczny) i wykonuje ruch roboczy, wsuwając filamenty cienkie w stronę linii M. Podczas skurczu <strong>długość samych filamentów aktynowych i miozynowych oraz szerokość prążka ciemnego A pozostają stałe</strong>, natomiast <strong>skracają się prążki jasne I, strefa H oraz całkowita długość sarkomeru</strong> (zbliżają się linie Z). Rozłączenie miozyny od aktyny wymaga przyłączenia nowej cząsteczki <strong>ATP</strong> (dlatego jego brak po śmierci powoduje trwałe zablokowanie mostków — <strong>stężenie pośmiertne / rigor mortis</strong>), a rozkurcz zachodzi po aktywnym przepompowaniu $\\text{Ca}^{2+}$ z powrotem do SR przez pompę wapniową (ATPazę).",
          "Włókna mięśniowe odtwarzają ATP z trzech źródeł o różnej szybkości i wydajności: w pierwszych sekundach wysiłku maksymalnego działa natychmiastowa <strong>fosfokreatyna</strong> (kinaza kreatynowa przenosi fosforan na ADP), następnie dominuje szybka <strong>glikoliza beztlenowa</strong> z glikogenu mięśniowego (wytwarzająca mleczan przetwarzany w wątrobie w cyklu Cori), a przy wysiłku długotrwałym główną pulę energii dostarcza wydajna tlenowa <strong>fosforylacja oksydacyjna</strong> w mitochondriach. Ze względu na przewagę szlaku metabolicznego rozróżniamy: <strong>włókna typu I</strong> (czerwone, wolnokurczliwe — bardzo liczne mitochondria, gęsta sieć kapilar i dużo <strong>mioglobiny</strong>, duża odporność na zmęczenie, np. mięśnie grzbietu i maratończyków), <strong>włókna typu IIa</strong> (pośrednie tlenowo-glikolityczne) oraz <strong>włókna typu IIx</strong> (białe, szybkokurczliwe — ubogie w mioglobinę i mitochondria, bogate w glikogen i fosfokreatynę, generują bardzo dużą siłę i szybkość przy szybkim zmęczeniu, np. u sprinterów).",
        ],
        comparisonMatrix: {
          title:
            "Porównanie właściwości włókien mięśniowych szkieletowych (typ I, IIa, IIx)",
          headers: [
            "Cecha fizjologiczna / biochemiczna",
            "Włókna typu I (wolnokurczliwe, czerwone)",
            "Włókna typu IIa (pośrednie)",
            "Włókna typu IIx (szybkokurczliwe, białe)",
          ],
          rows: [
            [
              "Główny szlak resyntezy ATP",
              "Fosforylacja oksydacyjna (oddychanie tlenowe)",
              "Tlenowy i glikoliza beztlenowa",
              "Fosfokreatyna i glikoliza beztlenowa",
            ],
            [
              "Zawartość mioglobiny i mitochondriów",
              "Bardzo wysoka (barwa ciemnoczerwona)",
              "Wysoka / umiarkowana",
              "Niska (barwa blada)",
            ],
            [
              "Gęstość sieci naczyń włosowatych",
              "Bardzo gęsta sieć kapilar",
              "Gęsta",
              "Rzadsza sieć kapilar",
            ],
            [
              "Zasoby glikogenu i fosfokreatyny",
              "Niskie / umiarkowane",
              "Umiarkowane / wysokie",
              "Bardzo wysokie",
            ],
            [
              "Szybkość skurczu i siła maksymalna",
              "Wolny skurcz, umiarkowana siła",
              "Szybki skurcz, duża siła",
              "Bardzo szybki skurcz, największa siła",
            ],
            [
              "Odporność na zmęczenie i przykład wysiłku",
              "Bardzo wysoka (utrzymanie postawy, maraton)",
              "Umiarkowana (biegi średnie, pływanie)",
              "Niska — szybkie zmęczenie (sprint, podnoszenie ciężarów)",
            ],
          ],
          caption:
            "Zestawienie dostosowane do zadań CKE z fizjologii wysiłku i histologii mięśni poprzecznie prążkowanych.",
        },
        methodologyBox: {
          title:
            "Rola osseiny i soli mineralnych w wytrzymałości mechanicznej tkanki kostnej",
          scenario:
            "Przygotowano trzy podobne fragmenty kości długiej kury: kość A zanurzono na 48 godzin w 5% roztworze HCl (odwapnienie), kość B wyprażono przez 20 minut w płomieniu palnika gazowego (spalenie frakcji organicznej), a kość C pozostawiono w temperaturze pokojowej bez obróbki chemicznej ani termicznej. Następnie sprawdzono podatność każdej kości na zginanie i ściskanie.",
          researchProblem:
            "W jaki sposób usunięcie soli mineralnych lub białek kolagenowych (osseiny) wpływa na właściwości mechaniczne kości?",
          hypothesis:
            "Usunięcie soli mineralnych przez kwas czyni kość miękką i giętką, natomiast spalenie osseiny w wysokiej temperaturze czyni ją twardą, lecz bardzo kruchą.",
          independentVariable:
            "Rodzaj obróbki chemicznej lub termicznej działającej na frakcję mineralną (HCl) bądź organiczną (płomień) kości.",
          dependentVariable:
            "Właściwości mechaniczne kości (elastyczność przy zginaniu oraz kruchość przy ucisku).",
          controlSetup:
            "Kość C (niepoddana działaniu kwasu HCl ani wysokiej temperatury), badana w tych samych warunkach siły zginającej i ściskającej.",
          expectedConclusion:
            "Właściwą wytrzymałość kości zapewnia wyłącznie współistnienie kolagenowej osseiny (odpowiedzialnej za sprężystość) oraz soli mineralnych wapnia i fosforu (nadających twardość).",
        },
        keyTakeaways: [
          "Podczas skurczu filamenty aktynowe i miozynowe NIE skracają się — wsuwają się względem siebie (skraca się sarkomer, prążek jasny I oraz strefa H; prążek ciemny A zachowuje stałą szerokość).",
          "ATP jest niezbędny nie tylko do napięcia główki miozyny, ale przede wszystkim do odczepienia miozyny od aktyny po ruchu roboczym (brak ATP = rigor mortis).",
          "Osteon jest jednostką istoty zbitej (kanał Haversa + poprzeczne kanały Volkmanna); istota gąbczasta w nasadach zawiera szpik czerwony krwiotwórczy.",
          "Szwy czaszki to nieruchome więzozrosty, a w stawie ruchomym chrząstka szklista i maź stawowa zmniejszają tarcie między powierzchniami kości.",
          "Włókna typu I czerpią ATP z fosforylacji oksydacyjnej (dużo mioglobiny i mitochondriów), a włókna typu IIx z fosfokreatyny i glikolizy beztlenowej.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W trakcie skurczu sarkomeru skraca się długość nitek aktyny oraz ciemnego prążka A, ponieważ białka kurczliwe zwijają się w kłębek.",
            correctAnswer:
              "<strong>Filamenty aktynowe i miozynowe nie zmieniają swojej długości</strong> — wsuwają się między siebie (ruch ślizgowy), przez co <strong>prążek A pozostaje stały</strong>, a zwężają się wyłącznie <strong>prążki I oraz strefa H</strong>.",
            examinerReason:
              "Klasyczny błąd w pytaniach o schemat z mikroskopii elektronowej sarkomeru rozkurczonego vs skurczonego.",
          },
          {
            wrongAnswer:
              "Stężenie pośmiertne (rigor mortis) jest spowodowane całkowitym wypłukaniem jonów wapnia z komórek mięśniowych po śmierci.",
            correctAnswer:
              "Przyczyną stężenia pośmiertnego jest <strong>ustanie syntezy ATP</strong> — bez przyłączenia świeżej cząsteczki ATP główki miozyny nie mogą odłączyć się od aktyny i mostki poprzeczne pozostają trwale zablokowane.",
            examinerReason:
              "Brak znajomości roli ATP w fazie rozłączania kompleksu aktyna–miozyna (i pracy pompy $\\text{Ca}^{2+}$-ATPazy).",
          },
          {
            wrongAnswer:
              "Uwolnione z siateczki śródplazmatycznej jony Ca²⁺ łączą się bezpośrednio z główkami miozyny, aktywując ruch ślizgowy.",
            correctAnswer:
              "Jony $\\text{Ca}^{2+}$ wiążą się z <strong>troponiną</strong> na filamentach cienkich, co przesuwa <strong>tropomiozynę</strong> i dopiero wtedy odsłania miejsca wiązania główek miozyny na <strong>aktynie</strong>.",
            examinerReason:
              "Pomylenie białka regulatorowego (troponiny) z białkiem motorycznym (miozyną).",
          },
          {
            wrongAnswer:
              "U dorosłego człowieka jedynym miejscem występowania szpiku kostnego czerwonego produkującego krwinki jest jama szpikowa trzonu kości udowej.",
            correctAnswer:
              "W jamie szpikowej trzonów kości długich dorosłego znajduje się głównie <strong>szpik żółty (tłuszczowy)</strong>, natomiast <strong>szpik czerwony (krwiotwórczy)</strong> utrzymuje się w <strong>istocie gąbczastej</strong> kości płaskich (np. mostek, żebra, kości miednicy) oraz nasad kości długich.",
            examinerReason:
              "Mylenie lokalizacji szpiku czerwonego i żółtego u dzieci oraz osób dorosłych.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m6-l1-tf",
            type: "tf",
            statement:
              "Włókna mięśniowe typu I (czerwone) dominujące w mięśniach posturalnych mają znacznie więcej mitochondriów i mioglobiny niż włókna typu IIx, ponieważ czerpią główną pulę ATP z długotrwałego oddychania tlenowego.",
            isTrue: true,
            explanation:
              "Prawda — mioglobina magazynuje tlen i przyspiesza jego dyfuzję do licznych mitochondriów, co chroni włókna typu I przed zakwaszeniem mleczanowym.",
          },
          {
            id: "bio-m6-l1-tf-2",
            type: "tf",
            statement:
              "W trakcie pełnego skurczu włókna mięśniowego długość strefy H rośnie, a długość prążka A ulega skróceniu proporcjonalnie do zbliżenia linii Z.",
            isTrue: false,
            explanation:
              "Fałsz — podczas skurczu szerokość prążka A jest stała (odpowiada długości filamentów miozynowych), natomiast strefa H i prążki I skracają się (strefa H może całkowicie zaniknąć).",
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
              "Jony $\\text{Ca}^{2+}$ uwolnione z siateczki śródplazmatycznej wiążą się z <strong>troponiną</strong> na filamentach cienkich, co powoduje zmianę konformacji kompleksu <strong>troponina–tropomiozyna</strong> i odsłonięcie miejsc aktywnych <strong>aktyny</strong> dla główek miozyny, umożliwiając utworzenie mostków poprzecznych i ruch ślizgowy filamentów.",
            rubricChecklist: [
              "wskazano wiązanie jonów Ca²⁺ z troponiną (na filamentach cienkich)",
              "opisano przesunięcie tropomiozyny i odsłonięcie miejsc wiązania miozyny na aktynie",
              "powiązano odsłonięcie aktyny z połączeniem główek miozyny / rozpoczęciem skurczu",
            ],
          },
          {
            id: "bio-m6-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wykaż znaczenie białka kolagenowego (osseiny) oraz hydroksyapatytu dla odporności mechanicznej kości długiej kończyny dolnej podczas skoku i lądowania.",
            modelAnswer:
              "<strong>Hydroksyapatyt (sole mineralne wapnia i fosforu)</strong> nadaje kości twardość i chroni ją przed zgnieceniem pod ciężarem ciała przy lądowaniu, natomiast włókna <strong>kolagenu (osseiny)</strong> nadają sprężystość i wytrzymałość na rozciąganie/zginanie, zapobiegając pęknięciu kości pod wpływem sił bocznych.",
            rubricChecklist: [
              "wskazano twardość / odporność na ściskanie zapewnianą przez sole mineralne (hydroksyapatyt)",
              "wskazano sprężystość / odporność na zginanie lub rozciąganie zapewnianą przez osseinę (kolagen)",
              "powiązano obie frakcje ze skuteczną ochroną przed złamaniem podczas obciążenia",
            ],
          },
          {
            id: "bio-m6-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–1 pkt",
            prompt:
              "Porównaj włókna mięśniowe typu I oraz typu IIx pod względem dominującego źródła ATP i podatności na zmęczenie podczas wysiłku.",
            modelAnswer:
              "Włókna typu I pozyskują ATP głównie w wydajnej <strong>fosforylacji oksydacyjnej (oddychaniu tlenowym)</strong> dzięki licznym mitochondriom i mioglobinie, dlatego są <strong>bardzo odporne na zmęczenie</strong>; natomiast włókna typu IIx czerpią ATP przede wszystkim z <strong>fosfokreatyny i glikolizy beztlenowej</strong>, co prowadzi do szybkiego gromadzenia mleczanu i <strong>wysokiej podatności na zmęczenie</strong>.",
            rubricChecklist: [
              "wskazano dominujący tlenowy metabolizm włókien typu I vs beztlenowy (fosfokreatyna/glikoliza) włókien typu IIx",
              "zestawiono wysoką odporność na zmęczenie typu I z szybkim męczeniem typu IIx",
              "użyto spójnego zestawienia porównawczego obu typów włókien",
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
          "Układ krążenia i odporność: automatyzm (SA → AV → His → Purkinje), EKG, naczynia, krzepnięcie, AB0/Rh oraz MHC I/II",
        estimatedMinutes: 21,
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
          label:
            "Fizjologia serca, krążenia krwi i układ immunologiczny (Biologia na czasie 3)",
          href: "/theory/biologia/bio3-czesc-74-fizjologia-serca-i-krazenia-krwi",
        },
        summary:
          "Układ bodźcoprzewodzący i zapis EKG (P-QRS-T), gradienty ciśnień w cyklu serca, histologia naczyń i układ wrotny wątroby, kaskada krzepnięcia, konflikt serologiczny Rh oraz odporność humoralna i komórkowa.",
        coreExplanation: [
          "<strong>Automatyzm serca</strong> generuje samopobudzający się <strong>węzeł zatokowo-przedsionkowy (SA)</strong> w ścianie prawego przedsionka, skąd fala depolaryzacji rozchodzi się po obu przedsionkach i dociera do <strong>węzła przedsionkowo-komorowego (AV)</strong>. Niewielkie opóźnienie przewodzenia w węźle AV pozwala przedsionkom dokończyć skurcz i napełnić komory krwią przed ich skurczem. Następnie impuls biegnie przez <strong>pęczek Hisa</strong> (jedyny mostek elektryczny przez szkielet włóknisty serca), jego odnogi i <strong>włókna Purkinjego</strong>, pobudzając mięśniówkę komór od koniuszka ku podstawie. W zapisie <strong>EKG</strong> odzwierciedlają to kolejno: <strong>załamek P</strong> (depolaryzacja przedsionków), <strong>zespół QRS</strong> (depolaryzacja komór, maskująca repolaryzację przedsionków) oraz <strong>załamek T</strong> (repolaryzacja komór). Zamykanie i otwieranie zastawek wyznaczają wyłącznie różnice ciśnień: na początku skurczu komór ciśnienie gwałtownie wzrasta, zatrzaskując <strong>zastawki przedsionkowo-komorowe</strong> (dwudzielną/mitralną lewą i trójdzielną prawą — <strong>I ton serca</strong>), po czym otwiera <strong>zastawki półksiężycowate</strong> aorty i pnia płucnego; w fazie rozkurczu spadek ciśnienia w komorach zamyka zastawki półksiężycowate (<strong>II ton serca</strong>).",
          "Kryterium podziału naczyń opiera się bezwzględnie na kierunku przepływu krwi względem serca: <strong>tętnice</strong> zawsze wyprowadzają krew Z serca (pień płucny niesie krew odtlenowaną do płuc), mają grubą błonę środkową z mięśniówką gładką i włóknami sprężystymi wytrzymującą wysokie ciśnienie; <strong>żyły</strong> zawsze doprowadzają krew DO serca (żyły płucne niosą krew utlenowaną do lewego przedsionka), mają cieńszą ścianę, szersze światło oraz <strong>zastawki żylne</strong> zapobiegające cofaniu krwi wbrew grawitacji (przy wsparciu pompy mięśni szkieletowych i podciśnienia klatki piersiowej). Wymiana gazów i metabolitów zachodzi wyłącznie przez jednowarstwowy śródbłonek <strong>naczyń włosowatych</strong>. Szczególnym układem jest <strong>układ wrotny wątroby</strong>: krew z naczyń włosowatych kosmków jelitowych (bogata we wchłonięte cukry i aminokwasy, a także toksyny) zbiera się do <strong>żyły wrotnej wątroby</strong>, która w wątrobie powtórnie rozgałęzia się w sieć zatok włosowatych (umożliwiając regulację glikemii i detoksykację zanim krew trafi żyłami wątrobowymi do żyły głównej dolnej).",
          "<strong>Krzepnięcie krwi</strong> po przerwaniu ciągłości naczynia inicjuje skurcz naczyń, agregacja płytek krwi (trombocytów) i uwolnienie <strong>tromboplastyny</strong> tkankowej/płytkowej. W obecności jonów <strong>$\\text{Ca}^{2+}$</strong> oraz <strong>witaminy K</strong> (niezbędnej do wątrobowej syntezy czynników krzepnięcia) nieaktywna <strong>protrombina</strong> osocza ulega przekształceniu w aktywną <strong>trombinę</strong>, która odcina peptydy z rozpuszczalnego białka osocza <strong>fibrynogenu</strong>, polimeryzując je w nierozpuszczalną sieć włókien <strong>fibryny (włóknika)</strong> wiążącą krwinki w skrzep. W grupach krwi układu <strong>AB0</strong> erytrocyty niosą antygeny A i/lub B (brak w grupie 0), a w osoczu występują przeciwciała anty-A/anty-B (pentamery IgM nieprzechodzące przez łożysko). Z kolei w układzie <strong>Rh</strong> przeciwciała anty-D należą do małych cząsteczek klasy <strong>IgG</strong> zdolnych przenikać przez barierę łożyska. Stąd <strong>konflikt serologiczny</strong> zagraża płodowi wtedy, gdy matka jest <strong>$\\text{Rh}^-$</strong>, a dziecko odziedziczyło po ojcu antygen D (<strong>$\\text{Rh}^+$</strong>): podczas pierwszego porodu krwinki płodu uczulają matkę (powstają komórki pamięci i IgG anty-D), które w kolejnej ciąży $\\text{Rh}^+$ niszczą erytrocyty płodu (hemoliza); zapobiega temu podanie matce gotowej <strong>immunoglobiny anty-D</strong> bezpośrednio po pierwszym porodzie.",
          "<strong>Odporność swoista</strong> współdziała z barierami wrodzonymi i dzieli się na dwa ramiona koordynowane przez <strong>limfocyty pomocnicze Th ($\\text{CD4}^+$)</strong>. Komórki prezentujące antygen (<strong>APC</strong>: makrofagi, komórki dendrytyczne, limfocyty B) pochłaniają patogen i wystawiają jego epitopy na białkach <strong>MHC klasy II</strong> dla receptora TCR limfocytów Th. Pobudzone limfocyty Th wydzielają cytokiny aktywujące <strong>odporność humoralną</strong> — limfocyty B różnicują się w <strong>komórki plazmatyczne</strong> produkujące przeciwciała (np. IgG neutralizujące wirusy, opsonizujące bakterie i aktywujące dopełniacz) oraz <strong>komórki pamięci B</strong> — a także wzmacniają <strong>odporność komórkową</strong>. W odpowiedzi komórkowej <strong>limfocyty cytotoksyczne Tc ($\\text{CD8}^+$)</strong> rozpoznają obce białka wirusowe lub nowotworowe prezentowane na cząsteczkach <strong>MHC klasy I</strong> obecnych na <strong>wszystkich komórkach jądrzastych</strong> organizmu i niszczą zakażone komórki przez <strong>perforyny</strong> (tworzące pory w błonie) i <strong>granzymy</strong> indukujące apoptozę. <strong>Szczepionka</strong> podaje antygen, wywołując długotrwałą <strong>odporność czynną</strong> z komórkami pamięci, natomiast <strong>surowica</strong> dostarcza gotowe przeciwciała, dając natychmiastową, krótkotrwałą <strong>odporność bierną</strong> bez pamięci immunologicznej.",
        ],
        comparisonMatrix: {
          title:
            "Odporność swoista (humoralna vs komórkowa) oraz uodpornienie czynne i bierna profilaktyka",
          headers: [
            "Kryterium porównania",
            "Odporność humoralna",
            "Odporność komórkowa",
            "Szczepionka (czynna)",
            "Surowica (bierna)",
          ],
          rows: [
            [
              "Główne komórki wykonawcze / nośnik",
              "Limfocyty B → komórki plazmatyczne (przeciwciała Ig)",
              "Limfocyty cytotoksyczne Tc (CD8⁺)",
              "Własne limfocyty B i T biorcy",
              "Gotowe obce/ludzkie przeciwciała (brak własnych komórek)",
            ],
            [
              "Rozpoznawany cel / cząsteczka MHC",
              "Wolne antygeny w płynach ustrojowych (i APC na MHC II dla Th)",
              "Obce peptydy na MHC klasy I wszystkich komórek jądrzastych",
              "Osłabione/zabite patogeny lub oczyszczone antygeny (mRNA/białko)",
              "Gotowe immunoglobuliny przeciw konkretnym toksynom/wirusom",
            ],
            [
              "Mechanizm niszczenia zagrożenia",
              "Neutralizacja, aglutynacja, opsonizacja, układ dopełniacza",
              "Perforyny i granzymy indukujące apoptozę zakażonej komórki",
              "Pierwotna aktywacja układu odpornościowego biorcy",
              "Natychmiastowe związanie i neutralizacja patogenu/toksyny",
            ],
            [
              "Powstawanie komórek pamięci",
              "Tak (komórki pamięci B)",
              "Tak (komórki pamięci T)",
              "Tak — podstawa wieloletniej ochrony wtórnej",
              "Nie — brak aktywacji własnych klonów pamięci",
            ],
            [
              "Czas uzyskania i trwałość ochrony",
              "Kilka–kilkanaście dni (pierwotna) / szybka (wtórna)",
              "Kilka dni; długotrwała po zwalczeniu infekcji",
              "Powoli (1–3 tyg.), lecz utrzymuje się latami",
              "Natychmiast po podaniu, ale zanika w ciągu kilku tygodni",
            ],
          ],
          caption:
            "Zestawienie eliminujące najczęstsze pomyłki maturalne między rolą MHC I/II, komórek B/Tc oraz szczepionki i surowicy.",
        },
        methodologyBox: {
          title:
            "Oznaczanie grup krwi w układzie AB0 i Rh metodą aglutynacji szkiełkowej z surowicami wzorcowymi",
          scenario:
            "Na czterech polach czystego szkiełka podstawowego umieszczono po kropli krwi pacjenta X i wymieszano kolejno z surowicami zawierającymi przeciwciała monoklonalne: anty-A (pole 1), anty-B (pole 2), anty-D (pole 3) oraz z roztworem 0,9% NaCl (pole 4 — kontrola). Zaobserwowano wyraźne zlepianie (aglutynację) erytrocytów w polu 1 i 3 oraz brak aglutynacji w polu 2 i 4.",
          researchProblem:
            "Jaka jest grupa krwi pacjenta X w układzie AB0 oraz czynnik Rh na podstawie reakcji aglutynacji jego erytrocytów z wzorcowymi surowicami diagnostycznymi?",
          hypothesis:
            "Obecność antygenu A oraz antygenu D na erytrocytach pacjenta powoduje ich wybiórczą aglutynację w surowicach anty-A i anty-D (grupa krwi A Rh⁺).",
          independentVariable:
            "Rodzaj przeciwciał wzorcowych dodanych do kropli krwi (anty-A, anty-B, anty-D lub brak przeciwciał w 0,9% NaCl).",
          dependentVariable:
            "Wystąpienie lub brak aglutynacji (zlepiania się) erytrocytów.",
          controlSetup:
            "Pole 4 z dodatkiem izotonicznego roztworu 0,9% NaCl zamiast surowicy — wyklucza nieswoiste zlepianie się erytrocytów (pseudoaglutynację).",
          expectedConclusion:
            "Aglutynacja w obecności surowic anty-A i anty-D przy jej braku w anty-B i kontroli dowodzi obecności antygenów A i D na błonach krwinek czerwonych, co jednoznacznie wskazuje na grupę A Rh⁺ (oraz obecność przeciwciał anty-B w osoczu pacjenta).",
        },
        keyTakeaways: [
          "Tętnice płucne prowadzą krew odtlenowaną z prawej komory do płuc; żyły płucne prowadzą krew utlenowaną z płuc do lewego przedsionka.",
          "Kolejność przewodzenia w sercu: węzeł SA (rozrusznik) → przedsionki → węzeł AV (opóźnienie) → pęczek Hisa → włókna Purkinjego.",
          "MHC klasy I mają wszystkie komórki jądrzaste (rozpoznaje je Tc CD8⁺); MHC klasy II występują wyłącznie na komórkach APC (rozpoznaje je Th CD4⁺).",
          "Przeciwciała produkują wyłącznie komórki plazmatyczne z limfocytów B (nigdy limfocyty Tc), a zastrzyk z surowicy nie tworzy komórek pamięci.",
          "Konflikt Rh zagraża płodowi Rh⁺ u matki Rh⁻ poprzez małe przeciwciała klasy IgG przechodzące przez łożysko; zapobiega mu podanie IgG anty-D po pierwszym porodzie.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W każdej tętnicy płynie krew utlenowana o jasnoczerwonej barwie, ponieważ nazwa tętnica oznacza naczynie zaopatrzone w tlen.",
            correctAnswer:
              "Klasę naczynia określa wyłącznie kierunek przepływu krwi względem serca: <strong>tętnice wyprowadzają krew Z serca</strong> (pień i tętnice płucne niosą krew odtlenowaną), a <strong>żyły doprowadzają DO serca</strong> (żyły płucne niosą krew utlenowaną).",
            examinerReason:
              "Jedna z najczęstszych pułapek CKE w zadaniach Prawda/Fałsz o układzie krążenia.",
          },
          {
            wrongAnswer:
              "W konflikcie serologicznym matka z grupą krwi A Rh⁺ zagraża płodowi z grupą 0 Rh⁻ poprzez aglutynację erytrocytów przez białka anty-B.",
            correctAnswer:
              "Konflikt Rh zagraża płodowi wyłącznie wtedy, gdy <strong>matka ma czynnik Rh⁻, a płód odziedziczył po ojcu czynnik Rh⁺</strong> — przeciwciała klasy <strong>IgG</strong> matki przenikają przez łożysko i niszczą erytrocyty płodu z antygenem D.",
            examinerReason:
              "Odwrócenie ról Rh⁻ u matki i Rh⁺ u płodu lub mylenie IgG (przechodzących przez łożysko w układzie Rh) z dużymi pentamerami IgM w układzie AB0.",
          },
          {
            wrongAnswer:
              "Węzeł przedsionkowo-komorowy (AV) maksymalnie przyspiesza przejście impulsu do komór, aby przedsionki i komory kurczyły się w tej samej milisekundzie.",
            correctAnswer:
              "Węzeł AV celowo <strong>opóźnia przewodzenie impulsu</strong> (ok. 0,1 s), dzięki czemu przedsionki zdążą dokończyć skurcz i przetłoczyć resztę krwi do komór, zanim komory rozpoczną skurcz i zamkną zastawki przedsionkowo-komorowe.",
            examinerReason:
              "Niezrozumienie fizjologicznego sensu opóźnienia w węźle AV na wykresie EKG (odcinek PQ).",
          },
          {
            wrongAnswer:
              "Limfocyty cytotoksyczne Tc (CD8⁺) rozpoznają patogeny prezentowane na cząsteczkach MHC II makrofagów i wydzielają przeciwciała do krwi.",
            correctAnswer:
              "Limfocyty <strong>Tc (CD8⁺) rozpoznają antygeny na MHC klasy I</strong> zakażonych lub nowotworowych komórek jądrzastych i zabijają je bezpośrednio (perforyny/granzymy); <strong>przeciwciała wydzielają wyłącznie komórki plazmatyczne powstałe z limfocytów B</strong>.",
            examinerReason:
              "Mylenie funkcji komórek B, Th (MHC II) i Tc (MHC I) — bardzo częste w Formule 2023.",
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
            id: "bio-m6-l2-tf-2",
            type: "tf",
            statement:
              "Przecięcie nerwów współczulnych i błędnego dochodzących do serca powoduje natychmiastowe zatrzymanie skurczów mięśnia sercowego, ponieważ impuls do skurczu pochodzi z rdzenia przedłużonego.",
            isTrue: false,
            explanation:
              "Fałsz — serce wykazuje automatyzm dzięki własnemu układowi bodźcoprzewodzącemu z węzłem zatokowo-przedsionkowym (SA) na czele; układ autonomiczny jedynie moduluje częstość i siłę jego skurczów.",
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
              "Prawa komora tłoczy krew pod niskim ciśnieniem jedynie na krótką odległość do płuc (<strong>obieg mały, niski opór naczyniowy</strong>), natomiast lewa komora musi wygenerować <strong>wysokie ciśnienie skurczowe</strong>, aby pokonać znacznie większy opór naczyń obwodowych i rozprowadzić krew po całym organizmie (<strong>obieg duży</strong>).",
            rubricChecklist: [
              "wskazano pompowanie krwi przez lewą komorę do całego ciała / obiegu dużego (pod wyższym ciśnieniem / większym oporem)",
              "wskazano pompowanie krwi przez prawą komorę wyłącznie do płuc / obiegu małego (krótka droga, niższy opór)",
              "powiązano grubość mięśniówki z wielkością siły / ciśnienia potrzebnego do wypchnięcia krwi",
            ],
          },
          {
            id: "bio-m6-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Uzasadnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "W przypadku podejrzenia zakażenia tężcem u osoby niezaszczepionej w ciągu ostatnich 10 lat podaje się surowicę przeciwtężcową (antytoksynę). Uzasadnij konieczność podania surowicy zamiast samej szczepionki w stanie ostrego zagrożenia.",
            modelAnswer:
              "Surowica dostarcza <strong>gotowe przeciwciała (odporność bierna)</strong>, które natychmiast neutralizują toksynę tężcową we krwi, podczas gdy szczepionka wymaga kilkunastu dni na rozwinięcie <strong>pierwotnej odpowiedzi swoistej (odporności czynnej)</strong>, co przy szybkim działaniu neurotoksyny nastąpiłoby zbyt późno.",
            rubricChecklist: [
              "wskazano natychmiastowe działanie gotowych przeciwciał zawartych w surowicy (odporność bierna)",
              "wskazano opóźniony czas powstania własnych przeciwciał po podaniu szczepionki (odporność czynna)",
              "powiązano tempo ochrony z bezpośrednim zagrożeniem życia przez toksynę",
            ],
          },
          {
            id: "bio-m6-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wykaż znaczenie żyły wrotnej wątroby dla utrzymania homeostazy organizmu człowieka bezpośrednio po spożyciu obfitego posiłku węglowodanowo-białkowego.",
            modelAnswer:
              "<strong>Żyła wrotna wątroby</strong> kieruje krew z kosmków jelitowych (bogatą we wchłoniętą glukozę, aminokwasy i ewentualne substancje toksyczne) wprost do zatok włosowatych wątroby przed wejściem do krążenia ogólnego, co umożliwia <strong>zmagazynowanie nadmiaru glukozy jako glikogenu</strong> (stabilizacja glikemii) oraz <strong>detoksykację</strong> związków szkodliwych.",
            rubricChecklist: [
              "wskazano transport krwi z jelita cienkiego bezpośrednio do wątroby przed krążeniem ogólnym",
              "powiązano przepływ przez wątrobę z regulacją glikemii (wychwyt glukozy / synteza glikogenu) lub metabolizmem aminokwasów",
              "wskazano funkcję ochronną (detoksykację) przed rozprowadzeniem krwi po całym ciele",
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
          "Układ oddechowy i pokarmowy: wentylacja, efekt Bohra, transport CO₂, enzymy trawienne, wchłanianie i rola wątroby",
        estimatedMinutes: 21,
        examWeightLabel: "Pewniak CKE • 4–6 pkt + Atlas 3D",
        isFreePreview: false,
        figureId: "fig-fizjo-wymiana-gazowa-bohr",
        atlasDeepLink: {
          label:
            "Otwórz Atlas 3D — drzewo oskrzelowe, płuca, przepona i narządy trawienne",
          href: "/atlas",
        },
        relatedTheoryPath:
          "/theory/biologia/bio3-czesc-59-wentylacja-pluc-i-wymiana-gazowa",
        relatedChapter: {
          label: "Wentylacja płuc i wymiana gazowa (Biologia na czasie 3)",
          href: "/theory/biologia/bio3-czesc-59-wentylacja-pluc-i-wymiana-gazowa",
        },
        summary:
          "Mechanika wdechu i wydechu, podciśnienie opłucnowe, surfaktant i chemoreceptory rdzenia przedłużonego, efekt Bohra i przesunięcie chlorkowe (HCO₃⁻), enzymy trawienne wg odcinka i pH oraz drogi wchłaniania.",
        coreExplanation: [
          "<strong>Wentylacja płuc</strong> człowieka opiera się na zmianach objętości klatki piersiowej przenoszonych na elastyczną tkankę płucną przez ujemne ciśnienie w <strong>jamie opłucnej</strong>. Spokojny <strong>wdech</strong> jest aktem <strong>czynnym</strong>: skurcz przepony (spłaszcza się ku dołowi) i mięśni międzyżebrowych zewnętrznych (unoszą żebra) zwiększa objętość klatki piersiowej i jeszcze bardziej obniża ciśnienie w pęcherzykach płucnych poniżej ciśnienia atmosferycznego — powietrze zostaje zassane do płuc. Spokojny <strong>wydech</strong> jest aktem <strong>biernym</strong> wynikającym z rozkurczu tych mięśni i sprężystości płuc (głęboki wydech wymuszają mięśnie międzyżebrowe wewnętrzne i brzucha). Przebicie ściany klatki piersiowej (<strong>odma opłucnowa</strong>) wyrównuje ciśnienie w jamie opłucnej z atmosferycznym i powoduje zapadnięcie płuca. Wewnątrz pęcherzyków pneumocyty typu II wydzielają fosfolipidowo-białkowy <strong>surfaktant</strong> obniżający napięcie powierzchniowe warstewki wody, co zapobiega sklejaniu się drobnych pęcherzyków. Rytmem oddechowym steruje ośrodek oddechowy w <strong>rdzeniu przedłużonym</strong>, którego chemoreceptory reagują przede wszystkim na wzrost stężenia <strong>$\\ce{CO2}$ i jonów $\\text{H}^+$</strong> we krwi i płynie mózgowo-rdzeniowym (a dopiero przy znacznym niedotlenieniu na spadek $\\ce{O2}$).",
          "Sigmoidalna <strong>krzywa dysocjacji oksyhemoglobiny</strong> wynika z kooperatywności allosterycznej czterech podjednostek globinowych z grupami hemowymi ($\\text{Fe}^{2+}$) — przyłączenie pierwszej cząsteczki $\\ce{O2}$ ułatwia wiązanie kolejnych. W intensywnie pracujących tkankach (wzrost $p\\ce{CO2}$, spadek pH przez wzrost $\\text{H}^+$, wzrost temperatury) krzywa dysocjacji przesuwa się w <strong>prawo</strong> (<strong>efekt Bohra</strong>): przy tym samym ciśnieniu parcjalnym tlenu powinowactwo hemoglobiny do $\\ce{O2}$ maleje i krew szybciej oddaje tlen miocytom. Przeciwnie, krzywa <strong>hemoglobiny płodowej (HbF)</strong> oraz <strong>mioglobiny</strong> mięśniowej leży na <strong>lewo</strong> od HbA dorosłego — większe powinowactwo do $\\ce{O2}$ umożliwia płodowi odbieranie tlenu z krwi matki w łożysku przy niskim $p\\ce{O2}$. Dwutlenek węgla jest transportowany głównie (~70%) jako jony <strong>$\\ce{HCO3-}$</strong> w osoczu: w erytrocytach <strong>anhydraza węglanowa</strong> przyspiesza reakcję $\\ce{CO2 + H2O <=> H2CO3 <=> H+ + HCO3-}$, jony $\\ce{HCO3-}$ opuszczają krwinkę w wymianie za jony $\\ce{Cl-}$ (<strong>przesunięcie chlorkowe / efekt Hamburgera</strong>), a $\\text{H}^+$ wiąże deoksyhemoglobina; ~20% $\\ce{CO2}$ tworzy karbaminohemoglobinę z grupami $-\\text{NH}_2$ globiny, a ~10% rozpuszcza się fizycznie w osoczu.",
          "<strong>Trawienie enzymatyczne</strong> przebiega kaskadowo w ściśle określonych przedziałach pH i często wymaga aktywacji nieaktywnych <strong>proenzymów (zymogenów)</strong>. W <strong>jamie ustnej</strong> (pH ~7) <strong>$\\alpha$-amylaza ślinowa</strong> tnie skrobię i glikogen na dekstryny i maltozę. W <strong>żołądku</strong> (pH ~1,5–2,0) kwas solny (HCl) z komórek okładzinowych denaturuje białka, niszczy drobnoustroje i aktywuje nieaktywny <strong>pepsynogen → pepsynę</strong> (tnącą białka na polipeptydy), a wydzielany równocześnie czynnik wewnętrzny Castle’a chroni witaminę $\\text{B}_{12}$ dla jej późniejszego wchłonięcia. W <strong>dwunastnicy i jelicie cienkim</strong> wodorowęglany ($\\ce{HCO3-}$) z soku trzustkowego podnoszą pH do ~8,0, inaktywując pepsynę i zapewniając optimum dla enzymów trzustkowych i jelitowych: <strong>żółć</strong> produkowana przez wątrobę (magazynowana i zagęszczana w pęcherzyku żółciowym) <strong>nie zawiera żadnych enzymów</strong>, lecz dzięki solom kwasów żółciowych <strong>emulguje</strong> duże krople tłuszczu na drobne micele, zwiększając powierzchnię dla <strong>lipazy trzustkowej</strong>; błonowa <strong>enterokinaza</strong> przekształca <strong>trypsynogen → trypsynę</strong> (która aktywuje chymotrypsynogen i prokarboksypeptydazy), a amylaza i nukleazy trzustkowe kontynuują hydrolizę cukrów i kwasów nukleinowych. Ostatni etap na rąbku szczoteczkowym enterocytów prowadzą <strong>disacharydazy</strong> (maltaza, laktaza, sacharaza), <strong>aminopeptydazy/dipeptydazy</strong> i nukleotydazy.",
          "Wchłanianie gotowych monomerów przez kosmki jelitowe i mikrokosmki enterocytów kieruje produkty dwoma szlakami. Monosacharydy (glukoza, galaktoza, fruktoza), aminokwasy, jony i witaminy rozpuszczalne w wodzie trafiają do naczyń krwionośnych kosmków i przez <strong>żyłę wrotną wątroby</strong> bezpośrednio do <strong>wątroby</strong>. Natomiast produkty trawienia tłuszczów (wolne kwasy tłuszczowe i monoacyloglicerole) po wniknięciu do enterocytów są resyntetyzowane w triacyloglicerole, łączone z białkami i cholesterolem w <strong>chylomikrony</strong> i uwalniane drogą egzocytozy do <strong>naczyń chłonnych (mlecznych)</strong> kosmka — trafiają przez przewód piersiowy do lewego kąta żylnego z ominięciem pierwszego przejścia przez wątrobę. Oprócz wytwarzania żółci <strong>wątroba</strong> utrzymuje stałą glikemię (glikogenogeneza, glikogenoliza, glukoneogeneza), przekształca toksyczny amoniak w mocznik (cykl ornitynowy), syntetyzuje białka osocza (albuminy, protrombinę, fibrynogen), neutralizuje toksyny oraz magazynuje glikogen, żelazo (w ferrytynie) i witaminy A, D, E, K, $\\text{B}_{12}$.",
        ],
        comparisonMatrix: {
          title:
            "Trawienie enzymatyczne w kolejnych odcinkach przewodu pokarmowego i drogi wchłaniania",
          headers: [
            "Odcinek i optymalne pH",
            "Źródło wydzieliny",
            "Czynnik aktywujący / zymogen",
            "Aktywny enzym lub czynnik",
            "Substrat → produkt i droga wchłaniania",
          ],
          rows: [
            [
              "Jama ustna (pH ~6,8–7,2)",
              "Ślinianki",
              "Brak (wydzielana w formie aktywnej)",
              "α-amylaza ślinowa",
              "Skrobia / glikogen → dekstryny, maltoza",
            ],
            [
              "Żołądek (pH ~1,5–2,0)",
              "Gruczoły błony śluzowej żołądka",
              "HCl aktywuje pepsynogen (autokataliza)",
              "Pepsyna (+ HCl denaturujący)",
              "Białka → krótsze polipeptydy",
            ],
            [
              "Dwunastnica (pH ~7,5–8,5)",
              "Wątroba (magazyn: pęcherzyk żółciowy)",
              "Brak enzymów — działanie fizykochemiczne",
              "Sole kwasów żółciowych (żółć)",
              "Krople tłuszczu → emulsja (drobne kropelki dla lipazy)",
            ],
            [
              "Dwunastnica — białka i cukry (pH ~8)",
              "Trzustka (część zewnątrzwydzielnicza)",
              "Enterokinaza jelitowa → trypsynogen → trypsyna",
              "Trypsyna, chymotrypsyna, amylaza trzustkowa",
              "Polipeptydy → oligopeptydy; skrobia → maltoza",
            ],
            [
              "Dwunastnica — lipidy (pH ~8)",
              "Trzustka (sok trzustkowy z HCO₃⁻)",
              "Aktywność wymaga emulgacji żółcią",
              "Lipaza trzustkowa",
              "Triacyloglicerole → monoacyloglicerole + kwasy tłuszczowe (→ chylomikrony → limfa)",
            ],
            [
              "Jelito cienkie — rąbek szczoteczkowy (pH ~7,5–8)",
              "Enterocyty (błona mikrokosmków)",
              "Enzymy zakotwiczone w błonie enterocytów",
              "Maltaza, laktaza, sacharaza, aminopeptydazy",
              "Dwucukry / peptydy → glukoza, aminokwasy (→ krew → żyła wrotna)",
            ],
          ],
          caption:
            "Schemat CKE łączący przedziały pH, aktywację proenzymów oraz kierunek wchłaniania (krew wrotna vs chłonka).",
        },
        methodologyBox: {
          title:
            "Wpływ obecności żółci na szybkość trawienia tłuszczów mleka przez lipazę trzustkową in vitro",
          scenario:
            "Do dwóch probówek wlano po 5 ml pełnotłustego mleka, buforu o pH 8,2 oraz kilka kropel błękitu bromotymolowego (niebieski w środowisku zasadowym, żółty w kwaśnym). Do probówki I dodano roztwór lipazy trzustkowej oraz 1 ml roztworu soli żółciowych (emulgator), a do probówki II — tę samą objętość lipazy oraz 1 ml wody destylowanej (zamiast żółci). Obie probówki inkubowano przez 20 minut w łaźni wodnej o temperaturze 37 °C.",
          researchProblem:
            "Czy dodatek żółci przyspiesza hydrolizę tłuszczów mleka katalizowaną przez lipazę trzustkową w warunkach pH 8,2 i temperatury 37 °C?",
          hypothesis:
            "Emulgacja tłuszczów przez żółć zwiększa powierzchnię styku lipidów z lipazą trzustkową i przyspiesza uwalnianie wolnych kwasów tłuszczowych.",
          independentVariable:
            "Obecność lub brak soli kwasów żółciowych w mieszaninie reakcyjnej.",
          dependentVariable:
            "Czas zmiany zabarwienia wskaźnika pH (z niebieskiego na żółty) odzwierciedlający szybkość zakwaszenia środowiska przez uwalniane kwasy tłuszczowe.",
          controlSetup:
            "Probówka II bez dodatku żółci (z wodą destylowaną wyrównującą objętość) oraz opcjonalnie probówka III z samą żółcią i wodą zamiast lipazy (wyklucza bezpośrednie trawienie tłuszczów przez żółć).",
          expectedConclusion:
            "W probówce z żółcią i lipazą zmiana barwy na żółtą następuje znacznie szybciej niż w próbie z samą lipazą (a w próbie z samą żółcią bez lipazy w ogóle nie zachodzi), co dowodzi nieenzymatycznej roli żółci polegającej na emulgacji tłuszczów.",
        },
        keyTakeaways: [
          "Efekt Bohra (spadek pH / wzrost pCO₂ / wzrost temperatury) przesuwa krzywą wiązania hemoglobiny w PRAWO = mniejsze powinowactwo = intensywniejsze oddawanie O₂ tkankom.",
          "Hemoglobina płodowa (HbF) i mioglobina mają krzywą przesuniętą w LEWO względem HbA, dzięki czemu płód odbiera tlen od krwi matki przy niskim pO₂ w łożysku.",
          "Żółć produkowana w wątrobie i zagęszczana w pęcherzyku żółciowym nie zawiera enzymów trawiennych — sole kwasów żółciowych wyłącznie emulgują tłuszcze.",
          "Ośrodek oddechowy w rdzeniu przedłużonym przyspiesza wentylację przede wszystkim w odpowiedzi na wzrost pCO₂ i spadek pH (H⁺) krwi.",
          "Cukry proste i aminokwasy wchłaniane są do naczyń krwionośnych (żyłą wrotną do wątroby), a resyntetyzowane tłuszcze jako chylomikrony trafiają do naczyń chłonnych (limfy).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Hemoglobina płodowa (HbF) ma krzywą dysocjacji przesuniętą w prawo względem hemoglobiny matki (HbA), co ułatwia matce oddawanie tlenu przez łożysko.",
            correctAnswer:
              "Krzywa dysocjacji <strong>HbF leży na LEWO</strong> od krzywej HbA matki — oznacza to <strong>większe powinowactwo HbF do tlenu</strong>, dzięki czemu płód skutecznie odbiera $\\ce{O2}$ od krwi matki na granicy łożyska przy niskim ciśnieniu parcjalnym.",
            examinerReason:
              "Odwrócenie kierunku krzywej powinowactwa do tlenu — jedno z klasycznych zadań z analizy wykresów w CKE.",
          },
          {
            wrongAnswer:
              "Żółć wydzielana przez pęcherzyk żółciowy zawiera lipazę żółciową rozkładającą tłuszcze na glicerol i kwasy tłuszczowe.",
            correctAnswer:
              "Żółć powstaje w <strong>wątrobie</strong> (w pęcherzyku jest tylko magazynowana i zagęszczana) i <strong>nie zawiera żadnego enzymu</strong> — obecne w niej sole kwasów żółciowych wyłącznie <strong>emulgują tłuszcze</strong> na drobne kropelki, zwiększając powierzchnię dostępu dla lipazy trzustkowej.",
            examinerReason:
              "Błędne przypisanie pęcherzykowi żółciowemu produkcji żółci oraz przypisanie żółci hydrolizy wiązań estrowych.",
          },
          {
            wrongAnswer:
              "Podczas wysiłku fizycznego głównym bodźcem pobudzającym ośrodek oddechowy w rdzeniu przedłużonym do szybszego oddychania jest niewielki spadek ciśnienia tlenu we krwi tętniczej.",
            correctAnswer:
              "Głównym bodźcem regulującym wentylację przez chemoreceptory rdzenia przedłużonego jest <strong>wzrost stężenia $\\ce{CO2}$ (i jonów $\\text{H}^+$ / spadek pH)</strong> we krwi i płynie mózgowo-rdzeniowym; spadek $\\ce{O2}$ działa pobudzająco dopiero przy silnej hipoksji.",
            examinerReason:
              "Pomylenie głównego fizjologicznego sygnału kontroli oddychania ($\\ce{CO2}/\\text{H}^+$ vs $\\ce{O2}$).",
          },
          {
            wrongAnswer:
              "Wszystkie wchłonięte w jelicie cienkim składniki pokarmowe — glukoza, aminokwasy oraz chylomikrony tłuszczowe — płyną żyłą wrotną prosto do wątroby.",
            correctAnswer:
              "Do naczyń krwionośnych i <strong>żyły wrotnej wątroby</strong> trafiają monosacharydy i aminokwasy, natomiast duże cząsteczki <strong>chylomikronów</strong> są wchłaniane do <strong>naczyń chłonnych (mlecznych)</strong> kosmków i trafiają do krążenia żylnego z ominięciem wątroby.",
            examinerReason:
              "Pominięcie odrębnej drogi limfatycznej wchłaniania lipidów w jelicie cienkim.",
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
            id: "bio-m6-l3-tf-2",
            type: "tf",
            statement:
              "W erytrocytach płucnych i tkankowych głównym białkiem wiążącym bezpośrednio większość transportowanego dwutlenku węgla (ok. 70%) jest żelazo hemu hemoglobiny.",
            isTrue: false,
            explanation:
              "Fałsz — ok. 70% CO₂ krąży w osoczu jako jony wodorowęglanowe (HCO₃⁻) wytwarzane z udziałem anhydrazy węglanowej (przesunięcie chlorkowe), a ok. 20% wiąże się z grupami aminowymi globiny (nie z żelazem hemu!).",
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
              "Wzrost ciśnienia parcjalnego $\\ce{CO2}$ i spadek pH krwi (wzrost stężenia $\\text{H}^+$) w pracującym mięśniu zmieniają konformację przestrzenną białka hemoglobiny (<strong>efekt Bohra</strong>), zmniejszając jej powinowactwo do tlenu (<strong>przesunięcie krzywej dysocjacji w prawo</strong>) i przyspieszając dysocjację $\\ce{O2}$ do miocytów.",
            rubricChecklist: [
              "powiązano wzrost CO₂ i/lub spadek pH ze zmianą konformacji / spadkiem powinowactwa hemoglobiny do O₂",
              "odniesiono się do efektu Bohra lub przesunięcia krzywej dysocjacji w prawo",
              "wskazano skutek: szybsze uwalnianie / oddawanie O₂ w kapilarach pracujących mięśni",
            ],
          },
          {
            id: "bio-m6-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wykaż znaczenie wydzielania surfaktantu przez pneumocyty typu II dla utrzymania prawidłowej wymiany gazowej u noworodków i dorosłych.",
            modelAnswer:
              "<strong>Surfaktant</strong> obniża napięcie powierzchniowe warstewki wody pokrywającej wewnętrzną ścianę pęcherzyków płucnych, co <strong>zapobiega ich sklejaniu i zapadaniu się podczas wydechu</strong> (oraz zmniejsza pracę mięśni oddechowych na ich ponowne rozprężenie), utrzymując drożną i dużą powierzchnię wymiany gazowej.",
            rubricChecklist: [
              "wskazano obniżenie napięcia powierzchniowego płynu w pęcherzykach płucnych",
              "wskazano zapobieganie zapadaniu się / sklejaniu pęcherzyków podczas wydechu",
              "powiązano to z utrzymaniem pełnej powierzchni wymiany gazowej (lub łatwiejszą wentylacją)",
            ],
          },
          {
            id: "bio-m6-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–1 pkt",
            prompt:
              "Porównaj warunki aktywacji oraz pH działania pepsyny w żołądku i trypsyny w dwunastnicy.",
            modelAnswer:
              "Pepsyna powstaje z <strong>pepsynogenu aktywowanego przez kwas solny (HCl)</strong> i działa w <strong>środowisku silnie kwaśnym (pH ok. 1,5–2)</strong>, natomiast trypsyna powstaje z <strong>trypsynogenu aktywowanego przez enterokinazę</strong> błony śluzowej jelita i wymaga <strong>środowiska lekko zasadowego (pH ok. 8)</strong> zapewnianego przez jony $\\ce{HCO3-}$ soku trzustkowego.",
            rubricChecklist: [
              "wskazano aktywację pepsynogenu przez HCl vs trypsynogenu przez enterokinazę",
              "porównano pH działania (silnie kwaśne ~2 w żołądku vs zasadowe ~8 w dwunastnicy)",
              "użyto konstrukcji porównawczej zestawiającej oba enzymy",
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
          "Układ wydalniczy: nefron (sieć dziwna), filtracja kłębuszkowa, resorpcja kanalikowa, pętla Henlego oraz regulacja ADH i RAAS",
        estimatedMinutes: 19,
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
          label:
            "Budowa i funkcjonowanie układu moczowego (Biologia na czasie 3)",
          href: "/theory/biologia/bio3-czesc-98-budowa-i-funkcjonowanie-ukladu-moczowego",
        },
        summary:
          "Hemodynamika sieci dziwnej tętniczo-tętniczej nefronu, skład moczu pierwotnego vs ostatecznego, obowiązkowa resorpcja i sekrecja w kanaliku I rzędu, wzmacniacz przeciwprądowy pętli Henlego oraz kontrola hormonalna ADH i układu RAA (aldosteron).",
        coreExplanation: [
          "Podstawową jednostką strukturalno-czynnościową nerki jest <strong>nefron</strong>, rozciągający się między korą a rdzeniem nerki. Krew wpływa do ciałka nerkowego przez <strong>tętniczkę doprowadzającą</strong> o wyraźnie większej średnicy, przepływa przez kłębuszek naczyń włosowatych — tzw. <strong>sieć dziwną tętniczo-tętniczą</strong> (<em>rete mirabile</em>, ponieważ między dwiema tętniczkami znajdują się kapilary) — i odpływa znacznie węższą <strong>tętniczką odprowadzającą</strong>. Różnica średnic naczyń wytwarza w kapilarach kłębuszka bardzo wysokie <strong>ciśnienie hydrostatyczne</strong>, które pokonuje ciśnienie onkotyczne białek osocza i ciśnienie w torebce Bowmana, napędzając nieselektywną <strong>ultrafiltrację</strong> osocza przez barierę filtracyjną (śródbłonek kapilar z porami, błona podstawna, wypustki podocytów). Powstaje ok. <strong>180 l/dobę moczu pierwotnego</strong> izoosmotycznego z osoczem: zawiera on wodę, jony, mocznik, kwas moczowy, kreatyninę oraz <strong>glukozę i aminokwasy w takim samym stężeniu jak w osoczu</strong>, nie zawiera natomiast dużych białek osocza ani elementów morfotycznych krwi. Tętniczka odprowadzająca rozpada się następnie na drugą sieć kapilar oplatających kanaliki nerkowe (w tym naczynia proste <em>vasa recta</em> wokół pętli Henlego).",
          "Przesącz z torebki Bowmana wpływa do <strong>kanalika krętego I rzędu (proksymalnego)</strong> w korze nerki, którego komórki nabłonka mają gęsty rąbek <strong>mikrokosmków</strong> (zwiększających powierzchnię) oraz niezwykle liczne <strong>mitochondria</strong> dostarczające ATP. Zachodzi tu obowiązkowa <strong>resorpcja zwrotna</strong>: za pomocą aktywnego transportu (m.in. kotransporterów SGLT z $\\text{Na}^+$) odzyskiwane jest <strong>100% przefiltrowanej glukozy i aminokwasów</strong> (przekroczenie progu nerkowego ~180 mg/dl w cukrzycy powoduje obecność glukozy w moczu ostatecznym — glukozurię), większość jonów $\\text{Na}^+$, $\\text{Cl}^-$, $\\ce{HCO3-}$ oraz ok. 65–70% wody na drodze osmozy. Równolegle z krwi oplatających naczyń włosowatych do światła kanalika zachodzi aktywna <strong>sekrecja kanalikowa</strong> — usuwanie jonów $\\text{H}^+$, $\\text{NH}_4^+$, kreatyniny i metabolitów leków (np. penicyliny), co stabilizuje pH krwi.",
          "Zagęszczanie moczu zachodzi dzięki <strong>pętli Henlego</strong> wnikającej w głąb rdzenia nerki na zasadzie <strong>wzmacniacza przeciwprądowego</strong>. Ramię zstępujące pętli jest przepuszczalne dla wody, ale nieprzepuszczalne dla jonów — woda wypływa osmotycznie do hiperosmotycznego rdzenia, silnie zagęszczając płyn wewnątrz kanalika. Przeciwnie, ramię wstępujące (szczególnie część gruba) jest <strong>nieprzepuszczalne dla wody</strong>, lecz aktywnie wypompowuje jony <strong>$\\text{Na}^+$ i $\\text{Cl}^-$</strong> (z udziałem ATP) do tkanki śródmiąższowej rdzenia, budując narastający ku wierzchołkowi brodawek nerkowych gradient hiperosmotyczny (wspomagany dodatkowo recyrkulacją mocznika z kanalika zbiorczego). Im dłuższa pętla Henlego (np. u gryzoni pustynnych — skoczka pustynnego w porównaniu z bobrem wodnym), tym wyższy gradient osmotyczny w rdzeniu i większa zdolność oszczędzania wody.",
          "Ostateczne dostosowanie objętości i składu <strong>moczu ostatecznego</strong> (~1,5 l/dobę; bez glukozy, aminokwasów i białek, z mocznikiem, kreatyniną i nadmiarem jonów) zachodzi w <strong>kanaliku krętym II rzędu (dystalnym)</strong> i <strong>kanaliku zbiorczym</strong> pod ścisłą kontrolą dwóch hormonów. Gdy wzrasta osmolarność krwi (odwodnienie), podwzgórze syntetyzuje, a tylny płat przysadki uwalnia <strong>wazopresynę (ADH)</strong>, która stymuluje wbudowanie kanałów wodnych — <strong>akwaporyn-2 (AQP2)</strong> — w błonę szczytową komórek kanalików zbiorczych; woda wypływa osmotycznie do hiperosmotycznego rdzenia, zmniejszając objętość moczu i silnie go zagęszczając (etanol hamuje uwalnianie ADH, wywołując wielomocz). Z kolei spadek ciśnienia tętniczego lub objętości krwi w tętniczce doprowadzającej pobudza aparat przykłębuszkowy do wydzielania enzymu <strong>reniny</strong>, uruchamiającego <strong>układ RAA (renina–angiotensyna–aldosteron)</strong>: angiotensynogen → angiotensyna I → angiotensyna II (zwęża naczynia krwionośne i stymuluje korę nadnerczy do wydzielania <strong>aldosteronu</strong>). <strong>Aldosteron</strong> w kanaliku dystalnym i zbiorczym nasila wchłanianie zwrotne jonów <strong>$\\text{Na}^+$</strong> (wraz z osmotycznie towarzyszącą wodą, co podnosi ciśnienie krwi) oraz zwiększa wydalanie jonów <strong>$\\text{K}^+$</strong>.",
        ],
        comparisonMatrix: {
          title:
            "Przegląd procesów fizjologicznych w kolejnych odcinkach nefronu i kanalika zbiorczego",
          headers: [
            "Odcinek nefronu",
            "Główny proces fizjologiczny",
            "Przepuszczalność dla H₂O / udział ATP",
            "Los glukozy, Na⁺ i mocznika",
            "Czynnik regulujący / adaptacja",
          ],
          rows: [
            [
              "Kłębuszek nerkowy i torebka Bowmana",
              "Ultrafiltracja (powstanie ~180 l/d moczu pierwotnego)",
              "Swobodna filtracja wody i drobnocząsteczkowych substancji (ciśnienie hydrostatyczne)",
              "Glukoza, AA, Na⁺ i mocznik przechodzą do przesączu; białka i krwinki zostają we krwi",
              "Szersza tętniczka doprowadzająca vs węższa odprowadzająca (sieć dziwna)",
            ],
            [
              "Kanalik kręty I rzędu (proksymalny)",
              "Obowiązkowa resorpcja zwrotna oraz sekrecja kanalikowa",
              "Swobodna dla H₂O (~65–70% wchłaniane osmotycznie); intensywne zużycie ATP",
              "100% glukozy i AA odzyskane aktywnie (SGLT); wydalanie H⁺ i leków",
              "Mikrokosmki i liczne mitochondria w nabłonku kanalika",
            ],
            [
              "Ramię zstępujące pętli Henlego",
              "Pasywne zagęszczanie przesączu",
              "Przepuszczalne dla wody, nieprzepuszczalne dla Na⁺/Cl⁻ (bez ATP)",
              "Woda odpływa do hiperosmotycznego rdzenia nerki",
              "Długość pętli wyznacza maksymalną osmolarność rdzenia",
            ],
            [
              "Ramię wstępujące pętli Henlego",
              "Rozcieńczanie przesączu i budowa gradientu rdzenia",
              "Nieprzepuszczalne dla wody; aktywny transport jonów (ATP)",
              "Aktywne pompowanie Na⁺ i Cl⁻ do tkanki śródmiąższowej rdzenia",
              "Tworzy razem z ramieniem zstępującym wzmacniacz przeciwprądowy",
            ],
            [
              "Kanalik kręty II rzędu (dystalny)",
              "Regulowana resorpcja jonów i sekrecja K⁺ / H⁺",
              "Zmienna przepuszczalność; aktywna wymiana jonowa (ATP)",
              "Wchłanianie Na⁺ w zamian za wydalanie K⁺; regulacja równowagi kwasowo-zasadowej",
              "Aldosteron (z kory nadnerczy w ramach układu RAA)",
            ],
            [
              "Kanalik zbiorczy",
              "Ostateczne zagęszczenie i uformowanie moczu (~1,5 l/d)",
              "Zależna od akwaporyn-2 (AQP2) wbudowywanych pod wpływem hormonu",
              "Odzysk wody w odwodnieniu; częściowa recyrkulacja mocznika w rdzeniu",
              "Wazopresyna — ADH (z tylnego płata przysadki)",
            ],
          ],
          caption:
            "Zestawienie wymagane do zadań CKE z analizy stężeń (osocze vs mocz pierwotny vs mocz ostateczny) oraz regulacji hormonalnej.",
        },
        methodologyBox: {
          title:
            "Wpływ objętości i osmolarności wypitego płynu na diurezę oraz gęstość moczu u człowieka",
          scenario:
            "Trzem grupom zdrowych, dobrze nawodnionych ochotników o zbliżonej masie ciała podano na czczo do wypicia: grupie I — 1000 ml czystej wody źródlanej (płyn hipotoniczny), grupie II — 1000 ml izotonicznego roztworu 0,9% NaCl, a grupie III — 100 ml stężonego roztworu hipertonicznego. Przez kolejne 3 godziny mierzono objętość oraz osmolarność wydalanego moczu.",
          researchProblem:
            "Jak wypicie dużej objętości czystej wody (płynu hipotonicznego) w porównaniu z roztworem izotonicznym i hipertonicznym wpływa na objętość i zagęszczenie wydalanego moczu?",
          hypothesis:
            "Wypicie 1000 ml czystej wody obniża osmolarność osocza i hamuje wydzielanie wazopresyny (ADH), co zwiększa objętość wydalanego rozcieńczonego moczu w porównaniu z grupą pijącą roztwór izotoniczny.",
          independentVariable:
            "Osmolarność i objętość wypitego płynu (hipotoniczna woda vs izotoniczny 0,9% NaCl vs płyn hipertoniczny).",
          dependentVariable:
            "Objętość (ml) oraz osmolarność / ciężar właściwy moczu ostatecznego zebranego w ciągu 3 godzin.",
          controlSetup:
            "Grupa II przyjmująca taką samą objętość (1000 ml) izotonicznego roztworu 0,9% NaCl (niezmieniającego osmolarności osocza), w tych samych warunkach spoczynkowych i bez innych napojów/posiłków.",
          expectedConclusion:
            "Po wypiciu czystej wody spadek osmolarności krwi hamuje uwalnianie ADH z przysadki (spadek liczby akwaporyn-2 w kanalikach zbiorczych), powodując szybką diurezę wodną i oddanie dużej ilości rozcieńczonego moczu; po płynie hipertonicznym wzrost ADH silnie zagęszcza mocz.",
        },
        keyTakeaways: [
          "Mocz pierwotny zdrowego człowieka (~180 l/d) zawiera glukozę i aminokwasy w stężeniu osoczowym (brak dużych białek); mocz ostateczny (~1,5 l/d) nie zawiera ani glukozy, ani białek.",
          "Szersza tętniczka doprowadzająca i węższa odprowadzająca w sieci dziwnej kłębuszka zapewniają wysokie ciśnienie hydrostatyczne napędzające ultrafiltrację.",
          "Ramię zstępujące pętli Henlego przepuszcza wodę, natomiast ramię wstępujące jest nieprzepuszczalne dla wody i aktywnie pompuje Na⁺ i Cl⁻ do rdzenia nerki.",
          "Wazopresyna (ADH) zwiększa wbudowanie akwaporyn-2 w kanalikach zbiorczych — ZMNIEJSZA objętość moczu i go zagęszcza (alkohol hamuje ADH).",
          "Układ RAA (renina → angiotensyna II → aldosteron z kory nadnerczy) uruchamia się przy spadku ciśnienia krwi, nasilając resorpcję Na⁺ (i wody) oraz wydalanie K⁺.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W moczu pierwotnym zdrowego człowieka znajduje się już dużo mocznika oraz brak jakichkolwiek cząsteczek glukozy i aminokwasów.",
            correctAnswer:
              "Filtracja w kłębuszku zależy od wielkości cząsteczek i ciśnienia — dlatego <strong>glukoza i aminokwasy swobodnie przechodzą do moczu pierwotnego</strong>, a zostają w 100% odzyskane dopiero w drodze <strong>aktywnego transportu zwrotnego w kanaliku I rzędu</strong>.",
            examinerReason:
              "Pomylenie składu moczu pierwotnego (który zawiera glukozę i aminokwasy) z moczem ostatecznym (z którego są już wchłonięte zwrotnie).",
          },
          {
            wrongAnswer:
              "Wazopresyna (ADH) zwiększa filtrację kłębuszkową i ilość wydalanego moczu, aby oczyścić organizm z nadmiaru wody.",
            correctAnswer:
              "<strong>Wazopresyna (hormon antydiuretyczny) zatrzymuje wodę w organizmie</strong> — zwiększa przepuszczalność ścian kanalików zbiorczych dla wody (przez akwaporyny-2), co <strong>ZMNIEJSZA objętość moczu ostatecznego</strong> i zwiększa jego zagęszczenie.",
            examinerReason:
              "Odwrócenie działania ADH (diureza vs antydiureza).",
          },
          {
            wrongAnswer:
              "Ramię wstępujące pętli Henlego jest bardzo przepuszczalne dla wody i aktywnie transportuje ją za pomocą ATP do rdzenia nerki.",
            correctAnswer:
              "Woda w nerkach nigdy nie jest pompowana bezpośrednio przez ATP (przemieszcza się wyłącznie osmotycznie!); <strong>ramię wstępujące pętli Henlego jest nieprzepuszczalne dla wody</strong>, a aktywnie (z udziałem ATP) pompuje jony <strong>$\\text{Na}^+$ i $\\text{Cl}^-$</strong>.",
            examinerReason:
              "Podwójny błąd: przypisanie transportu aktywnego wodzie oraz pomylenie przepuszczalności ramienia zstępującego i wstępującego pętli Henlego.",
          },
          {
            wrongAnswer:
              "Aldosteron jest hormonem przysadki mózgowej hamującym wchłanianie sodu w kanaliku proksymalnym.",
            correctAnswer:
              "<strong>Aldosteron jest hormonem steroidowym kory nadnerczy</strong> (regulowanym przez układ RAA), który w <strong>kanaliku krętym II rzędu i zbiorczym</strong> nasila <strong>zwrotne wchłanianie $\\text{Na}^+$</strong> (i wody) oraz wydalanie $\\text{K}^+$.",
            examinerReason:
              "Mylenie miejsca syntezy (kora nadnerczy vs przysadka) oraz kierunku działania aldosteronu na sód i potas.",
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
            id: "bio-m6-l4-tf-2",
            type: "tf",
            statement:
              "U pacjenta z uszkodzoną błoną podstawną i podocytami kłębuszka nerkowego w moczu mogą pojawić się białka osocza (białkomocz), ponieważ bariera filtracyjna traci selektywność wielkościową i ładunkową.",
            isTrue: true,
            explanation:
              "Prawda — prawidłowo funkcjonująca bariera kłębuszkowa (pory śródbłonka, błona podstawna, szczeliny między wypustkami podocytów) zatrzymuje duże białka osocza (np. albuminy) we krwi; jej uszkodzenie prowadzi do białkomoczu.",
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
              "Bardzo długa <strong>pętla Henlego</strong> w rdzeniu nerki wytwarza znacznie wyższy <strong>gradient hiperosmotyczny</strong> w tkance śródmiąższowej rdzenia, co umożliwia intensywniejsze <strong>zwrotne odzyskiwanie wody (resorpcję)</strong> z kanalików zbiorczych i wydalanie ekstremalnie małej objętości silnie zagęszczonego moczu na pustyni.",
            rubricChecklist: [
              "powiązano długość pętli Henlego z większym gradientem osmotycznym w rdzeniu nerki",
              "wskazano intensywniejsze wchłanianie zwrotne (resorpcję) wody z kanalików zbiorczych",
              "wskazano efekt przystosowawczy: wydalanie bardziej zagęszczonego moczu i oszczędzanie wody",
            ],
          },
          {
            id: "bio-m6-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wykaż związek między obecnością licznych mikrokosmków i mitochondriów w komórkach kanalika krętego I rzędu a zachodzącymi w nim procesami fizjologicznymi.",
            modelAnswer:
              "Liczne <strong>mikrokosmki</strong> maksymalizują powierzchnię chłonną błony komórkowej dla szybkiej resorpcji zwrotnej glukozy, aminokwasów, jonów i wody, natomiast liczne <strong>mitochondria dostarczają ATP</strong> niezbędnego dla pomp jonowych (np. $\\text{Na}^+/\\text{K}^+$-ATPazy) napędzających aktywną resorpcję i sekrecję kanalikową.",
            rubricChecklist: [
              "powiązano mikrokosmki ze zwiększeniem powierzchni kontaktu / chłonnej dla resorpcji zwrotnej",
              "powiązano liczne mitochondria z produkcją ATP dla transportu aktywnego",
              "podano konkretne substancje transportowane aktywnie (np. glukoza, aminokwasy, Na⁺, sekrecja jonów)",
            ],
          },
          {
            id: "bio-m6-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Uzasadnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Po znacznej utracie krwi spada ciśnienie tętnicze w tętniczce doprowadzającej kłębuszka nerkowego. Uzasadnij, w jaki sposób aktywacja układu RAA (renina–angiotensyna–aldosteron) pomaga przywrócić prawidłowe ciśnienie krwi.",
            modelAnswer:
              "Spadek ciśnienia pobudza wydzielanie <strong>reniny</strong>, prowadząc do powstania <strong>angiotensyny II</strong> (zwężającej naczynia krwionośne) oraz wydzielenia <strong>aldosteronu</strong> z kory nadnerczy; aldosteron nasila <strong>zwrotne wchłanianie jonów $\\text{Na}^+$ i osmotycznie wody</strong> w kanaliku II rzędu i zbiorczym, co zwiększa objętość krwi krążącej i podnosi ciśnienie tętnicze.",
            rubricChecklist: [
              "wskazano kaskadę RAA: renina → angiotensyna II → aldosteron",
              "wskazano nasilenie zwrotnej resorpcji jonów Na⁺ (i towarzyszącej wody) pod wpływem aldosteronu (oraz skurcz naczyń przez angiotensynę II)",
              "powiązano wzrost objętości krwi krążącej ze wzrostem ciśnienia tętniczego",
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
