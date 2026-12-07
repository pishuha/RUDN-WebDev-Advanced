INSERT INTO users (email, name) VALUES ('student@example.com', 'Student');

INSERT INTO cards (title, is_done, is_urgent, owner_id)
VALUES
  ('Спроектировать структуру доски', false, false, (SELECT id FROM users WHERE email = 'student@example.com')),
  ('Подключить доску к серверу', false, true, (SELECT id FROM users WHERE email = 'student@example.com')),
  ('Добавить фильтр выполненных карточек', false, false, (SELECT id FROM users WHERE email = 'student@example.com'));
