# Промпты для Gemini: картинки «Жалғау»

Стиль рисования как у португальского курса: тёплая плоская иллюстрация с
лёгким зерном, «книжка середины века». Палитра, места и герои свои, по
канону мира: `design/world/plan.md`, раздел 0. Если канон меняется, сначала
правится он, потом этот файл.

## Как работать

1. Открой **один** чат Gemini (модель с генерацией изображений). Первым
   сообщением вставь **STYLE**. Gemini ответит «OK».
2. Отправь **CAST-1** (четверо главных). Понравился — сохрани `cast-1.png`.
3. Отправь **CAST-2** (семья Мейрама), прикрепив `cast-1.png`, чтобы стиль
   совпал. Сохрани `cast-2.png`.
4. В каждой сцене прикрепляй лист(ы), где есть её герои. Без вложения лица
   «поплывут».
5. В сценах с посторонними людьми промпт уже говорит, что лист — только
   образец стиля. Если Gemini всё равно подставил героев — фраза внизу.
6. Появились буквы (особенно кириллица на вывесках) — фраза внизу.
7. Сохраняй под именем из заголовка в `design/illustrations/out/`. Сжатие
   в `.webp` и встраивание сделает сессия Sonnet.

**Первая пачка (6):** CAST-1, CAST-2, DLG-BAZAR, DLG-CAFE, QONAQTA,
ALMATY-WALK — нарисована 06.12. Принято: DLG-BAZAR, DLG-CAFE, ALMATY-WALK.
Перед второй пачкой — правки листов (раздел «Правки листов» ниже), потом
заново QONAQTA.

**Вторая пачка (4):** MAP, DLG-MEET, DLG-TAXI, NAURYZ. Первой рисуется
карта: она нужна во вложении к уличным сценам.

**06.12:** листы исправлены, QONAQTA перерисована — всё принято. Старая
ALMATY-WALK — в `out/archive/`. Для Gemini промпты разложены по
самодостаточным карточкам (стиль внутри, что приложить): `gemini-cards.md`.

Промпты на английском: так Gemini точнее.

---

## STYLE: вставить первым

```
You will draw a series of illustrations for a language-learning app about everyday life in Almaty, Kazakhstan (sometimes a village by a lake in the foothills). Every image in this chat must follow this style exactly. Do not draw anything now; reply "OK" and wait.

STYLE
- Warm flat illustration with subtle grain texture, soft shapes, clean outlines, gentle shading. Mid-century storybook feel, calm and friendly, not cartoonish and not photorealistic.
- Palette: warm cream background (#F6EFE4), sky turquoise (#2E8FA8), golden ochre like steppe grass in late summer, deep apple green, felt red (#B5482F), soft apricot; dark charcoal for lines. No neon colours, no pure black backgrounds.
- Almaty cues where they fit: snowy peaks of the Trans-Ili Alatau right behind the city, quiet streets with tall poplars and small irrigation ditches (aryks), five-storey Soviet apartment blocks with balconies next to private houses with gardens behind walls and gates, apple and apricot trees.
- Kazakh home details where they fit: a low table (dastarkhan) with a cloth, baursaks, small wide tea bowls (piyala), felt rugs with red-ochre-turquoise ram's-horn ornament.
- People: Kazakh and mixed-heritage adults and children with natural proportions, expressive but simple faces, realistic body types. Modern everyday clothes; traditional clothing only where a prompt asks.
- Composition: one clear scene, main characters in the middle third, readable at about 340 px wide. Calm areas, no clutter.
- NO text of any kind: no Latin or Cyrillic letters, no words, no numbers, no signs, shop names, price tags, menus, licence plates, clock digits or logos. Signs may exist only as blank coloured shapes.
- Opaque background. Default aspect ratio 4:3, landscape.
```

---

## CAST-1: четверо главных

Файл: `cast-1.png`, 3:2.

