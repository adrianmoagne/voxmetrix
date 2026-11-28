import { Typography } from "@leux/ui";
import { useEffect, useMemo } from "react";
import { matchPath, useLocation, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";

import S from "./Breadcrumbs.styles";
import { ChevronRight } from "react-feather";
import { useI18nContext } from "@/i18n/i18n-react";
import { Pages, type IProject } from "@/@types";
import { projectActions, type StoreDispatch, type StoreState } from "@/store";

type Crumb = { label: string; to?: string };

const Breadcrumbs: React.FC = () => {
	const { pathname } = useLocation();
	const navigate = useNavigate();
	const dispatch = useDispatch<StoreDispatch>();
	const { LL } = useI18nContext();
	const projects = useSelector((state: StoreState) => state.project.projects);

	const needsProjects =
		!!matchPath(Pages.ProjectDetail, pathname) ||
		!!matchPath(Pages.ProjectExperimentCreate, pathname) ||
		!!matchPath(Pages.Experiment, pathname);

	useEffect(() => {
		if (needsProjects && projects.length === 0) dispatch(projectActions.fetchProjects());
	}, [dispatch, needsProjects, projects.length]);

	const crumbs = useMemo((): Crumb[] => {
		const projectsCrumb: Crumb = { label: LL.Breadcrumbs.projects(), to: Pages.Projects };
		const projectCrumb = (project?: IProject): Crumb => ({
			label: project?.alias ?? "…",
			to: project ? Pages.ProjectDetail.replace(":id", project._id) : undefined,
		});

		const experimentMatch = matchPath(Pages.Experiment, pathname);
		if (experimentMatch) {
			const experimentId = experimentMatch.params.id;
			const project = projects.find((p) => p.experiments.some((e) => e._id === experimentId));
			const experiment = project?.experiments.find((e) => e._id === experimentId);
			return [projectsCrumb, projectCrumb(project), { label: experiment?.alias ?? "Experiment" }];
		}

		const createMatch = matchPath(Pages.ProjectExperimentCreate, pathname);
		if (createMatch) {
			const project = projects.find((p) => p._id === createMatch.params.id);
			return [projectsCrumb, projectCrumb(project), { label: "New experiment" }];
		}

		const projectMatch = matchPath(Pages.ProjectDetail, pathname);
		if (projectMatch) {
			const project = projects.find((p) => p._id === projectMatch.params.id);
			return [projectsCrumb, { label: project?.alias ?? "…" }];
		}

		if (matchPath(Pages.Medias, pathname)) return [{ label: LL.Breadcrumbs.medias() }];
		return [{ label: LL.Breadcrumbs.projects() }];
	}, [LL, pathname, projects]);

	return (
		<S.Wrapper aria-label="Breadcrumb">
			{crumbs.map((crumb, index) => {
				const isLast = index === crumbs.length - 1;
				return (
					<S.Item key={`${index}-${crumb.label}`}>
						{crumb.to && !isLast ? (
							<S.Link type="button" onClick={() => navigate(crumb.to!)}>
								{crumb.label}
							</S.Link>
						) : (
							<Typography
								textColor={isLast ? "textOne" : "placeholder"}
								customStyles={{ fontSize: "12px", fontWeight: "600" }}
							>
								{crumb.label}
							</Typography>
						)}
						{!isLast && <ChevronRight size={12} strokeWidth={2} />}
					</S.Item>
				);
			})}
		</S.Wrapper>
	);
};

export default Breadcrumbs;
