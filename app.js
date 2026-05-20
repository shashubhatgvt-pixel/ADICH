const elements = [
  { z: 1, symbol: "H", name: "Hydrogen", mass: "1.008", group: 1, period: 1, block: "s", category: "Nonmetal", state: "Gas", config: "1s1", shells: [1], valency: "1", oxidation: "+1, -1", isotopes: "1H protium, 2H deuterium, 3H tritium", bonds: "Covalent with O in H2O, covalent with Cl in HCl, ionic hydride with Na in NaH.", compounds: "H2O, HCl, NH3, CH4", uses: "Water, fuels, ammonia, acids, stars.", note: "Lightest element and the most abundant element in the universe." },
  { z: 2, symbol: "He", name: "Helium", mass: "4.0026", group: 18, period: 1, block: "s", category: "Noble gas", state: "Gas", config: "1s2", shells: [2], valency: "0", oxidation: "0", isotopes: "3He, 4He", bonds: "Almost no normal bonding because its first shell is full.", compounds: "No common school-level compounds", uses: "Balloons, cryogenics, leak detection.", note: "Has a complete first shell, so it is very unreactive." },
  { z: 3, symbol: "Li", name: "Lithium", mass: "6.94", group: 1, period: 2, block: "s", category: "Alkali metal", state: "Solid", config: "[He] 2s1", shells: [2, 1], valency: "1", oxidation: "+1", isotopes: "6Li, 7Li", bonds: "Ionic with F, Cl, O; loses one electron to form Li+.", compounds: "LiCl, Li2O, LiF", uses: "Batteries, alloys, medicines.", note: "A soft metal that reacts with water." },
  { z: 4, symbol: "Be", name: "Beryllium", mass: "9.0122", group: 2, period: 2, block: "s", category: "Alkaline earth metal", state: "Solid", config: "[He] 2s2", shells: [2, 2], valency: "2", oxidation: "+2", isotopes: "9Be", bonds: "Often covalent because Be2+ is very small; forms BeCl2.", compounds: "BeCl2, BeO", uses: "Aerospace alloys, X-ray windows.", note: "Light, hard, and toxic if dust is inhaled." },
  { z: 5, symbol: "B", name: "Boron", mass: "10.81", group: 13, period: 2, block: "p", category: "Metalloid", state: "Solid", config: "[He] 2s2 2p1", shells: [2, 3], valency: "3", oxidation: "+3", isotopes: "10B, 11B", bonds: "Mostly covalent; forms electron-deficient compounds.", compounds: "BF3, B2O3, borax", uses: "Borax, glass, detergents, semiconductors.", note: "A metalloid with covalent chemistry." },
  { z: 6, symbol: "C", name: "Carbon", mass: "12.011", group: 14, period: 2, block: "p", category: "Nonmetal", state: "Solid", config: "[He] 2s2 2p2", shells: [2, 4], valency: "4", oxidation: "-4 to +4", isotopes: "12C, 13C, 14C", bonds: "Covalent single, double, and triple bonds; bonds with H, O, N, Cl and itself.", compounds: "CH4, CO2, C2H6, graphite, diamond", uses: "Organic compounds, graphite, diamond, fuels.", note: "The backbone element of organic chemistry." },
  { z: 7, symbol: "N", name: "Nitrogen", mass: "14.007", group: 15, period: 2, block: "p", category: "Nonmetal", state: "Gas", config: "[He] 2s2 2p3", shells: [2, 5], valency: "3, 5", oxidation: "-3 to +5", isotopes: "14N, 15N", bonds: "Covalent triple bond in N2; covalent with H in NH3; coordinate bond in NH4+ formation.", compounds: "N2, NH3, HNO3, NO2", uses: "Fertilizers, ammonia, liquid nitrogen.", note: "About 78 percent of Earth's atmosphere is nitrogen gas." },
  { z: 8, symbol: "O", name: "Oxygen", mass: "15.999", group: 16, period: 2, block: "p", category: "Nonmetal", state: "Gas", config: "[He] 2s2 2p4", shells: [2, 6], valency: "2", oxidation: "-2, -1, +2", isotopes: "16O, 17O, 18O", bonds: "Covalent with H in water; ionic with metals in oxides; double bond in O2.", compounds: "O2, H2O, CO2, MgO", uses: "Respiration, combustion, oxides, water.", note: "Essential for aerobic life and many oxidation reactions." },
  { z: 9, symbol: "F", name: "Fluorine", mass: "18.998", group: 17, period: 2, block: "p", category: "Halogen", state: "Gas", config: "[He] 2s2 2p5", shells: [2, 7], valency: "1", oxidation: "-1", isotopes: "19F", bonds: "Forms strong ionic bonds with metals and polar covalent bonds with non-metals.", compounds: "NaF, HF, CaF2", uses: "Fluorides, Teflon, toothpaste compounds.", note: "The most electronegative element." },
  { z: 10, symbol: "Ne", name: "Neon", mass: "20.180", group: 18, period: 2, block: "p", category: "Noble gas", state: "Gas", config: "[He] 2s2 2p6", shells: [2, 8], valency: "0", oxidation: "0", isotopes: "20Ne, 21Ne, 22Ne", bonds: "Does not normally bond because its octet is complete.", compounds: "No common school-level compounds", uses: "Neon signs, lasers.", note: "A noble gas with a full outer shell." },
  { z: 11, symbol: "Na", name: "Sodium", mass: "22.990", group: 1, period: 3, block: "s", category: "Alkali metal", state: "Solid", config: "[Ne] 3s1", shells: [2, 8, 1], valency: "1", oxidation: "+1", isotopes: "23Na", bonds: "Ionic with Cl, O, S; loses one electron to become Na+.", compounds: "NaCl, Na2O, NaOH, Na2CO3", uses: "Table salt, sodium lamps, chemical reagents.", note: "Very reactive with water." },
  { z: 12, symbol: "Mg", name: "Magnesium", mass: "24.305", group: 2, period: 3, block: "s", category: "Alkaline earth metal", state: "Solid", config: "[Ne] 3s2", shells: [2, 8, 2], valency: "2", oxidation: "+2", isotopes: "24Mg, 25Mg, 26Mg", bonds: "Ionic with O and Cl; loses two electrons to become Mg2+.", compounds: "MgO, MgCl2, Mg(OH)2", uses: "Alloys, fireworks, chlorophyll.", note: "Burns with a bright white flame." },
  { z: 13, symbol: "Al", name: "Aluminium", mass: "26.982", group: 13, period: 3, block: "p", category: "Post-transition metal", state: "Solid", config: "[Ne] 3s2 3p1", shells: [2, 8, 3], valency: "3", oxidation: "+3", isotopes: "27Al", bonds: "Usually forms Al3+ in ionic compounds; metallic bonding in aluminium metal.", compounds: "Al2O3, AlCl3, Al(OH)3", uses: "Foil, aircraft, cans, alloys.", note: "Forms a protective oxide layer." },
  { z: 14, symbol: "Si", name: "Silicon", mass: "28.085", group: 14, period: 3, block: "p", category: "Metalloid", state: "Solid", config: "[Ne] 3s2 3p2", shells: [2, 8, 4], valency: "4", oxidation: "-4, +4", isotopes: "28Si, 29Si, 30Si", bonds: "Mostly covalent; forms giant covalent structures.", compounds: "SiO2, SiCl4, silicates", uses: "Semiconductors, glass, silicones.", note: "Important in electronics and minerals." },
  { z: 15, symbol: "P", name: "Phosphorus", mass: "30.974", group: 15, period: 3, block: "p", category: "Nonmetal", state: "Solid", config: "[Ne] 3s2 3p3", shells: [2, 8, 5], valency: "3, 5", oxidation: "-3, +3, +5", isotopes: "31P", bonds: "Covalent with O, Cl, and H; forms phosphate ions.", compounds: "PH3, PCl3, PCl5, PO4^3-", uses: "Fertilizers, matches, DNA and ATP.", note: "Occurs in several allotropes." },
  { z: 16, symbol: "S", name: "Sulfur", mass: "32.06", group: 16, period: 3, block: "p", category: "Nonmetal", state: "Solid", config: "[Ne] 3s2 3p4", shells: [2, 8, 6], valency: "2, 4, 6", oxidation: "-2, +4, +6", isotopes: "32S, 33S, 34S, 36S", bonds: "Covalent with O and H; ionic sulfides with metals.", compounds: "H2S, SO2, SO3, H2SO4", uses: "Sulfuric acid, rubber, fertilizers.", note: "Often forms yellow crystals." },
  { z: 17, symbol: "Cl", name: "Chlorine", mass: "35.45", group: 17, period: 3, block: "p", category: "Halogen", state: "Gas", config: "[Ne] 3s2 3p5", shells: [2, 8, 7], valency: "1", oxidation: "-1, +1, +3, +5, +7", isotopes: "35Cl, 37Cl", bonds: "Ionic with metals like Na; covalent with H and non-metals.", compounds: "NaCl, HCl, CaCl2, Cl2", uses: "Water purification, PVC, salts.", note: "A reactive halogen gas." },
  { z: 18, symbol: "Ar", name: "Argon", mass: "39.948", group: 18, period: 3, block: "p", category: "Noble gas", state: "Gas", config: "[Ne] 3s2 3p6", shells: [2, 8, 8], valency: "0", oxidation: "0", isotopes: "36Ar, 38Ar, 40Ar", bonds: "Does not normally form bonds under school-level conditions.", compounds: "No common school-level compounds", uses: "Bulbs, welding, inert atmosphere.", note: "A common noble gas in air." },
  { z: 19, symbol: "K", name: "Potassium", mass: "39.098", group: 1, period: 4, block: "s", category: "Alkali metal", state: "Solid", config: "[Ar] 4s1", shells: [2, 8, 8, 1], valency: "1", oxidation: "+1", isotopes: "39K, 40K, 41K", bonds: "Ionic with halogens and oxygen; forms K+.", compounds: "KCl, K2O, KOH, KNO3", uses: "Fertilizers, cells, salts.", note: "More reactive than sodium." },
  { z: 20, symbol: "Ca", name: "Calcium", mass: "40.078", group: 2, period: 4, block: "s", category: "Alkaline earth metal", state: "Solid", config: "[Ar] 4s2", shells: [2, 8, 8, 2], valency: "2", oxidation: "+2", isotopes: "40Ca, 42Ca, 43Ca, 44Ca, 46Ca, 48Ca", bonds: "Ionic with O, Cl, carbonate and sulfate ions; forms Ca2+.", compounds: "CaCO3, CaO, CaCl2, Ca(OH)2", uses: "Bones, limestone, cement, lime.", note: "Important in living organisms and rocks." },
  { z: 21, symbol: "Sc", name: "Scandium", mass: "44.956", group: 3, period: 4, block: "d", category: "Transition metal", state: "Solid", config: "[Ar] 3d1 4s2", shells: [2, 8, 9, 2], valency: "3", oxidation: "+3", isotopes: "45Sc", bonds: "Metallic bonding in the element; ionic Sc3+ compounds.", compounds: "Sc2O3, ScCl3", uses: "Light alloys, lamps.", note: "One of the first d-block elements." },
  { z: 22, symbol: "Ti", name: "Titanium", mass: "47.867", group: 4, period: 4, block: "d", category: "Transition metal", state: "Solid", config: "[Ar] 3d2 4s2", shells: [2, 8, 10, 2], valency: "2, 3, 4", oxidation: "+2, +3, +4", isotopes: "46Ti, 47Ti, 48Ti, 49Ti, 50Ti", bonds: "Metallic bonding in titanium; ionic/covalent character in oxides and chlorides.", compounds: "TiO2, TiCl4", uses: "Aircraft, implants, white pigment.", note: "Strong, light, and corrosion resistant." },
  { z: 23, symbol: "V", name: "Vanadium", mass: "50.942", group: 5, period: 4, block: "d", category: "Transition metal", state: "Solid", config: "[Ar] 3d3 4s2", shells: [2, 8, 11, 2], valency: "2, 3, 4, 5", oxidation: "+2, +3, +4, +5", isotopes: "50V, 51V", bonds: "Metallic in the element; variable oxidation compounds.", compounds: "V2O5, VO2", uses: "Steel alloys, catalysts.", note: "Shows several oxidation states." },
  { z: 24, symbol: "Cr", name: "Chromium", mass: "51.996", group: 6, period: 4, block: "d", category: "Transition metal", state: "Solid", config: "[Ar] 3d5 4s1", shells: [2, 8, 13, 1], valency: "2, 3, 6", oxidation: "+2, +3, +6", isotopes: "50Cr, 52Cr, 53Cr, 54Cr", bonds: "Metallic in chromium; ionic/covalent character in chromates.", compounds: "Cr2O3, K2Cr2O7", uses: "Stainless steel, chrome plating, pigments.", note: "Has an exceptional electron configuration for extra stability." },
  { z: 25, symbol: "Mn", name: "Manganese", mass: "54.938", group: 7, period: 4, block: "d", category: "Transition metal", state: "Solid", config: "[Ar] 3d5 4s2", shells: [2, 8, 13, 2], valency: "2, 4, 7", oxidation: "+2, +4, +7", isotopes: "55Mn", bonds: "Metallic in the element; many ionic compounds with variable oxidation states.", compounds: "MnO2, KMnO4, MnCl2", uses: "Steel, batteries, oxidizing agents.", note: "Permanganate contains manganese in a high oxidation state." },
  { z: 26, symbol: "Fe", name: "Iron", mass: "55.845", group: 8, period: 4, block: "d", category: "Transition metal", state: "Solid", config: "[Ar] 3d6 4s2", shells: [2, 8, 14, 2], valency: "2, 3", oxidation: "+2, +3", isotopes: "54Fe, 56Fe, 57Fe, 58Fe", bonds: "Metallic in iron; ionic Fe2+ and Fe3+ compounds; coordinates in hemoglobin.", compounds: "FeO, Fe2O3, FeCl2, FeCl3", uses: "Steel, construction, hemoglobin.", note: "One of the most important engineering metals." },
  { z: 27, symbol: "Co", name: "Cobalt", mass: "58.933", group: 9, period: 4, block: "d", category: "Transition metal", state: "Solid", config: "[Ar] 3d7 4s2", shells: [2, 8, 15, 2], valency: "2, 3", oxidation: "+2, +3", isotopes: "59Co", bonds: "Metallic bonding and coordinate compounds.", compounds: "CoCl2, CoO", uses: "Magnets, alloys, blue pigments.", note: "Cobalt compounds can produce deep blue colors." },
  { z: 28, symbol: "Ni", name: "Nickel", mass: "58.693", group: 10, period: 4, block: "d", category: "Transition metal", state: "Solid", config: "[Ar] 3d8 4s2", shells: [2, 8, 16, 2], valency: "2", oxidation: "+2, +3", isotopes: "58Ni, 60Ni, 61Ni, 62Ni, 64Ni", bonds: "Metallic bonding and coordination bonding in complexes.", compounds: "NiO, NiCl2", uses: "Stainless steel, coins, batteries.", note: "Often used to improve corrosion resistance." },
  { z: 29, symbol: "Cu", name: "Copper", mass: "63.546", group: 11, period: 4, block: "d", category: "Transition metal", state: "Solid", config: "[Ar] 3d10 4s1", shells: [2, 8, 18, 1], valency: "1, 2", oxidation: "+1, +2", isotopes: "63Cu, 65Cu", bonds: "Metallic in copper; ionic Cu+ and Cu2+ compounds; coordinate complexes.", compounds: "CuO, Cu2O, CuSO4", uses: "Wires, pipes, alloys, coins.", note: "Excellent electrical conductor with an exceptional configuration." },
  { z: 30, symbol: "Zn", name: "Zinc", mass: "65.38", group: 12, period: 4, block: "d", category: "Transition metal", state: "Solid", config: "[Ar] 3d10 4s2", shells: [2, 8, 18, 2], valency: "2", oxidation: "+2", isotopes: "64Zn, 66Zn, 67Zn, 68Zn, 70Zn", bonds: "Metallic in zinc; ionic Zn2+ compounds.", compounds: "ZnO, ZnCl2, ZnS", uses: "Galvanizing iron, brass, batteries.", note: "Usually forms Zn2+ ions." },
  { z: 31, symbol: "Ga", name: "Gallium", mass: "69.723", group: 13, period: 4, block: "p", category: "Post-transition metal", state: "Solid", config: "[Ar] 3d10 4s2 4p1", shells: [2, 8, 18, 3], valency: "3", oxidation: "+3", isotopes: "69Ga, 71Ga", bonds: "Metallic in gallium; covalent/ionic character in Ga compounds.", compounds: "GaAs, Ga2O3, GaCl3", uses: "Semiconductors, LEDs, low-melting alloys.", note: "Melts near room temperature." },
  { z: 32, symbol: "Ge", name: "Germanium", mass: "72.630", group: 14, period: 4, block: "p", category: "Metalloid", state: "Solid", config: "[Ar] 3d10 4s2 4p2", shells: [2, 8, 18, 4], valency: "4", oxidation: "+2, +4", isotopes: "70Ge, 72Ge, 73Ge, 74Ge, 76Ge", bonds: "Mostly covalent; semiconductor bonding similar to silicon.", compounds: "GeO2, GeCl4", uses: "Semiconductors, optics.", note: "A metalloid below silicon." },
  { z: 33, symbol: "As", name: "Arsenic", mass: "74.922", group: 15, period: 4, block: "p", category: "Metalloid", state: "Solid", config: "[Ar] 3d10 4s2 4p3", shells: [2, 8, 18, 5], valency: "3, 5", oxidation: "-3, +3, +5", isotopes: "75As", bonds: "Covalent with non-metals; forms arsenides with metals.", compounds: "As2O3, AsH3, GaAs", uses: "Semiconductors, alloys, historical pesticides.", note: "Many arsenic compounds are poisonous." },
  { z: 34, symbol: "Se", name: "Selenium", mass: "78.971", group: 16, period: 4, block: "p", category: "Nonmetal", state: "Solid", config: "[Ar] 3d10 4s2 4p4", shells: [2, 8, 18, 6], valency: "2, 4, 6", oxidation: "-2, +4, +6", isotopes: "74Se, 76Se, 77Se, 78Se, 80Se, 82Se", bonds: "Covalent with O and H; ionic selenides with metals.", compounds: "H2Se, SeO2, Na2Se", uses: "Glass, electronics, nutrition trace element.", note: "Chemically similar to sulfur." },
  { z: 35, symbol: "Br", name: "Bromine", mass: "79.904", group: 17, period: 4, block: "p", category: "Halogen", state: "Liquid", config: "[Ar] 3d10 4s2 4p5", shells: [2, 8, 18, 7], valency: "1", oxidation: "-1, +1, +3, +5", isotopes: "79Br, 81Br", bonds: "Ionic bromides with metals; covalent bonds with non-metals.", compounds: "NaBr, HBr, Br2", uses: "Flame retardants, photography compounds.", note: "The only liquid nonmetal at room temperature." },
  { z: 36, symbol: "Kr", name: "Krypton", mass: "83.798", group: 18, period: 4, block: "p", category: "Noble gas", state: "Gas", config: "[Ar] 3d10 4s2 4p6", shells: [2, 8, 18, 8], valency: "0", oxidation: "0, +2", isotopes: "78Kr, 80Kr, 82Kr, 83Kr, 84Kr, 86Kr", bonds: "Usually unreactive; rare compounds under special conditions.", compounds: "KrF2 under special conditions", uses: "Lighting, lasers.", note: "A noble gas with a full valence shell." },
  { z: 37, symbol: "Rb", name: "Rubidium", mass: "85.468", group: 1, period: 5, block: "s", category: "Alkali metal", state: "Solid", config: "[Kr] 5s1", shells: [2, 8, 18, 8, 1], valency: "1", oxidation: "+1", isotopes: "85Rb, 87Rb", bonds: "Ionic with halogens and oxygen; forms Rb+.", compounds: "RbCl, Rb2O", uses: "Research, atomic clocks.", note: "Very reactive alkali metal." },
  { z: 38, symbol: "Sr", name: "Strontium", mass: "87.62", group: 2, period: 5, block: "s", category: "Alkaline earth metal", state: "Solid", config: "[Kr] 5s2", shells: [2, 8, 18, 8, 2], valency: "2", oxidation: "+2", isotopes: "84Sr, 86Sr, 87Sr, 88Sr", bonds: "Ionic compounds with Sr2+.", compounds: "SrCl2, SrCO3, SrSO4", uses: "Red fireworks, ferrite magnets.", note: "Similar to calcium chemically." },
  { z: 39, symbol: "Y", name: "Yttrium", mass: "88.906", group: 3, period: 5, block: "d", category: "Transition metal", state: "Solid", config: "[Kr] 4d1 5s2", shells: [2, 8, 18, 9, 2], valency: "3", oxidation: "+3", isotopes: "89Y", bonds: "Metallic in the element; ionic Y3+ compounds.", compounds: "Y2O3, YCl3", uses: "LED phosphors, ceramics.", note: "Often grouped with rare-earth chemistry." },
  { z: 40, symbol: "Zr", name: "Zirconium", mass: "91.224", group: 4, period: 5, block: "d", category: "Transition metal", state: "Solid", config: "[Kr] 4d2 5s2", shells: [2, 8, 18, 10, 2], valency: "4", oxidation: "+4", isotopes: "90Zr, 91Zr, 92Zr, 94Zr, 96Zr", bonds: "Metallic in zirconium; strong oxide formation.", compounds: "ZrO2, ZrCl4", uses: "Nuclear reactors, ceramics.", note: "Highly corrosion resistant." },
  { z: 41, symbol: "Nb", name: "Niobium", mass: "92.906", group: 5, period: 5, block: "d", category: "Transition metal", state: "Solid", config: "[Kr] 4d4 5s1", shells: [2, 8, 18, 12, 1], valency: "3, 5", oxidation: "+3, +5", isotopes: "93Nb", bonds: "Metallic bonding; variable oxidation compounds.", compounds: "Nb2O5, NbCl5", uses: "Superalloys, superconductors.", note: "Has an exceptional configuration." },
  { z: 42, symbol: "Mo", name: "Molybdenum", mass: "95.95", group: 6, period: 5, block: "d", category: "Transition metal", state: "Solid", config: "[Kr] 4d5 5s1", shells: [2, 8, 18, 13, 1], valency: "2, 3, 4, 5, 6", oxidation: "+2 to +6", isotopes: "92Mo, 94Mo, 95Mo, 96Mo, 97Mo, 98Mo, 100Mo", bonds: "Metallic in the element; variable oxidation compounds.", compounds: "MoS2, MoO3", uses: "Steel alloys, lubricants.", note: "Another stable half-filled d exception." },
  { z: 43, symbol: "Tc", name: "Technetium", mass: "98", group: 7, period: 5, block: "d", category: "Transition metal", state: "Solid", config: "[Kr] 4d5 5s2", shells: [2, 8, 18, 13, 2], valency: "4, 7", oxidation: "+4, +7", isotopes: "Radioactive isotopes, especially 99Tc", bonds: "Metallic and variable oxidation compounds.", compounds: "TcO4-, TcO2", uses: "Medical imaging isotope 99mTc.", note: "First element with no stable isotope." },
  { z: 44, symbol: "Ru", name: "Ruthenium", mass: "101.07", group: 8, period: 5, block: "d", category: "Transition metal", state: "Solid", config: "[Kr] 4d7 5s1", shells: [2, 8, 18, 15, 1], valency: "3, 4, 8", oxidation: "+3, +4, +8", isotopes: "96Ru, 98Ru, 99Ru, 100Ru, 101Ru, 102Ru, 104Ru", bonds: "Metallic and coordinate bonding in complexes.", compounds: "RuO2, RuCl3", uses: "Electrical contacts, catalysts.", note: "A platinum-group metal." },
  { z: 45, symbol: "Rh", name: "Rhodium", mass: "102.91", group: 9, period: 5, block: "d", category: "Transition metal", state: "Solid", config: "[Kr] 4d8 5s1", shells: [2, 8, 18, 16, 1], valency: "3", oxidation: "+3", isotopes: "103Rh", bonds: "Metallic and coordinate bonding.", compounds: "RhCl3, Rh2O3", uses: "Catalytic converters, plating.", note: "Very corrosion resistant and reflective." },
  { z: 46, symbol: "Pd", name: "Palladium", mass: "106.42", group: 10, period: 5, block: "d", category: "Transition metal", state: "Solid", config: "[Kr] 4d10", shells: [2, 8, 18, 18], valency: "2, 4", oxidation: "+2, +4", isotopes: "102Pd, 104Pd, 105Pd, 106Pd, 108Pd, 110Pd", bonds: "Metallic and coordinate bonding; absorbs hydrogen.", compounds: "PdCl2, PdO", uses: "Catalysts, electronics, jewelry.", note: "Exception: filled 4d and empty 5s in ground state." },
  { z: 47, symbol: "Ag", name: "Silver", mass: "107.87", group: 11, period: 5, block: "d", category: "Transition metal", state: "Solid", config: "[Kr] 4d10 5s1", shells: [2, 8, 18, 18, 1], valency: "1", oxidation: "+1", isotopes: "107Ag, 109Ag", bonds: "Metallic in silver; ionic Ag+ compounds.", compounds: "AgCl, Ag2O, AgNO3", uses: "Jewelry, mirrors, electronics.", note: "Best electrical conductor among elements." },
  { z: 48, symbol: "Cd", name: "Cadmium", mass: "112.41", group: 12, period: 5, block: "d", category: "Transition metal", state: "Solid", config: "[Kr] 4d10 5s2", shells: [2, 8, 18, 18, 2], valency: "2", oxidation: "+2", isotopes: "106Cd, 108Cd, 110Cd, 111Cd, 112Cd, 113Cd, 114Cd, 116Cd", bonds: "Metallic in cadmium; ionic Cd2+ compounds.", compounds: "CdS, CdO, CdCl2", uses: "Batteries, pigments, coatings.", note: "Cadmium compounds are toxic." },
  { z: 49, symbol: "In", name: "Indium", mass: "114.82", group: 13, period: 5, block: "p", category: "Post-transition metal", state: "Solid", config: "[Kr] 4d10 5s2 5p1", shells: [2, 8, 18, 18, 3], valency: "3", oxidation: "+1, +3", isotopes: "113In, 115In", bonds: "Metallic in indium; ionic/covalent character in compounds.", compounds: "In2O3, InCl3", uses: "Touchscreens, solders.", note: "Soft metal used in indium tin oxide." },
  { z: 50, symbol: "Sn", name: "Tin", mass: "118.71", group: 14, period: 5, block: "p", category: "Post-transition metal", state: "Solid", config: "[Kr] 4d10 5s2 5p2", shells: [2, 8, 18, 18, 4], valency: "2, 4", oxidation: "+2, +4", isotopes: "Many stable isotopes, including 116Sn, 118Sn, 120Sn", bonds: "Metallic in tin; covalent/ionic character in tin compounds.", compounds: "SnCl2, SnCl4, SnO2", uses: "Solder, tin plating, bronze.", note: "Tin is used to coat steel cans." }
];

