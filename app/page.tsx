import Link from 'next/link'
import Navigation from '@/components/Navigation'

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <section className="hero">
          <div className="container">
            <h1>Welcome to EventConnect</h1>
            <p>Connecting Communities Through Events and Volunteerism</p>
          </div>
        </section>

        <section className="container mt-4 mb-4">
          <div className="grid">
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">📅 Event Registration</h2>
              </div>
              <div className="card-content">
                <p>Browse and register for upcoming community events. Create memorable experiences and connect with your community.</p>
                <Link href="/events">
                  <button className="btn btn-primary" style={{ marginTop: '1rem' }}>
                    View Events
                  </button>
                </Link>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h2 className="card-title">🤝 Volunteer Management</h2>
              </div>
              <div className="card-content">
                <p>Join our volunteer network and make a difference. Connect with opportunities that match your skills and availability.</p>
                <Link href="/volunteers">
                  <button className="btn btn-primary" style={{ marginTop: '1rem' }}>
                    Join as Volunteer
                  </button>
                </Link>
              </div>
            </div>
          </div>

          <div className="card" style={{ marginTop: '2rem' }}>
            <h2 className="card-title">About EventConnect</h2>
            <div className="card-content">
              <p style={{ marginBottom: '1rem' }}>
                EventConnect is a full-stack web application designed to streamline event management and volunteer coordination. 
                Built with modern technologies including Next.js and Supabase, it provides a seamless experience for both event 
                organizers and volunteers.
              </p>
              <h3 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Key Features:</h3>
              <ul style={{ marginLeft: '1.5rem', lineHeight: '1.8' }}>
                <li>Create, update, and manage events</li>
                <li>Volunteer registration and profile management</li>
                <li>Real-time data synchronization with Supabase</li>
                <li>Responsive and intuitive user interface</li>
                <li>Docker-ready for easy deployment</li>
                <li>Kubernetes-compatible for cloud deployment</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
