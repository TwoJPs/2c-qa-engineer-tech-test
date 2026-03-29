type LogLevel = 'INFO' | 'WARN' | 'ERROR';
type AutomationLayer = 'UI' | 'API';

type ScenarioLogDetails = {
  browserName?: string;
  durationMs?: number;
  errorMessage?: string;
  scenarioTitle: string;
  status?: string;
  stepTitle?: string;
  tags?: string[];
};

function timestamp() {
  return new Date().toISOString();
}

function formatTags(tags?: string[]) {
  return tags && tags.length > 0 ? tags.join(', ') : 'none';
}

function write(level: LogLevel, layer: AutomationLayer, message: string) {
  console.log(`[${timestamp()}] [${layer}] [${level}] ${message}`);
}

export const testLogger = {
  scenarioStarted(layer: AutomationLayer, details: ScenarioLogDetails) {
    const browserPart = details.browserName ? ` | browser=${details.browserName}` : '';
    write(
      'INFO',
      layer,
      `Scenario started: ${details.scenarioTitle} | tags=${formatTags(details.tags)}${browserPart}`,
    );
  },

  stepStarted(layer: AutomationLayer, details: ScenarioLogDetails) {
    if (!details.stepTitle) {
      return;
    }

    write('INFO', layer, `Step started: ${details.stepTitle}`);
  },

  scenarioFinished(layer: AutomationLayer, details: ScenarioLogDetails) {
    const durationPart =
      typeof details.durationMs === 'number' ? ` | duration=${details.durationMs}ms` : '';

    if (details.status === 'passed') {
      write('INFO', layer, `Scenario finished: ${details.scenarioTitle} | status=passed${durationPart}`);
      return;
    }

    const errorPart = details.errorMessage ? ` | error=${details.errorMessage}` : '';
    write(
      details.status === 'failed' ? 'ERROR' : 'WARN',
      layer,
      `Scenario finished: ${details.scenarioTitle} | status=${details.status ?? 'unknown'}${durationPart}${errorPart}`,
    );
  },
};
