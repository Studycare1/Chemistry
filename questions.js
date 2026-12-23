// Chemistry PYQ data — real questions for Ch 1 + placeholders for ch2–ch16
const pyqData = {
  "ch1": {
    "title": "Ch 1 – The Solid State",
    "formulas": [
      {
        "name": "Packing efficiency",
        "formula": "SC = 52.4% · FCC/HCP = 74% · BCC = 68%"
      },
      {
        "name": "Density of unit cell",
        "formula": "ρ = (Z × M) / (a³ × N₀)"
      },
      {
        "name": "Radius relation",
        "formula": "SC: r = a/2 · FCC: r = a/(2√2) · BCC: r = √3a/4"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "An example of amorphous solid is",
          "o": [
            "Diamond",
            "Graphite",
            "Salt",
            "Rubber"
          ],
          "a": "D",
          "e": "Rubber is an amorphous solid (irregular arrangement of particles)."
        },
        {
          "q": "Which one of the following is an example of an amorphous solid?",
          "o": [
            "NaCl",
            "ZnS",
            "Glass",
            "SiC"
          ],
          "a": "C",
          "e": "Glass is an amorphous (pseudo-solid/supercooled liquid) solid."
        },
        {
          "q": "In hcp unit cell, number of atoms is",
          "o": [
            "4",
            "6",
            "12",
            "7"
          ],
          "a": "B",
          "e": "HCP unit cell contains 6 atoms (12 corners × 1/6 + 2 face × 1/2 + 3 body = 6)."
        },
        {
          "q": "Which of the following is a crystalline solid?",
          "o": [
            "Diamond",
            "Glass",
            "Rubber",
            "All of these"
          ],
          "a": "A",
          "e": "Diamond has a regular repeating covalent network (crystalline)."
        },
        {
          "q": "Which of the following is an amorphous solid?",
          "o": [
            "Graphite",
            "Glass",
            "Diamond",
            "All of these"
          ],
          "a": "B",
          "e": "Glass has short-range order only — amorphous solid."
        },
        {
          "q": "The co-ordination number of a metal crystallizing in hexagonal close packed (hcp) structure is—",
          "o": [
            "12",
            "8",
            "4",
            "6"
          ],
          "a": "A",
          "e": "HCP has 12 nearest neighbours (6 in plane + 3 above + 3 below)."
        },
        {
          "q": "In which of the following pairs of structures are tetrahedral as well as octahedral voids respectively?",
          "o": [
            "bcc and fcc",
            "hcp and simple cubic",
            "hcp and ccp",
            "bcc and hcp"
          ],
          "a": "C",
          "e": "HCP/CCP have tetrahedral and octahedral voids in 2:1 ratio respectively."
        },
        {
          "q": "Which of the following is an amorphous solid ?",
          "o": [
            "Graphite",
            "Quartz Glass (SiO2)",
            "Chrome Alum",
            "Silicon Carbide (SiC)"
          ],
          "a": "B",
          "e": "Quartz glass is an amorphous form of silica."
        },
        {
          "q": "The number of Bravais lattices in a cubic crystal is",
          "o": [
            "3",
            "1",
            "4",
            "14"
          ],
          "a": "A",
          "e": "Cubic crystal system has 3 Bravais lattices: Simple, BCC, FCC."
        },
        {
          "q": "The total number of crystal systems is",
          "o": [
            "7",
            "8",
            "6",
            "4"
          ],
          "a": "A",
          "e": "There are 7 crystal systems: cubic, tetragonal, orthorhombic, hexagonal, rhombohedral, monoclinic, triclinic."
        },
        {
          "q": "Which of the following is a covalent solid ?",
          "o": [
            "Iron",
            "Diamond",
            "Sodium chloride",
            "Copper"
          ],
          "a": "B",
          "e": "Diamond is a covalent solid (network of carbon atoms)."
        },
        {
          "q": "Which of the following types of crystal is diamond?",
          "o": [
            "Ionic crystal",
            "Covalent crystal",
            "Molecular crystal",
            "Metallic crystal"
          ],
          "a": "B",
          "e": "Diamond is a giant covalent (network) crystal."
        },
        {
          "q": "The structure of NaCl crystal is",
          "o": [
            "Hexagonal close packing",
            "Face centred cubic",
            "Square planar",
            "Body centred cubic"
          ],
          "a": "B",
          "e": "NaCl has rock-salt (FCC) structure where Cl− forms ccp/fcc lattice."
        },
        {
          "q": "Which of the following is an amorphous solid?",
          "o": [
            "Diamond",
            "Graphite",
            "Common salt",
            "Glass"
          ],
          "a": "D",
          "e": "Glass is amorphous."
        },
        {
          "q": "The number of atoms present in body-centred cubic unit cell is",
          "o": [
            "2",
            "3",
            "4",
            "12"
          ],
          "a": "A",
          "e": "BCC: 8 corners × 1/8 + 1 body centre = 2 atoms."
        },
        {
          "q": "Which of the following is not a crystalline solid?",
          "o": [
            "KCl",
            "CsCl",
            "Glass",
            "Rhombic sulphur"
          ],
          "a": "C",
          "e": "Glass is amorphous, not crystalline."
        },
        {
          "q": "How many kinds of Bravais lattice are possible in a crystal?",
          "o": [
            "23",
            "7",
            "30",
            "14"
          ],
          "a": "D",
          "e": "There are 14 Bravais lattices across 7 crystal systems."
        },
        {
          "q": "The number of atoms present in a face centred cubic unit cell is",
          "o": [
            "2",
            "3",
            "4",
            "12"
          ],
          "a": "C",
          "e": "FCC: 8×1/8 + 6×1/2 = 4 atoms."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "Percentage of free space in bcc, unit cell is—",
          "o": [
            "32%",
            "34%",
            "28%",
            "30%"
          ],
          "a": "A",
          "e": "BCC packing fraction = 68%, so free space = 100 − 68 = 32%."
        },
        {
          "q": "What is the coordination number of sodium in sodium oxide (Na2O)?",
          "o": [
            "6",
            "4",
            "8",
            "2"
          ],
          "a": "B",
          "e": "In Na2O (anti-fluorite structure), Na+ occupies tetrahedral sites with coordination number 4."
        },
        {
          "q": "Statements I: In CsCl crystal, the co-ordination number of Cs+ is 8. Statements II: Cl− ions in CsCl crystal occupy bcc type close packing. Of these statements:",
          "o": [
            "Both the statements are true and Statement II is the correct explanation of Statement I.",
            "Both the statements are true, but Statement II is not the correct explanation of Statement I.",
            "Statement I is true, but Statement II is false.",
            "Statement I is false, but Statement II is true."
          ],
          "a": "C",
          "e": "CsCl has 8:8 coordination (I true), but Cl− forms simple cubic lattice, not bcc close packing (II false)."
        },
        {
          "q": "An octahedral void is surrounded by which of the following numbers of spheres ?",
          "o": [
            "4",
            "6",
            "8",
            "12"
          ],
          "a": "B",
          "e": "An octahedral void is surrounded by 6 spheres."
        },
        {
          "q": "The coordination number of a metal crystallizing in a hexagonal close packed structure is",
          "o": [
            "5",
            "4",
            "8",
            "12"
          ],
          "a": "D",
          "e": "HCP coordination number = 12."
        },
        {
          "q": "The packing fraction for body-centred cubic cell is",
          "o": [
            "0.42",
            "0.53",
            "0.68",
            "0.82"
          ],
          "a": "C",
          "e": "BCC packing efficiency/packing fraction = 0.68 (68%)."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "When an electron occupies the empty space of negatively charged ions, then the defect in crystal is",
          "o": [
            "Schottky defect",
            "Frenkel defect",
            "F-centre",
            "None of these"
          ],
          "a": "C",
          "e": "An F-centre is an anion vacancy occupied by an electron."
        },
        {
          "q": "Which of the following oxides shows ferro-magnetism?",
          "o": [
            "CrO2",
            "MnO2",
            "Fe3O4",
            "V2O5"
          ],
          "a": "A",
          "e": "CrO2 is a well-known ferromagnetic oxide (also Fe3O4, but as per answer key here: CrO2)."
        },
        {
          "q": "Which of the following types of defects causes a decrease in density of a crystal?",
          "o": [
            "Frenkel",
            "Schottky",
            "Interstitial",
            "F-centre"
          ],
          "a": "B",
          "e": "Schottky defect involves missing ions from lattice sites → density decreases."
        },
        {
          "q": "Which of the following is a ferromagnetic substance?",
          "o": [
            "NaCl",
            "Fe3O4",
            "O2",
            "N2"
          ],
          "a": "B",
          "e": "Fe3O4 (magnetite) is ferromagnetic."
        },
        {
          "q": "Which of the following oxides is paramagnetic ?",
          "o": [
            "CO2",
            "ClO2",
            "SO2",
            "SiO"
          ],
          "a": "B",
          "e": "ClO2 has an unpaired electron → paramagnetic."
        },
        {
          "q": "Which of the following is ferromagnetic substance?",
          "o": [
            "Fe",
            "Cu",
            "NaCl",
            "MnO"
          ],
          "a": "A",
          "e": "Iron (Fe) is ferromagnetic."
        },
        {
          "q": "Which of the following has Frenkel defect?",
          "o": [
            "Sodium chloride",
            "Graphite",
            "Silver chloride",
            "Diamond"
          ],
          "a": "C",
          "e": "AgCl shows Frenkel defect due to small Ag+ ion and large polarizable Cl− ion."
        }
      ]
    }
  },
  "ch2": {
    "title": "Ch 2 – Solutions",
    "formulas": [
      {
        "name": "Molarity",
        "formula": "M = n_solute / V(L)"
      },
      {
        "name": "Molality",
        "formula": "m = n_solute / mass_solvent(kg)"
      },
      {
        "name": "Raoult's Law",
        "formula": "P_solution = P° × X_solvent"
      },
      {
        "name": "Elevation in BP",
        "formula": "ΔTb = Kb × m"
      },
      {
        "name": "Depression in FP",
        "formula": "ΔTf = Kf × m"
      },
      {
        "name": "Osmotic pressure",
        "formula": "π = C R T"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Solutions — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Solutions — Section A Q1."
        },
        {
          "q": "[Placeholder] Solutions — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Solutions — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Solutions — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Solutions — Section B Q1."
        },
        {
          "q": "[Placeholder] Solutions — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Solutions — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Solutions — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Solutions — Section C Q1."
        },
        {
          "q": "[Placeholder] Solutions — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Solutions — Section C Q2."
        }
      ]
    }
  },
  "ch3": {
    "title": "Ch 3 – Electrochemistry",
    "formulas": [
      {
        "name": "Cell potential",
        "formula": "E°cell = E°cathode − E°anode"
      },
      {
        "name": "Nernst equation (298K)",
        "formula": "E = E° − (0.0591/n) log Q"
      },
      {
        "name": "Gibbs energy",
        "formula": "ΔG° = −nFE°"
      },
      {
        "name": "Molar conductivity",
        "formula": "Λm = κ × 1000 / M"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Electrochemistry — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Electrochemistry — Section A Q1."
        },
        {
          "q": "[Placeholder] Electrochemistry — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Electrochemistry — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Electrochemistry — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Electrochemistry — Section B Q1."
        },
        {
          "q": "[Placeholder] Electrochemistry — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Electrochemistry — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Electrochemistry — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Electrochemistry — Section C Q1."
        },
        {
          "q": "[Placeholder] Electrochemistry — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Electrochemistry — Section C Q2."
        }
      ]
    }
  },
  "ch4": {
    "title": "Ch 4 – Chemical Kinetics",
    "formulas": [
      {
        "name": "Rate law",
        "formula": "Rate = k[A]^m[B]^n"
      },
      {
        "name": "First order rate constant",
        "formula": "k = (2.303/t) log([A]₀/[A])"
      },
      {
        "name": "Half-life (1st order)",
        "formula": "t½ = 0.693 / k"
      },
      {
        "name": "Arrhenius equation",
        "formula": "k = A e^(−Ea/RT)"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Chemical Kinetics — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Chemical Kinetics — Section A Q1."
        },
        {
          "q": "[Placeholder] Chemical Kinetics — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Chemical Kinetics — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Chemical Kinetics — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Chemical Kinetics — Section B Q1."
        },
        {
          "q": "[Placeholder] Chemical Kinetics — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Chemical Kinetics — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Chemical Kinetics — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Chemical Kinetics — Section C Q1."
        },
        {
          "q": "[Placeholder] Chemical Kinetics — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Chemical Kinetics — Section C Q2."
        }
      ]
    }
  },
  "ch5": {
    "title": "Ch 5 – Surface Chemistry",
    "formulas": [
      {
        "name": "Freundlich isotherm",
        "formula": "x/m = k · P^(1/n)"
      },
      {
        "name": "Langmuir isotherm",
        "formula": "x/m = aP / (1 + bP)"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Surface Chemistry — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Surface Chemistry — Section A Q1."
        },
        {
          "q": "[Placeholder] Surface Chemistry — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Surface Chemistry — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Surface Chemistry — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Surface Chemistry — Section B Q1."
        },
        {
          "q": "[Placeholder] Surface Chemistry — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Surface Chemistry — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Surface Chemistry — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Surface Chemistry — Section C Q1."
        },
        {
          "q": "[Placeholder] Surface Chemistry — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Surface Chemistry — Section C Q2."
        }
      ]
    }
  },
  "ch6": {
    "title": "Ch 6 – General Principles and Processes of Isolation of Elements",
    "formulas": [
      {
        "name": "Ellingham criterion",
        "formula": "ΔG = ΔH − TΔS (negative = spontaneous)"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] General Principles and Processes of Isolation of Elements — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for General Principles and Processes of Isolation of Elements — Section A Q1."
        },
        {
          "q": "[Placeholder] General Principles and Processes of Isolation of Elements — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for General Principles and Processes of Isolation of Elements — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] General Principles and Processes of Isolation of Elements — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for General Principles and Processes of Isolation of Elements — Section B Q1."
        },
        {
          "q": "[Placeholder] General Principles and Processes of Isolation of Elements — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for General Principles and Processes of Isolation of Elements — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] General Principles and Processes of Isolation of Elements — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for General Principles and Processes of Isolation of Elements — Section C Q1."
        },
        {
          "q": "[Placeholder] General Principles and Processes of Isolation of Elements — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for General Principles and Processes of Isolation of Elements — Section C Q2."
        }
      ]
    }
  },
  "ch7": {
    "title": "Ch 7 – The p-Block Elements",
    "formulas": [
      {
        "name": "Acid strength order (halides)",
        "formula": "HI > HBr > HCl > HF"
      },
      {
        "name": "Inert pair effect",
        "formula": "Heavier p-block elements: lower OS more stable (e.g., Pb²⁺ > Pb⁴⁺)"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] The p-Block Elements — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for The p-Block Elements — Section A Q1."
        },
        {
          "q": "[Placeholder] The p-Block Elements — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for The p-Block Elements — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] The p-Block Elements — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for The p-Block Elements — Section B Q1."
        },
        {
          "q": "[Placeholder] The p-Block Elements — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for The p-Block Elements — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] The p-Block Elements — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for The p-Block Elements — Section C Q1."
        },
        {
          "q": "[Placeholder] The p-Block Elements — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for The p-Block Elements — Section C Q2."
        }
      ]
    }
  },
  "ch8": {
    "title": "Ch 8 – The d- and f-Block Elements",
    "formulas": [
      {
        "name": "Spin-only magnetic moment",
        "formula": "μ = √(n(n+2)) BM"
      },
      {
        "name": "Effective atomic number",
        "formula": "EAN = Z − oxidation state + 2 × CN"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] The d- and f-Block Elements — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for The d- and f-Block Elements — Section A Q1."
        },
        {
          "q": "[Placeholder] The d- and f-Block Elements — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for The d- and f-Block Elements — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] The d- and f-Block Elements — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for The d- and f-Block Elements — Section B Q1."
        },
        {
          "q": "[Placeholder] The d- and f-Block Elements — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for The d- and f-Block Elements — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] The d- and f-Block Elements — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for The d- and f-Block Elements — Section C Q1."
        },
        {
          "q": "[Placeholder] The d- and f-Block Elements — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for The d- and f-Block Elements — Section C Q2."
        }
      ]
    }
  },
  "ch9": {
    "title": "Ch 9 – Coordination Compounds",
    "formulas": [
      {
        "name": "EAN rule",
        "formula": "EAN = Z − ox. state + 2 × CN"
      },
      {
        "name": "CFSE (octahedral, t2g/eg)",
        "formula": "CFSE = (−0.4x + 0.6y)Δo"
      },
      {
        "name": "IUPAC naming",
        "formula": "[Ligands alphabetical] + metal(ox. state)"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Coordination Compounds — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Coordination Compounds — Section A Q1."
        },
        {
          "q": "[Placeholder] Coordination Compounds — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Coordination Compounds — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Coordination Compounds — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Coordination Compounds — Section B Q1."
        },
        {
          "q": "[Placeholder] Coordination Compounds — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Coordination Compounds — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Coordination Compounds — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Coordination Compounds — Section C Q1."
        },
        {
          "q": "[Placeholder] Coordination Compounds — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Coordination Compounds — Section C Q2."
        }
      ]
    }
  },
  "ch10": {
    "title": "Ch 10 – Haloalkanes and Haloarenes",
    "formulas": [
      {
        "name": "SN1 rate",
        "formula": "Rate ∝ [R–X]"
      },
      {
        "name": "SN2 rate",
        "formula": "Rate ∝ [R–X][Nu⁻]"
      },
      {
        "name": "Reactivity (SN1 / SN2)",
        "formula": "SN1: 3° > 2° > 1° · SN2: 1° > 2° > 3°"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Haloalkanes and Haloarenes — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Haloalkanes and Haloarenes — Section A Q1."
        },
        {
          "q": "[Placeholder] Haloalkanes and Haloarenes — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Haloalkanes and Haloarenes — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Haloalkanes and Haloarenes — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Haloalkanes and Haloarenes — Section B Q1."
        },
        {
          "q": "[Placeholder] Haloalkanes and Haloarenes — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Haloalkanes and Haloarenes — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Haloalkanes and Haloarenes — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Haloalkanes and Haloarenes — Section C Q1."
        },
        {
          "q": "[Placeholder] Haloalkanes and Haloarenes — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Haloalkanes and Haloarenes — Section C Q2."
        }
      ]
    }
  },
  "ch11": {
    "title": "Ch 11 – Alcohols, Phenols and Ethers",
    "formulas": [
      {
        "name": "Acidity order",
        "formula": "Phenol > Water > Alcohol > Alkane"
      },
      {
        "name": "Williamson synthesis",
        "formula": "R–ONa + R'–X → R–O–R' + NaX"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Alcohols, Phenols and Ethers — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Alcohols, Phenols and Ethers — Section A Q1."
        },
        {
          "q": "[Placeholder] Alcohols, Phenols and Ethers — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Alcohols, Phenols and Ethers — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Alcohols, Phenols and Ethers — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Alcohols, Phenols and Ethers — Section B Q1."
        },
        {
          "q": "[Placeholder] Alcohols, Phenols and Ethers — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Alcohols, Phenols and Ethers — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Alcohols, Phenols and Ethers — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Alcohols, Phenols and Ethers — Section C Q1."
        },
        {
          "q": "[Placeholder] Alcohols, Phenols and Ethers — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Alcohols, Phenols and Ethers — Section C Q2."
        }
      ]
    }
  },
  "ch12": {
    "title": "Ch 12 – Aldehydes, Ketones and Carboxylic Acids",
    "formulas": [
      {
        "name": "Tollens' test",
        "formula": "R–CHO + 2[Ag(NH₃)₂]⁺ → R–COO⁻ + 2Ag↓"
      },
      {
        "name": "Fehling's test",
        "formula": "R–CHO + 2Cu²⁺ + 5OH⁻ → R–COO⁻ + Cu₂O↓ + 3H₂O"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Aldehydes, Ketones and Carboxylic Acids — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Aldehydes, Ketones and Carboxylic Acids — Section A Q1."
        },
        {
          "q": "[Placeholder] Aldehydes, Ketones and Carboxylic Acids — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Aldehydes, Ketones and Carboxylic Acids — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Aldehydes, Ketones and Carboxylic Acids — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Aldehydes, Ketones and Carboxylic Acids — Section B Q1."
        },
        {
          "q": "[Placeholder] Aldehydes, Ketones and Carboxylic Acids — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Aldehydes, Ketones and Carboxylic Acids — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Aldehydes, Ketones and Carboxylic Acids — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Aldehydes, Ketones and Carboxylic Acids — Section C Q1."
        },
        {
          "q": "[Placeholder] Aldehydes, Ketones and Carboxylic Acids — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Aldehydes, Ketones and Carboxylic Acids — Section C Q2."
        }
      ]
    }
  },
  "ch13": {
    "title": "Ch 13 – Amines",
    "formulas": [
      {
        "name": "Basicity (methylamines in water)",
        "formula": "2° > 1° > 3° > NH₃"
      },
      {
        "name": "Hinsberg test",
        "formula": "1° → soluble · 2° → insoluble · 3° → no reaction"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Amines — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Amines — Section A Q1."
        },
        {
          "q": "[Placeholder] Amines — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Amines — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Amines — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Amines — Section B Q1."
        },
        {
          "q": "[Placeholder] Amines — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Amines — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Amines — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Amines — Section C Q1."
        },
        {
          "q": "[Placeholder] Amines — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Amines — Section C Q2."
        }
      ]
    }
  },
  "ch14": {
    "title": "Ch 14 – Biomolecules",
    "formulas": [
      {
        "name": "Glucose",
        "formula": "C₆H₁₂O₆"
      },
      {
        "name": "Sucrose",
        "formula": "C₁₂H₂₂O₁₁ (non-reducing)"
      },
      {
        "name": "Peptide bond",
        "formula": "–CO–NH– (between amino acids)"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Biomolecules — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Biomolecules — Section A Q1."
        },
        {
          "q": "[Placeholder] Biomolecules — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Biomolecules — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Biomolecules — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Biomolecules — Section B Q1."
        },
        {
          "q": "[Placeholder] Biomolecules — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Biomolecules — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Biomolecules — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Biomolecules — Section C Q1."
        },
        {
          "q": "[Placeholder] Biomolecules — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Biomolecules — Section C Q2."
        }
      ]
    }
  },
  "ch15": {
    "title": "Ch 15 – Polymers",
    "formulas": [
      {
        "name": "Addition vs Condensation",
        "formula": "Addition: no by-product · Condensation: small molecule (H₂O etc.) released"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Polymers — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Polymers — Section A Q1."
        },
        {
          "q": "[Placeholder] Polymers — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Polymers — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Polymers — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Polymers — Section B Q1."
        },
        {
          "q": "[Placeholder] Polymers — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Polymers — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Polymers — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Polymers — Section C Q1."
        },
        {
          "q": "[Placeholder] Polymers — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Polymers — Section C Q2."
        }
      ]
    }
  },
  "ch16": {
    "title": "Ch 16 – Chemistry in Everyday Life",
    "formulas": [
      {
        "name": "Drug classes",
        "formula": "Antiseptic · Antibiotic · Analgesic · Antacid · Antihistamine"
      }
    ],
    "sectionA": {
      "questions": [
        {
          "q": "[Placeholder] Chemistry in Everyday Life — Section A Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "D",
          "e": "Placeholder explanation for Chemistry in Everyday Life — Section A Q1."
        },
        {
          "q": "[Placeholder] Chemistry in Everyday Life — Section A Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Chemistry in Everyday Life — Section A Q2."
        }
      ]
    },
    "sectionB": {
      "questions": [
        {
          "q": "[Placeholder] Chemistry in Everyday Life — Section B Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "A",
          "e": "Placeholder explanation for Chemistry in Everyday Life — Section B Q1."
        },
        {
          "q": "[Placeholder] Chemistry in Everyday Life — Section B Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Chemistry in Everyday Life — Section B Q2."
        }
      ]
    },
    "sectionC": {
      "questions": [
        {
          "q": "[Placeholder] Chemistry in Everyday Life — Section C Q1: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "B",
          "e": "Placeholder explanation for Chemistry in Everyday Life — Section C Q1."
        },
        {
          "q": "[Placeholder] Chemistry in Everyday Life — Section C Q2: Real question yahan aayega (photo se replace karna)",
          "o": [
            "Option A (placeholder)",
            "Option B (placeholder)",
            "Option C (placeholder)",
            "Option D (placeholder)"
          ],
          "a": "C",
          "e": "Placeholder explanation for Chemistry in Everyday Life — Section C Q2."
        }
      ]
    }
  }
};
