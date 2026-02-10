import { TemperatureSettingScreen } from './TemperatureSettingScreen';
import { EcoModeScreen } from './EcoModeScreen';
import { ScheduleScreen } from './ScheduleScreen';

class ThermostatDemo {
  public static main(): void {
    console.log('╔══════════════════════════════════════════════════════╗');
    console.log('║   DEMO: Systém chytrého domácího termostatu          ║');
    console.log('║   Template Method zajišťuje bezpečnostní protokol    ║');
    console.log('╚══════════════════════════════════════════════════════╝');

    const tempScreen = new TemperatureSettingScreen(19, 22);
    tempScreen.display();

    this.simulateDelay();

    const ecoScreen = new EcoModeScreen(true, 25);
    ecoScreen.display();

    this.simulateDelay();

    const scheduleScreen = new ScheduleScreen([
      { time: '06:00', temperature: 21 },
      { time: '08:00', temperature: 18 },
      { time: '17:00', temperature: 22 },
      { time: '22:00', temperature: 19 }
    ]);
    scheduleScreen.display();

    console.log('╔══════════════════════════════════════════════════════╗');
    console.log('║                    ✅ ÚSPĚCH                          ║');
    console.log('║                                                      ║');
    console.log('║  Všechny obrazovky byly zobrazeny bezpečně!          ║');
    console.log('║  Třífázový proces byl dodržen u každé obrazovky:     ║');
    console.log('║    1. Inicializace hardwaru ✓                        ║');
    console.log('║    2. Vykreslení obsahu ✓                            ║');
    console.log('║    3. Uvolnění paměti ✓                              ║');
    console.log('║                                                      ║');
    console.log('║  Programátoři definovali pouze renderContent(),      ║');
    console.log('║  zbytek zajistila Template Method automaticky!       ║');
    console.log('╚══════════════════════════════════════════════════════╝');
  }

  private static simulateDelay(): void {
    console.log('\n⏱️  Čekání před další obrazovkou...\n');
  }
}

ThermostatDemo.main();
