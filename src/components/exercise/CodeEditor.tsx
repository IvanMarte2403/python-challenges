"use client";

import { useMemo } from "react";
import dynamic from "next/dynamic";

const ReactCodeMirror = dynamic(() => import("@uiw/react-codemirror"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[300px] items-center justify-center rounded-xl bg-bg-tertiary text-text-tertiary text-sm lg:h-[400px]">
      Loading editor...
    </div>
  ),
});

import { python } from "@codemirror/lang-python";

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  readOnly?: boolean;
}

export function CodeEditor({ value, onChange, readOnly = false }: CodeEditorProps) {
  const extensions = useMemo(() => [python()], []);

  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <ReactCodeMirror
        value={value}
        onChange={onChange}
        extensions={extensions}
        theme="dark"
        readOnly={readOnly}
        basicSetup={{
          lineNumbers: true,
          foldGutter: true,
          autocompletion: true,
          bracketMatching: true,
          highlightActiveLine: true,
          indentOnInput: true,
        }}
        className="text-sm"
        height="300px"
        style={{ fontSize: "14px" }}
      />
    </div>
  );
}
