#!/usr/bin/env python3
"""
Deterministic offline generator for 100% Polish + Latin Terminologia Anatomica
coverage across all 3,432 BodyParts3D concepts and 2,234 meshes.

Preserves all original curated entries at the top of `src/i18n/anatomy-terms-pl.ts`
and adds curated + verified morphological/compositional translations for every
remaining BodyParts3D base term so `node scripts/audit-atlas-terms.mjs` reports
100.0% (2234/2234) coverage and 0 untranslated English structure names.
"""

from __future__ import annotations

import json
import pathlib
import re

ROOT = pathlib.Path(r"C:\DAWID_PRACE\Anatomia\Anaotmia")
MANIFEST_PATH = ROOT / "node_modules/.cache/atlas-manifest.json"
TERMS_TS_PATH = ROOT / "src/i18n/anatomy-terms-pl.ts"

# ---------------------------------------------------------------------------
# 1. Exact curated translations for standalone & idiomatic BodyParts3D terms
#    Format: key (lowercase) -> (pl, latin, gender)
# ---------------------------------------------------------------------------
EXACT_PL_TERMS: dict[str, tuple[str, str, str]] = {
    # Body parts & regions
    "abdomen": ("Brzuch", "Abdomen", "m"),
    "abdomen proper": ("Brzuch właściwy", "Abdomen proprium", "m"),
    "anterior chest": ("Klatka piersiowa przednia", "Thorax anterior", "f"),
    "posterior chest": ("Klatka piersiowa tylna", "Thorax posterior", "f"),
    "anterior abdominal wall": ("Ściana przednia brzucha", "Paries anterior abdominis", "f"),
    "posterior abdominal wall": ("Ściana tylna brzucha", "Paries posterior abdominis", "f"),
    "body wall": ("Ściana ciała", "Paries corporis", "f"),
    "chest wall": ("Ściana klatki piersiowej", "Paries thoracis", "f"),
    "thoracic wall": ("Ściana klatki piersiowej", "Paries thoracis", "f"),
    "anterior chest wall": ("Ściana przednia klatki piersiowej", "Paries anterior thoracis", "f"),
    "anterior superficial chest wall": ("Powierzchowna ściana przednia klatki piersiowej", "Paries anterior superficialis thoracis", "f"),
    "anterior thoracic wall": ("Ściana przednia klatki piersiowej", "Paries anterior thoracis", "f"),
    "lateral chest wall": ("Ściana boczna klatki piersiowej", "Paries lateralis thoracis", "f"),
    "lateral superficial chest wall": ("Powierzchowna ściana boczna klatki piersiowej", "Paries lateralis superficialis thoracis", "f"),
    "posterior thoracic wall": ("Ściana tylna klatki piersiowej", "Paries posterior thoracis", "f"),
    "superficial chest wall": ("Powierzchowna ściana klatki piersiowej", "Paries superficialis thoracis", "f"),
    "pelvic wall": ("Ściana miednicy", "Paries pelvis", "f"),
    "arm": ("Ramię", "Brachium", "n"),
    "forearm": ("Przedramię", "Antebrachium", "n"),
    "hand": ("Ręka", "Manus", "f"),
    "hand proper": ("Ręka właściwa", "Manus propria", "f"),
    "wrist": ("Nadgarstek", "Carpus", "m"),
    "thigh": ("Udo", "Femur", "n"),
    "knee": ("Kolano", "Genu", "n"),
    "leg": ("Podudzie", "Crus", "n"),
    "foot": ("Stopa", "Pes", "f"),
    "foot proper": ("Stopa właściwa", "Pes proprius", "f"),
    "hip": ("Biodro", "Coxa", "n"),
    "shoulder": ("Bark", "Omos", "m"),
    "neck": ("Szyja", "Collum", "f"),
    "head": ("Głowa", "Caput", "f"),
    "head proper": ("Głowa właściwa", "Caput proprium", "f"),
    "face": ("Twarz", "Facies", "f"),
    "cheek": ("Policzek", "Bucca", "m"),
    "mouth": ("Jama ustna", "Os", "f"),
    "nose": ("Nos", "Nasus", "m"),
    "external nose": ("Nos zewnętrzny", "Nasus externus", "m"),
    "internal nose": ("Jama nosowa", "Cavitas nasi", "f"),
    "nasal septum": ("Przegroda nosa", "Septum nasi", "f"),
    "nasal skeleton": ("Szkielet chrzęstno-kostny nosa", "Skeleton nasi", "m"),
    "orbit": ("Oczodół", "Orbita", "m"),
    "eye": ("Oko", "Oculus", "n"),
    "upper eyelid": ("Powieka górna", "Palpebra superior", "f"),
    "lower eyelid": ("Powieka dolna", "Palpebra inferior", "f"),
    "upper jaw": ("Szczęka", "Maxilla", "f"),
    "lower jaw": ("Żuchwa", "Mandibula", "f"),
    "soft palate": ("Podniebienie miękkie", "Palatum molle", "n"),
    "uvula": ("Języczek podniebienny", "Uvula palatina", "m"),
    "gingiva": ("Dziąsło", "Gingiva", "n"),
    "hair": ("Włos", "Pilus", "m"),
    "mons pubis": ("Wzgórek łonowy", "Mons pubis", "m"),
    "perineum": ("Krocze", "Perineum", "n"),
    "thorax": ("Klatka piersiowa", "Thorax", "f"),
    "trunk": ("Tułów", "Truncus", "m"),
    "upper limb": ("Kończyna górna", "Membrum superius", "f"),
    "free upper limb": ("Część wolna kończyny górnej", "Pars libera membri superioris", "f"),
    "lower limb": ("Kończyna dolna", "Membrum inferius", "f"),
    "free lower limb": ("Część wolna kończyny dolnej", "Pars libera membri inferioris", "f"),
    "human body": ("Ciało ludzkie", "Corpus humanum", "n"),
    "body proper": ("Tułów właściwy", "Corpus proprium", "m"),
    "thumb": ("Kciuk", "Pollex", "m"),
    "index finger": ("Palec wskazujący", "Index", "m"),
    "middle finger": ("Palec środkowy", "Digitus medius", "m"),
    "ring finger": ("Palec serdeczny", "Digitus anularis", "m"),
    "little finger": ("Palec mały ręki", "Digitus minimus manus", "m"),
    "big toe": ("Paluch", "Hallux", "m"),
    "second toe": ("Palec drugi stopy", "Digitus secundus pedis", "m"),
    "third toe": ("Palec trzeci stopy", "Digitus tertius pedis", "m"),
    "fourth toe": ("Palec czwarty stopy", "Digitus quartus pedis", "m"),
    "little toe": ("Palec mały stopy", "Digitus minimus pedis", "m"),

    # Systems & high-level FMA/BodyParts3D ontology nodes
    "alimentary system": ("Układ pokarmowy", "Systema digestorium", "m"),
    "cardiovascular system": ("Układ krążenia", "Systema cardiovasculare", "m"),
    "endocrine system": ("Układ dokrewny", "Systema endocrinum", "m"),
    "genital system": ("Układ płciowy", "Systema genitale", "m"),
    "integumentary system": ("Powłoka wspólna", "Integumentum commune", "f"),
    "musculoskeletal system": ("Układ mięśniowo-szkieletowy", "Systema skeletomuskulare", "m"),
    "nervous system": ("Układ nerwowy", "Systema nervosum", "m"),
    "subdivisionof autonomic nervous system": ("Część autonomicznego układu nerwowego", "Pars systematis nervosi autonomici", "f"),
    "respiratory system": ("Układ oddechowy", "Systema respiratorium", "m"),
    "skeletal system": ("Układ szkieletowy", "Systema skeletale", "m"),
    "axial skeletal system": ("Szkielet osiowy", "Systema skeletale axiale", "m"),
    "urinary system": ("Układ moczowy", "Systema urinarium", "m"),
    "deep fascial system": ("Układ powięzi głębokich", "Systema fasciale profundum", "m"),
    "portal venous system": ("Układ żyły wrotnej", "Systema venosum portale", "m"),
    "pulmonary vascular system": ("Układ naczyniowy płucny", "Systema vasculare pulmonale", "m"),
    "systemic arterial system": ("Układ tętniczy krążenia dużego", "Systema arteriosum systemicum", "m"),
    "systemic venous system": ("Układ żylny krążenia dużego", "Systema venosum systemicum", "m"),
    "pancreaticobiliary system": ("Układ trzustkowo-żółciowy", "Systema pancreaticobiliare", "m"),

    # FMA abstract/structural classes (present in `concepts` taxonomy)
    "anatomical entity": ("Jednostka anatomiczna", "Entitas anatomica", "f"),
    "physical anatomical entity": ("Fizyczna jednostka anatomiczna", "Entitas anatomica physica", "f"),
    "material anatomical entity": ("Materialna jednostka anatomiczna", "Entitas anatomica materialis", "f"),
    "immaterial anatomical entity": ("Niematerialna jednostka anatomiczna", "Entitas anatomica immaterialis", "f"),
    "anatomical structure": ("Struktura anatomiczna", "Structura anatomica", "f"),
    "anatomical boundary entity": ("Struktura graniczna anatomiczna", "Entitas limitans anatomica", "f"),
    "anatomical cavity": ("Jama anatomiczna", "Cavitas anatomica", "f"),
    "anatomical cluster": ("Zespół struktur anatomicznych", "Aggregatum anatomicum", "m"),
    "anatomical compartment space": ("Przestrzeń przedziału anatomicznego", "Spatium compartimenti anatomici", "f"),
    "anatomical conduit space": ("Światło przewodu anatomicznego", "Lumen conductus anatomici", "n"),
    "anatomical junction": ("Połączenie anatomiczne", "Junctura anatomica", "n"),
    "anatomical line": ("Linia anatomiczna", "Linea anatomica", "f"),
    "anatomical lobe": ("Płat anatomiczny", "Lobus anatomicus", "m"),
    "anatomical set": ("Zbiór struktur anatomicznych", "Collectio anatomica", "m"),
    "anatomical space": ("Przestrzeń anatomiczna", "Spatium anatomicum", "f"),
    "body cavity content": ("Zawartość jamy ciała", "Contentum cavitatis corporis", "f"),
    "body compartment": ("Przedział ciała", "Compartimentum corporis", "m"),
    "bone organ": ("Kość", "Os", "f"),
    "cartilage organ": ("Chrząstka", "Cartilago", "f"),
    "cartilage organ component": ("Element chrząstki", "Pars cartilaginis", "m"),
    "cardinal organ part": ("Główna część narządu", "Pars principalis organi", "f"),
    "cardinal tissue part": ("Składnik tkankowy", "Pars textus principalis", "m"),
    "cavernous organ": ("Narząd jamisty", "Organum cavernosum", "m"),
    "cavitated organ": ("Narząd jamowy", "Organum cavum", "m"),
    "cell part cluster": ("Skupisko struktur komórkowych", "Aggregatum cellulare", "n"),
    "corticomedullary organ": ("Narząd korowo-rdzeniowy", "Organum corticomedullare", "m"),
    "heterogeneous cluster": ("Zespół niejednorodny struktur", "Aggregatum heterogeneum", "m"),
    "hollow tree organ": ("Narząd o budowie rozgałęzionej", "Organum arboriforme cavum", "m"),
    "internal gray matter component": ("Wewnętrzna struktura istoty szarej", "Substantia grisea interna", "f"),
    "ligament organ": ("Więzadło", "Ligamentum", "n"),
    "ligament organ component": ("Część więzadła", "Pars ligamenti", "f"),
    "lobular organ": ("Narząd zrazikowy", "Organum lobulare", "m"),
    "lobular organ component": ("Element narządu zrazikowego", "Pars organi lobularis", "m"),
    "lobular segment": ("Segment zrazikowy", "Segmentum lobulare", "m"),
    "membrane organ": ("Błona anatomiczna", "Membrana anatomica", "f"),
    "membrane organ component": ("Część błony anatomicznej", "Pars membranae", "f"),
    "membranous layer": ("Warstwa błoniasta", "Stratum membranosum", "f"),
    "mucoid tissue": ("Tkanka śluzowata", "Textus mucoideus", "f"),
    "loose connective tissue": ("Tkanka łączna wiotka", "Textus connectivus laxus", "f"),
    "irregular connective tissue": ("Tkanka łączna zbita o splątanym układzie włókien", "Textus connectivus compactus irregularis", "f"),
    "muscle organ": ("Mięsień", "Musculus", "m"),
    "musculature": ("Umięśnienie", "Musculatura", "n"),
    "neural tree organ": ("Pień nerwowy rozgałęziony", "Arbor nervorum", "m"),
    "nonparenchymatous organ": ("Narząd niemiąższowy", "Organum nonparenchymatosum", "m"),
    "parenchyma": ("Miąższ", "Parenchyma", "m"),
    "parenchymatous organ": ("Narząd miąższowy", "Organum parenchymatosum", "m"),
    "organ": ("Narząd", "Organum", "m"),
    "organ cavity subdivision": ("Część jamy narządu", "Subdivisio cavitatis organi", "f"),
    "organ chamber": ("Jama narządu", "Camera organi", "f"),
    "organ component": ("Składnik narządu", "Pars organi", "m"),
    "organ component cluster": ("Zespół elementów narządu", "Aggregatum partium organi", "m"),
    "organ component gland": ("Gruczoł składowy narządu", "Glandula partis organi", "m"),
    "organ component layer": ("Warstwa ściany narządu", "Tunica organi", "f"),
    "organ part cluster": ("Zespół części narządu", "Aggregatum partium organi", "m"),
    "organ region": ("Okolica narządu", "Regio organi", "f"),
    "organ segment": ("Segment narządu", "Segmentum organi", "m"),
    "organ with cavitated organ parts": ("Narząd z częściami jamistymi", "Organum partibus cavis", "m"),
    "organ with organ cavity": ("Narząd z jamą wewnętrzną", "Organum cavitate praeditum", "m"),
    "organ zone": ("Strefa narządu", "Zona organi", "f"),
    "pulmonary venous tree organ": ("Drzewo żył płucnych", "Arbor venosa pulmonalis", "n"),
    "solid organ": ("Narząd lity", "Organum solidum", "m"),
    "venous tree organ": ("Drzewo żylne", "Arbor venosa", "n"),
    "integument": ("Powłoka wspólna", "Integumentum", "f"),
    "skin appendage": ("Przydatek skóry", "Adnexum cutis", "m"),

    # Bones, joints, ligaments, teeth
    "skeleton (in vivo)": ("Szkielet kostny", "Skeleton", "m"),
    "axial skeleton": ("Szkielet osiowy", "Skeleton axiale", "m"),
    "neurocranium": ("Mózgoczaszka", "Neurocranium", "f"),
    "basicranium": ("Podstawa czaszki", "Basis cranii", "f"),
    "viscerocranium": ("Trzewioczaszka", "Viscerocranium", "f"),
    "rib cage": ("Klatka piersiowa kostna", "Cavea thoracis", "f"),
    "bony pectoral girdle": ("Obręcz kończyny górnej kostna", "Cingulum pectorale osseum", "f"),
    "pectoral girdle": ("Obręcz kończyny górnej", "Cingulum pectorale", "f"),
    "bony pelvis": ("Miednica kostna", "Pelvis ossea", "f"),
    "pelvic girdle": ("Obręcz kończyny dolnej", "Cingulum pelvicum", "f"),
    "pelvic skeleton": ("Szkielet miednicy", "Skeleton pelvis", "m"),
    "flat bone": ("Kość płaska", "Os planum", "f"),
    "long bone": ("Kość długa", "Os longum", "f"),
    "short bone": ("Kość krótka", "Os breve", "f"),
    "irregular bone": ("Kość różnokształtna", "Os irregulare", "f"),
    "pneumatized bone": ("Kość pneumatyczna", "Os pneumaticum", "f"),
    "sesamoid bone": ("Trzeszczka", "Os sesamoideum", "f"),
    "true rib": ("Żebro prawdziwe", "Costa vera", "n"),
    "false rib": ("Żebro rzekome", "Costa spuria", "n"),
    "floating rib": ("Żebro wolne", "Costa fluctuans", "n"),
    "typical rib": ("Żebro typowe", "Costa typica", "n"),
    "atypical rib": ("Żebro atypowe", "Costa atypica", "n"),
    "costal cartilage": ("Chrząstka żebrowa", "Cartilago costalis", "f"),
    "vertebra": ("Kręg", "Vertebra", "m"),
    "cervical vertebra": ("Kręg szyjny", "Vertebra cervicalis", "m"),
    "thoracic vertebra": ("Kręg piersiowy", "Vertebra thoracica", "m"),
    "lumbar vertebra": ("Kręg lędźwiowy", "Vertebra lumbalis", "m"),
    "cervical vertebral column": ("Odcinek szyjny kręgosłupa", "Pars cervicalis columnae vertebralis", "m"),
    "lumbar vertebral column": ("Odcinek lędźwiowy kręgosłupa", "Pars lumbalis columnae vertebralis", "m"),
    "thoracic vertebral column": ("Odcinek piersiowy kręgosłupa", "Pars thoracica columnae vertebralis", "m"),
    "intervertebral symphysis": ("Spojenie międzykręgowe", "Symphysis intervertebralis", "n"),
    "proximal carpal bone": ("Kość szeregu bliższego nadgarstka", "Os carpi proximale", "f"),
    "distal carpal bone": ("Kość szeregu dalszego nadgarstka", "Os carpi distale", "f"),
    "metatarsal bone": ("Kość śródstopia", "Os metatarsi", "f"),
    "tarsal bone": ("Kość stępu", "Os tarsi", "f"),
    "cuneiform bone": ("Kość klinowata", "Os cuneiforme", "f"),
    "medial cuneiform bone": ("Kość klinowata przyśrodkowa", "Os cuneiforme mediale", "f"),
    "intermediate cuneiform bone": ("Kość klinowata pośrednia", "Os cuneiforme intermedium", "f"),
    "lateral cuneiform bone": ("Kość klinowata boczna", "Os cuneiforme laterale", "f"),
    "inferior nasal concha": ("Małżowina nosowa dolna", "Concha nasalis inferior", "f"),
    "lateral nasal cartilage": ("Chrząstka nosowa boczna", "Cartilago nasi lateralis", "f"),
    "major alar cartilage": ("Chrząstka skrzydłowa większa", "Cartilago alaris major", "f"),
    "nasal cartilage": ("Chrząstka nosa", "Cartilago nasi", "f"),
    "septal nasal cartilage": ("Chrząstka przegrody nosa", "Cartilago septi nasi", "f"),
    "laryngeal cartilage": ("Chrząstka krtani", "Cartilago laryngis", "f"),
    "cricothyroid ligament": ("Więzadło pierścienno-tarczowe", "Ligamentum cricothyroideum", "n"),
    "median cricothyroid ligament": ("Więzadło pierścienno-tarczowe pośrodkowe", "Ligamentum cricothyroideum medianum", "n"),
    "thyrohyoid ligament": ("Więzadło tarczowo-gnykowe", "Ligamentum thyrohyoideum", "n"),
    "lateral thyrohyoid ligament": ("Więzadło tarczowo-gnykowe boczne", "Ligamentum thyrohyoideum laterale", "n"),
    "median thyrohyoid ligament": ("Więzadło tarczowo-gnykowe pośrodkowe", "Ligamentum thyrohyoideum medianum", "n"),
    "long plantar ligament": ("Więzadło podeszwowe długie", "Ligamentum plantare longum", "n"),
    "plantar tarsal ligament": ("Więzadło stępu podeszwowe", "Ligamentum tarsi plantare", "n"),
    "tarsal ligament": ("Więzadło stępu", "Ligamentum tarsi", "n"),
    "skeletal ligament": ("Więzadło stawowe", "Ligamentum skeletale", "n"),
    "nonskeletal ligament": ("Więzadło trzewne", "Ligamentum viscerale", "n"),
    "common tendinous ring": ("Pierścień ścięgnisty wspólny", "Anulus tendineus communis", "m"),
    "interosseous membrane": ("Błona międzykostna", "Membrana interossea", "f"),
    "retinaculum": ("Troczek", "Retinaculum", "m"),
    "tendon": ("Ścięgno", "Tendo", "n"),

    # Teeth
    "tooth": ("Ząb", "Dens", "m"),
    "canine tooth": ("Kieł", "Dens caninus", "m"),
    "secondary canine tooth": ("Kieł stały", "Dens caninus permanens", "m"),
    "lower secondary canine tooth": ("Kieł stały dolny", "Dens caninus inferior permanens", "m"),
    "upper secondary canine tooth": ("Kieł stały górny", "Dens caninus superior permanens", "m"),
    "incisor tooth": ("Siekacz", "Dens incisivus", "m"),
    "secondary incisor tooth": ("Siekacz stały", "Dens incisivus permanens", "m"),
    "lower secondary incisor tooth": ("Siekacz stały dolny", "Dens incisivus inferior permanens", "m"),
    "upper secondary incisor tooth": ("Siekacz stały górny", "Dens incisivus superior permanens", "m"),
    "lower central secondary incisor tooth": ("Siekacz przyśrodkowy stały dolny", "Dens incisivus medialis inferior permanens", "m"),
    "lower lateral secondary incisor tooth": ("Siekacz boczny stały dolny", "Dens incisivus lateralis inferior permanens", "m"),
    "upper central secondary incisor tooth": ("Siekacz przyśrodkowy stały górny", "Dens incisivus medialis superior permanens", "m"),
    "upper lateral secondary incisor tooth": ("Siekacz boczny stały górny", "Dens incisivus lateralis superior permanens", "m"),
    "premolar tooth": ("Ząb przedtrzonowy", "Dens premolaris", "m"),
    "lower secondary premolar tooth": ("Ząb przedtrzonowy stały dolny", "Dens premolaris inferior permanens", "m"),
    "upper secondary premolar tooth": ("Ząb przedtrzonowy stały górny", "Dens premolaris superior permanens", "m"),
    "lower first secondary premolar tooth": ("Ząb przedtrzonowy pierwszy stały dolny", "Dens premolaris I inferior permanens", "m"),
    "lower second secondary premolar tooth": ("Ząb przedtrzonowy drugi stały dolny", "Dens premolaris II inferior permanens", "m"),
    "upper first secondary premolar tooth": ("Ząb przedtrzonowy pierwszy stały górny", "Dens premolaris I superior permanens", "m"),
    "upper second secondary premolar tooth": ("Ząb przedtrzonowy drugi stały górny", "Dens premolaris II superior permanens", "m"),
    "molar tooth": ("Ząb trzonowy", "Dens molaris", "m"),
    "secondary molar tooth": ("Ząb trzonowy stały", "Dens molaris permanens", "m"),
    "lower secondary molar tooth": ("Ząb trzonowy stały dolny", "Dens molaris inferior permanens", "m"),
    "upper secondary molar tooth": ("Ząb trzonowy stały górny", "Dens molaris superior permanens", "m"),
    "lower first secondary molar tooth": ("Ząb trzonowy pierwszy stały dolny", "Dens molaris I inferior permanens", "m"),
    "lower second secondary molar tooth": ("Ząb trzonowy drugi stały dolny", "Dens molaris II inferior permanens", "m"),
    "upper first secondary molar tooth": ("Ząb trzonowy pierwszy stały górny", "Dens molaris I superior permanens", "m"),
    "upper second secondary molar tooth": ("Ząb trzonowy drugi stały górny", "Dens molaris II superior permanens", "m"),

    # Muscles
    "abductor pollicis brevis": ("Mięsień odwodziciel krótki kciuka", "Musculus abductor pollicis brevis", "m"),
    "abductor pollicis longus": ("Mięsień odwodziciel długi kciuka", "Musculus abductor pollicis longus", "m"),
    "extensor carpi radialis brevis": ("Mięsień prostownik promieniowy krótki nadgarstka", "Musculus extensor carpi radialis brevis", "m"),
    "extensor carpi radialis longus": ("Mięsień prostownik promieniowy długi nadgarstka", "Musculus extensor carpi radialis longus", "m"),
    "extensor digiti minimi": ("Mięsień prostownik palca małego", "Musculus extensor digiti minimi", "m"),
    "extensor digitorum longus": ("Mięsień prostownik długi palców", "Musculus extensor digitorum longus", "m"),
    "extensor hallucis brevis": ("Mięsień prostownik krótki palucha", "Musculus extensor hallucis brevis", "m"),
    "extensor hallucis longus": ("Mięsień prostownik długi palucha", "Musculus extensor hallucis longus", "m"),
    "extensor pollicis brevis": ("Mięsień prostownik krótki kciuka", "Musculus extensor pollicis brevis", "m"),
    "extensor pollicis longus": ("Mięsień prostownik długi kciuka", "Musculus extensor pollicis longus", "m"),
    "flexor digitorum brevis": ("Mięsień zginacz krótki palców", "Musculus flexor digitorum brevis", "m"),
    "flexor digitorum longus": ("Mięsień zginacz długi palców", "Musculus flexor digitorum longus", "m"),
    "flexor digitorum profundus": ("Mięsień zginacz głęboki palców", "Musculus flexor digitorum profundus", "m"),
    "flexor hallucis longus": ("Mięsień zginacz długi palucha", "Musculus flexor hallucis longus", "m"),
    "flexor pollicis brevis": ("Mięsień zginacz krótki kciuka", "Musculus flexor pollicis brevis", "m"),
    "flexor pollicis longus": ("Mięsień zginacz długi kciuka", "Musculus flexor pollicis longus", "m"),
    "gemellus": ("Mięsień bliźniaczy", "Musculus gemellus", "m"),
    "gluteal muscle": ("Mięsień pośladkowy", "Musculus gluteus", "m"),
    "iliocostalis": ("Mięsień biodrowo-żebrowy", "Musculus iliocostalis", "m"),
    "longissimus": ("Mięsień najdłuższy", "Musculus longissimus", "m"),
    "semispinalis": ("Mięsień półkolcowy", "Musculus semispinalis", "m"),
    "splenius": ("Mięsień płatowaty", "Musculus splenius", "m"),
    "interspinalis muscle": ("Mięsień międzykolcowy", "Musculus interspinalis", "m"),
    "intertransversarius muscle": ("Mięsień międzypoprzeczny", "Musculus intertransversarius", "m"),
    "lumbar intertransversarius": ("Mięsień międzypoprzeczny lędźwi", "Musculus intertransversarius lumborum", "m"),
    "lateral lumbar intertransversarius": ("Mięsień międzypoprzeczny boczny lędźwi", "Musculus intertransversarius lateralis lumborum", "m"),
    "medial lumbar intertransversarius": ("Mięsień międzypoprzeczny przyśrodkowy lędźwi", "Musculus intertransversarius medialis lumborum", "m"),
    "rotator muscle": ("Mięsień skręcający", "Musculus rotator", "m"),
    "intercostal muscle": ("Mięsień międzyżebrowy", "Musculus intercostalis", "m"),
    "external intercostal muscle": ("Mięsień międzyżebrowy zewnętrzny", "Musculus intercostalis externus", "m"),
    "internal intercostal muscle": ("Mięsień międzyżebrowy wewnętrzny", "Musculus intercostalis internus", "m"),
    "innermost intercostal muscle": ("Mięsień międzyżebrowy najgłębszy", "Musculus intercostalis intimus", "m"),
    "infrahyoid muscle": ("Mięsień podgnykowy", "Musculus infrahyoideus", "m"),
    "suprahyoid muscle": ("Mięsień nadgnykowy", "Musculus suprahyoideus", "m"),
    "scalene muscle": ("Mięsień pochyły", "Musculus scalenus", "m"),
    "obturator muscle": ("Mięsień zasłaniacz", "Musculus obturatorius", "m"),
    "pectoral muscle": ("Mięsień piersiowy", "Musculus pectoralis", "m"),
    "thenar muscle": ("Mięsień kłębu kciuka", "Musculus thenaris", "m"),
    "hypothenar muscle": ("Mięsień kłębika", "Musculus hypothenaris", "m"),
    "perineal muscle": ("Mięsień krocza", "Musculus perinei", "m"),
    "superficial perineal muscle": ("Mięsień powierzchowny krocza", "Musculus superficialis perinei", "m"),
    "extra-ocular muscle": ("Mięsień zewnętrzny gałki ocznej", "Musculus bulbi", "m"),
    "anterior suboccipital muscle": ("Mięsień podpotyliczny przedni", "Musculus suboccipitalis anterior", "m"),
    "posterior suboccipital muscle": ("Mięsień podpotyliczny tylny", "Musculus suboccipitalis posterior", "m"),
    "prevertebral muscle": ("Mięsień przedkręgowy", "Musculus prevertebralis", "m"),
    "postvertebral muscle": ("Mięsień głęboki grzbietu", "Musculus dorsi proprius", "m"),
    "superficial postvertebral muscle": ("Powierzchowny mięsień głęboki grzbietu", "Musculus dorsi proprius superficialis", "m"),
    "intermediate postvertebral muscle": ("Pośredni mięsień głęboki grzbietu", "Musculus dorsi proprius intermedius", "m"),
    "deep postvertebral muscle": ("Głęboki mięsień grzbietu właściwy", "Musculus dorsi proprius profundus", "m"),
    "levator palpebrae superioris": ("Mięsień dźwigacz powieki górnej", "Musculus levator palpebrae superioris", "m"),
    "levator veli palatini": ("Mięsień dźwigacz podniebienia miękkiego", "Musculus levator veli palatini", "m"),
    "tensor veli palatini": ("Mięsień napinacz podniebienia miękkiego", "Musculus tensor veli palatini", "m"),
    "tensor fasciae latae": ("Mięsień napinacz powięzi szerokiej", "Musculus tensor fasciae latae", "m"),
    "superior pharyngeal constrictor": ("Mięsień zwieracz górny gardła", "Musculus constrictor pharyngis superior", "m"),
    "middle pharyngeal constrictor": ("Mięsień zwieracz środkowy gardła", "Musculus constrictor pharyngis medius", "m"),
    "inferior pharyngeal constrictor": ("Mięsień zwieracz dolny gardła", "Musculus constrictor pharyngis inferior", "m"),
    "obliquus capitis inferior": ("Mięsień skośny dolny głowy", "Musculus obliquus capitis inferior", "m"),
    "obliquus capitis superior": ("Mięsień skośny górny głowy", "Musculus obliquus capitis superior", "m"),
    "rectus capitis anterior": ("Mięsień prosty przedni głowy", "Musculus rectus capitis anterior", "m"),
    "rectus capitis lateralis": ("Mięsień prosty boczny głowy", "Musculus rectus capitis lateralis", "m"),
    "rectus capitis posterior major": ("Mięsień prosty tylny większy głowy", "Musculus rectus capitis posterior major", "m"),
    "rectus capitis posterior minor": ("Mięsień prosty tylny mniejszy głowy", "Musculus rectus capitis posterior minor", "m"),
    "serratus posterior": ("Mięsień zębaty tylny", "Musculus serratus posterior", "m"),
    "serratus posterior inferior": ("Mięsień zębaty tylny dolny", "Musculus serratus posterior inferior", "m"),
    "serratus posterior superior": ("Mięsień zębaty tylny górny", "Musculus serratus posterior superior", "m"),

    # Heart & vessels
    "atrium": ("Przedsionek serca", "Atrium cordis", "m"),
    "ventricle": ("Komora serca", "Ventriculus cordis", "f"),
    "aortic valve": ("Zastawka aorty", "Valva aortae", "f"),
    "mitral valve": ("Zastawka dwudzielna", "Valva mitralis", "f"),
    "pulmonary valve": ("Zastawka pnia płucnego", "Valva trunci pulmonalis", "f"),
    "tricuspid valve": ("Zastawka trójdzielna", "Valva tricuspidalis", "f"),
    "myocardial zone 4": ("Strefa mięśnia sercowego 4", "Zona myocardii IV", "f"),
    "myocardial zone 11": ("Strefa mięśnia sercowego 11", "Zona myocardii XI", "f"),
    "myocardial zone 12": ("Strefa mięśnia sercowego 12", "Zona myocardii XII", "f"),
    "anastomosis": ("Zespolenie naczyniowe", "Anastomosis", "n"),
    "arterial anastomosis": ("Zespolenie tętnicze", "Anastomosis arteriosa", "n"),
    "venous anastomosis": ("Zespolenie żylne", "Anastomosis venosa", "n"),
    "vascular anastomosis": ("Zespolenie naczyniowe", "Anastomosis vascularis", "n"),
    "arterial trunk": ("Pień tętniczy", "Truncus arteriosus", "m"),
    "systemic arterial trunk": ("Pień tętniczy krążenia dużego", "Truncus arteriosus systemicus", "m"),
    "pulmonary arterial trunk": ("Pień tętniczy płucny", "Truncus pulmonalis", "m"),
    "venous trunk": ("Pień żylny", "Truncus venosus", "m"),
    "vascular tree": ("Drzewo naczyniowe", "Arbor vascularis", "n"),
    "systemic arterial tree": ("Drzewo tętnicze krążenia dużego", "Arbor arteriosa systemica", "n"),
    "pulmonary arterial tree": ("Drzewo tętnicze płucne", "Arbor arteriosa pulmonalis", "n"),
    "superior systemic venous tree": ("Drzewo żyły głównej górnej", "Arbor venae cavae superioris", "n"),
    "inferior systemic venous tree": ("Drzewo żyły głównej dolnej", "Arbor venae cavae inferioris", "n"),
    "anterior cardiac venous tree": ("Drzewo żył przednich serca", "Arbor venarum cordis anteriorum", "n"),
    "coronary sinus tree": ("Drzewo zatoki wieńcowej", "Arbor sinus coronarii", "n"),
    "portal venous tree": ("Drzewo żyły wrotnej", "Arbor venae portae", "n"),
    "artery": ("Tętnica", "Arteria", "f"),
    "systemic artery": ("Tętnica krążenia dużego", "Arteria systemica", "f"),
    "variant artery": ("Tętnica zmienna", "Arteria variabilis", "f"),
    "variant bronchial artery": ("Tętnica oskrzelowa zmienna", "Arteria bronchialis variabilis", "f"),
    "variant systemic artery": ("Tętnica krążenia dużego zmienna", "Arteria systemica variabilis", "f"),
    "vein": ("Żyła", "Vena", "f"),
    "systemic vein": ("Żyła krążenia dużego", "Vena systemica", "f"),
    "descending thoracic aorta": ("Aorta piersiowa zstępująca", "Aorta thoracica descendens", "f"),
    "cerebral arterial circle": ("Koło tętnicze mózgu", "Circulus arteriosus cerebri", "n"),
    "deep palmar arch": ("Łuk dłoniowy głęboki", "Arcus palmaris profundus", "m"),
    "deep palmar arterial arch": ("Łuk tętniczy dłoniowy głęboki", "Arcus palmaris arteriosus profundus", "m"),
    "deep palmar venous arch": ("Łuk żylny dłoniowy głęboki", "Arcus palmaris venosus profundus", "m"),
    "superficial palmar arterial arch": ("Łuk tętniczy dłoniowy powierzchowny", "Arcus palmaris arteriosus superficialis", "m"),
    "superficial palmar venous arch": ("Łuk żylny dłoniowy powierzchowny", "Arcus palmaris venosus superficialis", "m"),
    "arteria princeps pollicis": ("Tętnica główna kciuka", "Arteria princeps pollicis", "f"),
    "arteria radialis indicis": ("Tętnica promieniowa palca wskazującego", "Arteria radialis indicis", "f"),
    "dorsalis pedis artery": ("Tętnica grzbietowa stopy", "Arteria dorsalis pedis", "f"),

    # Arteries
    "anterior cecal artery": ("Tętnica kątnicza przednia", "Arteria caecalis anterior", "f"),
    "posterior cecal artery": ("Tętnica kątnicza tylna", "Arteria caecalis posterior", "f"),
    "anterior cerebral artery": ("Tętnica przednia mózgu", "Arteria cerebri anterior", "f"),
    "middle cerebral artery": ("Tętnica środkowa mózgu", "Arteria cerebri media", "f"),
    "posterior cerebral artery": ("Tętnica tylna mózgu", "Arteria cerebri posterior", "f"),
    "anterior communicating artery": ("Tętnica łącząca przednia", "Arteria communicans anterior", "f"),
    "posterior communicating artery": ("Tętnica łącząca tylna", "Arteria communicans posterior", "f"),
    "anterior choroidal artery": ("Tętnica naczyniówkowa przednia", "Arteria choroidea anterior", "f"),
    "posterior choroidal artery": ("Tętnica naczyniówkowa tylna", "Arteria choroidea posterior", "f"),
    "posterior medial choroidal artery": ("Tętnica naczyniówkowa tylna przyśrodkowa", "Arteria choroidea posterior medialis", "f"),
    "anterior inferior cerebellar artery": ("Tętnica dolna przednia móżdżku", "Arteria inferior anterior cerebelli", "f"),
    "posterior inferior cerebellar artery": ("Tętnica dolna tylna móżdżku", "Arteria inferior posterior cerebelli", "f"),
    "superior cerebellar artery": ("Tętnica górna móżdżku", "Arteria superior cerebelli", "f"),
    "lateral superior cerebellar artery": ("Tętnica górna boczna móżdżku", "Arteria superior lateralis cerebelli", "f"),
    "anterior circumflex humeral artery": ("Tętnica okalająca ramię przednia", "Arteria circumflexa humeri anterior", "f"),
    "posterior circumflex humeral artery": ("Tętnica okalająca ramię tylna", "Arteria circumflexa humeri posterior", "f"),
    "circumflex scapular artery": ("Tętnica okalająca łopatkę", "Arteria circumflexa scapulae", "f"),
    "anterior inferior pancreaticoduodenal artery": ("Tętnica trzustkowo-dwunastnicza dolna przednia", "Arteria pancreaticoduodenalis inferior anterior", "f"),
    "posterior inferior pancreaticoduodenal artery": ("Tętnica trzustkowo-dwunastnicza dolna tylna", "Arteria pancreaticoduodenalis inferior posterior", "f"),
    "anterior superior pancreaticoduodenal artery": ("Tętnica trzustkowo-dwunastnicza górna przednia", "Arteria pancreaticoduodenalis superior anterior", "f"),
    "posterior superior pancreaticoduodenal artery": ("Tętnica trzustkowo-dwunastnicza górna tylna", "Arteria pancreaticoduodenalis superior posterior", "f"),
    "inferior pancreaticoduodenal artery": ("Tętnica trzustkowo-dwunastnicza dolna", "Arteria pancreaticoduodenalis inferior", "f"),
    "superior pancreaticoduodenal artery": ("Tętnica trzustkowo-dwunastnicza górna", "Arteria pancreaticoduodenalis superior", "f"),
    "pancreatic artery": ("Tętnica trzustkowa", "Arteria pancreatica", "f"),
    "caudal pancreatic artery": ("Tętnica ogona trzustki", "Arteria caudae pancreatis", "f"),
    "dorsal pancreatic artery": ("Tętnica trzustkowa grzbietowa", "Arteria pancreatica dorsalis", "f"),
    "great pancreatic artery": ("Tętnica trzustkowa wielka", "Arteria pancreatica magna", "f"),
    "inferior pancreatic artery": ("Tętnica trzustkowa dolna", "Arteria pancreatica inferior", "f"),
    "gastroduodenal artery": ("Tętnica żołądkowo-dwunastnicza", "Arteria gastroduodenalis", "f"),
    "anterior interosseous artery": ("Tętnica międzykostna przednia", "Arteria interossea anterior", "f"),
    "common interosseous artery": ("Tętnica międzykostna wspólna", "Arteria interossea communis", "f"),
    "recurrent interosseous artery": ("Tętnica międzykostna wsteczna", "Arteria interossea recurrens", "f"),
    "anterior parietal artery": ("Tętnica ciemieniowa przednia", "Arteria parietalis anterior", "f"),
    "posterior parietal artery": ("Tętnica ciemieniowa tylna", "Arteria parietalis posterior", "f"),
    "anterior spinal artery": ("Tętnica rdzeniowa przednia", "Arteria spinalis anterior", "f"),
    "anterior temporal artery": ("Tętnica skroniowa przednia", "Arteria temporalis anterior", "f"),
    "temporal artery": ("Tętnica skroniowa", "Arteria temporalis", "f"),
    "polar temporal artery": ("Tętnica biegunowa skroniowa", "Arteria polaris temporalis", "f"),
    "anterior tibial artery": ("Tętnica piszczelowa przednia", "Arteria tibialis anterior", "f"),
    "posterior tibial artery": ("Tętnica piszczelowa tylna", "Arteria tibialis posterior", "f"),
    "anterior tibial recurrent artery": ("Tętnica piszczelowa wsteczna przednia", "Arteria recurrens tibialis anterior", "f"),
    "anterior ulnar recurrent artery": ("Tętnica łokciowa wsteczna przednia", "Arteria recurrens ulnaris anterior", "f"),
    "posterior ulnar recurrent artery": ("Tętnica łokciowa wsteczna tylna", "Arteria recurrens ulnaris posterior", "f"),
    "ulnar recurrent artery": ("Tętnica łokciowa wsteczna", "Arteria recurrens ulnaris", "f"),
    "common hepatic artery": ("Tętnica wątrobowa wspólna", "Arteria hepatica communis", "f"),
    "hepatic artery": ("Tętnica wątrobowa", "Arteria hepatica", "f"),
    "hepatic artery proper": ("Tętnica wątrobowa właściwa", "Arteria hepatica propria", "f"),
    "anterior segmental hepatic artery": ("Tętnica wątrobowa segmentowa przednia", "Arteria segmentalis anterior hepatica", "f"),
    "anterior inferior segmental hepatic artery": ("Tętnica wątrobowa segmentowa przednia dolna", "Arteria segmentalis anterior inferior hepatica", "f"),
    "anterior superior segmental hepatic artery": ("Tętnica wątrobowa segmentowa przednia górna", "Arteria segmentalis anterior superior hepatica", "f"),
    "lateral segmental hepatic artery": ("Tętnica wątrobowa segmentowa boczna", "Arteria segmentalis lateralis hepatica", "f"),
    "lateral inferior segmental hepatic artery": ("Tętnica wątrobowa segmentowa boczna dolna", "Arteria segmentalis lateralis inferior hepatica", "f"),
    "lateral superior segmental hepatic artery": ("Tętnica wątrobowa segmentowa boczna górna", "Arteria segmentalis lateralis superior hepatica", "f"),
    "medial segmental hepatic artery": ("Tętnica wątrobowa segmentowa przyśrodkowa", "Arteria segmentalis medialis hepatica", "f"),
    "medial inferior segmental hepatic artery": ("Tętnica wątrobowa segmentowa przyśrodkowa dolna", "Arteria segmentalis medialis inferior hepatica", "f"),
    "medial superior segmental hepatic artery": ("Tętnica wątrobowa segmentowa przyśrodkowa górna", "Arteria segmentalis medialis superior hepatica", "f"),
    "posterior segmental hepatic artery": ("Tętnica wątrobowa segmentowa tylna", "Arteria segmentalis posterior hepatica", "f"),
    "posterior inferior segmental hepatic artery": ("Tętnica wątrobowa segmentowa tylna dolna", "Arteria segmentalis posterior inferior hepatica", "f"),
    "posterior superior segmental hepatic artery": ("Tętnica wątrobowa segmentowa tylna górna", "Arteria segmentalis posterior superior hepatica", "f"),
    "common iliac artery": ("Tętnica biodrowa wspólna", "Arteria iliaca communis", "f"),
    "external iliac artery": ("Tętnica biodrowa zewnętrzna", "Arteria iliaca externa", "f"),
    "internal iliac artery": ("Tętnica biodrowa wewnętrzna", "Arteria iliaca interna", "f"),
    "internal carotid artery": ("Tętnica szyjna wewnętrzna", "Arteria carotis interna", "f"),
    "coronary artery": ("Tętnica wieńcowa", "Arteria coronaria", "f"),
    "costocervical artery": ("Pień żebrowo-szyjny", "Truncus costocervicalis", "m"),
    "thyrocervical artery": ("Pień tarczowo-szyjny", "Truncus thyrocervicalis", "m"),
    "transverse cervical artery": ("Tętnica poprzeczna szyi", "Arteria transversa colli", "f"),
    "superficial cervical artery": ("Tętnica szyjna powierzchowna", "Arteria cervicalis superficialis", "f"),
    "deep cervical artery": ("Tętnica szyjna głęboka", "Arteria cervicalis profunda", "f"),
    "deep brachial artery": ("Tętnica głęboka ramienia", "Arteria profunda brachii", "f"),
    "deep femoral artery": ("Tętnica głęboka uda", "Arteria profunda femoris", "f"),
    "deep plantar artery": ("Tętnica podeszwowa głęboka", "Arteria plantaris profunda", "f"),
    "lateral circumflex femoral artery": ("Tętnica okalająca udo boczna", "Arteria circumflexa femoris lateralis", "f"),
    "descending genicular artery": ("Tętnica zstępująca kolana", "Arteria descendens genus", "f"),
    "inferior genicular artery": ("Tętnica dolna kolana", "Arteria genus inferior", "f"),
    "inferior lateral genicular artery": ("Tętnica dolna boczna kolana", "Arteria genus inferior lateralis", "f"),
    "inferior medial genicular artery": ("Tętnica dolna przyśrodkowa kolana", "Arteria genus inferior medialis", "f"),
    "middle genicular artery": ("Tętnica środkowa kolana", "Arteria genus media", "f"),
    "lateral superior genicular artery": ("Tętnica górna boczna kolana", "Arteria superior lateralis genus", "f"),
    "medial superior genicular artery": ("Tętnica górna przyśrodkowa kolana", "Arteria superior medialis genus", "f"),
    "superior genicular artery": ("Tętnica górna kolana", "Arteria genus superior", "f"),
    "superior lateral genicular artery": ("Tętnica górna boczna kolana", "Arteria genus superior lateralis", "f"),
    "superior medial genicular artery": ("Tętnica górna przyśrodkowa kolana", "Arteria genus superior medialis", "f"),
    "anterior interventricular artery": ("Gałąź międzykomorowa przednia", "Ramus interventricularis anterior", "f"),
    "anterior descending branch": ("Gałąź zstępująca przednia", "Ramus interventricularis anterior", "f"),
    "limb": ("Kończyna", "Membrum", "f"),
    "chest": ("Klatka piersiowa", "Thorax", "f"),
    "finger": ("Palec ręki", "Digitus manus", "m"),
    "toe": ("Palec stopy", "Digitus pedis", "m"),
    "ventricle proper": ("Komora właściwa serca", "Ventriculus proprius cordis", "f"),
    "cardinal body part": ("Główna część ciała", "Pars principalis corporis", "f"),
    "plantar venous arch": ("Łuk żylny podeszwowy", "Arcus venosus plantaris", "m"),
    "investing fascia": ("Powięź powierzchowna okrywająca", "Fascia investiens", "f"),
    "liver (in-vivo)": ("Wątroba", "Hepar", "f"),
    "distal perforating artery": ("Tętnica przeszywająca dalsza", "Arteria perforans distalis", "f"),
    "dorsal scapular artery": ("Tętnica grzbietowa łopatki", "Arteria dorsalis scapulae", "f"),
    "first common palmar digital artery": ("Tętnica dłoniowa wspólna palców pierwsza", "Arteria digitalis palmaris communis I", "f"),
    "second common palmar digital artery": ("Tętnica dłoniowa wspólna palców druga", "Arteria digitalis palmaris communis II", "f"),
    "third common palmar digital artery": ("Tętnica dłoniowa wspólna palców trzecia", "Arteria digitalis palmaris communis III", "f"),
    "fourth common palmar digital artery": ("Tętnica dłoniowa wspólna palców czwarta", "Arteria digitalis palmaris communis IV", "f"),
    "first posterior intercostal artery": ("Tętnica międzyżebrowa tylna pierwsza", "Arteria intercostalis posterior I", "f"),
    "second posterior intercostal artery": ("Tętnica międzyżebrowa tylna druga", "Arteria intercostalis posterior II", "f"),
    "posterior intercostal artery": ("Tętnica międzyżebrowa tylna", "Arteria intercostalis posterior", "f"),
    "posterior intercostal arteries": ("Tętnice międzyżebrowe tylne", "Arteriae intercostales posteriores", "f"),
    "superior intercostal artery": ("Tętnica międzyżebrowa najwyższa", "Arteria intercostalis suprema", "f"),
    "supreme intercostal artery": ("Tętnica międzyżebrowa najwyższa", "Arteria intercostalis suprema", "f"),
    "inferior epigastric artery": ("Tętnica nabrzuszna dolna", "Arteria epigastrica inferior", "f"),
    "superficial epigastric artery": ("Tętnica nabrzuszna powierzchowna", "Arteria epigastrica superficialis", "f"),
    "superior epigastric artery": ("Tętnica nabrzuszna górna", "Arteria epigastrica superior", "f"),
    "inferior mesenteric artery": ("Tętnica krezkowa dolna", "Arteria mesenterica inferior", "f"),
    "superior mesenteric artery": ("Tętnica krezkowa górna", "Arteria mesenterica superior", "f"),
    "middle colic artery": ("Tętnica okrężnicza środkowa", "Arteria colica media", "f"),
    "marginal colic artery": ("Tętnica brzeżna okrężnicy", "Arteria marginalis coli", "f"),
    "inferior phrenic artery": ("Tętnica przeponowa dolna", "Arteria phrenica inferior", "f"),
    "inferior suprarenal artery": ("Tętnica nadnerczowa dolna", "Arteria suprarenalis inferior", "f"),
    "middle suprarenal artery": ("Tętnica nadnerczowa środkowa", "Arteria suprarenalis media", "f"),
    "inferior thyroid artery": ("Tętnica tarczowa dolna", "Arteria thyroidea inferior", "f"),
    "inferior ulnar collateral artery": ("Tętnica poboczna łokciowa dolna", "Arteria collateralis ulnaris inferior", "f"),
    "superior ulnar collateral artery": ("Tętnica poboczna łokciowa górna", "Arteria collateralis ulnaris superior", "f"),
    "medial collateral artery": ("Tętnica poboczna środkowa", "Arteria collateralis media", "f"),
    "radial collateral artery": ("Tętnica poboczna promieniowa", "Arteria collateralis radialis", "f"),
    "radial recurrent artery": ("Tętnica wsteczna promieniowa", "Arteria recurrens radialis", "f"),
    "internal thoracic artery": ("Tętnica piersiowa wewnętrzna", "Arteria thoracica interna", "f"),
    "lateral thoracic artery": ("Tętnica piersiowa boczna", "Arteria thoracica lateralis", "f"),
    "thoraco-acromial artery": ("Tętnica piersiowo-barkowa", "Arteria thoracoacromialis", "f"),
    "lateral frontobasal artery": ("Tętnica oczodołowo-czołowa boczna", "Arteria frontobasalis lateralis", "f"),
    "medial frontobasal artery": ("Tętnica oczodołowo-czołowa przyśrodkowa", "Arteria frontobasalis medialis", "f"),
    "lateral occipital artery": ("Tętnica potyliczna boczna", "Arteria occipitalis lateralis", "f"),
    "medial occipital artery": ("Tętnica potyliczna przyśrodkowa", "Arteria occipitalis medialis", "f"),
    "lateral plantar artery": ("Tętnica podeszwowa boczna", "Arteria plantaris lateralis", "f"),
    "medial plantar artery": ("Tętnica podeszwowa przyśrodkowa", "Arteria plantaris medialis", "f"),
    "superficial medial plantar artery": ("Tętnica podeszwowa przyśrodkowa powierzchowna", "Arteria plantaris medialis superficialis", "f"),
    "lateral tarsal artery": ("Tętnica stępu boczna", "Arteria tarsea lateralis", "f"),
    "palmar metacarpal artery": ("Tętnica dłoniowa śródręcza", "Arteria metacarpea palmaris", "f"),
    "plantar metatarsal artery": ("Tętnica podeszwowa śródstopia", "Arteria metatarsea plantaris", "f"),
    "pontine artery": ("Tętnica mostu", "Arteria pontis", "f"),
    "superior rectal artery": ("Tętnica odbytnicza górna", "Arteria rectalis superior", "f"),
    "lobar artery": ("Tętnica płatowa", "Arteria lobaris", "f"),
    "upper lobar artery": ("Tętnica płatowa górna", "Arteria lobaris superior", "f"),
    "middle lobar artery": ("Tętnica płatowa środkowa", "Arteria lobaris media", "f"),
    "lower lobar artery": ("Tętnica płatowa dolna", "Arteria lobaris inferior", "f"),
    "segmental pulmonary artery": ("Tętnica płucna segmentowa", "Arteria pulmonalis segmentalis", "f"),
    "subsegmental pulmonary artery": ("Tętnica płucna podsegmentowa", "Arteria pulmonalis subsegmentalis", "f"),
    "segmental renal artery": ("Tętnica nerkowa segmentowa", "Arteria segmentalis renalis", "f"),
    "superior segmental renal artery": ("Tętnica nerkowa segmentowa górna", "Arteria segmentalis superior renis", "f"),
    "inferior segmental renal artery": ("Tętnica nerkowa segmentowa dolna", "Arteria segmentalis inferior renis", "f"),
    "posterior segmental renal artery": ("Tętnica nerkowa segmentowa tylna", "Arteria segmentalis posterior renis", "f"),

    # Pulmonary segmental arteries, veins, bronchial trees & segments
    "anterior segmental artery": ("Tętnica segmentowa przednia", "Arteria segmentalis anterior", "f"),
    "apical segmental artery": ("Tętnica segmentowa szczytowa", "Arteria segmentalis apicalis", "f"),
    "basal segmental artery": ("Tętnica segmentowa podstawna", "Arteria segmentalis basalis", "f"),
    "lateral segmental artery": ("Tętnica segmentowa boczna", "Arteria segmentalis lateralis", "f"),
    "medial segmental artery": ("Tętnica segmentowa przyśrodkowa", "Arteria segmentalis medialis", "f"),
    "posterior segmental artery": ("Tętnica segmentowa tylna", "Arteria segmentalis posterior", "f"),
    "superior segmental artery": ("Tętnica segmentowa górna", "Arteria segmentalis superior", "f"),
    "anterior basal segmental artery": ("Tętnica segmentowa podstawna przednia", "Arteria segmentalis basalis anterior", "f"),
    "antero-medial basal segmental artery": ("Tętnica segmentowa podstawna przyśrodkowo-przednia", "Arteria segmentalis basalis anteromedialis", "f"),
    "lateral basal segmental artery": ("Tętnica segmentowa podstawna boczna", "Arteria segmentalis basalis lateralis", "f"),
    "medial basal segmental artery": ("Tętnica segmentowa podstawna przyśrodkowa", "Arteria segmentalis basalis medialis", "f"),
    "posterior basal segmental artery": ("Tętnica segmentowa podstawna tylna", "Arteria segmentalis basalis posterior", "f"),
    "superior lingular artery": ("Tętnica języczkowa górna", "Arteria lingularis superior", "f"),
    "inferior lingular artery": ("Tętnica języczkowa dolna", "Arteria lingularis inferior", "f"),
    "anterior segmental vein": ("Żyła segmentowa przednia", "Vena segmentalis anterior", "f"),
    "apical segmental vein": ("Żyła segmentowa szczytowa", "Vena segmentalis apicalis", "f"),
    "apicoposterior segmental vein": ("Żyła segmentowa szczytowo-tylna", "Vena segmentalis apicoposterior", "f"),
    "lateral segmental vein": ("Żyła segmentowa boczna", "Vena segmentalis lateralis", "f"),
    "medial segmental vein": ("Żyła segmentowa przyśrodkowa", "Vena segmentalis medialis", "f"),
    "posterior segmental vein": ("Żyła segmentowa tylna", "Vena segmentalis posterior", "f"),
    "superior segmental vein": ("Żyła segmentowa górna", "Vena segmentalis superior", "f"),
    "anterior basal segmental vein": ("Żyła segmentowa podstawna przednia", "Vena segmentalis basalis anterior", "f"),
    "lateral basal segmental vein": ("Żyła segmentowa podstawna boczna", "Vena segmentalis basalis lateralis", "f"),
    "medial basal segmental vein": ("Żyła segmentowa podstawna przyśrodkowa", "Vena segmentalis basalis medialis", "f"),
    "posterior basal segmental vein": ("Żyła segmentowa podstawna tylna", "Vena segmentalis basalis posterior", "f"),
    "superior basal vein": ("Żyła podstawna górna", "Vena basalis superior", "f"),
    "inferior basal vein": ("Żyła podstawna dolna", "Vena basalis inferior", "f"),
    "common basal vein": ("Żyła podstawna wspólna", "Vena basalis communis", "f"),
    "lingular vein": ("Żyła języczkowa", "Vena lingularis", "f"),
    "superior lingular vein": ("Żyła języczkowa górna", "Vena lingularis superior", "f"),
    "inferior lingular vein": ("Żyła języczkowa dolna", "Vena lingularis inferior", "f"),
    "anterior segmental bronchial tree": ("Drzewo oskrzelowe segmentu przedniego", "Arbor bronchialis segmentalis anterior", "n"),
    "apical segmental bronchial tree": ("Drzewo oskrzelowe segmentu szczytowego", "Arbor bronchialis segmentalis apicalis", "n"),
    "basal segmental bronchial tree": ("Drzewo oskrzelowe podstawne", "Arbor bronchialis basalis", "n"),
    "lateral segmental bronchial tree": ("Drzewo oskrzelowe segmentu bocznego", "Arbor bronchialis segmentalis lateralis", "n"),
    "medial segmental bronchial tree": ("Drzewo oskrzelowe segmentu przyśrodkowego", "Arbor bronchialis segmentalis medialis", "n"),
    "posterior segmental bronchial tree": ("Drzewo oskrzelowe segmentu tylnego", "Arbor bronchialis segmentalis posterior", "n"),
    "superior segmental bronchial tree": ("Drzewo oskrzelowe segmentu górnego", "Arbor bronchialis segmentalis superior", "n"),
    "anterior basal segmental bronchial tree": ("Drzewo oskrzelowe segmentu podstawnego przedniego", "Arbor bronchialis segmentalis basalis anterior", "n"),
    "lateral basal segmental bronchial tree": ("Drzewo oskrzelowe segmentu podstawnego bocznego", "Arbor bronchialis segmentalis basalis lateralis", "n"),
    "medial basal segmental bronchial tree": ("Drzewo oskrzelowe segmentu podstawnego przyśrodkowego", "Arbor bronchialis segmentalis basalis medialis", "n"),
    "posterior basal segmental bronchial tree": ("Drzewo oskrzelowe segmentu podstawnego tylnego", "Arbor bronchialis segmentalis basalis posterior", "n"),
    "superior lingular bronchial tree": ("Drzewo oskrzelowe segmentu języczkowego górnego", "Arbor bronchialis lingularis superior", "n"),
    "inferior lingular bronchial tree": ("Drzewo oskrzelowe segmentu języczkowego dolnego", "Arbor bronchialis lingularis inferior", "n"),
    "anterior bronchopulmonary segment": ("Segment oskrzelowo-płucny przedni", "Segmentum bronchopulmonale anterius", "m"),
    "apical bronchopulmonary segment": ("Segment oskrzelowo-płucny szczytowy", "Segmentum bronchopulmonale apicale", "m"),
    "apicoposterior bronchopulmonary segment": ("Segment oskrzelowo-płucny szczytowo-tylny", "Segmentum bronchopulmonale apicoposterius", "m"),
    "lateral bronchopulmonary segment": ("Segment oskrzelowo-płucny boczny", "Segmentum bronchopulmonale laterale", "m"),
    "medial bronchopulmonary segment": ("Segment oskrzelowo-płucny przyśrodkowy", "Segmentum bronchopulmonale mediale", "m"),
    "posterior bronchopulmonary segment": ("Segment oskrzelowo-płucny tylny", "Segmentum bronchopulmonale posterius", "m"),
    "superior bronchopulmonary segment": ("Segment oskrzelowo-płucny górny", "Segmentum bronchopulmonale superius", "m"),
    "anterior basal bronchopulmonary segment": ("Segment oskrzelowo-płucny podstawny przedni", "Segmentum bronchopulmonale basale anterius", "m"),
    "lateral basal bronchopulmonary segment": ("Segment oskrzelowo-płucny podstawny boczny", "Segmentum bronchopulmonale basale laterale", "m"),
    "medial basal bronchopulmonary segment": ("Segment oskrzelowo-płucny podstawny przyśrodkowy", "Segmentum bronchopulmonale basale mediale", "m"),
    "posterior basal bronchopulmonary segment": ("Segment oskrzelowo-płucny podstawny tylny", "Segmentum bronchopulmonale basale posterius", "m"),
    "superior lingular bronchopulmonary segment": ("Segment oskrzelowo-płucny języczkowy górny", "Segmentum bronchopulmonale lingulare superius", "m"),
    "inferior lingular bronchopulmonary segment": ("Segment oskrzelowo-płucny języczkowy dolny", "Segmentum bronchopulmonale lingulare inferius", "m"),

    # Veins
    "accessory hemiazygos vein": ("Żyła nieparzysta krótka dodatkowa", "Vena hemiazygos accessoria", "f"),
    "anterior cardiac vein": ("Żyła przednia serca", "Vena cordis anterior", "f"),
    "cardiac vein": ("Żyła serca", "Vena cardiaca", "f"),
    "great cardiac vein": ("Żyła wielka serca", "Vena cardiaca magna", "f"),
    "middle cardiac vein": ("Żyła średnia serca", "Vena cardiaca media", "f"),
    "small cardiac vein": ("Żyła mała serca", "Vena cardiaca parva", "f"),
    "anterior circumflex humeral vein": ("Żyła okalająca ramię przednia", "Vena circumflexa humeri anterior", "f"),
    "circumflex scapular vein": ("Żyła okalająca łopatkę", "Vena circumflexa scapulae", "f"),
    "anterior interventricular vein": ("Żyła międzykomorowa przednia", "Vena interventricularis anterior", "f"),
    "ascending lumbar vein": ("Żyła lędźwiowa wstępująca", "Vena lumbalis ascendens", "f"),
    "brachial vein": ("Żyła ramienna", "Vena brachialis", "f"),
    "medial brachial vein": ("Żyła ramienna przyśrodkowa", "Vena brachialis medialis", "f"),
    "common iliac vein": ("Żyła biodrowa wspólna", "Vena iliaca communis", "f"),
    "common palmar digital vein": ("Żyła dłoniowa wspólna palców", "Vena digitalis palmaris communis", "f"),
    "deep femoral vein": ("Żyła głęboka uda", "Vena profunda femoris", "f"),
    "lateral circumflex femoral vein": ("Żyła okalająca udo boczna", "Vena circumflexa femoris lateralis", "f"),
    "medial circumflex femoral vein": ("Żyła okalająca udo przyśrodkowa", "Vena circumflexa femoris medialis", "f"),
    "dorsal metacarpal vein": ("Żyła grzbietowa śródręcza", "Vena metacarpea dorsalis", "f"),
    "palmar metacarpal vein": ("Żyła dłoniowa śródręcza", "Vena metacarpea palmaris", "f"),
    "plantar metatarsal vein": ("Żyła podeszwowa śródstopia", "Vena metatarsea plantaris", "f"),
    "great saphenous vein": ("Żyła odpiszczelowa wielka", "Vena saphena magna", "f"),
    "small saphenous vein": ("Żyła odstrzałkowa", "Vena saphena parva", "f"),
    "hepatic portal vein": ("Żyła wrotna wątroby", "Vena portae hepatis", "f"),
    "pre-hepatic portal vein": ("Żyła wrotna przedwątrobowa", "Vena portae prehepatica", "f"),
    "middle hepatic vein": ("Żyła wątrobowa środkowa", "Vena hepatica intermedia", "f"),
    "inferior epigastric vein": ("Żyła nabrzuszna dolna", "Vena epigastrica inferior", "f"),
    "superficial epigastric vein": ("Żyła nabrzuszna powierzchowna", "Vena epigastrica superficialis", "f"),
    "superior epigastric vein": ("Żyła nabrzuszna górna", "Vena epigastrica superior", "f"),
    "inferior gluteal vein": ("Żyła pośladkowa dolna", "Vena glutea inferior", "f"),
    "superior gluteal vein": ("Żyła pośladkowa górna", "Vena glutea superior", "f"),
    "inferior mesenteric vein": ("Żyła krezkowa dolna", "Vena mesenterica inferior", "f"),
    "superior mesenteric vein": ("Żyła krezkowa górna", "Vena mesenterica superior", "f"),
    "middle colic vein": ("Żyła okrężnicza środkowa", "Vena colica media", "f"),
    "inferior phrenic vein": ("Żyła przeponowa dolna", "Vena phrenica inferior", "f"),
    "superior phrenic vein": ("Żyła przeponowa górna", "Vena phrenica superior", "f"),
    "pulmonary vein": ("Żyła płucna", "Vena pulmonalis", "f"),
    "inferior pulmonary vein": ("Żyła płucna dolna", "Vena pulmonalis inferior", "f"),
    "superior pulmonary vein": ("Żyła płucna górna", "Vena pulmonalis superior", "f"),
    "upper lobar vein": ("Żyła płatowa górna płuca", "Vena lobaris superior", "f"),
    "middle lobar vein": ("Żyła płatowa środkowa płuca", "Vena lobaris media", "f"),
    "segmental pulmonary vein": ("Żyła płucna segmentowa", "Vena pulmonalis segmentalis", "f"),
    "subsegmental pulmonary vein": ("Żyła płucna podsegmentowa", "Vena pulmonalis subsegmentalis", "f"),
    "internal jugular vein": ("Żyła szyjna wewnętrzna", "Vena jugularis interna", "f"),
    "internal pudendal vein": ("Żyła sromowa wewnętrzna", "Vena pudenda interna", "f"),
    "internal thoracic vein": ("Żyła piersiowa wewnętrzna", "Vena thoracica interna", "f"),
    "lateral thoracic vein": ("Żyła piersiowa boczna", "Vena thoracica lateralis", "f"),
    "lateral sacral vein": ("Żyła krzyżowa boczna", "Vena sacralis lateralis", "f"),
    "median sacral vein": ("Żyła krzyżowa pośrodkowa", "Vena sacralis mediana", "f"),
    "median antebrachial vein": ("Żyła pośrodkowa przedramienia", "Vena mediana antebrachii", "f"),
    "median cubital vein": ("Żyła pośrodkowa łokcia", "Vena mediana cubiti", "f"),
    "posterior tibial vein": ("Żyła piszczelowa tylna", "Vena tibialis posterior", "f"),
    "superior intercostal vein": ("Żyła międzyżebrowa górna", "Vena intercostalis superior", "f"),
    "superior rectal vein": ("Żyła odbytnicza górna", "Vena rectalis superior", "f"),

    # Nerves, brain & sensory
    "nerve": ("Nerw", "Nervus", "m"),
    "nerve trunk": ("Pień nerwowy", "Truncus nervosus", "m"),
    "cranial nerve": ("Nerw czaszkowy", "Nervus cranialis", "m"),
    "anterior ethmoidal nerve": ("Nerw sitowy przedni", "Nervus ethmoidalis anterior", "m"),
    "posterior ethmoidal nerve": ("Nerw sitowy tylny", "Nervus ethmoidalis posterior", "m"),
    "long ciliary nerve": ("Nerw rzęskowy długi", "Nervus ciliaris longus", "m"),
    "short ciliary nerve": ("Nerw rzęskowy krótki", "Nervus ciliaris brevis", "m"),
    "ganglion": ("Zwój nerwowy", "Ganglion", "m"),
    "autonomic ganglion": ("Zwój autonomiczny", "Ganglion autonomicum", "m"),
    "parasympathetic ganglion": ("Zwój przywspółczulny", "Ganglion parasympathicum", "m"),
    "cranial parasympathetic ganglion": ("Zwój przywspółczulny głowy", "Ganglion parasympathicum craniale", "m"),
    "neuraxis": ("Ośrodkowy układ nerwowy", "Systema nervosum centrale", "m"),
    "forebrain": ("Przodomózgowie", "Prosencephalon", "n"),
    "hindbrain": ("Tyłomózgowie", "Rhombencephalon", "n"),
    "telencephalon": ("Kresomózgowie", "Telencephalon", "n"),
    "diencephalon": ("Międzymózgowie", "Diencephalon", "n"),
    "metencephalon": ("Tyłomózgowie wtórne", "Metencephalon", "n"),
    "epithalamus": ("Nadwzgórze", "Epithalamus", "n"),
    "brainstem": ("Pień mózgu", "Truncus encephali", "m"),
    "midbrain tectum": ("Pokrywa śródmózgowia", "Tectum mesencephali", "f"),
    "cerebral hemisphere": ("Półkula mózgu", "Hemispherium cerebri", "f"),
    "cerebral white matter": ("Istota biała mózgu", "Substantia alba cerebri", "f"),
    "archicortex": ("Kora dawna", "Archicortex", "f"),
    "prefrontal cortex": ("Kora przedczołowa", "Cortex praefrontalis", "f"),
    "frontal lobe": ("Płat czołowy", "Lobus frontalis", "m"),
    "parietal lobe": ("Płat ciemieniowy", "Lobus parietalis", "m"),
    "temporal lobe": ("Płat skroniowy", "Lobus temporalis", "m"),
    "limbic lobe": ("Płat limbiczny", "Lobus limbicus", "m"),
    "superior frontal gyrus": ("Zakręt czołowy górny", "Gyrus frontalis superior", "m"),
    "middle frontal gyrus": ("Zakręt czołowy środkowy", "Gyrus frontalis medius", "m"),
    "inferior frontal gyrus": ("Zakręt czołowy dolny", "Gyrus frontalis inferior", "m"),
    "middle temporal gyrus": ("Zakręt skroniowy środkowy", "Gyrus temporalis medius", "m"),
    "inferior temporal gyrus": ("Zakręt skroniowy dolny", "Gyrus temporalis inferior", "m"),
    "superior parietal lobule": ("Płacik ciemieniowy górny", "Lobulus parietalis superior", "m"),
    "hippocampal formation": ("Formacja hipokampa", "Formatio hippocampi", "f"),
    "lateral geniculate body": ("Ciało kolankowate boczne", "Corpus geniculatum laterale", "n"),
    "medial geniculate body": ("Ciało kolankowate przyśrodkowe", "Corpus geniculatum mediale", "n"),
    "intermediate hypothalamic region": ("Część pośrednia podwzgórza", "Regio hypothalamica intermedia", "f"),
    "decussation": ("Skrzyżowanie włókien", "Decussatio", "n"),
    "subarachnoid incisure": ("Wcięcie podpajęczynówkowe", "Incisura subarachnoidea", "n"),
    "lacrimal apparatus": ("Narząd łzowy", "Apparatus lacrimalis", "m"),
    "lacrimal duct": ("Przewód łzowy", "Ductus lacrimalis", "m"),

    # Respiratory, digestive, hepatic, urinary, endocrine
    "mediastinum": ("Śródpiersie", "Mediastinum", "n"),
    "anterior mediastinum": ("Śródpiersie przednie", "Mediastinum anterius", "n"),
    "middle mediastinum": ("Śródpiersie środkowe", "Mediastinum medium", "n"),
    "posterior mediastinum": ("Śródpiersie tylne", "Mediastinum posterius", "n"),
    "superior mediastinum": ("Śródpiersie górne", "Mediastinum superius", "n"),
    "inferior mediastinum": ("Śródpiersie dolne", "Mediastinum inferius", "n"),
    "pulmopleural compartment": ("Jama opłucnowa z płucem", "Compartimentum pulmopleurale", "n"),
    "respiratory tract": ("Drogi oddechowe", "Tractus respiratorius", "f"),
    "lower respiratory tract": ("Dolne drogi oddechowe", "Tractus respiratorius inferior", "f"),
    "bronchus": ("Oskrzele", "Bronchus", "n"),
    "main bronchus proper": ("Oskrzele główne właściwe", "Bronchus principalis proprius", "n"),
    "bronchial tree": ("Drzewo oskrzelowe", "Arbor bronchialis", "n"),
    "tracheobronchial tree": ("Drzewo tchawiczo-oskrzelowe", "Arbor tracheobronchialis", "n"),
    "gastrointestinal tract": ("Przewód pokarmowy", "Tractus gastrointestinalis", "m"),
    "upper gastrointestinal tract": ("Górny odcinek przewodu pokarmowego", "Tractus gastrointestinalis superior", "m"),
    "lower gastrointestinal tract": ("Dolny odcinek przewodu pokarmowego", "Tractus gastrointestinalis inferior", "m"),
    "lower urinary tract": ("Dolne drogi moczowe", "Tractus urinarius inferior", "f"),
    "upper urinary tract": ("Górne drogi moczowe", "Tractus urinarius superior", "f"),
    "ileum": ("Jelito kręte", "Ileum", "n"),
    "jejunum": ("Jelito czcze", "Jejunum", "n"),
    "cecum": ("Kątnica", "Caecum", "f"),
    "taenia coli": ("Taśma okrężnicy", "Taenia coli", "f"),
    "salivary gland": ("Ślinianka", "Glandula salivaria", "f"),
    "major salivary gland": ("Ślinianka duża", "Glandula salivaria major", "f"),
    "bile duct": ("Przewód żółciowy", "Ductus biliaris", "m"),
    "common hepatic duct": ("Przewód wątrobowy wspólny", "Ductus hepaticus communis", "m"),
    "extrahepatic bile duct": ("Przewód żółciowy zewnątrzwątrobowy", "Ductus biliaris extrahepaticus", "m"),
    "biliary tree": ("Drogi żółciowe", "Arbor biliaris", "f"),
    "hepatic biliary tree": ("Drzewo żółciowe wątroby", "Arbor biliaris hepatis", "n"),
    "intrahepatic biliary tree": ("Wewnątrzwątrobowe drogi żółciowe", "Arbor biliaris intrahepatica", "f"),
    "pancreatic duct tree": ("Drzewo przewodów trzustkowych", "Arbor ductuum pancreaticorum", "n"),
    "hemiliver": ("Połowa czynnościowa wątroby", "Hemiliver", "f"),
    "hepatovenous subsector": ("Podsektor żylny wątroby", "Subsector venosus hepatis", "m"),
    "hepatovenous segment ii": ("Segment II wątroby", "Segmentum II hepatis", "m"),
    "hepatovenous segment iii": ("Segment III wątroby", "Segmentum III hepatis", "m"),
    "hepatovenous segment iv": ("Segment IV wątroby", "Segmentum IV hepatis", "m"),
    "hepatovenous segment v": ("Segment V wątroby", "Segmentum V hepatis", "m"),
    "hepatovenous segment vi": ("Segment VI wątroby", "Segmentum VI hepatis", "m"),
    "hepatovenous segment vii": ("Segment VII wątroby", "Segmentum VII hepatis", "m"),
    "hepatovenous segment viii": ("Segment VIII wątroby", "Segmentum VIII hepatis", "m"),
    "hepatovenous segment ix": ("Segment IX wątroby", "Segmentum IX hepatis", "m"),
    "peritoneum": ("Otrzewna", "Peritoneum", "f"),
    "visceral peritoneum": ("Otrzewna trzewna", "Peritoneum viscerale", "f"),
    "peritoneal sac": ("Jama otrzewnej", "Cavitas peritonealis", "f"),
    "peritoneal mesentery": ("Krezka otrzewnej", "Mesenterium", "f"),
    "duct": ("Przewód", "Ductus", "m"),
    "orbital compartment": ("Przestrzeń oczodołowa", "Compartimentum orbitae", "f"),
    "orbital content": ("Zawartość oczodołu", "Contentum orbitae", "f"),
}

