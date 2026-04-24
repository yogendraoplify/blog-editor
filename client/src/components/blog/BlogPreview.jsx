import { useEditor, EditorContent } from "@tiptap/react";
// Base Kit
import { Document } from "@tiptap/extension-document";
import { HardBreak } from "@tiptap/extension-hard-break";
import { ListItem } from "@tiptap/extension-list";
import { Paragraph } from "@tiptap/extension-paragraph";
import { Text } from "@tiptap/extension-text";
import { TextStyle } from "@tiptap/extension-text-style";
import {
  Dropcursor,
  Gapcursor,
  Placeholder,
  TrailingNode,
  CharacterCount,
} from "@tiptap/extensions";
// Extensions
import { Attachment } from "reactjs-tiptap-editor/attachment";
import { Blockquote } from "reactjs-tiptap-editor/blockquote";
import { Bold } from "reactjs-tiptap-editor/bold";
import { BulletList } from "reactjs-tiptap-editor/bulletlist";
import { Clear } from "reactjs-tiptap-editor/clear";
import { Code } from "reactjs-tiptap-editor/code";
import { CodeBlock } from "reactjs-tiptap-editor/codeblock";
import { CodeView } from "reactjs-tiptap-editor/codeview";
import { Color } from "reactjs-tiptap-editor/color";
import {
  Column,
  ColumnNode,
  MultipleColumnNode,
} from "reactjs-tiptap-editor/column";
import { Drawer } from "reactjs-tiptap-editor/drawer";
import { Emoji } from "reactjs-tiptap-editor/emoji";
import { Excalidraw } from "reactjs-tiptap-editor/excalidraw";
import { ExportPdf } from "reactjs-tiptap-editor/exportpdf";
import { ExportWord } from "reactjs-tiptap-editor/exportword";
import { FontFamily } from "reactjs-tiptap-editor/fontfamily";
import { FontSize } from "reactjs-tiptap-editor/fontsize";
import { Heading } from "reactjs-tiptap-editor/heading";
import { Highlight } from "reactjs-tiptap-editor/highlight";
import { History } from "reactjs-tiptap-editor/history";
import { HorizontalRule } from "reactjs-tiptap-editor/horizontalrule";
import { Iframe } from "reactjs-tiptap-editor/iframe";
import { Image } from "reactjs-tiptap-editor/image";
import { ImageGif } from "reactjs-tiptap-editor/imagegif";
import { ImportWord } from "reactjs-tiptap-editor/importword";
import { Indent } from "reactjs-tiptap-editor/indent";
import { Italic } from "reactjs-tiptap-editor/italic";
import { Katex } from "reactjs-tiptap-editor/katex";
import { LineHeight } from "reactjs-tiptap-editor/lineheight";
import { Link } from "reactjs-tiptap-editor/link";
import { Mention } from "reactjs-tiptap-editor/mention";
import { Mermaid } from "reactjs-tiptap-editor/mermaid";
import { MoreMark } from "reactjs-tiptap-editor/moremark";
import { OrderedList } from "reactjs-tiptap-editor/orderedlist";
import { SearchAndReplace } from "reactjs-tiptap-editor/searchandreplace";
import { Strike } from "reactjs-tiptap-editor/strike";
import { Table } from "reactjs-tiptap-editor/table";
import { TaskList } from "reactjs-tiptap-editor/tasklist";
import { TextAlign } from "reactjs-tiptap-editor/textalign";
import { TextDirection } from "reactjs-tiptap-editor/textdirection";
import { TextUnderline } from "reactjs-tiptap-editor/textunderline";
import { Twitter } from "reactjs-tiptap-editor/twitter";
import { Video } from "reactjs-tiptap-editor/video";
import { Callout } from "reactjs-tiptap-editor/callout";
import { SlashCommand } from "reactjs-tiptap-editor/slashcommand";
import { createLowlight } from "lowlight";
import "reactjs-tiptap-editor/style.css";
import "katex/dist/katex.min.css";
import "@excalidraw/excalidraw/index.css";
import "easydrawer/styles.css";
import "katex/contrib/mhchem";
import { useEffect } from "react";
// ===== CONFIG =====
const LIMIT = 2505;
const DocumentColumn = Document.extend({
  content: "(block|columns)+",
});
const lowlight = createLowlight();
const MOCK_USERS = [
  { id: "0", label: "user1" },
  { id: "1", label: "user2" },
];
// ===== BASE KIT =====
const BaseKit = [
  DocumentColumn,
  Text,
  Dropcursor.configure({
    class: "reactjs-tiptap-editor-theme",
    color: "hsl(var(--primary))",
    width: 2,
  }),
  Gapcursor,
  HardBreak,
  Paragraph,
  TrailingNode,
  ListItem,
  TextStyle,
  Placeholder.configure({
    placeholder: "Enter Text Here...",
  }),
];
// ===== EXTENSIONS (GLOBAL, STABLE) =====
const extensions = [
  ...BaseKit,
  CharacterCount.configure({ limit: LIMIT }),
  History,
  SearchAndReplace,
  Clear,
  FontFamily,
  Heading,
  FontSize,
  Bold,
  Italic,
  TextUnderline,
  Strike,
  MoreMark,
  Emoji,
  Color,
  Highlight,
  BulletList,
  OrderedList,
  TextAlign,
  Indent,
  LineHeight,
  TaskList,
  Link,
  Image,
  Video,
  ImageGif,
  Blockquote,
  HorizontalRule,
  Code,
  CodeBlock.configure({ lowlight }),
  Column,
  ColumnNode,
  MultipleColumnNode,
  Table,
  Iframe,
  ExportPdf,
  ImportWord,
  ExportWord,
  TextDirection,
  Attachment,
  Katex,
  Excalidraw,
  Mermaid,
  Drawer,
  Twitter,
  Mention.configure({
    suggestions: [
      {
        char: "@",
        items: async ({ query }) =>
          MOCK_USERS.filter((item) =>
            item.label.toLowerCase().startsWith(query.toLowerCase()),
          ),
      },
    ],
  }),
  SlashCommand,
  CodeView,
  Callout,
];
// ===== COMPONENT =====
const BlogPreview = ({ content }) => {
  const editor = useEditor({
    content,
    editable: false,
    extensions,
    immediatelyRender: false,
  });

  useEffect(() => {
    if (!editor?.view?.dom) return;

    const proseMirror = editor.view.dom; // this is the .ProseMirror element

    // Remove any fixed/min height that the reactjs-tiptap-editor theme applies
    proseMirror.style.setProperty("min-height", "auto", "important");
    proseMirror.style.setProperty("height", "auto", "important");
    proseMirror.style.setProperty("max-height", "none", "important");

    // Also remove height constraints from the immediate wrapper (in case the package styles it)
    const wrapper = proseMirror.parentElement;
    if (wrapper) {
      wrapper.style.setProperty("min-height", "auto", "important");
      wrapper.style.setProperty("height", "auto", "important");
      wrapper.style.setProperty("max-height", "none", "important");
    }
  }, [editor]); // runs once when editor is ready

  if (!editor) return null;
  return (
    <div className=" mx-auto">
      <div className="reactjs-tiptap-editor">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
};
export default BlogPreview;
