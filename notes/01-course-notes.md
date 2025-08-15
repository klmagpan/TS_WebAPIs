# Consuming Web APIs with TypeScript 5

## Web API and Typescript 5 Fundamentals

### What are Web APIs
- Web application programming interfaces that facilitate communication and data exchange between different software applications over the internet
- Importance of Web applications
	- Efficient Data Exchange
	- Interoperability (standardized communication)
	- Web API Consumption in TypeScript 5
	- New HTTP client API
	- Improved Type Inference for Web APIs
	- Security Features
	- Asynchronous Iterators

### Improvements in TypeScript 5
- Decorators, const Type Parameters, Export Type, Smaller Size

### Data Types and Type Annotations
- enum Example
	```typescript
	enum Day {
		Sunday, // 0
		Monday, // 1
		Tuesday, // 2
		Wednesday, // 3
		Thursday, // 4
		Friday, // 5
		Saturday, // 6
	}

	let dayName: string = Day[2]
	console.log(dayName) // Returns Tuesday
	```
- void
	```typescript
	function greet(): void {
		console.log("Hello, TypeScript!");
	}

	const result: void = greet();
	console.log(result); // returns undefined
	```
- Null and Undefined
	```typescript
	let data: string | null = null;
	console.log(data); // null

	let value: number;
	console.log(value); // undefined
	```
- Never return type
	```typescript
	function throwError(message: string): never {
		throw new Error(message); 
	}

	function infiniteLoop(): never {
		while(true) {}
	}

	function checkNever(x: string | number): never {
		throw new Error('Unexpected value:' + x)
	}
	```
- Unknown
	```typescript
	let userInput: unknown;
	userInput = 5; // Assign a number
	console.log(userInput);
	userInput = 'Hello'; // Assign a string
	console.log(userInput);
	userInput = true; // Assign a boolean
	console.log(userInput);
	```

### Type Annotations
```typescript
// Equivalent functions: Brackets.ts
let value: any = '42';
let numericValue: number = <number>value;

console.log(numericValue);
```
```typescript
// Equivalent functions: AsKeyword.ts
let value: any = '42';
let numericValue: number = value as number;

console.log(numericValue);
```

### TypeScript Function
- General Syntax
	```typescript
	function functionName(parameters:type) { }
	```

### Arrow Functions
- Arrow Functions Syntax
	```typescript
	(parameter1, parameter2, ..., parameterN) => {
		expression;
	}
	```
- Arrow Function with Parameters
	```typescript
	let addNumbers = (num1: number, num2: number): number => {
		return num1 + num2;
	}
	```
- Arrow Function without Parameters
	```typescript
	const greet = () => {
		return "Hello, World!";	
	};
	```
- Use Cases in Web API Consumption
	- Callback Functions (Handling asynchronous HTTP requests)
	- Defining Event Handling and web applications
	- Promise Chaining

