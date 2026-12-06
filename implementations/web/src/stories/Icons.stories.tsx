import { useMemo, useState } from "react";
import type { ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/react";
// Every icon of @toutpt/lumen-icons as an explicit React component import, so
// the gallery always mirrors the package's `/react` export — new icons show
// up here as soon as they are added to the package.
import {
  AddIcon,
  ArchiveIcon,
  ArrowLeftIcon,
  AttachmentIcon,
  CalendarIcon,
  CancelIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ClockIcon,
  CloseIcon,
  CopyIcon,
  DeleteIcon,
  DownloadIcon,
  DraftIcon,
  EditIcon,
  ExternalLinkIcon,
  FavoriteIcon,
  FavoritedIcon,
  FileIcon,
  FilterIcon,
  FolderIcon,
  ForwardIcon,
  HelpIcon,
  HomeIcon,
  ImageIcon,
  InboxIcon,
  InfoIcon,
  LabelIcon,
  LoadingIcon,
  LockIcon,
  MailOpenIcon,
  MailIcon,
  MenuIcon,
  MoreIcon,
  NextIcon,
  NotificationIcon,
  PreviousIcon,
  PrintIcon,
  RedoIcon,
  RefreshIcon,
  RemoveIcon,
  ReplyAllIcon,
  ReplyIcon,
  SaveIcon,
  SearchIcon,
  SendIcon,
  SettingsIcon,
  ShareIcon,
  SortIcon,
  SpamIcon,
  UndoIcon,
  UploadIcon,
  UserIcon,
  UsersIcon,
  WarningIcon,
} from "@toutpt/lumen-icons/react";

const ICONS: { name: string; Component: ComponentType }[] = [
  { name: "add", Component: AddIcon },
  { name: "archive", Component: ArchiveIcon },
  { name: "arrow-left", Component: ArrowLeftIcon },
  { name: "attachment", Component: AttachmentIcon },
  { name: "calendar", Component: CalendarIcon },
  { name: "cancel", Component: CancelIcon },
  { name: "check", Component: CheckIcon },
  { name: "chevron-down", Component: ChevronDownIcon },
  { name: "chevron-right", Component: ChevronRightIcon },
  { name: "clock", Component: ClockIcon },
  { name: "close", Component: CloseIcon },
  { name: "copy", Component: CopyIcon },
  { name: "delete", Component: DeleteIcon },
  { name: "download", Component: DownloadIcon },
  { name: "draft", Component: DraftIcon },
  { name: "edit", Component: EditIcon },
  { name: "external-link", Component: ExternalLinkIcon },
  { name: "favorite", Component: FavoriteIcon },
  { name: "favorited", Component: FavoritedIcon },
  { name: "file", Component: FileIcon },
  { name: "filter", Component: FilterIcon },
  { name: "folder", Component: FolderIcon },
  { name: "forward", Component: ForwardIcon },
  { name: "help", Component: HelpIcon },
  { name: "home", Component: HomeIcon },
  { name: "image", Component: ImageIcon },
  { name: "inbox", Component: InboxIcon },
  { name: "info", Component: InfoIcon },
  { name: "label", Component: LabelIcon },
  { name: "loading", Component: LoadingIcon },
  { name: "lock", Component: LockIcon },
  { name: "mail-open", Component: MailOpenIcon },
  { name: "mail", Component: MailIcon },
  { name: "menu", Component: MenuIcon },
  { name: "more", Component: MoreIcon },
  { name: "next", Component: NextIcon },
  { name: "notification", Component: NotificationIcon },
  { name: "previous", Component: PreviousIcon },
  { name: "print", Component: PrintIcon },
  { name: "redo", Component: RedoIcon },
  { name: "refresh", Component: RefreshIcon },
  { name: "remove", Component: RemoveIcon },
  { name: "reply-all", Component: ReplyAllIcon },
  { name: "reply", Component: ReplyIcon },
  { name: "save", Component: SaveIcon },
  { name: "search", Component: SearchIcon },
  { name: "send", Component: SendIcon },
  { name: "settings", Component: SettingsIcon },
  { name: "share", Component: ShareIcon },
  { name: "sort", Component: SortIcon },
  { name: "spam", Component: SpamIcon },
  { name: "undo", Component: UndoIcon },
  { name: "upload", Component: UploadIcon },
  { name: "user", Component: UserIcon },
  { name: "users", Component: UsersIcon },
  { name: "warning", Component: WarningIcon },
];

const SIZES = [16, 20, 24, 32, 48] as const;

const meta: Meta = {
  title: "Icons",
  parameters: {
    layout: "padded",
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

function IconGallery({ size, query }: { size: number; query: string }) {
  const filtered = useMemo(
    () => ICONS.filter((icon) => icon.name.includes(query.trim().toLowerCase())),
    [query]
  );

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "0.75rem" }}>
      {/* Icon components ship fixed 24×24 attributes; scale them to the card size. */}
      <style>{`.lumen-icon-gallery-icon svg { inline-size: 100%; block-size: 100%; }`}</style>
      {filtered.map((icon) => (
        <div
          key={icon.name}
          title={icon.name}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.5rem",
            padding: "1rem 0.5rem",
            borderRadius: "var(--lumen-shape-radius-md, 8px)",
            background: "var(--lumen-color-surface-container)",
            color: "var(--lumen-color-on-surface)",
          }}
        >
          <span
            aria-hidden="true"
            className="lumen-icon-gallery-icon"
            style={{ inlineSize: size, blockSize: size, display: "inline-flex" }}
          >
            <icon.Component />
          </span>
          <code
            style={{
              fontSize: "0.75rem",
              color: "var(--lumen-color-on-surface-variant)",
              overflow: "hidden",
              textOverflow: "ellipsis",
              maxInlineSize: "100%",
            }}
          >
            {icon.name}
          </code>
        </div>
      ))}
      {filtered.length === 0 && (
        <p style={{ color: "var(--lumen-color-on-surface-variant)" }}>
          No icons match “{query}”.
        </p>
      )}
    </div>
  );
}

export const AllIcons: Story = {
  argTypes: {
    size: {
      control: "select",
      options: SIZES,
      description: "Rendered pixel size (see specs/08-iconography.md)",
    },
    query: {
      control: "text",
      description: "Filter icons by name",
    },
  },
  args: {
    size: 24,
    query: "",
  },
  render: (args) => {
    const [query, setQuery] = useState(args.query);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          <h1 style={{ fontSize: "1.25rem", margin: 0, color: "var(--lumen-color-on-surface)" }}>
            Icons ({ICONS.length})
          </h1>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter by name…"
            aria-label="Filter icons by name"
            style={{
              padding: "0.5rem 0.75rem",
              borderRadius: "var(--lumen-shape-radius-sm, 4px)",
              border: "var(--lumen-border-outline)",
              background: "var(--lumen-color-surface)",
              color: "var(--lumen-color-on-surface)",
              minInlineSize: "16rem",
            }}
          />
        </div>
        <IconGallery size={args.size} query={query} />
      </div>
    );
  },
};
