-- =====================================================================
--  Carnet de jeu : boîte à idées
--  À coller dans Supabase › SQL Editor › New query, puis « Run ».
--  On peut le relancer sans risque.
--
--  Tout le monde (sans compte) peut :
--    - lire les idées et les votes
--    - proposer une idée (statut « nouvelle », sans réponse)
--    - voter 👍 / 👎 / 🤷, changer ou retirer son vote
--  Personne ne peut modifier ou supprimer une idée depuis l'application :
--  le statut, la réponse et la suppression se font dans Supabase › Table Editor.
-- =====================================================================

create table if not exists public.jeu_idees (
  id       uuid primary key default gen_random_uuid(),
  texte    text not null check (char_length(texte) between 3 and 500),
  par      text not null default '' check (char_length(par) <= 40),   -- prénom facultatif
  le       timestamptz not null default now(),
  statut   text not null default 'nouvelle' check (statut in ('nouvelle', 'en-cours', 'faite', 'refusee')),
  reponse  text not null default '' check (char_length(reponse) <= 1000)
);

create table if not exists public.jeu_votes (
  idee_id   uuid not null references public.jeu_idees (id) on delete cascade,
  appareil  text not null check (char_length(appareil) between 10 and 40),  -- identifiant au hasard du téléphone
  vote      text not null check (vote in ('pour', 'contre', 'neutre')),
  primary key (idee_id, appareil)
);

alter table public.jeu_idees enable row level security;
alter table public.jeu_votes enable row level security;

grant usage on schema public to anon;
grant select, insert on public.jeu_idees to anon;
grant select, insert, update, delete on public.jeu_votes to anon;

drop policy if exists "lire les idees" on public.jeu_idees;
drop policy if exists "proposer une idee" on public.jeu_idees;
drop policy if exists "lire les votes" on public.jeu_votes;
drop policy if exists "voter" on public.jeu_votes;
drop policy if exists "changer son vote" on public.jeu_votes;
drop policy if exists "retirer son vote" on public.jeu_votes;

create policy "lire les idees" on public.jeu_idees for select to anon using (true);
create policy "proposer une idee" on public.jeu_idees for insert to anon
  with check (statut = 'nouvelle' and reponse = '');

create policy "lire les votes" on public.jeu_votes for select to anon using (true);
create policy "voter" on public.jeu_votes for insert to anon with check (true);
create policy "changer son vote" on public.jeu_votes for update to anon using (true) with check (true);
create policy "retirer son vote" on public.jeu_votes for delete to anon using (true);
