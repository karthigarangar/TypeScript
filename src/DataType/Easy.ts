/*
let age: number = 25;
console.log(age);


let userName: string = "Giri";
console.log(userName);


let isActive: boolean = true;
console.log(isActive);


var x = 10;
x = 20;
console.log(x);


let y = 5;
y = 15;
console.log(y);


const pi = 3.14;
console.log(pi);


let data: any = "Giri";
console.log(data);
data = 200;
console.log(data);


let value: number | string = 10;
console.log(value);
value = "Giri";
console.log(value);


let marks: number[] = [80, 90, 100];
console.log(marks);


let users: string[] = ["Giri", "Sam"];
console.log(users);


let ids: Array<number> = [1, 2, 3];
console.log(ids);


let user: [string, number] = ["Giri", 24];
console.log(user);


let empty: null = null;
console.log(empty);


let notSet: undefined = undefined;
console.log(notSet);


let person: { name: string; age: number } = {
  name: "Giri",
  age: 24
};
console.log(person);


let emp: { id: number; email?: string } = { id: 101 };
console.log(emp);


enum Status {
  Active,
  Inactive,
  Pending
}
let giriStatus: Status = Status.Active;
console.log(giriStatus);


function add(a: number, b: number): number {
  return a + b;
}
console.log(add(10, 20));


function greet(): void {
  console.log("Hello Giri!");
}
greet();


let message = `Welcome, ${userName}!`;
console.log(message);


const giriIds: readonly number[] = [1, 2, 3];
console.log(giriIds);


type GiriType = { id: number; username: string };
let giriUser: GiriType = { id: 1, username: "giri" };
console.log(giriUser);


let giriProfile = {
  name: "Giri",
  address: { city: "Chennai", pincode: 600028 }
};
console.log(giriProfile);


let giriCombo: (number | string)[] = ["Giri", 200];
console.log(giriCombo);


let giriTuple: [string, number?] = ["Giri"];
console.log(giriTuple);
*/


enum Roles { Admin = "ADMIN", User = "USER", Tester = "TESTER" }
let giriRoleHL: Roles = Roles.Tester;
console.log("Q4:", giriRoleHL);