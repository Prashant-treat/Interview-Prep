hardest thing to maintain
is consistsy between how to send reponse 
and how you handing it during fetching for frontend 
or backend from database 

ex  Both are valid Express responses, but they return **different JSON structures**. That's why `Array.isArray()` gives different results.

### **1. First approach**

```javascript
res.status(200).json({ success: true, sessions });
```

Response:

```json
{
    "success": true,
    "sessions": [
        {
            "_id": "123",
            "role": "Developer"
        },
        {
            "_id": "456",
            "role": "Designer"
        }
    ]
}
```

Here:

```javascript
Array.isArray(response.data);          // false
Array.isArray(response.data.sessions); // true
```

Therefore, in React:

```javascript
setSessions(response.data.sessions);
```

### **2. Second approach**

```javascript
res.status(200).json(sessions);
```

Response:

```json
[
    {
        "_id": "123",
        "role": "Developer"
    },
    {
        "_id": "456",
        "role": "Designer"
    }
]
```

Here:

```javascript
Array.isArray(response.data); // true
```

Therefore, in React:

```javascript
setSessions(response.data);
```

### **3. Which one should you use?**

I recommend the **first approach**:

```javascript
res.status(200).json({
    success: true,
    sessions
});
```

Why?

- `success` tells the frontend whether the operation succeeded.
- `sessions` contains your actual data.
- You can add other information later, such as `message`, `total`, or pagination details.

### **Remember this concept**

| Backend response                    | Frontend access          |
| ----------------------------------- | ------------------------ |
| `json(sessions)`                    | `response.data`          |
| `json({ sessions })`                | `response.data.sessions` |
| `json({ success, data: sessions })` | `response.data.data`     |

**The key lesson:** The structure you return from your backend determines how you access the data in your frontend.




These 5 concepts are fundamental to React performance optimization. Let's understand each one using your existing `Dashboard` component rather than unrelated examples.

# **1. React.memo — Prevent unnecessary child re-renders**

**Problem:** When a parent component re-renders, its child components are normally evaluated again.

For example:

```javascript
function Dashboard() {
    const [openCreateModal, setOpenCreateModal] = useState(false);

    return (
        <>
            <button onClick={() => setOpenCreateModal(true)}>
                Add New
            </button>

            <SummaryCard role="Frontend Developer" />
        </>
    );
}
```

When you click Add New:

1. `openCreateModal` changes.
2. Dashboard re-renders.
3. SummaryCard is evaluated again.

But the `role` prop hasn't changed.

**Solution: React.memo**

```javascript
const SummaryCard = React.memo(function SummaryCard({ role }) {
    console.log("SummaryCard rendered");

    return <div>{role}</div>;
});

export default SummaryCard;
```

Now React compares the previous and new props.

- If props are unchanged → skips the component render.
- If props change → renders the component again.

**Without React.memo**

Dashboard renders

SummaryCard renders again

**With React.memo**

Dashboard renders

Props unchanged → SummaryCard skips rendering

Important: React.memo uses shallow prop comparison by default. New object, array, or function references count as changed props.

# **2. useCallback — Preserve function references**

**Problem:** Every time a component executes, functions declared inside it are recreated.

Example:

```javascript
function Dashboard() {
    const handleClick = () => {
        console.log("Clicked");
    };

    return <SummaryCard onClick={handleClick} />;
}
```

Every Dashboard render creates a new `handleClick` function.

Even if the function's logic is identical, its reference is different.

**Solution: useCallback**

```javascript
const handleClick = useCallback(() => {
    console.log("Clicked");
}, []);
```

React preserves the function reference between renders while dependencies remain unchanged.

### **Visual comparison**

**Without useCallback**

Render 1

Function A

Render 2

Function B

Different references

**With useCallback**

Render 1

Function A

Render 2

Function A

Same reference, provided dependencies haven't changed

### **In your Dashboard**

```javascript
const fetchAllSessions = useCallback(async () => {
    try {
        const response = await axiosInstance.get(
            API_PATHS.SESSION.GET_ALL
        );

        setSessions(response.data);
    } catch (error) {
        console.error(error);
    }
}, []);
```

One important use case: when passing functions to memoized child components.

# **3. useMemo — Cache calculated values**

