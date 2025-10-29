-- EventConnect Database Schema
-- Run this in your Supabase SQL Editor

-- Create Events Table
CREATE TABLE IF NOT EXISTS events (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  date TIMESTAMP NOT NULL,
  location VARCHAR(255) NOT NULL,
  max_participants INTEGER NOT NULL DEFAULT 50,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Create Volunteers Table
CREATE TABLE IF NOT EXISTS volunteers (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(50) NOT NULL,
  skills TEXT NOT NULL,
  available BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Enable Row Level Security (Optional - for production)
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE volunteers ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public access (for demo purposes)
CREATE POLICY "Allow public read access on events" ON events FOR SELECT USING (true);
CREATE POLICY "Allow public insert access on events" ON events FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update access on events" ON events FOR UPDATE USING (true);
CREATE POLICY "Allow public delete access on events" ON events FOR DELETE USING (true);

CREATE POLICY "Allow public read access on volunteers" ON volunteers FOR SELECT USING (true);
CREATE POLICY "Allow public insert access on volunteers" ON volunteers FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update access on volunteers" ON volunteers FOR UPDATE USING (true);
CREATE POLICY "Allow public delete access on volunteers" ON volunteers FOR DELETE USING (true);

-- Insert sample data for testing
INSERT INTO events (title, description, date, location, max_participants) VALUES
  ('Community Cleanup Drive', 'Join us for a neighborhood cleanup initiative', '2025-11-15 09:00:00', 'Central Park', 30),
  ('Tech Workshop', 'Learn about modern web development', '2025-11-20 14:00:00', 'Tech Hub Downtown', 50),
  ('Charity Fundraiser', 'Annual charity gala event', '2025-12-05 18:00:00', 'Grand Hotel', 100);

INSERT INTO volunteers (name, email, phone, skills, available) VALUES
  ('John Doe', 'john.doe@example.com', '+1-555-0101', 'Event Planning, Leadership', true),
  ('Jane Smith', 'jane.smith@example.com', '+1-555-0102', 'First Aid, Communication', true),
  ('Mike Johnson', 'mike.j@example.com', '+1-555-0103', 'IT Support, Photography', false);
