# JavaScript Fundamentals Repository

This repository contains comprehensive JavaScript learning materials covering core concepts, control flow, data structures, functions, loops, advanced array methods, and DOM manipulation. Each file demonstrates specific JavaScript features with practical examples and real-world use cases.

## Repository Contents

### 1. **variable.js** - Variables and Scope
Demonstrates variable declarations and scoping behavior in JavaScript.

**Key Concepts:**
- `const` - Immutable variable declaration (cannot be reassigned)
- `let` - Block-scoped variable declaration (modern standard)
- `var` - Function-scoped variable declaration (legacy, avoided in modern code)
- Block scope differences between `let` and `var`
- `console.table()` for tabular output
- Variable types using `typeof` operator

**Key Takeaway:** Prefer `let` and `const` over `var` for better scoping control and code predictability.

---

### 2. **DataTypes-Js.js** - JavaScript Data Types
Comprehensive overview of JavaScript's primitive and complex data types.

**Data Types Covered:**
- **Primitive Types:**
  - `String` - Text data
  - `Number` - Numeric values
  - `Boolean` - true/false values
  - `undefined` - Declared but uninitialized variables
  - `null` - Intentional absence of value (type: object)
  - `Symbol` - Unique identifiers
  
- **Complex Types:**
  - `Array` - Ordered collections
  - `Object` - Key-value pairs
  - `Function` - Callable objects

**Special Note:** `null` has a type of "object" (a known JavaScript quirk).

---

### 3. **conversion-Operations.js** - Type Conversions and Operations
Explores type conversion and basic mathematical operations.

**Type Conversions:**
- String to Number: `Number()` function
  - `"33"` → `33`
  - `"33abc"` → `NaN`
- Boolean conversion: `Boolean()` function
  - `1` → `true`, `0` → `false`
  - Non-empty strings → `true`
  - Empty string `""` → `false`
- Number to String: `String()` function

**Operations:**
- Basic arithmetic: `+`, `-`, `*`, `/`, `%` (modulus), `**` (power)
- String concatenation
- Type coercion in operations (`1 + "2"` → `"12"`)
- Unary operators: `+true` → `1`, `+false` → `0`
- Increment operators: `++counter` (pre-increment), `counter++` (post-increment)

---

### 4. **comparision-program.js** - Comparison Operators
Demonstrates comparison operations and type coercion quirks.

**Comparisons Covered:**
- Standard comparisons: `>`, `>=`, `<`, `==`, `!=`
- String to number coercion in comparisons
- Tricky `null` comparisons:
  - `null > 0` → `false`
  - `null == 0` → `false`
  - `null >= 0` → `true` (unexpected!)
- `undefined` comparisons (all return `false`)
- Strict equality: `===` (checks value AND type, no coercion)

**Best Practice:** Use `===` (strict equality) instead of `==` to avoid unexpected type coercion.

---

### 5. **stringPrograms.js** - String Methods and Operations
Comprehensive guide to string manipulation in JavaScript.

**String Methods:**
- Template literals: `` `Hello ${name}` ``
- String object creation: `new String()`
- Character access: `string[index]`
- Case conversion: `toUpperCase()`
- String properties: `length`
- Character operations: `charAt()`, `indexOf()`
- Extraction: `substring()`, `slice()`
- Whitespace removal: `trim()`
- Manipulation: `replace()`, `split()`
- Searching: `includes()`

**Example Use Cases:**
- URL manipulation
- String parsing
- Template formatting

---

### 6. **maths-numbers-js.js** - Numbers and Math Operations
Explores number handling and mathematical functions.

**Number Methods:**
- `toString()` - Convert to string
- `toFixed(n)` - Decimal precision
- `toPrecision(n)` - Significant digits
- `toLocaleString()` - Locale-specific formatting

**Math Object Methods:**
- `Math.abs()` - Absolute value
- `Math.round()` - Round to nearest integer
- `Math.ceil()` - Round up
- `Math.floor()` - Round down
- `Math.min()` / `Math.max()` - Find minimum/maximum
- `Math.random()` - Random number between 0 and 1

**Practical Example:**
```javascript
// Generate random number between min and max
Math.floor(Math.random() * (max - min + 1)) + min
```

---

### 7. **dates-methods-Js.js** - Date and Time Operations
Working with dates and timestamps in JavaScript.

