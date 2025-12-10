import { useEffect, useState } from "react";
import { Api } from "../../../../utils/api";
import { useParams } from "react-router-dom";
import type { IFilm } from "../../../../models/film";

function Film() {
    const [film, setFilm] = useState<IFilm|undefined>(undefined);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const apiUrl = Api.moviesUrl;

    const { id } = useParams();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`${apiUrl}/${id}`);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const result = await response.json();
                setFilm(result);
                setError('');
            } catch (error: unknown) {
                if (error instanceof Error)
                    setError(error.message);
                else
                    setError('An unknown error occurred')
                setFilm(undefined);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div className="d-flex-center">
            <div className="f box-shadow border-radius p-2 mt-1 w-50">
                <h2> Movie</h2>
                <div>
                    <h3>{film?.title}</h3>
                    <p>{film?.description}</p>
                    <p><strong>Release Year:</strong> {film?.releaseYear}</p>
                    <p><strong>Language ID:</strong> {film?.languageId}</p>
                    <p><strong>Rental Duration:</strong> {film?.rentalDuration} days</p>
                    <p><strong>Rental Rate:</strong> ${film?.rentalRate}</p>
                    <p><strong>Length:</strong> {film?.length} minutes</p>
                    <p><strong>Replacement Cost:</strong> ${film?.replacementCost}</p>
                    <p><strong>Rating:</strong> {film?.rating}</p>
                    <p><strong>Special Features:</strong> {film?.specialFeatures}</p>
                </div>
            </div>
        </div>
    )
}
export default Film