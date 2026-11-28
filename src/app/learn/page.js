"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Link from "next/link";

/* ========================================================================= */
/* SYNCHRONOUS SHA-256 HASH ENGINE                                           */
/* ========================================================================= */
function sha256(ascii) {
  function rightRotate(value, amount) {
    return (value >>> amount) | (value << (32 - amount));
  }
  var mathPow = Math.pow;
  var maxWord = mathPow(2, 32);
  var lengthProperty = "length";
  var i, j;
  var result = "";
  var words = [];
  var asciiBitLength = ascii[lengthProperty] * 8;
  var hash = [];
  var k = [];
  var primeCounter = 0;

  var isComposite = {};
  for (var candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (i = 0; i < 313; i += candidate) {
        isComposite[i] = candidate;
      }
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }

  ascii += "\x80";
  while ((ascii[lengthProperty] % 64) - 56) ascii += "\x00";
  for (i = 0; i < ascii[lengthProperty]; i++) {
    j = ascii.charCodeAt(i);
    if (j >> 8) return "";
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words[lengthProperty]] = (asciiBitLength / maxWord) | 0;
  words[words[lengthProperty]] = asciiBitLength | 0;

  for (j = 0; j < words[lengthProperty]; ) {
    var w = words.slice(j, (j += 16));
    var oldHash = hash;
    hash = hash.slice(0, 8);

    for (i = 0; i < 64; i++) {
      var w15 = w[i - 15], w2 = w[i - 2];
      var a = hash[0], e = hash[4];
      var temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      var temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));

      hash = [(temp1 + temp2) | 0].concat(hash);
      hash[4] = (hash[4] + temp1) | 0;
    }

    for (i = 0; i < 8; i++) {
      hash[i] = (hash[i] + oldHash[i]) | 0;
    }
  }

  for (i = 0; i < 8; i++) {
    for (j = 3; j >= 0; j--) {
      var b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? "0" : "") + b.toString(16);
    }
  }
  return result;
}

