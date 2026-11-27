# Lernjournal

## 22\. Februar 2024

Am Anfang habe ich mit VMware Studio gearbeitet. Ich habe dort ein Ubuntu-OS-System getestet. Das Aufsetzen hat zwei Tage gedauert. Es war interessant, die Funktionen des Systems kennenzulernen und zu verstehen, wie man verschiedene Einstellungen konfiguriert. Ich habe gelernt, wie man eine virtuelle Maschine erstellt und sie optimal einrichtet. Dabei habe ich verschiedene Sachen gelernt, wie z.B. die Installation von Updates und die Konfiguration von Netzwerkeinstellungen.

## 29\. Februar 2024

Dann habe ich ungefähr vier Tage die Aufgaben gelöst; hier ist der Link dazu: [Bash_Übungen](https://gitlab.com/ch-tbz-it/Stud/m122/-/tree/main/03_Bash_Ueb). Diese Aufgaben haben mir geholfen, die Grundlagen der Bash-Programmierung zu erlernen. Ich habe verschiedene Skripte geschrieben und ausprobiert, um besser mit der Shell-Umgebung vertraut zu werden. Besonders hilfreich war es, die verschiedenen Befehle und ihre Optionen zu erkunden. Ich habe auch gelernt, wie man Schleifen und Bedingungen in Skripten verwendet, um wiederholte Aufgaben zu automatisieren. Ich konnte es zwar schon, aber das alles in Skript-Sprache zu lernen, hat Spass gemacht.

## 7\. März 2024

Nachdem ich die ersten Aufgaben abgeschlossen hatte, habe ich mit den Aufgaben hier weitergemacht: [Bash_Aufgaben](https://gitlab.com/ch-tbz-it/Stud/m122/-/tree/main/04_Bash_Aufg). Diese Aufgaben waren etwas schwieriger und haben mir geholfen, mein Wissen weiter zu vertiefen. Besonders spannend fand ich die Aufgaben zur Textverarbeitung und Dateimanipulation. Ich habe verschiedene Techniken gelernt, um Dateien effizient zu durchsuchen und zu bearbeiten, was meine Fähigkeiten in der Bash-Programmierung erheblich verbessert hat.

## 14\. März 2024

In der nächsten Phase habe ich ein Aufgabenblatt bekommen, das ich allein bearbeitet habe. Beim nächsten Mal habe ich es mit der Klasse korrigiert, was mir geholfen hat, meine Fehler zu erkennen und zu verbessern. Ich habe gemerkt, dass es wichtig ist, die Aufgaben sorgfältig durchzulesen. Das hat auch mein Wissen für die verschiedenen Programmierkonzepte vertieft.

## 28\. März 2024

Danach habe ich mit der Projektarbeit angefangen. Das Projekt bestand aus mehreren Teilen: Konfiguration, GET-Prozedur, Verarbeitung und Weiterreichung der Ergebnisse. Es war eine gute Mischung, um alle bisher gelernten Sachen anzuwenden. Ich habe gelernt, wie man ein Projekt strukturiert und organisiert, um die einzelnen Teile effizient zusammenzuführen. Besonders spannend war es, die verschiedenen API-Anfragen zu verstehen und korrekt zu implementieren.

## 4\. April 2024

Ein wichtiger Aspekt der Projektarbeit war die Sicherheit. Ich musste sicherstellen, dass die API-Schlüssel sicher gespeichert und vor unbefugtem Zugriff geschützt wurden. Ausserdem sollte die Kommunikation mit der API über HTTPS erfolgen, um die Datenübertragung zu sichern. Ich habe verschiedene Sicherheitsmassnahmen implementiert, um die Integrität und Vertraulichkeit der Daten zu schützen.

## 11\. April 2024

Ich habe zuerst einen API-Schlüssel bei currencyapi.com gefunden, aber 300 Anfragen pro Monat waren mir zu wenig. Deshalb bin ich auf exchangerate-api.com gewechselt. Dort hatte ich 1’500 Anfragen pro Monat zur Verfügung, was für meine Zwecke ausreichte. Die Auswahl und Integration der richtigen API war ein wichtiger Schritt, um die Funktionalität des Projekts sicherzustellen.

## 18\. April 2024

Das Skript für das Projekt habe ich in Bash geschrieben. Es verwendet die API von exchangerate-api.com, um aktuelle Wechselkurse abzurufen. Die Hauptfunktionen des Skripts sind:  
\- Abrufen der Wechselkurse mit einer GET-Anfrage.  
\- Umrechnung des eingegebenen Betrags in die gewünschten Währungen.  
\- Ausgabe der umgerechneten Beträge in einer benutzerfreundlichen Form.

## Hier ist ein Auszug aus dem Skript

API_URL="<https://v6.exchangerate-api.com/v6/39a561c40fdcec3eac887838/latest/CHF>"<br/>
API_KEY="39a561c40fdcec3eac887838"  
<br/>fetch_exchange_rates() {  
curl -s "$API_URL"  
}  
<br/>convert_currency() {  
amount=$1  
rates=<br/>declare -A currency_names=(  
\["EUR"\]="Euro"  
\["USD"\]="US-Dollar"  
\["CAD"\]="Kanadischer Dollar"  
\["GBP"\]="Britisches Pfund"  
)  
<br/>EUR=$(echo "$rates" | jq -r '.conversion_rates.EUR')  
USD=$(echo "$rates" | jq -r '.conversion_rates.USD')  
CAD=$(echo "$rates" | jq -r '.conversion_rates.CAD')  
GBP=$(echo "$rates" | jq -r '.conversion_rates.GBP')  
<br/>echo "CHF $amount sind:"  
echo "${currency_names\["EUR"\]} $(bc <<< "scale=2; $amount \* $EUR")"  
echo "${currency_names\["USD"\]} $(bc <<< "scale=2; $amount \* $USD")"  
echo "${currency_names\["CAD"\]} $(bc <<< "scale=2; $amount \* $CAD")"  
echo "${currency_names\["GBP"\]} $(bc <<< "scale=2; $amount \* $GBP")"  
}  
<br/>echo "Geben Sie einen Betrag in CHF ein:"  
read amount  
<br/>current_rates=$(fetch_exchange_rates)  
<br/>echo "Aktuelle Umrechnung:"  
convert_currency "$amount" "$current_rates"  

## 16\. Mai 2024

Das Schreiben und Testen dieses Skripts war eine wertvolle Erfahrung. Ich habe viel über die Verarbeitung und Umrechnung von Daten gelernt und konnte meine Programmierfähigkeiten weiter verbessern.

## Meine Arbeitstage waren

- **22\. Februar 2024:** An diesem Tag habe ich mit der Einrichtung der virtuellen Maschine begonnen.
- **29\. Februar 2024:** Ich habe weiter an der Konfiguration des Ubuntu Systems gearbeitet.
- **7\. März 2024:** Ich habe die ersten Bash-Aufgaben gelöst.
- **14\. März 2024:** Weitere Aufgaben aus dem Bash-Kurs bearbeitet.
- **28\. März 2024:** Komplexere Aufgaben in Bash gelöst.
- **4\. April 2024:** Das Aufgabenblatt allein bearbeitet und in der Klasse korrigiert.
- **11\. April 2024:** Mit der Projektarbeit angefangen.
- **18\. April 2024:** Weiter an der Projektarbeit gearbeitet, API-Schlüssel integriert.
- **16\. Mai 2024:** Sicherheit und Datenübertragung im Projekt sichergestellt.
- **23\. Mai 2024:** An diesem Tag habe ich eine Prüfung gemacht, die leider nicht gut ausgegangen ist.
- **30\. Mai 2024:** Fehler analysiert und aus der Prüfung gelernt.
- **6\. Juni 2024:** Weiter an der Projektarbeit gearbeitet.
- **13\. Juni 2024:** Das Skript optimiert und getestet.
- **20\. Juni 2024:** Projekt abgeschlossen und dokumentiert.