const subshells = [
  ["1s", 2], ["2s", 2], ["2p", 6], ["3s", 2], ["3p", 6], ["4s", 2],
  ["3d", 10], ["4p", 6], ["5s", 2], ["4d", 10], ["5p", 6]
];

const concepts = [
  topic("Atom", "An atom is the smallest unit of an element that still behaves like that element. It has a nucleus and electrons around it. It is not the same as a molecule.", "Oxygen atom: O", "Atoms combine to form molecules and compounds."),
  topic("Element", "An element is a pure substance made of only one type of atom. Its identity is decided by its proton number.", "Carbon has atomic number 6.", "If proton number changes, the element changes."),
  topic("Molecule", "A molecule is two or more atoms chemically bonded together. It can contain same atoms or different atoms.", "O2 and H2O are molecules.", "NaCl is often called an ionic compound, not a simple molecule."),
  topic("Ion", "An ion is an atom or group with charge. It is formed by losing or gaining electrons, not protons.", "Na+ and Cl-", "Losing electrons makes positive ions; gaining electrons makes negative ions."),
  topic("Cation", "A cation is a positive ion. It forms when an atom loses electrons.", "Mg becomes Mg2+.", "The nucleus did not become positive; the electron count decreased."),
  topic("Anion", "An anion is a negative ion. It forms when an atom gains electrons.", "Cl becomes Cl-.", "Non-metals commonly form anions."),
  topic("Isotope", "Isotopes are atoms of the same element with different neutron numbers. They have the same protons, so they are still the same element.", "12C and 14C", "Isotopes differ in mass number, not atomic number."),
  topic("Atomic Number", "Atomic number is the number of protons in the nucleus. For a neutral atom, it also equals electrons.", "Na has atomic number 11.", "Atomic number identifies the element."),
  topic("Mass Number", "Mass number is protons plus neutrons. It is written for a particular isotope.", "Carbon-14 has mass number 14.", "Mass number is not the same as average atomic mass."),
  topic("Valency", "Valency is combining capacity. It tells how many electrons an atom loses, gains, or shares while bonding.", "Oxygen usually has valency 2.", "Valency and oxidation number are related but not always identical."),
  topic("Oxidation Number", "Oxidation number is a bookkeeping charge assigned to an atom in a compound. It helps track electron loss and gain.", "In H2O, O is -2 and H is +1.", "It is not always the real charge on the atom."),
  topic("Shell K L M N O", "Shells are main energy levels. K means n=1, L means n=2, M means n=3, N means n=4, O means n=5.", "K holds 2, L holds 8.", "Shells are not hard circular tracks; they are energy levels."),
  topic("Subshell s p d f", "Subshells are parts of shells. s holds 2 electrons, p holds 6, d holds 10, f holds 14.", "3p is p subshell in shell n=3.", "The letters describe electron regions and energy, not element blocks only."),
  topic("Orbital", "An orbital is a region where an electron is likely to be found. One orbital can hold maximum two electrons.", "p subshell has 3 orbitals.", "An orbital is not a tiny road around the nucleus."),
  topic("Quantum Number n", "n tells the shell or main energy level. Bigger n usually means farther and higher energy.", "n=3 means M shell.", "n starts from 1, not 0."),
  topic("Quantum Number l", "l tells the subshell type. l=0 is s, l=1 is p, l=2 is d, l=3 is f.", "For 3p, l=1.", "l is not the number one in 2p; it is a separate quantum number."),
  topic("Quantum Number m_l", "m_l tells which orbital orientation inside a subshell. It is like choosing one box inside p or d.", "For p, m_l can be -1, 0, +1.", "It is not mass; the m means magnetic."),
  topic("Quantum Number m_s", "m_s tells electron spin state. It is not speed, charge, or half an electron. It can only be +1/2 or -1/2.", "Up arrow means +1/2; down arrow means -1/2.", "The 1/2 is a quantum label for spin state."),
  topic("Electronic Configuration", "Electronic configuration shows how electrons are arranged in shells and subshells.", "Na: 1s2 2s2 2p6 3s1", "It is written using energy filling order, not just shell order."),
  topic("Orbital Box Notation", "Orbital box notation shows orbitals as boxes and electrons as arrows. One box holds max two opposite arrows.", "2p: [up] [up] [up] for nitrogen.", "Electrons fill empty equal-energy boxes before pairing."),
  topic("Noble Gas Notation", "Noble gas notation shortens electronic configuration using the previous noble gas in brackets.", "Na: [Ne] 3s1", "The bracket does not remove electrons; it only shortens writing."),
  topic("Lewis Symbol", "A Lewis symbol shows valence electrons as dots around an element symbol.", "Na has one dot.", "It only shows outer-shell electrons, not all electrons."),
  topic("Chemical Formula", "A chemical formula shows which elements are present and how many atoms or ions are in a compound.", "H2O has 2 H and 1 O.", "Subscripts belong to the symbol before them."),
  topic("Isotope Notation", "Isotope notation writes mass number and atomic number with the element symbol.", "14 over 6 C means carbon-14.", "The top number is mass number, not atomic number."),
  topic("Coefficient And Subscript", "A coefficient multiplies the whole formula. A subscript belongs to the atom or group before it.", "3H2O means 3 water molecules.", "Do not change subscripts while balancing equations."),
  topic("Polyatomic Ion", "A polyatomic ion is a charged group of atoms that acts together as one ion.", "SO4^2-, NO3-, NH4+", "Keep the group together when writing formulas."),
  topic("Acid", "An acid commonly gives H+ ions in water. Acids often taste sour, but never taste chemicals in real life.", "HCl, H2SO4", "Not every formula with H is an acid."),
  topic("Base", "A base can accept H+ or give OH- in water. Many metal hydroxides are bases.", "NaOH, Ca(OH)2", "Base does not mean harmless."),
  topic("Salt", "A salt is an ionic compound often formed from acid-base reaction.", "NaCl, KNO3", "Salt does not only mean table salt."),
  topic("Metal", "Metals usually lose electrons, form cations, conduct electricity, and show metallic bonding.", "Na, Mg, Fe, Cu", "Hydrogen is in group 1 but is not a normal metal."),
  topic("Non-metal", "Non-metals usually gain or share electrons. Many form covalent bonds with other non-metals.", "O, N, Cl, S", "Non-metals can be solid, liquid, or gas.")
];