/* ========================================================================= */
/* DFIR CURRICULUM DATA WITH EMBEDDED WALKTHROUGHS & EVIDENCE DOWNLOADS     */
/* ========================================================================= */
const CHALLENGES = [
  {
    id: 1,
    phase: 1,
    phaseName: "Phase 1: Foundations",
    title: "The Tampered Case File",
    category: "Hashing & Evidence Integrity",
    difficulty: "Beginner",
    points: 60,
    time: "30-45 min",
    tools: ["PowerShell", "certutil", "Get-FileHash", "Compare-Object"],
    scenario: "You are the on-call digital forensic investigator. An officer collected evidence this morning regarding suspicious activity on a finance workstation. Later, a second copy of the case file arrived at your forensic lab - the officer claimed it is 'the same file, just re-printed and re-typed into the department system.' Before you can introduce this record into legal proceedings, you must perform cryptographic verification to prove beyond reasonable doubt whether the submitted record matches the original seized copy byte-for-byte.",
    caseDetails: {
      caseNum: "2026-1148",
      target: "WKSTN-FIN-04 (Dell Latitude 5520, S/N 7HXK41)",
      officer: "Ofc. J. Reyes, badge #2207",
      date: "2026-11-19 09:14 UTC"
    },
    evidencePackage: {
      zipName: "evidence-package-ch1.zip",
      zipPath: "/evidence/challenge-01/evidence-package-ch1.zip",
      files: [
        {
          name: "sample_evidence_original.txt",
          size: "900 Bytes",
          type: "Plain Text Record",
          path: "/evidence/challenge-01/sample_evidence_original.txt",
          desc: "Original seized case record directly from crime scene",
          preview: `INCIDENT CASE FILE - #2026-1148
====================================

Case: Suspicious activity on finance workstation WKSTN-FIN-04
Analyst: (to be assigned)
Date collected: 2026-11-19 09:14
Collected by: Ofc. J. Reyes, badge #2207

EVIDENCE LOG
------------
[1] Seized laptop Dell Latitude 5520, S/N 7HXK41
    Asset tag: FIN-04-LT
[2] USB drive 16GB SanDisk, black
    Serial: 4C531001551119301355
[3] Printed spreadsheet "Q3-forecast.xlsx" from desk printer

WITNESS STATEMENT
-----------------
Office manager reports the machine "was slow and the fan was loud
all afternoon" on 11/17. User of the workstation (M. Haddad,
accounting) was on leave that day.

CHAIN OF CUSTODY
----------------
09:14  Evidence sealed in tamper-evident bag #TE-33891 - Reyes
09:41  Transported to evidence locker B, shelf 4 - Reyes
10:02  Signed over to digital forensics lab - Reyes / Lab intake
END OF FILE`
        },
        {
          name: "sample_evidence_submitted.txt",
          size: "900 Bytes",
          type: "Plain Text Record",
          path: "/evidence/challenge-01/sample_evidence_submitted.txt",
          desc: "Re-submitted copy delivered to forensic intake",
          preview: `INCIDENT CASE FILE - #2026-1148
====================================

Case: Suspicious activity on finance workstation WKSTN-FIN-04
Analyst: (to be assigned)
Date collected: 2026-11-19 09:14
Collected by: Ofc. J. Reyes, badge #2207

EVIDENCE LOG
------------
[1] Seized laptop Dell Latitude 5520, S/N 7HXK41
    Asset tag: FIN-04-LT
[2] USB drive 16GB SanDisk, black
    Serial: 4C531001551119301355
[3] Printed spreadsheet "Q3-forecast.xlsx" from desk printer

WITNESS STATEMENT
-----------------
Office manager reports the machine "was slow and the fan was loud
all afternoon" on 11/17. User of the workstation (M. Haddad,
accounting) was on leave that day.

CHAIN OF CUSTODY
----------------
09:14  Evidence sealed in tamper-evident bag #TE-33891 - Reyes
09:41  Transported to evidence locker B, shelf 5 - Reyes
10:02  Signed over to digital forensics lab - Reyes / Lab intake
END OF FILE`
        },
        {
          name: "known_good_hash.txt",
          size: "66 Bytes",
          type: "Baseline Hash Record",
          path: "/evidence/challenge-01/known_good_hash.txt",
          desc: "Cryptographic baseline recorded at initial evidence intake",
          preview: `44E29324B8FA8092F03F5B810D88E853B70511181CEE68821C2477051EB091FD`
        },
        {
          name: "WORKSHEET.txt",
          size: "836 Bytes",
          type: "Investigation Worksheet",
          path: "/evidence/challenge-01/WORKSHEET.txt",
          desc: "Blank worksheet to document hashes, findings and verdict",
          preview: `# WORKSHEET - Challenge 01 (fill this in)

## Hashes
Original MD5:    ________________________________________
Submitted MD5:   ________________________________________
Match?           ______

Original SHA256:    ________________________________________
Submitted SHA256:   ________________________________________
Known-good SHA256:  ________________________________________
Match?              ______

## Conclusion
- Submitted copy is:  [ ] authentic   [ ] tampered
- If tampered, what changed (be specific):
  ________________________________________________________________

## Think about it (answers in the key)
1. Could two different files ever have the same MD5 by accident? What about on purpose?
2. Why does a one-character change produce a totally different hash?
3. Which would you present in court, MD5 or SHA256? Why?`
        }
      ]
    },
    walkthroughSteps: [
      {
        stepNum: "01",
        title: "Compute Original MD5 (certutil - Classic Method)",
        tag: "MD5 HASH",
        summary: "Calculate the MD5 hash of the original evidence file using standard Windows certutil utility.",
        commands: [
          {
            cmd: 'certutil -hashfile "sample_evidence_original.txt" MD5',
            output: `MD5 hash of sample_evidence_original.txt:
be20e8fe15e8fa4c3bdd739f692b6473
CertUtil: -hashfile command completed successfully.`
          }
        ],
        notes: [
          "certutil is native to all modern Windows systems and provides dependable baseline checksums without requiring administrative rights.",
          "Original MD5 calculated: be20e8fe15e8fa4c3bdd739f692b6473"
        ],
        image: {
          file: "IMG-01.png",
          title: "certutil MD5 Execution",
          caption: "Terminal capture running certutil MD5 on the original case file."
        }
      },
      {
        stepNum: "02",
        title: "Compute Submitted MD5 & Inspect Hash Divergence",
        tag: "AVALANCHE EFFECT",
        summary: "Hash the submitted copy to detect whether identical content exists.",
        commands: [
          {
            cmd: 'certutil -hashfile "sample_evidence_submitted.txt" MD5',
            output: `MD5 hash of sample_evidence_submitted.txt:
4c1fdac5dd391dadb29b7e9592ce4f2a
CertUtil: -hashfile command completed successfully.`
          }
        ],
        notes: [
          "Compare the two checksums side-by-side:",
          "  Original : be20e8fe15e8fa4c3bdd739f692b6473",
          "  Submitted: 4c1fdac5dd391dadb29b7e9592ce4f2a",
          "Divergence detected! Cryptographic hash functions exhibit the avalanche property: even if a single bit or whitespace character differs, roughly 50% of output bits flip completely."
        ],
        image: {
          file: "IMG-02.png",
          title: "Tamper Detection MISMATCH",
          caption: "Comparing MD5 outputs side-by-side confirms immediate cryptographic divergence."
        }
      },
      {
        stepNum: "03",
        title: "Modern Forensics: PowerShell Get-FileHash SHA256",
        tag: "SHA-256",
        summary: "Modern forensic laboratories and courtroom standards mandate collision-resistant SHA-256.",
        commands: [
          {
            cmd: '(Get-FileHash "sample_evidence_original.txt" -Algorithm SHA256).Hash',
            output: `44E29324B8FA8092F03F5B810D88E853B70511181CEE68821C2477051EB091FD`
          },
          {
            cmd: '(Get-FileHash "sample_evidence_submitted.txt" -Algorithm SHA256).Hash',
            output: `C8A00517B8C8F9D520839C35582D5E4DCF12F1C56F0CE494349785BB5AD81E8B`
          }
        ],
        notes: [
          "Get-FileHash is standard in PowerShell 5.1+ and PowerShell 7.",
          "Original SHA-256: 44e29324b8fa8092f03f5b810d88e853b70511181cee68821c2477051eb091fd",
          "Submitted SHA-256: c8a00517b8c8f9d520839c35582d5e4dcf12f1c56f0ce494349785bb5ad81e8b"
        ],
        image: {
          file: "IMG-04.png",
          title: "Modern Get-FileHash SHA256",
          caption: "PowerShell cmdlet executing SHA256 hash generation on evidence files."
        }
      },
      {
        stepNum: "04",
        title: "3-Way Baseline Triangulation (known_good_hash.txt)",
        tag: "BASELINE CHECK",
        summary: "Triangulate the hashes against the intake baseline stored in known_good_hash.txt.",
        commands: [
          {
            cmd: 'Get-Content "known_good_hash.txt"',
            output: `44E29324B8FA8092F03F5B810D88E853B70511181CEE68821C2477051EB091FD`
          }
        ],
        notes: [
          "Baseline Hash : 44E29324B8FA8092F03F5B810D88E853B70511181CEE68821C2477051EB091FD",
          "Original File : 44E29324B8FA8092F03F5B810D88E853B70511181CEE68821C2477051EB091FD (MATCH)",
          "Submitted File: C8A00517B8C8F9D520839C35582D5E4DCF12F1C56F0CE494349785BB5AD81E8B (MISMATCH)",
          "Definitive forensic verdict: The original file is authentic. The submitted file has been altered."
        ]
      },
      {
        stepNum: "05",
        title: "Diffing Evidence: Pinpoint the Altered Content",
        tag: "DIFF RECON",
        summary: "Utilize PowerShell Compare-Object to extract the exact line and character that was tampered.",
        commands: [
          {
            cmd: 'Compare-Object (Get-Content "sample_evidence_original.txt") (Get-Content "sample_evidence_submitted.txt")',
            output: `InputObject                                          SideIndicator
-----------                                          -------------
09:41  Transported to evidence locker B, shelf 5 - Reyes    =>
09:41  Transported to evidence locker B, shelf 4 - Reyes    <=`
          }
        ],
        notes: [
          "How to read PowerShell diff side indicators:",
          "  <= Line exists ONLY in original: 'shelf 4'",
          "  => Line exists ONLY in submitted: 'shelf 5'",
          "Finding: The evidence locker shelf number in the chain-of-custody section was falsified from 4 to 5. Eyeballing 30 lines of text could miss this; cryptographic hashing and automated diffing caught it in seconds."
        ],
        image: {
          file: "IMG-03.png",
          title: "Compare-Object Caught The Change",
          caption: "PowerShell Compare-Object isolating the single character modification."
        }
      },
      {
        stepNum: "06",
        title: "Forensic Lessons & Chain of Custody Protocol",
        tag: "COURT INTEGRITY",
        summary: "Understanding why evidence hashing is the bedrock of digital forensics and court admissibility.",
        notes: [
          "Golden rule: Always hash evidence at initial acquisition, at handoff, and prior to analysis.",
          "'It looks like the same file' is legally inadmissible without verified hashes.",
          "MD5 is acceptable for rapid deduplication, but SHA-256 is the gold standard for judicial proceedings due to collision resistance."
        ],
        image: {
          file: "IMG-05.png",
          title: "Chain of Custody Architecture",
          caption: "Core forensic architecture poster demonstrating evidentiary custody and integrity."
        }
      }
    ],
    questions: [
      {
        id: "1.1",
        text: "What is the MD5 of sample_evidence_original.txt? (32 hex characters)",
        points: 10,
        answerHash: ["6aba44ffef3f47b26be9b0ae32fcedb476cf3fb19910e97757eb2b672fef51ec"],
        hint: "Run: certutil -hashfile sample_evidence_original.txt MD5"
      },
      {
        id: "1.2",
        text: "What is the MD5 of sample_evidence_submitted.txt? (32 hex characters)",
        points: 10,
        answerHash: ["eabcf068e40fbf2766e64244089fed65349663095d14510457200b7881861e59"],
        hint: "Run: certutil -hashfile sample_evidence_submitted.txt MD5"
      },
      {
        id: "1.3",
        text: "What is the SHA256 of the ORIGINAL file? (64 hex characters)",
        points: 10,
        answerHash: ["9d554c8a58f35864c499b60281dbf0c5e3ad609227e668db6063af32f0270629"],
        hint: "Run: (Get-FileHash sample_evidence_original.txt -Algorithm SHA256).Hash"
      },
      {
        id: "1.4",
        text: "Do the two files have identical hashes? (yes/no)",
        points: 10,
        answerHash: ["9390298f3fb0c5b160498935d79cb139aef28e1c47358b4bbba61862b9c26e59"],
        hint: "Compare the computed hashes of both files."
      },
      {
        id: "1.5",
        text: "The tampered copy claims evidence was moved to shelf number...? (one digit)",
        points: 10,
        answerHash: ["ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d"],
        hint: "Look at the Compare-Object diff output on line 26 of the chain of custody."
      },
      {
        id: "1.6",
        text: "Verdict: the submitted copy is authentic or tampered? (one word)",
        points: 10,
        answerHash: ["d121be3103007b41edf96f8262925f8c7d61894afe9a041843b631f69445bc57"],
        hint: "The cryptographic mismatch proves it was altered."
      }
    ]
  },
  {
    id: 2,
    phase: 1,
    phaseName: "Phase 1: Foundations",
    title: "First Image",
    category: "Forensic Imaging & Verification",
    difficulty: "Beginner",
    points: 40,
    time: "1-2 hours",
    tools: ["FTK Imager", "PowerShell", "Get-FileHash"],
    scenario: "You are handed a physical USB storage drive seized from a suspect. The cardinal rule of digital forensics: analysts NEVER examine original physical media directly. The original drive is bagged in an anti-static tamper-evident container, while a bit-stream forensic clone is captured using write-blocking technology. You will master raw bit-stream acquisition (dd) versus Expert Witness Format (E01) containers.",
    caseDetails: {
      caseNum: "2026-1152",
      target: "SanDisk Cruzer 16GB USB Flash Drive",
      officer: "Digital Forensics Unit Intake",
      date: "2026-11-20 11:30 UTC"
    },
    evidencePackage: {
      zipName: "ftk-imager-reference.txt",
      zipPath: "https://www.exterro.com/ftk-imager",
      files: [
        {
          name: "FTK-Imager-Official-Download.url",
          size: "External Tool",
          type: "Official Software Link",
          path: "https://www.exterro.com/ftk-imager",
          desc: "Official Exterro FTK Imager Lite download link (free registration required)",
          preview: `FTK Imager Lite - Industry Standard Forensic Imaging Tool
Official download: https://www.exterro.com/ftk-imager
Free tool for bit-stream disk imaging, memory capture, and read-only evidence inspection.`
        },
        {
          name: "WORKSHEET-02.txt",
          size: "620 Bytes",
          type: "Lab Worksheet",
          path: "/evidence/challenge-01/WORKSHEET.txt",
          desc: "Imaging documentation worksheet to log format, acquisition and verification hashes",
          preview: `# WORKSHEET - Challenge 02: Forensic Imaging

- Target Media: Physical Drive (USB Flash Drive)
- Image Format Created: [ ] Raw (dd)   [ ] E01 (EnCase)
- Case Number: 2026-1152
- Examiner Name: (Your Name)
- FTK Reported Acquisition Hash (MD5): ________________________________________
- Independent Verification Hash (MD5): ________________________________________
- Do the hashes match? [ ] YES   [ ] NO
- Explanation: Why do forensic labs prefer E01 over raw dd?`
        }
      ]
    },
    walkthroughSteps: [
      {
        stepNum: "01",
        title: "Navigating FTK Imager Interface & Evidence Tree",
        tag: "INTERFACE RECON",
        summary: "Understanding the FTK Imager layout: Evidence Tree, File List, Hex Viewer, and Properties pane.",
        notes: [
          "FTK Imager is the most widely adopted free forensic imaging utility in DFIR.",
          "It provides a read-only viewer for physical disks, logical partitions, and disk images (E01, raw dd, VMDK, VHD).",
          "Crucial distinction: Physical Drive encompasses the entire drive (including partition table, unallocated space, and slack space). Logical Drive captures only a mounted partition."
        ],
        image: {
          file: "IMG-06.png",
          title: "FTK Imager Main Interface",
          caption: "Navigating the Evidence Tree, File List, and Hexadecimal Viewer."
        }
      },
      {
        stepNum: "02",
        title: "Creating Bit-Stream Disk Image (Raw dd vs E01)",
        tag: "IMAGE WIZARD",
        summary: "Configuring the Create Disk Image wizard, destination paths, and evidence metadata.",
        notes: [
          "Workflow: File -> Create Disk Image -> Select Source: Physical Drive.",
          "Format choices:",
          "  1. Raw (dd): Simple sector-by-sector clone with no metadata wrapper.",
          "  2. E01 (Expert Witness Format): Bit-for-bit clone with case metadata, examiner notes, compression, and per-block CRC integrity checks."
        ],
        image: {
          file: "IMG-07.png",
          title: "Create Disk Image Wizard",
          caption: "Setting destination folder, image type, and case metadata inside FTK Imager."
        }
      },
      {
        stepNum: "03",
        title: "dd vs E01 Format Technical Breakdown",
        tag: "CONTAINER COMPARISON",
        summary: "Why commercial labs and court testimony heavily favor E01.",
        notes: [
          "Raw dd: Bit-for-bit copy. Universal across open-source tools (Autopsy, Sleuth Kit), but creates large files and has no metadata or compression.",
          "E01: Includes case number, examiner name, acquisition date/time, and chunk-level CRC checksums embedded inside the image file itself. Automatically verified during loading."
        ],
        image: {
          file: "IMG-09.png",
          title: "dd vs E01 Concept Comparison",
          caption: "Detailed architectural comparison between raw dd and E01 forensic containers."
        }
      },
      {
        stepNum: "04",
        title: "End-of-Imaging Verification & Hash Match",
        tag: "ACQUISITION HASH",
        summary: "FTK Imager calculates hashes during acquisition and verifies immediately afterwards.",
        notes: [
          "At the completion of the imaging run, FTK Imager displays a verification dialog comparing the MD5 and SHA1 computed during acquisition against the image on disk.",
          "If the hashes match, you have cryptographic proof that the forensic image represents the exact bit-state of the suspect drive."
        ],
        image: {
          file: "IMG-08.png",
          title: "End-of-Imaging Hash Report",
          caption: "FTK Imager verification report displaying matching acquisition and verification hashes."
        }
      }
    ],
    questions: [
      {
        id: "2.1",
        text: "Which image format embeds case metadata + compression + CRC? (dd or e01)",
        points: 10,
        answerHash: ["5680c373a7a51a8e887876c4b0eea411c3e8b6a04b9b613d17150f3cfa2ae9ae"],
        hint: "The forensic industry standard Expert Witness Format."
      },
      {
        id: "2.2",
        text: "Which format is a raw bit-for-bit copy with no metadata? (dd or e01)",
        points: 10,
        answerHash: ["9b7ecc6eeb83abf9ade10fe38865df4499be3568dcc507ae2ec3b44989cb0093"],
        hint: "The simplest two-letter raw clone format originating from Unix dd."
      },
      {
        id: "2.3",
        text: "What free tool did you use to create the image? (two words)",
        points: 10,
        answerHash: [
          "885e37788239ae954a458d23bb2dc0da35a33f71fccc05812af015e72230ac8c",
          "885e37788239ae954a458d23bb2dc0da35a33f71fccc05812af015e72230ac8"
        ],
        hint: "Exterro develops this free imaging tool (two words)."
      },
      {
        id: "2.4",
        text: "What must match between acquisition and your own verification to prove integrity? (one word)",
        points: 10,
        answerHash: ["d04b98f48e8f8bcc15c6ae5ac050801cd6dcfd428fb5f9e65c4e16e7807340fa"],
        hint: "The central cryptographic checksum theme of Challenge 1."
      }
    ]
  },
  {
    id: 3,
    phase: 1,
    phaseName: "Phase 1: Foundations",
    title: "Recon the Drive",
    category: "Filesystem Reconnaissance",
    difficulty: "Beginner",
    points: 50,
    time: "1-2 hours",
    tools: ["FTK Imager", "Autopsy", "The Sleuth Kit"],
    scenario: "You have acquired a seized disk image. Before hunting for advanced persistence or parsing complex memory structures, your first duty is initial triage reconnaissance: identifying the filesystem, OS build version, user accounts, timestamp conventions, and high-value persistence locations. Cardinal rule: all operations must mount and inspect evidence in strict read-only mode.",
    caseDetails: {
      caseNum: "2026-1160",
      target: "NIST CFReDs Hacking Case Disk Image",
      officer: "DFIR Forensic Triage Specialist",
      date: "2026-11-21 14:00 UTC"
    },
    evidencePackage: {
      zipName: "cfreds-nist-reference.txt",
      zipPath: "https://cfreds.nist.gov/",
      files: [
        {
          name: "NIST-CFReDs-Archive.url",
          size: "Public Repository",
          type: "Reference Disk Images",
          path: "https://cfreds.nist.gov/",
          desc: "NIST Computer Forensic Reference Datasets repository for standardized forensic disk images",
          preview: `NIST CFReDs (Computer Forensic Reference Datasets)
Official Archive: https://cfreds.nist.gov/
Provides standardized forensic disk images (Hacking Case, Data Recovery) for education and training.`
        },
        {
          name: "WORKSHEET-recon.txt",
          size: "1.2 KB",
          type: "Triage Recon Worksheet",
          path: "/evidence/challenge-03/WORKSHEET-recon.txt",
          desc: "Forensic recon report template covering filesystem, users, activity, and suspicious spots",
          preview: `# WORKSHEET - Challenge 03 (your first recon report)

## System overview
- Filesystem type:        __________
- OS version:             __________
- Computer name (if found): __________
- Timezone/timestamp notes: __________

## Users
List all user profiles found:
1. __________
2. __________
3. __________

## Activity
- 5 most recently modified files:
  1. ______________________________ (timestamp: __________)
  2. ______________________________ (timestamp: __________)
  3. ______________________________ (timestamp: __________)

## Suspicious spots checklist
- [ ] Startup folder contents (anything unusual? list)
- [ ] Prefetch exists? Count of files: ______
- [ ] Registry hives present: SAM / SECURITY / SOFTWARE / SYSTEM?
- [ ] Weird recent files in System32: ______
- [ ] $MFT / $LogFile visible: ______`
        }
      ]
    },
    walkthroughSteps: [
      {
        stepNum: "01",
        title: "Strict Read-Only Evidence Mounting",
        tag: "READ-ONLY RULE",
        summary: "Mounting evidence read-only prevents timestamp pollution and preserves evidentiary hash parity.",
        notes: [
          "Golden rule: Never mount evidence in read-write mode. Standard Windows Explorer mounting will update volume dirty flags and Last Access timestamps, destroying judicial admissibility.",
          "Always add evidence as an Image File in FTK Imager or Autopsy, which guarantees read-only parsing."
        ]
      },
      {
        stepNum: "02",
        title: "Filesystem Identification & NTFS Root Metadata ($MFT)",
        tag: "NTFS $MFT",
        summary: "Inspecting partition types and root metadata files.",
        notes: [
          "NTFS partitions display core metadata files at the volume root: $MFT (Master File Table), $LogFile (journaling transaction log), $Bitmap (cluster allocation map).",
          "The $MFT contains records for every single file and directory on the partition, including timestamp attributes ($STANDARD_INFORMATION, $FILE_NAME) and data runs."
        ],
        image: {
          file: "IMG-10.png",
          title: "Filesystem Evidence Tree Recon",
          caption: "Navigating partition structures, Windows system folders, and root metadata."
        }
      },
      {
        stepNum: "03",
        title: "High-Value Forensics Directory Locations",
        tag: "TRIAGE DIRECTORIES",
        summary: "Mapping out the primary artifact directories every DFIR analyst inspects first.",
        notes: [
          "1. Windows\\System32\\config: Holds the offline Windows registry hives (SAM, SYSTEM, SOFTWARE, SECURITY).",
          "2. Windows\\Prefetch: Stores application execution evidence (*.pf files with run counts and last execution timestamps).",
          "3. Users: Houses individual user profiles, desktop artifacts, browser history, and NTUSER.DAT hives.",
          "4. Startup Folder: Classic autorun persistence location (Users\\<User>\\AppData\\Roaming\\Microsoft\\Windows\\Start Menu\\Programs\\Startup)."
        ]
      }
    ],
    questions: [
      {
        id: "3.1",
        text: "Master File Table - what is the exact name of this NTFS metadata file at disk root?",
        points: 10,
        answerHash: ["74f81ce967f0c27fadd10260f59b41ca5f7b91e62b0c9efa848cfec149286d0c"],
        hint: "Starts with a dollar sign symbol ($...)."
      },
      {
        id: "3.2",
        text: "Which folder under Windows\\System32 holds the registry hives (SAM, SYSTEM...)?",
        points: 10,
        answerHash: ["b79606fb3afea5bd1609ed40b622142f1c98125abcfe89a76a661b0e8e343910"],
        hint: "The folder name where hive configurations live."
      },
      {
        id: "3.3",
        text: "Which folder contains program-execution evidence (.pf files)?",
        points: 10,
        answerHash: ["4653c580b63bba1b5cd175c99bd2f3dbc73ec41694bc304be2e41e1f05bb81cd"],
        hint: "Pre-loaded execution artifacts designed to accelerate Windows application startups."
      },
      {
        id: "3.4",
        text: "Parent folder of all user profiles on modern Windows?",
        points: 10,
        answerHash: ["7dfb4cf67742cb0660305e56ef816c53fcec892cae7f6ee39b75f34e659d672c"],
        hint: "C:\\<folder_name>\\username"
      },
      {
        id: "3.5",
        text: "Which startup folder is a classic persistence location? (one word)",
        points: 10,
        answerHash: ["8e7e3ff9c84fb08d79d6544ae6803a0a68df5677ca4ea055db6d4f8cca09c768"],
        hint: "Applications placed in this folder auto-execute upon user login."
      }
    ]
  }
];

