import { Screen } from './Screen';

export class ScheduleScreen extends Screen {
  private schedules: Array<{ time: string; temperature: number }>;

  constructor(schedules: Array<{ time: string; temperature: number }>) {
    super('Časový plán');
    this.schedules = schedules;
  }

  protected renderContent(): void {
    console.log('📅 [FÁZE 2] Vykreslování obsahu...');
    console.log('┌────────────────────────────────┐');
    console.log('│      ČASOVÝ PLÁN               │');
    console.log('├────────────────────────────────┤');
    
    if (this.schedules.length === 0) {
      console.log('│ Žádný plán není nastaven       │');
    } else {
      this.schedules.forEach((schedule, index) => {
        const padding = '   '.repeat(Math.max(0, 6 - schedule.time.length));
        console.log(`│ ${index + 1}. ${schedule.time}${padding} → ${schedule.temperature}°C       │`);
      });
    }
    
    console.log('│                                │');
    console.log('│ [+] Přidat nový čas            │');
    console.log('└────────────────────────────────┘');
  }
}
