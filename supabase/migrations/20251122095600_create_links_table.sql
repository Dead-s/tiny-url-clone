/*
  # Create TinyLink URL Shortener Schema

  1. New Tables
    - `links`
      - `id` (uuid, primary key) - Unique identifier for each link
      - `code` (text, unique, not null) - Short code for the URL (6-8 alphanumeric characters)
      - `target_url` (text, not null) - Original long URL to redirect to
      - `total_clicks` (integer, default 0) - Counter for number of times link was accessed
      - `last_clicked_at` (timestamptz, nullable) - Timestamp of last click
      - `created_at` (timestamptz, default now()) - Timestamp of link creation
      - `updated_at` (timestamptz, default now()) - Timestamp of last update

  2. Security
    - Enable RLS on `links` table
    - Add policy for public read access (anyone can view links)
    - Add policy for public insert access (anyone can create links)
    - Add policy for public update access (for click tracking)
    - Add policy for public delete access (anyone can delete links)

  3. Indexes
    - Unique index on `code` for fast lookups and uniqueness enforcement
    - Index on `created_at` for sorting

  4. Notes
    - This is a public application without user authentication
    - All operations are publicly accessible
    - The `code` field enforces global uniqueness
*/

CREATE TABLE IF NOT EXISTS links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  target_url text NOT NULL,
  total_clicks integer DEFAULT 0 NOT NULL,
  last_clicked_at timestamptz,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT code_format CHECK (code ~ '^[A-Za-z0-9]{6,8}$'),
  CONSTRAINT valid_url CHECK (target_url ~ '^https?://')
);

ALTER TABLE links ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view links"
  ON links
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can create links"
  ON links
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can update links for click tracking"
  ON links
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete links"
  ON links
  FOR DELETE
  TO anon
  USING (true);

CREATE INDEX IF NOT EXISTS links_code_idx ON links(code);
CREATE INDEX IF NOT EXISTS links_created_at_idx ON links(created_at DESC);