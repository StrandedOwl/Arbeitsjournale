package ch.bbw.pr;

import java.util.*;
import java.util.stream.Collectors;

/**
 * ERWEITERUNG (schwer) – Tief in Javas Sortierung eintauchen
 *
 * Untersucht werden drei Aspekte:
 *   1. Natural Order:  Wie wendet Java Comparable beim Sortieren an?
 *   2. Reverse Order:  Wie funktioniert reversed() / reverseOrder() intern?
 *   3. TimSort:        Welchen Algorithmus verwendet Java intern? Wie funktioniert er?
 */
// Aufgabe 13/14/15: Tiefes Eintauchen – Natural Order, Reverse Order und TimSort intern erklärt
public class SortingDeepDive {

    // =========================================================================
    // Hilfsklasse: zaehlt jeden compareTo()-Aufruf mit
    // =========================================================================

    static class TrackInt implements Comparable<TrackInt> {
        static int callCount = 0;
        final int value;
        final String label;

        TrackInt(int value, String label) {
            this.value = value;
            this.label = label;
        }

        @Override
        public int compareTo(TrackInt other) {
            callCount++;
            System.out.printf("    compareTo() #%2d: '%s'(%d) vs '%s'(%d)%n",
                callCount, this.label, this.value, other.label, other.value);
            return Integer.compare(this.value, other.value);
        }

        @Override
        public String toString() { return label + "=" + value; }
    }

    // =========================================================================
    // main
    // =========================================================================

    public static void main(String[] args) {
        demoNaturalOrder();
        demoReverseOrder();
        demoTimSort();
    }

    // =========================================================================
    // 1. NATURAL ORDER
    // =========================================================================

    // Aufgabe 13: Tiefes Eintauchen Natural Order – wie Java Comparable beim Sortieren intern anwendet
    private static void demoNaturalOrder() {
        System.out.println("=".repeat(70));
        System.out.println("1. NATURAL ORDER – Wie wendet Java compareTo() beim Sortieren an?");
        System.out.println("=".repeat(70));
        System.out.println();
        System.out.println("Theorie:");
        System.out.println("  Comparator.naturalOrder() gibt NaturalOrderComparator.INSTANCE zurueck.");
        System.out.println("  Dessen compare(a, b) ruft ((Comparable<T>) a).compareTo(b) auf.");
        System.out.println();
        System.out.println("  List.sort(null) / Collections.sort(list):");
        System.out.println("    => Arrays.sort(Object[]) ohne Comparator");
        System.out.println("    => ComparableTimSort.sort()");
        System.out.println("    => wirft ClassCastException wenn Elemente Comparable nicht implementieren");
        System.out.println();
        System.out.println("  List.sort(Comparator.naturalOrder()):");
        System.out.println("    => Arrays.sort(Object[], Comparator) mit NaturalOrderComparator");
        System.out.println("    => TimSort.sort() mit dem uebergebenen Comparator");
        System.out.println("    => ruft compareTo() via Comparator-Wrapper auf");
        System.out.println();

        // Demonstration: compareTo()-Aufrufe sichtbar machen
        List<TrackInt> list = Arrays.asList(
            new TrackInt(5, "E"), new TrackInt(2, "B"), new TrackInt(8, "H"),
            new TrackInt(1, "A"), new TrackInt(4, "D")
        );

        System.out.println("Demonstration mit 5 Elementen: [E=5, B=2, H=8, A=1, D=4]");
        System.out.println();

        System.out.println("--- Collections.sort(list) [ComparableTimSort] ---");
        TrackInt.callCount = 0;
        Collections.sort(list);
        System.out.println("  Sortiert:              " + list);
        System.out.println("  Anzahl compareTo()-Aufrufe: " + TrackInt.callCount);
        System.out.println();

        // Neu mischen
        Collections.shuffle(list, new Random(42));
        System.out.println("  Nach shuffle: " + list);
        System.out.println();

        System.out.println("--- list.sort(Comparator.naturalOrder()) [TimSort mit NaturalOrderComparator] ---");
        TrackInt.callCount = 0;
        list.sort(Comparator.naturalOrder());
        System.out.println("  Sortiert:              " + list);
        System.out.println("  Anzahl compareTo()-Aufrufe: " + TrackInt.callCount);
        System.out.println();

        System.out.println("Fazit: Beide Varianten rufen compareTo() auf – einmal direkt via");
        System.out.println("       ComparableTimSort, einmal via NaturalOrderComparator-Wrapper.");
        System.out.println();
    }

    // =========================================================================
    // 2. REVERSE ORDER
    // =========================================================================

