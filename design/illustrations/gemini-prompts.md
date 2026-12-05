# Промпты для Gemini: картинки «Жалғау»

Стиль рисования такой же, как у португальского курса: тёплая плоская
иллюстрация с лёгким зерном, «книжка середины века». Палитра, места и герои
свои, казахстанские. Приложения одной семьи, но не близнецы. Португальских
героев не брать.

Герои взяты из текстов курса: Айгүл — врач из Алматы, Данияр — её друг,
учитель в школе. Мейрам — из текста о семье: живёт в Алматы, отец врач, мама
учительница, есть старшая сестра Сәуле, младший брат и кошка, бабушка с
дедушкой живут в ауле. Возраст и внешность ниже — предложение, их можно
менять до того, как нарисован лист героев. После листа уже нельзя.

## Как работать

1. Открой **один** чат Gemini (модель с генерацией изображений). Первым
   сообщением вставь блок **STYLE** целиком. Gemini ответит «OK» и ничего не
   нарисует.
2. Вторым сообщением отправь **CAST**. Получишь лист героев. Если нравится,
   сохрани как `cast.png`.
3. Каждый следующий промпт отправляй **в тот же чат и прикрепляй
   `cast.png`**. Без вложения лица «поплывут»: Gemini держит лица по
   картинке, а не по словам.
4. Если в сцене есть посторонние люди (продавец, водитель, прохожие), в
   промпте это уже сказано: лист героев — только образец стиля, иначе Gemini
   подставит туда наших героев.
5. Если появились буквы, цифры или вывески (особенно кириллица на вывесках
   базара), ответь: `Remove all text, letters, numbers and signs. Keep
   everything else the same.`
6. Сохраняй под именем из заголовка (`dlg-bazar.png`…) и клади в
   `design/illustrations/out/`. Сжатие в `.webp` + `-640.webp` и встраивание
   сделает сессия Sonnet.

Промпты на английском: так Gemini точнее. Пояснения для тебя — на русском,
вне блоков.

**Первая пачка, 6 картинок:** STYLE → CAST → DLG-BAZAR → DLG-CAFE →
DLG-TAXI → AUL-SHAI → ALMATY-WALK. Сцены диалогов «Сөйлесу» первыми: у
них уже есть экраны, картинка сразу оживит знакомое место.

---

## STYLE: вставить первым

```
You will draw a series of illustrations for a language-learning app about everyday life in Kazakhstan (mostly Almaty, sometimes a village in the steppe). Every image in this chat must follow this style exactly. Do not draw anything now; reply "OK" and wait.

STYLE
- Warm flat illustration with subtle grain texture, soft shapes, clean outlines, gentle shading. Mid-century storybook feel, calm and friendly, not cartoonish and not photorealistic.
- Palette: warm cream background (#F6EFE4), sky turquoise (#2E8FA8), golden ochre like steppe grass in late summer, deep apple green, felt red (#B5482F), soft apricot; dark charcoal for lines. No neon colours, no pure black backgrounds.
- Setting cues of Almaty where they fit: snowy peaks of the Trans-Ili Alatau mountains behind the city, wide tree-lined streets with tall poplars and plane trees, Soviet-era apartment blocks with balconies and mosaic panels, apple trees, small irrigation ditches (aryks) along the pavement. In the village: open golden steppe, a lake, low white houses with blue or green window frames, a yurt only where a prompt asks for it.
- Kazakh home details where they fit: a low round table (dastarkhan) with a cloth, baursaks (small golden fried dough), bowls of milk tea (piyala), felt rugs with curling ram's-horn ornaments (koshkar muiiz) in red, ochre and turquoise.
- People: Kazakh adults and children with natural proportions, East-Asian and Central-Asian features, expressive but simple faces, realistic body types. Modern everyday clothes, not costumes; traditional clothing only on elders where a prompt asks for it.
- Composition: one clear scene, the main characters in the middle third, readable at small phone size (about 340 px wide). Leave calm areas, no clutter.
- The image must contain NO text of any kind: no letters (Latin or Cyrillic), no words, no numbers, no signs, no shop names, no price tags, no menus, no licence plates, no clock digits, no logos. Signs and boards may exist only as blank coloured shapes.
- Opaque background, never transparent.
- Default aspect ratio 4:3, landscape, unless a prompt says otherwise.
```

