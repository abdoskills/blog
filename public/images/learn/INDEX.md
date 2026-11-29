# IMAGE INDEX — Phase 1 visual library

All 11 Phase 1 concept/reference images (IMG-01 → IMG-11) and all 29 tool walkthrough solution screenshots (20 FTK Imager + 9 Dedicated Forensic Tools) are generated, verified, and saved in this directory in both `.png` and `.jpg` formats.

## Concept & Reference Images (IMG-01 → IMG-11)

| Image | Title | Used in | Format |
|---|---|---|---|
| IMG-01 | certutil MD5 output | Challenge 01 — steps 1-2 | PNG / JPG |
| IMG-02 | Tamper verdict MISMATCH | Challenge 01 — the money shot | PNG / JPG |
| IMG-03 | Compare-Object diff | Challenge 01 — step 5 | PNG / JPG |
| IMG-04 | Get-FileHash SHA256 | Challenge 01 — steps 3-4 | PNG / JPG |
| IMG-05 | Chain of Custody poster | Challenge 01 — concept | PNG / JPG |
| IMG-06 | FTK Imager main UI | Challenge 02 — familiarization | PNG / JPG |
| IMG-07 | Create Disk Image dialog | Challenge 02 — task | PNG / JPG |
| IMG-08 | Imaging complete + hash match | Challenge 02 — verify | PNG / JPG |
| IMG-09 | dd vs E01 comparison | Challenge 02 — theory | PNG / JPG |
| IMG-10 | Evidence tree recon | Challenge 03 — navigation | PNG / JPG |
| IMG-11 | Windows Forensics Artifact Map | Challenge 03 / Master reference | PNG / JPG |

---

## Tool-First Primary Walkthrough Screenshots (9 Images, Generated)

| Slot | Tool | Description | Status |
|---|---|---|---|
| `HASH-SOL-01-01` | HashMyFiles (NirSoft) | Visual multi-hash comparison showing MD5/SHA256 mismatch | Generated (PNG / JPG) |
| `WM-SOL-01-01` | WinMerge | Side-by-side text difference highlighting line 4 "shelf 4" vs "shelf 5" | Generated (PNG / JPG) |
| `DM-SOL-02-00` | Windows Disk Management | MMC console identifying seized 64 MB target disk (`PhysicalDrive2`) | Generated (PNG / JPG) |
| `AUT-SOL-03-01` | Autopsy 4.21.0 | Data source case explorer tree with `WORKSTATION-FIN04` loaded | Generated (PNG / JPG) |
| `AUT-SOL-03-02` | Autopsy 4.21.0 | Users folder triage identifying real interactive profile `mhaddad` | Generated (PNG / JPG) |
| `WPV-SOL-03-01` | WinPrefetchView (NirSoft) | Prefetch execution table highlighting masqueraded `SCVHOST2.EXE` | Generated (PNG / JPG) |
| `AUT-SOL-03-03` | Autopsy 4.21.0 | User Startup persistence location showing `OneDrive.exe` binary | Generated (PNG / JPG) |
| `MFT-SOL-03-01` | MFTExplorer (Zimmerman) | Record 0 `$MFT` record entry showing 26,214,400 bytes size | Generated (PNG / JPG) |
| `HASH-SOL-03-01` | HashMyFiles (NirSoft) | Cross-drive SHA256 correlation match for `Q3-forecast.xlsx` | Generated (PNG / JPG) |

---

## Alternative Road Walkthrough Screenshots — FTK Imager (20 Images, Generated)

### Challenge 01 — The Tampered File (Alternative Road)
| Screenshot Slot | Description | Status |
|---|---|---|
| `FTK-SOL-01-01` | FTK Imager File dropdown menu with "Add Evidence Item" highlighted | Generated (PNG / JPG) |
| `FTK-SOL-01-02` | FTK Imager Hex/Text viewer showing Case Notes shelf mismatch | Generated (PNG / JPG) |
| `FTK-SOL-01-03` | FTK Imager Export File dialog showing verified MD5 & SHA256 hashes | Generated (PNG / JPG) |

### Challenge 02 — First Image (Primary FTK Flow)
| Screenshot Slot | Description | Status |
|---|---|---|
| `FTK-SOL-02-01` | Windows File Explorer displaying mounted `USB-EVID (V:)` drive | Generated (PNG / JPG) |
| `FTK-SOL-02-02` | FTK Imager File menu highlighting "Create Disk Image" | Generated (PNG / JPG) |
| `FTK-SOL-02-03` | Select Image Source wizard dialog selecting "Physical Drive" | Generated (PNG / JPG) |
| `FTK-SOL-02-04` | Drive Selection table identifying ~64 MB seized USB drive | Generated (PNG / JPG) |
| `FTK-SOL-02-05` | Select Image Type dialog selecting "Raw (dd)" | Generated (PNG / JPG) |
| `FTK-SOL-02-06` | Evidence Item Information dialog (Case 2026-1148, Evidence 001, A. Analyst) | Generated (PNG / JPG) |
| `FTK-SOL-02-07` | Image Creation Completed verification dialog with MD5/SHA1 MATCH | Generated (PNG / JPG) |
| `FTK-SOL-02-08` | FTK Imager evidence tree context menu highlighting "Verify Image" on E01 | Generated (PNG / JPG) |
| `FTK-SOL-02-09` | Evidence tree browsing FAT32 root: `backups`, `System Volume Information`, `Q3-forecast.xlsx` | Generated (PNG / JPG) |
| `FTK-SOL-02-10` | Export dialog displaying SHA256 hash calculation for `Q3-forecast.xlsx` | Generated (PNG / JPG) |

### Challenge 03 — Recon the Drive (Alternative Road)
| Screenshot Slot | Description | Status |
|---|---|---|
| `FTK-SOL-03-01` | Select Image Source dialog choosing "Contents of a Folder" | Generated (PNG / JPG) |
| `FTK-SOL-03-02` | Evidence tree navigating `Users\` identifying primary interactive profile `mhaddad` | Generated (PNG / JPG) |
| `FTK-SOL-03-03` | Directory view of `Windows\Prefetch` listing 14 `.pf` files | Generated (PNG / JPG) |
| `FTK-SOL-03-04` | Masqueraded process `SCVHOST2.EXE-1A2B3C4D.pf` highlighted with comparison callout | Generated (PNG / JPG) |
| `FTK-SOL-03-05` | User Startup persistence location showing `OneDrive.exe` binary | Generated (PNG / JPG) |
| `FTK-SOL-03-06` | Root `$MFT` record selected with 26,214,400 bytes size and hex magic `FILE0` | Generated (PNG / JPG) |
| `FTK-SOL-03-07` | Documents folder showing `Q3-forecast.xlsx` right-click Export hash match | Generated (PNG / JPG) |

---

## Future Phase Visuals
- IMG-12 Order of Volatility pyramid (Phase 2)
- IMG-13 Forensic Workflow diagram (Phase 2)
- IMG-14 Autopsy UI (Phase 2)
- IMG-15 Volatility 3 pslist (Phase 3)
- IMG-16 Wireshark UI (Phase 4)
- IMG-17 Attack timeline (Phase 6)
