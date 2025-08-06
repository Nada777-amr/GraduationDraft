
window.addEventListener("load", () => {
  // --- BLOCK DEFINITIONS ---
  // Define each block used in the toolbox, grouped by category

  // === HTML CATEGORY BLOCKS ===

  // Print a value to the console
  Blockly.Blocks['text_print'] = {
    init: function() {
      this.appendValueInput("TEXT")
          .setCheck("String")
          .appendField("print");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#3b82f6"); // HTML color
      this.setTooltip("Prints text to the console.");
      this.setHelpUrl("");
    }
  };

  // Numeric value block
  Blockly.Blocks['math_number'] = {
    init: function() {
      this.appendDummyInput()
          .appendField(new Blockly.FieldNumber(0), "NUM");
      this.setOutput(true, "Number");
      this.setColour("#3b82f6"); // HTML color
      this.setTooltip("A number.");
      this.setHelpUrl("");
    }
  };

  // === CSS CATEGORY BLOCKS ===

  // If-then block
  Blockly.Blocks['controls_if'] = {
    init: function() {
      this.appendValueInput("IF0")
          .setCheck("Boolean")
          .appendField("if");
      this.appendStatementInput("DO0")
          .appendField("do");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#10b981"); // CSS color
      this.setTooltip("If-then block.");
      this.setHelpUrl("");
    }
  };

  // Comparison block (==, !=, <, >, <=, >=)
  Blockly.Blocks['logic_compare'] = {
    init: function() {
      this.appendValueInput("A")
          .setCheck(null);
      this.appendDummyInput()
          .appendField(new Blockly.FieldDropdown([
            ["=","EQ"], ["≠","NEQ"], ["<","LT"], [">","GT"], ["≤","LTE"], ["≥","GTE"]
          ]), "OP");
      this.appendValueInput("B")
          .setCheck(null);
      this.setOutput(true, "Boolean");
      this.setColour("#10b981"); // CSS color
      this.setTooltip("Compares two values.");
      this.setHelpUrl("");
    }
  };

  // === LOGIC CATEGORY BLOCKS ===

  // Logical operation block (and/or)
  Blockly.Blocks['logic_operation'] = {
    init: function() {
      this.appendValueInput("A")
          .setCheck("Boolean");
      this.appendDummyInput()
          .appendField(new Blockly.FieldDropdown([
            ["and","AND"], ["or","OR"]
          ]), "OP");
      this.appendValueInput("B")
          .setCheck("Boolean");
      this.setOutput(true, "Boolean");
      this.setColour("#f59e0b"); // Logic color
      this.setTooltip("Logical operations.");
      this.setHelpUrl("");
    }
  };

  // Repeat N times block
  Blockly.Blocks['controls_repeat_ext'] = {
    init: function() {
      this.appendValueInput("TIMES")
          .setCheck("Number")
          .appendField("repeat");
      this.appendStatementInput("DO")
          .appendField("do");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#f59e0b"); // Logic color
      this.setTooltip("Repeat block.");
      this.setHelpUrl("");
    }
  };

  // === TEXT CATEGORY BLOCKS ===

  // Text value block
  Blockly.Blocks['text'] = {
    init: function() {
      this.appendDummyInput()
          .appendField("\"")
          .appendField(new Blockly.FieldTextInput(""), "TEXT")
          .appendField("\"");
      this.setOutput(true, "String");
      this.setColour("#8b5cf6"); // Text color
      this.setTooltip("Text value.");
      this.setHelpUrl("");
    }
  };

  // Print text value block (in Text category color)
  Blockly.Blocks['text_print_text'] = {
    init: function() {
      this.appendValueInput("TEXT")
          .setCheck("String")
          .appendField("print");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#8b5cf6"); // Text color
      this.setTooltip("Prints text to the console.");
      this.setHelpUrl("");
    }
  };

  // --- BLOCKLY INJECTION ---
  Blockly.inject("blocklyDiv", {
    toolbox: document.getElementById("toolbox"), // Reference to the toolbox XML
    renderer: "zelos",                          // Use the Zelos renderer for modern look
    theme: Blockly.Themes.Zelos,                // Use the Zelos theme
    horizontalLayout: false,                    // Vertical toolbox layout
    trashcan: true,                             // Show trashcan
    scrollbars: true                            // Enable scrollbars
  });
});