concepts.push(
  topic("Compound", "A compound is made when different elements chemically combine in a fixed ratio.", "H2O, NaCl, CO2", "Compounds are represented by chemical formulas."),
  topic("Proton", "A proton is a positively charged particle in the nucleus.", "Hydrogen has 1 proton.", "Protons decide the atomic number."),
  topic("Neutron", "A neutron is a neutral particle in the nucleus.", "Carbon-12 has 6 neutrons.", "Neutrons affect mass number and isotopes."),
  topic("Electron", "An electron is a negatively charged particle arranged in shells and orbitals.", "A neutral sodium atom has 11 electrons.", "Electrons are involved in bonding."),
  topic("Nucleus", "The nucleus is the tiny central part of the atom containing protons and neutrons.", "Carbon nucleus has 6 protons.", "Most atomic mass is in the nucleus."),
  topic("Charge", "Charge shows whether particles are balanced or unbalanced. Positive means electrons are missing; negative means extra electrons are present.", "Na+ has +1 charge; SO4^2- has -2 charge.", "Charge is essential for ions, formulas, and oxidation number."),
  topic("Neutral Atom", "A neutral atom has equal protons and electrons. Its total charge is zero.", "Neutral sodium has 11 protons and 11 electrons.", "Neutral does not mean unreactive; it only means no overall charge."),
  topic("Ion Charge", "Ion charge tells how many electrons were lost or gained by an atom or group.", "Mg2+ lost two electrons; O2- gained two electrons.", "Ion charge is used to write formulas and calculate oxidation number."),
  topic("Valence Shell", "The valence shell is the outermost shell of an atom.", "In sodium 2,8,1, the M shell is the valence shell.", "Valence shell controls bonding behavior."),
  topic("Valence Electron", "Valence electrons are electrons in the outermost shell.", "Chlorine has 7 valence electrons.", "They decide valency, Lewis dots, and common bonding."),
  topic("Group", "A group is a vertical column in the periodic table.", "Group 1 elements usually form +1 ions.", "For main-group elements, group helps estimate valence electrons."),
  topic("Period", "A period is a horizontal row in the periodic table.", "Sodium is in period 3.", "The period usually tells the highest occupied shell."),
  topic("Mole Concept", "A mole is a counting unit used for atoms, ions, or molecules.", "1 mole contains 6.022 x 10^23 particles.", "Moles connect tiny particles to measurable mass."),
  topic("Molar Mass", "Molar mass is the mass of one mole of a substance.", "Water has molar mass 18 g/mol.", "It is found by adding atomic masses from the formula."),
  topic("Atomicity", "Atomicity tells how many atoms are present in one molecule of an element.", "O2 has atomicity 2; P4 has atomicity 4.", "It is mainly used for molecular elements."),
  topic("Molecular Mass", "Molecular mass is the sum of atomic masses in one molecule.", "CO2 = 12 + 16 + 16 = 44 u.", "It is numerically similar to molar mass but unit differs."),
  topic("Formula Unit", "A formula unit is the simplest ratio unit of an ionic compound.", "NaCl is one formula unit of sodium chloride.", "Ionic compounds are often described using formula units, not molecules."),
  topic("Empirical Formula", "Empirical formula gives the simplest whole-number ratio of atoms.", "CH2O is empirical formula for glucose.", "It may not show the actual molecule size."),
  topic("Molecular Formula", "Molecular formula gives the actual number of atoms in one molecule.", "Glucose is C6H12O6.", "Molecular formula can be a multiple of empirical formula.")
);

const richDefinitions = {
  "Atom": lesson(
    "An atom is the smallest unit of an element that still has the identity of that element. It has a tiny central nucleus containing protons and neutrons, while electrons exist in energy levels around the nucleus. It is not a tiny solid ball; it is mostly empty space with charged particles arranged in a stable structure.",
    ["A hydrogen atom has 1 proton and 1 electron.", "A carbon atom has 6 protons, so it is carbon.", "If an atom gains or loses electrons, it becomes an ion but remains the same element."],
    "Atomic number, mass number, ions, isotopes, valency, and bonding all begin from the structure of the atom."
  ),
  "Element": lesson(
    "An element is a pure substance made of only one kind of atom. The number of protons decides the element, so every atom with 6 protons is carbon and every atom with 8 protons is oxygen. Elements are arranged in the periodic table by atomic number.",
    ["Hydrogen, oxygen, sodium, iron, and copper are elements.", "O2 is still the element oxygen because it contains only oxygen atoms.", "H2O is not an element because it contains hydrogen and oxygen."],
    "When studying compounds and reactions, first identify which elements are present and what each element usually does in bonding."
  ),
  "Molecule": lesson(
    "A molecule is formed when two or more atoms are chemically bonded together. Molecules may contain atoms of the same element or atoms of different elements. In school chemistry, molecules are usually discussed for covalent substances where atoms share electrons.",
    ["H2 is a molecule of hydrogen.", "O2 is a molecule of oxygen.", "H2O is a water molecule made of hydrogen and oxygen."],
    "Do not call every compound a molecule. Ionic substances like NaCl are better described as formula units because they form a lattice of ions."
  ),
  "Ion": lesson(
    "An ion is an atom or group of atoms with an electrical charge. It forms when electrons are lost or gained. Losing electrons makes a positive ion because protons become greater than electrons; gaining electrons makes a negative ion because electrons become greater than protons.",
    ["Na loses 1 electron and becomes Na+.", "Cl gains 1 electron and becomes Cl-.", "SO4^2- is a charged group called sulfate."],
    "Ion formation is the key idea behind ionic bonding, formula writing, and many oxidation number calculations."
  ),
  "Cation": lesson(
    "A cation is a positive ion. It forms when an atom loses one or more electrons. Metals commonly form cations because losing outer electrons can give them a stable electron arrangement.",
    ["Na becomes Na+ by losing 1 electron.", "Mg becomes Mg2+ by losing 2 electrons.", "Al becomes Al3+ by losing 3 electrons."],
    "The plus charge does not mean the atom gained protons. In normal chemical reactions, electrons move, not protons."
  ),
  "Anion": lesson(
    "An anion is a negative ion. It forms when an atom gains one or more electrons. Non-metals commonly form anions because gaining electrons can complete their outer shell.",
    ["Cl becomes Cl- by gaining 1 electron.", "O becomes O2- by gaining 2 electrons.", "N can become N3- in nitrides."],
    "Anions combine with cations to form ionic compounds like NaCl, MgO, and CaCl2."
  ),
  "Charge": lesson(
    "Charge tells whether a particle or group has balanced or unbalanced protons and electrons. A neutral atom has equal protons and electrons, so total charge is 0. If electrons are lost, the particle becomes positive; if electrons are gained, it becomes negative.",
    ["Na+ means sodium has a +1 charge because it lost one electron.", "O2- means oxygen has a -2 charge because it gained two electrons.", "SO4^2- means the whole sulfate group has charge -2."],
    "This is very important for oxidation number: a neutral compound totals 0, but an ion totals its written charge."
  ),
  "Neutral Atom": lesson(
    "A neutral atom has no overall charge because the number of protons equals the number of electrons. It can still react; neutral only means electrically balanced, not chemically inactive.",
    ["Neutral carbon has 6 protons and 6 electrons.", "Neutral sodium has 11 protons and 11 electrons.", "Neutral chlorine has 17 protons and 17 electrons."],
    "When calculating electrons, start with atomic number for a neutral atom, then adjust only if the atom is an ion."
  ),
  "Ion Charge": lesson(
    "Ion charge tells the size and sign of charge on an ion. A +2 charge means two more protons than electrons; a -1 charge means one extra electron compared with protons. For polyatomic ions, the charge belongs to the whole group.",
    ["Mg2+ has lost two electrons.", "Cl- has gained one electron.", "NO3- has a -1 charge on the nitrate group as a whole."],
    "Ion charge helps write formulas: Ca2+ needs two Cl- ions, so calcium chloride is CaCl2."
  ),
  "Valence Shell": lesson(
    "The valence shell is the outermost shell that contains electrons. It is the shell most involved in reactions because its electrons are farthest from the nucleus and easiest to lose, gain, or share.",
    ["In Na = 2,8,1, the M shell is the valence shell.", "In O = 2,6, the L shell is the valence shell.", "In Ca = 2,8,8,2, the N shell is the valence shell."],
    "To calculate valency, first find the valence shell and count its electrons."
  ),
  "Valence Electron": lesson(
    "Valence electrons are the electrons in the outermost shell. They decide how an atom bonds, what ion it may form, and how many dots appear in a Lewis symbol.",
    ["Sodium has 1 valence electron.", "Oxygen has 6 valence electrons.", "Chlorine has 7 valence electrons."],
    "For many main-group elements, valency can be predicted from valence electrons: 1 gives valency 1, 6 gives valency 2, and 7 gives valency 1."
  ),
  "Valency": lesson(
    "Valency is the combining capacity of an atom. It tells how many electrons an atom loses, gains, or shares to reach a more stable arrangement. For many school-level elements, stability means completing an octet of 8 outer electrons or a duet of 2 for hydrogen and helium.",
    ["Na has 1 outer electron, so valency is 1.", "O has 6 outer electrons, so it needs 2 more; valency is 2.", "Carbon has 4 outer electrons, so valency is 4."],
    "Valency is not always the same as oxidation number. Iron may show valency 2 or 3; sulfur can show 2, 4, or 6 depending on the compound."
  ),
  "Oxidation Number": lesson(
    "Oxidation number is a number assigned to an atom in a compound or ion to keep track of electron accounting. It is not always a real charge sitting on the atom. It helps us solve formulas, redox reactions, and the role of each element in a compound.",
    ["In H2O, H is +1 and O is -2.", "In H2SO4, sulfur is +6.", "In SO4^2-, sulfur is also +6 because the whole ion totals -2."],
    "The key rule is: oxidation numbers add up to the total charge. Neutral compounds total 0; ions total the charge written on them."
  ),
  "Shell K L M N O": lesson(
    "Shells are main energy levels for electrons. K is n=1, L is n=2, M is n=3, N is n=4, and O is n=5. A shell is not a fixed circular road; it is an energy level used to organize where electrons are likely to be found.",
    ["K shell can hold 2 electrons.", "L shell can hold 8 electrons.", "Sodium has shell distribution 2,8,1."],
    "Shell capacity follows 2n^2, but actual filling also depends on subshell energy order, especially after the first 20 elements."
  ),
  "Subshell s p d f": lesson(
    "Subshells are divisions inside shells. The main subshells are s, p, d, and f. Each has a different shape and capacity: s holds 2 electrons, p holds 6, d holds 10, and f holds 14.",
    ["2p means p subshell in shell n=2.", "3d means d subshell in shell n=3.", "4s fills before 3d because of energy order."],
    "Subshells are needed for electronic configuration and orbital box diagrams."
  ),
  "Orbital": lesson(
    "An orbital is a region in space where an electron is likely to be found. It is not a circular path like a planet orbit. Each orbital can hold maximum two electrons, and those two must have opposite spins.",
    ["s subshell has 1 orbital, so it holds 2 electrons.", "p subshell has 3 orbitals, so it holds 6 electrons.", "d subshell has 5 orbitals, so it holds 10 electrons."],
    "Orbital diagrams use boxes to represent orbitals and arrows to represent electrons."
  ),
  "Quantum Number n": lesson(
    "The principal quantum number n tells the main shell or energy level of an electron. Bigger n usually means the electron is in a higher energy level and generally farther from the nucleus.",
    ["n=1 means K shell.", "n=2 means L shell.", "For 3p, n is 3."],
    "n is the first part of the quantum address (n, l, m_l, m_s)."
  ),
  "Quantum Number l": lesson(
    "The quantum number l tells the subshell type and orbital shape. l=0 means s, l=1 means p, l=2 means d, and l=3 means f.",
    ["For 2s, l=0.", "For 3p, l=1.", "For 3d, l=2."],
    "l depends on the subshell letter, not on the number before the letter."
  ),
  "Quantum Number m_l": lesson(
    "m_l tells which orbital orientation is chosen inside a subshell. For p, there are three possible orbitals, so m_l can be -1, 0, or +1. For d, there are five possible orbitals.",
    ["A p electron may have m_l = -1, 0, or +1.", "A d electron may have m_l = -2, -1, 0, +1, or +2.", "For s, m_l is only 0."],
    "m_l is like choosing which orbital box the electron is placed in."
  ),
  "Quantum Number m_s": lesson(
    "m_s tells the spin state of the electron. It is not speed, charge, mass, or half an electron. For an electron, only two spin states are allowed: +1/2 and -1/2.",
    ["Up arrow means +1/2.", "Down arrow means -1/2.", "In 1s2, the second electron has opposite spin."],
    "This is why one orbital can hold two electrons only if their spins are opposite."
  ),
  "Electronic Configuration": lesson(
    "Electronic configuration is the written arrangement of electrons in shells and subshells. It tells which subshells contain electrons and how many electrons are present in each.",
    ["Oxygen: 1s2 2s2 2p4.", "Sodium: 1s2 2s2 2p6 3s1.", "Calcium: [Ar] 4s2."],
    "The number before the letter is shell, the letter is subshell, and the superscript is electron count."
  ),
  "Orbital Box Notation": lesson(
    "Orbital box notation shows each orbital as a box and each electron as an arrow. It helps you see pairing, unpaired electrons, Hund's rule, and spin.",
    ["Nitrogen 2p3 is [up] [up] [up].", "Oxygen 2p4 is [up down] [up] [up].", "Neon 2p6 is [up down] [up down] [up down]."],
    "Electrons fill equal-energy orbitals singly first, then pair up."
  ),
  "Noble Gas Notation": lesson(
    "Noble gas notation is a shortcut for electronic configuration. Instead of writing all inner electrons, you write the previous noble gas in brackets and then continue from there.",
    ["Na: [Ne] 3s1.", "Ca: [Ar] 4s2.", "Zn: [Ar] 3d10 4s2."],
    "The bracket does not remove electrons; it simply represents the complete inner configuration."
  ),
  "Lewis Symbol": lesson(
    "A Lewis symbol shows valence electrons as dots around an element symbol. It is useful for predicting simple bonding, especially for main-group elements.",
    ["Na has one dot.", "Mg has two dots.", "Cl has seven dots."],
    "Lewis symbols show only valence electrons, not all electrons in the atom."
  ),
  "Chemical Formula": lesson(
    "A chemical formula shows which elements are present and how many atoms or ions are present in the simplest unit of a substance. Subscripts tell how many of the previous atom or group are present.",
    ["H2O has 2 hydrogen atoms and 1 oxygen atom.", "CO2 has 1 carbon atom and 2 oxygen atoms.", "Ca(NO3)2 has 1 calcium and 2 nitrate groups."],
    "Do not change subscripts casually; changing a subscript changes the substance."
  ),
  "Mole Concept": lesson(
    "A mole is a counting unit, just like a dozen means 12. One mole means 6.022 x 10^23 particles. Chemists use moles because atoms and molecules are too tiny to count one by one.",
    ["1 mole of carbon atoms contains 6.022 x 10^23 carbon atoms.", "1 mole of H2O contains 6.022 x 10^23 water molecules.", "2 moles contain twice that number of particles."],
    "Moles connect particle number, mass, and chemical equations."
  ),
  "Molar Mass": lesson(
    "Molar mass is the mass of one mole of a substance, usually written in g/mol. You calculate it by adding the atomic masses of all atoms in the formula.",
    ["H2O = 2(1) + 16 = 18 g/mol.", "CO2 = 12 + 2(16) = 44 g/mol.", "NaCl = 23 + 35.5 = 58.5 g/mol."],
    "Molar mass is used to convert between grams and moles."
  ),
  "Molecular Mass": lesson(
    "Molecular mass is the sum of atomic masses in one molecule. It is usually expressed in atomic mass units, u. It is calculated the same way as molar mass, but the unit and meaning are different.",
    ["H2O has molecular mass 18 u.", "CO2 has molecular mass 44 u.", "NH3 has molecular mass 17 u."],
    "Molecular mass is for one molecule; molar mass is for one mole of molecules."
  ),
  "Formula Unit": lesson(
    "A formula unit is the simplest whole-number ratio of ions in an ionic compound. Ionic compounds do not exist as separate small molecules in the same way covalent compounds do; they form large ionic lattices.",
    ["NaCl is one formula unit of sodium chloride.", "MgO is one formula unit of magnesium oxide.", "CaCl2 shows one Ca2+ for every two Cl- ions."],
    "Use formula unit language for ionic compounds like NaCl, MgO, and CaCl2."
  ),
  "Empirical Formula": lesson(
    "An empirical formula gives the simplest whole-number ratio of atoms in a compound. It may not show the actual number of atoms in one molecule.",
    ["CH2O is the empirical formula of glucose.", "H2O is already simplest for water.", "C2H4 has empirical formula CH2."],
    "Empirical formula is useful in composition and percentage problems."
  ),
  "Molecular Formula": lesson(
    "A molecular formula gives the actual number of atoms of each element in one molecule. It can be the same as the empirical formula or a multiple of it.",
    ["Glucose is C6H12O6.", "Benzene is C6H6.", "Ethene is C2H4."],
    "To find molecular formula from empirical formula, you need molar mass."
  )
};

