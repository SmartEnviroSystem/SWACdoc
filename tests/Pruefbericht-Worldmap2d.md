# SWAC und SWACdoc – Prüfung der neun Bug-Tickets

Die Korrekturen liegen in zwei separaten Git-Worktrees. Zum Prüfen müssen beide zusammen ausgeliefert werden, da die Dokumentation SWAC unter /SWAC lädt. Die bisherige Payara-Installation liefert weiterhin ihre ursprünglichen Dateien aus.

- [Vorschau der Worldmap2D-Beispiele](http://127.0.0.1:18774/SWACdoc/sites/visualisation/worldmap2d/index.html)
- [Vorschau Datadescription 6](http://127.0.0.1:18774/SWACdoc/sites/visualisation/datadescription/example6.html)
- [GitLab #29 im Browser prüfen](http://127.0.0.1:18774/SWACdoc/sites/visualisation/worldmap2d/example6.html)
- In beiden Repositories heißt der Branch `fix/worldmap2d-datadescription`. Basis ist jeweils der lokal vorhandene Stand von origin/master. Es gab keinen Netzwerkabgleich mit GitHub.
- SWAC basiert auf `7047c1a410e00e42ca08a549d287a3e5345d8559`. SWACdoc basiert auf `2143c7d1958100de9ef4aba5bac1ffec0f5003ef`.
- Die Änderungen sind ungestagt. Kein Commit, Merge oder Push. Keine Tickets geschlossen. SmartMonitoringFrontend und die Serverkonfiguration blieben unberührt.

Die Nummern 1 bis 9 geben die Reihenfolge im Auftrag an. Für den nachgereichten Zoomfehler ist die GitLab-Nummer #29 bekannt. Die übrigen Nummern sind Beispielnummern. Ein Abgleich mit der vollständigen Zuweisungsliste in GitLab erfolgte nicht.

## 1 · Worldmap2D 26 und das zugehörige Wetterbeispiel 32

**Befund.** In diesem Stand demonstrierte Beispiel 26 ursprünglich ausschließlich Koordinaten in Unterobjekten. Die Pfade verwendeten Klammern und vertauschten die Reihenfolge von Länge und Breite. Der Live-Abruf von OpenWeatherMap über `/data/2.5/box/city` stand in Beispiel 32 und als Muster in 11. Ohne Schlüssel antwortete der Dienst mit HTTP 401. Daraus lässt sich keine Stilllegung des Dienstes ableiten. Die Gültigkeit des früher im Code enthaltenen Schlüssels wurde nicht geprüft.

**Lösung.** Die bisherigen Daten von 26 bleiben erhalten. Die Karte liest `tbl_location.coordinates.1` als Breite und `.0` als Länge. Die Beispiele 26 und 32 beziehen Wetterdaten aus derselben lokalen GeoJSON-Datei. Der ursprüngliche Anbieter wurde für die Beispieldaten durch [Open-Meteo](https://open-meteo.com/) ersetzt. Herkunft, Abfrage und Attribution stehen in der Datei. Die vier Modellwerte stammen aus der API-Antwort für den 23.12.2026 um 12:15 UTC. Es handelt sich um eine Momentaufnahme. Die Karten verwenden die eingebauten Dreiecksmarker. In 32 steuern Windrichtung und Geschwindigkeit Drehung und Animation. Alte externe Icons und der Schlüssel sind für diese Beispiele entfallen.

**Test.** In Edge waren die Wettermarker in beiden Karten vorhanden. Klick auf Bielefeld ergab 6,9 °C, 16,4 km/h, Windrichtung 230° und WMO-Code 3. In 32 wurden 230° Drehung und 21,8 Sekunden Animationsdauer im Browser geprüft. Kein OpenWeatherMap-Aufruf. Die Hintergrundkarten können weiterhin Internet benötigen.

**Dateien.** JS und HTML der Beispiele 26 und 32, HTML von 11, index.html, example26/weather.geojson, model/GeoJson.js.

## 2 · Worldmap2D 24 – Interpolation

**Befund.** Die Seite lud example22.js statt example24.js. Die Gewichtung konnte am Messpunkt durch null teilen und zählte den Anfangspunkt eines geschlossenen Rings doppelt.

**Lösung.** Das Beispiel lädt die richtige Konfiguration und startet im Gebiet der fünf Polygone. Der Interpolator berücksichtigt jeden Eckpunkt einmal und berechnet die Gewichtung pro Attribut. Er übernimmt exakte Treffer direkt, berücksichtigt auch den Zahlenwert 0 und lässt fehlende Werte aus. Ein Klick außerhalb öffnet keinen leeren Ergebnisdialog.

**Test.** Beim Kartenklick nahe 52,29° N und 8,86° O waren Temperatur und Bewölkung im Dialog sichtbar, im Einzeltest rund 10,77 und 67,17. Der Test am exakten Stützpunkt verglich die Temperatur mit dem Originalwert. Fünf Modelle geladen.

**Dateien.** example24.html, example24.js, index.html und plugins/Interpolator/InterpolatorSPL.js.

## 3 · Worldmap2D 11 und 12 – Modelle hinzufügen und zoomen

**Beispiel 11.** Die lokalen Pfade stiegen von der HTML-Datei aus eine Verzeichnisebene zu wenig auf. Der bisherige externe WMS-Link war nicht mehr verfügbar. Das Eingabefeld forderte beim Laden keinen Zoom an. Für Shapefiles fehlte der Zoom nach dem Laden. Bei GeoJSON konnte Leaflet noch eine Kartengröße von null verwenden. SWAC wartet nun auf nutzbare Grenzen und eine initialisierte Karte. Das Typmenü verwendet jeweils den aktuellen Auswahlhandler. Die WMS-Auswahl hält den Dialog auch dann fest, wenn UIkit ihn in den Dokumentkörper verschiebt. Benannte Kartenebenen bleiben ohne GetFeatureInfo auswählbar. Bei ArcGIS wird der Exportpfad nur einmal verwendet.

**Test 11.** In einer Karte nacheinander die vier angegebenen Pfade über das Eingabefeld geladen. Bei der ZIP-Datei wurde Shapefile ausgewählt.

| Daten | Zentrum im Test, Breite / Länge | Zoom |
|---|---|---|
| Stadtgebiet Bielefeld | 52,02 / 8,52 | 11 |
| congress.zip | 42,07 / −71,72 | 8 |
| Australien, GeoTIFF | −32,94 / 147,79 | 6 |
| Wetter, GeoJSON | 52,00 / 8,43 | 9 |

Die drei Online-Beispiele wurden separat in derselben Karte durchgespielt. Beim NRW-WMS standen drei Ebenen zur Auswahl, beim ArcGIS-JSON 13. Nach Auswahl der Landesgrenze, einer Wasserschutzzone und dem direkten ArcGIS-Kachellink waren im ersten Durchlauf nacheinander 18, 36 und 54 geladene externe Kachelbilder vorhanden. Die Zahl der zum jeweiligen Prüfzeitpunkt geladenen Bilder ist zeitabhängig. Online-Kartendienste bleiben von der Erreichbarkeit ihrer Anbieter abhängig.

**Beispiel 12.** Die Buttons waren an das veraltete Ereignis uiComplete gebunden. Die Seite verwendet jetzt swac_worldmap2d_example12_complete. Der große Geodatensatz ist als Download verlinkt, um das Rendern der kompletten Datei als Quelltext zu vermeiden. Entfernen bereinigt die Modellliste und setzt den Ladezustand zurück. Bei Kartenbewegungen werden nur ausschnittsabhängige Modelle erneut angefordert.

**Test 12.** NRW-Gemeindegrenzen hinzufügen, entfernen und erneut hinzufügen ergab 1 → 0 → 1 Modelle. Beim Laden wurde auf das Gebiet gezoomt.

**Dateien.** example11.html, example12.html, example12.js, Worldmap2d.js, model/ModelFactory.js, model/GeoJson.js, model/Shapefile.js und model/WMS.js.

## 4 · Worldmap2D 10 – Lokale Modelle über Links

**Befund.** Beispiel 10 besteht aus zwei Links in index.html auf example1.html. Die bisherige Auswertung von modelurl verschluckte nachfolgende Parameter. Die alte Adresse für die Gewässer lieferte HTTP 404.

**Lösung.** URLSearchParams trennt modelurl, type und name. Aus den NRW-Daten wurden die jeweiligen Shapefile-Bestandteile mit Projektion und Zeichensatz lokal zusammengepackt. Die [Landesmoorkulisse](https://www.opengeodata.nrw.de/produkte/geologie/boden/BK/MOORKULISSENRW/LandesmoorkulisseNRW_EPSG25832_Shape.zip) und die [Oberflächenwasserkörper](https://www.opengeodata.nrw.de/produkte/umwelt_klima/wasser/wrrl/owk3d/OW-Wasserkoerper-3D-NRW_EPSG25832_Shape.zip) stammen von OpenGeodata.NRW. Beim Gewässerlink wird ausdrücklich der Seen-Layer 2022–2027 gezeigt. Das vollständige Mehrschichtarchiv ergab in diesem Loader keine sichtbaren Geometrien. Die übrigen Gewässer-Layer sind nicht im lokalen Beispiel enthalten.

**Test.** Beide Links geöffnet. Die Karten zeigten im Einzeltest 8.266 bzw. 25 interaktive SVG-Pfade bei Zoom 7 bzw. 8. Beide lokalen ZIP-Archive bestanden die Integritätsprüfung.

**Dateien.** index.html, example10/moore.zip, example10/wasser.zip, Worldmap2d.js und model/Shapefile.js.

## 5 · Worldmap2D 9 – Hausumringe

**Befund.** Beim automatischen Zoom auf das Stadtgebiet konnte moveend vor dem Ende der ersten Anfrage eintreten. Der Zustand loaded war dann noch nicht gesetzt. Zusätzlich holte die Modellfabrik die lokale Datei zur Vorprüfung ab und der JSON-Loader konnte trotz eines Speichertreffers erneut laden. Im Ausgangstest traten acht Anfragen und vier Einträge auf. Die genaue Anzahl hing vom Timing ab.

**Lösung.** Für eine laufende Modellkonfiguration gibt es eine Ladesperre pro Karte. Die Sperre wird nach dem Laden auch im Fehlerfall freigegeben. Lokale Dateien brauchen keine separate Testanfrage. Ein Treffer im Speicher beendet den Ladevorgang. Modelle mit Platzhaltern für die Kartenbegrenzung behalten ihren eigenen Nachlademechanismus.

**Test.** Stadtgebiet und Hausumringe erschienen gemeinsam. Auch nach einer zusätzlichen Zoomänderung gab es genau eine Anfrage für hausumringe.geojson und genau einen Eintrag „Hausumringe Sennestadt“. Das Hinzufügen weiterer Modelle wurde in 11 und das erneute Laden in 12 geprüft.

**Dateien.** Worldmap2d.js, model/ModelFactory.js und model/MapModel.js. Die Beispielkonfiguration blieb unverändert.

## 6 · Worldmap2D 4 und 5 – Ortssuche

**Befund.** Die bisherige Suche war an einen lokalen SmartData-Proxy auf Port 8080 gebunden. Die Plugins kodierten den Suchbegriff bereits vor der Modellanfrage und erwarteten die Antwort in einer bestimmten Modellstruktur. Bei fehlerhafter oder leerer Antwort fehlte ein zuverlässiger Abschluss. Die Beispiele benötigen für die Ortssuche jetzt keinen lokalen Proxy.

**Lösung.** Beide Plugins verwenden denselben Suchhelfer. URLSearchParams setzt q, format=geojson und limit=1. Die Beispiele konfigurieren die [Nominatim-Suche](https://nominatim.openstreetmap.org/search) direkt. Die allgemeine Option searchurl bleibt erhalten. Bei leeren Eingaben entfällt die Abfrage. Start und Ziel verwerfen alte Koordinaten und ignorieren Antworten, wenn sich die Eingabe geändert hat.

**Test.** Beispiel 4 zentrierte die Karte auf Bielefeld. In 5 erhielt der Start für Bielefeld die Koordinaten 52,0191 / 8,5310. Das Ziel Bad Oeynhausen ergab 52,2014 / 8,7981. Der unbekannte Begriff Xzqnonexistent54321 ergab „Kein Ort gefunden.“. Leerzeichen lösten keine Suchanfrage aus. In 5 blieben nach ungültiger Eingabe keine alten Start- oder Zielkoordinaten erhalten. Die Einzeltests ergaben keine erfassten JavaScript-Fehler. Die vollständige Routenberechnung und externe Routingdienste waren nicht Gegenstand der Suchtests.

**Abhängigkeit.** Eine Internetverbindung zum Suchdienst ist erforderlich. Die Beispiele senden die eingegebenen Ortsnamen an Nominatim. Der Anbieter kann Anfragen begrenzen.

**Dateien.** example4.js und .html, example5.js und .html, plugins/searchPlace.js, plugins/SearchPlaces/SearchPlacesSPL.js und plugins/Navigation/NavigationSPL.js.

## 7 · Worldmap2D 3 – Positionsmarker

**Befund.** Der Standorttext erschien, aber die Karte suchte die Geolocation-Komponente teils vor deren Initialisierung. Im Ausgangstest war kein Positionscallback der Karte registriert.

**Lösung.** Nach der Karteninitialisierung registriert die Karte über die SWAC-Reaktionsverwaltung den Positionscallback, sobald Geolocation bereit ist. Eine bereits empfangene Position wird übernommen.

**Test.** Edge erhielt über die Geolocation-Testschnittstelle den Prüfstandort 52,02° N und 8,53° O und Standortfreigabe. Die einmalige Standortabfrage zeigte Text und Marker. Die Position stimmte mit den Testkoordinaten überein, das Markerbild hatte 80 Pixel natürliche Breite. Ein physischer GPS-Empfänger wurde nicht getestet.

**Dateien.** Worldmap2d.js und example3.html.

## 8 · Datadescription 6 – Verschachtelte Werte

**Befund.** Das Beispiel verwendete die Beschreibung aus Beispiel 4. Für die Unterattribute in objval fehlte eine sichtbar angewendete Zuordnung. Die Tabelle zeigte das Rohobjekt.

**Lösung.** Eine eigene Beschreibung enthält die zwei konkreten Werte der ersten Tabellenzeile. Nach der Initialisierung liest das Beispiel mit getDescribedValue und getValueVisData die Unterattribute, Texte und Farben. Die Rohdaten bleiben zum Vergleich sichtbar. Die Definition und die Konfiguration werden über Coder angezeigt. Die Datadescription-Implementierung selbst blieb unverändert.

**Test.** Die Ausgabe wurde im Browser einschließlich der berechneten Textfarben geprüft. objval.pos mit 10 wurde „Positive“ in Grün (#157347), objval.neg mit −10 wurde „Negative“ in Rot (#b42318). Die Definition beschreibt diese zwei Beispielwerte. Sie ist keine allgemeine Klassifizierung beliebiger Zahlen.

**Dateien.** datadescription/example6.html, datadescription/example6.js und datadescription/example6/description_definition.json.

## 9 · GitLab #29 – Worldmap2D 6, Zoom auf das Kartenelement

**Prüflücke.** Im ersten Bericht fehlte dieses Ticket. Die bisherige Kontrolle prüfte nur, ob ein SVG-Pfad auf der Karte sichtbar war. Auch eine auf Weltmaßstab verkleinerte Stadtgrenze konnte diesen Test bestehen. Beispiel 6 verwendet `zoomTo: true` für das automatische Einpassen der GeoJSON-Stadtgrenze von Bielefeld beim Laden. Eine zusätzliche Klickfunktion ist im Beispiel nicht vorgesehen.

**Reproduktion.** Beim normalen Start in einem sichtbaren Fenster konnte auch die Ausgangsversion Stufe 11 erreichen. Deshalb wurde der problematische Zeitpunkt gezielt nachgestellt. Edge lud die echte Beispielseite mit vorübergehend ausgeblendetem Kartencontainer und denselben lokalen Bielefelder Daten. Für den Vergleich wurde die ursprüngliche GeoJson.js aus dem HEAD des SWAC-Worktrees nur für den Browseraufruf eingespielt. Es wurde kein Branch gewechselt.

| Variante | Beobachtung |
|---|---|
| Ursprüngliche GeoJson.js | Bei einer Kartengröße von 0 × 0 Pixeln ergab fitBounds Zoom 0. Selbst nach dem Einblenden und einer Fenstergrößenänderung blieb der Zoom bei 0. |
| Zwischenstand des ersten Berichts | Das Warten auf das Leaflet-Ereignis resize korrigierte die Karte erst beim Ändern der Fenstergröße. Beim bloßen Einblenden blieb der Zoom bei 15 und das Stadtgebiet lag außerhalb der Karte. |
| Neue Korrektur | Ist Platz vorhanden, passt SWAC die Grenzen sofort ein. Andernfalls wartet ein ResizeObserver auf die erste nutzbare Größe des Kartencontainers. Die Karte aktualisiert ihre Größe und passt dann die Ebene ein. Die Beobachtung endet nach dem Einpassen oder beim Entfernen der Ebene. |

**Ergebnis im echten Browser.** Die Tabelle zeigt das Einblenden ohne zusätzliche Größenänderung des Fensters. Beide Ausschnitte enthielten die vollständigen Grenzen des GeoJSON-Modells und waren zentriert. Die gewählte Zoomstufe entsprach jeweils der unabhängig abgefragten Leaflet-Vorgabe getBoundsZoom.

| Fenster | Kartenfläche | Ausschnitt der Stadtgrenze in Kartenpixeln | Zoom | Plus, Fenster verkleinern, Minus |
|---|---|---|---|---|
| 1280 × 720 | 1280 × 576 | (432, 51) bis (848, 524) | 11 | 12 → 12 → 11 |
| 390 × 844 | 390 × 675 | (90, 219) bis (299, 456) | 10 | 11 → 11 → 10 |

Keine erfassten Konsolenfehler oder HTTP-Fehler im gezielten Zoomtest. Die schmale Ansicht wurde als Browserfenster geprüft. Es wurde kein physisches Mobilgerät verwendet.

**Regressionstest.** Der erweiterte Test prüft die tatsächliche Kartenebene, die Sichtbarkeit des Pfads, die vollständige Abdeckung, die passende Zoomstufe und die Zentrierung mit einem Pixel Toleranz. Er wiederholt die Kontrolle nach dem Laden im verborgenen Zustand und Einblenden ohne Fensteränderung. Der erste Lauf des erweiterten Tests griff vor der Initialisierung auf die Modellliste zu. Der Test wartet jetzt auf deren Verfügbarkeit.

**Dateien.** SWAC/swac/components/Worldmap2d/model/GeoJson.js, SWACdoc/sites/visualisation/worldmap2d/example6.html und SWACdoc/tests/worldmap2d.cjs. Der alte Hinweis zum manuellen Herauszoomen wurde durch die Erklärung des automatischen Zooms ersetzt.

## Testumfang und Grenzen

**Behoben und im Browser geprüft.** Alle neun Ticketgruppen mit elf genannten Beispielen. Beispiel 10 nutzt Beispiel 1 mit Modellparametern. Zusätzlich wurde das Wetterbeispiel 32 geprüft. Edge lief automatisiert gegen die beiden Worktrees auf 127.0.0.1:18774. Die Prüfung umfasst die genannten Aktionen, lokale HTTP-Fehler, JavaScript-Ausnahmen und gezielte Konsolen- und Netzwerkprüfungen. Keine Aussage über die gesamte übrige SWAC-Bibliothek.

**Wiederholbarer Test.** Der letzte abgeschlossene Lauf nach der Korrektur von #29 von `SWACdoc/tests/worldmap2d.cjs` meldete zehn bestandene Fälle für 3, 6, 9, 10, 11, 12, 24, 26, 32 und Datadescription 6. Die Suche und die drei Online-Karten wurden nach der Änderung separat mit echten externen Antworten erneut geprüft. Bei den Online-Karten wurden wieder 18, 36 und 54 Kachelbilder gezählt. Beide Prozesse endeten mit Exitcode 0. In einem früheren, zeitlich überlappenden Lauf traten Ladezeitüberschreitungen bei 24, 26, 32 und Datadescription auf. Im abschließenden Lauf wurden diese Fehler nicht erneut beobachtet. Lastfestigkeit ist damit nicht belegt.

**Prüfung wiederholen.** Aus dem gemeinsamen Arbeitsverzeichnis bei laufendem Testserver und verfügbarem Node.js, Playwright und Microsoft Edge ausführen. Falls der temporäre Server nicht mehr läuft, lassen sich die beiden Worktrees lokal unter demselben Ursprung bereitstellen.

```powershell
node SWACdoc/tests/worldmap2d.cjs http://127.0.0.1:18774
```

**Noch nicht vollständig geprüft.** Physische Standortermittlung, weitere Browser, komplette Routenberechnung, sämtliche weiteren Worldmap2D-Seiten, dauerhafte Erreichbarkeit externer Dienste und Betrieb mit den unberührten Payara-Dateien auf Port 8080. Beim Wassermodell ist nur der benannte Seen-Layer verfügbar.

**Offen zur Prüfung vor einer Veröffentlichung.** Falls der früher in Beispielen veröffentlichte OpenWeatherMap-Schlüssel noch aktiv ist, sollte der Schlüsselinhaber ihn austauschen. Die Änderung der aktuellen Beispiele entfernt alte Schlüssel nicht aus der Git-Historie. Für die lokalen NRW-Datensätze sollten vor einer Weiterveröffentlichung die jeweiligen Datenlizenz- und Quellenanforderungen geprüft werden.

## Git und Dateiprüfung

- SWAC hat neun geänderte Dateien und eine neue Datei. SWACdoc hat 18 geänderte und sechs neue Dateien einschließlich dieses Prüfberichts.
- Die Nachprüfung von #29 beschränkte sich auf die beiden bestehenden Worktrees. Es gab keinen Eingriff in master.
- Die Syntax aller 18 geänderten beziehungsweise neuen JS- und CJS-Dateien sowie die JSON- und ZIP-Dateien wurde geprüft.
- In SWACdoc ist `git diff --check` sauber. In SWAC meldet der Standardaufruf die Wagenrückläufe der geänderten Zeilen von Worldmap2d.js als Leerraum. Git zeigt für diese Datei im Index und im Arbeitsverzeichnis CRLF. `git -c core.whitespace=cr-at-eol diff --check` ist sauber. Keine dauerhafte Git-Einstellung oder projektweite Zeilenendenumstellung.

## Vollständige Dateiliste


### SWAC

- Geändert – `swac/components/Worldmap2d/Worldmap2d.js`
- Geändert – `swac/components/Worldmap2d/model/GeoJson.js`
- Geändert – `swac/components/Worldmap2d/model/MapModel.js`
- Geändert – `swac/components/Worldmap2d/model/ModelFactory.js`
- Geändert – `swac/components/Worldmap2d/model/Shapefile.js`
- Geändert – `swac/components/Worldmap2d/model/WMS.js`
- Geändert – `swac/components/Worldmap2d/plugins/Interpolator/InterpolatorSPL.js`
- Geändert – `swac/components/Worldmap2d/plugins/Navigation/NavigationSPL.js`
- Geändert – `swac/components/Worldmap2d/plugins/SearchPlaces/SearchPlacesSPL.js`
- Neu – `swac/components/Worldmap2d/plugins/searchPlace.js`

### SWACdoc

- Geändert – `js/visualisation/datadescription/example6.js`
- Geändert – `js/visualisation/worldmap2d/example12.js`
- Geändert – `js/visualisation/worldmap2d/example24.js`
- Geändert – `js/visualisation/worldmap2d/example26.js`
- Geändert – `js/visualisation/worldmap2d/example32.js`
- Geändert – `js/visualisation/worldmap2d/example4.js`
- Geändert – `js/visualisation/worldmap2d/example5.js`
- Geändert – `sites/visualisation/datadescription/example6.html`
- Geändert – `sites/visualisation/worldmap2d/example11.html`
- Geändert – `sites/visualisation/worldmap2d/example12.html`
- Geändert – `sites/visualisation/worldmap2d/example24.html`
- Geändert – `sites/visualisation/worldmap2d/example26.html`
- Geändert – `sites/visualisation/worldmap2d/example3.html`
- Geändert – `sites/visualisation/worldmap2d/example32.html`
- Geändert – `sites/visualisation/worldmap2d/example4.html`
- Geändert – `sites/visualisation/worldmap2d/example5.html`
- Geändert – `sites/visualisation/worldmap2d/example6.html`
- Geändert – `sites/visualisation/worldmap2d/index.html`
- Neu – `data/visualisation/datadescription/example6/description_definition.json`
- Neu – `data/visualisation/worldmap2d_3d/example10/moore.zip`
- Neu – `data/visualisation/worldmap2d_3d/example10/wasser.zip`
- Neu – `data/visualisation/worldmap2d_3d/example26/weather.geojson`
- Neu – `tests/worldmap2d.cjs`
- Neu – `tests/Pruefbericht-Worldmap2d.md`
