# Service-Management

*Auftrag 01 – Aufbau verteilter Systeme · Recherchestand August 2026*

## Worum es geht

In einem verteilten System kennen sich die Dienste nicht mehr über fest eingetragene IP-Adressen: Container starten und verschwinden, Adressen ändern sich ständig. Service-Management ist die Komponente, die diese Frage löst – **wie finden, registrieren, überwachen Services einander und wie kommunizieren sie sicher?** (Abgrenzung: *Starten und Verteilen* der Container ist Orchestrierung, also eine eigene Kategorie.)

Die Kategorie hat zwei Ebenen:

- **Service Discovery / Registry:** Ein zentrales Verzeichnis, in das sich jede Instanz beim Start einträgt und das per DNS oder HTTP-API abgefragt wird. Dazu **Health Checks**, damit tote Instanzen automatisch aus dem Verzeichnis fallen, und oft ein **Key-Value-Store** für dynamische Konfiguration.
- **Service Mesh:** Eine Infrastrukturschicht, die Querschnittsthemen aus dem Anwendungscode herausnimmt – **mTLS**-Verschlüsselung, Retries, Timeouts, Circuit Breaking, Canary-Routing, Metriken und Traces – umgesetzt über Proxies (Sidecar pro Pod oder Agent pro Node) statt über Bibliotheken in jeder Sprache.

## Vergleich der wichtigsten Lösungen

| Lösung | Typ / Lizenz | Stärken | Schwächen & Einschränkungen |
|---|---|---|---|
| **Consul** (HashiCorp/IBM) | Discovery + KV + Mesh, **BUSL-1.1** | Einziges Produkt, das alles abdeckt; DNS- **und** HTTP-Interface; Health Checks; nativ Multi-Datacenter; funktioniert auch für VMs und Bare Metal, nicht nur Kubernetes | Keine echte Open-Source-Lizenz mehr (BUSL seit 2023) → Compliance-Risiko; hoher Betriebsaufwand (Server-/Agent-Cluster); Mesh-Funktionen schwächer als Istio |
| **etcd** | Verteilter KV-Store, Apache 2.0, CNCF **graduated** | Sehr robuste Konsistenz (Raft), extrem verbreitet, weil Kubernetes selbst darauf läuft; einfache API; kleiner Footprint | Nur KV-Store – **kein** Discovery-Interface, keine Health Checks, kein DNS; sehr empfindlich gegenüber Latenz/Disk-I/O; für grosse Datenmengen ungeeignet |
| **Apache ZooKeeper** | Koordinationsdienst, Apache 2.0 | Über 15 Jahre in Produktion erprobt (Kafka, Hadoop, HBase); starke Primitive für Locks und Leader-Election | Java/JVM, ressourcenhungrig; sperrige API, Discovery muss selbst darauf gebaut werden; wirkt aus der Vor-Container-Zeit – Kafka löst sich mit KRaft davon |
| **Istio** | Service Mesh, Apache 2.0, CNCF **graduated** (2023) | Grösster Funktionsumfang: mTLS, feingranulares Traffic-Routing, Fault Injection, Metriken/Traces; **Ambient Mode** (GA seit v1.24) ersetzt Sidecars durch Node-Proxies und senkt Ressourcenverbrauch deutlich | Komplexität ist berüchtigt, viele CRDs und Konzepte; nur Kubernetes; Fehlersuche im Envoy-Proxy anspruchsvoll |
| **Linkerd** | Service Mesh, Apache 2.0, CNCF **graduated** | Bewusst minimal, in Tagen statt Wochen produktiv; sehr geringer Ressourcenverbrauch; eigener Rust-Proxy statt Envoy | Seit Februar 2024 liefert das OSS-Projekt **keine Stable-Releases** mehr – nur Weekly-Edge oder kommerzielle Distribution (Buoyant); weniger Routing-Features als Istio |
| **Cilium** | eBPF-Netzwerk + Mesh, Apache 2.0, CNCF **graduated** (2023) | Läuft im Kernel (eBPF) → **ohne Sidecars**, dadurch beste Performance und tiefste Latenz; CNI, Mesh und Observability (Hubble) aus einer Hand | Setzt neueren Linux-Kernel voraus; eBPF-Debugging braucht Spezialwissen; L7-Features weniger reif als bei Istio |

**Kubernetes-nativ:** Für einfache Fälle braucht es gar kein Zusatzprodukt – ein `Service`-Objekt plus **CoreDNS** liefert Discovery, Basis-Loadbalancing und Health Checks über Liveness-/Readiness-Probes bereits mit. Ein Mesh lohnt sich erst, wenn mTLS, Canary-Deployments oder Traces gebraucht werden.

**Legacy:** **Netflix Eureka** war im Java-/Spring-Cloud-Umfeld lange Standard, gilt heute aber als überholt – Eureka 2.0 wurde eingestellt, neue Projekte gehen den Kubernetes- oder Consul-Weg.

## Erkenntnisse

1. **Lizenzen sind bei dieser Kategorie das grösste Risiko.** Consul steht unter BUSL-1.1 und ist damit keine Open-Source-Lösung mehr; Linkerd hat seine Stable-Releases hinter die kommerzielle Distribution gestellt. Beides waren früher Standardempfehlungen – ein Blick ins LICENSE gehört heute zwingend in jede Evaluation.
2. **Der Sidecar verschwindet.** Istio Ambient und Cilium gehen beide weg von „ein Proxy pro Pod“ hin zu einem Agent pro Node bzw. eBPF im Kernel. Der Grund ist schlicht Overhead: ein Sidecar pro Pod kostet bei tausenden Pods erheblich CPU und RAM.
3. **Discovery-Store ≠ Discovery-Lösung.** etcd und ZooKeeper sind Bausteine (Konsens, KV), Consul ist ein fertiges Produkt. Wer etcd wählt, baut Registrierung und Health Checks selbst.
4. **Nicht jedes System braucht ein Mesh.** Bei wenigen Services ist der Betriebsaufwand höher als der Nutzen; Kubernetes-Bordmittel reichen dann. Ein Mesh rechtfertigt sich über mTLS-Pflicht, Traffic-Shifting oder Nachvollziehbarkeit.
5. **Die Kategorie ist Kubernetes-lastig.** Wer VMs oder Bare Metal betreibt, hat praktisch nur Consul – die Meshes setzen alle Kubernetes voraus.

**Quellen:** github.com/hashicorp/consul, etcd.io & cncf.io/projects/etcd, zookeeper.apache.org, istio.io (Ambient GA v1.24) & cncf.io/projects/istio, linkerd.io/releases & github.com/linkerd/linkerd2, cilium.io & cncf.io/projects/cilium, github.com/Netflix/eureka
