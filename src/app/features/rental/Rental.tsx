import { useState, useEffect } from 'react';
import { Api } from '../../../utils/api';
import type { IRental } from '../../../models/rental';

function Rental(props: any) {
    const [rentals, setRentals] = useState<IRental[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const apiUrl = Api.customerRentalUrl

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`${apiUrl}/${props.id}`);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const result = await response.json();
                setRentals(result);
                setError('');
            } catch (error: unknown) {
                if (error instanceof Error)
                    setError(error.message);
                else
                    setError('An unknown error occurred')
                setRentals([]);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [props.id]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;
    return (
        <div className="d-flex-center">
            <div className="mft-1">
                <h2>Rental Detail</h2>
                <table className="styled-table">
                    <thead>
                        <tr>
                            <th>Rental Id</th>
                            <th>Movie</th>
                            <th>Rental Date</th>
                            <th>Return Date</th>
                            <th>Staff Name</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rentals.map(rental => (
                            <tr key={rental.rentalId}>
                                <td>{rental.rentalId}</td>
                                <td>{rental.title}</td>
                                <td>{rental.rentalDate.toString()}</td>
                                <td>{rental.returnDate?.toString()}</td>
                                <td>{rental.staffFirstName + " " + rental.staffLastName}</td>
                            </tr>)
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
export default Rental