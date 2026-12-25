-- Demonstration-only seed data. Replace with approved production data provisioning.
insert into public.blood_banks (name, address, active)
values ('Central Blood Bank', 'Demo facility', true)
on conflict do nothing;
