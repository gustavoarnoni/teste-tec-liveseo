CREATE TABLE users ( -- cria tabela
    id INT PRIMARY KEY,
    name VARCHAR(50),
    email VARCHAR(50),
    created_at DATE
);

INSERT INTO users (id, name, email, created_at) VALUES -- insere as infos (id, nome, email e data de criação) dos usuários 
(1, 'Ana', 'ana@email.com', DATE '2024-01-01'),
(2, 'Pedro', 'pedro@email.com', DATE '2024-02-01'),
(3, 'Maria', 'maria@email.com', DATE '2024-02-15');

SELECT * FROM USERS ORDER BY created_at DESC -- query que busca os usuários e retorna todas as infos dele, ordenado pela data de criação mais recente

-- usei o oracle livesql pra fazer por ser mais prático
-- link: https://livesql.oracle.com/next/?compressed_code=H4sIAAAAAAAAA32QzUrDQBSF93mKs5tGJtJWu3JjTEcs9o9JFLqS28wVBpqMziQLH0dc%252BCB9MUmk%252FlB0c7kc%252BM6952RapYVCkV7NFdrAPmCAJEHpLaGhLe8oAgBrMFsWWOvZItUb3KqN7PWaKsZ9qrObVA8mw%252FhT5Yrs7lguPVPD5oEaTNNCRfFFFM2WudJFZ7463LdG9r7y00f%252B4GLcp%252FM7lXcv2jqwZ1CArR%252FdgXNfHBiGGoLhPs3%252Bff%252FmYhgX0IZ2%252F%252BqtC4gGIwmR1iQkBNV02ZOnpauE7H%252BEGA%252FH58lwlAxHIpbRYCwh1my864inbvmTGR%252BYMwmxIG%252F7K1W3%252FMOMJqLrJVdzlRU4wbVeLXCXK51jpadK42rzq0iVZ10bzy37l25i24aS8Csmw3PjfE1onKHw3ZnhHUs4b7gm4%252FDEOzouDRXZAM8l1w0niVplH3sFR042AgAA&code_language=PL_SQL&code_format=false