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
ALMATY-WALK. Потом TAXI, MEET, AUL и карта района.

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

## Дальше (наброски, допишем после первой пачки)

- **DLG-TAXI**: Тимур на заднем сиденье, водитель говорит быстро, вечерний
  проспект Абая, горы. Водитель — чужой.
- **DLG-MEET**: первый день в офисе, Әсел протягивает руку («Танысу»).
- **NAURYZ**: Наурыз у семьи Мейрама, наурыз-көже, Нұрлан аға даёт бата.
- **AUL**: лето, Мейрам и Тимур у ата и әже, озеро, юрта на джайляу.
- **TOI**: той Айгүл и Данияра в конце лета.
- **MAP**: карта квартала, 14 мест из раздела 2 `design/world/plan.md`,
  расклад по сетке 3×3, как `bairro` в португальском. Рисовать, когда
  партии правки закрепят места.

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
