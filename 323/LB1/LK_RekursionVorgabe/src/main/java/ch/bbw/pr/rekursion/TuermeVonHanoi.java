package ch.bbw.pr.rekursion;

public class TuermeVonHanoi {

    static int schrittNummer = 0;

    static void hanoi(int n, char von, char nach, char hilfs) {
        if (n == 1) {
            schrittNummer++;
            System.out.printf("Schritt %2d: Scheibe 1 von %c nach %c%n", schrittNummer, von, nach);
            return;
        }
        hanoi(n - 1, von, hilfs, nach);
        schrittNummer++;
        System.out.printf("Schritt %2d: Scheibe %d von %c nach %c%n", schrittNummer, n, von, nach);
        hanoi(n - 1, hilfs, nach, von);
    }

    public static void main(String[] args) {
        int anzahlScheiben = 4;
        System.out.println("=== Türme von Hanoi mit " + anzahlScheiben + " Scheiben ===");
        System.out.println("Minimale Schritte: " + ((int) Math.pow(2, anzahlScheiben) - 1));
        System.out.println();
        hanoi(anzahlScheiben, 'A', 'C', 'B');
        System.out.println();
        System.out.println("Fertig! " + schrittNummer + " Schritte benötigt.");
    }
}