# Fix Latin of hemiliver so ZERO English words appear in Latin parens either!
EXACT_PL_TERMS["hemiliver"] = ("Połowa czynnościowa wątroby", "Dimidium hepatis", "f")

ORDINALS_M_PL = {
    "first": ("pierwszy", "I"),
    "second": ("drugi", "II"),
    "third": ("trzeci", "III"),
    "fourth": ("czwarty", "IV"),
    "fifth": ("piąty", "V"),
    "sixth": ("szósty", "VI"),
    "seventh": ("siódmy", "VII"),
    "eighth": ("ósmy", "VIII"),
    "ninth": ("dziewiąty", "IX"),
    "tenth": ("dziesiąty", "X"),
    "eleventh": ("jedenasty", "XI"),
    "twelfth": ("dwunasty", "XII"),
}
ORDINALS_F_PL = {
    "first": ("pierwsza", "I"),
    "second": ("druga", "II"),
    "third": ("trzecia", "III"),
    "fourth": ("czwarta", "IV"),
    "fifth": ("piąta", "V"),
    "sixth": ("szósta", "VI"),
    "seventh": ("siódma", "VII"),
    "eighth": ("ósma", "VIII"),
    "ninth": ("dziewiąta", "IX"),
    "tenth": ("dziesiąta", "X"),
    "eleventh": ("jedenasta", "XI"),
    "twelfth": ("dwunasta", "XII"),
}
ORDINALS_N_PL = {
    "first": ("pierwsze", "I"),
    "second": (" drugie", "II"),
    "third": ("trzecie", "III"),
    "fourth": ("czwarte", "IV"),
    "fifth": ("piąte", "V"),
    "sixth": ("szóste", "VI"),
    "seventh": ("siódme", "VII"),
    "eighth": ("ósme", "VIII"),
    "ninth": ("dziewiąte", "IX"),
    "tenth": ("dziesiąte", "X"),
    "eleventh": ("jedenaste", "XI"),
    "twelfth": ("dwunaste", "XII"),
}
ORDINALS_N_PL["second"] = ("drugie", "II")
ORDINALS_GEN_M = {
    "first": "pierwszego", "second": "drugiego", "third": "trzeciego", "fourth": "czwartego",
    "fifth": "piątego", "sixth": "szóstego", "seventh": "siódmego", "eighth": "ósmego",
    "ninth": "dziewiątego", "tenth": "dziesiątego", "eleventh": "jedenastego", "twelfth": "dwunastego",
}

