import { Screen } from './Screen';

export class EcoModeScreen extends Screen {
  private energySavings: number;
  private isActive: boolean;

  constructor(isActive: boolean, savingsPercent: number) {
    super('Úsporný režim');
    this.isActive = isActive;
    this.energySavings = savingsPercent;
  }

  protected renderContent(): void {
    console.log('🌿 [FÁZE 2] Vykreslování obsahu...');
    console.log('┌────────────────────────────────┐');
    console.log('│      ÚSPORNÝ REŽIM             │');
    console.log('├────────────────────────────────┤');
    console.log(`│ Stav: ${this.isActive ? '✓ AKTIVNÍ' : '✗ NEAKTIVNÍ'}           │`);
    console.log(`│ Úspora energie: ${this.energySavings}%        │`);
    console.log('│                                │');
    
    if (this.isActive) {
      console.log('│ Funkce:                        │');
      console.log('│  • Snížená teplota v noci      │');
      console.log('│  • Detekce přítomnosti         │');
      console.log('│  • Optimalizace topení         │');
    } else {
      console.log('│ Eco režim je vypnutý           │');
      console.log('│ Stiskněte \'E\' pro aktivaci    │');
    }
    
    console.log('└────────────────────────────────┘');
  }
}
