# FTK - UX Mockups (Text-Based Screenshots)

Sample family: A typical Andhra Pradesh Telugu Brahmin family spanning 4 generations.

---

## Sample Family Data

Grandparents:
- Venkata Subrahmanyam Sharma (m) b.1935 d.2010, married Saraswathi Devi (f) b.1940 Living
- Ramachandra Rao (m) b.1938 d.2015, married Annapurna (f) b.1942 d.2020

Parents generation:
- Srinivasa Rao Sharma (m) b.1962 Living, son of Venkata Subrahmanyam & Saraswathi
  married Padmavathi (f) b.1965 Living (daughter of Ramachandra Rao & Annapurna)
- Lakshmi Narasimha Rao (m) b.1958 Living, son of Venkata Subrahmanyam & Saraswathi
  married Vijayalakshmi (f) b.1961 Living
- Kamala (f) b.1964 Living, daughter of Venkata Subrahmanyam & Saraswathi
  married Prasad Varma (m) b.1960 Living

Current generation:
- Ravi Teja (m) b.1988 Living, son of Srinivasa Rao & Padmavathi
  married Divya (f) b.1990 Living
- Swathi (f) b.1991 Living, daughter of Srinivasa Rao & Padmavathi
- Suresh (m) b.1985 Living, son of Lakshmi Narasimha Rao & Vijayalakshmi
- Harini (f) b.1987 Living, daughter of Lakshmi Narasimha Rao & Vijayalakshmi
- Karthik Varma (m) b.1989 Living, son of Kamala & Prasad Varma

Next generation:
- Aditya (m) b.2018 Living, son of Ravi Teja & Divya
- Ananya (f) b.2020 Living, daughter of Ravi Teja & Divya

---

## SCREEN 1: Initial App Load (First-Time User)