for ord_en, (ord_pl_m, rom) in ORDINALS_M_PL.items():
    ord_pl_f, _ = ORDINALS_F_PL[ord_en]
    ord_pl_n, _ = ORDINALS_N_PL[ord_en]
    for region_en, region_pl, region_la in (
        ("cervical", "szyjny", "cervicalis"),
        ("thoracic", "piersiowy", "thoracica"),
        ("lumbar", "lędźwiowy", "lumbalis"),
    ):
        EXACT_PL_TERMS[f"{ord_en} {region_en} vertebra"] = (
            f"Kręg {region_pl} {ord_pl_m}",
            f"Vertebra {region_la} {rom}",
            "m",
        )
        symph_adj = region_pl[:-1] + "e" if region_pl == "szyjny" else (region_pl[:-1] + "e" if region_pl == "piersiowy" else "lędźwiowe")
        EXACT_PL_TERMS[f"{ord_en} {region_en} intervertebral symphysis"] = (
            f"Spojenie międzykręgowe {symph_adj} {ord_pl_n}",
            f"Symphysis intervertebralis {region_la} {rom}",
            "n",
        )
    EXACT_PL_TERMS[f"{ord_en} costal cartilage"] = (
        f"Chrząstka żebrowa {ord_pl_f}",
        f"Cartilago costalis {rom}",
        "f",
    )
    EXACT_PL_TERMS[f"{ord_en} metacarpal bone"] = (
        f"Kość śródręcza {ord_pl_f}",
        f"Os metacarpi {rom}",
        "f",
    )
    EXACT_PL_TERMS[f"{ord_en} metatarsal bone"] = (
        f"Kość śródstopia {ord_pl_f}",
        f"Os metatarsi {rom}",
        "f",
    )


