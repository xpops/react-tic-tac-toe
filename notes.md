# React Notes (advanced)

This note documents the advanced mechanics of **Functional State Updates** in React and how **JavaScript Callback Functions** behave under the hood.

---

## 1. Why Use Functional Updates in `useState`?

React does not apply state updates immediately. Instead, it schedules them and batches multiple updates together for performance optimization (State Batching).

### ❌ Passing a Direct Value (`setIsEditing(!isEditing)`)
* **Behavior**: Uses the value of `isEditing` captured from the current render cycle to compute the next state.
* **Problem**: If there are consecutive updates or asynchronous operations before the component re-renders, the value of `isEditing` becomes stale (outdated). This leads to state sync bugs.

###  Passing a Functional Updater (`setIsEditing((prevEditing) => !prevEditing)`)
* **Behavior**: Passes a callback function to the state setter.
* **Solution**: React guarantees that when this callback is executed, it receives the **absolute latest, most up-to-date state** as its argument. This ensures sequential updates execute reliably.

---

## 2. Under the Hood: JavaScript Callback Mechanics

When you call a function with a callback like `otherFunction((editing) => !editing)`, the variable `editing` is simply a placeholder. The value assigned to it is determined entirely by **how the host function executes the callback**.

### 💡 Standard JavaScript Analogy
A callback function is just a set of instructions ("when you get a value, negate it"). The caller controls the input:

```javascript
// The host function that receives and invokes the callback
function otherFunction(callback) {
  const latestValue = true; // The host function holds the data
  
  // 1. The host invokes the callback, supplying the argument
  const result = callback(latestValue); 
  console.log(result); // false
}

// Calling the host function
otherFunction((editing) => !editing); 
// 2. (editing) => !editing is passed as `callback`.
//    Inside otherFunction, callback(true) is called.
//    Thus, `editing` receives `true`.
```

### 💡 React's Conceptual Implementation of `setState`
React's state setters (e.g., `setIsEditing`) work on the exact same principle:

```javascript
// React's internal state tracker
let currentState = false; 

// Conceptual structure of the React state setter
function setIsEditing(action) {
  if (typeof action === 'function') {
    // 💡 React runs your callback and injects its own internal, 
    //    up-to-date `currentState` as the argument.
    currentState = action(currentState); 
  } else {
    // If a direct value is passed, React simply overwrites the state
    currentState = action;
  }
  
  // Schedule a re-render...
}
```

---

## Key Takeaways
* `(prev) => !prev` is a blueprint describing *how* to transform the state.
* React's state setter is designed to execute this blueprint by **injecting the most recent state** as its input.
* Using functional updates is a React best practice whenever the next state depends directly on the previous state.
