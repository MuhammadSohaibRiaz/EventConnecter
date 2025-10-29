'use client'

import { useState, useEffect } from 'react'
import Navigation from '@/components/Navigation'
import { Event } from '@/lib/supabase'

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingEvent, setEditingEvent] = useState<Event | null>(null)
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    max_participants: 50,
  })

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const response = await fetch('/api/events')
      const result = await response.json()
      
      if (result.success) {
        setEvents(result.data || [])
      } else {
        setError(result.error || 'Failed to fetch events')
      }
    } catch (err: any) {
      setError('Error connecting to server')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    try {
      const url = editingEvent ? `/api/events/${editingEvent.id}` : '/api/events'
      const method = editingEvent ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      
      const result = await response.json()
      
      if (result.success) {
        setSuccess(editingEvent ? 'Event updated successfully!' : 'Event created successfully!')
        setShowForm(false)
        setEditingEvent(null)
        resetForm()
        fetchEvents()
      } else {
        setError(result.error || 'Operation failed')
      }
    } catch (err: any) {
      setError('Error connecting to server')
    }
  }

  const handleEdit = (event: Event) => {
    setEditingEvent(event)
    setFormData({
      title: event.title,
      description: event.description,
      date: event.date.split('T')[0],
      location: event.location,
      max_participants: event.max_participants,
    })
    setShowForm(true)
    setError('')
    setSuccess('')
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this event?')) return

    try {
      const response = await fetch(`/api/events/${id}`, {
        method: 'DELETE',
      })
      
      const result = await response.json()
      
      if (result.success) {
        setSuccess('Event deleted successfully!')
        fetchEvents()
      } else {
        setError(result.error || 'Delete failed')
      }
    } catch (err: any) {
      setError('Error connecting to server')
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      date: '',
      location: '',
      max_participants: 50,
    })
    setEditingEvent(null)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <>
      <Navigation />
      <main className="container mt-4 mb-4">
        <div className="flex-between mb-4">
          <h1 style={{ fontSize: '2rem', fontWeight: '700' }}>Events</h1>
          <button
            className="btn btn-primary"
            onClick={() => {
              setShowForm(!showForm)
              if (showForm) {
                resetForm()
                setError('')
                setSuccess('')
              }
            }}
          >
            {showForm ? 'Cancel' : '+ Add Event'}
          </button>
        </div>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        {showForm && (
          <form className="form mb-4" onSubmit={handleSubmit}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: '600' }}>
              {editingEvent ? 'Edit Event' : 'Create New Event'}
            </h2>
            
            <div className="form-group">
              <label className="form-label">Event Title *</label>
              <input
                type="text"
                className="form-input"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Description *</label>
              <textarea
                className="form-textarea"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Date & Time *</label>
              <input
                type="datetime-local"
                className="form-input"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Location *</label>
              <input
                type="text"
                className="form-input"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Max Participants *</label>
              <input
                type="number"
                className="form-input"
                value={formData.max_participants}
                onChange={(e) => setFormData({ ...formData, max_participants: parseInt(e.target.value) })}
                min="1"
                required
              />
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowForm(false)
                  resetForm()
                  setError('')
                }}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-success">
                {editingEvent ? 'Update Event' : 'Create Event'}
              </button>
            </div>
          </form>
        )}

        {loading ? (
          <div className="loading">Loading events...</div>
        ) : events.length === 0 ? (
          <div className="card text-center">
            <p style={{ color: 'var(--text-muted)' }}>No events found. Create your first event!</p>
          </div>
        ) : (
          <div className="grid">
            {events.map((event) => (
              <div key={event.id} className="card">
                <div className="card-header">
                  <div>
                    <h3 className="card-title">{event.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                      📍 {event.location}
                    </p>
                  </div>
                </div>
                <div className="card-content">
                  <p style={{ marginBottom: '1rem' }}>{event.description}</p>
                  <p style={{ marginBottom: '0.5rem' }}>
                    <strong>Date:</strong> {formatDate(event.date)}
                  </p>
                  <p style={{ marginBottom: '1rem' }}>
                    <strong>Capacity:</strong> {event.max_participants} participants
                  </p>
                  <div className="flex gap-2">
                    <button
                      className="btn btn-primary"
                      onClick={() => handleEdit(event)}
                      style={{ flex: 1 }}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(event.id!)}
                      style={{ flex: 1 }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  )
}