---

## CAST: лист героев

Файл: `cast.png`. Пропорции 3:2.

```
Character reference sheet, aspect ratio 3:2, in the STYLE above. All characters stand in one row, full body, facing the viewer at three-quarter angle, on the plain cream background with a soft floor shadow. Even spacing, no overlap, no scenery, no text, no names, no labels. From left to right:

1. AIGUL — 28, Kazakh woman from Almaty, a doctor at a city hospital. Medium height, slim. Long straight black hair in a neat low bun, dark almond-shaped eyes, warm light-brown skin. Wears a camel-coloured trench coat open over a turquoise blouse, dark trousers, low brown boots; a small leather shoulder bag. Calm, attentive, kind smile.

2. DANIYAR — 29, Kazakh man, a school teacher, Aigul's friend. Tall, broad-shouldered. Short black hair, neat short beard, dark eyes, warm brown skin, thin dark-rimmed rectangular glasses. Wears an apple-green knitted sweater over a white collared shirt, grey trousers, brown shoes; a worn leather briefcase. Friendly, a little ironic smile.

3. MEIRAM — 20, Kazakh university student from Almaty. Average height, lean. Black hair cut short on the sides and a bit longer on top, dark eyes, light-brown skin, clean-shaven. Wears an ochre-yellow hoodie, a dark-blue denim jacket over it, black jeans, white sneakers, a backpack on one shoulder. Open, energetic grin.

4. AJE (grandmother) — about 70, Meiram's grandmother who lives in a village. Short and round. Grey hair under a white headscarf tied at the back of the neck, deep smile lines, dark eyes. A long dark-red velvet dress with a quilted sleeveless vest (kamzol) in deep green with small gold ornament. Warm, welcoming smile.

5. ATA (grandfather) — about 74, Meiram's grandfather. Tall, thin, straight back. Short white beard, white moustache, dark eyes, weathered brown skin. A black felt-and-velvet skullcap (takiya) with simple ornament, a dark-grey jacket over a white shirt, dark trousers. Quiet, dignified expression, hands behind his back.

6. MEIRAM'S CAT — a fluffy grey tabby cat with amber eyes, sitting at Meiram's feet.

These are the recurring characters of the whole series. In every later image keep their faces, hair, glasses, clothes and colours exactly as on this sheet.
```

---

## Первая пачка

### DLG-BAZAR: на рынке

Сцена «Базарда». Вид от первого лица: «ты» — зритель, видны только руки.
Героев листа нет.

```
Scene in the STYLE above, aspect ratio 4:3. The attached character sheet is only a style reference: do NOT put any of those characters in this image.

First-person view inside the Green Bazaar in Almaty in the morning: a big covered market hall with a high arched roof and light falling from above. We stand at a fruit and dried-fruit stall; only the viewer's hands are visible, holding an empty cloth shopping bag. Behind the stall a friendly Kazakh woman seller, about 50, in a patterned headscarf and an apron, holds out a slice of melon for us to taste. Piles of red apples, apricots, raisins, walnuts, a few yellow melons. Blank coloured price cards without any writing. Other shoppers far in the background. No text, no letters, no numbers anywhere.
```

### DLG-CAFE: в кафе

Сцена «Кафеде»: тебе отвечают по-русски. Героев листа нет.

```
Scene in the STYLE above, aspect ratio 4:3. The attached character sheet is only a style reference: do NOT put any of those characters in this image.

First-person view at the counter of a small modern coffee shop in Almaty: warm wood, plants, a big window with a view of a tree-lined street and snowy mountain peaks far away. Only the viewer's hands rest on the counter. Behind the counter a young Kazakh barista, about 22, with an apron and a friendly but slightly hurried smile, leans forward as if answering. An espresso machine, a glass display with baursaks and pastries. The menu board is a blank dark rectangle. No takeaway cups with logos, no payment terminal, no text, no letters, no numbers.
```

### DLG-TAXI: в такси

Сцена «Таксиде»: водитель говорит слишком быстро. Героев листа нет.

