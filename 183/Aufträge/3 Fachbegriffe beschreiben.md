# Schutzziele (CIA)

## 1. Vertraulichkeit (Confidentiality)

**Bedeutung:**  
Nur berechtigte Personen duerfen auf bestimmte Daten zugreifen.

**Einfach erklaert:**  
Nicht jeder darf alles sehen oder bearbeiten.

**Wichtig dafuer:**
- Authentifizierung (Login mit Benutzername und Passwort)
- Autorisierung (Festlegen, wer was darf)
- Rechteverwaltung (lesen, schreiben, loeschen)
- Verschluesselung

**Beispiel:**  
Ein normaler Benutzer darf nur sein eigenes Profil bearbeiten.  
Ein Administrator darf alle Profile bearbeiten.

---

## 2. Integritaet (Integrity)

**Bedeutung:**  
Daten duerfen nicht unbemerkt veraendert werden.

**Einfach erklaert:**  
Informationen sollen korrekt und unveraendert bleiben.

**Wichtig dafuer:**
- Nur berechtigte Personen duerfen Daten aendern
- Logging (wer hat was wann geaendert)
- Monitoring (Ueberwachung von Aktivitaeten)
- Backups

**Beispiel:**  
Wenn jemand eine Datei falsch veraendert, kann man im Log nachschauen, wer es war und die alte Version aus dem Backup wiederherstellen.

---

## 3. Verfuegbarkeit (Availability)

**Bedeutung:**  
Systeme und Daten muessen erreichbar sein, wenn man sie braucht.

**Einfach erklaert:**  
Das System soll funktionieren, wenn Benutzer es benutzen wollen.

**Wichtig dafuer:**
- Wartung ausserhalb der Arbeitszeit
- Sicherheitsabfragen vor dem Loeschen
- Papierkorb-Funktion
- Regelmaessige Backups
- Schutz vor Serverausfaellen

**Beispiel:**  
Wenn ein Server ausfaellt, kann er durch Backups und Ersatzsysteme schnell wiederhergestellt werden.

---

# Kurzfassung

- Vertraulichkeit → Wer darf was sehen?
- Integritaet → Sind die Daten korrekt?
- Verfuegbarkeit → Ist das System nutzbar?