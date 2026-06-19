package ch.bbw.pr;

import java.time.LocalDate;
import java.util.Comparator;

/**
 * Datenklasse mit 7 Attributen und 5 verschiedenen Datentypen:
 *
 *   Datentyp    Primitiv?  Wrapper?  Attribute
 *   ----------  ---------  --------  ---------------------------
 *   int         ja         nein      id
 *   double      ja         nein      size
 *   String      nein       nein      lastname, firstname, phone
 *   LocalDate   nein       nein      birthdate
 *   Pet         nein       nein      pet
 *
 * Implementiert Comparable<Customer>: Natural Order aufsteigend nach ID.
 */
public class Customer implements Comparable<Customer> {

    private int       id;         // int        – primitiver Typ
    private String    lastname;   // String     – Klasse (kein Wrapper, kein primitiver Typ)
    private String    firstname;  // String
    private LocalDate birthdate;  // LocalDate  – Klasse (kein Wrapper, kein primitiver Typ)
    private double    size;       // double     – primitiver Typ
    private String    phone;      // String
    private Pet       pet;        // Pet        – eigene Klasse (kein Wrapper, kein primitiver Typ)

    public Customer(int id, String lastname, String firstname,
                    LocalDate birthdate, double size, String phone, Pet pet) {
        this.id        = id;
        this.lastname  = lastname;
        this.firstname = firstname;
        this.birthdate = birthdate;
        this.size      = size;
        this.phone     = phone;
        this.pet       = pet;
    }

    public int       getId()         { return id; }
    public String    getLastname()   { return lastname; }
    public String    getFirstname()  { return firstname; }
    public LocalDate getBirthdate()  { return birthdate; }
    public double    getSize()       { return size; }
    public String    getPhone()      { return phone; }
    public Pet       getPet()        { return pet; }

    // =========================================================================
    // Natural Order
    // =========================================================================

    /**
     * Natural Order: aufsteigend nach ID.
     * Wird von Comparator.naturalOrder() und Collections.sort() verwendet.
     * Java ruft intern ((Comparable<T>) a).compareTo(b) auf.
     */
    @Override
    public int compareTo(Customer other) {
        return Integer.compare(this.id, other.id);
    }

    // =========================================================================
    // Teil 1 – Comparator als anonyme Klasse
    // =========================================================================

    /**
     * Anonyme Klasse: sortiert nach Nachname, dann Vorname.
     */
    public static final Comparator<Customer> BY_NAME_ANONYM = new Comparator<Customer>() {
        @Override
        public int compare(Customer o1, Customer o2) {
            int v = o1.lastname.compareTo(o2.lastname);
            if (v == 0) v = o1.firstname.compareTo(o2.firstname);
            return v;
        }
    };

    // =========================================================================
    // Teil 1 – Comparator als Lambda Expression
    // =========================================================================

    /**
     * Lambda Expression: sortiert nach Geburtstag aufsteigend (älteste zuerst).
     */
    public static final Comparator<Customer> BY_BIRTHDATE_LAMBDA =
        (o1, o2) -> o1.birthdate.compareTo(o2.birthdate);

    // =========================================================================
    // Teil 1 – Comparator als Comparator-Chain
    // =========================================================================

    /**
     * Comparator-Chain: Nachname aufsteigend, bei Gleichheit Geburtstag absteigend.
     * .reversed() auf dem inneren Comparator dreht nur birthdate um, nicht alles.
     */
    public static final Comparator<Customer> BY_NAME_THEN_BIRTHDATE_DESC =
        Comparator.comparing(Customer::getLastname)
                  .thenComparing(Comparator.comparing(Customer::getBirthdate).reversed());

    @Override
    public String toString() {
        return String.format(
            "[%3d] %-13s %-10s | %s | %.2fm | %-16s | %s",
            id, lastname, firstname, birthdate, size, phone, pet);
    }
}
