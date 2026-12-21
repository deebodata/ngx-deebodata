import { DataRow } from "./data-row";

export interface ColumnDef {
    column: string;//property name in data
    width?: number;//default column width
    sortable?: boolean;//disable column sort
    editable?: boolean;//disable column edits
    boldCells?: boolean//true bolds cells for the column
    hideFilter?: boolean;//disable column filter
    displayName?: string;//display name in column header
    toolTip?: string;//display a tooltip about the column in the header
    sparkLineType?: sparkType;//area or line
    sparkLineColor?: string;//use rgb or hex
    alignCells?: alignType;//alignType.left, alignType.right, or alignType.center
    cellRenderer?: (text: any, row: DataRow|undefined) => string;//customize cell html
}

export enum sparkType { 
    area = "area",
    line = "line",
}

export enum alignType { 
    left = "left",
    center = "center",
    right = "right",
}
