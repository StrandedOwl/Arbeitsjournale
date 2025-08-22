# Arbeitsjournal

Hi, und willkommen zu meinem Arbeitsjournal. Ich arbeite aktuell am Thema "Cloud-Lösungen konzipieren und realisieren" und dokumentiere hier Schritt für Schritt, was ich dabei gelernt und gemacht habe.

---

### Tag 1 - KN01
Ich musste eine virtuelle Maschine herunterladen und aufsetzen. Ursprünglich wollte ich VMware Workstation verwenden, aber das hat irgendwie nicht funktioniert. Also bin ich zu Oracle VM VirtualBox gewechselt – und das lief reibungslos. Nachdem die Umgebung stand, ging es daran, das ISO-File herunterzuladen, das ich für das Betriebssystem brauchte. Leider hat das Herunterladen die ganze Lektion gedauert. Währenddessen habe ich mich eingelesen und einige Dokumentationen speziell über Ubuntu durchgeschaut, um vorbereitet zu sein.

---

### Tag 2 - KN01
Heute konnte ich das ISO-File endlich in VirtualBox einfügen und die VM starten. Es hat am Anfang nicht ganz reibungslos geklappt, da ich das System mehrfach neu starten musste. Aber nach einiger Zeit lief das Betriebssystem dann vollständig – ein kleiner Erfolg!

---

### Tag 3 - KN01
Ich habe heute ein bisschen mit den Ubuntu-Einstellungen experimentiert, speziell mit der Zuweisung von CPU und RAM. Dabei habe ich verschiedene Konfigurationen ausprobiert, um zu sehen, wie das System reagiert:

- **Einmal mit wenig CPU (es läuft, aber etwas langsam):**  
  ![Low CPU](./ignore/images/low-cpu.png)

- **Einmal mit viel CPU (überraschenderweise läuft es stabil):**  
  ![High CPU](./ignore/images/high-cpu.png)

- **Mit wenig RAM (4MB, das System startet nicht):**  
  ![Low RAM](./ignore/images/low-ram.png)

- **Mit viel RAM (14443MB):**  
  ![High RAM](./ignore/images/high-ram.png)

Am Anfang wurde ich noch gefragt, ob ich eine grössere Version herunterladen möchte. Ich habe das abgelehnt und dann erschien der normale Login-Screen. Spannend war auch, dass Fehlermeldungen auftreten, wenn der VM mehr Ressourcen zugewiesen werden, als das Host-System hat. Dieses "Memory Overcommitment" funktioniert manchmal trotzdem, wenn die VMs die zugewiesenen Ressourcen nicht komplett ausreizen – praktisch, aber riskant.

---

### Tag 4 - KN02
Heute habe ich mit dem AWS-Modul begonnen. Als ich die erste Übung geöffnet habe, wurde ich zunächst mit einem langen Text zur Cookie-Zustimmung begrüsst. Irgendwie dachte ich zuerst, das wäre Teil der Aufgabe, und habe angefangen, den Text zu lesen. Nach ein paar Zeilen habe ich aber bemerkt, dass ich einfach auf "Akzeptieren" klicken muss, um weiterzumachen. 

Danach ging es darum, einen Webserver zu erstellen. Der Anfang war spannend, aber es war auch nervenaufreibend, da ein falscher Klick alles gelöscht hätte. Ich konnte nur am Ende speichern, und die Daten bleiben nur für 1,5 Stunden erhalten.

- **Create Webserver**  
  ![Create Webserver](./ignore/images/create-webserver.png)

---

### Tag 5 - KN02
Heute musste ich eine neue Instance starten, weil die vorherige nicht gespeichert wurde. Wieder von vorne, aber so langsam wird der Prozess zur Routine.

---

### Tag 6 - KN02
Noch einmal musste ich eine neue EC2-Instance starten, weil die letzte Konfiguration wieder nicht gespeichert wurde. Diesmal habe ich die Einrichtung flüssiger durchgeführt – das Üben hat sich also gelohnt! Ich habe alles eingerichtet, vom Webserver über die Sicherheitsgruppen bis hin zur Netzwerkkonfiguration. Die Screenshots habe ich alle nochmal gemacht, um den Fortschritt zu dokumentieren.