```
Character reference sheet, aspect ratio 3:2, in the STYLE above. Four characters stand in one row, full body, three-quarter view, on the plain cream background with a soft floor shadow. Even spacing, no scenery, no text, no names, no labels. From left to right:

1. TIMUR — 27, grew up in Germany; his father is Kazakh, his mother is a German from Kazakhstan. Mixed features: dark-brown hair cut short and neat, dark eyes with a slight Central-Asian shape, light olive skin, clean-shaven. Medium height, slim. An engineer: navy-blue quilted light jacket over a light-grey sweater, beige chinos, grey sneakers, a black backpack on one shoulder. A small paper Kazakh textbook in his hand. Polite, slightly unsure smile.

2. ASEL — 26, Kazakh woman, accountant, Timur's colleague. Petite. Black hair in a sleek shoulder-length bob, dark eyes, light-brown skin, small gold stud earrings. Mustard-ochre blazer over a cream top, dark straight trousers, white sneakers, a small crossbody bag. Lively, confident smile.

3. DANIYAR — 29, Kazakh man, a teacher of Kazakh at a school, Timur's tutor. Tall, broad-shouldered. Short black hair, neat short beard, dark eyes, warm brown skin, thin dark rectangular glasses. Apple-green knitted sweater over a white collared shirt, grey trousers, brown shoes, a worn leather briefcase. Friendly, slightly ironic smile.

4. AIGUL — 28, Kazakh woman, a doctor, Daniyar's girlfriend. Medium height, slim. Long straight black hair in a neat low bun, dark almond-shaped eyes, warm light-brown skin. Camel trench coat open over a turquoise blouse, dark trousers, low brown boots, a small leather shoulder bag. Calm, attentive, kind smile.

These are recurring characters. In every later image keep their faces, hair, glasses, clothes and colours exactly as on this sheet.
```

## CAST-2: семья Мейрама, соседи

Файл: `cast-2.png`, 3:2. Прикрепи `cast-1.png`.

```
Second character reference sheet in exactly the same style as the attached sheet, aspect ratio 3:2, plain cream background, one row, full body, three-quarter view, no scenery, no text, no labels. These are the neighbours: a Kazakh family living in a private house with a garden. From left to right:

1. NURLAN AGA — about 52, the father, a doctor who plays the dombra in the evenings. Medium height, sturdy. Short grey-black hair, short grey moustache, dark eyes, warm brown skin. Dark-grey cardigan over a light-blue shirt, dark trousers. Holds a dombra (two-string lute with a long neck) by the neck. Calm, warm expression.

2. GULNAR APAI — about 50, the mother, a school teacher. Medium height, a little plump. Black hair with some grey, pulled back in a bun, dark eyes, small gold earrings. Long deep-red dress with a dark-green knitted cardigan, comfortable shoes. Holds a plate of golden baursaks. Big welcoming smile.

3. MEIRAM — 20, their son, a university student. Lean, average height. Black hair short on the sides and longer on top, dark eyes, clean-shaven. Ochre-yellow hoodie under a dark-blue denim jacket, black jeans, white sneakers, car keys in his hand. Open, energetic grin.

4. ASKAR — 14, their younger son, a schoolboy. Thin, a bit gangly. Messy black hair, dark eyes. Turquoise school-style sweater over a white shirt, dark trousers, a school backpack. Curious, mischievous look.

5. AKTOS — the family's grey striped tabby cat with amber eyes, sitting at Gulnar's feet.

Keep these faces and clothes in every later image.
```

Сестру Сәуле (Астана), ата и әже из аула, Ерлана и Ақерке добавлять
отдельным промптом, когда дойдём до их сцен: «Add one new character in the
same style as the attached sheets, alone on the cream background, full
body, no text: …».

---

## Первая пачка

### DLG-BAZAR: на рынке

Сцена «Базарда». «Ты» — Тимур, но видны только руки. Продавщица — чужой
человек.

