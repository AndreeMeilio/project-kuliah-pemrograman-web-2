--
-- PostgreSQL database dump
--

\restrict JF1fx4bRhf0GHczkDM8wwx6ubaaCRbZrVFAgaRFxWlddC40T20Jy7jlTLMdlk9d

-- Dumped from database version 18.1 (Debian 18.1-1.pgdg13+2)
-- Dumped by pg_dump version 18.1 (Debian 18.1-1.pgdg13+2)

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
-- Name: tasks; Type: TABLE; Schema: public; Owner: uts-webpro2
--

CREATE TABLE public.tasks (
    id integer NOT NULL,
    title character varying(255) NOT NULL,
    description text,
    is_completed boolean DEFAULT false,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.tasks OWNER TO "uts-webpro2";

--
-- Name: tasks_id_seq; Type: SEQUENCE; Schema: public; Owner: uts-webpro2
--

CREATE SEQUENCE public.tasks_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.tasks_id_seq OWNER TO "uts-webpro2";

--
-- Name: tasks_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: uts-webpro2
--

ALTER SEQUENCE public.tasks_id_seq OWNED BY public.tasks.id;


--
-- Name: tasks id; Type: DEFAULT; Schema: public; Owner: uts-webpro2
--

ALTER TABLE ONLY public.tasks ALTER COLUMN id SET DEFAULT nextval('public.tasks_id_seq'::regclass);


--
-- Data for Name: tasks; Type: TABLE DATA; Schema: public; Owner: uts-webpro2
--

COPY public.tasks (id, title, description, is_completed, created_at) FROM stdin;
1	Ujian Android Bikin Web	Membuat sebuah aplikasi web yang bisa di akses di mobile emulator di windows	t	2026-04-30 12:02:55.244674
\.


--
-- Name: tasks_id_seq; Type: SEQUENCE SET; Schema: public; Owner: uts-webpro2
--

SELECT pg_catalog.setval('public.tasks_id_seq', 2, true);


--
-- Name: tasks tasks_pkey; Type: CONSTRAINT; Schema: public; Owner: uts-webpro2
--

ALTER TABLE ONLY public.tasks
    ADD CONSTRAINT tasks_pkey PRIMARY KEY (id);


--
-- PostgreSQL database dump complete
--

\unrestrict JF1fx4bRhf0GHczkDM8wwx6ubaaCRbZrVFAgaRFxWlddC40T20Jy7jlTLMdlk9d

