import { injectGlobal } from "@emotion/css";
import styled from "@emotion/styled";
import type { DocCalloutTone } from "./docs.types";

/*
 * #root is a flex row, so the UI provider wrapper shrinks to its content
 * width. Let it fill the viewport while the docs page is mounted.
 */
void injectGlobal`
	#root > :has([data-docs-shell]) {
		flex: 1;
		min-width: 0;
	}
`;

const Shell = styled.div`
	min-height: 100vh;
	display: flex;
	flex-direction: column;
	background: ${({ theme }) => theme.main.backgroundOne};
	color: ${({ theme }) => theme.main.textOne};
`;

const TopNav = styled.header`
	position: sticky;
	top: 0;
	z-index: 30;
	height: 60px;
	display: flex;
	align-items: center;
	gap: 16px;
	padding: 0 24px;
	background: ${({ theme }) => theme.main.backgroundOne};
	border-bottom: 1px solid ${({ theme }) => theme.main.border};
`;

const BrandLink = styled.button`
	display: flex;
	align-items: center;
	gap: 10px;
	background: none;
	border: none;
	padding: 0;
	cursor: pointer;
	color: ${({ theme }) => theme.main.textOne};
	font-weight: 700;
	font-size: 18px;
	letter-spacing: -0.02em;
`;

const BrandTitle = styled.span`
	color: ${({ theme }) => theme.main.primary};
`;

const DocsBadge = styled.span`
	font-size: 11px;
	font-weight: 600;
	padding: 2px 8px;
	border-radius: 999px;
	background: ${({ theme }) => theme.main.primaryGhost};
	color: ${({ theme }) => theme.main.primary};
	letter-spacing: 0.02em;
`;

const Spacer = styled.div`
	flex: 1;
`;

const SearchWrapper = styled.div`
	position: relative;
	width: 100%;
	max-width: 340px;

	@media (max-width: 720px) {
		max-width: 180px;
	}
`;

const SearchInputBox = styled.div`
	display: flex;
	align-items: center;
	gap: 8px;
	height: 36px;
	padding: 0 12px;
	border-radius: 8px;
	background: ${({ theme }) => theme.main.inputBackground};
	border: 1px solid ${({ theme }) => theme.main.border};
	color: ${({ theme }) => theme.main.textThree};

	&:focus-within {
		border-color: ${({ theme }) => theme.main.primary};
	}
`;

const SearchInput = styled.input`
	flex: 1;
	min-width: 0;
	border: none;
	outline: none;
	background: transparent;
	color: ${({ theme }) => theme.main.textOne};
	font-size: 13px;

	&::placeholder {
		color: ${({ theme }) => theme.main.placeholder};
	}
`;

const KbdHint = styled.kbd`
	font-size: 11px;
	font-family: monospace;
	padding: 1px 5px;
	border-radius: 4px;
	border: 1px solid ${({ theme }) => theme.main.border};
	background: ${({ theme }) => theme.main.backgroundOne};
	color: ${({ theme }) => theme.main.textThree};

	@media (max-width: 720px) {
		display: none;
	}
`;

const SearchDropdown = styled.div`
	position: absolute;
	top: calc(100% + 6px);
	left: 0;
	right: 0;
	max-height: 360px;
	overflow-y: auto;
	border-radius: 10px;
	background: ${({ theme }) => theme.main.backgroundOne};
	border: 1px solid ${({ theme }) => theme.main.border};
	box-shadow: ${({ theme }) => theme.shadows.strong};
	padding: 6px;
	z-index: 40;
`;

const SearchResultItem = styled.button`
	width: 100%;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	gap: 2px;
	padding: 8px 10px;
	border: none;
	border-radius: 6px;
	background: transparent;
	cursor: pointer;
	text-align: left;

	&:hover {
		background: ${({ theme }) => theme.main.backgroundTwo};
	}
`;

