export interface ColumnDef {
    column: string;//property name in data
    width?: number;//default column width
    sortable?: boolean;//disable column sort
    boldCells?: boolean//true bolds cells for the column
    hideFilter?: boolean;//disable column filter
    displayName?: string;//display name in column header
    sparkLineType?: string;//area or line
    sparkLineColor?: string;
}
