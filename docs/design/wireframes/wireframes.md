# Low-Fidelity Wireframes — Portfolio Website (Task 03)

Boxes show layout only; no colours or final text. `[ ]` = placeholder content awaiting owner data (Task 02, §5).

## Desktop (≥ 1024 px)

```
+------------------------------------------------------------------------------+
| AY   About  Education  Skills  Projects  Achievements  Contact   [EN|KZ|RU]  |  <- sticky header
+------------------------------------------------------------------------------+
|  +-----------+   Arailym Yerzhan                                             |
|  |  [photo]  |   3rd-year Information Systems student at KBTU                |  #about
|  |           |   [Short introduction]                                        |
|  +-----------+   ( View projects )  ( Contact )                              |
+------------------------------------------------------------------------------+
|  EDUCATION                                                                   |
|  +---------------------------------+  +-----------------------------------+  |  #education
|  | KBTU - Information Systems      |  | Specialized school BIL (KTL)      |  |
|  | 3rd year                        |  | [years]                           |  |
|  +---------------------------------+  +-----------------------------------+  |
|  Completed courses: [course list]                                            |
+------------------------------------------------------------------------------+
|  SKILLS                                  LANGUAGES                           |
|  Programming: [Python][Java][JS]         Kazakh  C1                          |  #skills
|  Web: [HTML][CSS][Angular][Django]       English B2                          |
|  Data: [SQL][Power BI]                   Russian B2                          |
+------------------------------------------------------------------------------+
|  PROJECTS          ( All ) ( Web Development ) ( Data Analytics )            |
|  +--------------------+ +--------------------+ +--------------------+        |  #projects
|  | [screenshot]       | | [screenshot]       | | [screenshot]       |        |
|  | Food Delivery      | | Expense Tracking   | | Data Analytics     |        |
|  | System             | | App                | | projects           |        |
|  | [description]      | | [description]      | | [description]      |        |
|  | [tag][tag]         | | [tag][tag]         | | [tag][tag]         |        |
|  | Repo >  Demo >     | | Repo >  Demo >     | | Repo >  Demo >     |        |
|  +--------------------+ +--------------------+ +--------------------+        |
+------------------------------------------------------------------------------+
|  ACHIEVEMENTS                       |  EXPERIENCE & VOLUNTEERING             |
|  +-------------------------------+  |  +----------------------------------+  |  #achievements
|  | Physics Olympiad placements   |  |  | Samgau Bilim Foundation          |  |  #experience
|  | [level, year, place]          |  |  | Volunteer - [role, period]       |  |
|  +-------------------------------+  |  +----------------------------------+  |
+------------------------------------------------------------------------------+
|  INTERESTS: Swimming          |  FUTURE PLANS: - skills  - Data Analytics    |  #interests
|                               |  training [name]  - projects  - IT/DA career |
+------------------------------------------------------------------------------+
|  CONTACT   ( Email )  ( GitHub )  ( LinkedIn )      ( Download CV )          |  #contact
+------------------------------------------------------------------------------+
|  (c) Arailym Yerzhan · Credits & licenses                          [ ^ Top ] |  footer
+------------------------------------------------------------------------------+
```

## Mobile (≤ 480 px)

```
+------------------------------+
| AY            [EN v]  [ = ]  |  <- sticky header; [=] opens menu
+------------------------------+
|        +-----------+         |
|        |  [photo]  |         |
|        +-----------+         |
|      Arailym Yerzhan         |  #about
| 3rd-year Information Systems |
|     student at KBTU          |
|  [Short introduction]        |
|  (   View projects   )       |
|  (      Contact      )       |
+------------------------------+
| EDUCATION                    |
| +--------------------------+ |
| | KBTU - Inf. Systems, 3rd | |  cards stack vertically
| +--------------------------+ |
| +--------------------------+ |
| | BIL (KTL)                | |
| +--------------------------+ |
+------------------------------+
| SKILLS                       |
| [Python][Java][JS][HTML]     |  tags wrap
| [CSS][Angular][Django]...    |
+------------------------------+
| PROJECTS                     |
| (All) (Web) (Data)  <scroll> |
| +--------------------------+ |
| | [screenshot]             | |
| | Food Delivery System     | |  one card per row
| | [description] [tags]     | |
| | Repo >  Demo >           | |
| +--------------------------+ |
| ...                          |
+------------------------------+
| ACHIEVEMENTS / EXPERIENCE /  |
| INTERESTS / FUTURE PLANS     |  single column
+------------------------------+
| CONTACT                      |
| ( Email ) ( GitHub )         |
| ( LinkedIn ) ( CV )          |
+------------------------------+
| footer              [ ^ ]    |
+------------------------------+

Open menu (full-width overlay):
+------------------------------+
| AY                     [ x ] |
| About                        |
| Education                    |
| Skills                       |
| Projects                     |
| Achievements                 |
| Experience                   |
| Contact                      |
| Language: (EN) (KZ) (RU)     |
+------------------------------+
```