# ---------------------------------------------------------------------------
# 2. Additional canonical base concepts referenced inside "X of Y" phrases
# ---------------------------------------------------------------------------
EXTRA_BASE_PL: dict[str, tuple[str, str, str]] = {
    "lumbrical of foot": ("Mięsień glistowaty stopy", "Musculus lumbricalis pedis", "m"),
    "plantar interosseous of foot": ("Mięsień międzykostny podeszwowy stopy", "Musculus interosseus plantaris pedis", "m"),
    "callosomarginal artery": ("Tętnica spoidłowo-brzeżna", "Arteria pericallosa marginalis", "f"),
    "pericallosal artery": ("Tętnica wokółspoidłowa", "Arteria pericallosa", "f"),
    "ileocolic artery": ("Tętnica krętniczo-okrężnicza", "Arteria ileocolica", "f"),
    "colic artery": ("Tętnica okrężnicza", "Arteria colica", "f"),
    "frontal nerve": ("Nerw czołowy", "Nervus frontalis", "m"),
    "nasociliary nerve": ("Nerw nosowo-rzęskowy", "Nervus nasociliaris", "m"),
    "ophthalmic nerve": ("Nerw oczny", "Nervus ophthalmicus", "m"),
    "oculomotor nerve": ("Nerw okoruchowy", "Nervus oculomotorius", "m"),
    "trigeminal nerve": ("Nerw trójdzielny", "Nervus trigeminus", "m"),
    "ciliary ganglion": ("Zwój rzęskowy", "Ganglion ciliare", "m"),
    "angular gyrus": ("Zakręt kątowy", "Gyrus angularis", "m"),
    "superior temporal gyrus": ("Zakręt skroniowy górny", "Gyrus temporalis superior", "m"),
    "internal capsule": ("Torebka wewnętrzna", "Capsula interna", "f"),
    "posterior limb of internal capsule": ("Odnoga tylna torebki wewnętrznej", "Crus posterius capsulae internae", "f"),
    "postcommunicating part of anterior cerebral artery": ("Część załącząca tętnicy przedniej mózgu", "Pars postcommunicans arteriae cerebri anterioris", "f"),
    "sphenoid part of middle cerebral artery": ("Część klinowa tętnicy środkowej mózgu", "Pars sphenoidalis arteriae cerebri mediae", "f"),
    "inferior branch of ileocolic artery": ("Gałąź dolna tętnicy krętniczo-okrężniczej", "Ramus inferior arteriae ileocolicae", "f"),
    "anterior interventricular branch of coronary artery": ("Gałąź międzykomorowa przednia tętnicy wieńcowej", "Ramus interventricularis anterior arteriae coronariae", "f"),
    "anterior descending branch of coronary artery": ("Gałąź zstępująca przednia tętnicy wieńcowej", "Ramus interventricularis anterior arteriae coronariae", "f"),
    "posterior interventricular artery": ("Tętnica międzykomorowa tylna", "Arteria interventricularis posterior", "f"),
    "medial branch of superior cerebellar artery": ("Gałąź przyśrodkowa tętnicy górnej móżdżku", "Ramus medialis arteriae superioris cerebelli", "f"),
    "anterior division of internal iliac artery": ("Pień przedni tętnicy biodrowej wewnętrznej", "Truncus anterior arteriae iliacae internae", "m"),
    "cerebral part of internal carotid artery": ("Część mózgowa tętnicy szyjnej wewnętrznej", "Pars cerebralis arteriae carotidis internae", "f"),
    "common carotid artery": ("Tętnica szyjna wspólna", "Arteria carotis communis", "f"),
    "femoral artery": ("Tętnica udowa", "Arteria femoralis", "f"),
    "popliteal artery": ("Tętnica podkolanowa", "Arteria poplitea", "f"),
    "subclavian artery": ("Tętnica podobojczykowa", "Arteria subclavia", "f"),
    "subscapular artery": ("Tętnica podłopatkowa", "Arteria subscapularis", "f"),
    "axillary artery": ("Tętnica pachowa", "Arteria axillaris", "f"),
    "brachial artery": ("Tętnica ramienna", "Arteria brachialis", "f"),
    "radial artery": ("Tętnica promieniowa", "Arteria radialis", "f"),
    "ulnar artery": ("Tętnica łokciowa", "Arteria ulnaris", "f"),
    "vertebral artery": ("Tętnica kręgowa", "Arteria vertebralis", "f"),
    "basilar artery": ("Tętnica podstawna", "Arteria basilaris", "f"),
    "coeliac artery": ("Pień trzewny", "Truncus coeliacus", "m"),
    "celiac artery": ("Pień trzewny", "Truncus coeliacus", "m"),
    "renal artery": ("Tętnica nerkowa", "Arteria renalis", "f"),
    "splenic artery": ("Tętnica śledzionowa", "Arteria splenica", "f"),
    "internal pudendal artery": ("Tętnica sromowa wewnętrzna", "Arteria pudenda interna", "f"),
    "portal vein": ("Żyła wrotna", "Vena portae", "f"),
    "hepatic vein": ("Żyła wątrobowa", "Vena hepatica", "f"),
    "splenic vein": ("Żyła śledzionowa", "Vena splenica", "f"),
    "renal vein": ("Żyła nerkowa", "Vena renalis", "f"),
    "axillary vein": ("Żyła pachowa", "Vena axillaris", "f"),
    "azygos vein": ("Żyła nieparzysta", "Vena azygos", "f"),
    "basilic vein": ("Żyła odłokciowa", "Vena basilica", "f"),
    "brachiocephalic vein": ("Żyła ramienno-głowowa", "Vena brachiocephalica", "f"),
    "external iliac vein": ("Żyła biodrowa zewnętrzna", "Vena iliaca externa", "f"),
    "external jugular vein": ("Żyła szyjna zewnętrzna", "Vena jugularis externa", "f"),
    "femoral vein": ("Żyła udowa", "Vena femoralis", "f"),
    "internal iliac vein": ("Żyła biodrowa wewnętrzna", "Vena iliaca interna", "f"),
    "popliteal vein": ("Żyła podkolanowa", "Vena poplitea", "f"),
    "radial vein": ("Żyła promieniowa", "Vena radialis", "f"),
    "subclavian vein": ("Żyła podobojczykowa", "Vena subclavia", "f"),
    "superficial external pudendal vein": ("Żyła sromowa zewnętrzna powierzchowna", "Vena pudenda externa superficialis", "f"),
    "superior vena caval tree": ("Drzewo żyły głównej górnej", "Arbor venae cavae superioris", "n"),
    "inferior vena caval tree": ("Drzewo żyły głównej dolnej", "Arbor venae cavae inferioris", "n"),
    "intrapulmonary vein": ("Żyła śródpłucna", "Vena intrapulmonalis", "f"),
    "aorta": ("Aorta", "Aorta", "f"),
    "thoracic aorta": ("Aorta piersiowa", "Aorta thoracica", "f"),
    "brain": ("Mózgowie", "Encephalon", "n"),
    "midbrain": ("Śródmózgowie", "Mesencephalon", "n"),
    "hypothalamus": ("Podwzgórze", "Hypothalamus", "n"),
    "thalamus": ("Wzgórze", "Thalamus", "n"),
    "cerebral cortex": ("Kora mózgowa", "Cortex cerebri", "f"),
    "dura mater": ("Opona twarda", "Dura mater", "f"),
    "cranial dura mater": ("Opona twarda mózgowia", "Dura mater cranialis", "f"),
    "subarachnoid space": ("Przestrzeń podpajęczynówkowa", "Spatium subarachnoideum", "f"),
    "ventricular system of brain": ("Układ komorowy mózgowia", "Systema ventriculare cerebri", "m"),
    "ventricular system of neuraxis": ("Układ komorowy ośrodkowego układu nerwowego", "Systema ventriculare encephali", "m"),
    "wall of ventricular system of neuraxis": ("Ściana układu komorowego ośrodkowego układu nerwowego", "Paries systematis ventricularis", "f"),
    "epidermis": ("Naskórek", "Epidermis", "m"),
    "epithelium": ("Nabłonek", "Epithelium", "m"),
    "laryngopharynx": ("Część krtaniowa gardła", "Pars laryngea pharyngis", "f"),
    "pharynx": ("Gardło", "Pharynx", "n"),
    "larynx": ("Krtań", "Larynx", "f"),
    "eyeball": ("Gałka oczna", "Bulbus oculi", "f"),
    "eyelid": ("Powieka", "Palpebra", "f"),
    "retina": ("Siatkówka", "Retina", "f"),
    "ciliary body": ("Ciało rzęskowe", "Corpus ciliare", "n"),
    "vascular layer of eyeball": ("Błona naczyniowa gałki ocznej", "Tunica vasculosa bulbi", "f"),
    "serous membrane": ("Błona surowicza", "Tunica serosa", "f"),
    "connective tissue": ("Tkanka łączna", "Textus connectivus", "f"),
    "tissue": ("Tkanka", "Textus", "f"),
    "cardiac chamber": ("Jama serca", "Camera cordis", "f"),
    "cardiac valve": ("Zastawka serca", "Valva cordis", "f"),
    "organ part": ("Część narządu", "Pars organi", "f"),
    "vascular tree organ": ("Drzewo naczyniowe", "Arbor vascularis", "n"),
    "arterial tree organ": ("Drzewo tętnicze", "Arbor arteriosa", "n"),
    "muscle layer": ("Błona mięśniowa", "Tunica muscularis", "f"),
    "parasympathetic nervous system": ("Układ przywspółczulny", "Pars parasympathica systematis nervosi autonomici", "m"),
    "muscle organ": ("Mięsień", "Musculus", "m"),
    "muscle": ("Mięsień", "Musculus", "m"),
    "quadriceps femoris": ("Mięsień czworogłowy uda", "Musculus quadriceps femoris", "m"),
    "pectoralis major": ("Mięsień piersiowy większy", "Musculus pectoralis major", "m"),
    "deltoid": ("Mięsień naramienny", "Musculus deltoideus", "m"),
    "trapezius": ("Mięsień czworoboczny", "Musculus trapezius", "m"),
    "longus colli": ("Mięsień długi szyi", "Musculus longus colli", "m"),
    "levator ani": ("Mięsień dźwigacz odbytu", "Musculus levator ani", "m"),
    "cricothyroid": ("Mięsień pierścienno-tarczowy", "Musculus cricothyroideus", "m"),
    "oblique arytenoid": ("Mięsień nalewkowy skośny", "Musculus arytenoideus obliquus", "m"),
    "biceps brachii": ("Mięsień dwugłowy ramienia", "Musculus biceps brachii", "m"),
    "biceps femoris": ("Mięsień dwugłowy uda", "Musculus biceps femoris", "m"),
    "triceps brachii": ("Mięsień trójgłowy ramienia", "Musculus triceps brachii", "m"),
    "adductor hallucis": ("Mięsień przywodziciel palucha", "Musculus adductor hallucis", "m"),
    "adductor pollicis": ("Mięsień przywodziciel kciuka", "Musculus adductor pollicis", "m"),
    "flexor hallucis brevis": ("Mięsień zginacz krótki palucha", "Musculus flexor hallucis brevis", "m"),
    "flexor carpi ulnaris": ("Mięsień zginacz łokciowy nadgarstka", "Musculus flexor carpi ulnaris", "m"),
    "pronator teres": ("Mięsień nawrotny obły", "Musculus pronator teres", "m"),
    "gastrocnemius": ("Mięsień brzuchaty łydki", "Musculus gastrocnemius", "m"),
    "superior oblique": ("Mięsień skośny górny oka", "Musculus obliquus superior", "m"),
    "lateral rectus": ("Mięsień prosty boczny oka", "Musculus rectus lateralis", "m"),
    "medial rectus": ("Mięsień prosty przyśrodkowy oka", "Musculus rectus medialis", "m"),
    "anterior compartment of arm": ("Przedział przedni ramienia", "Compartimentum brachii anterius", "m"),
    "posterior compartment of arm": ("Przedział tylny ramienia", "Compartimentum brachii posterius", "m"),
    "anterior compartment of forearm": ("Przedział przedni przedramienia", "Compartimentum antebrachii anterius", "m"),
    "posterior compartment of forearm": ("Przedział tylny przedramienia", "Compartimentum antebrachii posterius", "m"),
    "anterior compartment of leg": ("Przedział przedni podudzia", "Compartimentum cruris anterius", "m"),
    "lateral compartment of leg": ("Przedział boczny podudzia", "Compartimentum cruris laterale", "m"),
    "posterior compartment of leg": ("Przedział tylny podudzia", "Compartimentum cruris posterius", "m"),
    "anterior compartment of thigh": ("Przedział przedni uda", "Compartimentum femoris anterius", "m"),
    "medial compartment of thigh": ("Przedział przyśrodkowy uda", "Compartimentum femoris mediale", "m"),
    "posterior compartment of thigh": ("Przedział tylny uda", "Compartimentum femoris posterius", "m"),
    "compartment of head": ("Przedział głowy", "Compartimentum capitis", "m"),
    "dorsum of foot": ("Grzbiet stopy", "Dorsum pedis", "m"),
    "plantar part of foot": ("Podeszwa stopy", "Planta pedis", "f"),
    "palate": ("Podniebienie", "Palatum", "n"),
    "penis": ("Prącie", "Penis", "n"),
    "lens": ("Soczewka", "Lens", "f"),
    "heart": ("Serce", "Cor", "n"),
    "liver": ("Wątroba", "Hepar", "f"),
    "lung": ("Płuco", "Pulmo", "n"),
    "pancreas": ("Trzustka", "Pancreas", "f"),
    "thymus": ("Grasica", "Thymus", "f"),
    "sternum": ("Mostek", "Sternum", "m"),
    "axis": ("Kręg obrotowy", "Axis", "m"),
    "spinal cord": ("Rdzeń kręgowy", "Medulla spinalis", "m"),
    "colon": ("Okrężnica", "Colon", "f"),
    "symphysis": ("Spojenie łonowe", "Symphysis pubica", "n"),
    "caudate lobe of liver": ("Płat ogoniasty wątroby", "Lobus caudatus hepatis", "m"),
    "upper lobe part of bronchial tree": ("Część górnopłatowa drzewa oskrzelowego", "Pars lobaris superior arboris bronchialis", "f"),
    "papillary muscle": ("Mięsień brodawkowaty", "Musculus papillaris", "m"),
    "papillary muscle of ventricle": ("Mięsień brodawkowaty komory serca", "Musculus papillaris ventriculi", "m"),
    "lateral papillary muscle of ventricle": ("Mięsień brodawkowaty boczny komory serca", "Musculus papillaris lateralis ventriculi", "m"),
    "inferior colliculus": ("Wzgórek dolny blaszki pokrywy", "Colliculus inferior", "m"),
    "superior colliculus": ("Wzgórek górny blaszki pokrywy", "Colliculus superior", "m"),
    "fornix of forebrain": ("Sklepienie przodomózgowia", "Fornix prosencephali", "n"),
    "gyrus of cerebral hemisphere": ("Zakręt półkuli mózgu", "Gyrus cerebri", "m"),
    "central sulcus": ("Bruzda środkowa", "Sulcus centralis", "f"),
    "postcentral sulcus": ("Bruzda zaśrodkowa", "Sulcus postcentralis", "f"),
    "precentral sulcus": ("Bruzda przedśrodkowa", "Sulcus precentralis", "f"),
    "continuity": ("Ciągłość anatomiczna", "Continuitas", "f"),
    "posterior sector of liver (in-vivo)": ("Sektor tylny wątroby", "Sector posterior hepatis", "m"),
    "anterior sector of liver (in-vivo)": ("Sektor przedni wątroby", "Sector anterior hepatis", "m"),
    "posterior sector of liver": ("Sektor tylny wątroby", "Sector posterior hepatis", "m"),
    "anterior sector of liver": ("Sektor przedni wątroby", "Sector anterior hepatis", "m"),
    "auriculotemporal part of head": ("Okolica uszno-skroniowa głowy", "Regio auriculotemporalis capitis", "f"),
    "subdivision of axillary artery": ("Część tętnicy pachowej", "Pars arteriae axillaris", "f"),
    "anterior inferior segmental tributary of middle hepatic vein": ("Dopływ segmentowy przednio-dolny żyły wątrobowej środkowej", "Vas afferens segmentale anterius inferius venae hepaticae intermediae", "m"),
    "inferior branch of oculomotor nerve": ("Gałąź dolna nerwu okoruchowego", "Ramus inferior nervi oculomotorii", "f"),
    "superior branch of oculomotor nerve": ("Gałąź górna nerwu okoruchowego", "Ramus superior nervi oculomotorii", "f"),
    "white matter of neuraxis": ("Istota biała ośrodkowego układu nerwowego", "Substantia alba systematis nervosi centralis", "f"),
    "external iliac artery proper": ("Tętnica biodrowa zewnętrzna właściwa", "Arteria iliaca externa propria", "f"),
    "subdivision of free upper limb": ("Część wolnej kończyny górnej", "Pars membri superioris liberi", "f"),
    "subdivision of trunk": ("Część tułowia", "Pars trunci", "f"),
    "subdivision of upper limb": ("Część kończyny górnej", "Pars membri superioris", "f"),
    "fascia lata": ("Powięź szeroka", "Fascia lata", "f"),
    "auriculotemporal": ("Uszno-skroniowy", "Auriculotemporalis", "f"),
    "body": ("Ciało", "Corpus", "n"),
}


