create table if not exists public.food_scan_rate_limits (
  ip_hash text not null,
  window_start date not null,
  request_count integer not null default 0 check (request_count >= 0),
  last_request_at timestamptz,
  primary key (ip_hash, window_start)
);

alter table public.food_scan_rate_limits enable row level security;

revoke all on table public.food_scan_rate_limits from anon, authenticated;

create or replace function public.consume_food_scan_quota(
  p_ip_hash text,
  p_daily_limit integer,
  p_cooldown_seconds integer
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count integer;
  v_last_request_at timestamptz;
  v_retry_after integer;
begin
  if p_daily_limit < 1 or p_cooldown_seconds < 0 then
    raise exception 'Invalid quota configuration';
  end if;

  delete from public.food_scan_rate_limits
  where window_start < current_date - 7;

  insert into public.food_scan_rate_limits (
    ip_hash,
    window_start,
    request_count,
    last_request_at
  )
  values (p_ip_hash, current_date, 0, null)
  on conflict (ip_hash, window_start) do nothing;

  select request_count, last_request_at
  into v_count, v_last_request_at
  from public.food_scan_rate_limits
  where ip_hash = p_ip_hash and window_start = current_date
  for update;

  if v_last_request_at is not null then
    v_retry_after := greatest(
      0,
      p_cooldown_seconds - floor(extract(epoch from (now() - v_last_request_at)))::integer
    );
    if v_retry_after > 0 then
      return jsonb_build_object(
        'allowed', false,
        'reason', 'cooldown',
        'retryAfterSeconds', v_retry_after
      );
    end if;
  end if;

  if v_count >= p_daily_limit then
    return jsonb_build_object(
      'allowed', false,
      'reason', 'daily_limit',
      'retryAfterSeconds', greatest(
        60,
        floor(extract(epoch from ((current_date + 1)::timestamp - now())))::integer
      )
    );
  end if;

  update public.food_scan_rate_limits
  set request_count = request_count + 1,
      last_request_at = now()
  where ip_hash = p_ip_hash and window_start = current_date;

  return jsonb_build_object(
    'allowed', true,
    'remaining', p_daily_limit - v_count - 1
  );
end;
$$;

revoke all on function public.consume_food_scan_quota(text, integer, integer)
from public, anon, authenticated;

grant execute on function public.consume_food_scan_quota(text, integer, integer)
to service_role;
