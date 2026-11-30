import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { devConf } from '../scripts/nginx-dev-conf.mjs';

// The dev instance's nginx site is derived from the live one (Werkstatt #656): a rename there must not break it.
describe('nginx conf of the dev instance', () => {
  const conf = devConf(readFileSync(new URL('../server/nginx/permadesignkit.org.conf', import.meta.url), 'utf8'));
  it('has its own name, root, proxy port and certificate', () => {
    expect(conf).toContain('server_name dev.permadesignkit.org;');
    expect(conf).toContain('root /var/www/dev.permadesignkit.org;');
    expect(conf).not.toMatch(/ipv6only|live\/permadesignkit\.org\/|root \/var\/www\/permadesignkit\.org;|^map |proxy_cache_path|limit_req_zone/m);
    expect(conf.match(/8787/g)).toHaveLength(3); // only the Werkstatt goes to the live proxy
  });
  it('keeps the Werkstatt on live, without letting foreign origins through', () => {
    for (const path of ['/api/x/entwicklung/aufgaben', '/api/x/big/entwicklung/bild', '/api/x/big/entwicklung/datei']) {
      const block = conf.slice(conf.indexOf(`location = ${path} {`)).split('\n    }')[0];
      expect(block).toContain('proxy_pass http://127.0.0.1:8787;');
      expect(block).toContain('if ($http_origin = "https://dev.permadesignkit.org") { set $pdk_dev_origin ""; }');
      expect(block).toContain('proxy_set_header Origin $pdk_dev_origin;');
    }
  });
  it('lets only team/admin in, except the login page', () => {
    expect(conf).toContain('auth_request /_pdk_team;');
    expect(conf.match(/location @pdk_login/g)).toHaveLength(1); // gate once, not inside nested locations
    expect(conf).not.toContain('auth_request /_pdk_auth;');
    expect(conf).toContain('proxy_pass http://127.0.0.1:8788/api/auth/check?team;');
    expect(conf.match(/auth_request off;/g)!.length).toBeGreaterThanOrEqual(7);
    // the proxy checks the login itself; a second check fails with 500 while it restarts
    expect(conf).toMatch(/location \^~ \/api\/x\/big\/ \{\n\s+auth_request off;/);
    expect(conf).toMatch(/location ~ \^\/api\/v1\(\/\|\$\) \{\n\s+auth_request off;/); // token, no cookie (QGIS)
  });
});
