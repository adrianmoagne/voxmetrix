import { useState, useEffect } from "react";
import { Typography, Button, Spinner } from "@leux/ui";
import { Download, ChevronDown, ChevronUp } from "react-feather";
import { format } from "date-fns";
import { ExperimentService } from "@/api/services/ExperimentService";
import type { ExperimentTrial } from "@/api/services/ExperimentService";
import {
  getHighlights,
  resultsCsv,
  toResultSession,
  trialType as inferTrialType,
  type ResultSession,
} from "./resultTrials";
import S from "./ExperimentResults.styles";

interface ExperimentResultsProps {
  experimentId: string;
  /** @deprecated Inferred per-trial from result data; kept for backward compat */
  experimentType?: "mos" | "eyetrackingMos" | "textHighlighting";
}

type QuadrantKey = "a" | "b" | "c" | "d";
const DEFAULT_QUADRANT_METRIC = {
  fixation_time_ms: 0,
  fixation_percentage: 0,
};

const toNumberOrZero = (value: unknown): number => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const getQuadrantMetric = (trial: ExperimentTrial, key: QuadrantKey) => {
  const metric = trial.quadrant_metrics?.[key];
  return {
    fixation_time_ms: toNumberOrZero(
      metric?.fixation_time_ms ?? DEFAULT_QUADRANT_METRIC.fixation_time_ms
    ),
    fixation_percentage: toNumberOrZero(
      metric?.fixation_percentage ?? DEFAULT_QUADRANT_METRIC.fixation_percentage
    ),
  };
};

const getTargetMetric = (value: unknown): number => toNumberOrZero(value);

