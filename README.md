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

Seit A607 stehen Vorauszahlung, Einzug und Auszug nur noch im Entwurf, wenn sie in der Maske geändert wurden; sonst gelten die
Mieterdaten. Hauskosten des Vorjahres sind im neuen Jahr als Vorschlag eingetragen und bis zur Bestätigung markiert.

Vorauszahlungen gelten monatsgenau (seit A609): Bei einer Änderung bleibt der frühere Betrag als Zeile ab Einzug im Verlauf. Ältere
Fassungen rechnen mit diesem Verlauf ebenfalls richtig, legen ihn aber nicht an. Änderungen deshalb nur auf Geräten ab A609 eintragen.

Kaltmiete und Stellplatzmiete gelten seit A611 ebenfalls monatsgenau. Der Stellplatz führt dafür das Feld `belegung` (Mieter, erster
und letzter Monat, Beträge). Ältere Fassungen lassen es unverändert; ändern sie Mieter oder Betrag, gleicht A611 den Verlauf an.
Frühere Beträge fehlen dann mit dem genauen Monat. Miete und Stellplätze deshalb nur auf Geräten ab A611 ändern.

Die Kautionsabrechnung rechnet seit A612 mit der tatsächlich erhaltenen Kaution und schlägt die Zinsen vor. Bei einer Bürgschaft
erstellt sie keine Auszahlung.

Die Liste für die Sammellastschrift gilt seit A613 für einen wählbaren Einzugsmonat. Vorgemerkte Beträge, Ein- und Auszüge sind darin
berücksichtigt; die neue letzte Spalte „Hinweis“ nennt, was vor dem Einzug zu prüfen ist.

Die Mietbescheinigung nimmt seit A614 Stellplatz, letzte Änderung der Miete und bekannte Rückstände aus der App. Bei Mieterhöhungen
prüft die App seit A615 den frühesten Termin nach dem Zugang des Schreibens; der tatsächliche Zugang wird in der Mieterakte eingetragen.

Eine neue Stellplatzmiete gilt seit A616 nur mit vertraglicher Grundlage oder Zustimmung des Mieters (`naechsteMiete.grundlage`, `mieteOffen`).
Vormerkungen aus älteren Fassungen warten am Stellplatz auf eine Bestätigung.

Die Größe der Abgleichdatei zeigt die App unter Einstellungen → Sync & Geräte → Datenspeicher je Bereich und Dokumentart (seit A604).
Neue Schreiben und Abrechnungen legt sie kleiner ab: Unterschriften der Verwaltung in Druckgröße, gleiche Bilder in der
Gesamtaufstellung nur einmal. Vorhandene lassen sich dort auf Knopfdruck verkleinern. Ältere Fassungen lesen die kleinen Dokumente
unverändert weiter.

## Sicherung einlesen

„Zusammenführen“ lässt gelöschte Einträge gelöscht (seit A608). „Wiederherstellen“ und „Vollständig ersetzen“ holen sie zurück;
der Dialog nennt vorher Anzahl und Bereiche.

## Datenschutz

Diese Dateien sind öffentlich abrufbar. In den Quelltext und in diese Datei gehören keine
personenbezogenen Daten von Mietern oder Dritten und keine Zugangsdaten. Schlüssel werden
nur auf dem Gerät eingegeben.
Vor jeder Auslieferung werden die Dateien automatisch auf Namen, Rufnummern und Mailadressen
von Mietern geprüft (seit A581).

Das Fehlerprotokoll (Einstellungen → Sync & Geräte, seit A586) bleibt auf dem Gerät. Mailadressen, IBAN, Nummern und
Schlüssel werden darin unkenntlich gemacht.

Heizkostenabrechnungen des Messdienstes (PDF, seit A603) liest die App auf dem Gerät, übertragen wird nichts. Den PDF-Leser
lädt sie bei Bedarf von `cdn.jsdelivr.net` und prüft ihn gegen eine hinterlegte Prüfsumme.

Die Dateien enthalten keine Entwicklungsnotizen (seit A582). Sie werden aus einer internen Arbeitsfassung erzeugt;
Änderungen nur dort vornehmen. Interne Vorgaben (Versicherungen, Betriebskosten, Datum des Eigentumsübergangs) liest die App aus einer eigenen
Datei ein, die nicht hierher gehört.

Die Beschreibung der Funktionen und die Prüfwerkzeuge liegen nicht in diesem Repository.