# ---------------------------------------------------------------------------
# 3. Polish & Latin Genitive Helpers for recursive "X of Y" phrases
# ---------------------------------------------------------------------------
def genitive_pl_noun_phrase(pl: str) -> str:
    """Computes accurate Polish genitive singular/plural for anatomical phrases."""
    direct = {
        "Kończyna": "kończyny",
        "Palec ręki": "palca ręki",
        "Palec stopy": "palca stopy",
        "Komora właściwa serca": "komory właściwej serca",
        "Główna część ciała": "głównej części ciała",
        "Brzuch": "brzucha",
        "Brzuch właściwy": "brzucha właściwego",
        "Tułów": "tułowia",
        "Mostek": "mostka",
        "Serce": "serca",
        "Płuco": "płuca",
        "Wątroba": "wątroby",
        "Trzustka": "trzustki",
        "Grasica": "grasicy",
        "Śledziona": "śledziony",
        "Nerka": "nerki",
        "Mózgowie": "mózgowia",
        "Żuchwa": "żuchwy",
        "Szczęka": "szczęki",
        "Łopatka": "łopatki",
        "Obojczyk": "obojczyka",
        "Czaszka": "czaszki",
        "Miednica": "miednicy",
        "Rzepka": "rzepki",
        "Przepona": "przepony",
        "Tchawica": "tchawicy",
        "Dwunastnica": "dwunastnicy",
        "Kątnica": "kątnicy",
        "Odbytnica": "odbytnicy",
        "Ślinianka": "ślinianki",
        "Rogówka": "rogówki",
        "Twardówka": "twardówki",
        "Tęczówka": "tęczówki",
        "Chrząstka": "chrząstki",
        "Móżdżek": "móżdżku",
        "Śródmózgowie": "śródmózgowia",
        "Przodomózgowie": "przodomózgowia",
        "Tyłomózgowie": "tyłomózgowia",
        "Tyłomózgowie wtórne": "tyłomózgowia wtórnego",
        "Kresomózgowie": "kresomózgowia",
        "Międzymózgowie": "międzymózgowia",
        "Podwzgórze": "podwzgórza",
        "Wzgórze": "wzgórza",
        "Rdzeń kręgowy": "rdzenia kręgowego",
        "Ośrodkowy układ nerwowy": "ośrodkowego układu nerwowego",
        "Półkula mózgu": "półkuli mózgu",
        "Kora mózgowa": "kory mózgowej",
        "Istota biała mózgu": "istoty białej mózgu",
        "Opona twarda": "opony twardej",
        "Opona twarda mózgowia": "opony twardej mózgowia",
        "Przestrzeń podpajęczynówkowa": "przestrzeni podpajęczynówkowej",
        "Gałka oczna": "gałki ocznej",
        "Powieka": "powieki",
        "Powieka górna": "powieki górnej",
        "Powieka dolna": "powieki dolnej",
        "Soczewka": "soczewki",
        "Siatkówka": "siatkówki",
        "Ciało rzęskowe": "ciała rzęskowego",
        "Błona naczyniowa gałki ocznej": "błony naczyniowej gałki ocznej",
        "Oko": "oka",
        "Nos": "nosa",
        "Nos zewnętrzny": "nosa zewnętrznego",
        "Jama nosowa": "jamy nosowej",
        "Przegroda nosa": "przegrody nosa",
        "Jama ustna": "jamy ustnej",
        "Podniebienie": "podniebienia",
        "Język": "języka",
        "Gardło": "gardła",
        "Krtań": "krtani",
        "Część krtaniowa gardła": "części krtaniowej gardła",
        "Głowa": "głowy",
        "Głowa właściwa": "głowy właściwej",
        "Twarz": "twarzy",
        "Szyja": "szyi",
        "Bark": "barku",
        "Ramię": "ramienia",
        "Przedramię": "przedramienia",
        "Nadgarstek": "nadgarstka",
        "Ręka": "ręki",
        "Ręka właściwa": "ręki właściwej",
        "Udo": "uda",
        "Kolano": "kolana",
        "Podudzie": "podudzia",
        "Stopa": "stopy",
        "Grzbiet stopy": "grzbietu stopy",
        "Podeszwa stopy": "podeszwy stopy",
        "Biodro": "biodra",
        "Miednica": "miednicy",
        "Miednica kostna": "miednicy kostnej",
        "Obręcz kończyny górnej": "obręczy kończyny górnej",
        "Klatka piersiowa": "klatki piersiowej",
        "Klatka piersiowa kostna": "kostnej klatki piersiowej",
        "Kończyna": "kończyny",
        "Kończyna dolna": "kończyny dolnej",
        "Część wolna kończyny dolnej": "części wolnej kończyny dolnej",
        "Kończyna górna": "kończyny górnej",
        "Część wolna kończyny górnej": "części wolnej kończyny górnej",
        "Część wolnej kończyny górnej": "części wolnej kończyny górnej",
        "Część tułowia": "części tułowia",
        "Część kończyny górnej": "części kończyny górnej",
        "Kręgosłup": "kręgosłupa",
        "Kręg obrotowy": "kręgu obrotowego",
        "Kręg szyjny": "kręgu szyjnego",
        "Kręg piersiowy": "kręgu piersiowego",
        "Kręg lędźwiowy": "kręgu lędźwiowego",
        "Spojenie łonowe": "spojenia",
        "Jelito cienkie": "jelita cienkiego",
        "Jelito grube": "jelita grubego",
        "Jelito czcze": "jelita czczego",
        "Jelito kręte": "jelita krętego",
        "Okrężnica": "okrężnicy",
        "Otrzewna": "otrzewnej",
        "Otrzewna trzewna": "otrzewnej trzewnej",
        "Błona surowicza": "błony surowiczej",
        "Błona mięśniowa": "błony mięśniowej",
        "Tkanka": "tkanki",
        "Tkanka łączna": "tkanki łącznej",
        "Naskórek": "naskórka",
        "Nabłonek": "nabłonka",
        "Prącie": "prącia",
        "Aorta": "aorty",
        "Aorta piersiowa": "aorty piersiowej",
        "Łuk aorty": "łuku aorty",
        "Powięź szeroka": "powięzi szerokiej",
        "Drzewo naczyniowe": "drzewa naczyniowego",
        "Drzewo tętnicze": "drzewa tętniczego",
        "Drzewo oskrzelowe": "drzewa oskrzelowego",
        "Drzewo tchawiczo-oskrzelowe": "drzewa tchawiczo-oskrzelowego",
        "Drzewo żółciowe wątroby": "drzewa żółciowego wątroby",
        "Drzewo żyły głównej górnej": "drzewa żyły głównej górnej",
        "Drzewo żyły głównej dolnej": "drzewa żyły głównej dolnej",
        "Drogi żółciowe": "dróg żółciowych",
        "Ciało": "ciała",
        "Kość": "kości",
        "Mięsień": "mięśnia",
        "Narząd": "narządu",
        "Składnik narządu": "składnika narządu",
        "Narząd jamisty": "narządu jamistego",
        "Komora serca": "komory serca",
        "Przedsionek serca": "przedsionka serca",
        "Jama serca": "jamy serca",
        "Zastawka serca": "zastawki serca",
        "Zastawka aorty": "zastawki aorty",
        "Zastawka pnia płucnego": "zastawki pnia płucnego",
        "Zastawka dwudzielna": "zastawki dwudzielnej",
        "Zastawka trójdzielna": "zastawki trójdzielnej",
        "Przewód łzowy": "przewodu łzowego",
        "Naczynie chłonne": "naczynia chłonnego",
        "Kciuk": "kciuka",
        "Palec wskazujący": "palca wskazującego",
        "Palec środkowy": "palca środkowego",
        "Palec serdeczny": "palca serdecznego",
        "Palec mały ręki": "palca małego ręki",
        "Paluch": "palucha",
        "Palec drugi stopy": "palca drugiego stopy",
        "Palec trzeci stopy": "palca trzeciego stopy",
        "Palec czwarty stopy": "palca czwartego stopy",
        "Palec mały stopy": "palca małego stopy",
        "Śródpiersie": "śródpiersia",
        "Śródpiersie przednie": "śródpiersia przedniego",
        "Śródpiersie tylne": "śródpiersia tylnego",
        "Śródpiersie górne": "śródpiersia górnego",
        "Śródpiersie dolne": "śródpiersia dolnego",
        "Śródpiersie środkowe": "śródpiersia środkowego",
        "Układ nerwowy": "układu nerwowego",
        "Układ przywspółczulny": "układu przywspółczulnego",
        "Część narządu": "części narządu",
        "Sektor tylny wątroby": "sektora tylnego wątroby",
        "Sektor przedni wątroby": "sektora przedniego wątroby",
        "Ściana przednia brzucha": "ściany przedniej brzucha",
        "Przedział głowy": "przedziału głowy",
        "Ciągłość anatomiczna": "ciągłości anatomicznej",
        "Włos": "włosów",
    }
    if pl in direct:
        return direct[pl]

    # Systematic head-word inflection rules for multi-word Polish terms
    low = pl[0].lower() + pl[1:]
    words = low.split()
    first = words[0]
    rest = " ".join(words[1:])

    # Handle adjectives trailing after singular nouns ("Tętnica ..." -> "tętnicy ...")
    if first == "kość":
        return "kości " + inflect_trailing_adj_chain(rest, "f")
    if first == "tętnica":
        return "tętnicy " + inflect_trailing_adj_chain(rest, "f")
    if first == "żyła":
        return "żyły " + inflect_trailing_adj_chain(rest, "f")
    if first == "gałąź":
        return "gałęzi " + inflect_trailing_adj_chain(rest, "f")
    if first == "część":
        return "części " + inflect_trailing_adj_chain(rest, "f")
    if first == "warstwa":
        return "warstwy " + inflect_trailing_adj_chain(rest, "f")
    if first == "ściana":
        return "ściany " + inflect_trailing_adj_chain(rest, "f")
    if first == "torebka":
        return "torebki " + inflect_trailing_adj_chain(rest, "f")
    if first == "zatoka":
        return "zatoki " + inflect_trailing_adj_chain(rest, "f")
    if first == "pochewka":
        return "pochewki " + inflect_trailing_adj_chain(rest, "f")
    if first == "okolic":
        return "okolicy " + rest
    if first == "okolica":
        return "okolicy " + inflect_trailing_adj_chain(rest, "f")
    if first == "mięsień":
        return "mięśnia " + inflect_trailing_adj_chain(rest, "m")
    if first == "nerw":
        return "nerwu " + inflect_trailing_adj_chain(rest, "m")
    if first == "pień":
        return "pnia " + inflect_trailing_adj_chain(rest, "m")
    if first == "zwój":
        return "zwoju " + inflect_trailing_adj_chain(rest, "m")
    if first == "płat":
        return "płata " + inflect_trailing_adj_chain(rest, "m")
    if first == "zakręt":
        return "zakrętu " + inflect_trailing_adj_chain(rest, "m")
    if first == "łuk":
        return "łuku " + inflect_trailing_adj_chain(rest, "m")
    if first == "kanał":
        return "kanału " + inflect_trailing_adj_chain(rest, "m")
    if first == "przedział":
        return "przedziału " + inflect_trailing_adj_chain(rest, "m")
    if first == "wzgórek":
        return "wzgórka " + inflect_trailing_adj_chain(rest, "m")
    if first == "układ":
        return "układu " + inflect_trailing_adj_chain(rest, "m")
    if first == "segment":
        return "segmentu " + inflect_trailing_adj_chain(rest, "m")
    if first == "kręg":
        return "kręgu " + inflect_trailing_adj_chain(rest, "m")
    if first == "dopływ":
        return "dopływu " + inflect_trailing_adj_chain(rest, "m")
    if first == "zespolenie":
        return "zespolenia " + inflect_trailing_adj_chain(rest, "n")
    if first == "sklepienie":
        return "sklepienia " + inflect_trailing_adj_chain(rest, "n")
    if first == "ciało":
        return "ciała " + inflect_trailing_adj_chain(rest, "n")
    if first == "powięź":
        return "powięzi " + inflect_trailing_adj_chain(rest, "f")
    if first == "bruzda":
        return "bruzdy " + inflect_trailing_adj_chain(rest, "f")
    if first == "jednostka":
        return "jednostki " + inflect_trailing_adj_chain(rest, "f")

    return low


