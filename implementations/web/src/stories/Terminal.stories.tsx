import { useEffect, useRef, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ClearTerminalIcon, TerminalIcon } from "@toutpt/lumen-icons/react";
import "@toutpt/lumen-web-themes/themes.css";
import "./terminal.css";

function Prompt() {
  return (
    <span>
      <span className="term-user">guest@lumen</span>:
      <span className="term-path">~/design-system</span>
      {"$ "}
    </span>
  );
}

function output(command: string) {
  switch (command) {
    case "help":
      return "Commands: ls, pwd, whoami, echo TEXT, clear, help";
    case "ls":
      return (
        <>
          <span className="term-path">icons/ specs/ tokens/</span> README.md
        </>
      );
    case "pwd":
      return "/home/guest/design-system";
    case "whoami":
      return "guest";
    case "echo":
      return "";
    default:
      if (command.startsWith("echo ")) return command.slice(5);
      return <span className="term-error">bash: {command}: command not found</span>;
  }
}

function TerminalDemo() {
  const [lines, setLines] = useState(["pwd", "ls", "help"]);
  const input = useRef<HTMLInputElement>(null);
  const viewport = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = viewport.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [lines]);

  function clear() {
    setLines([]);
    input.current?.focus();
  }

  return (
    <section className="terminal-demo" aria-label="Simulated Linux terminal">
      <header>
        <TerminalIcon />
        <strong>bash · guest@lumen</strong>
        <button type="button" aria-label="Clear terminal" title="Clear terminal" onClick={clear}>
          <ClearTerminalIcon />
        </button>
      </header>
      <div
        ref={viewport}
        className="term-screen"
        tabIndex={0}
        role="region"
        aria-label="Terminal scrollback"
      >
        <div role="log" aria-label="Command history">
          {lines.map((command, index) => (
            <div key={index}>
              <Prompt />
              {command}
              <div>{output(command)}</div>
            </div>
          ))}
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const field = input.current!;
            const command = field.value.trim();
            field.value = "";
            if (command === "clear") clear();
            else if (command) setLines([...lines, command]);
          }}
        >
          <Prompt />
          <input
            ref={input}
            aria-label="Command, type help for commands"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
          />
        </form>
      </div>
    </section>
  );
}

export default {
  title: "Demos/Terminal",
  component: TerminalDemo,
} satisfies Meta<typeof TerminalDemo>;

export const Linux: StoryObj<typeof TerminalDemo> = {};
