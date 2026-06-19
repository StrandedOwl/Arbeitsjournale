/**
 * Türme von Hanoi – rekursive Lösung
 *
 * Problem: n Scheiben von Stab A nach Stab C verschieben,
 * dabei darf nie eine grössere Scheibe auf einer kleineren liegen.
 *
 * Rekursive Idee:
 *   1. Bewege n-1 Scheiben von A nach B (mit C als Hilfe)
 *   2. Bewege die grösste Scheibe von A nach C
 *   3. Bewege n-1 Scheiben von B nach C (mit A als Hilfe)
 */
public class TuermeVonHanoi {

    static int schritte = 0;

    public static void hanoi(int n, char von, char nach, char hilfe) {
        if (n == 1) {
            schritte++;
            System.out.printf("Schritt %2d: Scheibe 1 von %c nach %c%n", schritte, von, nach);
            return;
        }
        hanoi(n - 1, von, hilfe, nach);
        schritte++;
        System.out.printf("Schritt %2d: Scheibe %d von %c nach %c%n", schritte, n, von, nach);
        hanoi(n - 1, hilfe, nach, von);
    }

    public static void main(String[] args) {
        int n = 4;
        System.out.println("=".repeat(40));
        System.out.println("Türme von Hanoi – " + n + " Scheiben");
        System.out.println("=".repeat(40));
        hanoi(n, 'A', 'C', 'B');
        System.out.println("=".repeat(40));
        System.out.println("Gesamtschritte: " + schritte + " (erwartet: " + ((int)Math.pow(2, n) - 1) + ")");

        // Zeige Anzahl Schritte für verschiedene n
        System.out.println();
        System.out.println("Schritte nach Anzahl Scheiben:");
        for (int i = 1; i <= 8; i++) {
            System.out.printf("  n=%d  =>  %3d Schritte  (2^%d - 1)%n", i, (int)Math.pow(2, i) - 1, i);
        }
    }
}
