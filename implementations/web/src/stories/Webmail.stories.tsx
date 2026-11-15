import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { AppShell } from "@toutpt/lumen-layout";
import { clx } from "@toutpt/lumen-css-modules";
import {
  Avatar,
  Badge,
  Button,
  Chip,
  Divider,
  EmptyState,
  IconButton,
  ListItem,
  TextInput,
  Tooltip,
} from "@toutpt/lumen-react";

// Load the shared icon set and the Vesper brand logo as raw SVG markup, the
// same way Icons.stories.tsx does, so the demo stays in sync with the packages.
const iconModules = import.meta.glob("../../../../icons/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
const logoModules = import.meta.glob("../assets/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const LOGO_SVG = logoModules["../assets/vesper-logo.svg"] ?? "";

function iconSvg(name: string): string {
  const key = Object.keys(iconModules).find((path) => path.endsWith(`/${name}.svg`));
  return key ? iconModules[key] : "";
}

/** Inline monoline icon from @toutpt/lumen-icons, scaled to `size`. */
function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="vesper-icon"
      style={{ inlineSize: size, blockSize: size }}
      dangerouslySetInnerHTML={{ __html: iconSvg(name) }}
    />
  );
}

/** Vesper brand mark: envelope + evening star on a primary tile. */
function Logo({ size = 32 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="vesper-icon vesper-logo"
      style={{ inlineSize: size, blockSize: size, color: "var(--lumen-color-primary)" }}
      dangerouslySetInnerHTML={{ __html: LOGO_SVG }}
    />
  );
}

interface Attachment {
  name: string;
  size: string;
}

interface Mail {
  id: string;
  from: string;
  email: string;
  subject: string;
  snippet: string;
  time: string;
  unread: boolean;
  starred: boolean;
  labels: string[];
  body: string[];
  attachments: Attachment[];
}

const MAILS: Mail[] = [
  {
    id: "m1",
    from: "Ada Lovelace",
    email: "ada@analytical.engine",
    subject: "Q3 design review — Vesper launch checklist",
    snippet: "The launch checklist is ready for review. Can we walk through it together tomorrow morning?",
    time: "09:41",
    unread: true,
    starred: true,
    labels: ["Work"],
    body: [
      "Hi team,",
      "The Vesper launch checklist is ready for review. I went through every section with legal and support, and the remaining open items are all in the appendix.",
      "Can we walk through it together tomorrow morning? I would like your eyes on the onboarding copy before we freeze the release candidate.",
      "Thanks,\nAda",
    ],
    attachments: [
      { name: "vesper-launch-checklist.pdf", size: "1.2 MB" },
      { name: "onboarding-copy-v4.md", size: "18 KB" },
    ],
  },
  {
    id: "m2",
    from: "Grace Hopper",
    email: "grace@navy.mil",
    subject: "Re: Compiler demo notes",
    snippet: "Notes from today's demo are attached. The COBOL talk went better than expected.",
    time: "08:15",
    unread: true,
    starred: false,
    labels: ["Work", "Reading"],
    body: [
      "Hi,",
      "Notes from today's compiler demo are attached. The COBOL talk went better than expected — the students asked great questions about flow-matic.",
      "Next week we start on the A-2 specification review.",
      "Grace",
    ],
    attachments: [{ name: "demo-notes.txt", size: "6 KB" }],
  },
  {
    id: "m3",
    from: "Vesper Newsletter",
    email: "news@vesper.app",
    subject: "Your weekly digest: 5 stories about calm software",
    snippet: "This week: why slow inboxes feel louder, and a field guide to notification hygiene.",
    time: "Yesterday",
    unread: true,
    starred: false,
    labels: ["Newsletters"],
    body: [
      "Hello reader,",
      "This week in calm software: why slow inboxes feel louder than they are, a field guide to notification hygiene, and an interview with a team that ships on Tuesdays only.",
      "Happy reading,\nThe Vesper editorial team",
    ],
    attachments: [],
  },
  {
    id: "m4",
    from: "Alan Turing",
    email: "alan@bletchley.uk",
    subject: "Lunch Thursday?",
    snippet: "There's a new place near the park with excellent sandwiches.",
    time: "Yesterday",
    unread: false,
    starred: false,
    labels: ["Personal"],
    body: [
      "Hi,",
      "There's a new place near the park with excellent sandwiches. Lunch Thursday?",
      "Alan",
    ],
    attachments: [],
  },
  {
    id: "m5",
    from: "Katherine Johnson",
    email: "kj@nasa.gov",
    subject: "Trajectory calculations — final pass",
    snippet: "I re-ran the numbers with the new wind data. Everything checks out.",
    time: "Monday",
    unread: false,
    starred: true,
    labels: ["Work"],
    body: [
      "Hello,",
      "I re-ran the trajectory calculations with the new wind data from Wallops. Everything checks out — the error is within half a degree on the nominal path.",
      "Katherine",
    ],
    attachments: [{ name: "trajectory-final.xlsx", size: "240 KB" }],
  },
];

