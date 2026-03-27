
## Plan: Todo-app med Local Storage

Kopierer koden fra GitHub-repoet og tilpasser den til dette Lovable-projekt (React/Vite i stedet for Next.js).

### Hvad bliver bygget:
1. **TodoList komponent** – Hovedkomponenten med:
   - Tilføj nye opgaver med input-felt + Enter-tast
   - Marker opgaver som færdige med checkbox
   - Slet opgaver med slet-knap (vises ved hover)
   - Opdelt i "Aktive" og "Færdige" sektioner
   - Tom-tilstand med besked "Ingen opgaver endnu"
   - Tæller for aktive opgaver

2. **Local Storage persistens** – Opgaver gemmes automatisk i browserens localStorage og indlæses ved genbesøg

3. **Styling** – Opdaterer designsystemet med blå primærfarve (som i originalen) og dansk UI-tekst

### Filer der ændres:
- `src/pages/Index.tsx` → Viser TodoList-komponenten
- `src/components/TodoList.tsx` → Ny komponent (tilpasset fra originalen)
- `src/index.css` → Opdateret farvetema
