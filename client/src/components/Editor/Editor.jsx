import { useCallback, useEffect, useState } from "react";
import { RichTextProvider } from "reactjs-tiptap-editor";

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
} from "@tiptap/extensions";

// build extensions

import {
  Blockquote,
  RichTextBlockquote,
} from "reactjs-tiptap-editor/blockquote";
import { Bold, RichTextBold } from "reactjs-tiptap-editor/bold";
import {
  BulletList,
  RichTextBulletList,
} from "reactjs-tiptap-editor/bulletlist";
import { Clear, RichTextClear } from "reactjs-tiptap-editor/clear";
import { CodeBlock, RichTextCodeBlock } from "reactjs-tiptap-editor/codeblock";
import { Color, RichTextColor } from "reactjs-tiptap-editor/color";
import {
  Column,
  ColumnNode,
  MultipleColumnNode,
  RichTextColumn,
} from "reactjs-tiptap-editor/column";
import { Emoji, RichTextEmoji } from "reactjs-tiptap-editor/emoji";
import { ExportPdf, RichTextExportPdf } from "reactjs-tiptap-editor/exportpdf";
import {
  ExportWord,
  RichTextExportWord,
} from "reactjs-tiptap-editor/exportword";
import {
  FontFamily,
  RichTextFontFamily,
} from "reactjs-tiptap-editor/fontfamily";
import { FontSize, RichTextFontSize } from "reactjs-tiptap-editor/fontsize";
import { Heading, RichTextHeading } from "reactjs-tiptap-editor/heading";
import { Highlight, RichTextHighlight } from "reactjs-tiptap-editor/highlight";
import {
  History,
  RichTextRedo,
  RichTextUndo,
} from "reactjs-tiptap-editor/history";
import { Iframe, RichTextIframe } from "reactjs-tiptap-editor/iframe";
import { Image, RichTextImage } from "reactjs-tiptap-editor/image";
import { ImageGif, RichTextImageGif } from "reactjs-tiptap-editor/imagegif";
import {
  ImportWord,
  RichTextImportWord,
} from "reactjs-tiptap-editor/importword";
import { Indent, RichTextIndent } from "reactjs-tiptap-editor/indent";
import { Italic, RichTextItalic } from "reactjs-tiptap-editor/italic";
import {
  LineHeight,
  RichTextLineHeight,
} from "reactjs-tiptap-editor/lineheight";
import { Link, RichTextLink } from "reactjs-tiptap-editor/link";
import { Mention } from "reactjs-tiptap-editor/mention";
import { MoreMark, RichTextMoreMark } from "reactjs-tiptap-editor/moremark";
import {
  OrderedList,
  RichTextOrderedList,
} from "reactjs-tiptap-editor/orderedlist";
import {
  RichTextSearchAndReplace,
  SearchAndReplace,
} from "reactjs-tiptap-editor/searchandreplace";
import { RichTextStrike, Strike } from "reactjs-tiptap-editor/strike";
import { RichTextTable, Table } from "reactjs-tiptap-editor/table";
import { RichTextTaskList, TaskList } from "reactjs-tiptap-editor/tasklist";
import { RichTextAlign, TextAlign } from "reactjs-tiptap-editor/textalign";
import {
  RichTextTextDirection,
  TextDirection,
} from "reactjs-tiptap-editor/textdirection";
import {
  RichTextUnderline,
  TextUnderline,
} from "reactjs-tiptap-editor/textunderline";
import { RichTextTwitter, Twitter } from "reactjs-tiptap-editor/twitter";
import { RichTextVideo, Video } from "reactjs-tiptap-editor/video";
import { RichTextCallout, Callout } from "reactjs-tiptap-editor/callout";

// Slash Command
import {
  SlashCommand,
  SlashCommandList,
} from "reactjs-tiptap-editor/slashcommand";

// Bubble
import {
  RichTextBubbleColumns,
  RichTextBubbleIframe,
  RichTextBubbleImage,
  RichTextBubbleImageGif,
  RichTextBubbleLink,
  RichTextBubbleTable,
  RichTextBubbleText,
  RichTextBubbleTwitter,
  RichTextBubbleVideo,
  RichTextBubbleMenuDragHandle,
  RichTextBubbleCallout,
  RichTextBubbleCodeBlock,
} from "reactjs-tiptap-editor/bubble";
import { createLowlight } from "lowlight";
import css from "highlight.js/lib/languages/css";
import js from "highlight.js/lib/languages/javascript";
import ts from "highlight.js/lib/languages/typescript";
import html from "highlight.js/lib/languages/xml";
import bash from "highlight.js/lib/languages/bash";

import "reactjs-tiptap-editor/style.css";

import { Header, NavBar } from "../../components/Editor/Header";
import { EditorContent, useEditor } from "@tiptap/react";
import { CharacterCount } from "@tiptap/extensions";
import { Count } from "../../components/Editor/extension/Count";
import { EMOJI_LIST } from "../Editor/emojis";
import axios from "axios";
import { Button } from "../ui/button";
import { uploadImages } from "../../utils/utils";

function convertBase64ToBlob(base64) {
  const arr = base64.split(",");
  const mimeMatch = arr[0]?.match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : "application/octet-stream";
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new Blob([u8arr], { type: mime });
}

