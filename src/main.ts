import { Singleton } from "./Singleton.js";

// 1. 동일한 인스턴스인지 확인
console.log("=== 1. 동일 인스턴스 비교 ===");

const first = Singleton.getInstance();  // 첫 번째 요청 → 이때 인스턴스가 생성됨
const second = Singleton.getInstance(); // 두 번째 요청 → 이미 있는 인스턴스를 반환

// ===는 객체의 '값'이 아니라 '참조(같은 객체인지)'를 비교한다.
console.log(`first === second       : ${first === second}`);
console.log(`생성자 호출 횟수       : ${Singleton.getConstructorCalls()}`);

// 2. 상태가 공유되는지 확인
console.log("\n=== 2. 상태 공유 확인 ===");

console.log(`변경 전 second.getCount() : ${second.getCount()}`);

// first 변수로만 값을 3번 변경
first.increment();
first.increment();
first.increment();
console.log("first.increment() 3회 호출");

// second 변수로 읽었을 때 변경된 값이 보이면 같은 객체를 공유하는 것
console.log(`변경 후 first.getCount()  : ${first.getCount()}`);
console.log(`변경 후 second.getCount() : ${second.getCount()}`);
