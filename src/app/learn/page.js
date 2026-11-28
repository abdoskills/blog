"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import CopyButton from "@/components/CopyButton";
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
/* DFIR CURRICULUM DATA WITH DETAILED FORENSIC WALKTHROUGHS                  */
/* ========================================================================= */
const CHALLENGES = [
  {
    id: 1,
    phase: 1,
    phaseName: "Fundamentals",
    title: "The Tampered Case File",
    category: "Hashing & Evidence Integrity",
    difficulty: "Beginner",
    points: 60,
    time: "30-45 min",
    tools: ["PowerShell", "certutil", "Get-FileHash", "Compare-Object"],
    scenario: "You are the on-call digital forensics analyst. An officer collected evidence this morning regarding suspicious activity on a finance workstation. Later, a second copy of the case file arrived at your lab - the officer claimed it is 'the same file, just re-printed and re-typed into the department system.' Before you can trust the submitted copy in court or proceed with chain-of-custody documentation, you must perform cryptographic verification to prove beyond reasonable doubt whether the submitted record matches the original seized copy byte-for-byte.",
    caseDetails: {
      caseNum: "2026-1148",
      target: "WKSTN-FIN-04 (Dell Latitude 5520, S/N 7HXK41)",
      officer: "Ofc. J. Reyes, badge #2207",
      date: "2026-11-19 09:14 UTC",
      witness: "Office manager reports machine was slow and fan was loud on 11/17 while primary accountant was on leave."
    },
    evidencePackage: {
      title: "101-TamperedCaseFile.zip",
      size: "2.10 KB",
      zipPath: "/evidence/challenge-01/evidence-package-ch1.zip",
      files: [
        {
          name: "sample_evidence_original.txt",
          size: "900 B",
          path: "/evidence/challenge-01/sample_evidence_original.txt",
          desc: "Original seized record collected from the crime scene",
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
          size: "900 B",
          path: "/evidence/challenge-01/sample_evidence_submitted.txt",
          desc: "Re-submitted copy delivered to the forensics intake",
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
          size: "66 B",
          path: "/evidence/challenge-01/known_good_hash.txt",
          desc: "Lab baseline SHA256 computed at initial evidence intake",
          preview: `44E29324B8FA8092F03F5B810D88E853B70511181CEE68821C2477051EB091FD`
        },
        {
          name: "WORKSHEET.txt",
          size: "836 B",
          path: "/evidence/challenge-01/WORKSHEET.txt",
          desc: "Investigation worksheet to record hashes and verdict",
          preview: `# WORKSHEET - Challenge 01 (fill this in)

Original MD5:    ________________________________________
Submitted MD5:   ________________________________________
Original SHA256: ________________________________________
Submitted SHA256:________________________________________
Conclusion:      [ ] authentic   [ ] tampered`
        }
      ]
    },
    questions: [
      {
        id: "1.1",
        num: "01",
        tag: "MD5 HASH",
        title: "Original Evidence MD5 Checksum",
        text: "What is the MD5 of sample_evidence_original.txt? (32 hex characters)",
        points: 10,
        answer: "be20e8fe15e8fa4c3bdd739f692b6473",
        answerHash: ["6aba44ffef3f47b26be9b0ae32fcedb476cf3fb19910e97757eb2b672fef51ec"],
        hint: "Run: certutil -hashfile sample_evidence_original.txt MD5",
        walkthrough: {
          stepNum: "01",
          heading: "Step 1: Get the Original File's Stamp (MD5)",
          paragraphs: [
            "How do computers check if a file was changed? They use a 'hash'.",
            "Think of a hash like running a file through a mathematical blender. No matter how long the text is, you get back a short, unique 32-letter code called an MD5 hash. If the file never changes, this code will ALWAYS be identical.",
            "Windows has a built-in tool called certutil that computes hashes instantly. Open PowerShell or Command Prompt in the evidence folder and run:"
          ],
          cmd: 'certutil -hashfile "sample_evidence_original.txt" MD5',
          output: `MD5 hash of sample_evidence_original.txt:
be20e8fe15e8fa4c3bdd739f692b6473
CertUtil: -hashfile command completed successfully.`,
          alternativeMethod: {
            title: "Quick PowerShell Alternative:",
            desc: "You can also use PowerShell's Get-FileHash command:",
            cmd: '(Get-FileHash "sample_evidence_original.txt" -Algorithm MD5).Hash.ToLower()'
          },
          forensicInsight: "This 32-character code is our baseline. It proves what the authentic original record looked like when first seized.",
          image: {
            file: "IMG-01.png",
            title: "certutil MD5 Execution",
            caption: "Running certutil -hashfile on the original case file."
          },
          keyFinding: "The original file's MD5 hash is be20e8fe15e8fa4c3bdd739f692b6473."
        }
      },
      {
        id: "1.2",
        num: "02",
        tag: "AVALANCHE EFFECT",
        title: "Submitted Copy MD5 Checksum",
        text: "What is the MD5 of sample_evidence_submitted.txt? (32 hex characters)",
        points: 10,
        answer: "4c1fdac5dd391dadb29b7e9592ce4f2a",
        answerHash: ["eabcf068e40fbf2766e64244089fed65349663095d14510457200b7881861e59"],
        hint: "Run certutil on sample_evidence_submitted.txt MD5",
        walkthrough: {
          stepNum: "02",
          heading: "Step 2: Hash the Submitted Copy (Did it change?)",
          paragraphs: [
            "Now let's test the second file ('submitted copy') that was sent to the lab.",
            "The officer claimed it's 'the exact same file, just re-printed.' If that's true, its hash MUST match the original (be20e8...). Let's run certutil on it:"
          ],
          cmd: 'certutil -hashfile "sample_evidence_submitted.txt" MD5',
          output: `MD5 hash of sample_evidence_submitted.txt:
4c1fdac5dd391dadb29b7e9592ce4f2a
CertUtil: -hashfile command completed successfully.`,
          explanation: "Look at the two codes side-by-side:",
          codeBlock: `Original : be20e8fe15e8fa4c3bdd739f692b6473
Submitted: 4c1fdac5dd391dadb29b7e9592ce4f2a
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^  COMPLETELY DIFFERENT!`,
          forensicInsight: "This is what investigators call the 'Avalanche Effect'. In cryptographic hashing, changing even a single letter, dot, or space completely scrambles the output. Even though both text files look almost identical to your eyes, the computer instantly proves they are NOT the same!",
          image: {
            file: "IMG-02.png",
            title: "Tamper Detection MISMATCH",
            caption: "Comparing MD5 outputs confirms immediate cryptographic divergence."
          },
          keyFinding: "The submitted file's MD5 hash is 4c1fdac5dd391dadb29b7e9592ce4f2a."
        }
      },
      {
        id: "1.3",
        num: "03",
        tag: "SHA-256",
        title: "Original Record SHA-256 (Court Standard)",
        text: "What is the SHA256 of the ORIGINAL file? (64 hex characters)",
        points: 10,
        answer: "44e29324b8fa8092f03f5b810d88e853b70511181cee68821c2477051eb091fd",
        answerHash: ["9d554c8a58f35864c499b60281dbf0c5e3ad609227e668db6063af32f0270629"],
        hint: "(Get-FileHash sample_evidence_original.txt -Algorithm SHA256).Hash",
        walkthrough: {
          stepNum: "03",
          heading: "Step 3: Calculating SHA-256 (The Modern Gold Standard)",
          paragraphs: [
            "Why do we need SHA-256 if we already have MD5?",
            "Simple: MD5 is older and shorter (32 characters). Over time, smart researchers figured out rare ways to create two different files that produce the same MD5 code. That means in court, a defense lawyer can challenge MD5.",
            "SHA-256 is longer (64 characters) and mathematically impossible to fake. That's why real digital forensic labs and judges require SHA-256.",
            "In PowerShell, calculate the SHA-256 of the original file with this 1-line command:"
          ],
          cmd: '(Get-FileHash "sample_evidence_original.txt" -Algorithm SHA256).Hash',
          output: `44E29324B8FA8092F03F5B810D88E853B70511181CEE68821C2477051EB091FD`,
          alternativeMethod: {
            title: "Classic Command Alternative:",
            desc: "You can also run certutil with SHA256 instead of MD5:",
            cmd: 'certutil -hashfile "sample_evidence_original.txt" SHA256'
          },
          forensicInsight: "Notice that SHA-256 is exactly 64 characters long. When you submit this in court, you give 100% mathematical certainty that this file was never modified.",
          image: {
            file: "IMG-04.png",
            title: "Modern Get-FileHash SHA256",
            caption: "PowerShell cmdlet executing SHA256 calculation for judicial proof."
          },
          keyFinding: "The original file's SHA-256 is 44e29324b8fa8092f03f5b810d88e853b70511181cee68821c2477051eb091fd."
        }
      },
      {
        id: "1.4",
        num: "04",
        tag: "BASELINE CHECK",
        title: "Cryptographic Identity Verification",
        text: "Do the two files have identical hashes? (yes/no)",
        points: 10,
        answer: "no",
        answerHash: ["9390298f3fb0c5b160498935d79cb139aef28e1c47358b4bbba61862b9c26e59"],
        hint: "Compare the computed hashes or check known_good_hash.txt",
        walkthrough: {
          stepNum: "04",
          heading: "Step 4: Putting the Three Codes Side-by-Side",
          paragraphs: [
            "When evidence arrives at a police lab, the officer saves an intake hash into known_good_hash.txt.",
            "Let's compare all three hashes together to see what happened:"
          ],
          cmd: 'Get-Content "known_good_hash.txt"',
          output: `44E29324B8FA8092F03F5B810D88E853B70511181CEE68821C2477051EB091FD`,
          explanation: "Now check the comparison table:",
          codeBlock: `[1] Lab's safe record : 44E29324B8FA8092F03F5B810D88E853B70511181CEE68821C2477051EB091FD
[2] Original file     : 44E29324B8FA8092F03F5B810D88E853B70511181CEE68821C2477051EB091FD  (MATCH!)
[3] Submitted copy    : C8A00517B8C8F9D520839C35582D5E4DCF12F1C56F0CE494349785BB5AD81E8B  (MISMATCH!)`,
          forensicInsight: "The answer is clear: the two files do NOT have identical hashes. The original file is authentic, but the submitted copy was definitely modified.",
          keyFinding: "Do the two files match? The answer is 'no'."
        }
      },
      {
        id: "1.5",
        num: "05",
        tag: "DIFF RECON",
        title: "Altered Chain of Custody Location",
        text: "The tampered copy claims evidence was moved to shelf number...? (one digit)",
        points: 10,
        answer: "5",
        answerHash: ["ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d"],
        hint: "Compare-Object (Get-Content file1) (Get-Content file2)",
        walkthrough: {
          stepNum: "05",
          heading: "Step 5: Find Exactly What Changed (PowerShell Diff)",
          paragraphs: [
            "We know the submitted file was changed, but WHAT was changed?",
            "You don't need to read hundreds of words with your eyes. PowerShell has a tool called Compare-Object that shows ONLY the lines that are different between two files:"
          ],
          cmd: 'Compare-Object (Get-Content "sample_evidence_original.txt") (Get-Content "sample_evidence_submitted.txt")',
          output: `InputObject                                          SideIndicator
-----------                                          -------------
09:41  Transported to evidence locker B, shelf 5 - Reyes    =>
09:41  Transported to evidence locker B, shelf 4 - Reyes    <=`,
          explanation: "Look at the arrows on the right (SideIndicator):",
          codeBlock: `<= means: this line only exists in the ORIGINAL file  (shelf 4)
=> means: this line only exists in the SUBMITTED file (shelf 5)`,
          forensicInsight: "Look at line 26 under Chain of Custody: Someone secretly changed the evidence locker shelf from 4 to 5! In real life, if an officer lies about where evidence was kept, the entire case gets thrown out in court. One single digit destroyed the case.",
          image: {
            file: "IMG-03.png",
            title: "Compare-Object Caught The Change",
            caption: "PowerShell Compare-Object isolating the single character modification."
          },
          keyFinding: "The tampered file claims evidence was moved to shelf 5."
        }
      },
      {
        id: "1.6",
        num: "06",
        tag: "VERDICT",
        title: "Final Forensic Case Verdict",
        text: "Verdict: the submitted copy is authentic or tampered? (one word)",
        points: 10,
        answer: "tampered",
        answerHash: ["d121be3103007b41edf96f8262925f8c7d61894afe9a041843b631f69445bc57"],
        hint: "The cryptographic mismatch and altered shelf prove tampering.",
        walkthrough: {
          stepNum: "06",
          heading: "Step 6: Render Your Official Verdict",
          paragraphs: [
            "Your lead investigator asks for your final report:",
            "  1. The hashes completely failed to match.",
            "  2. The shelf number in the Chain of Custody log was altered from 4 to 5.",
            "Therefore, the submitted copy is not authentic — it was tampered with!"
          ],
          cmd: '# Official conclusion: TAMPERED',
          output: `[+] FORENSIC SUMMARY:
    Original Record  : be20e8fe15e8fa4c3bdd739f692b6473 (Authentic)
    Submitted Record : 4c1fdac5dd391dadb29b7e9592ce4f2a (Mismatched)
    Discrepancy Line : Changed "shelf 4" to "shelf 5"
    Official Verdict : TAMPERED`,
          forensicInsight: "Never trust 'it's the same file' without checking the hash. The hash never lies.",
          image: {
            file: "IMG-05.png",
            title: "Chain of Custody Legal Architecture",
            caption: "Core forensic architecture poster demonstrating evidentiary custody and integrity."
          },
          keyFinding: "The final verdict is 'tampered'."
        }
      }
    ],
    debrief: {
      mapTitle: "Investigation Roadmap // Cryptographic Integrity Workflow",
      map: [
        {
          step: "01",
          phase: "Evidence Ingestion",
          title: "Seizure & Intake Logging",
          desc: "Receive seized workstation record TE-33891 from Ofc. Reyes; establish initial intake log.",
          badge: "CUSTODY"
        },
        {
          step: "02",
          phase: "Cryptographic Fingerprinting",
          title: "Baseline MD5 & SHA-256 Generation",
          desc: "Execute certutil and Get-FileHash against original sample to compute mathematically unforgeable hashes.",
          badge: "HASHING"
        },
        {
          step: "03",
          phase: "Submitted Record Ingestion",
          title: "Intake Hash of Re-Typed Copy",
          desc: "Calculate hashes for the submitted copy claimed to be 'the same file, just re-printed'.",
          badge: "PARITY"
        },
        {
          step: "04",
          phase: "Cryptographic Cross-Check",
          title: "known_good_hash.txt Verification",
          desc: "Audit computed values against baseline reference. Spot immediate SHA-256 digest mismatch.",
          badge: "VERIFY"
        },
        {
          step: "05",
          phase: "Differential Forensics",
          title: "PowerShell Compare-Object Diffing",
          desc: "Run Compare-Object to isolate the exact modified line without manually reading hundreds of words.",
          badge: "DIFF RECON"
        },
        {
          step: "06",
          phase: "Judicial Determination",
          title: "Tampering Verdict & Report",
          desc: "Formulate official case conclusion: 'tampered' (shelf 4 altered to shelf 5); chain of custody broken.",
          badge: "VERDICT"
        }
      ],
      whatYouLearned: [
        {
          concept: "The Avalanche Effect in Cryptographic Hashing",
          detail: "Even if 99.9% of a file's characters remain identical, altering a single digit (changing 'shelf 4' to 'shelf 5') causes a violent, non-linear cascade that scrambles every bit of the SHA-256 output. Visual inspection is useless in forensics; cryptographic hashes never lie."
        },
        {
          concept: "Why Courts Require SHA-256 Over MD5",
          detail: "While MD5 is fast and historically famous, it suffered practical collision attacks where attackers can craft two different files with identical MD5 values. Modern judicial standards and SOC procedures mandate SHA-256 (64 hex characters) for uncontestable proof of integrity."
        },
        {
          concept: "Chain of Custody as a Legal Foundation",
          detail: "A technical exploit or evidence file is completely useless in court if the chain of custody is broken. Falsifying or modifying the location where evidence was stored (e.g., shelf 4 vs shelf 5) destroys evidentiary admissibility and causes cases to be dismissed."
        },
        {
          concept: "Automated Evidence Diffing in PowerShell",
          detail: "Forensic analysts rarely open text editors to eyeball differences. Using Compare-Object with SideIndicator arrows ('<=' for original reference, '=>' for submitted variation) pinpoints alterations in milliseconds."
        }
      ],
      cheatSheet: [
        {
          label: "Compute SHA-256 Hash (PowerShell)",
          cmd: 'Get-FileHash -Algorithm SHA256 "sample_evidence_original.txt"',
          comment: "Modern 64-hex NIST-approved cryptographic signature"
        },
        {
          label: "Compute MD5 Hash (PowerShell)",
          cmd: 'Get-FileHash -Algorithm MD5 "sample_evidence_original.txt"',
          comment: "Fast 32-hex checksum for legacy verification"
        },
        {
          label: "Compute SHA-256 Hash (certutil / CMD)",
          cmd: 'certutil -hashfile "sample_evidence_original.txt" SHA256',
          comment: "Native Windows binary utility without needing PowerShell"
        },
        {
          label: "Compute MD5 Hash (certutil / CMD)",
          cmd: 'certutil -hashfile "sample_evidence_submitted.txt" MD5',
          comment: "Built-in utility for submitted copy triage"
        },
        {
          label: "Automated Line-by-Line File Diff (PowerShell)",
          cmd: 'Compare-Object (Get-Content "sample_evidence_original.txt") (Get-Content "sample_evidence_submitted.txt")',
          comment: "Isolates discrepancy lines with <= and => side indicators"
        },
        {
          label: "One-Liner Parity Boolean Matcher",
          cmd: '(Get-FileHash "sample_evidence_original.txt" -Algorithm SHA256).Hash -eq (Get-Content "known_good_hash.txt").Trim()',
          comment: "Returns True if authentic or False if altered"
        }
      ]
    }
  },
  {
    id: 2,
    phase: 1,
    phaseName: "Fundamentals",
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
      date: "2026-11-20 11:30 UTC",
      witness: "Seized from workstation during search warrant execution."
    },
    evidencePackage: {
      title: "FTK-Imager-Reference-Package.zip",
      size: "External Tool",
      zipPath: "https://www.exterro.com/ftk-imager",
      files: [
        {
          name: "FTK-Imager-Lite.url",
          size: "Official Download",
          path: "https://www.exterro.com/ftk-imager",
          desc: "Official Exterro FTK Imager Lite download link (free registration)",
          preview: `FTK Imager Lite - Industry Standard Forensic Imaging Tool
Official download: https://www.exterro.com/ftk-imager`
        },
        {
          name: "WORKSHEET-02.txt",
          size: "620 B",
          path: "/evidence/challenge-01/WORKSHEET.txt",
          desc: "Imaging worksheet to log acquisition format, MD5, and verification parity",
          preview: `# WORKSHEET - Challenge 02: Forensic Imaging

Target Media: Physical Drive
Format Created: [ ] Raw (dd)   [ ] E01 (EnCase)
Acquisition Hash: ______________________________
Verification Hash: ______________________________
Match? [ ] YES   [ ] NO`
        }
      ]
    },
    questions: [
      {
        id: "2.1",
        num: "01",
        tag: "E01 FORMAT",
        title: "Forensic Container Format Selection",
        text: "Which image format embeds case metadata + compression + CRC? (dd or e01)",
        points: 10,
        answer: "e01",
        answerHash: ["5680c373a7a51a8e887876c4b0eea411c3e8b6a04b9b613d17150f3cfa2ae9ae"],
        hint: "The forensic standard Expert Witness Format.",
        walkthrough: {
          stepNum: "01",
          heading: "Step 1: Choosing Image Format (dd vs E01)",
          paragraphs: [
            "Think of copying a suspect's flash drive like photocopying a diary:",
            "  - Raw 'dd' format: Just the loose copied pages. Nothing on the cover, no notes, and no compression.",
            "  - 'E01' (Expert Witness Format): Puts those copied pages inside a sealed binder. On the cover, it bakes your name, the case number, and acquisition date right into the file. It also zips it so it takes less space, and adds CRC error-checks to prevent corruption."
          ],
          forensicInsight: "Because E01 keeps all case notes and proof inside the file, professional forensic labs and courts prefer E01.",
          image: {
            file: "IMG-09.png",
            title: "dd vs E01 Architectural Comparison",
            caption: "Raw bit-stream vs Expert Witness Format (E01) container features."
          },
          keyFinding: "The format that includes case metadata, compression, and CRC is 'e01'."
        }
      },
      {
        id: "2.2",
        num: "02",
        tag: "RAW DD",
        title: "Bit-for-Bit Raw Clone Format",
        text: "Which format is a raw bit-for-bit copy with no metadata? (dd or e01)",
        points: 10,
        answer: "dd",
        answerHash: ["9b7ecc6eeb83abf9ade10fe38865df4499be3568dcc507ae2ec3b44989cb0093"],
        hint: "The classic Unix clone utility format (two letters).",
        walkthrough: {
          stepNum: "02",
          heading: "Step 2: Understanding the Raw (dd) Clone",
          paragraphs: [
            "The simplest disk image format is 'dd' (named after the old Unix command 'dataset definition').",
            "It copies every single sector from sector 0 to the very last sector with zero extra wrappers, no case notes, and no compression. It is simple and works everywhere, but has no metadata inside."
          ],
          keyFinding: "The raw bit-for-bit format without any metadata is 'dd'."
        }
      },
      {
        id: "2.3",
        num: "03",
        tag: "TOOL",
        title: "Primary Forensic Acquisition Software",
        text: "What free tool did you use to create the image? (two words)",
        points: 10,
        answer: "ftk imager",
        answerHash: [
          "885e37788239ae954a458d23bb2dc0da35a33f71fccc05812af015e72230ac8c",
          "885e37788239ae954a458d23bb2dc0da35a33f71fccc05812af015e72230ac8"
        ],
        hint: "Exterro makes this free industry-standard tool.",
        walkthrough: {
          stepNum: "03",
          heading: "Step 3: The Golden Free Tool (FTK Imager)",
          paragraphs: [
            "If you plug a suspect's USB drive into Windows normally, Windows secretly touches the drive, updating file timestamps and writing hidden files! That can ruin your evidence.",
            "To prevent that, investigators use FTK Imager by Exterro. It is free, trusted worldwide, and opens drives in strict read-only mode so the original drive stays 100% clean."
          ],
          image: {
            file: "IMG-06.png",
            title: "FTK Imager Main Interface",
            caption: "Navigating the Evidence Tree, File List, and Hexadecimal Viewer."
          },
          keyFinding: "The free acquisition software is 'ftk imager'."
        }
      },
      {
        id: "2.4",
        num: "04",
        tag: "INTEGRITY",
        title: "Forensic Admissibility Proof",
        text: "What must match between acquisition and your own verification to prove integrity? (one word)",
        points: 10,
        answer: "hash",
        answerHash: ["d04b98f48e8f8bcc15c6ae5ac050801cd6dcfd428fb5f9e65c4e16e7807340fa"],
        hint: "The central cryptographic checksum theme.",
        walkthrough: {
          stepNum: "04",
          heading: "Step 4: Proving Your Copy is 100% Perfect",
          paragraphs: [
            "How do you prove in court that your digital copy is a faithful replica of the suspect's USB drive?",
            "FTK Imager calculates a hash when it reads the physical drive (Acquisition Hash). Then it calculates the hash of the image file on your computer (Verification Hash).",
            "If both hashes match, you have mathematical proof that not a single bit was lost or altered."
          ],
          image: {
            file: "IMG-08.png",
            title: "End-of-Imaging Hash Report",
            caption: "FTK Imager verification report displaying matching acquisition and verification hashes."
          },
          keyFinding: "What must match between acquisition and verification is the 'hash'."
        }
      }
    ],
    debrief: {
      mapTitle: "Investigation Roadmap // Forensic Acquisition Workflow",
      map: [
        {
          step: "01",
          phase: "Evidence Seizure",
          title: "Physical Media Bagging & Isolation",
          desc: "Seize suspect physical USB flash drive; bag in Faraday / anti-static tamper-evident pouch.",
          badge: "SEIZURE"
        },
        {
          step: "02",
          phase: "Host Contamination Safeguard",
          title: "Hardware / Software Write-Blocking",
          desc: "Engage hardware write-blocker or set StorageDevicePolicies WriteProtect to 1 to block OS writes.",
          badge: "WRITE-BLOCK"
        },
        {
          step: "03",
          phase: "Container Format Architecture",
          title: "Container Decision: dd vs E01",
          desc: "Select Expert Witness Format (E01) over raw dd to embed case notes, compression, and CRC check blocks.",
          badge: "FORMAT"
        },
        {
          step: "04",
          phase: "Bit-Stream Acquisition",
          title: "FTK Imager Forensic Imaging",
          desc: "Execute bit-for-bit physical disk copy via FTK Imager Lite, specifying case parameters and compression.",
          badge: "ACQUISITION"
        },
        {
          step: "05",
          phase: "Dual Hash Verification",
          title: "Acquisition vs Verification Parity",
          desc: "Generate Acquisition Hash while reading media; compute Verification Hash while writing image container.",
          badge: "VERIFICATION"
        },
        {
          step: "06",
          phase: "Parity Signoff & Case Dossier",
          title: "Verification Report & Chain-of-Custody",
          desc: "Audit image report: 0 bad sectors, matching MD5/SHA-1 hashes, and lock image in digital locker.",
          badge: "ADMISSIBLE"
        }
      ],
      whatYouLearned: [
        {
          concept: "The Cardinal Rule: Never Touch Original Evidence",
          detail: "Forensic investigators never mount, inspect, or carve the original seized physical storage media. A bit-stream clone is created immediately, the physical drive is sealed in an evidence vault, and all testing is conducted on forensic duplicates."
        },
        {
          concept: "Silent Contamination by Operating Systems",
          detail: "Plugging an unprotected USB stick into modern Windows automatically writes System Volume Information, updates NTFS volume journal dirty bits, and mutates directory timestamps. Hardware write-blockers intercept SCSI write commands to prevent silent evidence spoliation."
        },
        {
          concept: "Why Industry Prefers E01 (Expert Witness Format)",
          detail: "Raw 'dd' files are just loose binary bits without metadata. E01 wraps the bit-stream in an authenticated container containing investigator names, case numbers, hardware serials, zlib compression, and 64KB CRC checksum blocks to detect bit-rot."
        },
        {
          concept: "The Mathematical Meaning of Dual Verification",
          detail: "FTK Imager calculates two distinct hashes: one while reading from the source media (Acquisition Hash) and another while reading the saved image file (Verification Hash). If both match, you have mathematical proof that zero bits were lost, added, or modified."
        }
      ],
      cheatSheet: [
        {
          label: "FTK Imager Acquisition Workflow",
          cmd: "File -> Create Disk Image -> Source: Physical Drive -> Select Target -> Add Destination",
          comment: "Official GUI acquisition sequence in FTK Imager Lite"
        },
        {
          label: "E01 Container Configuration",
          cmd: "Destination: E01 -> Case: 2026-1152 -> Compression: 6 -> Fragment Size: 2048 MB",
          comment: "Industry-standard forensic image parameters"
        },
        {
          label: "Verify Forensic Image Integrity (PowerShell)",
          cmd: 'Get-FileHash -Algorithm SHA256 "SanDisk_Cruzer_16GB.E01"',
          comment: "Computes SHA-256 of the generated E01 container"
        },
        {
          label: "Linux dc3dd DoD-Compliant Bit-Stream Command",
          cmd: "dc3dd if=/dev/sdb of=evidence.dd hash=sha256 log=acquisition.log",
          comment: "Forensic dd variant with on-the-fly hashing and progress monitoring"
        },
        {
          label: "Direct Parity Verification One-Liner",
          cmd: '$img = (Get-FileHash "evidence.E01").Hash; $ref = (Get-Content "hash.txt").Trim(); $img -eq $ref',
          comment: "Returns True if image exactly matches acquisition baseline"
        }
      ]
    }
  },
  {
    id: 3,
    phase: 1,
    phaseName: "Fundamentals",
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
      date: "2026-11-21 14:00 UTC",
      witness: "Seized Windows system disk subject to unauthorized access investigation."
    },
    evidencePackage: {
      title: "NIST-CFReDs-Archive-Reference.zip",
      size: "Public Repository",
      zipPath: "https://cfreds.nist.gov/",
      files: [
        {
          name: "CFReDs-Archive.url",
          size: "Public Image",
          path: "https://cfreds.nist.gov/",
          desc: "NIST Computer Forensic Reference Datasets repository",
          preview: `NIST CFReDs: https://cfreds.nist.gov/
Public repository of benchmark forensic disk images.`
        },
        {
          name: "WORKSHEET-recon.txt",
          size: "1.2 KB",
          path: "/evidence/challenge-03/WORKSHEET-recon.txt",
          desc: "Triage recon worksheet covering filesystem, users, and persistence spots",
          preview: `# WORKSHEET - Challenge 03: Filesystem Recon
Filesystem type: NTFS
User profiles: ...
Startup folder artifacts: ...`
        }
      ]
    },
    questions: [
      {
        id: "3.1",
        num: "01",
        tag: "NTFS $MFT",
        title: "Master File Table Root Metadata File",
        text: "Master File Table - what is the exact name of this NTFS metadata file at disk root?",
        points: 10,
        answer: "$mft",
        answerHash: ["74f81ce967f0c27fadd10260f59b41ca5f7b91e62b0c9efa848cfec149286d0c"],
        hint: "Starts with a dollar sign symbol ($...).",
        walkthrough: {
          stepNum: "01",
          heading: "Step 1: The Master Table of Contents ($MFT)",
          paragraphs: [
            "On Windows NTFS hard drives, how does Windows know where every file lives?",
            "It uses a special hidden file at the root of the disk called $MFT (Master File Table). Think of $MFT like the index of a giant library. Every single file that exists — and even files that were recently deleted — has a 1024-byte record inside $MFT describing its name, size, timestamps, and location on disk."
          ],
          image: {
            file: "IMG-10.png",
            title: "Evidence Tree Recon in FTK Imager",
            caption: "Navigating partition structures, Windows system folders, and root metadata."
          },
          keyFinding: "The root metadata file name is '$mft'."
        }
      },
      {
        id: "3.2",
        num: "02",
        tag: "REGISTRY HIVES",
        title: "Windows Registry Hives Directory",
        text: "Which folder under Windows\\System32 holds the registry hives (SAM, SYSTEM...)?",
        points: 10,
        answer: "config",
        answerHash: ["b79606fb3afea5bd1609ed40b622142f1c98125abcfe89a76a661b0e8e343910"],
        hint: "Windows\\System32\\...",
        walkthrough: {
          stepNum: "02",
          heading: "Step 2: Finding Windows Registry Hives (config)",
          paragraphs: [
            "The Windows Registry stores user accounts, passwords, connected USB drives, and software settings.",
            "When analyzing an offline disk image, all the main registry files (SAM, SYSTEM, SOFTWARE, SECURITY) are stored in one specific folder: Windows\\System32\\config."
          ],
          keyFinding: "The registry hives live in the 'config' folder."
        }
      },
      {
        id: "3.3",
        num: "03",
        tag: "PREFETCH",
        title: "Program Execution Evidence (.pf)",
        text: "Which folder contains program-execution evidence (.pf files)?",
        points: 10,
        answer: "prefetch",
        answerHash: ["4653c580b63bba1b5cd175c99bd2f3dbc73ec41694bc304be2e41e1f05bb81cd"],
        hint: "Pre-loads application memory for faster execution.",
        walkthrough: {
          stepNum: "03",
          heading: "Step 3: Proving What Programs Were Run (Prefetch)",
          paragraphs: [
            "If a suspect says: 'I never ran that hacking tool or opened that file', how do you prove they're lying?",
            "Windows automatically creates Prefetch files (.pf) in C:\\Windows\\Prefetch whenever any program is launched so it loads faster next time. Each file records the app name, how many times it was opened, and the exact timestamps when it was run!"
          ],
          keyFinding: "The program execution evidence folder is 'prefetch'."
        }
      },
      {
        id: "3.4",
        num: "04",
        tag: "USERS",
        title: "User Profile Directory Root",
        text: "Parent folder of all user profiles on modern Windows?",
        points: 10,
        answer: "users",
        answerHash: ["7dfb4cf67742cb0660305e56ef816c53fcec892cae7f6ee39b75f34e659d672c"],
        hint: "C:\\<folder_name>\\username",
        walkthrough: {
          stepNum: "04",
          heading: "Step 4: Locating User Accounts (Users)",
          paragraphs: [
            "Every person who logs into Windows gets their own profile with their desktop, downloads, and Chrome history.",
            "On modern Windows (Vista, 7, 8, 10, 11), all these profiles are stored under C:\\Users."
          ],
          keyFinding: "The parent folder for all user profiles is 'users'."
        }
      },
      {
        id: "3.5",
        num: "05",
        tag: "PERSISTENCE",
        title: "Classic Autorun Persistence Folder",
        text: "Which startup folder is a classic persistence location? (one word)",
        points: 10,
        answer: "startup",
        answerHash: ["8e7e3ff9c84fb08d79d6544ae6803a0a68df5677ca4ea055db6d4f8cca09c768"],
        hint: "Auto-runs applications upon login.",
        walkthrough: {
          stepNum: "05",
          heading: "Step 5: Catching Auto-Run Malware (Startup)",
          paragraphs: [
            "When an attacker infects a PC, they want their malware to turn back on every time the computer reboots.",
            "The simplest place to hide is dropping a shortcut in the 'Startup' folder. Anything placed there automatically launches whenever the user logs in."
          ],
          keyFinding: "The classic auto-run folder is 'startup'."
        }
      }
    ],
    debrief: {
      mapTitle: "Investigation Roadmap // Filesystem Reconnaissance Pipeline",
      map: [
        {
          step: "01",
          phase: "Forensic Mounting",
          title: "Read-Only Image Attachment",
          desc: "Mount forensic disk image into FTK Imager / Autopsy using read-only loopback; verify partition table.",
          badge: "MOUNT"
        },
        {
          step: "02",
          phase: "Filesystem Foundation",
          title: "NTFS $MFT Metadata Inspection",
          desc: "Extract Master File Table ($MFT) at volume root; review 1024-byte record entries for active & deleted files.",
          badge: "$MFT"
        },
        {
          step: "03",
          phase: "OS Core Configuration",
          title: "Registry Hives Triage (System32\\config)",
          desc: "Acquire SAM (users/passwords), SYSTEM (hardware/services), and SOFTWARE (installed apps) hives.",
          badge: "REGISTRY"
        },
        {
          step: "04",
          phase: "Execution Attribution",
          title: "Windows Prefetch (.pf) Triage",
          desc: "Carve C:\\Windows\\Prefetch to establish incontestable proof of program launch times and execution frequencies.",
          badge: "PREFETCH"
        },
        {
          step: "05",
          phase: "Identity & Profiles",
          title: "User Profile Directory Enumeration",
          desc: "Audit C:\\Users\\ to discover local accounts, profile creation timestamps, and suspect staging folders.",
          badge: "PROFILES"
        },
        {
          step: "06",
          phase: "Persistence Discovery",
          title: "Startup & Run Key Inspection",
          desc: "Audit Startup folders and Run/RunOnce registry keys to catch auto-launching malware payloads.",
          badge: "PERSISTENCE"
        }
      ],
      whatYouLearned: [
        {
          concept: "The Architecture of the Master File Table ($MFT)",
          detail: "On NTFS volumes, $MFT is the heartbeat of all forensic investigations. Every file and folder occupies a 1024-byte record containing $STANDARD_INFORMATION (outer timestamps) and $FILE_NAME (inner timestamps), allowing analysts to detect timestomping and recover deleted files."
        },
        {
          concept: "Offline Windows Registry Hives Architecture",
          detail: "Analyzing a live registry can cause lockouts. Offline triage extracts hives from C:\\Windows\\System32\\config\\ (SAM, SYSTEM, SOFTWARE, SECURITY) and C:\\Users\\<Username>\\NTUSER.DAT to reconstruct user activity without alerting malware."
        },
        {
          concept: "Prefetch (.pf) as the Ultimate Execution Proof",
          detail: "Attackers often delete malware from the desktop, but forget Windows Prefetch. Each .pf file in C:\\Windows\\Prefetch\\ contains the process name, hash, total run count, and up to 8 historical execution timestamps along with loaded DLL lists."
        },
        {
          concept: "Persistence Mechanics & Attack Staging",
          detail: "Threat actors seek survivability across system restarts. Checking startup directories (AppData\\Roaming\\Microsoft\\Windows\\Start Menu\\Programs\\Startup) and Run keys is a fast triage win before launching into deeper memory analysis."
        }
      ],
      cheatSheet: [
        {
          label: "FTK Imager Mount Image Command",
          cmd: "File -> Add Evidence Item -> Image File -> Select Disk.E01 -> Finish",
          comment: "Attaches offline image in read-only forensic mode"
        },
        {
          label: "Critical Offline Registry Hives Path",
          cmd: "C:\\Windows\\System32\\config\\ [SAM, SYSTEM, SOFTWARE, SECURITY]",
          comment: "Primary system-wide Windows registry database files"
        },
        {
          label: "User Specific Registry Hive Path",
          cmd: "C:\\Users\\<Username>\\NTUSER.DAT",
          comment: "Per-user MRU, typed URLs, and user persistence registry"
        },
        {
          label: "Windows Execution Prefetch Directory",
          cmd: "C:\\Windows\\Prefetch\\*.pf",
          comment: "Application prefetch execution evidence repository"
        },
        {
          label: "Quick PowerShell User Profile Inventory",
          cmd: 'Get-ChildItem "C:\\Users" | Select-Object Name, LastWriteTime',
          comment: "Enumerates all configured Windows user accounts"
        },
        {
          label: "Windows User Startup Persistence Directory",
          cmd: "C:\\Users\\<User>\\AppData\\Roaming\\Microsoft\\Windows\\Start Menu\\Programs\\Startup",
          comment: "Standard autorun folder executed upon user logon"
        }
      ]
    }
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
  
  // Challenge view mode: 'challenge' (clean lab) vs 'writeup' (full walkthrough with photos)
  const [challengeMode, setChallengeMode] = useState("challenge");
  const [expandedWalkthroughs, setExpandedWalkthroughs] = useState({});

  // Active question scroll indicator for sidebar
  const [activeQuestionId, setActiveQuestionId] = useState(null);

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
        [qId]: { type: "error", msg: "Please enter an answer before submitting." }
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
        [qId]: { type: "error", msg: "INCORRECT ANSWER. Re-examine your findings or consult the hint." }
      }));
    }
  };

  const toggleQuestionWalkthrough = (qId) => {
    setExpandedWalkthroughs((prev) => ({
      ...prev,
      [qId]: !prev[qId]
    }));
  };

  const scrollToQuestion = (qId) => {
    setActiveQuestionId(qId);
    const el = document.getElementById(`q-${qId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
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
    <div className="flex flex-col min-h-screen relative z-10 text-zinc-200 selection:bg-emerald-500/30 selection:text-emerald-200">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 md:py-10 space-y-8 flex-grow">
        
        {/* ========================================================================= */}
        {/* TOP STATUS BAR & GAMIFICATION WIDGET                                      */}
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
                : "Hands-on browser-based digital forensics lab with downloadable challenge evidence, incident scenarios, CTF questions, and on-demand walkthrough writeups."
              }
            </p>
          </div>

          {/* Gamification Tracker Widget */}
          <div className="flex flex-wrap items-center gap-4 bg-[#0e0e14]/90 backdrop-blur-xl border border-zinc-800/80 px-4 py-3 rounded-xl shrink-0 shadow-lg">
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
                Fundamentals (Active)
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

            {/* ================================================================= */}
            {/* PARENT TRACK CARD 01: FUNDAMENTALS (Contains Challenge Cards Inside) */}
            {/* ================================================================= */}
            {(selectedPhase === "all" || selectedPhase === "phase-1") && (
              <div className="rounded-3xl bg-gradient-to-b from-[#0e0e13] to-[#08080c] border border-emerald-500/40 p-6 sm:p-8 shadow-[0_0_35px_rgba(16,185,129,0.08)] space-y-6">
                
                {/* Track 01 Header & Metadata */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-zinc-800/80 pb-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2 font-mono text-xs">
                      <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-bold uppercase tracking-wider">
                        TRACK 01 // ACTIVE
                      </span>
                      <span className="text-zinc-600">•</span>
                      <span className="text-zinc-400">WEEK 1</span>
                      <span className="text-zinc-600">•</span>
                      <span className="text-cyan-400 font-bold">150 PTS TOTAL</span>
                      <span className="text-zinc-600">•</span>
                      <span className="text-emerald-400">REAL EVIDENCE INCLUDED</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-[family-name:var(--font-share-tech)] tracking-wide">
                      Fundamentals
                    </h2>

                    <p className="text-xs sm:text-sm text-zinc-300 font-sans mt-1.5 max-w-3xl leading-relaxed">
                      Master foundational digital forensics: verifying evidence integrity with cryptographic hashes, acquiring bit-stream disk images with FTK Imager, and performing initial read-only filesystem reconnaissance.
                    </p>
                  </div>

                  {/* Track Progress Badge */}
                  <div className="flex items-center gap-3 bg-[#0e0e14]/90 border border-zinc-800/80 px-4 py-3 rounded-xl shrink-0 font-mono text-xs">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-zinc-500 uppercase">Track Completion</span>
                      <span className="text-emerald-400 font-bold">
                        {CHALLENGES.filter((ch) => ch.questions.every((q) => progress.solved && progress.solved[q.id])).length} / {CHALLENGES.length} Labs Solved
                      </span>
                    </div>
                  </div>
                </div>

                {/* Sub-Section: CARDS INSIDE CARD (What is visible now) */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-xs text-zinc-400 uppercase tracking-wider font-bold flex items-center gap-1.5">
                      <span className="text-emerald-400 font-mono">//</span> Included Lab Challenges ({CHALLENGES.length})
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      Click any card below to launch challenge
                    </span>
                  </div>

                  {/* The 3 Nested Challenge Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {CHALLENGES.map((ch) => {
                      const chSolvedCount = ch.questions.filter((q) => progress.solved && progress.solved[q.id]).length;
                      const isAllSolved = chSolvedCount === ch.questions.length;

                      return (
                        <div
                          key={ch.id}
                          onClick={() => {
                            setActiveChallenge(ch);
                            setChallengeMode("challenge");
                            setExpandedWalkthroughs({});
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className={`p-6 rounded-2xl bg-[#0b0c10]/90 border transition-all cursor-pointer flex flex-col justify-between group ${
                            isAllSolved
                              ? "border-emerald-500/50 hover:border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]"
                              : "border-zinc-800/90 hover:border-emerald-500/50 hover:bg-[#101218]"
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
                            </div>
                          </div>

                          <div className="pt-4 mt-4 border-t border-zinc-800/80 flex justify-between items-center text-xs font-mono">
                            <span className={isAllSolved ? "text-emerald-400 font-bold" : "text-zinc-500"}>
                              {isAllSolved ? "SOLVED (100%)" : `${chSolvedCount} / ${ch.questions.length} Solved`}
                            </span>
                            <span className="text-emerald-400 group-hover:translate-x-1 transition-transform">
                              Start Lab →
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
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
        {/* VIEW 2: CYBERDEFENDERS STYLE CHALLENGE WORKSPACE                         */}
        {/* ========================================================================= */}
        {activeChallenge && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Breadcrumb Navigation */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-400">
              <button 
                onClick={() => setActiveChallenge(null)}
                className="hover:text-emerald-400 transition-colors"
              >
                LEARN &amp; PRACTICE
              </button>
              <span className="text-zinc-600">/</span>
              <span className="text-zinc-500">{activeChallenge.phaseName}</span>
              <span className="text-zinc-600">/</span>
              <span className="text-emerald-400 uppercase">{activeChallenge.title}</span>
            </div>

            {/* Challenge Header Box */}
            <div className="border-b border-zinc-800 pb-6 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold">
                  {activeChallenge.category}
                </span>
                <span className="px-2.5 py-1 rounded bg-zinc-900 text-zinc-400 border border-zinc-800 text-xs font-mono">
                  {activeChallenge.difficulty} • {activeChallenge.time}
                </span>
                <span className="px-2.5 py-1 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-mono font-bold">
                  {activeChallenge.points} PTS
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-[family-name:var(--font-silkscreen)] tracking-wide">
                {activeChallenge.title}
              </h2>

              <p className="text-sm text-zinc-300 leading-relaxed font-sans max-w-4xl">
                {activeChallenge.scenario}
              </p>
            </div>

            {/* 1. DOWNLOAD CHALLENGE ARTIFACT BOX (OpenWire Signature Style) */}
            <div className="bg-gradient-to-r from-emerald-950/30 to-[#0e0e13] border border-emerald-500/30 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono uppercase text-emerald-400 tracking-wider font-bold block">
                    Challenge Artifact
                  </span>
                  <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)] mt-1">
                    {activeChallenge.evidencePackage.title} ({activeChallenge.evidencePackage.size})
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 font-mono">
                    Includes real forensic case files for direct analysis on your local machine.
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={activeChallenge.evidencePackage.zipPath}
                    download
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-mono font-bold text-xs transition-all duration-300 shadow-md hover:shadow-emerald-500/25"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download Evidence Package (.zip)
                  </a>
                </div>
              </div>

              {/* Individual Evidence Files Breakdown */}
              <div className="pt-2 border-t border-zinc-800/80">
                <span className="text-[11px] font-mono text-zinc-400 uppercase font-bold block mb-2">
                  Package Contents:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 font-mono text-xs">
                  {activeChallenge.evidencePackage.files.map((f, fIdx) => (
                    <div key={fIdx} className="p-2.5 rounded-xl bg-[#0e0e14]/90 border border-zinc-800/80 flex flex-col justify-between">
                      <div>
                        <span className="text-emerald-400 font-bold block truncate">{f.name}</span>
                        <span className="text-[10px] text-zinc-500 block truncate">{f.desc}</span>
                      </div>
                      <div className="flex items-center gap-2 pt-2 mt-2 border-t border-zinc-900">
                        {f.path.startsWith("http") ? (
                          <a href={f.path} target="_blank" rel="noopener noreferrer" className="text-[10px] text-cyan-400 hover:underline">
                            Open Tool URL ↗
                          </a>
                        ) : (
                          <a href={f.path} download className="text-[10px] text-emerald-400 hover:underline">
                            Download File
                          </a>
                        )}
                        {f.preview && (
                          <button
                            onClick={() => setPreviewFile(f)}
                            className="text-[10px] text-zinc-400 hover:text-white ml-auto"
                          >
                            Preview
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Case Telemetry Pill Grid */}
            {activeChallenge.caseDetails && (
              <div className="p-4 rounded-xl bg-[#0a0a0f] border border-zinc-800">
                <span className="text-xs font-mono uppercase text-zinc-400 font-bold block mb-2">
                  Case Telemetry &amp; Chain of Custody:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 font-mono text-xs">
                  <div className="bg-zinc-900/80 p-2.5 rounded border border-zinc-800">
                    <span className="text-zinc-500 block text-[10px] uppercase">Case Number</span>
                    <span className="text-zinc-200 font-bold">{activeChallenge.caseDetails.caseNum}</span>
                  </div>
                  <div className="bg-zinc-900/80 p-2.5 rounded border border-zinc-800">
                    <span className="text-zinc-500 block text-[10px] uppercase">Target Asset</span>
                    <span className="text-emerald-400 font-bold truncate block">{activeChallenge.caseDetails.target}</span>
                  </div>
                  <div className="bg-zinc-900/80 p-2.5 rounded border border-zinc-800">
                    <span className="text-zinc-500 block text-[10px] uppercase">Officer / Intake</span>
                    <span className="text-zinc-200 font-bold truncate block">{activeChallenge.caseDetails.officer}</span>
                  </div>
                  <div className="bg-zinc-900/80 p-2.5 rounded border border-zinc-800">
                    <span className="text-zinc-500 block text-[10px] uppercase">Date Logged</span>
                    <span className="text-zinc-200 font-bold">{activeChallenge.caseDetails.date}</span>
                  </div>
                </div>
              </div>
            )}

            {/* 2. MAIN WORKSPACE WITH STICKY LEFT SIDEBAR (CyberDefenders Layout) */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              
              {/* STICKY LEFT SIDEBAR: Operations Index & Writeup Mode Chooser */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 bg-[#0a0a0f]/90 border border-zinc-800/80 rounded-2xl p-4 backdrop-blur-xl space-y-4 font-mono text-xs shadow-xl">
                  
                  {/* Mode Chooser: Lab Questions vs Full Writeup */}
                  <div className="space-y-1.5 pb-3 border-b border-zinc-800">
                    <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold block">
                      Investigation Mode:
                    </span>
                    <div className="grid grid-cols-2 gap-1 p-1 bg-black/60 rounded-xl border border-zinc-800">
                      <button
                        onClick={() => setChallengeMode("challenge")}
                        className={`py-1.5 px-2 rounded-lg text-center transition-all ${
                          challengeMode === "challenge"
                            ? "bg-emerald-500 text-black font-bold shadow"
                            : "text-zinc-400 hover:text-white"
                        }`}
                      >
                        CTF Lab
                      </button>
                      <button
                        onClick={() => setChallengeMode("writeup")}
                        className={`py-1.5 px-2 rounded-lg text-center transition-all ${
                          challengeMode === "writeup"
                            ? "bg-emerald-500 text-black font-bold shadow"
                            : "text-zinc-400 hover:text-white"
                        }`}
                      >
                        Writeup
                      </button>
                    </div>
                  </div>

                  {/* Operations List */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-zinc-400 font-bold px-1">
                      <span>Operations Index</span>
                      <span className="text-[10px] text-emerald-400 font-bold">
                        {activeChallenge.questions.filter((q) => progress.solved && progress.solved[q.id]).length} / {activeChallenge.questions.length} Solved
                      </span>
                    </div>

                    <div className="space-y-1">
                      {activeChallenge.questions.map((q) => {
                        const isSolved = !!(progress.solved && progress.solved[q.id]);
                        const isActive = activeQuestionId === q.id;

                        return (
                          <button
                            key={q.id}
                            onClick={() => scrollToQuestion(q.id)}
                            className={`w-full text-left px-2.5 py-2 rounded-lg transition-colors flex items-center justify-between text-xs ${
                              isActive
                                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold"
                                : "text-zinc-400 hover:text-white hover:bg-zinc-800/50"
                            }`}
                          >
                            <span className="truncate">
                              {q.num}. {q.title}
                            </span>
                            <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded shrink-0 ml-1.5 ${
                              isSolved 
                                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" 
                                : "bg-zinc-900 text-zinc-500 border border-zinc-800"
                            }`}>
                              {isSolved ? "DONE" : `+${q.points}`}
                            </span>
                          </button>
                        );
                      })}

                      {activeChallenge.debrief && (
                        <button
                          onClick={() => {
                            const el = document.getElementById("challenge-debrief");
                            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                          }}
                          className="w-full text-left px-2.5 py-2 rounded-lg transition-colors flex items-center justify-between text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 font-bold mt-2"
                        >
                          <span className="truncate">Map &amp; Cheat Sheet</span>
                          <span className="text-[10px] font-mono shrink-0 ml-1">MAP</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Return Button */}
                  <div className="pt-3 border-t border-zinc-800">
                    <button
                      onClick={() => setActiveChallenge(null)}
                      className="w-full text-center px-3 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-xl border border-zinc-800 text-xs transition-colors"
                    >
                      ← Back to All Labs
                    </button>
                  </div>
                </div>
              </div>

              {/* RIGHT MAIN CONTENT AREA: Questions (with On-Demand Writeup Accordion) */}
              <div className="lg:col-span-3 space-y-8">
                
                {/* Header for Mode */}
                <div className="flex justify-between items-center border-b border-zinc-800/80 pb-3">
                  <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)] uppercase tracking-wider flex items-center gap-2">
                    <span className="text-emerald-400 font-mono">//</span>
                    {challengeMode === "challenge" 
                      ? "Operational Investigation Questions & Flag Submissions"
                      : "Official Field Manual & Forensic Walkthrough (With Photo Telemetry)"
                    }
                  </h3>
                  <span className="text-xs font-mono text-zinc-400">
                    {activeChallenge.questions.length} Operations
                  </span>
                </div>

                {/* Questions List */}
                <div className="space-y-8">
                  {activeChallenge.questions.map((q) => {
                    const isSolved = !!(progress.solved && progress.solved[q.id]);
                    const qFeedback = feedback[q.id];
                    const isHintVisible = !!visibleHints[q.id];
                    const isWalkthroughOpen = challengeMode === "writeup" || !!expandedWalkthroughs[q.id];

                    return (
                      <section
                        key={q.id}
                        id={`q-${q.id}`}
                        className={`scroll-mt-24 p-6 sm:p-8 rounded-3xl border transition-all space-y-6 ${
                          isSolved
                            ? "bg-[#0a0a0f]/90 border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.06)]"
                            : "bg-[#0a0a0f]/90 border-zinc-800/80 shadow-2xl hover:border-zinc-700"
                        }`}
                      >
                        {/* Question Header */}
                        <div className="border-b border-zinc-800/80 pb-4">
                          <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono text-xs px-2.5 py-0.5 rounded font-bold uppercase">
                              Q{q.num} • {q.tag}
                            </span>
                            <div className="flex items-center gap-2 font-mono text-xs">
                              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-bold">
                                +{q.points} PTS
                              </span>
                              {isSolved && (
                                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-bold">
                                  SOLVED
                                </span>
                              )}
                            </div>
                          </div>

                          <h2 className="text-lg sm:text-xl font-bold text-white font-[family-name:var(--font-share-tech)] leading-snug">
                            {q.text}
                          </h2>
                        </div>

                        {/* CTF Flag Submission Bar */}
                        <div className="space-y-3">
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
                              className="flex-1 min-w-[200px] px-4 py-2.5 rounded-xl bg-black/60 border border-zinc-800 focus:border-emerald-500 text-white font-mono text-xs outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                            />

                            <button
                              onClick={() => handleAnswerSubmit(q.id)}
                              disabled={isSolved}
                              className={`px-5 py-2.5 rounded-xl font-mono text-xs font-bold transition-all ${
                                isSolved
                                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-not-allowed"
                                  : "bg-emerald-500 text-black hover:bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
                              }`}
                            >
                              {isSolved ? "VERIFIED" : "SUBMIT"}
                            </button>

                            <button
                              onClick={() => setVisibleHints({ ...visibleHints, [q.id]: !isHintVisible })}
                              className="px-3.5 py-2.5 rounded-xl bg-zinc-900 text-zinc-400 hover:text-amber-300 border border-zinc-800 hover:border-amber-500/40 font-mono text-xs transition-all"
                            >
                              HINT
                            </button>

                            {/* CHOOSE TO OPEN WRITEUP BUTTON */}
                            <button
                              onClick={() => toggleQuestionWalkthrough(q.id)}
                              className={`px-3.5 py-2.5 rounded-xl border font-mono text-xs transition-all flex items-center gap-1.5 ${
                                isWalkthroughOpen
                                  ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold"
                                  : "bg-zinc-900 text-zinc-400 hover:text-white border-zinc-800 hover:border-zinc-700"
                              }`}
                            >
                              <span>{isWalkthroughOpen ? "Hide Walkthrough" : "Show Walkthrough"}</span>
                              <span>{isWalkthroughOpen ? "▲" : "▼"}</span>
                            </button>
                          </div>

                          {/* Hint Drawer */}
                          {isHintVisible && (
                            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 font-mono text-xs text-amber-300 animate-fadeIn">
                              <strong>HINT:</strong> {q.hint}
                            </div>
                          )}

                          {/* Feedback Banner */}
                          {qFeedback && (
                            <div
                              className={`font-mono text-xs font-bold animate-fadeIn ${
                                qFeedback.type === "success" ? "text-emerald-400" : "text-red-400"
                              }`}
                            >
                              {qFeedback.msg}
                            </div>
                          )}
                        </div>

                        {/* ON-DEMAND DETAILED WALKTHROUGH & PHOTO EVIDENCE ("OUR WAY") */}
                        {isWalkthroughOpen && q.walkthrough && (
                          <div className="pt-6 border-t border-zinc-800/80 space-y-6 animate-fadeIn text-zinc-300 text-sm leading-relaxed">
                            <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 font-bold">
                              <span>// DETAILED FORENSIC WALKTHROUGH &amp; TELEMETRY</span>
                            </div>

                            <h3 className="text-base sm:text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                              {q.walkthrough.heading}
                            </h3>

                            {/* Paragraphs */}
                            {q.walkthrough.paragraphs?.map((p, pIdx) => (
                              <p key={pIdx}>
                                {p}
                              </p>
                            ))}

                            {/* Primary Command Snippet */}
                            {q.walkthrough.cmd && (
                              <div className="bg-[#050508] border border-zinc-800 rounded-xl p-3 font-mono text-xs text-emerald-400 flex items-center justify-between">
                                <code className="overflow-x-auto select-all mr-2">{q.walkthrough.cmd}</code>
                                <CopyButton text={q.walkthrough.cmd} />
                              </div>
                            )}

                            {/* Output Telemetry */}
                            {q.walkthrough.output && (
                              <div className="rounded-xl overflow-hidden border border-zinc-800/80 bg-[#090a0f] font-mono text-[11px]">
                                <div className="px-4 py-2 bg-black/70 border-b border-zinc-800/60 text-[10px] text-zinc-500 flex justify-between items-center">
                                  <span>LIVE TERMINAL TELEMETRY</span>
                                  <CopyButton text={q.walkthrough.output} />
                                </div>
                                <pre className="p-4 text-zinc-300 whitespace-pre overflow-x-auto leading-relaxed select-all">
                                  {q.walkthrough.output}
                                </pre>
                              </div>
                            )}

                            {/* Alternative Method if present */}
                            {q.walkthrough.alternativeMethod && (
                              <div className="space-y-2 pt-2">
                                <h4 className="text-xs font-mono font-bold text-white uppercase">
                                  {q.walkthrough.alternativeMethod.title}
                                </h4>
                                <p className="text-xs text-zinc-400">
                                  {q.walkthrough.alternativeMethod.desc}
                                </p>
                                <div className="bg-[#050508] border border-zinc-800 rounded-xl p-3 font-mono text-xs text-cyan-400 flex items-center justify-between">
                                  <code className="overflow-x-auto select-all mr-2">{q.walkthrough.alternativeMethod.cmd}</code>
                                  <CopyButton text={q.walkthrough.alternativeMethod.cmd} />
                                </div>
                              </div>
                            )}

                            {/* Code / Table Comparison Block */}
                            {q.walkthrough.codeBlock && (
                              <div className="rounded-xl overflow-hidden border border-zinc-800/80 bg-[#090a0f] font-mono text-[11px]">
                                <div className="px-4 py-2 bg-black/70 border-b border-zinc-800/60 text-[10px] text-zinc-500">
                                  CRYPTOGRAPHIC COMPARISON
                                </div>
                                <pre className="p-4 text-emerald-300 whitespace-pre overflow-x-auto leading-relaxed select-all">
                                  {q.walkthrough.codeBlock}
                                </pre>
                              </div>
                            )}

                            {/* Forensic Insight / Explanation */}
                            {q.walkthrough.forensicInsight && (
                              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans bg-black/40 p-4 rounded-xl border border-zinc-800/80">
                                <strong className="text-emerald-400 font-mono block mb-1">Forensic Insight:</strong>
                                {q.walkthrough.forensicInsight}
                              </p>
                            )}

                            {/* Embedded Photo Evidence */}
                            {q.walkthrough.image && (
                              <div className="my-4 space-y-2">
                                <div
                                  onClick={() => setSelectedImage({
                                    id: q.walkthrough.stepNum,
                                    file: q.walkthrough.image.file,
                                    title: q.walkthrough.image.title,
                                    desc: q.walkthrough.image.caption
                                  })}
                                  className="group rounded-2xl overflow-hidden border border-zinc-800 shadow-xl bg-black/50 cursor-pointer hover:border-emerald-500/50 transition-all"
                                >
                                  <img
                                    src={`/images/learn/${q.walkthrough.image.file}`}
                                    alt={q.walkthrough.image.title}
                                    className="w-full h-auto object-contain max-h-[500px] group-hover:scale-[1.01] transition-transform duration-300"
                                  />
                                </div>
                                <div className="flex justify-between items-center text-[11px] font-mono text-zinc-400 px-1">
                                  <span>{q.walkthrough.image.title} — {q.walkthrough.image.caption}</span>
                                  <span className="text-emerald-400 hover:underline">Click image to enlarge ↗</span>
                                </div>
                              </div>
                            )}

                            {/* Key Finding Box */}
                            {q.walkthrough.keyFinding && (
                              <p className="font-semibold text-white pt-1">
                                <span className="text-emerald-400 font-mono">Finding: </span>
                                {q.walkthrough.keyFinding}
                              </p>
                            )}

                            {/* Signature Answer Box (OpenWire Style) */}
                            {q.answer && (
                              <div className="mt-4 p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 flex items-center justify-between">
                                <div>
                                  <span className="text-xs font-mono uppercase text-emerald-400 font-bold block mb-1">
                                    Flag Answer
                                  </span>
                                  <code className="text-sm sm:text-base font-mono text-emerald-300 font-bold select-all">
                                    {q.answer}
                                  </code>
                                </div>
                                <CopyButton text={q.answer} />
                              </div>
                            )}
                          </div>
                        )}

                      </section>
                    );
                  })}
                </div>

                {/* ========================================================================= */}
                {/* CHALLENGE DEBRIEF: MAP, SUMMARY OF LEARNINGS, CHEAT SHEET CODE            */}
                {/* ========================================================================= */}
                {activeChallenge.debrief && (
                  <div id="challenge-debrief" className="scroll-mt-24 space-y-8 pt-8 border-t border-zinc-800/80 animate-fadeIn">
                    
                    {/* DEBRIEF HEADER */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                      <div>
                        <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 mb-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="font-bold uppercase tracking-widest">// POST-INVESTIGATION DEBRIEF &amp; MISSION RECAP</span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-white font-[family-name:var(--font-silkscreen)] tracking-wide">
                          Investigation Map &amp; Cheat Sheet
                        </h3>
                        <p className="text-xs sm:text-sm text-zinc-400 mt-1 font-sans">
                          Stage-by-stage methodology map, high-value core takeaways, and fast-execution code snippets for {activeChallenge.title}.
                        </p>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shrink-0">
                        MISSION RECAP
                      </span>
                    </div>

                    {/* 1. INVESTIGATION MAP */}
                    <div className="bg-[#0a0a0f]/90 border border-zinc-800/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
                      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
                        <div className="flex items-center gap-3">
                          <span className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-mono text-xs font-bold flex items-center justify-center">
                            01
                          </span>
                          <div>
                            <h4 className="text-base sm:text-lg font-bold text-white font-[family-name:var(--font-share-tech)] uppercase tracking-wide">
                              {activeChallenge.debrief.mapTitle || "Investigation Map & Execution Pipeline"}
                            </h4>
                            <span className="text-xs text-zinc-400 font-mono">
                              {activeChallenge.debrief.map.length} Sequential Investigation Phases
                            </span>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest hidden sm:inline">
                          PIPELINE FLOW
                        </span>
                      </div>

                      {/* Map Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {activeChallenge.debrief.map.map((stage, sIdx) => (
                          <div
                            key={sIdx}
                            className="p-4 rounded-2xl bg-[#0e0e14]/90 border border-zinc-800/80 hover:border-emerald-500/40 transition-all space-y-2 flex flex-col justify-between"
                          >
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                                  STAGE {stage.step}
                                </span>
                                <span className="text-[10px] font-mono text-zinc-500 uppercase font-semibold">
                                  {stage.badge}
                                </span>
                              </div>
                              <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider block font-bold">
                                {stage.phase}
                              </span>
                              <h5 className="text-sm font-bold text-white font-sans mt-0.5 leading-snug">
                                {stage.title}
                              </h5>
                            </div>
                            <p className="text-xs text-zinc-400 font-sans leading-relaxed pt-2 border-t border-zinc-800/60">
                              {stage.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 2. WHAT YOU LEARNED / CORE TAKEAWAYS */}
                    <div className="bg-[#0a0a0f]/90 border border-zinc-800/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
                      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
                        <div className="flex items-center gap-3">
                          <span className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-mono text-xs font-bold flex items-center justify-center">
                            02
                          </span>
                          <div>
                            <h4 className="text-base sm:text-lg font-bold text-white font-[family-name:var(--font-share-tech)] uppercase tracking-wide">
                              Core Forensic Principles &amp; What You Learned
                            </h4>
                            <span className="text-xs text-zinc-400 font-mono">
                              Executive Summary &amp; Real-World SOC / DFIR Takeaways
                            </span>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest hidden sm:inline">
                          FIELD KNOWLEDGE
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {activeChallenge.debrief.whatYouLearned.map((item, lIdx) => (
                          <div
                            key={lIdx}
                            className="p-5 rounded-2xl bg-[#0e0e14]/90 border border-zinc-800/80 hover:border-cyan-500/40 transition-all space-y-2"
                          >
                            <div className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                              <h5 className="text-sm font-bold text-white font-sans leading-snug">
                                {item.concept}
                              </h5>
                            </div>
                            <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
                              {item.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 3. SHEET CODE (CHEAT SHEET FOR EASY APPROACH) */}
                    <div className="bg-[#0a0a0f]/90 border border-zinc-800/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
                      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
                        <div className="flex items-center gap-3">
                          <span className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-400 font-mono text-xs font-bold flex items-center justify-center">
                            03
                          </span>
                          <div>
                            <h4 className="text-base sm:text-lg font-bold text-white font-[family-name:var(--font-share-tech)] uppercase tracking-wide">
                              Sheet Code // Fast-Approach Cheat Sheet
                            </h4>
                            <span className="text-xs text-zinc-400 font-mono">
                              Ready-to-Run Cmdlets, One-Liners &amp; Key File System Paths
                            </span>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest hidden sm:inline">
                          ONE-CLICK COPY
                        </span>
                      </div>

                      <div className="space-y-3">
                        {activeChallenge.debrief.cheatSheet.map((sheet, cIdx) => (
                          <div
                            key={cIdx}
                            className="p-4 rounded-2xl bg-[#0e0e14]/90 border border-zinc-800/80 hover:border-amber-500/40 transition-all space-y-2"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-bold text-white font-mono">
                                {sheet.label}
                              </span>
                              {sheet.comment && (
                                <span className="text-[11px] font-sans text-zinc-400">
                                  {sheet.comment}
                                </span>
                              )}
                            </div>
                            <div className="bg-[#050508] border border-zinc-800 rounded-xl p-3 font-mono text-xs text-emerald-400 flex items-center justify-between">
                              <code className="overflow-x-auto select-all mr-2 whitespace-nowrap">
                                {sheet.cmd}
                              </code>
                              <CopyButton text={sheet.cmd} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                )}

              </div>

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

            <div className="rounded-xl overflow-hidden border border-zinc-800 max-h-[75vh] flex items-center justify-center bg-black/80 p-2">
              <img 
                src={`/images/learn/${selectedImage.file}`}
                alt={selectedImage.title}
                className="max-h-[70vh] w-auto object-contain rounded-lg shadow-lg"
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

            <div className="p-4 rounded-xl bg-[#0e0e14]/90 border border-zinc-800/80 space-y-2">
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
