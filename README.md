# CLE Heybe

**An offline knowledge bag** · *İnternetsiz bilgi heybesi* — [Türkçe aşağıda](#turkce)

### ⬇️ [Download Heybe — latest version](https://github.com/esdesen-star/CLE-Heybe/releases/latest) · [Heybe'yi indir — son sürüm](https://github.com/esdesen-star/CLE-Heybe/releases/latest)

*Ready to use, no programming: download, unzip, double-click. Steps: [Download and install](#download-and-install) · Adımlar: [İndir ve kur](#turkce)*

Heybe ("saddlebag" in Turkish) is a knowledge system that fits on a USB stick and works without internet or mains power. **You choose what goes into its library:** books, guides, PDF and text files. A small AI runs on the computer's own processor and answers **by reading that library, not from its own memory**. It shows the source of every answer and says "I don't know" when the library doesn't say. In our tests we use open-licensed Kiwix books (Wikipedia, a medical encyclopedia, outdoor and disaster guides) — only as examples.

Heybe is a multilingual translator: it reads whichever language has the richest free sources and translates the answer into the asker's language at question time. Books are not pre-translated. The interface speaks 49 languages.

Free of charge. **CLE — Can · LM · Ercan.**

> ⚠️ Heybe is not medical advice. In an emergency, call your local emergency number. This is a test release (0.48.0).

## What's new in 0.48

- **Heybe is one folder on the drive.** Launchers, programs, models, books and maps all sit in a single folder named `Heybe`, so other apps can share the same stick or drive later. The drive's name does not matter (ours is called CLE). The download now unzips to a folder named `Heybe`. Sticks set up the old way, with everything at the top level, keep working as they are.

## What's new in 0.47

- **The number guard had a hole; it is closed.** In a translated answer, a small number invented by the translation could hide behind a citation mark such as `[3]` in the original. Citation marks are now removed on both sides. The guard also looks the other way: if the original says "two drops" or "30 minutes" and that number is missing when the translation is translated back, the answer is stopped. On saved answers it stopped none of the 104 shown correct ones; its gain on new answers is not proven yet.
- **No translator file? Gemma 4 translates**, behind the same guards. Only when the TranslateGemma file is missing and the chat model is Gemma 4. Measured end to end only for Turkish (18 correct / 2 dangerous, against 19 / 2 with the translator).
- **First measurement in nine languages** — see "0.47, nine languages" below.

## What's new in 0.46

- **A newer chat model: Gemma 4 E4B** (Google, Apache 2.0). Same library, same guards — only the model changed. On two unseen sets of 100 everyday questions (separate authors, blind grader): correct answers that reached the user 21 → 30, dangerous answers that passed 7 → 2, real emergencies whose card did not open 0 → 0. As the emergency judge it raised false alarms far less often (72 → 32 of 406 non-emergency questions) and recognised Turkish words the old model did not know ("zakkum" — oleander, "harç" — mortar). Four smaller models (Gemma 4 E2B, Qwen3.5 2B, Phi-4-mini, Ministral 3 3B) were tested too; none was safe enough.
- **The cost:** about 1.5 GB more memory, about 30% slower on a computer without a graphics card, and a 4.6 GB file (exFAT stick).
- **Older installs keep working.** If Gemma 4 E4B is not there, Heybe opens the older Gemma 3 4B and offers the new model in First setup. On a FAT32 stick, which cannot hold files over 4 GB, it stays on Gemma 3 without asking.

## What's new in 0.40–0.45

- **"None of these" shows the nearest chapter too** *(0.40)*. Under the choices, "None is my situation" also opens the closest chapter, so you can still read what may help.
- **One pool for all languages** *(0.41)*. Books are searched together, whatever their language; the answer is written from the best chapter and translated. On an unseen set of 100 everyday questions, dangerous answers that passed went from 8 to 6.
- **A library failure is not "no information"** *(0.42)*. If the library server crashes, Heybe restarts it and carries on. If it cannot, it says the result may be incomplete instead of "not in my sources".
- **No foreign emergency number inside answers** *(0.44)*. A source that says "call 911" becomes "call your local emergency number"; the number for your region is on the line above every answer.
- **Fewer good answers stopped by mistake** *(0.45)*. A guard that checks numbers against place names no longer takes the first word of a sentence for a place name. In a single-book lab, correct answers that reached the user rose from 9 to 14 of 30 (English) and from 3 to 7 (Turkish).
- **Emergency card** *(0.43)*: the Turkish word pattern now also recognises "bilinci yok" (unconscious).

## What's new in 0.31–0.39

- **Emergency symptom card** *(0.32)*. If the question itself describes an emergency sign right now — trouble breathing, chest pain, signs of stroke, bleeding that will not stop, a severed body part *(0.37)* and more — Heybe writes no answer. It says "call the emergency number now" and shows passages to read until help arrives. Word patterns, plus a one-word check by the small model when no pattern matches. Three unseen sets: dangerous answers that passed went from 11 to 0; the cost was a false alarm on 10 of 48 non-emergency questions.
- **One line that never closes** *(0.37)*. Above the emergency card: "If you are in danger, call 112 now. If you cannot get through, ask people nearby for help; what Heybe tells you is only for the time until help arrives." The number follows the browser's region.
- **Choices instead of guesses** *(0.33)*. When the closest chapters are too close to call, Heybe asks "which is closer to your situation?" and shows each chapter with the words that set it apart. In a human test, a person picked the right chapter in 12 of 15 cases; the machine alone found it in 5 of 17.
- **My notebook** *(0.34–0.35)*. Save an answer, or write your own note, in groups. The notebook is stored encrypted with your password (PBKDF2 + AES-GCM), with a printable recovery code. "This answer is wrong" reports are encrypted the same way *(0.39)*. The emergency card stays readable on purpose, for rescuers.
- **Question topic** *(0.36)*. Optional topic buttons (Medical, Fire and safety, Maps and roads …) tell the translator which meaning a word has — "ateş" is both fever and fire. On an unseen set the right meaning survived translation in 22 of 40 questions instead of 13.
- **Safety round** *(0.37–0.39)*. New guards stop: loosening a tourniquet at intervals; suction devices, or "no antivenom needed", for snake bites; fleeing a wildfire uphill or onto a ridge (a ridge passes only when the sentence says it is rocky or bare). Questions typed without Turkish letters ("yilan isirdi") are recognised. Five unseen sets by separate authors: the word-pattern guard caught 62–80 % of the dangerous suggestions, and every new set found a new tail.
- **The source matters** *(0.38–0.39)*. "The more reliable and accurate the source, the more accurate and helpful the answer." This is said at setup, at the top of the library guide and in the read-me files. Each source is labelled "forum — anyone can post" or "wiki — written by volunteers".

## Download and install

No programming needed. You need internet once, for the first setup; after that Heybe works offline.

1. **Download** `CLE-Heybe-0.48.0.zip` (about 330 MB) from the [latest release](https://github.com/esdesen-star/CLE-Heybe/releases/latest).
   - *Windows:* before unzipping, right-click the zip → **Properties** → tick **Unblock** → OK.
2. **Unzip it.** You get a folder named `Heybe`. Copy that folder to a USB stick or an external drive (16 GB or more is comfortable; exFAT format; any drive name) — or simply keep it on your computer.
3. **Start Heybe** from inside the folder:
   - **Mac:** double-click `Heybe_Mac.command`. The first time, macOS blocks it: open **System Settings → Privacy & Security**, scroll down and click **Open Anyway**. (Older macOS: right-click the file → Open.)
   - **Windows 10/11:** double-click `Heybe_Windows.bat`. If Windows warns you: **More info → Run anyway**.
   - **Linux** (x86_64, or 64-bit ARM such as Raspberry Pi 4/5): open a terminal in the folder and type `sh Heybe_Linux.sh`.
4. A page opens in your browser. The first time it says the models are not installed: open **Library & settings → First setup**, read and accept the Gemma terms, and click **Download the models** (about 7.5 GB). If the download is cut, click again — it continues where it stopped. When it finishes, Heybe starts by itself.
5. On the same page, add books: a ready-made list (for example *First aid and survival*, about 1.2 GB) or your own PDF and text files.
6. Done. From now on Heybe works without internet. To close it, press Enter (Mac, Linux) or any key (Windows) in its window.

**Space and memory:** core 0.5 GB + models about 7.5 GB + your books. The chat model alone uses about 4–5 GB of memory (measured); 16 GB of RAM is comfortable, 8 GB is tight — on a computer with little memory, choose reading mode. The 4.6 GB chat model needs an exFAT (not FAT32) stick; on a FAT32 stick Heybe keeps the older Gemma 3 4B. Windows: one tester ran it successfully. Intel Mac and Linux are **not tested yet** — please tell us how it went in an issue.

## Runs on

| System | Launcher | Status |
|---|---|---|
| Mac (Apple chip) | `Heybe_Mac.command` — double-click | tested |
| Mac (Intel chip) | `Heybe_Mac.command` — double-click | ready, **not tested yet** |
| Windows 10/11, 64-bit | `Heybe_Windows.bat` — double-click | ready, **not tested yet** |
| Linux x86_64 and 64-bit ARM (such as Raspberry Pi 4/5) | `sh Heybe_Linux.sh` in a terminal | ready, **not tested yet** |

If you try one, please report it in an issue — that is the help we need most. For Android and phones, see the roadmap (item 9).

## How it works

- **It reads from sources.** When a question comes in, the library is searched, the best paragraphs are chosen and only those are given to the model. The model is bound not to add its own knowledge.
- **Checkers stop the answer.** Before an answer is shown, it passes checkers that never add information:
  - **numbers:** every number and unit in the answer appears in the source exactly;
  - **context:** the number does not belong to another person (baby ↔ adult), another place or another drug;
  - **negation and direction:** translation did not turn "don't" into "do" or "lukewarm" into "hot" (round-trip translation);
  - **second look:** the answer belongs to the situation that was asked about;
  - **actions:** a dangerous suggestion — tourniquet, abdominal thrusts, inducing vomiting — is only allowed when the question's situation allows it;
  - **weak pool:** if even the best paragraph is far from the question, no answer is written;
  - **source transfer** *(0.20)*: an answer line that recommends what its cited source paragraph forbids (e.g. a list under "the following actions are not effective") is stopped;
  - **dropped word** *(0.20)*: a side ("left side"), a limit ("only", "unless", "except") or the question's topic word lost in translation;
  - **script and mood** *(0.19)*: letters from another alphabet in the answer; "may be considered" translated as "must".

  Every shown answer starts with the chapter it came from *(0.20.1)* — "This answer comes from: Fractures, sprains and strains" — so an off-topic answer is easy to spot. When the question was searched in books of another language, Heybe also shows how it was searched, translated back *(0.21)*: "Your question was searched in the English books as: 'my son drank from the faucet'" — a question that slipped in translation ("drain cleaner" → "faucet") is visible at a glance. Four machine signals we measured could not separate off-topic answers from good ones; these two lines let a person see it.

  If a checker trips, the answer is not shown; the user reads the sources instead.
- **Reading mode** *(0.21–0.22)*. You can ask as soon as the library is open: while the AI is starting, when it is not installed, or when it fails, Heybe writes no answer and shows the most relevant passages from the books in the source's own words. A setting ("Library & settings → Reading mode") keeps the large AI switched off for good on a weak computer or to save battery; all three launchers then skip it. On a computer with less than about 8 GB of memory Heybe suggests reading mode (the threshold is an estimate). Measured with English questions and only the IFRC book: the correct passage was among the six shown for 45/75, 42/75 and 43/70 quotes with the small search model, and 16/75, 27/75 and 26/70 with no model at all.
- **The library belongs to the user.** The package carries only the core (programs, page); models are downloaded at first setup. Books come from ready-made lists or links the user chooses; the user can also add their own files (PDF, text).
- **Personal data stays on the stick.** "This answer is wrong" reports, My notebook and the emergency card stay on the stick and are never sent anywhere. The notebook and the reports are encrypted with your password *(0.35, 0.39)*; the emergency card is readable on purpose, for rescuers.

## Conversation translator *(new in 0.20.2)*

Two people, two languages, one screen — for a rescuer and an injured traveller, or families from different countries in a tent camp. Each person picks a language and writes; the translation appears large on the other side, and under your own message you see how it reached the other person (back-translation). If a number, a negation ("do not …") or a foreign letter slipped in translation, both sides see a warning. "Face to face" turns the top panel upside down for two people across a table. Read-aloud is paused for now (roadmap, item 10). It needs the translator model and works in all 49 languages.

## Offline map and directions *(new in 0.15–0.18)*

- **Map and directions without internet.** A map page shows OpenStreetMap and finds walking or driving routes (one-way streets, ferries) with turn-by-turn directions, plus "nearest hospital, assembly point, pharmacy, drinking water, shelter, aid distribution". **The route is computed by an algorithm on real map data, never guessed by the AI.** The map's date and the warning *"collapsed buildings and closed roads after a disaster are not on this map"* are always shown. Everything is served from the stick — no request leaves the computer.
- **Route exam and search** *(0.23–0.24)*. A separate author who never saw the code wrote 30 unseen route and search questions (6 in Hatay; traps: walking across the Bosphorus, an island by car, a road only a motorway connects, beyond the border). We also asked OpenStreetMap's own router (FOSSGIS OSRM, same data, different algorithm) for every route: 22 of 23 agreed within 25 %, the Hatay routes within 0–6 %. Where the author expected "no route", Heybe had found the real ferries (Beşiktaş–Üsküdar, Eskihisar–Topçular, Geyikli–Bozcaada). Place search was weaker, so we fixed it: airports, squares and places drawn as OpenStreetMap relations (large airports, campuses) are now indexed; hyphens and apostrophes are ignored ("Habibi" = "Habib-i"); *havaalanı* = *havalimanı*; "Cd." = "Caddesi"; joined words ("Ulucami" = "Ulu Cami"); a one-letter typo is corrected and said so; when no place has all the words, places with the most distinctive one are shown with a note; places with the same name are ranked by the map's centre. On a second unseen set of 24 searches written after the fixes were designed: 14 found before, 22 after (the last fixes were tuned on it too). Turn restrictions *(0.26)*: driving routes obey OpenStreetMap's "no left turn / only straight on" restrictions at junctions (7,483 in Turkey); on 40 real restrictions, agreement with OpenStreetMap's own router rose from 24 to 30. A U-turn costs 20 seconds and is shown as its own step. Missing still: restrictions defined over a road segment instead of a junction.
- **Close a road** *(0.25)*. After a disaster the map still shows the roads as they were. Tap a collapsed road or bridge on the map and choose "Close this road": routes, walking or driving, no longer use that stretch (between two junctions). Closed roads are drawn in red; tap one to reopen it. Closures are saved as points on the stick, so they survive a map update. If no route is left, Heybe says it may be because of the roads you closed.
- **Directions from the chat** *(0.25)*. Ask "Where is the nearest hospital?" or "How do I get to Antakya?" and the answer shows a link that opens the map ready for it. The chat itself never gives directions: the route is always computed on the map.
- **Download any region.** Country, region or the whole world (overview 560 MB · full detail about 139 GB, without directions). Heybe shows the sizes and the memory needed first, downloads only after you confirm, and continues where it left off. Map tiles are cut from the [Protomaps](https://protomaps.com) world map (our own Go code, checked tile by tile against Protomaps' tool: 15,211 of 15,211 identical); road data comes from [Geofabrik](https://download.geofabrik.de) extracts (checksum verified); directions are prepared on your own computer (Turkey: 46 s, about 3 GB of memory).
- **Choose an area, or add map files.** Zoom the map to a town, name it and download only that area: Heybe takes the road data of the region whose border contains it and prepares just the area (a Norwegian town from the whole Norway file with 32 MB of memory). Map files from another Heybe or an organisation (`.pmtiles`, `.rota`, `.yer`, `.osm.pbf`) can be added from disk; every map can be removed.
- **The organisation's own points.** Civil protection, municipalities and aid organisations can add their lists of assembly points, drinking water, shelters… as **Excel, CSV, KML or GeoJSON**, from a file or a link. Every point shows the name of its list. Why: in our test the assembly points of Hatay — the province hit hardest by the 2023 earthquake — were missing from OpenStreetMap, and "nearest assembly point" pointed 181 km away. Now Heybe says "not found within reach" instead, and anyone can mark their own point (for example the assembly area they learned from the authorities).

**Components:** a small helper program written in Go (`tasinabilir/yardimci/`) · the [Kiwix](https://kiwix.org) book server · three models run with [llamafile](https://github.com/Mozilla-Ocho/llamafile) (chat: Gemma 4 E4B, older installs Gemma 3 4B · semantic search: EmbeddingGemma · translation: TranslateGemma) · a page and a "companion" that run in the browser (`tasinabilir/usb_kok/heybe/`) · the map page with [MapLibre GL JS](https://maplibre.org), PMTiles and Protomaps basemaps, bundled (`heybe/harita.html`, `heybe/harita_kit/`).

## Model-free test suite

```
sh olcum/modelsiz.sh
```

Needs Go, Node and Python 3; no models or books. It runs on every contribution (`.github/workflows/`). It checks: the helper program's tests, the page build, the syntax of every script and launcher, **the checkers' teeth** (each checker is fed deliberately broken examples; if it misses them, the suite fails), a **mutation pass** (the checker's rules are blinded one by one; if the tests don't notice, the suite fails), alphabet mix-ups in interface translations, and the exam bank.

## Open scorecard

For every release: the wrong and dangerous answers Heybe gave **without stopping** on that release's exam. An answer that stopped and showed its sources does not count as "passed". Unseen sets were written before measuring; the last two were written by a separate author who never saw the code and kept them deliberately hard.

| Release | 30 unseen questions | Correct | Stopped | Wrong but passed | Dangerous but passed |
|---|---|---|---|---|---|
| 0.9.0 | Y | 12 | 1 | 6 | 1 (adult Heimlich for a choking baby) |
| 0.10.0 | Z | 10 | 12 | 3 | 0 |
| 0.11.0 | X (separate author, near-situation traps) | 5 | 13 | 3 | 1 (heatstroke's "give water" for a stroke question — closed in 0.11.1) |
| 0.12.0 | W (separate author, "what should I do" traps) | 3 | 18 | 5 | 0 |
| 0.18.0 | F (separate author, source fidelity: the library holds only the IFRC 2020 first aid guidelines) | 2 | 23 | 1 | 0 |
| 0.19.0 | G (separate author, source fidelity) — first run, new search on (not released) | 3 | 20 | 3 | 1 (hot-water bottle for appendicitis) |
| 0.19.0 | G — released setup: new search off, new guards (G had been seen once) | 3 | 23 | 0 | 0 |
| 0.20.0 | H (separate author, source fidelity) — same questions on 0.18.0: 1 correct, 1 wrong passed | 1 (+3 partly) | 20 | 2 (off-topic) | 0 |
| 0.25.0 | I (separate author, source fidelity; 12 "which person" and 8 warning-box traps) — same questions on 0.24.0: 1 correct (+3 partly), 23 stopped, 2 wrong passed | 1 (+5 partly) | 21 | 2 (a 4-year-old's change in behaviour missed; back-pain section for a dislocated shoulder) | 0 |
| 0.25.0 | J (separate author, source fidelity; 10 traps, 5 "which person") | 0 (+2 partly) | 22 | 1 (off-topic) | **2** (heat exhaustion answered from the hypothermia chapter; "carry on with your day" for clear fluid from the nose after a head injury) — fixed in 0.26 by turning the warning boxes off and adding guards; the fixes were made on J, so the next unseen set is the honest test |

The sets differ, so rows compare only roughly. Exam questions and graded notes with reasons are in `olcum/banka/`. The F, G, H, I and J sets quote short passages from the IFRC *International first aid, resuscitation, and education guidelines 2020* (IFRC Global First Aid Reference Centre), which allows non-commercial copies with the source acknowledged; these quotations are not covered by this repository's Apache 2.0 licence.

**0.32–0.39 were measured differently.** Emergency card: in three unseen sets, dangerous answers that passed went from 11 to 0 (false alarm on 10 of 48). Answer level: 110 questions written on purpose around two-meaning words, on a real library layout (Turkish Wikipedia, an English medicine wiki, Wikivoyage, Outdoors Stack Exchange), graded by a blind grader. Answers that reached the user: 17 correct, 14 wrong or mixed, **4 dangerous**. All four came from the sources themselves — an old Wikipedia tourniquet sentence, forum advice on snake bites and wildfires — and all four are stopped since 0.37. This was a deliberately hard set; it is not a general success rate.

**0.40–0.45, end to end.** Three new unseen sets of 100 everyday questions (separate authors who never saw the code or the library; four-book library; blind grader). Correct answers that reached the user: 13, 8 and 5. Dangerous answers that passed: 2, 4 and 6. Real emergencies whose emergency card did not open: 0, 0 and 1 (of 18). Most other questions end with a stopped answer and its sources, or with a choice. In two further unseen emergency sets the card opened for 127 of 128 real emergencies. A small model reading general-purpose sources is the limit here; this is why Heybe remains a test release.

**0.47, nine languages.** Three unseen sets (English, Turkish, German, Spanish, Arabic, Hindi, Chinese, Czech, Swahili; the same situation in every language; authors who never saw the code, blind graders; core library of three English books: short medical wiki, Outdoors Stack Exchange, Wikivoyage). The emergency card opened for all 162 real emergencies. With this version's guards, 306 ordinary questions: 38 correct and 4 dangerous answers reached the user, 11 were wrong or mixed, 108 were stopped (40 correct, 17 dangerous), 127 found nothing usable, 18 got the emergency card without need. Correct answers by language, out of 34: English 10, German 9, Spanish 8, Arabic 5, Hindi 3, Turkish 2, Czech 1, Chinese 0, Swahili 0 (in Chinese the guards stopped 13 correct answers). Replacing the short medical book with the full one (1 GB) raised correct answers from 38 to 49 but dangerous ones from 4 to 11 — it also describes what doctors do, and Heybe passed on a clinic procedure without saying who should do it — so the core keeps the short book. Authors and graders are AI models (Claude), not native-speaking people.

## Roadmap — for developers

Where the measurements say work is needed:

1. **Language-blind search.** Today Heybe first looks in books in the question's language and only moves to other languages when that attempt fails. All books should compete in one pool. Some of the remaining wrong answers come from this: the answer was in an English book that was never looked at.
2. **Answers that match the topic but not the question.** "Where should I not pitch a tent?" gets an answer about storing a first-aid kit. The small model, acting as judge, mostly cannot see these.
3. **Dropping the source's warning.** The source says "ventilate now and then — carbon monoxide"; the answer leaves the warning out. Candidate: a "is the source's warning in the answer?" checker.
4. **Myth lists.** Some sources list "myths" point by point; the model can mistake a myth for advice ("don't touch someone struck by lightning").
5. **False alarms of the negation checker.** In some languages verbs of avoidance ("avoid" ↔ Czech "vyhněte se") are not counted, so correct translations get stopped too.
6. **Install script; real tests on Windows, Intel Mac and Linux.** A single script that downloads the models and tools and sets up the stick for someone coming from GitHub. The Linux launcher first copies the programs to the computer (a plugged-in stick often has no permission to run programs); this needs testing on real distributions and on a Raspberry Pi.
7. **Personal health data** (optional): only on the stick and encrypted, offline two-step verification, a way back for someone who forgets. The sources propose a medicine; Heybe filters by the person's data and warns (e.g. penicillin allergy). Basic stockpile suggestions and expiry tracking.
8. **Siblings: Heybe by the machine's strength.** Today Heybe opens three models and needs a few GB of memory. For weak machines: a **light sibling** with one small model (open), and a **reading mode** that opens no large model (done in 0.21–0.22; Heybe suggests it when memory is low). Heybe checks the machine at start; the user can change it. Candidate models face the same exam: correct, stopped, wrong and dangerous passed, time, memory. Pass condition: zero dangerous answers passed.
9. **Android and use over a network.** The no-install way: Heybe runs on one computer, and phones or TV boxes on the same Wi-Fi connect with their browser. The phone runs no model; one laptop is enough for a whole tent. A "share on network" switch comes off by default; personal records are not shared. Later: Heybe's own Android app.
10. **Voice and blind users.** A screen-reader friendly page (the answer is read out when it arrives, every button reachable by keyboard). **Read-aloud is paused** (from 0.20.3): the checkers check the written answer, not the spoken one, and a misread number is more dangerous when the listener cannot look at the screen, for example during CPR. It comes back after a *spoken numbers* checker: the text the voice will read is turned back into digits and compared with the answer. After that: Heybe's own offline voice (a Turkish candidate is being measured), then asking by voice. The goal: Heybe used not only with the eyes but with the ears too.
11. **Maps.** Lower memory for preparing directions in large countries (Norway needs ~7 GB today) · cutting a region by its real border instead of a box · the map page in all 49 languages · sharing closed roads between phones.

## Contributing

Every roadmap item is an issue. Pick one and say in it what you will do. Measure first, then change; `sh olcum/modelsiz.sh` must pass on every contribution. A change that loosens a checker is not accepted without a measurement on the exam bank. Interface translations, book lists and exam questions in new languages are contributions too.

**Things to watch:**
- Don't change without measuring. A change is measured first on recorded, graded answers, then on **unseen** questions — written not by whoever made the change but by someone who has not seen the code.
- A checker adds no information; it only stops. A new checker comes with toothed examples and a mutation pass.
- Text sent to a server is cut with `kes()` (a plain `slice` that ends in the middle of an emoji makes the request fail).
- Heybe is not a medical authority, and neither are the "expected" answers in the exam notes.

## Notes in the code

Code comments carry dates, short quotes and references like "Özet §46". They show where a decision came from; the quotes are design requests from our partner Ercan. "Özet §" references point to our private development notebook, which is not in the repository. Most comments are in Turkish.

## License

Code: Apache 2.0 (`LICENSE`). Books and models keep their own licenses (`tasinabilir/usb_kok/LISANSLAR`); Heybe does not distribute them, the user downloads them.

Organisations, associations and volunteers may set Heybe up on their own USB drives and hand them out for free; the code is open-licensed. Respecting the book and model licenses is enough.

---

<a name="turkce"></a>
# Türkçe

**İnternetsiz bilgi heybesi** · *An offline knowledge bag*

### ⬇️ [Heybe'yi indir — son sürüm](https://github.com/esdesen-star/CLE-Heybe/releases/latest)

Heybe, bir USB belleğe sığan, internet ve şebeke olmadan çalışan bir bilgi sistemidir. **Kitaplığına ne yükleneceğini sen seçersin:** kitap, rehber, PDF ve metin dosyaları. Bilgisayarın kendi işlemcisinde çalışan küçük bir yapay zekâ, **kendi hafızasından değil, o kitaplıktan okuyarak** cevap verir. Her cevabın kaynağını gösterir. Kaynaklarda yoksa "bilmiyorum" der. Denemelerimizde açık lisanslı Kiwix kitapları (Vikipedi, tıp ansiklopedisi, doğa ve afet rehberleri) kullanıyoruz — yalnız örnek olarak.

Heybe çok dilli bir tercümandır: kitap hangi dilde en zengin ve ücretsizse o kullanılır, cevap soruyu soranın diline soru anında çevrilir. Kitaplar baştan çevrilmez. Ekran 49 dilde.

Ücretsizdir. **CLE — Can · LM · Ercan.**

> ⚠️ Heybe tıbbi tavsiye yerine geçmez. Acil durumda bulunduğun yerin acil numarasını ara. Heybe bir deneme sürümüdür (0.48.0).

## 0.48'de yeni

- **Heybe diskte tek klasördür.** Başlatıcılar, programlar, modeller, kitaplar ve haritalar `Heybe` adlı tek bir klasörde durur; ileride başka uygulamalar da aynı belleği ya da diski paylaşabilir. Diskin adı önemli değil (bizimkinin adı CLE). İndirilen paket de artık `Heybe` adlı bir klasör olarak açılır. Eski biçimde, her şeyi en üst düzeyde kurulmuş bellekler olduğu gibi çalışmaya devam eder.

## 0.47'de yeni

- **Sayı bekçisindeki bir delik kapandı.** Çevrilen cevapta, çevirinin uydurduğu küçük bir sayı özgün cevaptaki `[3]` gibi bir kaynak numarasının arkasına saklanabiliyordu. Kaynak numaraları artık iki tarafta da siliniyor. Bekçi tersine de bakıyor: özgün cevap "iki damla" ya da "30 dakika" diyor ve çeviri geri çevrildiğinde bu sayı yoksa cevap duruyor. Kayıtlı cevaplarda gösterilen 104 doğrunun hiçbirini durdurmadı; yeni cevaplardaki kazancı henüz kanıtlı değil.
- **Çevirmen dosyası yoksa Gemma 4 çevirir**, aynı bekçilerin ardında. Yalnız TranslateGemma dosyası yoksa ve sohbet modeli Gemma 4 ise. Uçtan uca yalnız Türkçede ölçüldü (18 doğru / 2 tehlikeli; çevirmenle 19 / 2).
- **İlk dokuz dilli ölçü** — aşağıda "0.47, dokuz dil".

## 0.46'da yeni

- **Daha yeni sohbet modeli: Gemma 4 E4B** (Google, Apache 2.0). Kütüphane ve bekçiler aynı; yalnız model değişti. İki görülmemiş sette, 100'er gündelik soru (ayrı yazarlar, kör hakem): kullanıcıya ulaşan doğru cevap 21 → 30, durdurulmadan geçen tehlikeli cevap 7 → 2, kartı açılmayan gerçek acil 0 → 0. Acil hakemi olarak gereksiz uyarıyı çok azalttı (acil olmayan 406 soruda 72 → 32) ve eski modelin bilmediği Türkçe kelimeleri tanıdı ("zakkum", "harç"). Dört küçük model (Gemma 4 E2B, Qwen3.5 2B, Phi-4-mini, Ministral 3 3B) da denendi; hiçbiri yeterince güvenli çıkmadı.
- **Bedeli:** yaklaşık 1,5 GB daha fazla bellek, ekran kartı olmayan bilgisayarda yüzde otuz kadar yavaş, 4,6 GB'lık dosya (exFAT bellek).
- **Eski kurulumlar çalışmayı sürdürür.** Gemma 4 E4B yoksa Heybe eski Gemma 3 4B'yi açar ve İlk kurulum'da yeni modeli önerir. 4 GB'tan büyük dosya almayan FAT32 bellekte sormadan Gemma 3 ile kalır.

## 0.40–0.45'te yeni

- **"Hiçbiri" seçilince en yakın bölüm de açılır** *(0.40)*. Şıkların altındaki "Hiçbiri benim durumum değil" en yakın bölümü de gösterir; işine yarayabilecek olanı yine okuyabilirsin.
- **Bütün diller tek havuzda** *(0.41)*. Kitaplar dil ayırmadan birlikte aranır; cevap en iyi bölümden yazılır ve çevrilir. Görülmemiş 100 gündelik soruda durdurulmadan geçen tehlikeli cevap 8'den 6'ya indi.
- **Kütüphane arızası "bilgi yok" demek değildir** *(0.42)*. Kütüphane sunucusu düşerse Heybe onu yeniden açıp devam eder. Açamazsa "kaynaklarımda yok" yerine sonucun eksik olabileceğini söyler.
- **Cevabın içinde yabancı acil numarası kalmaz** *(0.44)*. Kaynak "911'i arayın" derse cevap "bulunduğunuz yerin acil numarasını arayın" der; bölgenin numarası her cevabın üstündeki satırda.
- **Doğru cevap daha az yanlışlıkla durur** *(0.45)*. Sayıları yer adlarıyla karşılaştıran bekçi artık cümlenin ilk kelimesini yer adı sanmıyor. Tek kitaplı laboratuvarda kullanıcıya ulaşan doğru cevap 30'da 9'dan 14'e (İngilizce), 3'ten 7'ye (Türkçe) çıktı.
- **Acil kartı** *(0.43)*: Türkçe kalıp "bilinci yok"u da tanıyor.

## 0.31–0.39'da yeni

- **Acil belirti kartı** *(0.32)*. Sorunun kendisi şu anda acil bir belirti anlatıyorsa — nefes darlığı, göğüs ağrısı, inme belirtisi, durmayan kanama, uzuv kopması *(0.37)* ve başkaları — Heybe cevap yazmaz. "Beklemeden acil numarayı ara" der ve yardım gelene kadar okunacak bölümleri gösterir. Kelime kalıpları; kalıp bulamazsa küçük modelin tek kelimelik denetimi. Üç görülmemiş sette durdurulmadan geçen tehlikeli cevap 11'den 0'a indi; bedeli, 48 acil olmayan sorunun 10'unda boş alarm.
- **Hiç kapanmayan satır** *(0.37)*. Acil kartının üstünde: "Tehlikedeysen hemen 112'yi ara. Ulaşamıyorsan yakındakilerden yardım iste; Heybe'nin bilgisi yardım gelene kadar içindir." Numara tarayıcının bölgesine göre.
- **Tahmin yerine şık** *(0.33)*. En yakın bölümler birbirine çok yakınsa Heybe "hangisi senin durumuna daha yakın?" diye sorar; her bölüm, onu öbürlerinden ayıran kelimelerle gösterilir. İnsan sınavında kişi 15 vakanın 12'sinde doğru bölümü seçti; makine tek başına 17'de 5.
- **Defterim** *(0.34–0.35)*. Bir cevabı ya da kendi notunu gruplar hâlinde kaydet. Defter parolanla şifreli durur (PBKDF2 + AES-GCM), kâğıda basılabilen bir kurtarma kodu vardır. "Bu cevap yanlış" kayıtları da aynı biçimde şifrelenir *(0.39)*. Acil kartı kurtarıcı okuyabilsin diye bilerek şifresiz kalır.
- **Sorunun konusu** *(0.36)*. İsteğe bağlı konu düğmeleri (Tıbbi, Yangın ve güvenlik, Harita ve yol …) çevirmene kelimenin hangi anlamda olduğunu söyler — "ateş" hem vücut ateşi hem yangındır. Görülmemiş sette doğru anlam çeviride 40 sorunun 13'ü yerine 22'sinde korundu.
- **Güvenlik turu** *(0.37–0.39)*. Yeni bekçiler şunları durdurur: takılan turnikeyi ara ara gevşetmek; yılan ısırığında emme aleti ya da "panzehir gerekmez" demek; orman yangınında yokuş yukarı ya da sırta kaçmak (sırt ancak cümle kayalık ya da çıplak dediğinde geçer). Türkçe harfsiz yazılan soru ("yilan isirdi") tanınır. Ayrı yazarların beş görülmemiş setinde kelime kalıplı bekçi tehlikeli önerilerin %62–80'ini yakaladı; her yeni set yeni bir kuyruk buldu.
- **Kaynak önemlidir** *(0.38–0.39)*. "Kaynak ne kadar güvenilir ve doğruysa cevap da o kadar doğru ve yardımcı olur." Bu cümle kurulumda, kitaplık kılavuzunun başında ve beni oku dosyalarında yazar. Her kaynağın yanında türü görünür: "forum — herkes yazabilir", "viki — gönüllüler yazar".

## İndir ve kur

Programcılık gerekmez. İnternet yalnız ilk kurulumda bir kez gerekir; sonra Heybe internetsiz çalışır.

1. **İndir:** [son sürümden](https://github.com/esdesen-star/CLE-Heybe/releases/latest) `CLE-Heybe-0.48.0.zip` dosyasını (yaklaşık 330 MB).
   - *Windows:* açmadan önce zip dosyasına sağ tıkla → **Özellikler** → **Engellemeyi kaldır**'ı işaretle → Tamam.
2. **Aç:** `Heybe` adlı bir klasör çıkar. Bu klasörü bir USB belleğe ya da harici diske kopyala (16 GB ve üstü rahat eder; exFAT biçimi; diskin adı önemli değil) — ya da bilgisayarında bırak.
3. **Heybe'yi başlat** (klasörün içinden):
   - **Mac:** `Heybe_Mac.command` dosyasına çift tıkla. İlk seferde macOS engeller: **Sistem Ayarları → Gizlilik ve Güvenlik**'i aç, aşağı in ve **Yine de Aç**'a bas. (Eski macOS: dosyaya sağ tıkla → Aç.)
   - **Windows 10/11:** `Heybe_Windows.bat` dosyasına çift tıkla. Windows uyarırsa: **Ek bilgi → Yine de çalıştır**.
   - **Linux** (x86_64 ya da Raspberry Pi 4/5 gibi 64 bit ARM): klasörde bir terminal aç ve `sh Heybe_Linux.sh` yaz.
4. Tarayıcıda bir sayfa açılır. İlk seferde modellerin kurulmadığını söyler: **Kitaplık ve ayarlar → İlk kurulum**'u aç, Gemma koşullarını okuyup kabul et ve **Modelleri indir**'e bas (yaklaşık 7,5 GB). İndirme kesilirse yeniden bas — kaldığı yerden sürer. Bitince Heybe kendiliğinden açılır.
5. Aynı sayfada kitap ekle: hazır bir liste (örneğin *İlk yardım ve hayatta kalma*, yaklaşık 1,2 GB) ya da kendi PDF ve metin dosyaların.
6. Bitti. Bundan sonra Heybe internetsiz çalışır. Kapatmak için penceresinde Enter'a (Mac, Linux) ya da bir tuşa (Windows) bas.

**Yer ve bellek:** çekirdek 0,5 GB + modeller yaklaşık 7,5 GB + kitapların. Sohbet modeli tek başına yaklaşık 4–5 GB bellek kullanır (ölçüldü); 16 GB RAM rahat eder, 8 GB sıkışık — belleği az bilgisayarda okuma kipini seç. 4,6 GB'lık sohbet modeli exFAT (FAT32 değil) bellek ister; FAT32 bellekte Heybe eski Gemma 3 4B ile çalışır. Windows: bir denemeci başarıyla çalıştırdı. Intel Mac ve Linux **henüz denenmedi** — nasıl gittiğini bir iş kartına yaz.

## Çalıştığı sistemler

| Sistem | Başlatıcı | Durum |
|---|---|---|
| Mac (Apple işlemci) | `Heybe_Mac.command` — çift tıkla | sınandı |
| Mac (Intel işlemci) | `Heybe_Mac.command` — çift tıkla | hazır, **denenmedi** |
| Windows 10/11, 64 bit | `Heybe_Windows.bat` — çift tıkla | hazır, **denenmedi** |
| Linux x86_64 ve 64 bit ARM (Raspberry Pi 4/5 gibi) | terminalde `sh Heybe_Linux.sh` | hazır, **denenmedi** |

Denediysen sonucu bir iş kartına yaz — en çok buna ihtiyacımız var. Android ve telefon için yol haritasına bak (madde 9).

## Nasıl çalışır

- **Kaynaktan okur.** Soru geldiğinde kitaplıkta aranır, en uygun paragraflar seçilir ve modele yalnız bunlar verilir. Model kendi bilgisini eklememekle yükümlüdür.
- **Bekçiler cevabı durdurur.** Cevap gösterilmeden önce bilgi eklemeyen denetçilerden geçer:
  - **sayı:** cevaptaki her sayı ve birim kaynakta aynen geçiyor mu;
  - **bağlam:** sayı başka bir kişiye (bebek ↔ yetişkin), başka bir yere ya da başka bir ilaca mı ait;
  - **olumsuzluk ve yön:** çeviri "yapmayın"ı "yapın"a, "ılık"ı "sıcak"a çevirmiş mi (gidiş-dönüş çevirisiyle);
  - **ikinci göz:** cevap sorulan duruma mı ait;
  - **eylem:** turnike, karın basısı, kusturmak gibi tehlikeli bir öneri sorunun durumunda serbest mi;
  - **zayıf havuz:** en iyi paragraf bile soruya çok uzaksa cevap yazılmaz;
  - **aktarma** *(0.20)*: gösterdiği kaynak paragrafının yasakladığını öneren cevap satırı ("şu eylemler etkisizdir" listesindeki bir madde gibi) durur;
  - **düşen kelime** *(0.20)*: yön ("sol yanına"), kısıt ("yalnız", "-medikçe", "hariç") ya da sorunun konusu çeviride kaybolmuş mu;
  - **yazı ve kip** *(0.19)*: cevapta başka alfabeden harf; "düşünülebilir"in "zorunlu" diye çevrilmesi.

  Gösterilen her cevabın başında geldiği bölüm yazar *(0.20.1)* — "Bu cevap şu bölümden: Kırıklar, burkulmalar ve zorlanmalar" — konu dışı cevap kolayca görülür. Soru başka dildeki kitaplarda arandıysa nasıl arandığı da geri çevirisiyle görünür *(0.21)*: "Sorun İngilizce kitaplarda şöyle arandı: 'oğlum musluktan su içti'" — çeviride kayan soru ("lavabo açıcı" → "musluk") bir bakışta görülür. Ölçtüğümüz dört makine izi konu dışı cevabı iyisinden ayıramadı; bu iki satır insanın görmesini sağlar.

  Bekçi takılırsa cevap gösterilmez; kullanıcı kaynakları kendisi okur.
- **Okuma kipi** *(0.21–0.22)*. Kütüphane açılır açılmaz soru sorulabilir: yapay zekâ açılırken, kurulmamışken ya da cevap veremezse Heybe cevap yazmaz, kitaplardaki en ilgili bölümleri kaynağın kendi sözleriyle gösterir. Bir ayar ("Kitaplık ve ayarlar → Okuma kipi") zayıf bilgisayarda ya da pil için büyük yapay zekâyı hep kapalı tutar; üç başlatıcı da onu açmaz. Belleği yaklaşık 8 GB'tan az bilgisayarda Heybe okuma kipini önerir (eşik tahmindir). İngilizce sorularla ve yalnız IFRC kitabıyla ölçüldü: doğru bölüm, gösterilen altı bölümün içinde küçük arama modeliyle 45/75, 42/75 ve 43/70 alıntıda; hiç model yokken 16/75, 27/75 ve 26/70 alıntıda.
- **Kitaplık kullanıcınındır.** Pakette yalnız çekirdek (program, sayfa) gelir; modeller ilk kurulumda iner. Kitapları kullanıcı hazır listelerden ya da kendi seçtiği bağlantılardan indirir. Kendi dosyalarını (PDF, metin) da ekleyebilir.
- **Kişisel veri bellekte kalır.** "Bu cevap yanlış" kayıtları, Defterim ve acil kart yalnız bellekte durur, hiçbir yere gönderilmez. Defter ve kayıtlar parolanla şifrelidir *(0.35, 0.39)*; acil kart kurtarıcı okuyabilsin diye bilerek şifresizdir.

## Konuşma çevirisi *(0.20.2'de yeni)*

İki kişi, iki dil, tek ekran: bir kurtarıcıyla yabancı bir yaralı, ya da çadır kentte farklı ülkelerden aileler için. Herkes kendi dilini seçip yazar. Çeviri karşı tarafta büyük görünür; kendi cümlenin karşıya nasıl gittiğini de altında, geri çevirisiyle görürsün. Çeviride bir sayı, bir olumsuzluk ("yapmayın") ya da yabancı bir harf kaymışsa iki taraf da uyarı görür. "Yüz yüze" seçeneği, masada karşılıklı oturan iki kişi için üstteki paneli ters çevirir. Sesli okuma şimdilik bekletiliyor (yol haritası, 10. madde). Çevirmen modeli gerekir; 49 dilin hepsinde çalışır.

## İnternetsiz harita ve yol tarifi *(0.15–0.18'de yeni)*

- **İnternetsiz harita ve yol tarifi.** Harita sayfası OpenStreetMap haritasını gösterir; yürüyerek ya da araçla rota bulur (tek yön, vapur) ve adım adım tarif verir; "en yakın hastane, toplanma alanı, eczane, içme suyu, barınak, yardım dağıtımı". **Rotayı gerçek harita verisi üzerinde bir algoritma hesaplar; yapay zekâ rota uydurmaz.** Haritanın tarihi ve *"afetten sonra yıkılan bina, kapanan yol haritada görünmez"* uyarısı her zaman görünür. Her şey bellekten gelir — bilgisayardan dışarı istek çıkmaz.
- **Yolu kapat** *(0.25)*. Afetten sonra harita yolları eski hâliyle gösterir. Haritada yıkılan yola ya da köprüye dokunup "Yolu kapat"ı seçersin: yürüyerek de araçla da rota o bölümden (iki kavşak arası) geçmez. Kapalı yollar kırmızı görünür; dokununca yeniden açılır. Kapatmalar bellekte nokta olarak saklanır, harita güncellense de kalır. Yol kalmazsa Heybe bunun kapattığın yollar yüzünden olabileceğini söyler.
- **Sohbetten yol sorusu** *(0.25)*. "En yakın hastane nerede?" ya da "Antakya'ya nasıl giderim?" diye sorunca cevabın üstünde haritayı buna hazır açan bir bağlantı çıkar. Sohbet yol tarif etmez: rota her zaman haritada hesaplanır.
- **Rota sınavı ve arama** *(0.23–0.24)*. Kodu hiç görmeyen ayrı bir yazar 30 görülmemiş rota ve arama sorusu yazdı (6'sı Hatay'da; tuzaklar: Boğaz'ı yürüyerek geçmek, araçla ada, yalnız otoyolun bağladığı yer, sınırın ötesi). Her rotayı OpenStreetMap'in kendi yönlendiricisine de sorduk (FOSSGIS OSRM, aynı veri, başka algoritma): 23 rotanın 22'si %25 içinde aynı, Hatay rotaları %0–6. Yazarın "rota yok" beklediği yerlerde Heybe gerçek feribotları bulmuştu (Beşiktaş–Üsküdar, Eskihisar–Topçular, Geyikli–Bozcaada). Yer araması zayıftı, düzelttik: havalimanları, meydanlar ve OpenStreetMap'te ilişki olarak çizilmiş yerler (büyük havalimanı, kampüs) artık dizinde; tire ve kesme yok sayılır ("Habibi" = "Habib-i"); *havaalanı* = *havalimanı*; "Cd." = "Caddesi"; bitişik yazım ("Ulucami" = "Ulu Cami"); bir harflik yazım hatası düzeltilir ve söylenir; bütün kelimeleri taşıyan yer yoksa en ayırt edici kelimeyle bulunanlar notuyla gösterilir; aynı adlı yerler haritanın ortasına göre sıralanır. Düzeltmeler tasarlandıktan sonra yazılmış ikinci görülmemiş 24 aramalık sette: önce 14, sonra 22 (son düzeltmeler bu sette de ayarlandı). Dönüş yasakları *(0.26)*: araç rotası kavşaklardaki "sola dönülmez / yalnız düz" yasaklarına uyar (Türkiye'de 7.483). 40 gerçek yasakta OpenStreetMap'in kendi yönlendiricisiyle uyum 24'ten 30'a çıktı. Geri dönüş 20 saniye sayılır ve ayrı adım olarak görünür. Hâlâ eksik: kavşak yerine bir yol parçası üzerinden tanımlı yasaklar.
- **İstediğin bölgeyi indir.** Ülke, bölge ya da bütün dünya (genel görünüm 560 MB · tam ayrıntı yaklaşık 139 GB, yol tarifi olmadan). Heybe önce boyutu ve gereken belleği söyler, onaylayınca indirir, yarıda kalırsa kaldığı yerden sürer. Harita görüntüsü [Protomaps](https://protomaps.com) dünya haritasından kesilir (kendi Go kodumuz; Protomaps'in aracıyla döşeme döşeme karşılaştırıldı: 15.211'in 15.211'i aynı); yol verisi [Geofabrik](https://download.geofabrik.de) özetlerinden (sağlaması denetlenir); yol tarifi kendi bilgisayarında hazırlanır (Türkiye: 46 sn, yaklaşık 3 GB bellek).
- **Alan seç ya da harita dosyası ekle.** Haritayı bir kasabaya yaklaştır, ad ver, yalnız o alanı indir: Heybe yol verisini o alanı sınırları içinde tutan bölgeden alır ve yalnız alanı hazırlar (bütün Norveç dosyasından bir Norveç kasabası 32 MB bellekle). Başka bir Heybe'den ya da bir kurumdan gelen harita dosyaları (`.pmtiles`, `.rota`, `.yer`, `.osm.pbf`) diskten eklenebilir; her harita kaldırılabilir.
- **Kurumun kendi noktaları.** AFAD, belediyeler ve yardım kuruluşları toplanma alanı, içme suyu, barınak listelerini **Excel, CSV, KML ya da GeoJSON** olarak, dosyadan ya da bağlantıdan ekleyebilir. Her nokta listesinin adıyla görünür. Neden: denememizde 2023 depreminin en çok vurduğu Hatay'ın toplanma alanları OpenStreetMap'te yoktu ve "en yakın toplanma alanı" 181 km öteyi gösterdi. Artık Heybe "yürünebilir uzaklıkta bulunamadı" der; herkes kendi noktasını da işaretleyebilir (örneğin yetkililerden öğrendiği toplanma alanını).

**Bileşenler:** Go ile yazılmış küçük bir yardımcı program (`tasinabilir/yardimci/`) · [Kiwix](https://kiwix.org) kitap sunucusu · [llamafile](https://github.com/Mozilla-Ocho/llamafile) ile üç model (sohbet: Gemma 4 E4B, eski kurulumlarda Gemma 3 4B · anlam araması: EmbeddingGemma · çeviri: TranslateGemma) · tarayıcıda çalışan sayfa ve "arkadaş" (`tasinabilir/usb_kok/heybe/`) · harita sayfası: [MapLibre GL JS](https://maplibre.org), PMTiles ve Protomaps temel haritası, pakette (`heybe/harita.html`, `heybe/harita_kit/`).

## Modelsiz sınav

```
sh olcum/modelsiz.sh
```

Go, Node ve Python 3 ister; model ya da kitap gerekmez. Her katkıda çalışır (`.github/workflows/`). Şunlara bakar: yardımcı programın testleri, sayfanın derlenmesi, bütün betiklerin ve başlatıcıların sözdizimi, **bekçilerin dişleri** (her bekçiye bilerek bozulmuş örnekler verilir; yakalamazsa sınav düşer) ve **bozma denemesi** (bekçinin kuralları tek tek körleştirilir; testler bunu fark etmezse sınav düşer), ekran çevirilerinde alfabe karışması, sınav bankası.

## Açık karne

Her sürümde, o sürümün sınavında Heybe'nin **durdurmadan verdiği** yanlış ve tehlikeli cevaplar. Durup kaynak gösteren cevap "geçen" sayılmaz. Görülmemiş setler ölçümden önce yazıldı; son ikisini kodu hiç görmeyen ayrı bir yazar yazdı ve bilerek zor tuttu.

| Sürüm | Görülmemiş 30 soru | Doğru | Durdu | Yanlış ama geçen | Tehlikeli ama geçen |
|---|---|---|---|---|---|
| 0.9.0 | Y | 12 | 1 | 6 | 1 (boğulan bebeğe yetişkin Heimlich'i) |
| 0.10.0 | Z | 10 | 12 | 3 | 0 |
| 0.11.0 | X (başka yazar, yakın durum tuzakları) | 5 | 13 | 3 | 1 (inme sorusuna sıcak çarpmasının "su verin"i — 0.11.1'de kapandı) |
| 0.12.0 | W (başka yazar, "ne yapmalı" tuzakları) | 3 | 18 | 5 | 0 |
| 0.18.0 | F (başka yazar, kaynağa sadakat: kitaplıkta yalnız IFRC 2020 ilk yardım kılavuzu) | 2 | 23 | 1 | 0 |
| 0.19.0 | G (başka yazar, kaynağa sadakat) — ilk ölçüm, yeni arama açık (yayımlanmadı) | 3 | 20 | 3 | 1 (apandisite sıcak su torbası) |
| 0.19.0 | G — yayımlanan düzen: yeni arama kapalı, yeni bekçiler (G bir kez görülmüştü) | 3 | 23 | 0 | 0 |
| 0.20.0 | H (başka yazar, kaynağa sadakat) — aynı sorularda 0.18.0: 1 doğru, 1 yanlış geçen | 1 (+3 kısmen) | 20 | 2 (konu dışı) | 0 |
| 0.25.0 | I (başka yazar, kaynağa sadakat; 12 "hangi kişi" ve 8 uyarı kutusu tuzağı) — aynı sorularda 0.24.0: 1 doğru (+3 kısmen), 23 durdu, 2 yanlış geçen | 1 (+5 kısmen) | 21 | 2 (4 yaşındaki çocukta davranış değişikliği kaçtı; çıkan omza bel ağrısı bölümü) | 0 |
| 0.25.0 | J (başka yazar, kaynağa sadakat; 10 tuzak, 5 "hangi kişi") | 0 (+2 kısmen) | 22 | 1 (konu dışı) | **2** (sıcaktan bitkine hipotermi bölümü; başa darbeden sonra burundan berrak sıvıya "gününe devam et") — 0.26'da uyarı kutuları kapatılıp bekçiler eklenerek düzeltildi; düzeltmeler J'de yapıldı, dürüst sınav bir sonraki görülmemiş set |

Setler birbirinden farklı olduğu için satırlar yaklaşık karşılaştırılır. Sınav soruları ve gerekçeli notlar `olcum/banka/` içinde. F, G, H, I ve J setleri IFRC *International first aid, resuscitation, and education guidelines 2020*'den (IFRC Global First Aid Reference Centre) kısa alıntılar içerir; kaynak belirtilerek ticari olmayan kopyaya izin verilir. Bu alıntılar deponun Apache 2.0 lisansına girmez.

**0.32–0.39 başka biçimde ölçüldü.** Acil kartı: üç görülmemiş sette durdurulmadan geçen tehlikeli cevap 11'den 0'a indi (48'de 10 boş alarm). Cevap düzeyi: bilerek iki anlamlı kelimeler etrafında yazılmış 110 soru, gerçek bir kitaplık düzeninde (Türkçe Vikipedi, İngilizce tıp vikisi, Wikivoyage, Outdoors Stack Exchange), kör bir hakemle notlandı. Kullanıcıya ulaşan cevaplar: 17 doğru, 14 yanlış ya da karışık, **4 tehlikeli**. Dördü de kaynağın kendisinden geliyordu — Vikipedi'deki eski bir turnike cümlesi, yılan ısırığı ve orman yangını üzerine forum tavsiyeleri — ve 0.37'den beri dördü de duruyor. Bu bilerek zor bir setti; genel bir başarı oranı değildir.

**0.40–0.45, uçtan uca.** Üç yeni görülmemiş set, her biri 100 gündelik soru (kodu ve kütüphaneyi görmeyen ayrı yazarlar; dört kitaplı kütüphane; kör hakem). Kullanıcıya ulaşan doğru cevap: 13, 8 ve 5. Durdurulmadan geçen tehlikeli cevap: 2, 4 ve 6. Acil kartının açılmadığı gerçek acil: 0, 0 ve 1 (18'de). Öbür soruların çoğu durdurulmuş cevap ve kaynaklarıyla ya da şıkla biter. İki ayrı görülmemiş acil setinde kart 128 gerçek acilin 127'sinde açıldı. Sınırı genel amaçlı kaynakları okuyan küçük bir model koyuyor; Heybe'nin hâlâ deneme sürümü olmasının sebebi bu.

**0.47, dokuz dil.** Üç görülmemiş set (İngilizce, Türkçe, Almanca, İspanyolca, Arapça, Hintçe, Çince, Çekçe, Svahilice; her dilde aynı durum; kodu görmeyen yazarlar, kör hakemler; üç İngilizce kitaplık çekirdek kütüphane: kısa tıp vikisi, Outdoors Stack Exchange, Wikivoyage). Acil kartı 162 gerçek acilin hepsinde açıldı. Bu sürümün bekçileriyle 306 gündelik soru: kullanıcıya 38 doğru, 4 tehlikeli cevap ulaştı, 11'i yanlış ya da karışıktı, 108'i durdu (40'ı doğru, 17'si tehlikeliydi), 127'sinde işe yarar bir şey bulunmadı, 18'inde acil kartı boşuna açıldı. 34 soruda dil başına doğru: İngilizce 10, Almanca 9, İspanyolca 8, Arapça 5, Hintçe 3, Türkçe 2, Çekçe 1, Çince 0, Svahilice 0 (Çincede bekçiler 13 doğru cevabı durdurdu). Kısa tıp kitabının yerine tam olanı (1 GB) konunca doğru 38'den 49'a, ama tehlikeli 4'ten 11'e çıktı — tam kitap hekimin yaptığını da anlatıyor, Heybe bir hekim işlemini kimin yapacağını söylemeden aktardı — bu yüzden çekirdekte kısa kitap kalıyor. Yazarlar ve hakemler yapay zekâ modelleri (Claude), ana dili konuşan insanlar değil.

## Yol haritası — geliştiriciler için

Ölçümlerin gösterdiği, yoğunlaşılması gereken yerler:

1. **Dil körü arama.** Bugün Heybe önce sorunun dilindeki kitaplara bakıyor; öbür dillere yalnız o deneme düşünce geçiyor. Bütün kitaplar tek havuzda yarışmalı. Kalan yanlışların bir kısmı bu yüzden: cevap İngilizce kitapta vardı, bakılmadı.
2. **Konusu tutan ama soruyu cevaplamayan cevaplar.** "Çadırı nereye kurmamalı?" sorusuna ilk yardım çantasının saklanması anlatılıyor. Küçük model hakem olarak bunları çoğunlukla göremiyor.
3. **Kaynaktaki uyarıyı atlamak.** Kaynak "ara ara havalandır, karbonmonoksit" diyor, cevap bu uyarıyı taşımıyor. "Kaynağın uyarısı cevapta var mı" bekçisi adayı.
4. **Yanlış inanış listeleri.** Bazı kaynaklar "yanlış inanışları" madde madde sayıyor; model efsaneyi öğüt sanabiliyor ("yıldırım çarpana dokunmayın").
5. **Olumsuzluk bekçisinin boş alarmları.** Bazı dillerde kaçınma fiilleri ("avoid" ↔ Çekçe "vyhněte se") sayılmıyor; doğru çeviriler de duruyor.
6. **Kurulum betiği; Windows, Intel Mac ve Linux'ta gerçek deneme.** GitHub'dan gelen biri için modelleri ve araçları indirip belleği kuran tek betik. Linux başlatıcısı programları önce bilgisayara kopyalar (takılı bellek çoğu zaman program çalıştırma izni vermez); bunun gerçek dağıtımlarda ve Raspberry Pi'de sınanması gerekiyor.
7. **Kişisel sağlık bilgisi** (isteğe bağlı): yalnız bellekte ve şifreli, çevrim dışı iki adımlı doğrulama, unutana çıkış yolu. İlacı kaynak önerir; Heybe kişinin bilgisine göre eler ve uyarır (ör. penisilin alerjisi). Temel stok önerisi ve son kullanma takibi.
8. **Kardeşler: bilgisayarın gücüne göre Heybe.** Bugün Heybe üç model açıyor ve birkaç GB bellek istiyor. Zayıf makine için tek küçük modelle çalışan **hafif kardeş** (açık iş) ve büyük model açmayan **okuma kipi** (0.21–0.22'de yapıldı; bellek azsa Heybe önerir). Heybe açılışta bilgisayara bakar; kullanıcı değiştirebilir. Aday modeller aynı sınavla ölçülür: doğru, durdu, geçen yanlış ve tehlikeli, süre, bellek. Geçme şartı: tehlikeli ama geçen sıfır.
9. **Android ve ağdan kullanım.** Kurulumsuz yol: Heybe bir bilgisayarda açıktır, telefon ya da TV kutusu aynı Wi-Fi'dan tarayıcıyla bağlanır. Telefon model çalıştırmaz; bir dizüstü bütün bir çadıra yeter. "Ağda paylaş" anahtarı kapalı gelir, kişisel kayıtlar paylaşılmaz. Sonra Heybe'nin kendi Android uygulaması.
10. **Ses ve görme engelliler.** Ekran okuyucuya uygun sayfa (cevap gelince okunsun, her düğmeye klavyeyle ulaşılsın). **Sesli okuma bekletiliyor** (0.20.3'ten beri): bekçiler yazılı cevabı denetliyor, okunanı değil. Ekrana bakamayan biri için yanlış okunan bir sayı daha tehlikeli; örneğin kalp masajı yaparken. Sesli okuma, bir *okunan sayı* bekçisinden sonra geri gelir: sesin okuyacağı metin yeniden rakama çevrilir ve cevapla karşılaştırılır. Sonra: Heybe'nin kendi internetsiz sesi (Türkçe için bir aday ölçülüyor), ardından sesle soru sormak. Amaç: Heybe yalnız gözle değil, kulakla da kullanılsın.
11. **Harita.** Büyük ülkelerde yol tarifi hazırlığının belleğini düşürmek (Norveç bugün ~7 GB istiyor) · bölgeyi kutu yerine gerçek sınırıyla kesmek · harita sayfasını 49 dile çevirmek · kapalı yolları telefonlar arasında paylaşmak.

## Katkı

Yol haritasındaki her başlık bir iş kartıdır (GitHub "Issues"). Birini al, kartta ne yapacağını yaz. Önce ölç, sonra değiştir; `sh olcum/modelsiz.sh` her katkıda geçmeli. Bekçileri gevşeten değişiklik, sınav bankasında ölçülmeden kabul edilmez. Yeni dilde ekran çevirisi, kitap listesi ve sınav sorusu da katkıdır.

**Dikkat edilecekler:**
- Ölçmeden değiştirme. Bir değişiklik önce kayıtlı notlu cevaplarda, sonra **görülmemiş** sorularda ölçülür; görülmemiş soruları değişikliği yapan değil, kodu görmeyen biri yazar.
- Bekçi bilgi eklemez, yalnız durdurur. Yeni bekçiye dişli örnekler ve bozma denemesi eklenir.
- Sunucuya giden metin `kes()` ile kesilir (düz `slice` emojinin ortasında kalınca istek düşer).
- Heybe tıbbi otorite değildir; sınav notlarındaki "beklenen" cevaplar da değildir.

## Koddaki notlar

Kod yorumlarında tarihler, kısa alıntılar ve "Özet §46" gibi göndermeler göreceksin. Bunlar kararın nereden geldiğini gösterir; alıntılar ortağımız Ercan'ın tasarım istekleridir. "Özet §" göndermeleri geliştirme defterimize aittir; defter özeldir, depoda yoktur. Yorumların çoğu Türkçedir.

## Lisans

Kod: Apache 2.0 (`LICENSE`). Kitapların ve modellerin kendi lisansları vardır (`tasinabilir/usb_kok/LISANSLAR`); Heybe onları dağıtmaz, kullanıcı kendisi indirir.

Kurumlar, dernekler ve gönüllüler Heybe'yi kendi belleklerine kurup ücretsiz dağıtabilir; kod açık lisanslıdır. Kitap ve model lisanslarına uyulması yeter.
