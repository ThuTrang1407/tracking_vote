import './MaintenancePage.css'

const TEXT = 'See you...'

export default function MaintenancePage() {
    return (
        <div className="maintenance-page">
            <div>
                <div className="maintenance-title">
                    {TEXT.split('').map((char, index) => (
                        <span
                            key={index}
                            className="maintenance-letter"
                            style={{
                                animationDelay: `${index * 0.08}s`,
                            }}
                        >
                            {char === ' ' ? ' ' : char}
                        </span>
                    ))}
                </div>

                <div className="maintenance-subtext">Site is under maintenance mode.</div>
            </div>
        </div>
    )
}
