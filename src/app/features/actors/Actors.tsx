import { useState, useEffect } from 'react';
import CardContainer from '../../../shared/CardContainer';
import Card from '../../../shared/Card';
import Pagination from '../../../shared/Pagination';
import { Api } from '../../../utils/api';
import { useNavigate } from 'react-router-dom';
import type { IActor } from '../../../models/actor';

function Actors() {
    const navigate = useNavigate();
    const [actors, setActors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [total, setTotal] = useState(0);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const apiUrl = Api.actorsUrl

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
                setActors(result.data);
                setTotal(result.totalPages)
                setError(null);
            } catch (error: any) {
                setError(error.message);
                setActors([]);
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
                {actors.map((actor: IActor) =>
                    <Card key={actor.actorId}>
                        <div className="p-1 card-host">
                            <h3>{actor.actorFirstName + " " + actor.actorLastName}</h3>
                            <div className="button-wrapper">
                                <button className='button-a' onClick={() => navigate('/actors/' + actor.actorId)}>View Details</button>
                            </div>
                        </div>
                    </Card>
                )}
            </CardContainer>
            <Pagination total={total} currentPage={page} onPageChange={handlePageChange} />
        </div>
    )
}

export default Actors