Object.assign(richDefinitions, {
  "Proton": lesson(
    "A proton is a positively charged particle found inside the nucleus of an atom. The number of protons is the atomic number, and it decides which element the atom is.",
    ["Hydrogen has 1 proton.", "Carbon has 6 protons.", "Oxygen has 8 protons."],
    "If the number of protons changes, the element changes. This is why atomic number is so important."
  ),
  "Neutron": lesson(
    "A neutron is a neutral particle found in the nucleus. It has no charge, but it adds mass to the atom. Different numbers of neutrons create isotopes of the same element.",
    ["Carbon-12 has 6 neutrons.", "Carbon-14 has 8 neutrons.", "Na-23 has 12 neutrons."],
    "Neutrons are calculated using mass number minus atomic number."
  ),
  "Electron": lesson(
    "An electron is a negatively charged particle arranged in shells, subshells, and orbitals around the nucleus. Electrons are the particles that move or are shared in ordinary chemical reactions.",
    ["Na loses an electron to form Na+.", "Cl gains an electron to form Cl-.", "Two H atoms share electrons in H2."],
    "Valency, bonding, electronic configuration, and oxidation number all depend on electrons."
  ),
  "Nucleus": lesson(
    "The nucleus is the small dense center of the atom. It contains protons and neutrons, so it carries positive charge and almost all the mass of the atom.",
    ["A carbon nucleus has 6 protons.", "An oxygen nucleus has 8 protons.", "A sodium nucleus has 11 protons and usually 12 neutrons."],
    "The nucleus identifies the element, while electrons mostly decide chemical behavior."
  ),
  "Compound": lesson(
    "A compound is a pure substance formed when two or more different elements are chemically bonded in a fixed ratio. The properties of a compound are different from the properties of the elements that make it.",
    ["H2O is a compound of hydrogen and oxygen.", "NaCl is a compound of sodium and chlorine.", "CO2 is a compound of carbon and oxygen."],
    "Formulas, valency, oxidation number, and bonding are mostly used to understand compounds."
  ),
  "Isotope": lesson(
    "Isotopes are atoms of the same element with different numbers of neutrons. They have the same atomic number because they have the same protons, but different mass numbers because neutrons are different.",
    ["Carbon-12 and carbon-14 are isotopes.", "Chlorine-35 and chlorine-37 are isotopes.", "Hydrogen has protium, deuterium, and tritium."],
    "Isotopes are important for mass number, average atomic mass, dating, medicine, and nuclear chemistry."
  ),
  "Atomic Number": lesson(
    "Atomic number is the number of protons in an atom. It is the identity number of an element. If the atomic number changes, the element changes.",
    ["Hydrogen has atomic number 1.", "Carbon has atomic number 6.", "Sodium has atomic number 11."],
    "For a neutral atom, atomic number also equals the number of electrons."
  ),
  "Mass Number": lesson(
    "Mass number is the total number of protons and neutrons in one atom of an isotope. Electrons are not counted because their mass is extremely small compared with protons and neutrons.",
    ["Carbon-14 has mass number 14.", "Na-23 has 11 protons and 12 neutrons.", "O-16 has 8 protons and 8 neutrons."],
    "Use mass number to calculate neutrons: neutrons = mass number - atomic number."
  ),
  "Group": lesson(
    "A group is a vertical column in the periodic table. Elements in the same group often have similar chemical properties because they have similar valence electron arrangements.",
    ["Group 1 elements usually form +1 ions.", "Group 17 elements usually form -1 ions.", "Group 18 elements are noble gases and are mostly unreactive."],
    "Group number helps predict valence electrons and common valency for main-group elements."
  ),
  "Period": lesson(
    "A period is a horizontal row in the periodic table. The period number usually tells the highest occupied shell in the atom.",
    ["Sodium is in period 3 and has electrons up to the third shell.", "Calcium is in period 4.", "Rubidium is in period 5."],
    "Period helps connect periodic table position with shell distribution."
  ),
  "Isotope Notation": lesson(
    "Isotope notation writes the mass number and atomic number with the element symbol. The mass number is written at the upper left and the atomic number at the lower left.",
    ["Carbon-14 can be written as 14 over 6 C.", "Uranium-235 is 235 over 92 U.", "Chlorine-35 is 35 over 17 Cl."],
    "The upper number helps find neutrons; the lower number identifies the element."
  ),
  "Coefficient And Subscript": lesson(
    "A coefficient is a number written before a formula and multiplies the whole formula. A subscript is a small number written inside the formula and belongs only to the atom or group before it.",
    ["3H2O means 3 water molecules.", "H2O means each water molecule has 2 hydrogen atoms.", "Ca(NO3)2 means two nitrate groups."],
    "Do not change subscripts while balancing equations because that changes the substance."
  ),
  "Polyatomic Ion": lesson(
    "A polyatomic ion is a charged group of atoms that stays together and behaves as one ion. The whole group has one charge, even though it contains several atoms.",
    ["SO4^2- is sulfate.", "NO3- is nitrate.", "NH4+ is ammonium."],
    "Polyatomic ions must be kept together while writing formulas, especially when brackets are needed."
  ),
  "Acid": lesson(
    "An acid is a substance that can donate H+ ions or increase H+ concentration in water. Many acids begin with hydrogen in their formula, but not every hydrogen-containing compound is an acid.",
    ["HCl is hydrochloric acid.", "H2SO4 is sulfuric acid.", "CH3COOH is acetic acid."],
    "Acids react with bases to form salt and water, and their formulas often appear in oxidation number questions."
  ),
  "Base": lesson(
    "A base is a substance that can accept H+ ions or produce OH- ions in water. Many common bases are metal hydroxides, but some bases like ammonia do not contain OH in the formula.",
    ["NaOH is sodium hydroxide.", "Ca(OH)2 is calcium hydroxide.", "NH3 acts as a base by accepting H+."],
    "Bases are needed for acid-base reactions, salts, neutralization, and pH concepts."
  ),
  "Salt": lesson(
    "A salt is an ionic compound often formed when an acid reacts with a base. It contains positive ions and negative ions arranged in a balanced ratio.",
    ["NaCl is sodium chloride.", "KNO3 is potassium nitrate.", "CaCO3 is calcium carbonate."],
    "Salt does not only mean table salt; many ionic compounds are salts."
  ),
  "Atomicity": lesson(
    "Atomicity tells the number of atoms present in one molecule of an element. It is mainly used for elements that naturally exist as molecules.",
    ["H2 has atomicity 2.", "O2 has atomicity 2.", "P4 has atomicity 4."],
    "Atomicity helps distinguish single atoms from molecular forms of elements."
  ),
  "Metal": lesson(
    "Metals usually lose electrons to form positive ions. They conduct heat and electricity because of mobile electrons, and they often show malleability, ductility, and lustre.",
    ["Sodium forms Na+.", "Magnesium forms Mg2+.", "Copper conducts electricity well."],
    "Metals usually form ionic bonds with non-metals and metallic bonds with other metal atoms."
  ),
  "Non-metal": lesson(
    "Non-metals usually gain or share electrons. Many non-metals form covalent bonds with other non-metals and negative ions with metals.",
    ["Oxygen forms O2- in oxides.", "Chlorine forms Cl- in chlorides.", "Carbon shares electrons in covalent compounds."],
    "Non-metals are central to covalent bonding, acids, molecular compounds, and many oxidation number problems."
  )
});

function lesson(paragraph, examples, why) {
  return [
    { label: "Explanation", body: paragraph },
    { label: "Examples", body: examples },
    { label: "Why it matters", body: why }
  ];
}

const methods = [
  method("Write Electronic Configuration", ["Find atomic number.", "Fill electrons in order: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, 5p.", "Respect capacities: s2, p6, d10, f14.", "Check exceptions like Cr, Cu, Nb, Mo, Pd, Ag."], "Calcium has 20 electrons: 1s2 2s2 2p6 3s2 3p6 4s2."),
  method("Find Valence Electrons", ["For main-group elements, look at the outermost shell.", "For group 1: 1; group 2: 2; group 13-18: group number minus 10.", "For transition metals, valence behavior can involve s and d electrons."], "Chlorine has shells 2,8,7, so it has 7 valence electrons."),
  method("Calculate Valency", ["Find valence electrons.", "If 1, 2, or 3: valency often equals that number.", "If 5, 6, or 7: valency often equals 8 minus that number.", "If 4: valency is often 4. Transition metals can be variable."], "Oxygen has 6 valence electrons, so common valency is 8 - 6 = 2."),
  method("Find Oxidation Number", ["Free element has oxidation number 0.", "Group 1 is usually +1; group 2 is usually +2.", "Oxygen is usually -2; hydrogen is usually +1.", "The total oxidation numbers equal the charge of the compound or ion."], "In H2SO4: 2(+1) + S + 4(-2) = 0, so S = +6."),
  method("Protons, Electrons, Neutrons", ["Protons = atomic number.", "Electrons = atomic number for a neutral atom.", "Neutrons = mass number - atomic number.", "For ions, adjust electrons by charge."], "Na-23 has 11 protons, 11 electrons if neutral, and 12 neutrons."),
  method("Write Formula From Valency", ["Write symbols with valencies.", "Criss-cross the valencies as subscripts.", "Reduce the ratio if possible.", "Use brackets if a polyatomic ion appears more than once."], "Mg2+ and Cl- gives MgCl2. Ca2+ and NO3- gives Ca(NO3)2."),
  method("Identify Bond Type", ["Metal + non-metal usually gives ionic bond.", "Non-metal + non-metal usually gives covalent bond.", "Metal + metal gives metallic bond.", "H attached to F, O, or N can form hydrogen bonding between molecules."], "NaCl is ionic; H2O is covalent; Cu metal is metallic."),
  method("Draw Lewis Dot Structure", ["Count valence electrons.", "Place least electronegative atom in center, except H.", "Make single bonds first.", "Complete octets, then form double/triple bonds if needed."], "CO2 is O=C=O with two double bonds.")
];

methods.push(
  method("Calculate Molar Mass", ["Write the formula clearly.", "Multiply each atomic mass by its subscript.", "Add all values.", "Write the answer in g/mol."], "H2O = 2(1) + 16 = 18 g/mol."),
  method("Calculate Moles", ["Find given mass in grams.", "Find molar mass.", "Use moles = mass / molar mass.", "Check unit is mol."], "36 g water / 18 g/mol = 2 mol."),
  method("Find Quantum Address", ["Write orbital box configuration.", "Locate the differentiating or last electron.", "Find n, l, m_l, and m_s.", "Write as (n, l, m_l, m_s)."], "Carbon last electron can be (2, 1, 0, +1/2)."),
  method("Use Charge To Write Ionic Formula", ["Write cation and anion charges.", "Balance total positive and negative charge.", "Use the smallest whole-number ratio.", "Add brackets for repeated polyatomic ions."], "Al3+ and O2- gives Al2O3.")
);

const bonds = [
  bond("Ionic Bond", "Electron transfer creates positive and negative ions. Their opposite charges attract.", "Usually metal + non-metal.", "Na gives one electron to Cl, forming Na+ and Cl- in NaCl."),
  bond("Covalent Bond", "Atoms share electron pairs. This is common between non-metals.", "Usually non-metal + non-metal.", "H2 has one shared pair; O2 has two shared pairs."),
  bond("Coordinate Bond", "A coordinate bond is a covalent bond where both shared electrons come from one atom.", "One atom must have a lone pair and another must accept it.", "NH3 donates a lone pair to H+ to form NH4+."),
  bond("Metallic Bond", "Metal atoms share a sea of delocalized electrons. This explains conductivity and malleability.", "Metal + metal or pure metal.", "Copper wire conducts because electrons can move through the metal."),
  bond("Hydrogen Bond", "A weak attraction involving H bonded to F, O, or N and a lone pair on another molecule.", "Needs very polar H-F, H-O, or H-N.", "Water molecules attract each other by hydrogen bonds."),
  bond("Polar Covalent Bond", "Electrons are shared unequally because one atom attracts them more.", "Different electronegativities.", "H-Cl is polar covalent."),
  bond("Non-polar Covalent Bond", "Electrons are shared almost equally.", "Same atoms or similar electronegativity.", "H-H and Cl-Cl are non-polar covalent."),
  bond("Single, Double, Triple Bonds", "Single means one shared pair, double means two, triple means three.", "Higher bond order is usually shorter and stronger.", "H-H is single, O=O is double, N triple N is triple."),
  bond("Sigma And Pi Bonds", "A sigma bond is the first direct overlap bond. Pi bonds are extra sideways overlaps in double/triple bonds.", "Single bond has one sigma. Double has one sigma and one pi.", "O=O has one sigma and one pi bond.")
];

const rules = [
  method("Aufbau Principle", ["Electrons fill lower-energy orbitals before higher-energy orbitals.", "Use the filling order chart: 1s, 2s, 2p, 3s, 3p, 4s, 3d...", "Some transition elements have exceptions because half-filled or filled d subshells can be more stable."], "Cr is [Ar] 3d5 4s1, not [Ar] 3d4 4s2."),
  method("Pauli Exclusion Principle", ["One orbital can hold maximum two electrons.", "Those two electrons must have opposite spins.", "That is why a box can be [up down], not [up up]."], "Helium 1s2 has one up and one down electron."),
  method("Hund's Rule", ["In equal-energy orbitals, electrons enter singly first.", "They keep the same spin before pairing starts.", "This is why p3 is [up] [up] [up]."], "Nitrogen 2p3 has three unpaired electrons."),
  method("Octet Rule", ["Atoms tend to become stable with 8 electrons in the outer shell.", "They can lose, gain, or share electrons to reach this.", "It works well for many main-group elements but has exceptions."], "Na loses 1 electron and Cl gains 1 electron in NaCl."),
  method("Duet Rule", ["Small atoms like H and He are stable with 2 electrons in the first shell.", "Hydrogen shares or gains one electron to complete a duet."], "H2 forms when each H shares one electron."),
  method("2n^2 Rule", ["Maximum electrons in shell n = 2n^2.", "K shell n=1 holds 2; L n=2 holds 8; M n=3 holds 18; N n=4 holds 32."], "M shell maximum = 2 x 3 x 3 = 18."),
  method("Periodic Trends", ["Atomic radius generally decreases across a period and increases down a group.", "Electronegativity generally increases across a period and decreases down a group.", "Metallic character increases down and to the left."], "Fluorine is very electronegative; potassium is very metallic.")
];

const exceptions = [
  exceptionItem("Oxygen Is Usually -2", "Use oxygen as -2 in most school-level oxidation number questions. This is the default value you choose first because oxygen strongly attracts electrons in most compounds.", "H2O: H is +1, so oxygen becomes -2. H2SO4: oxygen is -2, then sulfur becomes +6.", "Default rule", "O", "-2"),
  exceptionItem("Oxygen In Peroxides Is -1", "A peroxide contains an O-O bond. Because the two oxygen atoms are bonded to each other, each oxygen is assigned -1 instead of the usual -2.", "H2O2: 2(+1) + 2(O) = 0, so O = -1. Na2O2: 2(+1) + 2(O) = 0, so O = -1.", "Oxidation exception", "O-O", "-1"),
  exceptionItem("Oxygen With Fluorine Can Be Positive", "Fluorine is more electronegative than oxygen and is always -1 in compounds. So in OF2, oxygen must become positive to balance fluorine.", "OF2: O + 2(-1) = 0, so O = +2.", "Oxidation exception", "O-F", "+2"),
  exceptionItem("Hydrogen Is Usually +1", "Hydrogen is +1 when bonded to non-metals because non-metals attract electrons more strongly than hydrogen.", "HCl: H is +1 and Cl is -1. H2O: H is +1 and O is -2.", "Default rule", "H", "+1"),
  exceptionItem("Hydrogen In Metal Hydrides Is -1", "When hydrogen bonds with very reactive metals, the metal loses electrons and hydrogen behaves as hydride ion H-. In this case hydrogen is -1.", "NaH: Na is +1, so H is -1. CaH2: Ca is +2, so each H is -1.", "Oxidation exception", "M-H", "-1"),
  exceptionItem("Fluorine Is Always -1", "Fluorine is the most electronegative element, so in compounds it is assigned -1. This is why oxygen becomes positive in OF2.", "NaF: F is -1. HF: F is -1. OF2: F is still -1.", "Strong rule", "F", "-1"),
  exceptionItem("Free Elements Are 0", "Any element by itself has oxidation number 0, even if it is written as a molecule. No atom is treated as more electronegative than another identical atom.", "O2 is 0, H2 is 0, Cl2 is 0, Fe metal is 0.", "Oxidation rule", "X-X", "0"),
  exceptionItem("Group 1 Metals Are Usually +1", "Alkali metals lose one electron easily, so their oxidation number in compounds is almost always +1.", "NaCl: Na is +1. K2O: each K is +1. RbCl: Rb is +1.", "Default rule", "G1", "+1"),
  exceptionItem("Group 2 Metals Are Usually +2", "Alkaline earth metals lose two electrons easily, so their oxidation number in compounds is usually +2.", "MgO: Mg is +2. CaCl2: Ca is +2. SrO: Sr is +2.", "Default rule", "G2", "+2"),
  exceptionItem("Aluminium Is Usually +3", "Aluminium commonly loses three valence electrons and forms Al3+. This makes +3 the usual value in school-level compounds.", "Al2O3: Al is +3. AlCl3: Al is +3.", "Default rule", "Al", "+3"),
  exceptionItem("Chlorine Is -1 In Chlorides", "Chlorine is usually -1 when bonded to metals or hydrogen. But with oxygen or fluorine, chlorine can show positive oxidation numbers.", "NaCl: Cl is -1. HCl: Cl is -1. In HClO3, chlorine is positive.", "Halogen exception", "Cl", "-1 or positive"),
  exceptionItem("Transition Metals Have Variable Oxidation Numbers", "Many d-block elements can lose different numbers of electrons because both s and d electrons can participate. That is why one fixed valency is not enough.", "Fe can be +2 or +3. Cu can be +1 or +2. Mn can be +2, +4, or +7.", "d-block rule", "d", "variable"),
  exceptionItem("Iron Can Be +2 Or +3", "Iron commonly forms Fe2+ and Fe3+. You must use the formula charge balance or the compound name to decide which one is present.", "FeCl2 has Fe +2. FeCl3 has Fe +3. Fe2O3 has Fe +3.", "Element exception", "Fe", "+2/+3"),
  exceptionItem("Copper Can Be +1 Or +2", "Copper commonly forms Cu+ and Cu2+. The formula tells you which one balances the negative ions.", "Cu2O has Cu +1. CuO has Cu +2. CuSO4 has Cu +2.", "Element exception", "Cu", "+1/+2"),
  exceptionItem("Chromium Has A Configuration Exception", "Chromium is [Ar] 3d5 4s1, not [Ar] 3d4 4s2. A half-filled d subshell is extra stable, so one 4s electron shifts into 3d.", "Cr orbital idea: 4s has one electron and 3d has five single electrons.", "Configuration exception", "Cr", "3d5 4s1"),
  exceptionItem("Copper Has A Configuration Exception", "Copper is [Ar] 3d10 4s1, not [Ar] 3d9 4s2. A completely filled d subshell is extra stable.", "Cu orbital idea: 3d is full with ten electrons and 4s has one electron.", "Configuration exception", "Cu", "3d10 4s1")
];