const FOLDERS: { id: string; label: string; icon: string; count?: number }[] = [
  { id: "inbox", label: "Inbox", icon: "inbox", count: 3 },
  { id: "starred", label: "Starred", icon: "favorited" },
  { id: "drafts", label: "Drafts", icon: "draft", count: 1 },
  { id: "sent", label: "Sent", icon: "send" },
  { id: "archive", label: "Archive", icon: "archive" },
  { id: "spam", label: "Spam", icon: "spam" },
  { id: "trash", label: "Trash", icon: "delete" },
];

const meta: Meta = {
  title: "Layout/Webmail demo (Vesper)",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

function HeaderBar() {
  return (
    <>
      <span className={clx("flex", "items-center", "gap-md")}>
        <Logo size={32} />
        <span className={clx("title-md", "text-primary")}>Vesper</span>
      </span>
      <span className={clx("flex", "flex-auto", "justify-center", "px-lg")}>
        <span style={{ inlineSize: "min(28rem, 100%)" }}>
          <TextInput label="Search mail" placeholder="Search Vesper" type="search" />
        </span>
      </span>
      <span className={clx("flex", "items-center", "gap-sm")}>
        <Tooltip content="Refresh">
          <IconButton variant="tertiary" aria-label="Refresh inbox">
            <Icon name="refresh" />
          </IconButton>
        </Tooltip>
        <Tooltip content="Notifications">
          <span style={{ position: "relative", display: "inline-flex" }}>
            <IconButton variant="tertiary" aria-label="Notifications, 2 new">
              <Icon name="notification" />
            </IconButton>
            <span style={{ position: "absolute", insetBlockStart: 2, insetInlineEnd: 2 }}>
              <Badge count={2} />
            </span>
          </span>
        </Tooltip>
        <Tooltip content="Settings">
          <IconButton variant="tertiary" aria-label="Settings">
            <Icon name="settings" />
          </IconButton>
        </Tooltip>
        <Avatar name="Margaret Hamilton" size="md" />
      </span>
    </>
  );
}

function SidePanel({
  mails,
  selectedId,
  onSelect,
}: {
  mails: Mail[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const [folder, setFolder] = useState("inbox");
  const unread = mails.filter((mail) => mail.unread).length;

  return (
    <div className={clx("flex", "flex-col", "gap-md")}>
      <Button variant="primary" icon={<Icon name="edit" size={20} />}>
        Compose
      </Button>
      <nav aria-label="Mail folders">
        <ul>
          {FOLDERS.map((f) => (
            <ListItem
              key={f.id}
              title={f.label}
              leading={<Icon name={f.icon} />}
              trailing={
                f.id === "inbox" && unread > 0 ? (
                  <Badge count={unread} />
                ) : f.count !== undefined ? (
                  <Badge count={f.count} />
                ) : undefined
              }
              selected={folder === f.id}
              onClick={() => setFolder(f.id)}
            />
          ))}
        </ul>
      </nav>
      <Divider label="Inbox conversations" />
      <section aria-label="Inbox">
        <h3 className={clx("label-md", "uppercase", "text-on-surface-variant", "px-sm", "pb-sm")}>
          Inbox
        </h3>
        <ul className={clx("overflow-y-auto")} style={{ maxBlockSize: "46vh" }}>
          {mails.map((mail) => (
            <ListItem
              key={mail.id}
              title={mail.subject}
              description={`${mail.from} — ${mail.snippet}`}
              leading={<Avatar name={mail.from} size="sm" />}
              trailing={
                <span
                  className={clx("flex", "flex-col", "items-end", "gap-xs")}
                  style={{ flexShrink: 0 }}
                >
                  <span className={clx("caption", "text-on-surface-variant")}>{mail.time}</span>
                  <span className={clx("flex", "items-center", "gap-xs")}>
                    {mail.starred ? <Icon name="favorited" size={16} /> : null}
                    {mail.unread ? <Badge dot /> : null}
                  </span>
                </span>
              }
              selected={selectedId === mail.id}
              onClick={() => onSelect(mail.id)}
            />
          ))}
        </ul>
      </section>
    </div>
  );
}

function MailPreview({ mail, onToggleStar }: { mail: Mail; onToggleStar: () => void }) {
  return (
    <div className={clx("flex", "flex-col", "gap-lg", "mx-auto", "w-full")} style={{ maxInlineSize: "46rem" }}>
      <div className={clx("flex", "items-center", "gap-sm")}>
        <Tooltip content="Back to inbox">
          <IconButton variant="tertiary" aria-label="Back to inbox">
            <Icon name="arrow-left" />
          </IconButton>
        </Tooltip>
        <Tooltip content="Archive">
          <IconButton variant="tertiary" aria-label="Archive">
            <Icon name="archive" />
          </IconButton>
        </Tooltip>
        <Tooltip content="Report spam">
          <IconButton variant="tertiary" aria-label="Report spam">
            <Icon name="spam" />
          </IconButton>
        </Tooltip>
        <Tooltip content="Delete">
          <IconButton variant="tertiary" aria-label="Delete">
            <Icon name="delete" />
          </IconButton>
        </Tooltip>
        <Divider orientation="vertical" label="Actions" />
        <Tooltip content={mail.unread ? "Mark as read" : "Mark as unread"}>
          <IconButton variant="tertiary" aria-label={mail.unread ? "Mark as read" : "Mark as unread"}>
            <Icon name={mail.unread ? "mail-open" : "mail"} />
          </IconButton>
        </Tooltip>
        <Tooltip content="Print">
          <IconButton variant="tertiary" aria-label="Print">
            <Icon name="print" />
          </IconButton>
        </Tooltip>
        <span className={clx("flex-auto")} />
        <Tooltip content={mail.starred ? "Unstar" : "Star"}>
          <IconButton
            variant="tertiary"
            aria-label={mail.starred ? "Unstar conversation" : "Star conversation"}
            onClick={onToggleStar}
          >
            <Icon name={mail.starred ? "favorited" : "favorite"} />
          </IconButton>
        </Tooltip>
      </div>

      <div className={clx("flex", "flex-col", "gap-md")}>
        <h2 className={clx("headline-lg")} style={{ margin: 0 }}>
          {mail.subject}
        </h2>
        <div className={clx("flex", "items-center", "gap-md")}>
          <Avatar name={mail.from} size="lg" />
          <div className={clx("flex", "flex-col", "gap-xs", "min-w-0")}>
            <span className={clx("body-md")}>
              <strong>{mail.from}</strong>
              <span className={clx("text-on-surface-variant")}> &lt;{mail.email}&gt;</span>
            </span>
            <span className={clx("body-sm", "text-on-surface-variant")}>to me</span>
          </div>
          <span className={clx("flex-auto")} />
          <span className={clx("body-sm", "text-on-surface-variant")}>{mail.time}</span>
        </div>
        {mail.labels.length > 0 ? (
          <div className={clx("flex", "items-center", "gap-sm")}>
            <Icon name="label" size={16} />
            {mail.labels.map((label) => (
              <Chip key={label} pressed defaultPressed={false}>
                {label}
              </Chip>
            ))}
          </div>
        ) : null}
      </div>

      <Divider />

      <div className={clx("flex", "flex-col", "gap-md")}>
        {mail.body.map((paragraph, i) => (
          <p key={i} className={clx("body-md", "whitespace-pre-line")} style={{ margin: 0 }}>
            {paragraph}
          </p>
        ))}
      </div>

      {mail.attachments.length > 0 ? (
        <>
          <Divider />
          <section aria-label="Attachments" className={clx("flex", "flex-col", "gap-sm")}>
            <h3 className={clx("label-md", "uppercase", "text-on-surface-variant")}>
              Attachments ({mail.attachments.length})
            </h3>
            <ul>
              {mail.attachments.map((file) => (
                <ListItem
                  key={file.name}
                  title={file.name}
                  description={file.size}
                  leading={<Icon name="attachment" />}
                  trailing={
                    <Tooltip content={`Download ${file.name}`}>
                      <IconButton variant="tertiary" aria-label={`Download ${file.name}`}>
                        <Icon name="download" size={16} />
                      </IconButton>
                    </Tooltip>
                  }
                />
              ))}
            </ul>
          </section>
        </>
      ) : null}

      <Divider />

      <div className={clx("flex", "items-center", "gap-md")}>
        <Button variant="secondary" icon={<Icon name="reply" size={20} />}>
          Reply
        </Button>
        <Button variant="tertiary" icon={<Icon name="reply-all" size={20} />}>
          Reply all
        </Button>
        <Button variant="tertiary" icon={<Icon name="forward" size={20} />}>
          Forward
        </Button>
      </div>
    </div>
  );
}

function WebmailDemo({ initialSelected }: { initialSelected: string | null }) {
  const [mails, setMails] = useState(MAILS);
  const [selectedId, setSelectedId] = useState<string | null>(initialSelected);

  const selected = mails.find((mail) => mail.id === selectedId) ?? null;

  const select = (id: string) => {
    setSelectedId(id);
    setMails((prev) =>
      prev.map((mail) => (mail.id === id ? { ...mail, unread: false } : mail)),
    );
  };

  const toggleStar = () => {
    if (!selected) return;
    setMails((prev) =>
      prev.map((mail) =>
        mail.id === selected.id ? { ...mail, starred: !mail.starred } : mail,
      ),
    );
  };

  return (
    <>
      {/* Icon sources ship fixed 24×24 attributes; scale them to the slot size. */}
      <style>{`.vesper-icon svg { inline-size: 100%; block-size: 100%; }`}</style>
      <AppShell
        header={<HeaderBar />}
        sidePanel={<SidePanel mails={mails} selectedId={selectedId} onSelect={select} />}
        sidePanelLabel="Mail folders and inbox"
        footer={
          <span className={clx("flex", "items-center", "justify-between", "w-full")}>
            <span>Vesper — a demo built with the Lumen design system</span>
            <span className={clx("flex", "items-center", "gap-sm")}>
              <Icon name="lock" size={16} />
              <span>End-to-end encrypted</span>
            </span>
          </span>
        }
      >
        {selected ? (
          <MailPreview mail={selected} onToggleStar={toggleStar} />
        ) : (
          <div className={clx("flex", "items-center", "justify-center", "h-full")}>
            <EmptyState
              icon={<Icon name="mail-open" size={48} />}
              title="No conversation selected"
              action={
                <Button variant="primary" icon={<Icon name="edit" size={20} />}>
                  Compose a new mail
                </Button>
              }
            >
              Pick a conversation from the inbox on the side, or start a new one.
            </EmptyState>
          </div>
        )}
      </AppShell>
    </>
  );
}

export const Inbox: Story = {
  render: () => (
    <div style={{ height: "100vh" }}>
      <WebmailDemo initialSelected="m1" />
    </div>
  ),
};

export const NothingSelected: Story = {
  render: () => (
    <div style={{ height: "100vh" }}>
      <WebmailDemo initialSelected={null} />
    </div>
  ),
};
