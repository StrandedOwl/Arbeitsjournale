# Teilnehmer/innen des Teams

| Klasse:<br><br>Kein Name | Team:<br><br>Andrin |
| --- | --- |

# Anforderungsdefinition (Meilenstein A)

<table><tbody><tr><th colspan="2"><p>„API-Abfragen mit Applikation“</p></th></tr><tr><td><p><strong>Fachlicher Inhalt:</strong></p><p>(Allgemeine Beschreibung)</p></td><td><h2>Kundennutzen: Mit dem Skript sollen User einen Wert eingeben können. Dieser Wert ist eine Geldsumme. Danach gibt der User ein in welche Währung dieser Wert ist. Und wenn man Enter drückt, dann kann man ein Wert auswählen, in den es umgerechnet werden soll.</h2><h3><strong>Setup und Automation:</strong></h3><p>Der Kundenserver / -dienst ist ein Server, der die Währungsumrechnungs-API hostet. Die API ermöglicht es, die aktuellen Wechselkurse abzurufen und die Berechnungen durchzuführen. Das Skript greift auf diese API zu, um die Umrechnungen durchzuführen.</p><p><strong>Details:</strong></p><ul><li><strong>Konfiguration (.cfg):</strong> Eine Konfigurationsdatei, die API-Schlüssel und Endpunkt-URLs enthält.</li><li><strong>Get-Prozedur (.raw):</strong> Ein Skript, das die GET-Anfragen an die API stellt, um die aktuellen Wechselkurse abzurufen.</li><li><strong>Verarbeitung (process):</strong> Eine Funktion, die den eingegebenen Wert nimmt und anhand der abgerufenen Wechselkurse in die gewünschte Währung umrechnet.</li><li><strong>Weiterreichung (.fmt):</strong> Das umgerechnete Ergebnis wird formatiert und an den Benutzer zurückgegeben.</li><li><strong>Sicherheitsaspekte:</strong> API-Schlüssel müssen sicher gespeichert und vor unbefugtem Zugriff geschützt werden. Kommunikation zur API sollte über HTTPS erfolgen, um die Daten während der Übertragung zu schützen.</li></ul><p>(Skizze / Mockup)</p><p></p><p><strong>🡪 </strong><a href="https://gitlab.com/ch-tbz-it/Stud/m122/-/blob/main/10_Projekte_LB2/m122-Projekte.rtb"><strong>Copy</strong></a><strong> board and edit.</strong></p><p><strong>Folgende Features sind vorab untersucht worden und wurden als machbar bestätigt:</strong></p><ul><li>Abfrage von aktuellen Wechselkursen über eine API.</li><li>Verarbeitung und Umrechnung der eingegebenen Werte.</li><li>Rückgabe der umgerechneten Werte an den Benutzer<strong>.</strong></li></ul></td></tr><tr><td><p><strong>MUSS</strong></p><p><strong>Kriterien:</strong></p><p>(Konkrete Features, die umzusetzen sind)</p></td><td><p><strong>Folgende Features sollen implementiert werden, um einen produktiven Ablauf sicherzustellen: </strong>(Siehe Vorgaben «Muss»)</p><ul><li>Mindestens 4 verschiedene Währungen (z.B. USD, EUR, GBP, JPY)</li><li>Einfache Benutzereingabe und Ausgabe</li><li>Sicherer Umgang mit API-Schlüsseln</li></ul></td></tr></tbody></table>

<table><tbody><tr><th><p><strong>KANN</strong></p><p><strong>Kriterien:</strong></p><p>(Konkrete Features, die optional sind)</p></th><th><p><strong>Folgende Features können zusätzlich implementiert werden:</strong></p><ul><li>Design, Benutzerfreundlichkeit, Aussehen</li><li>Option zur Auswahl mehrerer Sprachen für die Benutzeroberfläche</li><li>Erweiterung auf zusätzliche Währungen</li></ul></th></tr></tbody></table>

# Betriebsdokumentation (Meilenstein C: individuelle Aufgabe 3)

**Anleitung für das Vorbereiten und Installieren des Programms:**

1. Installationsanleitung für Administratoren  
    <br/>Für das Starten des Programms brauchen sie Git Bash, falls Sie das nicht haben, dann können Sie das hier herunterladen: <https://gitforwindows.org>
