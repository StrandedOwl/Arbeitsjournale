package ch.bbw.pr;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

public class Main {

    // =========================================================================
    // Arrays fuer Datengenerierung
    // =========================================================================

    private static final String[] LASTNAMES = {
        "Mueller", "Schmid", "Brunner", "Keller", "Weber", "Huber", "Meyer",
        "Zimmermann", "Steiner", "Fischer", "Baumann", "Schneider", "Lehmann",
        "Graf", "Roth", "Koch", "Bauer", "Maier", "Wolf", "Schreiber",
        "Bachmann", "Moser", "Wyss", "Frei", "Bucher", "Egli", "Gerber",
        "Hofer", "Meier", "Suter"
    };

    private static final String[] FIRSTNAMES = {
        "Hans", "Anna", "Peter", "Maria", "Thomas", "Lisa", "Daniel",
        "Sarah", "Michael", "Julia", "Lukas", "Emma", "Klaus", "Sophie",
        "Martin", "Laura", "Werner", "Eva", "Nina", "Felix",
        "Lena", "Jonas", "Mia", "Tim", "Lea", "Urs", "Sandra",
        "Patrick", "Nathalie", "Simon"
    };

    private static final String[] PET_NAMES = {
        "Bello", "Luna", "Max", "Mia", "Rocky", "Bella", "Charlie",
        "Daisy", "Buddy", "Molly", "Goldi", "Simba", "Lola", "Bruno",
        "Coco", "Oscar", "Nala", "Zeus", "Kira", "Lexi"
    };

    private static final String[] PET_SPECIES = {
        "Hund", "Katze", "Hamster", "Fisch", "Vogel", "Kaninchen"
    };

    // =========================================================================
    // main
    // =========================================================================