    // Aufgabe 14: Tiefes Eintauchen Reverse Order – wie .reversed() und reverseOrder() intern funktionieren
    private static void demoReverseOrder() {
        System.out.println("=".repeat(70));
        System.out.println("2. REVERSE ORDER – Wie funktioniert .reversed() intern?");
        System.out.println("=".repeat(70));
        System.out.println();
        System.out.println("Theorie:");
        System.out.println("  Comparator.reverseOrder() gibt ReverseComparator.REVERSE_ORDER zurueck.");
        System.out.println("  compare(a, b) ruft ((Comparable<T>) b).compareTo(a) auf – Argumente getauscht!");
        System.out.println();
        System.out.println("  comparator.reversed() gibt ReverseComparator2 zurueck (interner Typ).");
        System.out.println("  Dessen compare(a, b) ruft original.compare(b, a) auf – gleicher Trick.");
        System.out.println();
        System.out.println("  Der einzige Unterschied zwischen naturalOrder() und reverseOrder()");
        System.out.println("  ist die Reihenfolge der Argumente in compareTo():");
        System.out.println("    Natural: a.compareTo(b)   =>  a < b negativ (a kommt zuerst)");
        System.out.println("    Reverse: b.compareTo(a)   =>  b < a negativ (b kommt zuerst = groessere zuerst)");
        System.out.println();

        // Demonstration: ascending vs descending
        List<Integer> numbers = Arrays.asList(3, 1, 4, 1, 5, 9, 2, 6, 5, 3);
        System.out.println("Eingabe: " + numbers);
        System.out.println();

        List<Integer> asc  = numbers.stream().sorted(Comparator.naturalOrder()).collect(Collectors.toList());
        List<Integer> desc = numbers.stream().sorted(Comparator.reverseOrder()).collect(Collectors.toList());
        System.out.println("naturalOrder()  => " + asc);
        System.out.println("reverseOrder()  => " + desc);
        System.out.println();

        // reversed() auf einem Comparator
        Comparator<Integer> byValue    = Integer::compareTo;
        Comparator<Integer> byValueRev = byValue.reversed();

        System.out.println("byValue.compare(3, 5)         = " + byValue.compare(3, 5)    + "  (3 < 5, also negativ)");
        System.out.println("byValue.reversed().compare(3,5)= " + byValueRev.compare(3, 5) + "  (3 < 5, getauscht => positiv)");
        System.out.println();

        // Reverse auf Teilkriterium: nur birthdate umkehren, nicht den ganzen Comparator
        System.out.println("Wichtig: .thenComparing(comp.reversed()) kehrt NUR ein Teilkriterium um.");
        System.out.println("         .thenComparing(comp).reversed() kehrt den GANZEN Comparator um!");
        System.out.println();

        List<String> names = Arrays.asList("Anna Weber", "Bea Weber", "Carl Mueller", "Anna Mueller");

        Comparator<String> byLastThenFirstAsc =
            Comparator.comparing((String s) -> s.split(" ")[1])
                      .thenComparing(s -> s.split(" ")[0]);

        Comparator<String> byLastAscFirstDesc =
            Comparator.comparing((String s) -> s.split(" ")[1])
                      .thenComparing(Comparator.comparing((String s) -> s.split(" ")[0]).reversed());

        Comparator<String> everythingReversed =
            Comparator.comparing((String s) -> s.split(" ")[1])
                      .thenComparing(s -> s.split(" ")[0])
                      .reversed();

        System.out.println("Eingabe: " + names);
        System.out.println("Nachname asc, Vorname asc:  " +
            names.stream().sorted(byLastThenFirstAsc).collect(Collectors.toList()));
        System.out.println("Nachname asc, Vorname DESC: " +
            names.stream().sorted(byLastAscFirstDesc).collect(Collectors.toList()));
        System.out.println("Alles reversed:             " +
            names.stream().sorted(everythingReversed).collect(Collectors.toList()));
        System.out.println();
    }

    // =========================================================================
    // 3. TIMSORT
    // =========================================================================