### Interfaces
- Defining an Interface
	```typescript
	interface Person {
		firstName: string;
		lastName: string;
	}

	function greet(person: Person): string {
		return 'Hello, ${person.firstName} ${person.lastName}!`;
	}

	const john: Person = {
		firstName: "John",
		lastName: "Doe"
	};

	console.log(greet(john));
	```
- Implenting an Interface
	```typescript
	interface Shape {
		calculateArea(): number;
	}

	class Circle implements Shape { // Uses implements keyword for interface
		constructor(private radius: number) {}

		calculateArea(): number {
			return Math.PI * Math.pow(this.radius, 2);
		}
	}

	const circle = new Circle(5);
	console.log(circle.calculateArea());
	```
### Modules and Namespaces
- Referencing Modules in TypeScript
	```typescript
	// greet.ts
	export var greeting : string = "Hello World!";

	// greetings.ts
	import {greeting} from './greet';
	```
- Namespaces
	```typescript
	namespace StringUtility {
		function toCapital(str: string) {
			return str.toUpperCase();
		}

		function SubString(str: string, from: number, length: number = 0): string {
			return str.substr(from, length);
		}
	}
	```
- Namespaces vs. Modules
	![Namespace vs. Modules](images/namespaceVsModules.png)
- Modules: Enabling localized scopes within files
	- Everything within a module stays encapsulated

### Fetch API
- An interface built into web browsers to send/fetch HTTP requests to servers and retrieve data (HTML, JSON, XML)
- Global fetch() method/API → Fetch resources asynchronously from the network by obtaining promises
- ![Fetch API](images/fetchAPI.png)
- Key Features and Importance of Fetch API
	- Simplicity and Promises
	- Better Handling of Responses (Response Object for extracting text/binary data)
	- Flexibility (Wide range of HTTP methods)
	- CORS (Request from different domains)
	- Streaming and Progress Tracking 
	- Native Integration --> Reducing dependencies


### (Representational State Transfer) REST API
- HTTP Verbs: 
	- GET: Retrieve data from specified resource
	- POST: Create new resource on the server
	- PUT: Existing resource with new data
	- DELETE: Removal of resource
	- HEAD: Retrieve only headers
	- CONNECT: Establishes network connections
	- OPTIONS: Request information about communication
	- TRACE: Trace the path that the HTTP requests take to reach a server
- GET Vs. POST
	- ![GET Vs. POST](images/getVsPost.png)

### Handling JSON Responses and Data Parsing
- JSON (JavaScript Object Notation): Used to exchanging data, crucial for modern web development
- A JSON object is a key-value pair with string keys and any value
	```typescript
	const data = {
		name: "John Doe",
		age: 30,
		active: true,
	};
	```
- JSON array is an ordered list of values
	```typescript
	const numbers = [1, 2, 3, 4, 5];
	```
- Nested JSON objects are JSON object w/in other JSON objects
	```typescript
	const data = {
		name: "John Doe",
		address: {
			street: "123 Main St",
			city: "Exampleville",
		},
		age: 30,
		active: true,
	};
	```
- JSON API Responses
	```typescript
	fetch("https://api.example.com/data)
		.then((response) => response.json())
		.then((data) => {
			// Handle the JSON data
		});
	```
- Parsing Errors
	```typescript
	try {
	const parsedData = JSON.parse("invalid json");
	} catch(error) {
		// Handle parsing error
	}
	```
- External Data Sources
	```typescript
	import fs from 'fs';
	const jsonDataFromFile = fs.readFileSync('data.json', 'utf-8')
	const parsedFileData = JSON.parse(jsonDataFromFile)
	```
- JSON responses from the web APIs are retrieved using Fetch or Axios

### Asynchronous Programming
- Promises
	- Resolve future results or errors
	- Useful for non-blocking asynchronous code execution
	- From Pending → Goes to either fulfilled or rejected state
	- How to use a promise
		1. Create a Promise
		2. Specify what should happen when the Promise is resolved successfully
		3. Handle errors if the Promise is rejected
- ![Promise](images/promise.png) _Refer to promises.ts_
	
### Async/Await
- Process: Define a function as async and use await until Promise is resolved, then continue
	- Use await before the fetch function, which pauses the execution until the promise returned by fetch is resolved
	- Wait for the JSON parsing to complete before proceeding
	- Log the received JSON data if the request is successful
	- Try-await structure ensures that the code execution waits for the HTTP request and the JSON parsing to complete before logging the result

### Chaining Promises
- Chain Promises with .then() for sequential async operators
- Sequential, one-after-another
- response.json used to parse the response body as JSON, which also returns a promise
- Chin another to handle parsed JSON data (which logs it)
- Include a catch block which handles errors that might occur

### Type Checking
![Type Checking](images/typeChecking.png)

### Custom Types
- Importance of Custom Types
	- Data Precision
	- Code Clairty
	- Type Safety
	- Improved Documentation
	- Better Error Messages
- Setting up Custom Types
	- Type Aliases
		```typescript
		type Point = {
			x: number;
			y: number;
		};
		```
	- Type Interfaces
		```typescript
		interface Product {
			name: string;
			price: number;
		}
		```
	- Union and Intersection types
		```typescript
		type User = {
			id: number;
			username: string;
		};

		type Admin = {
			id: number;
			role: 'admin';
		};

		type UserOrAdmin = User | Admin;
		```
	- Type Inference
		```typescript
		const user = {
			id: 1,
			username: 'example_user',
		};
		// TypeScript infers the custom type for 'user'
		```

### Type Casting and Type Assertions
- Type Casting: as Number() String()
- Type Assertion: <Type> as
- ![Type Casting and Assertions](images/typeCastingAssertions.png)


