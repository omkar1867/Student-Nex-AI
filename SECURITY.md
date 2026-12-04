# Security Policy

- Report vulnerabilities privately through GitHub's "Report a vulnerability" button (Security tab). Do not open public issues for them.
- Data is stored in your browser (`localStorage`). The Gemini API key is stored there too, so use a key restricted in Google AI Studio and never use this app on a shared computer.
- All user text is HTML-escaped before rendering. Never commit secrets; `.env` is git-ignored.
