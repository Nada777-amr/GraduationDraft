window.addEventListener("load", () => {
  // ===== Structure Blocks: Basics =====
  Blockly.Blocks["doctype"] = {
    init: function () {
      this.appendDummyInput().appendField("<!DOCTYPE html>");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#60a5fa");
      this.setTooltip("HTML doctype declaration.");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["html_tag"] = {
    init: function () {
      this.appendDummyInput().appendField("<html>");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#60a5fa");
      this.setTooltip("HTML root element.");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["head_tag"] = {
    init: function () {
      this.appendDummyInput().appendField("<head>");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#60a5fa");
      this.setTooltip("Head section of the document.");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["title_tag"] = {
    init: function () {
      this.appendDummyInput().appendField("<title>");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#60a5fa");
      this.setTooltip("Title of the page.");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["body_tag"] = {
    init: function () {
      this.appendDummyInput().appendField("<body>");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#60a5fa");
      this.setTooltip("Body of the page.");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["header"] = {
    init: function () {
      this.appendDummyInput().appendField("<header>");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(210);
    },
  };

  Blockly.Blocks["footer"] = {
    init: function () {
      this.appendDummyInput().appendField("<footer>");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(210);
    },
  };

  Blockly.Blocks["nav"] = {
    init: function () {
      this.appendDummyInput().appendField("<nav>");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(210);
    },
  };

  Blockly.Blocks["section"] = {
    init: function () {
      this.appendDummyInput().appendField("<section>");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(210);
    },
  };

  Blockly.Blocks["div"] = {
    init: function () {
      this.appendDummyInput().appendField("<div>");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(210);
    },
  };

  Blockly.Blocks["span"] = {
    init: function () {
      this.appendDummyInput().appendField("<span>");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(210);
    },
  };

  Blockly.Blocks["center"] = {
    init: function () {
      this.appendDummyInput().appendField("<center>");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(210);
    },
  };

  Blockly.Blocks["legend"] = {
    init: function () {
      this.appendDummyInput().appendField("<legend>");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(210);
    },
  };

  Blockly.Blocks["main"] = {
    init: function () {
      this.appendDummyInput().appendField("<main>");
      this.setPreviousStatement(true);
      this.setNextStatement(true);
      this.setColour(210);
    },
  };

  Blockly.Blocks["heading_block"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Heading")
        .appendField(
          new Blockly.FieldDropdown([
            ["h1", "h1"],
            ["h2", "h2"],
            ["h3", "h3"],
            ["h4", "h4"],
            ["h5", "h5"],
            ["h6", "h6"],
          ]),
          "TAG"
        );
      this.appendDummyInput()
        .appendField("Text")
        .appendField(new Blockly.FieldTextInput("Hello World"), "CONTENT");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#f472b6");
      this.setTooltip("Heading tag from h1 to h6");
      this.setHelpUrl("");
    },
  };

  Blockly.JavaScript["heading_block"] = function (block) {
    var tag = block.getFieldValue("TAG");
    var content = block.getFieldValue("CONTENT");
    return `<${tag}>${content}</${tag}>\n`;
  };

  Blockly.Blocks["br"] = {
    init: function () {
      this.appendDummyInput().appendField("<br>");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#f472b6");
      this.setTooltip("Line break");
      this.setHelpUrl("");
    },
  };

  Blockly.JavaScript["br"] = function () {
    return `<br>\n`;
  };

  Blockly.Blocks["paragraph"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Paragraph")
        .appendField(new Blockly.FieldTextInput("Your text here"), "TEXT");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#f472b6");
      this.setTooltip("Paragraph tag");
      this.setHelpUrl("");
    },
  };

  Blockly.JavaScript["paragraph"] = function (block) {
    var text = block.getFieldValue("TEXT");
    return `<p>${text}</p>\n`;
  };

  Blockly.Blocks["ul"] = {
    init: function () {
      this.appendDummyInput().appendField("Unordered List (<ul>)");
      this.appendStatementInput("ITEMS")
        .setCheck(null)
        .appendField("List Items");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#facc15");
      this.setTooltip("Unordered list element <ul>");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["li"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("List Item (<li>)")
        .appendField(new Blockly.FieldTextInput("Item text"), "TEXT");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#facc15");
      this.setTooltip("List item <li>");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["a"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Link (<a>)")
        .appendField("Text:")
        .appendField(new Blockly.FieldTextInput("Click here"), "TEXT")
        .appendField("URL:")
        .appendField(new Blockly.FieldTextInput("https://example.com"), "HREF");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#facc15");
      this.setTooltip("Hyperlink <a>");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["ol"] = {
    init: function () {
      this.appendDummyInput().appendField("Ordered List (<ol>)");
      this.appendStatementInput("ITEMS")
        .setCheck(null)
        .appendField("List Items");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#facc15");
      this.setTooltip("Ordered list <ol>");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["dl"] = {
    init: function () {
      this.appendDummyInput().appendField("Description List (<dl>)");
      this.appendStatementInput("ITEMS")
        .setCheck(null)
        .appendField("Terms & Descriptions");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#facc15");
      this.setTooltip("Description list <dl>");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["dt"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Term (<dt>)")
        .appendField(new Blockly.FieldTextInput("Term"), "TERM");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#facc15");
      this.setTooltip("Definition term <dt>");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["dd"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Description (<dd>)")
        .appendField(new Blockly.FieldTextInput("Description"), "DESC");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#facc15");
      this.setTooltip("Definition description <dd>");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["video"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Video Source")
        .appendField(new Blockly.FieldTextInput("video.mp4"), "SRC");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#6ee7b7");
      this.setTooltip("HTML5 video tag");
      this.setHelpUrl("");
    },
  };

  Blockly.JavaScript["video"] = function (block) {
    const src = block.getFieldValue("SRC");
    return `<video controls>\n  <source src="${src}" type="video/mp4">\n</video>\n`;
  };

  Blockly.Blocks["audio"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Audio Source")
        .appendField(new Blockly.FieldTextInput("audio.mp3"), "SRC");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#6ee7b7");
      this.setTooltip("HTML5 audio tag");
      this.setHelpUrl("");
    },
  };

  Blockly.JavaScript["audio"] = function (block) {
    const src = block.getFieldValue("SRC");
    return `<audio controls>\n  <source src="${src}" type="audio/mpeg">\n</audio>\n`;
  };

  Blockly.Blocks["img"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Image URL")
        .appendField(new Blockly.FieldTextInput("image.jpg"), "SRC");
      this.appendDummyInput()
        .appendField("Alt Text")
        .appendField(new Blockly.FieldTextInput("description"), "ALT");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#6ee7b7");
      this.setTooltip("Image tag");
      this.setHelpUrl("");
    },
  };

  Blockly.JavaScript["img"] = function (block) {
    const src = block.getFieldValue("SRC");
    const alt = block.getFieldValue("ALT");
    return `<img src="${src}" alt="${alt}">\n`;
  };

  Blockly.Blocks["form_input"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Input Type")
        .appendField(
          new Blockly.FieldDropdown([
            ["text", "text"],
            ["button", "button"],
            ["checkbox", "checkbox"],
            ["color", "color"],
            ["date", "date"],
            ["datetime-local", "datetime-local"],
            ["email", "email"],
            ["file", "file"],
            ["hidden", "hidden"],
            ["image", "image"],
            ["month", "month"],
            ["number", "number"],
            ["password", "password"],
            ["radio", "radio"],
            ["range", "range"],
            ["reset", "reset"],
            ["search", "search"],
            ["submit", "submit"],
            ["tel", "tel"],
            ["time", "time"],
            ["url", "url"],
            ["week", "week"],
          ]),
          "TYPE"
        );

      this.appendDummyInput()
        .appendField("Name")
        .appendField(new Blockly.FieldTextInput("fieldName"), "NAME");

      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#f472b6");
      this.setTooltip("HTML input element with selected type");
      this.setHelpUrl("");
    },
  };

  Blockly.JavaScript["form_input"] = function (block) {
    const type = block.getFieldValue("TYPE");
    const name = block.getFieldValue("NAME");
    return `<input type="${type}" name="${name}">\n`;
  };

  Blockly.Blocks["th"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Table Header (th)")
        .appendField(new Blockly.FieldTextInput("Header"), "TEXT");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#34d399");
      this.setTooltip("Table header cell");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["tr"] = {
    init: function () {
      this.appendDummyInput().appendField("Table Row (tr)");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#34d399");
      this.setTooltip("Table row");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["td"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Table Data (td)")
        .appendField(new Blockly.FieldTextInput("Data"), "TEXT");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#34d399");
      this.setTooltip("Table data cell");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["caption"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Table Caption")
        .appendField(new Blockly.FieldTextInput("Table Title"), "TEXT");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#34d399");
      this.setTooltip("Caption for the table");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["colgroup"] = {
    init: function () {
      this.appendDummyInput().appendField("Column Group (colgroup)");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#34d399");
      this.setTooltip("Defines a group of columns");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["col"] = {
    init: function () {
      this.appendDummyInput().appendField("Column (col)");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#34d399");
      this.setTooltip("Defines column properties");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["thead"] = {
    init: function () {
      this.appendDummyInput().appendField("Table Head (thead)");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#34d399");
      this.setTooltip("Groups header content");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["tbody"] = {
    init: function () {
      this.appendDummyInput().appendField("Table Body (tbody)");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#34d399");
      this.setTooltip("Groups body content");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["tfoot"] = {
    init: function () {
      this.appendDummyInput().appendField("Table Foot (tfoot)");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#34d399");
      this.setTooltip("Groups footer content");
      this.setHelpUrl("");
    },
  };

  // ===== Style Blocks: Selectors =====
  Blockly.Blocks["selector_id"] = {
    init: function () {
      this.appendDummyInput().appendField("#id");
      this.setOutput(true, "String");
      this.setColour("#34d399");
      this.setTooltip("ID selector.");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["selector_class"] = {
    init: function () {
      this.appendDummyInput().appendField(".class");
      this.setOutput(true, "String");
      this.setColour("#34d399");
      this.setTooltip("Class selector.");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["selector_multiple"] = {
    init: function () {
      this.appendDummyInput().appendField("element, element");
      this.setOutput(true, "String");
      this.setColour("#34d399");
      this.setTooltip("Multiple element selector.");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["selector_all"] = {
    init: function () {
      this.appendDummyInput().appendField("*");
      this.setOutput(true, "String");
      this.setColour("#34d399");
      this.setTooltip("Universal selector.");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["selector_attribute"] = {
    init: function () {
      this.appendDummyInput().appendField("[attribute]");
      this.setOutput(true, "String");
      this.setColour("#34d399");
      this.setTooltip("Attribute selector.");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["a_link"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("a:link style")
        .appendField(new Blockly.FieldTextInput("color: blue;"), "STYLE");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#10b981");
      this.setTooltip("Style for a:link selector");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["a_visited"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("a:visited style")
        .appendField(new Blockly.FieldTextInput("color: purple;"), "STYLE");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#10b981");
      this.setTooltip("Style for a:visited selector");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["a_hover"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("a:hover style")
        .appendField(
          new Blockly.FieldTextInput("text-decoration: underline;"),
          "STYLE"
        );
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#10b981");
      this.setTooltip("Style for a:hover selector");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["a_active"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("a:active style")
        .appendField(new Blockly.FieldTextInput("color: red;"), "STYLE");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#10b981");
      this.setTooltip("Style for a:active selector");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["font_properties"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Font Property")
        .appendField(
          new Blockly.FieldDropdown([
            ["font-family", "font-family"],
            ["font-size", "font-size"],
            ["font-style", "font-style"],
            ["font-weight", "font-weight"],
          ]),
          "PROPERTY"
        )
        .appendField("Value")
        .appendField(new Blockly.FieldTextInput(""), "VALUE");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#6366f1");
      this.setTooltip("Font-related CSS properties");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["text_appearance"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Text Appearance")
        .appendField(
          new Blockly.FieldDropdown([
            ["color", "color"],
            ["text-decoration", "text-decoration"],
            ["text-decoration-line", "text-decoration-line"],
            ["text-decoration-color", "text-decoration-color"],
            ["text-decoration-style", "text-decoration-style"],
            ["text-decoration-thickness", "text-decoration-thickness"],
            ["text-transform", "text-transform"],
            ["text-shadow", "text-shadow"],
          ]),
          "PROPERTY"
        )
        .appendField("Value")
        .appendField(new Blockly.FieldTextInput(""), "VALUE");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#6366f1");
      this.setTooltip("Appearance-related CSS properties");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["text_spacing"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Text Spacing")
        .appendField(
          new Blockly.FieldDropdown([
            ["text-align", "text-align"],
            ["text-align-last", "text-align-last"],
            ["text-indent", "text-indent"],
            ["letter-spacing", "letter-spacing"],
            ["line-height", "line-height"],
            ["word-spacing", "word-spacing"],
            ["white-space", "white-space"],
            ["direction", "direction"],
          ]),
          "PROPERTY"
        )
        .appendField("Value")
        .appendField(new Blockly.FieldTextInput(""), "VALUE");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#6366f1");
      this.setTooltip("Spacing-related CSS properties");
      this.setHelpUrl("");
    },
  };

  Blockly.JavaScript["font_properties"] = function (block) {
    const prop = block.getFieldValue("PROPERTY");
    const val = block.getFieldValue("VALUE");
    return `${prop}: ${val};\n`;
  };

  Blockly.JavaScript["text_appearance"] = function (block) {
    const prop = block.getFieldValue("PROPERTY");
    const val = block.getFieldValue("VALUE");
    return `${prop}: ${val};\n`;
  };

  Blockly.JavaScript["text_spacing"] = function (block) {
    const prop = block.getFieldValue("PROPERTY");
    const val = block.getFieldValue("VALUE");
    return `${prop}: ${val};\n`;
  };

  Blockly.Blocks["box_dimensions"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Dimensions")
        .appendField(
          new Blockly.FieldDropdown([
            ["height", "height"],
            ["max-height", "max-height"],
            ["max-width", "max-width"],
            ["min-height", "min-height"],
            ["min-width", "min-width"],
            ["width", "width"],
          ]),
          "PROPERTY"
        )
        .appendField(new Blockly.FieldTextInput("value"), "VALUE");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#f87171");
      this.setTooltip("Set dimensions for an element");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["box_margin"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Margin (Outer Space)")
        .appendField(
          new Blockly.FieldDropdown([
            ["margin-top", "margin-top"],
            ["margin-right", "margin-right"],
            ["margin-bottom", "margin-bottom"],
            ["margin-left", "margin-left"],
          ]),
          "PROPERTY"
        )
        .appendField(new Blockly.FieldTextInput("value"), "VALUE");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#f87171");
      this.setTooltip("Set margin spacing");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["box_padding"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Padding (Inner Space)")
        .appendField(
          new Blockly.FieldDropdown([
            ["padding-top", "padding-top"],
            ["padding-right", "padding-right"],
            ["padding-bottom", "padding-bottom"],
            ["padding-left", "padding-left"],
          ]),
          "PROPERTY"
        )
        .appendField(new Blockly.FieldTextInput("value"), "VALUE");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#f87171");
      this.setTooltip("Set padding spacing");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["border_properties"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Borders")
        .appendField(
          new Blockly.FieldDropdown([
            ["border-radius", "border-radius"],
            ["border-style", "border-style"],
            ["border-width", "border-width"],
            ["border-color", "border-color"],
            ["border-left-style", "border-left-style"],
            ["border-right-style", "border-right-style"],
            ["border-bottom-style", "border-bottom-style"],
            ["border-top-style", "border-top-style"],
          ]),
          "PROPERTY"
        )
        .appendField(new Blockly.FieldTextInput("value"), "VALUE");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#34d399");
      this.setTooltip("Set border properties");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["outline_properties"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Outlines")
        .appendField(
          new Blockly.FieldDropdown([
            ["outline-style", "outline-style"],
            ["outline-color", "outline-color"],
            ["outline-width", "outline-width"],
            ["outline-offset", "outline-offset"],
            ["outline", "outline"],
          ]),
          "PROPERTY"
        )
        .appendField(new Blockly.FieldTextInput("value"), "VALUE");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#34d399");
      this.setTooltip("Set outline properties");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["background_properties"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Background")
        .appendField(
          new Blockly.FieldDropdown([
            ["background-color", "background-color"],
            ["background-image", "background-image"],
            ["background-repeat", "background-repeat"],
            ["background-attachment", "background-attachment"],
            ["background-position", "background-position"],
            ["background (shorthand)", "background"],
          ]),
          "PROPERTY"
        )
        .appendField(new Blockly.FieldTextInput("value"), "VALUE");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#fbbf24");
      this.setTooltip("Set background properties");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["box_shadow"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Box Shadow")
        .appendField(
          new Blockly.FieldTextInput("e.g. 0px 4px 6px #000"),
          "VALUE"
        );
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#fbbf24");
      this.setTooltip("Set box-shadow CSS property");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["opacity_property"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Opacity")
        .appendField(new Blockly.FieldNumber(1, 0, 1, 0.1), "VALUE");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#fbbf24");
      this.setTooltip("Set element opacity (0 to 1)");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["display_position"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Property")
        .appendField(
          new Blockly.FieldDropdown([
            ["display", "display"],
            ["position", "position"],
          ]),
          "PROPERTY"
        )
        .appendField(new Blockly.FieldTextInput("value"), "VALUE");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#a78bfa");
      this.setTooltip("Set display or position property");
      this.setHelpUrl("");
    },
  };

  Blockly.Blocks["position_values"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Position value")
        .appendField(
          new Blockly.FieldDropdown([
            ["static", "static"],
            ["relative", "relative"],
            ["fixed", "fixed"],
            ["absolute", "absolute"],
            ["sticky", "sticky"],
          ]),
          "VALUE"
        );
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#a78bfa");
      this.setTooltip("Select a position value");
      this.setHelpUrl("");
    },
  };

  // ===== Motion > Scripts Block =====
  Blockly.Blocks["script_tag"] = {
    init: function () {
      this.appendDummyInput().appendField("<script>");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#fbbf24"); // Scripts group color
      this.setTooltip("JavaScript script tag.");
      this.setHelpUrl("");
    },
  };

  // ===== Inject Blockly Workspace =====
  Blockly.inject("blocklyDiv", {
    toolbox: document.getElementById("toolbox"),
    renderer: "zelos",
    theme: Blockly.Themes.Zelos,
    horizontalLayout: false,
    trashcan: true,
    scrollbars: true,
  });
});