- **Create Webserver**  
  ![Create Webserver](./ignore/images/create-webserver.png)
- **Instance List**  
  ![Instance List](./ignore/images/instance-list.png)
- **Instance Details 1-3**  
  ![Instance Details 1](./ignore/images/instance-details-1.png)  
  ![Instance Details 2](./ignore/images/instance-details-2.png)  
  ![Instance Details 3](./ignore/images/instance-details-3.png)
- **Instance Security**  
  ![Instance Security](./ignore/images/instance-security.png)

---

### Tag 7 - KN02
Ich habe weitergemacht und musste diesmal eine Webseite hosten. Die Aufgabe war, alle Schritte in einem Zug durchzuführen, da die Fortschritte nur für 1,5 Stunden gespeichert werden. Am Ende habe ich Screenshots von den wichtigen Bereichen gemacht, um den Erfolg festzuhalten.

- Die gehostete Webseite, inkl. URL:
  ![Gehostete Webseite](./ignore/images/html-site-with-url.png)
  
- Liste der EC2-Instanzen:
  ![EC2-Instanzen](./ignore/images/instance-list.png)
  
- Details der Webserver-Instanz (öffentliche IP sichtbar):
  ![Webserver-Instanz](./ignore/images/instance-details-1.png)
  ![Webserver-Instanz](./ignore/images/instance-details-2.png)
  ![Webserver-Instanz](./ignore/images/instance-details-3.png)

- Security Group: Liste der Inbound-Regeln:
  ![Security Group Inbound-Regeln](./ignore/images/sg-rule.png)

---

### Tag 8 - KN02
Ich habe weitergemacht und sass heute eine Weile an einer Aufgabe fest, weil ich die JSON-Policy nicht gefunden habe. Die Anleitung war irgendwie unklar, und nach längerer Suche bin ich nicht weitergekommen. Die Stunde war dann leider vorbei, und ich habe beschlossen, das nächste Mal nachzufragen, warum das JSON nicht angezeigt wird und ob ich etwas übersehen habe.

---

### Tag 9 - KN02
Heute habe ich Herrn Widmer gefragt, warum die Aufgaben nicht mit der Anleitung übereinstimmen, oder ob ich einfach etwas übersehe. Nach etwa 15 Minuten haben wir herausgefunden, dass ich die falsche Aufgabe gestartet hatte – ich war noch in 4.1 statt in 4.2. Nachdem ich die richtige Aufgabe gestartet habe, ergab plötzlich alles Sinn und ich habe auch verstanden, wie das mit der JSON-Policy funktioniert.

Ich musste einen S3-Bucket erstellen und darin eine statische Website hosten. Dazu gehörte das Hochladen der HTML-Dateien, das Einrichten des Buckets für das Hosting und das Erstellen einer Bucket-Policy, die den öffentlichen Zugriff erlaubt. Hier sind die Screenshots der Schritte:

- Die Liste der Buckets:
  ![Liste der Buckets](./ignore/images/b)

- Die gehostete HTML-Seite, inklusive URL:
  ![HTML-Seite mit URL](./ignore/images/html-site-s3-url.png)

- Die Liste der Dateien im Bucket:
  ![Dateien im Bucket](./ignore/images/bucket-files-list.png)

- Die Eigenschaften von "Static website hosting":
  ![Static Website Hosting Eigenschaften](./ignore/images/static-website-hosting.png)