```
Scene in the STYLE above, aspect ratio 4:3. The attached sheets are only a style reference: do NOT put any of those characters in this image.

First-person view inside the Green Bazaar in Almaty in the morning: a big covered market hall with a high arched roof and light from above. We stand at a fruit and dried-fruit stall; only the viewer's hands are visible, holding an empty cloth shopping bag. A friendly Kazakh woman seller, about 50, in a patterned headscarf and an apron, holds out a slice of melon for us to taste. Piles of red apples, apricots, raisins, walnuts, a few yellow melons. Blank price cards. Other shoppers far behind. No text, no letters, no numbers.
```

### DLG-CAFE: кофейня на углу

Сцена «Кафеде»: тебе отвечают по-русски. Бариста — чужой.

```
Scene in the STYLE above, aspect ratio 4:3. The attached sheets are only a style reference: do NOT put any of those characters in this image.

First-person view at the counter of a small corner coffee shop in a quiet Almaty neighbourhood: warm wood, plants, a big window onto a street with poplars and snowy mountain peaks. Only the viewer's hands on the counter, holding a small Kazakh textbook. Behind the counter a young Kazakh barista, about 22, with an apron and a friendly but slightly hurried smile, leans forward as if answering. Espresso machine, a glass display with baursaks and pastries, a blank dark menu board. No logos, no text, no letters, no numbers.
```

### QONAQTA: Тимур в гостях у соседей

Диалог «Қонақта», бешбармак из 1.3. Прикрепи оба листа.

```
Use the characters exactly as on the attached sheets. Scene in the STYLE above, aspect ratio 4:3.

Winter evening in the neighbours' private house. A cosy room with a felt rug with red-ochre-turquoise ornament on the wall. A low table (dastarkhan) with a cloth: a big shared dish of beshbarmak (wide flat noodles with sliced meat and onion), baursaks, tea bowls, a teapot. Everyone sits on floor cushions.

- GULNAR APAI pours tea into a bowl for TIMUR, smiling.
- TIMUR (grey sweater, his jacket off) sits a little stiffly, politely holding the tea bowl with both hands, slightly embarrassed but happy.
- NURLAN AGA sits at the head of the table, gesturing to Timur to eat; his dombra leans against the wall behind him.
- MEIRAM laughs and pushes the beshbarmak dish towards Timur.
- ASKAR reaches for a baursak.
- AKTOS the cat sleeps on a cushion by the wall.
- Through the window: dark blue winter evening, snow on the garden trees, warm yellow light inside.

No text, no letters, no numbers.
```

### ALMATY-WALK: квартал у гор

Обложка главной или первой сводной главы. Прикрепи `cast-1.png`.

```
Use the characters exactly as on the attached sheet. Scene in the STYLE above, aspect ratio 4:3.

A sunny September afternoon on a quiet street above Abay Avenue in Almaty: tall golden poplars, an aryk along the pavement, a five-storey apartment block with balconies on the left, a private house with a garden behind a gate on the right, the snowy peaks of the Alatau right behind. AIGUL and DANIYAR walk towards the viewer, talking and laughing; Aigul holds a paper bag of red apples. A few steps behind them TIMUR, with his backpack and Kazakh textbook, looks around at the mountains with curiosity. A street vendor with a cart of corn far behind. No signs, no shop names, no text, no letters, no numbers.
```

---

## Правки листов (06.12, после первой пачки)

В первой пачке Данияр получился не похожим на казаха, Гүлнар апай и
Нұрлан аға — старше канона, домбра — круглая, с четырьмя колками, как
мандолина. Правим листы, иначе ошибки уйдут во все сцены.

### FIX-CAST-1: Данияр

Прикрепи `cast-1.png`. Сохрани поверх `cast-1.png`.

```
Redraw only DANIYAR: a Kazakh man with typical Central-Asian features, light-brown skin, short black hair, clean-shaven or light stubble, same thin dark rectangular glasses, same apple-green sweater over a white shirt, grey trousers and leather briefcase. Keep the other three characters, the layout and the style exactly the same.
```

### FIX-CAST-2: Гүлнар, Нұрлан, домбра

Прикрепи `cast-2.png`. Сохрани поверх `cast-2.png`.