```
┌──────────────────────────────────────────────────────────────────┐
│  FTK  Family Tree Keeper                                    ⚙   │
├──────────────────────────────────────────────────────────────────┤
│  ▣ Dashboard    👤 People    🌳 Tree    🔍 Query                │
╞══════════════════════════════════════════════════════════════════╡
│                                                                  │
│                                                                  │
│                                                                  │
│              ┌──────────────────────────────────┐                │
│              │                                  │                │
│              │   Welcome to Family Tree Keeper   │                │
│              │                                  │                │
│              │   Add your first family member    │                │
│              │   to get started.                 │                │
│              │                                  │                │
│              │   ┌────────────────────────────┐  │                │
│              │   │   + Add First Person       │  │                │
│              │   └────────────────────────────┘  │                │
│              │          (indigo button)          │                │
│              │                                  │                │
│              └──────────────────────────────────┘                │
│                                                                  │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## SCREEN 2: Dashboard (With Data)

```
┌──────────────────────────────────────────────────────────────────┐
│  FTK  Family Tree Keeper                          [Backup]  ⚙   │
├──────────────────────────────────────────────────────────────────┤
│  ▣ Dashboard    👤 People    🌳 Tree    🔍 Query                │
╞══════════════════════════════════════════════════════════════════╡
│                                                                  │
│  ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐ │
│  │  Total People     │ │  Relationships   │ │  Last Updated    │ │
│  │                   │ │                  │ │                  │ │
│  │     17            │ │     14           │ │  2 hours ago     │ │
│  │                   │ │                  │ │                  │ │
│  └──────────────────┘ └──────────────────┘ └──────────────────┘ │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │   + Add Person                                    (indigo)  ││
│  └──────────────────────────────────────────────────────────────┘│
│                                                                  │
│  Recent Activity                                                 │
│  ────────────────────────────────────────────────────────────    │
│  2026-03-19 14:30  Added relationship  Ravi Teja → Aditya       │
│  ──────────────────────────────────────────────────────────      │
│  2026-03-19 14:28  Added person        Ananya                   │
│  ──────────────────────────────────────────────────────────      │
│  2026-03-19 14:25  Added person        Aditya                   │
│  ──────────────────────────────────────────────────────────      │
│  2026-03-19 14:20  Edited person       Padmavathi               │
│  ──────────────────────────────────────────────────────────      │
│  2026-03-19 14:15  Added relationship  Srinivasa Rao → Swathi   │
│  ──────────────────────────────────────────────────────────      │
│                                                                  │
│                                      Last synced: 2 min ago     │
└──────────────────────────────────────────────────────────────────┘
```

---

## SCREEN 3: People List View

```
┌──────────────────────────────────────────────────────────────────┐
│  FTK  Family Tree Keeper                          [Backup]  ⚙   │
├──────────────────────────────────────────────────────────────────┤
│  ▣ Dashboard    👤 People    🌳 Tree    🔍 Query                │
╞══════════════════════════════════════════════════════════════════╡
│                                                                  │
│  ┌──────────────────────────────────────────────┐  ┌──────────┐ │
│  │ 🔍 Search by name, year, or notes...        │  │ + Add    │ │
│  └──────────────────────────────────────────────┘  └──────────┘ │
│                                                                  │
│  [  All (17)  ]  [  Living (14)  ]  [  Deceased (3)  ]          │
│   ^^^active^^^                                                   │
│                                                                  │
│  ┌─────────────────────────────┐ ┌─────────────────────────────┐│
│  │ ┌──┐                       │ │ ┌──┐                        ││
│  │ │VS│ Venkata Subrahmanyam   │ │ │SD│ Saraswathi Devi        ││
│  │ └──┘ Sharma                 │ │ └──┘                        ││
│  │      b. 1935 - d. 2010     │ │      b. 1940 - Living       ││
│  │      [patriarch]            │ │      [matriarch]             ││
│  └─────────────────────────────┘ └─────────────────────────────┘│
│                                                                  │
│  ┌─────────────────────────────┐ ┌─────────────────────────────┐│
│  │ ┌──┐                       │ │ ┌──┐                        ││
│  │ │RR│ Ramachandra Rao        │ │ │AP│ Annapurna              ││
│  │ └──┘                        │ │ └──┘                        ││
│  │      b. 1938 - d. 2015     │ │      b. 1942 - d. 2020      ││
│  └─────────────────────────────┘ └─────────────────────────────┘│
│                                                                  │
│  ┌─────────────────────────────┐ ┌─────────────────────────────┐│
│  │ ┌──┐                       │ │ ┌──┐                        ││
│  │ │SR│ Srinivasa Rao Sharma   │ │ │PA│ Padmavathi             ││
│  │ └──┘                        │ │ └──┘                        ││
│  │      b. 1962 - Living      │ │      b. 1965 - Living       ││
│  └─────────────────────────────┘ └─────────────────────────────┘│
│                                                                  │
│  ┌─────────────────────────────┐ ┌─────────────────────────────┐│
│  │ ┌──┐                       │ │ ┌──┐                        ││
│  │ │LN│ Lakshmi Narasimha Rao │ │ │VL│ Vijayalakshmi          ││
│  │ └──┘                        │ │ └──┘                        ││
│  │      b. 1958 - Living      │ │      b. 1961 - Living       ││
│  └─────────────────────────────┘ └─────────────────────────────┘│
│                                                                  │
│              ┌──────────────────────────┐                        │
│              │      Load more (9)       │                        │
│              └──────────────────────────┘                        │
└──────────────────────────────────────────────────────────────────┘
```

---

## SCREEN 4: People List - Search Active

```
┌──────────────────────────────────────────────────────────────────┐
│  FTK  Family Tree Keeper                          [Backup]  ⚙   │
├──────────────────────────────────────────────────────────────────┤
│  ▣ Dashboard    👤 People    🌳 Tree    🔍 Query                │
╞══════════════════════════════════════════════════════════════════╡
│                                                                  │
│  ┌──────────────────────────────────────────────┐  ┌──────────┐ │
│  │ 🔍 Ravi                                     │  │ + Add    │ │
│  └──────────────────────────────────────────────┘  └──────────┘ │
│                                                                  │
│  [  All (1)  ]  [  Living (1)  ]  [  Deceased (0)  ]            │
│                                                                  │
│  ┌─────────────────────────────┐                                 │
│  │ ┌──┐                       │                                  │
│  │ │RT│ Ravi Teja              │                                  │
│  │ └──┘                        │                                  │
│  │      b. 1988 - Living      │                                  │
│  └─────────────────────────────┘                                 │
│                                                                  │
│  1 result for "Ravi"                                             │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## SCREEN 5: Person Detail View (Read Mode)

