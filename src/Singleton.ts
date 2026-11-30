/**
 * Singleton 클래스 (Lazy Initialization 방식)
 * - 프로그램 전체에서 인스턴스가 딱 하나만 존재하도록 보장한다.
 * - 인스턴스는 getInstance()로만 얻을 수 있다.
 */
export class Singleton {
  // 유일한 인스턴스를 보관하는 static 필드 (처음에는 아직 만들어지지 않아 null)
  private static instance: Singleton | null = null;

  // 생성자가 실제로 몇 번 실행됐는지 세는 검증용 값
  private static constructorCalls = 0;

  // 공유되는 상태: 간단한 카운터
  private count = 0;

  // 생성자를 private으로 막아서 클래스 밖에서 `new Singleton()`을 할 수 없게 한다.
  private constructor() {
    Singleton.constructorCalls++;
  }

  // 인스턴스를 얻는 유일한 통로
  public static getInstance(): Singleton {
    // 처음 요청될 때만 new로 생성하고, 이후에는 보관해 둔 인스턴스를 그대로 돌려준다.
    if (Singleton.instance === null) {
      Singleton.instance = new Singleton();
    }
    return Singleton.instance;
  }

  public increment(): void {
    this.count++;
  }

  public getCount(): number {
    return this.count;
  }

  public static getConstructorCalls(): number {
    return Singleton.constructorCalls;
  }
}
