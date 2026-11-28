import type { GridType, ItemPosition } from "@/@types";

export interface BaseGridPosition {
	area: "heading" | "content" | "footer";
	position: "left" | "center" | "right";
	v_align: "top" | "center" | "bottom";
	h_align: "left" | "center" | "right";
}

export const getPositionsByGrid = (grid: GridType): ItemPosition[] => {
	switch (grid) {
		case "1x1":
			return ["UC", "C", "BC"];
		case "2x2":
			return ["UL", "UR", "BL", "BR"];
		case "3x3":
			return ["UL", "UC", "UR", "CL", "C", "CR", "BL", "BC", "BR"];
	}
};

export const getPositionsMap = (
	pos: ItemPosition
): { area: "heading" | "content" | "footer"; position: "left" | "center" | "right" } => {
	const map: Record<
		ItemPosition,
		{ area: "heading" | "content" | "footer"; position: "left" | "center" | "right" }
	> = {
		UL: { area: "heading", position: "left" },
		UC: { area: "heading", position: "center" },
		UR: { area: "heading", position: "right" },
		CL: { area: "content", position: "left" },
		C: { area: "content", position: "center" },
		CR: { area: "content", position: "right" },
		BL: { area: "footer", position: "left" },
		BC: { area: "footer", position: "center" },
		BR: { area: "footer", position: "right" },
	};
	return map[pos];
};

export const getItemPositionFromMap = (
	area: BaseGridPosition["area"],
	position: BaseGridPosition["position"]
): ItemPosition => {
	const reverseMap: Record<string, ItemPosition> = {
		"heading-left": "UL",
		"heading-center": "UC",
		"heading-right": "UR",
		"content-left": "CL",
		"content-center": "C",
		"content-right": "CR",
		"footer-left": "BL",
		"footer-center": "BC",
		"footer-right": "BR",
	};
	return reverseMap[`${area}-${position}`];
};

export const getGridSize = (size: string) => {
	switch (size) {
		case "1x1":
			return 1;
		case "2x2":
			return 2;
		case "3x3":
			return 3;
		default:
			return 3;
	}
};
