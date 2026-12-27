# Immobilienverwaltung – App

Progressive Web App für die Verwaltung eigener Mietobjekte. Läuft vollständig im Browser;
die Daten liegen auf dem Gerät und werden über das eigene Cloud-Konto abgeglichen.

## Dateien

| Datei | Zweck |
| --- | --- |
| `index.html` | die App (HTML, JavaScript) |
| `app.css` | Gestaltung und Schriften |
| `sw.js` | Service Worker (Offline-Betrieb, Cache) |
| `manifest.json`, `icon-192.png`, `icon-512.png` | Installation als App |
| `auth.html` | leere Rückkehrseite für die Anmeldung |

## Auslieferung

1. `APP_VERSION` in `index.html` und `CACHE` in `sw.js` immer gemeinsam erhöhen –
   sonst erreicht die neue Fassung die Geräte nicht.
2. Alle Dateien gemeinsam hochladen. Bei langsamer Verbindung kann einmal noch die
   vorige Fassung erscheinen; der zweite Start zählt.
3. Alle Geräte aktualisieren. Das feldweise Zusammenführen beim Abgleich (seit A576) schützt
   erst vollständig, wenn kein Gerät mehr mit einer älteren Fassung arbeitet.

## Abgleich

Eine offene App fragt beim Zurückkehren und alle drei Minuten die Kennung der Abgleichdatei ab und lädt sie nur, wenn ein
anderes Gerät etwas geändert hat (seit A594). Über Mobilfunk lädt sie große Dateien erst nach dem Antippen von „Neue Änderungen“.

Ändern zwei Geräte dieselben Sammlungen (Wohnungsdaten eines Hauses, Finanzposten, regelmäßige Punkte, Textvorlagen,
Gebäudedaten), gilt je Eintrag die spätere Änderung (seit A595). Vollen Schutz gibt es erst, wenn alle Geräte A595 oder neuer haben.

Entwürfe der Nebenkostenabrechnung merken sich seit A598, aus welchen Rechnungen ein Betrag stammt. Speichert ein Gerät mit
älterer Fassung denselben Entwurf, bleibt der Betrag erhalten, die Herkunft geht verloren.

## Datenschutz

Diese Dateien sind öffentlich abrufbar. In den Quelltext und in diese Datei gehören keine
personenbezogenen Daten von Mietern oder Dritten und keine Zugangsdaten. Schlüssel werden
nur auf dem Gerät eingegeben.
Vor jeder Auslieferung werden die Dateien automatisch auf Namen, Rufnummern und Mailadressen
von Mietern geprüft (seit A581).

Das Fehlerprotokoll (Einstellungen → Sync & Geräte, seit A586) bleibt auf dem Gerät. Mailadressen, IBAN, Nummern und
Schlüssel werden darin unkenntlich gemacht.

Die Dateien enthalten keine Entwicklungsnotizen (seit A582). Sie werden aus einer internen Arbeitsfassung erzeugt;
Änderungen nur dort vornehmen. Interne Vorgaben (Versicherungen, Betriebskosten, Datum des Eigentumsübergangs) liest die App aus einer eigenen
Datei ein, die nicht hierher gehört.

Die Beschreibung der Funktionen und die Prüfwerkzeuge liegen nicht in diesem Repository.