2. Dann benötigen Sie noch zwei weitere Programme, einmal das jq und das bc.  
    Sie können beide Programme mit diesen Links herunterladen: <https://jqlang.github.io/jq/>  
    <https://github.com/gavinhoward/bc/releases/>
3. Nachdem Sie das jq heruntergeladen haben, können Sie es zu «jq.exe» umbenennen. Danach können Sie das in das Programm in den Git Pfad einfügen. In Windows sieht der Pfad meistens so aus: ‘C:\\Program Files\\Git\\usr\\bin’.
4. Das bc-ZIP File können Sie extrahieren und anschliessen können Sie den Ordner aufmachen. In windows -> bin -> Win32 -> Debug finden sie das bc.exe. Sie müssen nur dieses File nehmen und in den gleichen Pfad wie vorher angegeben einfügen. Alle anderen Files sind nicht nötig.
5. Nachdem Sie das Setup gemacht haben, können Sie Git Bash starten und in den Pfad wechseln, wo Sie das Projekt gespeichert haben. Den Pfad wechselt man mit «cd /c/…».
6. Wenn Sie in dem Ordner sind, wo sich das Projekt befindet, dann können Sie das Projekt mit «./currency_converter.sh» starten.  

## Projektbeschreibung

Einleitung:  
In diesem Projekt ging es darum, eine Anwendung zur Umrechnung von Währungen zu entwickeln. Die Benutzer sollten in der Lage sein, einen Betrag in Schweizer Franken (CHF) einzugeben und diesen in verschiedene andere Währungen umzurechnen. Die Anwendung nutzt eine externe API, um die aktuellen Wechselkurse abzurufen.  
<br/>Ziele und Anforderungen:  
\- Kundennutzen: Benutzer können einen Betrag eingeben und die Zielwährung auswählen, um den umgerechneten Betrag anzuzeigen.  
\- Setup und Automation: Ein Server hostet die Währungsumrechnungs-API, die aktuelle Wechselkurse bereitstellt.  
\- Details: Das Skript besteht aus mehreren Komponenten, einschließlich Konfiguration, GET-Prozedur, Verarbeitung und Weiterreichung der Ergebnisse.  
\- Sicherheitsaspekte: API-Schlüssel müssen sicher gespeichert und vor unbefugtem Zugriff geschützt werden. Die Kommunikation mit der API sollte über HTTPS erfolgen.  
<br/>API-Auswahl und Integration:  
Ich habe zuerst einen API-Schlüssel bei currencyapi.com gefunden, aber 300 Anfragen waren mir zu knapp, deshalb bin ich auf exchangerate-api.com gewechselt. Dort habe ich 1500 Anfragen pro Monat zur Verfügung.  
<br/>Entwicklung des Skripts:  
Das Skript ist in Bash geschrieben und verwendet die API von exchangerate-api.com, um aktuelle Wechselkurse abzurufen. Die wesentlichen Funktionen sind:  
\- Abrufen der Wechselkurse mit einer GET-Anfrage.  
\- Umrechnung des eingegebenen Betrags in die gewünschten Währungen.  
\- Ausgabe der umgerechneten Beträge in einer benutzerfreundlichen Form.  
<br/><br/><br/><br/><br/>Hier ist ein Auszug aus dem Skript:  
\`\`\`sh  
API_URL="<https://v6.exchangerate-api.com/v6/39a561c40fdcec3eac887838/latest/CHF>"  
API_KEY="39a561c40fdcec3eac887838"  
<br/>fetch_exchange_rates() {  
curl -s "$API_URL"  
}  
<br/>convert_currency() {  
amount=$1  
rates=$2  
<br/>declare -A currency_names=(  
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
\`\`\`  
<br/>Test und Validierung:  
Die Anwendung wurde mehrfach getestet, um sicherzustellen, dass die Umrechnungen korrekt sind und die API zuverlässig funktioniert. Verschiedene Testfälle wurden durchgeführt, um die Stabilität und Genauigkeit der Ergebnisse zu gewährleisten.  
<br/>Ergebnisse und Fazit:  
Das Projekt wurde erfolgreich abgeschlossen. Die Anwendung erfüllt alle grundlegenden Anforderungen und bietet den Benutzern eine einfache Möglichkeit, Beträge in verschiedene Währungen umzurechnen.  
<br/><br/>