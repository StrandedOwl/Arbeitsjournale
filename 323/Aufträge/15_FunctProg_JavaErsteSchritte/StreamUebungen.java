import java.util.List;

public class StreamUebungen {

    public static void main(String[] args) {

        // === Aufgabe 1: Filtern ===
        List<String> stringList = List.of("Apfel", "Birne", "Orange", "Quitte");

        System.out.println("=== Aufgabe 1a: For-Loop ===");
        for (String s : stringList) {
            if (s.equals("Apfel") || s.equals("Orange")) {
                System.out.println(s);
            }
        }

        System.out.println("=== Aufgabe 1b: Stream mit filter ===");
    	for (String s : stringList.stream().filter(s -> s.equals("Apfel") || s.equals("Orange")).toList()) {
            System.out.println(s);
        }

        // === Aufgabe 4: map ===
        List<String> memberList = List.of("Muster", "Keller", "Winkler");

        System.out.println("=== Aufgabe 4: map ===");
        for (String s : memberList.stream().map(s -> s + "@lernende.bbw.ch").toList()) {
            System.out.println(s);
        }

    }
}
