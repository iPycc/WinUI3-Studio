export type PanelId = 'toolbox' | 'canvas' | 'inspector';

export const PANEL_ORDER_KEY = 'winui3_panel_order_v1';

export function readPanelOrder(): PanelId[] {
  try {
    const saved = localStorage.getItem(PANEL_ORDER_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (
        Array.isArray(parsed) &&
        parsed.length === 3 &&
        ['toolbox', 'canvas', 'inspector'].every((panel) => parsed.includes(panel))
      ) {
        return parsed as PanelId[];
      }
    }
  } catch {
    // ignore storage errors
  }
  return ['toolbox', 'canvas', 'inspector'];
}