```
┌──────────────────────────────────────────────────────────────────┐
│  FTK  Family Tree Keeper                          [Backup]  ⚙   │
├──────────────────────────────────────────────────────────────────┤
│  ▣ Dashboard    👤 People    🌳 Tree    🔍 Query                │
╞══════════════════════════════════════════════════════════════════╡
│                                                                  │
│  ← Back to People                                                │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │  ┌────┐                                                     ││
│  │  │ SR │  Srinivasa Rao Sharma                               ││
│  │  │    │  b. 15 Aug 1962 - Living  [Living]                  ││
│  │  └────┘                            (green badge)            ││
│  └──────────────────────────────────────────────────────────────┘│
│                                                                  │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │  GENDER          PLACE OF BIRTH         NOTES               ││
│  │  Male            Rajahmundry, AP        Retired govt.       ││
│  │                                         officer. Eldest     ││
│  │                                         son of the family.  ││
│  └──────────────────────────────────────────────────────────────┘│
│                                                                  │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │  Relationships                                              ││
│  │                                                             ││
│  │  PARENTS                                                    ││
│  │  ┌─────────────────────────────┐ ┌────────────────────────┐ ││
│  │  │ 👤 Venkata Subrahmanyam     │ │ 👤 Saraswathi Devi     │ ││
│  │  │    Sharma (Father)          │ │    (Mother)            │ ││
│  │  └─────────────────────────────┘ └────────────────────────┘ ││
│  │                                                             ││
│  │  SPOUSE                                                     ││
│  │  ┌─────────────────────────────┐                            ││
│  │  │ 👤 Padmavathi               │                            ││
│  │  │    Wife · Active            │                            ││
│  │  └─────────────────────────────┘                            ││
│  │                                                             ││
│  │  CHILDREN                                                   ││
│  │  ┌─────────────────────────────┐ ┌────────────────────────┐ ││
│  │  │ 👤 Ravi Teja (Son)          │ │ 👤 Swathi (Daughter)   │ ││
│  │  └─────────────────────────────┘ └────────────────────────┘ ││
│  │                                                             ││
│  │  SIBLINGS                                                   ││
│  │  ┌─────────────────────────────┐ ┌────────────────────────┐ ││
│  │  │ 👤 Lakshmi Narasimha Rao   │ │ 👤 Kamala (Sister)     │ ││
│  │  │    (Brother)               │ │                        │ ││
│  │  └─────────────────────────────┘ └────────────────────────┘ ││
│  │                                                             ││
│  │  ┌─────────────────────────┐                                ││
│  │  │ + Add Relationship      │  (indigo outline button)       ││
│  │  └─────────────────────────┘                                ││
│  └──────────────────────────────────────────────────────────────┘│
│                                                                  │
│  ┌──────────┐  ┌──────────────┐  ┌──────────┐                   │
│  │  ✏ Edit  │  │ 🌳 View Tree │  │ 🗑 Delete │                   │
│  │ (indigo) │  │  (outline)   │  │  (red)   │                   │
│  └──────────┘  └──────────────┘  └──────────┘                   │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## SCREEN 6: Person Edit (Slide-Over Panel)

```
┌──────────────────────────────────────────┬───────────────────────┐
│                                          │                       │
│  (People list or detail view             │  Edit Person       ✕  │
│   visible underneath, slightly           │                       │
│   dimmed)                                │  FULL NAME *          │
│                                          │  ┌─────────────────┐  │
│                                          │  │ Srinivasa Rao   │  │
│                                          │  │ Sharma          │  │
│                                          │  └─────────────────┘  │
│                                          │                       │
│                                          │  PREFERRED NAME       │
│                                          │  ┌─────────────────┐  │
│                                          │  │ Srinivas        │  │
│                                          │  └─────────────────┘  │
│                                          │                       │
│                                          │  GENDER               │
│                                          │  ┌─────────────────┐  │
│                                          │  │ Male          ▾ │  │
│                                          │  └─────────────────┘  │
│                                          │                       │
│                                          │  DATE OF BIRTH        │
│                                          │  ┌─────────────────┐  │
│                                          │  │ 1962-08-15      │  │
│                                          │  └─────────────────┘  │
│                                          │                       │
│                                          │  ○ Living  ● Deceased │
│                                          │      (toggle off)     │
│                                          │                       │
│                                          │  PLACE OF BIRTH       │
│                                          │  ┌─────────────────┐  │
│                                          │  │ Rajahmundry, AP │  │
│                                          │  └─────────────────┘  │
│                                          │                       │
│                                          │  NOTES                │
│                                          │  ┌─────────────────┐  │
│                                          │  │ Retired govt.   │  │
│                                          │  │ officer. Eldest │  │
│                                          │  │ son.            │  │
│                                          │  │                 │  │
│                                          │  └─────────────────┘  │
│                                          │                       │
│                                          │  TAGS                 │
│                                          │  ┌─────────────────┐  │
│                                          │  │ patriarch       │  │
│                                          │  └─────────────────┘  │
│                                          │  [patriarch ✕]        │
│                                          │                       │
│                                          │  PHOTO                │
│                                          │  [Choose file] 2MB max│
│                                          │                       │
│                                          ├───────────────────────┤
│                                          │  Cancel     [ Save ]  │
│                                          │             (indigo)  │
└──────────────────────────────────────────┴───────────────────────┘
```

---

## SCREEN 7: Add Relationship Modal

```
┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│         ┌────────────────────────────────────────────┐           │
│         │                                            │           │
│         │  Add Relationship                       ✕  │           │
│         │                                            │           │
│         │  THIS PERSON                               │           │
│         │  ┌──────────────────────────────────────┐   │           │
│         │  │ 👤 Srinivasa Rao Sharma  (fixed)     │   │           │
│         │  └──────────────────────────────────────┘   │           │
│         │                                            │           │
│         │  RELATIONSHIP TYPE                         │           │
│         │  ┌──────────────────────────────────────┐   │           │
│         │  │ Parent of                         ▾  │   │           │
│         │  └──────────────────────────────────────┘   │           │
│         │                                            │           │
│         │  RELATED TO                                │           │
│         │  ┌──────────────────────────────────────┐   │           │
│         │  │ 🔍 Type to search...                 │   │           │
│         │  ├──────────────────────────────────────┤   │           │
│         │  │  Ravi Teja (b. 1988)                │   │           │
│         │  │  Swathi (b. 1991)                   │   │           │
│         │  │  Suresh (b. 1985)                   │   │           │
│         │  │  Harini (b. 1987)                   │   │           │
│         │  └──────────────────────────────────────┘   │           │
│         │                                            │           │
│         │                                            │           │
│         │          Cancel          [ Save ]          │           │
│         │                          (indigo)          │           │
│         │                                            │           │
│         └────────────────────────────────────────────┘           │
│                                                                  │
│                    (backdrop: semi-transparent black)             │
└──────────────────────────────────────────────────────────────────┘
```

---

## SCREEN 8: Tree Visualization View (Hierarchy Layout)

```
┌──────────────────────────────────────────────────────────────────┐
│  FTK  Family Tree Keeper                          [Backup]  ⚙   │
├──────────────────────────────────────────────────────────────────┤
│  ▣ Dashboard    👤 People    🌳 Tree    🔍 Query                │
╞══════════════════════════════════════════════════════════════════╡
│                                                                  │
│  Center on: [Srinivasa Rao Sharma ▾]  [Hierarchy|Graph]  [+][-] │
│  Depth: [===●=========] 3 generations          [Fit All]        │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │                                                              ││
│  │            ╔══════════════════╗  ═══  ╔═══════════════╗      ││
│  │            ║ Venkata          ║       ║ Saraswathi    ║      ││
│  │            ║ Subrahmanyam     ║       ║ Devi          ║      ││
│  │            ║ b. 1935 ♂       ║       ║ b. 1940 ♀     ║      ││
│  │            ╚════════╤═════════╝       ╚═══════════════╝      ││
│  │                     │                                        ││
│  │          ┌──────────┼──────────┐                             ││
│  │          │          │          │                              ││
│  │          ▼          ▼          ▼                              ││
│  │  ╔══════════════╗ ╔══════════════════╗ ╔══════════════╗      ││
│  │  ║ Lakshmi      ║ ║ ●Srinivasa Rao● ║ ║ Kamala       ║      ││
│  │  ║ Narasimha    ║ ║  Sharma         ║ ║ b. 1964 ♀    ║      ││
│  │  ║ b. 1958 ♂   ║ ║  b. 1962 ♂     ║ ╚══════════════╝      ││
│  │  ╚══════════════╝ ╚═══════╤══════════╝                       ││
│  │                    ═══    │    ═══                            ││
│  │            ╔═══════════════╗                                  ││
│  │            ║ Padmavathi    ║                                  ││
│  │            ║ b. 1965 ♀     ║                                  ││
│  │            ╚═══════╤═══════╝                                  ││
│  │                    │                                          ││
│  │            ┌───────┴───────┐                                  ││
│  │            ▼               ▼                                  ││
│  │    ╔══════════════╗ ╔══════════════╗                          ││
│  │    ║ Ravi Teja    ║ ║ Swathi       ║                          ││
│  │    ║ b. 1988 ♂   ║ ║ b. 1991 ♀    ║                          ││
│  │    ╚══════════════╝ ╚══════════════╝                          ││
│  │           │                                                   ││
│  │     ┌─────┴─────┐                                            ││
│  │     ▼           ▼                                             ││
│  │  ╔════════╗ ╔════════╗                                        ││
│  │  ║Aditya  ║ ║Ananya  ║                                        ││
│  │  ║b.2018♂ ║ ║b.2020♀ ║                                        ││
│  │  ╚════════╝ ╚════════╝                                        ││
│  │                                                              ││
│  │  Legend:  ═══ spouse    ─── parent-child    ● selected        ││
│  │          ♂ male (indigo border)  ♀ female (pink border)      ││
│  └──────────────────────────────────────────────────────────────┘│
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## SCREEN 9: Tree View - Node Tooltip on Click

