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
3. Ist die App auf einem Gerät zweimal offen und ändert sich die Datenbankversion (`DB_VER`), bittet das alte Fenster seit A642 um
   Neuladen. Fassungen davor blockieren den Start der neuen; die App sagt dann, dass das andere Fenster zu schließen ist.
4. Alle Geräte aktualisieren. Das feldweise Zusammenführen beim Abgleich (seit A576) schützt
   erst vollständig, wenn kein Gerät mehr mit einer älteren Fassung arbeitet.

## Rechnungen und Konten (seit A639)

- Offene Rechnungen werden mit Kontoauszügen, den Kontenlisten (Excel) und den Bankexporten (CSV im Unterordner `Bankdaten`) abgeglichen.
  Voraussetzung ist der OneDrive-Ordner unter Einstellungen → Fibu. Listen und Exporte werden nur gelesen, auf Geräten der Verwaltung
  alle sechs Stunden geprüft und nur bei einer Änderung geladen (nicht im Datensparmodus). Wird das Lesen
  unterbrochen (App geschlossen, Netz weg), folgt der nächste Versuch nach 10, 20, 40 … Minuten (seit A641).
- Als bezahlt gilt: Betrag und Rechnungsnummer, oder Betrag und Lieferant (5 Tage vor bis 120 Tage nach dem Rechnungsdatum), oder bis zu 4 % Skonto
  mit Nummer und Lieferant. Von Hand auf „offen“ gestellte Rechnungen bleiben offen.
- Steht in der Notiz einer offenen Rechnung eine gültige IBAN, zeigt die Rechnung die Überweisungsdaten zum Kopieren und als QR-Code.
- Belege aus übernommenen E-Mails liegen als Datei in `NadigPfau/Buchhaltung/Rechnungen/<Jahr>`; ohne Anmeldung bei OneDrive bleiben sie in der App.

## Auskunft über den Connector (seit A645)

- Der Auszug für den Connector (Einstellungen → Connector) enthält zusätzlich Fristen (Mietrecht, NK-Abrechnung), alle Rechnungen mit
  Positionen, offene Vorschläge des Hausmeisters und, nur „mit Beträgen“, die Personenzahl je Wohnung mit den letzten Wechseln.
- Neue Einstellung „Offene Mieten für Claude“ (Standard: aus): Rückstand je Wohnung ohne Namen.
- Werte aus Vorschlägen werden nur übertragen, wenn „Mieterdaten für Claude“ an ist. Übernommen wird ein Vorschlag nur, wenn sich seit
  der Anzeige nichts geändert hat.
- Voraussetzung ist das Backend B45. Mit einem älteren Backend läuft die App wie bisher, die neuen Angaben bleiben ohne Wirkung.

## Neue Miete und Grundriss (seit A643/A644)

- In den Wohnungsinfos rechnen sich Kaltmiete und € je m² gegenseitig aus. Vorgeschlagen werden die bisherige Miete, der Mietspiegel
  und die Obergrenze der Mietpreisbremse (§ 556d BGB, nur in Gemeinden der Mieterschutzverordnung NRW), auf volle Euro abgerundet.
  Der Mietspiegelwert steht in den Gebäudedaten des Hauses. Gespeichert wird nur die Monatsmiete.
- Grundrisse als PDF zeigt die App als Bild (bis sechs Seiten). Antippen öffnet sie groß; zwei Finger, Mausrad oder Doppeltipp zoomen.
  Für die Vorschau lädt die App den PDF-Leser; ohne Netz bleibt der Weg über das Herunterladen.

## Abgleich

Eine offene App fragt beim Zurückkehren und alle drei Minuten die Kennung der Abgleichdatei ab und lädt sie nur, wenn ein
anderes Gerät etwas geändert hat (seit A594). Über Mobilfunk lädt sie große Dateien erst nach dem Antippen von „Neue Änderungen“.

Änderungen, die noch nicht hochgeladen sind, merkt sich das Gerät (seit A642). Scheitert das Hochladen, bleibt der Punkt an der
Wolke rot, auch wenn das Laden danach klappt. Die App versucht es nach 1, 5, 15 und dann alle 30 Minuten erneut (große Datei über
Mobilfunk: 15, dann 60), außerdem bei Rückkehr in die App und sobald wieder Netz da ist. Nach zehn Minuten steht es bei der
Verwaltung oben auf der Startseite.

Ändern zwei Geräte dieselben Sammlungen (Wohnungsdaten eines Hauses, Finanzposten, regelmäßige Punkte, Textvorlagen,
Gebäudedaten), gilt je Eintrag die spätere Änderung (seit A595). Vollen Schutz gibt es erst, wenn alle Geräte A595 oder neuer haben.

Beim Erfassen einer Rechnung steht der Beleg seit A623 oben, weil er die Felder darunter füllt. Eine schon erfasste Rechnung
(gleiche Nummer beim gleichen Lieferanten) meldet die Maske und fragt beim Speichern nach; Import, Mail und Papierbelege prüfen das
schon länger.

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

