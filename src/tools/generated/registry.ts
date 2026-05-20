/** @generated — do not edit by hand */
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

export type ToolTier = 'minimal' | 'standard' | 'full' | 'full_stable';
export type CatalogStatus = 'stable' | 'stub' | 'preview';

const TIER_ORDER: Record<'minimal' | 'standard' | 'full', number> = { minimal: 0, standard: 1, full: 2 };

export const GENERATED_CATALOG = [
  {
    "id": "list_tools_catalog",
    "name": "list_tools_catalog",
    "tier": "minimal",
    "category": "meta",
    "impl": "delegate",
    "status": "stable",
    "description": "Paginated catalog of all MCP tools by tier and category.",
    "delegate": "list_tools_catalog"
  },
  {
    "id": "search_tools",
    "name": "search_tools",
    "tier": "minimal",
    "category": "meta",
    "impl": "delegate",
    "status": "stable",
    "description": "Search tool catalog by keyword.",
    "delegate": "search_tools"
  },
  {
    "id": "get_tool_schema",
    "name": "get_tool_schema",
    "tier": "minimal",
    "category": "meta",
    "impl": "delegate",
    "status": "stable",
    "description": "Get input schema summary for one catalog tool.",
    "delegate": "get_tool_schema"
  },
  {
    "id": "delegate_get_document_info",
    "name": "get_document_info",
    "tier": "minimal",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Delegate to existing get_document_info implementation.",
    "delegate": "get_document_info"
  },
  {
    "id": "delegate_get_selection",
    "name": "get_selection",
    "tier": "minimal",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Delegate to existing get_selection implementation.",
    "delegate": "get_selection"
  },
  {
    "id": "delegate_create_rectangle",
    "name": "create_rectangle",
    "tier": "minimal",
    "category": "draw",
    "impl": "delegate",
    "status": "stable",
    "description": "Delegate to existing create_rectangle implementation.",
    "delegate": "create_rectangle"
  },
  {
    "id": "delegate_create_ellipse",
    "name": "create_ellipse",
    "tier": "minimal",
    "category": "draw",
    "impl": "delegate",
    "status": "stable",
    "description": "Delegate to existing create_ellipse implementation.",
    "delegate": "create_ellipse"
  },
  {
    "id": "delegate_create_line",
    "name": "create_line",
    "tier": "minimal",
    "category": "draw",
    "impl": "delegate",
    "status": "stable",
    "description": "Delegate to existing create_line implementation.",
    "delegate": "create_line"
  },
  {
    "id": "delegate_modify_object",
    "name": "modify_object",
    "tier": "minimal",
    "category": "draw",
    "impl": "delegate",
    "status": "stable",
    "description": "Delegate to existing modify_object implementation.",
    "delegate": "modify_object"
  },
  {
    "id": "delegate_execute_task",
    "name": "execute_task",
    "tier": "minimal",
    "category": "agent",
    "impl": "delegate",
    "status": "stable",
    "description": "Delegate to existing execute_task implementation.",
    "delegate": "execute_task"
  },
  {
    "id": "delegate_execute_script",
    "name": "execute_script",
    "tier": "minimal",
    "category": "agent",
    "impl": "delegate",
    "status": "stable",
    "description": "Delegate to existing execute_script implementation.",
    "delegate": "execute_script"
  },
  {
    "id": "delegate_get_drawing_guidance",
    "name": "get_drawing_guidance",
    "tier": "minimal",
    "category": "guidance",
    "impl": "delegate",
    "status": "stable",
    "description": "Delegate to existing get_drawing_guidance implementation.",
    "delegate": "get_drawing_guidance"
  },
  {
    "id": "delegate_draw_rectangle",
    "name": "draw_rectangle",
    "tier": "minimal",
    "category": "draw",
    "impl": "delegate",
    "status": "stable",
    "description": "Delegate to existing draw_rectangle implementation.",
    "delegate": "draw_rectangle"
  },
  {
    "id": "delegate_draw_star",
    "name": "draw_star",
    "tier": "minimal",
    "category": "draw",
    "impl": "delegate",
    "status": "stable",
    "description": "Delegate to existing draw_star implementation.",
    "delegate": "draw_star"
  },
  {
    "id": "delegate_build_from_recipe",
    "name": "build_from_recipe",
    "tier": "standard",
    "category": "recipe",
    "impl": "delegate",
    "status": "stable",
    "description": "Delegate to existing build_from_recipe implementation.",
    "delegate": "build_from_recipe"
  },
  {
    "id": "delegate_place_file",
    "name": "place_file",
    "tier": "standard",
    "category": "raster",
    "impl": "delegate",
    "status": "stable",
    "description": "Delegate to existing place_file implementation.",
    "delegate": "place_file"
  },
  {
    "id": "delegate_path_import_svg",
    "name": "path_import_svg",
    "tier": "standard",
    "category": "path",
    "impl": "delegate",
    "status": "stable",
    "description": "Delegate to existing path_import_svg implementation.",
    "delegate": "path_import_svg"
  },
  {
    "id": "delegate_capture_preview",
    "name": "capture_preview",
    "tier": "standard",
    "category": "agent",
    "impl": "delegate",
    "status": "stable",
    "description": "Delegate to existing capture_preview implementation.",
    "delegate": "capture_preview"
  },
  {
    "id": "text_set_01",
    "name": "text_set_01",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 1: 8pt ArialMT, RGB(127,237,17). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_02",
    "name": "text_set_02",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 2: 10pt Helvetica, RGB(203,177,1). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_03",
    "name": "text_set_03",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 3: 12pt TimesNewRomanPSMT, RGB(249,96,36). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_04",
    "name": "text_set_04",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 4: 14pt CourierNewPSMT, RGB(246,28,107). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_05",
    "name": "text_set_05",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 5: 16pt Georgia, RGB(194,0,187). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_06",
    "name": "text_set_06",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 6: 18pt Verdana, RGB(116,23,242). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_07",
    "name": "text_set_07",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 7: 20pt TrebuchetMS, RGB(42,88,251). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_08",
    "name": "text_set_08",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 8: 22pt PalatinoLinotype-Roman, RGB(2,168,210). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_09",
    "name": "text_set_09",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 9: 24pt ArialMT, RGB(13,232,136). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_10",
    "name": "text_set_10",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 10: 26pt Helvetica, RGB(69,254,58). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_11",
    "name": "text_set_11",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 11: 28pt TimesNewRomanPSMT, RGB(149,224,8). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_12",
    "name": "text_set_12",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 12: 30pt CourierNewPSMT, RGB(220,156,6). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_13",
    "name": "text_set_13",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 13: 8pt Georgia, RGB(253,75,52). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_14",
    "name": "text_set_14",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 14: 10pt Verdana, RGB(236,16,129). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_15",
    "name": "text_set_15",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 15: 12pt TrebuchetMS, RGB(175,1,205). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_16",
    "name": "text_set_16",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 16: 14pt PalatinoLinotype-Roman, RGB(94,37,250). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_17",
    "name": "text_set_17",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 17: 16pt ArialMT, RGB(27,109,245). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_18",
    "name": "text_set_18",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 18: 18pt Helvetica, RGB(0,189,192). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_19",
    "name": "text_set_19",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 19: 20pt TimesNewRomanPSMT, RGB(24,243,114). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_20",
    "name": "text_set_20",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 20: 22pt CourierNewPSMT, RGB(90,251,40). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_21",
    "name": "text_set_21",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 21: 24pt Georgia, RGB(170,209,2). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_22",
    "name": "text_set_22",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 22: 26pt Verdana, RGB(234,134,14). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_23",
    "name": "text_set_23",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 23: 28pt TrebuchetMS, RGB(254,56,71). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_24",
    "name": "text_set_24",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 24: 30pt PalatinoLinotype-Roman, RGB(223,7,151). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_25",
    "name": "text_set_25",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 25: 8pt ArialMT, RGB(153,6,221). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_26",
    "name": "text_set_26",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 26: 10pt Helvetica, RGB(73,54,254). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_27",
    "name": "text_set_27",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 27: 12pt TimesNewRomanPSMT, RGB(15,131,235). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_28",
    "name": "text_set_28",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 28: 14pt CourierNewPSMT, RGB(2,207,173). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_29",
    "name": "text_set_29",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 29: 16pt Georgia, RGB(39,250,92). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_30",
    "name": "text_set_30",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 30: 18pt Verdana, RGB(112,244,26). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_31",
    "name": "text_set_31",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 31: 20pt TrebuchetMS, RGB(191,191,0). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_32",
    "name": "text_set_32",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 32: 22pt PalatinoLinotype-Roman, RGB(244,112,26). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_33",
    "name": "text_set_33",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 33: 24pt ArialMT, RGB(250,39,92). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_34",
    "name": "text_set_34",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 34: 26pt Helvetica, RGB(207,2,173). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_35",
    "name": "text_set_35",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 35: 28pt TimesNewRomanPSMT, RGB(131,15,235). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_36",
    "name": "text_set_36",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 36: 30pt CourierNewPSMT, RGB(54,73,254). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_37",
    "name": "text_set_37",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 37: 8pt Georgia, RGB(6,153,221). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_38",
    "name": "text_set_38",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 38: 10pt Verdana, RGB(7,223,151). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_39",
    "name": "text_set_39",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 39: 12pt TrebuchetMS, RGB(56,254,71). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "text_set_40",
    "name": "text_set_40",
    "tier": "full",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "Set text style preset 40: 14pt PalatinoLinotype-Roman, RGB(134,234,14). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_01",
    "name": "fill_set_01",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(0, 0, 0) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_02",
    "name": "fill_set_02",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(255, 255, 255) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_03",
    "name": "fill_set_03",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(231, 76, 60) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_04",
    "name": "fill_set_04",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(46, 204, 113) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_05",
    "name": "fill_set_05",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(52, 152, 219) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_06",
    "name": "fill_set_06",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(155, 89, 182) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_07",
    "name": "fill_set_07",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(241, 196, 15) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_08",
    "name": "fill_set_08",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(230, 126, 34) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_09",
    "name": "fill_set_09",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(26, 188, 156) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_10",
    "name": "fill_set_10",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(149, 165, 166) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_11",
    "name": "fill_set_11",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(44, 62, 80) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_12",
    "name": "fill_set_12",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(192, 57, 43) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_13",
    "name": "fill_set_13",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(39, 174, 96) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_14",
    "name": "fill_set_14",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(41, 128, 185) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_15",
    "name": "fill_set_15",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(142, 68, 173) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_16",
    "name": "fill_set_16",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(243, 156, 18) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_17",
    "name": "fill_set_17",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(211, 84, 0) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_18",
    "name": "fill_set_18",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(22, 160, 133) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_19",
    "name": "fill_set_19",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(127, 140, 141) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_20",
    "name": "fill_set_20",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(52, 73, 94) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_21",
    "name": "fill_set_21",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(255, 99, 132) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_22",
    "name": "fill_set_22",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(54, 162, 235) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_23",
    "name": "fill_set_23",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(255, 206, 86) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_24",
    "name": "fill_set_24",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(75, 192, 192) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_25",
    "name": "fill_set_25",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(153, 102, 255) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_26",
    "name": "fill_set_26",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(255, 159, 64) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_27",
    "name": "fill_set_27",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(199, 199, 199) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_28",
    "name": "fill_set_28",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(83, 102, 255) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_29",
    "name": "fill_set_29",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(255, 99, 255) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_30",
    "name": "fill_set_30",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(99, 255, 132) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_31",
    "name": "fill_set_31",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(0, 122, 204) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_32",
    "name": "fill_set_32",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(204, 0, 102) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_33",
    "name": "fill_set_33",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(102, 204, 0) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_34",
    "name": "fill_set_34",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(204, 102, 0) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "fill_set_35",
    "name": "fill_set_35",
    "tier": "full",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "Apply fill RGB(128, 0, 128) to selection targets. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_01",
    "name": "transform_01",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (rotation). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_02",
    "name": "transform_02",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (scaleX, scaleY). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_03",
    "name": "transform_03",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (x, y). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_04",
    "name": "transform_04",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (width, height). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_05",
    "name": "transform_05",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (rotation, scaleX). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_06",
    "name": "transform_06",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (x, y, rotation). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_07",
    "name": "transform_07",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (rotation). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_08",
    "name": "transform_08",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (scaleX, scaleY). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_09",
    "name": "transform_09",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (x, y). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_10",
    "name": "transform_10",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (width, height). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_11",
    "name": "transform_11",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (rotation, scaleX). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_12",
    "name": "transform_12",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (x, y, rotation). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_13",
    "name": "transform_13",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (rotation). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_14",
    "name": "transform_14",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (scaleX, scaleY). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_15",
    "name": "transform_15",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (x, y). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_16",
    "name": "transform_16",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (width, height). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_17",
    "name": "transform_17",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (rotation, scaleX). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_18",
    "name": "transform_18",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (x, y, rotation). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_19",
    "name": "transform_19",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (rotation). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_20",
    "name": "transform_20",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (scaleX, scaleY). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_21",
    "name": "transform_21",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (x, y). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_22",
    "name": "transform_22",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (width, height). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_23",
    "name": "transform_23",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (rotation, scaleX). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_24",
    "name": "transform_24",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (x, y, rotation). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_25",
    "name": "transform_25",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (rotation). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_26",
    "name": "transform_26",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (scaleX, scaleY). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_27",
    "name": "transform_27",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (x, y). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_28",
    "name": "transform_28",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (width, height). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_29",
    "name": "transform_29",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (rotation, scaleX). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "transform_30",
    "name": "transform_30",
    "tier": "full",
    "category": "transform",
    "impl": "soc",
    "status": "stable",
    "description": "Transform selection via element_modify (x, y, rotation). Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_01",
    "name": "path_op_01",
    "tier": "full",
    "category": "path",
    "impl": "delegate",
    "status": "stable",
    "description": "Boolean paths (union/subtract/intersect/xor) on selection. Vector-first; use get_drawing_guidance.",
    "delegate": "path_boolean"
  },
  {
    "id": "path_op_02",
    "name": "path_op_02",
    "tier": "full",
    "category": "path",
    "impl": "delegate",
    "status": "stable",
    "description": "Offset selected paths by distance preset. Vector-first; use get_drawing_guidance.",
    "delegate": "offset_path"
  },
  {
    "id": "path_op_03",
    "name": "path_op_03",
    "tier": "full",
    "category": "path",
    "impl": "delegate",
    "status": "stable",
    "description": "Simplify selected path geometry. Vector-first; use get_drawing_guidance.",
    "delegate": "simplify_path"
  },
  {
    "id": "path_op_04",
    "name": "path_op_04",
    "tier": "full",
    "category": "path",
    "impl": "delegate",
    "status": "stable",
    "description": "Import SVG path data into the document. Vector-first; use get_drawing_guidance.",
    "delegate": "path_import_svg"
  },
  {
    "id": "path_op_05",
    "name": "path_op_05",
    "tier": "full",
    "category": "path",
    "impl": "delegate",
    "status": "stable",
    "description": "Convert text/selection to vector outlines. Vector-first; use get_drawing_guidance.",
    "delegate": "convert_to_outlines"
  },
  {
    "id": "path_op_06",
    "name": "path_op_06",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 6 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_07",
    "name": "path_op_07",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 7 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_08",
    "name": "path_op_08",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 8 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_09",
    "name": "path_op_09",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 9 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_10",
    "name": "path_op_10",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 10 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_11",
    "name": "path_op_11",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 11 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_12",
    "name": "path_op_12",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 12 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_13",
    "name": "path_op_13",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 13 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_14",
    "name": "path_op_14",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 14 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_15",
    "name": "path_op_15",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 15 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_16",
    "name": "path_op_16",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 16 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_17",
    "name": "path_op_17",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 17 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_18",
    "name": "path_op_18",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 18 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_19",
    "name": "path_op_19",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 19 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_20",
    "name": "path_op_20",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 20 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_21",
    "name": "path_op_21",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 21 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_22",
    "name": "path_op_22",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 22 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_23",
    "name": "path_op_23",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 23 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_24",
    "name": "path_op_24",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 24 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "path_op_25",
    "name": "path_op_25",
    "tier": "full",
    "category": "path",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Path operation preset 25 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "read_get_01",
    "name": "read_get_01",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_document_info (preset 1). Vector-first; use get_drawing_guidance.",
    "delegate": "get_document_info"
  },
  {
    "id": "read_get_02",
    "name": "read_get_02",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_selection (preset 2). Vector-first; use get_drawing_guidance.",
    "delegate": "get_selection"
  },
  {
    "id": "read_get_03",
    "name": "read_get_03",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_artboards (preset 3). Vector-first; use get_drawing_guidance.",
    "delegate": "get_artboards"
  },
  {
    "id": "read_get_04",
    "name": "read_get_04",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_layers (preset 4). Vector-first; use get_drawing_guidance.",
    "delegate": "get_layers"
  },
  {
    "id": "read_get_05",
    "name": "read_get_05",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via list_text_frames (preset 5). Vector-first; use get_drawing_guidance.",
    "delegate": "list_text_frames"
  },
  {
    "id": "read_get_06",
    "name": "read_get_06",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_text_frame_detail (preset 6). Vector-first; use get_drawing_guidance.",
    "delegate": "get_text_frame_detail"
  },
  {
    "id": "read_get_07",
    "name": "read_get_07",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_colors (preset 7). Vector-first; use get_drawing_guidance.",
    "delegate": "get_colors"
  },
  {
    "id": "read_get_08",
    "name": "read_get_08",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_path_items (preset 8). Vector-first; use get_drawing_guidance.",
    "delegate": "get_path_items"
  },
  {
    "id": "read_get_09",
    "name": "read_get_09",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_guidelines (preset 9). Vector-first; use get_drawing_guidance.",
    "delegate": "get_guidelines"
  },
  {
    "id": "read_get_10",
    "name": "read_get_10",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_groups (preset 10). Vector-first; use get_drawing_guidance.",
    "delegate": "get_groups"
  },
  {
    "id": "read_get_11",
    "name": "read_get_11",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_effects (preset 11). Vector-first; use get_drawing_guidance.",
    "delegate": "get_effects"
  },
  {
    "id": "read_get_12",
    "name": "read_get_12",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_images (preset 12). Vector-first; use get_drawing_guidance.",
    "delegate": "get_images"
  },
  {
    "id": "read_get_13",
    "name": "read_get_13",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_symbols (preset 13). Vector-first; use get_drawing_guidance.",
    "delegate": "get_symbols"
  },
  {
    "id": "read_get_14",
    "name": "read_get_14",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_document_structure (preset 14). Vector-first; use get_drawing_guidance.",
    "delegate": "get_document_structure"
  },
  {
    "id": "read_get_15",
    "name": "read_get_15",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via find_objects (preset 15). Vector-first; use get_drawing_guidance.",
    "delegate": "find_objects"
  },
  {
    "id": "read_get_16",
    "name": "read_get_16",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via check_contrast (preset 16). Vector-first; use get_drawing_guidance.",
    "delegate": "check_contrast"
  },
  {
    "id": "read_get_17",
    "name": "read_get_17",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via extract_design_tokens (preset 17). Vector-first; use get_drawing_guidance.",
    "delegate": "extract_design_tokens"
  },
  {
    "id": "read_get_18",
    "name": "read_get_18",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_overprint_info (preset 18). Vector-first; use get_drawing_guidance.",
    "delegate": "get_overprint_info"
  },
  {
    "id": "read_get_19",
    "name": "read_get_19",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_separation_info (preset 19). Vector-first; use get_drawing_guidance.",
    "delegate": "get_separation_info"
  },
  {
    "id": "read_get_20",
    "name": "read_get_20",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_ordered_selection (preset 20). Vector-first; use get_drawing_guidance.",
    "delegate": "get_ordered_selection"
  },
  {
    "id": "read_get_21",
    "name": "read_get_21",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via query_items (preset 21). Vector-first; use get_drawing_guidance.",
    "delegate": "query_items"
  },
  {
    "id": "read_get_22",
    "name": "read_get_22",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_document_context (preset 22). Vector-first; use get_drawing_guidance.",
    "delegate": "get_document_context"
  },
  {
    "id": "read_get_23",
    "name": "read_get_23",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via list_libraries (preset 23). Vector-first; use get_drawing_guidance.",
    "delegate": "list_libraries"
  },
  {
    "id": "read_get_24",
    "name": "read_get_24",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via capture_preview (preset 24). Vector-first; use get_drawing_guidance.",
    "delegate": "capture_preview"
  },
  {
    "id": "read_get_25",
    "name": "read_get_25",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via preflight_check (preset 25). Vector-first; use get_drawing_guidance.",
    "delegate": "preflight_check"
  },
  {
    "id": "read_get_26",
    "name": "read_get_26",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via check_text_consistency (preset 26). Vector-first; use get_drawing_guidance.",
    "delegate": "check_text_consistency"
  },
  {
    "id": "read_get_27",
    "name": "read_get_27",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_document_info (preset 27). Vector-first; use get_drawing_guidance.",
    "delegate": "get_document_info"
  },
  {
    "id": "read_get_28",
    "name": "read_get_28",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_selection (preset 28). Vector-first; use get_drawing_guidance.",
    "delegate": "get_selection"
  },
  {
    "id": "read_get_29",
    "name": "read_get_29",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_artboards (preset 29). Vector-first; use get_drawing_guidance.",
    "delegate": "get_artboards"
  },
  {
    "id": "read_get_30",
    "name": "read_get_30",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_layers (preset 30). Vector-first; use get_drawing_guidance.",
    "delegate": "get_layers"
  },
  {
    "id": "read_get_31",
    "name": "read_get_31",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via list_text_frames (preset 31). Vector-first; use get_drawing_guidance.",
    "delegate": "list_text_frames"
  },
  {
    "id": "read_get_32",
    "name": "read_get_32",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_text_frame_detail (preset 32). Vector-first; use get_drawing_guidance.",
    "delegate": "get_text_frame_detail"
  },
  {
    "id": "read_get_33",
    "name": "read_get_33",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_colors (preset 33). Vector-first; use get_drawing_guidance.",
    "delegate": "get_colors"
  },
  {
    "id": "read_get_34",
    "name": "read_get_34",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_path_items (preset 34). Vector-first; use get_drawing_guidance.",
    "delegate": "get_path_items"
  },
  {
    "id": "read_get_35",
    "name": "read_get_35",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_guidelines (preset 35). Vector-first; use get_drawing_guidance.",
    "delegate": "get_guidelines"
  },
  {
    "id": "read_get_36",
    "name": "read_get_36",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_groups (preset 36). Vector-first; use get_drawing_guidance.",
    "delegate": "get_groups"
  },
  {
    "id": "read_get_37",
    "name": "read_get_37",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_effects (preset 37). Vector-first; use get_drawing_guidance.",
    "delegate": "get_effects"
  },
  {
    "id": "read_get_38",
    "name": "read_get_38",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_images (preset 38). Vector-first; use get_drawing_guidance.",
    "delegate": "get_images"
  },
  {
    "id": "read_get_39",
    "name": "read_get_39",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_symbols (preset 39). Vector-first; use get_drawing_guidance.",
    "delegate": "get_symbols"
  },
  {
    "id": "read_get_40",
    "name": "read_get_40",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_document_structure (preset 40). Vector-first; use get_drawing_guidance.",
    "delegate": "get_document_structure"
  },
  {
    "id": "read_get_41",
    "name": "read_get_41",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via find_objects (preset 41). Vector-first; use get_drawing_guidance.",
    "delegate": "find_objects"
  },
  {
    "id": "read_get_42",
    "name": "read_get_42",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via check_contrast (preset 42). Vector-first; use get_drawing_guidance.",
    "delegate": "check_contrast"
  },
  {
    "id": "read_get_43",
    "name": "read_get_43",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via extract_design_tokens (preset 43). Vector-first; use get_drawing_guidance.",
    "delegate": "extract_design_tokens"
  },
  {
    "id": "read_get_44",
    "name": "read_get_44",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_overprint_info (preset 44). Vector-first; use get_drawing_guidance.",
    "delegate": "get_overprint_info"
  },
  {
    "id": "read_get_45",
    "name": "read_get_45",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_separation_info (preset 45). Vector-first; use get_drawing_guidance.",
    "delegate": "get_separation_info"
  },
  {
    "id": "read_get_46",
    "name": "read_get_46",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_ordered_selection (preset 46). Vector-first; use get_drawing_guidance.",
    "delegate": "get_ordered_selection"
  },
  {
    "id": "read_get_47",
    "name": "read_get_47",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via query_items (preset 47). Vector-first; use get_drawing_guidance.",
    "delegate": "query_items"
  },
  {
    "id": "read_get_48",
    "name": "read_get_48",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via get_document_context (preset 48). Vector-first; use get_drawing_guidance.",
    "delegate": "get_document_context"
  },
  {
    "id": "read_get_49",
    "name": "read_get_49",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via list_libraries (preset 49). Vector-first; use get_drawing_guidance.",
    "delegate": "list_libraries"
  },
  {
    "id": "read_get_50",
    "name": "read_get_50",
    "tier": "full",
    "category": "read",
    "impl": "delegate",
    "status": "stable",
    "description": "Read document state via capture_preview (preset 50). Vector-first; use get_drawing_guidance.",
    "delegate": "capture_preview"
  },
  {
    "id": "export_preset_01",
    "name": "export_preset_01",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export (preset 1). Vector-first; use get_drawing_guidance.",
    "delegate": "export"
  },
  {
    "id": "export_preset_02",
    "name": "export_preset_02",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export_pdf (preset 2). Vector-first; use get_drawing_guidance.",
    "delegate": "export_pdf"
  },
  {
    "id": "export_preset_03",
    "name": "export_preset_03",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export_document (preset 3). Vector-first; use get_drawing_guidance.",
    "delegate": "export_document"
  },
  {
    "id": "export_preset_04",
    "name": "export_preset_04",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export (preset 4). Vector-first; use get_drawing_guidance.",
    "delegate": "export"
  },
  {
    "id": "export_preset_05",
    "name": "export_preset_05",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export_pdf (preset 5). Vector-first; use get_drawing_guidance.",
    "delegate": "export_pdf"
  },
  {
    "id": "export_preset_06",
    "name": "export_preset_06",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export_document (preset 6). Vector-first; use get_drawing_guidance.",
    "delegate": "export_document"
  },
  {
    "id": "export_preset_07",
    "name": "export_preset_07",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export (preset 7). Vector-first; use get_drawing_guidance.",
    "delegate": "export"
  },
  {
    "id": "export_preset_08",
    "name": "export_preset_08",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export_pdf (preset 8). Vector-first; use get_drawing_guidance.",
    "delegate": "export_pdf"
  },
  {
    "id": "export_preset_09",
    "name": "export_preset_09",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export_document (preset 9). Vector-first; use get_drawing_guidance.",
    "delegate": "export_document"
  },
  {
    "id": "export_preset_10",
    "name": "export_preset_10",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export (preset 10). Vector-first; use get_drawing_guidance.",
    "delegate": "export"
  },
  {
    "id": "export_preset_11",
    "name": "export_preset_11",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export_pdf (preset 11). Vector-first; use get_drawing_guidance.",
    "delegate": "export_pdf"
  },
  {
    "id": "export_preset_12",
    "name": "export_preset_12",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export_document (preset 12). Vector-first; use get_drawing_guidance.",
    "delegate": "export_document"
  },
  {
    "id": "export_preset_13",
    "name": "export_preset_13",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export (preset 13). Vector-first; use get_drawing_guidance.",
    "delegate": "export"
  },
  {
    "id": "export_preset_14",
    "name": "export_preset_14",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export_pdf (preset 14). Vector-first; use get_drawing_guidance.",
    "delegate": "export_pdf"
  },
  {
    "id": "export_preset_15",
    "name": "export_preset_15",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export_document (preset 15). Vector-first; use get_drawing_guidance.",
    "delegate": "export_document"
  },
  {
    "id": "export_preset_16",
    "name": "export_preset_16",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export (preset 16). Vector-first; use get_drawing_guidance.",
    "delegate": "export"
  },
  {
    "id": "export_preset_17",
    "name": "export_preset_17",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export_pdf (preset 17). Vector-first; use get_drawing_guidance.",
    "delegate": "export_pdf"
  },
  {
    "id": "export_preset_18",
    "name": "export_preset_18",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export_document (preset 18). Vector-first; use get_drawing_guidance.",
    "delegate": "export_document"
  },
  {
    "id": "export_preset_19",
    "name": "export_preset_19",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export (preset 19). Vector-first; use get_drawing_guidance.",
    "delegate": "export"
  },
  {
    "id": "export_preset_20",
    "name": "export_preset_20",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export_pdf (preset 20). Vector-first; use get_drawing_guidance.",
    "delegate": "export_pdf"
  },
  {
    "id": "export_preset_21",
    "name": "export_preset_21",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export_document (preset 21). Vector-first; use get_drawing_guidance.",
    "delegate": "export_document"
  },
  {
    "id": "export_preset_22",
    "name": "export_preset_22",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export (preset 22). Vector-first; use get_drawing_guidance.",
    "delegate": "export"
  },
  {
    "id": "export_preset_23",
    "name": "export_preset_23",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export_pdf (preset 23). Vector-first; use get_drawing_guidance.",
    "delegate": "export_pdf"
  },
  {
    "id": "export_preset_24",
    "name": "export_preset_24",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export_document (preset 24). Vector-first; use get_drawing_guidance.",
    "delegate": "export_document"
  },
  {
    "id": "export_preset_25",
    "name": "export_preset_25",
    "tier": "full",
    "category": "export",
    "impl": "delegate",
    "status": "stable",
    "description": "Export via export (preset 25). Vector-first; use get_drawing_guidance.",
    "delegate": "export"
  },
  {
    "id": "effect_apply_01",
    "name": "effect_apply_01",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 1 — will map to style_set_opacity (100%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "effect_apply_02",
    "name": "effect_apply_02",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 2 — will map to style_set_opacity (95%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "effect_apply_03",
    "name": "effect_apply_03",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 3 — will map to style_set_opacity (90%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "effect_apply_04",
    "name": "effect_apply_04",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 4 — will map to style_set_opacity (85%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "effect_apply_05",
    "name": "effect_apply_05",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 5 — will map to style_set_opacity (80%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "effect_apply_06",
    "name": "effect_apply_06",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 6 — will map to style_set_opacity (75%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "effect_apply_07",
    "name": "effect_apply_07",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 7 — will map to style_set_opacity (70%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "effect_apply_08",
    "name": "effect_apply_08",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 8 — will map to style_set_opacity (65%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "effect_apply_09",
    "name": "effect_apply_09",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 9 — will map to style_set_opacity (60%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "effect_apply_10",
    "name": "effect_apply_10",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 10 — will map to style_set_opacity (55%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "effect_apply_11",
    "name": "effect_apply_11",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 11 — will map to style_set_opacity (50%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "effect_apply_12",
    "name": "effect_apply_12",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 12 — will map to style_set_opacity (45%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "effect_apply_13",
    "name": "effect_apply_13",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 13 — will map to style_set_opacity (40%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "effect_apply_14",
    "name": "effect_apply_14",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 14 — will map to style_set_opacity (35%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "effect_apply_15",
    "name": "effect_apply_15",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 15 — will map to style_set_opacity (30%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "effect_apply_16",
    "name": "effect_apply_16",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 16 — will map to style_set_opacity (25%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "effect_apply_17",
    "name": "effect_apply_17",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 17 — will map to style_set_opacity (20%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "effect_apply_18",
    "name": "effect_apply_18",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 18 — will map to style_set_opacity (15%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "effect_apply_19",
    "name": "effect_apply_19",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 19 — will map to style_set_opacity (10%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "effect_apply_20",
    "name": "effect_apply_20",
    "tier": "full",
    "category": "effect",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Effect preset 20 — will map to style_set_opacity (5%) when appearance APIs ship. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "artboard_01",
    "name": "artboard_01",
    "tier": "full",
    "category": "artboard",
    "impl": "delegate",
    "status": "stable",
    "description": "List artboards in the active document. Vector-first; use get_drawing_guidance.",
    "delegate": "get_artboards"
  },
  {
    "id": "artboard_02",
    "name": "artboard_02",
    "tier": "full",
    "category": "artboard",
    "impl": "delegate",
    "status": "stable",
    "description": "Create, resize, or reorder artboards. Vector-first; use get_drawing_guidance.",
    "delegate": "manage_artboards"
  },
  {
    "id": "artboard_03",
    "name": "artboard_03",
    "tier": "full",
    "category": "artboard",
    "impl": "delegate",
    "status": "stable",
    "description": "Create a new document with artboard preset dimensions. Vector-first; use get_drawing_guidance.",
    "delegate": "create_document"
  },
  {
    "id": "artboard_04",
    "name": "artboard_04",
    "tier": "full",
    "category": "artboard",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Artboard preset 4 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "artboard_05",
    "name": "artboard_05",
    "tier": "full",
    "category": "artboard",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Artboard preset 5 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "artboard_06",
    "name": "artboard_06",
    "tier": "full",
    "category": "artboard",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Artboard preset 6 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "artboard_07",
    "name": "artboard_07",
    "tier": "full",
    "category": "artboard",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Artboard preset 7 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "artboard_08",
    "name": "artboard_08",
    "tier": "full",
    "category": "artboard",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Artboard preset 8 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "artboard_09",
    "name": "artboard_09",
    "tier": "full",
    "category": "artboard",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Artboard preset 9 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "artboard_10",
    "name": "artboard_10",
    "tier": "full",
    "category": "artboard",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Artboard preset 10 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "artboard_11",
    "name": "artboard_11",
    "tier": "full",
    "category": "artboard",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Artboard preset 11 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "artboard_12",
    "name": "artboard_12",
    "tier": "full",
    "category": "artboard",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Artboard preset 12 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "artboard_13",
    "name": "artboard_13",
    "tier": "full",
    "category": "artboard",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Artboard preset 13 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "artboard_14",
    "name": "artboard_14",
    "tier": "full",
    "category": "artboard",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Artboard preset 14 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "artboard_15",
    "name": "artboard_15",
    "tier": "full",
    "category": "artboard",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Artboard preset 15 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "artboard_16",
    "name": "artboard_16",
    "tier": "full",
    "category": "artboard",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Artboard preset 16 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "artboard_17",
    "name": "artboard_17",
    "tier": "full",
    "category": "artboard",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Artboard preset 17 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "artboard_18",
    "name": "artboard_18",
    "tier": "full",
    "category": "artboard",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Artboard preset 18 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "artboard_19",
    "name": "artboard_19",
    "tier": "full",
    "category": "artboard",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Artboard preset 19 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "artboard_20",
    "name": "artboard_20",
    "tier": "full",
    "category": "artboard",
    "impl": "jsx",
    "status": "stub",
    "description": "[STUB] Artboard preset 20 — not yet implemented. Vector-first; use get_drawing_guidance."
  },
  {
    "id": "soc_align_horizontal_left",
    "name": "soc_align_horizontal_left",
    "tier": "standard",
    "category": "layout",
    "impl": "soc",
    "status": "stable",
    "description": "SOC align_horizontal with preset {\"mode\":\"left\"}. Prefer vectors over AI image generation."
  },
  {
    "id": "soc_align_horizontal_center",
    "name": "soc_align_horizontal_center",
    "tier": "standard",
    "category": "layout",
    "impl": "soc",
    "status": "stable",
    "description": "SOC align_horizontal with preset {\"mode\":\"center\"}. Prefer vectors over AI image generation."
  },
  {
    "id": "soc_align_horizontal_right",
    "name": "soc_align_horizontal_right",
    "tier": "standard",
    "category": "layout",
    "impl": "soc",
    "status": "stable",
    "description": "SOC align_horizontal with preset {\"mode\":\"right\"}. Prefer vectors over AI image generation."
  },
  {
    "id": "soc_align_vertical_top",
    "name": "soc_align_vertical_top",
    "tier": "standard",
    "category": "layout",
    "impl": "soc",
    "status": "stable",
    "description": "SOC align_vertical with preset {\"mode\":\"top\"}. Prefer vectors over AI image generation."
  },
  {
    "id": "soc_align_vertical_center",
    "name": "soc_align_vertical_center",
    "tier": "standard",
    "category": "layout",
    "impl": "soc",
    "status": "stable",
    "description": "SOC align_vertical with preset {\"mode\":\"center\"}. Prefer vectors over AI image generation."
  },
  {
    "id": "soc_align_vertical_bottom",
    "name": "soc_align_vertical_bottom",
    "tier": "standard",
    "category": "layout",
    "impl": "soc",
    "status": "stable",
    "description": "SOC align_vertical with preset {\"mode\":\"bottom\"}. Prefer vectors over AI image generation."
  },
  {
    "id": "soc_distribute_horizontal",
    "name": "soc_distribute_horizontal",
    "tier": "standard",
    "category": "layout",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation distribute_horizontal. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_distribute_vertical",
    "name": "soc_distribute_vertical",
    "tier": "standard",
    "category": "layout",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation distribute_vertical. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_style_set_fill",
    "name": "soc_style_set_fill",
    "tier": "standard",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation style_set_fill. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_style_set_stroke",
    "name": "soc_style_set_stroke",
    "tier": "standard",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation style_set_stroke. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_style_set_opacity",
    "name": "soc_style_set_opacity",
    "tier": "standard",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation style_set_opacity. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_style_remove_fill",
    "name": "soc_style_remove_fill",
    "tier": "standard",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation style_remove_fill. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_style_remove_stroke",
    "name": "soc_style_remove_stroke",
    "tier": "standard",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation style_remove_stroke. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_style_snapshot",
    "name": "soc_style_snapshot",
    "tier": "standard",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation style_snapshot. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_style_clone",
    "name": "soc_style_clone",
    "tier": "standard",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation style_clone. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_style_set_gradient",
    "name": "soc_style_set_gradient",
    "tier": "standard",
    "category": "style",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation style_set_gradient. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_layer_create",
    "name": "soc_layer_create",
    "tier": "standard",
    "category": "layer",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation layer_create. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_layer_activate",
    "name": "soc_layer_activate",
    "tier": "standard",
    "category": "layer",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation layer_activate. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_layer_lock",
    "name": "soc_layer_lock",
    "tier": "standard",
    "category": "layer",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation layer_lock. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_layer_visible",
    "name": "soc_layer_visible",
    "tier": "standard",
    "category": "layer",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation layer_visible. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_layer_delete",
    "name": "soc_layer_delete",
    "tier": "standard",
    "category": "layer",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation layer_delete. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_layer_list",
    "name": "soc_layer_list",
    "tier": "standard",
    "category": "layer",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation layer_list. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_group_create",
    "name": "soc_group_create",
    "tier": "standard",
    "category": "group",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation group_create. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_group_ungroup",
    "name": "soc_group_ungroup",
    "tier": "standard",
    "category": "group",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation group_ungroup. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_zorder_front",
    "name": "soc_zorder_front",
    "tier": "standard",
    "category": "group",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation zorder_front. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_zorder_back",
    "name": "soc_zorder_back",
    "tier": "standard",
    "category": "group",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation zorder_back. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_zorder_forward",
    "name": "soc_zorder_forward",
    "tier": "standard",
    "category": "group",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation zorder_forward. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_zorder_backward",
    "name": "soc_zorder_backward",
    "tier": "standard",
    "category": "group",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation zorder_backward. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_clip_create",
    "name": "soc_clip_create",
    "tier": "standard",
    "category": "group",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation clip_create. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_element_modify",
    "name": "soc_element_modify",
    "tier": "standard",
    "category": "draw",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation element_modify. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_element_delete",
    "name": "soc_element_delete",
    "tier": "standard",
    "category": "draw",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation element_delete. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_element_replace",
    "name": "soc_element_replace",
    "tier": "standard",
    "category": "draw",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation element_replace. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_element_create_batch",
    "name": "soc_element_create_batch",
    "tier": "standard",
    "category": "draw",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation element_create_batch. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_text_set_content",
    "name": "soc_text_set_content",
    "tier": "standard",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation text_set_content. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_text_set_style",
    "name": "soc_text_set_style",
    "tier": "standard",
    "category": "text",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation text_set_style. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_assert_count",
    "name": "soc_assert_count",
    "tier": "standard",
    "category": "assert",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation assert_count. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_assert_bounds",
    "name": "soc_assert_bounds",
    "tier": "standard",
    "category": "assert",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation assert_bounds. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_assert_exists",
    "name": "soc_assert_exists",
    "tier": "standard",
    "category": "assert",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation assert_exists. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_assert_style",
    "name": "soc_assert_style",
    "tier": "standard",
    "category": "assert",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation assert_style. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_assert_text",
    "name": "soc_assert_text",
    "tier": "standard",
    "category": "assert",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation assert_text. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_assert_alignment",
    "name": "soc_assert_alignment",
    "tier": "standard",
    "category": "assert",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation assert_alignment. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_assert_z_order",
    "name": "soc_assert_z_order",
    "tier": "standard",
    "category": "assert",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation assert_z_order. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_assert_layer_order",
    "name": "soc_assert_layer_order",
    "tier": "standard",
    "category": "assert",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation assert_layer_order. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_measure_bounds",
    "name": "soc_measure_bounds",
    "tier": "standard",
    "category": "measure",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation measure_bounds. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_snapshot_structure",
    "name": "soc_snapshot_structure",
    "tier": "standard",
    "category": "measure",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation snapshot_structure. Use get_drawing_guidance for workflow."
  },
  {
    "id": "soc_hash_structure",
    "name": "soc_hash_structure",
    "tier": "standard",
    "category": "measure",
    "impl": "soc",
    "status": "stable",
    "description": "SOC operation hash_structure. Use get_drawing_guidance for workflow."
  },
  {
    "id": "recipe_arrow",
    "name": "recipe_build_arrow",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"arrow\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_badge",
    "name": "recipe_build_badge",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"badge\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_donut",
    "name": "recipe_build_donut",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"donut\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_speech_bubble",
    "name": "recipe_build_speech_bubble",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"speech_bubble\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_heart",
    "name": "recipe_build_heart",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"heart\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_gear",
    "name": "recipe_build_gear",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"gear\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_icon_grid_3x3",
    "name": "recipe_build_icon_grid_3x3",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"icon_grid_3x3\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_checkmark",
    "name": "recipe_build_checkmark",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"checkmark\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_underline_highlight",
    "name": "recipe_build_underline_highlight",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"underline_highlight\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_star_badge",
    "name": "recipe_build_star_badge",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"star_badge\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_button_primary",
    "name": "recipe_build_button_primary",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"button_primary\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_button_secondary",
    "name": "recipe_build_button_secondary",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"button_secondary\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_toggle_on",
    "name": "recipe_build_toggle_on",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"toggle_on\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_toggle_off",
    "name": "recipe_build_toggle_off",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"toggle_off\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_input_field",
    "name": "recipe_build_input_field",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"input_field\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_card_ui",
    "name": "recipe_build_card_ui",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"card_ui\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_modal_dialog",
    "name": "recipe_build_modal_dialog",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"modal_dialog\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_tab_bar",
    "name": "recipe_build_tab_bar",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"tab_bar\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_breadcrumb",
    "name": "recipe_build_breadcrumb",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"breadcrumb\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_pagination",
    "name": "recipe_build_pagination",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"pagination\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_avatar_circle",
    "name": "recipe_build_avatar_circle",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"avatar_circle\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_avatar_square",
    "name": "recipe_build_avatar_square",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"avatar_square\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_icon_home",
    "name": "recipe_build_icon_home",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"icon_home\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_icon_settings",
    "name": "recipe_build_icon_settings",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"icon_settings\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_icon_search",
    "name": "recipe_build_icon_search",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"icon_search\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_icon_menu",
    "name": "recipe_build_icon_menu",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"icon_menu\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_icon_close",
    "name": "recipe_build_icon_close",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"icon_close\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_icon_plus",
    "name": "recipe_build_icon_plus",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"icon_plus\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_icon_minus",
    "name": "recipe_build_icon_minus",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"icon_minus\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_icon_check",
    "name": "recipe_build_icon_check",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"icon_check\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_icon_warning",
    "name": "recipe_build_icon_warning",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"icon_warning\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_icon_error",
    "name": "recipe_build_icon_error",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"icon_error\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_icon_info",
    "name": "recipe_build_icon_info",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"icon_info\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_social_facebook",
    "name": "recipe_build_social_facebook",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"social_facebook\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_social_twitter",
    "name": "recipe_build_social_twitter",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"social_twitter\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_social_instagram",
    "name": "recipe_build_social_instagram",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"social_instagram\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_social_linkedin",
    "name": "recipe_build_social_linkedin",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"social_linkedin\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_social_youtube",
    "name": "recipe_build_social_youtube",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"social_youtube\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_flowchart_process",
    "name": "recipe_build_flowchart_process",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"flowchart_process\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_flowchart_decision",
    "name": "recipe_build_flowchart_decision",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"flowchart_decision\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_flowchart_terminator",
    "name": "recipe_build_flowchart_terminator",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"flowchart_terminator\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_flowchart_connector",
    "name": "recipe_build_flowchart_connector",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"flowchart_connector\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_diagram_arrow_right",
    "name": "recipe_build_diagram_arrow_right",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"diagram_arrow_right\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_diagram_arrow_left",
    "name": "recipe_build_diagram_arrow_left",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"diagram_arrow_left\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_diagram_arrow_bidirectional",
    "name": "recipe_build_diagram_arrow_bidirectional",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"diagram_arrow_bidirectional\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_print_label_round",
    "name": "recipe_build_print_label_round",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"print_label_round\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_print_label_rect",
    "name": "recipe_build_print_label_rect",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"print_label_rect\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_print_sticker",
    "name": "recipe_build_print_sticker",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"print_sticker\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_print_badge_pin",
    "name": "recipe_build_print_badge_pin",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"print_badge_pin\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_print_ribbon",
    "name": "recipe_build_print_ribbon",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"print_ribbon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_banner_horizontal",
    "name": "recipe_build_banner_horizontal",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"banner_horizontal\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_banner_vertical",
    "name": "recipe_build_banner_vertical",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"banner_vertical\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_ribbon_award",
    "name": "recipe_build_ribbon_award",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"ribbon_award\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_wreath_simple",
    "name": "recipe_build_wreath_simple",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"wreath_simple\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_burst_star",
    "name": "recipe_build_burst_star",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"burst_star\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_grid_2x2",
    "name": "recipe_build_grid_2x2",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"grid_2x2\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_grid_3x3",
    "name": "recipe_build_grid_3x3",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"grid_3x3\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_grid_4x4",
    "name": "recipe_build_grid_4x4",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"grid_4x4\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_grid_columns_3",
    "name": "recipe_build_grid_columns_3",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"grid_columns_3\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_grid_columns_4",
    "name": "recipe_build_grid_columns_4",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"grid_columns_4\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_baseline_grid",
    "name": "recipe_build_baseline_grid",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"baseline_grid\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_divider_horizontal",
    "name": "recipe_build_divider_horizontal",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"divider_horizontal\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_divider_vertical",
    "name": "recipe_build_divider_vertical",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"divider_vertical\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_quote_mark",
    "name": "recipe_build_quote_mark",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"quote_mark\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_bullet_circle",
    "name": "recipe_build_bullet_circle",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"bullet_circle\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_bullet_square",
    "name": "recipe_build_bullet_square",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"bullet_square\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_numbered_circle",
    "name": "recipe_build_numbered_circle",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"numbered_circle\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_progress_bar",
    "name": "recipe_build_progress_bar",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"progress_bar\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_slider_track",
    "name": "recipe_build_slider_track",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"slider_track\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_slider_thumb",
    "name": "recipe_build_slider_thumb",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"slider_thumb\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_checkbox_checked",
    "name": "recipe_build_checkbox_checked",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"checkbox_checked\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_checkbox_unchecked",
    "name": "recipe_build_checkbox_unchecked",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"checkbox_unchecked\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_radio_selected",
    "name": "recipe_build_radio_selected",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"radio_selected\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_radio_unselected",
    "name": "recipe_build_radio_unselected",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"radio_unselected\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_tag_pill",
    "name": "recipe_build_tag_pill",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"tag_pill\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_chip_small",
    "name": "recipe_build_chip_small",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"chip_small\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_notification_dot",
    "name": "recipe_build_notification_dot",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"notification_dot\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_tooltip_box",
    "name": "recipe_build_tooltip_box",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"tooltip_box\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_callout_round",
    "name": "recipe_build_callout_round",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"callout_round\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_callout_square",
    "name": "recipe_build_callout_square",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"callout_square\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_map_pin",
    "name": "recipe_build_map_pin",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"map_pin\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_calendar_icon",
    "name": "recipe_build_calendar_icon",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"calendar_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_clock_icon",
    "name": "recipe_build_clock_icon",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"clock_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_folder_icon",
    "name": "recipe_build_folder_icon",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"folder_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_file_icon",
    "name": "recipe_build_file_icon",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"file_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_cloud_icon",
    "name": "recipe_build_cloud_icon",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"cloud_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_sun_icon",
    "name": "recipe_build_sun_icon",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"sun_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_moon_icon",
    "name": "recipe_build_moon_icon",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"moon_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_star_five",
    "name": "recipe_build_star_five",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"star_five\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_star_four",
    "name": "recipe_build_star_four",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"star_four\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_hexagon",
    "name": "recipe_build_hexagon",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"hexagon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_octagon",
    "name": "recipe_build_octagon",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"octagon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_pentagon",
    "name": "recipe_build_pentagon",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"pentagon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_triangle_up",
    "name": "recipe_build_triangle_up",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"triangle_up\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_triangle_down",
    "name": "recipe_build_triangle_down",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"triangle_down\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_diamond",
    "name": "recipe_build_diamond",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"diamond\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_cross_plus",
    "name": "recipe_build_cross_plus",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"cross_plus\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_cross_x",
    "name": "recipe_build_cross_x",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"cross_x\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_equals_sign",
    "name": "recipe_build_equals_sign",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"equals_sign\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_chevron_up",
    "name": "recipe_build_chevron_up",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"chevron_up\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_chevron_down",
    "name": "recipe_build_chevron_down",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"chevron_down\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_chevron_left",
    "name": "recipe_build_chevron_left",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"chevron_left\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_chevron_right",
    "name": "recipe_build_chevron_right",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"chevron_right\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_double_chevron_right",
    "name": "recipe_build_double_chevron_right",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"double_chevron_right\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_menu_hamburger",
    "name": "recipe_build_menu_hamburger",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"menu_hamburger\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_menu_kebab",
    "name": "recipe_build_menu_kebab",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"menu_kebab\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_corner_radius_demo",
    "name": "recipe_build_corner_radius_demo",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"corner_radius_demo\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_shadow_card",
    "name": "recipe_build_shadow_card",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"shadow_card\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_frame_picture",
    "name": "recipe_build_frame_picture",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"frame_picture\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_polaroid",
    "name": "recipe_build_polaroid",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"polaroid\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_ticket_stub",
    "name": "recipe_build_ticket_stub",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"ticket_stub\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_coupon_dashed",
    "name": "recipe_build_coupon_dashed",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"coupon_dashed\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_qr_placeholder",
    "name": "recipe_build_qr_placeholder",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"qr_placeholder\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_barcode_placeholder",
    "name": "recipe_build_barcode_placeholder",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"barcode_placeholder\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_logo_circle",
    "name": "recipe_build_logo_circle",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"logo_circle\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_logo_shield",
    "name": "recipe_build_logo_shield",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"logo_shield\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_logo_hex",
    "name": "recipe_build_logo_hex",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"logo_hex\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_mountain_icon",
    "name": "recipe_build_mountain_icon",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"mountain_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_tree_icon",
    "name": "recipe_build_tree_icon",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"tree_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_leaf_icon",
    "name": "recipe_build_leaf_icon",
    "tier": "standard",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"leaf_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_wave_icon",
    "name": "recipe_build_wave_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"wave_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_heart_line",
    "name": "recipe_build_heart_line",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"heart_line\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_heart_filled",
    "name": "recipe_build_heart_filled",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"heart_filled\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_thumbs_up",
    "name": "recipe_build_thumbs_up",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"thumbs_up\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_thumbs_down",
    "name": "recipe_build_thumbs_down",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"thumbs_down\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_hand_point",
    "name": "recipe_build_hand_point",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"hand_point\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_eye_icon",
    "name": "recipe_build_eye_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"eye_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_lock_icon",
    "name": "recipe_build_lock_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"lock_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_unlock_icon",
    "name": "recipe_build_unlock_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"unlock_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_key_icon",
    "name": "recipe_build_key_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"key_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_shield_check",
    "name": "recipe_build_shield_check",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"shield_check\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_shield_alert",
    "name": "recipe_build_shield_alert",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"shield_alert\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_battery_full",
    "name": "recipe_build_battery_full",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"battery_full\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_battery_low",
    "name": "recipe_build_battery_low",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"battery_low\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_wifi_icon",
    "name": "recipe_build_wifi_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"wifi_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_bluetooth_icon",
    "name": "recipe_build_bluetooth_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"bluetooth_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_volume_high",
    "name": "recipe_build_volume_high",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"volume_high\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_volume_mute",
    "name": "recipe_build_volume_mute",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"volume_mute\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_mic_on",
    "name": "recipe_build_mic_on",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"mic_on\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_mic_off",
    "name": "recipe_build_mic_off",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"mic_off\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_camera_icon",
    "name": "recipe_build_camera_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"camera_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_video_icon",
    "name": "recipe_build_video_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"video_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_play_button",
    "name": "recipe_build_play_button",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"play_button\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_pause_button",
    "name": "recipe_build_pause_button",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"pause_button\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_stop_button",
    "name": "recipe_build_stop_button",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"stop_button\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_record_dot",
    "name": "recipe_build_record_dot",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"record_dot\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_skip_forward",
    "name": "recipe_build_skip_forward",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"skip_forward\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_skip_back",
    "name": "recipe_build_skip_back",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"skip_back\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_shuffle_icon",
    "name": "recipe_build_shuffle_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"shuffle_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_repeat_icon",
    "name": "recipe_build_repeat_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"repeat_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_music_note",
    "name": "recipe_build_music_note",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"music_note\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_headphones",
    "name": "recipe_build_headphones",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"headphones\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_gift_box",
    "name": "recipe_build_gift_box",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"gift_box\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_shopping_cart",
    "name": "recipe_build_shopping_cart",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"shopping_cart\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_credit_card",
    "name": "recipe_build_credit_card",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"credit_card\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_wallet_icon",
    "name": "recipe_build_wallet_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"wallet_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_coin_stack",
    "name": "recipe_build_coin_stack",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"coin_stack\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_chart_bar",
    "name": "recipe_build_chart_bar",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"chart_bar\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_chart_pie",
    "name": "recipe_build_chart_pie",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"chart_pie\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_chart_line",
    "name": "recipe_build_chart_line",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"chart_line\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_trend_up",
    "name": "recipe_build_trend_up",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"trend_up\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_trend_down",
    "name": "recipe_build_trend_down",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"trend_down\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_target_bullseye",
    "name": "recipe_build_target_bullseye",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"target_bullseye\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_flag_icon",
    "name": "recipe_build_flag_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"flag_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_bookmark_icon",
    "name": "recipe_build_bookmark_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"bookmark_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_link_chain",
    "name": "recipe_build_link_chain",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"link_chain\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_paperclip",
    "name": "recipe_build_paperclip",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"paperclip\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_scissors",
    "name": "recipe_build_scissors",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"scissors\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_ruler_icon",
    "name": "recipe_build_ruler_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"ruler_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_compass_icon",
    "name": "recipe_build_compass_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"compass_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_globe_icon",
    "name": "recipe_build_globe_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"globe_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_plane_icon",
    "name": "recipe_build_plane_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"plane_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_car_icon",
    "name": "recipe_build_car_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"car_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_bike_icon",
    "name": "recipe_build_bike_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"bike_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_walk_icon",
    "name": "recipe_build_walk_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"walk_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_house_icon",
    "name": "recipe_build_house_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"house_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_building_icon",
    "name": "recipe_build_building_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"building_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_factory_icon",
    "name": "recipe_build_factory_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"factory_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_hospital_icon",
    "name": "recipe_build_hospital_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"hospital_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_school_icon",
    "name": "recipe_build_school_icon",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"school_icon\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_shape_181",
    "name": "recipe_build_shape_181",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"shape_181\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_shape_182",
    "name": "recipe_build_shape_182",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"shape_182\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_shape_183",
    "name": "recipe_build_shape_183",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"shape_183\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_shape_184",
    "name": "recipe_build_shape_184",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"shape_184\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_shape_185",
    "name": "recipe_build_shape_185",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"shape_185\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_shape_186",
    "name": "recipe_build_shape_186",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"shape_186\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_shape_187",
    "name": "recipe_build_shape_187",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"shape_187\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_shape_188",
    "name": "recipe_build_shape_188",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"shape_188\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_shape_189",
    "name": "recipe_build_shape_189",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"shape_189\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_shape_190",
    "name": "recipe_build_shape_190",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"shape_190\" as editable vectors. Prefer over AI image generation."
  },
  {
    "id": "recipe_shape_191",
    "name": "recipe_build_shape_191",
    "tier": "full",
    "category": "recipe",
    "impl": "recipe",
    "status": "stable",
    "description": "Build shape recipe \"shape_191\" as editable vectors. Prefer over AI image generation."
  }
] as const;

function catalogMaxTier(tier: ToolTier): number {
  return tier === 'full_stable' ? TIER_ORDER.full : TIER_ORDER[tier as keyof typeof TIER_ORDER];
}

function includeStubTools(): boolean {
  return process.env.ILLUSTRATOR_MCP_INCLUDE_STUBS === '1';
}

function passesStatusFilter(entry: (typeof GENERATED_CATALOG)[number], tier: ToolTier): boolean {
  if (tier !== 'full_stable') return true;
  if (entry.status !== 'stub') return true;
  return includeStubTools();
}

import { register as register_text_set_01 } from './text_set_01.js';
import { register as register_text_set_02 } from './text_set_02.js';
import { register as register_text_set_03 } from './text_set_03.js';
import { register as register_text_set_04 } from './text_set_04.js';
import { register as register_text_set_05 } from './text_set_05.js';
import { register as register_text_set_06 } from './text_set_06.js';
import { register as register_text_set_07 } from './text_set_07.js';
import { register as register_text_set_08 } from './text_set_08.js';
import { register as register_text_set_09 } from './text_set_09.js';
import { register as register_text_set_10 } from './text_set_10.js';
import { register as register_text_set_11 } from './text_set_11.js';
import { register as register_text_set_12 } from './text_set_12.js';
import { register as register_text_set_13 } from './text_set_13.js';
import { register as register_text_set_14 } from './text_set_14.js';
import { register as register_text_set_15 } from './text_set_15.js';
import { register as register_text_set_16 } from './text_set_16.js';
import { register as register_text_set_17 } from './text_set_17.js';
import { register as register_text_set_18 } from './text_set_18.js';
import { register as register_text_set_19 } from './text_set_19.js';
import { register as register_text_set_20 } from './text_set_20.js';
import { register as register_text_set_21 } from './text_set_21.js';
import { register as register_text_set_22 } from './text_set_22.js';
import { register as register_text_set_23 } from './text_set_23.js';
import { register as register_text_set_24 } from './text_set_24.js';
import { register as register_text_set_25 } from './text_set_25.js';
import { register as register_text_set_26 } from './text_set_26.js';
import { register as register_text_set_27 } from './text_set_27.js';
import { register as register_text_set_28 } from './text_set_28.js';
import { register as register_text_set_29 } from './text_set_29.js';
import { register as register_text_set_30 } from './text_set_30.js';
import { register as register_text_set_31 } from './text_set_31.js';
import { register as register_text_set_32 } from './text_set_32.js';
import { register as register_text_set_33 } from './text_set_33.js';
import { register as register_text_set_34 } from './text_set_34.js';
import { register as register_text_set_35 } from './text_set_35.js';
import { register as register_text_set_36 } from './text_set_36.js';
import { register as register_text_set_37 } from './text_set_37.js';
import { register as register_text_set_38 } from './text_set_38.js';
import { register as register_text_set_39 } from './text_set_39.js';
import { register as register_text_set_40 } from './text_set_40.js';
import { register as register_fill_set_01 } from './fill_set_01.js';
import { register as register_fill_set_02 } from './fill_set_02.js';
import { register as register_fill_set_03 } from './fill_set_03.js';
import { register as register_fill_set_04 } from './fill_set_04.js';
import { register as register_fill_set_05 } from './fill_set_05.js';
import { register as register_fill_set_06 } from './fill_set_06.js';
import { register as register_fill_set_07 } from './fill_set_07.js';
import { register as register_fill_set_08 } from './fill_set_08.js';
import { register as register_fill_set_09 } from './fill_set_09.js';
import { register as register_fill_set_10 } from './fill_set_10.js';
import { register as register_fill_set_11 } from './fill_set_11.js';
import { register as register_fill_set_12 } from './fill_set_12.js';
import { register as register_fill_set_13 } from './fill_set_13.js';
import { register as register_fill_set_14 } from './fill_set_14.js';
import { register as register_fill_set_15 } from './fill_set_15.js';
import { register as register_fill_set_16 } from './fill_set_16.js';
import { register as register_fill_set_17 } from './fill_set_17.js';
import { register as register_fill_set_18 } from './fill_set_18.js';
import { register as register_fill_set_19 } from './fill_set_19.js';
import { register as register_fill_set_20 } from './fill_set_20.js';
import { register as register_fill_set_21 } from './fill_set_21.js';
import { register as register_fill_set_22 } from './fill_set_22.js';
import { register as register_fill_set_23 } from './fill_set_23.js';
import { register as register_fill_set_24 } from './fill_set_24.js';
import { register as register_fill_set_25 } from './fill_set_25.js';
import { register as register_fill_set_26 } from './fill_set_26.js';
import { register as register_fill_set_27 } from './fill_set_27.js';
import { register as register_fill_set_28 } from './fill_set_28.js';
import { register as register_fill_set_29 } from './fill_set_29.js';
import { register as register_fill_set_30 } from './fill_set_30.js';
import { register as register_fill_set_31 } from './fill_set_31.js';
import { register as register_fill_set_32 } from './fill_set_32.js';
import { register as register_fill_set_33 } from './fill_set_33.js';
import { register as register_fill_set_34 } from './fill_set_34.js';
import { register as register_fill_set_35 } from './fill_set_35.js';
import { register as register_transform_01 } from './transform_01.js';
import { register as register_transform_02 } from './transform_02.js';
import { register as register_transform_03 } from './transform_03.js';
import { register as register_transform_04 } from './transform_04.js';
import { register as register_transform_05 } from './transform_05.js';
import { register as register_transform_06 } from './transform_06.js';
import { register as register_transform_07 } from './transform_07.js';
import { register as register_transform_08 } from './transform_08.js';
import { register as register_transform_09 } from './transform_09.js';
import { register as register_transform_10 } from './transform_10.js';
import { register as register_transform_11 } from './transform_11.js';
import { register as register_transform_12 } from './transform_12.js';
import { register as register_transform_13 } from './transform_13.js';
import { register as register_transform_14 } from './transform_14.js';
import { register as register_transform_15 } from './transform_15.js';
import { register as register_transform_16 } from './transform_16.js';
import { register as register_transform_17 } from './transform_17.js';
import { register as register_transform_18 } from './transform_18.js';
import { register as register_transform_19 } from './transform_19.js';
import { register as register_transform_20 } from './transform_20.js';
import { register as register_transform_21 } from './transform_21.js';
import { register as register_transform_22 } from './transform_22.js';
import { register as register_transform_23 } from './transform_23.js';
import { register as register_transform_24 } from './transform_24.js';
import { register as register_transform_25 } from './transform_25.js';
import { register as register_transform_26 } from './transform_26.js';
import { register as register_transform_27 } from './transform_27.js';
import { register as register_transform_28 } from './transform_28.js';
import { register as register_transform_29 } from './transform_29.js';
import { register as register_transform_30 } from './transform_30.js';
import { register as register_path_op_06 } from './path_op_06.js';
import { register as register_path_op_07 } from './path_op_07.js';
import { register as register_path_op_08 } from './path_op_08.js';
import { register as register_path_op_09 } from './path_op_09.js';
import { register as register_path_op_10 } from './path_op_10.js';
import { register as register_path_op_11 } from './path_op_11.js';
import { register as register_path_op_12 } from './path_op_12.js';
import { register as register_path_op_13 } from './path_op_13.js';
import { register as register_path_op_14 } from './path_op_14.js';
import { register as register_path_op_15 } from './path_op_15.js';
import { register as register_path_op_16 } from './path_op_16.js';
import { register as register_path_op_17 } from './path_op_17.js';
import { register as register_path_op_18 } from './path_op_18.js';
import { register as register_path_op_19 } from './path_op_19.js';
import { register as register_path_op_20 } from './path_op_20.js';
import { register as register_path_op_21 } from './path_op_21.js';
import { register as register_path_op_22 } from './path_op_22.js';
import { register as register_path_op_23 } from './path_op_23.js';
import { register as register_path_op_24 } from './path_op_24.js';
import { register as register_path_op_25 } from './path_op_25.js';
import { register as register_effect_apply_01 } from './effect_apply_01.js';
import { register as register_effect_apply_02 } from './effect_apply_02.js';
import { register as register_effect_apply_03 } from './effect_apply_03.js';
import { register as register_effect_apply_04 } from './effect_apply_04.js';
import { register as register_effect_apply_05 } from './effect_apply_05.js';
import { register as register_effect_apply_06 } from './effect_apply_06.js';
import { register as register_effect_apply_07 } from './effect_apply_07.js';
import { register as register_effect_apply_08 } from './effect_apply_08.js';
import { register as register_effect_apply_09 } from './effect_apply_09.js';
import { register as register_effect_apply_10 } from './effect_apply_10.js';
import { register as register_effect_apply_11 } from './effect_apply_11.js';
import { register as register_effect_apply_12 } from './effect_apply_12.js';
import { register as register_effect_apply_13 } from './effect_apply_13.js';
import { register as register_effect_apply_14 } from './effect_apply_14.js';
import { register as register_effect_apply_15 } from './effect_apply_15.js';
import { register as register_effect_apply_16 } from './effect_apply_16.js';
import { register as register_effect_apply_17 } from './effect_apply_17.js';
import { register as register_effect_apply_18 } from './effect_apply_18.js';
import { register as register_effect_apply_19 } from './effect_apply_19.js';
import { register as register_effect_apply_20 } from './effect_apply_20.js';
import { register as register_artboard_04 } from './artboard_04.js';
import { register as register_artboard_05 } from './artboard_05.js';
import { register as register_artboard_06 } from './artboard_06.js';
import { register as register_artboard_07 } from './artboard_07.js';
import { register as register_artboard_08 } from './artboard_08.js';
import { register as register_artboard_09 } from './artboard_09.js';
import { register as register_artboard_10 } from './artboard_10.js';
import { register as register_artboard_11 } from './artboard_11.js';
import { register as register_artboard_12 } from './artboard_12.js';
import { register as register_artboard_13 } from './artboard_13.js';
import { register as register_artboard_14 } from './artboard_14.js';
import { register as register_artboard_15 } from './artboard_15.js';
import { register as register_artboard_16 } from './artboard_16.js';
import { register as register_artboard_17 } from './artboard_17.js';
import { register as register_artboard_18 } from './artboard_18.js';
import { register as register_artboard_19 } from './artboard_19.js';
import { register as register_artboard_20 } from './artboard_20.js';
import { register as register_soc_align_horizontal_left } from './soc_align_horizontal_left.js';
import { register as register_soc_align_horizontal_center } from './soc_align_horizontal_center.js';
import { register as register_soc_align_horizontal_right } from './soc_align_horizontal_right.js';
import { register as register_soc_align_vertical_top } from './soc_align_vertical_top.js';
import { register as register_soc_align_vertical_center } from './soc_align_vertical_center.js';
import { register as register_soc_align_vertical_bottom } from './soc_align_vertical_bottom.js';
import { register as register_soc_distribute_horizontal } from './soc_distribute_horizontal.js';
import { register as register_soc_distribute_vertical } from './soc_distribute_vertical.js';
import { register as register_soc_style_set_fill } from './soc_style_set_fill.js';
import { register as register_soc_style_set_stroke } from './soc_style_set_stroke.js';
import { register as register_soc_style_set_opacity } from './soc_style_set_opacity.js';
import { register as register_soc_style_remove_fill } from './soc_style_remove_fill.js';
import { register as register_soc_style_remove_stroke } from './soc_style_remove_stroke.js';
import { register as register_soc_style_snapshot } from './soc_style_snapshot.js';
import { register as register_soc_style_clone } from './soc_style_clone.js';
import { register as register_soc_style_set_gradient } from './soc_style_set_gradient.js';
import { register as register_soc_layer_create } from './soc_layer_create.js';
import { register as register_soc_layer_activate } from './soc_layer_activate.js';
import { register as register_soc_layer_lock } from './soc_layer_lock.js';
import { register as register_soc_layer_visible } from './soc_layer_visible.js';
import { register as register_soc_layer_delete } from './soc_layer_delete.js';
import { register as register_soc_layer_list } from './soc_layer_list.js';
import { register as register_soc_group_create } from './soc_group_create.js';
import { register as register_soc_group_ungroup } from './soc_group_ungroup.js';
import { register as register_soc_zorder_front } from './soc_zorder_front.js';
import { register as register_soc_zorder_back } from './soc_zorder_back.js';
import { register as register_soc_zorder_forward } from './soc_zorder_forward.js';
import { register as register_soc_zorder_backward } from './soc_zorder_backward.js';
import { register as register_soc_clip_create } from './soc_clip_create.js';
import { register as register_soc_element_modify } from './soc_element_modify.js';
import { register as register_soc_element_delete } from './soc_element_delete.js';
import { register as register_soc_element_replace } from './soc_element_replace.js';
import { register as register_soc_element_create_batch } from './soc_element_create_batch.js';
import { register as register_soc_text_set_content } from './soc_text_set_content.js';
import { register as register_soc_text_set_style } from './soc_text_set_style.js';
import { register as register_soc_assert_count } from './soc_assert_count.js';
import { register as register_soc_assert_bounds } from './soc_assert_bounds.js';
import { register as register_soc_assert_exists } from './soc_assert_exists.js';
import { register as register_soc_assert_style } from './soc_assert_style.js';
import { register as register_soc_assert_text } from './soc_assert_text.js';
import { register as register_soc_assert_alignment } from './soc_assert_alignment.js';
import { register as register_soc_assert_z_order } from './soc_assert_z_order.js';
import { register as register_soc_assert_layer_order } from './soc_assert_layer_order.js';
import { register as register_soc_measure_bounds } from './soc_measure_bounds.js';
import { register as register_soc_snapshot_structure } from './soc_snapshot_structure.js';
import { register as register_soc_hash_structure } from './soc_hash_structure.js';
import { register as register_recipe_arrow } from './recipe_build_arrow.js';
import { register as register_recipe_badge } from './recipe_build_badge.js';
import { register as register_recipe_donut } from './recipe_build_donut.js';
import { register as register_recipe_speech_bubble } from './recipe_build_speech_bubble.js';
import { register as register_recipe_heart } from './recipe_build_heart.js';
import { register as register_recipe_gear } from './recipe_build_gear.js';
import { register as register_recipe_icon_grid_3x3 } from './recipe_build_icon_grid_3x3.js';
import { register as register_recipe_checkmark } from './recipe_build_checkmark.js';
import { register as register_recipe_underline_highlight } from './recipe_build_underline_highlight.js';
import { register as register_recipe_star_badge } from './recipe_build_star_badge.js';
import { register as register_recipe_button_primary } from './recipe_build_button_primary.js';
import { register as register_recipe_button_secondary } from './recipe_build_button_secondary.js';
import { register as register_recipe_toggle_on } from './recipe_build_toggle_on.js';
import { register as register_recipe_toggle_off } from './recipe_build_toggle_off.js';
import { register as register_recipe_input_field } from './recipe_build_input_field.js';
import { register as register_recipe_card_ui } from './recipe_build_card_ui.js';
import { register as register_recipe_modal_dialog } from './recipe_build_modal_dialog.js';
import { register as register_recipe_tab_bar } from './recipe_build_tab_bar.js';
import { register as register_recipe_breadcrumb } from './recipe_build_breadcrumb.js';
import { register as register_recipe_pagination } from './recipe_build_pagination.js';
import { register as register_recipe_avatar_circle } from './recipe_build_avatar_circle.js';
import { register as register_recipe_avatar_square } from './recipe_build_avatar_square.js';
import { register as register_recipe_icon_home } from './recipe_build_icon_home.js';
import { register as register_recipe_icon_settings } from './recipe_build_icon_settings.js';
import { register as register_recipe_icon_search } from './recipe_build_icon_search.js';
import { register as register_recipe_icon_menu } from './recipe_build_icon_menu.js';
import { register as register_recipe_icon_close } from './recipe_build_icon_close.js';
import { register as register_recipe_icon_plus } from './recipe_build_icon_plus.js';
import { register as register_recipe_icon_minus } from './recipe_build_icon_minus.js';
import { register as register_recipe_icon_check } from './recipe_build_icon_check.js';
import { register as register_recipe_icon_warning } from './recipe_build_icon_warning.js';
import { register as register_recipe_icon_error } from './recipe_build_icon_error.js';
import { register as register_recipe_icon_info } from './recipe_build_icon_info.js';
import { register as register_recipe_social_facebook } from './recipe_build_social_facebook.js';
import { register as register_recipe_social_twitter } from './recipe_build_social_twitter.js';
import { register as register_recipe_social_instagram } from './recipe_build_social_instagram.js';
import { register as register_recipe_social_linkedin } from './recipe_build_social_linkedin.js';
import { register as register_recipe_social_youtube } from './recipe_build_social_youtube.js';
import { register as register_recipe_flowchart_process } from './recipe_build_flowchart_process.js';
import { register as register_recipe_flowchart_decision } from './recipe_build_flowchart_decision.js';
import { register as register_recipe_flowchart_terminator } from './recipe_build_flowchart_terminator.js';
import { register as register_recipe_flowchart_connector } from './recipe_build_flowchart_connector.js';
import { register as register_recipe_diagram_arrow_right } from './recipe_build_diagram_arrow_right.js';
import { register as register_recipe_diagram_arrow_left } from './recipe_build_diagram_arrow_left.js';
import { register as register_recipe_diagram_arrow_bidirectional } from './recipe_build_diagram_arrow_bidirectional.js';
import { register as register_recipe_print_label_round } from './recipe_build_print_label_round.js';
import { register as register_recipe_print_label_rect } from './recipe_build_print_label_rect.js';
import { register as register_recipe_print_sticker } from './recipe_build_print_sticker.js';
import { register as register_recipe_print_badge_pin } from './recipe_build_print_badge_pin.js';
import { register as register_recipe_print_ribbon } from './recipe_build_print_ribbon.js';
import { register as register_recipe_banner_horizontal } from './recipe_build_banner_horizontal.js';
import { register as register_recipe_banner_vertical } from './recipe_build_banner_vertical.js';
import { register as register_recipe_ribbon_award } from './recipe_build_ribbon_award.js';
import { register as register_recipe_wreath_simple } from './recipe_build_wreath_simple.js';
import { register as register_recipe_burst_star } from './recipe_build_burst_star.js';
import { register as register_recipe_grid_2x2 } from './recipe_build_grid_2x2.js';
import { register as register_recipe_grid_3x3 } from './recipe_build_grid_3x3.js';
import { register as register_recipe_grid_4x4 } from './recipe_build_grid_4x4.js';
import { register as register_recipe_grid_columns_3 } from './recipe_build_grid_columns_3.js';
import { register as register_recipe_grid_columns_4 } from './recipe_build_grid_columns_4.js';
import { register as register_recipe_baseline_grid } from './recipe_build_baseline_grid.js';
import { register as register_recipe_divider_horizontal } from './recipe_build_divider_horizontal.js';
import { register as register_recipe_divider_vertical } from './recipe_build_divider_vertical.js';
import { register as register_recipe_quote_mark } from './recipe_build_quote_mark.js';
import { register as register_recipe_bullet_circle } from './recipe_build_bullet_circle.js';
import { register as register_recipe_bullet_square } from './recipe_build_bullet_square.js';
import { register as register_recipe_numbered_circle } from './recipe_build_numbered_circle.js';
import { register as register_recipe_progress_bar } from './recipe_build_progress_bar.js';
import { register as register_recipe_slider_track } from './recipe_build_slider_track.js';
import { register as register_recipe_slider_thumb } from './recipe_build_slider_thumb.js';
import { register as register_recipe_checkbox_checked } from './recipe_build_checkbox_checked.js';
import { register as register_recipe_checkbox_unchecked } from './recipe_build_checkbox_unchecked.js';
import { register as register_recipe_radio_selected } from './recipe_build_radio_selected.js';
import { register as register_recipe_radio_unselected } from './recipe_build_radio_unselected.js';
import { register as register_recipe_tag_pill } from './recipe_build_tag_pill.js';
import { register as register_recipe_chip_small } from './recipe_build_chip_small.js';
import { register as register_recipe_notification_dot } from './recipe_build_notification_dot.js';
import { register as register_recipe_tooltip_box } from './recipe_build_tooltip_box.js';
import { register as register_recipe_callout_round } from './recipe_build_callout_round.js';
import { register as register_recipe_callout_square } from './recipe_build_callout_square.js';
import { register as register_recipe_map_pin } from './recipe_build_map_pin.js';
import { register as register_recipe_calendar_icon } from './recipe_build_calendar_icon.js';
import { register as register_recipe_clock_icon } from './recipe_build_clock_icon.js';
import { register as register_recipe_folder_icon } from './recipe_build_folder_icon.js';
import { register as register_recipe_file_icon } from './recipe_build_file_icon.js';
import { register as register_recipe_cloud_icon } from './recipe_build_cloud_icon.js';
import { register as register_recipe_sun_icon } from './recipe_build_sun_icon.js';
import { register as register_recipe_moon_icon } from './recipe_build_moon_icon.js';
import { register as register_recipe_star_five } from './recipe_build_star_five.js';
import { register as register_recipe_star_four } from './recipe_build_star_four.js';
import { register as register_recipe_hexagon } from './recipe_build_hexagon.js';
import { register as register_recipe_octagon } from './recipe_build_octagon.js';
import { register as register_recipe_pentagon } from './recipe_build_pentagon.js';
import { register as register_recipe_triangle_up } from './recipe_build_triangle_up.js';
import { register as register_recipe_triangle_down } from './recipe_build_triangle_down.js';
import { register as register_recipe_diamond } from './recipe_build_diamond.js';
import { register as register_recipe_cross_plus } from './recipe_build_cross_plus.js';
import { register as register_recipe_cross_x } from './recipe_build_cross_x.js';
import { register as register_recipe_equals_sign } from './recipe_build_equals_sign.js';
import { register as register_recipe_chevron_up } from './recipe_build_chevron_up.js';
import { register as register_recipe_chevron_down } from './recipe_build_chevron_down.js';
import { register as register_recipe_chevron_left } from './recipe_build_chevron_left.js';
import { register as register_recipe_chevron_right } from './recipe_build_chevron_right.js';
import { register as register_recipe_double_chevron_right } from './recipe_build_double_chevron_right.js';
import { register as register_recipe_menu_hamburger } from './recipe_build_menu_hamburger.js';
import { register as register_recipe_menu_kebab } from './recipe_build_menu_kebab.js';
import { register as register_recipe_corner_radius_demo } from './recipe_build_corner_radius_demo.js';
import { register as register_recipe_shadow_card } from './recipe_build_shadow_card.js';
import { register as register_recipe_frame_picture } from './recipe_build_frame_picture.js';
import { register as register_recipe_polaroid } from './recipe_build_polaroid.js';
import { register as register_recipe_ticket_stub } from './recipe_build_ticket_stub.js';
import { register as register_recipe_coupon_dashed } from './recipe_build_coupon_dashed.js';
import { register as register_recipe_qr_placeholder } from './recipe_build_qr_placeholder.js';
import { register as register_recipe_barcode_placeholder } from './recipe_build_barcode_placeholder.js';
import { register as register_recipe_logo_circle } from './recipe_build_logo_circle.js';
import { register as register_recipe_logo_shield } from './recipe_build_logo_shield.js';
import { register as register_recipe_logo_hex } from './recipe_build_logo_hex.js';
import { register as register_recipe_mountain_icon } from './recipe_build_mountain_icon.js';
import { register as register_recipe_tree_icon } from './recipe_build_tree_icon.js';
import { register as register_recipe_leaf_icon } from './recipe_build_leaf_icon.js';
import { register as register_recipe_wave_icon } from './recipe_build_wave_icon.js';
import { register as register_recipe_heart_line } from './recipe_build_heart_line.js';
import { register as register_recipe_heart_filled } from './recipe_build_heart_filled.js';
import { register as register_recipe_thumbs_up } from './recipe_build_thumbs_up.js';
import { register as register_recipe_thumbs_down } from './recipe_build_thumbs_down.js';
import { register as register_recipe_hand_point } from './recipe_build_hand_point.js';
import { register as register_recipe_eye_icon } from './recipe_build_eye_icon.js';
import { register as register_recipe_lock_icon } from './recipe_build_lock_icon.js';
import { register as register_recipe_unlock_icon } from './recipe_build_unlock_icon.js';
import { register as register_recipe_key_icon } from './recipe_build_key_icon.js';
import { register as register_recipe_shield_check } from './recipe_build_shield_check.js';
import { register as register_recipe_shield_alert } from './recipe_build_shield_alert.js';
import { register as register_recipe_battery_full } from './recipe_build_battery_full.js';
import { register as register_recipe_battery_low } from './recipe_build_battery_low.js';
import { register as register_recipe_wifi_icon } from './recipe_build_wifi_icon.js';
import { register as register_recipe_bluetooth_icon } from './recipe_build_bluetooth_icon.js';
import { register as register_recipe_volume_high } from './recipe_build_volume_high.js';
import { register as register_recipe_volume_mute } from './recipe_build_volume_mute.js';
import { register as register_recipe_mic_on } from './recipe_build_mic_on.js';
import { register as register_recipe_mic_off } from './recipe_build_mic_off.js';
import { register as register_recipe_camera_icon } from './recipe_build_camera_icon.js';
import { register as register_recipe_video_icon } from './recipe_build_video_icon.js';
import { register as register_recipe_play_button } from './recipe_build_play_button.js';
import { register as register_recipe_pause_button } from './recipe_build_pause_button.js';
import { register as register_recipe_stop_button } from './recipe_build_stop_button.js';
import { register as register_recipe_record_dot } from './recipe_build_record_dot.js';
import { register as register_recipe_skip_forward } from './recipe_build_skip_forward.js';
import { register as register_recipe_skip_back } from './recipe_build_skip_back.js';
import { register as register_recipe_shuffle_icon } from './recipe_build_shuffle_icon.js';
import { register as register_recipe_repeat_icon } from './recipe_build_repeat_icon.js';
import { register as register_recipe_music_note } from './recipe_build_music_note.js';
import { register as register_recipe_headphones } from './recipe_build_headphones.js';
import { register as register_recipe_gift_box } from './recipe_build_gift_box.js';
import { register as register_recipe_shopping_cart } from './recipe_build_shopping_cart.js';
import { register as register_recipe_credit_card } from './recipe_build_credit_card.js';
import { register as register_recipe_wallet_icon } from './recipe_build_wallet_icon.js';
import { register as register_recipe_coin_stack } from './recipe_build_coin_stack.js';
import { register as register_recipe_chart_bar } from './recipe_build_chart_bar.js';
import { register as register_recipe_chart_pie } from './recipe_build_chart_pie.js';
import { register as register_recipe_chart_line } from './recipe_build_chart_line.js';
import { register as register_recipe_trend_up } from './recipe_build_trend_up.js';
import { register as register_recipe_trend_down } from './recipe_build_trend_down.js';
import { register as register_recipe_target_bullseye } from './recipe_build_target_bullseye.js';
import { register as register_recipe_flag_icon } from './recipe_build_flag_icon.js';
import { register as register_recipe_bookmark_icon } from './recipe_build_bookmark_icon.js';
import { register as register_recipe_link_chain } from './recipe_build_link_chain.js';
import { register as register_recipe_paperclip } from './recipe_build_paperclip.js';
import { register as register_recipe_scissors } from './recipe_build_scissors.js';
import { register as register_recipe_ruler_icon } from './recipe_build_ruler_icon.js';
import { register as register_recipe_compass_icon } from './recipe_build_compass_icon.js';
import { register as register_recipe_globe_icon } from './recipe_build_globe_icon.js';
import { register as register_recipe_plane_icon } from './recipe_build_plane_icon.js';
import { register as register_recipe_car_icon } from './recipe_build_car_icon.js';
import { register as register_recipe_bike_icon } from './recipe_build_bike_icon.js';
import { register as register_recipe_walk_icon } from './recipe_build_walk_icon.js';
import { register as register_recipe_house_icon } from './recipe_build_house_icon.js';
import { register as register_recipe_building_icon } from './recipe_build_building_icon.js';
import { register as register_recipe_factory_icon } from './recipe_build_factory_icon.js';
import { register as register_recipe_hospital_icon } from './recipe_build_hospital_icon.js';
import { register as register_recipe_school_icon } from './recipe_build_school_icon.js';
import { register as register_recipe_shape_181 } from './recipe_build_shape_181.js';
import { register as register_recipe_shape_182 } from './recipe_build_shape_182.js';
import { register as register_recipe_shape_183 } from './recipe_build_shape_183.js';
import { register as register_recipe_shape_184 } from './recipe_build_shape_184.js';
import { register as register_recipe_shape_185 } from './recipe_build_shape_185.js';
import { register as register_recipe_shape_186 } from './recipe_build_shape_186.js';
import { register as register_recipe_shape_187 } from './recipe_build_shape_187.js';
import { register as register_recipe_shape_188 } from './recipe_build_shape_188.js';
import { register as register_recipe_shape_189 } from './recipe_build_shape_189.js';
import { register as register_recipe_shape_190 } from './recipe_build_shape_190.js';
import { register as register_recipe_shape_191 } from './recipe_build_shape_191.js';

export function registerGeneratedTools(server: McpServer, tier: ToolTier = 'standard'): number {
  let count = 0;
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_01(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_02(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_03(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_04(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_05(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_06(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_07(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_08(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_09(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_10(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_11(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_12(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_13(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_14(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_15(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_16(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_17(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_18(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_19(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_20(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_21(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_22(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_23(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_24(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_25(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_26(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_27(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_28(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_29(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_30(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_31(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_32(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_33(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_34(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_35(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_36(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_37(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_38(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_39(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_text_set_40(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_01(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_02(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_03(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_04(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_05(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_06(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_07(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_08(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_09(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_10(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_11(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_12(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_13(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_14(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_15(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_16(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_17(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_18(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_19(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_20(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_21(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_22(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_23(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_24(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_25(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_26(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_27(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_28(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_29(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_30(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_31(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_32(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_33(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_34(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_fill_set_35(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_01(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_02(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_03(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_04(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_05(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_06(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_07(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_08(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_09(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_10(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_11(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_12(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_13(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_14(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_15(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_16(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_17(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_18(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_19(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_20(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_21(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_22(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_23(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_24(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_25(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_26(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_27(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_28(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_29(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_transform_30(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_06(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_07(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_08(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_09(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_10(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_11(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_12(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_13(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_14(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_15(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_16(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_17(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_18(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_19(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_20(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_21(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_22(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_23(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_24(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_path_op_25(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_01(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_02(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_03(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_04(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_05(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_06(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_07(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_08(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_09(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_10(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_11(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_12(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_13(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_14(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_15(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_16(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_17(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_18(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_19(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_effect_apply_20(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_artboard_04(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_artboard_05(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_artboard_06(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_artboard_07(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_artboard_08(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_artboard_09(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_artboard_10(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_artboard_11(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_artboard_12(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_artboard_13(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_artboard_14(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_artboard_15(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_artboard_16(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_artboard_17(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_artboard_18(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_artboard_19(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && (tier !== 'full_stable' || includeStubTools())) { register_artboard_20(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_align_horizontal_left(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_align_horizontal_center(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_align_horizontal_right(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_align_vertical_top(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_align_vertical_center(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_align_vertical_bottom(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_distribute_horizontal(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_distribute_vertical(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_style_set_fill(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_style_set_stroke(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_style_set_opacity(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_style_remove_fill(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_style_remove_stroke(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_style_snapshot(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_style_clone(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_style_set_gradient(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_layer_create(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_layer_activate(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_layer_lock(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_layer_visible(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_layer_delete(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_layer_list(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_group_create(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_group_ungroup(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_zorder_front(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_zorder_back(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_zorder_forward(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_zorder_backward(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_clip_create(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_element_modify(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_element_delete(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_element_replace(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_element_create_batch(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_text_set_content(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_text_set_style(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_assert_count(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_assert_bounds(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_assert_exists(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_assert_style(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_assert_text(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_assert_alignment(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_assert_z_order(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_assert_layer_order(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_measure_bounds(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_snapshot_structure(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_soc_hash_structure(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_arrow(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_badge(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_donut(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_speech_bubble(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_heart(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_gear(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_icon_grid_3x3(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_checkmark(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_underline_highlight(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_star_badge(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_button_primary(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_button_secondary(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_toggle_on(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_toggle_off(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_input_field(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_card_ui(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_modal_dialog(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_tab_bar(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_breadcrumb(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_pagination(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_avatar_circle(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_avatar_square(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_icon_home(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_icon_settings(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_icon_search(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_icon_menu(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_icon_close(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_icon_plus(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_icon_minus(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_icon_check(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_icon_warning(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_icon_error(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_icon_info(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_social_facebook(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_social_twitter(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_social_instagram(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_social_linkedin(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_social_youtube(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_flowchart_process(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_flowchart_decision(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_flowchart_terminator(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_flowchart_connector(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_diagram_arrow_right(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_diagram_arrow_left(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_diagram_arrow_bidirectional(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_print_label_round(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_print_label_rect(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_print_sticker(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_print_badge_pin(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_print_ribbon(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_banner_horizontal(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_banner_vertical(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_ribbon_award(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_wreath_simple(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_burst_star(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_grid_2x2(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_grid_3x3(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_grid_4x4(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_grid_columns_3(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_grid_columns_4(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_baseline_grid(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_divider_horizontal(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_divider_vertical(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_quote_mark(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_bullet_circle(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_bullet_square(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_numbered_circle(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_progress_bar(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_slider_track(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_slider_thumb(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_checkbox_checked(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_checkbox_unchecked(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_radio_selected(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_radio_unselected(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_tag_pill(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_chip_small(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_notification_dot(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_tooltip_box(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_callout_round(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_callout_square(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_map_pin(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_calendar_icon(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_clock_icon(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_folder_icon(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_file_icon(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_cloud_icon(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_sun_icon(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_moon_icon(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_star_five(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_star_four(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_hexagon(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_octagon(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_pentagon(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_triangle_up(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_triangle_down(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_diamond(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_cross_plus(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_cross_x(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_equals_sign(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_chevron_up(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_chevron_down(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_chevron_left(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_chevron_right(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_double_chevron_right(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_menu_hamburger(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_menu_kebab(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_corner_radius_demo(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_shadow_card(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_frame_picture(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_polaroid(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_ticket_stub(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_coupon_dashed(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_qr_placeholder(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_barcode_placeholder(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_logo_circle(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_logo_shield(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_logo_hex(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_mountain_icon(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_tree_icon(server); count++; }
  if (TIER_ORDER['standard'] <= catalogMaxTier(tier) && true) { register_recipe_leaf_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_wave_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_heart_line(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_heart_filled(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_thumbs_up(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_thumbs_down(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_hand_point(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_eye_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_lock_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_unlock_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_key_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_shield_check(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_shield_alert(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_battery_full(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_battery_low(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_wifi_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_bluetooth_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_volume_high(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_volume_mute(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_mic_on(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_mic_off(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_camera_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_video_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_play_button(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_pause_button(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_stop_button(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_record_dot(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_skip_forward(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_skip_back(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_shuffle_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_repeat_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_music_note(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_headphones(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_gift_box(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_shopping_cart(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_credit_card(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_wallet_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_coin_stack(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_chart_bar(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_chart_pie(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_chart_line(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_trend_up(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_trend_down(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_target_bullseye(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_flag_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_bookmark_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_link_chain(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_paperclip(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_scissors(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_ruler_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_compass_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_globe_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_plane_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_car_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_bike_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_walk_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_house_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_building_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_factory_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_hospital_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_school_icon(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_shape_181(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_shape_182(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_shape_183(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_shape_184(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_shape_185(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_shape_186(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_shape_187(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_shape_188(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_shape_189(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_shape_190(server); count++; }
  if (TIER_ORDER['full'] <= catalogMaxTier(tier) && true) { register_recipe_shape_191(server); count++; }
  return count;
}

export function getCatalogEntries(tier: ToolTier = 'full') {
  const maxTier = catalogMaxTier(tier);
  return GENERATED_CATALOG.filter(
    (e) => TIER_ORDER[e.tier as keyof typeof TIER_ORDER] <= maxTier && passesStatusFilter(e, tier),
  );
}