// create a lowlight instance with all languages loaded
const lowlight = createLowlight();

// This is only an example, all supported languages are already loaded above
// but you can also register only specific languages to reduce bundle-size
lowlight.register("html", html);
lowlight.register("css", css);
lowlight.register("js", js);
lowlight.register("ts", ts);
lowlight.register("bash", bash);

// custom document to support columns
const DocumentColumn = /* @__PURE__ */ Document.extend({
  content: "(block|columns)+",
});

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
    placeholder: "Press '/' for commands",
  }),
];

const LIMIT = 2505;

const extensions = [
  ...BaseKit,
  CharacterCount.configure({
    limit: LIMIT,
  }),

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
  Emoji.configure({
    suggestion: {
      items: async ({ query }) => {
        const lowerCaseQuery = query?.toLowerCase();

        return EMOJI_LIST.filter(({ name }) =>
          name.toLowerCase().includes(lowerCaseQuery),
        );
      },
    },
  }),
  Color,
  Highlight,
  BulletList,
  OrderedList,
  TextAlign,
  Indent,
  LineHeight,
  TaskList,
  Link,
  Image.configure({
    upload: async (file) => {
      try {
        // 🔥 call your S3 upload function
        const res = await uploadImages(file);

        if (!res) throw new Error("Upload failed");

        // ✅ return PUBLIC URL (important)
        return res.url;
      } catch (error) {
        console.error("Image upload failed:", error);

        // fallback (optional)
        return URL.createObjectURL(file);
      }
    },
  }),
  Video.configure({
    upload: (files) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(URL.createObjectURL(files));
        }, 300);
      });
    },
  }),
  Blockquote,
  CodeBlock.configure({
    lowlight,
  }),
  Column,
  ColumnNode,
  MultipleColumnNode,
  Table,
  Iframe,
  ExportPdf,
  TextDirection,
  Twitter,

  SlashCommand,
  Callout,
];

function debounce(func, wait) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    // @ts-ignore
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

const RichTextToolbar = () => {
  return (
    <div className="flex items-center !p-1 gap-2 flex-wrap !border-b !border-solid !border-border">
      <RichTextUndo />
      <RichTextRedo />
      <RichTextSearchAndReplace />
      <RichTextClear />
      <RichTextFontFamily />
      <RichTextHeading />
      <RichTextFontSize />
      <RichTextBold />
      <RichTextItalic />
      <RichTextUnderline />
      <RichTextStrike />
      <RichTextMoreMark />
      <RichTextEmoji />
      <RichTextColor />
      <RichTextHighlight />
      <RichTextBulletList />
      <RichTextOrderedList />
      <RichTextAlign />
      <RichTextIndent />
      <RichTextLineHeight />
      <RichTextTaskList />
      <RichTextLink />
      <RichTextImage />
      <RichTextVideo />
      <RichTextBlockquote />
      <RichTextCodeBlock />
      <RichTextColumn />
      <RichTextTable />
      <RichTextIframe />
      <RichTextExportPdf />
      <RichTextTextDirection />
      <RichTextTwitter />
      <RichTextCallout />
    </div>
  );
};

function App() {
  const [content, setContent] = useState("");

  const onValueChange = useCallback(
    debounce((value) => {
      setContent(value);
    }, 300),
    [],
  );

  const editor = useEditor({
    // shouldRerenderOnTransaction:  false,
    textDirection: "auto", // global text direction
    content,
    extensions,
    // content,
    immediatelyRender: false, // error duplicate plugin key
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      onValueChange(html);
    },
  });

  const postBlog = () => {
    try {
      const payload = {
        html: content,
        title: "My First Blog",
        image: "https://via.placeholder.com/150",
        description: "This is my first blog post.",
      };
      axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/blogs`, payload);
    } catch (error) {
      console.error("Error posting blog:", error);
    }
  };

  useEffect(() => {
    window["editor"] = editor;
  }, [editor]);

  return (
    <>
      <div className=" w-full max-w-[1200px] mx-auto! my-0 px-4 mt-4!">
        <RichTextProvider editor={editor}>
          <div className="overflow-hidden rounded-[0.5rem] bg-background !border !border-border">
            <div className="flex max-h-full w-full flex-col">
              <RichTextToolbar />

              <EditorContent editor={editor} />

              {/* Bubble */}
              <RichTextBubbleColumns />
              <RichTextBubbleIframe />
              <RichTextBubbleLink />

              <RichTextBubbleImage />
              <RichTextBubbleVideo />
              <RichTextBubbleImageGif />

              <RichTextBubbleTable />
              <RichTextBubbleText />
              <RichTextBubbleTwitter />
              <RichTextBubbleCallout />
              <RichTextBubbleCodeBlock />

              {/* Command List */}
              <SlashCommandList />
              <RichTextBubbleMenuDragHandle />
            </div>

            <Count editor={editor} limit={LIMIT} />
          </div>
        </RichTextProvider>

        <Button
          onClick={postBlog}
          className="ml-auto mt-4! px-2! cursor-pointer"
        >
          Post Blog
        </Button>
      </div>
    </>
  );
}

export default App;