```
┌──────────────────────────────────────────────────────────────────┐
│  (Tree canvas as above, with a tooltip popover near clicked node)│
│                                                                  │
│                   ╔══════════════════╗                            │
│                   ║  Padmavathi      ║                            │
│                   ║  b. 1965 ♀       ║◄── clicked                │
│                   ╚══════════════════╝                            │
│                          │                                       │
│                   ┌──────┴──────────────┐                        │
│                   │  Padmavathi         │                        │
│                   │  b. 1965 - Living   │                        │
│                   │  Wife of            │                        │
│                   │  Srinivasa Rao      │                        │
│                   │                     │                        │
│                   │  [View Details →]   │                        │
│                   │  [Center Tree Here] │                        │
│                   └─────────────────────┘                        │
│                     (white tooltip with shadow)                  │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## SCREEN 10: Relationship Query View

```
┌──────────────────────────────────────────────────────────────────┐
│  FTK  Family Tree Keeper                          [Backup]  ⚙   │
├──────────────────────────────────────────────────────────────────┤
│  ▣ Dashboard    👤 People    🌳 Tree    🔍 Query                │
╞══════════════════════════════════════════════════════════════════╡
│                                                                  │
│  How is one person related to another?                           │
│                                                                  │
│  PERSON A                            PERSON B                    │
│  ┌────────────────────────┐          ┌────────────────────────┐  │
│  │ 👤 Karthik Varma       │          │ 👤 Ravi Teja           │  │
│  └────────────────────────┘          └────────────────────────┘  │
│                                                                  │
│                ┌──────────────────────────┐                      │
│                │    Find Relationship     │                      │
│                │        (indigo)          │                      │
│                └──────────────────────────┘                      │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │                                                              ││
│  │  First Cousin (Maternal Side)                                ││
│  │  ════════════════════════════                                ││
│  │                                                              ││
│  │  Karthik Varma is Ravi Teja's first cousin because:          ││
│  │  Karthik's mother Kamala and Ravi Teja's father              ││
│  │  Srinivasa Rao are siblings (both children of Venkata        ││
│  │  Subrahmanyam Sharma and Saraswathi Devi).                   ││
│  │                                                              ││
│  │  Path:                                                       ││
│  │                                                              ││
│  │  ╔════════════╗     ╔════════╗     ╔══════════════════╗      ││
│  │  ║  Karthik   ║     ║ Kamala ║     ║ Venkata          ║      ││
│  │  ║  Varma     ║────▶║        ║────▶║ Subrahmanyam     ║      ││
│  │  ╚════════════╝     ╚════════╝     ╚════════╤═════════╝      ││
│  │                                             │                ││
│  │  ╔════════════╗     ╔══════════════╗        │                ││
│  │  ║  Ravi      ║     ║ Srinivasa    ║        │                ││
│  │  ║  Teja      ║◄────║ Rao Sharma   ║◄───────┘                ││
│  │  ╚════════════╝     ╚══════════════╝                         ││
│  │                                                              ││
│  │  child─of ──▶   (arrows show traversal direction)            ││
│  │                                                              ││
│  └──────────────────────────────────────────────────────────────┘│
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## SCREEN 11: Relationship Query - Grandparent Example

