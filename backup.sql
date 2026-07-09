--
-- PostgreSQL database dump
--

\restrict JUivLfQIbAqFEJCqi2y2QjUirYg4A4oPECd89IJ2ZzOB62GRKFcr8gAGwKy9FIh

-- Dumped from database version 18.4 (Debian 18.4-1.pgdg13+1)
-- Dumped by pg_dump version 18.4 (Debian 18.4-1.pgdg13+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: films; Type: TABLE; Schema: public; Owner: film-reviewer
--

CREATE TABLE public.films (
    id integer NOT NULL,
    title character varying(255) NOT NULL,
    synopsis text NOT NULL,
    genre character varying(100) NOT NULL,
    director character varying(150) NOT NULL,
    release_year character varying(4) NOT NULL,
    duration integer NOT NULL,
    poster_url character varying(500),
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.films OWNER TO "film-reviewer";

--
-- Name: films_id_seq; Type: SEQUENCE; Schema: public; Owner: film-reviewer
--

CREATE SEQUENCE public.films_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.films_id_seq OWNER TO "film-reviewer";

--
-- Name: films_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: film-reviewer
--

ALTER SEQUENCE public.films_id_seq OWNED BY public.films.id;


--
-- Name: reviews; Type: TABLE; Schema: public; Owner: film-reviewer
--

CREATE TABLE public.reviews (
    id integer NOT NULL,
    film_id integer NOT NULL,
    reviewer_name character varying(100) NOT NULL,
    rating integer NOT NULL,
    comment text NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.reviews OWNER TO "film-reviewer";

--
-- Name: reviews_id_seq; Type: SEQUENCE; Schema: public; Owner: film-reviewer
--

CREATE SEQUENCE public.reviews_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.reviews_id_seq OWNER TO "film-reviewer";

--
-- Name: reviews_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: film-reviewer
--

ALTER SEQUENCE public.reviews_id_seq OWNED BY public.reviews.id;


--
-- Name: films id; Type: DEFAULT; Schema: public; Owner: film-reviewer
--

ALTER TABLE ONLY public.films ALTER COLUMN id SET DEFAULT nextval('public.films_id_seq'::regclass);


--
-- Name: reviews id; Type: DEFAULT; Schema: public; Owner: film-reviewer
--

ALTER TABLE ONLY public.reviews ALTER COLUMN id SET DEFAULT nextval('public.reviews_id_seq'::regclass);


--
-- Data for Name: films; Type: TABLE DATA; Schema: public; Owner: film-reviewer
--

COPY public.films (id, title, synopsis, genre, director, release_year, duration, poster_url, created_at, updated_at) FROM stdin;
1	Interstellar	Sekelompok astronot mencari planet baru untuk menyelamatkan umat manusia.	Sci-Fi	Christopher Nolan	2014	169	https://image.tmdb.org/t/p/interstellar.jpg	2026-07-09 18:42:51.752898	2026-07-09 18:42:51.752898
2	The Dark Knight	Batman menghadapi Joker yang mengancam Gotham City.	Action	Christopher Nolan	2008	152	https://image.tmdb.org/t/p/darkknight.jpg	2026-07-09 18:42:51.752898	2026-07-09 18:42:51.752898
4	Avengers: Endgame	Para Avengers yang tersisa berusaha membalikkan keadaan setelah peristiwa Infinity War dengan melakukan perjalanan waktu untuk mengumpulkan Infinity Stones	Action	Anthony Russo, Joe Russo	2000	181	https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg	2026-07-09 11:56:33.952687	2026-07-09 13:29:47.951557
\.


--
-- Data for Name: reviews; Type: TABLE DATA; Schema: public; Owner: film-reviewer
--

COPY public.reviews (id, film_id, reviewer_name, rating, comment, created_at) FROM stdin;
1	1	Andi	5	Film yang sangat luar biasa.	2026-07-09 18:42:59.599754
2	1	Budi	4	Visualnya sangat bagus.	2026-07-09 18:42:59.599754
3	2	Citra	5	Joker terbaik sepanjang masa.	2026-07-09 18:42:59.599754
5	1	Andi Pratama	5	Film ini sangat menarik dengan alur cerita yang emosional dan visual yang luar biasa.	2026-07-09 12:01:13.312296
7	4	a	1	a	2026-07-09 13:05:17.807146
\.


--
-- Name: films_id_seq; Type: SEQUENCE SET; Schema: public; Owner: film-reviewer
--

SELECT pg_catalog.setval('public.films_id_seq', 5, true);


--
-- Name: reviews_id_seq; Type: SEQUENCE SET; Schema: public; Owner: film-reviewer
--

SELECT pg_catalog.setval('public.reviews_id_seq', 7, true);


--
-- Name: films films_pkey; Type: CONSTRAINT; Schema: public; Owner: film-reviewer
--

ALTER TABLE ONLY public.films
    ADD CONSTRAINT films_pkey PRIMARY KEY (id);


--
-- Name: reviews reviews_pkey; Type: CONSTRAINT; Schema: public; Owner: film-reviewer
--

ALTER TABLE ONLY public.reviews
    ADD CONSTRAINT reviews_pkey PRIMARY KEY (id);


--
-- Name: reviews fk_review_film; Type: FK CONSTRAINT; Schema: public; Owner: film-reviewer
--

ALTER TABLE ONLY public.reviews
    ADD CONSTRAINT fk_review_film FOREIGN KEY (film_id) REFERENCES public.films(id) ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

\unrestrict JUivLfQIbAqFEJCqi2y2QjUirYg4A4oPECd89IJ2ZzOB62GRKFcr8gAGwKy9FIh