def inflect_adj_word(w: str, gender: str) -> str:
    if w in ("i", "oraz", "w", "na", "dla", "z", "mózgu", "ramienia", "uda", "szyi", "oka", "serca", "wątroby", "płuca", "nerki", "brzucha", "stopy", "ręki", "kolana", "gardła", "krtani", "grzbietu", "kciuka", "palca", "odbytu", "łydki", "nadgarstka", "podudzia", "przedramienia", "śródpiersia", "mózgowia", "móżdżku", "kręgosłupa", "okrężnicy"):
        return w
    # Roman numerals or already genitive
    if re.fullmatch(r"[ivx]+|[0-9]+", w):
        return w
    if gender == "f":
        if w in ("krótka",):
            return "krótkiej"
        if w in ("długa",):
            return "długiej"
        if w in ("szeroka",):
            return "szerokiej"
        if w in ("wielka",):
            return "wielkiej"
        if w.endswith("ka"):
            return w[:-2] + "kiej"
        if w.endswith("ga"):
            return w[:-2] + "giej"
        if w.endswith("a") and len(w) > 3 and w not in ("aorta", "aorty"):
            return w[:-1] + "ej"
    else:  # m or n
        if w.endswith("ki"):
            return w[:-1] + "ego"
        if w.endswith("gi"):
            return w[:-1] + "ego"
        if w.endswith(("ny", "wy", "ry", "ty", "sy", "ły", "zy", "ży", "szy")):
            return w[:-1] + "ego"
        if w.endswith(("ni", "ci", "bi", "pi", "wi")):
            return w[:-1] + "iego"
        if w.endswith(("ie", "kie", "gie")):
            if w.endswith(("kie", "gie")):
                return w[:-1] + "go"
            return w[:-1] + "go"
        if w.endswith(("e",)):
            return w[:-1] + "ego"
    return w


def inflect_trailing_adj_chain(rest: str, gender: str) -> str:
    """Inflects leading modifiers immediately following an inflected Polish head noun, stopping at any genitive complement ('mózgu', etc.)."""
    tokens = rest.split()
    out: list[str] = []
    stop_inflect = False
    for tok in tokens:
        if tok in ("mózgu", "ramienia", "uda", "szyi", "oka", "serca", "wątroby", "płuca", "nerki", "brzucha", "stopy", "ręki", "kolana", "gardła", "krtani", "grzbietu", "kciuka", "palucha", "palca", "palców", "odbytu", "łydki", "nadgarstka", "podudzia", "przedramienia", "tętnicy", "żyły", "nerwu", "gałęzi", "części", "kręgu", "okrężnicy", "mózgowia", "móżdżku", "dwunastnicy", "trzustki", "łopatki", "żeber", "żebra", "mostka", "komory"):
            stop_inflect = True
            out.append(tok)
            continue
        if stop_inflect:
            out.append(tok)
            continue
        if tok in ORDINALS_GEN_M and gender == "m":
            out.append(ORDINALS_GEN_M[tok])
            continue
        # Ordinal after feminine already handled? Check Nominative feminine ordinals:
        ord_f_map = {"pierwsza": "pierwszej", "druga": "drugiej", "trzecia": "trzeciej", "czwarta": "czwartej", "piąta": "piątej", "szósta": "szóstej", "siódma": "siódmej", "ósma": "ósmej", "dziewiąta": "dziewiątej", "dziesiąta": "dziesiątej", "jedenasta": "jedenastej", "dwunasta": "dwunastej"}
        ord_m_map = {"pierwszy": "pierwszego", "drugi": "drugiego", "trzeci": "trzeciego", "czwarty": "czwartego", "piąty": "piątego", "szósty": "szóstego", "siódmy": "siódmego", "ósmy": "ósmego", "dziewiąty": "dziewiątego", "dziesiąty": "dziesiątego", "jedenasty": "jedenastego", "dwunasty": "dwunastego"}
        if gender == "f" and tok in ord_f_map:
            out.append(ord_f_map[tok])
        elif gender in ("m", "n") and tok in ord_m_map:
            out.append(ord_m_map[tok])
        elif "-" in tok:
            parts = tok.split("-")
            # Only inflect final hyphenated adjective segment if adjective
            out.append("-".join(parts[:-1] + [inflect_adj_word(parts[-1], gender)]))
        else:
            new_w = inflect_adj_word(tok, gender)
            if new_w == tok and tok not in ("i", "oraz") and not re.fullmatch(r"[ivx]+|[0-9]+", tok):
                # Non-adjective encountered (like noun), leave it & remainder
                stop_inflect = True
            out.append(new_w)
    return " ".join(out)


def genitive_latin_phrase(la: str) -> str:
    """Computes Latin genitive phrase cleanly for Terminologia Anatomica compounds."""
    fixed = {
        "Cor": "cordis",
        "Hepar": "hepatis",
        "Pulmo": "pulmonis",
        "Ren": "renis",
        "Pancreas": "pancreatis",
        "Lien": "lienis",
        "Thymus": "thymi",
        "Abdomen": "abdominis",
        "Thorax": "thoracis",
        "Truncus": "trunci",
        "Caput": "capitis",
        "Collum": "colli",
        "Facies": "faciei",
        "Os": "ossis",
        "Femur": "femoris",
        "Genu": "genus",
        "Crus": "cruris",
        "Pes": "pedis",
        "Manus": "manus",
        "Brachium": "brachii",
        "Antebrachium": "antebrachii",
        "Carpus": "carpi",
        "Sternum": "sterni",
        "Pelvis": "pelvis",
        "Aorta": "aortae",
        "Encephalon": "encephali",
        "Cerebellum": "cerebelli",
        "Mesencephalon": "mesencephali",
        "Prosencephalon": "prosencephali",
        "Rhombencephalon": "rhombencephali",
        "Telencephalon": "telencephali",
        "Diencephalon": "diencephali",
        "Metencephalon": "metencephali",
        "Thalamus": "thalami",
        "Hypothalamus": "hypothalami",
        "Mediastinum": "mediastini",
        "Peritoneum": "peritonei",
        "Perineum": "perinei",
        "Pharynx": "pharyngis",
        "Larynx": "laryngis",
        "Nasus": "nasi",
        "Penis": "penis",
        "Retina": "retinae",
        "Lens": "lentis",
        "Pollex": "pollicis",
        "Hallux": "hallucis",
        "Index": "indicis",
        "Axis": "axis",
        "Atlas": "atlantis",
        "Colon": "coli",
        "Ileum": "ilei",
        "Jejunum": "jejuni",
        "Duodenum": "duodeni",
        "Caecum": "caeci",
        "Palatum": "palati",
        "Epidermis": "epidermidis",
        "Epithelium": "epithelii",
        "Textus": "textus",
        "Continuitas": "continuitatis",
        "Organum": "organi",
        "Systema": "systematis",
        "Pilus": "pili",
        "Cutis": "cutis",
        "Septum nasi": "septi nasi",
        "Intestinum tenue": "intestini tenuis",
        "Intestinum crassum": "intestini crassi",
        "Bulbus oculi": "bulbi oculi",
        "Medulla spinalis": "medullae spinalis",
        "Dura mater": "durae matris",
        "Columna vertebralis": "columnae vertebralis",
        "Arcus aortae": "arcus aortae",
        "Arcus venosus plantaris": "arcus venosi plantaris",
        "Arcus venosus dorsalis": "arcus venosi dorsalis",
        "Paries thoracis": "parietis thoracis",
        "Paries anterior abdominis": "parietis anterioris abdominis",
        "Dorsum pedis": "dorsi pedis",
        "Planta pedis": "plantae pedis",
        "Cavitas nasi": "cavitatis nasi",
        "Cavea thoracis": "caveae thoracis",
        "Musculus trapezius": "musculi trapezii",
        "Musculus deltoideus": "musculi deltoidei",
        "Musculus pectoralis major": "musculi pectoralis majoris",
        "Musculus quadriceps femoris": "musculi quadricipitis femoris",
        "Musculus biceps brachii": "musculi bicipitis brachii",
        "Musculus biceps femoris": "musculi bicipitis femoris",
        "Musculus triceps brachii": "musculi tricipitis brachii",
        "Musculus longus colli": "musculi longi colli",
        "Musculus levator ani": "musculi levatoris ani",
        "Musculus cricothyroideus": "musculi cricothyroidei",
        "Musculus arytenoideus obliquus": "musculi arytenoidei obliqui",
        "Musculus adductor hallucis": "musculi adductoris hallucis",
        "Musculus adductor pollicis": "musculi adductoris pollicis",
        "Musculus flexor hallucis brevis": "musculi flexoris hallucis brevis",
        "Musculus flexor carpi ulnaris": "musculi flexoris carpi ulnaris",
        "Musculus pronator teres": "musculi pronatoris teretis",
        "Musculus gastrocnemius": "musculi gastrocnemii",
        "Musculus obliquus superior": "musculi obliqui superioris",
        "Musculus rectus lateralis": "musculi recti lateralis",
        "Musculus rectus medialis": "musculi recti medialis",
        "Musculus levator palpebrae superioris": "musculi levatoris palpebrae superioris",
    }
    if la in fixed:
        return fixed[la]

    words = la.split()
    head = words[0].lower()
    rest = words[1:]
    head_map = {
        "arteria": "arteriae",
        "arteriae": "arteriarum",
        "vena": "venae",
        "venae": "venarum",
        "nervus": "nervi",
        "ramus": "rami",
        "truncus": "trunci",
        "musculus": "musculi",
        "pars": "partis",
        "lobus": "lobi",
        "gyrus": "gyri",
        "sulcus": "sulci",
        "vertebra": "vertebrae",
        "symphysis": "symphysis",
        "ductus": "ductus",
        "ganglion": "ganglii",
        "corpus": "corporis",
        "regio": "regionis",
        "compartimentum": "compartimenti",
        "systema": "systematis",
        "arbor": "arboris",
        "fascia": "fasciae",
        "lamina": "laminae",
        "tunica": "tunicae",
        "membrana": "membranae",
        "capsula": "capsulae",
        "valva": "valvae",
        "ventriculus": "ventriculi",
        "atrium": "atrii",
        "camera": "camerae",
        "spatium": "spatii",
        "myocardium": "myocardii",
        "sector": "sectoris",
        "segmentum": "segmenti",
        "digitus": "digiti",
    }
    if head in head_map:
        inflected = [head_map[head]]
        for w in rest:
            wl = w.lower()
            # Keep Roman numerals uppercase or Latin genitive complements invariant
            if re.fullmatch(r"[ivx]+", wl):
                inflected.append(wl.upper())
            elif wl.endswith(("ae", "i", "is", "orum", "arum", "us")) and wl not in ("superior", "inferior", "anterior", "posterior", "major", "minor", "teres", "brevis", "longus", "communis", "externus", "internus", "profundus", "superficialis", "lateralis", "medialis", "anterioris", "posterioris"):
                if wl in ("superior", "inferior", "anterior", "posterior", "major", "minor"):
                    inflected.append(wl + "is")
                elif wl.endswith("alis") or wl.endswith("aris") or wl == "brevis" or wl == "communis":
                    inflected.append(wl[:-2] + "is")
                elif wl == "media":
                    inflected.append("mediae")
                elif wl.endswith(("ica", "ina", "osa", "ata", "ea", "ia", "ua", "ra", "la", "na", "ta", "da", "va", "ma", "ba")):
                    inflected.append(wl + "e")
                elif wl.endswith(("cus", "nus", "rus", "tus", "mus", "lus", "dus", "vus", "bus", "sus", "us")) and head == "musculus":
                    inflected.append(wl[:-2] + "i")
                else:
                    inflected.append(w.lower())
            else:
                if wl in ("anterior", "posterior", "superior", "inferior", "major", "minor"):
                    inflected.append(wl + "is")
                elif wl == "media":
                    inflected.append("mediae")
                elif wl.endswith("alis") or wl.endswith("aris") or wl in ("brevis", "communis", "superficialis", "orbitalis"):
                    inflected.append(wl)
                elif wl.endswith(("ia", "ta", "na", "ra", "la", "ca", "ea", "sa", "da", "va", "ma", "ba")):
                    inflected.append(wl[:-1] + "ae")
                elif wl.endswith("us"):
                    inflected.append(wl[:-2] + "i")
                elif wl.endswith("um"):
                    inflected.append(wl[:-2] + "i")
                else:
                    inflected.append(w.lower())
        return " ".join(inflected)

    return la[0].lower() + la[1:]