**Date Operations:**
- Creating dates: `new Date()`
- Date formatting:
  - `toString()` - Full date string
  - `toDateString()` - Date only
  - `toLocaleString()` - Locale-specific format
- Custom date creation with parameters
- Timestamps: `Date.now()`, `getTime()`
- Date components: `getDay()`, `getMonth()`
- Converting to seconds: `Math.floor(Date.now()/1000)`
- Locale customization with options

---

### 8. **If-Else-Js.js** - Conditional Statements
Demonstrates decision-making logic using if-else statements.

**Concepts Covered:**
- Basic `if-else` structure
- `else if` for multiple conditions
- Single-line conditional statements
- Logical operators:
  - `&&` (AND) - Both conditions must be true
  - `||` (OR) - At least one condition must be true
- Nested conditionals
- Comparison operators in conditions

**Real-World Examples:**
- User authentication checks
- Temperature validation
- Balance verification
- Multi-factor access control (user + debitCard + login method)

---

### 9. **Switch-case-Js.js** - Switch Statements
Alternative to if-else for multiple discrete conditions.

**Key Features:**
- `switch` statement syntax
- `case` blocks for different values
- `break` to prevent fall-through
- `default` case for unmatched values

**Use Case:** Best for checking a single variable against multiple specific values (like months, status codes, menu options).

---

### 10. **Truthy-Falsy-Js.js** - Truthy and Falsy Values
Understanding JavaScript's truthiness and modern operators.

**Falsy Values:**
- `false`
- `0`, `-0`
- `BigInt 0n`
- `""` (empty string)
- `null`
- `undefined`
- `NaN`

**Truthy Values:**
- `"0"` (string containing zero)
- `'false'` (string containing "false")
- `" "` (string with space)
- `[]` (empty array)
- `{}` (empty object)
- `function(){}` (any function)

**Special Operators:**

**Nullish Coalescing Operator (`??`):**
- Returns right operand when left is `null` or `undefined`
- Different from `||` which checks for any falsy value
- Example: `null ?? 10` → `10`

**Ternary Operator (`? :`):**
- Shorthand for if-else
- Syntax: `condition ? trueValue : falseValue`
- Example: `price <= 80 ? "cheap" : "expensive"`

**Practical Checks:**
- Empty array: `array.length === 0`
- Empty object: `Object.keys(obj).length === 0`

---

### 11. **arrays-js.js** - Array Basics and Methods
Fundamental array operations and manipulation.

**Array Creation:**
- Literal notation: `[1, 2, 3]`
- Constructor: `new Array(1, 2, 3)`
- Mixed types supported: `[0, "string", true]`

**Array Methods:**

**Mutation Methods (modify original):**
- `push(item)` - Add to end
- `pop()` - Remove from end
- `unshift(item)` - Add to beginning
- `shift()` - Remove from beginning
- `splice(start, count)` - Remove/replace elements (modifies original)

