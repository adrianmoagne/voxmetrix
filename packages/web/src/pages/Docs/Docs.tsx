import { Pages } from "@/@types";
import { useTheme } from "@leux/ui";
import { useEffect, useMemo, useRef, useState } from "react";
import {
	ArrowLeft,
	ArrowRight,
	ChevronRight,
	ExternalLink,
	Menu,
	Moon,
	Search,
	Sun,
	X,
} from "react-feather";
import { useNavigate, useParams } from "react-router";
import {
	DEFAULT_DOC_CATEGORY,
	DEFAULT_DOC_SLUG,
	DOC_CATEGORIES,
	DOC_PAGES,
} from "./docsContent";
import type { DocPage } from "./docs.types";
import S from "./Docs.styles";

const buildDocPath = (categoryId: string, slug: string): string =>
	`${Pages.Docs}/${categoryId}/${slug}`;

const categoryLabelOf = (categoryId: string): string =>
	DOC_CATEGORIES.find((cat) => cat.id === categoryId)?.label ?? categoryId;

const matchesQuery = (page: DocPage, query: string): boolean => {
	const q = query.trim().toLowerCase();
	if (!q) return false;
	const haystack = [
		page.title,
		page.badge ?? "",
		page.summary,
		...page.keywords,
		...page.sections.flatMap((section) => [
			section.title,
			...(section.paragraphs ?? []),
			...(section.propsTable ?? []).flatMap((row) => [row.name, row.uiLabel, row.description]),
		]),
	]
		.join(" ")
		.toLowerCase();
	return haystack.includes(q);
};

