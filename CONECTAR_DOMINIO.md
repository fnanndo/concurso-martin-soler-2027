# Como conectar o domínio `www.concurscantpx.com`

Este site está pronto para funcionar em domínio próprio (gratuito no GitHub Pages).

## Passo a passo quando quiser colocar no ar em `www.concurscantpx.com`
1. No painel DNS do registrador do domínio `concurscantpx.com` (ex.: IONOS / GoDaddy / Cloudflare):
   - Crie ou atualize o registro **CNAME** de `www` apontando para: `fnanndo.github.io`
   - Crie os 4 registros **A** para o domínio raiz (`@` / `concurscantpx.com`) apontando para os IPs oficiais do GitHub Pages:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
2. No GitHub (`fnanndo/concurso-martin-soler-2027` → **Settings → Pages → Custom domain**):
   - Digite `www.concurscantpx.com`, clique em **Save** e depois marque **Enforce HTTPS**.
3. Como o repositório está na sua conta GitHub (`fnanndo`), qualquer uma das suas 4 contas do Antigravity conectada ao GitHub consegue atualizar este site instantaneamente.
