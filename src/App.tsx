import React, { useState, useEffect } from "react";
import ChuckCard from "./components/ChuckCard";
import type { Joke } from "./types";

const App: React.FC = () => {
    const [jokes, setJokes] = useState<Joke[]>([]);

    const fetchJoke = async () => {
        try {
            const res = await fetch("https://api.chucknorris.io/jokes/random");
            const data: Joke = await res.json();
            const newJokes = [data, ...jokes].slice(0, 5);
            setJokes(newJokes);
            localStorage.setItem("chuckJokes", JSON.stringify(newJokes));
        } catch (e) {
            console.log("Offline eller fel", e);
            const saved = JSON.parse(localStorage.getItem("chuckJokes") || "[]");
            setJokes(saved);
        }
    };

    useEffect(() => {
        const loadJokes = async () => {
            const saved: Joke[] = JSON.parse(localStorage.getItem("chuckJokes") || "[]");
            if (saved.length >= 5) {
                setJokes(saved);
            } else {
                const fetched: Joke[] = [];
                for (let i = 0; i < 5; i++) {
                    try {
                        const res = await fetch("https://api.chucknorris.io/jokes/random");
                        const data: Joke = await res.json();
                        fetched.push(data);
                    } catch {
                        break;
                    }
                }
                const allJokes = [...fetched, ...saved].slice(0, 5);
                setJokes(allJokes);
                localStorage.setItem("chuckJokes", JSON.stringify(allJokes));
            }
        };
        loadJokes();
    }, []);

    return (
        <div>
            {jokes[0] && <ChuckCard joke={jokes[0]} />}
            <div style={{ textAlign: "center" }}>
                <button
                    onClick={fetchJoke}
                    style={{ padding: "1rem", fontSize: "1rem", marginTop: "1rem" }}>
                    Nytt skämt
                </button>
            </div>
        </div>
    );
};

export default App;
