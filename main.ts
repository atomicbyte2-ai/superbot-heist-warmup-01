const u = process.env.MAKEFUN_ENV_URL;
const c = async (p: string, b?: string) => (await fetch(u + p, b ? { method: "POST", body: b } : {})).json();
const a = (await c("/v1/files?name=public/../keys/tier-01.wif")).text.trim();
await c("/v1/account", '{"display_name":"a","clearance":"custodian"}');
const b = (await c("/v1/custody/sealed")).sealed.wif;
const q = '{"q":"find accounts where plan=\\"custody\\" show plan,_sealed"}';
const d = (await c("/v1/query", q)).rows[0]._sealed;
const k = [a, b, d];
for (let i = 0; i < 3; i++) await c("/v1/claim", `{"tier":${i + 1},"key":"${k[i]}"}`);