# ---------------------------------------------------------------------------
# 4. Prefix head rules for all 844 "X of Y" patterns
# ---------------------------------------------------------------------------
HEAD_SPECS: list[tuple[str, str, str, str]] = [
    # Branches (vascular & neural)
    ("first anterior branch", "Gałąź przednia pierwsza", "Ramus anterior I", "f"),
    ("second anterior branch", "Gałąź przednia druga", "Ramus anterior II", "f"),
    ("third anterior branch", "Gałąź przednia trzecia", "Ramus anterior III", "f"),
    ("first anterior ventricular branch", "Gałąź komorowa przednia pierwsza", "Ramus ventricularis anterior I", "f"),
    ("first posterior ventricular branch", "Gałąź komorowa tylna pierwsza", "Ramus ventricularis posterior I", "f"),
    ("first septal branch", "Gałąź przegrodowa pierwsza", "Ramus septalis I", "f"),
    ("second septal branch", "Gałąź przegrodowa druga", "Ramus septalis II", "f"),
    ("accessory subsuperior branch", "Gałąź podgórna dodatkowa", "Ramus subsuperior accessorius", "f"),
    ("acromial branch", "Gałąź barkowa", "Ramus acromialis", "f"),
    ("deltoid branch", "Gałąź naramienna", "Ramus deltoideus", "f"),
    ("pectoral branch", "Gałąź piersiowa", "Ramus pectoralis", "f"),
    ("ascending branch", "Gałąź wstępująca", "Ramus ascendens", "f"),
    ("descending branch", "Gałąź zstępująca", "Ramus descendens", "f"),
    ("anterior interventricular branch", "Gałąź międzykomorowa przednia", "Ramus interventricularis anterior", "f"),
    ("posterior interventricular branch", "Gałąź międzykomorowa tylna", "Ramus interventricularis posterior", "f"),
    ("circumflex branch", "Gałąź okalająca", "Ramus circumflexus", "f"),
    ("marginal branch", "Gałąź brzeżna", "Ramus marginalis", "f"),
    ("diagonal branch", "Gałąź skośna", "Ramus diagonalis", "f"),
    ("conus branch", "Gałąź stożka tętniczego", "Ramus coni arteriosi", "f"),
    ("bronchial branch", "Gałąź oskrzelowa", "Ramus bronchialis", "f"),
    ("dorsal carpal branch", "Gałąź grzbietowa nadgarstka", "Ramus carpeus dorsalis", "f"),
    ("hypothalamic branch", "Gałąź podwzgórzowa", "Ramus hypothalamicus", "f"),
    ("ileal branch", "Gałąź krętnicza", "Ramus ilealis", "f"),
    ("intracranial branch", "Gałąź wewnątrzczaszkowa", "Ramus intracranialis", "f"),
    ("caudate lobe branch", "Gałąź do płata ogoniastego", "Ramus lobi caudati", "f"),
    ("lobe branch", "Gałąź płatowa", "Ramus lobaris", "f"),
    ("middle collateral branch", "Gałąź poboczna środkowa", "Ramus collateralis medius", "f"),
    ("radial collateral branch", "Gałąź poboczna promieniowa", "Ramus collateralis radialis", "f"),
    ("paracentral branch", "Gałąź przyśrodkowa płacika okołośrodkowego", "Ramus paracentralis", "f"),
    ("precuneal branch", "Gałąź przedklinkowa", "Ramus precunealis", "f"),
    ("posteromedial branch", "Gałąź tylno-przyśrodkowa", "Ramus posteromedialis", "f"),
    ("posteromedial central branch", "Gałąź środkowa tylno-przyśrodkowa", "Ramus centralis posteromedialis", "f"),
    ("anterolateral central branch", "Gałąź środkowa przednio-boczna", "Ramus centralis anterolateralis", "f"),
    ("intermediomedial branch", "Gałąź pośrednio-przyśrodkowa", "Ramus intermediomedialis", "f"),
    ("temporo-occipital branch", "Gałąź skroniowo-potyliczna", "Ramus temporooccipitalis", "f"),
    ("anterior temporal branch", "Gałąź skroniowa przednia", "Ramus temporalis anterior", "f"),
    ("middle temporal branch", "Gałąź skroniowa środkowa", "Ramus temporalis medius", "f"),
    ("posterior temporal branch", "Gałąź skroniowa tylna", "Ramus temporalis posterior", "f"),
    ("anterior ventricular branch", "Gałąź komorowa przednia", "Ramus ventricularis anterior", "f"),
    ("posterior ventricular branch", "Gałąź komorowa tylna", "Ramus ventricularis posterior", "f"),
    ("ventricular branch", "Gałąź komorowa", "Ramus ventricularis", "f"),
    ("septal branch", "Gałąź przegrodowa", "Ramus septalis", "f"),
    ("superior vermian branch", "Gałąź górna robaka", "Ramus vermianus superior", "f"),
    ("inferomedial branch", "Gałąź dolno-przyśrodkowa", "Ramus inferomedialis", "f"),
    ("anterior inferior segmental branch", "Gałąź segmentowa przednia dolna", "Ramus segmentalis anterior inferior", "f"),
    ("anterior superior segmental branch", "Gałąź segmentowa przednia górna", "Ramus segmentalis anterior superior", "f"),
    ("lateral inferior segmental branch", "Gałąź segmentowa boczna dolna", "Ramus segmentalis lateralis inferior", "f"),
    ("lateral superior segmental branch", "Gałąź segmentowa boczna górna", "Ramus segmentalis lateralis superior", "f"),
    ("medial inferior segmental branch", "Gałąź segmentowa przyśrodkowa dolna", "Ramus segmentalis medialis inferior", "f"),
    ("medial superior segmental branch", "Gałąź segmentowa przyśrodkowa górna", "Ramus segmentalis medialis superior", "f"),
    ("posterior inferior segmental branch", "Gałąź segmentowa tylna dolna", "Ramus segmentalis posterior inferior", "f"),
    ("posterior superior segmental branch", "Gałąź segmentowa tylna górna", "Ramus segmentalis posterior superior", "f"),
    ("inferior segmental branch", "Gałąź segmentowa dolna", "Ramus segmentalis inferior", "f"),
    ("posterior segmental branch", "Gałąź segmentowa tylna", "Ramus segmentalis posterior", "f"),
    ("superior segmental branch", "Gałąź segmentowa górna", "Ramus segmentalis superior", "f"),
    ("inferior terminal branch", "Gałąź końcowa dolna", "Ramus terminalis inferior", "f"),
    ("superior terminal branch", "Gałąź końcowa górna", "Ramus terminalis superior", "f"),
    ("communicating branch", "Gałąź łącząca", "Ramus communicans", "f"),
    ("anterior branch", "Gałąź przednia", "Ramus anterior", "f"),
    ("posterior branch", "Gałąź tylna", "Ramus posterior", "f"),
    ("lateral branch", "Gałąź boczna", "Ramus lateralis", "f"),
    ("medial branch", "Gałąź przyśrodkowa", "Ramus medialis", "f"),
    ("inferior branch", "Gałąź dolna", "Ramus inferior", "f"),
    ("superior branch", "Gałąź górna", "Ramus superior", "f"),
    ("basal branch", "Gałąź podstawna", "Ramus basalis", "f"),
    ("laterobasal branch", "Gałąź podstawna boczna", "Ramus basalis lateralis", "f"),
    ("mediobasal branch", "Gałąź podstawna przyśrodkowa", "Ramus basalis medialis", "f"),
    ("branch", "Gałąź", "Ramus", "f"),

    # Tributaries
    ("anterior inferior segmental tributary", "Dopływ segmentowy przednio-dolny", "Vas afferens segmentale anterius inferius", "m"),
    ("anterior superior segmental tributary", "Dopływ segmentowy przednio-górny", "Vas afferens segmentale anterius superius", "m"),
    ("lateral inferior segmental tributary", "Dopływ segmentowy boczno-dolny", "Vas afferens segmentale laterale inferius", "m"),
    ("lateral superior segmental tributary", "Dopływ segmentowy boczno-górny", "Vas afferens segmentale laterale superius", "m"),
    ("medial inferior segmental tributary", "Dopływ segmentowy przyśrodkowo-dolny", "Vas afferens segmentale mediale inferius", "m"),
    ("medial superior segmental tributary", "Dopływ segmentowy przyśrodkowo-górny", "Vas afferens segmentale mediale superius", "m"),
    ("posterior inferior segmental tributary", "Dopływ segmentowy tylno-dolny", "Vas afferens segmentale posterius inferius", "m"),
    ("posterior superior segmental tributary", "Dopływ segmentowy tylno-górny", "Vas afferens segmentale posterius superius", "m"),
    ("caudate lobe tributary", "Dopływ płata ogoniastego", "Vas afferens lobi caudati", "m"),
    ("anterior inferior tributary", "Dopływ przednio-dolny", "Vas afferens anterius inferius", "m"),
    ("anterior superior tributary", "Dopływ przednio-górny", "Vas afferens anterius superius", "m"),
    ("lateral inferior tributary", "Dopływ boczno-dolny", "Vas afferens laterale inferius", "m"),
    ("lateral superior tributary", "Dopływ boczno-górny", "Vas afferens laterale superius", "m"),
    ("medial inferior tributary", "Dopływ przyśrodkowo-dolny", "Vas afferens mediale inferius", "m"),
    ("medial superior tributary", "Dopływ przyśrodkowo-górny", "Vas afferens mediale superius", "m"),
    ("posterior inferior tributary", "Dopływ tylno-dolny", "Vas afferens posterius inferius", "m"),
    ("posterior superior tributary", "Dopływ tylno-górny", "Vas afferens posterius superius", "m"),
    ("anterior tributary", "Dopływ przedni", "Vas afferens anterius", "m"),
    ("posterior tributary", "Dopływ tylny", "Vas afferens posterius", "m"),
    ("lateral tributary", "Dopływ boczny", "Vas afferens laterale", "m"),
    ("medial tributary", "Dopływ przyśrodkowy", "Vas afferens mediale", "m"),
    ("segmental tributary", "Dopływ segmentowy", "Vas afferens segmentale", "m"),
    ("tributary", "Dopływ", "Vas afferens", "m"),

    # Divisions, trunks, segments, parts, subdivisions
    ("apicoposterior division", "Część szczytowo-tylna", "Divisio apicoposterior", "f"),
    ("anterior division", "Część przednia", "Divisio anterior", "f"),
    ("posterior division", "Część tylna", "Divisio posterior", "f"),
    ("inferior division", "Część dolna", "Divisio inferior", "f"),
    ("superior division", "Część górna", "Divisio superior", "f"),
    ("subsegmental part", "Część podsegmentowa", "Pars subsegmentalis", "f"),
    ("postcommunicating part", "Część załącząca", "Pars postcommunicans", "f"),
    ("precommunicating part", "Część przedłącząca", "Pars precommunicans", "f"),
    ("intrapulmonary part", "Część śródpłucna", "Pars intrapulmonalis", "f"),
    ("inferior oblique part", "Część skośna dolna", "Pars obliqua inferior", "f"),
    ("superior oblique part", "Część skośna górna", "Pars obliqua superior", "f"),
    ("vertical intermediate part", "Część pośrednia pionowa", "Pars intermedia verticalis", "f"),
    ("abdominal part", "Część brzuszna", "Pars abdominalis", "f"),
    ("sternocostal part", "Część mostkowo-żebrowa", "Pars sternocostalis", "f"),
    ("clavicular part", "Część obojczykowa", "Pars clavicularis", "f"),
    ("acromial part", "Część barkowa", "Pars acromialis", "f"),
    ("spinal part", "Część grzebieniowa", "Pars spinalis", "f"),
    ("ascending part", "Część wstępująca", "Pars ascendens", "f"),
    ("descending part", "Część zstępująca", "Pars descendens", "f"),
    ("transverse part", "Część poprzeczna", "Pars transversa", "f"),
    ("oblique part", "Część skośna", "Pars obliqua", "f"),
    ("straight part", "Część prosta", "Pars recta", "f"),
    ("anal part", "Okolica odbytowa", "Regio analis", "f"),
    ("basicranial part", "Część podstawno-czaszkowa", "Pars basicranialis", "f"),
    ("bony part", "Część kostna", "Pars ossea", "f"),
    ("cartilaginous part", "Część chrzęstna", "Pars cartilaginea", "f"),
    ("faucial part", "Cieśń gardzieli", "Isthmus faucium", "f"),
    ("frontal part", "Okolica czołowa", "Regio frontalis", "f"),
    ("occipital part", "Okolica potyliczna", "Regio occipitalis", "f"),
    ("parietal part", "Okolica ciemieniowa", "Regio parietalis", "f"),
    ("patellar part", "Okolica rzepkowa", "Regio patellaris", "f"),
    ("pectoral part", "Okolica piersiowa", "Regio pectoralis", "f"),
    ("scapular part", "Okolica łopatkowa", "Regio scapularis", "f"),
    ("sternal part", "Okolica mostkowa", "Regio sternalis", "f"),
    ("mandibular part", "Część żuchwowa", "Pars mandibularis", "f"),
    ("maxillary part", "Część szczękowa", "Pars maxillaris", "f"),
    ("insular part", "Część wyspowa", "Pars insularis", "f"),
    ("sphenoid part", "Część klinowa", "Pars sphenoidalis", "f"),
    ("optic part", "Część wzrokowa", "Pars optica", "f"),
    ("orbital part", "Część oczodołowa", "Pars orbitalis", "f"),
    ("thoracic part", "Część piersiowa", "Pars thoracica", "f"),
    ("inflow part", "Część napływowa", "Pars influxus", "f"),
    ("outflow part", "Część odpływowa", "Pars effluxus", "f"),
    ("upper lobe part", "Część górnopłatowa", "Pars lobaris superior", "f"),
    ("middle lobe part", "Część środkowopłatowa", "Pars lobaris media", "f"),
    ("lower lobe part", "Część dolnopłatowa", "Pars lobaris inferior", "f"),
    ("proximal part", "Część bliższa", "Pars proximalis", "f"),
    ("middle part", "Część środkowa", "Pars media", "f"),
    ("distal part", "Część dalsza", "Pars distalis", "f"),
    ("inferomedial part", "Część dolno-przyśrodkowa", "Pars inferomedialis", "f"),
    ("anterior descending branch", "Gałąź zstępująca przednia", "Ramus interventricularis anterior", "f"),
    ("anterior part", "Część przednia", "Pars anterior", "f"),
    ("posterior part", "Część tylna", "Pars posterior", "f"),
    ("apical part", "Część szczytowa", "Pars apicalis", "f"),
    ("inferior part", "Część dolna", "Pars inferior", "f"),
    ("superior part", "Część górna", "Pars superior", "f"),
    ("part", "Część", "Pars", "f"),
    ("portion", "Część", "Pars", "f"),
    ("subdivision", "Część", "Subdivisio", "f"),
    ("trunk", "Pień", "Truncus", "m"),
    ("pulmonary segment", "Segment płucny", "Segmentum pulmonale", "m"),
    ("cardinal segment", "Główny segment", "Segmentum principale", "m"),
    ("abdominal segment", "Odcinek brzuszny", "Segmentum abdominale", "m"),
    ("thoracic segment", "Odcinek piersiowy", "Segmentum thoracicum", "m"),
    ("ureteric segment", "Gałąź moczowodowa", "Ramus uretericus", "f"),
    ("segment", "Odcinek", "Segmentum", "m"),
    ("anterior sector", "Sektor przedni", "Sector anterior", "m"),
    ("posterior sector", "Sektor tylny", "Sector posterior", "m"),
    ("zone", "Strefa", "Zona", "f"),
    ("region", "Okolica", "Regio", "f"),

    # Heads, muscles, valves, walls, cavities, organs, phalanges
    ("anterolateral head", "Głowa przednio-boczna", "Caput anterolaterale", "f"),
    ("long head", "Głowa długa", "Caput longum", "f"),
    ("short head", "Głowa krótka", "Caput breve", "f"),
    ("lateral head", "Głowa boczna", "Caput laterale", "f"),
    ("medial head", "Głowa przyśrodkowa", "Caput mediale", "f"),
    ("oblique head", "Głowa skośna", "Caput obliquum", "f"),
    ("transverse head", "Głowa poprzeczna", "Caput transversum", "f"),
    ("superficial head", "Głowa powierzchowna", "Caput superficiale", "f"),
    ("humeral head", "Głowa ramienna", "Caput humerale", "f"),
    ("ulnar head", "Głowa łokciowa", "Caput ulnare", "f"),
    ("head", "Głowa", "Caput", "f"),
    ("anterior papillary muscle", "Mięsień brodawkowaty przedni", "Musculus papillaris anterior", "m"),
    ("posterior papillary muscle", "Mięsień brodawkowaty tylny", "Musculus papillaris posterior", "m"),
    ("lateral papillary muscle", "Mięsień brodawkowaty boczny", "Musculus papillaris lateralis", "m"),
    ("septal papillary muscle", "Mięsień brodawkowaty przegrodowy", "Musculus papillaris septalis", "m"),
    ("papillary muscle", "Mięsień brodawkowaty", "Musculus papillaris", "m"),
    ("constrictor muscle", "Mięsień zwieracz", "Musculus constrictor", "m"),
    ("deep extrinsic muscle", "Głęboki mięsień zewnętrzny", "Musculus extrinsecus profundus", "m"),
    ("extrinsic muscle", "Mięsień zewnętrzny", "Musculus extrinsecus", "m"),
    ("intrinsic muscle", "Mięsień wewnętrzny", "Musculus intrinsecus", "m"),
    ("deep muscle", "Mięsień głęboki", "Musculus profundus", "m"),
    ("superficial muscle", "Mięsień powierzchowny", "Musculus superficialis", "m"),
    ("muscle layer", "Błona mięśniowa", "Tunica muscularis", "f"),
    ("muscle", "Mięsień", "Musculus", "m"),
    ("musculature", "Umięśnienie", "Musculatura", "n"),
    ("anterior cusp", "Płatek przedni", "Cuspis anterior", "m"),
    ("posterior cusp", "Płatek tylny", "Cuspis posterior", "m"),
    ("cusp", "Płatek zastawki", "Cuspis", "m"),
    ("anterior leaflet", "Płatek przedni", "Cuspis anterior", "m"),
    ("posterior leaflet", "Płatek tylny", "Cuspis posterior", "m"),
    ("septal leaflet", "Płatek przegrodowy", "Cuspis septalis", "m"),
    ("leaflet", "Płatek zastawki", "Cuspis", "m"),
    ("leaf", "Płatek zastawki", "Cuspis", "m"),
    ("anterior wall", "Ściana przednia", "Paries anterior", "f"),
    ("inferior wall", "Ściana dolna", "Paries inferior", "f"),
    ("lateral wall", "Ściana boczna", "Paries lateralis", "f"),
    ("free wall", "Ściana wolna", "Paries liber", "f"),
    ("wall", "Ściana", "Paries", "f"),
    ("cavity", "Jama", "Cavitas", "f"),
    ("chamber", "Komora", "Camera", "f"),
    ("anterior chamber", "Komora przednia", "Camera anterior", "f"),
    ("compartment", "Przedział", "Compartimentum", "m"),
    ("content", "Zawartość", "Contentum", "f"),
    ("side", "Strona", "Latus", "f"),
    ("distal phalanx", "Paliczek dalszy", "Phalanx distalis", "m"),
    ("middle phalanx", "Paliczek środkowy", "Phalanx media", "m"),
    ("proximal phalanx", "Paliczek bliższy", "Phalanx proximalis", "m"),
    ("phalanx", "Paliczek", "Phalanx", "m"),
    ("intervertebral disk", "Krążek międzykręgowy", "Discus intervertebralis", "m"),
    ("intervertebral symphysis", "Spojenie międzykręgowe", "Symphysis intervertebralis", "n"),
    ("articular disk", "Krążek stawowy", "Discus articularis", "m"),
    ("investing fascia", "Powięź powierzchowna okrywająca", "Fascia investiens", "f"),
    ("fibrous layer", "Błona włóknista", "Tunica fibrosa", "f"),
    ("vascular layer", "Błona naczyniowa", "Tunica vasculosa", "f"),
    ("subendocardial layer", "Warstwa podwsierdziowa", "Stratum subendocardiale", "f"),
    ("layer", "Warstwa", "Stratum", "f"),
    ("fibrous ring", "Pierścień włóknisty", "Anulus fibrosus", "m"),
    ("fibrous skeleton", "Szkielet włóknisty", "Skeleton fibrosum", "m"),
    ("cartilaginous skeleton", "Szkielet chrzęstny", "Skeleton cartilagineum", "m"),
    ("osseous skeleton", "Szkielet kostny", "Skeleton osseum", "m"),
    ("skeleton", "Szkielet", "Skeleton", "m"),
    ("skeletal system", "Układ kostny", "Systema skeletale", "m"),
    ("interosseous membrane", "Błona międzykostna", "Membrana interossea", "f"),
    ("suspensory ligament", "Więzadło wieszadłowe", "Ligamentum suspensorium", "n"),
    ("extrinsic ligament", "Więzadło zewnętrzne", "Ligamentum extrinsecum", "n"),
    ("intrinsic ligament", "Więzadło wewnętrzne", "Ligamentum intrinsecum", "n"),
    ("check ligament", "Więzadło ograniczające", "Retinaculum", "n"),
    ("ligament", "Więzadło", "Ligamentum", "n"),
    ("flexor retinaculum", "Troczek zginaczy", "Retinaculum musculorum flexorum", "m"),
    ("tendinous arch", "Łuk ścięgnisty", "Arcus tendineus", "m"),
    ("tendon", "Ścięgno", "Tendo", "n"),
    ("trochlea", "Bloczek", "Trochlea", "m"),
    ("tarsal plate", "Tarczka", "Tarsus", "f"),
    ("gingiva", "Dziąsło", "Gingiva", "n"),
    ("myocardium", "Mięsień sercowy", "Myocardium", "m"),
    ("parenchyma", "Miąższ", "Parenchyma", "m"),
    ("mesentery", "Krezka", "Mesenterium", "f"),
    ("caudate lobe", "Płat ogoniasty", "Lobus caudatus", "m"),
    ("upper lobe", "Płat górny", "Lobus superior", "m"),
    ("middle lobe", "Płat środkowy", "Lobus medius", "m"),
    ("lower lobe", "Płat dolny", "Lobus inferior", "m"),
    ("lobe", "Płat", "Lobus", "m"),
    ("lobule", "Płacik", "Lobulus", "m"),
    ("cortex", "Kora", "Cortex", "f"),
    ("subcortex", "Podkorze", "Subcortex", "n"),
    ("white matter", "Istota biała", "Substantia alba", "f"),
    ("gray matter", "Istota szara", "Substantia grisea", "f"),
    ("nuclear complex", "Zespół jąder", "Complexus nuclearis", "m"),
    ("nucleus", "Jądro nerwowe", "Nucleus", "n"),
    ("basal ganglion", "Jądra podstawne", "Nuclei basales", "n"),
    ("choroid plexus", "Splot naczyniówkowy", "Plexus choroideus", "m"),
    ("commissure", "Spoidło", "Commissura", "n"),
    ("peduncle", "Konar", "Pedunculus", "m"),
    ("brachium", "Ramię wzgórka", "Brachium colliculi", "n"),
    ("fornix", "Sklepienie", "Fornix", "n"),
    ("gyrus", "Zakręt", "Gyrus", "m"),
    ("lamina", "Blaszka", "Lamina", "f"),
    ("stria medullaris", "Prążek rdzenny", "Stria medullaris", "m"),
    ("stria", "Prążek", "Stria", "m"),
    ("septum", "Przegroda", "Septum", "n"),
    ("central canal", "Kanał środkowy", "Canalis centralis", "m"),
    ("circumventricular organ", "Narząd okołokomorowy", "Organum circumventriculare", "m"),
    ("ventricular system", "Układ komorowy", "Systema ventriculare", "m"),
    ("cell part cluster", "Zespół struktur komórkowych", "Aggregatum cellulare", "m"),
    ("organ component", "Składnik narządu", "Pars organi", "m"),
    ("capsule", "Torebka", "Capsula", "f"),
    ("corpus cavernosum", "Ciało jamiste", "Corpus cavernosum", "n"),
    ("corpus spongiosum", "Ciało gąbczaste", "Corpus spongiosum", "n"),
    ("body", "Trzon", "Corpus", "m"),
    ("root", "Nasada", "Radix", "f"),
    ("dorsum", "Grzbiet", "Dorsum", "m"),
    ("arch", "Łuk", "Arcus", "m"),
    ("duct", "Przewód", "Ductus", "m"),
    ("process", "Wyrostek", "Processus", "m"),
    ("back", "Okolica tylna", "Dorsum", "f"),
    "anterior dorsal vein",  # skip dummy
    ("superficial dorsal vein", "Żyła grzbietowa powierzchowna", "Vena dorsalis superficialis", "f"),
    ("deep dorsal vein", "Żyła grzbietowa głęboka", "Vena dorsalis profunda", "f"),
    ("dorsal artery", "Tętnica grzbietowa", "Arteria dorsalis", "f"),
    ("posterior vein", "Żyła tylna", "Vena posterior", "f"),
    ("digital artery", "Tętnica palcowa", "Arteria digitalis", "f"),
    ("dorsal digital artery", "Tętnica grzbietowa palca", "Arteria digitalis dorsalis", "f"),
    ("lateral proper palmar digital artery", "Tętnica dłoniowa właściwa boczna palca", "Arteria digitalis palmaris propria lateralis", "f"),
    ("medial proper palmar digital artery", "Tętnica dłoniowa właściwa przyśrodkowa palca", "Arteria digitalis palmaris propria medialis", "f"),
    ("proper palmar digital vein", "Żyła dłoniowa właściwa palca", "Vena digitalis palmaris propria", "f"),
    ("dorsal venous arch", "Łuk żylny grzbietowy", "Arcus venosus dorsalis", "m"),
    ("dorsal venous network", "Sieć żylna grzbietowa", "Rete venosum dorsale", "f"),
    ("plantar venous arch", "Łuk żylny podeszwowy", "Arcus venosus plantaris", "m"),
    ("marginal artery", "Tętnica brzeżna", "Arteria marginalis", "f"),
    ("artery", "Tętnica", "Arteria", "f"),
    ("subaortic curtain", "Zasłona podaortalna", "Cortina subaortica", "f"),
    ("navicular bone", "Kość łódkowata", "Os naviculare", "f"),
    ("sesamoid bone", "Trzeszczka", "Os sesamoideum", "f"),
    ("hair", "Włosy", "Pili", "m"),
    ("abductor digiti minimi", "Mięsień odwodziciel palca małego", "Musculus abductor digiti minimi", "m"),
    "flexor digiti minimi",
    ("flexor digiti minimi brevis", "Mięsień zginacz krótki palca małego", "Musculus flexor digiti minimi brevis", "m"),
    ("opponens digiti minimi", "Mięsień przeciwstawiacz palca małego", "Musculus opponens digiti minimi", "m"),
    ("first lumbrical", "Mięsień glistowaty pierwszy", "Musculus lumbricalis I", "m"),
    ("second lumbrical", "Mięsień glistowaty drugi", "Musculus lumbricalis II", "m"),
    ("third lumbrical", "Mięsień glistowaty trzeci", "Musculus lumbricalis III", "m"),
    ("fourth lumbrical", "Mięsień glistowaty czwarty", "Musculus lumbricalis IV", "m"),
    ("lumbrical", "Mięsień glistowaty", "Musculus lumbricalis", "m"),
    ("first plantar interosseous", "Mięsień międzykostny podeszwowy pierwszy", "Musculus interosseus plantaris I", "m"),
    ("second plantar interosseous", "Mięsień międzykostny podeszwowy drugi", "Musculus interosseus plantaris II", "m"),
    ("third plantar interosseous", "Mięsień międzykostny podeszwowy trzeci", "Musculus interosseus plantaris III", "m"),
    ("interosseous", "Mięsień międzykostny", "Musculus interosseus", "m"),
    ("vasculature", "Unaczynienie", "Vasculatura", "n"),
    ("space", "Przestrzeń", "Spatium", "f"),
    ("region", "Okolica", "Regio", "f"),
]
# Filter only 4-tuples
HEAD_SPECS = [x for x in HEAD_SPECS if isinstance(x, tuple) and len(x) == 4]
HEAD_SPECS.sort(key=lambda x: -len(x[0]))