const formulaDiagrams = {
  CH4: {
    title: "Methane (CH4)",
    type: "Covalent molecule",
    diagram: `<div class="molecule methane"><span class="atom h top">H</span><span class="atom h left">H</span><span class="atom c">C</span><span class="atom h right">H</span><span class="atom h bottom">H</span><i class="bond b1"></i><i class="bond b2"></i><i class="bond b3"></i><i class="bond b4"></i></div>`,
    explanation: "Carbon has valency 4 and forms four single covalent bonds with four hydrogen atoms. Each C-H bond is a shared pair of electrons."
  },
  O2: {
    title: "Oxygen (O2)",
    type: "Double covalent bond",
    diagram: `<div class="linear-molecule"><span class="atom o">O</span><b>=</b><span class="atom o">O</span></div>`,
    explanation: "Each oxygen needs two more electrons to complete its octet, so the two oxygen atoms share two pairs of electrons. This gives O=O."
  },
  CO2: {
    title: "Carbon dioxide (CO2)",
    type: "Linear covalent molecule",
    diagram: `<div class="linear-molecule"><span class="atom o">O</span><b>=</b><span class="atom c">C</span><b>=</b><span class="atom o">O</span></div>`,
    explanation: "Carbon forms two double bonds, one with each oxygen. The molecule is shown as O=C=O."
  },
  H2O: {
    title: "Water (H2O)",
    type: "Bent covalent molecule",
    diagram: `<div class="molecule water"><span class="atom o">O</span><span class="atom h left">H</span><span class="atom h right">H</span><i class="bond b1"></i><i class="bond b2"></i></div>`,
    explanation: "Oxygen has valency 2, so it forms two single covalent bonds with hydrogen. Water is bent because oxygen has lone pairs."
  },
  NH3: {
    title: "Ammonia (NH3)",
    type: "Covalent molecule with lone pair",
    diagram: `<div class="molecule ammonia"><span class="lone-pair">:</span><span class="atom n">N</span><span class="atom h left">H</span><span class="atom h right">H</span><span class="atom h bottom">H</span><i class="bond b1"></i><i class="bond b2"></i><i class="bond b3"></i></div>`,
    explanation: "Nitrogen has valency 3, so it forms three N-H bonds and keeps one lone pair."
  },
  N2: {
    title: "Nitrogen (N2)",
    type: "Triple covalent bond",
    diagram: `<div class="linear-molecule"><span class="atom n">N</span><b>≡</b><span class="atom n">N</span></div>`,
    explanation: "Each nitrogen needs three electrons to complete its octet, so N2 has a triple bond."
  },
  HCL: {
    title: "Hydrogen chloride (HCl)",
    type: "Polar covalent molecule",
    diagram: `<div class="linear-molecule"><span class="atom h">H</span><b>—</b><span class="atom cl">Cl</span></div>`,
    explanation: "Hydrogen and chlorine share one pair of electrons. Chlorine attracts the pair more, so the bond is polar covalent."
  },
  NACL: {
    title: "Sodium chloride (NaCl)",
    type: "Ionic compound",
    diagram: `<div class="ionic-diagram"><span class="ion positive">Na+</span><b>attraction</b><span class="ion negative">Cl-</span></div>`,
    explanation: "Sodium transfers one electron to chlorine. Na+ and Cl- attract to form ionic sodium chloride."
  },
  MGO: {
    title: "Magnesium oxide (MgO)",
    type: "Ionic compound",
    diagram: `<div class="ionic-diagram"><span class="ion positive">Mg2+</span><b>attraction</b><span class="ion negative">O2-</span></div>`,
    explanation: "Magnesium loses two electrons and oxygen gains two electrons. Mg2+ and O2- attract in a 1:1 ratio."
  },
  FESO4: {
    title: "Iron(II) sulfate (FeSO4)",
    type: "Ionic compound with polyatomic ion",
    diagram: `<div class="ionic-diagram sulfate"><span class="ion positive">Fe2+</span><b>+</b><span class="ion negative">SO4^2-</span></div>`,
    explanation: "FeSO4 is best shown as Fe2+ combined with sulfate ion SO4^2-. The sulfate ion is a polyatomic ion that stays together."
  }
};

const quizQuestions = [
  { q: "What is the default oxidation number of oxygen in most compounds?", options: ["-2", "-1", "+2", "0"], answer: "-2", explain: "Oxygen is normally -2, except in peroxides and compounds with fluorine." },
  { q: "Which particle decides the atomic number?", options: ["Proton", "Neutron", "Electron", "Molecule"], answer: "Proton", explain: "Atomic number equals number of protons." },
  { q: "What is the valency of oxygen in most school-level compounds?", options: ["1", "2", "3", "4"], answer: "2", explain: "Oxygen has 6 valence electrons and usually needs 2 more to complete octet." },
  { q: "Which bond is formed by electron transfer?", options: ["Ionic bond", "Covalent bond", "Hydrogen bond", "Metallic bond"], answer: "Ionic bond", explain: "Ionic bonding involves transfer of electrons and attraction between ions." },
  { q: "What does m_s represent?", options: ["Spin state", "Mass", "Speed", "Shell number"], answer: "Spin state", explain: "m_s is the spin quantum number, +1/2 or -1/2." },
  { q: "What is the molar mass of H2O?", options: ["18 g/mol", "16 g/mol", "20 g/mol", "44 g/mol"], answer: "18 g/mol", explain: "H2O = 2(1) + 16 = 18 g/mol." },
  { q: "Which formula shows carbon dioxide?", options: ["CO2", "CO", "CaO", "C2O"], answer: "CO2", explain: "Carbon dioxide contains one carbon and two oxygen atoms." },
  { q: "In H2O2, oxygen has oxidation number:", options: ["-1", "-2", "+1", "0"], answer: "-1", explain: "H2O2 is peroxide, so oxygen is -1." },
  { q: "Which element has symbol Fe?", options: ["Iron", "Fluorine", "Francium", "Fermium"], answer: "Iron", explain: "Fe is iron." },
  { q: "What is a polyatomic ion?", options: ["A charged group of atoms", "Only one atom", "A neutral metal", "A noble gas"], answer: "A charged group of atoms", explain: "Examples include SO4^2-, NO3-, and NH4+." },
  { q: "Which subshell can hold 6 electrons?", options: ["p", "s", "d", "f"], answer: "p", explain: "p has 3 orbitals, each holding 2 electrons." },
  { q: "What is NaCl best described as?", options: ["Ionic compound", "Non-polar molecule", "Metallic bond only", "Noble gas"], answer: "Ionic compound", explain: "NaCl contains Na+ and Cl- ions." }
];

function exceptionItem(title, explanation, examples, type, symbol, value) {
  return { title, explanation, examples, type, symbol, value };
}

let selected = elements[0];
let activeFilter = "all";
let activeConcept = concepts[0];
let activeMethod = methods[0];
let activeBond = bonds[0];

const grid = document.querySelector("#periodicGrid");
const panel = document.querySelector("#elementPanel");
const searchInput = document.querySelector("#searchInput");
const calcElement = document.querySelector("#calcElement");
const valencyElement = document.querySelector("#valencyElement");
const massNumber = document.querySelector("#massNumber");
const calcOutput = document.querySelector("#calcOutput");
const valencyOutput = document.querySelector("#valencyOutput");
const conceptGrid = document.querySelector("#conceptGrid");
const conceptDetail = document.querySelector("#conceptDetail");
const methodGrid = document.querySelector("#methodGrid");
const methodDetail = document.querySelector("#methodDetail");
const bondGrid = document.querySelector("#bondGrid");
const bondDetail = document.querySelector("#bondDetail");
const ruleGrid = document.querySelector("#ruleGrid");
const exceptionGrid = document.querySelector("#exceptionGrid");
const formulaInput = document.querySelector("#formulaInput");
const drawFormula = document.querySelector("#drawFormula");
const formulaOutput = document.querySelector("#formulaOutput");
const quizCard = document.querySelector("#quizCard");
const nextQuestion = document.querySelector("#nextQuestion");
const resetQuiz = document.querySelector("#resetQuiz");
const chatLog = document.querySelector("#chatLog");
const chatInput = document.querySelector("#chatInput");
const askButton = document.querySelector("#askButton");
const pageTabs = document.querySelectorAll("[data-page]");
const pagePanels = document.querySelectorAll("[data-page-panel]");

let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

function topic(title, short, example, deeper) {
  return { title, short, example, deeper };
}

function method(title, steps, example) {
  return { title, steps, example };
}

function bond(title, meaning, identify, example) {
  return { title, meaning, identify, example };
}

function fullConfig(element) {
  let config = element.config;
  const cores = {
    "[He]": "1s2",
    "[Ne]": "1s2 2s2 2p6",
    "[Ar]": "1s2 2s2 2p6 3s2 3p6",
    "[Kr]": "1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6"
  };
  Object.entries(cores).forEach(([core, expanded]) => {
    config = config.replace(core, expanded);
  });
  return config.trim().replace(/\s+/g, " ");
}

function parseConfig(element) {
  return fullConfig(element).split(" ").map((part) => {
    const match = part.match(/^(\d)([spdf])(\d+)$/);
    return { label: `${match[1]}${match[2]}`, n: Number(match[1]), type: match[2], electrons: Number(match[3]) };
  });
}

function orbitalCount(type) {
  return { s: 1, p: 3, d: 5, f: 7 }[type];
}

function lValue(type) {
  return { s: 0, p: 1, d: 2, f: 3 }[type];
}

function mlValues(type) {
  const l = lValue(type);
  return Array.from({ length: 2 * l + 1 }, (_, index) => index - l);
}

function boxesFor(type, electrons) {
  const count = orbitalCount(type);
  const boxes = Array.from({ length: count }, () => []);
  for (let i = 0; i < Math.min(electrons, count); i += 1) boxes[i].push("&uarr;");
  for (let i = count; i < electrons; i += 1) boxes[i - count].push("&darr;");
  return boxes;
}

function quantumAddress(element) {
  const parts = parseConfig(element);
  const blockParts = parts.filter((part) => part.type === element.block);
  const last = blockParts.at(-1) || parts.at(-1);
  const boxes = boxesFor(last.type, last.electrons);
  let boxIndex = boxes.findIndex((box) => box.length === 1 && box[0] === "&uarr;");
  let spin = "+1/2";
  if (last.electrons > orbitalCount(last.type)) {
    boxIndex = last.electrons - orbitalCount(last.type) - 1;
    spin = "-1/2";
  }
  const ml = mlValues(last.type)[boxIndex] ?? 0;
  return `(${last.n}, ${lValue(last.type)}, ${ml}, ${spin})`;
}

function defaultOxidation(element) {
  const defaults = {
    H: "+1",
    He: "0",
    Li: "+1",
    Be: "+2",
    B: "+3",
    C: "+4 or -4",
    N: "-3",
    O: "-2",
    F: "-1",
    Ne: "0",
    Na: "+1",
    Mg: "+2",
    Al: "+3",
    Si: "+4",
    P: "-3 or +5",
    S: "-2 or +6",
    Cl: "-1",
    Ar: "0",
    K: "+1",
    Ca: "+2",
    Sc: "+3",
    Ti: "+4",
    V: "+5",
    Cr: "+3 or +6",
    Mn: "+2 or +7",
    Fe: "+2 or +3",
    Co: "+2 or +3",
    Ni: "+2",
    Cu: "+1 or +2",
    Zn: "+2",
    Ga: "+3",
    Ge: "+4",
    As: "+3 or +5",
    Se: "-2 or +4",
    Br: "-1",
    Kr: "0",
    Rb: "+1",
    Sr: "+2",
    Y: "+3",
    Zr: "+4",
    Nb: "+5",
    Mo: "+6",
    Tc: "+7",
    Ru: "+3 or +4",
    Rh: "+3",
    Pd: "+2",
    Ag: "+1",
    Cd: "+2",
    In: "+3",
    Sn: "+2 or +4"
  };
  return defaults[element.symbol] || element.oxidation.split(",")[0];
}

function orbitalDiagram(element) {
  return parseConfig(element).map((part) => {
    const boxes = boxesFor(part.type, part.electrons).map((box) => `<b>${box.join("")}</b>`).join("");
    return `<span><em>${part.label}</em>${boxes}</span>`;
  }).join("");
}

function gridColumn(element) {
  if (element.z === 1) return 1;
  if (element.z === 2) return 18;
  return element.group;
}

function renderGrid() {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = elements.filter((element) => {
    const matchesFilter = activeFilter === "all" || element.block === activeFilter;
    const searchable = `${element.z} ${element.symbol} ${element.name} ${element.block} ${element.category}`.toLowerCase();
    return matchesFilter && searchable.includes(term);
  });

  grid.innerHTML = "";
  filtered.forEach((element) => {
    const button = document.createElement("button");
    button.className = `element-tile ${element.block}${selected.z === element.z ? " selected" : ""}`;
    button.style.gridColumn = gridColumn(element);
    button.dataset.atomicNumber = element.z;
    button.innerHTML = `
      <span class="atomic-number">${element.z}</span>
      <span class="symbol">${element.symbol}</span>
      <span class="element-name">${element.name}</span>
    `;
    button.addEventListener("click", () => {
      selected = element;
      massNumber.value = Math.round(Number.parseFloat(element.mass));
      calcElement.value = element.z;
      valencyElement.value = element.z;
      renderAll();
    });
    grid.appendChild(button);
  });
}

function renderPanel() {
  const outerShell = selected.shells.at(-1);
  panel.innerHTML = `
    <div class="detail-head">
      <div>
        <p class="eyebrow">${selected.category}</p>
        <h2>${selected.name}</h2>
        <div class="pill-row">
          <span class="pill">Atomic no. ${selected.z}</span>
          <span class="pill">${selected.block} block</span>
          <span class="pill">Period ${selected.period}</span>
          <span class="pill">Group ${selected.group}</span>
        </div>
      </div>
      <div class="detail-symbol">${selected.symbol}</div>
    </div>

    <div class="fact-grid">
      <div class="fact">Atomic mass<span>${selected.mass}</span></div>
      <div class="fact">State<span>${selected.state}</span></div>
      <div class="fact">Outer e-<span>${outerShell}</span></div>
      <div class="fact">Valency<span>${selected.valency}</span></div>
      <div class="fact default-oxidation">Default oxidation<span>${defaultOxidation(selected)}</span></div>
      <div class="fact">Oxidation<span>${selected.oxidation}</span></div>
      <div class="fact">Quantum address<span>${quantumAddress(selected)}</span></div>
    </div>

    <div class="detail-block">
      <h3>Electronic configuration</h3>
      <p>${selected.config}</p>
    </div>

    <div class="detail-block">
      <h3>Orbital box filling</h3>
      <div class="orbital-boxes">${orbitalDiagram(selected)}</div>
      <p class="tiny-note">Each box is one orbital. &uarr; means m_s = +1/2, &darr; means m_s = -1/2.</p>
    </div>

    <div class="detail-block">
      <h3>Shell distribution</h3>
      <div class="shells">${selected.shells.map((count, index) => `<div class="shell"><span>${count}<small>${["K", "L", "M", "N", "O"][index]}</small></span></div>`).join("")}</div>
    </div>

    <div class="detail-block">
      <h3>Common isotopes</h3>
      <p>${selected.isotopes}</p>
    </div>

    <div class="detail-block">
      <h3>Bonding examples</h3>
      <p>${selected.bonds}</p>
    </div>

    <div class="detail-block">
      <h3>Important compounds</h3>
      <p>${selected.compounds}</p>
    </div>

    <div class="detail-block">
      <h3>Uses and note</h3>
      <p>${selected.uses} ${selected.note}</p>
    </div>
  `;
}