```
Make GULNAR APAI look about 50: fewer wrinkles, mostly black hair with only a little grey. Make NURLAN AGA look about 52. Fix the dombra: a Kazakh dombra has a pear-shaped (teardrop) wooden body without a large round sound hole, a long thin neck with frets, only two strings and only two tuning pegs. Keep everything else exactly the same.
```

Потом заново **QONAQTA** с обоими новыми листами. **ALMATY-WALK** — только
если Данияр на новом листе заметно изменился.

---

## Вторая пачка

### MAP: карта квартала Тимура

Файл: `map.png`, 4:5, портрет. Ничего не прикрепляй, кроме `cast-1.png`
как образца стиля. Расклад важен: поверх карты вёрстка поставит кнопки
мест. Если место уехало из своей зоны: `Move the [place] to the [zone].
Keep everything else.` Места — канон, `design/world/plan.md`, раздел 2,
вариант А.

```
Illustrated picture map of a quiet residential neighbourhood in Almaty, Kazakhstan, aspect ratio 4:5 portrait, in the STYLE above. The attached sheet is only a style reference: no recognisable characters, only a few tiny people. Bird's-eye view from a high angle (about 45 degrees), like a cosy storybook map. Buildings are small 3D houses so each place is recognisable by its shape. No text, no labels, no numbers, no street names, no compass letters, no logos.

Orientation: the mountains are at the TOP (south), the city centre is at the BOTTOM (north). Streets are straight and run in a grid, lined with tall poplars and narrow aryks (small stone irrigation ditches with water). Autumn: poplars golden, apple trees with red apples.

TOP EDGE: the snowy peaks of the Trans-Ili Alatau fill the whole top edge, with green foothills below them. On a hill at the top-left, a slim white TV tower on a green hill (like Kok-Tobe), small and far away.

Layout, divide the image mentally into a 3 x 3 grid:

TOP ROW
- Top-left: a big green botanical garden with tall trees, paths, a pond and benches.
- Top-centre: a SCHOOL — a long three-storey building in light ochre with big windows, a schoolyard with a small football pitch and a flagpole with a plain turquoise flag (no symbols).
- Top-right: a HOSPITAL — a larger white building with a red-cross shape on the roof (no letters), a few ambulances in front.

MIDDLE ROW (the heart of the map)
- Centre: TIMUR'S BUILDING — a five-storey Soviet apartment block in warm cream with balconies; one balcony on the third floor, facing the mountains, has a small plant and a bicycle. In front of it a COURTYARD: an old apple tree, a wooden bench, an aryk, a small children's playground.
- Centre-right, directly behind the courtyard wall: MEIRAM'S FAMILY HOUSE — a one-storey private house with a pitched roof, a green metal gate in a wall, a garden with fruit trees and flower beds, a grey striped cat on the wall, an old silver car by the gate.
- Middle-left: a small neighbourhood MOSQUE with one slender minaret and a turquoise dome, modest, behind a low fence.
- Middle-right edge: a small GROCERY SHOP on the corner (a one-storey shop with a blank coloured awning).

BOTTOM ROW, along a wide avenue lined with rows of trees that crosses the bottom third from left to right (this is Abay Avenue):
- Bottom-left: a small open-air DISTRICT BAZAAR — rows of stalls with colourful awnings, crates of apples and melons.
- Bottom-centre: TIMUR'S OFFICE — a modern four-storey glass-and-stone office building; on its ground floor a canteen with a few outdoor tables.
- Next to the office on the corner: a small CORNER COFFEE SHOP with a big window and two little tables outside.
- Bottom-right: a RESTAURANT with a terrace and warm lights, and next to it a public service centre — a neat modern one-storey building with a turquoise wall stripe and a glass entrance (blank, no letters).
- On the avenue: a BUS STOP with a shelter and a city bus.

Draw each place only once. These are the only cafés: the coffee shop by the office and the canteen inside the office. Warm late-afternoon autumn light. Calm, readable, uncluttered. Absolutely no text anywhere.
```

### DLG-MEET: первый день в офисе (сцена «Танысу», диалог «Жұмыста»)