const SearchResultTitle = styled.span`
	font-size: 13px;
	font-weight: 600;
	color: ${({ theme }) => theme.main.textOne};
`;

const SearchResultMeta = styled.span`
	font-size: 11px;
	color: ${({ theme }) => theme.main.textThree};
`;

const SearchEmpty = styled.div`
	padding: 12px;
	font-size: 13px;
	color: ${({ theme }) => theme.main.textThree};
	text-align: center;
`;

const NavActionButton = styled.button`
	display: inline-flex;
	align-items: center;
	gap: 6px;
	height: 36px;
	padding: 0 12px;
	border-radius: 8px;
	border: 1px solid ${({ theme }) => theme.main.border};
	background: ${({ theme }) => theme.main.backgroundOne};
	color: ${({ theme }) => theme.main.textTwo};
	font-size: 13px;
	font-weight: 500;
	cursor: pointer;
	white-space: nowrap;

	&:hover {
		border-color: ${({ theme }) => theme.main.primary};
		color: ${({ theme }) => theme.main.primary};
	}
`;

const MobileMenuButton = styled(NavActionButton)`
	display: none;
	padding: 0 10px;

	@media (max-width: 960px) {
		display: inline-flex;
	}
`;

const Body = styled.div`
	flex: 1;
	display: flex;
	width: 100%;
`;

const Sidebar = styled.aside<{ $open: boolean }>`
	width: 268px;
	flex-shrink: 0;
	position: sticky;
	top: 60px;
	height: calc(100vh - 60px);
	overflow-y: auto;
	padding: 20px 14px 32px;
	border-right: 1px solid ${({ theme }) => theme.main.border};
	background: ${({ theme }) => theme.main.backgroundOne};

	@media (max-width: 960px) {
		position: fixed;
		top: 60px;
		left: 0;
		bottom: 0;
		z-index: 25;
		transform: translateX(${({ $open }) => ($open ? "0" : "-100%")});
		transition: transform 0.2s ease;
		box-shadow: ${({ theme, $open }) => ($open ? theme.shadows.strong : "none")};
	}
`;

const SidebarBackdrop = styled.div`
	display: none;

	@media (max-width: 960px) {
		display: block;
		position: fixed;
		inset: 60px 0 0 0;
		background: rgba(0, 0, 0, 0.35);
		z-index: 20;
	}
`;

const CategoryGroup = styled.div`
	margin-bottom: 18px;
`;

const CategoryLabel = styled.div`
	font-size: 11px;
	font-weight: 700;
	text-transform: uppercase;
	letter-spacing: 0.06em;
	color: ${({ theme }) => theme.main.textThree};
	padding: 6px 10px;
`;

const NavList = styled.div`
	display: flex;
	flex-direction: column;
	gap: 2px;
`;

const NavLink = styled.button<{ $active: boolean }>`
	width: 100%;
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	padding: 7px 10px;
	border: none;
	border-left: 2px solid
		${({ theme, $active }) => ($active ? theme.main.primary : "transparent")};
	border-radius: 0 6px 6px 0;
	background: ${({ theme, $active }) =>
		$active ? theme.main.primaryGhost : "transparent"};
	color: ${({ theme, $active }) =>
		$active ? theme.main.primary : theme.main.textTwo};
	font-size: 13.5px;
	font-weight: ${({ $active }) => ($active ? 600 : 500)};
	cursor: pointer;
	text-align: left;

	&:hover {
		background: ${({ theme, $active }) =>
			$active ? theme.main.primaryGhost : theme.main.backgroundTwo};
		color: ${({ theme, $active }) =>
			$active ? theme.main.primary : theme.main.textOne};
	}
`;

const Main = styled.main`
	flex: 1;
	min-width: 0;
	padding: 32px 44px 72px;

	@media (max-width: 720px) {
		padding: 24px 18px 56px;
	}
`;

const Article = styled.article`
	max-width: 920px;
	margin: 0 auto;
`;

