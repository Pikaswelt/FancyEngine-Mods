# Mod-API 1

FancyEngine lädt eine HTML-Seite in einem eigenen WebView2-Fenster. Jede Mod kann ihre Oberfläche selbst gestalten und JavaScript ausführen, solange das Fenster geöffnet ist. Beim Schließen endet die Ausführung.

## Manifest

```json
{
  "api": 1,
  "id": "meinteam.winter",
  "name": "Winter",
  "version": "1.0.0",
  "description": "Sammelt im Dezember täglich einen Stern.",
  "permissions": ["daily"],
  "startup": { "month": 12, "from": 1, "to": 24 }
}
```

- Pflichtfelder sind `api`, `id`, `name` (max. 48 Zeichen), `version` (20), `description` (240) und `permissions` (auch `[]`). Die ID enthält zwei oder drei durch Punkte getrennte Teile mit Kleinbuchstaben, Zahlen und Bindestrichen. Sie beginnt mit einem Buchstaben. Der erste Teil hat maximal 31 Zeichen, die anderen je 32.
- `startup` ist optional. Fehlt es, lässt sich die Mod nur manuell öffnen. `{}` erlaubt täglichen Autostart. Ohne `month` gilt das Fenster in jedem Monat. `from` und `to` sind inklusive und standardmäßig 1 und 31. Nutzer müssen den Autostart einschalten. Das Fenster öffnet nach dem Intro und der Entsperrung beim Start von FancyEngine.
- Für `daily` begrenzt derselbe Zeitraum das Einlösen. Nach einem erfolgreichen Tagesbonus entfällt der Autostart für diesen Tag. Die manuelle Ansicht bleibt verfügbar.
- Beide Dateien verwenden UTF-8. Das Manifest darf 16 KiB, die HTML-Datei 1 MiB groß sein. CSS und JavaScript inline einbetten, Bilder und Schriften als Daten-URLs. Externe Ressourcen, Frames, Downloads und neue Browserfenster sind gesperrt. Die API enthält keinen freien Zugriff auf Shell, Dateien oder Programme.

## Aufrufe

`window.fancy.call(method, value)` gibt ein Promise zurück. Fange Fehler mit `try/catch` ab. Verwende JSON-Werte. Bei fehlenden Rechten oder ungültigen Parametern lehnt der Host den Aufruf ab. Maximal 65.536 Zeichen je Nachricht und 100 Nachrichten je Sekunde. Bei Überschreitung der Rate schließt der Host das Fenster.

| Methode | Recht | Argument und Ergebnis |
|---|---|---|
| `context` | immer | Ohne Argument. Liefert `api`, `startup` (automatisch geöffnet), `date` (lokal, YYYY-MM-DD), `accent` und die folgenden Felder je nach Recht. |
| `storage.set` | `storage` | Ersetzt `context.data` durch einen JSON-Wert bis 32 KiB. Gibt `true` zurück. Anfangswert ist `null`. |
| `daily.claim` | `daily` | Übergib `context.date`. Liefert nur beim ersten erfolgreichen Aufruf für heute `true`. `context.claims` enthält die eingelösten Datumswerte. |
| `theme.apply` | `theme` | Speichert eine Farbe wie `"#5CE5BD"` als globalen Akzent und liefert `true`. |
| `profiles.choose` | `profiles` | Wählt `"game"`, `"work"`, `"cinema"`, `"eco"`, `""` für Standard oder `null` für Automatik. Liefert die aktive ID wie `context.profile`. Profile können auch Fenster und Audio ändern. |
| `widgets.set` | `widgets` | Übergib z. B. `{key:"clock",enabled:true}`. Speichert die Einstellung und liefert `true`. `context.widgets` enthält verfügbare Widgets mit `key`, `name`, `enabled`, einschließlich installierter Store-Widgets. Profilregeln gelten weiterhin. |
| `settings.open` | `settings` | Öffnet `"desktop"`, `"store"`, `"mods"`, `"profiles"`, `"look"`, `"wallpaper"` oder `"usage"`. Gibt `true` zurück. |

Felder ohne passendes Recht haben den Wert `null`. Eigene Daten und Tagesboni liegen lokal pro Mod-ID. Verwende keine Geheimnisse als Spielstand. Die Tageslogik verwendet die lokale PC-Uhr und ist für kosmetische Belohnungen gedacht.

## Ereignisse

```js
async function render() {
  const {date, claims} = await fancy.call("context");
  document.querySelector("button").disabled = claims.includes(date);
}
const stop = fancy.on("day", () => render().catch(console.error));
document.querySelector("button").onclick = async () => {
  const {date} = await fancy.call("context");
  if (await fancy.call("daily.claim", date)) {
    document.querySelector("p").textContent = "Stern gesammelt!";
  }
  await render();
};
render().catch(console.error);
```

Das Beispiel braucht ein `button`- und ein `p`-Element sowie das Recht `daily`. Weitere Ereignisse sind `theme` für Akzentänderungen und `profile` für Profiländerungen (mit `profiles`). Frage den Kontext im Callback neu ab. `stop()` entfernt den Listener.

## Lebenszyklus

Geänderter Code oder geänderte Rechte erfordern eine neue Aktivierung. Zum Entfernen erst deaktivieren und den installierten Ordner verschieben. Deaktivieren schließt das Fenster. Bereits angewendete Einstellungen und gespeicherte Daten bleiben erhalten. Für einen Start ohne automatisch öffnende Mods gibt es `FancyEngine.exe --no-mods`.