const LOCKED_PHASES = [
  {
    phase: 2,
    title: "Phase 2: Disk Forensics & Windows Artifacts",
    desc: "NTFS $MFT parsing, Prefetch execution traces, Shellbags, Jumplists, and USB forensic tracking.",
    duration: "Week 2-3",
    labsCount: "6 Labs (Locked)"
  },
  {
    phase: 3,
    title: "Phase 3: Memory Forensics (Volatility 3)",
    desc: "Process injection, malicious DLLs, rootkit detection, and credential dumping from live RAM dumps.",
    duration: "Week 4-5",
    labsCount: "6 Labs (Locked)"
  },
  {
    phase: 4,
    title: "Phase 4: Network Forensics (Wireshark & Zeek)",
    desc: "PCAP deep packet analysis, C2 beaconing detection, DNS exfiltration, and protocol carving.",
    duration: "Week 6",
    labsCount: "6 Labs (Locked)"
  },
  {
    phase: 5,
    title: "Phase 5: Log Analysis & SIEM Triage",
    desc: "Windows Event Logs (Security 4624/4625, Sysmon), Kerberoasting detection, and lateral movement hunting.",
    duration: "Week 7",
    labsCount: "6 Labs (Locked)"
  },
  {
    phase: 6,
    title: "Phase 6: Incident Response Capstone",
    desc: "Full multi-stage enterprise breach investigation synthesizing disk, memory, network, and SIEM logs.",
    duration: "Week 8",
    labsCount: "5 Labs (Locked)"
  }
];