- Die JSON-Datei mit der Bucket-Policy für den öffentlichen Zugriff:

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": [
                "s3:GetObject"
            ],
            "Resource": [
                "arn:aws:s3:::mein-statischer-website-bucket/*"
            ]
        }
    ]
}
```

---

### Tag 10 - KN02
Heute musste ich eine ganze Lektion für das Journal verwenden, weil ich sehr viel nachtragen musste. Auch musste ich sehr viele Bilder unbenennen weil es sonst zu unverständlich wurde usw.

Zusammen mit Herr Widmer habe ich die Aufgabe B angeschaut, weil sie etwas kompliziert war. Zusammen konnten wir es aber machen und es ging gut. Wir hatten einige kleine Probleme wegen den Schlüssel und deren Rechte aber ansonsten ging alles gut. 

Heute habe ich an der Aufgabe gearbeitet, die SSH-Verbindung mit zwei verschiedenen Schlüsseln zu testen und zu überprüfen, ob beide funktionieren.

Zuerst habe ich zwei Schlüsselpaare erstellt und eines davon in die Instanz hinterlegt. Danach habe ich getestet, ob ich mit dem hinterlegten Schlüssel erfolgreich eine Verbindung zur Instanz herstellen kann. Der Test war erfolgreich, und ich konnte mich über SSH einloggen.

Anschliessend habe ich geprüft, ob ich mit dem zweiten Schlüssel, der nicht in der Instanz hinterlegt ist, ebenfalls auf die Instanz zugreifen kann. Wie erwartet, schlug dieser Test fehl, da nur der erste Schlüssel für den Zugang autorisiert war.

Zum Schluss habe ich die Instanz-Details überprüft, um sicherzustellen, dass der hinterlegte Schlüssel korrekt hinterlegt ist, und habe davon einen Screenshot gemacht.

Hier sind die Ergebnisse der Tests:

![Test Schlüssel 1](./ignore/images/test_key_1.png)

![Test Schlüssel 2](./ignore/images/test_key_2.png)

---

### Tag 11 - KN02

Heute musste ich in der ersten Lektion das Journal aufräumen und verfollständigen, danach konnte ich weitermachen. 

Ich habe mit Herr Widmer die Aufgabe angeschaut, weil ich sie nicht ganz verstanden hhabe. Und da habe ich erfahren wie ich mich in die Ubuntu Konsole einloggen kann. 

Zuerst muss ich in den Ordner gehen wo meine Keys gespeichert sind, das ist da: 

```
C:\Projekte\GitHub\Arbeitsjournale\346\Keys
```

und dann muss ich im Terminal in diesem Verzeichniss den Befehl eingeben:
```
ssh -i "KN02_B_Key_1.pem" ubuntu@ec2-44-220-143-197.compute-1.amazonaws.com
```
und so komme ich in die Ubuntu Maschiene.

---

### Tag 12 - KN02

Ich habe zuerst etwas mit Herr Widmer angeschaut wegen IntelliJ, weshalb ich etwas später mit den Aufgaben begonnen habe. Als erstes musste ich schauen wo ich die Instance von letzten mal hatte. Als ich sie dan gefunden habe, konnte ich loslegen. Ich habe sie gestertet und mit den gleichen Befehl wie oben eingeben um die Maschine zu starten. Danach habe ich die Befehle eingetragen die man brauchte um das Ubuntu zu upgraden, packete installieren und files von GitLab zu importieren. Es hat alles sehr gut funktioniert bis auf ein Kommando. Der war vermutlich veraltet und hat deshalb nicht funktioniert. Herr Widmer konnte aber herausfinden wo der Fehler war und hat es mir gesagt. Danach hat es funktoniert. Als alles funktioniert hat, konnte ich endlich die Webseiten aufmachen. 

![Webseite mit URL](./ignore/images/Website_with_URL.png)

![Webseite Info](./ignore/images/Website_with_URL_info.png)

![Webseite Datenbank](./ignore/images/Website_with_URL_db.png)


### Tag 13 KN03

Dieses Skript wird verwendet, um eine Ubuntu-Instanz bei der Initialisierung zu konfigurieren. Es richtet einen Benutzer ein, aktiviert SSH-Zugriff mit einem öffentlichen Schlüssel und installiert grundlegende Pakete.

## **Skript-Inhalt**

```yaml
#cloud-config
users:
  - name: ubuntu
    sudo: ALL=(ALL) NOPASSWD:ALL
    groups: users, admin
    home: /home/ubuntu
    shell: /bin/bash
    ssh_authorized_keys:
      - ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQC0WGP1EZykEtv5YGC9nMiPFW3U3DmZNzKFO5nEu6uozEHh4jLZzPNHSrfFTuQ2GnRDSt+XbOtTLdcj26+iPNiFoFha42aCIzYjt6V8Z+SQ9pzF4jPPzxwXfDdkEWylgoNnZ+4MG1lNFqa8aO7F62tX0Yj5khjC0Bs7Mb2cHLx1XZaxJV6qSaulDuBbLYe8QUZXkMc7wmob3PM0kflfolR3LE7LResIHWa4j4FL6r5cQmFlDU2BDPpKMFMGUfRSFiUtaWBNXFOWHQBC2+uKmuMPYP4vJC9sBgqMvPN/X2KyemqdMvdKXnCfrzadHuSSJYEzD64Cve5Zl9yVvY4AqyBD aws-key       
