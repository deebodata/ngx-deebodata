import { Component, ElementRef, EventEmitter, Input, Output, signal, SimpleChanges, ViewChild } from '@angular/core';
import { DataCell } from '../../../interfaces/data-cell';
import { CommonService } from '../../../services/common-service';
import { DataTableService } from '../../../services/data-table-service';
import { TableDragService } from '../../../services/table-drag-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-sparkline-data-cell',
  imports: [CommonModule],
  templateUrl: './sparkline-data-cell.html',
  styleUrls: ['./sparkline-data-cell.css', '../data-cell/data-cell.css', '../../../styles.css']
})
export class SparklineDataCell {

  constructor(public tblDragService: TableDragService,
              public dataTableService: DataTableService,
              public common: CommonService,) {
  
    }
  
    init = true
    ready = false
    elCol: string = ""
    cellStyle: any = {}
    Math = Math;
    halfPlot = 4;
    min = signal<number>(0);
    max = signal<number>(0);
    range = signal<number>(0);
    useWid = signal<number>(0);
    useNumbers = signal<number[]>([]);
    hasNegative = signal<boolean>(false);
    @Input() maxH: number = 0
    @Input() numbers: string = ""
    @Input() minimized: boolean = false;
    @Input() cell!: DataCell;
    @Input() rowId: string = "";//starts with dataTableRow
    @Input() colWid: string = "";
    @Input() rowHeight: string = "";
    @Input() noColResize: boolean = false;
    @Output("width") width: EventEmitter<number> = new EventEmitter()
    @Output("height") height: EventEmitter<any> = new EventEmitter()
    @ViewChild('cellEl', { static: true }) cellElem!: ElementRef<HTMLElement>
    @ViewChild("sparkContainer", { static: true }) sparkContainer!: ElementRef<HTMLDivElement>;
    @ViewChild("sparkCanvas", { static: true }) sparkCanvas!: ElementRef<HTMLCanvasElement>;

    ngOnChanges(changes: SimpleChanges) {
    if(!this.init){
      if(this.cell.visible || changes["rowHeight"]){
        if(typeof changes !== "undefined" && (changes["cell"] || changes["rowHeight"] || changes["colWid"]))
          this.applyDimensions()
        if(this.cell.visible && !this.ready)
          this.completeSparkLine()
      }
      if(this.cell.visible && (changes["numbers"]))
        this.completeSparkLine()
    }
  }
  
    ngOnInit() {
      if(this.cell.visible)
        this.applyDimensions()
      if(this.cell.column)
        this.elCol = this.common.elifyCol(this.cell.column)
      this.dataTableService.completeSparkLines.subscribe( s => this.dataTableService.drawSparkLine(this.cell.column, this.sparkContainer.nativeElement, (this.useWid()+1)))
      this.tblDragService.cellDims.subscribe( d => { this.updateUiColCellTheme(d.prop, d.value) })
      this.init = false
    }

    ngAfterViewInit() {
      if(this.cell.visible)
        this.completeSparkLine()
    }

    ngAfterContentInit() {
      const head = document.getElementById(this.dataTableService.columnHeaderPre() + this.elCol)
      if(!Object.keys(this.cellStyle).length && head && head.getBoundingClientRect().left <= this.dataTableService.tblRight){
        this.applyDimensions()
        this.completeSparkLine()
      }
    }
    
    completeSparkLine() {
      this.useNumbers.set(JSON.parse(this.numbers));
      this.useWid.set((parseInt(this.colWid.replace(/[ ]?px/g, ""))-23));
      this.min.set(Math.min(...this.useNumbers()))
      this.max.set(Math.max(...this.useNumbers()))
      this.range.set(this.max()-this.min())
      this.hasNegative.set(this.useNumbers().some( (n) => n < 0 ))
      this.ready = true;
    }
  
    applyDimensions() {
      this.cellStyle = { "width": (this.cell.width || this.colWid), "height": this.rowHeight, "overflow": "hidden" }
    }
  
    updateUiColCellTheme(cssProp: string, val: number) {
        const rProp = this.common.replaceUniSep(this.tblDragService.currColForDataRow)
        if(cssProp === "height" && (this.cell.column === this.tblDragService.currColForDataRow || this.cell.column === rProp) && 
        this.tblDragService.currDataRow.id === this.rowId)
          this.height.emit(val)
        const prop = this.common.replaceUniSep(this.dataTableService.currColumnEdit)
        if(prop && this.dataTableService.dataFilSrtTracker[prop]){
            if(cssProp === "width"){
                this.dataTableService.dataFilSrtTracker[prop].colWidth = (val || parseInt(this.colWid)).toString() + "px"
                this.width.emit(val || parseInt(this.colWid))
            }    
        }
    }
  
    handleColResDblClick(prop: string) {
      if(this.dataTableService.dataFilSrtTracker[prop]){
            let i = 0
            let wids = []
            let useWid = 50
            const elCol = this.common.elifyCol(prop)
            const els = document.getElementsByClassName("data-cell-" + elCol)
            const nw = els[0]?.getBoundingClientRect().width || 0
            const len = els.length
            for(i; i < len; i++)
                wids.push(els[i].scrollWidth)
            useWid =wids.sort()[(len-1)]
            if(useWid && useWid > nw){
              const cswid = (Math.ceil(useWid+1))
              this.dataTableService.currColumnEdit = elCol
              this.updateUiColCellTheme("width", cswid)
              setTimeout( () => this.dataTableService.currColumnEdit = null)
            }
        }
    }

}
