import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "./button"
import { useState } from "react"
import { Input } from "./input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select"
import { Label } from "./label"
import capitalize from "@/utils/capitalize"

export type TCustomFilter = {
    type:'input' | 'date'
    id:string
} | {type:'select',  id:string, options:{key:string|number,label:string,value:string}[]}

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  filters?: TCustomFilter[]
}

export function DataTable<TData, TValue>({
  columns,
  data,
  filters = []
}: DataTableProps<TData, TValue>) {

  const [sorting, setSorting] = useState<SortingState>([])
const [globalFilter, setGlobalFilter] = useState<unknown>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>(
    []
  )

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    state: {
      sorting,
      globalFilter,
      columnFilters,
    },
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(), // needed for client-side global filtering
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn:'auto'
  })

  const lastRow = table.getState().pagination.pageIndex * table.getState().pagination.pageSize + table.getState().pagination.pageSize;

  return (
    <div>
         <div className="grid md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-10 gap-2 pb-4 items-end">
            <div className="lg:col-span-2 xl:col-span-3">
                <Input
                placeholder="Buscar..."
                value={table.getState().globalFilter}
                    onChange={e => table.setGlobalFilter(String(e.target.value))}

                />
            </div>
            {
                filters.map((filter) => {

                    if(filter.type === 'input') {
                        return (
                            <Input
                                key={filter.id}
                                placeholder={`Filter ${filter.id}...`}
                                value={(table.getColumn(filter.id)?.getFilterValue() as string) ?? ""}
                                onChange={(event) => table.getColumn(filter.id)?.setFilterValue(event.target.value)}
                            />
                        )
                    }
                    if(filter.type === 'date') {
                        return (
                            <div  key={filter.id}>
                                <Label className="text-muted-foreground text-xs"  htmlFor={filter.id}>{capitalize(filter.id.replaceAll('_',' '))}</Label>
                                <Input
                                    type="date"
                                    id={filter.id}
                                    value={(table.getColumn(filter.id)?.getFilterValue() as string) ?? ""}
                                    onChange={(event) => table.getColumn(filter.id)?.setFilterValue(event.target.value)}
                                />
                            </div>
                        )
                    }
                    if (filter.type === 'select') {
                        return (
                            <Select
                                key={filter.id}
                                value={(table.getColumn(filter.id)?.getFilterValue() as string) ?? ""}
                                onValueChange={(value) => table.getColumn(filter.id)?.setFilterValue(value === "all" ? undefined : value)}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder={`Filtrar por ${filter.id}`} />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all" className="uppercase">
                                        TODOS
                                    </SelectItem>
                                {filter.options.map((option) => (
                                    <SelectItem key={option.key} value={option.value}>
                                        {option.label}
                                    </SelectItem>
                                ))}
                                </SelectContent>
                            </Select>
                        )
                    }
                    return null
                })
            }
            <Button variant='outline' onClick={() => {
                table.resetColumnFilters()
            }}>Limpiar</Button>
      </div>
    <div className="overflow-hidden rounded-md border">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead key={header.id} className="py-2">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                Sin resultados.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
    <div className="flex items-center justify-between py-4">
        <span className="text-sm">Mostrando {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} a {lastRow > table.getRowCount() ? table.getRowCount() : lastRow} de {table.getRowCount()} registros</span>
        <div className="flex items-center justify-end space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Anterior
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Siguiente
        </Button>
      </div>
    </div>
    </div>

  )
}
