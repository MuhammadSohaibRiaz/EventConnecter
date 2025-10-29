'use client'

import { useState, useEffect } from 'react'
import Navigation from '@/components/Navigation'
import { Volunteer } from '@/lib/supabase'

export default function VolunteersPage() {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingVolunteer, setEditingVolunteer] = useState<Volunteer | null>(null)
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    skills: '',
    available: true,
  })

  useEffect(() => {
    fetchVolunteers()
  }, [])

  const fetchVolunteers = async () => {
    try {
      const response = await fetch('/api/volunteers')
      const result = await response.json()
      
      if (result.success) {
        setVolunteers(result.data || [])
      } else {
        setError(result.error || 'Failed to fetch volunteers')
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
      const url = editingVolunteer ? `/api/volunteers/${editingVolunteer.id}` : '/api/volunteers'
      const method = editingVolunteer ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      
      const result = await response.json()
      
      if (result.success) {
        setSuccess(editingVolunteer ? 'Volunteer updated successfully!' : 'Volunteer registered successfully!')
        setShowForm(false)
        setEditingVolunteer(null)
        resetForm()
        fetchVolunteers()
      } else {
        setError(result.error || 'Operation failed')
      }
    } catch (err: any) {
      setError('Error connecting to server')
    }
  }

  const handleEdit = (volunteer: Volunteer) => {
    setEditingVolunteer(volunteer)
    setFormData({
      name: volunteer.name,
      email: volunteer.email,
      phone: volunteer.phone,
      skills: volunteer.skills,
      available: volunteer.available,
    })
    setShowForm(true)
    setError('')
    setSuccess('')
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to remove this volunteer?')) return

    try {
      const response = await fetch(`/api/volunteers/${id}`, {
        method: 'DELETE',
      })
      
      const result = await response.json()
      
      if (result.success) {
        setSuccess('Volunteer removed successfully!')
        fetchVolunteers()
      } else {
        setError(result.error || 'Delete failed')
      }
    } catch (err: any) {
      setError('Error connecting to server')
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      skills: '',
      available: true,
    })
    setEditingVolunteer(null)
  }

  return (
    <>
      <Navigation />
      <main className="container mt-4 mb-4">
        <div className="flex-between mb-4">
          <h1 style={{ fontSize: '2rem', fontWeight: '700' }}>Volunteers</h1>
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
            {showForm ? 'Cancel' : '+ Register Volunteer'}
          </button>
        </div>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        {showForm && (
          <form className="form mb-4" onSubmit={handleSubmit}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: '600' }}>
              {editingVolunteer ? 'Edit Volunteer' : 'Register as Volunteer'}
            </h2>
            
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                className="form-input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email *</label>
              <input
                type="email"
                className="form-input"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number *</label>
              <input
                type="tel"
                className="form-input"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1-555-0100"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Skills (comma-separated) *</label>
              <textarea
                className="form-textarea"
                value={formData.skills}
                onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                placeholder="e.g., Event Planning, First Aid, Photography"
                required
                style={{ minHeight: '80px' }}
              />
            </div>

            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={formData.available}
                  onChange={(e) => setFormData({ ...formData, available: e.target.checked })}
                  style={{ width: '1.25rem', height: '1.25rem' }}
                />
                <span className="form-label" style={{ marginBottom: 0 }}>Available for volunteering</span>
              </label>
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
                {editingVolunteer ? 'Update Volunteer' : 'Register'}
              </button>
            </div>
          </form>
        )}

        {loading ? (
          <div className="loading">Loading volunteers...</div>
        ) : volunteers.length === 0 ? (
          <div className="card text-center">
            <p style={{ color: 'var(--text-muted)' }}>No volunteers registered yet. Be the first to join!</p>
          </div>
        ) : (
          <div className="grid">
            {volunteers.map((volunteer) => (
              <div key={volunteer.id} className="card">
                <div className="card-header">
                  <div>
                    <h3 className="card-title">{volunteer.name}</h3>
                    <span className={volunteer.available ? 'badge badge-success' : 'badge badge-danger'}>
                      {volunteer.available ? 'Available' : 'Unavailable'}
                    </span>
                  </div>
                </div>
                <div className="card-content">
                  <p style={{ marginBottom: '0.5rem' }}>
                    <strong>📧 Email:</strong> {volunteer.email}
                  </p>
                  <p style={{ marginBottom: '0.5rem' }}>
                    <strong>📞 Phone:</strong> {volunteer.phone}
                  </p>
                  <p style={{ marginBottom: '1rem' }}>
                    <strong>🎯 Skills:</strong> {volunteer.skills}
                  </p>
                  <div className="flex gap-2">
                    <button
                      className="btn btn-primary"
                      onClick={() => handleEdit(volunteer)}
                      style={{ flex: 1 }}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(volunteer.id!)}
                      style={{ flex: 1 }}
                    >
                      Remove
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
