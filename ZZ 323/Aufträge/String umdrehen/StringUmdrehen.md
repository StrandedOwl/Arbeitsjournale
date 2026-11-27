# String umdrehen mit Rekursion

## Problem

Ein String soll umgedreht werden.

Beispiel

```
Hallo
→
ollaH
```

---

# Methoden-Signatur

```
reverse_string(s)
```

Parameter

* `s` → der String

Rückgabe

* der **umgedrehte String**

---

# Abbruchbedingung

```python
if len(s) <= 1:
    return s
```

Wenn der String **0 oder 1 Zeichen** hat, wird er direkt zurückgegeben.
Hier stoppt die Rekursion.

---

# Rekursiver Schritt

Der erste Buchstabe wird ans Ende gesetzt.

```
reverse_string(s[1:]) + s[0]
```

* `s[1:]` → String ohne erstes Zeichen
* `s[0]` → erstes Zeichen

---

# Treppe ab

Beispiel

```
Hallo
```

Aufrufe

```
reverse_string("Hallo")
reverse_string("allo")
reverse_string("llo")
reverse_string("lo")
reverse_string("o")
```

Der String wird **immer kürzer**.

---

# Treppe auf

Dann wird wieder zusammengesetzt

```
o
→ ol
→ oll
→ olla
→ ollaH
```

---

# Fazit

Die Rekursion entfernt bei jedem Schritt den ersten Buchstaben und ruft die Funktion erneut auf. Sobald nur noch ein Zeichen übrig ist, wird die Rekursion beendet und die Buchstaben werden beim Zurückkehren wieder zusammengesetzt.
