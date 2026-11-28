import type { IMedia, IMediaFilters, IUploadFile } from "./medias.model";
export interface MediaViewerState {
	selectedMedia: IMedia | null;
	selectedIndex: number;
	medias: IMedia[];
	filters?: IMediaFilters;
}

export interface SidebarState {
	isCollapsed: boolean;
}

export interface MediaUploadState {
	files: IUploadFile[];
	step: MediaUploadStep;
}

export type MediaUploadStep = "upload" | "sending" | "review";

export type ItemPosition = "UL" | "UC" | "UR" | "CL" | "C" | "CR" | "BL" | "BC" | "BR";
