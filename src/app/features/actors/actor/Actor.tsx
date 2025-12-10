import { useState, useEffect } from 'react';
import { Api } from '../../../../utils/api';
import { useParams } from 'react-router-dom';
import type { IFilm } from '../../../../models/film';

function Actor() {
    const [films, setFilms] = useState<IFilm[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const apiUrl = Api.filmActorsUrl

    const { id } = useParams();

    const { firstName, lastName } = { firstName: '', lastName: '' }

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`${apiUrl}/${id}`);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const result = await response.json();
                setFilms(result);
                setError('');
            } catch (error: unknown) {
                if (error instanceof Error)
                    setError(error.message);
                else
                    setError('An unknown error occurred')
                setFilms([]);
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
            <div className="mft-1">
                <h2>Movies list for {firstName + " " + lastName}</h2>

                <table className="styled-table">
                    <thead>
                        <tr>
                            <th>Movie</th>
                            <th>Rating</th>
                            <th>Release Year</th>
                            <th>Language</th>
                            <th>Special Features</th>
                        </tr>
                    </thead>
                    <tbody>
                        {films.map(film => (
                            <tr key={film.filmId}>
                                <td>{film.title}</td>
                                <td>{film.rating}</td>
                                <td> {film.releaseYear}</td>
                                <td>{film.language}</td>
                                <td>{film.specialFeatures}</td>
                            </tr>)
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
export default Actor