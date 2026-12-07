import {
  EmojiPicker,
  type EmojiPickerListCategoryHeaderProps,
  type EmojiPickerListEmojiProps,
  type EmojiPickerListRowProps,
} from 'frimousse';

function CategoryHeader({ category, ...props }: EmojiPickerListCategoryHeaderProps) {
  return (
    <div className="bg-white px-3 pt-3 pb-1.5 text-xs font-semibold text-secondary" {...props}>
      {category.label}
    </div>
  );
}

function Row({ children, ...props }: EmojiPickerListRowProps) {
  return (
    <div className="scroll-my-1.5 px-1.5" {...props}>
      {children}
    </div>
  );
}

function Emoji({ emoji, ...props }: EmojiPickerListEmojiProps) {
  return (
    <button
      type="button"
      className="flex size-8 items-center justify-center rounded-md text-xl data-active:bg-surface-muted"
      {...props}
    >
      {emoji.emoji}
    </button>
  );
}

interface EmojiPickerPanelProps {
  onSelect: (emoji: string) => void;
}

export function EmojiPickerPanel({ onSelect }: EmojiPickerPanelProps) {
  return (
    <EmojiPicker.Root
      emojibaseUrl="/emojibase"
      columns={8}
      onEmojiSelect={({ emoji }) => onSelect(emoji)}
      className="isolate flex h-80 w-72 flex-col rounded-xl border border-border bg-white shadow-lg"
    >
      <EmojiPicker.Search
        placeholder="Search emoji"
        className="z-10 mx-2 mt-2 rounded-lg bg-surface-muted px-3 py-2 focus:outline-none"
      />
      <EmojiPicker.Viewport className="relative flex-1 outline-hidden">
        <EmojiPicker.Loading className="absolute inset-0 flex items-center justify-center text-secondary">
          Loading…
        </EmojiPicker.Loading>
        <EmojiPicker.Empty className="absolute inset-0 flex items-center justify-center text-secondary">
          No emoji found.
        </EmojiPicker.Empty>
        <EmojiPicker.List
          className="pb-1.5 select-none"
          components={{ CategoryHeader, Row, Emoji }}
        />
      </EmojiPicker.Viewport>
    </EmojiPicker.Root>
  );
}