ssh_pwauth: false
disable_root: false 
package_update: true
packages:
  - curl 
  - wget 

  ```


#### **Benutzerkonfiguration:**
- Erstellt den Benutzer `ubuntu` mit:
  - **Sudo-Rechten** ohne Passwortabfrage.
  - **Gruppen:** `users`, `admin`.
  - **Home-Verzeichnis:** `/home/ubuntu`.
  - **Standard-Shell:** `/bin/bash`.
- Fügt den öffentlichen SSH-Schlüssel hinzu, um sicheren Zugriff zu ermöglichen.
- Deaktiviert Passwort-Authentifizierung (SSH-Zugriff nur mit Schlüssel).
- Root-Login: Root-Zugriff bleibt aktiviert.

#### **Paketverwaltung:**
- **Aktualisiert die Paketliste.**
- Installiert die Pakete:
  - **`curl`:** Zum Abrufen von Dateien aus dem Internet.
  - **`wget`:** Zum Herunterladen von Dateien.

#### **Verwendung:**
Das Skript eignet sich für die Initialisierung von Cloud-Instanzen, wie z. B. auf:
- **AWS EC2**
- **Google Cloud**
- **Microsoft Azure**

Einfach das Skript bei der Erstellung der Instanz unter "Benutzerdefiniertes Skript" einfügen. Es automatisiert die Basis-Konfiguration für einen reibungslosen Start.

(Heute waren VA Präsentationen, deshalb nicht so weit gekommen.)


### Tag 14 KN03

Heute habe ich eine neue Instanz gemacht für KN03_B. Ich musste dort den 2ten Schlüssel eingeben als Key Pair. Danach habe ich eine cloud-config.yaml Datei erstellt, die sieht so aus wie da oben. Dort habe ich den ersten Schlüssel eingegeben. Mit diesem Skript habe ich den Schlüssel überschrieben.

Als ich mich dann versucht habe zu anmelden, dann ging es nicht, weil der Schlüssel halt überschrieben wurde.

![Key 2 Test](./ignore/images/Key_2_Test.png)

Und wenn man es mit dem 1 Schlüssel versucht, dann geht es, weil der erste Schlüssel in diesem cloud-config.yaml drin ist, und den zweiten Schlüssel überschrieben hat.

![Key 1 Test 1](./ignore/images/Key_1_Test_1.png)
![Key 1 Test 2](./ignore/images/Key_1_Test_2.png)

Hier ist die aktualisierte Version deines Journals mit den passenden Bildern aus der **KN03.pdf**-Datei:  

---

### **Tag 15 - KN03**  

Heute habe ich mich intensiv mit Cloud-init beschäftigt und mich in die Theorie eingelesen. Ich habe gelernt, wie man eine Cloud-init YAML-Datei erstellt und welche Befehle darin verwendet werden können. Danach habe ich meine bestehende Cloud-init-Datei analysiert und begonnen, jede Zeile zu dokumentieren, um zu verstehen, was sie bewirkt.  

Anschliessend habe ich meine SSH-Keys aus KN02 extrahiert und eine neue AWS-Instanz mit Ubuntu 22.04 erstellt. Beim Einrichten habe ich im GUI das zweite Key Pair ausgewählt und in der Cloud-init-Datei zusätzlich meinen ersten öffentlichen Schlüssel hinterlegt. Danach habe ich versucht, mich mit beiden Schlüsseln einzuloggen, aber die Verbindung funktionierte nicht sofort. Ich werde das noch einmal überprüfen müssen.  

Ich habe ausserdem herausgefunden, dass AWS automatisch erkennt, ob ein Bash-Skript oder eine YAML-Datei eingegeben wurde – abhängig von der ersten Zeile (`#cloud-config`). Falls diese Zeile fehlt, wird das Skript nicht richtig ausgeführt.  

