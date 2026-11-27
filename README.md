# EÜRwerk Dokumentation

Offizielle Benutzer- und Funktionsdokumentation für **EÜRwerk** auf Basis von **VitePress** (gleiche Engine wie `TBModsInfo` inkl. Lightbox-Bildzoom, lokaler Suche und `llms.txt`-Export).

## Lokale Entwicklung

```bash
npm install
npm run dev
```

Die lokale Vorschau ist unter `http://localhost:5173` erreichbar.

## Produktions-Build prüfen

```bash
npm run build
npm run preview
```

## Deployment auf dem EÜRwerk-Server (Komodo)

1. Dieses Verzeichnis als Git-Repository `ihr-it-projekt/euerwerk-docs` (Branch `main`) auf GitHub anlegen und pushen.
2. Die GitHub-Action `.github/workflows/docker-publish.yml` baut automatisch `ghcr.io/ihr-it-projekt/euerwerk-docs:latest`.
3. In EÜRwerk liegen die Komodo-Konfigurationen bereits unter `komodo/DocsRepo.toml` und `komodo/DocsStack.toml` (automatisch über `GitSync.toml` synchronisiert).
4. Im Host-Reverse-Proxy (Caddy) die gewünschte Subdomain (z. B. `docs.euerwerk.net`) auf `127.0.0.1:4175` weiterleiten:

```txt
docs.euerwerk.net {
    reverse_proxy 127.0.0.1:4175
}
```
