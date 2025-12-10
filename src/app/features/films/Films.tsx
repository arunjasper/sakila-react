import { useState, useEffect } from 'react';
import CardContainer from '../../../shared/CardContainer';
import FlipCard from '../../../shared/FlipCard';
import Pagination from '../../../shared/Pagination';
import type { IFilm } from '../../../models/film';
import { Api } from '../../../utils/api';
import { useNavigate } from 'react-router-dom';

function Films() {
    const navigate = useNavigate();
    const [films, setFilms] = useState<IFilm[]>([]);
    const [loading, setLoading] = useState(true);
    const [total, setTotal] = useState(0);
    const [error, setError] = useState('');
    const [page, setPage] = useState(1);
    const apiUrl = Api.moviesUrl

    const handlePageChange = (value: number) => {
        setPage(value);
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`${apiUrl}?page=${page}`);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const result = await response.json();
                setFilms(result.data);
                setTotal(result.totalPages)
                setError('');
            } catch (error: unknown) {
                if(error instanceof Error)
                setError(error.message);
            else
                setError('An unknown error occurred')
                setFilms([]);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [page]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div className="mt-1">
            <h1 className="align-center">Movies</h1>
            <CardContainer>
                {films.map((film: IFilm) =>
                    <FlipCard key={film.filmId}
                        front={<div className="p-1">
                            <h3>{film.title}</h3>
                            <br />
                            <span className="label">Rating:</span><span className="field"> {film.rating}</span> <br /><br />
                            <span className="label">Release Year:</span><span className="field">{film.releaseYear}</span>
                        </div>}
                        back={<div className="p-1 card-host" >
                            <p>{film.description}</p>
                            <div className="button-wrapper">
                                <button className='button-a' onClick={() => navigate('/movies/' + film.filmId)}>View Details</button>
                            </div>
                        </div>
                        }
                    />
                )}
            </CardContainer>
            <Pagination total={total} currentPage={page} onPageChange={handlePageChange} />
        </div>
    )
}

export default Films

