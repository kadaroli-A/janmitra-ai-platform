// Local retrieval for the main scheme recommendation path.
// The index is built from reviewed public catalogue metadata and evidence.
// This is not a vector search, a probability of eligibility, or a cloud LLM call.
const RecommendationRetrieval = (() => {
    function publicUrl(value) {
        try { const u = new URL(value); return u.protocol === 'https:' && !u.username && !u.password ? u.href : null; }
        catch (_) { return null; }
    }
    function retrieve(profile, catalog, passages = []) {
        // The query is restricted to these two non-identifying profile fields.
        // Do not serialize names, income, age, addresses or whole profiles.
        const state = normalizeEligibilityState(profile?.state);
        const role = normalizeOccupation(profile?.occupation);
        const byId = new Map();
        for (const p of passages || []) {
            if (!p || !p.scheme || !Array.isArray(p.topics) || !p.summary || !publicUrl(p.url)) continue;
            if (!byId.has(p.scheme)) byId.set(p.scheme, []);
            byId.get(p.scheme).push(p);
        }
        return Object.entries(catalog).map(([id, scheme], order) => {
            const c = scheme.criteria || {};
            const requiredState = normalizeEligibilityState(c.state);
            const scopedRoles = Array.isArray(c.occupation) && !c.occupation.includes('any') ? c.occupation : [];
            const stateMatch = !!state && !!requiredState && state === requiredState;
            const roleMatch = !!role && role !== 'other' && scopedRoles.includes(role);
            const stateConflict = !!state && !!requiredState && state !== requiredState;
            const roleConflict = !!role && role !== 'other' && scopedRoles.length > 0 && !roleMatch;
            // Prefer role-specific then same-state records. Never eliminate a
            // candidate here: every screenable scheme is evaluated by rules.
            const priority = (roleMatch ? 4 : 0) + (stateMatch ? 2 : 0) -
                (stateConflict ? 8 : 0) - (roleConflict ? 4 : 0);
            return { id, scheme, order, priority, retrieval: {
                stateMatch, roleMatch, stateConflict, roleConflict,
                passages: byId.get(id) || []
            } };
        }).sort((a,b) => b.priority - a.priority || a.order - b.order);
    }
    function evidenceFor(retrieval, result, lang, limit = 2) {
        const topics = ['eligibility','age','income','benefit','documents','apply'];
        // Age/income evidence is useful if the specific field was checked.
        // No personal field values are put into the evidence content.
        const fields = new Set((result?.criterion_results || []).map(x => x.field));
        function score(row) {
            let n = 0;
            for (const topic of row.topics) {
                if (topic==='eligibility') n += 8;
                else if (topic==='age') n += fields.has('age') ? 6 : 2;
                else if (topic==='income') n += [...fields].some(f=>/income|wage/i.test(f)) ? 6 : 2;
                else if (topic==='benefit') n += 4;
                else if (['documents','apply'].includes(topic)) n += 1;
            }
            return n;
        }
        return (retrieval?.passages || [])
            .filter(row => row.topics.some(t=>topics.includes(t)) && row.summary[lang])
            .map((row,order) => ({row,order,score:score(row)}))
            .sort((a,b)=>b.score-a.score||a.order-b.order)
            .slice(0,limit).map(({row})=>({id:row.id,summary:row.summary[lang],url:publicUrl(row.url),section:row.section,checked:row.checked}));
    }
    return {retrieve,evidenceFor};
})();
