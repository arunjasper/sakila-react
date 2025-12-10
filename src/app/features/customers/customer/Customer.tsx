import { useEffect, useState } from "react";
import { Api } from "../../../../utils/api";
import { useParams } from "react-router-dom";
import type { ICustomer } from "../../../../models/customer";
import Rental from "../../rental/Rental";

function Customer() {
    const [customer, setCustomer] = useState<ICustomer | undefined>(undefined);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const apiUrl = Api.customersUrl;

    const { id } = useParams();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`${apiUrl}/${id}`);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const result = await response.json();
                setCustomer(result);
                setError('');
            } catch (error: unknown) {
                if (error instanceof Error)
                    setError(error.message);
                else
                    setError('An unknown error occurred')
                setCustomer(undefined);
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
                <div className="detail">
                    <h2>Customer Detail</h2>
                    <p><strong>First Name:</strong> {customer?.firstName}</p>
                    <p><strong>Last Name:</strong> {customer?.lastName}</p>
                    <p><strong>Customer ID:</strong> {customer?.customerId}</p>
                    <p><strong>Email:</strong> {customer?.email}</p>
                    <p><strong>Active:</strong> {customer?.active ? 'Yes' : 'No'}</p>
                    <p><strong>Address:</strong> </p>
                    <span>
                        <ul className="address">
                            <li key='address1'>{customer?.address?.address}</li>
                            <li key='address2'>{customer?.address?.district}</li>
                            <li key='city'>{customer?.address?.city}</li>
                            <li key='postal'>Postal Code: {customer?.address?.postalCode}</li>
                            <li key='phone'>Phone: {customer?.address?.phone}</li>
                        </ul>
                    </span>
                </div>
                <div>
                  <Rental id={customer?.customerId} />
                </div>
            </div>
        </div>
    )
}
export default Customer