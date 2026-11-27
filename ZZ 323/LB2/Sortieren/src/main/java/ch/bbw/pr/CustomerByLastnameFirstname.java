package ch.bbw.pr;

import java.util.Comparator;

/**
 * Teil 1 – Comparator als ABGELEITETE KLASSE.
 * Sortiert Customer nach Nachname, bei Gleichheit nach Vorname.
 */
// Aufgabe 3: Abgeleitete Klasse – Comparator als eigene Klasse (implements Comparator<Customer>)
public class CustomerByLastnameFirstname implements Comparator<Customer> {

    @Override
    public int compare(Customer o1, Customer o2) {
        int v = o1.getLastname().compareTo(o2.getLastname());
        if (v == 0) v = o1.getFirstname().compareTo(o2.getFirstname());
        return v;
    }
}