```
  ┌──────────────────────────────────────────────────────────────┐
  │                                                              │
  │  Paternal Grandmother                                        │
  │  ════════════════════                                        │
  │                                                              │
  │  Saraswathi Devi is Ravi Teja's paternal grandmother         │
  │  because Saraswathi Devi is the mother of Srinivasa Rao      │
  │  Sharma, who is Ravi Teja's father.                          │
  │                                                              │
  │  Path:                                                       │
  │                                                              │
  │  ╔═══════════════╗      ╔══════════════════╗      ╔════════╗ │
  │  ║ Saraswathi    ║─────▶║ Srinivasa Rao    ║─────▶║ Ravi   ║ │
  │  ║ Devi          ║      ║ Sharma           ║      ║ Teja   ║ │
  │  ╚═══════════════╝      ╚══════════════════╝      ╚════════╝ │
  │   parent─of ──▶                                              │
  │                                                              │
  └──────────────────────────────────────────────────────────────┘
```

---

## SCREEN 12: Toast Notifications

```
                                    ┌─────────────────────────────┐
                                    │ ✓ Person saved              │
                                    │   successfully         ✕    │
                                    │   (green, auto-dismiss 3s)  │
                                    └─────────────────────────────┘

                                    ┌─────────────────────────────┐
                                    │ ✕ Save failed. Your         │
                                    │   changes were not     ✕    │
                                    │   saved.  [Retry]           │
                                    │   (red, stays until action) │
                                    └─────────────────────────────┘
```

