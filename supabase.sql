-- President Simulator online backend. Paste the whole file into Supabase > SQL Editor > Run.
-- Every table is locked (RLS on, no policies). The game can only use the functions below.
create table public.profiles(
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (username ~ '^[a-z0-9_]{3,16}$'),
  created_at timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  strikes int not null default 0,
  suspended_until timestamptz,
  banned boolean not null default false);
create table public.friends(
  a uuid not null references public.profiles(id) on delete cascade,
  b uuid not null references public.profiles(id) on delete cascade,
  accepted boolean not null default false,
  primary key(a,b), check(a<>b));
create unique index friends_pair on public.friends(least(a,b),greatest(a,b));
create table public.messages(
  id bigserial primary key,
  sender uuid not null references public.profiles(id) on delete cascade,
  receiver uuid not null references public.profiles(id) on delete cascade,
  body text not null, created_at timestamptz not null default now());
create table public.blocks(
  blocker uuid not null references public.profiles(id) on delete cascade,
  blocked uuid not null references public.profiles(id) on delete cascade,
  primary key(blocker,blocked));
create table public.reports(
  reporter uuid not null references public.profiles(id) on delete cascade,
  target uuid not null references public.profiles(id) on delete cascade,
  cycle int not null, reason text not null, created_at timestamptz not null default now(),
  primary key(reporter,target,cycle));
create table public.rooms(
  id bigserial primary key,
  host uuid not null references public.profiles(id) on delete cascade,
  guest uuid references public.profiles(id) on delete cascade,
  invited uuid references public.profiles(id) on delete cascade,
  is_random boolean not null default false,
  status text not null default 'waiting',            -- waiting, playing, done, closed
  day int not null default 1,
  events int[] not null,                             -- two problems per day
  pick_host int, pick_guest int,
  money bigint not null default 6500000,
  happy int not null default 60,
  last_delta int not null default 0,
  say_host int, say_guest int,
  seen_host timestamptz not null default now(),
  seen_guest timestamptz not null default now());

alter table public.profiles enable row level security;
alter table public.friends enable row level security;
alter table public.messages enable row level security;
alter table public.blocks enable row level security;
alter table public.reports enable row level security;
alter table public.rooms enable row level security;

create function public.uname(u uuid) returns text language sql stable security definer set search_path=public as
$$ select username from profiles where id=u $$;

create function public.blocked_pair(x uuid,y uuid) returns boolean language sql stable security definer set search_path=public as
$$ select exists(select 1 from blocks where (blocker=x and blocked=y) or (blocker=y and blocked=x)) $$;

-- every online action goes through this gate
create function public.need_online() returns uuid language plpgsql security definer set search_path=public as $$
declare p profiles;
begin
  select * into p from profiles where id=auth.uid();
  if p.id is null then raise exception 'NO_PROFILE'; end if;
  if p.banned then raise exception 'BANNED'; end if;
  if p.suspended_until > now() then raise exception 'SUSPENDED'; end if;
  update profiles set last_seen=now() where id=p.id;
  return p.id;
end $$;

create function public.register_profile(name text) returns void language plpgsql security definer set search_path=public as $$
begin
  if auth.uid() is null then raise exception 'NO_LOGIN'; end if;
  insert into profiles(id,username) values(auth.uid(),lower(name)) on conflict (id) do nothing;
end $$;

create function public.me() returns json language sql security definer set search_path=public as
$$ select json_build_object('id',id,'username',username,'banned',banned,'strikes',strikes,
     'suspended_until',case when suspended_until>now() then suspended_until end)
   from profiles where id=auth.uid() $$;

create function public.search_users(q text) returns json language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online();
begin
  return coalesce((select json_agg(json_build_object('id',id,'username',username)) from (
    select id,username from profiles
    where length(q)>=2 and strpos(username,lower(q))>0 and id<>my and not banned and not blocked_pair(my,id)
    order by username limit 20) s),'[]'::json);
end $$;

create function public.friend_request(target uuid) returns void language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online();
begin
  if target=my or blocked_pair(my,target) then raise exception 'NOT_ALLOWED'; end if;
  -- if they already asked me, this accepts it
  update friends set accepted=true where a=target and b=my;
  if not found then insert into friends(a,b) values(my,target) on conflict do nothing; end if;
end $$;

create function public.friend_respond(who uuid, ok boolean) returns void language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online();
begin
  if ok then update friends set accepted=true where a=who and b=my;
  else delete from friends where a=who and b=my; end if;
end $$;

create function public.friend_remove(who uuid) returns void language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online();
begin delete from friends where (a=my and b=who) or (a=who and b=my); end $$;

