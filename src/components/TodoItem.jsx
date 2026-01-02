import { useState } from 'react'
import { Trash2, Edit3, CheckCircle2, Circle, Calendar, Clock, AlertCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
    const [isEditing, setIsEditing] = useState(false)
    const [editText, setEditText] = useState(todo.text)

    const isOverdue = todo.date && !todo.completed && new Date(todo.date) < new Date().setHours(0, 0, 0, 0)

    const handleEdit = () => {
        if (isEditing && editText.trim() && editText !== todo.text) {
            onEdit(todo.id, editText.trim())
        }
        setIsEditing(!isEditing)
    }

    const priorityColors = {
        low: '#22c55e',
        medium: '#f59e0b',
        high: '#ef4444'
    }

    return (
        <motion.li
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
            className={`todo-item ${todo.completed ? 'completed' : ''}`}
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1.25rem',
                borderBottom: '1px solid var(--glass-border)',
                listStyle: 'none'
            }}
        >
            <button
                onClick={() => onToggle(todo.id)}
                style={{ background: 'none', padding: 0, color: todo.completed ? 'var(--success)' : 'var(--text-secondary)' }}
            >
                {todo.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
            </button>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {isEditing ? (
                    <input
                        autoFocus
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onBlur={handleEdit}
                        onKeyDown={(e) => e.key === 'Enter' && handleEdit()}
                        style={{
                            width: '100%',
                            padding: '0.4rem 0.6rem',
                            borderRadius: '8px',
                            border: '2px solid var(--primary)',
                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            color: 'inherit',
                            outline: 'none'
                        }}
                    />
                ) : (
                    <span
                        onDoubleClick={() => setIsEditing(true)}
                        style={{
                            textDecoration: todo.completed ? 'line-through' : 'none',
                            opacity: todo.completed ? 0.5 : 1,
                            cursor: 'text',
                            fontWeight: '600',
                            fontSize: '1.05rem'
                        }}
                    >
                        {todo.text}
                    </span>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
                    {todo.priority && (
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                            fontSize: '0.7rem',
                            textTransform: 'uppercase',
                            fontWeight: '800',
                            color: priorityColors[todo.priority],
                            backgroundColor: `${priorityColors[todo.priority]}15`,
                            padding: '0.2rem 0.5rem',
                            borderRadius: '6px'
                        }}>
                            <AlertCircle size={10} strokeWidth={3} />
                            {todo.priority}
                        </div>
                    )}

                    {todo.date && (
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            fontSize: '0.75rem',
                            color: isOverdue ? 'var(--danger)' : 'var(--text-secondary)',
                            fontWeight: isOverdue ? '700' : '400'
                        }}>
                            <Calendar size={12} />
                            {todo.date}
                        </div>
                    )}

                    {todo.time && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                            <Clock size={12} />
                            {todo.time}
                        </div>
                    )}
                </div>
            </div>

            <div style={{ display: 'flex', gap: '0.25rem' }}>
                <button
                    onClick={handleEdit}
                    style={{ background: 'none', color: 'var(--text-secondary)', padding: '0.5rem' }}
                    className="icon-btn"
                >
                    <Edit3 size={18} />
                </button>
                <button
                    onClick={() => onDelete(todo.id)}
                    style={{ background: 'none', color: 'var(--danger)', opacity: 0.7, padding: '0.5rem' }}
                    className="icon-btn"
                >
                    <Trash2 size={18} />
                </button>
            </div>
        </motion.li>
    )
}

export default TodoItem
