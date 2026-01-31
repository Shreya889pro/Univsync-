-- Demo seed data for Univsync

insert into profiles (id, full_name, avatar_url, bio, sync_points) values
  (gen_random_uuid(), 'Sarah Chen', 'https://i.pravatar.cc/80?u=sarah', 'Top mock test scorer', 2840),
  (gen_random_uuid(), 'Michael Ross', 'https://i.pravatar.cc/80?u=michael', 'Project Ninja', 2615),
  (gen_random_uuid(), 'Priya Das', 'https://i.pravatar.cc/80?u=priya', 'Top Contributor', 2490);

insert into projects (title, description, sync_score, repo_url, live_url) values
  ('NeuralNet Portfolio Engine', 'An AI-powered portfolio generator using React and TensorFlow.js.', 94, 'https://github.com/example/neuralnet', ''),
  ('DevPulse Health Monitor', 'Real-time monitoring tool for developer productivity.', 88, 'https://github.com/example/devpulse', '');

insert into tests (title, duration, difficulty) values
  ('FAANG Prep: Algorithms', 90, 'Advanced'),
  ('Cloud Architecture Hub', 45, 'Intermediate');

insert into events (title, description, starts_at, ends_at, location) values
  ('Database Viva', 'Lab exam on database systems', now() + interval '2 day', now() + interval '2 day' + interval '1 hour', 'Lab 4'),
  ('Career Fair', 'Company booths and on-campus interviews', now() + interval '4 day', now() + interval '4 day' + interval '6 hour', 'Main Hall');