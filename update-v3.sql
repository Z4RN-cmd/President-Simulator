-- President Simulator v3.0. Jalankan SEKALI di SQL Editor, setelah supabase.sql.
-- Aman dijalankan ulang, dan data pemain tidak hilang.

alter table public.profiles add column if not exists avatar int not null default -1;
alter table public.rooms add column if not exists days int not null default 7;
alter table public.rooms add column if not exists era text not null default 'now';
alter table public.rooms add column if not exists prog_host int not null default 0;
alter table public.rooms add column if not exists prog_guest int not null default 0;

create table if not exists public.scores(
  id uuid primary key references public.profiles(id) on delete cascade,
  happy int not null default 0,
  money bigint not null default 0,
  endless int not null default 0);
alter table public.scores enable row level security;

create or replace function public.set_avatar(code int) returns void language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online();
begin update profiles set avatar=greatest(0,least(99999,code)) where id=my; end $$;

create or replace function public.rank_no(h int, m bigint) returns int language sql immutable set search_path=public as
$$ select case when h>85 and m>5000000 then 5 when h>85 then 4 when h>=80 then 3 when h>=70 then 2 when h>0 then 1 else 0 end $$;

-- angka dikirim oleh game, jadi papan peringkat ini hanya untuk seru-seruan antar teman
create or replace function public.submit_score(h int, m bigint, d int) returns void language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online();
begin
  h:=greatest(0,least(100,coalesce(h,0))); m:=greatest(0,least(100000000,coalesce(m,0))); d:=greatest(0,least(10000,coalesce(d,0)));
  insert into scores as s values(my,h,m,d) on conflict (id) do update set
    happy  =case when (rank_no(h,m),h,m)>(rank_no(s.happy,s.money),s.happy,s.money) then h else s.happy end,
    money  =case when (rank_no(h,m),h,m)>(rank_no(s.happy,s.money),s.happy,s.money) then m else s.money end,
    endless=greatest(s.endless,d);
end $$;

create or replace function public.leaderboard() returns json language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online();
begin
  return coalesce((select json_agg(json_build_object('username',p.username,'avatar',p.avatar,'me',p.id=my,
      'happy',s.happy,'money',s.money,'endless',s.endless)
      order by rank_no(s.happy,s.money) desc, s.happy desc, s.money desc, s.endless desc)
    from scores s join profiles p on p.id=s.id
    where not p.banned and (p.id=my or is_friend(my,p.id))),'[]'::json);
end $$;

create or replace function public.search_users(q text) returns json language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online();
begin
  return coalesce((select json_agg(json_build_object('id',id,'username',username,'avatar',avatar)) from (
    select id,username,avatar from profiles
    where length(q)>=2 and strpos(username,lower(q))>0 and id<>my and not banned and not blocked_pair(my,id)
    order by username limit 20) s),'[]'::json);
end $$;

create or replace function public.friends_list() returns json language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online();
begin
  return coalesce((select json_agg(json_build_object('id',p.id,'username',p.username,'avatar',p.avatar,
      'state',case when f.accepted then 'friend' when f.b=my then 'incoming' else 'sent' end,
      'online',p.last_seen>now()-interval '40 seconds') order by p.username)
    from friends f join profiles p on p.id=case when f.a=my then f.b else f.a end
    where (f.a=my or f.b=my) and not p.banned),'[]'::json);
end $$;

-- dua masalah per hari; hari ke-3, 6, 9, 12 adalah krisis
create or replace function public.new_events3(n int, e text) returns int[] language plpgsql volatile set search_path=public as $$
declare a int[]; c int[]; r int[]:='{}'; d int; i int:=0; j int:=0; na int; nc int;
begin
  na:=case when e='now' then 10 else (case when e='past' then 8 else 8 end) end;
  nc:=case when e='now' then 4 else 3 end;
  select array_agg(x order by random()) into a from generate_series(0,na-1) x;
  select array_agg(x order by random()) into c from generate_series(10,10+nc-1) x;
  for d in 1..n loop
    if d%3=0 then r:=r||c[(j%nc)+1]||c[((j+1)%nc)+1]; j:=j+2;
    else r:=r||a[(i%na)+1]||a[((i+1)%na)+1]; i:=i+2; end if;
  end loop;
  return r;
end $$;

create or replace function public.room_create3(friend uuid, n int, e text) returns bigint language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online(); rid bigint;
begin
  if n not in (5,7,14) or e not in ('now','past','future') then raise exception 'NOT_ALLOWED'; end if;
  if friend is not null and not is_friend(my,friend) then raise exception 'NOT_FRIENDS'; end if;
  perform close_mine(my);
  insert into rooms(host,invited,is_random,events,days,era) values(my,friend,friend is null,new_events3(n,e),n,e) returning id into rid;
  return rid;
end $$;

create or replace function public.room_random3(n int, e text) returns bigint language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online(); rid bigint;
begin
  perform close_mine(my);
  select r.id into rid from rooms r join profiles p on p.id=r.host
    where r.status='waiting' and r.is_random and r.days=n and r.era=e and r.host<>my and r.seen_host>now()-interval '20 seconds'
      and not p.banned and coalesce(p.suspended_until<now(),true) and not blocked_pair(my,r.host)
    order by r.id limit 1 for update of r skip locked;
  if rid is null then return room_create3(null,n,e); end if;
  update rooms set guest=my,status='playing',seen_guest=now(),seen_host=now() where id=rid;
  return rid;
