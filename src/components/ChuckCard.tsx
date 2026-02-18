import React from "react";
import type { Joke } from "../types";

interface Props {
    joke: Joke;
}

const ChuckCard: React.FC<Props> = ({ joke }) => {
    return (
        <div
            style={{
                textAlign: "center",
                margin: "2rem",
                padding: "2rem",
                borderRadius: "1rem",
                boxShadow: "0 0 10px rgba(0,0,0,0.1)",
                background: "#3c3b3b",
            }}>
            <img src={joke.icon_url} alt="icon" style={{ width: "150px", marginBottom: "1rem" }} />
            <p>{joke.value}</p>
        </div>
    );
};

export default ChuckCard;
