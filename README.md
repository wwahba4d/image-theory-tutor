# Image Theory Tutor

A Windows desktop interactive tutor for one problem in electromagnetics: a z-oriented dipole above an infinite conducting plane, solved with image theory.

## What it does

- Builds the derivation step by step, from the far-field of a single elementary dipole to the two-element array formed with the image.
- Shows the sign rule for the image current: addition when the dipole is normal to the plane, subtraction when it is parallel.
- Interactive geometry and field views, so a learner can change the height and the angle and watch the result.
- Lists the common mistakes, including the mixed-up height and axis in the final exponential.
- Ends with a five-question quiz and a complete worked solution.

The physics is checked against the standard textbook treatment, and the app states where the source notes are inconsistent.

## Student use

Download the portable EXE from the GitHub Actions build artifact (`Image Theory Tutor.exe`). On a supported 64-bit Windows 10/11 computer, download it and double-click. It opens in its own desktop window. No Node.js, command line, browser tab or internet connection is needed.

Windows may show a SmartScreen warning because this build is not code-signed. The warning is not a runtime dependency; code signing can be added separately.

## Build

The Windows workflow runs on GitHub-hosted Windows runners. It installs the dependencies, builds the Vite app, then packages both a portable EXE and an NSIS installer.

Local build commands for maintainers:

```powershell
npm install
npm run dist:win
```

Output files are written to `release/`:

- `Image Theory Tutor.exe`, the portable app
- `Image Theory Tutor Setup.exe`, the installer

## Stack

React, Vite and Tailwind for the interface; Electron for the desktop shell; electron-builder for the Windows packages; GitHub Actions for the build.
