import { useState } from 'react'
import { Plus, Calendar, Clock, AlertCircle } from 'lucide-react'
import { motion } from 'framer-motion'

function TodoInput({ onAdd }) {
    const [text, setText] = useState('')
    const [date, setDate] = useState('')
    const [time, setTime] = useState('')
    const [priority, setPriority] = useState('medium')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (text.trim()) {
            onAdd(text.trim(), date, time, priority)
            setText('')
            setDate('')
            setTime('')
            setPriority('medium')
        }
    }

    return (
        <motion.form
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="todo-input-form"
            onSubmit={handleSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
        >
            <div style={{ position: 'relative' }}>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="What needs to be done?"
                    required
                    style={{
                        width: '100%',
                        padding: '1rem 1.25rem',
                        borderRadius: '16px',
                        border: '1px solid var(--glass-border)',
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        color: 'inherit',
                        outline: 'none',
                        fontSize: '1.1rem'
                    }}
                />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: '0.5rem 0.75rem', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                    <Calendar size={16} color="var(--text-secondary)" />
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        style={{ border: 'none', background: 'transparent', color: 'inherit', outline: 'none', fontSize: '0.85rem' }}
                    />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: '0.5rem 0.75rem', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                    <Clock size={16} color="var(--text-secondary)" />
                    <input
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        style={{ border: 'none', background: 'transparent', color: 'inherit', outline: 'none', fontSize: '0.85rem' }}
                    />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: '0.5rem 0.75rem', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                    <AlertCircle size={16} color="var(--text-secondary)" />
                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                        style={{ border: 'none', background: 'transparent', color: 'inherit', outline: 'none', fontSize: '0.85rem', cursor: 'pointer' }}
                    >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>

                <button
                    type="submit"
                    style={{
                        marginLeft: 'auto',
                        padding: '0.75rem 1.5rem',
                        backgroundColor: 'var(--primary)',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        boxShadow: '0 4px 12px var(--primary-glow)'
                    }}
                >
                    <Plus size={20} />
                    Add Task
                </button>
            </div>
        </motion.form>
    )
}

export default TodoInput
