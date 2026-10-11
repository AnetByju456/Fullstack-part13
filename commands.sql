CREATE TABLE blogs (
    id SERIAL PRIMARY KEY,
    author TEXT,
    url TEXT NOT NULL,
    title TEXT NOT NULL,
    likes INTEGER DEFAULT 0
);

INSERT INTO blogs (author, url, title, likes)
VALUES (
    'Michael Andrew',
    'https://reactpatterns.com/',
    'React Patterns',
    5
);

INSERT INTO blogs (author, url, title, likes)
VALUES (
    'John David',
    'https://overreacted.io/',
    'Overreacted',
    10
);

SELECT * FROM blogs;