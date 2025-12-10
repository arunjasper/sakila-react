import './card.css'
import { type ReactNode } from 'react';

interface CardProps {
    children: ReactNode
}

function Card(props: CardProps) {
    return (
        <div className="card">
            <div className="card-front">
                {props.children}
            </div>
        </div>
    )
}
export default Card



