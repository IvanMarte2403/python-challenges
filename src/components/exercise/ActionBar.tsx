import { Button } from "@/components/ui";

interface ActionBarProps {
  onRun: () => void;
  onShowSolution: () => void;
  onReset: () => void;
  isRunning: boolean;
  isPyodideReady: boolean;
  isSolutionShown: boolean;
}

export function ActionBar({
  onRun,
  onShowSolution,
  onReset,
  isRunning,
  isPyodideReady,
  isSolutionShown,
}: ActionBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        variant="primary"
        onClick={onRun}
        isLoading={isRunning}
        disabled={!isPyodideReady}
        icon={
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        }
      >
        Run Code
      </Button>

      <Button
        variant="secondary"
        onClick={onShowSolution}
        icon={
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {isSolutionShown ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            )}
          </svg>
        }
      >
        {isSolutionShown ? "Hide Solution" : "Show Solution"}
      </Button>

      <Button variant="danger" onClick={onReset}>
        Reset
      </Button>
    </div>
  );
}
