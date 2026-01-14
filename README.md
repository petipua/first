# Praha v různých denních dobách

Webová aplikace zobrazující fotografie Prahy podle aktuální denní doby.

## Funkce

- 🕐 **Automatická detekce času** - aplikace zobrazí fotky odpovídající aktuální části dne
- 🌅 **7 denních dob** - Noc, Úsvit, Ráno, Poledne, Odpoledne, Večer, Soumrak
- 🎨 **Dynamické pozadí** - barvy pozadí se mění podle denní doby
- 🔄 **Ruční přepínání** - možnost ručně procházet různé denní doby
- ⏰ **Živé hodiny** - zobrazení aktuálního času
- 📱 **Responzivní design** - funguje na všech zařízeních

## Spuštění

1. Otevřete soubor `index.html` v prohlížeči
2. Nebo použijte lokální server:
   ```bash
   python3 -m http.server 8000
   ```
   Poté otevřete `http://localhost:8000` v prohlížeči

## Technologie

- HTML5
- CSS3 (s gradientními pozadími a animacemi)
- Vanilla JavaScript (žádné závislosti)

## Denní doby

- **Noc** (22:00 - 5:00) 🌙
- **Úsvit** (5:00 - 7:00) 🌅
- **Ráno** (7:00 - 10:00) ☀️
- **Poledne** (10:00 - 14:00) 🌞
- **Odpoledne** (14:00 - 18:00) 🌤️
- **Večer** (18:00 - 20:00) 🌆
- **Soumrak** (20:00 - 22:00) 🌇