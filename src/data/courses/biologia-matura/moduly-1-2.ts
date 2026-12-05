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
        estimatedMinutes: 12,
        examWeightLabel: "Pewniak CKE • 8–14 pkt w każdym arkuszu",
        isFreePreview: true,
        relatedTheoryPath: "/theory/biologia/bio1-czesc-1-metodyka-badan-biologicznych",
        relatedChapter: {
          label: "Metodyka badań biologicznych (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-1-metodyka-badan-biologicznych",
        },
        summary:
          "Dekodowanie klucza oceniania CKE w zadaniach otwartych: precyzyjny dobór długości i struktury wypowiedzi dla czasowników Wyjaśnij, Wykaż, Uzasadnij, Określ oraz Porównaj.",
        coreExplanation: [
          "W arkuszach CKE z biologii egzaminator nie szuka pojedynczych haseł, lecz zamkniętego ciągu logicznego: <strong>Przyczyna → Mechanizm → Skutek</strong>. Przy poleceniu <strong>„Wyjaśnij”</strong> musisz połączyć warunek początkowy (np. zmianę temperatury lub stężenia jonów) z konkretnym zjawiskiem molekularnym bądź fizjologicznym (mechanizmem), aby wyprowadzić obserwowany w zadaniu rezultat.",
          "Czasownik <strong>„Wykaż”</strong> nakazuje udowodnić prawdziwość tezy podanej w treści zadania na podstawie przytoczonych danych liczbowych, wykresu lub budowy anatomicznej (np. „wykaż związek między powierzchnią grzebieni a wydajnością syntezy ATP”). Z kolei <strong>„Uzasadnij”</strong> służy obronie własnego wyboru z pierwszej części polecenia przez wskazanie cechy rozstrzygającej lub kontrprzykładu wykluczającego.",
          "Polecenie <strong>„Porównaj”</strong> wymaga zestawienia obu obiektów pod kątem tej samej cechy w jednym zdaniu z użyciem łącznika kontrastującego („podczas gdy”, „natomiast”) — opisanie wyłącznie jednego z nich daje 0 pkt. Natomiast czasowniki zamknięte <strong>„Podaj / Wymień / Określ”</strong> oczekują krótkiej odpowiedzi hasłowej, ponieważ dopisanie błędnego komentarza unieważnia cały punkt.",
        ],
        keyTakeaways: [
          "„Wyjaśnij” bez ogniwa pośredniego (mechanizmu) otrzymuje 0 pkt mimo trafnego wniosku końcowego.",
          "„Porównaj” musi zestawiać tę samą kategorię cechy dla obiektu A i obiektu B w jednej odpowiedzi.",
          "Rozróżniaj precyzyjnie „cytozol” od „cytoplazmy” oraz „błonę komórkową” od „ściany komórkowej”.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Enzym przestał katalizować reakcję w 78 °C, ponieważ wysoka temperatura go zniszczyła.",
            correctAnswer:
              "W temperaturze 78 °C następuje rozerwanie słabych wiązań stabilizujących strukturę III-rzędową enzymu (denaturacja białka), co zmienia kształt centrum aktywnego i uniemożliwia wiązanie substratu.",
            examinerReason:
              "Słowo „zniszczyła” nie wyjaśnia mechanizmu molekularnego. Klucz CKE wymaga wskazania denaturacji białka oraz utraty komplementarności centrum aktywnego względem substratu.",
          },
          {
            wrongAnswer:
              "Porównanie ściany komórkowej rośliny i grzyba: komórka roślinna ma ścianę zbudowaną z celulozy.",
            correctAnswer:
              "Ściana komórkowa roślin jest zbudowana głównie z celulozy, natomiast ściana komórkowa grzybów zawiera chitynę.",
            examinerReason:
              "Brak odniesienia do drugiego porównywanego elementu (grzyba) w tej samej kategorii budulca sprawia, że wypowiedź nie spełnia kryterium porównania.",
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
              "Zablokowanie kompleksu IV przez cyjanek zatrzymuje przepływ elektronów w łańcuchu oddechowym na tlen, co przerywa pompowanie protonów H⁺ do przestrzeni międzybłonowej i znosi gradient elektrochemiczny napędzający syntazę ATP.",
            rubricChecklist: [
              "wskazano zatrzymanie transportu elektronów na tlen w łańcuchu oddechowym",
              "podano zahamowanie wytwarzania lub zanik gradientu protonowego H⁺ w poprzek wewnętrznej błony mitochondrium",
              "powiązano brak siły protonomotorycznej ze spadkiem aktywności syntazy ATP",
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
        estimatedMinutes: 13,
        examWeightLabel: "Pewniak CKE • 3–5 pkt w części doświadczalnej",
        isFreePreview: true,
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-2-metodyka-badan-biologicznych-i-obserwacje-mikroskopowe",
        relatedChapter: {
          label: "Metodyka doświadczeń biologicznych (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-2-metodyka-badan-biologicznych-i-obserwacje-mikroskopowe",
        },
        summary:
          "Rozróżnianie problemu badawczego od hipotezy w kluczu CKE oraz bezbłędne wyznaczanie zmiennej niezależnej (manipulowanej) i zmiennej zależnej (mierzonej).",
        coreExplanation: [
          "<strong>Problem badawczy</strong> definiuje cel eksperymentu bez narzucania wyniku: zapisujesz go w postaci pytania rozstrzygnięcia/dopełnienia („Czy stężenie sacharozy wpływa na masę tkanki ziemniaka?”) lub równoważnika zdania („Wpływ stężenia sacharozy na masę bulwy ziemniaka”). Niedopuszczalne jest przemycanie w problemie badawczym tezy kierunkowej typu „Czy większe stężenie przyspiesza…”.",
          "<strong>Hipoteza badawcza</strong> to jednoznaczna, weryfikowalna propozycja odpowiedzi na problem badawczy. Musi być sformułowana jako kategoryczne zdanie oznajmujące (np. „Wzrost temperatury powyżej 40 °C zmniejsza aktywność katalazy”), bez znaków zapytania oraz bez słów osłabiających pewność („prawdopodobnie”, „być może”).",
          "W każdym poprawnym układzie badawczym różnicuje się dokładnie jedną <strong>zmienną niezależną</strong> (czynnik zmieniany przez badacza między próbami, umieszczany na osi X wykresu), mierząc wynik w postaci <strong>zmiennej zależnej</strong> (parametr mierzony, oś Y). Pozostałe warunki (np. gatunek rośliny, czas trwania, pH) stanowią zmienne kontrolowane utrzymywane na jednakowym poziomie.",
        ],
        keyTakeaways: [
          "Problem badawczy ma formę pytania lub równoważnika; hipoteza zawsze jest zdaniem twierdzącym.",
          "Zmienna niezależna to czynnik pod kontrolą eksperymentatora; zmienna zależna to mierzony efekt biologiczny.",
          "Wniosek podsumowujący nie może uogólniać efektu na inne gatunki ani warunki nieobjęte doświadczeniem.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Hipoteza badawcza: „Czy stężenie dwutlenku węgla wpływa na intensywność fotosyntezy u moczarki kanadyjskiej?”",
            correctAnswer:
              "Hipoteza badawcza: „Zwiększanie stężenia dwutlenku węgla w roztworze zwiększa intensywność fotosyntezy u moczarki kanadyjskiej (lub: Stężenie CO₂ wpływa na intensywność fotosyntezy)”.",
            examinerReason:
              "Klucz CKE automatycznie przyznaje 0 pkt za zapisanie hipotezy w formie pytania — pytanie jest zarezerwowane dla problemu badawczego.",
          },
          {
            wrongAnswer:
              "W doświadczeniu z kiełkowaniem rzeżuchy w różnej temperaturze zmienną zależną jest czas obserwacji lub temperatura kiełkowania.",
            correctAnswer:
              "Zmienną niezależną jest temperatura otoczenia, zmienną zależną — liczba/odsetek wykiełkowanych nasion, a czas obserwacji to zmienna kontrolowana (stała dla wszystkich prób).",
            examinerReason:
              "Pomylenie czynnika sterowanego (zmienna niezależna) lub stałego warunku eksperymentu ze zmienną zależną mierzoną na wyjściu.",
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
              "Badacz przygotował 4 szalki Petriego z bulwami ziemniaka o równej masie początkowej i umieścił je na 2 godziny w roztworach sacharozy o stężeniach: 0 %, 5 %, 15 % i 30 % w temperaturze 20 °C, po czym ponownie zważył fragmenty tkanek. Sformułuj problem badawczy (1 pkt) oraz wskaż zmienną niezależną i zmienną zależną (1 pkt).",
            modelAnswer:
              "Problem badawczy: Wpływ stężenia roztworu sacharozy na zmianę masy tkanki bulwy ziemniaka (lub: Czy stężenie sacharozy wpływa na zmianę masy bulwy ziemniaka?). Zmienna niezależna: stężenie roztworu sacharozy. Zmienna zależna: zmiana masy fragmentów bulwy ziemniaka.",
            rubricChecklist: [
              "problem badawczy zawiera zależność między stężeniem sacharozy a masą tkanki roślinnej",
              "wskazano stężenie roztworu sacharozy jako zmienną niezależną",
              "wskazano masę / zmianę masy bulwy ziemniaka jako zmienną zależną",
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
          "Próba kontrolna (pozytywna i negatywna), wielkość próby i analiza błędów metodologicznych",
        estimatedMinutes: 12,
        examWeightLabel: "Pewniak CKE • 2–4 pkt w analizie doświadczeń",
        isFreePreview: true,
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-6-obserwacje-mikroskopowe-i-metody-badan-biologicznych",
        relatedChapter: {
          label: "Obserwacje mikroskopowe i metody badań (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-6-obserwacje-mikroskopowe-i-metody-badan-biologicznych",
        },
        summary:
          "Zasada pojedynczej różnicy między próbą badawczą a kontrolą, rola kontroli negatywnej i pozytywnej oraz typowe błędy metodologiczne dyskwalifikujące doświadczenie.",
        coreExplanation: [
          "<strong>Próba kontrolna</strong> stanowi układ odniesienia udowadniający, że efekt obserwowany w próbie badawczej wynika wyłącznie z działania badanego czynnika, a nie ze spontaniczych reakcji, rozpuszczalnika czy warunków otoczenia. Z tego powodu próba kontrolna może różnić się od badawczej wyłącznie brakiem lub fizjologicznym poziomem jednego czynnika.",
          "W zadaniach z testów biochemicznych i mikrobiologii rozróżnia się <strong>kontrolę negatywną</strong> (zamiast aktywnego czynnika podaje się np. wodę destylowaną lub zinaktywowany termicznie enzym — wynik powinien być ujemny) oraz <strong>kontrolę pozytywną</strong> (układ ze znanym, działającym wzorcem potwierdzającym czułość odczynnika lub aktywność podłoża).",
          "Najczęstsze błędy metodologiczne testowane przez CKE to: (1) jednoczesna zmiana dwóch zmiennych niezależnych (np. inne światło i inna temperatura), (2) zbyt mała liczba obiektów w próbie (podatność na zmienność osobniczą) oraz (3) brak powtórzeń eksperymentu.",
        ],
        keyTakeaways: [
          "Próba kontrolna izoluje wpływ pojedynczej zmiennej niezależnej i weryfikuje wiarygodność odczynników.",
          "Wykluczenie błędu metodologicznego wymaga wskazania dokładnie, które dwie zmienne uległy zmianie naraz lub czego zabrakło w układzie.",
          "Zwiększanie liczebności próby (N) ogranicza wpływ losowej zmienności osobniczej na średnią wyniku.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Rola próby kontrolnej: „Aby sprawdzić, jak przebiega doświadczenie i porównać wyniki uczniów.”",
            correctAnswer:
              "Próba kontrolna stanowi układ odniesienia pozwalający wykazać, że zaobserwowana zmiana w próbie badawczej jest skutkiem wyłącznie działania badanego czynnika (np. obecności aktywnego enzymu).",
            examinerReason:
              "Zapis „porównać wyniki” bez wskazania celu porównania (wykazanie wyłącznego wpływu badanej zmiennej / weryfikacja tła) otrzymuje 0 pkt.",
          },
          {
            wrongAnswer:
              "Doświadczenie badające wpływ pH na amylazę jest poprawne, gdy w probówce 1 jest bufor pH 2 w 20 °C, a w probówce 2 bufor pH 7 w 37 °C.",
            correctAnswer:
              "Doświadczenie jest błędne metodologicznie, ponieważ różni się jednocześnie dwoma parametrami (pH oraz temperaturą), przez co nie można przypisać zmiany aktywności wyłącznie wartości pH.",
            examinerReason:
              "Naruszenie zasady ceteris paribus (jednej zmiennej niezależnej) całkowicie uniemożliwia wyciągnięcie poprawnego wniosku.",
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
            operationalVerb: "Wyjaśnij",
            pointsLabel: "0–1 pkt",
            prompt:
              "W badaniu nad wpływem antybiotyku rozpuszczonego w 10 % roztworze etanolu na wzrost bakterii E. coli uczeń jako próbę kontrolną przygotował szalkę wyłącznie z bakteriami na czystym podłożu bez etanolu. Wykaż błąd metodologiczny w doborze tej próby kontrolnej.",
            modelAnswer:
              "W próbie kontrolnej zabrakło samego rozpuszczalnika (10 % etanolu bez antybiotyku), dlatego zahamowanie wzrostu bakterii w próbie badawczej mogło być wywołane toksycznym działaniem etanolu, a nie badanego antybiotyku.",
            rubricChecklist: [
              "wskazano brak samego rozpuszczalnika (10 % etanolu) w próbie kontrolnej",
              "uzasadniono, że sam etanol może wpływać na przeżywalność bakterii i maskować działanie antybiotyku",
              "podano poprawny wniosek o niemożności rozdzielenia wpływu obu czynników",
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
          "Czytanie wykresów, tabel, mikrofotografii (TEM/SEM/LM) i obliczanie powiększenia mikroskopu",
        estimatedMinutes: 11,
        examWeightLabel: "Pewniak CKE • 2–4 pkt za analizę danych i mikroskopii",
        isFreePreview: true,
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-3-budowa-i-zasada-dzialania-mikroskopu-optycznego",
        relatedChapter: {
          label: "Budowa i zasada działania mikroskopu (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-3-budowa-i-zasada-dzialania-mikroskopu-optycznego",
        },
        summary:
          "Obliczanie powiększenia całkowitego i rzeczywistych rozmiarów organelli ze skali liniowej, rozróżnianie obrazów TEM/SEM/LM oraz precyzyjne odczytywanie osi wykresów.",
        coreExplanation: [
          "Powiększenie całkowite mikroskopu świetlnego równa się iloczynowi powiększenia okularu i powiększenia wybranego obiektywu (np. 10 × 40 = 400 ×). Aby wyznaczyć rzeczywisty rozmiar komórki lub organellum ze zdjęcia z podaną podziałką liniową (np. pasek skali oznaczony jako 2 µm), zmierz długość skali oraz długość obiektu na zdjęciu i zastosuj proporcję: <strong>Rozmiar rzeczywisty = Długość na rysunku / Powiększenie</strong> (pamiętając, że 1 mm = 1000 µm = 1 000 000 nm).",
          "W arkuszach CKE pojawiają się trzy typy obrazów mikroskopowych: <strong>mikroskop świetlny (LM)</strong> pozwala obserwować żywe komórki w barwie (rozdzielczość ~0,2 µm), <strong>transmisyjny mikroskop elektronowy (TEM)</strong> pokazuje płaski, czarno-biały przekrój przez ultrastrukturę wnętrza komórki (np. grzebienie mitochondrialne, tylakoidy), natomiast <strong>skaningowy mikroskop elektronowy (SEM)</strong> daje trójwymiarowy obraz powierzchni badanej struktury.",
          "Czytając wykresy biologiczne, zawsze najpierw sprawdź jednostki i skale na obu osiach (uwaga na wykresy ze skalą logarytmiczną lub dwiema osiami Y) oraz wskaż w odpowiedzi wartości liczbowe dla granicznych punktów przegięcia krzywej.",
        ],
        keyTakeaways: [
          "TEM = dwuwymiarowy przekrój ultrastruktury wnętrza komórki; SEM = trójwymiarowy obraz powierzchni.",
          "Przeliczaj jednostki przed dzieleniem: 1 mm = 10³ µm = 10⁶ nm.",
          "W mikroskopie świetlnym zwiększenie powiększenia zwęża pole widzenia i wymaga korekty przysłony oraz śruby mikrometrycznej.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Zdjęcie pokazujące błony tylakoidów gran i stromę wewnątrz przeciętego chloroplastu wykonano za pomocą skaningowego mikroskopu elektronowego (SEM).",
            correctAnswer:
              "Zdjęcie przekroju wewnętrznej ultrastruktury chloroplastu wykonano za pomocą transmisyjnego mikroskopu elektronowego (TEM), ponieważ wiązka elektronów przechodzi przez ultracienki skrawek obiektu.",
            examinerReason:
              "Mylenie TEM (przekroje wnętrza organelli) z SEM (rzeźba 3D zewnętrznej powierzchni komórek lub pyłku).",
          },
          {
            wrongAnswer:
              "Jeżeli mitochondria ma długość 3 cm na fotografii w powiększeniu 10 000 ×, to jego rzeczywista długość wynosi 0,0003 mm = 300 µm.",
            correctAnswer:
              "3 cm = 30 mm = 30 000 µm; po podzieleniu przez 10 000 otrzymujemy rzeczywistą długość równą 3 µm.",
            examinerReason:
              "Błąd o dwa rzędy wielkości przy zamianie milimetrów na mikrometry (1 mm to 1000 µm, nie 1 000 000 µm).",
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
              "Prawda — granica rozdzielczości zależy od długości fali promieniowania; wiązka elektronów o długości fali rzędu pikometrów/nanometrów pozwala odróżnić szczegóły rzędu ułamków nanometra.",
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
              "Należy użyć mikroskopu świetlnego (LM), ponieważ umożliwia on obserwację żywych, nieutrwalonych komórek w wodzie, podczas gdy przygotowanie preparatu do TEM (odwodnienie, zatopienie, próżnia) zabija komórki i uniemożliwia obserwację ruchu.",
            rubricChecklist: [
              "wskazano mikroskop świetlny (LM)",
              "odniesiono się do możliwości obserwacji żywych komórek / przebiegu procesu w czasie rzeczywistym",
              "wskazano, że preparatyka lub próżnia w TEM uniemożliwiają przeżycie komórek",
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
          "Woda, sole mineralne, węglowodany i lipidy — budowa chemiczna a funkcja biologiczna",
        estimatedMinutes: 14,
        examWeightLabel: "Pewniak CKE • 3–5 pkt z biochemii komórki",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-11-sklad-chemiczny-organizmow-zwiazki-organiczne-i-sacharydy",
        relatedChapter: {
          label: "Skład chemiczny organizmów i sacharydy (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-11-sklad-chemiczny-organizmow-zwiazki-organiczne-i-sacharydy",
        },
        summary:
          "Związek wiązań wodorowych wody z termoregulacją i transportem, funkcje makro- i mikroelementów, wiązania glikozydowe (skrobia/glikogen vs celuloza) oraz rola lipidów prostych i złożonych.",
        coreExplanation: [
          "Polarna budowa cząsteczki <strong>wody</strong> umożliwia tworzenie międzycząsteczkowych <strong>wiązań wodorowych</strong>. Dają one wysokie ciepło parowania (efektywne chłodzenie przez pocenie i transpirację), duże ciepło właściwe (buforowanie zmian temperatury w tkankach i zbiornikach wodnych) oraz siły kohezji podtrzymujące ciągły słup wody w naczyniach drewna.",
          "W <strong>węglowodanach</strong> decyduje orientacja wiązania O-glikozydowego między resztami glukozy: wiązania α-1,4 i α-1,6 tworzą helikalne lub rozgałęzione łańcuchy zapasowe (<strong>skrobia</strong> u roślin — amyloza/amylopektyna, <strong>glikogen</strong> u zwierząt i grzybów), natomiast wiązania β-1,4 układają <strong>celulozę</strong> w sztywne, nierozpuszczalne mikrofibryle ściany komórkowej roślin, odporne na hydrolizę przez α-amylazę zwierząt.",
          "<strong>Triacyloglicerole</strong> (tłuszcze obojętne: glicerol + 3 kwasy tłuszczowe wiązane estrowo) są silnie hydrofobowe, dlatego jako zapas energii u zwierząt nie wiążą wody osmotycznie i uwalniają ponad dwukrotnie więcej ATP na gram niż cukry. <strong>Fosfolipidy</strong> dzięki budowie amfipatycznej (hydrofilowa głowa fosforanowa + 2 hydrofobowe ogony kwasów tłuszczowych) spontanicznie formują w wodzie dwuwarstwy błon biologicznych.",
        ],
        keyTakeaways: [
          "Glikogen i skrobia mają wiązania α-glikozydowe (zapas energii), a celuloza i chityna wiązania β-glikozydowe (budowa struktur ochronnych).",
          "Fosfolipidy są amfipatyczne; steroidy (np. cholesterol) usztywniają błonę zwierzęcą w wysokiej temperaturze i zapobiegają krzepnięciu w niskiej.",
          "Jony Mg²⁺ budują chlorofil i aktywują enzymy fosforylacji, Ca²⁺ warunkują krzepnięcie i egzocytozę, a Fe²⁺ wiążą O₂ w hemie hemoglobiny.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Woda ma wysokie napięcie powierzchniowe, ponieważ wewnątrz samej cząsteczki H₂O występują wiązania wodorowe między tlenem a wodorem.",
            correctAnswer:
              "Wiązania wodorowe tworzą się MIĘDZY różnymi polarnymi cząsteczkami wody (międzycząsteczkowo), natomiast wewnątrz pojedynczej cząsteczki H₂O atomy łączą spolaryzowane wiązania kowalencyjne.",
            examinerReason:
              "Błąd rozróżnienia oddziaływań wewnątrz- i międzycząsteczkowych przekreśla wyjaśnienie właściwości fizykochemicznych wody.",
          },
          {
            wrongAnswer:
              "Sacharoza ulega bezpośredniemu spalaniu w mitochondrium bez hydrolizy i reaguje z odczynnikiem Trommera/Benedicta.",
            correctAnswer:
              "Sacharoza jest cukrem nieredukującym (obie grupy funkcyjne biorą udział w wiązaniu α,β-glikozydowym), dlatego nie daje pozytywnej próby Trommera przed hydrolizą do glukozy i fruktozy.",
            examinerReason:
              "Próba Trommera wykrywa wyłącznie cukry redukujące (monosacharydy oraz dwucukry takie jak maltoza i laktoza).",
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
              "Prawda — rozkład enzymatyczny glikogenu przez fosforylazę glikogenową zachodzi od końców łańcucha, więc gęste rozgałęzienia α-1,6 maksymalizują szybkość mobilizacji glukozy.",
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
              "Reszty β-glukozy połączone wiązaniami β-1,4-glikozydowymi tworzą proste, nierozgałęzione łańcuchy połączone licznymi wiązaniami wodorowymi w wytrzymałe mechanicznie mikrofibryle. Kręgowce nie wytwarzają celulaz specyficznych dla wiązań β-1,4, dlatego nie mogą trawić celulozy samodzielnie.",
            rubricChecklist: [
              "wskazano obecność wiązań β-1,4-glikozydowych tworzących proste łańcuchy",
              "odniesiono się do wiązań wodorowych między łańcuchami budujących sztywne mikrofibryle",
              "uzasadniono odporność na enzymy zwierząt brakiem celulaz hydrolizujących wiązania typu β",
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
          "Białka i kwasy nukleinowe: wiązania, rzędowość struktury, denaturacja vs koagulacja",
        estimatedMinutes: 14,
        examWeightLabel: "Pewniak CKE • 3–5 pkt w biochemii i genetyce",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-20-aminokwasy-bialka-oraz-nukleotydy-i-kwasy-nukleinowe",
        relatedChapter: {
          label: "Aminokwasy, białka i kwasy nukleinowe (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-20-aminokwasy-bialka-oraz-nukleotydy-i-kwasy-nukleinowe",
        },
        summary:
          "Rodzaje wiązań stabilizujących struktury I–IV rzędu białek, odróżnienie denaturacji od koagulacji/wysalania oraz komplementarność i antyrównoległość nici kwasów nukleinowych.",
        coreExplanation: [
          "O funkcji biologicznej białka decyduje jego natywna konformacja przestrzenna: <strong>struktura I-rzędowa</strong> (sekwencja aminokwasów łączona kowalencyjnym <strong>wiązaniem peptydowym</strong>), <strong>II-rzędowa</strong> (α-helisa i β-harmonijka stabilizowane wiązaniami wodorowymi szkieletu peptydowego), <strong>III-rzędowa</strong> (pofałdowanie domeny dzięki oddziaływaniom podstawników R: mostkom dwusiarczkowym −S−S− między cysteinami, wiązaniom jonowym, wodorowym i hydrofobowym) oraz <strong>IV-rzędowa</strong> (zespół kilku podjednostek, np. cztery łańcuchy hemoglobiny).",
          "<strong>Denaturacja</strong> (wysoka temperatura, skrajne pH, metale ciężkie, stężone kwasy/zasady) niszczy wiązania stabilizujące struktury II-, III- i IV-rzędowe przy zachowaniu wiązań peptydowych — białko traci aktywność biologiczną (np. enzymatyczną). <strong>Wysalanie (koagulacja odwracalna)</strong> solami metali lekkich (np. NaCl, (NH₄)₂SO₄) niszczy jedynie otoczkę solwatacyjną, dlatego po rozcieńczeniu wodą białko wraca do roztworu i zachowuje funkcję.",
          "<strong>Kwasy nukleinowe</strong> są polimerami nukleotydów (cukier pentoza + reszta fosforanowa + zasada azotowa) łączonych wiązaniami <strong>3',5'-fosfodiestrowymi</strong> w szkielet cukrowo-fosforanowy. W helisie DNA dwie antyrównoległe nici łączą się wiązaniami wodorowymi według reguły komplementarności (A=T podwójne, G≡C potrójne — wysoki udział par G-C podnosi temperaturę topnienia DNA).",
        ],
        keyTakeaways: [
          "Denaturacja nie zrywa wiązań peptydowych (struktura I-rzędowa zostaje), lecz niszczy strukturę przestrzenną i funkcję białka.",
          "Wysalanie solami metali lekkich jest odwracalne; działanie soli metali ciężkich (Pb²⁺, Hg²⁺, Cu²⁺) powoduje nieodwracalną denaturację.",
          "DNA różni się od RNA deoksyrybozą (brak −OH przy C2'), tyminą zamiast uracylu i typową dwuniciową strukturą.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Podczas denaturacji białka w temperaturze 80 °C dochodzi do rozerwania wszystkich wiązań peptydowych w łańcuchu polipeptydowym.",
            correctAnswer:
              "Denaturacja nie narusza wiązań peptydowych (struktura I-rzędowa pozostaje nienaruszona) — zrywa jedynie słabsze oddziaływania (wodorowe, jonowe, hydrofobowe) oraz ewentualne mostki dwusiarczkowe utrzymujące wyższe rzędy struktury.",
            examinerReason:
              "Hydrolizę wiązań peptydowych przeprowadzają enzymy proteolityczne lub długotrwałe gotowanie w stężonym kwasie/zasadzie, a nie zwykła denaturacja.",
          },
          {
            wrongAnswer:
              "Im więcej par A-T zawiera fragment DNA, tym wyższa jest jego temperatura denaturacji (topnienia).",
            correctAnswer:
              "Wyższą temperaturę denaturacji ma fragment bogatszy w pary G≡C, ponieważ między guaniną i cytozyną występują trzy wiązania wodorowe, a między adeniną i tyminą tylko dwa.",
            examinerReason:
              "Odwrócenie liczby wiązań wodorowych między parami zasad azotowych — częsty błąd w zadaniach na porównanie stabilności fragmentów DNA.",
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
              "Chlorek sodu jako sól metalu lekkiego wywołał odwracalne wysalanie białka przez usunięcie otoczki wodnej bez zmiany struktury przestrzennej, więc po dolaniu wody otoczka odtworzyła się i białko wróciło do roztworu. Jony ołowiu (metalu ciężkiego) spowodowały natomiast nieodwracalną denaturację, niszcząc wyższe struktury białka.",
            rubricChecklist: [
              "zidentyfikowano proces w probówce A jako odwracalne wysalanie (zniszczenie otoczki hydratacyjnej przez sól metalu lekkiego)",
              "zidentyfikowano proces w probówce B jako nieodwracalną denaturację pod wpływem kationów metalu ciężkiego",
              "powiązano odzyskanie otoczki wodnej w probówce A z rozpuszczeniem osadu po dodaniu wody",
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
          "Błony biologiczne i transport przez błony: osmoza, plazmoliza, transport bierny i aktywny",
        estimatedMinutes: 13,
        examWeightLabel: "Pewniak CKE • 3–4 pkt z cytologii i doświadczeń osmotycznych",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-29-transport-przez-blony-biologiczne",
        relatedChapter: {
          label: "Transport przez błony biologiczne (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-29-transport-przez-blony-biologiczne",
        },
        summary:
          "Model płynnej mozaiki Singera-Nicolsona, rozróżnienie dyfuzji prostej, ułatwionej i transportu aktywnego (pompa Na⁺/K⁺) oraz zjawiska osmotyczne w komórce roślinnej i zwierzęcej.",
        coreExplanation: [
          "<strong>Błony biologiczne</strong> tworzy półpłynna, asymetryczna dwuwarstwa fosfolipidowa z wbudowanymi białkami integralnymi i peryferyjnymi (odpowiadającymi za selektywność transportu i odbiór sygnałów) oraz zewnętrznym glikokaliksem w komórkach zwierzęcych. Hydrofobowe wnętrze dwuwarstwy przepuszcza swobodnie gazy (O₂, CO₂) i cząsteczki lipofilowe, zatrzymując jony i duże cząsteczki polarne.",
          "<strong>Transport bierny</strong> odbywa się zawsze <em>zgodnie z gradientem stężeń</em> (bez nakładu ATP): obejmuje dyfuzję prostą (przez lipidy) oraz <strong>dyfuzję ułatwioną</strong> (przez białka kanałowe i nośnikowe wykazujące wysycenie przy dużym stężeniu substancji). <strong>Transport aktywny</strong> przenosi substancje <em>wbrew gradientowi stężeń</em> przez białka nośnikowe sprzężone z hydrolizą ATP (np. pompa sodowo-potasowa) lub gradientem jonowym (symport/antyport).",
          "<strong>Osmoza</strong> to dyfuzja rozpuszczalnika (wody) przez błonę półprzepuszczalną z roztworu o wyższym potencjale wody (<strong>hipotonicznego</strong>) do roztworu o niższym potencjale wody (<strong>hipertonicznego</strong>). Komórka zwierzęca w roztworze hipotonicznym pęcznieje i ulega lizie (hemoliza erytrocytu), a w hipertonicznym — kurczy się. Komórkę roślinną przed pęknięciem w roztworze hipotonicznym chroni sztywna ściana (osiąga pełny <strong>turgor</strong>), natomiast w hipertonicznym dochodzi do <strong>plazmolizy</strong> (odstawania protoplastu od ściany komórkowej).",
        ],
        keyTakeaways: [
          "Woda zawsze przemieszcza się osmotycznie do roztworu hipertonicznego (o wyższym stężeniu substancji osmotycznie czynnych i niższym potencjale wody).",
          "Plazmoliza zachodzi wyłącznie w żywych komórkach ze ścianą komórkową; martwa błona nie jest półprzepuszczalna i nie ulega plazmolizie ani deplazmolizie.",
          "Endocytoza (fagocytoza, pinocytoza) i egzocytoza wymagają ATP oraz płynności błony (udziału elementów cytoszkieletu).",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "W roztworze hipertonicznym do wnętrza komórki skórki cebuli wnikają cząsteczki sacharozy, co powoduje napęcznienie wakuoli.",
            correctAnswer:
              "Błona komórkowa jest słabo przepuszczalna dla sacharozy, więc w roztworze hipertonicznym woda wypływa osmotycznie z wakuoli i cytozolu na zewnątrz, zmniejszając objętość protoplastu i wywołując plazmolizę.",
            examinerReason:
              "W osmozie to woda (rozpuszczalnik) przekracza błonę półprzepuszczalną w kierunku roztworu bardziej stężonego, nie odwrotnie.",
          },
          {
            wrongAnswer:
              "Dyfuzja ułatwiona zachodzi wbrew gradientowi stężeń, ponieważ wykorzystuje białka błonowe (kanały lub przenośniki).",
            correctAnswer:
              "Zarówno dyfuzja prosta, jak i dyfuzja ułatwiona to formy transportu biernego przebiegające wyłącznie zgodnie z gradientem stężeń i bez zużycia ATP.",
            examinerReason:
              "Obecność białka transportującego (kanału, akwaporyny lub nośnika) nie oznacza jeszcze transportu aktywnego — kryterium rozstrzygającym jest kierunek wobec gradientu i wydatek energii.",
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
              "Woda destylowana jest środowiskiem hipotonicznym, więc napływa osmotycznie do obu typów komórek. Erytrocyty nie mają ściany komórkowej, dlatego rosnące ciśnienie hydrostatyczne rozrywa ich błonę, natomiast u komórek cebuli sztywna ściana celulozowa przeciwstawia się dalszemu napływowi wody i ogranicza wzrost objętości protoplastu (stan turgoru).",
            rubricChecklist: [
              "określono wodę destylowaną jako środowisko hipotoniczne i wskazano osmotyczny napływ wody do komórek",
              "wskazano brak ściany komórkowej jako przyczynę rozerwania błony erytrocytów",
              "wskazano obecność sztywnej ściany komórkowej ograniczającej pęcznienie komórek cebuli",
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
          "Organella komórkowe, teoria endosymbiozy i porównanie komórek (prokariotyczna, roślinna, zwierzęca, grzybowa)",
        estimatedMinutes: 14,
        examWeightLabel: "Pewniak CKE • 3–5 pkt z ultrastruktury komórki",
        isFreePreview: false,
        relatedTheoryPath:
          "/theory/biologia/bio1-czesc-35-mitochondria-plastydy-i-teoria-endosymbiozy",
        relatedChapter: {
          label: "Mitochondria, plastydy i teoria endosymbiozy (Biologia na czasie 1)",
          href: "/theory/biologia/bio1-czesc-35-mitochondria-plastydy-i-teoria-endosymbiozy",
        },
        summary:
          "Szlak białek wydzielniczych (RER → Golgi → egzocytoza), argumenty za pochodzeniem endosymbiotycznym mitochondriów i chloroplastów oraz zestawienie czterech głównych typów komórek.",
        coreExplanation: [
          "Szlak biosyntezy i sortowania białek wydzielniczych oraz błonowych (system endomembranowy) przebiega sekwencyjnie: transkrypcja mRNA w jądrze → translacja na rybosomach związanych z <strong>szorstką siateczką śródplazmatyczną (RER)</strong> i wstępne fałdowanie → transport pęcherzykowy do <strong>aparatu Golgiego</strong> (modyfikacje chemiczne, np. glikozylacja i sortowanie) → pęcherzyki wydzielnicze i <strong>egzocytoza</strong> (albo lizosomy). Gładkie ER (SER) syntetyzuje lipidy, steroidy i metabolizuje toksyny.",
          "<strong>Mitochondria</strong> i <strong>chloroplasty</strong> są organellami półautonomicznymi otoczonymi dwiema błonami. Według <strong>teorii endosymbiozy</strong> wywodzą się od pierwotnych tlenowych bakterii heterotroficznych oraz fotosyntetyzujących sinic pochłoniętych przez przodka eukariotycznego. Dowody CKE: (1) dwie błony (wewnętrzna typu bakteryjnego, zewnętrzna z błony gospodarza), (2) własny kolisty DNA bez histonów, (3) rybosomy typu 70S oraz (4) podział przez rozdział (amitoza) niezależny od podziału jądra.",
          "Porównując cztery główne typy komórek na maturze, zwracaj uwagę na zestawy wykluczające: <strong>komórka bakteryjna</strong> nie ma jądra, błoniastych organelli i ma ścianę z mureiny (peptydoglikanu) oraz rybosomy 70S; <strong>roślinna</strong> ma ścianę celulozową, plazmodesmy, plastydy i dużą centralną wakuolę; <strong>grzybowa</strong> ma ścianę chitynową i magazynuje glikogen (bez plastydów); <strong>zwierzęca</strong> jest pozbawiona ściany komórkowej i plastydów, posiada lizosomy, centriole i zapas glikogenu.",
        ],
        keyTakeaways: [
          "Jąderko nie jest otoczone błoną — zachodzi w nim synteza rRNA i montaż podjednostek rybosomów.",
          "Główne cechy endosymbiozy mitochondriów i chloroplastów to podwójna błona, kolisty nagi DNA i rybosomy 70S.",
          "U wszystkich organizmów (w tym bakterii, roślin, grzybów i zwierząt) rybosomy występują zawsze jako struktury nieobłonione.",
        ],
        ckeTraps: [
          {
            wrongAnswer:
              "Mitochondria i chloroplasty mają własny DNA zamknięty w jąderku wewnątrz otoczki z rybosomami 80S.",
            correctAnswer:
              "Mitochondria i chloroplasty zawierają kolisty DNA niezwiązany z histonami (podobny do genoforu prokariota) oraz mniejsze rybosomy typu 70S, podczas gdy rybosomy 80S występują w cytozolu i na RER.",
            examinerReason:
              "Mylenie typu rybosomów (70S w organellach półautonomicznych i u bakterii vs 80S w cytozolu eukariontów) jest częstym testem z teorii endosymbiozy.",
          },
          {
            wrongAnswer:
              "Ściana komórkowa roślin, grzybów i bakterii jest zbudowana z tego samego polisacharydu — celulozy.",
            correctAnswer:
              "Ścianę komórek roślin buduje głównie celuloza, ścianę grzybów — chityna, a ścianę większości bakterii — peptydoglikan (mureina).",
            examinerReason:
              "Ujednolicenie budulca ściany komórkowej między trzema różnymi grupami systematycznymi.",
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
              "Cechy endosymbiozy: obecność kolistego DNA pozbawionego histonów oraz obecność rybosomów 70S (lub obecność dwóch błon o odmiennym składzie lipidowo-białkowym). Rola grzebieni mitochondrialnych: liczne pofałdowania zwiększają powierzchnię wewnętrznej błony, w której wbudowane są kompleksy łańcucha oddechowego i syntaza ATP, co zwiększa wydajność fosforylacji oksydacyjnej.",
            rubricChecklist: [
              "podano dwie prawidłowe cechy endosymbiotyczne (np. kolisty DNA i rybosomy 70S / podwójna błona)",
              "wskazano zwiększenie powierzchni wewnętrznej błony przez grzebienie mitochondrialne",
              "powiązano większą powierzchnię z gęstszym rozmieszczeniem kompleksów łańcucha oddechowego lub syntazy ATP",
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