**Problem:** Suppose you have a large array and perform an expensive calculation on every render.

```javascript
const totalQuestions = sessions.reduce(
    (total, session) => total + session.questions.length,
    0
);
```

Every time Dashboard renders, this calculation runs again.

**Solution: useMemo**

```javascript
const totalQuestions = useMemo(() => {
    return sessions.reduce(
        (total, session) => total + session.questions.length,
        0
    );
}, [sessions]);
```

Now React recalculates the value only when `sessions` changes.

### **Difference between useMemo and useCallback**

| Hook          | What it preserves    |
| ------------- | -------------------- |
| `useMemo`     | A calculated value   |
| `useCallback` | A function reference |

Remember:

```javascript
// useMemo
const value = useMemo(() => calculate(), [dependency]);

// useCallback
const functionRef = useCallback(() => doSomething(), [dependency]);
```

Don't use useMemo for every calculation. Simple calculations are usually cheap enough to run normally.

# **4. Component splitting — Divide large components into smaller components**

Your Dashboard currently handles several responsibilities:

- Fetching sessions.
- Displaying session cards.
- Opening the create modal.
- Deleting sessions.
- Managing the delete alert.

You can split these responsibilities into separate components.

### **Before**

**Dashboard**

Everything handled in one component

Session Cards

Create Modal

Delete Modal

API Logic

### **After**

**Dashboard**

**SessionList**

Displays cards

**CreateSessionModal**

Creates sessions

**DeleteSessionModal**

Deletes sessions

**useSessions**

Manages API logic

Why is this useful?

Suppose the Create Modal has its own state:

```javascript
function CreateSessionModal() {
    const [formData, setFormData] = useState({});

    return (
        // Form JSX
    );
}
```

When `formData` changes, only the CreateSessionModal needs to re-render, rather than the entire Dashboard.

**Important:** Component splitting alone doesn't guarantee fewer renders. It helps isolate state and responsibilities. Parent renders can still cause child renders unless memoization or other techniques are used.

# **5. Avoiding unnecessary state updates**

This is one of the most important concepts.

Consider:

```javascript
const [count, setCount] = useState(10);

setCount(10);
```

The new value is identical to the current value.

React can bail out of rendering when the new state is `Object.is`-equal to the previous state.

But consider:

```javascript
const [user, setUser] = useState({
    name: "John"
});

setUser({
    name: "John"
});
```

Although the content is identical, this is a new object reference.

React considers it a different state value.

### **In your Dashboard**

Instead of unnecessarily updating state:

```javascript
setOpenDeleteAlert({
    open: false,
    data: null
});
```

Only perform this update when you actually need to close or reset the alert.

Also, avoid storing values that can be calculated from existing state.

For example:

```javascript
const sessionCount = sessions.length;
```

You don't need another `useState` for `sessionCount`.

# **6. Test your understanding**

Let's check whether you've understood these concepts.

**React optimization quiz**

5/5 answered

**1. You want to prevent SummaryCard from rendering when its props haven't changed. Which hook or API should you use?**

useMemo

React.memo

useEffect

**Correct**

React.memo memoizes a component based on its props.

**2. You pass a function to a memoized child. You want to preserve its reference between renders. What should you use?**

useCallback

useMemo

useState

**Correct**

useCallback preserves a function reference while dependencies remain unchanged.

**3. You have an expensive calculation that depends on sessions. Which should you use?**

React.memo

useCallback

useMemo

**Correct**

useMemo caches the calculated value until its dependencies change.

**4. A form has its own frequently changing state. You want to avoid re-rendering the entire Dashboard for every keystroke. What is a good approach?**

Split the form into its own component

Add more useMemo hooks

Use useEffect

**Correct**

Moving local state into a separate component isolates those updates.

**5. You call setCount(10) when count is already 10. What can React do?**

Always re-render the entire app

Bail out of rendering because the state is unchanged

Reload the component

**Correct**

React uses Object.is to determine whether the new state equals the current state.

# **5/5 correct**

Try again

**My recommendation:** Learn these in this order: `React.memo` → `useCallback` → `useMemo` → component splitting → state optimization. Then apply all five to your Dashboard and compare the results using React DevTools Profiler.