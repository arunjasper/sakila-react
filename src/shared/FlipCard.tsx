
import './flipcard.css'

interface FlipCardProps {
    key : number;
    front: React.ReactNode;
    back: React.ReactNode;
}

function FlipCard({ front, back}: FlipCardProps) {
    return (
        <div className="flip-card">
            <div className="flip-card-inner">
                <div className="flip-card-front">
                    {front}
                </div>
                <div className="flip-card-back">
                    {back}
                </div>
            </div>
        </div>
    )
}
export default FlipCard



