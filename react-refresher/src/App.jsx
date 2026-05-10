import { useEffect, useState } from "react"

const App = () => {

    const [darkMode, setDarkMode] = useState(true);
    const [count, setCount] = useState(0);

    const onToggleTheme = () => {
        setDarkMode(!darkMode)
    }

    useEffect(() => {
        console.log("The Count is Changed")
    },[count])

    return(
        <div style={{
            height: "100vh",
            backgroundColor: darkMode ? "#121212" : "#ffff",
            color: darkMode ? "#ffffff" : "#000000",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            transition: "0.3s"
        }}>
            <h1> {darkMode ? "Toggle to Light Mode 💡" : "Toggle to Dark Mode 🌚"} </h1>
            <button onClick={onToggleTheme}>Toggle Dark Mode</button>

            <div style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: darkMode ? "#ffffff" : "#000000",
                flexDirection: "column"
            }}>
                <h1>{count}</h1>
                
                <button onClick={() => setCount(count + 1)}> Increment the Count </button>
                <button onClick={() => setCount (count - 1)}> Decrement the Count </button>
            </div>
        </div>
    )
}
export default App