Die Nebenkostenmasken zeigen seit A617 je Mieter nur das Heizkostenfeld; Einzug, Auszug, Vorauszahlung, Sonstiges und Bemerkung
klappen auf. Abweichende Werte nennt die Zeile auch zugeklappt.

Die Startseite der Verwaltung ist seit A621 aufgeräumt: Beim Start ist jede Karte zugeklappt, alles Übrige steht unter
„Weitere Bereiche“, weitere Schnellknöpfe unter „Mehr“. Unter „Startseite anpassen“ schaltet der Haken „Aufgeräumt“ zur früheren
Ansicht zurück (`kompakt` in `settings/dash_konfig_<Benutzer>`, gilt auf allen Geräten). Der Aufbau für Hausmeister bleibt gleich.

Seit A624 zeigt die App Meldungen zu fälligen Aufgaben, Terminen und neuen Mängeln über den Service Worker; Android lässt es anders nicht zu.
Sie erscheinen nur, solange die App offen ist oder im Hintergrund läuft. Die rote Zahl in der Leiste zählt bei der Verwaltung nur
Überfälliges, heute Fälliges und die Tagesliste.

Listen und Seiten der Verwaltung sind seit A625–A627 gruppiert: To Dos nach Frist, Mängel nach Schwere, die Mieterseite mit Kontakt oben und
Bereichen zum Aufklappen, die Hausseite mit den Mietern zuerst, Finanzen mit drei zugeklappten Bereichen (die wichtigste Zahl steht in der
Zeile), Rechnungen nach Überfällig, Offen und Bezahlt. Was aufgeklappt ist, merkt sich die App bis zum Schließen (`_aufGrStand`).
Für Hausmeister ist der Aufbau unverändert.

Selbstauskünfte, Vormerkungen der Website und übernommene Interessenten stehen seit A628 im Posteingang unter „Bewerber“, je Person
eine Zeile. Angehakte Bewerber vergleicht die App nebeneinander mit allen Angaben der Selbstauskunft, auch über mehrere Wohnungen; die
Mietbelastung rechnet sie mit der Miete der jeweiligen Wohnung. Angaben zur Person (Staatsangehörigkeit, Familienstand, Geburtsdaten)
erscheinen erst auf Knopfdruck und nie im Ausdruck. Auswahl und Vergleich werden nicht gespeichert.

Angehakte Bewerber lassen sich seit A640 gemeinsam zur Besichtigung einladen, ebenso der Absender einer E-Mail. Jeder bekommt eine eigene
Nachricht. Name und Nummer des jetzigen Mieters stehen nur im Text, wenn dessen Zustimmung vermerkt ist; sonst nennt der Text den Hausmeister
oder bittet um Terminvorschläge. Eine Bewertung oder Auswahl durch die App findet nicht statt.

Im Posteingang schaltet „Nur ungelesene“ seit A638 E-Mails (über alle Ordner) und Bewerber auf Ungelesenes um. Gelesenes bleibt stehen, bis die
Liste neu geladen oder der Reiter gewechselt wird; ein Ordner zeigt wieder alles.

Eine Selbstauskunft kann mehrere Personen enthalten (`personen`; ältere: `person1`, `person2`). Seit A629 zeigt und rechnet die App alle:
Netto Haushalt ist die Summe aller Personen. Nennt die Auskunft weniger Personen als Erwachsene, markiert der Vergleich das.

Wer einen Bewerber löscht, löscht seit A630 auch dessen Selbstauskunft, auf den Geräten und am Server; ohne Netz wird das Löschen am Server
nachgeholt (`sa_serverweg_…`). Wurde er Mieter, bleibt sie bei der Mieterakte und geht erst mit ihr. „Archiv und Löschfristen“ nennt
zusätzlich Bewerbungen ohne Entscheidung und Selbstauskünfte ohne Bewerber. Gelöscht wird weiterhin nichts von selbst.

Fehlt bei einer Person die Anrede, nimmt die App seit A631 den Vornamen zu Hilfe und schreibt sonst neutral („Guten Tag Vorname Nachname“ oder
„Sehr geehrte Damen und Herren“) statt „Herr“. Ein Knopf ohne angeschlossene Funktion meldet sich und steht im Fehlerprotokoll.

Entfernte Angaben (verworfene Mieterhöhung, wiederhergestelltes Protokoll, reaktivierter Mieter) bleiben seit A632 nach dem Abgleich entfernt
(Vermerk `_geleert`). Das wirkt auch, wenn das zweite Gerät noch eine ältere Fassung hat.

Dasselbe gilt seit A634 für jedes geleerte Feld (Notiz, Frist, Rufnummer, Mieter eines freigegebenen Stellplatzes), außer bei Einstellungen.
Stellplätze, deren Freigabe der Abgleich halb zurückgenommen hatte, bereinigt die App beim Öffnen.