const Breadcrumb = styled.div`
	display: flex;
	align-items: center;
	gap: 6px;
	font-size: 12.5px;
	font-weight: 500;
	color: ${({ theme }) => theme.main.primary};
	margin-bottom: 10px;
`;

const TitleRow = styled.div`
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	gap: 12px;
	margin-bottom: 12px;
`;

const PageTitle = styled.h1`
	margin: 0;
	font-size: 30px;
	font-weight: 700;
	letter-spacing: -0.02em;
	color: ${({ theme }) => theme.main.textOne};
`;

const TitleBadge = styled.span`
	font-family: monospace;
	font-size: 12px;
	font-weight: 600;
	padding: 3px 9px;
	border-radius: 6px;
	background: ${({ theme }) => theme.main.backgroundTwo};
	border: 1px solid ${({ theme }) => theme.main.border};
	color: ${({ theme }) => theme.main.textTwo};
`;

const Summary = styled.p`
	margin: 0 0 28px;
	font-size: 15.5px;
	line-height: 1.65;
	color: ${({ theme }) => theme.main.textTwo};
`;

const Divider = styled.hr`
	border: none;
	border-top: 1px solid ${({ theme }) => theme.main.border};
	margin: 0 0 28px;
`;

const Section = styled.section`
	margin-bottom: 36px;
	scroll-margin-top: 80px;
`;

const SectionTitle = styled.h2`
	margin: 0 0 12px;
	font-size: 20px;
	font-weight: 650;
	letter-spacing: -0.01em;
	color: ${({ theme }) => theme.main.textOne};
`;

const Paragraph = styled.p`
	margin: 0 0 12px;
	font-size: 14.5px;
	line-height: 1.7;
	color: ${({ theme }) => theme.main.textTwo};
`;

const BulletList = styled.ul`
	margin: 8px 0 16px;
	padding-left: 20px;
	display: flex;
	flex-direction: column;
	gap: 8px;
	font-size: 14.5px;
	line-height: 1.65;
	color: ${({ theme }) => theme.main.textTwo};
`;

const StepList = styled.ol`
	margin: 8px 0 16px;
	padding-left: 22px;
	display: flex;
	flex-direction: column;
	gap: 8px;
	font-size: 14.5px;
	line-height: 1.65;
	color: ${({ theme }) => theme.main.textTwo};

	li::marker {
		font-weight: 600;
		color: ${({ theme }) => theme.main.primary};
	}
`;

const InlineLink = styled.a`
	color: ${({ theme }) => theme.main.primary};
	font-weight: 600;
	text-decoration: underline;
	text-underline-offset: 2px;

	&:hover {
		opacity: 0.8;
	}
`;

const InlineCode = styled.code`
	font-family: monospace;
	font-size: 0.88em;
	padding: 1px 5px;
	border-radius: 4px;
	background: ${({ theme }) => theme.main.backgroundTwo};
	border: 1px solid ${({ theme }) => theme.main.border};
	color: ${({ theme }) => theme.main.textOne};
	overflow-wrap: anywhere;
`;

const Figure = styled.figure<{ $grow?: number }>`
	margin: 18px 0 22px;
	padding: 10px;
	border-radius: 12px;
	background: ${({ theme }) => theme.main.backgroundTwo};
	border: 1px solid ${({ theme }) => theme.main.border};
	${({ $grow }) => ($grow ? `flex: ${$grow} 1 0;` : "")}
`;

/** Lays out several figures of one step side by side, using the list indent for extra width. */
const FigureRow = styled.div`
	display: flex;
	flex-wrap: wrap;
	gap: 10px;
	align-items: flex-start;
	margin: 16px 0 20px -22px;

	& > figure {
		margin: 0;
		padding: 6px;
		min-width: 200px;
	}

	@media (max-width: 720px) {
		margin-left: 0;
	}
`;

