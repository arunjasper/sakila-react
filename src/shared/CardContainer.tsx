import type { ReactNode } from 'react'
import './cardcontainer.css'

interface CardProps {
    children: ReactNode
}

function CardContainer(props: CardProps) {
    return (
        <div className="card-container">
            {props.children}
        </div>
    )
}
export default CardContainer