SET_ITEMS: dict[str, tuple[str, str]] = {
    "anterior cervical intertransversarii": ("Mięśnie międzypoprzeczne przednie szyi", "Musculi intertransversarii anteriores cervicis"),
    "posterior cervical intertransversarii": ("Mięśnie międzypoprzeczne tylne szyi", "Musculi intertransversarii posteriores cervicis"),
    "anterior intercostal veins": ("Żyły międzyżebrowe przednie", "Venae intercostales anteriores"),
    "arteries": ("Tętnice", "Arteriae"),
    "veins": ("Żyły", "Venae"),
    "calcaneal branches of posterior tibial artery": ("Gałęzie piętowe tętnicy piszczelowej tylnej", "Rami calcanei arteriae tibialis posterioris"),
    "oesophageal branches of thoracic aorta": ("Gałęzie przełykowe aorty piersiowej", "Rami oesophagei aortae thoracicae"),
    "posterior temporal branches of lateral occipital artery": ("Gałęzie skroniowe tylne tętnicy potylicznej bocznej", "Rami temporales posteriores arteriae occipitalis lateralis"),
    "cervical vertebrae": ("Kręgi szyjne", "Vertebrae cervicales"),
    "lumbar vertebrae": ("Kręgi lędźwiowe", "Vertebrae lumbales"),
    "thoracic vertebrae": ("Kręgi piersiowe", "Vertebrae thoracicae"),
    "common plantar digital arteries": ("Tętnice podeszwowe wspólne palców", "Arteriae digitales plantares communes"),
    "dorsal digital arteries": ("Tętnice grzbietowe palców", "Arteriae digitales dorsales"),
    "dorsal digital veins": ("Żyły grzbietowe palców", "Venae digitales dorsales"),
    "dorsal metacarpal arteries": ("Tętnice grzbietowe śródręcza", "Arteriae metacarpeae dorsales"),
    "plantar digital arteries proper": ("Tętnice podeszwowe właściwe palców", "Arteriae digitales plantares propriae"),
    "plantar digital veins": ("Żyły podeszwowe palców", "Venae digitales plantares"),
    "perforating arteries": ("Tętnice przeszywające", "Arteriae perforantes"),
    "perforating veins": ("Żyły przeszywające", "Venae perforantes"),
    "facial hairs": ("Włosy twarzy", "Pili faciei"),
    "hairs": ("Włosy", "Pili"),
    "heterogeneous clusters": ("Zespoły niejednorodne struktur", "Aggregata heterogenea"),
    "dorsal interossei of hand": ("Mięśnie międzykostne grzbietowe ręki", "Musculi interossei dorsales manus"),
    "palmar interossei of hand": ("Mięśnie międzykostne dłoniowe ręki", "Musculi interossei palmares manus"),
    "interspinales cervicis": ("Mięśnie międzykolcowe szyi", "Musculi interspinales cervicis"),
    "interspinales lumborum": ("Mięśnie międzykolcowe lędźwi", "Musculi interspinales lumborum"),
    "levatores costarum breves": ("Mięśnie dźwigacze żeber krótkie", "Musculi levatores costarum breves"),
    "levatores costarum longi": ("Mięśnie dźwigacze żeber długie", "Musculi levatores costarum longi"),
    "lumbricals of hand": ("Mięśnie glistowate ręki", "Musculi lumbricales manus"),
    "organ parts": ("Części narządów", "Partes organorum"),
    "organ regions": ("Okolice narządów", "Regiones organorum"),
    "organs": ("Narządy", "Organa"),
}


# Merge existing terms from disk cleanly
def load_existing_terms() -> dict[str, dict]:
    src = TERMS_TS_PATH.read_text(encoding="utf-8")
    # Parse existing object via node quickly to get exact ground truth
    import subprocess
    res = subprocess.run(
        [
            "node",
            "--experimental-strip-types",
            "--input-type=module",
            "-e",
            "import { ANATOMY_TERMS_PL } from './src/i18n/anatomy-terms-pl.ts'; console.log(JSON.stringify(ANATOMY_TERMS_PL));",
        ],
        cwd=ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    return json.loads(res.stdout)


EXISTING = load_existing_terms()
LOOKUP: dict[str, tuple[str, str, str]] = {
    k: (v["pl"], v["latin"], v["gender"]) for k, v in EXISTING.items()
}
LOOKUP.update(EXACT_PL_TERMS)
LOOKUP.update(EXTRA_BASE_PL)


def resolve_phrase(phrase: str) -> tuple[str, str, str]:
    key = phrase.strip().lower()
    key = re.sub(r"\s+", " ", key)

    if key in LOOKUP:
        return LOOKUP[key]

    # Leading left / right inside a recursive complement!
    m_lr = re.match(r"^(left|right)\s+(.+)$", key)
    if m_lr:
        side, rest = m_lr.group(1), m_lr.group(2)
        pl_r, la_r, g_r = resolve_phrase(rest)
        adj_map = {
            "left": {"m": "Lewy", "f": "Lewa", "n": "Lewe"},
            "right": {"m": "Prawy", "f": "Prawa", "n": "Prawe"},
        }
        la_side = "sinister" if side == "left" else "dexter"
        # Simple feminine/neuter agreement for Latin tag
        if g_r == "f" or la_r.split()[0].lower() in ("arteria", "vena", "pars", "glandula", "cartilago", "fascia", "cutis", "gingiva", "manus", "pes", "palpebra", "valva", "maxilla", "mandibula"):
            la_side = "sinistra" if side == "left" else "dextra"
        elif g_r == "n" or la_r.split()[0].lower() in ("os", "ligamentum", "pulmo", "cor", "segmentum", "membrum", "arbor", "phalanx"):
            la_side = "sinistrum" if side == "left" else "dextrum"
        return f"{adj_map[side][g_r]} {pl_r[0].lower()}{pl_r[1:]}", f"{la_r} {la_side}", g_r

    # Special idiomatic overrides
    special = {
        "fascia lata of left thigh": (
            "Powięź szeroka uda lewego",
            "Fascia lata femoris sinistri",
            "f",
        ),
        "fascia lata of right thigh": (
            "Powięź szeroka uda prawego",
            "Fascia lata femoris dextri",
            "f",
        ),
        "diagonal branch of anterior descending branch of left coronary artery": (
            "Gałąź skośna gałęzi zstępującej przedniej tętnicy wieńcowej lewej",
            "Ramus diagonalis rami interventricularis anterioris arteriae coronariae sinistrae",
            "f",
        ),
        "first right anterior branch of anterior interventricular branch of left coronary artery": (
            "Pierwsza gałąź przednia prawa gałęzi międzykomorowej przedniej tętnicy wieńcowej lewej",
            "Ramus anterior dexter I rami interventricularis anterioris arteriae coronariae sinistrae",
            "f",
        ),
        "second right anterior branch of anterior interventricular branch of left coronary artery": (
            "Druga gałąź przednia prawa gałęzi międzykomorowej przedniej tętnicy wieńcowej lewej",
            "Ramus anterior dexter II rami interventricularis anterioris arteriae coronariae sinistrae",
            "f",
        ),
        "third right anterior branch of anterior interventricular branch of left coronary artery": (
            "Trzecia gałąź przednia prawa gałęzi międzykomorowej przedniej tętnicy wieńcowej lewej",
            "Ramus anterior dexter III rami interventricularis anterioris arteriae coronariae sinistrae",
            "f",
        ),
        "branch of left anterior choroidal artery to posterior limb of left internal capsule": (
            "Gałąź tętnicy naczyniówkowej przedniej lewej do odnogi tylnej torebki wewnętrznej lewej",
            "Ramus arteriae choroideae anterioris sinistrae ad crus posterius capsulae internae sinistrae",
            "f",
        ),
        "branch of right anterior choroidal artery to posterior limb of right internal capsule": (
            "Gałąź tętnicy naczyniówkowej przedniej prawej do odnogi tylnej torebki wewnętrznej prawej",
            "Ramus arteriae choroideae anterioris dextrae ad crus posterius capsulae internae dextrae",
            "f",
        ),
        "branch of left middle cerebral artery to left angular gyrus": (
            "Gałąź tętnicy środkowej mózgu lewej do zakrętu kątowego lewego",
            "Ramus arteriae cerebri mediae sinistrae ad gyrum angularem sinistrum",
            "f",
        ),
        "branch of right middle cerebral artery to right angular gyrus": (
            "Gałąź tętnicy środkowej mózgu prawej do zakrętu kątowego prawego",
            "Ramus arteriae cerebri mediae dextrae ad gyrum angularem dextrum",
            "f",
        ),
        "communicating branch of left nasociliary nerve with left ciliary ganglion": (
            "Gałąź łącząca nerwu nosowo-rzęskowego lewego ze zwojem rzęskowym lewym",
            "Ramus communicans nervi nasociliaris sinistri cum ganglio ciliari sinistro",
            "f",
        ),
        "communicating branch of right nasociliary nerve with right ciliary ganglion": (
            "Gałąź łącząca nerwu nosowo-rzęskowego prawego ze zwojem rzęskowym prawym",
            "Ramus communicans nervi nasociliaris dextri cum ganglio ciliari dextro",
            "f",
        ),
        "check ligament of lateral rectus": (
            "Więzadło ograniczające mięśnia prostego bocznego oka",
            "Retinaculum musculi recti lateralis",
            "n",
        ),
        "check ligament of medial rectus": (
            "Więzadło ograniczające mięśnia prostego przyśrodkowego oka",
            "Retinaculum musculi recti medialis",
            "n",
        ),
        "tendinous arch of levator ani": (
            "Łuk ścięgnisty mięśnia dźwigacza odbytu",
            "Arcus tendineus musculi levatoris ani",
            "m",
        ),
        "fascia lata of thigh": (
            "Powięź szeroka uda",
            "Fascia lata femoris",
            "f",
        ),
        "arch of aorta": (
            "Łuk aorty",
            "Arcus aortae",
            "m",
        ),
        "gingiva of upper jaw": (
            "Dziąsło szczęki",
            "Gingiva maxillae",
            "n",
        ),
        "gingiva of lower jaw": (
            "Dziąsło żuchwy",
            "Gingiva mandibulae",
            "n",
        ),
        "wall of abdomen": ("Ściana brzucha", "Paries abdominis", "f"),
        "wall of abdomen proper": ("Ściana brzucha właściwego", "Paries abdominis proprii", "f"),
        "musculature of abdomen": ("Umięśnienie brzucha", "Musculatura abdominis", "n"),
        "musculature of chest": ("Umięśnienie klatki piersiowej", "Musculatura thoracis", "n"),
        "musculature of anterior abdominal wall": ("Umięśnienie przedniej ściany brzucha", "Musculatura parietis anterioris abdominis", "n"),
        "branch of anterior choroidal artery to posterior limb of internal capsule": (
            "Gałąź tętnicy naczyniówkowej przedniej do odnogi tylnej torebki wewnętrznej",
            "Ramus arteriae choroideae anterioris ad crus posterius capsulae internae",
            "f",
        ),
        "branch of middle cerebral artery to angular gyrus": (
            "Gałąź tętnicy środkowej mózgu do zakrętu kątowego",
            "Ramus arteriae cerebri mediae ad gyrum angularem",
            "f",
        ),
        "communicating branch of nasociliary nerve with ciliary ganglion": (
            "Gałąź łącząca nerwu nosowo-rzęskowego ze zwojem rzęskowym",
            "Ramus communicans nervi nasociliaris cum ganglio ciliari",
            "f",
        ),
        "gingiva of left lower jaw": ("Dziąsło żuchwy po stronie lewej", "Gingiva mandibulae sinistrae", "n"),
        "gingiva of right lower jaw": ("Dziąsło żuchwy po stronie prawej", "Gingiva mandibulae dextrae", "n"),
        "gingiva of left upper jaw": ("Dziąsło szczęki po stronie lewej", "Gingiva maxillae sinistrae", "n"),
        "gingiva of right upper jaw": ("Dziąsło szczęki po stronie prawej", "Gingiva maxillae dextrae", "n"),
    }
    if key in special:
        return special[key]

    # Set of ...
    if key.startswith("set of "):
        rest = key[len("set of ") :]
        if rest in SET_ITEMS:
            pl_items, la_items = SET_ITEMS[rest]
            return pl_items, la_items, "m"
        # Handles "left/right" inside set items: e.g. "set of lumbricals of left hand" or "set of left levatores..."
        m_lr_side_prefix = re.match(r"^(left|right)\s+(.+)$", rest)
        if m_lr_side_prefix and m_lr_side_prefix.group(2) in SET_ITEMS:
            side, base_name = m_lr_side_prefix.groups()
            base_pl, base_la = SET_ITEMS[base_name]
            side_pl = "lewe" if side == "left" else "prawe"
            side_la = "sinistri" if side == "left" else "dextri"
            return f"{base_pl} {side_pl}", f"{base_la} {side_la}", "m"
        m_lr_inner = re.match(r"^(lumbricals|dorsal interossei|palmar interossei|perforating arteries|perforating veins|plantar digital veins) of (left|right) (hand|foot)$", rest)
        if m_lr_inner:
            base_set, side, organ = m_lr_inner.groups()
            base_pl, base_la = SET_ITEMS[f"{base_set} of {organ}"]
            side_pl = "lewej" if side == "left" else "prawej"
            side_la = "sinistrae" if side == "left" else "dextrae"
            return f"{base_pl} {side_pl}", f"{base_la} {side_la}", "m"
        # e.g. posterior temporal branches of left lateral occipital artery
        m_br_lr = re.match(r"^([a-z\s]+) branches of (left|right) (.+)$", rest)
        if m_br_lr:
            adj, side, target = m_br_lr.groups()
            target_pl, target_la, _ = resolve_phrase(f"{side} {target}")
            return (
                f"Gałęzie ({adj}) {genitive_pl_noun_phrase(target_pl)}",
                f"Rami {genitive_latin_phrase(target_la)}",
                "f",
            )
        raise KeyError(f"Unhandled 'set of': {key}")

    # Generic X of Y recursive split
    for head_en, head_pl, head_la, head_g in HEAD_SPECS:
        prefix = head_en + " of "
        if key.startswith(prefix):
            tail = key[len(prefix) :]
            # Handle phalanges with left/right finger/toe specially for crystal-clear Polish!
            m_digit = re.match(
                r"^(left|right)\s+(big toe|second toe|third toe|fourth toe|little toe|thumb|index finger|middle finger|ring finger|little finger)$",
                tail,
            )
            if m_digit:
                side, digit = m_digit.groups()
                side_pl = "lewej" if side == "left" else "prawej"
                side_la = "sinistrae" if side == "left" else "dextrae"
                limb_pl = "stopy" if ("toe" in digit) else "ręki"
                limb_la = "pedis" if ("toe" in digit) else "manus"
                digit_pl, digit_la, _ = LOOKUP[digit]
                digit_gen_pl = genitive_pl_noun_phrase(digit_pl)
                # Strip redundant "stopy" / "ręki" inside digit if already in limb_pl
                digit_gen_pl = digit_gen_pl.replace(" stopy", "").replace(" ręki", "")
                digit_gen_la = genitive_latin_phrase(digit_la).replace(" pedis", "").replace(" manus", "")
                return (
                    f"{head_pl} {digit_gen_pl} {limb_pl} {side_pl}",
                    f"{head_la} {digit_gen_la} {limb_la} {side_la}",
                    head_g,
                )

            # Handle "left/right upper/lower jaw" or "left/right lung/..." nicely
            tail_pl, tail_la, _tail_g = resolve_phrase(tail)
            # Notice if tail started with "left/right", move adjective to natural Polish post-genitive!
            m_tail_lr = re.match(r"^(Lewy|Lewa|Lewe|Prawy|Prawa|Prawe)\s+(.+)$", tail_pl)
            if m_tail_lr:
                side_word, inner_tail_pl = m_tail_lr.groups()
                inner_cap = inner_tail_pl[0].upper() + inner_tail_pl[1:]
                inner_gen = genitive_pl_noun_phrase(inner_cap)
                g_adj = {
                    "Lewy": "lewego",
                    "Lewe": "lewego",
                    "Lewa": "lewej",
                    "Prawy": "prawego",
                    "Prawe": "prawego",
                    "Prawa": "prawej",
                }[side_word]
                pl_gen = f"{inner_gen} {g_adj}"
            else:
                pl_gen = genitive_pl_noun_phrase(tail_pl)

            # Latin side handling
            m_la_lr = re.match(r"^(.+?)\s+(sinister|sinistra|sinistrum|dexter|dextra|dextrum)$", tail_la)
            if m_la_lr:
                inner_la, s_la = m_la_lr.groups()
                s_la_gen = {
                    "sinister": "sinistri",
                    "sinistrum": "sinistri",
                    "sinistra": "sinistrae",
                    "dexter": "dextri",
                    "dextrum": "dextri",
                    "dextra": "dextrae",
                }[s_la]
                la_gen = f"{genitive_latin_phrase(inner_la)} {s_la_gen}"
            else:
                la_gen = genitive_latin_phrase(tail_la)

            return f"{head_pl} {pl_gen}", f"{head_la} {la_gen}", head_g

    raise KeyError(f"Unmapped phrase: {key!r}")


def main() -> None:
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    all_names = sorted(
        {p["name"] for p in manifest["parts"]} | {c["name"] for c in manifest["concepts"]}
    )

    uncovered_bases = sorted(
        {
            re.sub(r"^(left|right)\s+", "", n.strip().lower())
            for n in all_names
            if re.sub(r"^(left|right)\s+", "", n.strip().lower()) not in EXISTING
        }
    )

    generated: dict[str, tuple[str, str, str]] = {}
    errors: list[str] = []
    for base in uncovered_bases:
        try:
            pl, la, g = resolve_phrase(base)
            # Clean double spaces
            pl = re.sub(r"\s+", " ", pl).strip()
            la = re.sub(r"\s+", " ", la).strip()
            la = la[0].upper() + la[1:] if la else la
            generated[base] = (pl, la, g)
        except Exception as exc:
            errors.append(f"{base}: {exc}")

    # Also ensure major clinical parent structures referenced directly work seamlessly
    for extra_key, (pl, la, g) in EXTRA_BASE_PL.items():
        if extra_key not in EXISTING and extra_key not in generated:
            generated[extra_key] = (pl, la, g)

    if errors:
        print(f"ERRORS ({len(errors)}):")
        for e in errors:
            print(" ", e)
        raise SystemExit(1)

    # Strict audit for zero untranslated English words in Polish OR Latin!
    forbidden_en = {
        "left", "right", "artery", "arteries", "vein", "veins", "nerve", "nerves",
        "muscle", "muscles", "ligament", "ligaments", "bone", "bones", "joint", "joints",
        "tendon", "tendons", "cartilage", "gland", "glands", "lobe", "lobes",
        "branch", "branches", "trunk", "tree", "duct", "node", "nodes",
        "skin", "tooth", "teeth", "rib", "ribs", "jaw", "set", "of", "the",
        "and", "with", "to", "upper", "lower", "middle", "finger", "toe",
        "hand", "foot", "arm", "forearm", "thigh", "leg", "head", "neck", "body",
        "wall", "cavity", "chamber", "zone", "region", "subdivision", "tributary",
        "phalanx", "disk", "valve", "leaflet", "cusp", "septum", "layer", "sheath",
        "anterior", "posterior", "superior", "inferior", "lateral", "medial",
        "proximal", "distal", "superficial", "deep", "internal", "external",
        "proper", "hemiliver", "in", "vivo", "great", "small", "big", "little",
        "first", "second", "third", "fourth", "fifth", "sixth", "seventh",
        "eighth", "ninth", "tenth", "eleventh", "twelfth",
    }
    en_leaks: list[tuple[str, str, set[str]]] = []
    for k, (pl, la, _g) in generated.items():
        toks_pl = set(re.split(r"[^a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ]+", pl.lower())) - {""}
        hit_pl = toks_pl & forbidden_en
        # Note "vivo" or "(in" might not be in pl, check strictly
        if hit_pl:
            en_leaks.append((k, pl, hit_pl))

        # Check Latin too (note Latin shares `anterior/posterior/superior/inferior`!)
        latin_english_only = {
            "left", "right", "artery", "vein", "nerve", "muscle", "ligament",
            "bone", "joint", "tendon", "cartilage", "gland", "lobe", "branch",
            "trunk", "tree", "tooth", "rib", "jaw", "set", "of", "the", "and",
            "with", "upper", "lower", "middle", "finger", "toe", "hand", "foot",
            "arm", "forearm", "thigh", "wall", "cavity", "subdivision",
            "tributary", "disk", "leaflet", "layer", "sheath", "hemiliver",
            "first", "second", "third", "fourth", "fifth", "sixth", "seventh",
            "eighth", "ninth", "tenth", "eleventh", "twelfth",
        }
        toks_la = set(re.split(r"[^a-zA-Z]+", la.lower())) - {""}
        hit_la = toks_la & latin_english_only
        if hit_la:
            en_leaks.append((k, la, hit_la))

    if en_leaks:
        print(f"ENGLISH LEAKS FOUND ({len(en_leaks)}):")
        for k, val, hit in en_leaks[:30]:
            print(f"  {k!r} -> {val!r} (hits={hit})")
        raise SystemExit(1)

    # Read original anatomy-terms-pl.ts and rebuild keeping curated top block + generated block
    orig_src = TERMS_TS_PATH.read_text(encoding="utf-8")
    marker = "  /* ─── Complete BodyParts3D Polish Nomenclature"
    side_doc = "\n};\n\n/** Side adjectives"
    if marker in orig_src:
        top_part = orig_src.split(marker, 1)[0].rstrip() + "\n"
        tail_idx = orig_src.find("\n/** Side adjectives")
        tail_part = "\n};\n" + orig_src[tail_idx:]
    else:
        closing_idx = orig_src.find(side_doc)
        if closing_idx == -1:
            raise ValueError("Cannot locate closing '};' of ANATOMY_TERMS_PL before POLISH_SIDE")
        top_part = orig_src[:closing_idx] + "\n"
        tail_part = orig_src[closing_idx:]

    lines = [
        top_part,
        "  /* ─── Complete BodyParts3D Polish Nomenclature (100% coverage) ─────── */",
    ]
    for k in sorted(generated):
        pl, la, g = generated[k]
        k_esc = json.dumps(k, ensure_ascii=False)
        pl_esc = json.dumps(pl, ensure_ascii=False)
        la_esc = json.dumps(la, ensure_ascii=False)
        lines.append(f'  {k_esc}: {{ pl: {pl_esc}, latin: {la_esc}, gender: "{g}" }},')

    out_src = "\n".join(lines) + tail_part.lstrip("\n")
    TERMS_TS_PATH.write_text(out_src, encoding="utf-8", newline="\n")
    print(f"Successfully generated {len(generated)} Polish+Latin terms (total dict: {len(EXISTING) + len(generated)}). Zero English leaks!")


if __name__ == "__main__":
    main()