export default function LearnPage() {
  const [activeChallenge, setActiveChallenge] = useState(null);
  const [selectedPhase, setSelectedPhase] = useState("all");
  const [selectedLockedPhase, setSelectedLockedPhase] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);
  const [copiedFile, setCopiedFile] = useState(null);
  const [activeViewMode, setActiveViewMode] = useState("split"); // 'split' | 'writeup' | 'lab'
  const [mobileActiveTab, setMobileActiveTab] = useState("lab"); // 'writeup' | 'lab'

  // Progress state
  const [progress, setProgress] = useState({
    solved: {},
    points: 0
  });

  // Question submission state
  const [inputValues, setInputValues] = useState({});
  const [feedback, setFeedback] = useState({});
  const [visibleHints, setVisibleHints] = useState({});

  // Initialize and sync localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("dfir_learn_progress_v1");
      if (saved) {
        setProgress(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to read progress from localStorage", e);
    }
  }, []);

  const saveProgress = (newSolved) => {
    let earned = 0;
    CHALLENGES.forEach((c) => {
      c.questions.forEach((q) => {
        if (newSolved[q.id]) {
          earned += q.points;
        }
      });
    });

    const updated = { solved: newSolved, points: earned };
    setProgress(updated);
    try {
      localStorage.setItem("dfir_learn_progress_v1", JSON.stringify(updated));
    } catch (e) {
      console.error("Failed to save progress to localStorage", e);
    }
  };

  const handleResetProgress = () => {
    if (typeof window !== "undefined") {
      const confirmed = window.confirm("Reset all solved questions and points? This cannot be undone.");
      if (confirmed) {
        const reset = { solved: {}, points: 0 };
        setProgress(reset);
        try {
          localStorage.removeItem("dfir_learn_progress_v1");
        } catch {}
        setInputValues({});
        setFeedback({});
      }
    }
  };

  const handleAnswerSubmit = (qId) => {
    const rawVal = inputValues[qId] || "";
    const normalized = rawVal.trim().toLowerCase();

    if (!normalized) {
      setFeedback((prev) => ({
        ...prev,
        [qId]: { type: "error", msg: "Please enter a value before submitting." }
      }));
      return;
    }

    const computed = sha256(normalized);
    const targetQ = activeChallenge?.questions.find((q) => q.id === qId);

    if (!targetQ) return;

    const isMatch = Array.isArray(targetQ.answerHash)
      ? targetQ.answerHash.includes(computed)
      : targetQ.answerHash === computed;

    if (isMatch) {
      const newSolved = { ...progress.solved, [qId]: true };
      saveProgress(newSolved);
      setFeedback((prev) => ({
        ...prev,
        [qId]: { type: "success", msg: "CORRECT FLAG! Points awarded." }
      }));
    } else {
      setFeedback((prev) => ({
        ...prev,
        [qId]: { type: "error", msg: "INCORRECT ANSWER. Re-examine the walkthrough steps or consult the hint." }
      }));
    }
  };

  const handleCopyRaw = async (fileObj) => {
    if (!fileObj?.preview) return;
    try {
      await navigator.clipboard.writeText(fileObj.preview);
      setCopiedFile(fileObj.name);
      setTimeout(() => setCopiedFile(null), 2000);
    } catch (e) {
      console.error("Failed to copy", e);
    }
  };

  const totalPoints = CHALLENGES.reduce((acc, c) => acc + c.points, 0);
  const earnedPoints = progress.points || 0;
  const totalQuestions = CHALLENGES.reduce((acc, c) => acc + c.questions.length, 0);
  const solvedQuestions = Object.keys(progress.solved || {}).length;
  const progressPercent = totalPoints > 0 ? Math.min(100, Math.round((earnedPoints / totalPoints) * 100)) : 0;

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-200 font-sans selection:bg-emerald-500/30 selection:text-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-10 space-y-8">
        
        {/* ========================================================================= */}
        {/* TOP STATUS BAR & BRAND HEADER                                             */}
        {/* ========================================================================= */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-zinc-800/80">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-bold uppercase tracking-widest">DFIR TRAINING GROUND // CYBERDEFENDERS STYLE</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-[family-name:var(--font-silkscreen)] tracking-wide">
              {activeChallenge ? activeChallenge.title : "Learn & Practice"}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-2xl font-sans">
              {activeChallenge 
                ? `${activeChallenge.phaseName} • ${activeChallenge.category} • ${activeChallenge.points} PTS`
                : "Hands-on browser-based digital forensics lab with step-by-step field manual writeups, downloadable real evidence, and cryptographic flag validation."
              }
            </p>
          </div>

          {/* Gamification Tracker Widget */}
          <div className="flex flex-wrap items-center gap-4 bg-black/60 border border-zinc-800 px-4 py-3 rounded-xl shrink-0 shadow-lg">
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Progress</span>
              <div className="w-28 h-2 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800 mt-1">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Solved</span>
              <span className="font-mono text-xs sm:text-sm font-bold text-emerald-400">
                {solvedQuestions} / {totalQuestions}
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">Score</span>
              <span className="font-mono text-xs sm:text-sm font-bold text-cyan-400">
                {earnedPoints} / {totalPoints} PTS
              </span>
            </div>

            <button
              onClick={handleResetProgress}
              className="text-[11px] font-mono text-zinc-500 hover:text-red-400 border border-zinc-800 hover:border-red-500/40 px-2.5 py-1.5 rounded transition-all"
              title="Reset progress stored in localStorage"
            >
              Reset
            </button>
          </div>
        </header>

        {/* ========================================================================= */}
        {/* VIEW 1: HUB / CHALLENGE SELECTION                                        */}
        {/* ========================================================================= */}
        {!activeChallenge && (
          <div className="space-y-8 animate-fadeIn">
            {/* Phase Selector Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-zinc-800/80 pb-3 font-mono text-xs">
              <button
                onClick={() => setSelectedPhase("all")}
                className={`px-3 py-1.5 rounded-lg border transition-all ${
                  selectedPhase === "all"
                    ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold"
                    : "bg-[#0e0e13]/80 border-zinc-800 text-zinc-400 hover:text-white"
                }`}
              >
                All Phases (6)
              </button>
              <button
                onClick={() => setSelectedPhase("phase-1")}
                className={`px-3 py-1.5 rounded-lg border transition-all ${
                  selectedPhase === "phase-1"
                    ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold"
                    : "bg-[#0e0e13]/80 border-zinc-800 text-zinc-400 hover:text-white"
                }`}
              >
                Phase 1: Foundations (Active)
              </button>
              {LOCKED_PHASES.map((lp) => (
                <button
                  key={lp.phase}
                  onClick={() => setSelectedPhase(`phase-${lp.phase}`)}
                  className={`px-3 py-1.5 rounded-lg border transition-all flex items-center gap-1.5 ${
                    selectedPhase === `phase-${lp.phase}`
                      ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold"
                      : "bg-[#0e0e13]/80 border-zinc-800 text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  <span>Phase {lp.phase}</span>
                  <span className="text-[10px] bg-zinc-900 border border-zinc-800 px-1.5 rounded text-zinc-500">LOCKED</span>
                </button>
              ))}
            </div>

            {/* Active Range: Phase 1 */}
            {(selectedPhase === "all" || selectedPhase === "phase-1") && (
              <section className="space-y-4">
                <div className="flex justify-between items-baseline border-b border-zinc-800/60 pb-2">
                  <h2 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)] uppercase tracking-wider flex items-center gap-2">
                    <span className="text-emerald-400 font-mono">//</span> Phase 1: Foundations (Active Operational Range)
                  </h2>
                  <span className="text-xs font-mono text-zinc-400">Live Writeups • Downloadable Evidence • CTF Flags</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {CHALLENGES.map((ch) => {
                    const chSolvedCount = ch.questions.filter((q) => progress.solved && progress.solved[q.id]).length;
                    const isAllSolved = chSolvedCount === ch.questions.length;

                    return (
                      <div
                        key={ch.id}
                        onClick={() => {
                          setActiveChallenge(ch);
                          setActiveViewMode("split");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className={`p-6 rounded-2xl bg-[#0e0e13]/90 border transition-all cursor-pointer flex flex-col justify-between group ${
                          isAllSolved
                            ? "border-emerald-500/50 hover:border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]"
                            : "border-zinc-800/80 hover:border-emerald-500/40 hover:bg-[#12131a]"
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex justify-between items-start gap-2">
                            <span className="font-mono text-[10px] text-emerald-400 font-bold uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                              {ch.category}
                            </span>
                            <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                              {ch.points} PTS
                            </span>
                          </div>

                          <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-emerald-300 transition-colors font-sans">
                            {ch.title}
                          </h3>

                          <p className="text-xs text-zinc-400 font-sans line-clamp-3 leading-relaxed">
                            {ch.scenario}
                          </p>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            <span className="font-mono text-[10px] text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                              {ch.difficulty}
                            </span>
                            <span className="font-mono text-[10px] text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                              {ch.time}
                            </span>
                            <span className="font-mono text-[10px] text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                              {ch.questions.length} Questions
                            </span>
                            <span className="font-mono text-[10px] text-emerald-400/90 bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 rounded">
                              Evidence Included
                            </span>
                          </div>
                        </div>

                        <div className="pt-4 mt-4 border-t border-zinc-800/80 flex justify-between items-center text-xs font-mono">
                          <span className={isAllSolved ? "text-emerald-400 font-bold" : "text-zinc-500"}>
                            {isAllSolved ? "SOLVED (100%)" : `${chSolvedCount} / ${ch.questions.length} Solved`}
                          </span>
                          <span className="text-emerald-400 group-hover:translate-x-1 transition-transform">
                            Open Lab &amp; Writeup →
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Locked Phases 2 through 6 */}
            {(selectedPhase === "all" || selectedPhase.startsWith("phase-")) && (
              <section className="space-y-4 pt-4">
                <div className="flex justify-between items-baseline border-b border-zinc-800/60 pb-2">
                  <h2 className="text-lg font-bold text-zinc-400 font-[family-name:var(--font-share-tech)] uppercase tracking-wider flex items-center gap-2">
                    <span className="text-zinc-600 font-mono">//</span> Future Roadmap Expansion (Locked Tracks)
                  </h2>
                  <span className="text-xs font-mono text-zinc-500">Unlocks upon completing Phase 1</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {LOCKED_PHASES
                    .filter((lp) => selectedPhase === "all" || selectedPhase === `phase-${lp.phase}`)
                    .map((lp) => (
                      <div
                        key={lp.phase}
                        onClick={() => setSelectedLockedPhase(lp)}
                        className="p-6 rounded-2xl bg-[#0b0c10]/70 border border-zinc-800/60 hover:border-zinc-700 transition-all cursor-pointer flex flex-col justify-between opacity-80 hover:opacity-100 group"
                      >
                        <div className="space-y-3">
                          <div className="flex justify-between items-start gap-2">
                            <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                              Phase {lp.phase}
                            </span>
                            <span className="font-mono text-[10px] text-zinc-500 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
                              LOCKED
                            </span>
                          </div>

                          <h3 className="text-base font-bold text-zinc-200 group-hover:text-white transition-colors">
                            {lp.title}
                          </h3>

                          <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                            {lp.desc}
                          </p>

                          <div className="flex gap-2 font-mono text-[10px] text-zinc-500">
                            <span className="bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">{lp.duration}</span>
                            <span className="bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">{lp.labsCount}</span>
                          </div>
                        </div>

                        <div className="pt-4 mt-4 border-t border-zinc-800/60 flex justify-between items-center text-xs font-mono text-zinc-500 group-hover:text-zinc-300">
                          <span>Inspect Syllabus</span>
                          <span>↗</span>
                        </div>
                      </div>
                    ))}
                </div>
              </section>
            )}

          </div>
        )}

        {/* ========================================================================= */}
        {/* VIEW 2: DUAL-PANE CHALLENGE WORKSPACE                                    */}
        {/* ========================================================================= */}
        {activeChallenge && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Top Operational Bar: Back + View Modes */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-3 rounded-2xl bg-[#0e0e13]/90 border border-zinc-800/80">
              <button
                onClick={() => setActiveChallenge(null)}
                className="px-4 py-2 bg-zinc-900 text-zinc-300 border border-zinc-700 hover:border-emerald-500/50 hover:text-white rounded-xl transition-all font-mono text-xs flex items-center gap-2"
              >
                <span>←</span>
                <span>Return to All Challenges</span>
              </button>

              {/* Desktop View Switcher */}
              <div className="hidden lg:flex items-center gap-1.5 bg-black/60 p-1 rounded-xl border border-zinc-800 font-mono text-xs">
                <button
                  onClick={() => setActiveViewMode("split")}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                    activeViewMode === "split"
                      ? "bg-emerald-500 text-black font-bold shadow-[0_0_10px_rgba(16,185,129,0.3)]"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <span>⊞ Split View (Writeup + Lab)</span>
                </button>
                <button
                  onClick={() => setActiveViewMode("writeup")}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    activeViewMode === "writeup"
                      ? "bg-emerald-500 text-black font-bold shadow-[0_0_10px_rgba(16,185,129,0.3)]"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <span>📖 Full Walkthrough</span>
                </button>
                <button
                  onClick={() => setActiveViewMode("lab")}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    activeViewMode === "lab"
                      ? "bg-emerald-500 text-black font-bold shadow-[0_0_10px_rgba(16,185,129,0.3)]"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <span>⚡ Evidence &amp; Questions</span>
                </button>
              </div>

              {/* Mobile Tab Switcher */}
              <div className="flex lg:hidden w-full sm:w-auto items-center gap-1 bg-black/60 p-1 rounded-xl border border-zinc-800 font-mono text-xs">
                <button
                  onClick={() => setMobileActiveTab("writeup")}
                  className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-center ${
                    mobileActiveTab === "writeup"
                      ? "bg-emerald-500 text-black font-bold"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Walkthrough Writeup
                </button>
                <button
                  onClick={() => setMobileActiveTab("lab")}
                  className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-center ${
                    mobileActiveTab === "lab"
                      ? "bg-emerald-500 text-black font-bold"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Evidence &amp; Flags
                </button>
              </div>
            </div>

            {/* Main Dual-Column Grid */}
            <div className={`grid grid-cols-1 ${
              activeViewMode === "split" 
                ? "lg:grid-cols-12 gap-8 items-start" 
                : "grid-cols-1"
            }`}>

              {/* ================================================================= */}
              {/* LEFT COLUMN: FIELD MANUAL / WALKTHROUGH WRITEUP ("OUR WAY")       */}
              {/* ================================================================= */}
              {(activeViewMode === "writeup" || activeViewMode === "split" || (mobileActiveTab === "writeup" && "lg:block")) && (
                <div className={`${
                  activeViewMode === "split" ? "lg:col-span-7" : "w-full max-w-4xl mx-auto"
                } ${mobileActiveTab === "writeup" ? "block" : "hidden lg:block"} space-y-6`}>
                  
                  {/* Walkthrough Header Card */}
                  <div className="bg-[#0e0e13]/90 border border-zinc-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-xl space-y-3">
                    <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
                      <span className="font-bold">// OFFICIAL FIELD MANUAL &amp; WALKTHROUGH</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-white font-[family-name:var(--font-share-tech)]">
                      Investigation Walkthrough: {activeChallenge.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
                      Step-by-step forensic procedure, live terminal captures, photo evidence, and methodology breakdown written in our signature lab style.
                    </p>
                  </div>

                  {/* Step-by-Step Cards */}
                  <div className="space-y-6">
                    {activeChallenge.walkthroughSteps?.map((step, idx) => (
                      <article
                        key={idx}
                        className="bg-[#0e0e13]/90 border border-zinc-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-lg space-y-4 hover:border-zinc-700 transition-colors"
                      >
                        {/* Step Header */}
                        <div className="flex flex-wrap justify-between items-center gap-2 border-b border-zinc-800/60 pb-3">
                          <div className="flex items-center gap-2.5">
                            <span className="w-6 h-6 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-mono text-xs font-bold flex items-center justify-center">
                              {step.stepNum}
                            </span>
                            <h3 className="text-base sm:text-lg font-bold text-white font-sans">
                              {step.title}
                            </h3>
                          </div>
                          <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded uppercase font-bold">
                            {step.tag}
                          </span>
                        </div>

                        {/* Summary */}
                        {step.summary && (
                          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
                            {step.summary}
                          </p>
                        )}

                        {/* Terminal Commands & Live Outputs */}
                        {step.commands?.map((cItem, cIdx) => (
                          <div key={cIdx} className="space-y-2">
                            <div className="rounded-xl overflow-hidden border border-zinc-800 bg-black/90 font-mono text-xs">
                              <div className="flex justify-between items-center px-3.5 py-1.5 bg-zinc-900/90 border-b border-zinc-800 text-[10px] text-zinc-400">
                                <span>TERMINAL COMMAND</span>
                                <span className="text-emerald-400">PS5 / CMD</span>
                              </div>
                              <div className="p-3.5 text-emerald-400 overflow-x-auto select-all">
                                <code>{cItem.cmd}</code>
                              </div>
                            </div>

                            {cItem.output && (
                              <div className="rounded-xl overflow-hidden border border-zinc-800/80 bg-[#090a0f] font-mono text-[11px]">
                                <div className="px-3.5 py-1.5 bg-black/70 border-b border-zinc-800/60 text-[10px] text-zinc-500">
                                  LIVE TERMINAL TELEMETRY OUTPUT
                                </div>
                                <pre className="p-3.5 text-zinc-300 whitespace-pre overflow-x-auto leading-relaxed">
                                  {cItem.output}
                                </pre>
                              </div>
                            )}
                          </div>
                        ))}

                        {/* Step Notes / Forensic Analysis */}
                        {step.notes && step.notes.length > 0 && (
                          <div className="p-4 rounded-xl bg-black/40 border border-zinc-800/70 space-y-1.5">
                            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider font-bold block">
                              Forensic Analysis &amp; Findings:
                            </span>
                            <ul className="text-xs text-zinc-300 space-y-1 font-sans leading-relaxed list-disc list-inside">
                              {step.notes.map((n, nIdx) => (
                                <li key={nIdx} className="text-zinc-300">
                                  {n}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Embedded Step Photo Evidence with Lightbox */}
                        {step.image && (
                          <div className="space-y-1.5 pt-2">
                            <div
                              onClick={() => setSelectedImage({
                                id: step.stepNum,
                                file: step.image.file,
                                title: step.image.title,
                                desc: step.image.caption
                              })}
                              className="group relative rounded-xl overflow-hidden border border-zinc-800 bg-black/90 cursor-pointer hover:border-emerald-500/50 transition-all shadow-md"
                            >
                              <div className="h-48 sm:h-64 w-full flex items-center justify-center bg-zinc-950 overflow-hidden">
                                <img
                                  src={`/images/learn/${step.image.file}`}
                                  alt={step.image.title}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                              </div>
                              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-3">
                                <div className="flex justify-between items-center w-full">
                                  <div>
                                    <span className="text-xs font-mono font-bold text-white block">
                                      {step.image.title}
                                    </span>
                                    <span className="text-[11px] text-zinc-400 font-sans">
                                      {step.image.caption}
                                    </span>
                                  </div>
                                  <span className="text-[11px] font-mono text-emerald-400 bg-black/80 px-2 py-1 rounded border border-emerald-500/30 shrink-0 ml-2">
                                    Click to Enlarge ↗
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {/* ================================================================= */}
              {/* RIGHT COLUMN: EVIDENCE DOWNLOADS + SCENARIO + CTF QUESTIONS       */}
              {/* ================================================================= */}
              {(activeViewMode === "lab" || activeViewMode === "split" || (mobileActiveTab === "lab" && "lg:block")) && (
                <div className={`${
                  activeViewMode === "split" ? "lg:col-span-5" : "w-full max-w-4xl mx-auto"
                } ${mobileActiveTab === "lab" ? "block" : "hidden lg:block"} space-y-6`}>
                  
                  {/* EVIDENCE FILES DOWNLOAD VAULT CARD */}
                  <div className="bg-[#0e0e13]/90 border border-emerald-500/40 rounded-2xl p-6 backdrop-blur-xl shadow-[0_0_20px_rgba(16,185,129,0.08)] space-y-4">
                    <div className="flex justify-between items-center border-b border-zinc-800/80 pb-3">
                      <div>
                        <span className="font-mono text-[10px] text-emerald-400 uppercase tracking-widest font-bold block">
                          // EVIDENCE VAULT &amp; ARTIFACTS
                        </span>
                        <h3 className="text-base font-bold text-white font-[family-name:var(--font-share-tech)]">
                          Seized Evidence Files
                        </h3>
                      </div>
                      
                      {activeChallenge.evidencePackage?.zipPath && (
                        <a
                          href={activeChallenge.evidencePackage.zipPath}
                          download
                          className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-xs font-bold transition-all shadow-[0_0_12px_rgba(16,185,129,0.3)] flex items-center gap-1.5"
                        >
                          <span>↓</span>
                          <span>Download All (.zip)</span>
                        </a>
                      )}
                    </div>

                    <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                      Download the genuine challenge files to compute hashes or perform triage on your own terminal:
                    </p>

                    {/* Evidence Files List */}
                    <div className="space-y-2">
                      {activeChallenge.evidencePackage?.files?.map((f, fIdx) => (
                        <div
                          key={fIdx}
                          className="p-3 rounded-xl bg-black/60 border border-zinc-800/80 hover:border-zinc-700 transition-all flex flex-col gap-2"
                        >
                          <div className="flex justify-between items-start gap-2">
                            <div className="min-w-0">
                              <span className="font-mono text-xs font-bold text-emerald-400 block truncate">
                                {f.name}
                              </span>
                              <span className="text-[11px] text-zinc-500 block truncate">
                                {f.desc}
                              </span>
                            </div>
                            <span className="font-mono text-[10px] text-zinc-400 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded shrink-0">
                              {f.size}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 pt-1 border-t border-zinc-900">
                            {f.path.startsWith("http") ? (
                              <a
                                href={f.path}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white font-mono text-[11px] transition-colors border border-zinc-800"
                              >
                                Open External URL ↗
                              </a>
                            ) : (
                              <a
                                href={f.path}
                                download
                                className="px-2.5 py-1 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-mono text-[11px] transition-colors flex items-center gap-1"
                              >
                                <span>↓</span>
                                <span>Download File</span>
                              </a>
                            )}

                            {f.preview && (
                              <button
                                onClick={() => setPreviewFile(f)}
                                className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 font-mono text-[11px] transition-colors border border-zinc-800"
                              >
                                Preview Content
                              </button>
                            )}

                            {f.preview && (
                              <button
                                onClick={() => handleCopyRaw(f)}
                                className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-cyan-400 font-mono text-[11px] transition-colors border border-zinc-800 ml-auto"
                              >
                                {copiedFile === f.name ? "Copied!" : "Copy"}
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* SCENARIO BRIEFING CARD */}
                  <div className="bg-[#0e0e13]/90 border border-zinc-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-lg space-y-4">
                    <div className="flex justify-between items-start gap-2 border-b border-zinc-800/80 pb-3">
                      <div>
                        <span className="font-mono text-[10px] text-cyan-400 uppercase tracking-widest font-bold block">
                          // MISSION BRIEFING &amp; CHAIN OF CUSTODY
                        </span>
                        <h3 className="text-base font-bold text-white font-[family-name:var(--font-share-tech)]">
                          Incident Scenario
                        </h3>
                      </div>
                      <span className="font-mono text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg font-bold">
                        {activeChallenge.points} PTS
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed">
                      {activeChallenge.scenario}
                    </p>

                    {/* Case Telemetry Pill Grid */}
                    {activeChallenge.caseDetails && (
                      <div className="grid grid-cols-2 gap-2 font-mono text-[11px] pt-1">
                        <div className="p-2.5 rounded-lg bg-black/60 border border-zinc-800/80">
                          <span className="text-zinc-500 block text-[9px] uppercase">CASE NUMBER</span>
                          <span className="text-zinc-200 font-bold">{activeChallenge.caseDetails.caseNum}</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-black/60 border border-zinc-800/80">
                          <span className="text-zinc-500 block text-[9px] uppercase">TARGET ASSET</span>
                          <span className="text-zinc-200 font-bold truncate block">{activeChallenge.caseDetails.target}</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-black/60 border border-zinc-800/80">
                          <span className="text-zinc-500 block text-[9px] uppercase">OFFICER / INTAKE</span>
                          <span className="text-zinc-200 font-bold truncate block">{activeChallenge.caseDetails.officer}</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-black/60 border border-zinc-800/80">
                          <span className="text-zinc-500 block text-[9px] uppercase">DATE COLLECTED</span>
                          <span className="text-zinc-200 font-bold">{activeChallenge.caseDetails.date}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* OPERATIONAL QUESTIONS & FLAG SUBMISSION CARDS */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-baseline border-b border-zinc-800/60 pb-2">
                      <h3 className="text-base font-bold text-white font-[family-name:var(--font-share-tech)] uppercase tracking-wider flex items-center gap-2">
                        <span className="text-emerald-400 font-mono">//</span> Operational Flag Questions
                      </h3>
                      <span className="text-xs font-mono text-zinc-400">
                        {activeChallenge.questions.filter((q) => progress.solved && progress.solved[q.id]).length} / {activeChallenge.questions.length} Solved
                      </span>
                    </div>

                    <div className="space-y-3">
                      {activeChallenge.questions.map((q) => {
                        const isSolved = !!(progress.solved && progress.solved[q.id]);
                        const qFeedback = feedback[q.id];
                        const isHintVisible = !!visibleHints[q.id];

                        return (
                          <div
                            key={q.id}
                            className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                              isSolved
                                ? "bg-black/50 border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.06)]"
                                : "bg-[#0e0e13]/90 border-zinc-800/80 hover:border-zinc-700"
                            }`}
                          >
                            <div className="flex justify-between items-start gap-2 mb-2">
                              <span className="font-mono text-xs font-bold text-emerald-400">
                                QUESTION {q.id}
                              </span>
                              <span className="font-mono text-[11px] font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded">
                                +{q.points} PTS
                              </span>
                            </div>

                            <p className="text-xs sm:text-sm font-sans text-white mb-3 leading-relaxed">
                              {q.text}
                            </p>

                            <div className="flex flex-wrap items-center gap-2">
                              <input
                                type="text"
                                value={isSolved ? "[FLAG VERIFIED]" : inputValues[q.id] || ""}
                                disabled={isSolved}
                                onChange={(e) => setInputValues({ ...inputValues, [q.id]: e.target.value })}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter" && !isSolved) {
                                    handleAnswerSubmit(q.id);
                                  }
                                }}
                                placeholder={isSolved ? "SOLVED" : "Enter flag / answer..."}
                                className="flex-1 min-w-[180px] px-3.5 py-2 rounded-xl bg-black/70 border border-zinc-800 focus:border-emerald-500/70 text-white font-mono text-xs outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                              />

                              <button
                                onClick={() => handleAnswerSubmit(q.id)}
                                disabled={isSolved}
                                className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all ${
                                  isSolved
                                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-not-allowed"
                                    : "bg-emerald-500 text-black hover:bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.25)]"
                                }`}
                              >
                                {isSolved ? "SOLVED" : "SUBMIT"}
                              </button>

                              <button
                                onClick={() => setVisibleHints({ ...visibleHints, [q.id]: !isHintVisible })}
                                className="px-2.5 py-2 rounded-xl bg-zinc-900 text-zinc-400 hover:text-amber-300 border border-zinc-800 hover:border-amber-500/40 font-mono text-xs transition-all"
                                title="Show Hint"
                              >
                                ?
                              </button>
                            </div>

                            {/* Hint Dropdown */}
                            {isHintVisible && (
                              <div className="mt-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 font-mono text-xs text-amber-300 animate-fadeIn">
                                <strong>HINT:</strong> {q.hint}
                              </div>
                            )}

                            {/* Feedback Result */}
                            {qFeedback && (
                              <div
                                className={`mt-2.5 font-mono text-xs font-bold animate-fadeIn ${
                                  qFeedback.type === "success" ? "text-emerald-400" : "text-red-400"
                                }`}
                              >
                                {qFeedback.msg}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              )}

            </div>
          </div>
        )}

      </main>

      {/* ========================================================================= */}
      {/* MODAL 1: EVIDENCE RAW FILE PREVIEW DRAWER                                 */}
      {/* ========================================================================= */}
      {previewFile && (
        <div
          onClick={() => setPreviewFile(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#11141d] border border-zinc-700 rounded-2xl max-w-2xl w-full p-5 space-y-3 shadow-2xl relative"
          >
            <div className="flex justify-between items-start border-b border-zinc-800 pb-3">
              <div>
                <span className="font-mono text-[10px] text-emerald-400 font-bold uppercase tracking-wider block">
                  EVIDENCE RAW VIEWER // {previewFile.name}
                </span>
                <span className="text-xs text-zinc-400 font-sans">
                  {previewFile.desc} ({previewFile.size})
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopyRaw(previewFile)}
                  className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-mono text-xs border border-zinc-800"
                >
                  {copiedFile === previewFile.name ? "Copied!" : "Copy Raw"}
                </button>
                <button
                  onClick={() => setPreviewFile(null)}
                  className="text-zinc-400 hover:text-white font-mono text-base px-2 py-0.5 rounded-lg border border-zinc-800 hover:border-zinc-600"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-zinc-800 max-h-[60vh] bg-black/80 font-mono text-xs p-4 text-zinc-200 overflow-y-auto leading-relaxed select-all">
              <pre className="whitespace-pre-wrap">{previewFile.preview}</pre>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: IMAGE LIGHTBOX PREVIEW                                           */}
      {/* ========================================================================= */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#11141d] border border-zinc-700 rounded-2xl max-w-4xl w-full p-5 space-y-3 shadow-2xl relative"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="font-mono text-[10px] text-emerald-400 font-bold uppercase tracking-wider block">
                  IMAGE CAPTURE // {selectedImage.id || "TELEMETRY"}
                </span>
                <h4 className="text-base font-bold text-white font-sans mt-0.5">
                  {selectedImage.title}
                </h4>
                {selectedImage.desc && (
                  <p className="text-xs text-zinc-400 font-sans mt-0.5">
                    {selectedImage.desc}
                  </p>
                )}
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="text-zinc-400 hover:text-white font-mono text-lg px-2.5 py-1 rounded-lg border border-zinc-800 hover:border-zinc-600"
              >
                ✕
              </button>
            </div>

            <div className="rounded-xl overflow-hidden border border-zinc-800 max-h-[70vh] flex items-center justify-center bg-black/80 p-2">
              <img 
                src={`/images/learn/${selectedImage.file}`}
                alt={selectedImage.title}
                className="max-h-[65vh] w-auto object-contain rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 3: LOCKED PHASE SYLLABUS INSPECTION                                 */}
      {/* ========================================================================= */}
      {selectedLockedPhase && (
        <div
          onClick={() => setSelectedLockedPhase(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#11141d] border border-zinc-700 rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest font-bold">
                  Phase {selectedLockedPhase.phase} // CURRICULUM SYLLABUS
                </span>
                <h4 className="text-lg font-bold text-white font-sans mt-1">
                  {selectedLockedPhase.title}
                </h4>
              </div>
              <button
                onClick={() => setSelectedLockedPhase(null)}
                className="text-zinc-400 hover:text-white font-mono text-lg px-2 py-0.5 rounded-lg border border-zinc-800"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-zinc-300 font-sans leading-relaxed">
              {selectedLockedPhase.desc}
            </p>

            <div className="p-4 rounded-xl bg-black/60 border border-zinc-800/80 space-y-2">
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider font-bold block">
                Track Parameters:
              </span>
              <div className="flex gap-2 font-mono text-xs text-zinc-400">
                <span className="bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded">
                  Estimated: {selectedLockedPhase.duration}
                </span>
                <span className="bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded">
                  {selectedLockedPhase.labsCount}
                </span>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedLockedPhase(null)}
                className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl font-mono text-xs transition-colors"
              >
                Close Syllabus
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
