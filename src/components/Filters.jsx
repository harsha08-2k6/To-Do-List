import { motion } from 'framer-motion'

function Filters({ current, onFilterChange }) {
    const options = ['all', 'active', 'completed']

    return (
        <div className="filters" style={{ display: 'flex', gap: '0.4rem', backgroundColor: 'rgba(0,0,0,0.05)', padding: '0.3rem', borderRadius: '14px' }}>
            {options.map(opt => (
                <button
                    key={opt}
                    onClick={() => onFilterChange(opt)}
                    style={{
                        padding: '0.4rem 0.8rem',
                        textTransform: 'capitalize',
                        backgroundColor: current === opt ? 'var(--primary)' : 'transparent',
                        color: current === opt ? 'white' : 'var(--text-secondary)',
                        fontSize: '0.8rem',
                        borderRadius: '10px',
                        boxShadow: current === opt ? '0 2px 8px var(--primary-glow)' : 'none'
                    }}
                >
                    {opt}
                </button>
            ))}
        </div>
    )
}

export default Filters
