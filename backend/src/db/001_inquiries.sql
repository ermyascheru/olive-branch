CREATE TABLE IF NOT EXISTS inquiries (
 id uuid PRIMARY KEY,
 name varchar(120) NOT NULL CHECK(length(trim(name))>0),
 email varchar(254) NOT NULL CHECK(position('@' in email)>1),
 company varchar(120) NOT NULL DEFAULT '',
 service varchar(120) NOT NULL CHECK(length(trim(service))>0),
 budget varchar(120) NOT NULL DEFAULT '',
 message varchar(4000) NOT NULL CHECK(length(trim(message))>0),
 status text NOT NULL DEFAULT 'new' CHECK(status IN ('new','contacted','closed')),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS inquiry_created_at ON inquiries(created_at);
