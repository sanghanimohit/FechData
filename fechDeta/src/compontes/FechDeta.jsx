import React, { useState, useEffect } from 'react'

const FechDeta = () => {
    const [data, setData] = useState(null);
    const [loading, setloading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {


        const fetchData = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/posts');
                console.log("response", response);

                if (!response.ok) {
                    throw new Error("failed to fetch data");
                }

                const result = await response.json();
                setData(result);
            } catch (err) {
                setError(err.message);
            } finally {
                setloading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <p>loading...</p>;
    if (error) return <p>Errore:{error}</p>;
    return (
        <div>
            <h1>fetchData</h1>
           <ul>
            {data &&data.map(post=>(
                <ul>
                    <li>{post.userId}</li>
                    <li key={post.id}>{post.title}</li>
                </ul>

            ))}
           </ul>
        </div>
    );
}

export default FechDeta;