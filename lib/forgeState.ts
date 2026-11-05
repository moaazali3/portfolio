/**
 * Shared state manager for The Forge minigame, scroll companion,
 * and the workshop desk wall-mounted Maker's Mark.
 */

type Listener = () => void;

class ForgeStateManager {
  private strikes: number = 0;
  private isCompleted: boolean = false;
  private _isGearSlotted: boolean = false;
  private listeners: Set<Listener> = new Set();

  getStrikes(): number {
    return this.strikes;
  }

  isForgeComplete(): boolean {
    return this.isCompleted;
  }

  isSlotted(): boolean {
    return this._isGearSlotted;
  }

  isGearSlotted(): boolean {
    return this._isGearSlotted;
  }

  setGearSlotted(val: boolean): void {
    if (this._isGearSlotted !== val) {
      this._isGearSlotted = val;
      this.notify();
    }
  }

  slotGear(): void {
    this.setGearSlotted(true);
  }

  setStrikes(count: number): void {
    this.strikes = Math.min(8, Math.max(0, count));
    if (this.strikes >= 8) {
      this.isCompleted = true;
    }
    this.notify();
  }

  incrementStrike(): number {
    if (this.strikes < 8) {
      this.strikes += 1;
      if (this.strikes >= 8) {
        this.isCompleted = true;
      }
      this.notify();
    }
    return this.strikes;
  }

  completeForge(): void {
    this.strikes = 8;
    this.isCompleted = true;
    this.notify();
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    this.listeners.forEach((listener) => {
      try {
        listener();
      } catch (err) {
        console.error("Error in forge state listener:", err);
      }
    });
  }
}

export const forgeState = new ForgeStateManager();