create function public.is_friend(x uuid,y uuid) returns boolean language sql stable security definer set search_path=public as
$$ select exists(select 1 from friends where accepted and ((a=x and b=y) or (a=y and b=x))) $$;

create function public.friends_list() returns json language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online();
begin
  return coalesce((select json_agg(json_build_object('id',p.id,'username',p.username,
      'state',case when f.accepted then 'friend' when f.b=my then 'incoming' else 'sent' end,
      'online',p.last_seen>now()-interval '40 seconds') order by p.username)
    from friends f join profiles p on p.id=case when f.a=my then f.b else f.a end
    where (f.a=my or f.b=my) and not p.banned),'[]'::json);
end $$;

create function public.send_message(target uuid, body text) returns void language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online(); t text:=trim(body);
begin
  if not is_friend(my,target) or blocked_pair(my,target) then raise exception 'NOT_FRIENDS'; end if;
  if length(t)=0 or length(t)>200 then raise exception 'BAD_LENGTH'; end if;
  -- no links or phone numbers, to keep players safe
  if t ~* '(https?:|www\.|\.(com|net|org|id|gg|me)\M)' or regexp_replace(t,'[^0-9]','','g') ~ '[0-9]{8,}' then raise exception 'UNSAFE'; end if;
  if (select count(*) from messages where sender=my and created_at>now()-interval '10 seconds')>=6 then raise exception 'SLOW_DOWN'; end if;
  insert into messages(sender,receiver,body) values(my,target,t);
end $$;

create function public.get_messages(target uuid) returns json language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online();
begin
  return coalesce((select json_agg(json_build_object('mine',sender=my,'body',body) order by id) from (
    select * from messages where (sender=my and receiver=target) or (sender=target and receiver=my)
    order by id desc limit 50) m),'[]'::json);
end $$;

create function public.block_user(target uuid) returns void language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online();
begin
  insert into blocks values(my,target) on conflict do nothing;
  delete from friends where (a=my and b=target) or (a=target and b=my);
end $$;

-- 10 different reporters: first time = no online for 3 days, next time = banned
create function public.report_user(target uuid, reason text) returns void language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online(); p profiles;
begin
  select * into p from profiles where id=target for update;
  if p.id is null or target=my then raise exception 'NOT_ALLOWED'; end if;
  if p.banned or p.suspended_until>now() then return; end if;
  insert into reports values(my,target,p.strikes,left(reason,100)) on conflict do nothing;
  if (select count(*) from reports r where r.target=p.id and r.cycle=p.strikes)>=10 then
    if p.strikes=0 then update profiles set strikes=1, suspended_until=now()+interval '3 days' where id=p.id;
    else update profiles set strikes=p.strikes+1, banned=true where id=p.id; end if;
  end if;
end $$;

-- ---------- co-op ----------
create function public.new_events() returns int[] language plpgsql volatile set search_path=public as $$
declare a int[]; c int[]; r int[]:='{}'; d int; i int:=1; j int:=1;
begin
  select array_agg(x order by random()) into a from generate_series(0,9) x;
  select array_agg(x order by random()) into c from generate_series(10,13) x;
  for d in 1..7 loop
    if d in (3,6) then r:=r||c[j]||c[j+1]; j:=j+2;                 -- crisis days
    else r:=r||a[((i-1)%10)+1]||a[(i%10)+1]; i:=i+2; end if;
  end loop;
  return r;
end $$;

create function public.close_mine(my uuid) returns void language sql security definer set search_path=public as
$$ update rooms set status='closed' where (host=my or guest=my) and status in ('waiting','playing') $$;

create function public.room_create(friend uuid) returns bigint language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online(); rid bigint;
begin
  if friend is not null and not is_friend(my,friend) then raise exception 'NOT_FRIENDS'; end if;
  perform close_mine(my);
  insert into rooms(host,invited,is_random,events) values(my,friend,friend is null,new_events()) returning id into rid;
  return rid;
end $$;

create function public.room_invites() returns json language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online();
begin
  return coalesce((select json_agg(json_build_object('id',id,'from',uname(host))) from rooms
    where invited=my and status='waiting' and seen_host>now()-interval '20 seconds'),'[]'::json);
end $$;

create function public.room_join(rid bigint) returns bigint language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online();
begin
  perform close_mine(my);
  update rooms set guest=my,status='playing',seen_guest=now(),seen_host=now()
    where id=rid and status='waiting' and invited=my and not blocked_pair(my,host);
  if not found then raise exception 'ROOM_GONE'; end if;
  return rid;
end $$;

