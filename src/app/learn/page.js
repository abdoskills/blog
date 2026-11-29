"use client";

import { useState, useEffect, useMemo } from "react";
import Navbar from "@/components/Navbar";
import CopyButton from "@/components/CopyButton";
import Link from "next/link";
import Image from "next/image";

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
    image: "/images/learn/IMG-05.png",
    scenario: "You are the on-call digital forensics analyst. An officer collected evidence this morning regarding suspicious activity on a finance workstation. Later, a second copy of the case file arrived at your lab - the officer claimed it is 'the same file, just re-printed and re-typed into the department system.' Before relying on the submitted copy or filing chain-of-custody documentation, remember that hashing supports evidence integrity and legal defensibility. You must verify whether the submitted record matches the original seized baseline byte-for-byte.",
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
          preview: `44E29324... (Baseline SHA-256 intake hash - verify against evidence files)`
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
        hints: [
          "Use certutil -hashfile <file> MD5 or Get-FileHash -Algorithm MD5.",
          "Make sure to hash the original file, not the submitted copy.",
          "The result is 32 hexadecimal characters starting with be20... and ending with ...6473"
        ],
        analystNote: "Observation: Recorded hash of the original file establishes the cryptographic baseline.",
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
        hints: [
          "Run the same hashing tool against sample_evidence_submitted.txt.",
          "Compare this result against the hash from question 1.1.",
          "The result is 32 hexadecimal characters starting with 4c1f... and ending with ...4f2a"
        ],
        analystNote: "Different MD5 proves that the submitted file content differs from the original record.",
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
        title: "Original Record SHA-256 (Recommended Modern Algorithm)",
        text: "What is the SHA256 of the ORIGINAL file? (64 hex characters)",
        points: 10,
        answer: "44e29324b8fa8092f03f5b810d88e853b70511181cee68821c2477051eb091fd",
        answerHash: ["9d554c8a58f35864c499b60281dbf0c5e3ad609227e668db6063af32f0270629"],
        hint: "(Get-FileHash sample_evidence_original.txt -Algorithm SHA256).Hash",
        hints: [
          "Run: Get-FileHash -LiteralPath sample_evidence_original.txt -Algorithm SHA256",
          "The hash output is exactly 64 hexadecimal characters.",
          "Matches the reference string recorded in known_good_hash.txt."
        ],
        analystNote: "SHA-256 is the recommended modern algorithm. A single altered character causes an avalanche effect producing a completely different hash.",
        walkthrough: {
          stepNum: "03",
          heading: "Step 3: Calculating SHA-256 (The Recommended Modern Standard)",
          paragraphs: [
            "Why do we calculate SHA-256 alongside MD5?",
            "While MD5 is fast and historically famous, researchers demonstrated practical collision attacks where two different crafted files produce the exact same MD5 digest. SHA-256 (64 hex characters) is a modern, NIST-recommended hashing algorithm with zero known collisions.",
            "However, MD5 is still actively encountered across DFIR for rapid triage deduplication, legacy evidence pipelines, and matching against NIST NSRL (National Software Reference Library) known-benign hash sets.",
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
        hints: [
          "Compare the hashes from question 1.1 and 1.2.",
          "A single character or bit difference means they are not identical.",
          "Answer with either yes or no."
        ],
        analystNote: "Confirmed: The submitted copy is not the same data.",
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
          forensicInsight: "The answer is clear: the two files do NOT have identical hashes. Hashing supports evidence integrity and legal defensibility: the original file matches the intake baseline, while the submitted copy fails integrity verification.",
          image: {
            file: "HASH-SOL-01-01.png",
            title: "HashMyFiles Multi-File Comparison",
            caption: "NirSoft HashMyFiles visual hash comparison displaying MD5 and SHA256 mismatches side by side."
          },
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
        hints: [
          "Diff the two files using Compare-Object or a text editor.",
          "Inspect line 26 under the CHAIN OF CUSTODY section.",
          "In the original it was shelf 4; what single digit does submitted say?"
        ],
        analystNote: "Observation: Shelf 4 became Shelf 5. Someone modified the physical evidence custody record.",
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
            file: "WM-SOL-01-01.png",
            title: "WinMerge Side-by-Side Line Diff",
            caption: "WinMerge visual comparison isolating the altered shelf 4 to shelf 5 entry."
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
        hints: [
          "The cryptographic hashes have rendered the verdict: mismatch.",
          "Enter either authentic or tampered.",
          "One word: tampered."
        ],
        analystNote: "Confirmed finding: Tampered. Chain of custody is broken; only the original with recorded hash stands.",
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
          concept: "Modern Hashing Recommendations (SHA-256 vs MD5 in Forensics)",
          detail: "While MD5 is fast and historically famous, researchers demonstrated practical collision attacks where two different crafted files yield identical MD5 values. Modern forensic guidelines and NIST recommend SHA-256 (64 hex characters) for cryptographic collision resistance. However, MD5 is still widely used in forensics for rapid triage deduplication, legacy evidence pipelines, and matching against NIST NSRL (National Software Reference Library) Known-Benign system hash sets."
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
    points: 50,
    time: "1-2 hours",
    tools: ["FTK Imager", "PowerShell", "Get-FileHash"],
    image: "/images/learn/IMG-06.png",
    scenario: "You are handed a physical USB storage drive seized from suspect M. Haddad. The cardinal rule of digital forensics: analysts NEVER examine original physical media directly. The original drive is bagged in an anti-static tamper-evident container, while a bit-stream forensic clone is captured using write-blocking technology. You will acquire the seized 64MB FAT32 VHD as a physical drive in FTK Imager, understand dd vs E01 containers, and verify acquisition integrity.",
    caseDetails: {
      caseNum: "2026-1148",
      target: "SanDisk Cruzer 16GB USB (Seized Personal Media)",
      officer: "Ofc. J. Reyes, badge #2207",
      date: "2026-11-20 11:30 UTC",
      witness: "Seized from M. Haddad's desk during search warrant execution."
    },
    evidencePackage: {
      title: "CASE-001-USB-Evidence.zip",
      size: "216 KB",
      zipPath: "/evidence/challenge-02/USB-EVIDENCE.zip",
      files: [
        {
          name: "USB-EVIDENCE.zip",
          size: "216 KB",
          path: "/evidence/challenge-02/USB-EVIDENCE.zip",
          desc: "Seized physical USB media virtual disk archive (extracts 64MB FAT32 USB-EVIDENCE.vhd)",
          preview: `Virtual Hard Disk (VHD) forensic evidence container inside ZIP.
Extracts to 64MB FAT32 VHD that mounts as a physical drive on Windows.
Contains the direct seized drive contents from suspect M. Haddad.`
        },
        {
          name: "USB-EVIDENCE-folder.zip",
          size: "27 KB",
          path: "/evidence/challenge-02/USB-EVIDENCE-folder.zip",
          desc: "Extracted folder archive of USB files for quick access without VHD mounting",
          preview: `Folder extraction of seized USB media:
- Q3-forecast.xlsx
- backups/client_data.7z
- backups/payroll_2026.7z
- backups/diagrams.rar`
        },
        {
          name: "WORKSHEET-acquisition.txt",
          size: "1.2 KB",
          path: "/evidence/challenge-02/WORKSHEET-acquisition.txt",
          desc: "Official physical media acquisition worksheet with verification methods",
          preview: `# WORKSHEET — Challenge 02: Evidence Acquisition (CASE #001)
CASE FILE: #2026-1148
TARGET ASSET: SanDisk Cruzer USB Flash Drive
SUSPECT: M. Haddad (Accounting / WKSTN-FIN-04)
DATE: 2026-11-20 11:30 UTC`
        },
        {
          name: "FTK-Imager-Lite.url",
          size: "Official Download",
          path: "https://www.exterro.com/ftk-imager",
          desc: "Official Exterro FTK Imager Lite download link (free registration)",
          preview: `FTK Imager Lite - Industry Standard Forensic Imaging Tool
Official download: https://www.exterro.com/ftk-imager`
        }
      ]
    },
    questions: [
      {
        id: "2.1",
        num: "01",
        tag: "EVIDENCE INVENTORY",
        title: "Archive Files on Seized Drive",
        text: "How many archive files (.7z/.rar) are on the seized drive?",
        points: 10,
        answer: "3",
        answerHash: ["4e07408562bedb8b60ce05c1decfe3ad16b72230967de01f640b7e4729b49fce"],
        hint: "Archive extensions include .7z and .rar. Check all subdirectories.",
        hints: [
          "Archive extensions include .7z, .rar, and .zip. Check every folder on the mounted drive.",
          "Check inside the backups directory as well as the root.",
          "There are 3 archive files in total inside the backups directory."
        ],
        analystNote: "Observation: 3 archives identified. Suspicious in context and warrants examination, but not proof of theft on its own.",
        walkthrough: {
          stepNum: "01",
          heading: "Step 1: Enumerate Compressed Archives on Seized Media",
          paragraphs: [
            "Mount USB-EVIDENCE.vhd by double-clicking it in Windows, or extract USB-EVIDENCE-folder.zip.",
            "Inspect all directories for archive formats (.7z, .rar, .zip). In the backups folder, you will find client_data.7z, payroll_2026.7z, and diagrams.rar."
          ],
          cmd: "Get-ChildItem -Path D:\\ -Recurse -Include *.7z,*.rar",
          keyFinding: "There are exactly 3 archive files on the seized drive."
        }
      },
      {
        id: "2.2",
        num: "02",
        tag: "CAPACITY RECON",
        title: "Largest File Identification",
        text: "What is the file name of the largest file on the drive?",
        points: 10,
        answer: "client_data.7z",
        answerHash: ["d68d160a2735262e5aabe5ad662de6fb0393a6736dd458926026cd4c437a2b2b"],
        hint: "Sort all files across the drive by size descending.",
        hints: [
          "Sort files by size descending across all directories recursively.",
          "The largest file is located in a subfolder, not the drive root.",
          "It is an archive file starting with 'client' and ending with '.7z'."
        ],
        analystNote: "Observation: largest file identified. Filenames alone do not prove data theft; Phase 2 performs deep content analysis.",
        walkthrough: {
          stepNum: "02",
          heading: "Step 2: Sorting Files by Length to Identify Data Payloads",
          paragraphs: [
            "In FTK Imager (or PowerShell), inspect the mounted volume and sort files by size descending.",
            "Before imaging, forensic examiners always verify size, disk number and device identity in Windows Disk Management (diskmgmt.msc) to ensure the target device is correctly identified.",
            "client_data.7z is ~15 MB, making it significantly larger than all other files combined."
          ],
          cmd: "Get-ChildItem -Path D:\\ -Recurse -File | Sort-Object Length -Descending | Select-Object Name, Length -First 1",
          image: {
            file: "DM-SOL-02-00.png",
            title: "Windows Disk Management — Target Disk Identification",
            caption: "Verifying size, disk number and device identity in Disk Management before acquiring in FTK Imager."
          },
          keyFinding: "The largest file is client_data.7z."
        }
      },
      {
        id: "2.3",
        num: "03",
        tag: "INTEGRITY HASH",
        title: "Forecast Document Checksum",
        text: "What is the SHA256 of Q3-forecast.xlsx on the seized drive?",
        points: 10,
        answer: "8c0a31939409f76cf40a06f8542e9843e833e9efaf26f607821025208d13c91a",
        answerHash: ["878fa223133336d5d0b299c796de24673085b755c81744373d32512f3a464d2d"],
        hint: "Get-FileHash -Algorithm SHA256 on Q3-forecast.xlsx in the root of the drive.",
        hints: [
          "Locate Q3-forecast.xlsx at the root of the seized drive.",
          "Run Get-FileHash with Algorithm SHA256 in PowerShell.",
          "The hash begins with 8c0a... and ends with ...c91a (64 hex characters)."
        ],
        analystNote: "Record this hash: Chapter 3 correlates it against the copy found on WKSTN-FIN-04.",
        walkthrough: {
          stepNum: "03",
          heading: "Step 3: Calculating Document Baseline SHA-256",
          paragraphs: [
            "In FTK Imager, right-click Q3-forecast.xlsx and select Export File(s)... The completion dialog displays its computed verification hashes.",
            "Record this fingerprint in your Case #001 worksheet for correlation in Chapter 3."
          ],
          cmd: "Get-FileHash -Path D:\\Q3-forecast.xlsx -Algorithm SHA256",
          image: {
            file: "FTK-SOL-02-10.png",
            title: "FTK Imager — Export File Hash Verification",
            caption: "FTK Imager export completion dialog displaying SHA-256 hash for Q3-forecast.xlsx."
          },
          keyFinding: "The SHA256 hash is 8c0a31939409f76cf40a06f8542e9843e833e9efaf26f607821025208d13c91a."
        }
      },
      {
        id: "2.4",
        num: "04",
        tag: "FILE COUNT",
        title: "Total Recursive File Count",
        text: "What is the total number of files on the drive (recursive)?",
        points: 10,
        answer: "4",
        answerHash: ["4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a"],
        hint: "Count total files recursively, excluding directories.",
        hints: [
          "Count files only, excluding folders.",
          "Use recursive search: Get-ChildItem -Recurse -File.",
          "The count is more than 3 and fewer than 5."
        ],
        analystNote: "Observation only. Small capacity usage with commercial naming conventions.",
        walkthrough: {
          stepNum: "04",
          heading: "Step 4: Recursive File Enumeration Across Seized Volume",
          paragraphs: [
            "Use PowerShell to count files across all directories on the mounted drive.",
            "The drive contains 1 spreadsheet at root plus 3 archives in backups, totaling 4 files."
          ],
          cmd: "(Get-ChildItem -Path D:\\ -Recurse -File).Count",
          keyFinding: "The total file count on the seized drive is 4."
        }
      },
      {
        id: "2.5",
        num: "05",
        tag: "INTEGRITY PRINCIPLE",
        title: "Post-Acquisition Verification Failure",
        text: "A week later, image verification no longer matches the acquisition hash. One word: what happened?",
        points: 10,
        answer: "tampered",
        answerHash: ["d121be3103007b41edf96f8262925f8c7d61894afe9a041843b631f69445bc57"],
        hint: "What does an acquisition hash guarantee about stored forensic copies?",
        hints: [
          "The acquisition hash represents the mathematical state of evidence when imaged.",
          "If verification fails, the evidence file was altered, corrupted, or modified.",
          "The verdict is the exact same one-word finding from Chapter 1 (starts with t)."
        ],
        analystNote: "The forensic image data was modified or corrupted after acquisition. Immediate documentation and incident escalation are required.",
        walkthrough: {
          stepNum: "05",
          heading: "Step 5: Chain of Custody & Hash Discrepancies",
          paragraphs: [
            "If an evidence image hash no longer matches its acquisition record, the data has been altered, contaminated, or damaged.",
            "In digital forensics and court testimony, the status of such evidence is 'tampered'."
          ],
          keyFinding: "The single-word status is 'tampered'."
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
    points: 60,
    time: "1-2 hours",
    tools: ["FTK Imager", "Autopsy", "PowerShell", "Get-FileHash"],
    image: "/images/learn/IMG-10.png",
    scenario: "IT captured a rapid triage extraction of suspect M. Haddad's workstation (WKSTN-FIN-04) before legal sealed the machine. Your assignment: perform structured filesystem reconnaissance. Who operated this system, what applications were executed, what persistence mechanisms were planted, and does the evidence correlate with the documents found on the seized USB drive? Cardinal rule: all operations must mount and inspect evidence in strict read-only mode.",
    caseDetails: {
      caseNum: "2026-1148",
      target: "WKSTN-FIN-04 (Accounting Department Workstation)",
      officer: "Ofc. J. Reyes, badge #2207",
      date: "2026-11-21 14:00 UTC",
      witness: "Accounting workstation extraction following suspected insider data movement."
    },
    evidencePackage: {
      title: "WORKSTATION-FIN04-Triage.zip",
      size: "98 KB",
      zipPath: "/evidence/challenge-03/WORKSTATION-FIN04.zip",
      files: [
        {
          name: "WORKSTATION-FIN04.zip",
          size: "98 KB",
          path: "/evidence/challenge-03/WORKSTATION-FIN04.zip",
          desc: "Extracted triage filesystem from suspect accounting workstation WKSTN-FIN-04",
          preview: `Triage filesystem extraction from WKSTN-FIN04:
- $MFT (NTFS Master File Table)
- $LogFile
- Users/... (User profiles)
- Windows/Prefetch/*.pf
- Startup folder artifacts`
        },
        {
          name: "WORKSHEET-recon.txt",
          size: "1.4 KB",
          path: "/evidence/challenge-03/WORKSHEET-recon.txt",
          desc: "Official reconnaissance and anomaly report worksheet for Case #001",
          preview: `# WORKSHEET — Chapter 03 (your Case #001 recon report)
Primary username: ...
Prefetch count: ...
Masquerading process: ...`
        },
        {
          name: "CFReDs-Archive.url",
          size: "Public Image",
          path: "https://cfreds.nist.gov/",
          desc: "NIST Computer Forensic Reference Datasets repository",
          preview: `NIST CFReDs: https://cfreds.nist.gov/
Public repository of benchmark forensic disk images.`
        }
      ]
    },
    questions: [
      {
        id: "3.1",
        num: "01",
        tag: "PRIMARY USER",
        title: "Workstation Primary Username",
        text: "What is the username of the workstation's primary user?",
        points: 10,
        answer: "mhaddad",
        answerHash: ["e3127c53c7c6b1429fe7616ded99dd3a1191a2333c2de0d842fdda231b0ce0c3"],
        hint: "Examine user profile directories located under Users\\.",
        hints: [
          "Inspect user profile directories located under the Users folder.",
          "Exclude default Windows accounts like Public and Default.",
          "Matches the surname of the suspect flagged in the Case #001 dossier."
        ],
        analystNote: "Observation: primary profile identified as mhaddad.",
        walkthrough: {
          stepNum: "01",
          heading: "Step 1: User Profile Directory Enumeration",
          paragraphs: [
            "In Autopsy, navigate the left Data Source tree to WORKSTATION-FIN04 > Users.",
            "Look past standard system templates (Public, Default) to identify active user accounts. The only human employee account present is mhaddad."
          ],
          cmd: "Get-ChildItem -Path .\\WORKSTATION-FIN04\\Users",
          image: {
            file: "AUT-SOL-03-02.png",
            title: "Autopsy — Primary User Profile Enumeration",
            caption: "Autopsy tree view isolating the active user profile folder for mhaddad."
          },
          keyFinding: "The primary user is mhaddad."
        }
      },
      {
        id: "3.2",
        num: "02",
        tag: "EXECUTION ARTIFACTS",
        title: "Prefetch Artifact Count",
        text: "How many Prefetch (.pf) files exist in this extraction?",
        points: 10,
        answer: "14",
        answerHash: ["8527a891e224136950ff32ca212b45bc93f69fbb801c3b1ebedac52775f99e61"],
        hint: "Look in the Windows\\Prefetch directory for .pf files.",
        hints: [
          "Navigate to the Windows\\Prefetch directory in the extraction.",
          "Count all files ending with the .pf extension.",
          "The count is between 10 and 20."
        ],
        analystNote: "Observation: 14 prefetch files present. A low count on an operational machine can indicate cleaning or partial extraction.",
        walkthrough: {
          stepNum: "02",
          heading: "Step 2: Enumerating Prefetch Execution Evidence",
          paragraphs: [
            "Navigate to Windows\\Prefetch to inspect execution records.",
            "Count all files with the .pf extension."
          ],
          cmd: "(Get-ChildItem -Path .\\WORKSTATION-FIN04\\Windows\\Prefetch -Filter *.pf).Count",
          keyFinding: "There are 14 Prefetch files."
        }
      },
      {
        id: "3.3",
        num: "03",
        tag: "DEFENSE EVASION",
        title: "Masquerading Process Identification",
        text: "One Prefetch entry references a MASQUERADING process (imposter of a real Windows process). Its name?",
        points: 10,
        answer: "scvhost2.exe",
        answerHash: ["abb53feb18ebd252bea8b279996336c69333304fc7893e649ec9095e88a26c14"],
        hint: "Inspect each prefetch file name for typos of core Windows services.",
        hints: [
          "Read every .pf filename character by character.",
          "Look for slight typos of core Windows system services (like svchost.exe).",
          "Starts with scv... and ends with .exe."
        ],
        analystNote: "Prefetch provides strong evidence of execution (prefetch limitations apply, not conclusive proof by itself). Masquerade suspicion - Phase 2 deep dive will extract and reverse the binary.",
        walkthrough: {
          stepNum: "03",
          heading: "Step 3: Detecting Masquerading Binaries (WinPrefetchView)",
          paragraphs: [
            "Open NirSoft WinPrefetchView and point it to WORKSTATION-FIN04\\Windows\\Prefetch.",
            "Prefetch provides strong evidence of execution, run counts, and timestamps. Inspect each entry for typosquatting.",
            "Svchost is spelled S-V-C-H-O-S-T, but attackers often swap characters. Notice SCVHOST2.EXE-1A2B3C4D.pf with 4 recorded executions."
          ],
          cmd: "Get-ChildItem .\\WORKSTATION-FIN04\\Windows\\Prefetch | Select-Object Name",
          image: {
            file: "WPV-SOL-03-01.png",
            title: "WinPrefetchView — Execution Artifact Triage",
            caption: "NirSoft WinPrefetchView displaying SCVHOST2.EXE with run count and timestamps."
          },
          keyFinding: "The masquerading executable is scvhost2.exe."
        }
      },
      {
        id: "3.4",
        num: "04",
        tag: "PERSISTENCE",
        title: "Logon Autorun Executable",
        text: "An unusual executable is configured to launch at user logon. Its filename?",
        points: 10,
        answer: "onedrive.exe",
        answerHash: ["fe3ce9e3ecea743c08b76d709dfc5d1122ba714ee3abb3e63552c71d9ce35b63"],
        hint: "Check the Startup folder in AppData under Start Menu.",
        hints: [
          "Examine per-user startup locations under AppData\\Roaming\\Microsoft\\Windows\\Start Menu\\Programs\\Startup.",
          "Look for executable files or shortcuts placed directly in Startup.",
          "Presents as a common Microsoft cloud service executable."
        ],
        analystNote: "Auto-start from a user-writable folder is a classic persistence technique. Remember: hash lookup and signature verification provide additional evidence, not necessarily conclusive proof of malware.",
        walkthrough: {
          stepNum: "04",
          heading: "Step 4: Startup Folder Persistence Inspection (Autopsy)",
          paragraphs: [
            "In Autopsy, navigate to Users\\mhaddad\\AppData\\Roaming\\Microsoft\\Windows\\Start Menu\\Programs\\Startup.",
            "An executable named onedrive.exe (1,048,576 bytes) is located inside. Placing binaries in user-writable autorun folders is a common persistence technique.",
            "Keep in mind: hash lookup and signature verification provide additional evidence, not necessarily conclusive proof of malware."
          ],
          cmd: "Get-ChildItem -Path .\\WORKSTATION-FIN04\\Users\\mhaddad\\AppData\\Roaming\\Microsoft\\Windows\\'Start Menu'\\Programs\\Startup",
          image: {
            file: "AUT-SOL-03-03.png",
            title: "Autopsy — Startup Persistence Inspection",
            caption: "Autopsy tree isolating the onedrive.exe persistence entry in the user Startup folder."
          },
          keyFinding: "The configured executable is onedrive.exe."
        }
      },
      {
        id: "3.5",
        num: "05",
        tag: "NTFS METADATA",
        title: "Master File Table Exact Byte Size",
        text: "What is the exact size of $MFT in bytes?",
        points: 10,
        answer: "26214400",
        answerHash: ["ddce3b5b39e288ade97a69c5c7c423bd67fbf13e2f8836ab6ae6dca8113853b6"],
        hint: "Query the exact byte length of $MFT at the volume root.",
        hints: [
          "Locate the $MFT file at the root of the filesystem extraction.",
          "Query the exact file length in bytes (not KB or MB).",
          "Exactly 25 megabytes in bytes (25 * 1024 * 1024)."
        ],
        analystNote: "Observation only - MFT size reflects allocated record count but is not a direct measure of active malicious events without record parsing.",
        walkthrough: {
          stepNum: "05",
          heading: "Step 5: Querying $MFT File Size (MFTExplorer)",
          paragraphs: [
            "In MFTExplorer (Eric Zimmerman), load the $MFT file to view NTFS file records as a filterable table.",
            "The properties pane and root record report an exact allocated length of 26,214,400 bytes (exactly 25,600 MFT records of 1024 bytes)."
          ],
          cmd: "(Get-Item .\\WORKSTATION-FIN04\\`$MFT).Length",
          image: {
            file: "MFT-SOL-03-01.png",
            title: "MFTExplorer — NTFS File Table Records",
            caption: "Eric Zimmerman's MFTExplorer rendering NTFS file records with parent pointers and file sizes."
          },
          keyFinding: "The exact size of $MFT is 26214400 bytes."
        }
      },
      {
        id: "3.6",
        num: "06",
        tag: "CROSS-CORRELATION",
        title: "Evidence Document Parity Check",
        text: "The same Q3-forecast.xlsx exists on the workstation. Same hash as the USB copy, or different? (one word)",
        points: 10,
        answer: "same",
        answerHash: ["0967115f2813a3541eaef77de9d9d5773f1c0c04314b0bbfe4ff3b3b1c55b5d5"],
        hint: "Hash Q3-forecast.xlsx in mhaddad's Documents and compare with Question 2.3.",
        hints: [
          "Compute the SHA256 of the workstation copy of Q3-forecast.xlsx.",
          "Compare it with the hash from Challenge 2 Question 2.3.",
          "Are they identical? Answer with either 'same' or 'different'."
        ],
        analystNote: "Hash correlation confirms identical file contents, not how they were transferred. Direction of transfer is unknown without timeline and event log correlation.",
        walkthrough: {
          stepNum: "06",
          heading: "Step 6: Cross-Correlating Files Between Hosts",
          paragraphs: [
            "Compute the SHA256 hash of Q3-forecast.xlsx in Documents on the workstation.",
            "Compare it with the hash obtained from the seized USB in Challenge 2."
          ],
          cmd: "Get-FileHash .\\WORKSTATION-FIN04\\Users\\mhaddad\\Documents\\Q3-forecast.xlsx -Algorithm SHA256",
          keyFinding: "The hashes match: the content is the 'same'."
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
          desc: "Carve C:\\Windows\\Prefetch to establish strong evidence of program launch times and execution frequencies, subject to system limitations.",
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
          concept: "Prefetch (.pf) as Strong Evidence of Execution",
          detail: "Attackers often delete malware from the desktop, but forget Windows Prefetch. Each .pf file in C:\\Windows\\Prefetch\\ contains the process name, hash, total run count, and up to 8 historical execution timestamps along with loaded DLL lists. While Prefetch provides strong evidence of execution, investigators must account for limitations such as SSD optimizations, server OS disabling, or anti-forensic timestomping."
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
  },
  {
    id: 4,
    phase: 2,
    phaseName: "Disk Forensics",
    title: "Deleted Inode Carving & TSK Recovery",
    category: "Disk & Filesystem Forensics",
    difficulty: "Beginner",
    points: 40,
    time: "45 min",
    tools: ["The Sleuth Kit", "fls", "icat", "fsstat"],
    image: "/images/pico_disko_4.jpg",
    scenario: "An employee under investigation for corporate espionage wiped spreadsheets from an external volume minutes before handing over equipment. You acquired a raw 100 MB volume image. Using The Sleuth Kit (TSK), inspect directory metadata blocks, isolate deleted directory entries, calculate inode offsets, and carve the erased records from unallocated clusters without mounting the media.",
    caseDetails: {
      caseNum: "2026-1204",
      target: "SanDisk Ultra 32GB (FAT32 Raw Volume)",
      officer: "DFIR Evidence Custody Unit",
      date: "2026-11-22 10:15 UTC",
      witness: "HR reports subject wiped external media minutes prior to terminal exit."
    },
    evidencePackage: {
      title: "TSK-Disk-Carving-Package.zip",
      size: "1.8 KB",
      zipPath: "/evidence/challenge-01/evidence-package-ch1.zip",
      files: [
        {
          name: "tsk-carving-guide.txt",
          size: "850 B",
          path: "/evidence/challenge-01/sample_evidence_original.txt",
          desc: "TSK tool command guide for fls and icat",
          preview: `TSK Carving Quick Guide:
fls -r -p -d disk.raw   (lists deleted entries with inodes)
icat disk.raw <inode>   (carves raw byte blocks from inode)`
        },
        {
          name: "WORKSHEET-tsk.txt",
          size: "620 B",
          path: "/evidence/challenge-01/WORKSHEET.txt",
          desc: "Carving worksheet for tracking inode numbers and hashes",
          preview: `Worksheet: Carved Inode 532021
File Format: gzip compressed archive`
        }
      ]
    },
    questions: [
      {
        id: "4.1",
        num: "01",
        tag: "TSK COMMAND",
        title: "TSK Directory Listing Command",
        text: "Which Sleuth Kit tool lists directory entries in a disk image? (three letters)",
        points: 10,
        answer: "fls",
        hint: "fls lists directory entries (file list).",
        walkthrough: {
          stepNum: "01",
          heading: "Step 1: Listing Directory Entries with fls",
          paragraphs: [
            "When analyzing raw disk images, mounting can alter timestamps or dirty bits.",
            "The Sleuth Kit provides 'fls' to parse directory metadata blocks directly from raw unmounted bytes."
          ],
          cmd: 'fls -r "disk_evidence.raw"',
          output: `d/d 42: Documents\n-/r * 532021: q3_financial_records.xlsx.gz\n-/r 1048: readme.txt`,
          forensicInsight: "Notice the asterisk (*) next to entry 532021. In TSK, an asterisk explicitly indicates a DELETED file record whose metadata block still remains unallocated in the filesystem index.",
          keyFinding: "The Sleuth Kit command to list directory entries is 'fls'."
        }
      },
      {
        id: "4.2",
        num: "02",
        tag: "FILTER FLAG",
        title: "Display Deleted Entries Flag",
        text: "Which flag in fls filters output to display ONLY deleted files? (dash + letter)",
        points: 10,
        answer: "-d",
        hint: "Think -d for deleted.",
        walkthrough: {
          stepNum: "02",
          heading: "Step 2: Filtering for Deleted Files Only",
          paragraphs: [
            "Large hard drives contain hundreds of thousands of files. To avoid scrolling through active files, pass the -d flag to fls."
          ],
          cmd: 'fls -r -p -d "disk_evidence.raw"',
          output: `* -/r * 532021: Documents/q3_financial_records.xlsx.gz`,
          forensicInsight: "The -d parameter forces fls to traverse unallocated and deleted directory slots only, giving an instant triage list of purged files.",
          keyFinding: "The flag to display deleted files is '-d'."
        }
      },
      {
        id: "4.3",
        num: "03",
        tag: "INODE EXTRACTION",
        title: "Carve File by Inode Number",
        text: "Which TSK command extracts data blocks for a specific inode to stdout? (four letters)",
        points: 10,
        answer: "icat",
        hint: "icat outputs data content by inode (like Unix cat).",
        walkthrough: {
          stepNum: "03",
          heading: "Step 3: Carving the File Using icat",
          paragraphs: [
            "Once fls identifies inode 532021, you extract its content blocks without mounting the disk using icat."
          ],
          cmd: 'icat "disk_evidence.raw" 532021 > recovered_records.xlsx.gz',
          output: `[+] Carved 104,857 bytes from Inode 532021 into recovered_records.xlsx.gz`,
          forensicInsight: "icat reads the pointer table of the inode directly and streams the allocated data clusters to standard output.",
          keyFinding: "The command to output an inode's contents is 'icat'."
        }
      },
      {
        id: "4.4",
        num: "04",
        tag: "FILE SIGNATURE",
        title: "Archive Signature Triage",
        text: "Magic bytes 1F 8B indicate which compression format? (four letters)",
        points: 10,
        answer: "gzip",
        hint: "GNU zip archive format.",
        walkthrough: {
          stepNum: "04",
          heading: "Step 4: Verifying the Magic Header (1F 8B)",
          paragraphs: [
            "Before trusting the file extension, inspect the first two bytes of the carved payload.",
            "1F 8B is the standardized file signature for gzip compression."
          ],
          cmd: 'xxd -l 8 recovered_records.xlsx.gz',
          output: `00000000: 1f8b 0808 34a2 b166 ...`,
          forensicInsight: "Attackers frequently rename files to avoid keyword alerts. Inspecting magic bytes in a hex editor prevents deceptive extension spoofing.",
          keyFinding: "The compression format with magic bytes 1F 8B is 'gzip'."
        }
      }
    ],
    debrief: {
      mapTitle: "Investigation Roadmap // Inode Carving & File Recovery Pipeline",
      map: [
        {
          step: "01",
          phase: "Image Attachment",
          title: "Raw Volume Ingestion",
          desc: "Attach raw disk image; calculate volume hash baseline without mounting to host.",
          badge: "INGEST"
        },
        {
          step: "02",
          phase: "Filesystem Triage",
          title: "Filesystem Header Auditing",
          desc: "Run fsstat to identify sector sizes, cluster allocations, and root directory offsets.",
          badge: "FSSTAT"
        },
        {
          step: "03",
          phase: "Deleted Directory Parsing",
          title: "Directory Traversal with fls",
          desc: "Execute fls -r -p -d to isolate deleted metadata slots across all directory trees.",
          badge: "FLS"
        },
        {
          step: "04",
          phase: "Inode Block Extraction",
          title: "Direct Cluster Carving via icat",
          desc: "Stream unallocated inode 532021 cluster blocks directly to disk with icat.",
          badge: "ICAT"
        },
        {
          step: "05",
          phase: "Header Validation",
          title: "Magic Bytes Verification",
          desc: "Validate 1F 8B header signature to confirm genuine gzip compression format.",
          badge: "MAGIC BYTES"
        },
        {
          step: "06",
          phase: "Evidence Recovery",
          title: "Spreadsheet Decompression & Analysis",
          desc: "Decompress carved gzip payload and authenticate internal Q3 spreadsheet records.",
          badge: "RECOVERY"
        }
      ],
      whatYouLearned: [
        {
          concept: "TSK Offline Metadata Parsing",
          detail: "The Sleuth Kit reads disk structures directly from raw sectors without mounting, guaranteeing zero modification to timestamps, access logs, or volume journal states."
        },
        {
          concept: "Deleted Inodes vs Overwritten Clusters",
          detail: "When a file is deleted in FAT or ext4, its directory entry is flagged as unallocated (indicated by an asterisk in fls), but its underlying data clusters remain intact until overwritten."
        },
        {
          concept: "Magic Bytes vs File Extensions",
          detail: "Adversaries often disguise malware or stolen archives with innocent extensions (.txt, .log). Verifying magic bytes (e.g. 1F 8B for gzip, 50 4B for zip, 89 50 for PNG) is standard forensic triage."
        },
        {
          concept: "The Power of icat for Carving",
          detail: "icat bypasses the active filesystem driver and queries the inode table directly, allowing precise extraction of unlinked or partially deleted files."
        }
      ],
      cheatSheet: [
        {
          label: "List All Deleted Files with Inodes",
          cmd: 'fls -r -p -d "disk_evidence.raw"',
          comment: "Recursively displays deleted directory records only"
        },
        {
          label: "Carve Specific Inode to File",
          cmd: 'icat "disk_evidence.raw" 532021 > recovered_file.bin',
          comment: "Streams raw inode cluster content to destination"
        },
        {
          label: "Display Volume Filesystem Details",
          cmd: 'fsstat "disk_evidence.raw"',
          comment: "Shows sector size, cluster size, and metadata range"
        },
        {
          label: "Verify Magic Byte Signature",
          cmd: 'xxd -l 16 recovered_file.bin',
          comment: "Inspects leading file bytes in hexadecimal"
        }
      ]
    }
  },
  {
    id: 5,
    phase: 3,
    phaseName: "Memory Forensics",
    title: "Injected Process Triage & Malfind",
    category: "RAM & Memory Forensics",
    difficulty: "Intermediate",
    points: 40,
    time: "1 hour",
    tools: ["Volatility 3", "windows.pslist", "windows.malfind", "windows.netscan"],
    image: "/images/kaspersky_ping_pong_show.jpg",
    scenario: "SOC alerts triggered when a workstation in finance established an unencrypted TCP outbound connection to a bulletproof hosting provider. A 4.5 GB physical RAM image was acquired immediately. You are tasked with analyzing running processes, uncovering code injection / process hollowing (unbacked PAGE_EXECUTE_READWRITE memory pages), and identifying the rogue injected process.",
    caseDetails: {
      caseNum: "2026-1215",
      target: "WKSTN-FIN-09 (Windows 10 x64 RAM)",
      officer: "Enterprise SOC Incident Commander",
      date: "2026-11-23 14:30 UTC",
      witness: "EDR detected anomalous unbacked memory execution inside explorer.exe."
    },
    evidencePackage: {
      title: "Volatility3-Memory-Triage-Package.zip",
      size: "2.4 KB",
      zipPath: "/evidence/challenge-01/evidence-package-ch1.zip",
      files: [
        {
          name: "volatility3-cheat-sheet.txt",
          size: "1.1 KB",
          path: "/evidence/challenge-01/sample_evidence_original.txt",
          desc: "Volatility 3 Windows memory analysis cheat sheet",
          preview: `Volatility 3 Quick Commands:
vol -f memory.raw windows.pslist
vol -f memory.raw windows.malfind
vol -f memory.raw windows.netscan`
        },
        {
          name: "WORKSHEET-memory.txt",
          size: "720 B",
          path: "/evidence/challenge-01/WORKSHEET.txt",
          desc: "Worksheet for logging injected PID and memory offsets",
          preview: `Worksheet: Injected Process PID: 4820
VAD Protection: PAGE_EXECUTE_READWRITE`
        }
      ]
    },
    questions: [
      {
        id: "5.1",
        num: "01",
        tag: "VOLATILITY PLUGIN",
        title: "Code Injection Detection Plugin",
        text: "Which Volatility 3 plugin detects hidden or injected memory regions unbacked by disk files? (one word)",
        points: 10,
        answer: "malfind",
        hint: "malfind searches for hidden or injected code.",
        walkthrough: {
          stepNum: "01",
          heading: "Step 1: Running windows.malfind",
          paragraphs: [
            "Malware often hides by injecting shellcode into legitimate processes like explorer.exe or svchost.exe.",
            "Volatility's 'windows.malfind' plugin scans Virtual Address Descriptors (VAD) for pages with executable and writable permissions unbacked by any mapped DLL or EXE file."
          ],
          cmd: 'vol -f memory.raw windows.malfind',
          output: `PID: 4820  explorer.exe  Process Start: 0x7ff7a10000\n0x0000021b8a920000  0x0000021b8a930000  PAGE_EXECUTE_READWRITE\n4d 5a 90 00 03 00 00 00 ... MZ......`,
          forensicInsight: "Legitimate code is almost never PAGE_EXECUTE_READWRITE unbacked by a file. Finding MZ/PE headers or shellcode NOP sleds in these memory blocks is immediate proof of process injection.",
          keyFinding: "The Volatility 3 plugin for finding injected code is 'malfind'."
        }
      },
      {
        id: "5.2",
        num: "02",
        tag: "MEMORY PROTECTION",
        title: "Target Memory Protection Constant",
        text: "Which memory protection attribute flags suspicious unbacked executable memory? (e.g. PAGE_EXECUTE_READWRITE)",
        points: 10,
        answer: "PAGE_EXECUTE_READWRITE",
        hint: "Combines Execute, Read, and Write permissions.",
        walkthrough: {
          stepNum: "02",
          heading: "Step 2: Identifying Suspicious VAD Protections",
          paragraphs: [
            "In Windows memory management, W^X (Write XOR Execute) protects systems.",
            "When malware injects code, it allocates memory with PAGE_EXECUTE_READWRITE so it can write shellcode and immediately execute it."
          ],
          cmd: 'vol -f memory.raw windows.vadinfo --pid 4820 | grep -i "EXECUTE_READWRITE"',
          output: `Protection: PAGE_EXECUTE_READWRITE (RWX)`,
          forensicInsight: "VAD nodes marked PAGE_EXECUTE_READWRITE that do not reference a file mapping on disk are prime indicators of Cobalt Strike beacons or Metasploit payloads.",
          keyFinding: "The target memory protection constant is 'PAGE_EXECUTE_READWRITE'."
        }
      },
      {
        id: "5.3",
        num: "03",
        tag: "NETWORK TRIAGE",
        title: "RAM Network Socket Extraction",
        text: "Which Volatility 3 plugin maps active and terminated network sockets from RAM? (one word)",
        points: 10,
        answer: "netscan",
        hint: "Scans for network artifacts.",
        walkthrough: {
          stepNum: "03",
          heading: "Step 3: Extracting Sockets with windows.netscan",
          paragraphs: [
            "Memory holds active and recently closed TCP and UDP connections even after network cables are unplugged.",
            "Volatility's 'windows.netscan' reconstructs listening ports, remote IPs, and owning process PIDs."
          ],
          cmd: 'vol -f memory.raw windows.netscan',
          output: `TCPv4  192.168.1.105:49182  185.220.101.5:443  ESTABLISHED  4820  explorer.exe`,
          forensicInsight: "explorer.exe should never maintain an outbound connection to an unknown external public IP over port 443. This correlates the injected memory block directly with C2 exfiltration.",
          keyFinding: "The Volatility 3 plugin for network socket triage is 'netscan'."
        }
      },
      {
        id: "5.4",
        num: "04",
        tag: "PROCESS HIERARCHY",
        title: "Process Tree Hierarchy Plugin",
        text: "Which Volatility 3 plugin lists running processes in a hierarchical parent-child tree? (one word)",
        points: 10,
        answer: "pstree",
        hint: "ps + tree.",
        walkthrough: {
          stepNum: "04",
          heading: "Step 4: Mapping Process Parentage with windows.pstree",
          paragraphs: [
            "Anomalous processes often have abnormal parent processes (e.g. cmd.exe spawned by winword.exe).",
            "Volatility's 'windows.pstree' organizes all processes by Parent Process ID (PPID)."
          ],
          cmd: 'vol -f memory.raw windows.pstree',
          output: `* 0x... 1048  services.exe\n** 0x... 4820  explorer.exe\n*** 0x... 7112  powershell.exe`,
          forensicInsight: "Tracking PPID lineage reveals the initial execution vector and unmasks abnormal child process launches.",
          keyFinding: "The process hierarchy plugin is 'pstree'."
        }
      }
    ],
    debrief: {
      mapTitle: "Investigation Roadmap // RAM Triage & Process Injection Pipeline",
      map: [
        {
          step: "01",
          phase: "Memory Acquisition",
          title: "Physical RAM Ingestion",
          desc: "Acquire full physical memory dump via WinPmem/LiME; calculate SHA-256 intake baseline.",
          badge: "ACQUIRE"
        },
        {
          step: "02",
          phase: "Process Enumeration",
          title: "Process Tree Triage (pslist/pstree)",
          desc: "Enumerate active and unlinked processes; identify abnormal PPID relationships and orphan PIDs.",
          badge: "PSTREE"
        },
        {
          step: "03",
          phase: "Injection Detection",
          title: "VAD Scanning with malfind",
          desc: "Isolate memory blocks with PAGE_EXECUTE_READWRITE protections unbacked by disk files.",
          badge: "MALFIND"
        },
        {
          step: "04",
          phase: "Payload Carving",
          title: "Shellcode & PE Dumping",
          desc: "Extract raw injected memory blocks; locate MZ/PE headers and shellcode jump routines.",
          badge: "DUMP"
        },
        {
          step: "05",
          phase: "Network Correlation",
          title: "Socket Extraction with netscan",
          desc: "Correlate injected PID 4820 with active outbound C2 socket connections on port 443.",
          badge: "NETSCAN"
        },
        {
          step: "06",
          phase: "Attribution Verdict",
          title: "C2 Identification & Root Cause",
          desc: "Attribute payload to fileless in-memory beacon; block external C2 IP on perimeter firewalls.",
          badge: "VERDICT"
        }
      ],
      whatYouLearned: [
        {
          concept: "VAD Structure and Unbacked Executable Memory",
          detail: "Virtual Address Descriptors track memory allocations in Windows. Legitimate executable code is backed by an on-disk binary; memory blocks marked PAGE_EXECUTE_READWRITE without a file backing are hallmarks of code injection."
        },
        {
          concept: "Process Hollowing & DLL Injection Mechanics",
          detail: "Attackers spawn legitimate processes in suspended states, unmap original code, and inject shellcode to blend into task managers and evade signature-based antivirus."
        },
        {
          concept: "Network Sockets in Volatile Memory",
          detail: "Terminated sockets often linger in unallocated pool memory. Volatility's netscan can recover historical connections hours after malware has severed its C2 channel."
        },
        {
          concept: "Parent-Child Process Anomalies",
          detail: "Examining process trees with pstree immediately highlights red flags such as Microsoft Word spawning cmd.exe, or svchost.exe launched from outside System32."
        }
      ],
      cheatSheet: [
        {
          label: "Scan for Injected Code (Volatility 3)",
          cmd: 'vol -f memory.raw windows.malfind',
          comment: "Finds unbacked executable and writable memory regions"
        },
        {
          label: "Process Tree Hierarchy",
          cmd: 'vol -f memory.raw windows.pstree',
          comment: "Displays parent-child process relationships"
        },
        {
          label: "Extract Active & Closed Network Connections",
          cmd: 'vol -f memory.raw windows.netscan',
          comment: "Lists listening and established TCP/UDP sockets"
        },
        {
          label: "Dump Injected Process Memory to Disk",
          cmd: 'vol -f memory.raw windows.dumpfiles --pid 4820',
          comment: "Extracts process memory space for YARA scanning"
        }
      ]
    }
  },
  {
    id: 6,
    phase: 4,
    phaseName: "Network Forensics",
    title: "OpenWire ActiveMQ Exploitation (CVE-2023-46604)",
    category: "PCAP & Network Forensics",
    difficulty: "Intermediate",
    points: 40,
    time: "1 hour",
    tools: ["Wireshark", "tshark", "NetworkMiner", "CyberChef"],
    image: "/images/cyberdefenders/openwire_banner.png",
    scenario: "Network sensors detected an unexpected spike in outbound traffic on port 61616 originating from an internal Linux application server running Apache ActiveMQ. Reconstruct the raw PCAP stream, trace the OpenWire marshaling vulnerability exploitation, identify the staging C2, and extract the reverse shell payload.",
    caseDetails: {
      caseNum: "2026-1228",
      target: "APPSRVR-MQ-01 (Ubuntu 22.04 LTS)",
      officer: "DFIR Network Threat Analyst",
      date: "2026-11-24 16:00 UTC",
      witness: "Snort IDS alert: ET EXPLOIT Apache ActiveMQ RCE (CVE-2023-46604)."
    },
    evidencePackage: {
      title: "OpenWire-PCAP-Analysis-Package.zip",
      size: "3.2 KB",
      zipPath: "/evidence/challenge-01/evidence-package-ch1.zip",
      files: [
        {
          name: "openwire-wireshark-filters.txt",
          size: "950 B",
          path: "/evidence/challenge-01/sample_evidence_original.txt",
          desc: "Wireshark display filters for OpenWire triage",
          preview: `Wireshark Filters:
tcp.port == 61616
ip.src == 146.190.21.91
http.request.method == "GET"`
        },
        {
          name: "WORKSHEET-network.txt",
          size: "680 B",
          path: "/evidence/challenge-01/WORKSHEET.txt",
          desc: "Worksheet for logging C2 IPs and exploited ports",
          preview: `Worksheet: Exploited Port: 61616
C2 IP: 146.190.21.91
Dropped Binary: docker`
        }
      ]
    },
    questions: [
      {
        id: "6.1",
        num: "01",
        tag: "EXPLOITED PORT",
        title: "Vulnerable Service Port Number",
        text: "What default TCP port does Apache ActiveMQ OpenWire service listen on? (five digits)",
        points: 10,
        answer: "61616",
        hint: "Standard ActiveMQ OpenWire TCP port.",
        walkthrough: {
          stepNum: "01",
          heading: "Step 1: Identifying the Target Service Port",
          paragraphs: [
            "Reviewing Statistics -> Conversations in Wireshark shows heavy traffic directed at port 61616.",
            "Port 61616 is the standard default port for Apache ActiveMQ OpenWire protocol."
          ],
          cmd: 'tshark -r capture.pcap -q -z conv,tcp',
          output: `146.190.21.91:52184 <-> 10.0.0.15:61616  Frames: 42  Bytes: 8,410`,
          forensicInsight: "OpenWire is a cross-language wire protocol used by ActiveMQ brokers. Port 61616 should never be exposed to untrusted external networks.",
          keyFinding: "The default port for ActiveMQ OpenWire is '61616'."
        }
      },
      {
        id: "6.2",
        num: "02",
        tag: "DROPPED PAYLOAD",
        title: "Disguised Executable Name",
        text: "What was the malicious reverse shell executable name downloaded over HTTP? (one word)",
        points: 10,
        answer: "docker",
        hint: "Disguised as a common containerization engine.",
        walkthrough: {
          stepNum: "02",
          heading: "Step 2: Tracking the Second Staging HTTP Stream",
          paragraphs: [
            "Following the initial exploit on port 61616, the compromised server issues an outbound HTTP GET request to a staging server.",
            "Filtering by 'http.request' reveals the server downloading an ELF executable disguised as 'docker'."
          ],
          cmd: 'tshark -r capture.pcap -Y "http.request" -T fields -e http.request.uri',
          output: `/docker`,
          forensicInsight: "Adversaries routinely disguise malicious implants under legitimate system utility names like 'docker', 'systemd', or 'cron' to blend into Linux process lists.",
          keyFinding: "The disguised executable name is 'docker'."
        }
      },
      {
        id: "6.3",
        num: "03",
        tag: "WIRESHARK FILTER",
        title: "Isolate Source IP Filter",
        text: "Wireshark display filter to view packets sent from source IP 146.190.21.91? (e.g. ip.src == ...)",
        points: 10,
        answer: "ip.src == 146.190.21.91",
        hint: "ip.src == ...",
        walkthrough: {
          stepNum: "03",
          heading: "Step 3: Constructing Wireshark Display Filter",
          paragraphs: [
            "To view all communications initiated by the adversary, filter by source IP address."
          ],
          cmd: 'tshark -r capture.pcap -Y "ip.src == 146.190.21.91"',
          output: `1  0.000000  146.190.21.91 -> 10.0.0.15  TCP 66 52184 -> 61616 [SYN]`,
          forensicInsight: "Using precise boolean display filters in Wireshark isolates the exact attack timeline without distraction from benign broadcast chatter.",
          keyFinding: "The display filter is 'ip.src == 146.190.21.91'."
        }
      },
      {
        id: "6.4",
        num: "04",
        tag: "VULNERABILITY IDENTIFIER",
        title: "Target CVE Vulnerability",
        text: "Which ActiveMQ RCE vulnerability CVE was exploited? (e.g. CVE-2023-46604)",
        points: 10,
        answer: "CVE-2023-46604",
        hint: "Disclosed in late 2023.",
        walkthrough: {
          stepNum: "04",
          heading: "Step 4: Mapping Exploit Telemetry to CVE",
          paragraphs: [
            "Inspecting the TCP stream on port 61616 shows an unvalidated ClassPathXmlApplicationContext object being marshaled.",
            "This matches the critical Remote Code Execution vulnerability CVE-2023-46604."
          ],
          cmd: 'tshark -r capture.pcap -Y "tcp.port == 61616" -x | grep -i "ClassPathXml"',
          output: `org.springframework.context.support.ClassPathXmlApplicationContext`,
          forensicInsight: "CVE-2023-46604 allows unauthenticated attackers with network access to run arbitrary shell commands by instantiating arbitrary classes via OpenWire marshaling.",
          keyFinding: "The exploited vulnerability is 'CVE-2023-46604'."
        }
      }
    ],
    debrief: {
      mapTitle: "Investigation Roadmap // PCAP Forensics & Exploit Reconstruction",
      map: [
        {
          step: "01",
          phase: "Packet Ingestion",
          title: "PCAP Stream Reassembly",
          desc: "Ingest network capture; analyze IP conversation statistics to locate top bandwidth talkers.",
          badge: "INGEST"
        },
        {
          step: "02",
          phase: "Port Triage",
          title: "Service Discovery (Port 61616)",
          desc: "Isolate traffic on port 61616; identify OpenWire broker wire-format negotiation.",
          badge: "PORT"
        },
        {
          step: "03",
          phase: "Exploit Analysis",
          title: "CVE-2023-46604 Marshaling",
          desc: "Carve TCP stream bytes; detect ClassPathXmlApplicationContext remote XML loading.",
          badge: "CVE"
        },
        {
          step: "04",
          phase: "Staging Triage",
          title: "Secondary HTTP Payload Fetch",
          desc: "Follow outbound HTTP stream to second C2; extract URI request for disguised 'docker' binary.",
          badge: "PAYLOAD"
        },
        {
          step: "05",
          phase: "Artifact Carving",
          title: "Export HTTP Objects",
          desc: "Carve ELF executable from packet stream; compute SHA-256 hash for threat intelligence lookup.",
          badge: "CARVE"
        },
        {
          step: "06",
          phase: "Remediation",
          title: "Firewall ACLs & Patching",
          desc: "Blacklist external C2 IPs on firewall; apply ActiveMQ security patch 5.18.3.",
          badge: "DEFENSE"
        }
      ],
      whatYouLearned: [
        {
          concept: "OpenWire Protocol Insecurities",
          detail: "OpenWire allows serialization of Java objects over TCP. When deserialization lacks strict class allowlisting, attackers can trigger instant remote code execution."
        },
        {
          concept: "Multi-Stage Attack Architecture",
          detail: "Adversaries rarely drop their main payload in the initial exploit packet. They exploit the service, execute a lightweight curl/wget command, and fetch the main payload from a secondary staging server."
        },
        {
          concept: "Disguised Executable Naming",
          detail: "Attackers name malicious binaries after common daemons ('docker', 'nginx', 'sshd') to avoid immediate suspicion during quick ps aux checks by system administrators."
        },
        {
          concept: "Wireshark Stream Follow vs Packet Slicing",
          detail: "Individual packets only show fragments. Right-clicking and selecting 'Follow -> TCP Stream' reassembles the full application conversation into readable sequential plaintext."
        }
      ],
      cheatSheet: [
        {
          label: "Filter ActiveMQ Port Traffic",
          cmd: "tcp.port == 61616",
          comment: "Isolates OpenWire protocol communications"
        },
        {
          label: "Filter HTTP GET Requests",
          cmd: 'http.request.method == "GET"',
          comment: "Reveals outbound payload downloads"
        },
        {
          label: "Tshark Top Conversations Breakdown",
          cmd: "tshark -r capture.pcap -q -z conv,ip",
          comment: "Summarizes all IP conversations by bytes transferred"
        },
        {
          label: "Export HTTP Objects via Tshark",
          cmd: "tshark -r capture.pcap --export-objects http,./extracted_files",
          comment: "Carves all files transmitted over HTTP from the capture"
        }
      ]
    }
  },
  {
    id: 7,
    phase: 5,
    phaseName: "Log Analysis",
    title: "The Phantom Logon & Event ID 4624 Triage",
    category: "Windows Event Logs & SIEM",
    difficulty: "Beginner",
    points: 40,
    time: "45 min",
    tools: ["PowerShell", "Get-WinEvent", "Event Viewer", "Hayabusa"],
    image: "/images/catctf_horus_ra.jpg",
    scenario: "At 02:45 AM, an unknown entity connected to a high-value finance server. Security event logs were exported as an EVTX archive. Triage the event stream to differentiate local vs network logons, identify failed authentication attempts preceding the breach, and determine the exact Logon Type used by the adversary.",
    caseDetails: {
      caseNum: "2026-1235",
      target: "DC-PRIMARY-01 (Windows Server 2022 EVTX)",
      officer: "DFIR SIEM Threat Hunter",
      date: "2026-11-25 09:00 UTC",
      witness: "SOC alert: Abnormal off-hours administrative logon."
    },
    evidencePackage: {
      title: "Security-EVTX-Log-Package.zip",
      size: "2.1 KB",
      zipPath: "/evidence/challenge-01/evidence-package-ch1.zip",
      files: [
        {
          name: "logon-types-reference.txt",
          size: "820 B",
          path: "/evidence/challenge-01/sample_evidence_original.txt",
          desc: "Windows Logon Types Quick Reference (2, 3, 10...)",
          preview: `Windows Logon Types:
Type 2: Interactive (keyboard/console)
Type 3: Network (SMB, PsExec, WMI)
Type 10: Remote Interactive (RDP / Terminal Server)`
        },
        {
          name: "WORKSHEET-logs.txt",
          size: "600 B",
          path: "/evidence/challenge-01/WORKSHEET.txt",
          desc: "Worksheet for logging Event IDs and Logon Types",
          preview: `Worksheet: Event ID 4624 (Logon Type 10 - RDP)
Failed Event ID: 4625`
        }
      ]
    },
    questions: [
      {
        id: "7.1",
        num: "01",
        tag: "SUCCESSFUL LOGON",
        title: "Successful Logon Event ID",
        text: "Windows Security Event ID representing a successful account logon? (four digits)",
        points: 10,
        answer: "4624",
        hint: "Standard 4624 event.",
        walkthrough: {
          stepNum: "01",
          heading: "Step 1: Filtering for Event ID 4624",
          paragraphs: [
            "Every time any account logs into Windows, the Local Security Authority Subsystem Service (LSASS) writes an event to the Security log.",
            "Event ID 4624 signifies 'An account was successfully logged on'."
          ],
          cmd: 'Get-WinEvent -FilterHashtable @{LogName="Security"; Id=4624} -MaxEvents 5',
          output: `TimeCreated          Id LevelDisplayName Message\n11/25/2026 02:45:12 4624 Information      An account was successfully logged on...`,
          forensicInsight: "Event ID 4624 records the account name, domain, logon process, network source IP address, and crucial Logon Type.",
          keyFinding: "The successful logon event ID is '4624'."
        }
      },
      {
        id: "7.2",
        num: "02",
        tag: "REMOTE INTERACTIVE",
        title: "RDP Remote Interactive Logon Type",
        text: "Logon Type indicating a Remote Interactive (RDP / Terminal Services) session? (one or two digits)",
        points: 10,
        answer: "10",
        hint: "Logon Type 10.",
        walkthrough: {
          stepNum: "02",
          heading: "Step 2: Identifying Logon Type 10 (RemoteInteractive)",
          paragraphs: [
            "Windows categorizes how a user connects using 'Logon Types'.",
            "Logon Type 10 explicitly indicates a Remote Interactive session using Remote Desktop Protocol (RDP)."
          ],
          cmd: '(Get-WinEvent -FilterHashtable @{LogName="Security"; Id=4624} -MaxEvents 1).Properties[8].Value',
          output: `10`,
          forensicInsight: "Spotting Logon Type 10 during non-business hours originating from external or non-jumpbox IPs is a high-confidence indicator of unauthorized RDP compromise.",
          keyFinding: "The Remote Interactive logon type is '10'."
        }
      },
      {
        id: "7.3",
        num: "03",
        tag: "NETWORK LOGON",
        title: "Network Connection Logon Type",
        text: "Logon Type indicating a Network connection (e.g. PsExec / SMB shares)? (one digit)",
        points: 10,
        answer: "3",
        hint: "Logon Type 3.",
        walkthrough: {
          stepNum: "03",
          heading: "Step 3: Understanding Logon Type 3 (Network)",
          paragraphs: [
            "When tools like PsExec, WMI, or SMB access network shared folders, credentials are validated without launching a desktop GUI.",
            "Windows assigns these connections Logon Type 3."
          ],
          cmd: '# Logon Type 3 = Network (SMB, PsExec, RPC)',
          output: `LogonType: 3`,
          forensicInsight: "Lateral movement tools like Impacket or PsExec heavily generate Logon Type 3 events across internal servers.",
          keyFinding: "The Network connection logon type is '3'."
        }
      },
      {
        id: "7.4",
        num: "04",
        tag: "FAILED LOGON",
        title: "Failed Logon Event ID",
        text: "Windows Security Event ID representing a failed logon attempt? (four digits)",
        points: 10,
        answer: "4625",
        hint: "One higher than 4624.",
        walkthrough: {
          stepNum: "04",
          heading: "Step 4: Detecting Brute Force with Event ID 4625",
          paragraphs: [
            "Before an attacker succeeds, they often attempt password spraying or brute forcing.",
            "Failed authentication attempts are logged as Event ID 4625."
          ],
          cmd: 'Get-WinEvent -FilterHashtable @{LogName="Security"; Id=4625} | Measure-Object',
          output: `Count: 148 failed attempts preceding Event 4624`,
          forensicInsight: "A cluster of Event ID 4625s followed immediately by a single 4624 is the classic signature of an adversary successfully guessing or brute-forcing credentials.",
          keyFinding: "The failed logon event ID is '4625'."
        }
      }
    ],
    debrief: {
      mapTitle: "Investigation Roadmap // Windows EVTX Authentication Triage",
      map: [
        {
          step: "01",
          phase: "Log Ingestion",
          title: "EVTX Archive Ingestion",
          desc: "Ingest Windows Security.evtx; verify log record continuity and check for cleared log event 1102.",
          badge: "INGEST"
        },
        {
          step: "02",
          phase: "Baseline Filtering",
          title: "Authentication Querying (4624/4625)",
          desc: "Execute Get-WinEvent filtering on Event IDs 4624 (Success) and 4625 (Failure).",
          badge: "QUERY"
        },
        {
          step: "03",
          phase: "Brute Force Audit",
          title: "Failed Logon Threshold Analysis",
          desc: "Count 4625 occurrences; identify 148 failed attempts within a 5-minute window.",
          badge: "BRUTE FORCE"
        },
        {
          step: "04",
          phase: "Logon Type Correlation",
          title: "Logon Type 10 Triage",
          desc: "Inspect 4624 event payload; determine Logon Type 10 (Remote Desktop Protocol).",
          badge: "TYPE 10"
        },
        {
          step: "05",
          phase: "Origin Attribution",
          title: "Source Workstation IP Extraction",
          desc: "Extract IpAddress and TargetUserName from XML event data to locate the ingress pivot point.",
          badge: "ATTRIBUTION"
        },
        {
          step: "06",
          phase: "Containment",
          title: "Account Suspension & Session Kill",
          desc: "Revoke compromised user Kerberos TGT; terminate active RDP session via qwinsta/rwinsta.",
          badge: "CONTAIN"
        }
      ],
      whatYouLearned: [
        {
          concept: "Significance of Windows Logon Types",
          detail: "Logon Types are essential for determining attack vector: Type 2 is physical keyboard, Type 3 is network/SMB/PsExec, Type 10 is RDP, Type 5 is Windows services, and Type 9 is NewCredentials (RunAs /netonly)."
        },
        {
          concept: "Correlating 4625 (Failures) with 4624 (Success)",
          detail: "A high volume of 4625 events targeting multiple accounts indicates password spraying. When followed by a single 4624, you have identified the exact timestamp of account compromise."
        },
        {
          concept: "Event 1102 & Audit Log Tampering",
          detail: "Adversaries often attempt to clear the event log before exiting. Event ID 1102 ('The audit log was cleared') is logged immediately and records the username who issued the clear command."
        },
        {
          concept: "Fast PowerShell Event Parsing",
          detail: "Using Get-WinEvent with -FilterHashtable performs filtering in kernel space before objects are passed to user space, parsing 100,000 events in seconds."
        }
      ],
      cheatSheet: [
        {
          label: "Query Successful Logons (PowerShell)",
          cmd: 'Get-WinEvent -FilterHashtable @{LogName="Security"; Id=4624} -MaxEvents 10',
          comment: "Lists recent successful account authentications"
        },
        {
          label: "Query Failed Logons (PowerShell)",
          cmd: 'Get-WinEvent -FilterHashtable @{LogName="Security"; Id=4625} -MaxEvents 10',
          comment: "Lists recent failed authentication attempts"
        },
        {
          label: "Filter for RDP Logons (Logon Type 10)",
          cmd: 'Get-WinEvent -FilterXPath "*[System[(EventID=4624)] and EventData[Data[@Name=\'LogonType\']=\'10\']]" -LogName Security',
          comment: "XPath filter isolating Remote Desktop logins"
        },
        {
          label: "Check for Log Clearing Event",
          cmd: 'Get-WinEvent -FilterHashtable @{LogName="Security"; Id=1102}',
          comment: "Detects if audit logs were cleared by adversary"
        }
      ]
    }
  },
  {
    id: 8,
    phase: 6,
    phaseName: "Incident Response",
    title: "RedLine Stealer Enterprise Triage",
    category: "Enterprise Incident Response",
    difficulty: "Advanced",
    points: 40,
    time: "1-2 hours",
    tools: ["Volatility 3", "Wireshark", "RegRipper", "YARA"],
    image: "/images/cyberdefenders/red_stealer_banner.jpg",
    scenario: "An employee opened a phishing attachment disguised as an invoice. Within minutes, master passwords, cryptocurrency keys, and browser sessions were stolen. As lead IR investigator, correlate memory injection, per-user registry persistence, and C2 exfiltration to formulate the incident root cause and containment strategy.",
    caseDetails: {
      caseNum: "2026-1249",
      target: "WKSTN-SALES-14 (Windows 11 Enterprise)",
      officer: "Enterprise DFIR Incident Commander",
      date: "2026-11-26 11:30 UTC",
      witness: "Employee reported sudden high CPU usage and browser extension crashes."
    },
    evidencePackage: {
      title: "RedLine-IR-Capstone-Package.zip",
      size: "2.8 KB",
      zipPath: "/evidence/challenge-01/evidence-package-ch1.zip",
      files: [
        {
          name: "ir-triage-playbook.txt",
          size: "980 B",
          path: "/evidence/challenge-01/sample_evidence_original.txt",
          desc: "NIST SP 800-61 Incident Response Playbook",
          preview: `NIST IR Lifecycle:
1. Preparation
2. Detection & Analysis
3. Containment, Eradication & Recovery
4. Post-Incident Activity`
        },
        {
          name: "WORKSHEET-capstone.txt",
          size: "650 B",
          path: "/evidence/challenge-01/WORKSHEET.txt",
          desc: "Capstone incident response master log worksheet",
          preview: `Worksheet: Malware Family: RedLine
Persistence Hive: NTUSER.DAT
Exfiltration C2: Telegram API`
        }
      ]
    },
    questions: [
      {
        id: "8.1",
        num: "01",
        tag: "MALWARE FAMILY",
        title: "Stealer Malware Identification",
        text: "What infamous commodity credential and token stealer malware family was identified? (one word)",
        points: 10,
        answer: "redline",
        hint: "RedLine stealer.",
        walkthrough: {
          stepNum: "01",
          heading: "Step 1: Identifying the RedLine Stealer Payload",
          paragraphs: [
            "YARA rules executed against memory and carved binaries matched known signatures for RedLine stealer.",
            "RedLine targets Chrome SQLite databases, Discord tokens, FileZilla credentials, and crypto wallet extensions."
          ],
          cmd: 'yara -r redline_rules.yar /evidence/extracted/',
          output: `[+] Rule RedLine_Stealer_Generic matched on invoice_review.exe`,
          forensicInsight: "RedLine is one of the most widespread InfoStealer-as-a-Service platforms sold on underground forums.",
          keyFinding: "The malware family is 'redline'."
        }
      },
      {
        id: "8.2",
        num: "02",
        tag: "USER REGISTRY",
        title: "Per-User Registry Hive File",
        text: "Which Windows per-user registry hive contains personal user Run and TypedURLs keys? (e.g. NTUSER.DAT)",
        points: 10,
        answer: "NTUSER.DAT",
        hint: "NTUSER.DAT.",
        walkthrough: {
          stepNum: "02",
          heading: "Step 2: Inspecting NTUSER.DAT for User Persistence",
          paragraphs: [
            "Because the malware executed under the user's unprivileged session, it established persistence inside the user's own hive: C:\\Users\\<Username>\\NTUSER.DAT.",
            "The Run key under HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run executes every time that user logs on."
          ],
          cmd: 'rip.exe -r "C:\\Users\\victim\\NTUSER.DAT" -p user_run',
          output: `Run Key: C:\\Users\\victim\\AppData\\Local\\Temp\\update_service.exe`,
          forensicInsight: "Threat actors lacking admin privileges cannot write to HKLM, so they default to HKCU inside NTUSER.DAT.",
          keyFinding: "The per-user registry hive is 'NTUSER.DAT'."
        }
      },
      {
        id: "8.3",
        num: "03",
        tag: "EXFILTRATION CHANNEL",
        title: "Abused C2 Messaging API",
        text: "What chat service API was abused as the exfiltration C2 channel? (e.g. telegram)",
        points: 10,
        answer: "telegram",
        hint: "Telegram bot API.",
        walkthrough: {
          stepNum: "03",
          heading: "Step 3: Uncovering Telegram Bot Exfiltration",
          paragraphs: [
            "Network packet inspection reveals HTTPS connections to api.telegram.org.",
            "Adversaries frequently use Telegram bots as cheap, resilient C2 infrastructure that blends into normal HTTPS traffic."
          ],
          cmd: 'tshark -r capture.pcap -Y "tls.handshake.extensions_server_name contains \'telegram\'"',
          output: `Server Name: api.telegram.org`,
          forensicInsight: "Using legitimate messaging APIs bypasses legacy IP reputation blocks, necessitating behavioral TLS and egress filtering.",
          keyFinding: "The abused C2 service is 'telegram'."
        }
      },
      {
        id: "8.4",
        num: "04",
        tag: "INCIDENT PHASE",
        title: "Immediate Threat Isolation Phase",
        text: "Which core incident response phase immediately isolates the compromised asset? (one word, e.g. containment)",
        points: 10,
        answer: "containment",
        hint: "Containment phase (NIST SP 800-61).",
        walkthrough: {
          stepNum: "04",
          heading: "Step 4: Executing the Containment Phase",
          paragraphs: [
            "Per NIST SP 800-61, once active exfiltration is identified, the response team executes 'Containment'.",
            "This involves isolating the host from the network, disabling compromised accounts, and revoking API tokens."
          ],
          cmd: '# NIST Phase: Containment, Eradication & Recovery',
          output: `Status: Host isolated from network via EDR containment action.`,
          forensicInsight: "Containment halts lateral movement and ongoing data exfiltration while preserving RAM and disk evidence for root cause analysis.",
          keyFinding: "The incident response phase is 'containment'."
        }
      }
    ],
    debrief: {
      mapTitle: "Investigation Roadmap // Enterprise Incident Response Pipeline",
      map: [
        {
          step: "01",
          phase: "Detection & Alerting",
          title: "Initial Alert & Triage",
          desc: "Receive EDR alerts; triage host CPU spikes and identify suspicious process invoice_review.exe.",
          badge: "DETECT"
        },
        {
          step: "02",
          phase: "Containment",
          title: "Host Isolation & Token Revocation",
          desc: "Isolate host from enterprise network; revoke user credentials, active VPN sessions, and API tokens.",
          badge: "CONTAIN"
        },
        {
          step: "03",
          phase: "Evidence Acquisition",
          title: "RAM & Triage Disk Collection",
          desc: "Acquire live volatile memory dump and triage disk artifacts ($MFT, EVTX, Registry, Prefetch).",
          badge: "COLLECT"
        },
        {
          step: "04",
          phase: "Forensic Analysis",
          title: "Multi-Vector Correlation",
          desc: "Correlate YARA RedLine matches, NTUSER.DAT Run keys, and Telegram TLS exfiltration packets.",
          badge: "ANALYZE"
        },
        {
          step: "05",
          phase: "Eradication & Recovery",
          title: "Implant Removal & System Rebuild",
          desc: "Purge malware persistence artifacts; rebuild host from gold image; restore verified data.",
          badge: "ERADICATE"
        },
        {
          step: "06",
          phase: "Post-Incident Lessons",
          title: "Executive Report & Rule Hardening",
          desc: "Document root-cause findings; deploy Sigma rules and block Telegram C2 channels across proxy.",
          badge: "LESSONS"
        }
      ],
      whatYouLearned: [
        {
          concept: "Modern InfoStealer Operating Model",
          detail: "InfoStealers like RedLine, Lumma, and Vidar focus on speed: they rapidly query browser SQLite databases (Login Data, Cookies, Web Data), package them in memory, and exfiltrate within minutes."
        },
        {
          concept: "Living-off-the-Cloud (LotC) Exfiltration",
          detail: "Adversaries abuse legitimate services (Telegram, Discord, OneDrive, GitHub) as C2 channels to blend into enterprise egress traffic and evade IP-based blocking."
        },
        {
          concept: "NIST Incident Response Lifecycle",
          detail: "A disciplined DFIR team follows Preparation -> Detection & Analysis -> Containment, Eradication & Recovery -> Post-Incident Activity. Containment must happen before eradication to preserve investigative telemetry."
        },
        {
          concept: "Enterprise Credential Invalidation",
          detail: "When stealer malware compromises a machine, changing active passwords is not enough. All active session cookies and OAuth refresh tokens must be revoked to prevent session hijacking."
        }
      ],
      cheatSheet: [
        {
          label: "Scan Directory with YARA Signatures",
          cmd: "yara -r redline_rules.yar /evidence/extracted/",
          comment: "Identifies RedLine stealer binary signatures"
        },
        {
          label: "Extract User Run Persistence (RegRipper)",
          cmd: 'rip.exe -r "C:\\Users\\victim\\NTUSER.DAT" -p user_run',
          comment: "Parses user autorun registry entries"
        },
        {
          label: "Filter Telegram C2 Exfiltration Sockets",
          cmd: "tshark -r capture.pcap -Y \"tls.handshake.extensions_server_name contains 'telegram'\"",
          comment: "Identifies abused Telegram bot communications"
        },
        {
          label: "Audit Recent Prefetch Executions",
          cmd: 'Get-ChildItem "C:\\Windows\\Prefetch\\*.pf" | Sort-Object LastWriteTime -Descending | Select -First 10',
          comment: "Identifies recently launched malicious executables"
        }
      ]
    }
  }
];

const TRACKS = [
  {
    phase: 1,
    id: "phase-1",
    title: "Fundamentals",
    subtitle: "Hashing, Forensic Imaging & Filesystem Recon",
    desc: "Master foundational digital forensics: verifying evidence integrity with cryptographic hashes, acquiring bit-stream disk images with FTK Imager, and performing initial read-only filesystem reconnaissance.",
    duration: "Week 1",
    tag: "TRACK 01 // UNLOCKED",
    accentColor: "emerald"
  },
  {
    phase: 2,
    id: "phase-2",
    title: "Disk Forensics & Windows Artifacts",
    subtitle: "NTFS $MFT, Inodes, Prefetch & Shellbags",
    desc: "Recover deleted files with The Sleuth Kit, parse NTFS Master File Table ($MFT) attributes, audit application execution via Prefetch, and trace user folder access with Shellbags.",
    duration: "Week 2-3",
    tag: "TRACK 02 // UNLOCKED",
    accentColor: "cyan"
  },
  {
    phase: 3,
    id: "phase-3",
    title: "Memory Forensics & RAM Triage",
    subtitle: "Volatility 3, Process Injection & Rootkits",
    desc: "Analyze live physical memory dumps, detect code injection and process hollowing (malfind), reconstruct network sockets, and unmask stealth kernel rootkits.",
    duration: "Week 4-5",
    tag: "TRACK 03 // UNLOCKED",
    accentColor: "purple"
  },
  {
    phase: 4,
    id: "phase-4",
    title: "Network Forensics & PCAP Analysis",
    subtitle: "Wireshark, TCP Streams & C2 Hunting",
    desc: "Reconstruct multi-protocol packet captures, identify ActiveMQ OpenWire RCE exploits, extract dropped malware binaries from HTTP streams, and hunt DNS covert channels.",
    duration: "Week 6",
    tag: "TRACK 04 // UNLOCKED",
    accentColor: "sky"
  },
  {
    phase: 5,
    id: "phase-5",
    title: "Threat Hunting & SIEM Log Analysis",
    subtitle: "Event IDs 4624/4625, Sysmon & Lateral Movement",
    desc: "Triage Windows Security and Sysmon EVTX logs, detect pass-the-hash and credential spraying, differentiate Logon Types 3 vs 10, and hunt lateral movement.",
    duration: "Week 7",
    tag: "TRACK 05 // UNLOCKED",
    accentColor: "amber"
  },
  {
    phase: 6,
    id: "phase-6",
    title: "Incident Response Capstone",
    subtitle: "RedLine Stealer & Enterprise Breach Triage",
    desc: "End-to-end multi-vector intrusion investigation synthesizing disk, memory, network, and registry telemetry to build an executive timeline and root-cause verdict.",
    duration: "Week 8",
    tag: "TRACK 06 // UNLOCKED",
    accentColor: "rose"
  }
];

export default function LearnPage() {
  const [activeTab, setActiveTab] = useState("roadmap"); // "roadmap" (All 6 Tracks Roadmap - default) | "course" (THM Continuous Course Room)
  const [activeChallenge, setActiveChallenge] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTrack, setSelectedTrack] = useState("ALL");
  const [selectedDifficulty, setSelectedDifficulty] = useState("ALL");
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);
  const [copiedFile, setCopiedFile] = useState(null);
  
  // Challenge view mode: 'challenge' (clean lab) vs 'writeup' (full walkthrough with photos)
  const [challengeMode, setChallengeMode] = useState("challenge");
  const [expandedWalkthroughs, setExpandedWalkthroughs] = useState({});

  // Active question scroll indicator for sidebar
  const [activeQuestionId, setActiveQuestionId] = useState(null);

  // Progressive hints state: maps question ID to number of revealed hints (0 to 3)
  const [revealedHints, setRevealedHints] = useState({});

  const handleRevealHint = (qId, maxHints = 3) => {
    setRevealedHints((prev) => ({
      ...prev,
      [qId]: Math.min(maxHints, (prev[qId] || 0) + 1)
    }));
  };

  // Scroll tracking and active section spy for left progress bar
  const [scrollPercent, setScrollPercent] = useState(0);
  const [activeSection, setActiveSection] = useState("intro");

  // Chapter 03 Interactive Recon Checklist state
  const [checklist, setChecklist] = useState({
    0: false,
    1: false,
    2: false,
    3: false,
    4: false,
    5: false,
    6: false,
  });

  const toggleChecklist = (idx) => {
    setChecklist((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };
  const completedChecklistCount = Object.values(checklist).filter(Boolean).length;

  // Memoized Phase 1 Chapters
  const ch1 = useMemo(() => CHALLENGES.find((c) => c.id === 1), []);
  const ch2 = useMemo(() => CHALLENGES.find((c) => c.id === 2), []);
  const ch3 = useMemo(() => CHALLENGES.find((c) => c.id === 3), []);

  const phase1Questions = useMemo(() => {
    return [...(ch1?.questions || []), ...(ch2?.questions || []), ...(ch3?.questions || [])];
  }, [ch1, ch2, ch3]);

  // Filterable tracks list & difficulties for the Roadmap Grid
  const tracksList = useMemo(() => [
    { id: "ALL", label: "All Tracks" },
    ...TRACKS.map((t) => ({ id: t.phase.toString(), label: `Track 0${t.phase}: ${t.title}` }))
  ], []);

  const difficulties = ["ALL", "Beginner", "Intermediate", "Advanced"];

  // Filter challenges based on search, track, and difficulty
  const filteredChallenges = useMemo(() => {
    return CHALLENGES.filter((c) => {
      const matchTrack = selectedTrack === "ALL" || c.phase.toString() === selectedTrack;
      const matchDiff = selectedDifficulty === "ALL" || c.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.scenario.toLowerCase().includes(q) ||
        (c.tools && c.tools.some((t) => t.toLowerCase().includes(q))) ||
        (c.phaseName && c.phaseName.toLowerCase().includes(q)) ||
        c.difficulty.toLowerCase().includes(q);
      return matchTrack && matchDiff && matchSearch;
    });
  }, [selectedTrack, selectedDifficulty, searchQuery]);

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

  // Scroll tracking effect for reading progress line and active chapter spy
  useEffect(() => {
    if (activeTab !== "course" || activeChallenge) return;

    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100)));
        setScrollPercent(pct);
      }

      const sections = ["intro", "chapter-1", "chapter-2", "chapter-3", "debrief"];
      let current = "intro";
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 260) {
            current = s;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeTab, activeChallenge]);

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
    // Find target question across all curriculum challenges
    const targetQ = CHALLENGES.flatMap((c) => c.questions).find((q) => q.id === qId);

    if (!targetQ) return;

    const isMatch = (targetQ.answer && targetQ.answer.toLowerCase() === normalized) ||
      (Array.isArray(targetQ.answerHash)
        ? targetQ.answerHash.includes(computed)
        : targetQ.answerHash === computed);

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

  const phase1SolvedCount = useMemo(() => {
    return phase1Questions.filter((q) => progress.solved && progress.solved[q.id]).length;
  }, [phase1Questions, progress.solved]);

  const toggleQuestionWalkthrough = (qId) => {
    setExpandedWalkthroughs((prev) => ({
      ...prev,
      [qId]: !prev[qId]
    }));
  };

  const expandAllWalkthroughs = (qList) => {
    setExpandedWalkthroughs((prev) => {
      const next = { ...prev };
      (qList || []).forEach((q) => { next[q.id] = true; });
      return next;
    });
  };

  const collapseAllWalkthroughs = (qList) => {
    setExpandedWalkthroughs((prev) => {
      const next = { ...prev };
      (qList || []).forEach((q) => { next[q.id] = false; });
      return next;
    });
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

  // Helper renderer for TryHackMe question cards
  const renderQuestionCard = (q, ch) => {
    const isSolved = progress.solved && progress.solved[q.id];
    const fb = feedback[q.id];
    const isWalkthroughOpen = expandedWalkthroughs[q.id];
    const hintsList = Array.isArray(q.hints) ? q.hints : (q.hint ? [q.hint] : []);
    const totalHints = hintsList.length;
    const revealedCount = revealedHints[q.id] || 0;

    return (
      <div
        key={q.id}
        id={`q-${q.id}`}
        className={`p-4 sm:p-5 rounded-xl border transition-all ${
          isSolved
            ? "bg-emerald-950/20 border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.1)]"
            : "bg-[#0b0c10]/90 border-zinc-800/80 hover:border-zinc-700"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 font-bold">
              Question {q.num}
            </span>
            <span className="text-zinc-500">•</span>
            <span className="text-emerald-400 font-bold uppercase">{q.tag}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-cyan-400 font-bold">+{q.points} PTS</span>
            {isSolved && (
              <span className="px-2 py-0.5 rounded bg-emerald-500 text-black font-bold uppercase text-[10px]">
                SOLVED
              </span>
            )}
          </div>
        </div>

        <h4 className="font-sans font-bold text-sm text-white mb-2">{q.title}</h4>
        <p className="font-mono text-xs text-zinc-300 leading-relaxed mb-4">{q.text}</p>

        {/* Answer Submission Form */}
        <div className="space-y-2">
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              placeholder={isSolved ? "Solved! Flag captured." : "Enter answer or hash flag..."}
              value={inputValues[q.id] || ""}
              onChange={(e) => setInputValues({ ...inputValues, [q.id]: e.target.value })}
              disabled={isSolved}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !isSolved) handleAnswerSubmit(q.id);
              }}
              className="flex-grow bg-zinc-900/90 border border-zinc-800 rounded-lg px-3.5 py-2 font-mono text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-500 disabled:opacity-60"
            />
            <button
              onClick={() => handleAnswerSubmit(q.id)}
              disabled={isSolved}
              className={`px-4 py-2 rounded-lg font-mono text-xs font-bold transition-all shrink-0 ${
                isSolved
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 cursor-default"
                  : "bg-emerald-500 hover:bg-emerald-400 text-black shadow-lg shadow-emerald-500/20 cursor-pointer"
              }`}
            >
              {isSolved ? "Completed [SOLVED]" : "Submit Flag"}
            </button>
          </div>

          {fb && (
            <div
              className={`p-2.5 rounded font-mono text-xs border ${
                fb.type === "success"
                  ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-300"
                  : "bg-red-950/40 border-red-500/50 text-red-300"
              }`}
            >
              {fb.msg}
            </div>
          )}

          {/* Analyst Note Callout shown after solve */}
          {isSolved && q.analystNote && (
            <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/40 text-emerald-300 font-mono text-xs leading-relaxed space-y-1 animate-fadeIn">
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 block">
                // Analyst Note &bull; Finding Verdict:
              </span>
              <p className="text-zinc-200 font-sans text-xs">{q.analystNote}</p>
            </div>
          )}
        </div>

        {/* Progressive Hint & Walkthrough Bar */}
        <div className="pt-3 mt-3 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <div className="flex items-center gap-2">
            {totalHints > 0 && (
              <button
                onClick={() => handleRevealHint(q.id, totalHints)}
                disabled={revealedCount >= totalHints}
                className={`flex items-center gap-1.5 transition-colors cursor-pointer ${
                  revealedCount >= totalHints
                    ? "text-zinc-500 cursor-default"
                    : "text-amber-400 hover:text-amber-300 hover:underline"
                }`}
              >
                <span className="font-bold">[HINT]</span>
                <span>
                  {revealedCount >= totalHints
                    ? `All hints revealed (${totalHints}/${totalHints})`
                    : `Reveal hint (${revealedCount}/${totalHints})`}
                </span>
              </button>
            )}
          </div>

          {q.walkthrough && (
            <button
              onClick={() => toggleQuestionWalkthrough(q.id)}
              className="text-cyan-400 hover:text-cyan-300 hover:underline flex items-center gap-1 font-bold cursor-pointer"
            >
              <span>{isWalkthroughOpen ? "▲ Hide Walkthrough" : "▼ Detailed Walkthrough"}</span>
            </button>
          )}
        </div>

        {/* Progressive Hint Drawers */}
        {revealedCount > 0 && hintsList.length > 0 && (
          <div className="mt-3 space-y-2 font-mono text-xs animate-fadeIn">
            {hintsList.slice(0, revealedCount).map((hintText, hIdx) => (
              <div
                key={hIdx}
                className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 leading-relaxed"
              >
                <span className="font-bold uppercase tracking-wider block mb-1 text-[10px] text-amber-400">
                  // Level {hIdx + 1} Hint:
                </span>
                {hintText}
              </div>
            ))}
          </div>
        )}

        {/* Detailed Walkthrough Content */}
        {isWalkthroughOpen && q.walkthrough && (
          <div className="mt-4 pt-4 border-t border-zinc-800/80 space-y-4 font-mono text-xs text-zinc-300">
            <div className="p-4 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-3">
              <span className="text-[10px] text-cyan-400 uppercase tracking-widest font-bold block">
                // Step-by-Step Investigation Walkthrough
              </span>
              <h5 className="font-sans font-bold text-sm text-white">{q.walkthrough.heading}</h5>

              {q.walkthrough.paragraphs?.map((p, pIdx) => (
                <p key={pIdx} className="text-zinc-300 font-sans leading-relaxed text-xs">
                  {p}
                </p>
              ))}

              {q.walkthrough.cmd && (
                <div className="space-y-1">
                  <span className="text-[10px] text-zinc-500 uppercase font-mono">Execute Command:</span>
                  <div className="relative bg-black/90 p-3 rounded-lg border border-zinc-800 font-mono text-emerald-400 text-xs overflow-x-auto">
                    <code>{q.walkthrough.cmd}</code>
                    <div className="absolute right-2 top-2">
                      <CopyButton text={q.walkthrough.cmd} />
                    </div>
                  </div>
                </div>
              )}

              {q.walkthrough.output && (
                <div className="space-y-1">
                  <span className="text-[10px] text-zinc-500 uppercase font-mono">Console Output:</span>
                  <pre className="bg-[#050508] p-3 rounded-lg border border-zinc-800/80 text-zinc-400 text-[11px] overflow-x-auto whitespace-pre font-mono">
                    {q.walkthrough.output}
                  </pre>
                </div>
              )}

              {q.walkthrough.forensicInsight && (
                <div className="p-3 rounded bg-cyan-950/30 border border-cyan-500/30 text-cyan-300 font-sans text-xs">
                  <span className="font-mono font-bold uppercase tracking-wider block mb-1">Forensic Insight:</span>
                  {q.walkthrough.forensicInsight}
                </div>
              )}

              {/* Annotated Solution Screenshot in Walkthrough */}
              {q.walkthrough.image && (
                <div className="space-y-1.5 pt-2">
                  <div
                    onClick={() => setSelectedImage({
                      id: q.id,
                      file: q.walkthrough.image.file,
                      title: q.walkthrough.image.title,
                      desc: q.walkthrough.image.caption || q.walkthrough.image.title
                    })}
                    className="group rounded-xl overflow-hidden border border-zinc-800 bg-black/60 cursor-pointer hover:border-cyan-500/50 transition-all"
                  >
                    <img
                      src={`/images/learn/${q.walkthrough.image.file}`}
                      alt={q.walkthrough.image.title}
                      className="w-full h-auto object-contain max-h-[320px] group-hover:scale-[1.01] transition-transform duration-300"
                    />
                    <div className="p-2 bg-black/80 border-t border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                      <span className="font-bold text-zinc-300">{q.walkthrough.image.title}</span>
                      <span className="text-cyan-400">Click to enlarge ↗</span>
                    </div>
                  </div>
                  {q.walkthrough.image.caption && (
                    <p className="text-[11px] text-zinc-400 font-sans italic px-1">
                      {q.walkthrough.image.caption}
                    </p>
                  )}
                </div>
              )}

              {/* Alternative Method Snippet */}
              {q.walkthrough.alternativeMethod && (
                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] text-zinc-500 uppercase font-mono font-bold">
                    {q.walkthrough.alternativeMethod.title || "Alternative Method:"}
                  </span>
                  {q.walkthrough.alternativeMethod.desc && (
                    <p className="text-zinc-400 font-sans text-xs">{q.walkthrough.alternativeMethod.desc}</p>
                  )}
                  {q.walkthrough.alternativeMethod.cmd && (
                    <div className="relative bg-black/90 p-2.5 rounded-lg border border-zinc-800 font-mono text-cyan-400 text-xs overflow-x-auto">
                      <code>{q.walkthrough.alternativeMethod.cmd}</code>
                      <div className="absolute right-2 top-2">
                        <CopyButton text={q.walkthrough.alternativeMethod.cmd} />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {q.walkthrough.keyFinding && (
                <div className="p-2.5 rounded bg-emerald-950/30 border border-emerald-500/40 text-emerald-300 font-mono text-xs font-bold">
                  Key Finding: {q.walkthrough.keyFinding}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  // Helper renderer for Lab Evidence Package Box
  const renderEvidencePackageBox = (ch) => {
    if (!ch?.evidencePackage) return null;
    const pkg = ch.evidencePackage;

    return (
      <div className="p-4 sm:p-5 rounded-xl bg-[#090a0f] border border-zinc-800/90 space-y-3 font-mono text-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-3">
          <div>
            <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-bold block">
              Lab Evidence Package
            </span>
            <span className="font-sans font-bold text-white text-sm">
              {pkg.title} ({pkg.size})
            </span>
          </div>
          <div>
            {pkg.zipPath?.startsWith("http") ? (
              <a
                href={pkg.zipPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs transition-colors"
              >
                <span>Download / Access Official Resource ↗</span>
              </a>
            ) : (
              <a
                href={pkg.zipPath}
                download
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs transition-colors"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span>Download Evidence (.zip)</span>
              </a>
            )}
          </div>
        </div>

        {pkg.files && (
          <div className="space-y-1.5">
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider block font-bold">
              Included Files / Tool References:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {pkg.files.map((f, fIdx) => (
                <div
                  key={fIdx}
                  className="p-2.5 rounded-lg bg-zinc-900/60 border border-zinc-800 flex items-center justify-between gap-2"
                >
                  <div className="truncate">
                    <span className="text-zinc-200 font-bold block truncate text-[11px]">{f.name}</span>
                    <span className="text-zinc-500 text-[10px] block truncate">{f.desc}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {f.preview && (
                      <button
                        onClick={() => setPreviewFile(f)}
                        className="text-[10px] text-cyan-400 hover:underline cursor-pointer"
                      >
                        Preview
                      </button>
                    )}
                    {f.path.startsWith("http") ? (
                      <a
                        href={f.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] text-emerald-400 hover:underline"
                      >
                        Open ↗
                      </a>
                    ) : (
                      <a href={f.path} download className="text-[10px] text-emerald-400 hover:underline">
                        Get
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const phase1TotalPoints = useMemo(() => phase1Questions.reduce((acc, q) => acc + q.points, 0), [phase1Questions]);
  const phase1EarnedPoints = useMemo(() => {
    return phase1Questions
      .filter((q) => progress.solved && progress.solved[q.id])
      .reduce((acc, q) => acc + q.points, 0);
  }, [phase1Questions, progress.solved]);
  const totalQuestions = phase1Questions.length;
  const solvedQuestions = phase1SolvedCount;
  const progressPercent = phase1TotalPoints > 0 ? Math.min(100, Math.round((phase1EarnedPoints / phase1TotalPoints) * 100)) : 0;

  return (
    <div className="flex flex-col min-h-screen relative z-10 text-zinc-200 selection:bg-emerald-500/30 selection:text-emerald-200">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-10 space-y-8 flex-grow">
        
        {/* ========================================================================= */}
        {/* TOP STATUS BAR & GAMIFICATION WIDGET                                      */}
        {/* ========================================================================= */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-zinc-800/80">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-bold uppercase tracking-widest">DFIR TRAINING GROUND // TRYHACKME STYLE</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-[family-name:var(--font-silkscreen)] tracking-wide">
              {activeChallenge ? activeChallenge.title : "DFIR Learning Path"}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-2xl font-sans">
              {activeChallenge 
                ? `${activeChallenge.phaseName} • ${activeChallenge.category} • ${activeChallenge.points} PTS`
                : "A structured digital forensics course with interactive task cards, left progress tracking, evidence integrity exercises, disk acquisition, and triage reconnaissance."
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
                {phase1EarnedPoints} / {phase1TotalPoints} PTS
              </span>
            </div>

            <button
              onClick={handleResetProgress}
              className="text-[11px] font-mono text-zinc-500 hover:text-red-400 border border-zinc-800 hover:border-red-500/40 px-2.5 py-1.5 rounded transition-all cursor-pointer"
              title="Reset progress stored in localStorage"
            >
              Reset
            </button>
          </div>
        </header>

        {/* ========================================================================= */}
        {/* VIEW 1A: TRYHACKME STYLE COURSE ROOM (FUNDAMENTALS / PHASE 1)             */}
        {/* ========================================================================= */}
        {!activeChallenge && activeTab === "course" && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Mobile Progress Bar (Visible on mobile/tablet) */}
            <div className="lg:hidden sticky top-0 z-30 bg-[#0d0d12]/95 border-b border-zinc-800/90 px-4 py-2.5 backdrop-blur-xl flex items-center justify-between font-mono text-xs">
              <div className="flex items-center gap-2 truncate">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span className="text-emerald-400 font-bold truncate">
                  {activeSection === "intro"
                    ? "00. Foundations Intro"
                    : activeSection === "chapter-1"
                    ? "01. The Tampered File"
                    : activeSection === "chapter-2"
                    ? "02. First Image"
                    : activeSection === "chapter-3"
                    ? "03. Recon the Drive"
                    : "04. Course Summary"}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-zinc-400 text-[10px]">{scrollPercent}% read</span>
                <div className="w-16 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-400 transition-all duration-150" style={{ width: `${scrollPercent}%` }} />
                </div>
              </div>
            </div>

            {/* Course Path Overview Banner */}
            <div className="bg-gradient-to-r from-emerald-950/30 via-[#0e0e14] to-[#0a0a0f] border border-emerald-500/40 rounded-2xl p-6 sm:p-8 backdrop-blur-xl space-y-4 shadow-xl relative overflow-hidden theme-card">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent pointer-events-none" />
              
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-bold uppercase tracking-wider">
                    LEARNING PATH // FORENSIC FOUNDATIONS
                  </span>
                  <span className="text-zinc-600">•</span>
                  <span className="text-zinc-400">Track 01 of 06</span>
                  <span className="text-zinc-600">•</span>
                  <span className="text-cyan-400 font-bold">170 PTS TOTAL</span>
                </div>

                <button
                  onClick={() => {
                    setActiveTab("roadmap");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-zinc-900/90 hover:bg-emerald-500 hover:text-black text-emerald-400 border border-zinc-800 hover:border-emerald-500 font-mono text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow"
                >
                  <span>← Back to 6-Track Roadmap</span>
                </button>
              </div>

              <div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-[family-name:var(--font-silkscreen)] tracking-wide">
                  Path: Fundamentals (Phase 1 — Foundations)
                </h1>
                <p className="text-xs sm:text-sm text-zinc-300 font-sans mt-2 max-w-4xl leading-relaxed">
                  An interactive, hands-on operational course covering evidence integrity, cryptographic hashing, physical disk imaging with FTK Imager, and initial filesystem reconnaissance before deep-dive incident response.
                </p>
              </div>

              {/* Path Metadata Pill Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 font-mono text-xs">
                <div className="p-3 rounded-xl bg-black/60 border border-zinc-800">
                  <span className="text-zinc-500 block text-[10px] uppercase">Difficulty</span>
                  <span className="text-emerald-400 font-bold">Beginner / Foundations</span>
                </div>
                <div className="p-3 rounded-xl bg-black/60 border border-zinc-800">
                  <span className="text-zinc-500 block text-[10px] uppercase">Estimated Time</span>
                  <span className="text-zinc-200 font-bold">~3-4 Hours</span>
                </div>
                <div className="p-3 rounded-xl bg-black/60 border border-zinc-800">
                  <span className="text-zinc-500 block text-[10px] uppercase">Curriculum</span>
                  <span className="text-zinc-200 font-bold">3 Chapters · {phase1Questions.length} Lab Questions</span>
                </div>
                <div className="p-3 rounded-xl bg-black/60 border border-zinc-800">
                  <span className="text-zinc-500 block text-[10px] uppercase">Questions Solved</span>
                  <span className="text-cyan-400 font-bold">{phase1SolvedCount} / {phase1Questions.length} Solved</span>
                </div>
              </div>
            </div>

            {/* Main Course Layout: 1 Col Left Progress Line + 3 Col TryHackMe Task Content */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              
              {/* STICKY LEFT PROGRESS LINE SIDEBAR */}
              <aside className="hidden lg:block lg:col-span-1">
                <div className="sticky top-6 z-20 max-h-[calc(100vh-2rem)] overflow-y-auto bg-[#0a0a0f]/95 border border-zinc-800/80 rounded-2xl p-5 backdrop-blur-xl space-y-5 font-mono text-xs shadow-xl theme-card">
                  
                  {/* Course Progress Gauge */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">Course Progress</span>
                      <span className="text-emerald-400 font-bold text-xs">{scrollPercent}%</span>
                    </div>
                    <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 transition-all duration-150"
                        style={{ width: `${scrollPercent}%` }}
                      />
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-zinc-500 mt-1">
                      <span>{scrollPercent}% read</span>
                      <span>{100 - scrollPercent}% left</span>
                    </div>
                  </div>

                  {/* Section Stepper with Continuous Vertical Progress Rail */}
                  <div className="pt-3 border-t border-zinc-800/80 space-y-3">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">
                      // Roadmap Navigation
                    </span>

                    <div className="relative pl-6 space-y-4">
                      {/* Background Rail */}
                      <div className="absolute left-[9px] top-2 bottom-2 w-[2px] bg-zinc-800" />
                      
                      {/* Active Fill Rail */}
                      <div
                        className="absolute left-[9px] top-2 w-[2px] bg-gradient-to-b from-emerald-500 via-teal-400 to-cyan-400 transition-all duration-150"
                        style={{ height: `${Math.min(100, Math.max(8, scrollPercent))}%` }}
                      />

                      {/* Step Items */}
                      {[
                        { id: "intro", num: "00", title: "Introduction", sub: "Phase 1 Foundations" },
                        { id: "chapter-1", num: "01", title: "The Tampered File", sub: "Evidence Integrity · Hashing" },
                        { id: "chapter-2", num: "02", title: "First Image", sub: "FTK Imager · Disk Imaging" },
                        { id: "chapter-3", num: "03", title: "Recon the Drive", sub: "Filesystem & Artifacts" },
                        { id: "debrief", num: "04", title: "Course Debrief", sub: "What You've Learned" },
                      ].map((step) => {
                        const isActive = activeSection === step.id;
                        return (
                          <button
                            key={step.id}
                            onClick={() => {
                              document.getElementById(step.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                            }}
                            className="group text-left flex items-start gap-3 w-full relative cursor-pointer"
                          >
                            {/* Stepper Dot on Rail */}
                            <div
                              className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center text-[9px] font-bold transition-all ${
                                isActive
                                  ? "bg-emerald-500 border-emerald-400 text-black shadow-[0_0_12px_rgba(16,185,129,0.5)] scale-110"
                                  : "bg-[#0a0a0f] border-zinc-700 text-zinc-500 group-hover:border-zinc-500"
                              }`}
                            >
                              {step.num}
                            </div>

                            <div>
                              <span
                                className={`block font-bold text-xs transition-colors ${
                                  isActive ? "text-emerald-400 font-sans" : "text-zinc-300 group-hover:text-white font-sans"
                                }`}
                              >
                                {step.title}
                              </span>
                              <span className="block text-[10px] text-zinc-500 truncate">{step.sub}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Lab Questions Progress */}
                  <div className="pt-3 border-t border-zinc-800/80 space-y-2">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-zinc-400 uppercase tracking-widest font-bold">Phase 1 Questions</span>
                      <span className="text-cyan-400 font-bold">{phase1SolvedCount} / {phase1Questions.length} Solved</span>
                    </div>
                    <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
                      <div
                        className="h-full bg-cyan-400 transition-all duration-300"
                        style={{ width: `${(phase1SolvedCount / (phase1Questions.length || 1)) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Reviewer / Examiner Mode Walkthrough Toggle */}
                  <div className="pt-3 border-t border-zinc-800/80 space-y-2">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">
                      // Reviewer Mode
                    </span>
                    <button
                      onClick={() => expandAllWalkthroughs(phase1Questions)}
                      className="w-full py-2 px-3 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-mono transition-all text-center block cursor-pointer font-bold shadow-sm"
                    >
                      Expand All Walkthroughs (Photos)
                    </button>
                    <button
                      onClick={() => collapseAllWalkthroughs(phase1Questions)}
                      className="w-full py-1.5 px-3 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 border border-zinc-800 text-[10px] font-mono transition-all text-center block cursor-pointer"
                    >
                      Collapse All Walkthroughs
                    </button>
                  </div>

                  {/* Quick View Switcher */}
                  <div className="pt-3 border-t border-zinc-800/80">
                    <button
                      onClick={() => {
                        setActiveTab("roadmap");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="w-full py-2 px-3 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 text-[11px] font-mono transition-all text-center block cursor-pointer"
                    >
                      View Full 6-Track Roadmap ↗
                    </button>
                  </div>

                </div>
              </aside>

              {/* MAIN TRYHACKME TASK STREAM */}
              <div className="lg:col-span-3 space-y-10">

                {/* ========================================================================= */}
                {/* TASK 00: PHASE 1 — FOUNDATIONS INTRODUCTION                              */}
                {/* ========================================================================= */}
                <section
                  id="intro"
                  className="bg-[#0e0e14]/95 border border-zinc-800/90 rounded-2xl p-6 sm:p-8 backdrop-blur-xl space-y-6 shadow-xl theme-card relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent pointer-events-none" />

                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 pb-4">
                    <div>
                      <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-widest block">
                        TASK 00 // INTRODUCTION &amp; CASE BRIEFING
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-[family-name:var(--font-share-tech)] tracking-wide mt-1">
                        PHASE 1 — Foundations
                      </h2>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-zinc-900 text-zinc-400 border border-zinc-800 font-mono text-xs">
                      Reading Time: 3 min
                    </span>
                  </div>

                  <div className="space-y-4 font-sans text-sm text-zinc-300 leading-relaxed">
                    <p>
                      Before we start investigating hackers, recovering deleted files, or figuring out how malware got into a system, we need to learn a few things first.
                    </p>
                    <p>
                      Imagine someone gives you a laptop and says, &quot;Someone hacked this. Find out what happened.&quot;
                    </p>
                    <p>
                      Where do you start? Do you turn it on? Open some files? Run an antivirus? Look for malware?
                    </p>
                    <p className="font-bold text-amber-300">
                      What if something you do accidentally deletes the evidence you were supposed to find?
                    </p>
                    <p>
                      That&apos;s why we&apos;re starting with the foundations. They&apos;re not the most exciting part of DFIR, but they&apos;re the reason we can trust everything we find later.
                    </p>
                  </div>

                  {/* CASE #001 INCIDENT DOSSIER */}
                  <div className="p-5 rounded-2xl bg-[#090b14] border-2 border-amber-500/30 space-y-4 shadow-xl">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                        <span className="font-mono text-xs font-bold text-amber-400 uppercase tracking-widest">
                          INVESTIGATION BRIEFING // CASE #001 — THE MISSING DOCUMENTS
                        </span>
                      </div>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30 font-bold">
                        SUSPECTED INSIDER DATA THEFT
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
                      <div className="p-3 rounded-xl bg-black/60 border border-zinc-800">
                        <span className="text-[10px] text-zinc-500 uppercase block font-bold">Target Workstation</span>
                        <span className="text-zinc-200 font-bold">WKSTN-FIN-04 (Finance Dept)</span>
                      </div>
                      <div className="p-3 rounded-xl bg-black/60 border border-zinc-800">
                        <span className="text-[10px] text-zinc-500 uppercase block font-bold">Primary Suspect</span>
                        <span className="text-zinc-200 font-bold">M. Haddad (Sr. Financial Analyst)</span>
                      </div>
                      <div className="p-3 rounded-xl bg-black/60 border border-zinc-800">
                        <span className="text-[10px] text-zinc-500 uppercase block font-bold">Suspected Incident</span>
                        <span className="text-amber-300 font-bold">Exfiltration of Q3 Financial Models</span>
                      </div>
                    </div>

                    <p className="font-sans text-xs text-zinc-300 leading-relaxed">
                      An employee is suspected of exfiltrating confidential corporate forecast models before tendering their resignation. You have been assigned as lead DFIR specialist to execute the end-to-end investigation. Instead of disconnected trivia, every challenge in Phase 1 is a direct operational step in this case:
                    </p>

                    {/* 5-Phase Mission Flight Plan */}
                    <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 font-mono text-xs pt-1">
                      <div className="p-2.5 rounded-xl bg-zinc-900 border border-cyan-500/40 space-y-1">
                        <span className="text-cyan-400 font-bold block text-[11px]">1. Evidence Intake</span>
                        <span className="text-[10px] text-zinc-400 block font-sans leading-tight">
                          Verify conflicting intake case records against original hashes.
                        </span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-zinc-900 border border-emerald-500/40 space-y-1">
                        <span className="text-emerald-400 font-bold block text-[11px]">2. Acquisition</span>
                        <span className="text-[10px] text-zinc-400 block font-sans leading-tight">
                          Preserve suspect&apos;s seized 16GB USB drive (.dd &amp; .E01).
                        </span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-zinc-900 border border-purple-500/40 space-y-1">
                        <span className="text-purple-400 font-bold block text-[11px]">3. Reconnaissance</span>
                        <span className="text-[10px] text-zinc-400 block font-sans leading-tight">
                          Triage workstation image: OS, $MFT, Prefetch &amp; profiles.
                        </span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-zinc-900/50 border border-zinc-800/80 opacity-60 space-y-1">
                        <span className="text-zinc-400 font-bold block text-[11px]">4. Deep Dive</span>
                        <span className="text-[10px] text-zinc-500 block font-sans leading-tight">
                          Carve deleted documents &amp; user timeline (Phase 2).
                        </span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-zinc-900/50 border border-zinc-800/80 opacity-60 space-y-1">
                        <span className="text-zinc-400 font-bold block text-[11px]">5. Incident Report</span>
                        <span className="text-[10px] text-zinc-500 block font-sans leading-tight">
                          Synthesize root cause &amp; findings for management.
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Visual Callout - Corrected Technical Wording */}
                  <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 flex items-start gap-3">
                    <span className="text-emerald-400 font-mono font-bold text-sm shrink-0">[i]</span>
                    <p className="font-sans text-xs text-emerald-300 leading-relaxed">
                      <strong>The Core Rule of DFIR:</strong> Changes must be minimized and meticulously documented. Digital evidence is fragile; unnecessary alteration weakens evidentiary weight and can jeopardize admissibility depending on the jurisdiction and applicable law.
                    </p>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => {
                        document.getElementById("chapter-1")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <span>Start Chapter 01: Evidence Intake</span>
                      <span>↓</span>
                    </button>
                  </div>
                </section>

                {/* ========================================================================= */}
                {/* TASK 01: CHAPTER 01 — THE TAMPERED CASE FILE                             */}
                {/* ========================================================================= */}
                <section
                  id="chapter-1"
                  className="bg-[#0e0e14]/95 border border-zinc-800/90 rounded-2xl p-6 sm:p-8 backdrop-blur-xl space-y-6 shadow-xl theme-card relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent pointer-events-none" />

                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 pb-4">
                    <div>
                      <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-widest block">
                        TASK 01 // EVIDENCE INTEGRITY · HASHING · INTAKE TRIAGE
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-[family-name:var(--font-share-tech)] tracking-wide mt-1">
                        Chapter 01 — The Tampered Case File
                      </h2>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-mono text-xs font-bold">
                      60 PTS · {ch1?.questions.length || 6} Questions
                    </span>
                  </div>

                  {/* Case Context Banner */}
                  <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30 space-y-2 font-sans text-xs text-cyan-200 leading-relaxed">
                    <span className="font-mono text-[10px] text-cyan-400 font-bold uppercase tracking-widest block">
                      CASE #001 INTAKE // WORKSTATION WKSTN-FIN-04
                    </span>
                    <p>
                      Before you analyze physical drives or memory, you receive two digital copies of the incident intake record: <code className="text-cyan-300 bg-black/40 px-1.5 py-0.5 rounded font-mono">sample_evidence_original.txt</code> and <code className="text-cyan-300 bg-black/40 px-1.5 py-0.5 rounded font-mono">sample_evidence_submitted.txt</code>. The reference intake SHA-256 hash recorded by the central ticketing vault is preserved in your evidence package in <code className="text-cyan-300 bg-black/40 px-1.5 py-0.5 rounded font-mono">known_good_hash.txt</code>.
                    </p>
                    <p>
                      One of these files has been altered to misrepresent key incident facts. Your job is to verify which record is pristine and identify what changed.
                    </p>
                  </div>

                  {/* Subsection: What's the problem? */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                      What&apos;s the problem?
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Imagine you&apos;re investigating a crime and someone gives you a file containing important evidence.
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      You save it on your computer, go home, and come back the next morning.
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      The file is still there. Same name, same size, same everything.
                    </p>
                    <p className="text-sm font-bold text-amber-300 leading-relaxed font-sans">
                      But how do you know nobody changed anything inside it?
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Someone could have changed a single letter, an IP address, a date, or even a username without you noticing.
                    </p>
                    <p className="text-sm font-bold text-emerald-400 leading-relaxed font-sans">
                      This is where hashing comes in.
                    </p>
                  </div>

                  {/* Subsection: What is a hash? */}
                  <div className="space-y-3 pt-2">
                    <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                      What is a hash?
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Think of a hash as a digital fingerprint of a file&apos;s contents.
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      You give a file to a hashing algorithm, and it gives you back a string of characters.
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Even the smallest change inside that file will almost certainly produce a completely different hash.
                    </p>

                    {/* Interactive Hash Comparison Demonstration */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs pt-2">
                      <div className="p-3.5 rounded-xl bg-[#090a0f] border border-zinc-800 space-y-2">
                        <span className="text-[10px] text-zinc-400 uppercase tracking-wider block font-bold">Original evidence</span>
                        <div className="p-2 rounded bg-black/60 border border-zinc-800/80 text-emerald-400">
                          Access granted to user: <span className="font-bold underline">admin</span>
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[10px] text-zinc-500 uppercase block">SHA-256 (shortened):</span>
                          <code className="text-[11px] text-cyan-400 break-all font-bold">7a92b4f18c03e821...</code>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-[#090a0f] border border-emerald-500/40 space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] text-emerald-400 uppercase tracking-wider block font-bold">Evidence copy</span>
                          <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-bold">MATCHES</span>
                        </div>
                        <div className="p-2 rounded bg-black/60 border border-zinc-800/80 text-emerald-400">
                          Access granted to user: <span className="font-bold underline">admin</span>
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[10px] text-zinc-500 uppercase block">SHA-256 (Identical):</span>
                          <code className="text-[11px] text-cyan-400 break-all font-bold">7a92b4f18c03e821...</code>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-[#090a0f] border border-red-500/40 space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] text-red-400 uppercase tracking-wider block font-bold">Change 1 character</span>
                          <span className="text-[10px] bg-red-500/20 text-red-300 px-1.5 py-0.5 rounded font-bold">MISMATCH</span>
                        </div>
                        <div className="p-2 rounded bg-black/60 border border-red-500/30 text-red-400">
                          Access granted to user: <span className="font-bold underline text-amber-300">Admin</span>
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[10px] text-zinc-500 uppercase block">SHA-256 (Avalanche):</span>
                          <code className="text-[11px] text-red-400 break-all font-bold">c830f576e1919d3f...</code>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-zinc-400 font-mono italic">
                      Notice that we only changed a lowercase letter to an uppercase one. The hash changed completely. That&apos;s what makes hashing so useful.
                    </p>
                  </div>

                  {/* Subsection: Why should you care as a DFIR analyst? */}
                  <div className="space-y-3 pt-2">
                    <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                      Why should you care as a DFIR analyst?
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Imagine spending three days investigating a computer, finding evidence, and writing an entire report.
                    </p>
                    <p className="text-sm font-mono text-zinc-200 pl-3 border-l-2 border-emerald-500">
                      Then someone asks you: &quot;How do we know you didn&apos;t modify the evidence yourself?&quot;
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Without a previously recorded hash and proper evidence handling, answering that question becomes much harder.
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Hashing helps you demonstrate that the evidence you&apos;re analyzing matches the evidence you originally collected.
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      It doesn&apos;t tell you who changed a file, when they changed it, or whether it was already modified before you collected it. It tells you whether the contents match a known fingerprint.
                    </p>
                  </div>

                  {/* Subsection: When would you actually use this? */}
                  <div className="space-y-3 pt-2">
                    <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                      When would you actually use this?
                    </h3>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full text-left font-mono text-xs border border-zinc-800 rounded-xl overflow-hidden">
                        <thead className="bg-zinc-900/90 text-zinc-300 border-b border-zinc-800">
                          <tr>
                            <th className="p-3 font-bold uppercase">Situation</th>
                            <th className="p-3 font-bold uppercase">Why hash it?</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/80 text-zinc-300">
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-emerald-400 font-bold">Collecting evidence</td>
                            <td className="p-3">Record its original fingerprint</td>
                          </tr>
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-cyan-400 font-bold">Copying evidence</td>
                            <td className="p-3">Verify the copy matches byte-for-byte</td>
                          </tr>
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-purple-400 font-bold">Receiving evidence from another analyst</td>
                            <td className="p-3">Check its integrity before analysis</td>
                          </tr>
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-amber-400 font-bold">Finding malware</td>
                            <td className="p-3">Identify and compare suspicious files against known samples</td>
                          </tr>
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-rose-400 font-bold">Finishing an investigation</td>
                            <td className="p-3">Verify preserved evidence hasn&apos;t changed during storage</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800 text-xs text-zinc-300 font-sans space-y-2">
                      <span className="font-mono text-[10px] text-emerald-400 uppercase tracking-widest block font-bold">
                        Forensic Standard Note — SHA-256 vs. MD5
                      </span>
                      <p>
                        <strong>SHA-256:</strong> A recommended modern hashing standard. Courts evaluate whether your methodology demonstrably prevents or detects alterations using modern collision-resistant algorithms.
                      </p>
                      <p>
                        <strong>Why do we still encounter MD5 in DFIR?</strong> Even though MD5 is cryptographically compromised against intentional collision attacks, investigators still use it heavily for rapid triage deduplication, legacy evidence databases, and cross-matching known-benign operating system files in the NIST National Software Reference Library (NSRL).
                      </p>
                    </div>
                  </div>

                  {/* PART 2: TOOLS YOU'LL LEARN */}
                  <div className="space-y-4 pt-4 border-t border-zinc-800/80">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 font-mono text-xs font-bold">Part 02</span>
                      <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                        Tools you&apos;ll use
                      </h3>
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Real-world DFIR combines specialized forensic software for visual inspection and evidence reporting with command-line tools for automation and bulk data processing. Here are the core tools for this chapter:
                    </p>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left font-mono text-xs border border-zinc-800 rounded-xl overflow-hidden">
                        <thead className="bg-zinc-900/90 text-zinc-300 border-b border-zinc-800">
                          <tr>
                            <th className="p-3 font-bold uppercase">Tool</th>
                            <th className="p-3 font-bold uppercase">Role in Investigation</th>
                            <th className="p-3 font-bold uppercase">Download / Access</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/80 text-zinc-300">
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-cyan-400 font-bold">HashMyFiles (NirSoft)</td>
                            <td className="p-3">Primary GUI tool: Calculates MD5, SHA-1, and SHA-256 for multiple files simultaneously and highlights matches/mismatches side-by-side visually.</td>
                            <td className="p-3"><a href="https://www.nirsoft.net/utils/hash_my_files.html" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">nirsoft.net ↗</a></td>
                          </tr>
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-emerald-400 font-bold">WinMerge</td>
                            <td className="p-3">Primary GUI tool: Side-by-side visual file comparison. Highlights exact modified characters, lines, and whitespace without altering evidence files.</td>
                            <td className="p-3"><a href="https://winmerge.org" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">winmerge.org ↗</a></td>
                          </tr>
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-purple-400 font-bold">PowerShell / certutil</td>
                            <td className="p-3">Alternative CLI method: Built-in Windows commands (Get-FileHash, certutil, Compare-Object) for scriptable automation across hundreds of files.</td>
                            <td className="p-3 text-zinc-500">Built into Windows</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* PART 3: GUIDED PRACTICE (GENERIC SAMPLE EVIDENCE) */}
                  <div className="space-y-4 pt-4 border-t border-zinc-800/80">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-xs font-bold">Part 03</span>
                      <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                        How Do We Do It? — The Verification Scenario
                      </h3>
                    </div>

                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Let&apos;s walk through a concrete scenario you will encounter constantly in real casework:
                    </p>

                    <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 space-y-3 text-xs text-zinc-300 font-sans leading-relaxed">
                      <p className="font-semibold text-white">
                        Imagine you have two files:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-zinc-300 font-mono text-xs">
                        <li><code className="text-emerald-400 font-bold">original.txt</code> — the original evidence file seized at the scene.</li>
                        <li><code className="text-cyan-400 font-bold">copy.txt</code> — the file delivered to your forensics lab or transferred over the network.</li>
                      </ul>
                      <p>
                        Someone claims: <em>&quot;Don&apos;t worry, it&apos;s the exact same file, nothing was changed.&quot;</em> As a forensic examiner, you can never take anyone&apos;s word for it. You need mathematical proof.
                      </p>
                    </div>

                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Windows already has built-in tools for hashing. You don&apos;t even need to install third-party utilities to get started. Open PowerShell and calculate the hash of a single evidence file:
                    </p>

                    <div className="relative bg-black/90 p-3.5 rounded-xl border border-zinc-800 font-mono text-emerald-400 text-xs">
                      <code>Get-FileHash .\evidence.txt -Algorithm SHA256</code>
                      <div className="absolute right-2 top-2">
                        <CopyButton text="Get-FileHash .\evidence.txt -Algorithm SHA256" />
                      </div>
                    </div>

                    <p className="text-xs text-zinc-400 font-mono">
                      PowerShell reads every single byte in the file and computes a unique 64-character hexadecimal fingerprint. If even one character, space, or byte changes, the resulting hash changes completely (known as the <strong>avalanche effect</strong>).
                    </p>

                    <p className="text-sm text-zinc-300 leading-relaxed font-sans pt-1">
                      Now, calculate the hashes for both files to compare them:
                    </p>

                    <div className="relative bg-black/90 p-3.5 rounded-xl border border-zinc-800 font-mono text-emerald-400 text-xs space-y-1">
                      <code>Get-FileHash .\original.txt -Algorithm SHA256</code><br />
                      <code>Get-FileHash .\copy.txt -Algorithm SHA256</code>
                      <div className="absolute right-2 top-2">
                        <CopyButton text={"Get-FileHash .\\original.txt -Algorithm SHA256\nGet-FileHash .\\copy.txt -Algorithm SHA256"} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans">
                      <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/30">
                        <span className="text-emerald-400 font-bold block mb-1">If the hashes match:</span>
                        <p className="text-zinc-300">You have mathematical proof that the copy is byte-for-byte identical to the original baseline.</p>
                      </div>
                      <div className="p-3 rounded-lg bg-rose-950/20 border border-rose-500/30">
                        <span className="text-rose-400 font-bold block mb-1">If the hashes differ:</span>
                        <p className="text-zinc-300">You know with 100% certainty that the contents were altered, corrupted, or tampered with.</p>
                      </div>
                    </div>

                    <div className="space-y-3 pt-2">
                      <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2">
                        <span className="text-amber-400">⚠</span> The Critical Limitation of Hashing
                      </h4>
                      <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                        If the hashes are different, you know the contents are different. <strong>But the hash won&apos;t tell you what changed.</strong> It is a one-way mathematical summary: it tells you <em>that</em> a file changed, but never <em>what</em> changed, where it changed, or who changed it.
                      </p>
                      <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                        For two simple text files, you don&apos;t need to read hundreds of lines with your eyes. You can start comparing their contents directly in PowerShell using:
                      </p>

                      <div className="relative bg-black/90 p-3.5 rounded-xl border border-zinc-800 font-mono text-emerald-400 text-xs">
                        <code>Compare-Object (Get-Content .\original.txt) (Get-Content .\copy.txt)</code>
                        <div className="absolute right-2 top-2">
                          <CopyButton text="Compare-Object (Get-Content .\original.txt) (Get-Content .\copy.txt)" />
                        </div>
                      </div>

                      <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                        PowerShell will analyze the files line by line and display only the differences with side indicators:
                      </p>

                      <div className="p-3.5 rounded-xl bg-black/80 border border-zinc-800 font-mono text-xs space-y-1.5">
                        <div className="text-zinc-500 text-[11px] pb-1 border-b border-zinc-800 flex justify-between">
                          <span>Output: Line-by-Line Discrepancy</span>
                          <span className="text-amber-400">SideIndicator</span>
                        </div>
                        <div className="text-zinc-400 flex justify-between py-0.5">
                          <span>09:41  Transported to evidence locker B, shelf 5 - Reyes</span>
                          <span className="text-rose-400 font-bold">=&gt;</span>
                        </div>
                        <div className="text-zinc-400 flex justify-between py-0.5">
                          <span>09:41  Transported to evidence locker B, shelf 4 - Reyes</span>
                          <span className="text-emerald-400 font-bold">&lt;=</span>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 text-xs text-zinc-300 font-sans space-y-2">
                        <span className="font-mono text-[11px] text-cyan-400 font-bold block uppercase tracking-wider">
                          How to Read the SideIndicator Arrows:
                        </span>
                        <ul className="list-disc list-inside space-y-1 text-zinc-300">
                          <li><code className="text-emerald-400 font-mono font-bold">&lt;=</code> (pointing left): The line exists <strong>only in the original file</strong> (the first argument).</li>
                          <li><code className="text-rose-400 font-mono font-bold">=&gt;</code> (pointing right): The line exists <strong>only in the copy file</strong> (the second argument).</li>
                        </ul>
                        <p className="text-zinc-400 pt-1">
                          In seconds, you&apos;ve proven that someone changed <em>&quot;shelf 4&quot;</em> to <em>&quot;shelf 5&quot;</em>. That is the essence of evidence integrity verification.
                        </p>
                      </div>

                      <div className="p-3.5 rounded-xl bg-zinc-900/40 border border-zinc-800 text-xs text-zinc-300 font-sans space-y-1.5">
                        <span className="font-mono text-[11px] text-purple-400 font-bold block uppercase tracking-wider">
                          Why We Teach Both GUI Tools and PowerShell:
                        </span>
                        <p>
                          PowerShell commands are fast, scriptable across thousands of files, and always available on any Windows system without installing anything.
                        </p>
                        <p>
                          Meanwhile, dedicated GUI tools like <strong>HashMyFiles</strong> (NirSoft) calculate hashes for entire directories at once with color-coded mismatch alerts, and <strong>WinMerge</strong> lets you view the two files side-by-side with color-highlighted differences. Real-world DFIR practitioners use both!
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Visual Terminal Triage Demonstration */}
                  <div className="space-y-2 pt-2">
                    <div
                      onClick={() => setSelectedImage({
                        id: 1,
                        file: "IMG-02.png",
                        title: "Tamper Verdict Mismatch",
                        desc: "Visual demonstration showing SHA-256 mismatch between original intake evidence and modified copy."
                      })}
                      className="group rounded-2xl overflow-hidden border border-zinc-800 shadow-xl bg-black/50 cursor-pointer hover:border-cyan-500/50 transition-all max-w-2xl"
                    >
                      <img
                        src="/images/learn/IMG-02.png"
                        alt="Tamper Verdict Mismatch Demonstration"
                        className="w-full h-auto object-contain max-h-[360px] group-hover:scale-[1.01] transition-transform duration-300"
                      />
                    </div>
                    <div className="flex justify-between items-center text-[11px] font-mono text-zinc-400 px-1 max-w-2xl">
                      <span>Lab Screenshot: Detecting Hash Mismatches in PowerShell</span>
                      <span className="text-cyan-400 hover:underline cursor-pointer">Click to enlarge ↗</span>
                    </div>
                  </div>

                  {/* Subsection: Your mission */}
                  <div className="space-y-3 pt-2 border-t border-zinc-800/80">
                    <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                      Your mission — The Tampered Case File
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      As lead DFIR investigator on <strong>CASE #001</strong>, verify the conflicting evidence intake files for workstation <code>WKSTN-FIN-04</code>. Calculate their hashes against the master ticket hash recorded in <code className="text-cyan-400 font-mono">known_good_hash.txt</code>, determine which file is pristine, and find the exact discrepancy.
                    </p>
                    <p className="text-sm font-bold text-amber-300 font-sans">
                      Never accept evidence without verifying its cryptographic fingerprint.
                    </p>

                    {/* Evidence Package Box */}
                    {ch1 && renderEvidencePackageBox(ch1)}
                  </div>

                  {/* PART 4 & 5 & 6: INVESTIGATION, HINTS & SOLUTION WALKTHROUGHS */}
                  {ch1 && (
                    <div className="space-y-4 pt-4 border-t border-zinc-800/80">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 font-mono text-xs font-bold">Parts 04-06</span>
                          <span className="font-mono text-xs text-zinc-400 uppercase tracking-widest font-bold">
                            // Chapter 01 Interactive Lab Questions
                          </span>
                        </div>
                        <span className="font-mono text-xs text-emerald-400 font-bold">
                          {ch1.questions.filter((q) => progress.solved && progress.solved[q.id]).length} / {ch1.questions.length} Solved
                        </span>
                      </div>

                      {/* Walkthrough Expansion Controls for Reviewer & Learner */}
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono bg-zinc-900/60 p-2.5 rounded-xl border border-zinc-800">
                        <span className="text-zinc-400 text-[11px]">Solve independently or reveal step-by-step tool walkthroughs with screenshots:</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => expandAllWalkthroughs(ch1.questions)}
                            className="px-2.5 py-1 rounded bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-[11px] font-bold transition-all cursor-pointer"
                          >
                            Expand All Walkthroughs (Photos)
                          </button>
                          <button
                            onClick={() => collapseAllWalkthroughs(ch1.questions)}
                            className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 text-[11px] transition-all cursor-pointer"
                          >
                            Collapse All
                          </button>
                        </div>
                      </div>

                      <div className="space-y-4">
                        {ch1.questions.map((q) => renderQuestionCard(q, ch1))}
                      </div>
                    </div>
                  )}

                  {/* PART 7: TAKEAWAYS — WHAT YOU'VE LEARNED & WHEN TO APPLY IT */}
                  <div className="p-5 rounded-xl bg-[#090a0f] border border-cyan-500/30 space-y-3 font-mono text-xs">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 font-mono text-[10px] font-bold">Part 07</span>
                      <span className="text-[11px] text-cyan-400 uppercase tracking-widest font-bold block">
                        Takeaways // Evidence Integrity Principles
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-zinc-300 font-sans text-xs leading-relaxed list-disc list-inside">
                      <li><strong>Integrity vs Admissibility:</strong> Hashing supports evidence integrity and legal defensibility. It proves mathematically that evidence has not altered; legal admissibility is decided by the court under applicable law.</li>
                      <li><strong>Detect vs Diagnose:</strong> A hash mismatch tells you <em>that</em> a file changed, not <em>what</em> or <em>who</em> changed it. Visual diffing tools (WinMerge) isolate the exact tampering.</li>
                      <li><strong>GUI vs CLI:</strong> HashMyFiles and WinMerge provide instant visual comparison for case files; PowerShell scripts provide scalable automation for bulk evidence directories.</li>
                    </ul>
                  </div>
                </section>

                {/* ========================================================================= */}
                {/* TASK 02: CHAPTER 02 — FIRST IMAGE                                        */}
                {/* ========================================================================= */}
                <section
                  id="chapter-2"
                  className="bg-[#0e0e14]/95 border border-zinc-800/90 rounded-2xl p-6 sm:p-8 backdrop-blur-xl space-y-6 shadow-xl theme-card relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent pointer-events-none" />

                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 pb-4">
                    <div>
                      <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-widest block">
                        TASK 02 // EVIDENCE ACQUISITION · FTK IMAGER · DISK IMAGING
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-[family-name:var(--font-share-tech)] tracking-wide mt-1">
                        Chapter 02 — First Image
                      </h2>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 font-mono text-xs font-bold">
                      50 PTS · {ch2?.questions.length || 5} Questions
                    </span>
                  </div>

                  {/* Case Context Banner */}
                  <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-2 font-sans text-xs text-emerald-200 leading-relaxed">
                    <span className="font-mono text-[10px] text-emerald-400 font-bold uppercase tracking-widest block">
                      CASE #001 ACQUISITION // SEIZED MEDIA: SANDISK CRUZER 16GB USB
                    </span>
                    <p>
                      Corporate security collected an unencrypted SanDisk Cruzer 16GB USB drive from suspect M. Haddad&apos;s desk drawer. Before performing any forensic examination or file recovery, you must preserve the physical storage media bit-for-bit without modifying a single sector.
                    </p>
                    <p>
                      <strong>Lab Environment Note:</strong> In a live case, you would connect the physical 16GB USB drive to a hardware write-blocker (such as a Tableau T8u). In this lab, the seized USB is simulated using a downloadable 64MB Virtual Hard Disk (<code className="text-emerald-300 bg-black/40 px-1 font-mono">USB-EVIDENCE.vhd</code>) that Windows mounts as a physical drive.
                    </p>
                    <p>
                      You will attach the virtual disk in read-only mode, acquire duplicate images in both Raw (<code className="text-emerald-300 bg-black/40 px-1 font-mono">.dd</code>) and Expert Witness (<code className="text-emerald-300 bg-black/40 px-1 font-mono">.E01</code>) format, and verify acquisition hash parity.
                    </p>
                  </div>

                  {/* Subsection: Why can't we just open the USB? */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                      Why can&apos;t we just open the USB?
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Someone hands you a USB drive that might contain evidence of an incident. Your first instinct is probably to plug it in, open File Explorer, and start looking around.
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Makes sense, right?
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      The problem is that operating systems can interact with storage devices in the background. They might create files, update filesystem information, or perform other automatic operations.
                    </p>
                    <p className="text-sm font-bold text-amber-300 leading-relaxed font-sans">
                      You could change evidence without even realizing it.
                    </p>
                    <p className="text-sm font-bold text-emerald-400 leading-relaxed font-sans">
                      So instead of investigating the original drive directly, we create a forensic image and investigate that.
                    </p>
                  </div>

                  {/* Subsection: What's a forensic image? */}
                  <div className="space-y-3 pt-2">
                    <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                      What&apos;s a forensic image?
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      You probably already know how to copy files from a USB. But a forensic image is different.
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      A normal copy usually copies the files you can see. A physical forensic image captures the readable sectors of the storage device, including areas where deleted files or other hidden information might still exist.
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Imagine someone deletes a suspicious document before giving you their USB. If you just copy the visible files, you&apos;ll probably miss it.
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      But with a forensic image, you might be able to recover parts of that deleted document, provided the underlying data hasn&apos;t already been erased or overwritten.
                    </p>
                  </div>

                  {/* Subsection: Meet FTK Imager */}
                  <div className="space-y-3 pt-2">
                    <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                      Meet FTK Imager
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      FTK Imager is a tool that helps you collect and examine digital evidence. It allows you to create forensic images, explore filesystems, inspect file contents, export files, and verify acquired evidence.
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Think of it as one of the first tools you&apos;ll encounter in a digital forensics investigation.
                    </p>
                  </div>

                  {/* PART 2: TOOLS YOU'LL LEARN */}
                  <div className="space-y-4 pt-4 border-t border-zinc-800/80">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-xs font-bold">Part 02</span>
                      <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                        Tools you&apos;ll use
                      </h3>
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Before creating an image, make sure you&apos;ve selected the right drive, understand the acquisition format, and verify the hashes when it finishes:
                    </p>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left font-mono text-xs border border-zinc-800 rounded-xl overflow-hidden">
                        <thead className="bg-zinc-900/90 text-zinc-300 border-b border-zinc-800">
                          <tr>
                            <th className="p-3 font-bold uppercase">Tool</th>
                            <th className="p-3 font-bold uppercase">Role in Investigation</th>
                            <th className="p-3 font-bold uppercase">Download / Access</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/80 text-zinc-300">
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-emerald-400 font-bold">Windows Disk Management</td>
                            <td className="p-3">Primary OS tool: Identify target disk number, capacity, and partition structure BEFORE opening acquisition software. Verify size, disk number and device identity.</td>
                            <td className="p-3 text-zinc-500">Built into Windows (diskmgmt.msc)</td>
                          </tr>
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-cyan-400 font-bold">FTK Imager (Exterro)</td>
                            <td className="p-3">Primary forensic suite: Bit-stream acquisition of physical disks, creation of raw DD and Expert Witness E01 containers, dual-hash verification (MD5/SHA-1), and read-only evidence browsing.</td>
                            <td className="p-3"><a href="https://www.exterro.com/ftk-imager" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">exterro.com ↗</a></td>
                          </tr>
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-purple-400 font-bold">PowerShell (Get-FileHash)</td>
                            <td className="p-3">Alternative CLI verification: Independent verification of raw DD image files directly from the command line.</td>
                            <td className="p-3 text-zinc-500">Built into Windows</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Subsection: What's the difference between DD and E01? */}
                  <div className="space-y-3 pt-2">
                    <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                      What&apos;s the difference between DD and E01?
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      You&apos;ll encounter these two formats a lot:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs pt-1">
                      <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white text-sm font-sans">Raw Image (.dd)</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 font-bold uppercase">Sector Clone</span>
                        </div>
                        <p className="text-zinc-300 font-sans text-xs leading-relaxed">
                          A straightforward sector-by-sector copy. Imagine photocopying every page of a notebook. Nothing fancy, just a copy of what&apos;s there. It&apos;s simple, widely supported, and typically takes up as much space as the data range you&apos;re imaging when uncompressed.
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-zinc-900/80 border border-emerald-500/40 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-emerald-400 text-sm font-sans">E01 Image (.E01)</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold uppercase">Expert Witness</span>
                        </div>
                        <p className="text-zinc-300 font-sans text-xs leading-relaxed">
                          A dedicated forensic evidence format. Imagine photocopying that same notebook, but also putting it inside a documented evidence package. It supports compression, case information, examiner details, integrity verification, and splitting large images into smaller files.
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-zinc-400 font-mono italic">
                      Both formats can preserve the same underlying disk data. E01 isn&apos;t automatically more accurate just because it contains more features.
                    </p>
                  </div>

                  {/* Subsection: When would you use disk imaging? */}
                  <div className="space-y-3 pt-2">
                    <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                      When would you use disk imaging?
                    </h3>
                    <ul className="list-disc list-inside space-y-1.5 text-sm text-zinc-300 font-sans">
                      <li>A company suspects an employee stole confidential documents using a USB.</li>
                      <li>A ransomware infection occurred, and you need to investigate the affected hard drive.</li>
                      <li>Someone deleted important files and claims they never existed.</li>
                    </ul>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      In these situations, preserving the storage device before investigating it can be extremely important.
                    </p>
                    <p className="text-xs text-amber-300/90 font-mono">
                      Note: Not every investigation starts with disk imaging. Sometimes you need to collect volatile evidence, such as RAM, running processes, or network connections, before shutting down a computer. You&apos;ll learn more about that later.
                    </p>
                  </div>

                  {/* Subsection: How does the acquisition process work? */}
                  <div className="space-y-4 pt-2">
                    <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                      How does the acquisition process work?
                    </h3>

                    <div className="p-4 rounded-xl bg-black/60 border border-zinc-800 space-y-3 font-mono text-xs">
                      <span className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">
                        // Forensic Acquisition Lifecycle
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="p-2 rounded bg-zinc-900 border border-zinc-800 text-zinc-200">
                          1. Original Evidence (SanDisk 16GB)
                        </span>
                        <span className="text-emerald-400 font-bold">→</span>
                        <span className="p-2 rounded bg-zinc-900 border border-amber-500/40 text-amber-300">
                          2. Hardware Write-Blocker (Tableau T8u)
                        </span>
                        <span className="text-emerald-400 font-bold">→</span>
                        <span className="p-2 rounded bg-zinc-900 border border-cyan-500/40 text-cyan-300">
                          3. FTK Imager (.dd &amp; .E01)
                        </span>
                        <span className="text-emerald-400 font-bold">→</span>
                        <span className="p-2 rounded bg-zinc-900 border border-emerald-500/40 text-emerald-300">
                          4. Post-Acquisition Hash Verification
                        </span>
                        <span className="text-emerald-400 font-bold">→</span>
                        <span className="p-2 rounded bg-emerald-500 text-black font-bold">
                          5. Triage &amp; Analysis
                        </span>
                      </div>
                    </div>

                    {/* Step-by-Step Guided FTK Imager Walkthrough with Screenshots */}
                    <div className="space-y-6 pt-3">
                      <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                        <span className="font-mono text-xs text-emerald-400 font-bold uppercase tracking-wider">
                          FTK Imager Operational Walkthrough // Step-by-Step Tool Guide
                        </span>
                        <span className="text-[10px] font-mono text-zinc-500">
                          Annotated Lab Screenshots
                        </span>
                      </div>

                      {/* Step 0: Attach Evidence VHD in Read-Only Mode */}
                      <div className="p-4 rounded-xl bg-zinc-900/60 border border-emerald-500/30 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white text-sm font-sans flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-xs font-bold">Step 00</span>
                            Attach Evidence VHD in Read-Only Mode
                          </span>
                          <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold">Write-Protection</span>
                        </div>
                        
                        <div className="space-y-2 text-xs font-sans text-zinc-300 leading-relaxed">
                          <p>
                            <strong>Why:</strong> Windows automatically writes hidden metadata, volume identifiers, and System Volume Information folders to newly attached drives. In forensics, you must protect evidence integrity by attaching virtual disks in <strong>Read-Only</strong> mode before doing anything else.
                          </p>
                          <p>
                            <strong>How to attach in Read-Only mode (choose one method):</strong>
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            <div className="p-3 rounded-lg bg-black/60 border border-zinc-800 space-y-1">
                              <span className="text-emerald-400 font-bold block font-mono">Method A: Disk Management GUI</span>
                              <p className="text-[11px] text-zinc-400">
                                Press <code className="text-zinc-200">Win+X</code> → select <strong>Disk Management</strong> (or run <code className="text-zinc-200">diskmgmt.msc</code>). Click <strong>Action &gt; Attach VHD</strong>, browse to <code className="text-emerald-300">USB-EVIDENCE.vhd</code>, and check the <strong>&quot;Read-only&quot;</strong> checkbox.
                              </p>
                            </div>
                            <div className="p-3 rounded-lg bg-black/60 border border-zinc-800 space-y-1">
                              <span className="text-cyan-400 font-bold block font-mono">Method B: DiskPart / PowerShell</span>
                              <p className="text-[11px] text-zinc-400 font-mono">
                                # In Admin PowerShell:<br />
                                Mount-VHD -Path &quot;.\USB-EVIDENCE.vhd&quot; -ReadOnly<br />
                                # Or via DiskPart CLI:<br />
                                select vdisk file=&quot;C:\path\to\USB-EVIDENCE.vhd&quot;<br />
                                attach vdisk readonly
                              </p>
                            </div>
                          </div>
                          <p className="text-[11px] text-zinc-400 italic pt-1">
                            Once attached, note which PhysicalDrive number (e.g., PhysicalDrive1) was assigned in Disk Management. You will select this number inside FTK Imager.
                          </p>
                        </div>
                      </div>

                      {/* Step 1: Select Evidence Source */}
                      <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white text-sm font-sans flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-xs font-bold">Step 01</span>
                            Select Evidence Source &amp; Acquisition Level
                          </span>
                          <span className="text-[10px] font-mono text-zinc-500 uppercase">Physical vs Volume vs Logical</span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2 text-xs font-sans text-zinc-300 leading-relaxed">
                            <p>
                              <strong>How:</strong> Launch FTK Imager. Go to <code className="text-emerald-400 font-mono">File &gt; Create Disk Image...</code>. In the modal dialog, select <strong>Physical Drive</strong>.
                            </p>
                            <p>
                              <strong>Understanding the Three Acquisition Levels:</strong>
                            </p>
                            <ul className="list-disc list-inside space-y-1 text-zinc-400">
                              <li><strong className="text-zinc-200">Physical Disk Imaging:</strong> Bit-stream clone of the entire physical device (sector 0 to end). Captures partition tables, boot records, unpartitioned space, volume slack, and unallocated clusters across the entire disk.</li>
                              <li><strong className="text-zinc-200">Volume-level (Logical Drive) Imaging:</strong> Acquires a single volume or partition. Crucially, volume imaging <em>can</em> include the unallocated space within that specific volume, but omits other partitions or unpartitioned space on the physical drive.</li>
                              <li><strong className="text-zinc-200">File-level (Logical / Triage) Acquisition:</strong> Acquires only active files and directories visible to the operating system or filesystem. Does not capture unallocated space or deleted file remnants.</li>
                            </ul>
                          </div>
                          <div
                            onClick={() => setSelectedImage({
                              id: 6,
                              file: "IMG-06.png",
                              title: "FTK Imager — Create Disk Image",
                              desc: "Selecting Evidence Source in AccessData FTK Imager. Choose Physical Drive to acquire raw sectors."
                            })}
                            className="group rounded-xl overflow-hidden border border-zinc-800 bg-black/60 cursor-pointer hover:border-emerald-500/50 transition-all"
                          >
                            <img
                              src="/images/learn/IMG-06.png"
                              alt="FTK Imager UI — Select Evidence Source"
                              className="w-full h-auto object-cover max-h-[180px] group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="p-1.5 text-center text-[10px] font-mono text-zinc-400 bg-black/80">
                              IMG-06: File &gt; Create Disk Image UI ↗
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Step 2: Configure Image Destination & Case Info */}
                      <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white text-sm font-sans flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 font-mono text-xs font-bold">Step 02</span>
                            Add Destination &amp; Case Metadata
                          </span>
                          <span className="text-[10px] font-mono text-zinc-500 uppercase">Chain of Custody</span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2 text-xs font-sans text-zinc-300 leading-relaxed">
                            <p>
                              <strong>How:</strong> In the Create Image dialog, click <strong>Add...</strong> under Image Destination. Select <strong>E01 (Expert Witness Format)</strong>. Fill in Case Number (<code className="text-cyan-300 font-mono">2026-1152</code>), Evidence Number (<code className="text-cyan-300 font-mono">EVD-01</code>), Description (<code className="text-cyan-300 font-mono">SanDisk Cruzer 16GB USB</code>), and Examiner Name.
                            </p>
                            <p>
                              <strong>Why:</strong> Unlike raw dd copies, E01 embeds case numbers, evidence tags, timestamps, and examiner credentials directly inside the file header. This binds custody records permanently to the data container.
                            </p>
                          </div>
                          <div
                            onClick={() => setSelectedImage({
                              id: 7,
                              file: "IMG-07.png",
                              title: "Select Drive & Case Information",
                              desc: "Configuring destination directory, case numbers, and examiner notes in FTK Imager."
                            })}
                            className="group rounded-xl overflow-hidden border border-zinc-800 bg-black/60 cursor-pointer hover:border-cyan-500/50 transition-all"
                          >
                            <img
                              src="/images/learn/IMG-07.png"
                              alt="Create Disk Image Dialog"
                              className="w-full h-auto object-cover max-h-[180px] group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="p-1.5 text-center text-[10px] font-mono text-zinc-400 bg-black/80">
                              IMG-07: Add Image Destination &amp; Case Info ↗
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Step 3: Choose Image Format, Compression & Fragmentation */}
                      <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white text-sm font-sans flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-400 font-mono text-xs font-bold">Step 03</span>
                            Format Selection, Compression &amp; Chunking
                          </span>
                          <span className="text-[10px] font-mono text-zinc-500 uppercase">dd vs E01</span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2 text-xs font-sans text-zinc-300 leading-relaxed">
                            <p>
                              <strong>How:</strong> Choose image compression level (default is <code className="text-purple-300 font-mono">6</code>) and set Fragment Size (typically <code className="text-purple-300 font-mono">2048 MB</code> or <code className="text-purple-300 font-mono">1500 MB</code> for transport drives).
                            </p>
                            <p>
                              <strong>Why:</strong> Raw (<code className="text-purple-300 font-mono">.dd</code>) files produce uncompressed 1:1 files equal to the full device capacity. E01 uses zlib compression to save 30-60% of disk space without loss of evidentiary fidelity. Fragmenting prevents issues with FAT32 4GB file-size limits when transporting images on external drives.
                            </p>
                          </div>
                          <div
                            onClick={() => setSelectedImage({
                              id: 9,
                              file: "IMG-09.png",
                              title: "dd vs E01 Format Comparison",
                              desc: "Comparison of Raw DD and Expert Witness E01 containers with compression settings."
                            })}
                            className="group rounded-xl overflow-hidden border border-zinc-800 bg-black/60 cursor-pointer hover:border-purple-500/50 transition-all"
                          >
                            <img
                              src="/images/learn/IMG-09.png"
                              alt="dd vs E01 comparison"
                              className="w-full h-auto object-cover max-h-[180px] group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="p-1.5 text-center text-[10px] font-mono text-zinc-400 bg-black/80">
                              IMG-09: DD vs E01 Structure &amp; Compression ↗
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Step 4: Verify Acquisition Hashes */}
                      <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white text-sm font-sans flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-xs font-bold">Step 04</span>
                            Verify Acquisition Hashes (MD5 &amp; SHA-1)
                          </span>
                          <span className="text-[10px] font-mono text-zinc-500 uppercase">Integrity Verification</span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2 text-xs font-sans text-zinc-300 leading-relaxed">
                            <p>
                              <strong>How:</strong> Ensure the checkbox <strong>&quot;Verify images after they are created&quot;</strong> is checked before pressing Start. When acquisition finishes, FTK Imager calculates hashes from the resulting image file and compares them against hashes computed from the source media.
                            </p>
                            <p>
                              <strong>Why:</strong> The Verification Results window displays whether MD5 and SHA-1 match. If &quot;Match&quot; is reported and bad sectors equal 0, you have mathematical certitude that your image is an exact replica of the suspect media.
                            </p>
                          </div>
                          <div
                            onClick={() => setSelectedImage({
                              id: 8,
                              file: "IMG-08.png",
                              title: "Image Acquisition Verification",
                              desc: "Drive Image Verification Result report in FTK Imager showing MD5 and SHA-1 match."
                            })}
                            className="group rounded-xl overflow-hidden border border-zinc-800 bg-black/60 cursor-pointer hover:border-emerald-500/50 transition-all"
                          >
                            <img
                              src="/images/learn/IMG-08.png"
                              alt="Acquisition Verification Results"
                              className="w-full h-auto object-cover max-h-[180px] group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="p-1.5 text-center text-[10px] font-mono text-zinc-400 bg-black/80">
                              IMG-08: Dual-Hash Match Verification Dialog ↗
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-zinc-300 leading-relaxed font-sans pt-2">
                      In real investigations, you also document who collected the evidence, when it was collected, where it was stored, and who accessed it.
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans font-bold text-emerald-400">
                      This is called chain of custody: keeping track of what happened to the evidence while it was in your possession.
                    </p>
                  </div>

                  {/* Subsection: Your mission */}
                  <div className="space-y-3 pt-2 border-t border-zinc-800/80">
                    <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                      Your mission — Preserve Suspect Media (Case #001)
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      As part of <strong>CASE #001</strong>, you have received suspect M. Haddad&apos;s seized SanDisk Cruzer 16GB USB drive. Using FTK Imager and write-blocker protection, acquire two physical images: a raw <code className="text-emerald-400 font-mono">.dd</code> clone and an Expert Witness <code className="text-emerald-400 font-mono">.E01</code> container. Verify the acquisition hashes, check bad sector counts, and confirm that both images maintain byte-level parity.
                    </p>
                    <p className="text-xs text-zinc-400 font-mono italic">
                      Crucial distinction: The container file hash of the .E01 won&apos;t match the .dd hash because E01 includes case metadata headers and footer checksums. What matches is the raw acquired data hash inside the container.
                    </p>

                    {/* Evidence Package Box */}
                    {ch2 && renderEvidencePackageBox(ch2)}
                  </div>

                  {/* PART 4 & 5 & 6: INVESTIGATION, HINTS & SOLUTION WALKTHROUGHS */}
                  {ch2 && (
                    <div className="space-y-4 pt-4 border-t border-zinc-800/80">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-xs font-bold">Parts 04-06</span>
                          <span className="font-mono text-xs text-zinc-400 uppercase tracking-widest font-bold">
                            // Chapter 02 Interactive Lab Questions
                          </span>
                        </div>
                        <span className="font-mono text-xs text-emerald-400 font-bold">
                          {ch2.questions.filter((q) => progress.solved && progress.solved[q.id]).length} / {ch2.questions.length} Solved
                        </span>
                      </div>

                      {/* Walkthrough Expansion Controls for Reviewer & Learner */}
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono bg-zinc-900/60 p-2.5 rounded-xl border border-zinc-800">
                        <span className="text-zinc-400 text-[11px]">Solve independently or reveal step-by-step FTK Imager walkthroughs with screenshots:</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => expandAllWalkthroughs(ch2.questions)}
                            className="px-2.5 py-1 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[11px] font-bold transition-all cursor-pointer"
                          >
                            Expand All Walkthroughs (Photos)
                          </button>
                          <button
                            onClick={() => collapseAllWalkthroughs(ch2.questions)}
                            className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 text-[11px] transition-all cursor-pointer"
                          >
                            Collapse All
                          </button>
                        </div>
                      </div>

                      <div className="space-y-4">
                        {ch2.questions.map((q) => renderQuestionCard(q, ch2))}
                      </div>
                    </div>
                  )}

                  {/* PART 7: TAKEAWAYS — WHAT YOU'VE LEARNED & WHEN TO APPLY IT */}
                  <div className="p-5 rounded-xl bg-[#090a0f] border border-emerald-500/30 space-y-3 font-mono text-xs">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold">Part 07</span>
                      <span className="text-[11px] text-emerald-400 uppercase tracking-widest font-bold block">
                        Takeaways // Disk Imaging &amp; Evidence Preservation
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-zinc-300 font-sans text-xs leading-relaxed list-disc list-inside">
                      <li><strong>Target Identification:</strong> Verify size, disk number and device identity in Windows Disk Management before opening acquisition software. Never guess physical drive targets.</li>
                      <li><strong>Container vs Content:</strong> Hashing an E01 file hashes the container headers and metadata, not the raw evidence. Use FTK Imager&apos;s &quot;Verify Image&quot; to check the internal CRC blocks and recompute the evidence hash.</li>
                      <li><strong>Re-Sealing Discipline:</strong> Once acquisition is completed and verified, detach and seal the original evidence media. All further forensic analysis and carving must occur on verified forensic images.</li>
                    </ul>
                  </div>
                </section>

                {/* ========================================================================= */}
                {/* TASK 03: CHAPTER 03 — RECON THE DRIVE                                    */}
                {/* ========================================================================= */}
                <section
                  id="chapter-3"
                  className="bg-[#0e0e14]/95 border border-zinc-800/90 rounded-2xl p-6 sm:p-8 backdrop-blur-xl space-y-6 shadow-xl theme-card relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-purple-400 to-transparent pointer-events-none" />

                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 pb-4">
                    <div>
                      <span className="text-[10px] font-mono text-purple-400 font-bold uppercase tracking-widest block">
                        TASK 03 // FILESYSTEM ANALYSIS · ARTIFACT DISCOVERY · METHODOLOGY
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-[family-name:var(--font-share-tech)] tracking-wide mt-1">
                        Chapter 03 — Recon the Drive
                      </h2>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30 font-mono text-xs font-bold">
                      60 PTS · {ch3?.questions.length || 6} Questions
                    </span>
                  </div>

                  {/* Case Context Banner */}
                  <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30 space-y-2 font-sans text-xs text-purple-200 leading-relaxed">
                    <span className="font-mono text-[10px] text-purple-400 font-bold uppercase tracking-widest block">
                      CASE #001 RECONNAISSANCE // TRIAGE EVIDENCE FOLDER: WORKSTATION-FIN04
                    </span>
                    <p>
                      While the suspect&apos;s seized USB is queued in the laboratory, Security Operations provides an extracted triage evidence folder from the accounting workstation (<code className="text-purple-300 bg-black/40 px-1 font-mono">WORKSTATION-FIN04</code>). The employee asserts they never accessed or exfiltrated the sensitive Q3 forecast model and only ran legitimate finance applications.
                    </p>
                    <p>
                      Before attempting deep artifact parsing, you must conduct initial reconnaissance: explore the filesystem structure, inspect user profiles in the <code className="text-purple-300 bg-black/40 px-1 font-mono">Users\</code> directory, and locate key forensic artifacts like <code className="text-purple-300 bg-black/40 px-1 font-mono">$MFT</code> and <code className="text-purple-300 bg-black/40 px-1 font-mono">Prefetch</code>.
                    </p>
                  </div>

                  {/* Subsection: Okay, we've got an image. Now what? */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                      Okay, we&apos;ve got an image. Now what?
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      You&apos;ve successfully acquired a forensic image. You open it and find thousands of files, hundreds of folders, weird extensions, system files, and things you&apos;ve never seen before.
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Where do you even start?
                    </p>
                    <p className="text-sm font-bold text-red-400 leading-relaxed font-sans">
                      One of the biggest mistakes beginners make is immediately looking for malware.
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      You don&apos;t even know what this computer was used for yet.
                    </p>
                    <p className="text-sm font-bold text-emerald-400 leading-relaxed font-sans">
                      Before finding something suspicious, you need to understand what you&apos;re looking at.
                    </p>
                  </div>

                  {/* Subsection: What is a filesystem? */}
                  <div className="space-y-3 pt-2">
                    <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                      What is a filesystem?
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      A filesystem is how an operating system organizes and keeps track of everything stored on a drive.
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Imagine a library. The books are your files. The shelves are your folders. The library&apos;s catalogue keeps track of where everything is located and information about each book. A filesystem does something similar.
                    </p>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left font-mono text-xs border border-zinc-800 rounded-xl overflow-hidden">
                        <thead className="bg-zinc-900/90 text-zinc-300 border-b border-zinc-800">
                          <tr>
                            <th className="p-3 font-bold uppercase">Filesystem</th>
                            <th className="p-3 font-bold uppercase">Commonly found on</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/80 text-zinc-300">
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-cyan-400 font-bold">NTFS</td>
                            <td className="p-3">Windows computers</td>
                          </tr>
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-emerald-400 font-bold">FAT32</td>
                            <td className="p-3">USB drives and older devices</td>
                          </tr>
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-purple-400 font-bold">exFAT</td>
                            <td className="p-3">External storage and large USB drives</td>
                          </tr>
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-amber-400 font-bold">ext4</td>
                            <td className="p-3">Linux computers</td>
                          </tr>
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-rose-400 font-bold">APFS</td>
                            <td className="p-3">Modern Apple macOS &amp; iOS computers</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <p className="text-xs text-zinc-400 font-mono italic">
                      Knowing the filesystem helps you understand what kind of evidence might be available and which tools you should use to analyze it.
                    </p>
                  </div>

                  {/* PART 2: TOOLS YOU'LL LEARN */}
                  <div className="space-y-4 pt-4 border-t border-zinc-800/80">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-400 font-mono text-xs font-bold">Part 02</span>
                      <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                        Tools you&apos;ll use
                      </h3>
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Filesystem reconnaissance uses case-management suites to structure the inquiry and dedicated artifact tools to inspect internal OS structures:
                    </p>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left font-mono text-xs border border-zinc-800 rounded-xl overflow-hidden">
                        <thead className="bg-zinc-900/90 text-zinc-300 border-b border-zinc-800">
                          <tr>
                            <th className="p-3 font-bold uppercase">Tool</th>
                            <th className="p-3 font-bold uppercase">Role in Investigation</th>
                            <th className="p-3 font-bold uppercase">Download / Access</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/80 text-zinc-300">
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-purple-400 font-bold">Autopsy (Sleuth Kit)</td>
                            <td className="p-3">Primary case suite: Manage investigations as structured cases, ingest logical files or E01 images, navigate user profiles, and tag evidence without altering source data.</td>
                            <td className="p-3"><a href="https://www.autopsy.com" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:underline">autopsy.com ↗</a></td>
                          </tr>
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-cyan-400 font-bold">WinPrefetchView (NirSoft)</td>
                            <td className="p-3">Execution artifact viewer: Visual exploration of Windows Prefetch (.pf) files, run counts, process paths, and historical execution timestamps.</td>
                            <td className="p-3"><a href="https://www.nirsoft.net/utils/win_prefetch_view.html" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">nirsoft.net ↗</a></td>
                          </tr>
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-emerald-400 font-bold">MFTExplorer (Eric Zimmerman)</td>
                            <td className="p-3">NTFS Master File Table parser: Parse $MFT files into an interactive, filterable table showing file records, parent directory structures, timestamps, and sizes.</td>
                            <td className="p-3"><a href="https://github.com/EricZimmerman/MFTExplorer" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">GitHub ↗</a></td>
                          </tr>
                          <tr className="hover:bg-zinc-900/40">
                            <td className="p-3 text-amber-400 font-bold">HashMyFiles (NirSoft)</td>
                            <td className="p-3">Cross-evidence correlation: Hash extracted files from the workstation and compare directly against seized media items.</td>
                            <td className="p-3"><a href="https://www.nirsoft.net/utils/hash_my_files.html" target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:underline">nirsoft.net ↗</a></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Subsection: Getting familiar with a Windows drive */}
                  <div className="space-y-3 pt-2">
                    <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                      Getting familiar with a Windows drive
                    </h3>

                    {/* Directory Tree Structure */}
                    <div className="p-4 rounded-xl bg-[#08090d] border border-zinc-800 font-mono text-xs space-y-2">
                      <span className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">
                        // Windows Drive Recon Map (C:\)
                      </span>
                      <div className="pl-2 space-y-2 text-zinc-300 border-l border-zinc-800">
                        <div>
                          <span className="text-emerald-400 font-bold">C:\Users\</span>
                          <span className="text-zinc-400 text-[11px] ml-2 block sm:inline">User activity (Desktop, Documents, Downloads, AppData)</span>
                        </div>
                        <div>
                          <span className="text-cyan-400 font-bold">C:\Windows\</span>
                          <span className="text-zinc-400 text-[11px] ml-2 block sm:inline">System artifacts (Prefetch, System32\config Registry, winevt\Logs)</span>
                        </div>
                        <div>
                          <span className="text-amber-400 font-bold">C:\Program Files\ &amp; ProgramData\</span>
                          <span className="text-zinc-400 text-[11px] ml-2 block sm:inline">Installed software, background services, and persistence</span>
                        </div>
                        <div>
                          <span className="text-purple-400 font-bold">C:\$Recycle.Bin\</span>
                          <span className="text-zinc-400 text-[11px] ml-2 block sm:inline">Deleted files, original timestamps, and deletion logs</span>
                        </div>
                        <div>
                          <span className="text-rose-400 font-bold">C:\$MFT</span>
                          <span className="text-zinc-400 text-[11px] ml-2 block sm:inline">Master File Table (NTFS records of every file and folder)</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Each of these locations can tell you something different about the computer. You don&apos;t need to memorize everything right now. Just understand that different types of evidence live in different places.
                    </p>

                    {/* Evidence Tree Navigation Walkthrough */}
                    <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-4">
                      <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                        <span className="font-mono text-xs text-purple-400 font-bold uppercase tracking-wider">
                          FTK Imager Evidence Tree Navigation Guide
                        </span>
                        <span className="text-[10px] font-mono text-zinc-500">
                          Workstation WKSTN-FIN-04 Triage
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                        <div className="space-y-3 text-xs font-sans text-zinc-300 leading-relaxed">
                          <p>
                            <strong>Step 1 — Mount Image Read-Only:</strong> In FTK Imager, click <code className="text-purple-300 font-mono">File &gt; Add Evidence Item...</code>, select <strong>Image File</strong>, and navigate to <code className="text-purple-300 font-mono">WKSTN-FIN-04.E01</code>.
                          </p>
                          <p>
                            <strong>Step 2 — Inspect Partition Layout &amp; Filesystem:</strong> Expand the evidence tree root. Identify whether the drive uses MBR or GPT partitioning, and verify that Partition 2 contains the primary NTFS filesystem volume.
                          </p>
                          <p>
                            <strong>Step 3 — Navigate to User Accounts &amp; Artifacts:</strong>
                          </p>
                          <ul className="list-disc list-inside space-y-1 pl-1 text-zinc-400 font-mono text-[11px]">
                            <li><span className="text-emerald-400 font-bold">C:\Users\mhaddad</span>: Suspect user profile directory</li>
                            <li><span className="text-cyan-400 font-bold">C:\Windows\Prefetch</span>: Application execution traces (<code className="text-zinc-300">.pf</code> files)</li>
                            <li><span className="text-purple-400 font-bold">C:\Windows\System32\config</span>: Registry hives (SAM, SYSTEM, SOFTWARE)</li>
                            <li><span className="text-rose-400 font-bold">C:\$MFT</span>: Master File Table containing records of all files and deleted entries</li>
                          </ul>
                        </div>

                        <div
                          onClick={() => setSelectedImage({
                            id: 10,
                            file: "IMG-10.png",
                            title: "Evidence Tree Reconnaissance in FTK Imager",
                            desc: "Navigating partition structures, root filesystem directories, and forensic artifact hives."
                          })}
                          className="group rounded-xl overflow-hidden border border-zinc-800 bg-black/60 cursor-pointer hover:border-purple-500/50 transition-all"
                        >
                          <img
                            src="/images/learn/IMG-10.png"
                            alt="FTK Imager Evidence Tree Recon"
                            className="w-full h-auto object-cover max-h-[220px] group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="p-1.5 text-center text-[10px] font-mono text-zinc-400 bg-black/80 flex items-center justify-between px-3">
                            <span>IMG-10: Evidence Tree Navigation</span>
                            <span className="text-purple-400">Click to enlarge ↗</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Subsection: What is a forensic artifact? */}
                  <div className="space-y-3 pt-2">
                    <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                      What is a forensic artifact?
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Computers leave traces behind when things happen. When you open an application, download a document, connect a USB, or log into Windows, the system may record information about that activity.
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      These traces are called forensic artifacts. Think of them as footprints. Even when someone leaves the room, their footprints might still be there.
                    </p>
                    <p className="text-sm font-bold text-zinc-200 font-sans">
                      Let&apos;s meet some of the most important ones:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 font-mono text-xs">
                      <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 space-y-1.5">
                        <span className="text-emerald-400 font-bold block text-sm font-sans">$MFT — Master File Table</span>
                        <p className="text-zinc-400 font-sans text-xs leading-relaxed">
                          The NTFS filesystem&apos;s catalogue of files and folders. Records file names, locations, timestamps, and deleted file entries.
                        </p>
                        <span className="text-[10px] text-zinc-500 block uppercase">Useful: file creation / deletion triage</span>
                      </div>

                      <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 space-y-1.5">
                        <span className="text-cyan-400 font-bold block text-sm font-sans">Prefetch (.pf)</span>
                        <p className="text-zinc-400 font-sans text-xs leading-relaxed">
                          Windows pre-loads application memory for faster launches. Provides strong evidence of program execution, execution counts, and timestamps, subject to limitations (e.g., SSD prefetch disablement on older systems, timestamps reflecting OS prefetching routines).
                        </p>
                        <span className="text-[10px] text-zinc-500 block uppercase">Location: C:\Windows\Prefetch</span>
                      </div>

                      <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 space-y-1.5">
                        <span className="text-purple-400 font-bold block text-sm font-sans">Windows Registry</span>
                        <p className="text-zinc-400 font-sans text-xs leading-relaxed">
                          Database of configuration settings. Stores traces of connected USB devices, user activity, startup keys, and system info.
                        </p>
                        <span className="text-[10px] text-zinc-500 block uppercase">Location: C:\Windows\System32\config</span>
                      </div>

                      <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 space-y-1.5">
                        <span className="text-amber-400 font-bold block text-sm font-sans">Recycle Bin</span>
                        <p className="text-zinc-400 font-sans text-xs leading-relaxed">
                          Deleting a file doesn&apos;t mean evidence disappears. Holds records of deleted files, original paths, and deletion dates.
                        </p>
                        <span className="text-[10px] text-zinc-500 block uppercase">Location: C:\$Recycle.Bin</span>
                      </div>

                      <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 space-y-1.5 md:col-span-2 lg:col-span-2">
                        <span className="text-rose-400 font-bold block text-sm font-sans">Windows Event Logs (.evtx)</span>
                        <p className="text-zinc-400 font-sans text-xs leading-relaxed">
                          Records system events: user logons (Event ID 4624/4625), service installations (7045), errors, and security audits for timeline building.
                        </p>
                        <span className="text-[10px] text-zinc-500 block uppercase">Location: C:\Windows\System32\winevt\Logs</span>
                      </div>
                    </div>

                    <p className="text-xs text-zinc-400 font-mono italic">
                      Don&apos;t worry about analyzing all of these yet. For now, you just need to know they exist, where to find them, and why they matter.
                    </p>
                  </div>

                  {/* Subsection: Why are timestamps important? */}
                  <div className="space-y-3 pt-2">
                    <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                      Why are timestamps important?
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Finding a suspicious file is useful. Knowing when it appeared is even more useful.
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Imagine finding these three pieces of evidence during an investigation:
                    </p>

                    <div className="p-4 rounded-xl bg-black/60 border border-zinc-800 font-mono text-xs space-y-2.5">
                      <span className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">
                        // Example Investigation Timeline
                      </span>
                      <div className="space-y-2">
                        <div className="flex items-start gap-3 p-2 rounded bg-zinc-900/60 border border-zinc-800">
                          <span className="text-emerald-400 font-bold shrink-0">1. 10:00 AM</span>
                          <div>
                            <span className="text-white font-bold block">File Created</span>
                            <span className="text-zinc-400 text-xs">A suspicious executable appears in the Downloads folder.</span>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-2 rounded bg-zinc-900/60 border border-zinc-800">
                          <span className="text-cyan-400 font-bold shrink-0">2. 10:03 AM</span>
                          <div>
                            <span className="text-white font-bold block">Execution Artifact</span>
                            <span className="text-zinc-400 text-xs">Prefetch evidence indicates that the executable ran.</span>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-2 rounded bg-zinc-900/60 border border-zinc-800">
                          <span className="text-purple-400 font-bold shrink-0">3. 10:05 AM</span>
                          <div>
                            <span className="text-white font-bold block">Service Installed</span>
                            <span className="text-zinc-400 text-xs">An event log records the installation of a new service.</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      Individually, these are just pieces of information. Together, they give you a possible story of what happened. This is called timeline analysis, and you&apos;ll be doing a lot of it in DFIR.
                    </p>
                    <p className="text-xs text-zinc-400 font-mono italic">
                      Just remember that timestamps can be modified, affected by system clock settings, or interpreted incorrectly because of time zones. One artifact alone doesn&apos;t necessarily prove your theory.
                    </p>
                  </div>

                  {/* Subsection: What should you look for first? Checklist */}
                  <div className="space-y-3 pt-2">
                    <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                      What should you look for first?
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      When you receive an unfamiliar forensic image, try to answer some basic questions before diving deeper:
                    </p>

                    {/* Interactive Checklist Widget */}
                    <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-3 font-mono text-xs">
                      <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
                        <span className="font-bold text-zinc-200 uppercase tracking-wider">
                          Initial Investigation Checklist
                        </span>
                        <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-bold">
                          {completedChecklistCount} / 7 Completed
                        </span>
                      </div>
                      <div className="space-y-2">
                        {[
                          "What operating system was installed?",
                          "What filesystem is being used?",
                          "Which user profiles exist?",
                          "What applications are present?",
                          "When were interesting files created or modified?",
                          "Which forensic artifacts are available?",
                          "Is anything obviously unusual?",
                        ].map((item, idx) => (
                          <label
                            key={idx}
                            onClick={() => toggleChecklist(idx)}
                            className="flex items-center gap-3 p-2 rounded hover:bg-zinc-800/60 cursor-pointer transition-colors"
                          >
                            <input
                              type="checkbox"
                              checked={!!checklist[idx]}
                              onChange={() => {}}
                              className="w-4 h-4 rounded bg-zinc-800 border-zinc-700 text-emerald-500 focus:ring-0 cursor-pointer"
                            />
                            <span className={checklist[idx] ? "line-through text-zinc-500 font-sans" : "text-zinc-200 font-sans"}>
                              {item}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      These questions give you context. For example, finding a penetration testing tool on a security engineer&apos;s computer might be completely normal. Finding the same tool on an accountant&apos;s computer might deserve further investigation.
                    </p>
                    <p className="text-sm font-bold text-emerald-400 leading-relaxed font-sans">
                      Context changes how you interpret evidence.
                    </p>
                  </div>

                  {/* Subsection: Your mission */}
                  <div className="space-y-3 pt-2 border-t border-zinc-800/80">
                    <h3 className="text-lg font-bold text-white font-[family-name:var(--font-share-tech)]">
                      Your mission — Workstation Reconnaissance (Case #001)
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      As part of <strong>CASE #001</strong>, mount the forensic disk image of workstation <code className="text-purple-300 font-mono">WKSTN-FIN-04.E01</code> read-only in FTK Imager. Conduct an initial environment survey: determine the operating system version, verify which user accounts exist, locate suspect <code className="text-purple-300 font-mono">mhaddad</code>&apos;s personal directories, check the size of the <code className="text-purple-300 font-mono">$MFT</code>, and identify whether execution artifacts exist in Prefetch.
                    </p>
                    <p className="text-sm font-bold text-amber-300 font-sans">
                      You are not running automated scrapers yet. You are conducting deliberate manual triage to understand the suspect workstation.
                    </p>

                    {/* Evidence Package Box */}
                    {ch3 && renderEvidencePackageBox(ch3)}
                  </div>

                  {/* PART 4 & 5 & 6: INVESTIGATION, HINTS & SOLUTION WALKTHROUGHS */}
                  {ch3 && (
                    <div className="space-y-4 pt-4 border-t border-zinc-800/80">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-400 font-mono text-xs font-bold">Parts 04-06</span>
                          <span className="font-mono text-xs text-zinc-400 uppercase tracking-widest font-bold">
                            // Chapter 03 Interactive Lab Questions
                          </span>
                        </div>
                        <span className="font-mono text-xs text-emerald-400 font-bold">
                          {ch3.questions.filter((q) => progress.solved && progress.solved[q.id]).length} / {ch3.questions.length} Solved
                        </span>
                      </div>

                      {/* Walkthrough Expansion Controls for Reviewer & Learner */}
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono bg-zinc-900/60 p-2.5 rounded-xl border border-zinc-800">
                        <span className="text-zinc-400 text-[11px]">Solve independently or reveal step-by-step Autopsy &amp; Artifact walkthroughs with screenshots:</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => expandAllWalkthroughs(ch3.questions)}
                            className="px-2.5 py-1 rounded bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/30 text-[11px] font-bold transition-all cursor-pointer"
                          >
                            Expand All Walkthroughs (Photos)
                          </button>
                          <button
                            onClick={() => collapseAllWalkthroughs(ch3.questions)}
                            className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 text-[11px] transition-all cursor-pointer"
                          >
                            Collapse All
                          </button>
                        </div>
                      </div>

                      <div className="space-y-4">
                        {ch3.questions.map((q) => renderQuestionCard(q, ch3))}
                      </div>
                    </div>
                  )}

                  {/* PART 7: TAKEAWAYS — WHAT YOU'VE LEARNED & WHEN TO APPLY IT */}
                  <div className="p-5 rounded-xl bg-[#090a0f] border border-purple-500/30 space-y-3 font-mono text-xs">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-400 font-mono text-[10px] font-bold">Part 07</span>
                      <span className="text-[11px] text-purple-400 uppercase tracking-widest font-bold block">
                        Takeaways // Reconnaissance &amp; Artifact Interpretation
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-zinc-300 font-sans text-xs leading-relaxed list-disc list-inside">
                      <li><strong>Execution Evidence:</strong> Prefetch provides strong evidence of execution, but is not conclusive proof by itself (subject to prefetch limitations, disabled services, or anti-forensic timestomping).</li>
                      <li><strong>Correlation vs Exfiltration:</strong> Hash correlation confirms identical file contents, not how they were transferred. Direction of exfiltration requires timeline and event log correlation.</li>
                      <li><strong>Malware Attribution:</strong> Hash lookup and signature verification provide additional evidence, not necessarily conclusive proof of malware. Separate observations from suspicions.</li>
                      <li><strong>The $MFT Record:</strong> Recording the exact $MFT byte size captures allocated record capacity; detailed record parsing via MFTExplorer isolates parent structures and historical directory paths.</li>
                    </ul>
                  </div>
                </section>

                {/* ========================================================================= */}
                {/* TASK 04: PHASE 1 — WHAT YOU'VE ACTUALLY LEARNED                          */}
                {/* ========================================================================= */}
                <section
                  id="debrief"
                  className="bg-[#0e0e14]/95 border border-emerald-500/40 rounded-2xl p-6 sm:p-8 backdrop-blur-xl space-y-6 shadow-2xl relative overflow-hidden theme-card"
                >
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent pointer-events-none" />

                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 pb-4">
                    <div>
                      <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-widest block">
                        COURSE MILESTONE // PHASE 1 DEBRIEF
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-[family-name:var(--font-silkscreen)] tracking-wide mt-1">
                        Phase 1 — What you&apos;ve actually learned
                      </h2>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-500 text-black font-mono font-bold text-xs shadow-lg">
                      170 PTS COMPLETED
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
                    <div className="p-4 rounded-xl bg-black/60 border border-emerald-500/30 space-y-2">
                      <span className="text-emerald-400 font-bold block text-sm font-sans">Chapter 01 — Trust the evidence</span>
                      <p className="text-zinc-300 font-sans leading-relaxed text-xs">
                        Verify that its contents haven&apos;t changed. Hashing proves evidentiary integrity before judicial authorities.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-black/60 border border-cyan-500/30 space-y-2">
                      <span className="text-cyan-400 font-bold block text-sm font-sans">Chapter 02 — Preserve the evidence</span>
                      <p className="text-zinc-300 font-sans leading-relaxed text-xs">
                        Collect it without unnecessarily modifying the original. Master hardware write-blocking and E01 bit-stream containers.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-black/60 border border-purple-500/30 space-y-2">
                      <span className="text-purple-400 font-bold block text-sm font-sans">Chapter 03 — Understand the evidence</span>
                      <p className="text-zinc-300 font-sans leading-relaxed text-xs">
                        Know what you&apos;re looking at before investigating it. Audit filesystems, user profiles, and high-value artifacts.
                      </p>
                    </div>
                  </div>

                  <div className="p-5 rounded-xl bg-zinc-900/80 border border-zinc-800 font-sans text-sm text-zinc-300 leading-relaxed space-y-2">
                    <p>
                      You haven&apos;t caught a hacker yet. You haven&apos;t analyzed malware or solved a complicated incident.
                    </p>
                    <p className="font-bold text-white">
                      But you&apos;ve learned something that every good forensic investigator needs to know: how to start an investigation properly.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
                    <span className="text-zinc-400">
                      Ready to dive into NTFS filesystem carving and Windows artifacts?
                    </span>
                    <button
                      onClick={() => {
                        setActiveTab("roadmap");
                        setSelectedTrack("2");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-bold hover:opacity-90 transition-all shadow-lg shadow-emerald-500/20 cursor-pointer"
                    >
                      Proceed to Phase 2: Disk Forensics →
                    </button>
                  </div>
                </section>

              </div>
            </div>

          </div>
        )}

        {/* ========================================================================= */}
        {/* VIEW 1B: DFIR ROADMAP (ALL 6 TRACKS & PHASE LABS)                         */}
        {/* ========================================================================= */}
        {!activeChallenge && activeTab === "roadmap" && (
          <div className="space-y-12 animate-fadeIn">
            {/* Roadmap Header with Visual Banner Preview */}
            <div className="border-b border-zinc-800/80 pb-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-widest block">
                    // COMPREHENSIVE DFIR ROADMAP
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-[family-name:var(--font-silkscreen)]">
                    DFIR Specialization Tracks
                  </h2>
                  <p className="text-sm text-zinc-400 font-sans leading-relaxed">
                    Six structured learning paths covering the full lifecycle of modern digital forensics and incident response. Track 01 (Forensic Foundations) is live; subsequent specialization tracks are currently in active development.
                  </p>
                </div>

                <div className="relative w-full lg:w-72 h-32 rounded-2xl overflow-hidden border border-emerald-500/30 shrink-0 shadow-xl group bg-black/40">
                  <Image
                    src="/images/dfir_roadmap_banner.png"
                    alt="DFIR Specialization Roadmap Visual Banner"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between font-mono text-[10px]">
                    <span className="text-emerald-400 font-bold uppercase tracking-wider">Roadmap Architecture</span>
                    <span className="px-2 py-0.5 rounded bg-black/80 text-zinc-300 border border-zinc-800">6 TRACKS</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 6 Specialization Tracks Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TRACKS.map((t) => {
                const isTrack1 = t.phase === 1;
                const trackLabs = CHALLENGES.filter((c) => c.phase === t.phase);
                const trackSolved = trackLabs.reduce((sum, lab) => sum + lab.questions.filter((q) => progress.solved && progress.solved[q.id]).length, 0);
                const trackTotal = trackLabs.reduce((sum, lab) => sum + lab.questions.length, 0);

                if (isTrack1) {
                  return (
                    <div
                      key={t.id}
                      onClick={() => {
                        setActiveTab("course");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="p-6 rounded-2xl bg-[#0e0e14]/90 border border-emerald-500/40 hover:border-emerald-500/80 hover:shadow-[0_10px_35px_rgba(16,185,129,0.15)] transition-all flex flex-col justify-between space-y-4 cursor-pointer group theme-card relative"
                    >
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent pointer-events-none" />
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span>TRACK 01 // ACTIVE COURSE</span>
                          </span>
                          <span className="text-xs font-mono text-zinc-400">
                            {t.duration}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-white font-[family-name:var(--font-share-tech)] group-hover:text-emerald-300 transition-colors">
                          {t.title}
                        </h3>
                        <p className="text-xs text-emerald-400 font-mono">
                          {t.subtitle}
                        </p>
                        <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                          {t.desc}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-zinc-800 space-y-3">
                        <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                          <span>Operations Progress:</span>
                          <span className="text-emerald-400 font-bold">
                            {trackSolved} / {trackTotal} Solved
                          </span>
                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveTab("course");
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-mono font-bold transition-all text-center cursor-pointer shadow-lg shadow-emerald-500/20"
                        >
                          Open Fundamentals Course Room →
                        </button>
                      </div>
                    </div>
                  );
                }

                // Tracks 02 through 06: Coming Soon
                return (
                  <div
                    key={t.id}
                    className="p-6 rounded-2xl bg-[#0a0a0f]/80 border border-zinc-800/80 transition-all flex flex-col justify-between space-y-4 theme-card relative select-none"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded bg-zinc-800 text-zinc-400 border border-zinc-700/80 text-xs font-mono font-bold">
                          TRACK 0{t.phase}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                          <span>COMING SOON</span>
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-zinc-200 font-[family-name:var(--font-share-tech)]">
                        {t.title}
                      </h3>
                      <p className="text-xs text-zinc-500 font-mono">
                        {t.subtitle}
                      </p>
                      <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                        {t.desc}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-zinc-800/80 space-y-3">
                      <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                        <span>Track Status:</span>
                        <span className="text-amber-400/90 font-bold uppercase text-[11px] tracking-wider">
                          In Active Development
                        </span>
                      </div>

                      <div className="w-full py-2.5 px-4 rounded-xl bg-zinc-900/50 border border-zinc-800/60 text-zinc-500 text-xs font-mono font-bold text-center tracking-wider flex items-center justify-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400/80 animate-pulse" />
                        <span>COMING SOON</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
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
                    const hintsList = Array.isArray(q.hints) ? q.hints : (q.hint ? [q.hint] : []);
                    const totalHints = hintsList.length;
                    const revealedCount = revealedHints[q.id] || 0;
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

                            {totalHints > 0 && (
                              <button
                                onClick={() => handleRevealHint(q.id, totalHints)}
                                disabled={revealedCount >= totalHints}
                                className={`px-3.5 py-2.5 rounded-xl border font-mono text-xs transition-all ${
                                  revealedCount >= totalHints
                                    ? "bg-zinc-900 text-zinc-600 border-zinc-800 cursor-default"
                                    : "bg-zinc-900 text-zinc-400 hover:text-amber-300 border-zinc-800 hover:border-amber-500/40 cursor-pointer"
                                }`}
                              >
                                {revealedCount >= totalHints
                                  ? `Hints (3/3)`
                                  : `Hint (${revealedCount}/${totalHints})`}
                              </button>
                            )}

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

                          {/* Progressive Hint Drawer */}
                          {revealedCount > 0 && hintsList.length > 0 && (
                            <div className="space-y-2 animate-fadeIn font-mono text-xs">
                              {hintsList.slice(0, revealedCount).map((hintText, hIdx) => (
                                <div
                                  key={hIdx}
                                  className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 leading-relaxed"
                                >
                                  <span className="font-bold uppercase tracking-wider block mb-1 text-[10px] text-amber-400">
                                    // Level {hIdx + 1} Hint:
                                  </span>
                                  {hintText}
                                </div>
                              ))}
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

                          {/* Analyst Note Callout */}
                          {isSolved && q.analystNote && (
                            <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-emerald-300 font-mono text-xs leading-relaxed space-y-1.5 animate-fadeIn">
                              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 block">
                                // Analyst Note &bull; Finding Verdict:
                              </span>
                              <p className="text-zinc-200 font-sans text-xs leading-relaxed">{q.analystNote}</p>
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

    </div>
  );
}
