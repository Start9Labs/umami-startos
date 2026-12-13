import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.5.1:3',
  releaseNotes: {
    en_US:
      'Updated the bundled nginx web server to 1.30.9, which patches several security vulnerabilities. Umami itself is unchanged. Full notes: https://github.com/nginx/nginx/releases/tag/release-1.30.9',
    es_ES:
      'Se actualizó el servidor web nginx incluido a 1.30.9, que corrige varias vulnerabilidades de seguridad. Umami no cambia. Notas completas: https://github.com/nginx/nginx/releases/tag/release-1.30.9',
    de_DE:
      'Der mitgelieferte nginx-Webserver wurde auf 1.30.9 aktualisiert, das mehrere Sicherheitslücken schließt. Umami selbst bleibt unverändert. Vollständige Hinweise: https://github.com/nginx/nginx/releases/tag/release-1.30.9',
    pl_PL:
      'Zaktualizowano dołączony serwer WWW nginx do wersji 1.30.9, która łata kilka luk bezpieczeństwa. Samo Umami pozostaje bez zmian. Pełne informacje: https://github.com/nginx/nginx/releases/tag/release-1.30.9',
    fr_FR:
      'Le serveur web nginx intégré passe à la version 1.30.9, qui corrige plusieurs vulnérabilités de sécurité. Umami lui-même est inchangé. Notes complètes : https://github.com/nginx/nginx/releases/tag/release-1.30.9',
  },
  migrations: {},
})