create function public.room_random() returns bigint language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online(); rid bigint;
begin
  perform close_mine(my);
  select r.id into rid from rooms r join profiles p on p.id=r.host
    where r.status='waiting' and r.is_random and r.host<>my and r.seen_host>now()-interval '20 seconds'
      and not p.banned and coalesce(p.suspended_until<now(),true) and not blocked_pair(my,r.host)
    order by r.id limit 1 for update of r skip locked;
  if rid is null then return room_create(null); end if;
  update rooms set guest=my,status='playing',seen_guest=now(),seen_host=now() where id=rid;
  return rid;
end $$;

create function public.room_state(rid bigint) returns json language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online(); r rooms; h boolean;
begin
  select * into r from rooms where id=rid and (host=my or guest=my);
  if r.id is null then raise exception 'ROOM_GONE'; end if;
  h:=r.host=my;
  if h then update rooms set seen_host=now() where id=rid; else update rooms set seen_guest=now() where id=rid; end if;
  return json_build_object('id',r.id,'status',r.status,'day',r.day,'random',r.is_random,'host',h,
    'partner_id',case when h then r.guest else r.host end,
    'partner',uname(case when h then r.guest else r.host end),
    'event',r.events[(r.day-1)*2+case when h then 1 else 2 end],
    'partner_event',r.events[(r.day-1)*2+case when h then 2 else 1 end],
    'picked',(case when h then r.pick_host else r.pick_guest end) is not null,
    'partner_picked',(case when h then r.pick_guest else r.pick_host end) is not null,
    'money',r.money,'happy',r.happy,'delta',r.last_delta,
    'partner_say',case when h then r.say_guest else r.say_host end,
    'partner_away',(case when h then r.seen_guest else r.seen_host end)<now()-interval '30 seconds');
end $$;

-- the server does the maths, so players cannot fake money or happiness
create function public.room_choose(rid bigint, d int, k int) returns void language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online(); r rooms; crisis boolean; spend bigint; dh int;
begin
  if k not between 0 and 2 then raise exception 'NOT_ALLOWED'; end if;
  select * into r from rooms where id=rid and (host=my or guest=my) for update;
  if r.id is null or r.status<>'playing' or r.day<>d then return; end if;
  if r.host=my and r.pick_host is null then r.pick_host:=k;
  elsif r.guest=my and r.pick_guest is null then r.pick_guest:=k;
  else return; end if;
  if r.pick_host is not null and r.pick_guest is not null then
    crisis:=r.day in (3,6);
    spend:=(case when crisis then (array[700000,300000,0])[r.pick_host+1] else (array[450000,150000,-200000])[r.pick_host+1] end)
          +(case when crisis then (array[700000,300000,0])[r.pick_guest+1] else (array[450000,150000,-200000])[r.pick_guest+1] end);
    dh:=(case when crisis then (array[5,1,-8])[r.pick_host+1] else (array[3,1,-4])[r.pick_host+1] end)
       +(case when crisis then (array[5,1,-8])[r.pick_guest+1] else (array[3,1,-4])[r.pick_guest+1] end);
    r.money:=r.money+950000-spend; r.happy:=greatest(0,least(100,r.happy+dh)); r.last_delta:=dh;
    r.pick_host:=null; r.pick_guest:=null;
    if r.day>=7 or r.money<=0 or r.happy<=0 then r.status:='done'; else r.day:=r.day+1; end if;
  end if;
  update rooms set pick_host=r.pick_host,pick_guest=r.pick_guest,money=r.money,happy=r.happy,
    last_delta=r.last_delta,status=r.status,day=r.day where id=rid;
end $$;

-- random partners can only send preset messages (by number), never free text
create function public.room_say(rid bigint, n int) returns void language plpgsql security definer set search_path=public as $$
declare my uuid:=need_online();
begin
  if n not between 0 and 5 then raise exception 'NOT_ALLOWED'; end if;
  update rooms set say_host=case when host=my then n else say_host end,
                   say_guest=case when guest=my then n else say_guest end
   where id=rid and (host=my or guest=my);
end $$;

create function public.room_leave(rid bigint) returns void language sql security definer set search_path=public as
$$ update rooms set status='closed' where id=rid and (host=auth.uid() or guest=auth.uid()) and status<>'done' $$;

-- only signed-in players can call the game functions; helpers are private
revoke all on all tables in schema public from anon, authenticated;
revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function register_profile(text), me(), search_users(text), friend_request(uuid), friend_respond(uuid,boolean),
  friend_remove(uuid), friends_list(), send_message(uuid,text), get_messages(uuid), block_user(uuid), report_user(uuid,text),
  room_create(uuid), room_invites(), room_join(bigint), room_random(), room_state(bigint), room_choose(bigint,int,int),
  room_say(bigint,int), room_leave(bigint) to authenticated;