function renderOptions() {
  const options = elements.map((element) => `<option value="${element.z}">${element.z}. ${element.name} (${element.symbol})</option>`).join("");
  calcElement.innerHTML = options;
  valencyElement.innerHTML = options;
  calcElement.value = selected.z;
  valencyElement.value = selected.z;
}

function renderCalculator() {
  const element = elements.find((item) => item.z === Number(calcElement.value));
  const mass = Number(massNumber.value);
  const neutrons = Number.isFinite(mass) ? mass - element.z : 0;
  calcOutput.innerHTML = `
    <strong>${element.name}</strong><br>
    Protons = atomic number = ${element.z}<br>
    Electrons in neutral atom = ${element.z}<br>
    Neutrons = mass number - atomic number = ${Number.isFinite(neutrons) ? neutrons : "enter mass number"}
  `;
}

function renderValency() {
  const element = elements.find((item) => item.z === Number(valencyElement.value));
  const lastShell = element.shells.at(-1);
  const hint = element.block === "d"
    ? "Transition metals often show variable valency because d and s electrons can participate."
    : lastShell <= 4
      ? `It commonly loses or shares ${lastShell} electron(s).`
      : `It commonly gains or shares ${8 - lastShell} electron(s) to complete an octet.`;

  valencyOutput.innerHTML = `
    <strong>${element.name}</strong><br>
    Outer-shell electrons: ${lastShell}<br>
    Common valency: ${element.valency}<br>
    ${hint}
  `;
}

function renderConcepts() {
  conceptGrid.innerHTML = concepts.map((concept) => `
    <button class="concept-card ${activeConcept.title === concept.title ? "active-topic" : ""}" type="button" data-topic="${concept.title}">
      <h3>${concept.title}</h3>
      <p>Open full explanation</p>
    </button>
  `).join("");

  document.querySelectorAll(".concept-card").forEach((card) => {
    card.addEventListener("click", () => {
      activeConcept = concepts.find((concept) => concept.title === card.dataset.topic);
      renderConcepts();
    });
  });

  conceptDetail.innerHTML = `
    <p class="eyebrow">Selected definition</p>
    <h3>${activeConcept.title}</h3>
    ${conceptVisual(activeConcept.title)}
    ${renderLessonBlocks(conceptLesson(activeConcept))}
  `;
}

function previewText(text) {
  return text.length > 82 ? `${text.slice(0, 82)}...` : text;
}

function renderLessonBlocks(blocks) {
  return blocks.map((block) => `
    <section class="lesson-block">
      <h4>${block.label}</h4>
      ${Array.isArray(block.body)
        ? `<ol>${block.body.map((item) => `<li>${item}</li>`).join("")}</ol>`
        : `<p>${block.body}</p>`}
    </section>
  `).join("");
}

function conceptLesson(concept) {
  if (richDefinitions[concept.title]) return enrichDefinition(concept.title, richDefinitions[concept.title]);

  const lessons = {
    "Oxidation Number": [
      { label: "Simple meaning", body: "Oxidation number is a number we assign to an atom inside a compound to track electron loss or gain. It is like a bookkeeping charge. It is not always the real physical charge on that atom." },
      { label: "What does charge of compound or ion mean?", body: "A neutral compound has total charge 0. Example: H2O has no + or - written on the whole formula, so total charge is 0. An ion has a written charge. Example: SO4^2- has total charge -2, and NH4+ has total charge +1." },
      { label: "Basic rules", body: ["Free elements are 0: O2, H2, Fe are all 0.", "Group 1 metals are usually +1.", "Group 2 metals are usually +2.", "Hydrogen is usually +1 with non-metals.", "Oxygen is usually -2 except in peroxides.", "The sum equals the compound or ion charge."] },
      { label: "Worked example: H2SO4", body: ["H is +1, so two H atoms give +2.", "O is -2, so four O atoms give -8.", "H2SO4 is neutral, so total must be 0.", "Write: +2 + S - 8 = 0.", "S = +6."] },
      { label: "Common mistake", body: "Do not think oxidation number is always the same as valency. Valency tells combining capacity; oxidation number tracks electron accounting in a compound." }
    ],
    "Valency": [
      { label: "Simple meaning", body: "Valency tells how many bonds an atom usually forms, or how many electrons it loses, gains, or shares to become stable." },
      { label: "Beginner idea", body: "Atoms want a stable outer shell. Many atoms try to reach 8 outer electrons, called an octet. Hydrogen and helium follow a 2-electron duet." },
      { label: "How to find it for main-group elements", body: ["Find outer-shell electrons.", "If outer electrons are 1, 2, or 3, valency is usually 1, 2, or 3.", "If outer electrons are 5, 6, or 7, valency is usually 8 minus that number.", "If outer electrons are 4, valency is usually 4."] },
      { label: "Examples", body: "Sodium has 1 outer electron, so valency is 1. Oxygen has 6 outer electrons, so valency is 8 - 6 = 2. Chlorine has 7 outer electrons, so valency is 1." },
      { label: "Common mistake", body: "Transition metals like Fe, Cu, Mn can have variable valency, so do not force only one answer for them." }
    ],
    "Ion": [
      { label: "Simple meaning", body: "An ion is an atom or group of atoms with charge. It becomes charged because electrons are lost or gained." },
      { label: "What charge means", body: "Charge means the number of protons and electrons are not balanced. More protons than electrons gives positive charge. More electrons than protons gives negative charge." },
      { label: "Examples", body: "Na has 11 protons and 11 electrons. If it loses 1 electron, it has 11 protons and 10 electrons, so it becomes Na+. Chlorine gains 1 electron and becomes Cl-." },
      { label: "Common mistake", body: "Atoms do not usually gain or lose protons in chemical reactions. Changing protons would change the element itself." }
    ],
    "Shell K L M N O": [
      { label: "Simple meaning", body: "Shells are main energy levels of electrons around the nucleus. K is the first shell, L is second, M is third, N is fourth, and O is fifth." },
      { label: "Capacity", body: "The maximum number of electrons in a shell is 2n^2. K: n=1 gives 2. L: n=2 gives 8. M: n=3 gives 18. N: n=4 gives 32." },
      { label: "Example", body: "Sodium has 11 electrons. Shell distribution is 2, 8, 1. That means K has 2, L has 8, and M has 1." },
      { label: "Important note", body: "Shell diagrams are learning models. Electrons are not moving on fixed circular roads like planets." }
    ],
    "Orbital": [
      { label: "Simple meaning", body: "An orbital is a region where an electron is likely to be found. It is not a circular path." },
      { label: "How many electrons?", body: "One orbital can hold maximum 2 electrons. If two electrons are in one orbital, they must have opposite spins." },
      { label: "Shapes", body: "s orbitals are spherical. p orbitals are dumbbell-shaped. d orbitals are more complex and often shown as clover shapes." },
      { label: "Example", body: "The p subshell has 3 orbitals, so it can hold 6 electrons total because each orbital holds 2." }
    ],
    "Quantum Number m_s": [
      { label: "Simple meaning", body: "m_s tells the spin state of an electron. It is not speed, not mass, not charge, and not half an electron." },
      { label: "Why +1/2?", body: "+1/2 is just the label for one allowed spin state. -1/2 is the other allowed spin state. Electrons are spin-half particles, so these are the only two values." },
      { label: "In box notation", body: "An up arrow means +1/2. A down arrow means -1/2. One box can contain one up and one down arrow." },
      { label: "Example", body: "Helium is 1s2, shown as 1s [up down]. The last electron has m_s = -1/2." }
    ],
    "Electronic Configuration": [
      { label: "Simple meaning", body: "Electronic configuration tells where the electrons are placed in shells and subshells." },
      { label: "How to read it", body: "In 2p4, the 2 means shell number, p means subshell type, and 4 means there are four electrons in that subshell." },
      { label: "Example", body: "Oxygen has 8 electrons: 1s2 2s2 2p4. Add the superscripts: 2 + 2 + 4 = 8." },
      { label: "Common mistake", body: "The filling order is based on energy. That is why 4s fills before 3d." }
    ],
    "Chemical Formula": [
      { label: "Simple meaning", body: "A chemical formula tells which elements are present and how many atoms or ions are in the compound." },
      { label: "How to read subscripts", body: "A small number after a symbol belongs only to that symbol or group. H2O means 2 hydrogen atoms and 1 oxygen atom." },
      { label: "Brackets", body: "Brackets are used when a group appears more than once. Ca(NO3)2 means one Ca and two nitrate groups." },
      { label: "Common mistake", body: "Do not read MgCl2 as Mg2Cl. The 2 belongs to chlorine only." }
    ],
    "Polyatomic Ion": [
      { label: "Simple meaning", body: "A polyatomic ion is a group of atoms that carries charge and behaves as one unit." },
      { label: "Examples", body: "SO4^2- is sulfate, NO3- is nitrate, NH4+ is ammonium, OH- is hydroxide." },
      { label: "How to use it", body: "Keep the group together in formulas. Calcium nitrate is Ca(NO3)2 because two nitrate ions are needed for one Ca2+." },
      { label: "Common mistake", body: "Do not split nitrate into separate N and O charges when writing simple formulas." }
    ]
  };

  return lessons[concept.title] || [
    { label: "Simple meaning", body: concept.short },
    { label: "Example", body: concept.example },
    { label: "Why it matters", body: concept.deeper },
    { label: "How to use it", body: "Look for this idea in element details, formulas, bonding, or calculation questions. If a symbol or number appears, ask what it is counting: protons, electrons, charge, shells, or atoms." }
  ];
}

function enrichDefinition(title, blocks) {
  const bookish = blocks.find((block) => block.label === "Explanation")?.body || blocks[0]?.body || "";
  const withoutOpening = blocks.filter((block) => block.label !== "Explanation");
  const opening = [
    { label: "Definition", body: `<strong>Bookish definition:</strong> ${bookish}<br><br><strong>Common definition:</strong> ${commonWordsDefinition(title)}` }
  ];

  const extras = {
    "Charge": [
      { label: "Examples explained", body: ["Na+ means sodium has one less electron than protons, so it is positive.", "Cl- means chlorine has one extra electron, so it is negative.", "SO4^2- means the whole sulfate group has two extra negative charges overall, not that only one atom owns all the charge."] },
      { label: "Use in calculations", body: "In oxidation number questions, charge tells the final total. If no charge is written on a compound like H2O, the total is 0. If a charge is written like SO4^2-, the total is -2. This is the number your oxidation equation must equal." },
      { label: "Common mistake", body: "Do not confuse charge with valency. Charge is the actual overall + or - written for an ion; valency is combining capacity." }
    ],
    "Oxidation Number": [
      { label: "Choosing the correct value", body: "When an element shows many oxidation numbers, start with the default common rule. Oxygen is normally -2, hydrogen is normally +1, fluorine is always -1, group 1 metals are +1, and group 2 metals are +2. Use exceptions only when the formula shows a special case like peroxide or OF2." },
      { label: "Examples explained", body: ["In H2O, use H = +1 and total = 0, so oxygen becomes -2.", "In H2O2, oxygen is not -2 because peroxide has an O-O bond; oxygen is -1.", "In SO4^2-, oxygen is -2 and the total is -2, so sulfur becomes +6."] },
      { label: "Common mistake", body: "Do not randomly choose from the oxidation list. The formula decides which value works. The correct value is the one that makes the total charge balance." }
    ],
    "Valency": [
      { label: "How to calculate from shells", body: "First write the shell distribution. Then look at the outermost shell. If the atom has 1, 2, or 3 outer electrons, it often loses or shares those electrons. If it has 5, 6, or 7 outer electrons, it often gains or shares enough electrons to reach 8." },
      { label: "Examples explained", body: ["Na = 2,8,1, so valency is 1.", "Mg = 2,8,2, so valency is 2.", "O = 2,6, so it needs 2 more electrons; valency is 2.", "Cl = 2,8,7, so it needs 1 more electron; valency is 1."] },
      { label: "Common mistake", body: "Do not apply the simple octet shortcut blindly to transition metals. Fe, Cu, Mn, Cr and similar elements often have variable valency." }
    ],
    "Mole Concept": [
      { label: "Why chemists need it", body: "Atoms and molecules are too small to count directly. A mole lets us count particles by weighing them. This is why mole concept connects particle number, mass, and chemical reactions." },
      { label: "Examples explained", body: ["1 mole of H2O means 6.022 x 10^23 water molecules.", "2 moles means twice that many particles.", "If water has molar mass 18 g/mol, then 18 g of water is 1 mole."] },
      { label: "Common mistake", body: "A mole is a number of particles, not a molecule itself. Saying 1 mole means saying a very large count." }
    ],
    "Molar Mass": [
      { label: "How to calculate", body: "Read the formula carefully, multiply each atomic mass by its subscript, and add everything. The answer is written in g/mol because it is the mass of one mole." },
      { label: "Examples explained", body: ["H2O = 2 hydrogens and 1 oxygen = 2(1) + 16 = 18 g/mol.", "CO2 = 1 carbon and 2 oxygens = 12 + 2(16) = 44 g/mol.", "CaCO3 = 40 + 12 + 3(16) = 100 g/mol."] },
      { label: "Common mistake", body: "Do not forget brackets. In Ca(NO3)2, the 2 multiplies both N and O inside the bracket." }
    ],
    "Orbital": [
      { label: "Picture idea", body: "Think of an orbital as a probability region, not a fixed circular path. The electron is most likely to be found in that region. Different subshells have different orbital shapes." },
      { label: "Examples explained", body: ["s subshell has 1 orbital, so maximum 2 electrons.", "p subshell has 3 orbitals, so maximum 6 electrons.", "d subshell has 5 orbitals, so maximum 10 electrons."] },
      { label: "Common mistake", body: "Do not imagine electrons moving like planets in neat circles. Shell diagrams are helpful, but orbitals are more accurate." }
    ],
    "Electronic Configuration": [
      { label: "How to read notation", body: "In 3p4, the number 3 is the shell, p is the subshell, and 4 is the number of electrons in that subshell. Add all superscripts to check that the total equals the atomic number." },
      { label: "Examples explained", body: ["Oxygen has 8 electrons: 1s2 2s2 2p4.", "Sodium has 11 electrons: 1s2 2s2 2p6 3s1.", "Calcium can be written as [Ar] 4s2."] },
      { label: "Common mistake", body: "Do not fill only by shell capacity after calcium. The energy order matters, so 4s fills before 3d." }
    ],
    "Chemical Formula": [
      { label: "How to read it", body: "A subscript belongs to the element or bracket just before it. If no subscript is written, the number is 1. A coefficient in front multiplies the entire formula." },
      { label: "Examples explained", body: ["H2O means 2 hydrogen atoms and 1 oxygen atom.", "3H2O means 3 water molecules, so total 6 H atoms and 3 O atoms.", "Ca(NO3)2 means 1 Ca, 2 N, and 6 O atoms."] },
      { label: "Common mistake", body: "Never change a subscript while balancing equations. Changing H2O to H2O2 changes water into hydrogen peroxide." }
    ]
  };

  const defaultExtras = [
    { label: "How to recognize it", body: `When you see ${title.toLowerCase()} in a question, identify what is being counted or described. Ask whether the topic is about particles, charge, electrons, formula writing, bonding, or periodic table position.` },
    { label: "Examples explained", body: blocks.find((block) => block.label === "Examples")?.body || ["Use the examples above and connect them to the symbol, charge, formula, or electron arrangement shown in the question."] },
    { label: "Common mistake", body: "The most common mistake is memorizing the word but not knowing where to use it. Always connect the definition to a calculation, formula, diagram, or element example." }
  ];

  return [...opening, ...withoutOpening, ...(extras[title] || defaultExtras)];
}