```
Scene in the STYLE above, aspect ratio 4:3. The attached character sheet is only a style reference: do NOT put any of those characters in this image.

View from the back seat of a taxi in Almaty in the evening. The driver, a cheerful Kazakh man about 45 with a short moustache and a flat cap, turns his head halfway towards us while talking fast, one hand gesturing. A phone with a blank glowing map screen sits in a holder on the dashboard. Through the windscreen: a wide avenue with city lights, tall poplars and dark mountain silhouettes with snowy tops. Only the viewer's knee and hand with a backpack strap are visible. No licence plates, no text on the screen, no signs, no letters, no numbers.
```

### AUL-SHAI: чай у бабушки в ауле

Из текста курса: «Кешке бәріміз бірге отырамыз. Әжем сүтті шай құяды. Атам
шайды қантсыз ішеді». Прикрепи `cast.png`.

```
Use the characters exactly as on the attached character sheet. Scene in the STYLE above, aspect ratio 4:3.

Evening in the grandparents' house in a village. A cosy room with a felt rug in red, ochre and turquoise ram's-horn ornament on the wall. Everyone sits on floor cushions around a low round table (dastarkhan) with a cloth: baursaks in a bowl, a plate of dried apricots and raisins, a bowl of white kurt balls, a teapot and small wide tea bowls (piyala).

- AJE, in her white headscarf and green kamzol, pours milk into a tea bowl, smiling.
- ATA, in his skullcap, holds his tea bowl with both hands and drinks his tea without sugar; a sugar bowl stands untouched near him.
- MEIRAM, in his ochre hoodie, reaches for a baursak, laughing.
- MEIRAM'S CAT sleeps on a cushion near the wall.
- Through the window: a golden evening steppe and a lake reflecting the sunset.

No text, no letters, no numbers anywhere.
```

### ALMATY-WALK: Айгүл и Данияр в Алматы

Обложка для главной или первой сводной главы. Из текстов: «Біз екеуміз де
Алматыда тұрамыз». Прикрепи `cast.png`.

```
Use the characters exactly as on the attached character sheet. Scene in the STYLE above, aspect ratio 4:3.

A sunny autumn afternoon on a wide pedestrian street in Almaty lined with tall golden poplars and plane trees; a small aryk (irrigation ditch) runs along the pavement. Behind the city, the snowy peaks of the Trans-Ili Alatau mountains. AIGUL (camel trench coat, hair in a low bun) and DANIYAR (apple-green sweater, glasses, briefcase) walk side by side towards the viewer, talking and laughing; Aigul holds a paper bag with red apples. In the background: a Soviet-era apartment block with a colourful mosaic panel (abstract shapes only), a few passers-by, a street vendor with a cart of corn. No signs, no shop names, no text, no letters, no numbers.
```

---

## Дальше, когда первая пачка понравится

Это наброски, не готовые промпты. Их допишем, когда будет понятно, какие
экраны оживлять следующими.

- **DLG-MEET** (сцена «Танысу»): знакомство на дне рождения или в
  университете, протянутая рука, вид от первого лица.
- **HOSPITAL**: Айгүл на работе в больнице («Айгүл аурухана...»).
- **SCHOOL**: Данияр у доски в классе. Доска пустая, без букв.
- **TOI**: той, большой праздник с бешбармаком. Пригодится для сводной
  главы.
- **AUL-LAKE**: сосед Ерлан, рыбак, утром на озере, «озеро чистое как
  зеркало». Это новый персонаж. Если пойдёт в серию, добавить на лист
  отдельным промптом, как Риту в португальском.
- **BAIRRO-аналог**: карта своего района Алматы с местами из текстов (дом,
  школа Данияра, больница Айгүл, базар, кафе, автобусная остановка). Делать
  последней, когда мест наберётся достаточно.

## Если что-то не так

- **Лицо не похоже на лист:** `Make [AIGUL] look exactly like on the
  attached character sheet: same face, hair, glasses and clothes.`
- **В сцене с посторонними появились наши герои:** `The people in this
  scene are strangers, not the characters from the sheet. Redraw them as
  different people. Keep everything else.`
- **Появился текст:** `Remove all text, letters, numbers and signs. Keep
  everything else the same.`
- **Слишком мелко для телефона:** `Zoom in: make the main characters bigger,
  fewer background details.`
- **Не тот стиль:** вставь блок STYLE ещё раз и попроси перерисовать.
