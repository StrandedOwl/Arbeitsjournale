package ch.bbw.pr;

/**
 * Assoziierte Klasse zu Customer (Erweiterung: zwei Klassen via Assoziation).
 * Jeder Customer besitzt genau ein Pet.
 *
 * Datentypen: String, int, double
 * Natural Order (compareTo): nach Tierart, dann Name.
 */
// Aufgabe 11: Zweite Datenklasse – mit Customer über Assoziation (Customer.pet) verbunden
public class Pet implements Comparable<Pet> {

    private String name;      // String  – Klasse (kein Wrapper, kein primitiver Typ)
    private String species;   // String  – Klasse (kein Wrapper, kein primitiver Typ)
    private int    age;       // int     – primitiver Typ
    private double weight;    // double  – primitiver Typ

    public Pet(String name, String species, int age, double weight) {
        this.name    = name;
        this.species = species;
        this.age     = age;
        this.weight  = weight;
    }

    public String getName()    { return name; }
    public String getSpecies() { return species; }
    public int    getAge()     { return age; }
    public double getWeight()  { return weight; }

    // Aufgabe 9: Natural Order – Pet implementiert Comparable<Pet> (Tierart, dann Name)
    /** Natural Order der Pet-Klasse: erst Tierart, dann Name. */
    @Override
    public int compareTo(Pet other) {
        int v = this.species.compareTo(other.species);
        if (v == 0) v = this.name.compareTo(other.name);
        return v;
    }

    @Override
    public String toString() {
        return String.format("%-7s/%-9s(Alter=%2dJ, %.1fkg)", name, species, age, weight);
    }
}
