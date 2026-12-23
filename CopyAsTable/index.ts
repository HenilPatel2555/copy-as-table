import * as React from "react";
import { IInputs, IOutputs } from "./generated/ManifestTypes";
import { CopyButton } from "./CopyButton";
import { makeTableStyle } from "./tableStyle";

// Canvas apps send 25 rows per page by default.
const MAX_ROWS = 2000;

const DEFAULT_BUTTON_TEXT = "Copy table";

export class CopyAsTable
  implements ComponentFramework.ReactControl<IInputs, IOutputs>
{
  private isPageSizeSet = false;

  public init(): void {
    // Nothing to set up.
  }

  public updateView(
    context: ComponentFramework.Context<IInputs>
  ): React.ReactElement {
    const { sampleDataSet, headerColor, showStripes, buttonText, dateFormat } =
      context.parameters;

    // refresh() calls updateView again, so only do this once.
    if (!this.isPageSizeSet) {
      this.isPageSizeSet = true;
      sampleDataSet.paging.setPageSize(MAX_ROWS);
      sampleDataSet.refresh();
    }

    return React.createElement(CopyButton, {
      dataset: sampleDataSet,
      buttonText: buttonText.raw?.trim() ? buttonText.raw : DEFAULT_BUTTON_TEXT,
      tableStyle: makeTableStyle(headerColor.raw, showStripes.raw),
      dateFormat: dateFormat.raw?.trim() ?? "",
    });
  }

  public getOutputs(): IOutputs {
    return {};
  }

  public destroy(): void {
    // Nothing to clean up.
  }
}