    // Aufgabe 15: Tiefes Eintauchen Sortieralgorithmus – TimSort (Runs, BinaryInsertionSort, Merge, Stabilität)
    private static void demoTimSort() {
        System.out.println("=".repeat(70));
        System.out.println("3. TIMSORT – Javas interner Sortieralgorithmus");
        System.out.println("=".repeat(70));
        System.out.println();
        System.out.println("Theorie:");
        System.out.println("  Java nutzt seit Version 7 TimSort fuer Objekt-Arrays und -Listen:");
        System.out.println("    Arrays.sort(Object[]), Collections.sort(), List.sort()");
        System.out.println();
        System.out.println("  TimSort (Tim Peters, 2002, urspruenglich fuer Python):");
        System.out.println("  Hybrider Algorithmus aus BinaryInsertionSort + MergeSort.");
        System.out.println();
        System.out.println("  Schritt 1: RUNS erkennen");
        System.out.println("    Das Array wird von links nach rechts gescannt.");
        System.out.println("    Ein 'Run' ist eine bereits sortierte Teilfolge (auf- oder absteigend).");
        System.out.println("    Absteigende Runs werden sofort in-place umgekehrt (reverse).");
        System.out.println("    Damit nutzt TimSort vorhandene Ordnung im Input aus.");
        System.out.println();
        System.out.println("  Schritt 2: BINARY INSERTION SORT fuer kurze Runs");
        System.out.println("    Runs kuerzer als minRun (ca. 32 Elemente) werden mit");
        System.out.println("    BinaryInsertionSort auf minRun aufgefuellt.");
        System.out.println("    Sehr cache-freundlich, wenige Vergleiche durch binaere Suche.");
        System.out.println();
        System.out.println("  Schritt 3: MERGE der Runs");
        System.out.println("    Erkannte Runs werden auf einem Stack abgelegt.");
        System.out.println("    Sobald Invarianten verletzt werden, werden benachbarte Runs");
        System.out.println("    zusammengefuehrt (stabiles Merge-Sort).");
        System.out.println("    Galloping-Modus: bei grossen Bloecken gleicher Elemente");
        System.out.println("    werden viele Elemente auf einmal uebersprungen (schneller).");
        System.out.println();
        System.out.println("  Eigenschaften:");
        System.out.println("    STABIL:      Gleiche Elemente behalten ihre urspruengliche Reihenfolge.");
        System.out.println("    Best Case:   O(n)       – bei bereits sortierten Daten");
        System.out.println("    Worst Case:  O(n log n) – allgemeiner Fall");
        System.out.println("    Speicher:    O(n)       – Merge-Puffer");
        System.out.println();
        System.out.println("  Fuer PRIMITIVE Arrays (int[], double[]) nutzt Java dagegen");
        System.out.println("  Dual-Pivot-Quicksort (Vladimir Yaroslavskiy, 2009).");
        System.out.println("  Dieser ist NICHT stabil, aber schneller fuer primitive Daten");
        System.out.println("  (kein Boxing, keine Comparator-Aufrufe, besseres Cache-Verhalten).");
        System.out.println();

        // Demonstration STABILITAET: zweistufige Sortierung
        System.out.println("Demonstration STABILITAET – zweistufige Sortierung:");
        System.out.println("  Erst nach Nachname sortieren, dann nach Vorname.");
        System.out.println("  Weil TimSort STABIL ist, bleibt bei gleichem Vornamen");
        System.out.println("  die Nachname-Reihenfolge aus Schritt 1 erhalten.");
        System.out.println();

        List<String[]> personen = new ArrayList<>(Arrays.asList(
            new String[]{"Weber",   "Anna"},
            new String[]{"Mueller", "Bea"},
            new String[]{"Weber",   "Carl"},
            new String[]{"Mueller", "Anna"},
            new String[]{"Keller",  "Bea"},
            new String[]{"Keller",  "Anna"}
        ));

        System.out.println("Ausgangsdaten:");
        personen.forEach(p -> System.out.printf("  %-10s %s%n", p[0], p[1]));

        personen.sort(Comparator.comparing(p -> p[0])); // nach Nachname
        System.out.println("\nNach Schritt 1 (Nachname asc):");
        personen.forEach(p -> System.out.printf("  %-10s %s%n", p[0], p[1]));

        personen.sort(Comparator.comparing(p -> p[1])); // nach Vorname (stabil!)
        System.out.println("\nNach Schritt 2 (Vorname asc, STABIL):");
        personen.forEach(p -> System.out.printf("  %-10s %s%n", p[0], p[1]));

        System.out.println();
        System.out.println("=> Bei 'Anna': Keller vor Mueller vor Weber (aus Schritt 1 erhalten).");
        System.out.println("=> Bei 'Bea':  Keller vor Mueller vor Weber (aus Schritt 1 erhalten).");
        System.out.println("   Stabilitat erlaubt mehrstufige Sortierung durch sequentielles Sortieren.");
        System.out.println();

        // Demonstration Best Case: sortiertes Array
        System.out.println("Demonstration BEST CASE – bereits sortiertes Array:");
        int n = 1000;
        List<Integer> sorted = new ArrayList<>();
        for (int i = 0; i < n; i++) sorted.add(i);

        List<Integer> shuffled = new ArrayList<>(sorted);
        Collections.shuffle(shuffled, new Random(0));

        long t1 = System.nanoTime();
        sorted.sort(Comparator.naturalOrder());
        long t2 = System.nanoTime();
        shuffled.sort(Comparator.naturalOrder());
        long t3 = System.nanoTime();

        System.out.printf("  Bereits sortiert (%d Elemente):   %6d ns%n", n, t2 - t1);
        System.out.printf("  Gemischt         (%d Elemente):   %6d ns%n", n, t3 - t2);
        System.out.println("  => Bereits sortierte Daten sind deutlich schneller (Best Case O(n)).");
        System.out.println();
    }
}