Ich musste heute Herr Widmer oft fragen, weil ich nicht genau wusste, wie ich bestimmte Dinge umsetzen soll. Besonders bei den SSH-Keys und Cloud-init hatte ich viele Unsicherheiten, aber er konnte mir erklären, was ich falsch gemacht habe.  
 
![Key Pair Einstellungen](./ignore/images/key-pair-settings.png)  

Cloud init datei:
``` yaml
#cloud-config
users:
  - name: ubuntu
    sudo: ALL=(ALL) NOPASSWD:ALL
    groups: users, admin
    home: /home/ubuntu
    shell: /bin/bash
    ssh_authorized_keys:
      - ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDHedsKGuwfvJq5tofG5ZibsTLp8whE9wxTh4EhWZCBcSNbrbD/15KEMTTTziPlb8HMo74z2bX17/vEGi5v60Binkb7T8i6m40X7Fsjwz83yOmcEqRNZZtPhaIZhr2pTjS/HstGAnIcGrGddiHjgH0UMcCssHOTWp5w1xwq0VG4G0ttrd5oyWKDl9CZggBFnqehEIkSRyKorMLDTU2OLZqCrKHPxf7b0NodCcypQPGj2ZFd7LQ7uJtzz4a1prJ8clyupKLvLLTWokeQPbVK7weaetGpElhbQpFUUuqw4TV2jSGeD1gGFs/QjqgNJytEraCDdUnBch1cu2IWZG9J/6ex aws-key
ssh_pwauth: false
disable_root: false
package_update: true
packages:
  - curl
  - wget
```
---

### **Tag 16 - KN03**  

Heute habe ich weiter an der Konfiguration gearbeitet und versucht, den SSH-Login mit beiden Schlüsseln zu testen. Ich wollte sicherstellen, dass ich nur mit dem ersten Schlüssel aus der Cloud-init-Datei Zugriff bekomme, während der zweite Schlüssel aus dem GUI nicht funktionieren sollte.  

Ich habe ausserdem das Cloud-init-Log (/var/log/cloud-init-output.log) überprüft, um mögliche Fehler zu finden. Dabei habe ich gelernt, dass es wichtig ist, das Log nach jeder Änderung zu kontrollieren, da Fehler manchmal nicht sofort sichtbar sind.  

Dann habe ich mit der Vorbereitung für die Auftrennung von Web- und Datenbankserver begonnen. Ich habe die ersten Schritte geplant, um zwei Instanzen zu erstellen und die Cloud-init-Dateien entsprechend anzupassen. Bevor ich weitermache, muss ich jedoch sicherstellen, dass alle bisherigen Konfigurationen funktionieren.  

Auch heute musste ich Herr Widmer oft fragen, weil ich nicht genau wusste, wie ich einige der Befehle richtig ausführen soll. Besonders bei der Überprüfung des Logs und der Cloud-init-Datei war ich mir unsicher, aber mit seiner Hilfe konnte ich die Fehler besser nachvollziehen.  

Bilder:
![SSH Test mit erstem Schlüssel](./ignore/images/test_key_1.png)  
![SSH Test mit zweitem Schlüssel](./ignore/images/test_key_2.png)  
![Cloud-init Log](./ignore/images/cloud-init-log.png)  

---