    public static void main(String[] args) {

        // =====================================================================
        // DATENGENERIERUNG – 100 zufaellige Datensaetze (Seed=42, reproduzierbar)
        // =====================================================================
        // Aufgabe 2: Datengenerierung – 100 zufällige Datensätze mit festem Seed (reproduzierbar)
        List<Customer> customers = generateCustomers(100);
        printSection("DATENGENERIERUNG – 100 Kunden (erste 10)", top10(customers, Comparator.naturalOrder()));


        // =====================================================================
        // TEIL 1 – Vier Comparator-Stile
        // =====================================================================

        // ------------------------------------------------------------------
        // 1a. Comparator-Klasse: abgeleitete Klasse (implements Comparator)
        // ------------------------------------------------------------------
        // Aufgabe 3: Abgeleitete Klasse – CustomerByLastnameFirstname als Comparator verwendet
        printSection("TEIL 1a – Abgeleitete Klasse (CustomerByLastnameFirstname): Nachname, Vorname",
                     top10(customers, new CustomerByLastnameFirstname()));

        // ------------------------------------------------------------------
        // 1b. Anonyme Klasse
        // ------------------------------------------------------------------
        // Aufgabe 4: Anonyme Klasse – new Comparator<Customer>() { ... } direkt als Argument
        printSection("TEIL 1b – Anonyme Klasse: nach Geburtstag (aelteste zuerst)",
                     top10(customers, new Comparator<Customer>() {
                         @Override
                         public int compare(Customer o1, Customer o2) {
                             return o1.getBirthdate().compareTo(o2.getBirthdate());
                         }
                     }));

        // ------------------------------------------------------------------
        // 1c. Lambda Expression
        // ------------------------------------------------------------------
        // Aufgabe 5: Lambda Expression – (o1, o2) -> ... als kompakter Comparator-Ausdruck
        printSection("TEIL 1c – Lambda Expression: nach Groesse (kleinste zuerst)",
                     top10(customers, (o1, o2) -> Double.compare(o1.getSize(), o2.getSize())));

        // ------------------------------------------------------------------
        // 1d. Comparator-Chain
        // ------------------------------------------------------------------
        // Aufgabe 6: Comparator Chain – comparing(...).thenComparing(...).reversed()
        printSection("TEIL 1d – Comparator-Chain: Nachname asc, Geburtstag desc",
                     top10(customers,
                           Comparator.comparing(Customer::getLastname)
                                     .thenComparing(Comparator.comparing(Customer::getBirthdate).reversed())));

        // Statische Felder aus Customer demonstrieren (alle drei Stile)
        printSection("TEIL 1 (statisch) – Anonyme Klasse aus Customer.BY_NAME_ANONYM",
                     top10(customers, Customer.BY_NAME_ANONYM));
        printSection("TEIL 1 (statisch) – Lambda aus Customer.BY_BIRTHDATE_LAMBDA",
                     top10(customers, Customer.BY_BIRTHDATE_LAMBDA));
        printSection("TEIL 1 (statisch) – Chain aus Customer.BY_NAME_THEN_BIRTHDATE_DESC",
                     top10(customers, Customer.BY_NAME_THEN_BIRTHDATE_DESC));


        // =====================================================================
        // TEIL 2 – Alle Attribute mindestens 1x, mehrstufig, Natural/Reverse
        // =====================================================================

        // Aufgabe 7: Alle Attribute sortiert – jedes der 7 Attribute mindestens einmal als Kriterium
        // Alle Attribute je mindestens einmal als Sortierkritierium

        // id (int)
        printSection("TEIL 2 – Sort nach ID (int)",
                     top10(customers, Comparator.comparingInt(Customer::getId)));

        // lastname (String)
        printSection("TEIL 2 – Sort nach Nachname (String)",
                     top10(customers, Comparator.comparing(Customer::getLastname)));

        // firstname (String)
        printSection("TEIL 2 – Sort nach Vorname (String)",
                     top10(customers, Comparator.comparing(Customer::getFirstname)));

        // birthdate (LocalDate)
        printSection("TEIL 2 – Sort nach Geburtstag (LocalDate)",
                     top10(customers, Comparator.comparing(Customer::getBirthdate)));

        // size (double)
        printSection("TEIL 2 – Sort nach Groesse (double)",
                     top10(customers, Comparator.comparingDouble(Customer::getSize)));

        // phone (String)
        printSection("TEIL 2 – Sort nach Telefonnummer (String)",
                     top10(customers, Comparator.comparing(Customer::getPhone)));

        // pet.name (via Assoziation)
        printSection("TEIL 2 – Sort nach Tiername (Pet-Assoziation, String)",
                     top10(customers, Comparator.comparing(c -> c.getPet().getName())));

        // ------------------------------------------------------------------
        // Mehrstufige Sortierungen
        // ------------------------------------------------------------------
        // Aufgabe 8: Mehrstufige Sortierung – .thenComparing() für mehrere Kriterien hintereinander
        printSection("TEIL 2 – Mehrstufig: Nachname, Vorname, Geburtstag desc",
                     top10(customers,
                           Comparator.comparing(Customer::getLastname)
                                     .thenComparing(Customer::getFirstname)
                                     .thenComparing(Comparator.comparing(Customer::getBirthdate).reversed())));

        printSection("TEIL 2 – Mehrstufig: Tierart, Tiername, Kundennachname",
                     top10(customers,
                           Comparator.comparing((Customer c) -> c.getPet().getSpecies())
                                     .thenComparing(c -> c.getPet().getName())
                                     .thenComparing(Customer::getLastname)));

        // ------------------------------------------------------------------
        // Natural Order (Comparable: nach ID)
        // ------------------------------------------------------------------
        // Aufgabe 9: Natural Order – Comparator.naturalOrder() nutzt Customer.compareTo() (nach ID)
        printSection("TEIL 2 – Natural Order: nach ID aufsteigend (via Comparable)",
                     top10(customers, Comparator.naturalOrder()));

        // ------------------------------------------------------------------
        // Reverse Order
        // ------------------------------------------------------------------
        // Aufgabe 10: Reverse Order – Comparator.reverseOrder() und .reversed() für absteigende Sortierung
        printSection("TEIL 2 – Reverse Order: nach ID absteigend",
                     top10(customers, Comparator.reverseOrder()));

        printSection("TEIL 2 – Reversed: Groesse absteigend (groesste zuerst)",
                     top10(customers, Comparator.comparingDouble(Customer::getSize).reversed()));

        printSection("TEIL 2 – Reversed: Geburtstag desc, dann Nachname asc",
                     top10(customers,
                           Comparator.comparing(Customer::getBirthdate).reversed()
                                     .thenComparing(Customer::getLastname)));


        // =====================================================================
        // ERWEITERUNG 1 – Zwei Klassen (Customer + Pet) via Assoziation
        // =====================================================================
        // Aufgabe 12: Sortieren mit Assoziation – über c.getPet().getX() auf Pet-Attribute zugreifen

        // Natural Order der Pet-Klasse (Comparable<Pet>: Tierart, dann Name)
        printSection("ERWEITERUNG 1a – Natural Order von Pet (Tierart, Name)",
                     top10(customers, Comparator.comparing(Customer::getPet)));

        // Tiergewicht aufsteigend
        printSection("ERWEITERUNG 1b – Tiergewicht aufsteigend (Pet.weight)",
                     top10(customers, Comparator.comparingDouble(c -> c.getPet().getWeight())));

        // Tieralter absteigend
        printSection("ERWEITERUNG 1c – Tieralter absteigend (Pet.age reversed)",
                     top10(customers,
                           Comparator.comparingInt((Customer c) -> c.getPet().getAge()).reversed()));

        // Mehrstufig mit Assoziation: Tierart, Gewicht desc, Kundennachname
        printSection("ERWEITERUNG 1d – Mehrstufig: Tierart asc, Gewicht desc, Nachname asc",
                     top10(customers,
                           Comparator.comparing((Customer c) -> c.getPet().getSpecies())
                                     .thenComparing(
                                         Comparator.comparingDouble((Customer c) -> c.getPet().getWeight()).reversed())
                                     .thenComparing(Customer::getLastname)));

        // Kunden ohne Tier-Assoziation wuerde NullPointerException geben –
        // hier sind alle Kunden mit einem Pet erzeugt worden.

        System.out.println("\n[FERTIG] " + customers.size() + " Kunden verarbeitet.");
    }