Файл: `dlg-meet.png`. Прикрепи `cast-1.png`.

```
Use the characters exactly as on the attached sheet. Scene in the STYLE above, aspect ratio 4:3.

A bright modern open-plan office in Almaty on a sunny September morning. Big windows with a view of golden poplars and snowy mountain peaks. Desks with laptops and plants, a few colleagues far in the background.

- TIMUR, first day at work, stands by his new empty desk with his backpack still on one shoulder, a little unsure.
- ASEL comes up to him with a friendly confident smile and holds out her hand to shake; in her other hand a mug of tea.
- On Timur's desk: a laptop, a small paper Kazakh textbook, an empty name plate (blank, no letters).

Only Timur and Asel from the sheet; Daniyar and Aigul are NOT in this picture. No text, no letters, no numbers, no logos, no screens with writing.
```

### DLG-TAXI: в такси (сцена «Таксиде»)

Файл: `dlg-taxi.png`. Прикрепи `cast-1.png`. Водитель — чужой.

```
Use TIMUR exactly as on the attached sheet; the driver is a stranger, not a character from the sheet. Scene in the STYLE above, aspect ratio 4:3.

Winter evening in Almaty, view from the back seat of a taxi. TIMUR, in his navy quilted jacket, with a small suitcase next to him, leans forward a little, trying hard to follow. The DRIVER, a cheerful Kazakh man about 45 in a flat cap, half-turns his head and talks fast with a big gesture of one hand. Through the windshield: a wide avenue with lights, snow on the poplars along the road, dark-blue sky, snowy mountains faintly lit at the edge of the city. A phone on the dashboard shows only a blank map shape with a coloured line.

No text, no letters, no numbers, no licence plates, no logos.
```

### NAURYZ: Наурыз у семьи Мейрама (2.8)

Файл: `nauryz.png`. Прикрепи оба листа (после правок).

```
Use the characters exactly as on the attached sheets. Scene in the STYLE above, aspect ratio 4:3.

The spring holiday Nauryz (22 March) in the garden of the neighbours' private house. Apricot trees in pink-white blossom, the first green grass, a little old snow only on the far mountain peaks. A long low table outdoors with a cloth: bowls of nauryz-kozhe (a white soup with grains and meat), baursaks, dried fruit, tea bowls. A big black cast-iron cauldron (kazan) on a small fire stand to one side.

- NURLAN AGA stands at the head of the table, both palms raised and open in front of his chest, giving a blessing (bata); he wears a dark velvet waistcoat with a golden ornament over his shirt and a white felt hat with a black brim (kalpak).
- GULNAR APAI, in a long dress with a light patterned headscarf, ladles kozhe from the cauldron into a bowl.
- TIMUR sits at the table holding his bowl, listening with respect, palms open like the others.
- AIGUL and DANIYAR sit next to each other, palms open too.
- MEIRAM and ASKAR, with their palms open, try not to laugh.
- ASEL is not in this picture.
- AKTOS the cat watches from the garden wall.

No text, no letters, no numbers.
```

---

## Дальше (наброски)

- **AUL**: лето, Мейрам и Тимур у ата и әже, озеро, юрта на джайляу.
  Перед ней — отдельные листы для ата, әже, Ерлана и Ақерке.
- **TOI**: той Айгүл и Данияра в конце лета, Нұрлан аға даёт бата,
  Тимур и Әсел рядом.
- **ASTANA**: Тимур у Бәйтерека с Сәуле (лист Сәуле перед этим).

## Если что-то не так

- **Лицо не похоже:** `Make [TIMUR] look exactly like on the attached
  sheet: same face, hair and clothes.`
- **Чужие люди стали героями:** `The people in this scene are strangers,
  not the characters from the sheets. Redraw them as different people.
  Keep everything else.`
- **Появился текст:** `Remove all text, letters, numbers and signs. Keep
  everything else the same.`
- **Мелко для телефона:** `Zoom in: make the main characters bigger,
  fewer background details.`