### **Tag 17 - KN03**  

Heute habe ich weiter an der Auftrennung von Web- und Datenbankservern gearbeitet. Ich habe mich zuerst mit der Cloud-init-Konfiguration für den Datenbankserver beschäftigt und eine neue YAML-Datei (`cloud-init-db.yaml`) erstellt.

Nachdem die Instanz lief, habe ich mich per SSH mit dem Datenbankserver verbunden und getestet, ob ich auf MySQL zugreifen kann. Das hat funktioniert!  

Morgen werde ich mich dann um die Webserver-Instanz kümmern, die später auf diese Datenbank zugreifen soll. Ich bin gespannt, ob das alles ohne grössere Probleme klappt.  

Bilder:  
![MySQL Verbindung testen](./ignore/images/mysql-cli-test.png)  

**Cloud Init Database Datei:**
```yaml
#cloud-config
users:
  - name: ubuntu
    sudo: ALL=(ALL) NOPASSWD:ALL
    groups: users, admin
    home: /home/ubuntu
    shell: /bin/bash
    ssh_authorized_keys:
      - ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDHedsKGuwfvJq5tofG5ZibsTLp8whE9wxTh4EhWZCBcSNbrbD/15KEMTTTziPlb8HMo74z2bX17/vEGi5v60Binkb7T8i6m40X7Fsjwz83yOmcEqRNZZtPhaIZhr2pTjS/HstGAnIcGrGddiHjgH0UMcCssHOTWp5w1xwq0VG4G0ttrd5oyWKDl9CZggBFnqehEIkSRyKorMLDTU2OLZqCrKHPxf7b0NodCcypQPGj2ZFd7LQ7uJtzz4a1prJ8clyupKLvLLTWokeQPbVK7weaetGpElhbQpFUUuqw4TV2jSGeD1gGFs/QjqgNJytEraCDdUnBch1cu2IWZG9J/6ex
ssh_pwauth: false
disable_root: false 
package_update: true 
packages:
  - mariadb-server
runcmd:
  - sudo mysql -sfu root -e "GRANT ALL ON *.* TO 'admin'@'%' IDENTIFIED BY 'password' WITH GRANT OPTION;"
  - sudo sed -i 's/127.0.0.1/0.0.0.0/g' /etc/mysql/mariadb.conf.d/50-server.cnf
  - sudo systemctl restart mariadb.service
```
<br>

**Cloud Init Webserver Datei:**
```yaml
#cloud-config
users:
  - name: ubuntu
    sudo: ALL=(ALL) NOPASSWD:ALL
    groups: users, admin
    home: /home/ubuntu
    shell: /bin/bash
    ssh_authorized_keys:
      - ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDHedsKGuwfvJq5tofG5ZibsTLp8whE9wxTh4EhWZCBcSNbrbD/15KEMTTTziPlb8HMo74z2bX17/vEGi5v60Binkb7T8i6m40X7Fsjwz83yOmcEqRNZZtPhaIZhr2pTjS/HstGAnIcGrGddiHjgH0UMcCssHOTWp5w1xwq0VG4G0ttrd5oyWKDl9CZggBFnqehEIkSRyKorMLDTU2OLZqCrKHPxf7b0NodCcypQPGj2ZFd7LQ7uJtzz4a1prJ8clyupKLvLLTWokeQPbVK7weaetGpElhbQpFUUuqw4TV2jSGeD1gGFs/QjqgNJytEraCDdUnBch1cu2IWZG9J/6ex
ssh_pwauth: false
disable_root: false
package_update: true  
packages:
  - apache2 
  - curl 
  - wget 
  - php 
  - libapache2-mod-php 
  - php-mysqli
  - adminer
write_files:
  - content: |
      <?php phpinfo(); ?>
    path: /var/www/html/info.php
    permissions: '0644'
  - content: |
      <?php
        $servername = "172.31.17.230";
        $username = "admin";
        $password = "password";
        $dbname = "mysql";
        $conn = new mysqli($servername, $username, $password, $dbname);
        if ($conn->connect_error) {
          die("Connection failed: " . $conn->connect_error);
        }
        $sql = "select Host, User from mysql.user;";
        $result = $conn->query($sql);
        while($row = $result->fetch_assoc()){
          echo($row["Host"] . " / " . $row["User"] . "<br />");
        }
      ?>
    path: /var/www/html/db.php
    permissions: '0644'
runcmd:
  - sudo a2enconf adminer
  - sudo systemctl restart apache2
```
---

