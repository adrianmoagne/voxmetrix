export type DocCalloutTone = "info" | "tip" | "warning";

export interface DocPropRow {
	name: string;
	uiLabel: string;
	type: string;
	defaultValue?: string;
	bindable?: boolean;
	description: string;
}

export interface DocCallout {
	tone: DocCalloutTone;
	title: string;
	body: string;
}

export interface DocScreenshot {
	src: string;
	alt: string;
	caption: string;
	/** Show at natural size (centered) instead of stretching to the article width. */
	compact?: boolean;
	/** Image width ÷ height; side-by-side figures use it to share one height. */
	aspectRatio?: number;
}

export type DocFlowBlock =
	| { type: "paragraph"; text: string }
	| { type: "screenshot"; screenshot: DocScreenshot };

/** A numbered step; use the object form to show one or more screenshots right below that step. */
export type DocStep =
	| string
	| {
			text: string;
			screenshot: DocScreenshot | DocScreenshot[];
			/** How multiple screenshots are arranged; defaults to side by side ("row"). */
			screenshotLayout?: "row" | "stack";
	  };

export interface DocSection {
	id: string;
	title: string;
	paragraphs?: string[];
	/** Ordered paragraphs and screenshots when a section interleaves figures with text. */
	blocks?: DocFlowBlock[];
	bullets?: string[];
	/** Numbered, ordered instructions (rendered as 1., 2., 3.). */
	steps?: DocStep[];
	callout?: DocCallout;
	screenshot?: DocScreenshot;
	propsTable?: DocPropRow[];
	keyValueTable?: {
		headers: [string, string];
		rows: [string, string][];
	};
}

export interface DocPage {
	categoryId: string;
	slug: string;
	title: string;
	badge?: string;
	summary: string;
	keywords: string[];
	sections: DocSection[];
}

export interface DocCategory {
	id: string;
	label: string;
}