const ScreenshotImg = styled.img<{ $compact?: boolean }>`
	width: ${({ $compact }) => ($compact ? "auto" : "100%")};
	max-width: 100%;
	height: auto;
	display: block;
	margin: 0 auto;
	border-radius: 8px;
	border: 1px solid ${({ theme }) => theme.main.border};
	cursor: zoom-in;
`;

const FigCaption = styled.figcaption`
	margin-top: 10px;
	padding: 0 4px;
	font-size: 12.5px;
	line-height: 1.5;
	color: ${({ theme }) => theme.main.textThree};
`;

const TableWrapper = styled.div`
	width: 100%;
	overflow-x: auto;
	margin: 16px 0 20px;
	border-radius: 10px;
	border: 1px solid ${({ theme }) => theme.main.border};
`;

const StyledTable = styled.table`
	width: 100%;
	border-collapse: collapse;
	font-size: 13.5px;
	text-align: left;

	thead {
		background: ${({ theme }) => theme.main.backgroundTwo};
	}

	th {
		padding: 10px 14px;
		font-size: 11.5px;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		color: ${({ theme }) => theme.main.textThree};
		border-bottom: 1px solid ${({ theme }) => theme.main.border};
		white-space: nowrap;
	}

	td {
		padding: 11px 14px;
		vertical-align: top;
		line-height: 1.55;
		color: ${({ theme }) => theme.main.textTwo};
		border-bottom: 1px solid ${({ theme }) => theme.main.border};
	}

	tbody tr:last-child td {
		border-bottom: none;
	}
`;

const PropNameCell = styled.div`
	display: flex;
	flex-direction: column;
	gap: 3px;
`;

const UiLabelTag = styled.span`
	font-weight: 600;
	color: ${({ theme }) => theme.main.textOne};
`;

const CodePill = styled.code`
	font-family: monospace;
	font-size: 12px;
	padding: 2px 6px;
	border-radius: 5px;
	background: ${({ theme }) => theme.main.backgroundTwo};
	border: 1px solid ${({ theme }) => theme.main.border};
	color: ${({ theme }) => theme.main.primary};
	white-space: nowrap;
`;

const BindablePill = styled.span<{ $yes: boolean }>`
	display: inline-block;
	font-family: monospace;
	font-size: 11px;
	font-weight: 600;
	padding: 2px 7px;
	border-radius: 999px;
	background: ${({ theme, $yes }) =>
		$yes ? theme.main.primaryGhost : theme.main.backgroundTwo};
	color: ${({ theme, $yes }) =>
		$yes ? theme.main.primary : theme.main.textThree};
`;

const calloutColor = (tone: DocCalloutTone, theme: { main: Record<string, string> }): string => {
	switch (tone) {
		case "tip":
			return theme.main.success;
		case "warning":
			return theme.main.danger;
		default:
			return theme.main.primary;
	}
};

const Callout = styled.div<{ $tone: DocCalloutTone }>`
	margin: 18px 0;
	padding: 14px 16px;
	border-radius: 10px;
	background: ${({ theme }) => theme.main.backgroundTwo};
	border: 1px solid ${({ theme }) => theme.main.border};
	border-left: 4px solid ${({ theme, $tone }) => calloutColor($tone, theme)};
`;

const CalloutTitle = styled.div<{ $tone: DocCalloutTone }>`
	font-size: 13.5px;
	font-weight: 700;
	color: ${({ theme, $tone }) => calloutColor($tone, theme)};
	margin-bottom: 4px;
`;

const CalloutBody = styled.div`
	font-size: 13.5px;
	line-height: 1.6;
	color: ${({ theme }) => theme.main.textTwo};
`;

const Pagination = styled.div`
	margin-top: 44px;
	padding-top: 22px;
	border-top: 1px solid ${({ theme }) => theme.main.border};
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 14px;

	@media (max-width: 600px) {
		grid-template-columns: 1fr;
	}
`;