const Docs: React.FC = () => {
	const { category, slug } = useParams<{ category?: string; slug?: string }>();
	const navigate = useNavigate();
	const { currentTheme, swap } = useTheme();
	const searchInputRef = useRef<HTMLInputElement>(null);

	const [searchQuery, setSearchQuery] = useState("");
	const [searchOpen, setSearchOpen] = useState(false);
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

	const activeIndex = useMemo(() => {
		const targetCategory = category ?? DEFAULT_DOC_CATEGORY;
		const targetSlug = slug ?? DEFAULT_DOC_SLUG;
		const found = DOC_PAGES.findIndex(
			(page) => page.categoryId === targetCategory && page.slug === targetSlug
		);
		return found >= 0 ? found : 0;
	}, [category, slug]);

	const activePage = DOC_PAGES[activeIndex];
	const prevPage = activeIndex > 0 ? DOC_PAGES[activeIndex - 1] : null;
	const nextPage = activeIndex < DOC_PAGES.length - 1 ? DOC_PAGES[activeIndex + 1] : null;

	const searchResults = useMemo(
		() => (searchQuery.trim() ? DOC_PAGES.filter((page) => matchesQuery(page, searchQuery)) : []),
		[searchQuery]
	);

	useEffect(() => {
		window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
	}, [activePage.categoryId, activePage.slug]);

	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
				event.preventDefault();
				searchInputRef.current?.focus();
				setSearchOpen(true);
			} else if (event.key === "Escape") {
				setSearchOpen(false);
				setLightboxSrc(null);
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, []);

	const goToPage = (page: DocPage) => {
		navigate(buildDocPath(page.categoryId, page.slug));
		setMobileMenuOpen(false);
		setSearchOpen(false);
		setSearchQuery("");
	};

	const toggleTheme = () => {
		swap(currentTheme === "dark" ? "light" : "dark");
	};

	return (
		<S.Shell>
			<S.TopNav>
				<S.MobileMenuButton
					type="button"
					aria-label="Abrir menu da documentação"
					onClick={() => setMobileMenuOpen((prev) => !prev)}
				>
					{mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
				</S.MobileMenuButton>

				<S.BrandLink type="button" onClick={() => goToPage(DOC_PAGES[0])}>
					<S.BrandTitle>VoxMetrix</S.BrandTitle>
					<S.DocsBadge>Docs</S.DocsBadge>
				</S.BrandLink>

				<S.Spacer />

				<S.SearchWrapper>
					<S.SearchInputBox>
						<Search size={14} />
						<S.SearchInput
							ref={searchInputRef}
							value={searchQuery}
							placeholder="Buscar componentes, propriedades..."
							onFocus={() => setSearchOpen(true)}
							onBlur={() => window.setTimeout(() => setSearchOpen(false), 160)}
							onChange={(event) => {
								setSearchQuery(event.target.value);
								setSearchOpen(true);
							}}
						/>
						<KbdHintBadge />
					</S.SearchInputBox>

					{searchOpen && searchQuery.trim().length > 0 && (
						<S.SearchDropdown>
							{searchResults.length === 0 ? (
								<S.SearchEmpty>Nenhum resultado para &ldquo;{searchQuery}&rdquo;</S.SearchEmpty>
							) : (
								searchResults.map((page) => (
									<S.SearchResultItem
										key={`${page.categoryId}/${page.slug}`}
										type="button"
										onMouseDown={() => goToPage(page)}
									>
										<S.SearchResultTitle>{page.title}</S.SearchResultTitle>
										<S.SearchResultMeta>{categoryLabelOf(page.categoryId)}</S.SearchResultMeta>
									</S.SearchResultItem>
								))
							)}
						</S.SearchDropdown>
					)}
				</S.SearchWrapper>

				<S.NavActionButton
					type="button"
					title="Alternar tema claro/escuro"
					aria-label="Alternar tema claro/escuro"
					onClick={toggleTheme}
				>
					{currentTheme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
				</S.NavActionButton>

				<S.NavActionButton type="button" onClick={() => navigate(Pages.Projects)}>
					<span>Plataforma</span>
					<ExternalLink size={13} />
				</S.NavActionButton>
			</S.TopNav>

			<S.Body>
				{mobileMenuOpen && <S.SidebarBackdrop onClick={() => setMobileMenuOpen(false)} />}

				<S.Sidebar $open={mobileMenuOpen}>
					{DOC_CATEGORIES.map((cat) => {
						const pagesInCategory = DOC_PAGES.filter((page) => page.categoryId === cat.id);
						return (
							<S.CategoryGroup key={cat.id}>
								<S.CategoryLabel>{cat.label}</S.CategoryLabel>
								<S.NavList>
									{pagesInCategory.map((page) => {
										const isActive =
											page.categoryId === activePage.categoryId &&
											page.slug === activePage.slug;
										return (
											<S.NavLink
												key={`${page.categoryId}/${page.slug}`}
												type="button"
												$active={isActive}
												onClick={() => goToPage(page)}
											>
												<span>{page.title}</span>
											</S.NavLink>
										);
									})}
								</S.NavList>
							</S.CategoryGroup>
						);
					})}
				</S.Sidebar>

				<S.Main>
					<S.Article>
						<S.Breadcrumb>
							<span>{categoryLabelOf(activePage.categoryId)}</span>
							<ChevronRight size={13} />
							<span>{activePage.title}</span>
						</S.Breadcrumb>

						<S.TitleRow>
							<S.PageTitle>{activePage.title}</S.PageTitle>
							{activePage.badge && <S.TitleBadge>{activePage.badge}</S.TitleBadge>}
						</S.TitleRow>

						<S.Summary>{activePage.summary}</S.Summary>
						<S.Divider />

						{activePage.sections.map((section) => (
							<S.Section key={section.id} id={section.id}>
								<S.SectionTitle>{section.title}</S.SectionTitle>

								{section.paragraphs?.map((paragraph, index) => (
									<S.Paragraph key={index}>{paragraph}</S.Paragraph>
								))}

								{section.bullets && (
									<S.BulletList>
										{section.bullets.map((bullet, index) => (
											<li key={index}>{bullet}</li>
										))}
									</S.BulletList>
								)}

								{section.screenshot && (
									<S.Figure>
										<S.ScreenshotImg
											src={section.screenshot.src}
											alt={section.screenshot.alt}
											onClick={() => setLightboxSrc(section.screenshot!.src)}
										/>
										<S.FigCaption>
											{section.screenshot.caption} (clique na imagem para ampliar)
										</S.FigCaption>
									</S.Figure>
								)}

								{section.keyValueTable && (
									<S.TableWrapper>
										<S.StyledTable>
											<thead>
												<tr>
													<th>{section.keyValueTable.headers[0]}</th>
													<th>{section.keyValueTable.headers[1]}</th>
												</tr>
											</thead>
											<tbody>
												{section.keyValueTable.rows.map(([key, value], index) => (
													<tr key={index}>
														<td>
															<S.CodePill>{key}</S.CodePill>
														</td>
														<td>{value}</td>
													</tr>
												))}
											</tbody>
										</S.StyledTable>
									</S.TableWrapper>
								)}

								{section.propsTable && (
									<S.TableWrapper>
										<S.StyledTable>
											<thead>
												<tr>
													<th>Propriedade na UI</th>
													<th>Tipo</th>
													<th>Padrão</th>
													<th>Binding</th>
													<th>Descrição</th>
												</tr>
											</thead>
											<tbody>
												{section.propsTable.map((row) => (
													<tr key={row.name}>
														<td>
															<S.PropNameCell>
																<S.UiLabelTag>{row.uiLabel}</S.UiLabelTag>
																<S.CodePill>{row.name}</S.CodePill>
															</S.PropNameCell>
														</td>
														<td>
															<S.CodePill>{row.type}</S.CodePill>
														</td>
														<td>
															{row.defaultValue ? (
																<S.CodePill>{row.defaultValue}</S.CodePill>
															) : (
																"—"
															)}
														</td>
														<td>
															<S.BindablePill $yes={!!row.bindable}>
																{row.bindable ? "Sim" : "Fixo"}
															</S.BindablePill>
														</td>
														<td>{row.description}</td>
													</tr>
												))}
											</tbody>
										</S.StyledTable>
									</S.TableWrapper>
								)}

								{section.callout && (
									<S.Callout $tone={section.callout.tone}>
										<S.CalloutTitle $tone={section.callout.tone}>
											{section.callout.title}
										</S.CalloutTitle>
										<S.CalloutBody>{section.callout.body}</S.CalloutBody>
									</S.Callout>
								)}
							</S.Section>
						))}

						<S.Pagination>
							{prevPage ? (
								<S.PageNavCard type="button" $align="left" onClick={() => goToPage(prevPage)}>
									<S.PageNavHint>
										<ArrowLeft size={13} />
										Anterior
									</S.PageNavHint>
									<S.PageNavTitle>{prevPage.title}</S.PageNavTitle>
								</S.PageNavCard>
							) : (
								<div />
							)}

							{nextPage ? (
								<S.PageNavCard type="button" $align="right" onClick={() => goToPage(nextPage)}>
									<S.PageNavHint>
										Próximo
										<ArrowRight size={13} />
									</S.PageNavHint>
									<S.PageNavTitle>{nextPage.title}</S.PageNavTitle>
								</S.PageNavCard>
							) : (
								<div />
							)}
						</S.Pagination>
					</S.Article>
				</S.Main>

				<S.TocAside>
					<S.TocTitle>Nesta página</S.TocTitle>
					<S.TocList>
						{activePage.sections.map((section) => (
							<S.TocLink key={section.id} href={`#${section.id}`}>
								{section.title}
							</S.TocLink>
						))}
					</S.TocList>
				</S.TocAside>
			</S.Body>

			{lightboxSrc && (
				<S.LightboxOverlay onClick={() => setLightboxSrc(null)}>
					<S.LightboxImg src={lightboxSrc} alt="Visualização ampliada" />
				</S.LightboxOverlay>
			)}
		</S.Shell>
	);
};

const KbdHintBadge: React.FC = () => <S.KbdHint>Ctrl+K</S.KbdHint>;

export default Docs;
