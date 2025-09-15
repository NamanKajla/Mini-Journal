import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Journal() {
    const [entries, setEntries] = useState([]);
    const navigate = useNavigate();

    const fetchEntries = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await axios.get("http://localhost:4000/entries", {
                headers: { Authorization: token }
            });
            setEntries(res.data);
        } catch (err) {
            alert("Please login first");
            navigate("/login");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this entry?")) {
            return;
        }
        try {
            const token = localStorage.getItem("token");
            await axios.delete(`http://localhost:4000/entries/${id}`, {
                headers: { Authorization: token }
            });
            alert("Entry deleted");
            fetchEntries();
        } catch (err) {
            alert("Error deleting entry");
        }
    };

    useEffect(() => {
        fetchEntries();
    }, []);

    return (
        <div>
            <h2>My Journal</h2>
            <Link to="/editor">Add New Entry</Link>
            <div>
                {entries.map(e => (
                    <div key={e.id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
                        <h4>{new Date(e.date).toLocaleDateString()}</h4>
                        <p>{e.content}</p>
                        <Link to={`/editor/${e.id}`}>Edit</Link>{" "}
                        <button onClick={() => handleDelete(e.id)}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Journal;
