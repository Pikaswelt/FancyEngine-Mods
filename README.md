# FancyEngine Mods

Mit zwei Dateien baust du eine Mod für [FancyEngine](https://github.com/Pikaswelt/FancyEngine). Die Vorlage **Fokusrunden** zählt deine Arbeitsphasen pro Tag und schaltet auf Wunsch das Profil „Arbeiten“ ein. Im Ordner [Advent](Advent) findest du ein zweites Beispiel mit 24 sammelbaren Akzentfarben.

**Voraussetzung** ist ein Windows-Build von FancyEngine mit **Einstellungen → Mods** und Mod-API 1. In älteren Releases fehlt dieser Menüpunkt. Zum Entwickeln genügen ein Texteditor und FancyEngine.

[**Eigene Mod aus dieser Vorlage erstellen**](https://github.com/Pikaswelt/FancyEngine-Mods/generate) · [API nachschlagen](API.md) · [Beispielcode öffnen](index.html)

## Deine erste Mod

1. Klicke oben auf **Use this template → Create a new repository** und öffne deine Kopie lokal.
2. Ändere in [mod.json](mod.json) die ID, den Namen und die Beschreibung. Wähle eine eigene ID wie `meinteam.pausenuhr` und behalte sie bei Updates bei. Gib nur die benötigten Rechte an.
3. Gestalte [index.html](index.html). CSS und JavaScript gehören direkt in diese Datei. Die Mod braucht weder einen Server noch einen Paketmanager.
4. Öffne in FancyEngine **Einstellungen → Mods → Mod importieren** und wähle deine `mod.json`. Prüfe die Rechte, klicke auf **Aktivieren** und dann auf **Öffnen**.
5. Klicke auf **Eine Runde geschafft** und öffne die Mod erneut. Der Zähler sollte noch auf 1 stehen. Am nächsten Tag beginnt er bei 0.

**Direkt entwickeln** kannst du im Ordner aus **Mods-Ordner**. Lege darin einen eigenen Unterordner für die beiden Dateien an. Klicke nach Änderungen auf **Neu laden**, aktiviere die neue Fassung und öffne sie. Beim Import kopiert FancyEngine beide Dateien. Spätere Änderungen an der ursprünglichen Kopie kommen deshalb nur im installierten Ordner an, wenn du sie dort selbst übernimmst.

## Wofür eignet sich die API?

| Idee | Umsetzung |
|---|---|
| Adventskalender | [Beispiel](Advent/index.html) mit `daily.claim`, optionalem Autostart im Dezember und `theme.apply`. Die ID `fancy.advent` gehört zur mitgelieferten Mod. Gib deiner Variante eine eigene ID. |
| Feierabend-Ritual | Zeige eine Checkliste, speichere den Stand und wechsle per Knopfdruck vom Arbeits- ins Kinoprofil. |
| Streaming-Modus | Merke dir sichtbare Widgets, blende ausgewählte Widgets aus und stelle sie nach dem Stream wieder her. |
| Gewohnheiten | Zeige eine Serie aus erfolgreich verbuchten Kalendertagen. |

## Weitergeben

Veröffentliche `mod.json` und `index.html` gemeinsam. Nutzer entpacken das Paket vor dem Import. Dokumentiere alle Rechte und erkläre, welche Einstellungen die Mod verändert. Den Autostart schalten Nutzer separat ein.

Wenn die Oberfläche leer bleibt, prüfe die Dateinamen, die API-Version und die Rechte. Für lokale Tests kannst du mit Node.js `node check.mjs` ausführen. Der Test prüft die wichtigsten Manifestregeln und die Syntax der eingebetteten Skripte. Die Host-API steht im Mod-Fenster von FancyEngine zur Verfügung.