### **Tag 18 - KN03**  

Heute habe ich mich mit der Auftrennung von Web- und Datenbankservern beschäftigt. In KN02 lief beides auf einer einzigen Instanz, aber jetzt musste ich zwei separate Instanzen einrichten – eine für den Webserver und eine für die Datenbank.  

Ich habe zunächst mit dem Datenbank-Server angefangen. Dabei habe ich eine neue AWS-Instanz mit Ubuntu 22.04 erstellt und eine Cloud-init-Datei (cloud-init-db.yaml) geschrieben, um die Installation und Konfiguration zu automatisieren. Ich habe gelernt, dass man mit `write_files` in Cloud-init Dateien direkt auf die Instanz schreiben kann, anstatt sie manuell von Git zu klonen. Das hat mir einiges an Zeit gespart.  

Danach habe ich mit `runcmd` die nötigen Befehle ausgeführt, um MariaDB zu installieren und die Konfigurationsdatei so anzupassen, dass die Datenbank von aussen erreichbar ist. Dazu musste ich in `/etc/mysql/mariadb.conf.d/50-server.cnf` die IP von 127.0.0.1 auf 0.0.0.0 ändern.  

Als alles lief, habe ich getestet, ob ich mich mit dem MySQL-Client einloggen kann. Das hat funktioniert, aber ich muss morgen noch testen, ob ich von meinem lokalen Rechner aus per Telnet auf Port 3306 zugreifen kann.  

Morgen werde ich mich dann um den Webserver kümmern.  

Bilder:  
![DB-Server Instanz Details](./ignore/images/db-instance-details.png)
![DB-Server Instanz Details](./ignore/images/ws_instance.png)  
![Telnet Test für DB-Server](./ignore/images/telnet-db-test.png)  


---

### **Tag 19 - KN03**  

Heute habe ich den ganzen Tag damit verbracht, mein Arbeitsjournal zu vervollständigen. Da mein Laptop kaputtgegangen ist, hatte ich keinen Zugriff mehr auf meine gespeicherten Einträge und musste alles noch einmal aufschreiben und rekonstruieren.  

Ich habe alle fehlenden Journaleinträge von Tag 15 bis Tag 18 nachgetragen und sichergestellt, dass alle wichtigen Details enthalten sind. Besonders zeitaufwendig war es, die passenden Screenshots herauszusuchen und die richtigen Bilder an den jeweiligen Stellen einzufügen.  

Ich habe folgende Bilder in die vorherigen Tage eingefügt:  
✅ **Key Pair Einstellungen** (`key-pair-settings.png`)  
✅ **Cloud-init Datei** (`cloud-init-config.png`)  
✅ **SSH Test mit erstem Schlüssel** (`test_key_1.png`)  
✅ **SSH Test mit zweitem Schlüssel** (`test_key_2.png`)  
✅ **Cloud-init Log** (`cloud-init-log.png`)  
✅ **MySQL Verbindung testen** (`mysql-cli-test.png`)  
✅ **Cloud-init für DB-Server** (`cloud-init-db-config.png`)  
✅ **DB-Server Instanz Details** (`db-instance-details.png`)  
✅ **Telnet Test für DB-Server** (`telnet-db-test.png`)  
✅ **Webserver Instanz Details** (`web-instance-details.png`)  
✅ **Adminer Login** (`adminer-login.png`)  

Ausserdem habe ich überprüft, ob ich alle bisherigen **Aufgaben aus KN03** richtig dokumentiert habe, damit ich später keine Probleme bekomme.

Das war mein Journal über das Thema **Cloud**. 
