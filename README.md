# Systém chytrého domácího termostatu - Template Method Pattern

## 📋 Popis problému

Vyvíjíme systém pro chytré domácí termostaty, kde každá obrazovka (např. "Nastavení teploty" nebo "Úsporný režim") musí dodržovat přísný **bezpečnostní protokol**, aby nedošlo k poškození hardwaru.

### Bezpečnostní protokol vyžaduje tři kroky v přesném pořadí:

1. **Inicializace hardwaru** - připojení k senzorům
2. **Vykreslení obsahu** - to, co vidí uživatel
3. **Uvolnění paměti** - odpojení senzorů

### Problém:
Programátoři, kteří píší konkrétní obrazovky, často **zapomínají na krok 1 nebo 3**, což způsobuje pády systému.

---

## 💡 Řešení: Template Method Pattern

### Co je Template Method?

**Template Method** je behaviorální návrhový vzor, který:
- Definuje **kostru algoritmu** v nadřazené třídě
- Některé kroky algoritmu nechává na **podtřídách** k implementaci
- Zajišťuje, že **pevná struktura zůstane zachována**

### Proč jsem zvolil tento přístup?

#### ✅ Výhody Template Method pro tento problém:

1. **Garantuje bezpečnostní protokol**
   - Třífázový proces je definován v abstraktní třídě `Screen`
   - Metoda `display()` je `final` - nelze ji přepsat
   - Programátoři **nemohou** vynechat inicializaci nebo uvolnění paměti

2. **Odděluje zodpovědnosti**
   - Hardware logika (inicializace, uvolnění) → abstraktní třída
   - Zobrazovací logika (renderContent) → konkrétní obrazovky
   - Programátoři se soustředí **pouze na vzhled** obrazovky

3. **Prevence chyb**
   - Bezpečnostní protokol běží **automaticky**
   - Není možné ho "zapomenout" implementovat
   - Try-finally blok zajistí uvolnění paměti i při chybě

4. **Jednoduchost pro programátory**
   - Vytvoření nové obrazovky = implementace jedné metody (`renderContent()`)
   - Žádné starosti o hardware, senzory, memory management

---

## 🏗️ Struktura řešení

```
src/
├── Screen.ts                      # Abstraktní třída s Template Method
├── TemperatureSettingScreen.ts    # Konkrétní obrazovka - nastavení teploty
├── EcoModeScreen.ts               # Konkrétní obrazovka - úsporný režim
├── ScheduleScreen.ts              # Konkrétní obrazovka - časový plán
└── main.ts                        # Demo aplikace
```

### Klíčové komponenty:

#### 1. `Screen` (abstraktní třída)
```typescript
export abstract class Screen {
  // Template Method - NELZE přepsat!
  public final display(): void {
    this.initializeHardware();  // Krok 1 - automaticky
    this.renderContent();       // Krok 2 - definuje potomek
    this.releaseMemory();       // Krok 3 - automaticky
  }
  
  protected abstract renderContent(): void; // Musí implementovat potomci
}
```

#### 2. Konkrétní obrazovky
Každá obrazovka implementuje **pouze** `renderContent()`:

```typescript
export class TemperatureSettingScreen extends Screen {
  protected renderContent(): void {
    // Pouze zobrazovací logika
    console.log(`Aktuální teplota: ${this.currentTemperature}°C`);
    console.log(`Cílová teplota: ${this.targetTemperature}°C`);
  }
}
```

---

## 🔧 Instalace a spuštění

### Požadavky:
- Node.js (v14 nebo vyšší)
- npm nebo yarn

### Instalace:
```bash
npm install
```

### Spuštění demo aplikace:
```bash
npm start
```

### Kompilace TypeScriptu:
```bash
npm run build
```

---

## 🎯 Kde bych tento vzor implementoval?

Template Method je ideální pro situace, kde potřebujeme:

### 1. **UI Frameworky (jako tento projekt)**
- Lifecycle komponenty: mount → render → unmount
- Garantuje správné pořadí operací
- **Příklady**: React lifecycle, Android Activity lifecycle