**Non-Mutation Methods:**
- `slice(start, end)` - Extract portion (doesn't modify original)
- `includes(item)` - Check if element exists
- `indexOf(item)` - Find element position
- `join()` - Convert to string

**Key Difference:**
- `slice()` - Returns new array, original unchanged
- `splice()` - Modifies original array, returns removed elements

---

### 12. **arrays-objects-js.js** - Advanced Array Operations
Advanced techniques for working with arrays.

**Combining Arrays:**

**Method 1 - `push()` (creates nested array):**
```javascript
marvel.push(dc) // Creates: ["thor", "hulk", ["superman", "batman"]]
```

**Method 2 - `concat()` (merges arrays):**
```javascript
marvel.concat(dc) // Creates: ["thor", "hulk", "superman", "batman"]
```

**Method 3 - Spread operator `...` (modern approach):**
```javascript
[...marvel, ...dc] // Creates: ["thor", "hulk", "superman", "batman"]
```

**Advanced Methods:**
- `flat(depth)` - Flatten nested arrays
  - `flat(Infinity)` flattens all levels
  - Example: `[1, [2, [3, 4]]]` → `[1, 2, 3, 4]`

**Array Utility Methods:**
- `Array.isArray(value)` - Check if value is an array
- `Array.from(iterable)` - Convert iterable to array
  - `Array.from("subham")` → `['s','u','b','h','a','m']`
  - `Array.from({name: "Subham"})` → `[]` (objects need special handling)
- `Array.of(items)` - Create array from arguments
  - `Array.of(100, 200, 300)` → `[100, 200, 300]`

**Best Practice:** Use spread operator `...` for combining arrays (most readable and flexible).

---

### 13. **functions-Js.js** - Function Fundamentals
Introduction to functions, parameters, and return values.

**Function Basics:**
- Function declaration and invocation
- Parameters vs Arguments
- `return` statement for output values
- Default parameters: `function name(param = "default")`

**Key Concepts:**

**Default Parameters:**
```javascript
function LoginConfirm(username = "Hitesh") {
    // username defaults to "Hitesh" if not provided
}
```

**Rest Parameters (`...`):**
```javascript
function CartPrice(...prices) {
    return prices; // Collects all arguments into an array
}
CartPrice(100, 400, 300) // Returns: [100, 400, 300]
```

**Functions with Objects:**
- Pass objects as arguments
- Access object properties inside functions
- Can pass inline objects directly

**Functions with Arrays:**
- Pass arrays as parameters
- Access array elements using indices
- Perform operations on array data

**Best Practices:**
- Use descriptive function names
- Validate inputs before processing
- Return values for reusability
- Use default parameters to avoid `undefined`

---

### 14. **scopes-js.js** - Variable Scope
Understanding block scope and variable accessibility.

**Scope Types:**

**Global Scope:**
- Variables declared outside any block
- Accessible throughout the entire program
- Example: `let a = 100` (outside any block)

**Local/Block Scope:**
- Variables declared inside `{}` blocks
- Only accessible within that block
- Example: `let a = 10` (inside if statement)

**Key Differences:**
- `let` and `const` are block-scoped
- `var` is function-scoped (can leak out of blocks)
- Inner scope can access outer scope variables
- Outer scope cannot access inner scope variables

**Shadowing:**
- Local variable with same name as global variable
- Local version takes precedence within its scope
- Global variable remains unchanged

**Example:**
```javascript
let a = 100; // Global
if(true) {
    let a = 10; // Local (shadows global)
    console.log(a); // Prints: 10
}
console.log(a); // Prints: 100
```

---

### 15. **arrow-function-js.js** - Arrow Functions and `this`
Modern arrow function syntax and context binding.

**Function Syntax Evolution:**

**Regular Function:**
```javascript
const chaiCode = function() {
    console.log("Hello");
}
```

**Arrow Function:**
```javascript
const chaiAurCode = () => {
    console.log("Hello");
}
```

**Arrow Function Variations:**

**Explicit Return (with braces):**
```javascript
const sum = (num1, num2) => {
    return num1 + num2;
}
```

**Implicit Return (without braces):**
```javascript
const sum = (num1, num2) => (num1 + num2);
```

**Returning Objects (wrap in parentheses):**
```javascript
const display = (name) => ({username: name});
```

**The `this` Keyword:**

**In Objects:**
- `this` refers to the current object
- Useful for accessing object properties
- Example: `this.username` inside object method

**Key Difference:**
- Regular functions have their own `this` context
- Arrow functions inherit `this` from parent scope
- In regular functions within objects, `this` refers to the object
- In standalone arrow functions, `this` doesn't refer to the function scope

**Example:**
```javascript
const user = {
    username: "Subham",
    welcome: function() {
        console.log(`${this.username}, welcome`); // 'this' works
    }
}
```

**When to Use Arrow Functions:**
- Callbacks and functional programming
- When you don't need own `this` context
- For concise single-expression functions

---

### 16. **IIFE-Js.js** - Immediately Invoked Function Expressions
Self-executing functions for encapsulation and immediate execution.

**What is IIFE?**
- Function that runs immediately after definition
- Wrapped in parentheses and invoked with `()`
- Creates private scope to avoid global pollution

**Syntax Patterns:**

**Named IIFE:**
```javascript
(function chai() {
    console.log("DB CONNECTED");
})();
```

**Anonymous IIFE with Parameters:**
```javascript
((name) => {
    console.log(`DB CONNECTED, ${name} can access it`);
})("Subham");
```

**Key Points:**
- Semicolon `;` after IIFE is crucial (prevents errors with multiple IIFEs)
- Variables inside IIFE are private (not accessible outside)
- Can use both regular and arrow function syntax
- Can accept parameters like normal functions

**Common Use Cases:**
- Database connections
- One-time initialization code
- Creating private variables and methods
- Avoiding global namespace pollution
- Module pattern implementation

**Critical Syntax:**
```javascript
(function() {})();  // MUST end with semicolon
((param) => {})("value");  // When passing arguments
```

---

### 17. **For-Loop-Js.js** - For Loops and Iteration Control
Traditional for loops with control flow statements.

**Basic For Loop:**
```javascript
for (let i = 0; i <= 10; i++) {
    console.log(i);
}
```

**Loop Control Statements:**

**`continue` - Skip Current Iteration:**
```javascript
for (let i = 0; i <= 10; i++) {
    if (i === 5) {
        continue; // Skips 5, continues with 6
    }
    console.log(i);
}
```

**`break` - Exit Loop Completely:**
```javascript
for (let i = 0; i <= 10; i++) {
    if (i === 5) {
        break; // Stops loop entirely
    }
    console.log(i); // Only prints 0-4
}
```

**Nested Loops:**
```javascript
for (let i = 0; i <= 5; i++) {
    for (let j = 0; j <= 5; j++) {
        console.log(`${i} -> ${j}`);
    }
}
```

**Looping Through Arrays:**
```javascript
let arr = ["Superman", "Hulk", "thor"];
for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}
```

**Key Points:**
- `continue` skips to next iteration
- `break` exits loop completely
- Use `array.length` for dynamic array iteration
- Nested loops useful for multi-dimensional data

---

### 18. **Loops-Object-Js.js** - For-In Loop
Iterating over object properties and arrays using for-in loop.

**For-In with Objects:**
```javascript
const myObject = {
    js: "JavaScript",
    java: "Java",
    py: "Python"
}

for (const key in myObject) {
    console.log(`${key} : ${myObject[key]}`);
}
```

**For-In with Arrays:**
```javascript
const prog = ["js", "py", "java"];
for (const index in prog) {
    console.log(prog[index]);
}
```

**Key Characteristics:**
- `for...in` iterates over **keys/indices**
- For objects: iterates over property names
- For arrays: iterates over indices (0, 1, 2...)
- Access values using bracket notation: `object[key]`

**Use Cases:**
- Iterating over object properties
- When you need both key and value
- Dynamic property access

---

### 19. **ForEach-Loops-Js.js** - forEach Method
Modern array iteration using forEach method.

**forEach Syntax Variations:**

**Regular Function:**
```javascript
coding.forEach(function(item) {
    console.log(item);
})
```

**Arrow Function:**
```javascript
coding.forEach((item) => {
    console.log(item);
})
```

**External Function Reference:**
```javascript
function printme(item) {
    console.log(item);
}
coding.forEach(printme);
```

**forEach Parameters:**
```javascript
coding.forEach((item, index, arr) => {
    console.log(item, index, arr);
})
```
- `item` - Current element
- `index` - Current index
- `arr` - The entire array

**forEach with Array of Objects:**
```javascript
const myCode = [
    { languageName: "JavaScript", languageFileName: "js" },
    { languageName: "TypeScript", languageFileName: "ts" }
]

myCode.forEach((item) => {
    console.log(item.languageName);
    console.log(item.languageFileName);
})
```

**Key Points:**
- forEach doesn't return a new array
- Cannot use `break` or `continue`
- Best for side effects (logging, updating external variables)
- More readable than traditional for loops

---

### 20. **Filters-Js.js** - Filter Method
Filtering arrays based on conditions.

**Basic Filter:**
```javascript
const coding = ["js", "py", "java"];
const result = coding.filter((item) => {
    return item === "java";
})
// Returns: ["java"]
```

**Filter with Conditions:**
```javascript
const nums = [1, 2, 3, 4, 5];
const filtered = nums.filter((item) => {
    return item < 5 && item >= 2;
})
// Returns: [2, 3, 4]
```

**Complex Object Filtering:**
```javascript
const books = [
    { title: 'Book One', genre: 'Fiction', publish: 1981 },
    { title: 'Book Two', genre: 'History', publish: 1999 }
];

const result = books.filter((book) => {
    return book.publish >= 1995 && book.genre === "History";
})
```

**Key Characteristics:**
- Returns a **new array** with elements that pass the test
- Original array remains unchanged
- Callback must return `true` (include) or `false` (exclude)
- Can chain with other array methods

**Filter vs forEach:**
- `filter()` returns new array
- `forEach()` returns undefined (used for side effects)

**Common Use Cases:**
- Search functionality
- Filtering data by criteria
- Removing unwanted elements
- Complex queries on data

---

### 21. **Chaining-Js.js** - Method Chaining
Combining multiple array methods for powerful data transformations.

**Basic Map:**
```javascript
const nums = myNumbers.map((num) => {
    return num + 10;
})
```

**Method Chaining:**
```javascript
const result = myNumbers
    .map((num) => num * 10)      // [10, 20, 30, ...]
    .map((num) => num + 2)       // [12, 22, 32, ...]
    .filter((num) => num > 40)   // [42, 52, 62, ...]
```

**How Chaining Works:**
1. First `map()` transforms each element
2. Second `map()` transforms the result
3. `filter()` filters the final result
4. Each method returns a new array for the next method

**Common Patterns:**

**Transform → Filter:**
```javascript
numbers
    .map(n => n * 2)
    .filter(n => n > 10)
```

**Filter → Transform:**
```javascript
numbers
    .filter(n => n > 5)
    .map(n => n * 2)
```

**Multiple Transformations:**
```javascript
data
    .map(item => item.value)
    .map(value => value * 1.1)
    .filter(value => value > 100)
```

**Benefits:**
- Concise, readable code
- No intermediate variables needed
- Functional programming style
- Each step is clear and isolated

**Performance Note:**
- Each method creates a new array
- For large datasets, consider reducing chain length
- Order matters: filter early to reduce data processed

**Best Practices:**
- Chain for readability, not complexity
- Break into multiple lines for clarity
- Filter before map when possible (process less data)
- Keep transformations simple and focused

---

### 22. **While-Loop-Js.js** - While and Do-While Loops
Condition-based loops for flexible iteration.

**While Loop:**
```javascript
let index = 0;
while (index <= 10) {
    console.log(index);
    index++;
}
```

**While Loop with Arrays:**
```javascript
let arr = ["Superman", "Thor", "IronMan"];
let i = 0;
while (i < arr.length) {
    console.log(arr[i]);
    i++;
}
```

**Do-While Loop:**
```javascript
let score = 10;
do {
    console.log(score);
    score++;
} while (score > 12);
```

**Key Differences:**

**While Loop:**
- Checks condition **before** executing
- May not execute at all if condition is false initially
- Use when iteration count is unknown

**Do-While Loop:**
- Executes **at least once** before checking condition
- Checks condition **after** executing
- Use when you need guaranteed first execution

**Comparison:**
```javascript
// While: prints nothing if condition false
let x = 15;
while (x < 10) {
    console.log(x); // Never runs
}

// Do-While: prints once even if condition false
let y = 15;
do {
    console.log(y); // Runs once: prints 15
} while (y < 10);
```

**When to Use:**
- While: Reading files until end
- While: User input validation
- Do-While: Menu systems (show at least once)
- Do-While: Input prompts (ask at least once)

---

### 23. **Map-Js.js** - For-Of Loop and Map Data Structure
Modern iteration with for-of loop and Map object.

**For-Of with Arrays:**
```javascript
const arr = [1, 2, 3, 4, 5];
for (const number of arr) {
    console.log(number);
}
```

**For-Of with Strings:**
```javascript
const greetings = "Hello World!";
for (const char of greetings) {
    console.log(char); // Prints each character
}
```

**Map Data Structure:**

**Creating and Setting:**
```javascript
const map = new Map();
map.set('IN', "India");
map.set('USA', "United States of America");
map.set('Fr', "France");
```

**Key Features:**
- Stores key-value pairs
- Keys are **unique** (duplicates overwrite)
- Maintains insertion order
- Any data type can be a key

**Accessing Map Values:**
```javascript
console.log(map.get('IN')); // "India"
```

**Iterating Over Map:**
```javascript
for (const [key, value] of map) {
    console.log(key, ":-", value);
}
```

**For-Of vs For-In:**
- `for...of` iterates over **values** (arrays, strings, Maps, Sets)
- `for...in` iterates over **keys/indices** (objects, arrays)

**Map vs Object:**
- Map: Keys can be any type, maintains order, has size property
- Object: Keys are strings/symbols, no guaranteed order

**Use Cases:**
- Caching/memoization
- Counting occurrences
- Storing metadata
- When key order matters

---

### 24. **Reduce-Js-imp.js** - Reduce Method
Powerful array method for accumulating values into a single result.

**Basic Reduce Syntax:**
```javascript
array.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
}, initialValue)
```

**Summing Numbers:**
```javascript
const nums = [1, 2, 3];
const sum = nums.reduce((acc, curr) => {
    return acc + curr;
}, 0);
// Result: 6
```

**How Reduce Works:**
```javascript
// Step-by-step execution:
// acc: 0, curr: 1 → return 0 + 1 = 1
// acc: 1, curr: 2 → return 1 + 2 = 3
// acc: 3, curr: 3 → return 3 + 3 = 6
```

**Reduce Parameters:**
- `accumulator` - Accumulated result from previous iterations
- `currentValue` - Current element being processed
- `initialValue` - Starting value (0 in example above)

**Real-World Example - Shopping Cart:**
```javascript
const shoppingCart = [
    { itemName: "js course", price: 2999 },
    { itemName: "py course", price: 999 },
    { itemName: "data science", price: 12999 }
];

const total = shoppingCart.reduce((acc, item) => {
    return acc + item.price;
}, 0);
// Result: 16997
```

**Common Use Cases:**

**Sum/Total:**
```javascript
numbers.reduce((sum, num) => sum + num, 0)
```

**Find Maximum:**
```javascript
numbers.reduce((max, num) => num > max ? num : max, 0)
```

**Count Occurrences:**
```javascript
items.reduce((count, item) => {
    count[item] = (count[item] || 0) + 1;
    return count;
}, {})
```

**Flatten Arrays:**
```javascript
arrays.reduce((flat, arr) => flat.concat(arr), [])
```

**Group By Property:**
```javascript
items.reduce((groups, item) => {
    const key = item.category;
    groups[key] = groups[key] || [];
    groups[key].push(item);
    return groups;
}, {})
```

**Key Points:**
- Returns a **single value** (not an array)
- Always provide `initialValue` to avoid errors
- Most versatile array method
- Can replace many map/filter combinations
- Executes left-to-right

**Reduce vs Other Methods:**
- `map()` - transforms each element → returns array
- `filter()` - selects elements → returns array
- `reduce()` - accumulates → returns single value

**Best Practices:**
- Always specify initial value
- Keep reducer function pure (no side effects)
- Use for aggregation, not transformation
- Consider readability - sometimes map/filter is clearer

---

### 25. **objects-basics-Js.js** - Object Fundamentals
Creating and working with JavaScript objects.

**Object Creation:**
```javascript
const user = {
    name: "Subham",
    "full name": "Subham Kundu", // Property with spaces
    age: 21,
    location: "kolkata",
    isLoggedIn: true,
    lastLoginDays: ["monday", "sunday"]
}
```

**Accessing Object Properties:**

**Dot Notation:**
```javascript
console.log(user.name);        // "Subham"
console.log(user.age);         // 21
```

**Bracket Notation:**
```javascript
console.log(user["full name"]); // Required for properties with spaces
```

**Using Symbols as Keys:**
```javascript
const mySym = Symbol("keyMap");
const user = {
    [mySym]: "keys" // Symbol property
}
```

**Adding Methods to Objects:**
```javascript
user.greetings = function() {
    console.log(`Welcome, ${this.name}`);
}
user.greetings(); // Calls the function
```

**Object.freeze():**
```javascript
Object.freeze(user);
// After this, no properties can be added, deleted, or modified
```

**Key Concepts:**
- Objects store key-value pairs
- Keys are strings (or symbols)
- Values can be any data type
- Methods are functions stored as properties
- Use `this` to reference object properties inside methods
- `Object.freeze()` makes object immutable

**When to Use Bracket Notation:**
- Property names with spaces or special characters
- Property names stored in variables
- Computed property names

---

### 26. **Objects-JsonType-Js.js** - Advanced Object Operations
Object manipulation, merging, and destructuring.

**Object Creation Methods:**

**Object Literal:**
```javascript
const user = {}
user.id = "Subh214";
user.name = "Subham Kundu";
```

**Constructor:**
```javascript
const user = new Object(); // Same as {}
```

**Nested Objects:**
```javascript
const regularUser = {
    email: "user@hotmail.com",
    username: {
        firstName: "Subham",
        lastName: "Kundu"
    }
}
console.log(regularUser.username.firstName); // "Subham"
```

**Merging Objects:**

**Method 1 - Object.assign():**
```javascript
const obj1 = {1: "a", 2: "b"};
const obj2 = {3: "c", 4: "d"};
const merged = Object.assign({}, obj1, obj2);
// Result: {1: "a", 2: "b", 3: "c", 4: "d"}
```

**Method 2 - Spread Operator (Recommended):**
```javascript
const merged = {...obj1, ...obj2};
```

**⚠️ Wrong Way (Creates Nested Objects):**
```javascript
const obj4 = {obj1, obj2};
// Result: {obj1: {1:"a", 2:"b"}, obj2: {3:"c", 4:"d"}}
```

**Array of Objects:**
```javascript
const users = [
    {name: "subham"},
    {fullname: "Subham Kundu"},
    {username: "SubhamKundu"}
]
console.log(users[2]); // {username: "SubhamKundu"}
```

**Object Utility Methods:**
```javascript
Object.keys(user)        // Returns array of keys
Object.values(user)      // Returns array of values
Object.entries(user)     // Returns array of [key, value] pairs
user.hasOwnProperty("id") // Check if property exists
```

**Object Destructuring:**

**Basic Destructuring:**
```javascript
const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hitesh"
}

const {courseInstructor} = course;
console.log(courseInstructor); // "hitesh"
```

**Renaming During Destructuring:**
```javascript
const {courseInstructor: teacher} = course;
console.log(teacher); // "hitesh"
```

**Benefits of Destructuring:**
- Cleaner code
- Avoid repetitive `object.property` syntax
- Can rename properties
- Common in React and modern JavaScript

---

### 27. **DOM-01.html** - DOM Traversal and Manipulation
Navigating and modifying the Document Object Model.

**HTML Structure:**
```html
<div class="parent">
    <div class="day">Monday</div>
    <div class="day">Tuesday</div>
    <div class="day">Wednesday</div>
    <div class="day">Thursday</div>
</div>
```

**Selecting Elements:**
```javascript
const parent = document.querySelector('.parent');
```

**Accessing Children:**
```javascript
console.log(parent.children);           // HTMLCollection of all children
console.log(parent.children[1]);        // Access specific child
console.log(parent.children[1].innerHTML); // Get content
```

**Looping Through Children:**
```javascript
for(let i = 0; i < parent.children.length; i++) {
    console.log(parent.children[i].innerHTML);
}
```

**Styling Elements:**
```javascript
parent.children[0].style.color = "orange";
parent.lastElementChild.style.color = "red";
```

**DOM Navigation Properties:**
```javascript
const dayName = document.querySelector('.day');
console.log(dayName.parentElement);      // Get parent
console.log(dayName.nextElementSibling); // Get next sibling
```

**Key DOM Properties:**
- `children` - All child elements
- `firstElementChild` - First child element
- `lastElementChild` - Last child element
- `parentElement` - Parent element
- `nextElementSibling` - Next sibling element
- `previousElementSibling` - Previous sibling element

**innerHTML vs textContent:**
- `innerHTML` - Includes HTML tags
- `textContent` - Plain text only

---

### 28. **DOM-2.html** - Creating DOM Elements
Dynamically creating and adding elements to the page.

**Creating Elements:**
```javascript
const div = document.createElement('div');
```

**Setting Element Properties:**
```javascript
div.className = 'main';
div.id = 'mainDiv';
div.setAttribute('title', "Generated title");
```

**Styling Elements:**
```javascript
div.style.color = "yellow";
div.style.padding = "12px";
```

**Adding Content - Method 1 (innerHTML):**
```javascript
div.innerHTML = "Chai aur Code";
```

**Adding Content - Method 2 (createTextNode - Safer):**
```javascript
const addText = document.createTextNode("Chai aur Code");
div.appendChild(addText);
```

**Adding to DOM:**
```javascript
document.body.appendChild(div);
```

**Why Use createTextNode?**
- More secure (prevents XSS attacks)
- Better performance for large text
- Doesn't parse HTML (treats as plain text)

**Element Creation Workflow:**
1. Create element: `createElement()`
2. Set properties: `className`, `id`, `setAttribute()`
3. Add styling: `style` property
4. Add content: `createTextNode()` or `innerHTML`
5. Append to DOM: `appendChild()`

---

### 29. **DOM-03.html** - Advanced DOM Manipulation
Adding, editing, and removing elements from the DOM.

**Adding Elements - Basic Approach:**
```javascript
function addLanguage(langName) {
    const listItem = document.createElement('li');
    listItem.innerHTML = `${langName}`;
    document.querySelector('.language').appendChild(listItem);
}
addLanguage("python");
```

**Adding Elements - Optimized Approach:**
```javascript
function OptimisedAddition(langName) {
    const listElement = document.createElement('li');
    listElement.appendChild(document.createTextNode(langName));
    document.querySelector('.language').appendChild(listElement);
}
OptimisedAddition("Go-Lang");
```

**Editing Elements:**
```javascript
function editLangName(langName) {
    const listElement = document.querySelector("li:nth-child(4)");
    const newName = document.createElement('li');
    newName.textContent = langName;
    listElement.replaceWith(newName);
}
editLangName("Rust");
```

**Removing Elements:**
```javascript
const del = document.querySelector('li:last-child');
del.remove();
```

**CSS Selectors in JavaScript:**
- `:nth-child(n)` - Select nth child
- `:last-child` - Select last child
- `:first-child` - Select first child

**DOM Manipulation Methods:**
- `appendChild()` - Add element to end
- `replaceWith()` - Replace element
- `remove()` - Delete element
- `textContent` - Set text content (safer than innerHTML)

**innerHTML vs createTextNode:**

**innerHTML:**
- Parses HTML tags
- Can be security risk (XSS)
- Overwrites existing content
- Faster for complex HTML

**createTextNode:**
- Treats everything as plain text
- More secure
- Better performance for text-only
- Recommended for user-generated content

**Best Practices:**
- Use `createTextNode()` for user input
- Use `innerHTML` only for trusted content
- Cache DOM selectors for better performance
- Use descriptive function names
- Remove event listeners before removing elements

---

## Learning Path

This repository is structured for progressive learning:

**Phase 1: Fundamentals**
1. **variable.js** - Variable declarations and scope
2. **DataTypes-Js.js** - Type system fundamentals
3. **conversion-Operations.js** - Type handling and operations
4. **comparision-program.js** - Comparison logic

**Phase 2: Built-in Types**
5. **stringPrograms.js** - Text manipulation
6. **maths-numbers-js.js** - Numeric operations
7. **dates-methods-Js.js** - Temporal data

**Phase 3: Control Flow**
8. **If-Else-Js.js** - Conditional logic
9. **Switch-case-Js.js** - Switch statements
10. **Truthy-Falsy-Js.js** - Truthiness and modern operators

**Phase 4: Data Structures**
11. **arrays-js.js** - Array basics and methods
12. **arrays-objects-js.js** - Advanced array operations
13. **objects-basics-Js.js** - Object fundamentals
14. **Objects-JsonType-Js.js** - Advanced object operations and destructuring

**Phase 5: Functions**
15. **functions-Js.js** - Function fundamentals and parameters
16. **scopes-js.js** - Variable scope and accessibility
17. **arrow-function-js.js** - Arrow functions and `this` context
18. **IIFE-Js.js** - Immediately Invoked Function Expressions

**Phase 6: Loops and Iteration**
19. **For-Loop-Js.js** - Traditional for loops with break/continue
20. **Loops-Object-Js.js** - For-in loop for objects and arrays
21. **ForEach-Loops-Js.js** - forEach method for array iteration
22. **While-Loop-Js.js** - While and do-while loops
23. **Map-Js.js** - For-of loop and Map data structure

**Phase 7: Array Methods**
24. **Filters-Js.js** - Filter method for conditional selection
25. **Chaining-Js.js** - Method chaining (map, filter)
26. **Reduce-Js-imp.js** - Reduce method for aggregation

**Phase 8: DOM Manipulation**
27. **DOM-01.html** - DOM traversal and manipulation
28. **DOM-2.html** - Creating DOM elements dynamically
29. **DOM-03.html** - Advanced DOM manipulation (add, edit, remove)

## Running the Code

Each file can be executed independently using Node.js:

```bash
node variable.js
node DataTypes-Js.js
node conversion-Operations.js
# ... and so on
```

Or in a browser console by copying the code snippets.

## Notes

- Code follows modern JavaScript (ES6+) standards
- `"use strict"` mode enforces stricter parsing
- Examples include both primitive and object-based approaches
- Demonstrates common pitfalls and best practices

---

**Created for:** JavaScript fundamentals learning and reference
