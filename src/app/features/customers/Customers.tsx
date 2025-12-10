import { useNavigate } from "react-router-dom"
import { Api } from "../../../utils/api";
import { useEffect, useState } from "react";
import Pagination from "../../../shared/Pagination";
import type { ICustomer } from "../../../models/customer";

function Customers() {
    const navigate = useNavigate();
    const [customers, setCustomers] = useState<ICustomer[]>([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [page, setPage] = useState(1);
    const apiUrl = Api.customersUrl;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`${apiUrl}?page=${page}`);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const result = await response.json();
                setCustomers(result.data);
                setTotal(result.totalPages)
                setError('');
            } catch (error: unknown) {
                if (error instanceof Error)
                    setError(error.message);
                else
                    setError('An unknown error occurred')
                setCustomers([]);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [page]);

    const handlePageChange = (value: number) => {
        setPage(value);
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div className="d-flex-center">
            <div>
                <h2>Customers</h2>
                <table className="styled-table">
                    <thead>
                        <tr>
                            <th>Customer Id</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Email</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            customers.map((customer) => (
                                <tr key={customer.customerId}>
                                    <td>{customer.customerId}</td>
                                    <td>{customer.firstName}</td>
                                    <td>{customer.lastName}</td>
                                    <td>{customer.email}</td>
                                    <td><a className="button" onClick={() => navigate('/customers/' + customer.customerId)}>View</a></td>
                                </tr>
                            ))}
                        <tr>
                            <td colSpan={5}>
                                <Pagination total={total} currentPage={page} onPageChange={handlePageChange} />
                            </td>
                        </tr>
                    </tbody>
                </table>

            </div>
        </div>
    )
}
export default Customers