function commonWordsDefinition(title) {
  const common = {
    "Atom": "An atom is one tiny piece of an element. Think of it as the basic particle from which an element is made. It has a center called nucleus and electrons around it.",
    "Element": "An element is a substance with only one kind of atom. If all atoms in a sample have the same proton number, it is one element.",
    "Compound": "A compound is made when different elements join chemically. The joined substance behaves differently from the separate elements.",
    "Molecule": "A molecule is a small group of atoms stuck together by bonds. Water is a molecule because hydrogen and oxygen atoms are bonded together.",
    "Ion": "An ion is an atom or group that has become charged because electrons were lost or gained. Losing electrons makes it positive; gaining electrons makes it negative.",
    "Cation": "A cation is a positive ion. It is usually formed when a metal atom loses electrons.",
    "Anion": "An anion is a negative ion. It is usually formed when a non-metal atom gains electrons.",
    "Proton": "A proton is a positive particle in the nucleus. The number of protons tells which element it is.",
    "Neutron": "A neutron is a neutral particle in the nucleus. It adds mass and helps create isotopes.",
    "Electron": "An electron is a tiny negative particle involved in bonding. Electrons are the particles that atoms lose, gain, or share.",
    "Nucleus": "The nucleus is the heavy center of the atom. It contains protons and neutrons.",
    "Charge": "Charge tells whether something has extra electrons or missing electrons. Positive means electrons are less; negative means electrons are more.",
    "Neutral Atom": "A neutral atom has equal protons and electrons, so its total charge is zero.",
    "Ion Charge": "Ion charge tells how positive or negative an ion is. It comes from the difference between protons and electrons.",
    "Atomic Number": "Atomic number is simply the number of protons. It is the ID number of an element.",
    "Mass Number": "Mass number is protons plus neutrons. It tells the mass of one isotope.",
    "Isotope": "Isotopes are versions of the same element with different numbers of neutrons.",
    "Valence Shell": "The valence shell is the last shell with electrons. It is the shell that matters most in bonding.",
    "Valence Electron": "Valence electrons are the electrons in the last shell. These are the electrons used in bonding.",
    "Valency": "Valency tells how many bonds an atom usually makes or how many electrons it loses, gains, or shares.",
    "Oxidation Number": "Oxidation number is a number we assign to an atom in a compound to track electron gain or loss. It helps balance charge in calculations.",
    "Shell K L M N O": "K, L, M, N, and O are names for electron shells. K is first, L is second, M is third, N is fourth, and O is fifth.",
    "Subshell s p d f": "s, p, d, and f are smaller parts of shells. They tell the type of region where electrons are placed.",
    "Orbital": "An orbital is the space where an electron is likely to be found. It is not a fixed circular path.",
    "Quantum Number n": "n tells the shell number. If n is 3, the electron is in the third shell.",
    "Quantum Number l": "l tells the subshell type. s is 0, p is 1, d is 2, and f is 3.",
    "Quantum Number m_l": "m_l tells which orbital box inside a subshell the electron is in.",
    "Quantum Number m_s": "m_s tells whether the electron is spin up or spin down. It is not speed or charge.",
    "Electronic Configuration": "Electronic configuration is the address list of electrons in an atom.",
    "Orbital Box Notation": "Orbital box notation shows electrons as arrows inside boxes.",
    "Noble Gas Notation": "Noble gas notation is a shortcut for writing long electronic configurations.",
    "Lewis Symbol": "A Lewis symbol shows only the outer electrons as dots around an element symbol.",
    "Chemical Formula": "A chemical formula tells which elements are present and how many atoms or ions are present.",
    "Isotope Notation": "Isotope notation writes the mass number and atomic number beside the element symbol.",
    "Coefficient And Subscript": "A coefficient multiplies the whole formula. A subscript counts only the atom or group before it.",
    "Polyatomic Ion": "A polyatomic ion is a charged group of atoms that stays together as one unit.",
    "Acid": "An acid is a substance that gives H+ or donates H+ in reactions.",
    "Base": "A base is a substance that accepts H+ or gives OH- in water.",
    "Salt": "A salt is an ionic compound often made from acid-base reaction.",
    "Group": "A group is a vertical column in the periodic table.",
    "Period": "A period is a horizontal row in the periodic table.",
    "Mole Concept": "A mole is a counting unit, like a dozen, but much larger. It counts atoms, ions, or molecules.",
    "Molar Mass": "Molar mass is the mass of one mole of a substance.",
    "Atomicity": "Atomicity tells how many atoms are in one molecule of an element.",
    "Molecular Mass": "Molecular mass is the mass of one molecule found by adding atomic masses.",
    "Formula Unit": "A formula unit is the simplest ratio unit of an ionic compound.",
    "Empirical Formula": "An empirical formula shows the simplest atom ratio.",
    "Molecular Formula": "A molecular formula shows the actual number of atoms in one molecule.",
    "Metal": "A metal usually loses electrons and conducts heat and electricity.",
    "Non-metal": "A non-metal usually gains or shares electrons."
  };

  return common[title] || `In simple words, ${title.toLowerCase()} is a basic chemistry idea used to understand atoms, elements, compounds, formulas, and calculations. Look at what the question is asking: particles, charge, electrons, bonding, or formula writing.`;
}

function conceptVisual(title) {
  if (title.includes("Atom") || title.includes("Nucleus") || title.includes("Proton") || title.includes("Neutron") || title.includes("Electron")) {
    return `
      <div class="mini-visual atom-mini">
        <span class="mini-nucleus">p+n</span>
        <span class="mini-ring one"></span>
        <span class="mini-ring two"></span>
        <span class="mini-dot a"></span>
        <span class="mini-dot b"></span>
      </div>
    `;
  }

  if (title.includes("Shell") || title.includes("K L M") || title.includes("2n")) {
    return `
      <div class="mini-visual shell-mini">
        <span>K<small>2</small></span>
        <span>L<small>8</small></span>
        <span>M<small>18</small></span>
        <span>N<small>32</small></span>
      </div>
    `;
  }

  if (title.includes("Subshell") || title.includes("Orbital") || title.includes("Quantum Number l")) {
    return `
      <div class="mini-visual subshell-mini">
        <span>s<small>2</small></span>
        <span>p<small>6</small></span>
        <span>d<small>10</small></span>
        <span>f<small>14</small></span>
      </div>
    `;
  }

  if (title.includes("m_s") || title.includes("Box") || title.includes("Electronic Configuration") || title.includes("Noble Gas")) {
    return `
      <div class="mini-visual boxes-mini">
        <span>1s <b>&uarr;&darr;</b></span>
        <span>2s <b>&uarr;&darr;</b></span>
        <span>2p <b>&uarr;</b><b>&uarr;</b><b>&uarr;</b></span>
      </div>
    `;
  }

  if (title.includes("Ion") || title.includes("Cation") || title.includes("Anion") || title.includes("Ionic")) {
    return `
      <div class="mini-visual ion-mini">
        <span>Na</span><b>loses e-</b><span>Na+</span>
        <span>Cl</span><b>gains e-</b><span>Cl-</span>
      </div>
    `;
  }

  if (title.includes("Valency") || title.includes("Formula") || title.includes("Subscript") || title.includes("Chemical")) {
    return `
      <div class="mini-visual formula-mini">
        <span>Mg<sup>2+</sup></span>
        <b>+</b>
        <span>Cl<sup>-</sup></span>
        <strong>MgCl<sub>2</sub></strong>
      </div>
    `;
  }

  if (title.includes("Oxidation")) {
    return `
      <div class="mini-visual equation-mini">
        <span>H<sub>2</sub>SO<sub>4</sub></span>
        <b>2(+1) + S + 4(-2) = 0</b>
        <strong>S = +6</strong>
      </div>
    `;
  }

  if (title.includes("Isotope") || title.includes("Mass Number") || title.includes("Atomic Number")) {
    return `
      <div class="mini-visual isotope-mini">
        <span><sup>12</sup><sub>6</sub>C</span>
        <span><sup>14</sup><sub>6</sub>C</span>
        <b>same protons, different neutrons</b>
      </div>
    `;
  }

  if (title.includes("Lewis")) {
    return `
      <div class="mini-visual lewis-mini">
        <span>Na&middot;</span>
        <span>:O:</span>
        <span>:Cl&middot;</span>
      </div>
    `;
  }

  if (title.includes("Metal") || title.includes("Non-metal")) {
    return `
      <div class="mini-visual property-mini">
        <span>Metal: loses e-</span>
        <span>Non-metal: gains/shares e-</span>
      </div>
    `;
  }

  return `
    <div class="mini-visual simple-mini">
      <span>Meaning</span>
      <span>Example</span>
      <span>Use</span>
    </div>
  `;
}

function renderMethods() {
  methodGrid.innerHTML = methods.map((item) => `
    <button class="concept-card ${activeMethod.title === item.title ? "active-topic" : ""}" type="button" data-method="${item.title}">
      <h3>${item.title}</h3>
      <p>${previewText(item.steps[0])}</p>
    </button>
  `).join("");

  document.querySelectorAll("[data-method]").forEach((card) => {
    card.addEventListener("click", () => {
      activeMethod = methods.find((methodItem) => methodItem.title === card.dataset.method);
      renderMethods();
    });
  });

  methodDetail.innerHTML = `
    <p class="eyebrow">Worked method</p>
    <h3>${activeMethod.title}</h3>
    ${renderLessonBlocks(methodLesson(activeMethod))}
  `;

  ruleGrid.innerHTML = rules.map((item) => renderStepCard(item)).join("");
  bondGrid.innerHTML = bonds.map((item) => `
    <button class="concept-card ${activeBond.title === item.title ? "active-topic" : ""}" type="button" data-bond="${item.title}">
      <h3>${item.title}</h3>
      <p>Open full bond lesson</p>
    </button>
  `).join("");

  document.querySelectorAll("[data-bond]").forEach((card) => {
    card.addEventListener("click", () => {
      activeBond = bonds.find((bondItem) => bondItem.title === card.dataset.bond);
      renderMethods();
    });
  });

  bondDetail.innerHTML = `
    <p class="eyebrow">Bond lesson</p>
    <h3>${activeBond.title}</h3>
    ${renderLessonBlocks(bondLesson(activeBond))}
  `;

  exceptionGrid.innerHTML = exceptions.map((item) => `
    <article class="exception-card">
      <div class="exception-visual">
        <span>${item.symbol}</span>
        <b>${item.value}</b>
      </div>
      <p class="eyebrow">${item.type}</p>
      <h3>${item.title}</h3>
      <p>${item.explanation}</p>
      <p><strong>Examples:</strong> ${item.examples}</p>
    </article>
  `).join("");
}

function methodLesson(item) {
  const lessons = {
    "Write Electronic Configuration": [
      { label: "What you are trying to do", body: "You are placing all electrons of an atom into subshells in the correct energy order." },
      { label: "Filling order", body: "Use this order for the first 50 elements: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, 5p." },
      { label: "Capacity rule", body: ["s holds 2 electrons.", "p holds 6 electrons.", "d holds 10 electrons.", "f holds 14 electrons."] },
      { label: "Worked example: Calcium, atomic number 20", body: ["Calcium has 20 electrons.", "Fill 1s2: remaining 18.", "Fill 2s2: remaining 16.", "Fill 2p6: remaining 10.", "Fill 3s2: remaining 8.", "Fill 3p6: remaining 2.", "Fill 4s2: remaining 0.", "Answer: 1s2 2s2 2p6 3s2 3p6 4s2."] },
      { label: "Warning", body: "Some transition elements are exceptions, like Cr and Cu, because half-filled or fully-filled d subshells are extra stable." }
    ],
    "Find Oxidation Number": [
      { label: "First understand total charge", body: "A compound with no charge written has total charge 0. Example: H2O, CO2, H2SO4 are neutral. An ion has a charge written on it. Example: SO4^2- has total charge -2, NH4+ has total charge +1." },
      { label: "Rules you use most", body: ["Free element is 0: O2, H2, Fe.", "Group 1 metals are +1.", "Group 2 metals are +2.", "Hydrogen is usually +1.", "Oxygen is usually -2.", "The sum must equal the total charge."] },
      { label: "Worked example: H2SO4", body: ["H is +1, and there are 2 H atoms: total +2.", "O is -2, and there are 4 O atoms: total -8.", "The compound has no charge written, so total is 0.", "Equation: +2 + S - 8 = 0.", "S - 6 = 0, so S = +6."] },
      { label: "Worked example: SO4^2-", body: ["O is -2, four O atoms give -8.", "The ion charge is -2, so total must be -2.", "Equation: S - 8 = -2.", "S = +6."] },
      { label: "Common mistake", body: "Do not ignore the ion charge. For neutral compounds total is 0; for ions total is the written charge." }
    ],
    "Calculate Valency": [
      { label: "What valency means", body: "Valency is the combining capacity of an atom. It tells how many electrons are lost, gained, or shared during bonding." },
      { label: "Steps for main-group elements", body: ["Write shell distribution.", "Find electrons in the outermost shell.", "If outer electrons are 1, 2, 3: valency is usually same.", "If outer electrons are 5, 6, 7: valency is usually 8 minus that number.", "If outer electrons are 8: valency is usually 0."] },
      { label: "Examples", body: ["Na: 2,8,1 so valency 1.", "Mg: 2,8,2 so valency 2.", "O: 2,6 so valency 2.", "Cl: 2,8,7 so valency 1.", "Ne: 2,8 so valency 0."] },
      { label: "Transition metals", body: "Elements like Fe and Cu can show variable valency. Iron can be 2 or 3; copper can be 1 or 2." }
    ],
    "Write Formula From Valency": [
      { label: "What you are trying to do", body: "You are finding the simplest ratio of ions or atoms so total positive and negative combining power balances." },
      { label: "Steps", body: ["Write symbols.", "Write valencies or charges above them.", "Criss-cross the numbers to become subscripts.", "Remove 1 because we do not write subscript 1.", "Simplify if both subscripts can divide by the same number.", "Use brackets for polyatomic ions if more than one group is needed."] },
      { label: "Example: Magnesium chloride", body: ["Mg has valency 2, Cl has valency 1.", "Criss-cross: Mg1Cl2.", "Do not write 1.", "Answer: MgCl2."] },
      { label: "Example: Calcium nitrate", body: ["Ca is Ca2+.", "Nitrate is NO3-.", "Need two nitrate ions for one Ca2+.", "Answer: Ca(NO3)2."] },
      { label: "Common mistake", body: "Do not change the formula of a polyatomic ion. Nitrate stays NO3; only the number of nitrate groups changes." }
    ],
    "Identify Bond Type": [
      { label: "What you are deciding", body: "You are deciding whether electrons are transferred, shared, or free-moving." },
      { label: "Quick rules", body: ["Metal + non-metal usually ionic.", "Non-metal + non-metal usually covalent.", "Metal + metal usually metallic.", "H bonded to F, O, or N can create hydrogen bonding between molecules."] },
      { label: "Examples", body: ["NaCl: sodium is metal, chlorine is non-metal, so ionic.", "H2O: hydrogen and oxygen are non-metals, so covalent.", "Cu: metal atoms, so metallic.", "Water molecules: hydrogen bonding between molecules."] },
      { label: "Common mistake", body: "Hydrogen bond is not the same as the covalent H-O bond inside water. Hydrogen bond is attraction between molecules." }
    ],
    "Draw Lewis Dot Structure": [
      { label: "What Lewis dots show", body: "Lewis structures show valence electrons, bonds, and lone pairs. They do not show every shell." },
      { label: "Steps", body: ["Count total valence electrons.", "Choose the central atom, usually the least electronegative except H.", "Connect atoms with single bonds.", "Complete octets on outer atoms.", "Put remaining electrons on central atom.", "If central atom lacks octet, form double or triple bonds."] },
      { label: "Example: CO2", body: ["C has 4 valence electrons.", "Each O has 6, so total is 16.", "Put C in center: O-C-O.", "Single bonds use 4 electrons, then complete O octets.", "Carbon still lacks octet, so form double bonds.", "Final: O=C=O."] },
      { label: "Common mistake", body: "Hydrogen can only have 2 electrons, not 8." }
    ],
    "Find Valence Electrons": [
      { label: "What you are finding", body: "Valence electrons are electrons in the outermost shell. These are the electrons that usually participate in bonding, so they are needed before calculating valency or drawing Lewis dots." },
      { label: "Method 1: shell distribution", body: ["Write the shell distribution.", "Look at the last shell.", "The number in the last shell is the number of valence electrons."] },
      { label: "Method 2: periodic table", body: ["For group 1, valence electrons = 1.", "For group 2, valence electrons = 2.", "For groups 13 to 18, subtract 10 from the group number.", "Transition metals are more complex because d electrons can also participate."] },
      { label: "Examples", body: ["Na = 2,8,1 so valence electrons = 1.", "O = 2,6 so valence electrons = 6.", "Cl = 2,8,7 so valence electrons = 7."] },
      { label: "Common mistake", body: "Do not count all electrons as valence electrons. Only the outermost shell electrons are valence electrons for basic main-group chemistry." }
    ],
    "Protons, Electrons, Neutrons": [
      { label: "What each particle means", body: "Protons decide the element, electrons decide charge and bonding, and neutrons affect mass number and isotopes. These three are the basic particles you calculate from atomic number, mass number, and charge." },
      { label: "Neutral atom method", body: ["Protons = atomic number.", "Electrons = atomic number.", "Neutrons = mass number - atomic number."] },
      { label: "Ion method", body: ["For positive ions, subtract electrons equal to the charge.", "For negative ions, add electrons equal to the charge.", "Protons do not change when an ion forms."] },
      { label: "Examples", body: ["Na-23 neutral: protons 11, electrons 11, neutrons 12.", "Mg2+: protons 12, electrons 10.", "Cl-: protons 17, electrons 18."] },
      { label: "Common mistake", body: "Do not change protons when forming ions. Losing or gaining protons would change the element." }
    ],
    "Calculate Molar Mass": [
      { label: "Meaning first", body: "Molar mass is the mass of one mole of a substance. To calculate it, add the atomic masses of all atoms shown in the chemical formula." },
      { label: "Steps", body: ["Write the formula.", "Find atomic mass of each element.", "Multiply by the subscript.", "Add all parts.", "Write unit g/mol."] },
      { label: "Examples", body: ["H2O = 2(1) + 16 = 18 g/mol.", "CO2 = 12 + 2(16) = 44 g/mol.", "CaCO3 = 40 + 12 + 3(16) = 100 g/mol."] },
      { label: "Common mistake", body: "Do not forget brackets. Ca(NO3)2 has two N atoms and six O atoms, not one N and three O." }
    ],
    "Calculate Moles": [
      { label: "Meaning first", body: "Mole is a counting unit. Since atoms and molecules are too small to count directly, chemists count them using mass and molar mass." },
      { label: "Formula", body: "Number of moles = given mass / molar mass. If mass is in grams and molar mass is g/mol, the answer is in mol." },
      { label: "Examples", body: ["36 g of water: 36 / 18 = 2 mol.", "44 g of CO2: 44 / 44 = 1 mol.", "10 g of CaCO3: 10 / 100 = 0.1 mol."] },
      { label: "Common mistake", body: "Use molar mass of the whole compound, not just one element inside it." }
    ],
    "Find Quantum Address": [
      { label: "Meaning first", body: "The quantum address (n, l, m_l, m_s) identifies the last or differentiating electron. It tells shell, subshell, orbital orientation, and spin state." },
      { label: "Steps", body: ["Write the electronic configuration.", "Draw or imagine orbital boxes.", "Find the last electron placed.", "n is shell number.", "l is 0 for s, 1 for p, 2 for d, 3 for f.", "m_l is the orbital box value.", "m_s is +1/2 for up arrow and -1/2 for down arrow."] },
      { label: "Examples", body: ["H: (1, 0, 0, +1/2).", "O last electron in 2p pairs, so spin is -1/2.", "Na last electron is in 3s, so n=3 and l=0."] },
      { label: "Common mistake", body: "Do not read +1/2 as speed or half charge. It is only the spin label." }
    ],
    "Use Charge To Write Ionic Formula": [
      { label: "Meaning first", body: "Ionic formulas are written so total positive charge and total negative charge cancel. The final compound should be neutral unless it is a polyatomic ion." },
      { label: "Steps", body: ["Write the cation and anion with charges.", "Find the smallest number of each ion needed to make total charge zero.", "Write those numbers as subscripts.", "Use brackets if a polyatomic ion appears more than once."] },
      { label: "Examples", body: ["Na+ and Cl- gives NaCl.", "Mg2+ and Cl- gives MgCl2.", "Al3+ and O2- gives Al2O3.", "Ca2+ and NO3- gives Ca(NO3)2."] },
      { label: "Common mistake", body: "Do not write charges in the final formula unless you are writing ions. MgCl2 is neutral, not Mg2+Cl2-." }
    ]
  };

  return lessons[item.title] || [
    { label: "Goal", body: item.steps[0] },
    { label: "Steps", body: item.steps },
    { label: "Worked example", body: item.example },
    { label: "Check yourself", body: "After solving, check whether the answer matches electron count, total charge, or formula balance." }
  ];
}