end $$;

-- pasangan acak lewat fungsi lama hanya boleh bertemu ruangan 7 hari masa kini
create or replace function public.room_random() returns bigint language plpgsql security definer set search_path=public as $$
begin return room_random3(7,'now'); end $$;

create or replace function public.room_invites() returns json language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online();
begin
  return coalesce((select json_agg(json_build_object('id',id,'from',uname(host),'days',days,'era',era)) from rooms
    where invited=my and status='waiting' and seen_host>now()-interval '20 seconds'),'[]'::json);
end $$;

create or replace function public.room_state(rid bigint) returns json language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online(); r rooms; h boolean; other uuid;
begin
  select * into r from rooms where id=rid and (host=my or guest=my);
  if r.id is null then raise exception 'ROOM_GONE'; end if;
  h:=r.host=my;
  other:=case when h then r.guest else r.host end;
  if h then update rooms set seen_host=now() where id=rid; else update rooms set seen_guest=now() where id=rid; end if;
  return json_build_object('id',r.id,'status',r.status,'day',r.day,'days',r.days,'era',r.era,'random',r.is_random,'host',h,
    'partner_id',other,'partner',uname(other),'partner_avatar',(select avatar from profiles where id=other),
    'event',r.events[(r.day-1)*2+case when h then 1 else 2 end],
    'partner_event',r.events[(r.day-1)*2+case when h then 2 else 1 end],
    'picked',(case when h then r.pick_host else r.pick_guest end) is not null,
    'partner_picked',(case when h then r.pick_guest else r.pick_host end) is not null,
    'program',case when h then r.prog_host else r.prog_guest end,
    'partner_program',case when h then r.prog_guest else r.prog_host end,
    'money',r.money,'happy',r.happy,'delta',r.last_delta,
    'partner_say',case when h then r.say_guest else r.say_host end,
    'partner_away',(case when h then r.seen_guest else r.seen_host end)<now()-interval '30 seconds');
end $$;

-- program = jenis (0-2) * 10 + tingkat dana (0 tidak ada, 1 kurang, 2 pas, 3 boros)
create or replace function public.room_program(rid bigint, p int) returns void language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online();
begin
  if p<0 or p/10>2 or p%10>3 then raise exception 'NOT_ALLOWED'; end if;
  update rooms set prog_host=case when host=my then p else prog_host end,
                   prog_guest=case when guest=my then p else prog_guest end
   where id=rid and (host=my or guest=my) and status='playing';
end $$;

create or replace function public.room_choose(rid bigint, d int, k int) returns void language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online(); r rooms; crisis boolean; spend bigint; dh int;
  pc bigint[]:=array[0,150000,350000,700000]; ph int[]:=array[0,-1,2,-1];
begin
  if k not between 0 and 2 then raise exception 'NOT_ALLOWED'; end if;
  select * into r from rooms where id=rid and (host=my or guest=my) for update;
  if r.id is null or r.status<>'playing' or r.day<>d then return; end if;
  if r.host=my and r.pick_host is null then r.pick_host:=k;
  elsif r.guest=my and r.pick_guest is null then r.pick_guest:=k;
  else return; end if;
  if r.pick_host is not null and r.pick_guest is not null then
    crisis:=r.day%3=0;
    spend:=(case when crisis then (array[700000,300000,0])[r.pick_host+1] else (array[450000,150000,-200000])[r.pick_host+1] end)
          +(case when crisis then (array[700000,300000,0])[r.pick_guest+1] else (array[450000,150000,-200000])[r.pick_guest+1] end)
          +pc[r.prog_host%10+1]+pc[r.prog_guest%10+1];
    dh:=(case when crisis then (array[5,1,-8])[r.pick_host+1] else (array[3,1,-4])[r.pick_host+1] end)
       +(case when crisis then (array[5,1,-8])[r.pick_guest+1] else (array[3,1,-4])[r.pick_guest+1] end)
       +ph[r.prog_host%10+1]+ph[r.prog_guest%10+1];
    r.money:=r.money+950000-spend; r.happy:=greatest(0,least(100,r.happy+dh)); r.last_delta:=dh;
    r.pick_host:=null; r.pick_guest:=null;
    if r.day>=r.days or r.money<=0 or r.happy<=0 then r.status:='done'; else r.day:=r.day+1; end if;
  end if;
  update rooms set pick_host=r.pick_host,pick_guest=r.pick_guest,money=r.money,happy=r.happy,
    last_delta=r.last_delta,status=r.status,day=r.day where id=rid;
end $$;

revoke all on table public.scores from anon, authenticated;
revoke execute on function set_avatar(int), rank_no(int,bigint), submit_score(int,bigint,int), leaderboard(),
  new_events3(int,text), room_create3(uuid,int,text), room_random3(int,text), room_program(bigint,int) from public, anon, authenticated;
grant execute on function set_avatar(int), submit_score(int,bigint,int), leaderboard(),
  room_create3(uuid,int,text), room_random3(int,text), room_program(bigint,int) to authenticated;