### 2. **Databázové transakce**
```
begin() → executeQuery() → commit()/rollback()
```
- Zajistí uzavření transakce i při chybě
- Programátor definuje jen query

### 3. **Testovací frameworky**
```
setUp() → runTest() → tearDown()
```
- JUnit, pytest - automatické čištění testů
- Programátor píše jen test logiku

### 4. **Zpracování dokumentů**
```
openFile() → processContent() → closeFile()
```
- Garantuje uzavření souboru
- Prevence memory leaks

### 5. **Síťové requesty**
```
openConnection() → sendRequest() → closeConnection()
```
- Zajistí uzavření spojení
- Timeout handling automaticky

### 6. **Herní smyčka (Game Loop)**
```
initialize() → update() → render() → cleanup()
```
- Každý frame má pevnou strukturu
- Vývojář definuje jen update/render logiku

---

## 📊 UML Diagram

```
┌──────────────────────┐
│     <<abstract>>     │
│       Screen         │
├──────────────────────┤
│ + display(): void    │ ← Template Method (final)
│ - initializeHW()     │
│ - releaseMemory()    │
│ # renderContent()    │ ← Abstract (musí implementovat)
└──────────────────────┘
           ▲
           │
    ┌──────┴───────┬────────────────┐
    │              │                │
┌───┴───────────┐ ┌┴──────────────┐ ┌┴────────────┐
│ Temperature   │ │   EcoMode     │ │  Schedule   │
│ SettingScreen │ │   Screen      │ │   Screen    │
├───────────────┤ ├───────────────┤ ├─────────────┤
│+ renderContent│ │+ renderContent│ │+ renderContent│
└───────────────┘ └───────────────┘ └─────────────┘
```

---

## 🎓 Co jsem se naučil?

1. **Template Method je mocný nástroj pro vynucení protokolů**
   - Ideální pro situace, kde musí být pořadí kroků dodrženo
   - Prevence nejčastějších chyb vývojářů

2. **Oddělení zodpovědností**
   - Infrastruktura vs. business logika
   - Framework kód vs. aplikační kód

3. **Trade-off: Flexibilita vs. Bezpečnost**
   - Ztratíme flexibilitu (nemůžeme měnit pořadí)
   - Získáme bezpečnost (nemůžeme udělat chybu)

4. **Hook metody** (volitelné rozšíření)
   - `validateInput()` - potomci mohou přidat validaci
   - Rozšiřitelnost bez porušení hlavního algoritmu

---

## 🔍 Alternativní návrhové vzory (proč jsem je nezvolil)

### Strategy Pattern
- ❌ Umožňuje měnit celý algoritmus za běhu
- ❌ Nedává nám **pevnou strukturu** - programátor by mohl vynechat kroky

### Decorator Pattern  
- ❌ Přidává funkcionalitu, ale nemění strukturu
- ❌ Neřeší problém vynucení pořadí kroků

### Observer Pattern
- ❌ Řeší notifikace při změnách stavu
- ❌ Neřeší lifecycle management

---

## 📝 Závěr

Template Method Pattern je **ideální volba** pro tento problém, protože:

✅ **Vynutí** bezpečnostní protokol  
✅ **Zjednoduší** práci programátorům (jen renderContent)  
✅ **Eliminuje** nejčastější chyby (zapomenuté init/cleanup)  
✅ **Zvýší** spolehlivost systému  

Tento vzor se používá v mnoha známých frameworcích (React, Android, JUnit) právě proto, že **balance mezi bezpečností a jednoduchostí použití** je optimální.

---

## 📚 Reference

- **Kniha**: "Design Patterns: Elements of Reusable Object-Oriented Software" (Gang of Four)
- **Pattern**: Template Method (Behavioral Pattern)
- **TypeScript**: Využití abstract classes a metod

---

## 👨‍💻 Autor

Pavel Horáček  
Školní projekt - Návrhové vzory  
Únor 2026
