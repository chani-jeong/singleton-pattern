# singleton-pattern

초급프로젝트 11주차 실습 과제입니다. TypeScript로 싱글톤 패턴을 구현했습니다.

## 실행 환경

- TypeScript 5.9.3
- Node.js v24.21.0

## 실행 방법

```
npm install
npm start
```

npm start를 하면 tsc로 컴파일한 뒤 dist/main.js를 실행합니다.

## 파일

- src/Singleton.ts: 싱글톤 클래스
- src/main.ts: 인스턴스 비교랑 상태 공유를 확인하는 코드

## 구현

Singleton 클래스에 static 변수 instance를 만들고 처음 값은 null로 했습니다. getInstance()에서 instance가 null이면 객체를 새로 만들고, null이 아니면 원래 있던 걸 반환합니다.

생성자는 private으로 해서 밖에서 new Singleton()을 못 쓰게 했습니다. main.ts에서 new Singleton()을 써보면 아래처럼 컴파일 에러가 납니다.

```
error TS2673: Constructor of class 'Singleton' is private and only accessible within the class declaration.
```

상태 공유 확인용으로 count, increment(), getCount()를 넣었고, 생성자가 몇 번 실행됐는지 보려고 constructorCalls도 추가했습니다.

## 실행 결과

```
=== 1. 동일 인스턴스 비교 ===
first === second       : true
생성자 호출 횟수       : 1

=== 2. 상태 공유 확인 ===
변경 전 second.getCount() : 0
first.increment() 3회 호출
변경 후 first.getCount()  : 3
변경 후 second.getCount() : 3
```

## 설명

인스턴스는 Singleton 클래스의 static 변수 instance에 저장됩니다. static 변수는 클래스에 하나만 있어서 getInstance()를 몇 번 호출해도 같은 변수를 보게 됩니다. 처음 호출할 때는 instance가 null이라 이때 한 번만 객체를 만들고, 그 다음부터는 null이 아니니까 새로 만들지 않고 저장해둔 객체를 그대로 반환합니다. ===는 값이 아니라 같은 객체인지를 비교하는데 first === second가 true로 나왔고 생성자도 1번만 실행됐기 때문에 두 변수는 같은 객체를 가리킵니다. 또 first로만 count를 3번 올렸는데 second로 읽어도 3이 나와서 둘이 같은 인스턴스를 쓰고 있다는 걸 확인했습니다.