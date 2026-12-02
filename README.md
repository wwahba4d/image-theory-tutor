# Problem 2 - Image Theory Tutor

Windows desktop version of the COMM701 Tutorial 8 Problem 2 interactive tutor.

## Student use

Students should receive **Problem_2.exe** from the GitHub Actions build artifact. On a supported 64-bit Windows 10/11 computer, download the EXE and double-click it. It opens the tutor in its own desktop window.

No Node.js, PowerShell, command-line commands, browser tab, or internet connection is required to use the portable application.

Windows may display a SmartScreen warning because this academic build is not code-signed. The warning is not a runtime dependency; code signing can be added separately.

## Build

The Windows workflow runs on GitHub-hosted Windows runners. It installs the project dependencies, builds the Vite app, then packages both a portable EXE and an NSIS installer.

Local build commands for maintainers:

```powershell
npm install
npm run dist:win
```

Output files are written to `release/`:
- `Problem_2.exe` — portable app
- `Problem_2_Setup.exe` — installer