function bondLesson(item) {
  const lessons = {
    "Ionic Bond": [
      { label: "Explanation", body: "An ionic bond forms when electrons are transferred from one atom to another. Usually, a metal loses electrons and becomes a positive ion, while a non-metal gains electrons and becomes a negative ion. The bond is the strong attraction between these opposite charges, not a shared pair of electrons." },
      { label: "How to identify", body: "Look for a metal combined with a non-metal, or ions with positive and negative charges. Ionic compounds often have high melting points and form crystal lattices. In water, many ionic compounds separate into ions and can conduct electricity." },
      { label: "Examples", body: ["NaCl: Na loses one electron and Cl gains one electron.", "MgO: Mg loses two electrons and O gains two electrons.", "CaCl2: Ca2+ needs two Cl- ions to balance charge."] },
      { label: "Common mistake", body: "Do not say Na and Cl share electrons in NaCl. Sodium transfers an electron to chlorine; then Na+ and Cl- attract." }
    ],
    "Covalent Bond": [
      { label: "Explanation", body: "A covalent bond forms when atoms share electron pairs. This usually happens between non-metals because both atoms need electrons and neither easily gives them away completely. The shared electrons help each atom reach a stable outer shell." },
      { label: "How to identify", body: "If a compound is made only of non-metals, it is usually covalent. Covalent substances may exist as molecules, like H2O, CO2, NH3, and CH4. The atoms are held together by shared electron pairs." },
      { label: "Examples", body: ["H2 has one shared pair between two hydrogen atoms.", "O2 has a double covalent bond.", "CH4 has four single covalent bonds between carbon and hydrogen."] },
      { label: "Common mistake", body: "Covalent bonding is not electron transfer. It is electron sharing." }
    ],
    "Coordinate Bond": [
      { label: "Explanation", body: "A coordinate bond is a special covalent bond where both electrons in the shared pair come from the same atom. After the bond forms, it behaves like a normal covalent bond, but its formation is different." },
      { label: "How to identify", body: "Look for a species with a lone pair donating to another species that can accept an electron pair. This often happens in ammonium ion formation and metal complexes." },
      { label: "Examples", body: ["NH3 donates its lone pair to H+ to form NH4+.", "H2O can donate a lone pair to H+ to form H3O+.", "Ligands donate lone pairs to metal ions in coordination compounds."] },
      { label: "Common mistake", body: "Coordinate bond does not mean weak bond. It only describes where the shared pair came from." }
    ],
    "Metallic Bond": [
      { label: "Explanation", body: "Metallic bonding occurs in metals. Metal atoms release their outer electrons into a shared sea of delocalized electrons. Positive metal ions remain arranged in a lattice, and the moving electrons hold the structure together." },
      { label: "Properties explained", body: "Because electrons can move freely, metals conduct electricity and heat. Because layers of metal ions can slide while still being held by electrons, metals are malleable and ductile." },
      { label: "Examples", body: ["Copper wire conducts electricity.", "Aluminium can be shaped into foil.", "Iron forms strong metallic structures used in steel."] },
      { label: "Common mistake", body: "Metallic bonding is not ionic bonding between metal atoms. It is attraction between metal ions and delocalized electrons." }
    ],
    "Hydrogen Bond": [
      { label: "Explanation", body: "A hydrogen bond is an attraction between molecules, not the main covalent bond inside a molecule. It happens when hydrogen is covalently bonded to a very electronegative atom like F, O, or N and is attracted to a lone pair on another molecule." },
      { label: "How to identify", body: "Look for H-F, H-O, or H-N bonds. Then check whether another nearby molecule has F, O, or N with lone pairs. Hydrogen bonding is weaker than covalent bonding but strong enough to affect boiling point and properties." },
      { label: "Examples", body: ["Water molecules hydrogen-bond with each other.", "HF shows hydrogen bonding.", "NH3 molecules can form hydrogen bonds."] },
      { label: "Common mistake", body: "The O-H bond inside water is covalent. The attraction between one water molecule and another is hydrogen bonding." }
    ],
    "Polar Covalent Bond": [
      { label: "Explanation", body: "A polar covalent bond forms when electrons are shared unequally. One atom attracts the shared electrons more strongly, so that atom becomes slightly negative and the other becomes slightly positive." },
      { label: "How to identify", body: "Look for two non-metals with different electronegativities. The bigger the difference, the more polar the bond. If the difference is very large and one atom is a metal, the bond may be ionic instead." },
      { label: "Examples", body: ["H-Cl is polar because Cl attracts electrons more.", "O-H in water is polar.", "N-H in ammonia is polar."] },
      { label: "Common mistake", body: "Polar covalent does not mean full ions. The charges are partial, often written delta positive and delta negative." }
    ],
    "Non-polar Covalent Bond": [
      { label: "Explanation", body: "A non-polar covalent bond forms when electrons are shared equally or almost equally. This usually happens between identical atoms or atoms with very similar electronegativity." },
      { label: "How to identify", body: "If the two bonded atoms are the same, the bond is non-polar covalent. If different atoms have very similar attraction for electrons, the bond may also be nearly non-polar." },
      { label: "Examples", body: ["H-H in H2 is non-polar.", "Cl-Cl in Cl2 is non-polar.", "O=O in O2 is non-polar."] },
      { label: "Common mistake", body: "A molecule can contain polar bonds but still be overall non-polar if its shape cancels the dipoles, like CO2." }
    ],
    "Single, Double, Triple Bonds": [
      { label: "Explanation", body: "Single, double, and triple bonds describe how many electron pairs are shared between two atoms. A single bond shares one pair, a double bond shares two pairs, and a triple bond shares three pairs." },
      { label: "Strength and length", body: "Generally, triple bonds are shorter and stronger than double bonds, and double bonds are shorter and stronger than single bonds. More shared pairs pull atoms closer." },
      { label: "Examples", body: ["H-H has a single bond.", "O=O has a double bond.", "N triple N has a triple bond."] },
      { label: "Common mistake", body: "A double bond is not two separate single bonds. It contains one sigma bond and one pi bond." }
    ],
    "Sigma And Pi Bonds": [
      { label: "Explanation", body: "A sigma bond is the first bond formed by direct overlap between orbitals along the line joining two nuclei. A pi bond is an additional bond formed by sideways overlap of orbitals." },
      { label: "How they appear", body: "Every single bond is one sigma bond. A double bond has one sigma and one pi bond. A triple bond has one sigma and two pi bonds." },
      { label: "Examples", body: ["H-H has one sigma bond.", "O=O has one sigma and one pi bond.", "N triple N has one sigma and two pi bonds."] },
      { label: "Common mistake", body: "Pi bonds do not replace sigma bonds. They are added after a sigma bond already exists." }
    ]
  };

  return lessons[item.title] || [
    { label: "Explanation", body: item.meaning },
    { label: "How to identify", body: item.identify },
    { label: "Examples", body: [item.example] },
    { label: "Common mistake", body: "Always identify whether electrons are transferred, shared, donated, or delocalized." }
  ];
}

function renderStepCard(item) {
  return `
    <article class="info-card">
      <h3>${item.title}</h3>
      <ol>${item.steps.map((step) => `<li>${step}</li>`).join("")}</ol>
      <p><strong>Example:</strong> ${item.example}</p>
    </article>
  `;
}

function normalizeFormula(value) {
  return value.trim().replace(/\s+/g, "").toUpperCase();
}

function renderFormulaDiagram() {
  const key = normalizeFormula(formulaInput.value);
  const item = formulaDiagrams[key];

  if (!item) {
    formulaOutput.innerHTML = `
      <p class="eyebrow">Simplified result</p>
      <h3>${formulaInput.value || "Formula"}</h3>
      <div class="unknown-formula">?</div>
      <p>This formula is not in the built-in diagram list yet. For accurate school-level diagrams, try CH4, O2, CO2, H2O, NH3, N2, HCl, NaCl, MgO, or FeSO4.</p>
      <p><strong>Note:</strong> A correct chemical structure needs bonding rules, valency, charge, and sometimes molecular shape or ionic lattice information.</p>
    `;
    return;
  }

  formulaOutput.innerHTML = `
    <p class="eyebrow">${item.type}</p>
    <h3>${item.title}</h3>
    ${item.diagram}
    <p>${item.explanation}</p>
  `;
}

function renderQuiz() {
  const question = quizQuestions[quizIndex];
  quizAnswered = false;
  quizCard.innerHTML = `
    <p class="eyebrow">Question ${quizIndex + 1} of ${quizQuestions.length} | Score ${quizScore}</p>
    <h3>${question.q}</h3>
    <div class="quiz-options">
      ${question.options.map((option) => `<button type="button" data-answer="${option}">${option}</button>`).join("")}
    </div>
    <p id="quizFeedback" class="quiz-feedback"></p>
  `;

  document.querySelectorAll("[data-answer]").forEach((button) => {
    button.addEventListener("click", () => {
      if (quizAnswered) return;
      quizAnswered = true;
      const isCorrect = button.dataset.answer === question.answer;
      if (isCorrect) quizScore += 1;
      button.classList.add(isCorrect ? "correct-answer" : "wrong-answer");
      document.querySelectorAll("[data-answer]").forEach((item) => {
        if (item.dataset.answer === question.answer) item.classList.add("correct-answer");
      });
      document.querySelector("#quizFeedback").innerHTML = `<strong>${isCorrect ? "Correct" : "Not quite"}.</strong> ${question.explain}`;
    });
  });
}

function nextQuizQuestion() {
  quizIndex = (quizIndex + 1) % quizQuestions.length;
  renderQuiz();
}

function resetQuizScore() {
  quizScore = 0;
  quizIndex = 0;
  renderQuiz();
}

function searchableContent() {
  const content = [];

  elements.forEach((element) => {
    content.push({
      title: `${element.name} (${element.symbol})`,
      keywords: `${element.name} ${element.symbol} atomic number ${element.z} ${element.category} ${element.config} valency oxidation isotope`,
      answer: `${element.name} (${element.symbol}) has atomic number ${element.z}. It is a ${element.category}. Configuration: ${element.config}. Shells: ${element.shells.join(", ")}. Default oxidation: ${defaultOxidation(element)}. Other oxidation states: ${element.oxidation}. Valency: ${element.valency}. Isotopes: ${element.isotopes}. Bonding: ${element.bonds}`
    });
  });

  concepts.forEach((concept) => {
    content.push({
      title: concept.title,
      keywords: `${concept.title} ${concept.short} ${concept.example}`,
      answer: `${concept.title}: ${commonWordsDefinition(concept.title)} Example: ${concept.example}`
    });
  });

  methods.forEach((item) => {
    content.push({
      title: item.title,
      keywords: `${item.title} ${item.steps.join(" ")} ${item.example}`,
      answer: `${item.title}: ${item.steps.join(" ")} Example: ${item.example}`
    });
  });

  bonds.forEach((item) => {
    content.push({
      title: item.title,
      keywords: `${item.title} ${item.meaning} ${item.identify} ${item.example}`,
      answer: `${item.title}: ${item.meaning} How to identify: ${item.identify} Example: ${item.example}`
    });
  });

  exceptions.forEach((item) => {
    content.push({
      title: item.title,
      keywords: `${item.title} ${item.explanation} ${item.examples} ${item.symbol} ${item.value}`,
      answer: `${item.title}: ${item.explanation} Examples: ${item.examples}`
    });
  });

  return content;
}

function answerQuestion() {
  const question = chatInput.value.trim();
  if (!question) return;

  appendChat("You", question);
  const lower = question.toLowerCase();
  const words = lower.split(/[^a-z0-9_+-]+/).filter(Boolean);
  let best = null;
  let bestScore = 0;

  searchableContent().forEach((item) => {
    const haystack = `${item.title} ${item.keywords}`.toLowerCase();
    let score = 0;
    words.forEach((word) => {
      if (haystack.includes(word)) score += word.length > 2 ? 2 : 1;
    });
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  });

  if (best && bestScore > 1) {
    appendChat("Ask Chemistry", best.answer);
  } else {
    appendChat("Ask Chemistry", "I could not find a strong match in the app data. Try asking with a topic name like valency, oxidation number, oxygen, ionic bond, molar mass, or electronic configuration.");
  }

  chatInput.value = "";
}

function appendChat(sender, text) {
  const message = document.createElement("div");
  message.className = sender === "You" ? "chat-message user-message" : "chat-message bot-message";
  message.innerHTML = `<strong>${sender}</strong><p>${text}</p>`;
  chatLog.appendChild(message);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function showPage(page) {
  pageTabs.forEach((tab) => {
    tab.classList.toggle("active-tab", tab.dataset.page === page);
  });

  pagePanels.forEach((panel) => {
    panel.classList.toggle("hidden-section", panel.dataset.pagePanel !== page);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderAll() {
  renderGrid();
  renderPanel();
  renderCalculator();
  renderValency();
}

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    activeFilter = chip.dataset.filter;
    renderGrid();
  });
});

pageTabs.forEach((tab) => {
  tab.addEventListener("click", (event) => {
    event.preventDefault();
    showPage(tab.dataset.page);
  });
});

drawFormula.addEventListener("click", renderFormulaDiagram);
formulaInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") renderFormulaDiagram();
});
nextQuestion.addEventListener("click", nextQuizQuestion);
resetQuiz.addEventListener("click", resetQuizScore);
askButton.addEventListener("click", answerQuestion);
chatInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") answerQuestion();
});

searchInput.addEventListener("input", renderGrid);
calcElement.addEventListener("change", () => {
  const element = elements.find((item) => item.z === Number(calcElement.value));
  massNumber.value = Math.round(Number.parseFloat(element.mass));
  renderCalculator();
});
massNumber.addEventListener("input", renderCalculator);
valencyElement.addEventListener("change", renderValency);

renderOptions();
renderConcepts();
renderMethods();
renderFormulaDiagram();
renderQuiz();
appendChat("Ask Chemistry", "Hi, I can answer from this app's chemistry data. Try asking: What is valency? Tell me about oxygen. How to calculate oxidation number?");
massNumber.value = Math.round(Number.parseFloat(selected.mass));
renderAll();
showPage("elements");