const ExperimentResults: React.FC<ExperimentResultsProps> = ({ experimentId }) => {
  const [results, setResults] = useState<ResultSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedResult, setExpandedResult] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await ExperimentService.fetchResults(experimentId);
        setResults(response.data.data.map(toResultSession));
      } catch (err) {
        console.error("Failed to fetch results:", err);
        setError("Failed to load results");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [experimentId]);

  // Listed results leave gaze data out; the export has it.
  const exportToJSON = async () => {
    let blob: Blob;
    try {
      blob = (await ExperimentService.exportResults(experimentId)).data;
    } catch (err) {
      console.error("Failed to export results:", err);
      setError("Failed to export results");
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `experiment_${experimentId}_results.json.gz`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportToCSV = () => {
    if (results.length === 0) return;

    const blob = new Blob([resultsCsv(results)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `experiment_${experimentId}_results.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const toggleExpand = (resultId: string) => {
    setExpandedResult(expandedResult === resultId ? null : resultId);
  };

  const getSummaryValue = ({ trials }: ResultSession) => {
    if (!trials.length) return "N/A";
    const type = inferTrialType(trials[0]);
    if (trials.some((trial) => inferTrialType(trial) !== type)) return "Mixed";
    if (type === "textHighlighting") {
      const total = trials.reduce((sum, t) => sum + getHighlights(t).length, 0);
      return `${(total / trials.length).toFixed(1)} avg highlights`;
    }
    if (type === "eyetracking") {
      const gaze = trials.flatMap((t) => (t.gaze ? [t.gaze] : []));
      if (gaze.length) {
        const valid = gaze.reduce((sum, g) => sum + g.validSampleCount, 0);
        const total = gaze.reduce((sum, g) => sum + g.sampleCount, 0);
        return `${valid} / ${total} valid samples`;
      }
      const targets = trials.flatMap((t) => t.targets ?? []);
      if (!targets.length) return "N/A";
      const sum = targets.reduce((acc, t) => acc + getTargetMetric(t.fixation_percentage), 0);
      return `${(sum / targets.length).toFixed(1)}% avg fixation`;
    }
    if (type === "xab") {
      const counts = new Map<string, number>();
      for (const { chosenColumn } of trials) {
        const choice = chosenColumn ?? "Other";
        counts.set(choice, (counts.get(choice) ?? 0) + 1);
      }
      return Array.from(counts, ([name, count]) => `${name}: ${count}`).join(", ") || "N/A";
    }
    const ratings = trials.flatMap((t) => {
      if (t.scores?.length) return t.scores;
      if (typeof t.response === "number") return [t.response];
      const match = typeof t.response === "string" && t.response.match(/^(-?\d+(?:\.\d+)?)/);
      return match ? [Number(match[1])] : [];
    });
    if (!ratings.length) return "N/A";
    const avg = ratings.reduce((sum, value) => sum + value, 0) / ratings.length;
    return `${avg.toFixed(2)} avg rating`;
  };

  if (loading) {
    return (
      <S.Container>
        <S.EmptyState>
          <Spinner size="large" />
          <Typography variant="body-1">Loading results...</Typography>
        </S.EmptyState>
      </S.Container>
    );
  }

  if (error) {
    return (
      <S.Container>
        <S.EmptyState>
          <Typography variant="body-1" textColor="danger">
            {error}
          </Typography>
        </S.EmptyState>
      </S.Container>
    );
  }

  if (results.length === 0) {
    return (
      <S.Container>
        <S.EmptyState>
          <Typography variant="h4" textColor="placeholder">
            No results yet
          </Typography>
          <Typography variant="body-2" textColor="placeholder">
            Results will appear here once participants complete the experiment.
          </Typography>
        </S.EmptyState>
      </S.Container>
    );
  }

  return (
    <S.Container>
      <S.Header>
        <S.Stats>
          <S.StatCard>
            <Typography variant="caption" textColor="placeholder">
              Total Responses
            </Typography>
            <Typography variant="h3">{results.length}</Typography>
          </S.StatCard>
          <S.StatCard>
            <Typography variant="caption" textColor="placeholder">
              Total Trials
            </Typography>
            <Typography variant="h3">
              {results.reduce((acc, r) => acc + r.trials.length, 0)}
            </Typography>
          </S.StatCard>
        </S.Stats>
        <S.ExportButtons>
          <Button colorScheme="secondary" variant="outlined" onClick={exportToCSV}>
            <Download size={16} />
            &nbsp; Export CSV
          </Button>
          <Button colorScheme="secondary" variant="outlined" onClick={exportToJSON}>
            <Download size={16} />
            &nbsp; Export JSON
          </Button>
        </S.ExportButtons>
      </S.Header>

      <S.ResultsTable>
        <S.TableHeader>
          <Typography variant="caption" textColor="placeholder">
            Participant
          </Typography>
          <Typography variant="caption" textColor="placeholder">
            Completed At
          </Typography>
          <Typography variant="caption" textColor="placeholder">
            Trials
          </Typography>
          <Typography variant="caption" textColor="placeholder">
            Summary
          </Typography>
        </S.TableHeader>

        {results.map((result) => (
          <div key={result._id}>
            <S.TableRow clickable onClick={() => toggleExpand(result._id)}>
              <Typography variant="body-2">
                {result.participantEmail || result.participantName || "Anonymous"}
              </Typography>
              <Typography variant="body-2">
                {format(new Date(result.completedAt), "MMM d, yyyy HH:mm")}
              </Typography>
              <Typography variant="body-2">{result.trials.length}</Typography>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Typography variant="body-2">{getSummaryValue(result)}</Typography>
                {expandedResult === result._id ? (
                  <ChevronUp size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}
              </div>
            </S.TableRow>

            {expandedResult === result._id && (
              <S.TrialsSection style={{ padding: "0 24px 16px" }}>
                {result.trials.map((trial, idx) => {
                  const trialType = inferTrialType(trial);
                  return (
                    <S.TrialCard key={idx}>
                      <S.TrialHeader>
                        <Typography variant="caption">
                          Trial {trial.trial_index + 1} - Screen:{" "}
                          {trial.screenName || trial.screen_id?.slice(-6) || "N/A"}
                        </Typography>
                        {trial.rt != null && (
                          <Typography variant="caption" textColor="placeholder">
                            RT: {Math.round(trial.rt)}ms
                          </Typography>
                        )}
                      </S.TrialHeader>

                      {trial.response != null && typeof trial.response !== "object" && (
                        <Typography variant="body-1">
                          Response: <strong>{String(trial.response)}</strong>
                          {trial.chosenColumn && ` (${trial.chosenColumn})`}
                        </Typography>
                      )}
                      {(trialType === "textHighlighting" || trial.highlights) && (
                        <>
                          <Typography variant="body-2">
                            Highlights: {getHighlights(trial).length}
                          </Typography>
                          {getHighlights(trial).length > 0 && (
                            <S.GazeStats>
                              {getHighlights(trial).map((h, hIdx) => (
                                <S.GazeStat key={hIdx}>
                                  <Typography variant="caption" textColor="placeholder">
                                    [{h.start}-{h.end}]
                                  </Typography>
                                  <Typography variant="body-2">"{h.text}"</Typography>
                                </S.GazeStat>
                              ))}
                            </S.GazeStats>
                          )}
                        </>
                      )}
                      {trialType === "eyetracking" && (
                        <>
                          {trial.gaze && (
                            <Typography variant="body-2">
                              Valid gaze samples: {trial.gaze.validSampleCount} /{" "}
                              {trial.gaze.sampleCount}
                            </Typography>
                          )}
                          {trial.targets && trial.targets.length > 0 && (
                            <S.GazeStats>
                              {trial.targets.map((target, tIdx) => (
                                <S.GazeStat key={tIdx}>
                                  <Typography variant="caption" textColor="placeholder">
                                    {target.selector}
                                  </Typography>
                                  <Typography variant="body-2">
                                    {getTargetMetric(target.fixation_percentage).toFixed(1)}%
                                    fixation
                                  </Typography>
                                  <Typography variant="caption" textColor="placeholder">
                                    {getTargetMetric(target.fixation_time_ms)}ms /{" "}
                                    {getTargetMetric(target.total_trial_time_ms)}ms
                                  </Typography>
                                </S.GazeStat>
                              ))}
                            </S.GazeStats>
                          )}
                          {trial.quadrant_metrics && (
                            <S.GazeStats>
                              {(
                                [
                                  ["a", "A (top-left)"],
                                  ["b", "B (top-right)"],
                                  ["c", "C (bottom-left)"],
                                  ["d", "D (bottom-right)"],
                                ] as [QuadrantKey, string][]
                              ).map(([quadrantKey, label]) => {
                                const metric = getQuadrantMetric(trial, quadrantKey);
                                return (
                                  <S.GazeStat key={`quadrant-${quadrantKey}`}>
                                    <Typography variant="caption" textColor="placeholder">
                                      Quadrant {label}
                                    </Typography>
                                    <Typography variant="body-2">
                                      {metric.fixation_percentage.toFixed(1)}% fixation
                                    </Typography>
                                    <Typography variant="caption" textColor="placeholder">
                                      {metric.fixation_time_ms}ms
                                    </Typography>
                                  </S.GazeStat>
                                );
                              })}
                            </S.GazeStats>
                          )}
                        </>
                      )}
                    </S.TrialCard>
                  );
                })}
              </S.TrialsSection>
            )}
          </div>
        ))}
      </S.ResultsTable>
    </S.Container>
  );
};

export default ExperimentResults;
