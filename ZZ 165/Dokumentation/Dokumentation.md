# WeatherDatenmodellUmsetzen

Ich habe das Basisprojekt `WeatherMeasuresVorlage` in Visual Studio Code geöffnet und die Verbindung zur lokalen MongoDB mit dem Java-Treiber (`MongoClient`) hergestellt. Die Verbindung wurde über den Standard-Port 27017 ohne Authentifizierung aufgebaut.

Anschliessend habe ich in der Datenbank `weatherdb` eine Collection namens `weather` ausgewählt und dort ein erstes, einfaches Dokument gespeichert. Das Dokument enthielt nur ein einziges Key-Value-Paar mit dem Typ der Messung:

```java
MongoClient mongoClient = MongoClients.create("mongodb://localhost:27017");
MongoDatabase database = mongoClient.getDatabase("weatherdb");
MongoCollection<Document> collection = database.getCollection("weather");

Document doc = new Document();
doc.append("type", "Wettermessung");
collection.insertOne(doc);
```

Nach dem Ausführen des Programms habe ich in MongoExpress ([http://localhost:8082](http://localhost:8082)) geprüft, ob das Dokument erfolgreich gespeichert wurde. Es war in der Collection sichtbar.

Der Ablauf funktionierte gut, nachdem ich die Verbindung angepasst hatte. Zuerst hatte ich einen Fehler wegen falscher Zugangsdaten (`root:root`). Nach dem Entfernen des Logins hat die Verbindung funktioniert. Die erste Speicherung war danach einfach umzusetzen.

---

### Erweiterung um `timestamp` (für deine Dokumentation)

Nach dem ersten einfachen Document habe ich das Modell um ein `timestamp`-Feld erweitert. Dieses speichert den aktuellen Zeitpunkt der Wettermessung im BSON-Datumsformat. Dazu habe ich das Java-Objekt `Date` verwendet und es mit `BsonDateTime` in das passende MongoDB-Format überführt.

Der Code dazu sieht so aus:

```java
Document doc2 = new Document();
doc2.append("type", "Wettermessung");
doc2.append("timestamp", new BsonDateTime(new Date().getTime()));
collection.insertOne(doc2);
```

Das neue Dokument wurde erfolgreich in die Collection gespeichert und enthält jetzt neben dem Typ auch einen Zeitstempel wie z. B.:

```json
"timestamp": ISODate("2025-06-19T12:00:00.000Z")
```

Beim ersten Versuch hatte ich vergessen, `java.util.Date` zu importieren, was einen Kompilierungsfehler verursachte. Nach dem Import funktionierte alles einwandfrei.

---

### Erweiterung um `station` (embedded document)

Als Nächstes habe ich das Datenmodell um die Wetterstation erweitert. Die Station wird als eingebettetes Objekt im MongoDB-Dokument gespeichert. Ich habe dafür ein neues `Document` für die Station erstellt und die Felder `city` und `plz` befüllt. Dieses `station`-Objekt wurde dann dem Hauptdokument hinzugefügt.

Der Java-Code dazu lautet:

```java
Document station = new Document();
station.append("city", "Winterthur");
station.append("plz", "8400");

Document doc3 = new Document();
doc3.append("type", "Wettermessung");
doc3.append("timestamp", new BsonDateTime(new Date().getTime()));
doc3.append("station", station);

collection.insertOne(doc3);
```

In MongoExpress ist ersichtlich, dass `station` korrekt als eingebettetes Dokument gespeichert wurde. Die Darstellung im JSON zeigt sauber die Unterstruktur mit `city` und `plz`. Auch dieser Schritt verlief problemlos.

---

### Erweiterung um `measures` (Array von Messungen)

Als Nächstes habe ich das Datenmodell um das Feld `measures` erweitert. Dieses enthält mehrere Messwerte wie Temperatur und Windgeschwindigkeit. In MongoDB werden diese als **Array von eingebetteten Dokumenten** gespeichert. Ich habe dafür in Java zwei einzelne `Document`-Objekte erstellt und diese als Liste in das Hauptdokument eingefügt.

Der Java-Code dazu sieht wie folgt aus:

```java
Document station2 = new Document();
station2.append("city", "Winterthur");
station2.append("plz", "8400");

Document m1 = new Document("kind", "temperature").append("value", 20.1);
Document m2 = new Document("kind", "windspeed").append("value", 2.3);
List<Document> measures = List.of(m1, m2);

Document doc4 = new Document();
doc4.append("type", "Wettermessung");
doc4.append("timestamp", new BsonDateTime(new Date().getTime()));
doc4.append("station", station2);
doc4.append("measures", measures);

collection.insertOne(doc4);
```

Nach dem Ausführen des Programms konnte ich in MongoExpress das neue Dokument sehen. Es enthält ein Array `measures` mit zwei Objekten. Jedes davon besitzt die Felder `kind` und `value`, was eine flexible Speicherung von verschiedenen Messarten ermöglicht. Die Umsetzung war nachvollziehbar und funktionierte direkt beim ersten Versuch.

---

### Weitere Messung aus anderer Station (Zürich)

Zum Abschluss habe ich eine weitere Wettermessung in die MongoDB eingefügt – diesmal von einer anderen Station. Dafür habe ich ein neues `Document` für die Station Zürich erstellt sowie zwei neue Messwerte definiert. Das neue Dokument wurde analog zur vorherigen Struktur aufgebaut und eingefügt.

Der Java-Code dafür war:

```java
Document station3 = new Document();
station3.append("city", "Zürich");
station3.append("plz", "8000");

Document m3 = new Document("kind", "temperature").append("value", 18.4);
Document m4 = new Document("kind", "windspeed").append("value", 1.7);
List<Document> measures2 = List.of(m3, m4);

Document doc5 = new Document();
doc5.append("type", "Wettermessung");
doc5.append("timestamp", new BsonDateTime(new Date().getTime()));
doc5.append("station", station3);
doc5.append("measures", measures2);

collection.insertOne(doc5);
```

Das neue Dokument wurde erfolgreich gespeichert und war in MongoExpress ersichtlich. Es zeigt die gleiche Struktur wie das vorherige, jedoch mit einer neuen Stadt und angepassten Messwerten. Damit wurde das Datenmodell vollständig umgesetzt.

# WeatherDatenmodellPOJO

Ich habe das Projekt `WeatherMeasuresPOJOVorlage` in Visual Studio Code geöffnet und die MongoDB-Anbindung mit dem Java-Treiber (`MongoClient`) eingerichtet. Die Verbindung erfolgte über den Standard-Port `27017` zu einem lokalen MongoDB-Container, der über Docker ausgeführt wurde.

#### Startschwierigkeiten

Beim ersten Ausführen des Befehls `mvn exec:java -Dexec.mainClass="ch.bsfh.jw.weather.App"` kam es zu einem Fehler, da ich die Kommandozeile nicht korrekt eingegeben hatte (`"." statt "="). Nach Korrektur und erfolgreichem `mvn compile\` konnte das Programm gestartet werden.

### Docker Setup

Um MongoDB lokal auszuführen, habe ich ein `docker-compose.yml`-File erstellt und verwendet. Damit wurden sowohl die MongoDB-Datenbank als auch eine grafische Benutzeroberfläche über Mongo Express gestartet. Die Konfiguration sieht wie folgt aus:

```yaml
version: '3.8'
services:
  mongo:
    image: mongo
    container_name: mongodb
    restart: always
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_ROOT_USERNAME: root
      MONGO_INITDB_ROOT_PASSWORD: root

  mongo-express:
    image: mongo-express
    container_name: mongo-express
    restart: always
    ports:
      - "8081:8081"
    environment:
      ME_CONFIG_MONGODB_ADMINUSERNAME: root
      ME_CONFIG_MONGODB_ADMINPASSWORD: root
      ME_CONFIG_MONGODB_SERVER: mongo
```

Das Kommando zum Starten der Container lautete:

```bash
docker compose up -d
```

Nach dem Start waren folgende Dienste erreichbar:

* **MongoDB** unter `localhost:27017`
* **Mongo Express** unter `http://localhost:8081`

Diese Umgebung wurde für das Testen und Speichern der POJO-basierten Wettermessungen verwendet. Sie diente als Grundlage für alle MongoDB-Operationen im Projekt.

#### Verbindung zur MongoDB prüfen

Die Verbindung wurde erfolgreich aufgebaut und es wurden alle verfügbaren Datenbanken aufgelistet. Die Datenbank `weatherdb` war jedoch noch leer. Das Logging zeigte, dass der MongoDB-Client korrekt initialisiert wurde:

```shell
Cluster created with settings {hosts=[localhost:27017], ...}
```

#### Speicherung mit POJOs

Statt direkt mit `org.bson.Document` zu arbeiten, wurde das Datenmodell nun mit **Plain Old Java Objects (POJO)** umgesetzt. Dazu wurden folgende Java-Klassen erstellt:

* `WeatherMeasure`
* `Station`
* `Measure`

Diese Klassen enthalten Getter, Setter und passende Felder für den Datenaustausch mit MongoDB. Ein Beispiel der Struktur:

```java
public class WeatherMeasure {
    private String type;
    private Date timestamp;
    private Station station;
    private List<Measure> measures;
}
```

Die Objekte wurden erstellt und über `MongoCollection<WeatherMeasure>` gespeichert.

#### Probleme bei der Speicherung

Beim ersten Versuch wurde kein Dokument in MongoDB gespeichert, weil der passende CodecRegistry-Eintrag für die POJO-Konvertierung fehlte. Ich habe daraufhin den `PojoCodecProvider` mit `CodecRegistries.fromProviders(...)` korrekt eingebunden:

```java
CodecRegistry pojoCodecRegistry = fromRegistries(
    MongoClientSettings.getDefaultCodecRegistry(),
    fromProviders(PojoCodecProvider.builder().automatic(true).build())
);
```

Nach dieser Anpassung funktionierte das Mapping zwischen Java-Klasse und MongoDB-Dokument fehlerfrei.

#### Kontrollblick in MongoExpress

Die gespeicherten Objekte konnten in MongoExpress unter `localhost:8081` problemlos angezeigt werden. Die Datenstruktur entsprach exakt dem erwarteten Aufbau mit eingebetteter Station, Timestamp und einem Array von Messungen.

#### Beispiel-Dokument

```json
{
  "type": "Wettermessung",
  "timestamp": ISODate("2025-06-23T20:00:00Z"),
  "station": {
    "city": "Winterthur",
    "plz": "8400"
  },
  "measures": [
    {"kind": "temperature", "value": 21.2},
    {"kind": "windspeed", "value": 3.5}
  ]
}
```

#### Fazit

Die Umsetzung mit POJOs war deutlich strukturierter und sauberer als mit Dokumenten. Es gab einige technische Stolpersteine beim Registrieren der Codecs, aber danach war das Speichern und Auslesen der Daten zuverlässig möglich.
