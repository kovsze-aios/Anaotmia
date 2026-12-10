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

export const BIO_MODULY_1_2: SportNotesModule[] = [
  {
    id: "bio-mod-1",
    title: "Moduł 1: Strategia CKE i Metodologia Badań",
    isFreePreview: true,
    lessons: [
      makeBioLesson({
        id: "bio-m1-l1",
        title:
          "Czasowniki operacyjne CKE: Wykaż, Wyjaśnij, Uzasadnij, Określ i Porównaj",
        estimatedMinutes: 19,
        examWeightLabel: "Pewniak CKE • 8–14 pkt w każdym arkuszu",
        isFreePreview: true,
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-1-metodyka-badan-biologicznych",
        relatedChapter: {
          label: "Metodyka badań biologicznych (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-1-metodyka-badan-biologicznych",
        },
        summary:
          "Dekodowanie klucza oceniania CKE w zadaniach otwartych: precyzyjny dobór długości i struktury wypowiedzi dla czasowników Wyjaśnij, Wykaż, Uzasadnij, Określ oraz Porównaj.",
        coreExplanation: [
          "W arkuszach CKE z biologii na poziomie rozszerzonym egzaminator nie ocenia samej znajomości haseł, lecz kompletność rozumowania. Najwyżej punktowane polecenie <strong>„Wyjaśnij”</strong> wymaga zbudowania pełnego, trzyogniwowego łańcucha <strong>Przyczyna → Mechanizm → Skutek</strong>. Jeżeli podasz wyłącznie warunek początkowy (np. wzrost temperatury) i końcowy efekt (spadek tempa reakcji), pomijając ogniwo pośrednie na poziomie molekularnym lub fizjologicznym (np. rozerwanie wiązań stabilizujących strukturę III-rzędową enzymu i zmianę konformacji centrum aktywnego), otrzymasz 0 pkt mimo merytorycznie poprawnego wniosku.",
          "Czasownik <strong>„Wykaż”</strong> nakazuje udowodnić z góry podaną tezę poprzez bezpośrednie przywołanie dowodu ze źródła (danych liczbowych z tabeli, przebiegu krzywej, schematu anatomicznego lub opisu tekstu źródłowego) i logiczne powiązanie go z tezą zadania. Przykładowo wykazując związek budowy z funkcją (np. silnie pofałdowanej wewnętrznej błony mitochondrium z wydajnością syntezy ATP), należy wskazać cechę strukturalną (zwiększenie powierzchni błony) oraz jej bezpośrednią konsekwencję funkcjonalną (możliwość wbudowania większej liczby kompleksów łańcucha oddechowego i syntaz ATP).",
          "Polecenie <strong>„Uzasadnij”</strong> najczęściej następuje po wyborze wariantu (np. „Wybierz A albo B i uzasadnij swój wybór”) lub ocenie stwierdzenia. Aby zdobyć punkt, nie wystarczy powtórzyć wybranej opcji własnymi słowami — musisz wskazać <strong>cechę rozstrzygającą</strong> wynikającą z danych albo przedstawić kontrargument wykluczający pozostałe możliwości. Z kolei przy wielopunktowych zadaniach „Uzasadnij, że…” każda podana cecha powinna prowadzić do wykazania słuszności postawionego twierdzenia bez mieszania faktów niezwiązanych z kryterium z polecenia.",
          "Czasownik <strong>„Porównaj”</strong> wymaga zestawienia co najmniej dwóch obiektów lub procesów względem <strong>jednego, wspólnego kryterium</strong> w jednej spójnej wypowiedzi z użyciem łącznika kontrastującego („podczas gdy”, „natomiast”, „w przeciwieństwie do”). Opisanie cechy wyłącznie jednego obiektu — nawet absolutnie prawdziwe — skutkuje automatycznym 0 pkt, ponieważ egzaminator nie ma prawa dopowiadać analogicznej informacji dla drugiego obiektu.",
          "Czasowniki krótkiej odpowiedzi: <strong>„Podaj”</strong>, <strong>„Wymień”</strong> oraz <strong>„Określ”</strong> wymagają zwięzłości i precyzji terminologicznej. W kluczu CKE obowiązuje zasada dyskwalifikacji za błąd merytoryczny w odpowiedzi nadmiarowej: jeśli uczeń przy poleceniu „Podaj nazwę organellum” napisze poprawną nazwę, lecz dopisze błędny komentarz o jego funkcji, cała odpowiedź zostaje oceniona na 0 pkt. Stosuj również ścisłe dystynkcje pojęciowe: <strong>cytozol</strong> (faza płynna) vs <strong>cytoplazma</strong> (cytozol + organella poza jądrem), <strong>błona komórkowa</strong> vs <strong>ściana komórkowa</strong> oraz <strong>oddychanie komórkowe</strong> vs <strong>wymiana gazowa</strong>.",
        ],
        comparisonMatrix: {
          title: "Matryca decyzyjna czasowników operacyjnych CKE",
          headers: [
            "Czasownik CKE",
            "Wymagana struktura odpowiedzi",
            "Źródło argumentu",
            "Najczęstsza pułapka (0 pkt)",
          ],
          rows: [
            [
              "Wyjaśnij",
              "3 ogniwa: Przyczyna → Mechanizm → Skutek",
              "Wiedza biologiczna + kontekst zadania",
              "Przeskok od przyczyny wprost do skutku bez podania mechanizmu",
            ],
            [
              "Wykaż",
              "Dowód ze źródła + powiązanie logiczne z tezą",
              "Tabela, wykres, schemat lub tekst źródłowy",
              "Ogólna definicja z podręcznika bez odwołania do danych w zadaniu",
            ],
            [
              "Uzasadnij",
              "Wskazanie cechy rozstrzygającej lub wykluczającej",
              "Kryterium biologiczne / wynik doświadczenia",
              "Parafraza tezy lub powtórzenie wybranej odpowiedzi",
            ],
            [
              "Porównaj",
              "Obiekt A (cecha X) + natomiast + Obiekt B (cecha X)",
              "Wspólne kryterium (np. budulec, kierunek, produkt)",
              "Opisanie tylko jednego obiektu albo zestawienie różnych kategorii cech",
            ],
            [
              "Określ / Podaj",
              "Krótka, precyzyjna nazwa lub kierunek zależności",
              "Bezpośredni odczyt lub termin kluczowy",
              "Nadmiarowe dopiski z błędem merytorycznym lub brak określenia kierunku",
            ],
          ],
          caption:
            "Stosuj strukturę dopasowaną dokładnie do czasownika z początku polecenia — długość wypowiedzi nie zastępuje brakującego ogniwa logicznego.",
        },
        methodologyBox: {
          title:
            "Wzorzec CKE: Konstrukcja odpowiedzi przyczynowo-skutkowej w doświadczeniu enzymatycznym",
          scenario:
            "Uczniowie badali szybkość rozkładu nadtlenku wodoru przez katalazę z wątroby w temperaturach 20 °C, 37 °C oraz 80 °C przy stałym pH = 7,0. W temperaturze 80 °C nie zaobserwowano wydzielania pęcherzyków tlenu.",
          researchProblem:
            "Wpływ temperatury na aktywność katalityczną katalazy wątrobowej (lub: Czy temperatura wpływa na szybkość rozkładu H₂O₂ przez katalazę?).",
          hypothesis:
            "Wzrost temperatury do wartości powyżej optimum termicznego powoduje spadek aktywności katalitycznej katalazy.",
          independentVariable:
            "Temperatura inkubacji układu reakcyjnego (20 °C, 37 °C, 80 °C).",
          dependentVariable:
            "Szybkość rozkładu H₂O₂ mierzona objętością lub tempem wydzielania pęcherzyków O₂.",
          controlSetup:
            "Kontrola negatywna z buforem i H₂O₂ bez dodatku katalazy (sprawdzenie spontanicznego rozpadu substratu); stałe pH, stężenie H₂O₂ i masa tkanki.",
          expectedConclusion:
            "W 80 °C zachodzi termiczna denaturacja białka enzymatycznego (rozerwanie słabych wiązań utrzymujących strukturę III-rzędową), co zmienia kształt centrum aktywnego i uniemożliwia wiązanie H₂O₂.",
        },
        keyTakeaways: [
          "„Wyjaśnij” bez ogniwa pośredniego (mechanizmu molekularnego lub fizjologicznego) otrzymuje 0 pkt mimo trafnego wniosku końcowego.",
          "„Porównaj” musi zestawiać tę samą kategorię cechy dla obiektu A i obiektu B w jednej odpowiedzi z użyciem spójnika kontrastującego.",
          "„Wykaż” i „Uzasadnij” wymagają podania konkretnego dowodu z wykresu, tabeli lub schematu zamiast ogólników podręcznikowych.",
          "Przy „Określ / Podaj / Wymień” pisz maksymalnie zwięźle — błędny dopisek poboczny unieważnia nawet poprawną część odpowiedzi.",
          "Pilnuj ścisłego nazewnictwa CKE: cytozol ≠ cytoplazma, ściana ≠ błona komórkowa, oddychanie komórkowe ≠ wymiana gazowa.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Enzym przestał katalizować reakcję w 78 °C, ponieważ wysoka temperatura go zniszczyła.",
            correctAnswer:
              "W temperaturze 78 °C następuje rozerwanie słabych wiązań stabilizujących <strong>strukturę III-rzędową białka</strong> (<strong>denaturacja</strong> enzymu), co zmienia kształt <strong>centrum aktywnego</strong> i uniemożliwia wiązanie substratu.",
            examinerReason:
              "Potoczne słowo „zniszczyła” lub „zabiła enzym” nie opisuje mechanizmu. Klucz CKE wymaga wskazania denaturacji oraz utraty komplementarności centrum aktywnego.",
          },
          {
            wrongAnswer:
              "Porównanie ściany komórkowej rośliny i grzyba: komórka roślinna ma ścianę zbudowaną z celulozy.",
            correctAnswer:
              "Ściana komórkowa roślin jest zbudowana głównie z <strong>celulozy</strong>, natomiast ściana komórkowa grzybów zawiera <strong>chitynę</strong>.",
            examinerReason:
              "Brak odniesienia do drugiego porównywanego elementu (grzyba) w tej samej kategorii budulca sprawia, że wypowiedź nie spełnia kryterium porównania.",
          },
          {
            wrongAnswer:
              "Uzasadnienie wyboru preparatu A jako tkanki chrzęstnej: widać na nim komórki tworzące tkankę łączną.",
            correctAnswer:
              "Na preparacie A widoczne są <strong>chondrocyty położone w jamkach chrzęstnych</strong> otoczone obfitą, jednolitą <strong>substancją międzykomórkową</strong> bez włókien mineralnych i kanałów osteonowych, co wyklucza tkankę kostną.",
            examinerReason:
              "Ogólne stwierdzenie nie wskazuje cechy rozstrzygającej z ilustracji, która odróżnia wskazany obiekt od dystraktora.",
          },
          {
            wrongAnswer:
              "Określ, czy ciśnienie skurczowe rośnie czy spada podczas wysiłku: zmienia się w zależności od zapotrzebowania mięśni na tlen.",
            correctAnswer:
              "Podczas wysiłku fizycznego skurczowe ciśnienie krwi <strong>rośnie</strong>.",
            examinerReason:
              "Czasownik „Określ” dotyczący kierunku zależności wymaga jednoznacznego wskazania („rośnie” / „maleje” / „nie ulega zmianie”); odpowiedź „zmienia się” daje 0 pkt.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m1-l1-tf",
            type: "tf",
            statement:
              "W zadaniu z czasownikiem operacyjnym „Określ” lub „Podaj” dopisanie niepoprawnego wyjaśnienia biologicznego obok prawidłowej nazwy nie wpływa na ocenę egzaminatora CKE.",
            isTrue: false,
            explanation:
              "Fałsz — według zasad oceniania CKE odpowiedź zawierająca błąd merytoryczny dyskwalifikuje nawet poprawnie podany termin główny, dlatego przy „Podaj / Określ” pisz zwięźle i bez nadmiarowej teorii.",
          },
          {
            id: "bio-m1-l1-tf-2",
            type: "tf",
            statement:
              "W poleceniu „Wykaż na podstawie wykresu, że gatunek X ma węższy zakres tolerancji termicznej niż gatunek Y” uczeń musi przytoczyć konkretne wartości liczbowe granic tolerancji obu gatunków odczytane z osi wykresu.",
            isTrue: true,
            explanation:
              "Prawda — czasownik „Wykaż” w oparciu o wykres wymaga powołania się na konkretne dane ze źródła (np. przedziały temperatur dla gatunku X i Y) i zestawienia szerokości obu zakresów.",
          },
          {
            id: "bio-m1-l1-mcq",
            type: "mcq",
            question:
              "Która odpowiedź na polecenie „Wykaż związek między obecnością licznych mikrokosmków w enterocytach a funkcją jelita cienkiego” spełnia wszystkie wymogi klucza CKE?",
            options: [
              "Mikrokosmki sprawiają, że jelito cienkie bardzo dobrze trawi wszystkie składniki odżywcze z pokarmu.",
              "Liczne wypustki błony komórkowej (mikrokosmki) znacznie zwiększają powierzchnię chłonną nabłonka, co usprawnia transport i wchłanianie strawionych związków do krwi i limfy.",
              "W jelicie cienkim znajdują się mikrokosmki oraz kosmki jelitowe utworzone przez tkankę łączną.",
              "Mikrokosmki przyspieszają ruchy perystaltyczne jelita i ułatwiają przesuwanie treści pokarmowej.",
            ],
            correctIndex: 1,
            explanation:
              "Tylko opcja B łączy cechę anatomiczną (zwiększenie powierzchni przez wypustki błony szczytowej enterocytów) bezpośrednio z pełnioną funkcją fizjologiczną (intensywniejszym wchłanianiem składników odżywczych).",
          },
          {
            id: "bio-m1-l1-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij, dlaczego po podaniu cyjanku potasu (inhibitora oksydazy cytochromowej — kompleksu IV łańcucha oddechowego) w komórkach mięśni szkieletowych spada tempo syntezy ATP na drodze fosforylacji oksydacyjnej.",
            modelAnswer:
              "Zablokowanie kompleksu IV przez cyjanek zatrzymuje <strong>przepływ elektronów</strong> w łańcuchu oddechowym na tlen, co przerywa <strong>pompowanie protonów H⁺</strong> do przestrzeni międzybłonowej i znosi <strong>gradient elektrochemiczny</strong> napędzający <strong>syntazę ATP</strong>.",
            rubricChecklist: [
              "wskazano zatrzymanie transportu elektronów na tlen w łańcuchu oddechowym (przyczyna)",
              "podano zahamowanie pompowania protonów H⁺ i zanik gradientu protonowego w poprzek wewnętrznej błony mitochondrium (mechanizm)",
              "powiązano brak siły protonomotorycznej ze spadkiem aktywności syntazy ATP i produkcji ATP (skutek)",
            ],
          },
          {
            id: "bio-m1-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Porównaj",
            pointsLabel: "0–1 pkt",
            prompt:
              "Porównaj organizację materiału genetycznego w komórce prokariotycznej bakterii oraz w jądrze komórki eukariotycznej pod względem kształtu cząsteczek DNA oraz obecności białek histonowych.",
            modelAnswer:
              "W komórce bakterii główny DNA (genofor) ma postać <strong>cząsteczki kolistej niezwiązanej z histonami</strong>, natomiast w jądrze komórki eukariotycznej DNA tworzy <strong>cząsteczki liniowe nawinięte na białka histonowe</strong> (chromatynę).",
            rubricChecklist: [
              "zestawiono kształt DNA u obu grup (kolisty u bakterii vs liniowy u eukariontów)",
              "zestawiono obecność histonów (brak u bakterii vs obecność w jądrze eukariotycznym)",
              "użyto spójnika porównującego lub zestawienia w ramach tych samych kryteriów dla obu obiektów",
            ],
          },
          {
            id: "bio-m1-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "W tabeli podano stężenie tlenu w naczyniu przed wejściem do płuc (40 mm Hg) i po przejściu przez naczynia włosowate pęcherzyków płucnych (100 mm Hg), a także powierzchnię oddechową płuc człowieka (ok. 75 m²). Wykaż przystosowanie budowy pęcherzyków płucnych do intensywnej wymiany gazowej.",
            modelAnswer:
              "Ściana pęcherzyka płucnego jest zbudowana z <strong>jednowarstwowego nabłonka płaskiego</strong> ściśle przylegającego do cienkiej ściany naczynia włosowatego, co skraca drogę dyfuzji gazów, a ogromna liczba pęcherzyków tworzy <strong>wielką powierzchnię dyfuzji</strong> (75 m²), umożliwiając szybki wzrost prężności tlenu z 40 do 100 mm Hg.",
            rubricChecklist: [
              "wskazano cechę budowy ściany pęcherzyków (jednowarstwowy nabłonek płaski / krótka droga dyfuzji lub duża powierzchnia 75 m²)",
              "odwołano się do danych liczbowych z treści zadania (wzrost ciśnienia parcjalnego O₂ z 40 do 100 mm Hg lub powierzchnia 75 m²)",
              "powiązano cechę anatomiczną bezpośrednio ze zwiększeniem szybkości lub wydajności dyfuzji O₂ do krwi",
            ],
          },
        ],
        audioSummaryScript:
          "Klucz egzaminacyjny CKE premiuje pełny ciąg logiczny: przyczyna, mechanizm, skutek. Gdy widzisz czasownik Wyjaśnij, nigdy nie przeskakuj od warunku wyjściowego wprost do wyniku, lecz opisz proces pośredni, na przykład denaturację enzymu lub spadek gradientu jonowego. Przy poleceniu Wykaż użyj danych z tekstu, tabeli lub wykresu jako dowodu. Przy Porównaj zestaw oba obiekty w jednej wypowiedzi według tego samego kryterium, używając słowa natomiast. Przy zadaniach zamkniętych Określ lub Podaj pisz maksymalnie krótko, bo zbędny dopisek z błędem merytorycznym przekreśla cały punkt.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2024 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2024-maj-f2023",
            taskHint:
              "Zad. 1–4: przeanalizuj konstrukcję pełnych odpowiedzi przyczynowo-skutkowych",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2023 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2023-maj-f2023",
            taskHint:
              "Zad. 1 i Zad. 5: porównaj wymagania dla czasowników Wykaż i Wyjaśnij",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m1-l2",
        title:
          "Projektowanie doświadczeń: problem badawczy, hipoteza oraz zmienna niezależna i zależna",
        estimatedMinutes: 19,
        examWeightLabel: "Pewniak CKE • 3–5 pkt w części doświadczalnej",
        isFreePreview: true,
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-2-metodyka-badan-biologicznych-i-obserwacje-mikroskopowe",
        relatedChapter: {
          label: "Metodyka doświadczeń biologicznych (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-2-metodyka-badan-biologicznych-i-obserwacje-mikroskopowe",
        },
        summary:
          "Rozróżnianie problemu badawczego (kierunkowego i niekierunkowego) od hipotezy w kluczu CKE, wyznaczanie zmiennych w układach wieloczynnikowych oraz reguła granic wnioskowania.",
        coreExplanation: [
          "<strong>Problem badawczy</strong> wyznacza przedmiot badania w sposób neutralny, bez przesądzania o kierunku wyniku. W kluczu CKE dopuszcza się dwie formy zapisu: pytanie rozstrzygnięcia/dopełnienia („Czy stężenie sacharozy wpływa na masę tkanki bulwy ziemniaka?”) lub równoważnik zdania („Wpływ stężenia sacharozy na masę tkanki bulwy ziemniaka”). Niedopuszczalne jest użycie w problemie badawczym sformułowań kierunkowych typu „Czy wzrost stężenia przyspiesza/zwiększa…”, ponieważ zamieniają one problem w ukrytą hipotezę.",
          "<strong>Hipoteza badawcza</strong> jest jednoznaczną, sprawdzalną doświadczalnie propozycją odpowiedzi na postawiony problem. Musi mieć formę <strong>zdania oznajmującego (twierdzącego) bez znaku zapytania</strong> oraz zawierać wyraźną relację między zmiennymi (np. „Zwiększenie stężenia CO₂ w wodzie przyspiesza fotosyntezę u moczarki kanadyjskiej” lub wariant niekierunkowy „Stężenie CO₂ wpływa na intensywność fotosyntezy”). Słowa osłabiające („chyba”, „prawdopodobnie”, „być może”) są w stylu naukowym i kluczu CKE błędem.",
          "W każdym poprawnym doświadczeniu jednoczynnikowym badacz celowo różnicuje tylko jedną <strong>zmienną niezależną</strong> (czynnik manipulowany pomiędzy grupami/próbami, nanoszony na oś X wykresu) i mierzy jej efekt jako <strong>zmienną zależną</strong> (parametr wyjściowy, oś Y). Wszystkie pozostałe warunki — gatunek i wiek organizmu, objętość roztworu, czas trwania, temperatura, natężenie światła — to <strong>zmienne kontrolowane</strong>, które muszą pozostać jednakowe we wszystkich próbach.",
          "W nowoczesnych arkuszach CKE (Formuła 2023) pojawiają się również <strong>układy dwuczynnikowe</strong> (np. wpływ zarówno nawożenia azotem, jak i natężenia światła na biomasę roślin). W takim doświadczeniu występują dwie zmienne niezależne, lecz każda kombinacja poziomów wymaga porównania par prób różniących się wyłącznie jednym czynnikiem w danym momencie (tzw. układ krzyżowy / czynnikowy), aby wykryć ewentualną interakcję między czynnikami.",
          "<strong>Zasada granic wnioskowania</strong> nakazuje formułować wniosek końcowy ściśle w odniesieniu do zbadanego zakresu zmiennej niezależnej, zastosowanego gatunku i warunków pomiaru. Jeśli doświadczenie sprawdzono dla temperatur 10 °C, 20 °C i 30 °C u moczarki kanadyjskiej, wniosek o tym, że „rośliny wodne rosną najlepiej w 30 °C” albo „powyżej 30 °C fotosynteza spada”, zostaje oceniony na 0 pkt za niedozwoloną <strong>ekstrapolację</strong> poza granice danych.",
        ],
        comparisonMatrix: {
          title:
            "Elementy metodologii doświadczenia biologicznego w kluczu CKE",
          headers: [
            "Element metodologii",
            "Forma gramatyczna",
            "Pozycja na wykresie / w układzie",
            "Kryterium odrzucenia (0 pkt)",
          ],
          rows: [
            [
              "Problem badawczy",
              "Pytanie (bez kierunku) lub równoważnik zdania",
              "Łączy zmienną niezależną z zależną",
              "Teza kierunkowa („Czy wyższe X zwiększa Y?”)",
            ],
            [
              "Hipoteza badawcza",
              "Kategoryczne zdanie oznajmujące (brak „?”)",
              "Przewidywana odpowiedź na problem",
              "Znak zapytania lub słowa „prawdopodobnie / może”",
            ],
            [
              "Zmienna niezależna",
              "Rzeczownik określający czynnik zmieniany",
              "Oś pozioma X lub nagłówki wariantów",
              "Wskazanie parametru stałego (kontrolowanego)",
            ],
            [
              "Zmienna zależna",
              "Mierzony parametr biologiczny (z jednostką)",
              "Oś pionowa Y lub wartości w tabeli",
              "Podanie czynnika sterowanego przez badacza",
            ],
            [
              "Wniosek końcowy",
              "Zdanie oznajmujące ograniczone do próby",
              "Podsumowanie danych po analizie wyników",
              "Ekstrapolacja na inne gatunki lub niebadane zakresy",
            ],
          ],
          caption:
            "Pamiętaj: zmienna niezależna stoi po stronie przyczyny (oś X), a zmienna zależna po stronie skutku (oś Y).",
        },
        methodologyBox: {
          title:
            "Analiza układu wielopoziomowego: wchłanianie wody przez korzenie przy zmiennej temperaturze",
          scenario:
            "Zbadano tempo pobierania wody (w cm³/h) przez trzy jednakowe sadzonki fasoli umieszczone w pożywce Knopa o tym samym stężeniu i natlenieniu, lecz utrzymywanej w temperaturach 5 °C, 15 °C oraz 25 °C przez 3 godziny.",
          researchProblem:
            "Wpływ temperatury podłoża na tempo pobierania wody przez sadzonki fasoli.",
          hypothesis:
            "Obniżenie temperatury podłoża do 5 °C zmniejsza tempo pobierania wody przez korzenie fasoli.",
          independentVariable:
            "Temperatura pożywki wokół systemu korzeniowego (5 °C, 15 °C, 25 °C).",
          dependentVariable:
            "Objętość pobranej wody w jednostce czasu (cm³/h).",
          controlSetup:
            "Próba kontrolna z naczyniem bez rośliny (pomiar parowania fizycznego z powierzchni pożywki); stały gatunek, wiek sadzonek, skład i natlenienie pożywki oraz natężenie światła.",
          expectedConclusion:
            "W badanym przedziale 5–25 °C wraz ze wzrostem temperatury podłoża rosło tempo pobierania wody przez korzenie fasoli (bez uogólniania powyżej 25 °C).",
        },
        keyTakeaways: [
          "Problem badawczy to bezstronne pytanie lub równoważnik zdania; hipoteza zawsze jest kategorycznym zdaniem oznajmującym.",
          "Zmienna niezależna to pojedynczy czynnik zmieniany przez badacza (oś X), a zmienna zależna to mierzony efekt (oś Y).",
          "W układach dwuczynnikowych porównuj wyłącznie pary prób różniące się jednym parametrem, traktując drugi jako tymczasowo stały.",
          "Wniosek nie może ekstrapolować wyników poza przebadane wartości, czas trwania oraz konkretny gatunek z doświadczenia.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Hipoteza badawcza: „Czy stężenie dwutlenku węgla wpływa na intensywność fotosyntezy u moczarki kanadyjskiej?”",
            correctAnswer:
              "Hipoteza badawcza: „<strong>Zwiększanie stężenia dwutlenku węgla</strong> w roztworze <strong>zwiększa intensywność fotosyntezy</strong> u moczarki kanadyjskiej (lub: Stężenie CO₂ wpływa na intensywność fotosyntezy)”.",
            examinerReason:
              "Klucz CKE automatycznie przyznaje 0 pkt za zapisanie hipotezy w formie pytania — pytanie jest zarezerwowane dla problemu badawczego.",
          },
          {
            wrongAnswer:
              "Problem badawczy: „Czy wzrost temperatury zwiększa aktywność amylazy ślinowej?”",
            correctAnswer:
              "Problem badawczy: „<strong>Wpływ temperatury na aktywność amylazy ślinowej</strong>” (lub: „Czy temperatura wpływa na aktywność amylazy ślinowej?”).",
            examinerReason:
              "Zapis „czy wzrost zwiększa…” jest problemem kierunkowym z przemyconą tezą — w rygorystycznym kluczu CKE bywa odrzucany jako niepoprawny problem badawczy.",
          },
          {
            wrongAnswer:
              "W doświadczeniu z kiełkowaniem rzeżuchy w różnej temperaturze zmienną zależną jest czas obserwacji lub temperatura kiełkowania.",
            correctAnswer:
              "Zmienną <strong>niezależną</strong> jest temperatura otoczenia, zmienną <strong>zależną</strong> — odsetek wykiełkowanych nasion, a czas obserwacji stanowi <strong>zmienną kontrolowaną</strong>.",
            examinerReason:
              "Pomylenie czynnika sterowanego (zmienna niezależna) lub stałego warunku eksperymentu ze zmienną zależną mierzoną na wyjściu.",
          },
          {
            wrongAnswer:
              "Wniosek z doświadczenia prowadzonego w pH 5, 7 i 9: „Enzym wykazuje najwyższą aktywność w pH 7, a w pH 12 ulega całkowitej denaturacji”.",
            correctAnswer:
              "Wniosek: „Spośród <strong>badanych wartości pH (5, 7 i 9)</strong> badany enzym wykazywał największą aktywność w <strong>pH = 7</strong>”.",
            examinerReason:
              "Ekstrapolacja do pH 12, które nie było w ogóle badane w doświadczeniu, powoduje utratę punktu za wniosek.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m1-l2-tf",
            type: "tf",
            statement:
              "Wykres przedstawiający zależność szybkości reakcji enzymatycznej (oś pionowa Y) od wartości pH buforu (oś pozioma X) dokumentuje układ, w którym zmienną niezależną była wartość pH.",
            isTrue: true,
            explanation:
              "Prawda — na osi poziomej X standardowo odkłada się zmienną niezależną ustalaną przez badacza (wartość pH), a na osi pionowej Y mierzoną zmienną zależną (szybkość reakcji).",
          },
          {
            id: "bio-m1-l2-tf-2",
            type: "tf",
            statement:
              "Jeżeli w doświadczeniu zbadano kiełkowanie ziarniaków pszenicy przy trzech stężeniach soli (0 %, 1 %, 3 %), to poprawny wniosek może brzmieć: „Wszystkie rośliny uprawne nie kiełkują w stężeniu 5 % NaCl”.",
            isTrue: false,
            explanation:
              "Fałsz — to podwójna ekstrapolacja: zarówno poza badany gatunek (pszenica → wszystkie rośliny uprawne), jak i poza zbadany zakres stężeń (3 % → 5 %).",
          },
          {
            id: "bio-m1-l2-mcq",
            type: "mcq",
            question:
              "Uczeń zbadał szybkość wydzielania pęcherzyków tlenu przez moczarkę w temperaturach 10 °C, 20 °C i 30 °C przy stałym natężeniu światła i stężeniu NaHCO₃. Który zapis stanowi poprawny wniosek końcowy?",
            options: [
              "Wszystkie rośliny wodne rosną najszybciej latem w temperaturze 30 °C.",
              "W badanych warunkach wraz ze wzrostem temperatury od 10 °C do 30 °C zwiększała się intensywność fotosyntezy u moczarki kanadyjskiej.",
              "Czy temperatura powyżej 30 °C denaturuje enzym RuBisCO u moczarki kanadyjskiej?",
              "Pęcherzyki tlenu powstają podczas oddychania komórkowego mitochondriów w wyższej temperaturze.",
            ],
            correctIndex: 1,
            explanation:
              "Wniosek musi ściśle odpowiadać badanemu przedziałowi (10–30 °C) i mierzonemu gatunkowi bez ekstrapolacji powyżej 30 °C ani na inne rośliny.",
          },
          {
            id: "bio-m1-l2-open",
            type: "open-rubric",
            operationalVerb: "Sformułuj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Badacz przygotował 4 szalki Petriego z wycinkami bulwy ziemniaka o równej masie początkowej i umieścił je na 2 godziny w roztworach sacharozy o stężeniach: 0 %, 5 %, 15 % i 30 % w temperaturze 20 °C, po czym ponownie zważył fragmenty tkanek. Sformułuj bezstronny problem badawczy (1 pkt) oraz wskaż zmienną niezależną i zmienną zależną (1 pkt).",
            modelAnswer:
              "<strong>Problem badawczy</strong>: Wpływ stężenia roztworu sacharozy na zmianę masy tkanki bulwy ziemniaka (lub: Czy stężenie sacharozy wpływa na zmianę masy bulwy ziemniaka?). <strong>Zmienna niezależna</strong>: stężenie roztworu sacharozy. <strong>Zmienna zależna</strong>: zmiana masy fragmentów bulwy ziemniaka.",
            rubricChecklist: [
              "problem badawczy jest bezstronny (bez zakładania kierunku wzrostu/spadku masy) i łączy obie zmienne",
              "wskazano stężenie roztworu sacharozy jako zmienną niezależną",
              "wskazano masę lub zmianę masy fragmentów bulwy ziemniaka jako zmienną zależną",
            ],
          },
          {
            id: "bio-m1-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Uczeń chce sprawdzić hipotezę: „Obecność światła jest niezbędna do syntezy chlorofilu u kiełkujących siewek jęczmienia”. Zaproponuj układ dwóch zestawów (badawczego i kontrolnego) oraz wymień dwie zmienne kontrolowane, które muszą być w nich jednakowe.",
            modelAnswer:
              "<strong>Zestaw badawczy</strong>: siewki jęczmienia hodowane w stałej ciemności (np. pod nieprzezroczystą osłoną). <strong>Zestaw kontrolny</strong>: siewki jęczmienia z tej samej partii nasion hodowane w pełnym dostępie światła. <strong>Zmienne kontrolowane</strong>: jednakowa temperatura otoczenia oraz jednakowa wilgotność podłoża (a także ten sam czas hodowli i liczba nasion).",
            rubricChecklist: [
              "zróżnicowano wyłącznie dostęp do światła między obydwoma zestawami",
              "wskazano identyczny materiał wyjściowy (siewki jęczmienia z jednej partii)",
              "wymieniono co najmniej dwie zmienne kontrolowane (np. temperaturę, wilgotność, czas obserwacji)",
            ],
          },
          {
            id: "bio-m1-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "W dwuczynnikowym doświadczeniu badano przyrost biomasy rzęsy drobnej w zależności od stężenia azotanów(V) oraz natężenia światła. Warianty były następujące: (1) niskie N + słabe światło, (2) wysokie N + silne światło. Wyjaśnij, dlaczego taki schemat nie pozwala rozstrzygnąć, który z dwóch czynników ograniczał wzrost rzęsy.",
            modelAnswer:
              "W zestawie (2) zmieniono jednocześnie <strong>dwie zmienne niezależne</strong> (zarówno stężenie azotanów, jak i natężenie światła) bez wariantów pośrednich (niskie N + silne światło oraz wysokie N + słabe światło), dlatego nie można przypisać zaobserwowanego przyrostu biomasy wyłącznie jednemu czynnikowi ani wykryć ich interakcji.",
            rubricChecklist: [
              "wskazano jednoczesną zmianę dwóch zmiennych niezależnych między porównywanymi wariantami",
              "podano brak prób krzyżowych utrzymujących jedną zmienną na stałym poziomie",
              "wykazano niemożność przypisania efektu do pojedynczego czynnika",
            ],
          },
        ],
        audioSummaryScript:
          "Projektując lub analizując doświadczenie na maturze z biologii, pilnuj trzech żelaznych rozróżnień. Po pierwsze: problem badawczy jest pytaniem lub bezokolicznikowym równoważnikiem bez zakładania kierunku wyniku, natomiast hipoteza jest zawsze zdaniem twierdzącym bez słowa czy. Po drugie: zmienna niezależna to pojedynczy parametr, który różni próbę badawczą od kontrolnej, najczęściej na osi X wykresu, a zmienna zależna to mierzony przez badacza wynik na osi Y. Po trzecie: wniosek musi zamykać się ściśle w granicach przeprowadzonych prób bez uogólniania na nieprzebadane gatunki czy stężenia.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2023 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2023-maj-f2023",
            taskHint:
              "Zad. 4: doświadczenie ze zmiennymi nawadniania i nawożenia mineralnego NPK",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2016 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2016-maj-f2015",
            taskHint:
              "Zad. 14: planowanie obserwacji i ocena poprawności zestawów doświadczalnych",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m1-l3",
        title:
          "Próba kontrolna (pozytywna i negatywna), powtórzenia, odchylenie SD i błędy metodologiczne",
        estimatedMinutes: 20,
        examWeightLabel: "Pewniak CKE • 2–4 pkt w analizie doświadczeń",
        isFreePreview: true,
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-6-obserwacje-mikroskopowe-i-metody-badan-biologicznych",
        relatedChapter: {
          label: "Obserwacje mikroskopowe i metody badań (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-6-obserwacje-mikroskopowe-i-metody-badan-biologicznych",
        },
        summary:
          "Zasada pojedynczej różnicy między próbą badawczą a kontrolną, kontrola pozytywna i negatywna (w tym nośnika i termoinaktywacji), powtórzenia N oraz interpretacja słupków błędów SD.",
        coreExplanation: [
          "<strong>Próba kontrolna</strong> to układ odniesienia udowadniający, że efekt obserwowany w próbie badawczej jest wywołany wyłącznie działaniem zmiennej niezależnej, a nie spontanicznymi procesami, tłem roztworu czy manipulacją eksperymentalną. Zgodnie z zasadą <em>ceteris paribus</em> próba kontrolna musi być identyczna z badawczą pod każdym względem oprócz obecności lub badanego poziomu zmiennej niezależnej.",
          "W doświadczeniach biochemicznych i fizjologicznych wyróżnia się <strong>kontrolę negatywną</strong> (układ pozbawiony aktywnego czynnika, w którym wynik ma być zerowy — np. <strong>enzym poddany gotowaniu</strong>, kontrola samego rozpuszczalnika/nośnika takiego jak DMSO czy etanol, albo <strong>kontrola abiotyczna</strong> bez żywego organizmu sprawdzająca dyfuzję lub parowanie) oraz <strong>kontrolę pozytywną</strong> (układ ze znanym wzorcem dającym pewny efekt dodatni, potwierdzający sprawność odczynników i żywotność materiału).",
          "Wiarygodność statystyczną doświadczenia zapewnia odpowiednia <strong>liczebność próby (N)</strong> oraz <strong>powtórzenia biologiczne</strong> (niezależne osobniki lub hodowle, nie tylko wielokrotny odczyt z tej samej probówki — tzw. pseudoreplikacja). Większe N redukuje wpływ losowej <strong>zmienności osobniczej</strong> i przypadkowych błędów pomiaru na wartość średnią.",
          "Na wykresach CKE wokół średnich często umieszcza się <strong>słupki błędów (odchylenie standardowe SD lub przedział ufności CI)</strong>. Jeżeli słupki błędów dwóch porównywanych grup wyraźnie się <strong>pokrywają (zachodzą na siebie)</strong>, różnica między średnimi może być dziełem przypadku i nie stanowi podstawy do jednoznacznego potwierdzenia wpływu czynnika; brak nakładania się przedziałów przemawia za istotną różnicą biologiczną.",
          "Oceniając <strong>błąd metodologiczny</strong> opisu uczniowskiego, sprawdzaj cztery punkty kontrolne: (1) jednoczesną zmianę dwóch zmiennych niezależnych, (2) brak kontroli nośnika lub kontroli wykluczającej czynnik abiotyczny, (3) użycie jednego osobnika zamiast próby statystycznej ($N = 1$) oraz (4) stosowanie narzędzia niszczącego obiekt pomiaru lub nieczułego w badanym zakresie.",
        ],
        comparisonMatrix: {
          title: "Rodzaje prób kontrolnych w zadaniach doświadczalnych CKE",
          headers: [
            "Typ kontroli",
            "Skład układu kontrolnego",
            "Oczekiwany wynik",
            "Co udowadnia w doświadczeniu?",
          ],
          rows: [
            [
              "Negatywna — brak czynnika",
              "Roztwór / woda destylowana zamiast badanego substratu lub hormonu",
              "Brak reakcji (wynik zerowy)",
              "Substrat/odczynnik nie reaguje spontanicznie bez bodźca",
            ],
            [
              "Negatywna — enzym gotowany",
              "Zdenaturowany termicznie roztwór enzymu + substrat + bufor",
              "Brak produktu enzymatycznego",
              "Reakcję napędza aktywne białko enzymu, a nie zanieczyszczenia roztworu",
            ],
            [
              "Negatywna — kontrola nośnika",
              "Sam rozpuszczalnik (np. 5 % etanol lub DMSO) bez leku/antybiotyku",
              "Brak efektu specyficznego leku",
              "Obserwowany efekt nie wynika z toksyczności samego rozpuszczalnika",
            ],
            [
              "Negatywna — abiotyczna (martwa)",
              "Martwy lub ugotowany organizm / naczynie bez rośliny w respirometrze",
              "Tylko zjawiska fizyczne (parowanie, dyfuzja)",
              "Oddziela metabolizm żywego organizmu od zmian ciśnienia/temperatury",
            ],
            [
              "Pozytywna — wzorzec",
              "Znana substancja wzorcowa (np. czysta glukoza w próbie Trommera)",
              "Wyraźna reakcja barwna / osad",
              "Potwierdza, że użyte odczynniki są świeże i sprawne",
            ],
          ],
          caption:
            "Kontrola pozytywna chroni przed wynikiem fałszywie ujemnym (zepsuty odczynnik), a negatywna przed fałszywie dodatnim (tło lub rozpuszczalnik).",
        },
        methodologyBox: {
          title:
            "Interpretacja słupków błędów (SD) i kontroli abiotycznej w respirometrii",
          scenario:
            "Mierzono zużycie O₂ (w µl/h/g masy) przez kiełkujące nasiona grochu w 10 °C i 25 °C (po N = 15 nasion w 3 powtórzeniach). W 10 °C średnia wyniosła 120 ± 25 µl/h/g, a w 25 °C: 340 ± 30 µl/h/g. Przygotowano również respirometr z kulkami szklanymi o tej samej objętości.",
          researchProblem:
            "Wpływ temperatury na intensywność oddychania tlenowego kiełkujących nasion grochu.",
          hypothesis:
            "Wzrost temperatury z 10 °C do 25 °C zwiększa intensywność zużycia tlenu przez kiełkujące nasiona grochu.",
          independentVariable: "Temperatura otoczenia (10 °C vs 25 °C).",
          dependentVariable:
            "Objętość zużytego tlenu przeliczona na godzinę i gram masy nasion (µl/h/g).",
          controlSetup:
            "Respirometr z obojętnymi kulkami szklanymi (kontrola abiotyczna korygująca zmiany ciśnienia i temperatury gazu); stały gatunek, stopień napęcznienia nasion i absorber CO₂ (KOH).",
          expectedConclusion:
            "Przedziały średnia ± SD nie nakładają się (95–145 vs 310–370), co potwierdza wyraźny wzrost tempa oddychania tlenowego grochu w 25 °C w porównaniu z 10 °C.",
        },
        keyTakeaways: [
          "Próba kontrolna nie służy „do porównania wyników w ogóle”, lecz wykazuje, że efekt wynika wyłącznie z jednej badanej zmiennej.",
          "Gdy substancja czynna jest rozpuszczona w etanolu, oleju lub DMSO, kontrola negatywna musi zawierać czysty rozpuszczalnik.",
          "Kontrola pozytywna sprawdza czułość testu/odczynnika; kontrola z gotowanym enzymem wyklucza katalizę nieenzymatyczną.",
          "Zwiększanie liczebności próby N i powtórzeń ogranicza wpływ zmienności osobniczej, a nakładające się słupki SD podważają istotność różnic.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Rola próby kontrolnej: „Aby sprawdzić, jak przebiega doświadczenie i porównać wyniki uczniów.”",
            correctAnswer:
              "Próba kontrolna stanowi <strong>układ odniesienia</strong> pozwalający wykazać, że zaobserwowana zmiana w próbie badawczej jest skutkiem <strong>wyłącznie działania badanego czynnika</strong> (bez wpływu tła i zmiennych zakłócających).",
            examinerReason:
              "Ogólnikowy zapis „żeby porównać wyniki” bez wskazania wyłącznego wpływu zmiennej niezależnej otrzymuje 0 pkt.",
          },
          {
            wrongAnswer:
              "Doświadczenie badające wpływ pH na amylazę jest poprawne, gdy w probówce 1 jest bufor pH 2 w 20 °C, a w probówce 2 bufor pH 7 w 37 °C.",
            correctAnswer:
              "Doświadczenie zawiera błąd metodologiczny, ponieważ różni się jednocześnie <strong>dwoma parametrami (pH oraz temperaturą)</strong>, co uniemożliwia przypisanie zmiany aktywności wyłącznie pH.",
            examinerReason:
              "Naruszenie zasady pojedynczej zmiennej niezależnej (ceteris paribus) całkowicie unieważnia wynik.",
          },
          {
            wrongAnswer:
              "Słupki błędów SD na wykresie dla grupy A (10 ± 4) i grupy B (13 ± 4) oznaczają, że czynnik B jednoznacznie podwyższył wynik o 30 %.",
            correctAnswer:
              "Ponieważ przedziały <strong>odchylenia standardowego (6–14 oraz 9–17) szeroko zachodzą na siebie</strong>, na podstawie przedstawionych danych nie można uznać różnicy między grupami za istotną.",
            examinerReason:
              "CKE coraz częściej bada umiejętność oceny rozrzutu danych (SD) — ignorowanie nakładania się słupków błędów prowadzi do fałszywego wniosku.",
          },
          {
            wrongAnswer:
              "W próbie kontrolnej z użyciem roztworu białka zamiast aktywnego enzymu lepiej dodać czystą wodę destylowaną niż gotowany roztwór enzymu.",
            correctAnswer:
              "Dla sprawdzenia tła chemicznego roztworu enzymatycznego właściwsza jest kontrola z <strong>enzymem poddanym wcześniejszej denaturacji termicznej (gotowaniu)</strong>, ponieważ zachowuje ten sam skład jonowy i białkowy bez aktywności katalitycznej.",
            examinerReason:
              "Sama woda nie weryfikuje, czy reakcji nie wywołują termostabilne zanieczyszczenia lub kofaktory obecne w preparacie enzymu.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m1-l3-tf",
            type: "tf",
            statement:
              "Zastosowanie w próbie kontrolnej roztworu enzymu poddanego wcześniejszemu gotowaniu zamiast samej wody sprawdza, czy obserwowanej reakcji nie wywołują termostabilne zanieczyszczenia roztworu białkowego.",
            isTrue: true,
            explanation:
              "Prawda — denaturacja termiczna niszczy aktywność katalityczną enzymu przy zachowaniu tego samego tła chemicznego roztworu, co stanowi precyzyjną kontrolę negatywną.",
          },
          {
            id: "bio-m1-l3-tf-2",
            type: "tf",
            statement:
              "Wielokrotne pobranie kropli z tej samej jednej probówki i trzykrotny odczyt spektrofotometrem w pełni zastępuje wykonanie doświadczenia na trzech niezależnych próbach biologicznych.",
            isTrue: false,
            explanation:
              "Fałsz — kilkukrotny pomiar tej samej próbki to jedynie powtórzenie techniczne (redukuje błąd przyrządu), natomiast nie uwzględnia zmienności biologicznej między obiektami.",
          },
          {
            id: "bio-m1-l3-mcq",
            type: "mcq",
            question:
              "Aby zbadać wpływ obecności jonu Mg²⁺ na aktywność pewnego enzymu roślinnego, próba badawcza zawiera bufor pH 7, substrat, aktywny enzym oraz roztwór MgCl₂. Co powinna zawierać najwłaściwsza próba kontrolna?",
            options: [
              "Wyłącznie czystą wodę destylowaną bez substratu i enzymu.",
              "Bufor pH 7, substrat, aktywny enzym oraz taką samą objętość wody destylowanej (lub roztworu kontrolnego bez jonów Mg²⁺) w tej samej temperaturze.",
              "Bufor pH 4, gotowany enzym oraz roztwór MgCl₂.",
              "Sam roztwór MgCl₂ oraz płyn Lugola.",
            ],
            correctIndex: 1,
            explanation:
              "Próba kontrolna różni się od badawczej wyłącznie brakiem badanego czynnika (Mg²⁺), zachowując tę samą objętość, bufor, substrat, aktywny enzym i temperaturę.",
          },
          {
            id: "bio-m1-l3-open",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "W badaniu nad wpływem antybiotyku rozpuszczonego w 10 % roztworze etanolu na wzrost bakterii E. coli uczeń jako próbę kontrolną przygotował szalkę wyłącznie z bakteriami na czystym podłożu bez etanolu. Wykaż błąd metodologiczny w doborze tej próby kontrolnej.",
            modelAnswer:
              "W próbie kontrolnej zabrakło <strong>samego rozpuszczalnika (10 % etanolu bez antybiotyku)</strong>, dlatego zahamowanie wzrostu bakterii w próbie badawczej mogło być wywołane toksycznym działaniem etanolu, a nie badanego antybiotyku.",
            rubricChecklist: [
              "wskazano brak samego rozpuszczalnika (10 % etanolu) w próbie kontrolnej",
              "uzasadniono, że etanol może samodzielnie hamować wzrost lub zabijać bakterie",
              "wykazano niemożność rozdzielenia efektu antybiotyku od efektu rozpuszczalnika",
            ],
          },
          {
            id: "bio-m1-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Przed badaniem zawartości cukrów redukujących w nieznanym soku owocowym za pomocą odczynnika Benedicta analityk wykonał próbę kontrolną polegającą na podgrzaniu tego odczynnika z 1 % roztworem glukozy. Określ rodzaj tej próby kontrolnej i wyjaśnij cel jej przeprowadzenia.",
            modelAnswer:
              "Jest to <strong>kontrola pozytywna</strong>. Jej celem jest sprawdzenie, czy odczynnik Benedicta jest <strong>sprawny i czuły</strong> (daje oczekiwany ceglastoczerwony osad w obecności znanego cukru redukującego), co chroni przed fałszywie ujemnym wynikiem w badanej próbce soku.",
            rubricChecklist: [
              "poprawnie zaklasyfikowano układ jako kontrolę pozytywną",
              "wskazano sprawdzenie sprawności / reaktywności odczynnika Benedicta",
              "powiązano wynik kontroli z wykluczeniem błędu fałszywie ujemnego dla właściwej próbki",
            ],
          },
          {
            id: "bio-m1-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Uzasadnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Badacz porównywał średnią zawartość chlorofilu w liściach dwóch grup roślin (A i B) po N = 12 osobników. Uzyskał wyniki: grupa A = 2,4 ± 0,6 mg/g; grupa B = 2,9 ± 0,5 mg/g (gdzie podano średnią ± SD). Uzasadnij, dlaczego na podstawie tych danych nie należy kategorycznie twierdzić, że traktowanie B zwiększyło poziom chlorofilu.",
            modelAnswer:
              "Przedziały wyznaczone przez <strong>odchylenie standardowe (SD)</strong> dla grupy A (1,8–3,0 mg/g) oraz grupy B (2,4–3,4 mg/g) <strong>znacznie zachodzą na siebie</strong>, co wskazuje na duży rozrzut wyników i możliwość przypadkowego charakteru różnicy między średnimi.",
            rubricChecklist: [
              "odczytano i porównano zakresy średnia ± SD obu grup",
              "wskazano wyraźne nakładanie się słupków błędów / przedziałów SD",
              "powiązano duży rozrzut z brakiem podstaw do uznania różnicy za statystycznie pewną",
            ],
          },
        ],
        audioSummaryScript:
          "W doświadczeniach maturalnych próba kontrolna nigdy nie służy ogólnie do obserwacji, lecz izoluje wpływ jednej badanej zmiennej. Jeżeli podajesz substancję rozpuszczoną w rozpuszczalniku innym niż woda, kontrola negatywna musi zawierać ten rozpuszczalnik bez substancji czynnej, by wykluczyć jego własne działanie. Kiedy oceniasz błędy metodologiczne ucznia, zawsze sprawdź trzy punkty: czy zmieniono dokładnie jeden parametr naraz, czy włączono kontrolę bez czynnika badawczego oraz czy użyto wystarczająco licznej próby osobników lub powtórzeń.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2018 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2018-maj-f2015",
            taskHint:
              "Zad. 1 i Zad. 15: rola zestawu kontrolnego i ocena poprawności metodologicznej",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2019 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2019-maj-f2015",
            taskHint:
              "Zad. 4: zestaw doświadczalny i kontrolny w badaniu pęcznienia nasion",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m1-l4",
        title:
          "Mikroskopia (LM, TEM, SEM, konfokalna), obliczenia skali liniowej i czytanie złożonych wykresów",
        estimatedMinutes: 18,
        examWeightLabel: "Pewniak CKE • 2–4 pkt za analizę danych i mikroskopii",
        isFreePreview: true,
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-3-budowa-i-zasada-dzialania-mikroskopu-optycznego",
        relatedChapter: {
          label: "Budowa i zasada działania mikroskopu (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-3-budowa-i-zasada-dzialania-mikroskopu-optycznego",
        },
        summary:
          "Rozróżnianie obrazów LM, TEM, SEM i fluorescencyjnej mikroskopii konfokalnej, przeliczanie powiększeń oraz rozmiarów ze skali liniowej (mm ↔ µm ↔ nm), a także analiza wykresów z dwiema osiami Y i skalą logarytmiczną.",
        coreExplanation: [
          "Kluczowym parametrem każdego mikroskopu jest nie samo powiększenie, lecz <strong>zdolność rozdzielcza</strong> — najmniejsza odległość między dwoma punktami, przy której są one widoczne jako odrębne. Dla mikroskopu świetlnego (<strong>LM</strong>) ogranicza ją długość fali światła widzialnego (~0,2 µm = 200 nm), dlatego w LM obserwujemy całe komórki, jądra, chloroplasty i bakterie (często na <strong>preparatach przyżyciowych</strong> w wodzie), ale nie rozróżnimy błon rybosomów ani grzebieni mitochondrialnych. Wariantem LM jest <strong>mikroskopia fluorescencyjna i konfokalna</strong>, wykorzystująca fluorochromy (np. białko GFP lub barwniki swoiste dla DNA/aktyny) do uzyskiwania ostrych, trójwymiarowych skanów optycznych żywych komórek.",
          "<strong>Mikroskopia elektronowa</strong> zastępuje światło wiązką elektronów o tysiąckrotnie krótszej fali, osiągając rozdzielczość rzędu ułamków nanometra, jednak wymaga próżni i utrwalenia (obiekty są martwe). <strong>Transmisyjny mikroskop elektronowy (TEM)</strong> przepuszcza elektrony przez ultracienki skrawek, tworząc płaski, czarno-biały obraz 2D <strong>ultrastruktury wnętrza komórki</strong> (np. podwójnej błony jądrowej, błon tylakoidów, diktiosomów aparatu Golgiego). <strong>Skaningowy mikroskop elektronowy (SEM)</strong> odbija elektrony od napylonej metalem powierzchni preparatu, dając kontrastowy, pseudoprzestrzenny obraz <strong>3D rzeźby powierzchni</strong> (np. ziaren pyłku, rzęsek, erytrocytów).",
          "Całkowite powiększenie mikroskopu świetlnego to iloczyn powiększenia okularu i obiektywu ($P = P_{ok} \\times P_{ob}$). Przełączenie na obiektyw o większym powiększeniu (np. z 10× na 40×) proporcjonalnie <strong>zmniejsza średnicę pola widzenia</strong>, przyciemnia obraz (wymaga otwarcia przysłony irysowej) oraz wymaga korekty ostrości wyłącznie <strong>śrubą mikrometryczną</strong>. Aby obliczyć rzeczywisty rozmiar ze zdjęcia opatrzonego podziałką (skalą liniową), zawsze przeliczaj jednostki zgodnie z drabiną metryczną: <strong>1 mm = 1000 µm = 1 000 000 nm</strong> ($1\\text{ µm} = 10^3\\text{ nm}$) i stosuj proporcję: długość obiektu na rysunku podzielona przez długość odcinka skali pomnożona przez wartość liczbową skali.",
          "W arkuszach maturalnych równie ważne jest precyzyjne odczytywanie złożonych wykresów. Przy <strong>wykresach z dwiema osiami Y</strong> (lewa i prawa oś opisują różne zmienne lub mają różne jednostki) przyporządkuj każdą krzywą do właściwej osi według legendy i oznaczeń strzałek przed wyciągnięciem wniosku. Na <strong>wykresach o skali logarytmicznej</strong> (np. krzywa wzrostu populacji bakterii: $10^2, 10^4, 10^6$) równe odstępy na osi oznaczają ten sam <em>czynnik mnożenia</em> (dziesięcio- lub stokrotny wzrost), a nie ten sam przyrost liniowy — prosta wznosząca się linia na osi logarytmicznej oznacza więc wzrost wykładniczy.",
        ],
        comparisonMatrix: {
          title:
            "Porównanie technik mikroskopowych wymaganych na maturze CKE",
          headers: [
            "Technika mikroskopowa",
            "Czynnik obrazujący",
            "Możliwość obserwacji żywych komórek",
            "Charakter obrazu i zastosowania",
          ],
          rows: [
            [
              "Świetlny (LM)",
              "Światło widzialne",
              "Tak (np. cykloza, plazmoliza)",
              "Barwny 2D; rozdzielczość ~0,2 µm; całe komórki, tkanki, chloroplasty",
            ],
            [
              "Fluorescencyjny / konfokalny",
              "Laser wzbudzający fluorochromy",
              "Tak (znakowanie GFP/barwniki)",
              "Wysoki kontrast lokalizacji konkretnych białek lub organelli, rekonstrukcje 3D",
            ],
            [
              "Transmisyjny elektronowy (TEM)",
              "Wiązka elektronów przechodząca",
              "Nie (utrwalenie, odwodnienie, próżnia)",
              "Czarno-biały płaski przekrój 2D ultrastruktury (grzebienie, tylakoidy, pory jądrowe)",
            ],
            [
              "Skaningowy elektronowy (SEM)",
              "Elektrony odbite/wtórne z powierzchni",
              "Nie (napylanie metalem, próżnia)",
              "Trójwymiarowy obraz 3D powierzchni (ziarna pyłku, włoski, mikrokosmki)",
            ],
            [
              "Obliczanie ze skali liniowej",
              "Proporcja geometryczna na zdjęciu",
              "Niezależne od techniki",
              "Rozmiar rzeczywisty = (Długość na obrazie / Długość paska skali) × Wartość skali",
            ],
          ],
          caption:
            "Pamiętaj: przekrój przez wnętrze mitochondrium = TEM; trójwymiarowa powierzchnia pyłku = SEM; żywy ruch chloroplastów = LM.",
        },
        methodologyBox: {
          title:
            "Praktyczna procedura pomiaru wielkości komórki oraz testu ostrości w LM",
          scenario:
            "Podczas obserwacji nabłonka cebuli w mikroskopie świetlnym przy okularze 10× i obiektywie 10× średnica pola widzenia wynosiła 1,6 mm, a wzdłuż niej ułożyło się dokładnie 8 podłużnych komórek. Następnie rewolwer obrócono na obiektyw 40×.",
          researchProblem:
            "Wpływ zmiany powiększenia obiektywu (z 10× na 40×) na rzeczywistą średnicę pola widzenia oraz liczbę widocznych komórek w linii.",
          hypothesis:
            "Czterokrotne zwiększenie powiększenia obiektywu zmniejsza średnicę pola widzenia oraz liczbę komórek mieszczących się w polu widzenia wzdłuż średnicy czterokrotnie.",
          independentVariable:
            "Powiększenie zastosowanego obiektywu (10× vs 40×; powiększenie całkowite 100× vs 400×).",
          dependentVariable:
            "Rzeczywista średnica pola widzenia (mm lub µm) oraz liczba komórek wzdłuż średnicy.",
          controlSetup:
            "Ten sam preparat nabłonka cebuli, ten sam okular 10× oraz stałe położenie preparatu na stoliku mikroskopu; regulacja po zmianie obiektywu wyłącznie śrubą mikrometryczną i przysłoną.",
          expectedConclusion:
            "Rzeczywista długość jednej komórki wynosi 1,6 mm / 8 = 0,2 mm = 200 µm. Przy obiektywie 40× średnica pola widzenia spada 4-krotnie do 0,4 mm (400 µm), więc mieszczą się w niej zaledwie 2 komórki.",
        },
        keyTakeaways: [
          "TEM daje płaski przekrój 2D ultrastruktury wnętrza (rybosomy, błony, grzebienie); SEM daje obraz 3D powierzchni zewnętrznej.",
          "Żywe procesy (cyklozę, plazmolizę, podziały w hodowli) można obserwować wyłącznie w mikroskopii świetlnej / konfokalnej, nigdy w TEM/SEM.",
          "Przeliczaj jednostki bez pomyłek o zera: $1\\text{ mm} = 1000\\text{ µm} = 1\\,000\\,000\\text{ nm}$.",
          "Zwiększając powiększenie w LM, zwężasz pole widzenia i używasz śruby mikrometrycznej, aby nie rozbić szkiełka nakrywkowego.",
          "Na wykresie z dwiema osiami Y lub osią logarytmiczną zawsze najpierw weryfikuj legendę, jednostkę i charakter przyrostu skali.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Zdjęcie pokazujące błony tylakoidów gran i stromę wewnątrz przeciętego chloroplastu wykonano za pomocą skaningowego mikroskopu elektronowego (SEM).",
            correctAnswer:
              "Zdjęcie przekroju wewnętrznej ultrastruktury chloroplastu wykonano za pomocą <strong>transmisyjnego mikroskopu elektronowego (TEM)</strong>, ponieważ wiązka elektronów przechodzi przez ultracienki skrawek obiektu.",
            examinerReason:
              "Mylenie TEM (przekroje wnętrza organelli) z SEM (rzeźba 3D zewnętrznej powierzchni komórek lub pyłku).",
          },
          {
            wrongAnswer:
              "Jeżeli mitochondrium ma długość 3 cm na fotografii w powiększeniu 10 000×, to jego rzeczywista długość wynosi 0,0003 mm = 300 µm.",
            correctAnswer:
              "3 cm = 30 mm = 30 000 µm; po podzieleniu przez 10 000 otrzymujemy rzeczywistą długość równą <strong>3 µm</strong>.",
            examinerReason:
              "Błąd o dwa rzędy wielkości przy zamianie milimetrów na mikrometry (1 mm to 1000 µm, nie 1 000 000 µm).",
          },
          {
            wrongAnswer:
              "Po zmianie obiektywu z 10× na 40× na ekranie mikroskopu świetlnego obraz stał się ciemniejszy i mniej ostry, więc należy mocno kręcić śrubą makrometryczną w górę i w dół.",
            correctAnswer:
              "Przy dużym powiększeniu (40×) ostrość koryguje się wyłącznie <strong>śrubą mikrometryczną</strong>, a jasność poprawia przez otwarcie <strong>przysłony (diafragmy)</strong> lub regulację kondensora.",
            examinerReason:
              "Użycie śruby makrometrycznej przy obiektywie o krótkiej odległości roboczej (40×, 100×) grozi zgnieceniem preparatu i uszkodzeniem soczewki.",
          },
          {
            wrongAnswer:
              "Na wykresie o osi Y w skali logarytmicznej (10², 10³, 10⁴ bakterii/ml) linia prosta wznosząca się w czasie oznacza stały przyrost o jednakową liczbę komórek na godzinę.",
            correctAnswer:
              "Linia prosta na skali logarytmicznej oznacza <strong>stały czynnik mnożenia (wzrost wykładniczy)</strong> w każdej kolejnej jednostce czasu — bezwzględna liczba przybywających bakterii rośnie lawinowo.",
            examinerReason:
              "Liniowa interpretacja osi logarytmicznej prowadzi do błędnego odczytu kinetyki wzrostu populacji.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m1-l4-tf",
            type: "tf",
            statement:
              "Zdolność rozdzielcza transmisyjnego mikroskopu elektronowego jest większa niż mikroskopu świetlnego dzięki krótszej długości fali wiązki elektronów w porównaniu ze światłem widzialnym.",
            isTrue: true,
            explanation:
              "Prawda — granica rozdzielczości zależy od długości fali promieniowania; wiązka elektronów o długości fali rzędu pikometrów pozwala odróżnić szczegóły rzędu ułamków nanometra.",
          },
          {
            id: "bio-m1-l4-tf-2",
            type: "tf",
            statement:
              "Mikroskopia fluorescencyjna konfokalna pozwala lokalizować wybrane białka w żywych komórkach bez konieczności tworzenia ultracienkich skrawków w próżni.",
            isTrue: true,
            explanation:
              "Prawda — wykorzystuje znakowanie fluorescencyjne (np. białkiem GFP) i optyczne przekroje laserowe przy zachowaniu środowiska wodnego żywej komórki.",
          },
          {
            id: "bio-m1-l4-mcq",
            type: "mcq",
            question:
              "Na mikrofotografii z TEM odcinek skali podpisany „500 nm” ma długość 10 mm, a widoczna podłużna bakteria mierzy 40 mm. Jaka jest rzeczywista długość tej bakterii?",
            options: ["0,2 µm", "2 µm", "20 µm", "2000 µm"],
            correctIndex: 1,
            explanation:
              "40 mm jest 4 razy dłuższe niż odcinek skali 10 mm → 4 × 500 nm = 2000 nm = 2 µm.",
          },
          {
            id: "bio-m1-l4-open",
            type: "open-rubric",
            operationalVerb: "Uzasadnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Uczeń chce zaobserwować ruch cytoplazmy (cyklozę chloroplastów) w żywych komórkach liścia moczarki kanadyjskiej. Określ, czy powinien użyć mikroskopu świetlnego (LM), czy transmisyjnego mikroskopu elektronowego (TEM), i uzasadnij wybór.",
            modelAnswer:
              "Należy użyć <strong>mikroskopu świetlnego (LM)</strong>, ponieważ umożliwia on obserwację <strong>żywych, nieutrwalonych komórek w wodzie</strong>, podczas gdy przygotowanie preparatu do TEM (utrwalenie, odwodnienie, zatopienie i umieszczenie w próżni) zabija komórki i uniemożliwia obserwację ruchu.",
            rubricChecklist: [
              "wskazano mikroskop świetlny (LM)",
              "odniesiono się do możliwości obserwacji żywych komórek i przebiegu ruchu w czasie rzeczywistym",
              "wskazano, że preparatyka lub próżnia w TEM zabijają komórkę i zatrzymują cyklozę",
            ],
          },
          {
            id: "bio-m1-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–1 pkt",
            prompt:
              "Na rysunku wykonanym na podstawie obrazu TEM jądro komórkowe ma średnicę 6,4 cm, a podziałka skali oznaczona jako „2 µm” ma długość 1,6 cm. Oblicz rzeczywistą średnicę tego jądra w mikrometrach oraz całkowite powiększenie obrazu.",
            modelAnswer:
              "Stosunek długości na rysunku do paska skali wynosi $6{,}4\\text{ cm} / 1{,}6\\text{ cm} = 4$, więc rzeczywista średnica jądra to $4 \\times 2\\text{ µm} =$ <strong>8 µm</strong>. Ponieważ $1{,}6\\text{ cm} = 16\\,000\\text{ µm}$, powiększenie wynosi $16\\,000\\text{ µm} / 2\\text{ µm} =$ <strong>8000×</strong>.",
            rubricChecklist: [
              "prawidłowo obliczono rzeczywistą średnicę jądra równą 8 µm",
              "prawidłowo przeliczono 1,6 cm na 16 000 µm (lub 6,4 cm na 64 000 µm)",
              "obliczono powiększenie równe 8000×",
            ],
          },
          {
            id: "bio-m1-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Na schemacie przekroju ziarna pyłku widać dokładnie strukturę warstwową ściany komórkowej oraz kształt aparatów Golgiego, natomiast na drugim zdjęciu widoczna jest jedynie trójwymiarowa rzeźba kolców egziny na zewnętrznej powierzchni ziarna. Przyporządkuj obydwa obrazy do typów mikroskopów elektronowych i wyjaśnij różnicę w sposobie tworzenia obrazu.",
            modelAnswer:
              "Przekrój wnętrza wykonano w <strong>TEM</strong>, gdzie wiązka elektronów <strong>przechodzi przez ultracienki skrawek</strong> preparatu, uwidaczniając wewnętrzne błony i warstwy. Obraz powierzchni kolców wykonano w <strong>SEM</strong>, w którym wiązka elektronów <strong>skanuje i odbija się od powierzchni</strong> obiektu napylonego metalem, dając obraz 3D.",
            rubricChecklist: [
              "przyporządkowano przekrój wnętrza do TEM oraz rzeźbę powierzchni do SEM",
              "wskazano przechodzenie wiązki elektronów przez ultracienki skrawek w TEM",
              "wskazano skanowanie / odbicie elektronów od powierzchni preparatu w SEM",
            ],
          },
        ],
        audioSummaryScript:
          "Przy zadaniach z mikrofotografii na maturze zwróć uwagę najpierw na typ obrazu. Mikroskop świetlny pokazuje żywe obiekty i kolory z rozdzielczością do około dwóch dziesiątych mikrometra. Mikroskop elektronowy transmisyjny TEM daje płaskie, wysokorozdzielcze przekroje przez wnętrze mitochondriów czy retikulum, a mikroskop skaningowy SEM ukazuje trójwymiarową powierzchnię struktur. W obliczeniach wielkości obiektu ze zdjęcia najlepiej mierzyć linijką lub stosować proporcję względem podanej skali liniowej i zawsze przeliczać milimetry na mikrometry: jeden milimetr to tysiąc mikrometrów.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2021 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2021-maj-f2015",
            taskHint:
              "Zad. 5: analiza dokumentacji obserwacji mikroskopowej i parametrów obrazu",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2018 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2018-maj-f2015",
            taskHint:
              "Zad. 2 i Zad. 7: rozpoznawanie organelli na zdjęciu TEM oraz błąd preparacji mikroskopowej",
          },
        ],
      }),
    ],
  },
  {
    id: "bio-mod-2",
    title: "Moduł 2: Chemizm Życia i Komórka",
    isFreePreview: false,
    lessons: [
      makeBioLesson({
        id: "bio-m2-l1",
        title:
          "Woda, pierwiastki biogenne, węglowodany i lipidy — budowa chemiczna a funkcja biologiczna",
        estimatedMinutes: 21,
        examWeightLabel: "Pewniak CKE • 3–5 pkt z biochemii komórki",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-11-sklad-chemiczny-organizmow-zwiazki-organiczne-i-sacharydy",
        relatedChapter: {
          label: "Skład chemiczny organizmów i sacharydy (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-11-sklad-chemiczny-organizmow-zwiazki-organiczne-i-sacharydy",
        },
        summary:
          "Dipolowa budowa wody i wiązania wodorowe, rola makro- i mikroelementów (Mg, Fe, Ca, P, N, I), wiązania α- i β-glikozydowe, cukry redukujące vs nieredukujące, reakcje wykrywawcze oraz budowa TAG, fosfolipidów i cholesterolu.",
        coreExplanation: [
          "Cząsteczka <strong>wody</strong> jest elektrycznym <strong>dipolem</strong> o budowie kątowej (kąt H−O−H wynosi <strong>104,5°</strong>): silnie elektroujemny atom tlenu przyciąga elektrony wiązań kowalencyjnych, uzyskując cząstkowy ładunek ujemny ($\\delta^-$), a atomy wodoru ładunek dodatni ($\\delta^+$). Przyciąganie elektrostatyczne między atomami H jednej cząsteczki a atomem O sąsiedniej tworzy <strong>międzycząsteczkowe wiązania wodorowe</strong>. Warunkują one wysokie <strong>ciepło parowania</strong> (ochładzanie organizmu przez pocenie i transpirację), duże <strong>ciepło właściwe</strong> (stabilizacja termiczna tkanek i zbiorników wodnych), <strong>siły kohezji i adhezji</strong> (ciągły słup wody w naczyniach ksylemu), wysokie napięcie powierzchniowe oraz maksymalną gęstość wody w <strong>4 °C</strong> (lód unosi się na powierzchni, izolując organizmy wodne zimą).",
          "Wśród pierwiastków budulcowych i regulacyjnych <strong>makroelementy</strong> (C, H, O, N, P, S oraz Ca, Mg, K, Na, Cl) stanowią > 0,01 % suchej masy, natomiast <strong>mikroelementy</strong> (Fe, Cu, Zn, Mn, I, Co, F) występują w ilościach śladowych, lecz są niezastąpione jako kofaktory i składniki grup prostetycznych. Na egzaminie CKE najczęściej pojawiają się: <strong>magnez (Mg²⁺)</strong> jako atom centralny chlorofilu i aktywator enzymów wykorzystujących ATP; <strong>żelazo (Fe²⁺)</strong> w hemie hemoglobiny, mioglobiny i cytochromów; <strong>wapń (Ca²⁺)</strong> budujący hydroksyapatyt kości oraz inicjujący skurcz mięśni, egzocytozę neuroprzekaźników i krzepnięcie krwi; <strong>fosfor (P)</strong> w resztach fosforanowych ATP i kwasów nukleinowych; <strong>azot (N)</strong> w aminokwasach i zasadach azotowych oraz <strong>jod (I)</strong> niezbędny do syntezy hormonów tarczycy (T₃, T₄).",
          "O funkcji <strong>polisacharydów</strong> decyduje przestrzenna konfiguracja wiązań O-glikozydowych. Wiązania <strong>α-1,4</strong> oraz rozgałęzienia <strong>α-1,6</strong> nadają łańcuchom helikalną, łatwo dostępną dla enzymów strukturę zapasową: roślinną <strong>skrobię</strong> (amyloza nierozgałęziona + rozgałęziona amylopektyna) oraz zwierzęco-grzybowy <strong>glikogen</strong> (gęsto rozgałęziony α-1,6 co 8–12 reszt, zapewniający wiele końców nieredukujących do błyskawicznego uwalniania glukozy). Przeciwnie, wiązania <strong>β-1,4-glikozydowe</strong> (wymagające obrócenia co drugiej reszty β-glukozy o 180°) wymuszają prostoliniowy przebieg łańcuchów <strong>celulozy</strong>, które łączą się między sobą licznymi wiązaniami wodorowymi w nierozpuszczalne, wytrzymałe mechanicznie <strong>mikrofibryle</strong> ściany komórkowej (rozkładane wyłącznie przez celulazy, których kręgowce same nie syntetyzują); podobnie <strong>chityna</strong> zbudowana z N-acetyloglukozaminy połączonej wiązaniami β-1,4 buduje ściany grzybów i oskórek stawonogów.",
          "Wszystkie monosacharydy (glukoza, fruktoza, ryboza) oraz disacharydy z wolną grupą półacetalową (<strong>maltoza</strong>, <strong>laktoza</strong>) są <strong>cukrami redukującymi</strong> — dają pozytywną <strong>próbę Trommera lub Benedicta</strong> (wytrącenie ceglastoczerwonego osadu $\\text{Cu}_2\\text{O}$ po podgrzaniu). <strong>Sacharoza</strong> (glukoza + fruktoza połączone wiązaniem α-1,2-β-glikozydowym blokującym obie grupy redukujące) jest <strong>cukrem nieredukującym</strong>, co czyni ją chemicznie obojętną w transporcie w rurkach sitowych łyka i daje wynik ujemny w próbie Trommera przed uprzednią hydrolizą kwasową lub enzymatyczną. Skrobię wykrywa się <strong>płynem Lugola</strong> ($\\text{I}_2$ w KI wnika w helisę amylozy → granatowe zabarwienie), lipidy — barwnikiem <strong>Sudan III</strong> (czerwone kropelki), a białka — <strong>próbą biuretową</strong> (fioletowy kompleks przy co najmniej dwóch wiązaniach peptydowych) lub <strong>ksantoproteinową</strong> (żółte zabarwienie przy resztach aromatycznych pod wpływem stężonego $\\text{HNO}_3$).",
          "<strong>Lipidy</strong> łączy hydrofobowość lub amfipatyczność. <strong>Triacyloglicerole (TAG)</strong> zbudowane z glicerolu i trzech kwasów tłuszczowych (wiązania estrowe) są doskonałym magazynem energii i izolacją termiczną, gdyż wyższy stopień zredukowania atomów węgla dostarcza ponad 2× więcej energii na gram (ok. 38 kJ/g) niż węglowodany (ok. 17 kJ/g), a hydrofobowość pozwala gromadzić je bez ciężkiej wody hydratacyjnej (oraz uwalniać dużo wody metabolicznej podczas β-oksydacji). <strong>Fosfolipidy</strong> (glicerol + 2 kwasy tłuszczowe + grupa fosforanowa z polarnym podstawnikiem) są <strong>amfipatyczne</strong> i spontanicznie formują dwuwarstwę błon biologicznych, natomiast <strong>cholesterol</strong> (steroid z czteropierścieniowym rdzeniem i krótką grupą −OH) wbudowuje się w błony zwierzęce jako bufor płynności i prekursor hormonów steroidowych oraz witaminy D₃.",
        ],
        comparisonMatrix: {
          title:
            "Porównanie głównych polisacharydów i testów wykrywających makrocząsteczki",
          headers: [
            "Związek / Test",
            "Monomer i typ wiązania",
            "Struktura i funkcja",
            "Reakcja charakterystyczna / wynik",
          ],
          rows: [
            [
              "Skrobia (amyloza + amylopektyna)",
              "α-D-glukoza; α-1,4 i α-1,6 (co ok. 24–30 reszt)",
              "Ziarna zapasowe w plastydach roślin; hydroliza przez amylazę",
              "Płyn Lugola → granatowoczarne zabarwienie",
            ],
            [
              "Glikogen",
              "α-D-glukoza; α-1,4 i gęste α-1,6 (co 8–12 reszt)",
              "Szybki zapas energii w wątrobie i mięśniach zwierząt oraz u grzybów",
              "Płyn Lugola → czerwonobrunatne zabarwienie",
            ],
            [
              "Celuloza",
              "β-D-glukoza; wyłącznie β-1,4",
              "Proste łańcuchy spięte wiązaniami H w mikrofibryle ściany roślin",
              "Brak reakcji z amylazą; rozkład przez celulazy symbiontów",
            ],
            [
              "Chityna",
              "N-acetyloglukozamina; wyłącznie β-1,4",
              "Ściana komórkowa grzybów i egzoszkielet stawonogów",
              "Nierozpuszczalna w wodzie i kwasach rozcieńczonych",
            ],
            [
              "Cukry redukujące vs Sacharoza",
              "Wolna grupa aldehydowa/ketonowa vs zablokowane wiązanie α-1,2-β",
              "Glukoza/maltoza/laktoza redukują; sacharoza jest obojętna w transporcie",
              "Trommer/Benedict: ceglasty osad Cu₂O (sacharoza = wynik ujemny)",
            ],
            [
              "Lipidy (TAG) i Białka",
              "Wiązania estrowe (TAG) vs wiązania peptydowe (białka)",
              "TAG: magazyn bezwodny; Białka: struktura i kataliza",
              "Sudan III (lipidy na czerwono); Biuret (fiolet) / Ksantoproteinowa (żółć)",
            ],
          ],
          caption:
            "Pamiętaj: hydroliza sacharozy (np. w obecności HCl na gorąco lub inwertazy) uwalnia glukozę i fruktozę, które następnie dają pozytywną próbę Trommera.",
        },
        methodologyBox: {
          title:
            "Doświadczenie diagnostyczne: Wykrywanie redukujących właściwości cukrów przed i po hydrolizie",
          scenario:
            "Przygotowano 3 probówki: (1) 2 cm³ 1 % roztworu glukozy, (2) 2 cm³ 1 % roztworu sacharozy, (3) 2 cm³ 1 % roztworu sacharozy zakwaszonego HCl, zagotowanego przez 5 min i zobojętnionego NaOH. Do wszystkich trzech dodano świeży wodorotlenek miedzi(II) (odczynnik Trommera) i podgrzano do wrzenia.",
          researchProblem:
            "Porównanie właściwości redukujących glukozy, sacharozy oraz produktów kwasowej hydrolizy sacharozy w próbie Trommera.",
          hypothesis:
            "Roztwór sacharozy daje wynik pozytywny próby Trommera dopiero po uprzedniej hydrolizie wiązania glikozydowego do monosacharydów.",
          independentVariable:
            "Rodzaj cukru / przeprowadzenie uprzedniej hydrolizy kwasowej sacharozy.",
          dependentVariable:
            "Barwa roztworu i wytrącenie ceglastoczerwonego osadu tlenku miedzi(I) ($\\text{Cu}_2\\text{O}$).",
          controlSetup:
            "Kontrola pozytywna: probówka (1) z glukozą; dodatkowo warto dodać kontrolę negatywną z samą wodą destylowaną i odczynnikiem Trommera (oraz ślepą próbę z samym HCl + NaOH bez sacharozy).",
          expectedConclusion:
            "W probówce (1) i (3) pojawia się ceglastoczerwony osad Cu₂O, a w probówce (2) zawiesina czernieje (powstaje CuO), co dowodzi, że sacharoza jest cukrem nieredukującym przed rozpadem do glukozy i fruktozy.",
        },
        keyTakeaways: [
          "Kątowa budowa dipola wody ($104{,}5^\\circ$) umożliwia międzycząsteczkowe wiązania wodorowe odpowiedzialne za wysokie ciepło parowania, ciepło właściwe, kohezję i maksymalną gęstość w 4 °C.",
          "Wiązania α-glikozydowe (skrobia, glikogen) budują spiralne magazyny energii, a wiązania β-1,4 (celuloza, chityna) — proste włókna strukturalne.",
          "Sacharoza nie redukuje odczynnika Trommera/Benedicta przed hydrolizą, w przeciwieństwie do glukozy, fruktozy, maltozy i laktozy.",
          "TAG magazynują ponad 2× więcej energii niż cukry bez obciążenia wodą osmotyczną; amfipatyczne fosfolipidy tworzą dwuwarstwy, a cholesterol stabilizuje błony zwierzęce.",
          "Kluczowe testy: Lugola (skrobia → granat), Trommer/Benedict (cukry redukujące → ceglasty Cu₂O), Sudan III (lipidy → czerwień), biuretowy (wiązania peptydowe → fiolet).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Woda ma wysokie napięcie powierzchniowe, ponieważ wewnątrz samej cząsteczki H₂O występują wiązania wodorowe między tlenem a wodorem.",
            correctAnswer:
              "Wiązania wodorowe tworzą się <strong>między różnymi polarnymi cząsteczkami wody</strong> (międzycząsteczkowo), natomiast wewnątrz pojedynczej cząsteczki H₂O atomy łączą spolaryzowane wiązania kowalencyjne.",
            examinerReason:
              "Pomylenie oddziaływań wewnątrz- i międzycząsteczkowych przekreśla wyjaśnienie właściwości fizykochemicznych wody.",
          },
          {
            wrongAnswer:
              "Sacharoza ulega bezpośredniemu spalaniu w mitochondrium bez hydrolizy i od razu daje ceglasty osad w próbie Trommera.",
            correctAnswer:
              "Sacharoza jest <strong>cukrem nieredukującym</strong> (obie grupy funkcyjne biorą udział w wiązaniu glikozydowym), dlatego nie daje pozytywnej próby Trommera przed hydrolizą do glukozy i fruktozy.",
            examinerReason:
              "Próba Trommera/Benedicta wykrywa wyłącznie cukry z wolną grupą redukującą (np. glukozę, maltozę, laktozę).",
          },
          {
            wrongAnswer:
              "Białko daje pozytywną próbę biuretową dopiero po rozłożeniu wiązań peptydowych na pojedyncze aminokwasy.",
            correctAnswer:
              "Próba biuretowa (fioletowe zabarwienie z jonami Cu²⁺ w środowisku zasadowym) wymaga obecności co najmniej <strong>dwóch nienaruszonych wiązań peptydowych</strong> — pojedyncze aminokwasy i dipeptydy dają wynik ujemny.",
            examinerReason:
              "Mylenie reakcji wykrywającej wiązania peptydowe (biuretowa) z reakcją na pierścienie aromatyczne (ksantoproteinowa).",
          },
          {
            wrongAnswer:
              "Niedobór magnezu (Mg²⁺) u rośliny hamuje bezpośrednio wiązanie tlenu przez hemoglobinę lub budowę błonowych fosfolipidów.",
            correctAnswer:
              "Niedobór Mg²⁺ u roślin powoduje <strong>chlorozę liści</strong> (zahamowanie syntezy <strong>chlorofilu</strong>, którego atom centralny stanowi Mg²⁺) oraz spadek aktywności enzymów przenoszących grupy fosforanowe (ATP).",
            examinerReason:
              "Mylenie funkcji jonów Mg²⁺ (chlorofil, enzymy ATP) z Fe²⁺ (hem) oraz fosforem (fosfolipidy, kwasy nukleinowe).",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m2-l1-tf",
            type: "tf",
            statement:
              "Większe rozgałęzienie cząsteczki glikogenu niż amylopektyny zwiększa liczbę końców nieredukujących, co pozwala enzymom szybko uwalniać wiele cząsteczek glukozy równocześnie podczas wysiłku.",
            isTrue: true,
            explanation:
              "Prawda — rozkład enzymatyczny glikogenu przez fosforylazę glikogenową zachodzi od końców nieredukujących łańcucha, więc gęste rozgałęzienia α-1,6 maksymalizują szybkość mobilizacji glukozy.",
          },
          {
            id: "bio-m2-l1-tf-2",
            type: "tf",
            statement:
              "Największą gęstość czysta woda osiąga w temperaturze 0 °C tuż przed zamarznięciem, dlatego lód opada na dno głębokich jezior.",
            isTrue: false,
            explanation:
              "Fałsz — maksymalna gęstość wody przypada na 4 °C; w 0 °C krystaliczna sieć lodu utrzymywana wiązaniami wodorowymi ma większą objętość i mniejszą gęstość, dzięki czemu lód unosi się na powierzchni.",
          },
          {
            id: "bio-m2-l1-mcq",
            type: "mcq",
            question:
              "Która właściwość sprawia, że triacyloglicerole są korzystniejszym długoterminowym materiałem zapasowym ptaków wędrownych niż glikogen?",
            options: [
              "Są dobrze rozpuszczalne w wodzie i łatwo dyfundują przez błony bez przenośników.",
              "Mają wyższy stopień zredukowania atomów węgla, dają ponad dwa razy więcej energii na gram i są magazynowane bez ciężkiej wody hydratacyjnej.",
              "Wchodzą w skład osłon mielinowych i przewodzą impuls szybciej niż węglowodany.",
              "Mogą ulegać beztlenowej glikolizie w erytrocytach podczas wysokiego lotu.",
            ],
            correctIndex: 1,
            explanation:
              "Hydrofobowość lipidów eliminuje masę związanej wody osmotycznej, a wyższy udział wiązań C−H zwiększa zysk energii metabolicznej (i wody metabolicznej) podczas β-oksydacji.",
          },
          {
            id: "bio-m2-l1-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wyjaśnij, w jaki sposób budowa cząsteczki celulozy umożliwia jej pełnienie funkcji mechanicznej w ścianie komórkowej roślin oraz chroni ją przed rozkładem przez typowe enzymy trawienne zwierząt.",
            modelAnswer:
              "Reszty β-glukozy połączone <strong>wiązaniami β-1,4-glikozydowymi</strong> tworzą proste, nierozgałęzione łańcuchy połączone licznymi <strong>wiązaniami wodorowymi</strong> w wytrzymałe mechanicznie <strong>mikrofibryle</strong>. Kręgowce nie wytwarzają <strong>celulaz</strong> specyficznych dla wiązań typu β, dlatego nie trawią celulozy samodzielnie.",
            rubricChecklist: [
              "wskazano obecność wiązań β-1,4-glikozydowych tworzących proste łańcuchy",
              "odniesiono się do wiązań wodorowych między łańcuchami budujących sztywne mikrofibryle",
              "uzasadniono odporność na enzymy zwierząt brakiem celulaz hydrolizujących wiązania β-1,4",
            ],
          },
          {
            id: "bio-m2-l1-open-2",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "Wielbłąd jednogarbny w trakcie wielodniowej wędrówki przez pustynię bez dostępu do wody pitnej wykorzystuje zapasy triacylogliceroli zgromadzone w garbie zamiast glikogenu. Wykaż dwie korzyści biochemiczne takiego przystosowania.",
            modelAnswer:
              "Po pierwsze, całkowite utlenienie triacylogliceroli (bogatych w atomy wodoru) dostarcza <strong>ponad dwukrotnie więcej energii na gram</strong> masy niż cukry oraz generuje <strong>więcej wody metabolicznej</strong> w łańcuchu oddechowym. Po drugie, hydrofobowe lipidy nie wiążą ciężkiej wody hydratacyjnej w komórkach tłuszczowych.",
            rubricChecklist: [
              "wskazano ponad dwukrotnie wyższą wydajność energetyczną TAG w przeliczeniu na gram",
              "powiązano wysoki udział atomów wodoru z wytwarzaniem większej ilości wody metabolicznej",
              "wskazano hydrofobowość / magazynowanie bez wody hydratacyjnej (lub funkcję termoizolacyjną przy położeniu w garbie zamiast pod skórą)",
            ],
          },
          {
            id: "bio-m2-l1-open-3",
            type: "open-rubric",
            operationalVerb: "Zaprojektuj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Dysponujesz dwiema nieoznaczonymi probówkami A i B: jedna zawiera roztwór skrobi, a druga roztwór białka albuminy. Zaprojektuj prosty test z użyciem jednego wybranego odczynnika pozwalający jednoznacznie odróżnić oba roztwory i podaj oczekiwane wyniki w obu probówkach.",
            modelAnswer:
              "Do obu probówek dodajemy po kilka kropli <strong>płynu Lugola</strong> (jodu w jodku potasu) i obserwujemy zabarwienie w temperaturze pokojowej. <strong>Wynik</strong>: w probówce ze skrobią pojawi się charakterystyczne <strong>granatowoczarne zabarwienie</strong> (kompleks jodu w helisie amylozy), natomiast w probówce z albuminą barwa pozostanie żółtobrunatna (wynik negatywny). (Alternatywnie: próba biuretowa daje fiolet wyłącznie w probówce z białkiem).",
            rubricChecklist: [
              "wybrano jeden swoisty odczynnik diagnostyczny (np. płyn Lugola albo odczynnik biuretowy)",
              "opisano przeprowadzenie testu dla obu nieoznaczonych prób w tych samych warunkach",
              "podano precyzyjne barwy wyniku dodatniego dla jednej próby i ujemnego dla drugiej",
            ],
          },
        ],
        audioSummaryScript:
          "W dziale chemizmu życia łącz zawsze rodzaj wiązania z funkcją cząsteczki. Międzycząsteczkowe wiązania wodorowe wody tłumaczą wysokie ciepło parowania podczas pocenia i transpiracji oraz kohezję w ksylemie. W polisacharydach wiązania alfa w skrobi i glikogenie tworzą spiralne struktury łatwe do szybkiej hydrolizy energetycznej, a liczne rozgałęzienia alfa jeden-sześć glikogenu przyspieszają uwalnianie glukozy w mięśniach. W celulozie wiązania beta jeden-cztery prostują łańcuchy w mocne włókna ściany komórkowej. Z kolei tłuszcze obojętne magazynują dwukrotnie więcej energii bez wiązania wody, a amfipatyczne fosfolipidy spontanicznie formują dwuwarstwę błon.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2016 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2016-maj-f2015",
            taskHint:
              "Zad. 1 i Zad. 4: właściwości fizykochemiczne wody oraz rola dwuwarstwy fosfolipidowej",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2022 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2022-maj-f2015",
            taskHint:
              "Zad. 3: porównanie cech sacharozy (transportowej) i skrobi (zapasowej)",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m2-l2",
        title:
          "Białka i kwasy nukleinowe: jon obojnaczy, struktura I–IV rzędu, denaturacja vs wysalanie i obliczenia Chargaffa",
        estimatedMinutes: 20,
        examWeightLabel: "Pewniak CKE • 3–5 pkt w biochemii i genetyce",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-20-aminokwasy-bialka-oraz-nukleotydy-i-kwasy-nukleinowe",
        relatedChapter: {
          label: "Aminokwasy, białka i kwasy nukleinowe (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-20-aminokwasy-bialka-oraz-nukleotydy-i-kwasy-nukleinowe",
        },
        summary:
          "Właściwości amfoteryczne aminokwasów i polarność podstawników R, stabilizacja struktur I–IV rzędu białek, denaturacja vs odwracalne wysalanie oraz porównanie DNA i RNA z regułami Chargaffa i stabilnością par G≡C.",
        coreExplanation: [
          "Każdy z 20 aminokwasów białkowych zawiera przy węglu α grupę aminową ($-\\text{NH}_2$), karboksylową ($-\\text{COOH}$), atom wodoru oraz specyficzny <strong>podstawnik boczny R</strong> (hydrofobowy lub hydrofilowy: polarny nienaładowany, zasadowy albo kwasowy). W roztworze o fizjologicznym pH aminokwasy występują jako <strong>jony obojnacze (zwitteriony)</strong> ($^+\\text{H}_3\\text{N}-\\text{CHR}-\\text{COO}^-$), dzięki czemu pełnią rolę buforów pH: w środowisku silnie kwaśnym przyjmują proton stając się kationem, a w zasadowym oddają proton tworząc anion. Łączą się kowalencyjnym <strong>wiązaniem peptydowym</strong> ($-\\text{CO}-\\text{NH}-$) powstającym w wyniku kondensacji między grupą karboksylową jednego aminokwasu a grupą aminową kolejnego.",
          "Konformacja białka organizuje się na czterech poziomach: <strong>struktura I-rzędowa</strong> to uwarunkowana genetycznie kolejność aminokwasów (wiązania peptydowe); <strong>struktura II-rzędowa</strong> (α-helisa i β-harmonijka) jest stabilizowana wyłącznie <strong>wiązaniami wodorowymi między grupami szkieletu peptydowego</strong>; <strong>struktura III-rzędowa</strong> (pofałdowanie domeny przestrzennej decydujące o kształcie centrum aktywnego) utrzymują oddziaływania między podstawnikami R — kowalencyjne <strong>mostki dwusiarczkowe ($-\\text{S}-\\text{S}-$)</strong> między resztami cysteiny, wiązania jonowe, wodorowe oraz oddziaływania hydrofobowe (ukrycie niepolarnych R do wnętrza białka w wodzie); <strong>struktura IV-rzędowa</strong> występuje wyłącznie w białkach zbudowanych z co najmniej dwóch oddzielnych łańcuchów polipeptydowych (np. 4 podjednostki hemoglobiny).",
          "<strong>Wysalanie (koagulacja odwracalna)</strong> zachodzi pod wpływem soli metali lekkich (np. NaCl, $(\\text{NH}_4)_2\\text{SO}_4$), które odbierają cząsteczkom białka jedynie wodną <strong>otoczkę hydratacyjną (solwatacyjną)</strong> bez naruszania struktury II-, III- i IV-rzędowej; po rozcieńczeniu wodą białko odzyskuje otoczkę i wraca do roztworu aktywne biologicznie. Przeciwnie, <strong>denaturacja</strong> (wysoka temperatura, skrajne pH, sole metali ciężkich $\\text{Pb}^{2+}$, $\\text{Hg}^{2+}$, $\\text{Cu}^{2+}$, alkohole) niszczy słabe wiązania i mostki dwusiarczkowe podtrzymujące wyższe rzędy struktury, prowadząc do trwałej utraty aktywności, choć <strong>nie zrywa wiązań peptydowych</strong> (struktura I-rzędowa pozostaje nienaruszona).",
          "<strong>Kwasy nukleinowe</strong> (DNA i RNA) to polinukleotydy łączone kowalencyjnymi wiązaniami <strong>3',5'-fosfodiestrowymi</strong> między resztą fosforanową przy C5' jednego nukleotydu a grupą $-\\text{OH}$ przy C3' cukru kolejnego nukleotydu, co nadaje każdej nici wyraźną kierunkowość $5' \\rightarrow 3'$. W podwójnej helisie DNA dwie nici biegną <strong>antyrównolegle</strong> i łączą się wiązaniami wodorowymi według ścisłej komplementarności zasad: puryna z pirymidyną — <strong>A=T (2 wiązania wodorowe)</strong> oraz <strong>G≡C (3 wiązania wodorowe)</strong>. W kwasach RNA występuje cukier ryboza (z grupą $-\\text{OH}$ przy C2', co czyni RNA mniej stabilnym chemicznie niż DNA), uracyl zamiast tyminy oraz zwykle jedna nić zdolna do lokalnego fałdowania (np. pętle w tRNA i rRNA).",
          "W dwuniciowym DNA obowiązują <strong>reguły Chargaffa</strong>: molowy udział adeniny równa się udziałowi tyminy ($\\%\\text{A} = \\%\\text{T}$), a guaniny równa się cytozynie ($\\%\\text{G} = \\%\\text{C}$), skąd $\\%\\text{A} + \\%\\text{G} = \\%\\text{T} + \\%\\text{C} = 50\\%$ (puryny = pirymidyny). Ponieważ para G≡C jest spojona trzema wiązaniami wodorowymi (a A=T tylko dwoma), fragment DNA o wyższej zawartości par G−C charakteryzuje się wyższą <strong>temperaturą topnienia ($T_m$)</strong> — wymaga dostarczenia większej ilości energii cieplnej do rozdzielenia obu nici na pojedyncze łańcuchy (denaturacji termicznej DNA).",
        ],
        comparisonMatrix: {
          title:
            "Porównanie strukturalne i biochemiczne DNA oraz RNA w standardzie CKE",
          headers: [
            "Cecha porównawcza",
            "DNA (kwas deoksyrybonukleinowy)",
            "RNA (kwas rybonukleinowy)",
            "Znaczenie biologiczne różnicy",
          ],
          rows: [
            [
              "Cukier (pentoza)",
              "Deoksyryboza (brak grupy −OH przy C2')",
              "Ryboza (grupa −OH przy C2')",
              "DNA jest odporniejszy na hydrolizę zasadową jako nośnik informacji",
            ],
            [
              "Zasady pirymidynowe",
              "Cytozyna (C) i tymina (T)",
              "Cytozyna (C) i uracyl (U)",
              "Tymina ułatwia naprawę samoistnej deaminacji cytozyny do uracylu",
            ],
            [
              "Liczba nici",
              "Zwykle dwuniciowa, antyrównoległa helisa",
              "Zwykle jednoniciowy (z odcinkami dwuniciowymi w tRNA/rRNA)",
              "Podwójna nić zapewnia matrycę do półkonserwatywnej replikacji i naprawy",
            ],
            [
              "Reguła Chargaffa",
              "%A = %T oraz %G = %C",
              "Zwykle %A ≠ %U i %G ≠ %C (brak pełnej drugiej nici)",
              "Pozwala obliczać skład zasad dwuniciowego DNA i rozpoznawać wirusy ssDNA/dsDNA",
            ],
            [
              "Wiązania szkieletu",
              "3',5'-fosfodiestrowe (kierunek 5'→3')",
              "3',5'-fosfodiestrowe (kierunek 5'→3')",
              "Jednolita polarność syntezy przez polimerazy DNA i RNA",
            ],
          ],
          caption:
            "Uwaga maturalna: jeżeli w zadaniu podano genom wirusa o składzie A = 28 %, T = 18 %, G = 24 %, C = 30 %, to z naruszenia reguły Chargaffa wynika, że jest to DNA jednoniciowe (ssDNA).",
        },
        methodologyBox: {
          title:
            "Doświadczenie: Odróżnienie odwracalnego wysalania białek od nieodwracalnej denaturacji",
          scenario:
            "Roztwór albuminy jaja kurzego rozdzielono do dwóch probówek: do (A) dodano nasyconego roztworu $(NH_4)_2SO_4$ (siarczanu(VI) amonu), a do (B) roztworu $CuSO_4$ (siarczanu(II) miedzi(II)). W obu probówkach wytrącił się osad. Następnie do obu probówek dolano dziesięciokrotny nadmiar wody destylowanej.",
          researchProblem:
            "Porównanie odwracalności strącania białka pod wpływem soli metalu lekkiego (amoniowego) oraz soli metalu ciężkiego (miedzi).",
          hypothesis:
            "Osad białka wytrącony solą amonową rozpuszcza się po rozcieńczeniu wodą, natomiast osad powstały pod wpływem kationów miedzi(II) nie ulega ponownemu rozpuszczeniu.",
          independentVariable:
            "Rodzaj dodanej soli ($(NH_4)_2SO_4$ vs $CuSO_4$).",
          dependentVariable:
            "Rozpuszczenie lub utrzymanie się osadu białkowego po dodaniu wody destylowanej.",
          controlSetup:
            "Probówka kontrolna z samym roztworem albuminy i wodą destylowaną w tej samej objętości oraz stałej temperaturze pokojowej.",
          expectedConclusion:
            "W probówce A zaszło odwracalne wysalanie (odbudowa otoczki hydratacyjnej po dolaniu wody), a w probówce B nieodwracalna denaturacja wywołana przez jony metalu ciężkiego ($Cu^{2+}$).",
        },
        keyTakeaways: [
          "W roztworze o fizjologicznym pH aminokwas tworzy jon obojnaczy ($^+\\text{H}_3\\text{N}-\\text{CHR}-\\text{COO}^-$), nadając białkom właściwości buforowe.",
          "Denaturacja niszczy wyższe rzędy struktury białka (II, III, IV) i funkcję biologiczną, ale nie zrywa wiązań peptydowych (I-rzędowa pozostaje).",
          "Wysalanie solami metali lekkich usuwa tylko otoczkę wodną i jest odwracalne; sole metali ciężkich, skrajne pH i wysoka temperatura denaturują białko.",
          "W dwuniciowym DNA pary G≡C mają 3 wiązania wodorowe (wyższa temperatura topnienia $T_m$), a pary A=T mają 2 wiązania wodorowe.",
          "Reguły Chargaffa ($\\%\\text{A}=\\%\\text{T}$, $\\%\\text{G}=\\%\\text{C}$) obowiązują wyłącznie w kwasach dwuniciowych.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Podczas denaturacji białka w temperaturze 80 °C dochodzi do rozerwania wszystkich wiązań peptydowych w łańcuchu polipeptydowym.",
            correctAnswer:
              "Denaturacja <strong>nie narusza wiązań peptydowych</strong> (struktura I-rzędowa pozostaje nienaruszona) — zrywa jedynie słabsze oddziaływania (wodorowe, jonowe, hydrofobowe) oraz ewentualne mostki dwusiarczkowe utrzymujące wyższe rzędy struktury.",
            examinerReason:
              "Hydrolizę wiązań peptydowych przeprowadzają enzymy proteolityczne lub długotrwałe gotowanie w stężonym kwasie/zasadzie, a nie zwykła denaturacja termiczna.",
          },
          {
            wrongAnswer:
              "Im więcej par A−T zawiera fragment DNA, tym wyższa jest jego temperatura denaturacji (topnienia).",
            correctAnswer:
              "Wyższą temperaturę topnienia ma fragment bogatszy w <strong>pary G≡C</strong>, ponieważ między guaniną i cytozyną występują <strong>trzy wiązania wodorowe</strong>, a między adeniną i tyminą tylko dwa.",
            examinerReason:
              "Odwrócenie liczby wiązań wodorowych między parami zasad azotowych — bardzo częsty błąd w zadaniach na porównanie stabilności DNA.",
          },
          {
            wrongAnswer:
              "Strukturę drugorzędową białka (α-helisę i β-harmonijkę) stabilizują wiązania między grupami bocznymi R sąsiednich aminokwasów.",
            correctAnswer:
              "Strukturę II-rzędową stabilizują <strong>wiązania wodorowe między grupami C=O i N−H głównego szkieletu peptydowego</strong>; oddziaływania między podstawnikami R budują dopiero strukturę III-rzędową.",
            examinerReason:
              "Precyzyjne rozróżnienie rzędowości struktury w kluczu CKE wymaga przypisania wiązań do szkieletu vs podstawników R.",
          },
          {
            wrongAnswer:
              "Jeśli w nici DNA udział adeniny wynosi 22 %, to udział cytozyny wynosi również 22 %.",
            correctAnswer:
              "W dwuniciowym DNA przy $\\text{A} = 22\\%$ również $\\text{T} = 22\\%$ (razem $44\\%$), więc pozostałe $56\\%$ dzieli się równo na parę G−C: $\\text{G} = 28\\%$ oraz <strong>$\\text{C} = 28\\%$</strong>.",
            examinerReason:
              "Błędne sparowanie adeniny z cytozyną zamiast tyminy w obliczeniach Chargaffa.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m2-l2-tf",
            type: "tf",
            statement:
              "W cząsteczce białka zbudowanego z jednego łańcucha polipeptydowego (np. mioglobiny) występuje struktura pierwszo-, drugo- i trzeciorzędowa, natomiast nie występuje struktura czwartorzędowa.",
            isTrue: true,
            explanation:
              "Prawda — struktura IV-rzędowa opisuje wzajemne ułożenie co najmniej dwóch oddzielnych łańcuchów polipeptydowych (podjednostek), jak w hemoglobinie lub IgG.",
          },
          {
            id: "bio-m2-l2-tf-2",
            type: "tf",
            statement:
              "Wiązania 3',5'-fosfodiestrowe łączą komplementarne zasady azotowe obu przeciwległych nici w podwójnej helisie DNA.",
            isTrue: false,
            explanation:
              "Fałsz — wiązania 3',5'-fosfodiestrowe budują kowalencyjny szkielet cukrowo-fosforanowy pojedynczej nici, natomiast przeciwległe zasady komplementarne łączą słabsze wiązania wodorowe.",
          },
          {
            id: "bio-m2-l2-mcq",
            type: "mcq",
            question:
              "Które wiązania powstają wyłącznie między resztami bocznymi R aminokwasów siarkowych i najsilniej stabilizują strukturę III-rzędową białka?",
            options: [
              "Wiązania peptydowe między grupą −NH₂ a −COOH.",
              "Mostki dwusiarczkowe (−S−S−) między resztami cysteiny.",
              "Wiązania 3',5'-fosfodiestrowe.",
              "Wiązania glikozydowe z udziałem kwasu fosforowego.",
            ],
            correctIndex: 1,
            explanation:
              "Dwie reszty cysteiny tworzą kowalencyjny mostek dwusiarczkowy (−S−S−), silnie utrwalający pofałdowanie III-rzędowe białek (zwłaszcza wydzielniczych, np. przeciwciał i insuliny).",
          },
          {
            id: "bio-m2-l2-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Do dwóch probówek ze świeżym roztworem białka jaja kurzego dodano: do probówki A — stężony roztwór chlorku sodu (NaCl), a do probówki B — roztwór azotanu(V) ołowiu(II) (Pb(NO₃)₂). W obu probówkach pojawił się osad. Po dolaniu dużej ilości wody destylowanej osad w probówce A rozpuścił się, a w probówce B pozostał. Wyjaśnij przyczynę tej różnicy.",
            modelAnswer:
              "Chlorek sodu jako sól metalu lekkiego wywołał <strong>odwracalne wysalanie</strong> białka przez usunięcie <strong>otoczki wodnej</strong> bez zmiany struktury przestrzennej, więc po dolaniu wody otoczka odtworzyła się i białko wróciło do roztworu. Jony ołowiu (metalu ciężkiego) spowodowały natomiast <strong>nieodwracalną denaturację</strong>, niszcząc wyższe struktury białka.",
            rubricChecklist: [
              "zidentyfikowano proces w probówce A jako odwracalne wysalanie (zniszczenie otoczki hydratacyjnej przez sól metalu lekkiego)",
              "zidentyfikowano proces w probówce B jako nieodwracalną denaturację pod wpływem kationów metalu ciężkiego",
              "powiązano odzyskanie otoczki wodnej w probówce A z rozpuszczeniem osadu po dodaniu wody",
            ],
          },
          {
            id: "bio-m2-l2-open-2",
            type: "open-rubric",
            operationalVerb: "Oblicz",
            pointsLabel: "0–1 pkt",
            prompt:
              "Pewien gen bakteryjny ma długość 1500 par zasad (pz) i zawiera łącznie 21 % cytozyny w całej cząsteczce dwuniciowego DNA. Oblicz odsetek adeniny w tym genie oraz łączną liczbę wiązań wodorowych spajających obie nici tego odcinka DNA.",
            modelAnswer:
              "Z reguły Chargaffa: $\\%\\text{C} = \\%\\text{G} = 21\\%$ (razem $42\\%$), więc pozostałe $58\\%$ przypada równo na parę A−T: $\\text{A} =$ <strong>29 %</strong> (i $\\text{T} = 29\\%$). Liczba par G≡C wynosi $0{,}42 \\times 1500 = 630$, a par A=T wynosi $0{,}58 \\times 1500 = 870$. Łączna liczba wiązań wodorowych: $630 \\times 3 + 870 \\times 2 = 1890 + 1740 =$ <strong>3630 wiązań wodorowych</strong>.",
            rubricChecklist: [
              "obliczono prawidłowy odsetek adeniny równy 29 %",
              "wyznaczono liczbę par G≡C (630) oraz par A=T (870)",
              "obliczono poprawną sumę wiązań wodorowych równą 3630 (3 na parę G≡C, 2 na parę A=T)",
            ],
          },
          {
            id: "bio-m2-l2-open-3",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "W komórce mięśniowej prawidłowo zwinięte, rozpuszczalne białko enzymatyczne znajduje się w cytozolu. Wykaż, w jaki sposób rozmieszczenie aminokwasów z hydrofobowymi i hydrofilowymi podstawnikami R umożliwia takie funkcjonowanie tego białka w środowisku wodnym cytozolu.",
            modelAnswer:
              "Podczas fałdowania III-rzędowego aminokwasy o <strong>niepolarnych (hydrofobowych) podstawnikach R</strong> kierują się do <strong>wnętrza cząsteczki białka</strong> (tworząc rdzeń hydrofobowy), natomiast aminokwasy o <strong>polarnych (hydrofilowych) podstawnikach R</strong> eksponowane są na <strong>zewnętrznej powierzchni</strong>, gdzie tworzą wiązania wodorowe z wodą i zapewniają rozpuszczalność enzymu w cytozolu.",
            rubricChecklist: [
              "wskazano ukrycie hydrofobowych podstawników R we wnętrzu cząsteczki białka",
              "wskazano ekspozycję hydrofilowych/polarnych podstawników R na zewnętrznej powierzchni",
              "powiązano taki układ z oddziaływaniem z wodą i zachowaniem rozpuszczalności białka w cytozolu",
            ],
          },
        ],
        audioSummaryScript:
          "Zapamiętaj cztery poziomy organizacji białek i odpowiadające im wiązania. Strukturę pierwszorzędową tworzy sekwencja aminokwasów na wiązaniach peptydowych; drugorzędową stabilizują wiązania wodorowe szkieletu; trzeciorzędową utrzymują wiązania wodorowe, jonowe, hydrofobowe oraz kowalencyjne mostki dwusiarczkowe między resztami cysteiny; a czwartorzędową ma tylko białko złożone z minimum dwóch podjednostek. Podczas denaturacji wiązania peptydowe pozostają całe, ale białko traci swój kształt i funkcję. Z kolei w kwasach nukleinowych cukier łączy się z fosforanem wiązaniem fosfodiestrowym, a w DNA pary guanina-cytozyna z trzema wiązaniami wodorowymi są trwalsze termicznie niż pary adenina-tymina.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2024 (Formuła 2023)",
            href: "/matura/biologia?arkusz=biologia-2024-maj-f2023",
            taskHint:
              "Zad. 1 i Zad. 18: porównanie polimerów biologicznych oraz wiązania w tRNA",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2017 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2017-maj-f2015",
            taskHint:
              "Zad. 1: analiza wiązań stabilizujących strukturę III-rzędową białka",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m2-l3",
        title:
          "Błony biologiczne i transport przez błony: płynna mozaika, kinetyka dyfuzji, pompa Na⁺/K⁺ i potencjał wody",
        estimatedMinutes: 20,
        examWeightLabel: "Pewniak CKE • 3–4 pkt z cytologii i doświadczeń osmotycznych",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-29-transport-przez-blony-biologiczne",
        relatedChapter: {
          label: "Transport przez błony biologiczne (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-29-transport-przez-blony-biologiczne",
        },
        summary:
          "Model płynnej mozaiki z funkcją buforującą cholesterolu i akwaporynami, odróżnianie dyfuzji prostej od wysycalnej dyfuzji ułatwionej oraz transportu aktywnego I i II rzędu, a także potencjał wody (Ψ = Ψs + Ψp), stadia plazmolizy i hemoliza.",
        coreExplanation: [
          "Według modelu <strong>płynnej mozaiki</strong> Singera-Nicolsona zrąb błony tworzy dynamiczna, asymetryczna <strong>dwuwarstwa fosfolipidowa</strong> z wbudowanymi białkami integralnymi (transbłonowymi) i peryferyjnymi oraz glikolipidami i glikoproteinami (tworzącymi zewnętrzny <strong>glikokaliks</strong> w komórkach zwierzęcych). W błonach zwierzęcych płynność reguluje <strong>cholesterol</strong> działający jak dwukierunkowy bufor: w wysokich temperaturach ogranicza nadmierny ruch termiczny ogonów węglowodorowych (zapobiega upłynnieniu i rozszczelnieniu), a w niskich rozpycha łańcuchy kwasów tłuszczowych (zapobiega krystalizacji/krzepnięciu błony). Płynność zwiększają też nienasycone kwasy tłuszczowe z wiązaniami cis.",
          "<strong>Transport bierny</strong> zachodzi zawsze <em>zgodnie z gradientem stężeń</em> (lub elektrochemicznym) bez nakładu ATP. W <strong>dyfuzji prostej</strong> przez lipidowe wnętrze przenikają małe cząsteczki niepolarne ($\\text{O}_2$, $\\text{CO}_2$, hormony steroidowe), a szybkość wzrasta liniowo ze stężeniem. <strong>Dyfuzja ułatwiona</strong> wykorzystuje białka kanałowe (np. kanały jonowe oraz <strong>akwaporyny</strong> przyspieszające osmozę wody) lub nośnikowe (np. transportery glukozy GLUT). Kluczową cechą dyfuzji ułatwionej przez nośniki jest <strong>krzywa wysycenia</strong>: przy dużym stężeniu substratu wszystkie miejsca wiążące białek ulegają zajęciu i tempo transportu osiąga wartość maksymalną ($V_{\\max}$).",
          "<strong>Transport aktywny</strong> przenosi cząsteczki <em>wbrew gradientowi stężeń</em>. <strong>Transport aktywny pierwotny</strong> bezpośrednio zużywa energię z hydrolizy ATP — klasycznym przykładem jest <strong>pompa sodowo-potasowa ($3\\text{Na}^+/2\\text{K}^+$-ATPaza)</strong>, która z użyciem 1 cząsteczki ATP aktywnie wypompowuje $3\\text{Na}^+$ na zewnątrz i wpompowuje $2\\text{K}^+$ do wnętrza komórki, utrzymując ujemny potencjał spoczynkowy i równowagę osmotyczną. <strong>Transport aktywny wtórny</strong> nie rozkłada ATP bezpośrednio, lecz wykorzystuje energię gradientu $\\text{Na}^+$ lub $\\text{H}^+$ wytworzonego wcześniej przez pompę (np. <strong>symporter SGLT1</strong> w jelicie i nerkach wciąga glukozę wbrew jej gradientowi dzięki biernemu napływowi $\\text{Na}^+$ do enterocytu; także antyport $\\text{Na}^+/\\text{Ca}^{2+}$).",
          "<strong>Osmoza</strong> to dyfuzja wody przez błonę półprzepuszczalną z roztworu o wyższym potencjale wody (<strong>hipotonicznego</strong>) do roztworu o niższym potencjale wody (<strong>hipertonicznego</strong>). W komórce roślinnej całkowity potencjał wody określa równanie $\\Psi = \\Psi_s + \\Psi_p$, gdzie $\\Psi_s \\le 0$ to potencjał osmotyczny (im wyższe stężenie soli lub cukrów, tym bardziej ujemny), a $\\Psi_p \\ge 0$ to dodatnie <strong>ciśnienie turgorowe</strong> wywierane przez rozciągniętą ścianę komórkową. Gdy komórka wchłonie wodę do stanu równowagi ($\\Psi_{\\text{komórki}} = \\Psi_{\\text{otoczenia}}$), osiąga pełny <strong>turgor</strong> i ściana równoważy napływ wody; erytrocyt pozbawiony ściany w tym samym roztworze hipotonicznym pęcznieje i ulega rozerwaniu (<strong>hemoliza</strong>).",
          "W roztworze hipertonicznym komórka zwierzęca oddaje wodę i kurczy się (<strong>krenacja</strong> erytrocytu), a żywa komórka roślinna ulega <strong>plazmolizie</strong>. Zaczynając od stanu utraty turgoru ($\\Psi_p = 0$, <strong>plazmoliza graniczna</strong>), protoplast odrywa się najpierw w narożach (<strong>plazmoliza wklęsła</strong>), a przy dalszej utracie wody zaokrągla się w centralną kulę (<strong>plazmoliza wypukła</strong>), podczas gdy przestrzeń między ścianą a błoną wypełnia roztwór zewnętrzny (ściana jest w pełni przepuszczalna). Przeniesienie żywej splazmolizowanej komórki do wody wywołuje odwrócenie procesu (<strong>deplazmolizę</strong>); komórki martwe mają zniszczoną półprzepuszczalność błon i nie ulegają plazmolizie.",
        ],
        comparisonMatrix: {
          title:
            "Porównanie mechanizmów transportu błonowego i reakcji osmotycznych",
          headers: [
            "Typ transportu / zjawisko",
            "Kierunek względem gradientu",
            "Białko błonowe / energia ATP",
            "Cechy kinetyczne lub przykład CKE",
          ],
          rows: [
            [
              "Dyfuzja prosta",
              "Zgodnie z gradientem",
              "Brak białka / bez ATP",
              "Liniowy wzrost szybkości ze stężeniem; O₂, CO₂, etanol, steroidy",
            ],
            [
              "Dyfuzja ułatwiona (kanał / nośnik)",
              "Zgodnie z gradientem",
              "Kanał (akwaporyna) lub nośnik / bez ATP",
              "Wykazuje wysycenie przy wysokim stężeniu nośnika (Vmax); glukoza (GLUT), jony",
            ],
            [
              "Transport aktywny pierwotny",
              "Wbrew gradientowi",
              "Pompa białkowa / bezpośrednia hydroliza ATP",
              "Pompa 3Na⁺/2K⁺-ATPaza, pompa H⁺-ATPaza w błonie roślinnej",
            ],
            [
              "Transport aktywny wtórny",
              "Wbrew gradientowi transportowanego związku",
              "Symporter lub antyporter / energia z gradientu jonowego",
              "Symport Na⁺/glukoza (SGLT) w enterocytach i kanalikach nerkowych",
            ],
            [
              "Transport pęcherzykowy (endo-/egzocytoza)",
              "Niezależny od gradientu dyfuzyjnego",
              "Białka płaszcza + cytoszkielet / wymaga ATP",
              "Pobieranie dużych cząstek (fagocytoza) lub wydzielanie hormonów i neuroprzekaźników",
            ],
            [
              "Komórka roślinna vs zwierzęca w wodzie destylowanej",
              "Woda wpływa do komórki (z wyższego Ψ do niższego Ψ)",
              "Bierna osmoza wspomagana przez akwaporyny",
              "Roślinna: pełny turgor (Ψp równoważy Ψs); zwierzęca: pęknięcie (hemoliza)",
            ],
          ],
          caption:
            "Zapamiętaj: obecność białka transportującego nie oznacza transportu aktywnego — o typie transportu decyduje kierunek wobec gradientu i wydatek energii.",
        },
        methodologyBox: {
          title:
            "Wyznaczanie potencjału osmotycznego soku komórkowego metodą serii roztworów sacharozy",
          scenario:
            "Paski miąższu bulwy ziemniaka o identycznej długości (50 mm) umieszczono na 90 minut w 5 roztworach sacharozy o stężeniach: 0,1; 0,2; 0,3; 0,4 oraz 0,5 mol/dm³, po czym ponownie zmierzono ich długość. W roztworze 0,3 mol/dm³ długość pasków nie uległa zmianie (50 mm).",
          researchProblem:
            "Wyznaczenie stężenia roztworu izotonicznego (oraz potencjału wody) dla komórek miąższu bulwy ziemniaka.",
          hypothesis:
            "W roztworze o stężeniu równym potencjałowi osmotycznemu soku komórkowego zmiana długości pasków miąższu ziemniaka będzie równa zeru.",
          independentVariable:
            "Stężenie molowe roztworu sacharozy (0,1–0,5 mol/dm³).",
          dependentVariable:
            "Zmiana długości pasków tkanki ziemniaka po 90 minutach inkubacji (mm lub %).",
          controlSetup:
            "Jednakowa odmiana i ta sama bulwa ziemniaka, jednakowy przekrój początkowy pasków, stała temperatura (20 °C) i zamknięte naczynia zapobiegające parowaniu wody.",
          expectedConclusion:
            "Roztwór 0,3 mol/dm³ jest izotoniczny względem komórek ziemniaka (brak osmozy netto); przy niższych stężeniach paski wydłużały się (turgor), a przy 0,4–0,5 mol/dm³ skracały (plazmoliza).",
        },
        keyTakeaways: [
          "Cholesterol stabilizuje błonę zwierzęcą dwukierunkowo: obniża płynność w upale i zapobiega krzepnięciu w chłodzie.",
          "Dyfuzja ułatwiona przez nośniki biegnie zgodnie z gradientem (bez ATP), ale wysyca się przy dużych stężeniach substratu.",
          "Pompa $3\\text{Na}^+/2\\text{K}^+$ jest elektroobciążeniowa i zużywa ATP bezpośrednio; SGLT wykorzystuje wtórnie gradient $\\text{Na}^+$.",
          "Woda przepływa zawsze z wyższego potencjału wody ($\\Psi$ bliższe zera, hipotoniczny) do niższego ($\\Psi$ bardziej ujemne, hipertoniczny).",
          "Plazmoliza (graniczna → wklęsła → wypukła) oraz deplazmoliza zachodzą wyłącznie w żywych komórkach o półprzepuszczalnej błonie i sztywnej ścianie.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W roztworze hipertonicznym do wnętrza komórki skórki cebuli wnikają cząsteczki sacharozy, co powoduje napęcznienie wakuoli.",
            correctAnswer:
              "Błona komórkowa jest słabo przepuszczalna dla sacharozy, więc w roztworze hipertonicznym <strong>woda wypływa osmotycznie z wakuoli i cytozolu</strong> na zewnątrz, zmniejszając objętość protoplastu (<strong>plazmoliza</strong>).",
            examinerReason:
              "W osmozie to rozpuszczalnik (woda) przekracza błonę półprzepuszczalną w kierunku roztworu bardziej stężonego, nie odwrotnie.",
          },
          {
            wrongAnswer:
              "Dyfuzja ułatwiona zachodzi wbrew gradientowi stężeń, ponieważ wykorzystuje białka błonowe (kanały lub przenośniki).",
            correctAnswer:
              "Zarówno dyfuzja prosta, jak i <strong>dyfuzja ułatwiona</strong> to formy transportu biernego przebiegające wyłącznie <strong>zgodnie z gradientem stężeń i bez zużycia ATP</strong>.",
            examinerReason:
              "Obecność białka transportującego (kanału, akwaporyny lub nośnika) nie oznacza jeszcze transportu aktywnego.",
          },
          {
            wrongAnswer:
              "Podczas plazmolizy wypukłej przestrzeń między ścianą komórkową a obkurczoną błoną komórkową wypełnia powietrze lub próżnia.",
            correctAnswer:
              "Ponieważ ściana komórkowa jest w pełni przepuszczalna dla wody i substancji rozpuszczonych, przestrzeń między ścianą a protoplastem wypełnia <strong>zewnętrzny roztwór hipertoniczny</strong>.",
            examinerReason:
              "Błędne przekonanie o nieprzepuszczalności ściany komórkowej oraz powstaniu próżni w splazmolizowanej komórce.",
          },
          {
            wrongAnswer:
              "Ugotowana na twardo komórka korzenia buraka umieszczona w stężonym roztworze sacharozy ulega szybszej plazmolizie niż komórka surowa.",
            correctAnswer:
              "Gotowanie denaturuje białka błonowe i niszczy <strong>półprzepuszczalność błon</strong>, dlatego komórka martwa wypuszcza barwnik (betacyjaninę) do roztworu i <strong>nie ulega plazmolizie</strong>.",
            examinerReason:
              "Plazmoliza to zjawisko życiowe wymagające selektywnie przepuszczalnego tonoplastu i plazmalemmy.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m2-l3-tf",
            type: "tf",
            statement:
              "Zatrzymanie oddychania tlenowego w komórce korzenia powoduje spadek tempa pobierania jonów mineralnych wbrew gradientowi stężeń z roztworu glebowego.",
            isTrue: true,
            explanation:
              "Prawda — aktywne pobieranie wielu jonów przez błony komórek włośnikowych wymaga ATP z oddychania tlenowego; brak O₂ hamuje białka pompowe.",
          },
          {
            id: "bio-m2-l3-tf-2",
            type: "tf",
            statement:
              "W pełni napęczniałej (turgorowej) komórce roślinnej umieszczonej w czystej wodzie (Ψ = 0 MPa) potencjał osmotyczny soku komórkowego jest równoważony liczbowo przez dodatnie ciśnienie turgorowe ściany komórkowej (Ψs + Ψp = 0).",
            isTrue: true,
            explanation:
              "Prawda — w stanie równowagi w czystej wodzie całkowity potencjał wody komórki osiąga 0 MPa, ponieważ dodatnie ciśnienie turgorowe Ψp równoważy ujemny potencjał osmotyczny Ψs.",
          },
          {
            id: "bio-m2-l3-mcq",
            type: "mcq",
            question:
              "Fragmenty miąższu ziemniaka zanurzono na 1 godzinę w roztworze X. Masa fragmentów wzrosła o 14 %, a komórki stały się jędrne. Jakim roztworem względem soku komórkowego ziemniaka był roztwór X?",
            options: [
              "Roztworem hipertonicznym, w którym zaszła plazmoliza.",
              "Roztworem izotonicznym, w którym nie zachodziła osmoza netto.",
              "Roztworem hipotonicznym o wyższym potencjale wody niż wakuole ziemniaka.",
              "Roztworem bezwzględnie zabijającym błony komórkowe na skutek lizosomów.",
            ],
            correctIndex: 2,
            explanation:
              "Przyrost masy oznacza napływ wody z roztworu o wyższym potencjale wody (hipotonicznego) do komórek ziemniaka, aż opór ściany (ciśnienie turgorowe) zrównoważy napływ osmotyczny.",
          },
          {
            id: "bio-m2-l3-open",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Erytrocyty ssaka i żywe komórki skórki cebuli umieszczono osobno w wodzie destylowanej. Wyjaśnij, dlaczego erytrocyty uległy pęknięciu (hemolizie), podczas gdy komórki cebuli pozostały całe.",
            modelAnswer:
              "Woda destylowana jest środowiskiem <strong>hipotonicznym</strong> (ma wyższy potencjał wody), więc woda napływa osmotycznie do obu typów komórek. Erytrocyty nie mają ściany komórkowej, dlatego rosnące ciśnienie hydrostatyczne rozrywa ich błonę, natomiast u komórek cebuli sztywna <strong>ściana celulozowa</strong> przeciwstawia się dalszemu napływowi wody i ogranicza wzrost objętości protoplastu (stan <strong>turgoru</strong>).",
            rubricChecklist: [
              "określono wodę destylowaną jako środowisko hipotoniczne i wskazano osmotyczny napływ wody do komórek",
              "wskazano brak ściany komórkowej jako przyczynę rozerwania błony erytrocytów",
              "wskazano obecność sztywnej ściany komórkowej ograniczającej pęcznienie komórek cebuli",
            ],
          },
          {
            id: "bio-m2-l3-open-2",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "Inhibitor pompy sodowo-potasowej (ouabaina) dodany do hodowli enterocytów jelita cienkiego szybko zahamował wchłanianie glukozy przez symporter SGLT1, mimo że sam symporter nie posiada domeny rozkładającej ATP. Wyjaśnij mechanizm tego zjawiska.",
            modelAnswer:
              "Symporter SGLT1 działa na zasadzie <strong>transportu aktywnego wtórnego</strong>, wykorzystując gradient stężeń jonów $\\text{Na}^+$ do wciągania glukozy wbrew jej gradientowi. Zablokowanie pompy $\\text{Na}^+/\\text{K}^+$ przez ouabainę powoduje wyrównanie stężenia sodu po obu stronach błony (zanik <strong>gradientu $\\text{Na}^+$</strong>), co zatrzymuje pracę SGLT1.",
            rubricChecklist: [
              "określono transport przez SGLT1 jako aktywny wtórny zależny od gradientu jonów Na⁺",
              "wskazano zanik gradientu stężeń Na⁺ po zahamowaniu pompy Na⁺/K⁺-ATPazy",
              "powiązano brak siły napędowej gradientu Na⁺ z zatrzymaniem symportu glukozy",
            ],
          },
          {
            id: "bio-m2-l3-open-3",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "Na wykresie przedstawiono zależność szybkości wnikania dwóch substancji X i Y do komórki od ich stężenia zewnętrznego: krzywa X rośnie liniowo w całym zakresie stężeń, a krzywa Y początkowo rośnie stromo, lecz powyżej 10 mmol/dm³ osiąga stały poziom (plateau). Wykaż, która krzywa obrazuje dyfuzję ułatwioną.",
            modelAnswer:
              "Dyfuzję ułatwioną obrazuje <strong>krzywa Y</strong>, ponieważ powyżej stężenia 10 mmol/dm³ wykazuje ona wyraźne <strong>wysycenie (plateau)</strong> wynikające ze skończonej liczby białek transportujących (nośników) w błonie komórkowej, podczas gdy prosta dyfuzja przez dwuwarstwę lipidową (krzywa X) nie ulega wysyceniu.",
            rubricChecklist: [
              "wskazano krzywą Y jako dyfuzję ułatwioną",
              "odwołano się do osiągnięcia stałego poziomu (wysycenia / plateau) powyżej 10 mmol/dm³",
              "powiązano plateau ze skończoną liczbą lub pełnym wysyceniem białek transportujących w błonie",
            ],
          },
        ],
        audioSummaryScript:
          "Wszystkie zadania z transportu błonowego opieraj na dwóch pytaniach: w którą stronę względem gradientu idzie substancja i czy zużywa ATP. Dyfuzja prosta i ułatwiona idą zgodnie z gradientem i nie zużywają ATP; transport aktywny przenosi cząsteczki pod prąd gradientu dzięki hydrolizie ATP lub sprzężeniu z jonami. W zadaniach osmotycznych woda płynie zawsze z roztworu hipotonicznego, o mniejszym stężeniu i wyższym potencjale wody, do roztworu hipertonicznego. W roztworze hipertonicznym erytrocyt się kurczy, a żywa komórka roślinna traci wodę i ulega plazmolizie; w wodzie destylowanej krwinka pęka, a komórkę rośliny zabezpiecza sztywna ściana.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2020 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2020-maj-f2015",
            taskHint:
              "Zad. 1: rola białek i cholesterolu w dwuwarstwie lipidowej błon",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2022 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2022-maj-f2015",
            taskHint:
              "Zad. 11: potencjał wody, osmoza i zmiany objętości komórki roślinnej",
          },
        ],
      }),
      makeBioLesson({
        id: "bio-m2-l4",
        title:
          "Ultrastruktura komórki, szlak wydzielniczy, teoria endosymbiozy, porównanie 4 królestw i punkty kontrolne cyklu komórkowego",
        estimatedMinutes: 21,
        examWeightLabel: "Pewniak CKE • 3–5 pkt z ultrastruktury komórki",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-35-mitochondria-plastydy-i-teoria-endosymbiozy",
        relatedChapter: {
          label: "Mitochondria, plastydy i teoria endosymbiozy (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-35-mitochondria-plastydy-i-teoria-endosymbiozy",
        },
        summary:
          "Szlak endomembranowy (RER → cis/trans Golgi → egzocytoza), funkcje SER, lizosomów i peroksysomów, co najmniej 4 filary teorii endosymbiozy, macierz porównawcza 4 typów komórek oraz przegląd punktów kontrolnych cyklu komórkowego (G₁, S, G₂, M).",
        coreExplanation: [
          "<strong>System endomembranowy</strong> organizuje syntezę, modyfikację i kierunkowy transport białek wydzielniczych oraz błonowych. Po transkrypcji mRNA w jądrze translacja zachodzi na rybosomach 80S przyczepionych do <strong>szorstkiej siateczki śródplazmatycznej (RER)</strong>, gdzie polipeptyd trafia do światła cystern i ulega fałdowaniu. Następnie w pęcherzykach transportujących przemieszcza się do bieguna <strong><em>cis</em> (formującego) aparatu Golgiego</strong>, przechodzi przez kolejne cysterny (glikozylacja, siarczanowanie, sortowanie) i opuszcza biegun <strong><em>trans</em> (dojrzewający)</strong> jako pęcherzyk wydzielniczy ulegający <strong>egzocytozie</strong> (np. hormony białkowe, enzymy trawienne trzustki) albo jako pierwotny <strong>lizosom</strong> zawierający kwaśne hydrolazy (optymalne pH ≈ 5 utrzymywane pompą protonową). <strong>Gładka siateczka (SER)</strong> bez rybosomów syntetyzuje lipidy i hormony steroidowe, magazynuje jony $\\text{Ca}^{2+}$ (w mięśniach jako siateczka sarkoplazmatyczna) oraz detoksykuje ksenobiotyki w hepatocytach, natomiast <strong>peroksysomy</strong> utleniają kwasy tłuszczowe i rozkładają toksyczny $\\text{H}_2\\text{O}_2$ za pomocą katalazy.",
          "<strong>Mitochondria</strong> i <strong>plastydy</strong> (chloroplasty) to organella półautonomiczne otoczone dwiema błonami, których pochodzenie wyjaśnia <strong>teoria endosymbiozy</strong> (wchłonięcie pierwotnych tlenowych α-proteobakterii przez przodka eukariotycznego dało mitochondria, a późniejsze pochłonięcie fotosyntetyzujących sinic — chloroplasty). Na maturze CKE podawaj cztery twarde filary dowodowe: (1) <strong>dwie błony białkowo-lipidowe</strong> (błona wewnętrzna o składzie bakteryjnym, np. z kardiolipiną i bez steroli; zewnętrzna wywodząca się z pęcherzyka fagocytarnego gospodarza), (2) własny, <strong>kolisty i nagi (bez histonów) DNA</strong>, (3) własne mniejsze <strong>rybosomy typu 70S</strong> wrażliwe na antybiotyki przeciwbakteryjne (chloramfenikol, streptomycyna) oraz (4) namnażanie przez podział niezależny od cyklu podziału jądra komórkowego.",
          "W zadaniach porównawczych z cytologii zestawiaj <strong>cztery główne typy komórek</strong> na zasadzie wykluczania zestawów cech. Komórka <strong>prokariotyczna (bakteria)</strong> nie ma jądra komórkowego (posiada nukleoid z genoforem), mitochondriów, ER ani innych błoniastych organelli, ma ścianę z <strong>peptydoglikanu (mureiny)</strong> i rybosomy 70S. Komórka <strong>roślinna</strong> ma celulozową ścianę z <strong>plazmodesmami</strong>, dużą centralną wakuolę, plastydy (chloroplasty/amyloplasty) i zapas skrobi, bez centrioli (u większości okrytonasiennych). Komórka <strong>grzybowa</strong> posiada ścianę z <strong>chityny</strong>, zapasowy glikogen i wakuole, lecz nie ma plastydów. Komórka <strong>zwierzęca</strong> jest całkowicie pozbawiona ściany komórkowej, plastydów i dużej wakuoli centralnej, natomiast zawiera lizosomy, centriole (centrosom) i magazynuje glikogen.",
          "Życie dzielącej się komórki eukariotycznej reguluje <strong>cykl komórkowy</strong> złożony z interfazy ($G_1$, $S$, $G_2$) oraz fazy podziałowej $M$ (mitoza/mejoza + cytokineza), nadzorowany przez <strong>punkty kontrolne (checkpoints)</strong> sterowane kompleksami cyklin i kinaz zależnych od cyklin (CDK). W punkcie kontrolnym <strong>$G_1$ (punkt restrykcyjny)</strong> komórka sprawdza sygnały wzrostowe, zasoby energetyczne i nienaruszony DNA — brak bodźców kieruje ją w spoczynkową fazę $G_0$ (np. neurony). W fazie <strong>$S$</strong> zachodzi replikacja DNA i podwojenie chromosomów do dwóch chromatyd siostrzanych; w punkcie kontrolnym <strong>$G_2$</strong> weryfikowana jest kompletność i poprawność replikacji przed wejściem w mitozę; w punkcie kontrolnym fazy <strong>$M$ (wrzeciona podziałowego)</strong> sprawdzane jest przyłączenie wszystkich kinetochorów do mikrotubul wrzeciona przed rozdziałem chromatyd w anafazie.",
        ],
        comparisonMatrix: {
          title:
            "Porównanie czterech głównych typów komórek na maturze CKE",
          headers: [
            "Cecha / struktura",
            "Prokariotyczna (bakteria)",
            "Eukariotyczna roślinna",
            "Eukariotyczna grzybowa",
            "Eukariotyczna zwierzęca",
          ],
          rows: [
            [
              "Jądro komórkowe i otoczka",
              "Brak (nukleoid z kolistym DNA bez histonów)",
              "Obecne (liniowy DNA z histonami)",
              "Obecne (liniowy DNA z histonami)",
              "Obecne (liniowy DNA z histonami)",
            ],
            [
              "Ściana komórkowa i budulec",
              "Obecna — mureina (peptydoglikan)",
              "Obecna — głównie celuloza (plazmodesmy)",
              "Obecna — głównie chityna",
              "Brak ściany (obecny glikokaliks)",
            ],
            [
              "Rybosomy",
              "Wyłącznie 70S (w cytozolu)",
              "80S w cytozolu/RER; 70S w mitochondriach i plastydach",
              "80S w cytozolu/RER; 70S w mitochondriach",
              "80S w cytozolu/RER; 70S w mitochondriach",
            ],
            [
              "Plastydy i wakuola centralna",
              "Brak (u sinic tylakoidy w cytozolu)",
              "Obecne plastydy i duża wakuola centralna",
              "Brak plastydów; obecne mniejsze wakuole",
              "Brak plastydów i wakuoli (obecne lizosomy)",
            ],
            [
              "Główny polisacharyd zapasowy",
              "Glikogen lub wolutyna / PHB",
              "Skrobia (w amyloplastach / chloroplastach)",
              "Glikogen (oraz krople lipidów)",
              "Glikogen (głównie w wątrobie i mięśniach)",
            ],
            [
              "Centriole (centrosom)",
              "Brak",
              "Brak u roślin wyższych (nasiennych)",
              "Zwykle brak (u wybranych grzybów prymitywnych)",
              "Obecne (organizują wrzeciono podziałowe)",
            ],
          ],
          caption:
            "Pamiętaj: rybosomy są strukturami nieobłonionymi i występują we wszystkich czterech typach komórek — ich obecność nigdy nie wyklucza prokariota.",
        },
        methodologyBox: {
          title:
            "Eksperyment pulsowo-ścigowy (pulse-chase): Śledzenie szlaku wydzielniczego w trzustce",
          scenario:
            "Skrawki trzustki myszy inkubowano przez 3 minuty z aminokwasem leucyną znakowaną radioaktywnym trytem ($^3\\text{H}$-leucyną — puls), a następnie przeniesiono do pożywki z nadmiarem nieradioaktywnej leucyny (pościg) i mierzono rozkład radioaktywności metodą autoradiografii w 5, 20 oraz 120 minucie.",
          researchProblem:
            "Wyznaczenie kolejności organelli biorących udział w syntezie i transporcie białek wydzielniczych w komórkach pęcherzykowych trzustki.",
          hypothesis:
            "Znakowane białka przemieszczają się sekwencyjnie z szorstkiej siateczki śródplazmatycznej do aparatu Golgiego, a następnie do pęcherzyków wydzielniczych przy błonie szczytowej.",
          independentVariable:
            "Czas upływający od zakończenia impulsu z $^3\\text{H}$-leucyną (5 min, 20 min, 120 min).",
          dependentVariable:
            "Procentowy udział ziaren srebra (radioaktywności) zlokalizowanych nad poszczególnymi organellami (RER, aparat Golgiego, ziarna zymogenu).",
          controlSetup:
            "Tkanka utrwalona natychmiast po pulsie (czas 0 min) oraz próba z inhibitorem translacji (cykloheksymidem) wykluczająca niespecyficzne wiązanie wolnej $^3\\text{H}$-leucyny z błonami.",
          expectedConclusion:
            "Maksimum radioaktywności przesuwa się kolejno: RER (5 min) → aparat Golgiego (20 min) → pęcherzyki wydzielnicze i światło przewodu (120 min), co dowodzi drogi RER → Golgi → egzocytoza.",
        },
        keyTakeaways: [
          "Szlak białek wydzielniczych i błonowych: jądro (mRNA) → rybosomy RER → pęcherzyki → biegun cis i trans aparatu Golgiego → egzocytoza lub lizosomy.",
          "Jąderko nie ma błony — syntetyzuje rRNA i składa podjednostki rybosomów; SER tworzy lipidy i magazynuje $\\text{Ca}^{2+}$, a peroksysomy rozkładają $\\text{H}_2\\text{O}_2$.",
          "Cztery dowody endosymbiozy mitochondriów i chloroplastów: podwójna błona, kolisty DNA bez histonów, rybosomy 70S oraz niezależny podział.",
          "Budulce ścian: celuloza (rośliny), chityna (grzyby), mureina/peptydoglikan (bakterie); komórki zwierzęce są bezścienne.",
          "Punkty kontrolne $G_1$, $G_2$ i $M$ zatrzymują cykl komórkowy w razie uszkodzenia DNA lub błędnego przyłączenia chromosomów do wrzeciona.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Mitochondria i chloroplasty mają własny DNA zamknięty w jąderku wewnątrz otoczki z rybosomami 80S.",
            correctAnswer:
              "Mitochondria i chloroplasty zawierają <strong>kolisty DNA niezwiązany z histonami</strong> (podobny do genoforu prokariota) oraz mniejsze <strong>rybosomy typu 70S</strong>, podczas gdy rybosomy 80S występują w cytozolu i na RER.",
            examinerReason:
              "Mylenie typu rybosomów (70S w organellach półautonomicznych i u bakterii vs 80S w cytozolu eukariontów) jest częstym testem z teorii endosymbiozy.",
          },
          {
            wrongAnswer:
              "Ściana komórkowa roślin, grzybów i bakterii jest zbudowana z tego samego polisacharydu — celulozy.",
            correctAnswer:
              "Ścianę komórek roślin buduje głównie <strong>celuloza</strong>, ścianę grzybów — <strong>chityna</strong>, a ścianę większości bakterii — <strong>peptydoglikan (mureina)</strong>.",
            examinerReason:
              "Ujednolicenie budulca ściany komórkowej między trzema różnymi grupami systematycznymi daje 0 pkt.",
          },
          {
            wrongAnswer:
              "Podczas egzocytozy hormonów białkowych białka powstają na gładkim retikulum (SER) i bez udziału aparatu Golgiego przechodzą przez błonę.",
            correctAnswer:
              "Białka wydzielnicze powstają na rybosomach <strong>szorstkiego retikulum (RER)</strong>, po czym w pęcherzykach trafiają przez <strong>aparat Golgiego</strong> (modyfikacja i sortowanie) na powierzchnię komórki; SER syntetyzuje lipidy i steroidy.",
            examinerReason:
              "Pomylenie funkcji RER (białka wydzielnicze i błonowe) z SER (lipidy, steroidy, detoksykacja).",
          },
          {
            wrongAnswer:
              "W punkcie kontrolnym G₂ komórka sprawdza, czy wszystkie kinetochory przyłączyły się do włókien wrzeciona podziałowego.",
            correctAnswer:
              "W punkcie <strong>G₂</strong> sprawdzana jest <strong>poprawność i kompletność replikacji DNA</strong> po fazie S, natomiast przyłączenie kinetochorów do mikrotubul wrzeciona weryfikuje punkt kontrolny fazy <strong>M (wrzeciona podziałowego)</strong> przed anafazą.",
            examinerReason:
              "Przesunięcie funkcji punktu kontrolnego metafazy/wrzeciona (M) do interfazy G₂.",
          },
        ],
        interactiveDrills: [
          {
            id: "bio-m2-l4-tf",
            type: "tf",
            statement:
              "Obecność antybiotyków hamujących pracę rybosomów 70S (np. chloramfenikolu) może zaburzać funkcjonowanie mitochondriów w komórkach ludzkich mimo braku działania na rybosomy cytoplazmatyczne 80S.",
            isTrue: true,
            explanation:
              "Prawda — z powodu endosymbiotycznego pochodzenia mitochondria posiadają rybosomy 70S wrażliwe na wybrane antybiotyki przeciwbakteryjne.",
          },
          {
            id: "bio-m2-l4-tf-2",
            type: "tf",
            statement:
              "Jąderko w komórce eukariotycznej jest otoczone podwójną błoną białkowo-lipidową z porami, co oddziela syntezę rRNA od nukleoplazmy.",
            isTrue: false,
            explanation:
              "Fałsz — podwójną otoczkę z porami ma całe jądro komórkowe, natomiast jąderko jest nieobłonionym obszarem chromatyny (NOR) wewnątrz jądra, w którym powstaje rRNA i składane są podjednostki rybosomów.",
          },
          {
            id: "bio-m2-l4-mcq",
            type: "mcq",
            question:
              "Badacz znakował aminokwasy trytem (³H) i śledził los radioaktywności w komórce zewnątrzwydzielniczej trzustki produkującej trypsynogen. Która kolejność organelli odzwierciedla poprawny szlak transportu białka?",
            options: [
              "Aparat Golgiego → szorstka siateczka śródplazmatyczna → lizosom → błona",
              "Rybosomy na RER → światło szorstkiej siateczki śródplazmatycznej → pęcherzyki → aparat Golgiego → pęcherzyki wydzielnicze",
              "Gładka siateczka śródplazmatyczna → jąderko → aparat Golgiego → peroksysom",
              "Jądro komórkowe → mitochondria → gładkie ER → błona komórkowa",
            ],
            correctIndex: 1,
            explanation:
              "Białka wydzielnicze powstają na rybosomach RER, trafiają do aparatu Golgiego w celu modyfikacji i sortowania, skąd w pęcherzykach wędrują na obwód komórki (egzocytoza).",
          },
          {
            id: "bio-m2-l4-open",
            type: "open-rubric",
            operationalVerb: "Podaj",
            pointsLabel: "0–2 pkt",
            prompt:
              "Podaj dwie cechy budowy mitochondriów potwierdzające ich endosymbiotyczne pochodzenie od komórek prokariotycznych (1 pkt) oraz wyjaśnij rolę licznych wpukleń błony wewnętrznej w tym organellum (1 pkt).",
            modelAnswer:
              "<strong>Cechy endosymbiozy</strong>: obecność <strong>kolistego DNA pozbawionego histonów</strong> oraz obecność <strong>rybosomów 70S</strong> (także obecność dwóch błon o odmiennym składzie lipidowo-białkowym i podział niezależny od podziału jądra). <strong>Rola grzebieni mitochondrialnych</strong>: liczne pofałdowania znacznie <strong>zwiększają powierzchnię wewnętrznej błony</strong>, w której wbudowane są kompleksy łańcucha oddechowego i syntaza ATP, co zwiększa wydajność fosforylacji oksydacyjnej.",
            rubricChecklist: [
              "podano dwie prawidłowe cechy endosymbiotyczne (np. kolisty DNA bez histonów i rybosomy 70S / podwójna błona)",
              "wskazano zwiększenie powierzchni wewnętrznej błony przez grzebienie mitochondrialne",
              "powiązano większą powierzchnię z gęstszym rozmieszczeniem kompleksów łańcucha oddechowego i syntazy ATP oraz wyższą produkcją ATP",
            ],
          },
          {
            id: "bio-m2-l4-open-2",
            type: "open-rubric",
            operationalVerb: "Wykaż",
            pointsLabel: "0–1 pkt",
            prompt:
              "Na elektronogramie TEM niezidentyfikowanej komórki zaobserwowano jądro z wyraźnym jąderkiem, rozbudowaną ścianę komórkową, liczne mitochondria oraz brak jakichkolwiek plastydów i centrioli. Wykaż, do jakiego królestwa (bakterii, roślin, grzybów czy zwierząt) należy ta komórka.",
            modelAnswer:
              "Komórka należy do <strong>królestwa grzybów</strong>. Obecność <strong>jądra komórkowego</strong> wyklucza bakterie, obecność <strong>ściany komórkowej</strong> wyklucza komórkę zwierzęcą, a <strong>brak plastydów</strong> (oraz centrioli) przy jednoczesnym posiadaniu ściany komórkowej i jądra wskazuje na komórkę grzybową (ewentualnie niezielone tkanki roślinne posiadają przynajmniej proplastydy lub leukoplasty).",
            rubricChecklist: [
              "wskazano królestwo grzybów jako właściwą identyfikację",
              "wykluczono bakterie na podstawie obecności jądra komórkowego oraz zwierzęta na podstawie obecności ściany komórkowej",
              "wskazano brak plastydów jako cechę odróżniającą typową komórkę grzybową od fotosyntetyzującej komórki roślinnej",
            ],
          },
          {
            id: "bio-m2-l4-open-3",
            type: "open-rubric",
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "W wyniku mutacji w genie kodującym białko kontrolne (np. p53) komórka przestaje zatrzymywać cykl komórkowy w punkcie kontrolnym G₁ mimo poważnych pęknięć nici DNA. Wyjaśnij konsekwencję takiego zaburzenia dla organizmu wielokomórkowego.",
            modelAnswer:
              "Brak zatrzymania w punkcie <strong>G₁</strong> sprawia, że komórka z uszkodzonym DNA wchodzi w fazę <strong>S (replikację)</strong> i utrwala mutacje w kolejnych pokoleniach komórek potomnych zamiast przejść naprawę DNA lub apoptozę. Prowadzi to do niekontrolowanych podziałów i może skutkować rozwojem <strong>nowotworu</strong>.",
            rubricChecklist: [
              "wskazano przejście komórki z uszkodzonym DNA do fazy S (replikacji) i kolejnych podziałów",
              "podano utrwalanie i kumulację mutacji w komórkach potomnych",
              "powiązano brak apoptozy / naprawy z rozwojem transformacji nowotworowej",
            ],
          },
        ],
        audioSummaryScript:
          "Zapamiętaj ścieżkę każdego białka eksportowanego na zewnątrz komórki: od rybosomów na szorstkim retikulum, przez pęcherzyki do aparatu Golgiego w celu modyfikacji, aż do egzocytozy przez błonę komórkową. W zadaniach z teorii endosymbiozy wymieniaj najmocniejsze dowody dla mitochondriów i chloroplastów: dwie błony, własny kolisty nagi DNA oraz małe rybosomy typu 70S. Porównując typy komórek, zawsze zestawiaj budulec ściany: celuloza u roślin, chityna u grzybów, peptydoglikan u bakterii oraz całkowity brak ściany i obecność lizosomów z centriolami w komórce zwierzęcej.",
        realCkePracticeLinks: [
          {
            label: "Arkusz CKE Biologia — Maj 2015 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2015-maj-f2015",
            taskHint:
              "Zad. 2 i Zad. 4: szlak białek wydzielniczych w trzustce oraz teoria endosymbiozy",
          },
          {
            label: "Arkusz CKE Biologia — Maj 2019 (Formuła 2015)",
            href: "/matura/biologia?arkusz=biologia-2019-maj-f2015",
            taskHint:
              "Zad. 1: związek silnie rozwiniętego jąderka i RER z intensywną syntezą białek",
          },
        ],
      }),
    ],
  },
];