    // =========================================================================
    // Hilfsmethoden
    // =========================================================================

    /** Gibt die ersten 10 Elemente der nach comp sortierten Liste zurueck.
     *  Die Original-Liste bleibt unveraendert (stream ist immutable). */
    private static List<Customer> top10(List<Customer> list, Comparator<Customer> comp) {
        return list.stream()
                   .sorted(comp)
                   .limit(10)
                   .collect(Collectors.toList());
    }

    /** Gibt einen Abschnitt mit Titel und Liste aus. */
    private static void printSection(String title, List<Customer> list) {
        System.out.println("\n" + "=".repeat(100));
        System.out.println("  " + title);
        System.out.println("=".repeat(100));
        list.forEach(System.out::println);
    }

    // =========================================================================
    // Datengenerierung mit festem Seed (reproduzierbar)
    // =========================================================================

    // Aufgabe 2: Datengenerierung – erzeugt count Kunden mit Zufallsdaten (Seed=42, reproduzierbar)
    private static List<Customer> generateCustomers(int count) {
        Random rnd = new Random(42); // fester Seed fuer Reproduzierbarkeit
        List<Customer> list = new ArrayList<>();

        for (int i = 0; i < count; i++) {
            String ln = LASTNAMES[rnd.nextInt(LASTNAMES.length)];
            String fn = FIRSTNAMES[rnd.nextInt(FIRSTNAMES.length)];

            int year  = 1950 + rnd.nextInt(60);   // 1950–2009
            int month = 1 + rnd.nextInt(12);
            int day   = 1 + rnd.nextInt(28);       // 1–28 (immer gueltiges Datum)
            LocalDate bd = LocalDate.of(year, month, day);

            // size: 1.50m bis 2.00m in 1-cm-Schritten
            double size = 1.50 + rnd.nextInt(51) * 0.01;

            // Schweizer Mobilnummer: 07x xxx xx xx
            String phone = String.format("07%d %03d %02d %02d",
                5 + rnd.nextInt(5),     // 075–079
                rnd.nextInt(1000),
                rnd.nextInt(100),
                rnd.nextInt(100));

            Pet pet = new Pet(
                PET_NAMES[rnd.nextInt(PET_NAMES.length)],
                PET_SPECIES[rnd.nextInt(PET_SPECIES.length)],
                1 + rnd.nextInt(15),                             // Alter 1–15 Jahre
                Math.round((0.5 + rnd.nextInt(50) * 0.5) * 10.0) / 10.0  // 0.5–25.0 kg
            );

            list.add(new Customer(i + 1, ln, fn, bd, size, phone, pet));
        }
        return list;
    }
}
