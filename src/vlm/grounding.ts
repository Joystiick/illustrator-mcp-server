export interface AnnotationItem {
  index: number;
  id: string;
  uuid: string;
  name: string;
  type: string;
  bounds: { left: number; top: number; width: number; height: number };
}

export interface DomNode {
  index: number;
  id: string;
  type: string;
  name: string;
  bounds: AnnotationItem['bounds'];
  relations: string[];
}

export function buildDomMap(annotations: AnnotationItem[]): {
  nodes: DomNode[];
  summary: string;
} {
  const nodes: DomNode[] = annotations.map((ann) => {
    const relations: string[] = [];
    for (const other of annotations) {
      if (other.index === ann.index) continue;
      const rel = spatialRelation(ann.bounds, other.bounds);
      if (rel) relations.push(`${rel} #${other.index} (${other.type}${other.name ? `: ${other.name}` : ''})`);
    }
    return {
      index: ann.index,
      id: ann.id,
      type: ann.type,
      name: ann.name,
      bounds: ann.bounds,
      relations: relations.slice(0, 6),
    };
  });

  const summary = nodes.length
    ? `Document has ${nodes.length} labeled items on the active artboard. Use annotation numbers in the preview image.`
    : 'No annotatable items on the active artboard.';

  return { nodes, summary };
}

function spatialRelation(
  a: AnnotationItem['bounds'],
  b: AnnotationItem['bounds'],
): string | null {
  const acx = a.left + a.width / 2;
  const acy = a.top + a.height / 2;
  const bcx = b.left + b.width / 2;
  const bcy = b.top + b.height / 2;
  const dx = bcx - acx;
  const dy = bcy - acy;
  if (Math.abs(dx) < a.width * 0.25 && Math.abs(dy) < a.height * 0.25) return 'overlaps';
  if (Math.abs(dx) > Math.abs(dy)) {
    return dx > 0 ? 'right of' : 'left of';
  }
  return dy > 0 ? 'below' : 'above';
}
