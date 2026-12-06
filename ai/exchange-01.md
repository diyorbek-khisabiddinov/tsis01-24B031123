---
id: 1
date: 2026-12-06
tool: OpenAI Codex desktop
model: not shown
stage: planning
---
## Prompt summary

Ask for a questionnaire to capture the portfolio and coursework requirements.

## Exact prompt

menga shuni vibe code qilib ber. senga nimalar aytay, form ga ohshab hammasini sorab ol vaa ishlab ber

## Complete response

Quyidagi anketani nusxalab, javoblaringni tagiga yozib yubor. **O‘zbekcha va qisqa yozsang ham bo‘ladi.** Matnlarni tartiblab, saytning qozoqcha, ruscha va inglizcha versiyalarini tayyorlayman. Ixtiyoriy joylarni bo‘sh qoldirishing mumkin.

### 1. Saytga qo‘yiladigan ma’lumotlar

```text
Saytda ko‘rinadigan ism yoki taxallus:
O‘zing haqingda 2–3 gap:
KBTUdagi yo‘nalishing va kursing:
Oldingi maktabing haqida ommaga chiqarishga rozi bo‘lgan ma’lumot:

O‘rgangan 3–5 ta fan yoki ko‘nikma:
1–3 ta loyiha (nomi, nima qilding, qaysi texnologiyalar, havolasi bo‘lsa):
Yutuqlar, klublar, volontyorlik yoki boshqa faoliyat:
Qiziqishlaring:
Kelajakdagi o‘qish yoki kasbiy rejang:

Ommaviy aloqa havolasi (GitHub, LinkedIn yoki portfolio):
```

Loyiha uchun darsda qilgan kichik ish ham bo‘ladi. Masalan, Python dasturi, jamoaviy loyiha yoki o‘zing tayyorlagan taqdimot.

### 2. Sayt ko‘rinishi

```text
Uslub: tanlovni senga qoldiraman / sodda va och / to‘q rangli / rangli va ijodiy
Yoqtirgan ranglar (ixtiyoriy):
Bosh sahifadagi rasm: bosh harflar / illustratsiya / rasm yuklayman
O‘zbekcha ham qo‘shilsinmi: ha / yo‘q
```

Login sahifasi ixtiyoriy. Shaxsiy portfolio uchun **loginsiz** variantni asos qilib olaman.

### 3. Topshirish holati

```text
Guruh: Tue, 13 - 16 / Tue, 16 - 19 / Thu, 14 - 17
GitHub repozitoriy tayyormi: yo‘q / ha, havolasi ...
InfinityFree subdomen tayyormi: yo‘q / ha, manzili ...
O‘qituvchi bilan loyiha bo‘yicha qandaydir tekshiruv bo‘ldimi:
Agar bo‘lgan bo‘lsa, qachon va qanday fikr olding:
```

Student ID va rasmiy to‘liq isming uchun hozircha shablonda joy qoldiraman. Parol, token yoki login ma’lumotlarini yuborma.

Javoblaring asosida **sayt kodini, talablar va dizayn hujjatlarini, UML diagrammalarini, test jadvalini, hisobot va taqdimotni** shablon bo‘yicha tayyorlayman. Birinchi promptdan boshlab AI bilan ishlash jarayonini qayd etaman. O‘qituvchi tekshiruvi va boshqa odam bilan qo‘lda test kabi dalillarni ular haqiqatan o‘tkazilgach qo‘shamiz.

## Output used

The questionnaire established public content, language choices, visual direction, and remaining deployment inputs.

## Problems found

The responses did not include the school name, list of courses, student ID or hosting account.

## Changes made

Use the project-based learning section and the supplied leadership role. Record pending identity and host fields accurately.

## Verification sources

The course brief, submission guide, the next student message saved in `docs/evidence/initial-prompt.md`, and the content inventory.
