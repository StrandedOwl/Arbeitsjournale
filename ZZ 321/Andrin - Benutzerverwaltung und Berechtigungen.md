# Benutzerverwaltung und Berechtigungen (IAM)

*Auftrag 01 – Aufbau verteilter Systeme · Recherchestand August 2026*

## Worum es geht

Sobald ein verteiltes System aus mehr als einer Anwendung besteht, will man Logins nicht pro Service neu bauen – sonst gibt es überall eigene Benutzertabellen, und ein Austritt wird nirgends sauber nachgezogen. Darum übernimmt eine zentrale Komponente (**Identity Provider**) zwei getrennte Aufgaben: **Authentifizierung** (*Wer bist du?*) und **Autorisierung** (*Was darfst du?*). Die Anwendungen sprechen dann nur noch Standardprotokolle: **OIDC/OAuth 2.x** (modern, Web/Mobile), **SAML 2.0** (Enterprise, XML), **LDAP/Kerberos** (klassische Firmen-IT), **SCIM** (automatisches An-/Abmelden von Benutzern).

## Vergleich der wichtigsten Lösungen

| Lösung | Modell / Lizenz | Stärken | Schwächen & Einschränkungen |
|---|---|---|---|
| **Keycloak** 26.7 | Open Source, Apache 2.0, CNCF | Grösster Funktionsumfang (OIDC, SAML, Kerberos, LDAP-Federation, MFA/Passkeys), riesige Community, gratis | Hoher Ressourcenbedarf (Java), steile Lernkurve, aufwendige Major-Upgrades, SCIM erst als Preview |
| **Zitadel** | Open Source, **AGPL-3.0** | Multi-Tenancy und lückenloser Audit-Trail (Event Sourcing) eingebaut, SCIM-Server, API-first, schlank (Go) | Kleineres Ökosystem, AGPL kann Compliance-Blocker sein, kein LDAP-Server |
| **authentik** | Open Source (MIT) + Enterprise | Proxy-, **LDAP-** und **RADIUS**-Provider → schützt auch Legacy-Tools, VPN, WLAN; frei baubare Login-Flows | Jüngeres Projekt, Flows schwer zu debuggen, Support kostenpflichtig, Skalierung weniger erprobt |
| **Ory** (Kratos/Hydra/Keto) | Open Source, Apache 2.0 | Sauberste Architektur, 4 einzeln skalierbare Services, minimaler Footprint, volle UX-Kontrolle | **Kein** Admin-UI und keine Login-Seiten – alles selbst bauen; **SAML nur in Enterprise** |
| **Microsoft Entra ID** | SaaS, ab 7 USD/User/Mt. (P1) | Nahtlos mit M365/Windows/Intune, Conditional Access ist das beste Policy-System am Markt, kein Betrieb | Vendor-Lock-in, Kosten skalieren pro Benutzer, Governance erst ab P2 (10 USD), **kein Self-Hosting** |
| **Auth0** (Okta) | SaaS, gratis bis 25'000 MAU | Beste Developer Experience, SDKs für alles, Prototyp in Stunden | Abrechnung pro MAU → teuer bei Erfolg; Free → Essentials fällt von 25'000 auf 500 MAU; kein Self-Hosting |

**Unterbau:** Die führende Identität liegt meist in einem Verzeichnisdienst, an den obige Lösungen per LDAP angebunden werden – **Active Directory** (Windows-Standard), **OpenLDAP** (schlank, aber ohne Kerberos und UI) oder **FreeIPA** (Open-Source-Pendant zu AD, Linux-zentriert).

**Feingranulare Rechte:** Reicht das RBAC des IdP nicht („darf nur eigene Dokumente sehen“), kommt eine eigene Schicht dazu: **OPA** (Policy-as-Code in Rego, CNCF graduated), **OpenFGA** / **SpiceDB** (beziehungsbasiert nach Google Zanzibar) oder **Casbin** (Bibliothek, 8 Sprachen).

## Erkenntnisse

1. **Authentifizierung und Autorisierung sind zwei Komponenten, nicht eine.** Fast alle Produkte sind starke Login-Lösungen mit schwachem RBAC-Anhang – wer feingranulare Rechte braucht, plant die zweite Schicht von Anfang an ein.
2. **Die Lizenz ist ein Architekturentscheid.** Keycloak (Apache 2.0) und Zitadel (AGPL-3.0) sind beide „Open Source“, aber AGPL kann in Firmen mit strikter Compliance den Einsatz verhindern.
3. **SaaS-Preismodelle skalieren gegen den eigenen Erfolg.** Entra ID rechnet pro Benutzer, Auth0 pro Monatsnutzer – bei 100 Mitarbeitenden irrelevant, bei 200'000 Endkunden der grösste Kostenblock. Self-Hosting bleibt weitgehend flach.
4. **Standards schützen vor Lock-in.** Wer konsequent nur OIDC spricht, kann den IdP tauschen; wer produktspezifische Erweiterungen nutzt, bindet sich.
5. **SCIM ist unterschätzt.** SSO löst das Anmelden – aber nicht das saubere Entfernen von Zugängen beim Austritt, und das ist das grössere Sicherheitsrisiko.

**Quellen:** keycloak.org, zitadel.com & github.com/zitadel/zitadel, docs.goauthentik.io, ory.com/open-source, microsoft.com/security (Entra Pricing), auth0.com/pricing, cncf.io (OPA, OpenFGA), github.com/authzed/spicedb, github.com/casbin/casbin
