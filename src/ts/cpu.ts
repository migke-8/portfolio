export class CPU {
  private programCounter: number
  mode: CPUMode
  address: PinGroup
  dataPins: PinGroup 
  constructor(readonly clock: Clock) {
    clock.onPulse("main", (dt: number) => {
      this.execute()
      this.programCounter++;
    })
  }
  private execute() {

  }
}
export class PinGroup {
  private readonly connectedGroups: PinGroup[]
  constructor(readonly pinsNumber: number) {
    this.connectedGroups = new Array(pinsNumber)
  }
  connect(group: PinGroup, offset: number = 0) {
  }
}
export enum CPUMode {
  READ,
  WRITE
}
export class Clock {
  private static second = 1000


  private laterIterationId: number;
  private then = Date.now()
  private listeners: Map<string, (_: number) => void>
  private isRunning = false

  constructor(private readonly heartz: number) { }

  onPulse(listenerId: string, listener: (_: number) => void) {
    this.listeners.set(listenerId, listener)
  }
  start() {
    const laterIterate = () => {
      const now = Date.now()
      const id = window.setTimeout(loop, Clock.second / this.heartz, Date.now() - this.then)

      this.then = now
      return id
    }
    const loop = (dt: number) => {
      this.iterate(dt)
      if (this.isRunning) this.laterIterationId = laterIterate()
    }

    laterIterate()
  }
  stop() {
    this.isRunning = false
    window.clearTimeout(this.laterIterationId)
  }

  private iterate(dt: number) {
    for (const work of this.listeners.values())
      work(dt)
  }
}
