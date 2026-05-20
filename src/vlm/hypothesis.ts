import { buildDomMap, type AnnotationItem, type DomNode } from './grounding.js';

export interface HypothesisMatchResult {
  matches: boolean;
  confidence: number;
  hypothesis: string;
  targets_found: string[];
  targets_missing: string[];
  evidence: string[];
  dom_summary: string;
}

function resolveTargets(
  annotations: AnnotationItem[],
  targetIds: string[],
): { matched: AnnotationItem[]; missing: string[] } {
  const ids = targetIds.map((id) => id.trim()).filter(Boolean);
  if (ids.length === 0) {
    return { matched: annotations, missing: [] };
  }
  const matched: AnnotationItem[] = [];
  const missing: string[] = [];
  for (const id of ids) {
    const hit = annotations.find((a) => a.id === id || a.uuid === id);
    if (hit) {
      if (!matched.some((m) => m.index === hit.index)) matched.push(hit);
    } else {
      missing.push(id);
    }
  }
  return { matched, missing };
}

function nodeForId(nodes: DomNode[], id: string): DomNode | undefined {
  return nodes.find((n) => n.id === id);
}

function hasRelation(subject: DomNode, objectIndex: number, relation: string): boolean {
  const needle = `${relation} #${objectIndex}`;
  return subject.relations.some((r) => r.toLowerCase().startsWith(needle));
}

function centers(annotations: AnnotationItem[]): Array<{ id: string; cx: number; cy: number }> {
  return annotations.map((a) => ({
    id: a.id,
    cx: a.bounds.left + a.bounds.width / 2,
    cy: a.bounds.top + a.bounds.height / 2,
  }));
}

export function matchHypothesisLayout(
  hypothesis: string,
  annotations: AnnotationItem[],
  targetIds: string[],
): HypothesisMatchResult {
  const h = hypothesis.toLowerCase().trim();
  const { matched, missing } = resolveTargets(annotations, targetIds);
  const { nodes, summary } = buildDomMap(matched.length > 0 ? matched : annotations);

  const evidence: string[] = [];
  const targets_found = matched.map((a) => a.id);

  if (missing.length > 0) {
    return {
      matches: false,
      confidence: 0,
      hypothesis,
      targets_found,
      targets_missing: missing,
      evidence: [`Could not resolve target id(s): ${missing.join(', ')}`],
      dom_summary: summary,
    };
  }

  if (!h) {
    return {
      matches: false,
      confidence: 0,
      hypothesis,
      targets_found,
      targets_missing: [],
      evidence: ['Hypothesis string is empty'],
      dom_summary: summary,
    };
  }

  let matches = false;
  let confidence = 0.35;

  if (matched.length >= 2 && targetIds.length >= 2) {
    const subject = nodeForId(nodes, targetIds[0]!) ?? nodes[0];
    const object = nodeForId(nodes, targetIds[1]!) ?? nodes[1];
    if (subject && object) {
      // DOM relations are from each node's perspective toward the other
      // (e.g. item on the left sees the right item as "right of #N").
      const pairs: Array<{ pattern: RegExp; subjectRelation: string }> = [
        { pattern: /\bleft of\b|\bto the left\b/, subjectRelation: 'right of' },
        { pattern: /\bright of\b|\bto the right\b/, subjectRelation: 'left of' },
        { pattern: /\babove\b|\bhigher than\b/, subjectRelation: 'below' },
        { pattern: /\bbelow\b|\bunder\b|\blower than\b/, subjectRelation: 'above' },
        { pattern: /\boverlap/, subjectRelation: 'overlaps' },
      ];
      for (const { pattern, subjectRelation } of pairs) {
        if (pattern.test(h)) {
          const ok = hasRelation(subject, object.index, subjectRelation);
          evidence.push(
            ok
              ? `#${subject.index} is left of #${object.index}: sees "${subjectRelation}" (matches hypothesis)`
              : `Expected #${subject.index} → "${subjectRelation}" #${object.index}, relations: ${subject.relations.join('; ') || 'none'}`,
          );
          matches = ok;
          confidence = ok ? 0.85 : 0.45;
          return {
            matches,
            confidence,
            hypothesis,
            targets_found,
            targets_missing: [],
            evidence,
            dom_summary: summary,
          };
        }
      }
    }
  }

  const pts = centers(matched.length > 0 ? matched : annotations);
  if (pts.length >= 2) {
    const ys = pts.map((p) => p.cy);
    const xs = pts.map((p) => p.cx);
    const ySpread = Math.max(...ys) - Math.min(...ys);
    const xSpread = Math.max(...xs) - Math.min(...xs);
    const avgH =
      (matched.length > 0 ? matched : annotations).reduce((s, a) => s + a.bounds.height, 0) /
      Math.max(1, (matched.length > 0 ? matched : annotations).length);
    const avgW =
      (matched.length > 0 ? matched : annotations).reduce((s, a) => s + a.bounds.width, 0) /
      Math.max(1, (matched.length > 0 ? matched : annotations).length);

    if (/\brow\b|\bhorizontal\b|\bin a line\b/.test(h)) {
      const ok = ySpread <= avgH * 0.6;
      evidence.push(
        `Row check: vertical center spread ${ySpread.toFixed(1)}pt (threshold ${(avgH * 0.6).toFixed(1)}pt)`,
      );
      matches = ok;
      confidence = ok ? 0.72 : 0.4;
    } else if (/\bcolumn\b|\bvertical stack\b|\bstacked\b/.test(h)) {
      const ok = xSpread <= avgW * 0.6;
      evidence.push(
        `Column check: horizontal center spread ${xSpread.toFixed(1)}pt (threshold ${(avgW * 0.6).toFixed(1)}pt)`,
      );
      matches = ok;
      confidence = ok ? 0.72 : 0.4;
    } else if (/\balign(ed)?\s+left\b|\bleft[- ]aligned\b/.test(h)) {
      const lefts = (matched.length > 0 ? matched : annotations).map((a) => a.bounds.left);
      const ok = Math.max(...lefts) - Math.min(...lefts) <= avgW * 0.15;
      evidence.push(`Left-align check: edge spread ${(Math.max(...lefts) - Math.min(...lefts)).toFixed(1)}pt`);
      matches = ok;
      confidence = ok ? 0.7 : 0.4;
    } else if (/\balign(ed)?\s+right\b|\bright[- ]aligned\b/.test(h)) {
      const rights = (matched.length > 0 ? matched : annotations).map(
        (a) => a.bounds.left + a.bounds.width,
      );
      const ok = Math.max(...rights) - Math.min(...rights) <= avgW * 0.15;
      evidence.push(`Right-align check: edge spread ${(Math.max(...rights) - Math.min(...rights)).toFixed(1)}pt`);
      matches = ok;
      confidence = ok ? 0.7 : 0.4;
    } else if (/\bcenter(ed)?\b/.test(h)) {
      const cxSpread = xSpread;
      const ok = cxSpread <= avgW * 0.2;
      evidence.push(`Center check: horizontal center spread ${cxSpread.toFixed(1)}pt`);
      matches = ok;
      confidence = ok ? 0.65 : 0.35;
    }
  }

  if (!matches && evidence.length === 0) {
    evidence.push(
      'No heuristic matched the hypothesis wording. Try explicit relations (left of, above, row, column, aligned left).',
    );
    evidence.push(`DOM: ${summary}`);
  }

  return {
    matches,
    confidence,
    hypothesis,
    targets_found,
    targets_missing: [],
    evidence,
    dom_summary: summary,
  };
}
