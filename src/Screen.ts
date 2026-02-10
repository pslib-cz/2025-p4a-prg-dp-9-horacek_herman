export abstract class Screen {
  protected screenName: string;

  constructor(screenName: string) {
    this.screenName = screenName;
  }

  public display(): void {
    console.log(`\n========================================`);
    console.log(`Spouštím obrazovku: ${this.screenName}`);
    console.log(`========================================`);

    this.initializeHardware();

    try {
      this.renderContent();
    } catch (error) {
      console.error(`❌ Chyba při vykreslování: ${error}`);
    } finally {
      this.releaseMemory();
    }

    console.log(`========================================\n`);
  }

  private initializeHardware(): void {
    console.log('🔧 [FÁZE 1] Inicializace hardwaru...');
    console.log('  → Připojování k teplotním senzorům...');
    console.log('  → Inicializace LCD displeje...');
    console.log('  → Připojení k ovládacím prvkům...');
    console.log('✅ Hardware inicializován\n');
  }

  protected abstract renderContent(): void;

  private releaseMemory(): void {
    console.log('\n🧹 [FÁZE 3] Uvolňování paměti...');
    console.log('  → Odpojování teplotních senzorů...');
    console.log('  → Uvolnění LCD displeje...');
    console.log('  → Odpojení ovládacích prvků...');
    console.log('✅ Paměť uvolněna');
  }

  protected validateInput(): boolean {
    return true;
  }
}