const PageNavCard = styled.button<{ $align?: "left" | "right" }>`
	display: flex;
	flex-direction: column;
	align-items: ${({ $align }) => ($align === "right" ? "flex-end" : "flex-start")};
	gap: 4px;
	padding: 14px 16px;
	border-radius: 10px;
	border: 1px solid ${({ theme }) => theme.main.border};
	background: ${({ theme }) => theme.main.backgroundOne};
	cursor: pointer;
	text-align: ${({ $align }) => $align ?? "left"};

	&:hover {
		border-color: ${({ theme }) => theme.main.primary};
		background: ${({ theme }) => theme.main.backgroundTwo};
	}
`;

const PageNavHint = styled.span`
	display: inline-flex;
	align-items: center;
	gap: 4px;
	font-size: 12px;
	color: ${({ theme }) => theme.main.textThree};
`;

const PageNavTitle = styled.span`
	font-size: 14.5px;
	font-weight: 600;
	color: ${({ theme }) => theme.main.primary};
`;

const TocAside = styled.aside`
	width: 260px;
	flex-shrink: 0;
	position: sticky;
	top: 60px;
	height: calc(100vh - 60px);
	overflow-y: auto;
	padding: 32px 18px;

	@media (max-width: 1200px) {
		display: none;
	}
`;

const TocTitle = styled.div`
	font-size: 11px;
	font-weight: 700;
	text-transform: uppercase;
	letter-spacing: 0.06em;
	color: ${({ theme }) => theme.main.textThree};
	margin-bottom: 10px;
`;

const TocList = styled.div`
	display: flex;
	flex-direction: column;
	gap: 6px;
	border-left: 1px solid ${({ theme }) => theme.main.border};
	padding-left: 12px;
`;

const TocLink = styled.a<{ $active: boolean }>`
	font-size: 12.5px;
	line-height: 1.45;
	color: ${({ theme, $active }) => ($active ? theme.main.primary : theme.main.textThree)};
	font-weight: ${({ $active }) => ($active ? 600 : 400)};
	text-decoration: none;

	&:hover {
		color: ${({ theme }) => theme.main.primary};
	}
`;

const LightboxOverlay = styled.div`
	position: fixed;
	inset: 0;
	z-index: 60;
	background: rgba(0, 0, 0, 0.8);
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 24px;
	cursor: zoom-out;
`;

const LightboxImg = styled.img`
	max-width: 95vw;
	max-height: 90vh;
	border-radius: 10px;
	box-shadow: 0 12px 40px rgba(0, 0, 0, 0.45);
`;

export default {
	Shell,
	TopNav,
	BrandLink,
	BrandTitle,
	DocsBadge,
	Spacer,
	SearchWrapper,
	SearchInputBox,
	SearchInput,
	KbdHint,
	SearchDropdown,
	SearchResultItem,
	SearchResultTitle,
	SearchResultMeta,
	SearchEmpty,
	NavActionButton,
	MobileMenuButton,
	Body,
	Sidebar,
	SidebarBackdrop,
	CategoryGroup,
	CategoryLabel,
	NavList,
	NavLink,
	Main,
	Article,
	Breadcrumb,
	TitleRow,
	PageTitle,
	TitleBadge,
	Summary,
	Divider,
	Section,
	SectionTitle,
	Paragraph,
	BulletList,
	StepList,
	InlineCode,
	InlineLink,
	Figure,
	FigureRow,
	ScreenshotImg,
	FigCaption,
	TableWrapper,
	StyledTable,
	PropNameCell,
	UiLabelTag,
	CodePill,
	BindablePill,
	Callout,
	CalloutTitle,
	CalloutBody,
	Pagination,
	PageNavCard,
	PageNavHint,
	PageNavTitle,
	TocAside,
	TocTitle,
	TocList,
	TocLink,
	LightboxOverlay,
	LightboxImg,
};