Schreiben zwei Geräte gleichzeitig Kommentare oder Fotos an denselben Mangel, dasselbe To Do oder dieselbe Reparatur, bleiben seit A633 beide
erhalten, ebenso die Verläufe von Stellplatz und Wartung (`LISTEN_FELDER`, Vermerke `_lz` und `_lw`). Das gilt erst, wenn beide Geräte A633 oder
neuer haben. Nicht zusammengeführt werden Personenliste und Mietverlauf eines Mieters, Rechnungspositionen und Lagerbestand: Dort gilt die
spätere Änderung, und die Startseite meldet die Überschneidung.

Wartung, Lager, Zähler und Stellplätze gleicht die App seit A635 je Feld ab (`FELD_STORES`). Vergabe, Freigabe und Miete eines Stellplatzes
gelten dabei immer zusammen, ebenso Bestand und Entnahmeliste. Voller Schutz erst, wenn alle Geräte A635 oder neuer haben.

Versorgerverträge für Strom, Gas, Wärme und Internet ohne Laufzeit oder Kündigungsfrist meldet seit A618 die Startseite, ebenso beendete
Verträge ohne Folgevertrag, auslaufende Preisgarantien und angekündigte Preiserhöhungen. Ausgeblendete Hinweise (`hinweisAus`) kommen
nach einem Jahr wieder.

Beim Eintragen einer Mieterkündigung beachtet die App seit A619 einen Kündigungsverzicht aus dem zuletzt in der App erzeugten
Mietvertrag. Verträge, die nicht in der App erzeugt wurden, kennt sie nicht und weist darauf hin.

Die Größe der Abgleichdatei zeigt die App unter Einstellungen → Sync & Geräte → Datenspeicher je Bereich und Dokumentart (seit A604).
Neue Schreiben und Abrechnungen legt sie kleiner ab: Unterschriften der Verwaltung in Druckgröße, gleiche Bilder in der
Gesamtaufstellung nur einmal. Vorhandene lassen sich dort auf Knopfdruck verkleinern. Ältere Fassungen lesen die kleinen Dokumente
unverändert weiter.

## Sicherung einlesen

„Zusammenführen“ lässt gelöschte Einträge gelöscht (seit A608). „Wiederherstellen“ und „Vollständig ersetzen“ holen sie zurück;
der Dialog nennt vorher Anzahl und Bereiche.

## Datenschutz

Die Datei für Hausmeister enthält seit A636 nur noch To Dos, die sie angelegt haben, die ihnen zugewiesen sind oder die regelmäßig anfallen,
keine Bankverbindung und SEPA-Angaben der Häuser und keine Kontakte zu Bank, Versicherung und Behörde. Termine
ohne Haus sieht und erhält er seit A637 nur, wenn er sie angelegt hat oder sie ihm zugewiesen sind. Auf ihrem Gerät wird der Altbestand
beim nächsten Abgleich entfernt, sobald es A636 hat. Wird ein Mieter oder Bewerber endgültig gelöscht, verschwinden seine Stände auch aus
dem Sync-Protokoll; die letzten Mieter-Sicherungen auf dem Gerät und die Wochensicherungen in OneDrive laufen wie bisher von selbst aus.

Diese Dateien sind öffentlich abrufbar. In den Quelltext und in diese Datei gehören keine
personenbezogenen Daten von Mietern oder Dritten und keine Zugangsdaten. Schlüssel werden
nur auf dem Gerät eingegeben.
Vor jeder Auslieferung werden die Dateien automatisch auf Namen, Rufnummern und Mailadressen
von Mietern geprüft (seit A581).

Das Fehlerprotokoll (Einstellungen → Sync & Geräte, seit A586) bleibt auf dem Gerät. Mailadressen, IBAN, Nummern und
Schlüssel werden darin unkenntlich gemacht.

Texte aus Datenfeldern werden vor der Anzeige maskiert (seit A620 auch in den Masken für Bewerber, Briefe, neue Mieter,
Zähler und Versorger). Links sind nur mit `http` oder `https` anklickbar, seit A622 auch bei Anhängen, Fotos aus dem
Mieterportal und Vertragsdokumenten (`netzAdresse`).
Seit A627 sind auch Datums-, Zahlen- und Artfelder sowie Belegbilder maskiert.

Heizkostenabrechnungen des Messdienstes (PDF, seit A603) liest die App auf dem Gerät, übertragen wird nichts. Den PDF-Leser
lädt sie bei Bedarf von `cdn.jsdelivr.net` und prüft ihn gegen eine hinterlegte Prüfsumme.

Die Dateien enthalten keine Entwicklungsnotizen (seit A582). Sie werden aus einer internen Arbeitsfassung erzeugt;
Änderungen nur dort vornehmen. Interne Vorgaben (Versicherungen, Betriebskosten, Datum des Eigentumsübergangs) liest die App aus einer eigenen
Datei ein, die nicht hierher gehört.

Die Beschreibung der Funktionen und die Prüfwerkzeuge liegen nicht in diesem Repository.
