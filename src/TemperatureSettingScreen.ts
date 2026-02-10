import { Screen } from './Screen';

export class TemperatureSettingScreen extends Screen {
  private targetTemperature: number;
  private currentTemperature: number;

  constructor(currentTemp: number, targetTemp: number) {
    super('Nastavení teploty');
    this.currentTemperature = currentTemp;
    this.targetTemperature = targetTemp;
  }

  protected renderContent(): void {
    console.log('🌡️  [FÁZE 2] Vykreslování obsahu...');
    console.log('┌────────────────────────────────┐');
    console.log('│    NASTAVENÍ TEPLOTY           │');
    console.log('├────────────────────────────────┤');
    console.log(`│ Aktuální teplota: ${this.currentTemperature}°C       │`);
    console.log(`│ Cílová teplota:   ${this.targetTemperature}°C       │`);
    console.log('│                                │');
    
    const difference = this.targetTemperature - this.currentTemperature;
    if (difference > 0) {
      console.log(`│ → Topení zapnuto (+${difference}°C)     │`);
    } else if (difference < 0) {
      console.log(`│ → Chlazení zapnuto (${difference}°C)    │`);
    } else {
      console.log('│ → Udržování teploty           │');
    }
    
    console.log('└────────────────────────────────┘');
  }
}