---

## SCREEN 13: Delete Confirmation Modal

```
┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│              ┌──────────────────────────────────┐                │
│              │                                  │                │
│              │  Delete Person                ✕  │                │
│              │                                  │                │
│              │  Are you sure you want to         │                │
│              │  delete Srinivasa Rao Sharma?     │                │
│              │                                  │                │
│              │  This person has 6 relationships  │                │
│              │  that will also be removed.       │                │
│              │                                  │                │
│              │  This action uses soft-delete     │                │
│              │  and can be restored from a       │                │
│              │  backup.                          │                │
│              │                                  │                │
│              │    Cancel       [ Delete ]        │                │
│              │                  (red btn)        │                │
│              │                                  │                │
│              └──────────────────────────────────┘                │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## SCREEN 14: Mobile Layout (< 640px)

```
┌────────────────────────┐
│ FTK               ⚙    │
├────────────────────────┤
│                        │
│ ┌────────────────────┐ │
│ │🔍 Search...        │ │
│ └────────────────────┘ │
│ [+Add]                 │
│                        │
│ [All] [Living] [Dead]  │
│                        │
│ ┌────────────────────┐ │
│ │ ┌──┐ Srinivasa Rao │ │
│ │ │SR│ Sharma        │ │
│ │ └──┘ b.1962 Living │ │
│ └────────────────────┘ │
│                        │
│ ┌────────────────────┐ │
│ │ ┌──┐ Padmavathi    │ │
│ │ │PA│               │ │
│ │ └──┘ b.1965 Living │ │
│ └────────────────────┘ │
│                        │
│ ┌────────────────────┐ │
│ │ ┌──┐ Ravi Teja     │ │
│ │ │RT│               │ │
│ │ └──┘ b.1988 Living │ │
│ └────────────────────┘ │
│                        │
│ ┌────────────────────┐ │
│ │ ┌──┐ Swathi        │ │
│ │ │SW│               │ │
│ │ └──┘ b.1991 Living │ │
│ └────────────────────┘ │
│                        │
│ [Load more (13)]       │
│                        │
├────────────────────────┤
│ ▣    👤    🌳    🔍    │
│Home People Tree Query  │
│       ^^^              │
│     (active)           │
└────────────────────────┘
```

---

## SCREEN 15: Loading / Skeleton State

```
┌──────────────────────────────────────────────────────────────────┐
│  FTK  Family Tree Keeper                          [Backup]  ⚙   │
├──────────────────────────────────────────────────────────────────┤
│  ▣ Dashboard    👤 People    🌳 Tree    🔍 Query                │
╞══════════════════════════════════════════════════════════════════╡
│                                                                  │
│  ┌──────────────────────────────────────────────┐  ┌──────────┐ │
│  │ 🔍 Search by name, year, or notes...        │  │ + Add    │ │
│  └──────────────────────────────────────────────┘  └──────────┘ │
│                                                                  │
│  [  All  ]  [  Living  ]  [  Deceased  ]                         │
│                                                                  │
│  ┌─────────────────────────────┐ ┌─────────────────────────────┐│
│  │ ┌──┐ ░░░░░░░░░░░░░░░░░░░  │ │ ┌──┐ ░░░░░░░░░░░░░░░░░░░  ││
│  │ │░░│ ░░░░░░░░░░░░░        │ │ │░░│ ░░░░░░░░░░░░░        ││
│  │ └──┘ ░░░░░░░░░            │ │ └──┘ ░░░░░░░░░            ││
│  └─────────────────────────────┘ └─────────────────────────────┘│
│                                                                  │
│  ┌─────────────────────────────┐ ┌─────────────────────────────┐│
│  │ ┌──┐ ░░░░░░░░░░░░░░░░░░░  │ │ ┌──┐ ░░░░░░░░░░░░░░░░░░░  ││
│  │ │░░│ ░░░░░░░░░░░░░        │ │ │░░│ ░░░░░░░░░░░░░        ││
│  │ └──┘ ░░░░░░░░░            │ │ └──┘ ░░░░░░░░░            ││
│  └─────────────────────────────┘ └─────────────────────────────┘│
│                                                                  │
│  (skeleton blocks animate with a shimmer effect)                 │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## Notes on Sample Telugu Family Relationships

