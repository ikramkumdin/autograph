# Default Question Set (seed)

Starter prompts every new book gets (owner can edit/remove/reorder, or add custom
ones). Stored as bilingual `jsonb { en, am }` per §3 of plan.md.

**Amharic tone:** Use the **informal** "you" (the form between close friends), NOT
the polite እርስዎ form — you don't address someone you love formally. Because the
verb form is gendered and we don't know the signer's gender, questions addressed
*to* the signer show **both forms with a slash** (masculine/feminine), e.g.
ትወዳለህ/ትወጃለሽ. Where a question needs no "you"-verb, we use a neutral noun phrase.

> ⚠️ **Please proofread the Amharic** — I'm not a native speaker. Fix any
> conjugation/spelling and I'll update the seed to match exactly.

| # | type | English | አማርኛ | required |
|---|---|---|---|---|
| 1 | text | Your name | ስም | ✅ |
| 2 | text | Nickname | ቅጽል ስም | — |
| 3 | text | Age | ዕድሜ | — |
| 4 | text | Where did we meet? | የት ተዋወቅን? | — |
| 5 | long_text | What do you like about me? | ስለ እኔ ምን ትወዳለህ/ትወጃለሽ? | — |
| 6 | long_text | A favorite memory of us | ስለ እኛ የማይረሳ ትዝታ | — |
| 7 | text | Describe me in three words | በሦስት ቃላት ግለጸኝ/ግለጪኝ | — |
| 8 | long_text | The best advice you ever got | እስካሁን ያገኘኸው/ያገኘሽው ምርጥ ምክር ምንድን ነው? | — |
| 9 | long_text | The worst advice you ever got | እስካሁን ያገኘኸው/ያገኘሽው መጥፎ ምክር ምንድን ነው? | — |
| 10 | long_text | If you could change 3 things about me, what would they be? | ስለ እኔ ሦስት ነገር መቀየር ብትችል/ብትችዪ ምን ምን ይሆናሉ? | — |
| 11 | long_text | If we meet 10 years from now, what's your first question? | ከ10 ዓመት በኋላ ብንገናኝ የመጀመሪያ ጥያቄህ/ጥያቄሽ ምን ይሆናል? | — |
| 12 | text | A quote or motto for me | ለእኔ የሚሆን ጥቅስ ወይም መሪ ቃል | — |
| 13 | text | Your signature / a little doodle | ፊርማህ/ፊርማሽ ወይም ትንሽ ሥዕል | — |

**Changes from v1:** switched to informal masc/fem slash tone; added best/worst
advice, "change 3 things", and "first question in 10 years". Dropped the old
"advice for my future" and "where do you see me in 10 years" because the new
questions cover that ground — re-add if you want them back.

## As JSON seed (for the migration)

```json
[
  { "type": "text",      "required": true,  "prompt": { "en": "Your name",                                                 "am": "ስም" } },
  { "type": "text",      "required": false, "prompt": { "en": "Nickname",                                                  "am": "ቅጽል ስም" } },
  { "type": "text",      "required": false, "prompt": { "en": "Age",                                                       "am": "ዕድሜ" } },
  { "type": "text",      "required": false, "prompt": { "en": "Where did we meet?",                                        "am": "የት ተዋወቅን?" } },
  { "type": "long_text", "required": false, "prompt": { "en": "What do you like about me?",                                "am": "ስለ እኔ ምን ትወዳለህ/ትወጃለሽ?" } },
  { "type": "long_text", "required": false, "prompt": { "en": "A favorite memory of us",                                   "am": "ስለ እኛ የማይረሳ ትዝታ" } },
  { "type": "text",      "required": false, "prompt": { "en": "Describe me in three words",                                "am": "በሦስት ቃላት ግለጸኝ/ግለጪኝ" } },
  { "type": "long_text", "required": false, "prompt": { "en": "The best advice you ever got",                              "am": "እስካሁን ያገኘኸው/ያገኘሽው ምርጥ ምክር ምንድን ነው?" } },
  { "type": "long_text", "required": false, "prompt": { "en": "The worst advice you ever got",                             "am": "እስካሁን ያገኘኸው/ያገኘሽው መጥፎ ምክር ምንድን ነው?" } },
  { "type": "long_text", "required": false, "prompt": { "en": "If you could change 3 things about me, what would they be?", "am": "ስለ እኔ ሦስት ነገር መቀየር ብትችል/ብትችዪ ምን ምን ይሆናሉ?" } },
  { "type": "long_text", "required": false, "prompt": { "en": "If we meet 10 years from now, what's your first question?",  "am": "ከ10 ዓመት በኋላ ብንገናኝ የመጀመሪያ ጥያቄህ/ጥያቄሽ ምን ይሆናል?" } },
  { "type": "text",      "required": false, "prompt": { "en": "A quote or motto for me",                                   "am": "ለእኔ የሚሆን ጥቅስ ወይም መሪ ቃል" } },
  { "type": "text",      "required": false, "prompt": { "en": "Your signature / a little doodle",                          "am": "ፊርማህ/ፊርማሽ ወይም ትንሽ ሥዕል" } }
]
```

---

# Owner Intro Prompts (the book's first page)

The creator's **About-me** page (page 1). These are *self*-intro prompts (first
person), so the Amharic is **gender-neutral** — no masculine/feminine split. Plus
a profile photo (handled as media on the intro entry).

| # | type | English | አማርኛ | required |
|---|---|---|---|---|
| 1 | text | My name | ስሜ | ✅ |
| 2 | text | Age | ዕድሜ | — |
| 3 | long_text | A little about me | ስለ እኔ በጥቂቱ | — |
| 4 | long_text | My favorite things (music, food, places…) | የምወዳቸው ነገሮች (ሙዚቃ፣ ምግብ፣ ስፍራ…) | — |
| 5 | text | My motto | መሪ ቃሌ | — |

```json
[
  { "type": "text",      "required": true,  "prompt": { "en": "My name",                                  "am": "ስሜ" } },
  { "type": "text",      "required": false, "prompt": { "en": "Age",                                      "am": "ዕድሜ" } },
  { "type": "long_text", "required": false, "prompt": { "en": "A little about me",                         "am": "ስለ እኔ በጥቂቱ" } },
  { "type": "long_text", "required": false, "prompt": { "en": "My favorite things (music, food, places…)", "am": "የምወዳቸው ነገሮች (ሙዚቃ፣ ምግብ፣ ስፍራ…)" } },
  { "type": "text",      "required": false, "prompt": { "en": "My motto",                                  "am": "መሪ ቃሌ" } }
]
```