This sample demonstrates several common AP family patterns:

1. **Cross-cousin marriage**: Padmavathi (daughter of Ramachandra Rao) married
   Srinivasa Rao (son of Venkata Subrahmanyam). This is a common practice in
   Telugu families where children of siblings of opposite gender marry.
   The app handles this correctly because both families connect through
   the marriage, creating two paths in the graph.

2. **Long names**: Telugu names like "Venkata Subrahmanyam Sharma" and
   "Lakshmi Narasimha Rao" are common. The UI must handle names up to
   ~30 characters without breaking layouts (truncation with ellipsis
   on cards, full display on detail view).

3. **Preferred names**: People often go by shorter names (Srinivas instead
   of Srinivasa Rao Sharma). The preferred name field is important.

4. **Joint family tracking**: Multiple married siblings and their families
   form a joint family unit. The tree view centered on the patriarch
   shows this entire structure.

5. **In-law relationships**: These are derived, not stored. When querying
   "How is Padmavathi related to Saraswathi Devi?", the answer is
   "Daughter-in-law" — derived through Padmavathi's marriage to
   Srinivasa Rao who is Saraswathi's son.

6. **Maternal vs Paternal distinction**: Kinship labeling should distinguish
   "paternal grandmother" (Saraswathi Devi to Ravi Teja) from
   "maternal grandmother" (Annapurna to Ravi Teja). This requires
   the inference engine to track which parent links are traversed.
